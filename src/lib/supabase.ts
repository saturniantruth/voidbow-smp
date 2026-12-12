
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://apmdqupwdmypmmwvdehk.supabase.co';
const supabaseKey = 'sb_publishable_uHXB7SuNNGzuBWWF4EaYtA_WV-m94UZ';

export const isSupabaseConfigured = true;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
