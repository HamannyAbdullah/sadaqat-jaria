import { createClient } from '@supabase/supabase-js';

const FALLBACK_SUPABASE_URL = 'https://ouxcfaljrfrjdzwivnwl.supabase.co';
const FALLBACK_SUPABASE_KEY = 'sb_publishable_zTHq69vhgdfIKBjSb3pjUg_mmWEnJkk';

export const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || FALLBACK_SUPABASE_URL;

export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  FALLBACK_SUPABASE_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes('your-project-id') &&
  !supabaseKey.includes('your-anon-key')
);

// عميل Supabase الآمن للاستخدام عبر السيرفر والمتصفح
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: typeof window !== 'undefined',
  },
});
