# Testing payments and access

Four automated suites, plus a manual test-mode checklist on your real Supabase and Stripe test accounts.

## Automated suites (run by the developer; all passing on 30 Dec 2026)

| Suite | File | Checks | What it covers |
| --- | --- | --- | --- |
| Database rules | `supabase/tests/access_and_billing.sql` | 89 | Visitors and free accounts cannot read paid content; learners cannot grant themselves access, change prices or read others' orders; session, amount and currency checks; duplicate webhooks; upgrade credit; refunds; payment plans (pause, restore, finish, default); Practice Lab renewal and cancellation; disputes; admin powers and the audit log; who may watch each course video, and that learners cannot read video ids or transcripts. |
| Payment functions | `supabase/tests/functions/flow_test.ts` | 14 steps | Sign-in and origin checks; server-side quotes (browser amounts ignored); codes; adult confirmation; Stripe Checkout parameters validated by Stripe's official mock server (stripe-mock); signed webhooks; bad signatures refused; duplicates ignored; wrong amounts not fulfilled; installment plan end to end, including both Stripe invoice formats; subscription with a first-payment discount; refunds admin-only and applied on Stripe's confirmation; course availability; live keys refused without approval. |
| Video access | `supabase/tests/functions/video_test.ts` | 6 steps | Sign-in, origin and key checks; a free video returns a link that matches Bunny's signing formula and expires in four hours; paid videos refused without the course and after a payment-plan pause; videos not yet uploaded; the database check cannot be called from the browser. |
| Browser | `supabase/tests/e2e/site.cjs` | 46 | The real website in Chromium: preview copy, signed-out locks, no paid content in the page, sign-up with the age question, free lessons, paid locks, direct database reads refused, local-storage tampering ignored, checkout with a code, access only after the signed webhook, purchase history, upgrade credit, admin page refused to non-admins, admin price change, new code, bundle grid, course availability, manual access grant, refund request, audit log, course videos (free one plays with a signed link and transcript, paid one locked until bought, signed-out prompt), no script errors. |

### Running them locally

Needs Docker, the Supabase CLI, Deno and Node with Playwright.

```bash
npx supabase start
```
```bash
docker run -d --name stripemock -p 12111:12111 stripe/stripe-mock
```
```bash
npx supabase db reset
```
Load the content (`dist/content-items.json`) into the local database, for example through the admin page's Content upload.
```bash
psql postgresql://postgres:postgres@127.0.0.1:54322/postgres -f supabase/tests/access_and_billing.sql
```
```bash
deno test -A supabase/tests/functions/flow_test.ts
```
```bash
deno test -A supabase/tests/functions/video_test.ts
```
For the browser suite: serve `dist/site` on port 8080 with a `js/config.js` pointing at the local Supabase and
`functionsUrl: 'http://127.0.0.1:8787/functions/v1'`, serve the source folder on 8081, start
`deno run -A supabase/tests/functions/dev_server.ts`, reset the database, then:
```bash
node supabase/tests/e2e/site.cjs
```

The automated suites use a stand-in for Stripe. They do not prove the setup on your accounts; the checklist below does.

## Manual test-mode checklist (on your Supabase and Stripe test accounts)

Use Stripe's test cards. Any future expiry date, any CVC, any postcode.

| Card | Behaviour |
| --- | --- |
| 4242 4242 4242 4242 | Succeeds |
| 4000 0025 0000 3155 | Asks for 3-D Secure authentication |
| 4000 0000 0000 9995 | Declined (insufficient funds) |
| 4000 0000 0000 0341 | Saves, then later charges fail (use for payment-plan failures) |

Tick each item and note the date.

**Accounts**
- [ ] Sign up 18+, confirm the email, sign in, sign out
- [ ] Sign up 13 to 17; the account page shows the age group; checkout still asks for an adult
- [ ] Choosing "12 or younger" does not create an account
- [ ] Password reset email arrives and the new password works

**Access**
- [ ] Signed out: free lessons ask to sign in; paid lessons are locked
- [ ] Free account: module 1 items of each course open; others locked
- [ ] Practice Lab page: locked for a free account

**One-time purchase**
- [ ] Buy a single course with 4242; access opens on the account page within seconds
- [ ] Stripe Dashboard → Webhooks: the events show 200 responses
- [ ] Stripe receipt email arrives (Stripe sends test receipts only if enabled)
- [ ] Declined card (9995): no access, order not shown as paid
- [ ] Close Checkout without paying: no access; the order expires after 30 minutes

**Codes and credit**
- [ ] FOUNDING25 takes 25% off; the account shows "Founding member"; the same person cannot use it twice
- [ ] An expired or switched-off code is refused with a clear message
- [ ] After buying The Strategic Trader, the Trader Pathway shows the upgrade credit; buying it opens the Analyst and Bonus courses

**Payment plan**
- [ ] Buy the Trader Pathway on 3 payments with 4242; access opens after the first
- [ ] Stripe Dashboard: use a test clock (Billing → Test clocks) to advance a month; the second payment is recorded
- [ ] With card 0341: a failed payment pauses access; paying it restores access
- [ ] After the last payment the Stripe subscription ends by itself and access stays

**Practice Lab**
- [ ] Subscribe monthly; Practice Lab items open (not the course lessons)
- [ ] Cancel from Manage billing; access lasts to the end of the period, then ends

**Refunds and admin**
- [ ] Admin page: refund a one-time order; after Stripe confirms, access is removed
- [ ] Partial refund: order shows "Partly refunded"; access stays
- [ ] Refund one payment of a plan
- [ ] Change a price; the plans page and Checkout show the new price
- [ ] Switch a course off sale; it cannot be bought; owners keep it
- [ ] Grant and remove access by hand; both appear in the audit log
- [ ] A non-admin account opening admin.html sees "not an administrator" and can change nothing

**Course videos** (after SETUP.md Step 8)
- [ ] Signed out, a video step shows the lock and asks for a free account
- [ ] Free account: a Module 1 video plays, with captions and the transcript
- [ ] Free account: a paid course's video shows the paywall
- [ ] After a test purchase, that course's videos play
- [ ] Copy a video's link from the page and open it a day later: Bunny refuses it (the link expired)
- [ ] Change one character of the link's `token`: Bunny refuses it
- [ ] Embed the link on a page outside your allowed referrers: Bunny refuses it

**Security spot checks**
- [ ] View the public site's source: no lesson text beyond titles, no lab code (`js/content/lessons.js` is a short list of titles)
- [ ] `js/config.js` holds only the Supabase URL and anon key
- [ ] Sending a fake webhook to the function URL (for example with curl) is refused with "Invalid signature"
