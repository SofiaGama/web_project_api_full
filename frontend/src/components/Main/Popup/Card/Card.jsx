import React, { useContext } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

export default function Card({ card, onCardLike, onCardDelete, onCardClick }) {
  const { currentUser } = useContext(CurrentUserContext);

  const isLiked = card.isLiked;

  // const ownerId = card.ownerId || card.owner;

  const isOwn = card.owner == currentUser._id;

  //? card.ownerEmail === currentUser.email
  //: ownerId === currentUser._id;

  const cardLikeButtonClassName = `grid__card-button-like ${
    isLiked ? "grid__card-button-like-active" : ""
  }`;

  function handleLikeClick() {
    onCardLike(card);
  }

  function handleDeleteClick() {
    onCardDelete(card);
  }

  function handleImageClick() {
    onCardClick(card);
  }

  return (
    <div className="grid__card">
      {isOwn && (
        <button
          aria-label="Delete card"
          type="button"
          className="grid__card-button-trash"
          onClick={handleDeleteClick}
        />
      )}
      <img
        src={card.link}
        alt={card.name}
        className="grid__card-image"
        onClick={handleImageClick}
      />
      <div className="grid__card-content">
        <p className="grid__card-legend">{card.name}</p>
        <div className="grid__card-like-content">
          <button
            aria-label="Like card"
            type="button"
            className={cardLikeButtonClassName}
            onClick={handleLikeClick}
          />
        </div>
      </div>
    </div>
  );
}
