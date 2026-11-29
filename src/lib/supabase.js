import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function testSupabaseConnection() {
  const { data, error } = await supabase
    .from("connection_test")
    .select("*")
    .limit(1);

  if (error && error.code !== "PGRST205") {
    console.error("Supabase connection error:", error.message);
    return false;
  }

  console.log("Supabase client initialized successfully!");
  return true;
}
