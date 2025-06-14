const Card = require("../models/card");

module.exports.getCards = (req, res, next) => {
  Card.find({})
    .sort({ _id: -1 })
    .then((cards) => res.json(cards))
    .catch(next);
};

module.exports.createCard = (req, res, next) => {
  const { name, link } = req.body;
  const owner = req.user._id;

  if (!name || !link) {
    const error = new Error("Campos obrigatórios: name, link");
    error.statusCode = 400;
    return next(error);
  }

  Card.create({ name, link, owner })
    .then((card) => res.status(201).json(card))
    .catch(next);
};

module.exports.deleteCard = (req, res, next) => {
  Card.findById(req.params.cardId)
    .orFail(() => {
      const error = new Error("Cartão não encontrado");
      error.statusCode = 404;
      throw error;
    })
    .then((card) => {
      if (card.owner.toString() !== req.user._id) {
        const error = new Error("Você só pode deletar seus próprios cartões");
        error.statusCode = 403;
        throw error;
      }

      return card
        .deleteOne()
        .then(() => res.json({ message: "Cartão deletado com sucesso" }));
    })
    .catch(next);
};

module.exports.likeCard = (req, res, next) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    { $addToSet: { likes: req.user._id } },
    { new: true }
  )
    .orFail(() => {
      const error = new Error("Cartão não encontrado");
      error.statusCode = 404;
      throw error;
    })
    .then((card) => res.json(card))
    .catch(next);
};

module.exports.dislikeCard = (req, res, next) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    { $pull: { likes: req.user._id } },
    { new: true }
  )
    .orFail(() => {
      const error = new Error("Cartão não encontrado");
      error.statusCode = 404;
      throw error;
    })
    .then((card) => res.json(card))
    .catch(next);
};
