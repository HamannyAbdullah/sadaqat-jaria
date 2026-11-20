import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Real project fallback credentials
const DEFAULT_SUPABASE_URL = 'https://ouxcfaljrfrjdzwivnwl.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_zTHq69vhgdfIKBjSb3pjUg_mmWEnJkk';

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL;
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  DEFAULT_SUPABASE_KEY;

let cachedClient: SupabaseClient | null = null;

/**
 * Lazy initialization:
 * Do NOT call createClient at the top-level of this module.
 * Instead, call getSupabase() strictly inside request handlers at runtime.
 */
export function getSupabase(): SupabaseClient | null {
  if (cachedClient) {
    return cachedClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    DEFAULT_SUPABASE_KEY;

  if (!url || !key || url.includes('placeholder') || key.includes('placeholder')) {
    return null;
  }

  try {
    cachedClient = createClient(url, key, {
      auth: {
        persistSession: typeof window !== 'undefined',
      },
    });
    return cachedClient;
  } catch (err) {
    console.warn('Failed to initialize Supabase client at runtime:', err);
    return null;
  }
}

/**
 * Runtime check to verify real credentials exist before executing queries
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    DEFAULT_SUPABASE_KEY;

  return Boolean(
    url &&
    key &&
    !url.includes('placeholder') &&
    !key.includes('placeholder') &&
    !url.includes('your-project-id') &&
    !key.includes('your-anon-key')
  );
}

/**
 * Lazy Proxy for backward compatibility.
 * Allows `supabase.from(...)` syntax to work seamlessly without creating any client during build!
 */
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabase();
    if (!client) {
      throw new Error('Supabase client is not configured at runtime.');
    }
    const val = (client as any)[prop];
    return typeof val === 'function' ? val.bind(client) : val;
  },
});
