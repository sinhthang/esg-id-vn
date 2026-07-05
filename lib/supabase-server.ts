import { createClient } from "@supabase/supabase-js";

// Dùng service role key ở phía server để ghi dữ liệu (KHÔNG dùng ở client).
export function taoSupabaseServer() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}
