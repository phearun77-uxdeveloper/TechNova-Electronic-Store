import { supabase } from "./supabaseClient";

export async function fetchStoreSettings() {
  const { data, error } = await supabase.from("store_settings").select("*").single();
  if (error) throw error;
  return data;
}

export async function updateStoreSettings(fields) {
  const { data, error } = await supabase
    .from("store_settings")
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq("id", true)
    .select()
    .single();
  if (error) throw error;
  return data;
}
