// POST { video: "investor-1-v1" }: a signed Bunny Stream embed link for one course video, plus its
// transcript, but only for a signed-in account the database allows to watch it (can_watch: free
// videos for any account, otherwise the course). The link expires, so a copied link stops working.
//
// Secrets: BUNNY_LIBRARY_ID and BUNNY_TOKEN_KEY (the library's "Token authentication key", not its
// API key). Optional: VIDEO_LINK_HOURS (default 4), BUNNY_PLAYER_HOST (default player.mediadelivery.net).
import { env, handle, json, requireUser, HttpError } from '../_shared/common.ts';

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

// Bunny's embed view token: SHA256_HEX(token_security_key + video_id + expiration), with the
// expiration as a UNIX timestamp in seconds (docs.bunny.net/stream/token-authentication).
export async function signEmbed(libraryId: string, videoId: string, key: string, expires: number, host = 'player.mediadelivery.net') {
  const token = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key + videoId + expires)));
  return `https://${host}/embed/${encodeURIComponent(libraryId)}/${encodeURIComponent(videoId)}?token=${token}&expires=${expires}`;
}

export const handler = handle(async (req) => {
  const body = await req.json().catch(() => ({}));
  const video = typeof body.video === 'string' ? body.video : '';
  if (!/^[a-z0-9-]{1,80}$/.test(video)) throw new HttpError(400, 'Unknown video.');
  const { user, db } = await requireUser(req);
  const { data: row, error } = await db.from('videos').select('id,title,bunny_id,transcript').eq('id', video).maybeSingle();
  if (error) throw error;
  if (!row) throw new HttpError(404, 'Unknown video.');
  const { data: ok, error: e2 } = await db.rpc('can_watch', { p_uid: user.id, p_video: video });
  if (e2) throw e2;
  if (!ok) throw new HttpError(403, 'This video is part of the full course.');
  if (!row.bunny_id) throw new HttpError(404, 'This video is not available yet.');
  const hours = Math.min(24, Math.max(0.25, Number(Deno.env.get('VIDEO_LINK_HOURS') ?? 4) || 4));
  const expires = Math.floor(Date.now() / 1000 + hours * 3600);
  const url = await signEmbed(env('BUNNY_LIBRARY_ID'), row.bunny_id, env('BUNNY_TOKEN_KEY'), expires, Deno.env.get('BUNNY_PLAYER_HOST') || undefined);
  return json(req, { url, expires, title: row.title, transcript: row.transcript });
});
