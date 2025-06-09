const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const JWT_SECRET = process.env.JWT_SECRET || "chaveSuperSecreta";

module.exports.getUsers = (req, res, next) => {
  User.find({})
    .then((users) => res.json(users))
    .catch(next);
};

module.exports.getUserById = (req, res, next) => {
  User.findById(req.params.id)
    .then((user) => {
      if (!user) {
        const error = new Error("ID do usuário não encontrado");
        error.statusCode = 404;
        throw error;
      }
      res.json(user);
    })
    .catch(next);
};

module.exports.updateProfile = (req, res, next) => {
  const { name, about } = req.body;

  User.findByIdAndUpdate(
    req.user._id,
    { name, about },
    { new: true, runValidators: true }
  )
    .orFail(() => {
      const error = new Error("Usuário não encontrado");
      error.statusCode = 404;
      throw error;
    })
    .then((updateUser) => res.json(updateUser))
    .catch(next);
};

module.exports.updateAvatar = (req, res, next) => {
  const { avatar } = req.body;

  User.findByIdAndUpdate(
    req.user._id,
    { avatar },
    { new: true, runValidators: true }
  )
    .orFail(() => {
      const error = new Error("Usuário não encontrado");
      error.statusCode = 404;
      throw error;
    })
    .then((updatedUser) => res.json(updatedUser))
    .catch(next);
};

module.exports.login = (req, res, next) => {
  const { email, password } = req.body;

  User.findOne({ email })
    .select("+password")
    .then((user) => {
      if (!user) {
        const error = new Error("Email ou senha incorretos");
        error.statusCode = 401;
        throw error;
      }

      return bcrypt.compare(password, user.password).then((matched) => {
        if (!matched) {
          const error = new Error("Email ou senha incorretos");
          error.statusCode = 401;
          throw error;
        }

        const token = jwt.sign({ _id: user._id }, JWT_SECRET, {
          expiresIn: "7d",
        });

        res.send({ token });
      });
    })
    .catch(next);
};

module.exports.register = (req, res, next) => {
  const { name, about, avatar, email, password } = req.body;

  if (!email || !password) {
    const error = new Error("Email e senha são obrigatórios");
    error.statusCode = 400;
    return next(error);
  }

  bcrypt
    .hash(password, 10)
    .then((hash) => User.create({ name, about, avatar, email, password: hash }))
    .then((user) => {
      const userSafe = user.toObject();
      delete userSafe.password;
      res.status(201).json(userSafe);
    })
    .catch(next);
};

module.exports.getCurrentUser = (req, res, next) => {
  User.findById(req.user._id)
    .then((user) => {
      if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
      }
      res.json(user);
    })
    .catch(next);
};
