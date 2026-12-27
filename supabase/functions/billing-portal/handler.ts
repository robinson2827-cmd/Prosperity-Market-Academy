// POST {}: opens the Stripe customer portal so the signed-in user can update a card,
// download receipts, or cancel a subscription. Configure the portal in the Stripe dashboard.
import { handle, json, requireUser, stripe, siteUrl, HttpError } from '../_shared/common.ts';

export const handler = handle(async (req) => {
  const { user, db } = await requireUser(req);
  const { data } = await db.from('profiles').select('stripe_customer_id').eq('id', user.id).single();
  if (!data?.stripe_customer_id) throw new HttpError(404, 'There is no billing account yet. It is created with your first purchase.');
  const session = await stripe().billingPortal.sessions.create({ customer: data.stripe_customer_id, return_url: `${siteUrl()}/#account` });
  return json(req, { url: session.url });
});
