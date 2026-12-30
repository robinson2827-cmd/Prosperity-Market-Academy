# Payments and course access: setup guide (test mode)

This guide sets up accounts, course access and Stripe payments in **test mode**, so no real money moves.
Live payments stay off until you have tested everything and worked through [GO-LIVE-CHECKLIST.md](GO-LIVE-CHECKLIST.md).

You create the Stripe and Supabase accounts and keys yourself. Claude cannot create them for you, and
you should never paste secret keys into a chat.

## How it fits together

| Piece | Where it runs | What it does |
| --- | --- | --- |
| Public website (`dist/site`) | GitHub Pages | Pages, the free-lesson list, plans, account page, admin page. Contains **no** paid lesson text, lab code or exercise code. |
| Supabase database | Supabase | Accounts, products, prices, discount codes, orders, access ("entitlements"), and the protected course content. Row-level security decides who can read each lesson, lab or exercise. |
| Edge functions | Supabase | `checkout` (prices and codes are worked out here, never in the browser), `stripe-webhook` (the only thing that turns a payment into access), `billing-portal`, `admin-billing` (refunds and cancellations). |
| Stripe | Stripe | Card payments, subscriptions, payment plans, receipts, the customer billing portal. |

Access is never decided by the browser or by local storage. A learner gets a course only when Stripe sends a
signed webhook saying the payment succeeded, the amount and currency match the order, and the database records it.

## Two repositories

The source folder holds the full course content. Anything in a **public** GitHub repository can be read by anyone,
including its history. So:

1. **Source repository: private.** Everything in this zip (`prosperity-academy-source.zip`).
2. **Website repository: public.** Only the contents of `dist/site` (`prosperity-academy-public-site.zip`).

Your current public repository's history already contains the full course content from earlier uploads. Before
you take payments, either make that repository private and publish the site from a new public repository, or
delete and recreate it with only `dist/site`. Making it private on a free GitHub plan turns GitHub Pages off for
it, which is why the site needs its own public repository.

## Step 1. Stripe (test mode)

1. Create an account at stripe.com. Stay in **test mode** (Stripe may call it a sandbox). Do not activate live payments.
2. **Developers → API keys**: copy the **Secret key**. It starts with `sk_test_`. You will paste it into Supabase in step 5, nowhere else.
3. **Settings → Billing → Customer portal**: turn on the test-mode portal. Allow customers to update payment methods,
   view invoices and cancel subscriptions (cancel at end of period is the safest choice).
4. **Settings → Public details**: add your business name and support email; they appear on receipts and Checkout.

## Step 2. Supabase project

1. Create a project at supabase.com. Note the **Project URL** and the **anon / publishable key**
   (Project Settings → API). The anon key is meant to be public; the **service role / secret key is not** and must never go in the website.
2. **SQL Editor**: open `supabase/migrations/20261227000000_payments_and_access.sql`, paste all of it, run it.
   Then do the same with `supabase/migrations/20261231000000_videos.sql` (course videos).
3. **SQL Editor**: paste and run `supabase/seed.sql` (courses, modules, products, placeholder prices, codes, free items).
4. **Authentication → URL Configuration**: set **Site URL** to your public site address
   (for example `https://yourname.github.io/academy/`) and add the same address under **Redirect URLs**.
5. **Authentication → Sign In / Providers → Email**: keep **Confirm email** on.
6. **Authentication → Emails**: Supabase's built-in email is for testing only and sends very few messages.
   Before real learners sign up, connect your own email provider (SMTP).

## Step 3. Edge functions

Either way works.

**Without installing anything (dashboard):** for each of `checkout`, `stripe-webhook`, `billing-portal`, `admin-billing`, `video-access`:
1. **Edge Functions → Deploy a new function → Via editor**.
2. Name it exactly as above.
3. Replace the editor's code with the matching file from `dist/functions/<name>/index.ts` and deploy.
4. In the function's settings, turn **off** "Enforce JWT verification" (or "Verify JWT"). This is required for
   `stripe-webhook` (Stripe does not send a Supabase token; the function checks Stripe's signature instead).
   The others check the learner's or admin's sign-in themselves, so turn it off for them too.

**With the Supabase CLI** (on your computer, from the source folder):
```bash
npx supabase login
```
```bash
npx supabase link --project-ref YOUR-PROJECT-REF
```
```bash
npx supabase functions deploy
```
`supabase/config.jsonc` already turns JWT verification off for the five functions.

## Step 4. Stripe webhook

1. Stripe **Developers → Webhooks** (Workbench → Event destinations) → **Add endpoint**.
2. URL: `https://YOUR-PROJECT-REF.supabase.co/functions/v1/stripe-webhook`
3. Events:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`,
   `checkout.session.expired`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.created`,
   `customer.subscription.updated`, `customer.subscription.deleted`, `charge.refunded`,
   `charge.dispute.created`, `charge.dispute.closed`.
4. Copy the endpoint's **Signing secret** (`whsec_…`).

## Step 5. Function secrets

Supabase **Edge Functions → Secrets** (Manage secrets). Add:

| Name | Value |
| --- | --- |
| `STRIPE_SECRET_KEY` | your `sk_test_…` key |
| `STRIPE_WEBHOOK_SECRET` | the `whsec_…` signing secret |
| `SITE_URL` | your public site address, e.g. `https://yourname.github.io/academy` |
| `ALLOWED_ORIGINS` | optional: extra site addresses allowed to call the functions, comma-separated |

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided to functions automatically.
**Do not add `LIVE_PAYMENTS_APPROVED`.** Without it, the functions refuse any live Stripe key and ignore live-mode events.

## Step 6. Website settings and build

1. Edit `js/config.js`: fill in `supabaseUrl` and `supabaseAnonKey`. Leave `testMode: true`.
2. On a computer with Node.js 18 or later, in the source folder:
   ```bash
   npm install
   ```
   ```bash
   npm run build
   ```
   This writes `dist/site` (the public website), `dist/content-items.json` (protected content) and
   `dist/functions` (the single-file functions). The build stops if it finds paid lesson text in the public files.
3. Upload the **contents** of `dist/site` to the public website repository (keep the folders).

If you cannot run Node: `prosperity-academy-public-site.zip` is an already-built `dist/site` (put your two values into its
`js/config.js` before uploading), and `prosperity-academy-setup-files.zip` holds `content-items.json` and the
function files. **Never upload the setup files to the public repository:** `content-items.json` is the paid content.

## Step 7. First administrator and content

1. On your site, open **Sign in → Create a free account** and sign up with your own email.
2. Supabase **SQL Editor**, with your email:
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'you@example.com');
   ```
3. Open `admin.html` on your site, sign in, go to **Content upload**, choose `dist/content-items.json`, upload.
4. **Products & prices**: replace the placeholder prices with yours. **Discount codes**: review `FOUNDING25` and `WELCOME10`.

Further admins can be made from **Users & access** in the admin page.

## Step 8. Course videos (Bunny Stream)

The 60 course videos play from Bunny Stream. Their Bunny ids and transcripts are kept in the database,
and the `video-access` function gives a viewing link that expires only to accounts allowed to watch:
any signed-in account for the 7 videos in the free modules, otherwise the course that holds the video.
Until a video is uploaded and listed in `js/content/videos.js`, the site shows it as "planned".

1. **Bunny (you, it costs money).** Create an account at bunny.net, then **Stream → Add video library**.
   In the library's **Security** page:
   - turn on **Embed view token authentication**;
   - under **Allowed referrers**, add your site's domain (for example `yourname.github.io`).

   Keep the library's **API key** (API page; it uploads videos) and the **Token authentication key**
   (Security page; it signs viewing links) private. They are different keys. Never put either in a file
   in the repository or in a chat.
2. **Function secrets.** Supabase **Edge Functions → Secrets**, add:

   | Name | Value |
   | --- | --- |
   | `BUNNY_LIBRARY_ID` | the library's id (a number, shown on its API page) |
   | `BUNNY_TOKEN_KEY` | the library's **Token authentication key** |
   | `VIDEO_LINK_HOURS` | optional: how long a viewing link lasts, 0.25 to 24 hours (default 4) |

   Then deploy `video-access` as in Step 3, if you have not already.
3. **Upload.** On a computer that has the rendered videos (`video/out/`), in the `video` folder:
   ```bash
   BUNNY_LIBRARY_ID=123456 BUNNY_API_KEY=your-library-api-key node scripts/upload-bunny.mjs --all
   ```
   It uploads each landscape video with its English captions, records the Bunny ids in
   `video/hosted.json` (not secret), skips anything already uploaded, and lists the uploaded videos
   in `js/content/videos.js`. Add `--dry-run` first to see what it will do.
4. **Database and site.** If your project was set up before the videos migration existed, run
   `supabase/migrations/20261231000000_videos.sql` in the **SQL Editor** first. In the source folder run
   `npm run build`, then run the new `supabase/seed.sql` in the **SQL Editor**. It stores the Bunny ids and
   keeps the prices, codes and settings you changed in the admin page. It does put back the starting free
   items, so if you made one of them paid in the admin page, make it paid again. Upload `dist/site` to the
   public repository as in Step 6.
5. **Check.** Signed in with a free account, a video in **The Investor's Foundation → Module 1** plays and
   a video in **Strategic Trader → Module 6** shows the paywall. Also try one of the links from a site that
   is not on your allowed referrers list: Bunny should refuse it.

## What the admin page changes without code

| Tab | Changes |
| --- | --- |
| Products & prices | Names, descriptions, badges, on/off sale, prices, sale ("was") prices, payment plans, subscription prices |
| Bundle contents | Which courses each pathway or bundle unlocks |
| Course availability | Stop selling a course (owners keep access) |
| Free & Practice Lab items | Which items are free with an account; which labs come with the Practice Lab |
| Discount codes | Percent or amount off, dates, limits, products, payment options, founding-member codes |
| Settings | Upgrade-credit percent, grace days, what happens when a plan payment fails, support email |
| Orders & refunds | Purchase records, refunds through Stripe, cancel subscriptions |
| Users & access | Find learners, grant or remove access (scholarships, support), admin roles |
| Content upload | Replace the protected content after a rebuild |
| Audit log | Every admin change and refund request, and Stripe events that failed |

## Placeholder prices in the seed

| Product | Price |
| --- | --- |
| The Independent Investor | $49 |
| The Strategic Trader | $79 |
| The Market Analyst | $99 |
| Bonus course | $29 |
| Investor Pathway (Investor + Bonus) | $69 (was $78) |
| Trader Pathway (Trader + Analyst + Bonus) | $169 (was $207), or 3 × $59 |
| Prosperity All-Access Pass (all courses + Practice Lab) | $219 (was $256), or 4 × $59 |
| Practice Lab | $9 a month, or $79 a year |

These are placeholders, not a pricing recommendation. Set your own in the admin page.

## How the purchase options behave

- **Free account:** the first module of each course (46 items) opens after sign-in. Under-13s are told a parent must create the account.
- **Single courses, pathways, the pass:** one payment; access opens when Stripe confirms.
- **Payment plans:** a monthly Stripe subscription that stops itself after the last payment. Access opens with the first payment.
  If a payment fails, access pauses (setting `installment_failed_policy`) and returns when it is paid. If Stripe gives up, the plan ends and access is removed.
- **Practice Lab:** monthly or annual subscription; access lasts to the end of each paid period plus `subscription_grace_days`.
- **Codes:** checked on the server. Per-person and total limits, dates, products and payment options are enforced. Founding-member codes mark the buyer.
- **Upgrade credit:** what a learner paid for courses counts towards a pathway or pass that contains them (setting `upgrade_credit_percent`).
- **Refunds:** from the admin page. A full refund removes the access that order gave once Stripe confirms it, and restores any upgrade credit it used.
- **Disputes (chargebacks):** access from that order is paused when a dispute opens. When it closes, decide in **Users & access** whether to restore it.
- **Purchases need an adult:** the buyer must confirm they are 18 or older (a parent or guardian for a student). It is recorded on the order.
