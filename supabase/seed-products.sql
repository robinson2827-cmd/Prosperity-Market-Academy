-- Starting products, prices, codes and settings. "on conflict do nothing" keeps any changes
-- made later in the admin page. Every price here is a PLACEHOLDER for testing.

insert into public.products (id, kind, name, description, badge, active, all_courses, includes_lab, sort) values
  ('course-investor', 'course', 'The Independent Investor', 'Course 1: money, markets, accounts, analysis and building a long-term portfolio.', null, true, false, false, 10),
  ('course-trader', 'course', 'The Strategic Trader', 'Course 2: futures basics, candles, structure and the opening range breakout model, all in simulation.', null, true, false, false, 20),
  ('course-analyst', 'course', 'The Market Analyst', 'Course 3: multi-timeframe analysis, supply and demand, liquidity, volume profile and system building.', null, true, false, false, 30),
  ('course-bonus', 'course', 'From Education to Execution', 'Bonus course: brokers, platforms, prop firm rules, simulators and a personal readiness plan.', null, true, false, false, 40),
  ('investor-pathway', 'bundle', 'Investor Pathway', 'The Independent Investor plus From Education to Execution.', null, true, false, false, 50),
  ('trader-pathway', 'bundle', 'Trader Pathway', 'The Strategic Trader, The Market Analyst and From Education to Execution.', null, true, false, false, 60),
  ('all-access', 'pass', 'Prosperity All-Access Pass', 'Every course, including future courses, plus the Practice Lab.', 'Best value', true, true, true, 70),
  ('practice-lab', 'practice_lab', 'Practice Lab', 'The simulators and replays from every course, for ongoing practice.', null, true, false, true, 80)
on conflict (id) do nothing;

insert into public.product_courses (product_id, course_id) values
  ('course-investor', 'investor'), ('course-trader', 'trader'), ('course-analyst', 'analyst'), ('course-bonus', 'bonus'),
  ('investor-pathway', 'investor'), ('investor-pathway', 'bonus'),
  ('trader-pathway', 'trader'), ('trader-pathway', 'analyst'), ('trader-pathway', 'bonus')
on conflict do nothing;

insert into public.prices (id, product_id, kind, amount_cents, compare_at_cents, installments, label, sort) values
  ('00000000-0000-4000-8000-000000000101', 'course-investor', 'one_time', 4900, null, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000102', 'course-trader', 'one_time', 7900, null, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000103', 'course-analyst', 'one_time', 9900, null, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000104', 'course-bonus', 'one_time', 2900, null, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000105', 'investor-pathway', 'one_time', 6900, 7800, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000106', 'trader-pathway', 'one_time', 16900, 20700, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000107', 'trader-pathway', 'installment', 5900, null, 3, '3 monthly payments', 2),
  ('00000000-0000-4000-8000-000000000108', 'all-access', 'one_time', 21900, 25600, null, 'One payment', 1),
  ('00000000-0000-4000-8000-000000000109', 'all-access', 'installment', 5900, null, 4, '4 monthly payments', 2),
  ('00000000-0000-4000-8000-000000000110', 'practice-lab', 'monthly', 900, null, null, 'Monthly', 1),
  ('00000000-0000-4000-8000-000000000111', 'practice-lab', 'annual', 7900, 10800, null, 'Annual', 2)
on conflict (id) do nothing;

insert into public.discount_codes (code, description, kind, value, max_redemptions, founding_member, sub_duration, active) values
  ('FOUNDING25', 'Founding member: 25% off, first 100 members', 'percent', 25, 100, true, 'once', true),
  ('WELCOME10', 'Sample promotion (inactive): 10% off one-time purchases', 'percent', 10, null, false, 'once', false)
on conflict (code) do nothing;
update public.discount_codes set price_kinds = '{one_time}' where code = 'WELCOME10' and price_kinds is null;

insert into public.settings (key, value) values
  ('upgrade_credit_percent', '100'),
  ('subscription_grace_days', '3'),
  ('installment_failed_policy', '"suspend"'),
  ('support_email', '""')
on conflict (key) do nothing;
