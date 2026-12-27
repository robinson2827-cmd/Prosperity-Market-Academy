# Go-live checklist

**Live payments are OFF.** They stay off until every item below is done and you approve going live.
Two separate locks keep them off:

1. The functions refuse a live Stripe key (`sk_live_…` or `rk_live_…`) unless the secret `LIVE_PAYMENTS_APPROVED` is set to `yes`.
2. The webhook ignores live-mode events while that secret is not set.

## Before going live

**Testing**
- [ ] Every item in [TESTING.md](TESTING.md) "Manual test-mode checklist" ticked on your real test accounts
- [ ] Webhook events in Stripe test mode all return 200, with none stuck in the admin page's "Stripe events that failed"

**Security**
- [ ] The source repository is private; the public repository holds only `dist/site`
- [ ] The old public repository's history (which contains the full course) is private, deleted or replaced
- [ ] No secret key appears in any file in either repository (search for `sk_`, `whsec_`, `service_role`)
- [ ] Only people you trust have the admin role (Users & access)
- [ ] Supabase: your account uses two-factor sign-in; Stripe: same
- [ ] Optional: ask someone independent to review the database rules and functions

**Legal and policy (get professional advice)**
- [ ] Terms of service and a privacy policy, linked from the site
- [ ] A written refund policy, stated on the plans page (set `support_email` in Settings and in `js/config.js`)
- [ ] Children's privacy: the site accepts 13 to 17-year-olds and tells under-13s to have a parent create the account. Confirm with a lawyer what COPPA (US) and any other countries' rules require, including parental consent and data collected.
- [ ] Purchases are made by adults: confirmed with a checkbox and recorded on each order. Confirm this is enough where you sell.
- [ ] Sales tax / VAT: decide whether to turn on Stripe Tax
- [ ] Wording stays educational: no profit promises, simulated practice only, not financial advice

**Email**
- [ ] Your own email provider (SMTP) connected in Supabase Authentication, with your domain
- [ ] Confirmation and password-reset emails tested from that provider

**Stripe account**
- [ ] Business details and bank account completed, live payments activated by Stripe
- [ ] Customer portal configured in live mode the same way as in test mode
- [ ] Statement descriptor set (how the charge appears on bank statements)

## Switching on (only after approval)

1. Stripe, in **live** mode: copy the live secret key; add a live webhook endpoint with the same URL and events; copy its signing secret.
2. Supabase → Edge Functions → Secrets: replace `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` with the live values, and add `LIVE_PAYMENTS_APPROVED` = `yes`.
3. `js/config.js`: set `testMode: false`, rebuild, upload `dist/site`.
4. Make one small real purchase yourself, check access opens, then refund it from the admin page.

To switch live payments off again at any time, delete `LIVE_PAYMENTS_APPROVED` (or put the test keys back).
