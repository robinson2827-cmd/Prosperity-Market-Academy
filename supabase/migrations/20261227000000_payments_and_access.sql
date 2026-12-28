-- Prosperity Market Academy: accounts, catalog, payments and course access.
--
-- Security model
--  * Paid lesson text, lab code and exercise code live in content_items. Row-level security
--    returns a row only to an admin, to a signed-in user for a free item, or to a user with an
--    active entitlement. The public website files do not contain this content.
--  * Entitlements, orders, payments and subscriptions are written only by the service role
--    (the Stripe webhook and checkout functions) or by admin-only functions. Students can read
--    their own rows and nothing else.
--  * Admins (profiles.role = 'admin') edit the catalog, prices, bundles, codes and settings
--    through RLS policies; every change is recorded in audit_log.

-- ---------------------------------------------------------------- profiles and roles
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'student' check (role in ('student','admin')),
  display_name text check (char_length(display_name) <= 80),
  age_group text check (age_group in ('13-17','18+')),
  founding_member boolean not null default false,
  stripe_customer_id text unique,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, age_group)
  values (new.id,
          left(coalesce(new.raw_user_meta_data->>'display_name',''), 80),
          case when new.raw_user_meta_data->>'age_group' in ('13-17','18+') then new.raw_user_meta_data->>'age_group' end)
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

-- ---------------------------------------------------------------- catalog and content
create table public.courses (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  name text not null,
  sort int not null default 0,
  available boolean not null default true   -- false: cannot be bought; existing owners keep access
);
create table public.modules (
  id text primary key,
  course_id text not null references public.courses on delete cascade,
  n int not null,
  title text not null
);
create table public.content_items (
  module_id text not null references public.modules on delete cascade,
  item_id text not null,
  kind text not null check (kind in ('lesson','lab','ex')),
  title text not null,
  payload text not null,
  updated_at timestamptz not null default now(),
  primary key (module_id, kind, item_id)
);
create table public.free_items (
  module_id text not null references public.modules on delete cascade,
  kind text not null check (kind in ('lesson','lab','ex')),
  item_id text not null,
  primary key (module_id, kind, item_id)
);
create table public.lab_items (
  module_id text not null references public.modules on delete cascade,
  kind text not null default 'lab' check (kind in ('lab','ex')),
  item_id text not null,
  primary key (module_id, kind, item_id)
);

-- ---------------------------------------------------------------- products and prices
create table public.products (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  kind text not null check (kind in ('course','bundle','pass','practice_lab')),
  name text not null,
  description text not null default '',
  badge text,
  active boolean not null default false,
  all_courses boolean not null default false,   -- pass: every course, including future ones
  includes_lab boolean not null default false,  -- also grants the Practice Lab
  sort int not null default 0,
  updated_at timestamptz not null default now()
);
create table public.product_courses (
  product_id text not null references public.products on delete cascade,
  course_id text not null references public.courses on delete cascade,
  primary key (product_id, course_id)
);
create table public.prices (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products on delete restrict,
  kind text not null check (kind in ('one_time','monthly','annual','installment')),
  amount_cents int not null check (amount_cents >= 50 and amount_cents <= 10000000),  -- per payment
  compare_at_cents int check (compare_at_cents is null or compare_at_cents > 0),     -- "was" price for sales
  currency text not null default 'usd' check (currency ~ '^[a-z]{3}$'),
  installments int check (installments between 2 and 24),
  label text,
  active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  constraint installment_count check ((kind = 'installment') = (installments is not null))
);

create table public.discount_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9_-]{3,32}$'),
  description text not null default '',
  kind text not null check (kind in ('percent','amount')),
  value int not null check (value > 0),
  applies_to text[],          -- product ids; null = all products
  price_kinds text[],         -- e.g. {one_time}; null = all
  starts_at timestamptz,
  ends_at timestamptz,
  max_redemptions int check (max_redemptions > 0),
  per_user_limit int not null default 1 check (per_user_limit > 0),
  founding_member boolean not null default false,
  sub_duration text not null default 'once' check (sub_duration in ('once','forever','repeating')),
  sub_duration_months int check (sub_duration_months between 1 and 36),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint percent_range check (kind <> 'percent' or value <= 100)
);

create table public.settings (
  key text primary key,
  value jsonb not null
);

-- ---------------------------------------------------------------- orders, payments, access
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete restrict,
  product_id text not null references public.products,
  price_id uuid references public.prices,
  price_kind text not null check (price_kind in ('one_time','monthly','annual','installment')),
  currency text not null,
  list_cents int not null,          -- full list price (all installments)
  discount_cents int not null default 0,
  credit_cents int not null default 0,
  total_cents int not null,         -- what the learner agreed to pay in total (first period for subscriptions)
  amount_due_cents int not null,    -- what this Checkout session must collect
  installments_total int,
  code_id uuid references public.discount_codes,
  credit_source_orders uuid[] not null default '{}',
  credit_consumed_by uuid references public.orders,
  status text not null default 'pending' check (status in (
    'pending','paid','active','installments_active','installments_complete','installments_defaulted',
    'refunded','partially_refunded','failed','expired','cancelled','ended')),
  disputed boolean not null default false,
  buyer_confirmed_adult boolean not null default false,  -- the buyer confirmed they are 18+ (a parent or guardian for a minor)
  paid_cents int not null default 0,
  refunded_cents int not null default 0,
  stripe_session_id text unique,
  stripe_payment_intent_id text,
  stripe_subscription_id text,
  stripe_customer_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index on public.orders (user_id);
create index on public.orders (stripe_payment_intent_id);
create index on public.orders (stripe_subscription_id);

create table public.invoice_payments (
  invoice_id text primary key,
  order_id uuid not null references public.orders,
  payment_intent_id text,
  amount_cents int not null,
  refunded_cents int not null default 0,
  period_end timestamptz,
  paid_at timestamptz not null default now()
);
create index on public.invoice_payments (payment_intent_id);

create table public.entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  scope text not null check (scope in ('course','all','practice_lab')),
  course_id text references public.courses,
  source text not null check (source in ('purchase','subscription','installment','admin','free_upgrade')),
  order_id uuid references public.orders,
  status text not null default 'active' check (status in ('active','suspended','revoked')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  note text,
  created_at timestamptz not null default now(),
  constraint course_scope check ((scope = 'course') = (course_id is not null))
);
create index on public.entitlements (user_id);
create index on public.entitlements (order_id);

create table public.subscriptions (
  stripe_subscription_id text primary key,
  user_id uuid not null references auth.users,
  order_id uuid not null references public.orders,
  status text not null,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.code_redemptions (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.discount_codes,
  user_id uuid not null references auth.users,
  order_id uuid not null unique references public.orders,
  created_at timestamptz not null default now()
);

create table public.webhook_events (
  id text primary key,          -- Stripe event id: processing is idempotent
  type text not null,
  livemode boolean not null default false,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  error text
);

create table public.audit_log (
  id bigserial primary key,
  actor uuid,
  action text not null,
  table_name text,
  row_key text,
  before jsonb,
  after jsonb,
  at timestamptz not null default now()
);

-- ---------------------------------------------------------------- access checks
create or replace function public.has_course(p_uid uuid, p_course text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.entitlements e
    where e.user_id = p_uid and e.status = 'active'
      and e.starts_at <= now() and (e.ends_at is null or e.ends_at > now())
      and ((e.scope = 'course' and e.course_id = p_course) or e.scope = 'all'))
$$;
create or replace function public.has_lab(p_uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.entitlements e
    where e.user_id = p_uid and e.status = 'active' and e.scope = 'practice_lab'
      and e.starts_at <= now() and (e.ends_at is null or e.ends_at > now()))
$$;
create or replace function public.can_read_item(p_module text, p_kind text, p_item text) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
       public.is_admin()
    or exists (select 1 from public.free_items f where f.module_id = p_module and f.kind = p_kind and f.item_id = p_item)
    or public.has_course(auth.uid(), (select course_id from public.modules where id = p_module))
    or (exists (select 1 from public.lab_items l where l.module_id = p_module and l.kind = p_kind and l.item_id = p_item)
        and public.has_lab(auth.uid())))
$$;

-- What the signed-in user can open, for the website's menus and lock icons.
-- The website uses this only for display: content itself is protected by RLS above.
create or replace function public.my_access() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then jsonb_build_object('signed_in', false) else jsonb_build_object(
    'signed_in', true,
    'admin', public.is_admin(),
    'all', exists (select 1 from public.entitlements e where e.user_id = auth.uid() and e.scope = 'all'
                   and e.status = 'active' and (e.ends_at is null or e.ends_at > now())),
    'lab', public.has_lab(auth.uid()),
    'courses', coalesce((select jsonb_agg(c.id) from public.courses c where public.has_course(auth.uid(), c.id)), '[]'::jsonb),
    'suspended', exists (select 1 from public.entitlements e where e.user_id = auth.uid() and e.status = 'suspended'),
    'age_group', (select age_group from public.profiles where id = auth.uid()),
    'founding_member', (select founding_member from public.profiles where id = auth.uid()))
  end
$$;

-- ---------------------------------------------------------------- row-level security
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.content_items enable row level security;
alter table public.free_items enable row level security;
alter table public.lab_items enable row level security;
alter table public.products enable row level security;
alter table public.product_courses enable row level security;
alter table public.prices enable row level security;
alter table public.discount_codes enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;
alter table public.invoice_payments enable row level security;
alter table public.entitlements enable row level security;
alter table public.subscriptions enable row level security;
alter table public.code_redemptions enable row level security;
alter table public.webhook_events enable row level security;
alter table public.audit_log enable row level security;

-- profiles: read own (admins read all); students may change only their display name.
create policy profiles_read on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy profiles_update_own on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_admin_update on public.profiles for update using (public.is_admin()) with check (public.is_admin());
revoke update on public.profiles from anon, authenticated;
grant update (display_name, age_group) on public.profiles to authenticated;
-- Admins change roles only through admin_set_role(), which checks is_admin().

-- public catalog
create policy courses_read on public.courses for select using (true);
create policy modules_read on public.modules for select using (true);
create policy free_read on public.free_items for select using (true);
create policy labitems_read on public.lab_items for select using (true);
create policy products_read on public.products for select using (active or public.is_admin());
create policy pc_read on public.product_courses for select using (true);
create policy prices_read on public.prices for select using (
  public.is_admin() or (active and exists (select 1 from public.products p where p.id = product_id and p.active)));

-- protected content
create policy content_read on public.content_items for select using (public.can_read_item(module_id, kind, item_id));

-- admin-managed tables
do $$ declare t text; begin
  foreach t in array array['courses','modules','content_items','free_items','lab_items','products',
                           'product_courses','prices','discount_codes','settings'] loop
    execute format('create policy %I on public.%I for insert with check (public.is_admin())', t||'_admin_ins', t);
    execute format('create policy %I on public.%I for update using (public.is_admin()) with check (public.is_admin())', t||'_admin_upd', t);
    execute format('create policy %I on public.%I for delete using (public.is_admin())', t||'_admin_del', t);
  end loop;
end $$;
create policy codes_admin_read on public.discount_codes for select using (public.is_admin());
create policy settings_admin_read on public.settings for select using (public.is_admin());

-- own billing records; writes only by the service role or admin functions
create policy orders_read on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy ent_read on public.entitlements for select using (user_id = auth.uid() or public.is_admin());
create policy subs_read on public.subscriptions for select using (user_id = auth.uid() or public.is_admin());
create policy inv_read on public.invoice_payments for select using (
  public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy red_read on public.code_redemptions for select using (user_id = auth.uid() or public.is_admin());
create policy wh_read on public.webhook_events for select using (public.is_admin());
create policy audit_read on public.audit_log for select using (public.is_admin());

-- ---------------------------------------------------------------- audit trail for admin edits
create or replace function public.audit_change() returns trigger
language plpgsql security definer set search_path = public as $$
declare k text;
begin
  k := coalesce(to_jsonb(coalesce(new, old))->>'id', to_jsonb(coalesce(new, old))->>'key',
                (to_jsonb(coalesce(new, old))->>'module_id') || '/' || (to_jsonb(coalesce(new, old))->>'kind') || '/' || (to_jsonb(coalesce(new, old))->>'item_id'),
                (to_jsonb(coalesce(new, old))->>'product_id') || '/' || (to_jsonb(coalesce(new, old))->>'course_id'));
  insert into public.audit_log (actor, action, table_name, row_key, before, after)
  values (auth.uid(), lower(tg_op), tg_table_name, k,
          case when tg_op <> 'INSERT' then to_jsonb(old) - 'payload' end,
          case when tg_op <> 'DELETE' then to_jsonb(new) - 'payload' end);
  return coalesce(new, old);
end $$;
do $$ declare t text; begin
  foreach t in array array['courses','free_items','lab_items','products','product_courses','prices',
                           'discount_codes','settings','entitlements','profiles'] loop
    execute format('create trigger %I after insert or update or delete on public.%I for each row execute function public.audit_change()', t||'_audit', t);
  end loop;
end $$;
-- content uploads are logged once per statement rather than once per row
create or replace function public.audit_content() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.audit_log (actor, action, table_name) values (auth.uid(), lower(tg_op), 'content_items');
  return null;
end $$;
create trigger content_items_audit after insert or update or delete on public.content_items
  for each statement execute function public.audit_content();

-- ---------------------------------------------------------------- billing state changes
-- These run only as the service role (from the Stripe webhook and checkout functions).

create or replace function public.grant_order_entitlements(p_order uuid) returns void
language plpgsql security definer set search_path = public as $$
declare o public.orders; p public.products; v_source text; v_ends timestamptz; v_grace int;
begin
  select * into o from public.orders where id = p_order;
  select * into p from public.products where id = o.product_id;
  v_source := case o.price_kind when 'one_time' then 'purchase' when 'installment' then 'installment' else 'subscription' end;
  if o.price_kind in ('monthly','annual') then
    v_grace := coalesce((select (value)::int from public.settings where key = 'subscription_grace_days'), 3);
    v_ends := coalesce((select max(period_end) from public.invoice_payments where order_id = o.id),
                       now() + case o.price_kind when 'monthly' then interval '1 month' else interval '1 year' end)
              + make_interval(days => v_grace);
  end if;
  if o.credit_cents > 0 and o.amount_due_cents = 0 and o.price_kind = 'one_time' then v_source := 'free_upgrade'; end if;

  if p.all_courses then
    insert into public.entitlements (user_id, scope, source, order_id, ends_at) values (o.user_id, 'all', v_source, o.id, v_ends);
  else
    insert into public.entitlements (user_id, scope, course_id, source, order_id, ends_at)
    select o.user_id, 'course', pc.course_id, v_source, o.id, v_ends from public.product_courses pc where pc.product_id = p.id;
  end if;
  if p.kind = 'practice_lab' or p.includes_lab then
    insert into public.entitlements (user_id, scope, source, order_id, ends_at) values (o.user_id, 'practice_lab', v_source, o.id, v_ends);
  end if;
end $$;

-- Called for checkout.session.completed (or async_payment_succeeded) after the signature check.
create or replace function public.fulfil_order(
  p_order uuid, p_session text, p_payment_intent text, p_subscription text, p_customer text,
  p_amount_total int, p_currency text) returns text
language plpgsql security definer set search_path = public as $$
declare o public.orders; c public.discount_codes;
begin
  select * into o from public.orders where id = p_order for update;
  if not found then raise exception 'order % not found', p_order; end if;
  if o.status <> 'pending' then return 'already_processed'; end if;
  if o.stripe_session_id is distinct from p_session then raise exception 'session does not match order'; end if;
  if p_amount_total is distinct from o.amount_due_cents then
    raise exception 'amount % does not match the order amount %', p_amount_total, o.amount_due_cents; end if;
  if lower(p_currency) is distinct from o.currency then raise exception 'currency does not match'; end if;

  update public.orders set
    status = case o.price_kind when 'one_time' then 'paid' when 'installment' then 'installments_active' else 'active' end,
    paid_at = now(),
    paid_cents = case when o.price_kind = 'one_time' then p_amount_total else paid_cents end,
    stripe_payment_intent_id = p_payment_intent,
    stripe_subscription_id = p_subscription,
    stripe_customer_id = coalesce(p_customer, stripe_customer_id)
  where id = o.id;

  perform public.grant_order_entitlements(o.id);

  if array_length(o.credit_source_orders, 1) > 0 then
    update public.orders set credit_consumed_by = o.id
    where id = any(o.credit_source_orders) and credit_consumed_by is null and user_id = o.user_id;
  end if;
  if o.code_id is not null then
    insert into public.code_redemptions (code_id, user_id, order_id) values (o.code_id, o.user_id, o.id) on conflict do nothing;
    select * into c from public.discount_codes where id = o.code_id;
    if c.founding_member then update public.profiles set founding_member = true where id = o.user_id; end if;
  end if;
  return 'fulfilled';
end $$;

-- A $0 one-time order (for example, upgrade credit covers the whole price): fulfilled without Stripe.
create or replace function public.fulfil_free_order(p_order uuid) returns text
language plpgsql security definer set search_path = public as $$
declare o public.orders;
begin
  select * into o from public.orders where id = p_order for update;
  if o.status <> 'pending' or o.amount_due_cents <> 0 or o.price_kind <> 'one_time' then raise exception 'not a free order'; end if;
  update public.orders set stripe_session_id = 'free_' || o.id where id = o.id;
  return public.fulfil_order(o.id, 'free_' || o.id, null, null, null, 0, o.currency);
end $$;

-- invoice.paid: installments and subscription renewals.
create or replace function public.record_invoice_payment(
  p_order uuid, p_invoice text, p_payment_intent text, p_amount int, p_period_end timestamptz) returns text
language plpgsql security definer set search_path = public as $$
declare o public.orders; n int; v_grace int;
begin
  select * into o from public.orders where id = p_order for update;
  if not found then raise exception 'order % not found', p_order; end if;
  insert into public.invoice_payments (invoice_id, order_id, payment_intent_id, amount_cents, period_end)
  values (p_invoice, o.id, p_payment_intent, p_amount, p_period_end) on conflict (invoice_id) do nothing;
  if not found then return 'duplicate'; end if;
  update public.orders set paid_cents = paid_cents + p_amount where id = o.id;

  if o.price_kind = 'installment' then
    select count(*) into n from public.invoice_payments where order_id = o.id and amount_cents > 0;
    update public.orders set status = case when n >= o.installments_total then 'installments_complete'
                                           when status = 'pending' then status else 'installments_active' end
    where id = o.id and status in ('pending','installments_active');
    update public.entitlements set status = 'active' where order_id = o.id and status = 'suspended'
      and not exists (select 1 from public.orders x where x.id = o.id and (x.disputed or x.status = 'refunded'));
    if n >= o.installments_total then return 'installments_complete'; end if;
    return 'installment_recorded';
  elsif o.price_kind in ('monthly','annual') then
    v_grace := coalesce((select (value)::int from public.settings where key = 'subscription_grace_days'), 3);
    update public.entitlements set status = 'active', ends_at = p_period_end + make_interval(days => v_grace)
    where order_id = o.id and status in ('active','suspended') and p_period_end is not null
      and not exists (select 1 from public.orders x where x.id = o.id and x.disputed);
    return 'renewal_recorded';
  end if;
  return 'ignored';
end $$;

-- invoice.payment_failed
create or replace function public.record_invoice_failed(p_order uuid) returns text
language plpgsql security definer set search_path = public as $$
declare o public.orders; v_policy text;
begin
  select * into o from public.orders where id = p_order;
  if not found then return 'unknown_order'; end if;
  if o.price_kind = 'installment' then
    v_policy := coalesce((select value #>> '{}' from public.settings where key = 'installment_failed_policy'), 'suspend');
    if v_policy = 'suspend' then
      update public.entitlements set status = 'suspended' where order_id = o.id and status = 'active';
      return 'installment_access_suspended';
    end if;
    return 'installment_failed_access_kept';
  end if;
  return 'subscription_payment_failed';  -- access lasts until the paid period (plus grace) ends
end $$;

-- customer.subscription.created / updated / deleted
create or replace function public.record_subscription(
  p_order uuid, p_subscription text, p_status text, p_period_end timestamptz, p_cancel_at_period_end boolean) returns text
language plpgsql security definer set search_path = public as $$
declare o public.orders;
begin
  select * into o from public.orders where id = p_order;
  if not found then raise exception 'order % not found', p_order; end if;
  insert into public.subscriptions (stripe_subscription_id, user_id, order_id, status, current_period_end, cancel_at_period_end, updated_at)
  values (p_subscription, o.user_id, o.id, p_status, p_period_end, coalesce(p_cancel_at_period_end, false), now())
  on conflict (stripe_subscription_id) do update set status = excluded.status,
    current_period_end = coalesce(excluded.current_period_end, public.subscriptions.current_period_end),
    cancel_at_period_end = excluded.cancel_at_period_end, updated_at = now();

  if p_status in ('canceled','unpaid','incomplete_expired') then
    if o.price_kind in ('monthly','annual') then
      update public.entitlements set ends_at = least(coalesce(ends_at, now()), now()) where order_id = o.id;
      update public.orders set status = 'ended' where id = o.id and status = 'active';
      return 'subscription_ended';
    elsif o.price_kind = 'installment' and o.status in ('installments_active','pending') then
      update public.entitlements set status = 'revoked', note = 'Installment plan ended before it was paid in full'
      where order_id = o.id and status <> 'revoked';
      update public.orders set status = 'installments_defaulted' where id = o.id;
      return 'installments_defaulted';
    end if;
  end if;
  return 'subscription_recorded';
end $$;

-- charge.refunded (p_refunded_total is the charge's cumulative amount_refunded)
create or replace function public.record_refund(p_payment_intent text, p_refunded_total int) returns text
language plpgsql security definer set search_path = public as $$
declare o public.orders; ip public.invoice_payments; v_ref int;
begin
  select * into o from public.orders where stripe_payment_intent_id = p_payment_intent and price_kind = 'one_time' for update;
  if found then
    update public.orders set refunded_cents = p_refunded_total,
      status = case when p_refunded_total >= paid_cents then 'refunded' else 'partially_refunded' end
    where id = o.id;
    if p_refunded_total >= o.paid_cents then
      update public.entitlements set status = 'revoked', note = 'Refunded' where order_id = o.id;
      update public.orders set credit_consumed_by = null where credit_consumed_by = o.id;  -- credit can be used again
      return 'refunded_access_revoked';
    end if;
    return 'partially_refunded';
  end if;

  select * into ip from public.invoice_payments where payment_intent_id = p_payment_intent for update;
  if not found then return 'unknown_payment'; end if;
  update public.invoice_payments set refunded_cents = p_refunded_total where invoice_id = ip.invoice_id;
  select sum(refunded_cents) into v_ref from public.invoice_payments where order_id = ip.order_id;
  select * into o from public.orders where id = ip.order_id for update;
  update public.orders set refunded_cents = v_ref where id = o.id;
  if v_ref >= o.paid_cents then
    update public.orders set status = 'refunded' where id = o.id;
    update public.entitlements set status = 'revoked', note = 'Refunded' where order_id = o.id;
    return 'refunded_access_revoked';
  end if;
  update public.orders set status = case when status in ('installments_complete','paid') then 'partially_refunded' else status end where id = o.id;
  return 'partially_refunded';
end $$;

-- charge.dispute.created: suspend access while the dispute is open.
create or replace function public.record_dispute(p_payment_intent text, p_open boolean) returns text
language plpgsql security definer set search_path = public as $$
declare v_order uuid;
begin
  select id into v_order from public.orders where stripe_payment_intent_id = p_payment_intent;
  if v_order is null then select order_id into v_order from public.invoice_payments where payment_intent_id = p_payment_intent; end if;
  if v_order is null then return 'unknown_payment'; end if;
  update public.orders set disputed = p_open where id = v_order;
  if p_open then
    update public.entitlements set status = 'suspended', note = 'Payment disputed' where order_id = v_order and status = 'active';
    return 'access_suspended';
  end if;
  return 'dispute_closed';  -- an admin decides whether to restore access
end $$;

create or replace function public.expire_order(p_order uuid) returns text
language sql security definer set search_path = public as $$
  update public.orders set status = 'expired' where id = p_order and status = 'pending' returning 'expired'
$$;

-- Credit from courses bought on their own that a bundle or pass would include.
create or replace function public.upgrade_credit(p_user uuid, p_product text) returns jsonb
language sql stable security definer set search_path = public as $$
  with tgt as (select * from public.products where id = p_product),
  src as (
    select o.id, o.paid_cents - o.refunded_cents as net
    from public.orders o join public.products sp on sp.id = o.product_id
    where o.user_id = p_user and sp.kind = 'course' and o.credit_consumed_by is null and not o.disputed
      and o.price_kind in ('one_time','installment')
      and o.status in ('paid','partially_refunded','installments_complete')
      and (select kind from tgt) in ('bundle','pass')
      and exists (select 1 from public.product_courses pc where pc.product_id = o.product_id
                  and ((select all_courses from tgt)
                       or pc.course_id in (select course_id from public.product_courses where product_id = p_product))))
  select jsonb_build_object(
    'available_cents', coalesce((select sum(greatest(net,0)) from src), 0)
                       * coalesce((select (value)::int from public.settings where key = 'upgrade_credit_percent'), 100) / 100,
    'orders', coalesce((select jsonb_agg(id) from src), '[]'::jsonb))
$$;

-- How many times a code has been used or is held by an unfinished checkout.
create or replace function public.code_usage(p_code uuid, p_user uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'total', (select count(*) from public.code_redemptions where code_id = p_code)
           + (select count(*) from public.orders where code_id = p_code and status = 'pending' and created_at > now() - interval '2 hours'),
    'by_user', (select count(*) from public.code_redemptions where code_id = p_code and user_id = p_user)
             + (select count(*) from public.orders where code_id = p_code and user_id = p_user and status = 'pending'
                and created_at > now() - interval '2 hours'))
$$;

-- ---------------------------------------------------------------- admin functions
create or replace function public.admin_list_users(p_query text) returns table (
  id uuid, email text, created_at timestamptz, role text, age_group text, founding_member boolean)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query select u.id, u.email::text, u.created_at, p.role, p.age_group, p.founding_member
    from auth.users u left join public.profiles p on p.id = u.id
    where p_query is null or u.email ilike '%' || p_query || '%'
    order by u.created_at desc limit 100;
end $$;

create or replace function public.admin_grant(p_user uuid, p_scope text, p_course text, p_ends timestamptz, p_note text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid;
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  insert into public.entitlements (user_id, scope, course_id, source, ends_at, note)
  values (p_user, p_scope, case when p_scope = 'course' then p_course end, 'admin', p_ends, p_note) returning id into v;
  return v;
end $$;

create or replace function public.admin_set_entitlement(p_id uuid, p_status text, p_note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  if p_status not in ('active','suspended','revoked') then raise exception 'bad status'; end if;
  update public.entitlements set status = p_status, note = coalesce(p_note, note) where id = p_id;
end $$;

create or replace function public.admin_set_role(p_user uuid, p_role text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  if p_role not in ('student','admin') then raise exception 'bad role'; end if;
  if p_user = auth.uid() and p_role <> 'admin' then raise exception 'you cannot remove your own admin role'; end if;
  update public.profiles set role = p_role where id = p_user;
end $$;

-- ---------------------------------------------------------------- function permissions
-- Postgres lets everyone execute new functions; lock the billing ones to the service role.
do $$ declare f text; begin
  foreach f in array array[
    'grant_order_entitlements(uuid)', 'fulfil_order(uuid,text,text,text,text,int,text)', 'fulfil_free_order(uuid)',
    'record_invoice_payment(uuid,text,text,int,timestamptz)', 'record_invoice_failed(uuid)',
    'record_subscription(uuid,text,text,timestamptz,boolean)', 'record_refund(text,int)', 'record_dispute(text,boolean)',
    'expire_order(uuid)', 'upgrade_credit(uuid,text)', 'code_usage(uuid,uuid)', 'has_course(uuid,text)', 'has_lab(uuid)',
    'handle_new_user()', 'audit_change()', 'audit_content()'] loop
    execute format('revoke execute on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
end $$;
-- Note: has_course/has_lab are still usable inside RLS policies, because can_read_item and
-- my_access are SECURITY DEFINER and run as their owner.
revoke execute on function public.my_access() from public, anon;
grant execute on function public.my_access() to anon, authenticated;
revoke execute on function public.can_read_item(text,text,text) from public;
grant execute on function public.can_read_item(text,text,text) to anon, authenticated;
