-- Database tests for course access and billing state.
-- Run against a LOCAL database only (it creates and removes test users):
--   psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -v ON_ERROR_STOP=1 -f supabase/tests/access_and_billing.sql
\set QUIET on
\pset tuples_only on
\pset format unaligned
begin;

create function pg_temp.ok(c boolean, label text) returns void language plpgsql as $$
begin
  if c is not true then raise exception 'FAILED: %', label; end if;
  raise notice 'ok: %', label;
end $$;
create function pg_temp.fails(sql text, label text) returns void language plpgsql as $$
begin
  begin execute sql; exception when others then raise notice 'ok: % (refused: %)', label, sqlerrm; return; end;
  raise exception 'FAILED: % (was allowed)', label;
end $$;
create function pg_temp.as_user(u uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('sub', u, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
end $$;
create function pg_temp.as_anon() returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  execute 'set local role anon';
end $$;
create function pg_temp.reset() returns void language plpgsql as $$
begin
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
end $$;
grant execute on all functions in schema pg_temp to anon, authenticated;

insert into auth.users (id, email, aud, role, raw_user_meta_data) values
  ('11111111-1111-4111-8111-111111111111', 'student@test.local', 'authenticated', 'authenticated', '{"age_group":"13-17"}'),
  ('22222222-2222-4222-8222-222222222222', 'buyer@test.local', 'authenticated', 'authenticated', '{"age_group":"18+"}'),
  ('33333333-3333-4333-8333-333333333333', 'admin@test.local', 'authenticated', 'authenticated', '{"age_group":"18+"}');
update public.profiles set role = 'admin' where id = '33333333-3333-4333-8333-333333333333';

select pg_temp.ok((select count(*) = 3 from public.profiles where id in
  ('11111111-1111-4111-8111-111111111111','22222222-2222-4222-8222-222222222222','33333333-3333-4333-8333-333333333333')),
  'a profile is created for each new account');

-- ------------------------------------------------ visitors and free accounts
select pg_temp.as_anon();
select pg_temp.ok((select count(*) from public.content_items) = 0, 'a visitor who is not signed in gets no content, not even free items');
select pg_temp.ok((select count(*) from public.products) = 8, 'a visitor can see the active products');
select pg_temp.ok((select count(*) from public.discount_codes) = 0, 'a visitor cannot list discount codes');
select pg_temp.reset();

select pg_temp.as_user('11111111-1111-4111-8111-111111111111');
select pg_temp.ok((select count(*) from public.content_items) = (select count(*) from public.free_items where kind <> 'video'),
  'a free account gets exactly the free items');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'trader-6') = 0, 'a free account gets nothing from a paid module');
select pg_temp.ok((select (public.my_access()->>'signed_in')::boolean and jsonb_array_length(public.my_access()->'courses') = 0), 'my_access shows no courses yet');
select pg_temp.fails($$insert into public.entitlements (user_id, scope, course_id, source) values (auth.uid(), 'course', 'trader', 'admin')$$,
  'a student cannot give themselves an entitlement');
select pg_temp.fails($$update public.profiles set role = 'admin' where id = auth.uid()$$, 'a student cannot make themselves an admin');
select pg_temp.fails($$select public.fulfil_order(gen_random_uuid(), 'x', null, null, null, 0, 'usd')$$, 'a student cannot call the fulfilment function');
select pg_temp.fails($$select public.upgrade_credit(auth.uid(), 'all-access')$$, 'a student cannot call the internal credit function');
select pg_temp.fails($$select public.has_course(auth.uid(), 'trader')$$, 'a student cannot call has_course directly');
select pg_temp.fails($$select public.admin_grant(auth.uid(), 'all', null, null, 'hack')$$, 'a student cannot use the admin grant function');
update public.prices set amount_cents = 50 where true;  -- RLS silently matches no rows
select pg_temp.reset();
select pg_temp.ok((select min(amount_cents) from public.prices) >= 900, 'the price update by a student changed nothing');

select pg_temp.as_user('11111111-1111-4111-8111-111111111111');
update public.profiles set display_name = 'Jada' where id = auth.uid();
select pg_temp.ok((select display_name = 'Jada' from public.profiles where id = auth.uid()), 'a student can change their own display name');
select pg_temp.ok((select count(*) from public.orders) = 0, 'a student sees no orders before buying');
select pg_temp.reset();

-- ------------------------------------------------ a one-time course purchase
insert into public.orders (id, user_id, product_id, price_id, price_kind, currency, list_cents, total_cents, amount_due_cents, stripe_session_id)
values ('a0000000-0000-4000-8000-000000000001', '22222222-2222-4222-8222-222222222222', 'course-trader',
        '00000000-0000-4000-8000-000000000102', 'one_time', 'usd', 7900, 7900, 7900, 'cs_test_1');
select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'trader-6') = 0, 'a pending order does not open the course');
select pg_temp.reset();

select pg_temp.fails($$select public.fulfil_order('a0000000-0000-4000-8000-000000000001', 'cs_other', 'pi_1', null, 'cus_1', 7900, 'usd')$$,
  'fulfilment is refused if the Checkout session does not match the order');
select pg_temp.fails($$select public.fulfil_order('a0000000-0000-4000-8000-000000000001', 'cs_test_1', 'pi_1', null, 'cus_1', 100, 'usd')$$,
  'fulfilment is refused if the amount paid does not match');
select pg_temp.ok(public.fulfil_order('a0000000-0000-4000-8000-000000000001', 'cs_test_1', 'pi_1', null, 'cus_1', 7900, 'usd') = 'fulfilled', 'a matching payment fulfils the order');
select pg_temp.ok(public.fulfil_order('a0000000-0000-4000-8000-000000000001', 'cs_test_1', 'pi_1', null, 'cus_1', 7900, 'usd') = 'already_processed', 'fulfilling twice does nothing the second time');
select pg_temp.ok((select count(*) = 1 from public.entitlements where order_id = 'a0000000-0000-4000-8000-000000000001'), 'exactly one entitlement was granted');

select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'trader-6') > 0, 'after payment the buyer gets the course content');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'analyst-6') = 0, 'but not another course');
select pg_temp.ok((public.my_access()->'courses') ? 'trader', 'my_access lists the course');
select pg_temp.ok((select count(*) = 1 from public.orders), 'the buyer sees their own order');
select pg_temp.reset();
select pg_temp.as_user('11111111-1111-4111-8111-111111111111');
select pg_temp.ok((select count(*) = 0 from public.orders), 'another student cannot see that order');
select pg_temp.ok((select count(*) = 0 from public.entitlements), 'or that entitlement');
select pg_temp.reset();

-- ------------------------------------------------ upgrade credit towards a bundle, then a refund
select pg_temp.ok((public.upgrade_credit('22222222-2222-4222-8222-222222222222', 'trader-pathway')->>'available_cents')::int = 7900,
  'the trader course counts as credit towards the Trader Pathway');
select pg_temp.ok((public.upgrade_credit('22222222-2222-4222-8222-222222222222', 'investor-pathway')->>'available_cents')::int = 0,
  'but not towards the Investor Pathway, which does not include it');
select pg_temp.ok((public.upgrade_credit('22222222-2222-4222-8222-222222222222', 'all-access')->>'available_cents')::int = 7900,
  'and it counts towards the All-Access Pass');
update public.settings set value = '50' where key = 'upgrade_credit_percent';
select pg_temp.ok((public.upgrade_credit('22222222-2222-4222-8222-222222222222', 'all-access')->>'available_cents')::int = 3950,
  'the credit percentage setting is applied');
update public.settings set value = '100' where key = 'upgrade_credit_percent';

insert into public.orders (id, user_id, product_id, price_kind, currency, list_cents, credit_cents, total_cents, amount_due_cents,
                           credit_source_orders, stripe_session_id)
values ('a0000000-0000-4000-8000-000000000002', '22222222-2222-4222-8222-222222222222', 'trader-pathway', 'one_time', 'usd',
        16900, 7900, 9000, 9000, '{a0000000-0000-4000-8000-000000000001}', 'cs_test_2');
select pg_temp.ok(public.fulfil_order('a0000000-0000-4000-8000-000000000002', 'cs_test_2', 'pi_2', null, 'cus_1', 9000, 'usd') = 'fulfilled', 'the upgrade is fulfilled');
select pg_temp.ok((select credit_consumed_by = 'a0000000-0000-4000-8000-000000000002' from public.orders where id = 'a0000000-0000-4000-8000-000000000001'),
  'the course order is marked as used for credit');
select pg_temp.ok((public.upgrade_credit('22222222-2222-4222-8222-222222222222', 'all-access')->>'available_cents')::int = 0,
  'credit cannot be used twice');

select pg_temp.ok(public.record_refund('pi_2', 4000) = 'partially_refunded', 'a partial refund keeps access');
select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'analyst-6') > 0, 'access continues after a partial refund');
select pg_temp.reset();
select pg_temp.ok(public.record_refund('pi_2', 9000) = 'refunded_access_revoked', 'a full refund revokes access');
select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'analyst-6') = 0, 'after a full refund of the bundle the analyst course is closed');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'trader-6') > 0, 'but the separately bought trader course stays open');
select pg_temp.reset();
select pg_temp.ok((select credit_consumed_by is null from public.orders where id = 'a0000000-0000-4000-8000-000000000001'),
  'the refunded upgrade gives the credit back');

-- ------------------------------------------------ installments
insert into public.orders (id, user_id, product_id, price_kind, currency, list_cents, total_cents, amount_due_cents, installments_total, stripe_session_id)
values ('a0000000-0000-4000-8000-000000000003', '11111111-1111-4111-8111-111111111111', 'all-access', 'installment', 'usd', 23600, 23600, 5900, 4, 'cs_test_3');
-- invoice.paid can arrive before checkout.session.completed
select pg_temp.ok(public.record_invoice_payment('a0000000-0000-4000-8000-000000000003', 'in_1', 'pi_i1', 5900, now() + interval '1 month') = 'installment_recorded', 'first installment recorded');
select pg_temp.ok(public.record_invoice_payment('a0000000-0000-4000-8000-000000000003', 'in_1', 'pi_i1', 5900, now() + interval '1 month') = 'duplicate', 'the same invoice is not counted twice');
select pg_temp.ok(public.fulfil_order('a0000000-0000-4000-8000-000000000003', 'cs_test_3', null, 'sub_inst', 'cus_2', 5900, 'usd') = 'fulfilled', 'installment order fulfilled');
select pg_temp.as_user('11111111-1111-4111-8111-111111111111');
select pg_temp.ok((public.my_access()->>'all')::boolean and (public.my_access()->>'lab')::boolean, 'the pass opens all courses and the Practice Lab');
select pg_temp.reset();
select pg_temp.ok(public.record_invoice_failed('a0000000-0000-4000-8000-000000000003') = 'installment_access_suspended', 'a failed installment suspends access');
select pg_temp.as_user('11111111-1111-4111-8111-111111111111');
select pg_temp.ok((select count(*) from public.content_items) = (select count(*) from public.free_items where kind <> 'video'), 'while suspended, only free items open');
select pg_temp.reset();
select pg_temp.ok(public.record_invoice_payment('a0000000-0000-4000-8000-000000000003', 'in_2', 'pi_i2', 5900, now() + interval '2 months') = 'installment_recorded', 'the retried payment succeeds');
select pg_temp.ok((select bool_and(status = 'active') from public.entitlements where order_id = 'a0000000-0000-4000-8000-000000000003'), 'and access is restored');
select pg_temp.ok(public.record_invoice_payment('a0000000-0000-4000-8000-000000000003', 'in_3', 'pi_i3', 5900, now() + interval '3 months') = 'installment_recorded', 'third installment');
select pg_temp.ok(public.record_invoice_payment('a0000000-0000-4000-8000-000000000003', 'in_4', 'pi_i4', 5900, now() + interval '4 months') = 'installments_complete', 'the last installment completes the plan');
select pg_temp.ok((select status = 'installments_complete' and paid_cents = 23600 from public.orders where id = 'a0000000-0000-4000-8000-000000000003'), 'the order shows the full amount paid');
select pg_temp.ok(public.record_subscription('a0000000-0000-4000-8000-000000000003', 'sub_inst', 'canceled', null, false) = 'subscription_recorded',
  'cancelling the finished plan in Stripe does not remove access');
select pg_temp.ok((select bool_and(status = 'active' and ends_at is null) from public.entitlements where order_id = 'a0000000-0000-4000-8000-000000000003'), 'access stays for good');

insert into public.orders (id, user_id, product_id, price_kind, currency, list_cents, total_cents, amount_due_cents, installments_total, stripe_session_id)
values ('a0000000-0000-4000-8000-000000000004', '22222222-2222-4222-8222-222222222222', 'trader-pathway', 'installment', 'usd', 17700, 17700, 5900, 3, 'cs_test_4');
select public.fulfil_order('a0000000-0000-4000-8000-000000000004', 'cs_test_4', null, 'sub_def', 'cus_1', 5900, 'usd');
select public.record_invoice_payment('a0000000-0000-4000-8000-000000000004', 'in_d1', 'pi_d1', 5900, now() + interval '1 month');
select pg_temp.ok(public.record_subscription('a0000000-0000-4000-8000-000000000004', 'sub_def', 'canceled', null, false) = 'installments_defaulted',
  'an installment plan cancelled before it is paid off is marked defaulted');
select pg_temp.ok((select bool_and(status = 'revoked') from public.entitlements where order_id = 'a0000000-0000-4000-8000-000000000004'), 'and its access is removed');

-- ------------------------------------------------ Practice Lab subscription
insert into public.orders (id, user_id, product_id, price_kind, currency, list_cents, total_cents, amount_due_cents, stripe_session_id)
values ('a0000000-0000-4000-8000-000000000005', '22222222-2222-4222-8222-222222222222', 'practice-lab', 'monthly', 'usd', 900, 900, 900, 'cs_test_5');
select public.fulfil_order('a0000000-0000-4000-8000-000000000005', 'cs_test_5', null, 'sub_lab', 'cus_1', 900, 'usd');
select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok((select count(*) from public.content_items c join public.lab_items l using (module_id, kind, item_id)) = (select count(*) from public.lab_items),
  'a Practice Lab subscriber gets every Practice Lab item');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'bonus-5' and kind = 'lesson') = 0, 'but not the lessons of courses they do not own');
select pg_temp.reset();
select public.record_invoice_payment('a0000000-0000-4000-8000-000000000005', 'in_l1', 'pi_l1', 900, now() + interval '1 month');
select pg_temp.ok((select ends_at > now() + interval '1 month' from public.entitlements where order_id = 'a0000000-0000-4000-8000-000000000005'),
  'a renewal extends access to the end of the paid period plus grace days');
select pg_temp.ok(public.record_invoice_failed('a0000000-0000-4000-8000-000000000005') = 'subscription_payment_failed', 'a failed renewal keeps the paid period');
select pg_temp.ok(public.record_subscription('a0000000-0000-4000-8000-000000000005', 'sub_lab', 'canceled', null, false) = 'subscription_ended', 'cancellation ends the subscription');
select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok(not (public.my_access()->>'lab')::boolean, 'the Practice Lab closes when the subscription ends');
select pg_temp.reset();

-- ------------------------------------------------ disputes
select pg_temp.ok(public.record_dispute('pi_1', true) = 'access_suspended', 'a dispute suspends the order''s access');
select pg_temp.as_user('22222222-2222-4222-8222-222222222222');
select pg_temp.ok((select count(*) from public.content_items where module_id = 'trader-6') = 0, 'while the dispute is open');
select pg_temp.reset();

-- ------------------------------------------------ admin
select pg_temp.as_user('33333333-3333-4333-8333-333333333333');
update public.prices set amount_cents = 5900 where id = '00000000-0000-4000-8000-000000000101';
select pg_temp.ok((select amount_cents = 5900 from public.prices where id = '00000000-0000-4000-8000-000000000101'), 'an admin can change a price');
update public.products set active = false where id = 'course-bonus';
select pg_temp.ok((select count(*) from public.discount_codes) = 2, 'an admin can see discount codes');
select pg_temp.ok((select count(*) from public.content_items) = 348, 'an admin can read all content');
select pg_temp.ok(public.admin_grant('11111111-1111-4111-8111-111111111111', 'course', 'analyst', null, 'scholarship') is not null, 'an admin can grant a course');
select pg_temp.fails($$select public.admin_set_role('33333333-3333-4333-8333-333333333333', 'student')$$, 'an admin cannot remove their own admin role');
select pg_temp.ok((select count(*) from public.admin_list_users('test.local')) = 3, 'an admin can search accounts');
select pg_temp.ok((select count(*) > 0 from public.audit_log where table_name = 'prices' and actor = '33333333-3333-4333-8333-333333333333'), 'admin changes are recorded in the audit log');
select pg_temp.reset();
select pg_temp.as_anon();
select pg_temp.ok((select count(*) from public.products where id = 'course-bonus') = 0, 'a deactivated product is hidden from visitors');
select pg_temp.ok((select count(*) from public.prices where product_id = 'course-bonus') = 0, 'and so are its prices');
select pg_temp.reset();

-- ------------------------------------------------ course videos (checked by the video-access function)
insert into auth.users (id, email, aud, role, raw_user_meta_data) values
  ('44444444-4444-4444-8444-444444444444', 'viewer@test.local', 'authenticated', 'authenticated', '{"age_group":"18+"}'),
  ('55555555-5555-4555-8555-555555555555', 'analyst@test.local', 'authenticated', 'authenticated', '{"age_group":"18+"}');
insert into public.entitlements (user_id, scope, course_id, source) values ('55555555-5555-4555-8555-555555555555', 'course', 'analyst', 'admin');
select pg_temp.ok((select count(*) from public.videos) = 60, 'every finished video has a row');
select pg_temp.ok((select count(*) from public.free_items where kind = 'video') = 7, 'the seven videos in the free modules are free');
select pg_temp.ok(public.can_watch('44444444-4444-4444-8444-444444444444', 'investor-1-v1'), 'any account can watch a free video');
select pg_temp.ok(not public.can_watch('44444444-4444-4444-8444-444444444444', 'trader-6-v1'), 'an account without the course cannot watch a paid video');
select pg_temp.ok(not public.can_watch(null, 'investor-1-v1'), 'nobody signed out can watch, not even a free video');
select pg_temp.ok(not public.can_watch('44444444-4444-4444-8444-444444444444', 'no-such-video'), 'an unknown video is refused');
select pg_temp.ok(public.can_watch('55555555-5555-4555-8555-555555555555', 'analyst-9-v1'), 'a granted course opens its videos');
select pg_temp.ok(not public.can_watch('55555555-5555-4555-8555-555555555555', 'trader-6-v1'), 'but not the videos of another course');
select pg_temp.ok(not public.can_watch('22222222-2222-4222-8222-222222222222', 'trader-6-v1'), 'a suspended course does not open its videos');
select pg_temp.ok(public.can_watch('33333333-3333-4333-8333-333333333333', 'trader-6-v1'), 'an admin can watch any video');
select pg_temp.as_user('44444444-4444-4444-8444-444444444444');
select pg_temp.fails($$select public.can_watch(auth.uid(), 'trader-6-v1')$$, 'a learner cannot call the video check from the browser');
select pg_temp.ok((select count(*) from public.videos) = 0, 'a learner cannot read video ids or transcripts directly');
select pg_temp.fails($$insert into public.free_items (module_id, kind, item_id) values ('trader-6', 'video', 'trader-6-v1')$$, 'a learner cannot make a video free');
update public.videos set bunny_id = 'learner-swap' where id = 'trader-6-v1';
select pg_temp.reset();
select pg_temp.ok((select bunny_id is distinct from 'learner-swap' from public.videos where id = 'trader-6-v1'), 'a learner cannot change a video');
select pg_temp.as_anon();
select pg_temp.ok((select count(*) from public.videos) = 0, 'a visitor cannot read the video table');
select pg_temp.reset();
select pg_temp.as_user('33333333-3333-4333-8333-333333333333');
select pg_temp.ok((select count(*) from public.videos) = 60, 'an admin can read the video table');
select pg_temp.reset();

\echo
\echo All database tests passed.
rollback;
