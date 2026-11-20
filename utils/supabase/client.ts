import { createBrowserClient } from "@supabase/ssr";
import { supabaseUrl, supabaseKey } from "@/lib/supabase";

const BUILD_PLACEHOLDER_URL = 'https://placeholder.supabase.co';
const BUILD_PLACEHOLDER_KEY = 'placeholder-anon-key';

export const createClient = () =>
  createBrowserClient(
    supabaseUrl || BUILD_PLACEHOLDER_URL,
    supabaseKey || BUILD_PLACEHOLDER_KEY,
  );
