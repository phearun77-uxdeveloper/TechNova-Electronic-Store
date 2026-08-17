import { supabase } from "./supabaseClient";

// ---------- Public (storefront Contact page) ----------
export async function submitContactMessage({ name, email, subject, message }) {
  const { error } = await supabase.from("contact_messages").insert({ name, email, subject, message });
  if (error) throw new Error(error.message || "Failed to send message");
}

// ---------- Admin ----------
export async function fetchAllMessages() {
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message || "Failed to load messages");
  return data || [];
}

export async function setMessageReadStatus(id, isRead) {
  const { error } = await supabase.from("contact_messages").update({ is_read: isRead }).eq("id", id);
  if (error) throw new Error(error.message || "Failed to update message");
}

export async function deleteMessage(id) {
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) throw new Error(error.message || "Failed to delete message");
}
