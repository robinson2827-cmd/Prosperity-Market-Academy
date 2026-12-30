// Tests for the video-access function, against a LOCAL Supabase with the seed loaded.
//   1. supabase start   2. supabase db reset
//   deno test -A supabase/tests/functions/video_test.ts
// No Bunny account is needed: the test checks the signed link against Bunny's documented formula,
// SHA256_HEX(token_security_key + video_id + expiration), computed here independently.
import { createClient } from 'npm:@supabase/supabase-js@2.121.0';
import { assert, assertEquals } from 'jsr:@std/assert@1';
import { createHash } from 'node:crypto';

const URL_ = 'http://127.0.0.1:54321';
const ANON = Deno.env.get('LOCAL_ANON_KEY') ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';
const SERVICE = Deno.env.get('LOCAL_SERVICE_KEY') ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU';
const SITE = 'http://localhost:8080';
const KEY = 'local-test-token-key', LIB = '123456';
Object.entries({ SUPABASE_URL: URL_, SUPABASE_SERVICE_ROLE_KEY: SERVICE, SITE_URL: SITE, BUNNY_LIBRARY_ID: LIB, BUNNY_TOKEN_KEY: KEY })
  .forEach(([k, v]) => Deno.env.set(k, v));
const { handler } = await import('../../functions/video-access/handler.ts');
const admin = createClient(URL_, SERVICE, { auth: { persistSession: false } });

async function newUser(tag: string) {
  const email = `${tag}-${Date.now()}@test.local`;
  const { data, error } = await admin.auth.admin.createUser({ email, password: 'test-password-123', email_confirm: true, user_metadata: { age_group: '18+' } });
  if (error) throw error;
  const client = createClient(URL_, ANON, { auth: { persistSession: false } });
  const { data: s, error: e2 } = await client.auth.signInWithPassword({ email, password: 'test-password-123' });
  if (e2) throw e2;
  return { id: data.user!.id, token: s.session!.access_token, client };
}
async function call(body: unknown, token?: string, origin = SITE) {
  const res = await handler(new Request('http://localhost/fn', { method: 'POST', body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', Origin: origin, ...(token ? { Authorization: `Bearer ${token}` } : {}) } }));
  return { status: res.status, body: await res.json().catch(() => null) };
}

Deno.test('video access', async (t) => {
  const FREE = 'investor-1-v1', PAID = 'trader-6-v1', IDS: Record<string, string> = { [FREE]: 'aaaaaaaa-0000-4000-8000-000000000001', [PAID]: 'aaaaaaaa-0000-4000-8000-000000000002' };
  for (const [id, b] of Object.entries(IDS)) await admin.from('videos').update({ bunny_id: b }).eq('id', id);
  const viewer = await newUser('viewer');
  try {
    await t.step('a signed-in user and an allowed origin are required', async () => {
      assertEquals((await call({ video: FREE })).status, 401);
      assertEquals((await call({ video: FREE }, viewer.token, 'https://evil.example')).status, 403);
      assertEquals((await call({ video: '../etc' }, viewer.token)).status, 400);
      assertEquals((await call({ video: 'no-such-video' }, viewer.token)).status, 404);
    });

    await t.step('a free video gives a signed link that matches Bunny\'s formula', async () => {
      const before = Math.floor(Date.now() / 1000);
      const r = await call({ video: FREE }, viewer.token);
      assertEquals(r.status, 200);
      const u = new URL(r.body.url);
      assertEquals(u.host, 'player.mediadelivery.net');
      assertEquals(u.pathname, `/embed/${LIB}/${IDS[FREE]}`);
      const expires = Number(u.searchParams.get('expires'));
      assert(expires >= before + 4 * 3600 - 5 && expires <= before + 4 * 3600 + 5, 'expires in four hours, in seconds');
      assertEquals(u.searchParams.get('token'), createHash('sha256').update(KEY + IDS[FREE] + expires).digest('hex'));
      assert(r.body.transcript.length > 200, 'the transcript comes with the link');
      assert(!JSON.stringify(r.body).includes(KEY), 'the token key never leaves the server');
    });

    await t.step('a paid video is refused without the course, with no link or transcript', async () => {
      const r = await call({ video: PAID }, viewer.token);
      assertEquals(r.status, 403);
      assertEquals(Object.keys(r.body), ['error']);
    });

    await t.step('the course opens it; a paused payment plan closes it again', async () => {
      const { data: ent } = await admin.from('entitlements').insert({ user_id: viewer.id, scope: 'course', course_id: 'trader', source: 'admin' }).select('id').single();
      const r = await call({ video: PAID }, viewer.token);
      assertEquals(r.status, 200);
      assert(r.body.url.includes(IDS[PAID]));
      await admin.from('entitlements').update({ status: 'suspended' }).eq('id', ent!.id);
      assertEquals((await call({ video: PAID }, viewer.token)).status, 403);
    });

    await t.step('a video that is not uploaded yet says so', async () => {
      const r = await call({ video: 'investor-2-v1' }, viewer.token);
      assertEquals(r.status, 404);
      assertEquals(r.body.error, 'This video is not available yet.');
    });

    await t.step('learners cannot read video ids or transcripts directly', async () => {
      const { data } = await viewer.client.from('videos').select('*');
      assertEquals(data, []);
      const { error } = await viewer.client.rpc('can_watch', { p_uid: viewer.id, p_video: PAID });
      assert(error, 'the database check is for the server only');
    });
  } finally {
    for (const id of Object.keys(IDS)) await admin.from('videos').update({ bunny_id: null }).eq('id', id);
    await admin.from('entitlements').delete().eq('user_id', viewer.id);
    await admin.auth.admin.deleteUser(viewer.id);
  }
});
