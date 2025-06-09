const express = require("express");
const {
  getCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
} = require("../controllers/cards");

const {
  validateCardCreation,
  validateIdParam,
} = require("../middlewares/validations");

const router = express.Router();

router.get("/", getCards);
router.post("/", validateCardCreation, createCard);
router.delete("/:cardId", validateIdParam, deleteCard);
router.put("/:cardId/likes", validateIdParam, likeCard);
router.delete("/:cardId/likes", validateIdParam, dislikeCard);

module.exports = router;
