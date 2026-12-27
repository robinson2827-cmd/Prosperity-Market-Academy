import Stripe from 'npm:stripe@23.4.0';
import { createClient, SupabaseClient, User } from 'npm:@supabase/supabase-js@2.121.0';

export const env = (k: string, fallback?: string): string => {
  const v = Deno.env.get(k) ?? fallback;
  if (v === undefined || v === '') throw new Error(`Missing secret ${k}`);
  return v;
};
const opt = (k: string) => Deno.env.get(k) || undefined;

// ---------------------------------------------------------------- live-payment guard
// Live payments stay off until LIVE_PAYMENTS_APPROVED is set to "yes" in the function secrets,
// which should only happen after the go-live checklist in docs/payments/GO-LIVE-CHECKLIST.md.
export const liveApproved = () => opt('LIVE_PAYMENTS_APPROVED') === 'yes';
export function assertKeyAllowed(key: string) {
  const live = /^(sk|rk)_live_/.test(key);
  if (live && !liveApproved()) throw new HttpError(503, 'Live payments are turned off. The academy is in Stripe test mode.');
  if (!live && !/^(sk|rk)_test_/.test(key)) throw new Error('STRIPE_SECRET_KEY is not a Stripe secret key');
}

let stripeClient: Stripe | null = null;
export function stripe(): Stripe {
  if (stripeClient) return stripeClient;
  const key = env('STRIPE_SECRET_KEY');
  assertKeyAllowed(key);
  const mock = opt('STRIPE_MOCK_HOST'); // local tests only (stripe-mock); refused with a live key
  stripeClient = new Stripe(key, {
    httpClient: Stripe.createFetchHttpClient(),
    maxNetworkRetries: 2,
    ...(mock && /^(sk|rk)_test_/.test(key) ? { host: mock, port: Number(opt('STRIPE_MOCK_PORT') ?? 12111), protocol: 'http' as const } : {}),
  });
  return stripeClient;
}
export const cryptoProvider = Stripe.createSubtleCryptoProvider();

// ---------------------------------------------------------------- database clients
export function adminDb(): SupabaseClient {
  // Supabase provides SUPABASE_SERVICE_ROLE_KEY to every function. Projects that use the newer
  // secret keys can instead save one as the secret SUPABASE_SECRET_KEY.
  const key = opt('SUPABASE_SECRET_KEY') ?? env('SUPABASE_SERVICE_ROLE_KEY');
  return createClient(env('SUPABASE_URL'), key, { auth: { persistSession: false, autoRefreshToken: false } });
}
export async function requireUser(req: Request): Promise<{ user: User; db: SupabaseClient }> {
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) throw new HttpError(401, 'Please sign in first.');
  const db = adminDb();
  const { data, error } = await db.auth.getUser(token);
  if (error || !data.user) throw new HttpError(401, 'Your session has expired. Please sign in again.');
  return { user: data.user, db };
}
export async function requireAdmin(req: Request) {
  const ctx = await requireUser(req);
  const { data } = await ctx.db.from('profiles').select('role').eq('id', ctx.user.id).single();
  if (data?.role !== 'admin') throw new HttpError(403, 'Admins only.');
  return ctx;
}

// ---------------------------------------------------------------- HTTP helpers
export class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }

const allowedOrigins = () => [opt('SITE_URL'), ...(opt('ALLOWED_ORIGINS') ?? '').split(',')]
  .filter(Boolean).map(s => new URL(s!.trim()).origin);
export function cors(req: Request): Record<string, string> {
  const origin = req.headers.get('Origin') ?? '';
  const ok = allowedOrigins().includes(origin);
  return {
    ...(ok ? { 'Access-Control-Allow-Origin': origin } : {}),
    'Vary': 'Origin',
    'Access-Control-Allow-Headers': 'authorization, content-type, apikey, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}
export function json(req: Request, body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(req), 'Content-Type': 'application/json' } });
}
export function handle(fn: (req: Request) => Promise<Response>) {
  return async (req: Request): Promise<Response> => {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
    if (req.method !== 'POST') return json(req, { error: 'Method not allowed' }, 405);
    const origin = req.headers.get('Origin');
    if (origin && !allowedOrigins().includes(origin)) return json(req, { error: 'Origin not allowed' }, 403);
    try { return await fn(req); }
    catch (e) {
      if (e instanceof HttpError) return json(req, { error: e.message }, e.status);
      console.error(e);
      return json(req, { error: 'Something went wrong. Please try again.' }, 500);
    }
  };
}
export const siteUrl = () => env('SITE_URL').replace(/\/+$/, '');
