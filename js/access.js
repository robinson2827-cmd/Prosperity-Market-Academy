/* Accounts, course access and payments in the browser.
   This file decides only what to SHOW. What a user may open is decided by the database:
   protected lessons, labs and exercises are rows in content_items that Supabase row-level
   security returns only to accounts with access. Payments are verified on the server by the
   Stripe webhook. Nothing here (or in localStorage) grants access. */
const ACCESS = (() => {
  const cfg = window.ACADEMY_CONFIG || {};
  // Preview mode: the full source folder (with all content in its files) and no Supabase settings.
  const local = !Object.values(LESSONS).some(l => l.locked);
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
  const sb = configured ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
    auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
  const fnUrl = (cfg.functionsUrl || (cfg.supabaseUrl || '') + '/functions/v1').replace(/\/+$/, '');

  const A = {
    cfg, local, configured, sb, ready: false, session: null,
    info: { signed_in: false, courses: [], all: false, lab: false, admin: false },
    cat: { products: [], prices: [], pc: [], free: new Set(), lab: new Set(), courses: [] },
    loaded: new Set(), modsLoaded: new Set(), recovery: false,
  };
  const key = (k, id) => k + ':' + id;

  A.init = async () => {
    if (!sb) { A.ready = true; return; }
    sb.auth.onAuthStateChange((ev, session) => {
      if (ev === 'PASSWORD_RECOVERY') { A.recovery = true; location.hash = 'reset'; }
      if (ev === 'SIGNED_OUT') { location.hash = 'home'; location.reload(); }  // drop any protected content from memory
      if (ev === 'SIGNED_IN' && A.ready && !A.session) { A.session = session; A.refresh().then(() => { A.modsLoaded.clear(); window.render?.(); }); }
      A.session = session;
    });
    const { data } = await sb.auth.getSession();
    A.session = data.session;
    if (location.search.includes('code=')) history.replaceState(null, '', location.pathname + location.hash);
    await Promise.all([A.refresh(), A.loadCatalog()]);
    A.ready = true;
  };
  A.refresh = async () => {
    if (!sb) return;
    const { data, error } = await sb.rpc('my_access');
    A.info = !error && data ? { courses: [], ...data } : { signed_in: false, courses: [] };
  };
  // Re-check access now and then as the learner moves around, so a purchase confirmed or access
  // granted elsewhere shows up without a reload.
  A.maybeRefresh = async force => {
    if (!sb || !A.ready || (!force && Date.now() - (A._t || 0) < 5000)) return;
    A._t = Date.now();
    const before = JSON.stringify(A.info);
    await A.refresh();
    if (JSON.stringify(A.info) !== before) { A.modsLoaded.clear(); window.render?.(); }
  };
  A.loadCatalog = async () => {
    const [p, pr, pc, f, l, c] = await Promise.all([
      sb.from('products').select('*').order('sort'), sb.from('prices').select('*').order('sort'),
      sb.from('product_courses').select('*'), sb.from('free_items').select('*'), sb.from('lab_items').select('*'),
      sb.from('courses').select('*').order('sort')]);
    A.cat = { products: p.data || [], prices: pr.data || [], pc: pc.data || [], courses: c.data || [],
      free: new Set((f.data || []).map(r => r.module_id + '/' + key(r.kind, r.item_id))),
      lab: new Set((l.data || []).map(r => r.module_id + '/' + key(r.kind, r.item_id))) };
  };

  // ---------------------------------------------------------------- what to show as open
  A.has = (kind, id) => local || A.loaded.has(key(kind, id));
  A.isFree = (m, kind, id) => A.cat.free.has(m.id + '/' + key(kind, id));
  A.isLab = (m, kind, id) => A.cat.lab.has(m.id + '/' + key(kind, id));
  A.ownsCourse = cid => local || A.info.all || (A.info.courses || []).includes(cid);
  A.moduleReady = m => local || !sb || A.modsLoaded.has(m.id);
  A.freeCount = m => ['lessons', 'labs', 'ex'].reduce((n, k) => n + m.built[k].filter(id => A.isFree(m, k === 'lessons' ? 'lesson' : k === 'labs' ? 'lab' : 'ex', id)).length, 0);

  function install(row) {
    const k = key(row.kind, row.item_id);
    if (A.loaded.has(k)) return;
    if (row.kind === 'lesson') {
      const d = JSON.parse(row.payload);
      Object.assign(LESSONS[row.item_id] = LESSONS[row.item_id] || {}, d.lesson, { locked: false });
      if (d.simple) SIMPLE[row.item_id] = d.simple;
    } else {
      // Course code written by the academy's admins, served by the academy's own database.
      const fn = new Function('return ' + row.payload)();
      (row.kind === 'lab' ? LABS : EX)[row.item_id] = fn;
    }
    A.loaded.add(k);
  }
  A.loadModule = async m => {
    if (A.moduleReady(m)) return;
    if (A.session) {
      const { data, error } = await sb.from('content_items').select('kind,item_id,payload').eq('module_id', m.id);
      if (error) throw error;
      (data || []).forEach(install);
    }
    A.modsLoaded.add(m.id);
  };

  // ---------------------------------------------------------------- accounts
  const redirect = () => location.origin + location.pathname;
  A.signUp = async (email, password, age, name) => {
    const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: redirect(), data: { age_group: age, display_name: name || '' } } });
    if (error) throw error;
    return data;
  };
  A.signIn = async (email, password) => { const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; };
  A.signOut = () => sb.auth.signOut();
  A.resetPassword = async email => { const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirect() }); if (error) throw error; };
  A.setPassword = async password => { const { error } = await sb.auth.updateUser({ password }); if (error) throw error; A.recovery = false; };
  A.user = () => A.session?.user || null;

  // ---------------------------------------------------------------- server functions
  A.fn = async (name, body) => {
    const r = await fetch(`${fnUrl}/${name}`, { method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: cfg.supabaseAnonKey, Authorization: `Bearer ${A.session?.access_token || ''}` },
      body: JSON.stringify(body || {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
    return j;
  };
  A.quote = (price_id, code) => A.fn('checkout', { action: 'quote', price_id, code: code || undefined });
  A.checkout = async (price_id, code) => {
    const r = await A.fn('checkout', { action: 'checkout', price_id, code: code || undefined, confirm_adult: true });
    if (r.fulfilled) return r;
    if (!/^https:\/\//.test(r.url || '')) throw new Error('Checkout could not start.');
    location.assign(r.url);
    return r;
  };
  // What to SHOW as open for a hosted video; the video-access function makes the real check.
  A.canWatch = (m, id) => local || !!(A.info.signed_in && (A.info.admin || A.isFree(m, 'video', id) || A.ownsCourse(m.c.id)));
  A.video = id => A.fn('video-access', { video: id });
  A.portal = async () => { const r = await A.fn('billing-portal', {}); location.assign(r.url); };
  A.history = async () => {
    const [o, s, e] = await Promise.all([
      sb.from('orders').select('*').order('created_at', { ascending: false }),
      sb.from('subscriptions').select('*'),
      sb.from('entitlements').select('*').order('created_at', { ascending: false })]);
    return { orders: o.data || [], subs: s.data || [], ents: e.data || [] };
  };

  // ---------------------------------------------------------------- offers
  A.product = id => A.cat.products.find(p => p.id === id);
  A.pricesFor = pid => A.cat.prices.filter(p => p.product_id === pid && p.active);
  A.coursesOf = p => p.all_courses ? A.cat.courses.map(c => c.id) : A.cat.pc.filter(r => r.product_id === p.id).map(r => r.course_id);
  A.offersFor = cid => A.cat.products.filter(p => p.kind !== 'practice_lab' && A.coursesOf(p).includes(cid) && A.pricesFor(p.id).length);
  return A;
})();

const cents2usd = c => (c / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: c % 100 ? 2 : 0 });
const priceLine = p => p.kind === 'one_time' ? cents2usd(p.amount_cents) : p.kind === 'installment' ? `${p.installments} × ${cents2usd(p.amount_cents)}`
  : `${cents2usd(p.amount_cents)} / ${p.kind === 'monthly' ? 'month' : 'year'}`;
