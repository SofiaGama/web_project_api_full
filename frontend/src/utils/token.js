import { supabase } from "../lib/supabase.js";

/** @deprecated Session is managed by Supabase; kept for App compatibility. */
export const setToken = () => {};

export const getToken = async () => {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token || null;
};

export const removeToken = async () => {
  await supabase.auth.signOut();
};
