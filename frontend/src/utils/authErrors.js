export function getAuthErrorMessage(err) {
  const message = err?.message || err?.error_description || "";
  const code = err?.code || "";

  if (
    message.includes("Email not confirmed") ||
    code === "email_not_confirmed"
  ) {
    return "Confirme seu email antes de fazer login (veja spam/lixo eletrônico).";
  }

  if (
    message.includes("Invalid login credentials") ||
    code === "invalid_credentials"
  ) {
    return "Email ou senha incorretos.";
  }

  if (message.includes("User already registered")) {
    return "Este email já está cadastrado. Faça login.";
  }

  if (message.includes("Password should be at least")) {
    return "A senha precisa ter pelo menos 6 caracteres.";
  }

  if (typeof err === "string") return err;

  return message || "Erro de autenticação. Tente novamente.";
}
