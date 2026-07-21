import { supabase } from "../lib/supabase.js";

const mapProfile = (profile) => ({
  _id: profile.id,
  email: profile.email,
  name: profile.name,
  about: profile.about,
  avatar: profile.avatar,
});

const getProfileById = async (userId) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;
  return mapProfile(data);
};

export const signup = async (email, password) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;

  // When email confirmation is disabled, a session is returned immediately.
  if (data.user && !data.session) {
    return {
      message:
        "Cadastro criado. Confirme o email (se exigido) e faça login.",
      user: data.user,
    };
  }

  return data.user ? mapProfile({
    id: data.user.id,
    email: data.user.email,
    name: "Jacques Cousteau",
    about: "Explorador",
    avatar:
      "https://pictures.s3.yandex.net/resources/avatar_1604080799.jpg",
  }) : data;
};

export const signin = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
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

  return getProfileById(user.id);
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
