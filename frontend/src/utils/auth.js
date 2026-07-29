import { supabase } from "../lib/supabase.js";

const DEFAULT_AVATAR =
  "https://pictures.s3.yandex.net/resources/avatar_1604080799.jpg";

const mapProfile = (profile) => ({
  _id: profile.id,
  email: profile.email,
  name: profile.name,
  about: profile.about,
  avatar: profile.avatar,
});

const ensureProfile = async (user) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) throw error;
  if (data) return mapProfile(data);

  const { data: created, error: insertError } = await supabase
    .from("profiles")
    .insert({
      id: user.id,
      email: user.email,
      name: "Jacques Cousteau",
      about: "Explorador",
      avatar: DEFAULT_AVATAR,
    })
    .select("*")
    .single();

  if (insertError) throw insertError;
  return mapProfile(created);
};

export const signup = async (email, password) => {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });
  if (error) throw error;

  if (data.session) {
    return {
      autoLogin: true,
      token: data.session.access_token,
      session: data.session,
    };
  }

  if (data.user) {
    const err = new Error(
      "Cadastro criado. Confirme seu email antes de fazer login."
    );
    err.code = "email_confirmation_required";
    throw err;
  }

  return data;
};

export const signin = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw error;

  return { token: data.session.access_token, session: data.session };
};

export const getUserData = async () => {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("Usuário não autenticado");

  return ensureProfile(user);
};

export const getSession = async () => {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};
