import { createClient } from '@supabase/supabase-js';
export const supabase = createClient(
  'https://gmmxmxzgpjztzdukbyzdv.supabase.co',
  'sb_publishable_fT7HXec1JA8YiQu9U76S5A_TImRBPa5',
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
);
