import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { supabaseUrl, supabaseKey, isSupabaseConfigured } from "@/lib/supabase";

const BUILD_PLACEHOLDER_URL = 'https://placeholder.supabase.co';
const BUILD_PLACEHOLDER_KEY = 'placeholder-anon-key';

export const createClient = (request: NextRequest) => {
  // Create an unmodified response
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // إذا لم تكن المفاتيح الحقيقية متوفرة، إرجاع الاستجابة دون أخطاء
  if (!isSupabaseConfigured) {
    return supabaseResponse;
  }

  try {
    const supabase = createServerClient(
      supabaseUrl || BUILD_PLACEHOLDER_URL,
      supabaseKey || BUILD_PLACEHOLDER_KEY,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            supabaseResponse = NextResponse.next({
              request,
            });
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            );
          },
        },
      },
    );
  } catch (err) {
    // عدم تعطيل الطلبات مطلقاً في حال حدوث خطأ بكوكيز الجلسة
    console.warn('Middleware Supabase session update caught error:', err);
  }

  return supabaseResponse;
};
