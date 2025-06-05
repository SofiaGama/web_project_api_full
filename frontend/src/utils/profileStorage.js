export function getProfile(userId) {
  return (
    JSON.parse(localStorage.getItem(`profile_${userId}`)) || {
      name: "Jacques Costeau",
      about: "Explorador",
      avatar: "",
    }
  );
}

export function saveProfile(userId, profile) {
  localStorage.setItem(`profile_${userId}`, JSON.stringify(profile));
}
