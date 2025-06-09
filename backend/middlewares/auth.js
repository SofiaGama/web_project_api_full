const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "chaveSuperSecreta";

module.exports = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res
      .status(403)
      .json({ message: "Acesso negado: token ausente ou inválido" });
  }

  const token = authorization.replace("Bearer ", "");

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    err.statusCode = 401;
    return next(err);
  }
};
