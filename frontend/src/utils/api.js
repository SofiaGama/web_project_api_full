import { supabase } from "../lib/supabase.js";

const DEFAULT_AVATAR =
  "https://pictures.s3.yandex.net/resources/avatar_1604080799.jpg";

const getAuthUserId = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error) throw error;
  if (!user) throw new Error("Usuário não autenticado");
  return user.id;
};

const mapCard = (card, currentUserId) => {
  const likes = (card.card_likes || []).map((like) => like.user_id);
  return {
    _id: card.id,
    name: card.name,
    link: card.link,
    owner: card.owner,
    ownerId: card.owner,
    likes,
    isLiked: currentUserId ? likes.includes(currentUserId) : false,
    createdAt: card.created_at,
  };
};

const fetchCardById = async (cardId, currentUserId) => {
  const { data, error } = await supabase
    .from("cards")
    .select("*, card_likes(user_id)")
    .eq("id", cardId)
    .single();

  if (error) throw error;
  return mapCard(data, currentUserId);
};

class UserApi {
  setToken() {
    // Session is managed by the Supabase client (localStorage).
  }

  async getUserInfo() {
    const userId = await getAuthUserId();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) throw error;
    return {
      _id: data.id,
      email: data.email,
      name: data.name,
      about: data.about,
      avatar: data.avatar || DEFAULT_AVATAR,
    };
  }

  async updateUserInfo({ name, about }) {
    const userId = await getAuthUserId();
    const { data, error } = await supabase
      .from("profiles")
      .update({ name, about })
      .eq("id", userId)
      .select("*")
      .single();

    if (error) throw error;
    return {
      _id: data.id,
      email: data.email,
      name: data.name,
      about: data.about,
      avatar: data.avatar || DEFAULT_AVATAR,
    };
  }

  async updateUserAvatar({ avatar }) {
    const userId = await getAuthUserId();
    const { data, error } = await supabase
      .from("profiles")
      .update({ avatar })
      .eq("id", userId)
      .select("*")
      .single();

    if (error) throw error;
    return {
      _id: data.id,
      email: data.email,
      name: data.name,
      about: data.about,
      avatar: data.avatar || DEFAULT_AVATAR,
    };
  }

  async getInitialCards() {
    const userId = await getAuthUserId();
    const { data, error } = await supabase
      .from("cards")
      .select("*, card_likes(user_id)")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data || []).map((card) => mapCard(card, userId));
  }

  async createCard({ name, link }) {
    const userId = await getAuthUserId();
    const { data, error } = await supabase
      .from("cards")
      .insert({ name, link, owner: userId })
      .select("*, card_likes(user_id)")
      .single();

    if (error) throw error;
    return mapCard(data, userId);
  }

  async deleteCard(cardId) {
    const { error } = await supabase.from("cards").delete().eq("id", cardId);
    if (error) throw error;
    return { message: "Cartão deletado com sucesso" };
  }

  async likeCard(cardId) {
    const userId = await getAuthUserId();
    const { error } = await supabase
      .from("card_likes")
      .insert({ card_id: cardId, user_id: userId });

    if (error && error.code !== "23505") throw error;
    return fetchCardById(cardId, userId);
  }

  async unlikeCard(cardId) {
    const userId = await getAuthUserId();
    const { error } = await supabase
      .from("card_likes")
      .delete()
      .eq("card_id", cardId)
      .eq("user_id", userId);

    if (error) throw error;
    return fetchCardById(cardId, userId);
  }

  changeLikeCardStatus(cardId, shouldLike) {
    return shouldLike ? this.likeCard(cardId) : this.unlikeCard(cardId);
  }
}

const userApi = new UserApi();

export default userApi;
