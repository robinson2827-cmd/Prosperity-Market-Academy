# Putting the videos on the site

Decided: **Bunny Stream** hosts the course videos. A video is **free wherever its module's lessons are free**. Every other video opens only for learners who own its course.

Today the 59 finished videos (plus the pilots) are rendered masters in `video/out/`. That folder is not saved to GitHub, as the video spec requires, and it lives in a temporary cloud session. If the session is reclaimed before upload, every video can be rendered again from the repository. That takes about 6 minutes per video, roughly 6 hours in all, so uploading soon after the account exists saves that time.

## Free videos

These modules are already free (`FREE_MODULES` in `scripts/build-site.mjs`), so their videos are free too:

| Module | Videos |
|---|---|
| investor-1 | investor-1-v1, investor-1-v2 |
| investor-2 | investor-2-v1, investor-2-v2 |
| trader-1 | trader-1-v1, trader-1-v2 |
| analyst-1 | analyst-1-v1 |

Free still means signed in, the same as free lessons today. The other 52 need the course.

## Steps

### 1. Account (you)

Only you can do this step. It costs money, so it is your decision. Bunny has a $1 monthly minimum, and Phase 1 estimated about $4–5 a month for 200 learners.

1. Create a Bunny account at bunny.net.
2. In **Stream**, create a video library, for example "Prosperity Market Academy".
3. In the library's **Security** settings:
   - turn on **embed view token authentication**;
   - add the site's domain to the **allowed referrers**.
4. Keep two values private and never paste them into a chat:
   - the library's **API key**, which uploads videos;
   - the **token authentication key**, which signs viewing links.

### 2. Access checks (me, no account needed)

**Built and tested on 30 Dec 2026.**

1. A migration lets `free_items` cover `video` as a kind. A new `videos` table maps each video key to its module, its Bunny video id and its transcript. Only admins and the server can read it, so paid transcripts stay protected. A server-only check, `can_watch`, applies the rules above.
2. A new Supabase edge function, `video-access`:
   - checks who is signed in;
   - checks `can_watch` for that video;
   - returns a Bunny embed link that expires after a few hours.

   The token key stays in Supabase's secrets. The website never sees it, and the check never relies on the browser, as the payments rules require.
3. The lesson page asks `video-access` for the link. A locked video shows the same paywall as a locked lesson. Captions and the transcript come with every video.
4. Tests:
   - 16 SQL checks: paid videos stay locked without the course or while a payment plan is paused, free ones open when signed in, and learners cannot read the table or call the check;
   - 6 function test steps, including that each link matches Bunny's signing formula and expires in four hours;
   - 6 browser checks of the lesson page, with a stand-in for the Bunny player.

   Bunny itself refuses expired, altered and wrong-site links. That can only be checked once the account exists, so it is on the manual list in `docs/payments/TESTING.md`.

### 3. Upload (me, once the account exists)

1. You save the library API key with the session's secure credential form, or in the environment's settings. This session's network also has to allow Bunny's upload host. You approve that change; I never see the key.
2. A script, `video/scripts/upload-bunny.mjs` (built, and tested against a stand-in for Bunny's upload API):
   - uploads each landscape master and its captions;
   - writes the Bunny ids into the repository;
   - skips anything already uploaded, so it can be run again safely.
3. You run `supabase secrets set` with the token key and deploy `video-access`, following `docs/payments/SETUP.md`, Step 8.
4. I check a free video and a locked one with test accounts. Payments stay in Stripe test mode throughout.

### 4. Vertical shorts (later, your choice)

The vertical versions are for promotion, not the course. They can go on YouTube, TikTok or Instagram from your own accounts.

## What stays the same

- Nothing is bought without you.
- No key is committed or shared in chat.
- Payments stay in test mode.
- Rendered videos never go into GitHub.
