/* Public settings for the website.
   The Supabase URL and the anon (publishable) key are designed to be public: paid content is
   protected by row-level security in the database, not by hiding this key.
   NEVER put a Stripe secret key, a webhook secret or the Supabase service-role key in this file. */
window.ACADEMY_CONFIG = {
  supabaseUrl: '',      // Supabase: Project Settings > API > Project URL, e.g. https://abcd1234.supabase.co
  supabaseAnonKey: '',  // Supabase: Project Settings > API Keys > anon public (or publishable) key
  functionsUrl: '',     // leave blank to use supabaseUrl + /functions/v1
  testMode: true,       // shows the "Stripe test mode" notice; set to false only after go-live approval
  supportEmail: ''      // shown on the plans and account pages
};
