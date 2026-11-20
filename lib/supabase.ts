import { createClient } from '@supabase/supabase-js';

// Fallback placeholders strictly used during build time if environment variables are not set
const BUILD_PLACEHOLDER_URL = 'https://placeholder.supabase.co';
const BUILD_PLACEHOLDER_KEY = 'placeholder-anon-key';

// Real default credentials for this project to ensure instant connectivity
const DEFAULT_SUPABASE_URL = 'https://ouxcfaljrfrjdzwivnwl.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_zTHq69vhgdfIKBjSb3pjUg_mmWEnJkk';

export const supabaseUrl: string =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  DEFAULT_SUPABASE_URL ||
  BUILD_PLACEHOLDER_URL;

export const supabaseKey: string =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  DEFAULT_SUPABASE_KEY ||
  BUILD_PLACEHOLDER_KEY;

// التحقق من توافر المفاتيح الحقيقية في وقت التشغيل (Runtime)
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes('placeholder') &&
  !supabaseKey.includes('placeholder') &&
  !supabaseUrl.includes('your-project-id') &&
  !supabaseKey.includes('your-anon-key')
);

// عميل Supabase الآمن بنسبة 100% عند البناء: لا يُطلق خطأ supabaseUrl is required مطلقاً
export const supabase = createClient(
  supabaseUrl || BUILD_PLACEHOLDER_URL,
  supabaseKey || BUILD_PLACEHOLDER_KEY,
  {
    auth: {
      persistSession: typeof window !== 'undefined',
    },
  }
);
