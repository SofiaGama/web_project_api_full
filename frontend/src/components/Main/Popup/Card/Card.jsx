import React, { useContext, useEffect, useState } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

const FALLBACK_CARD_IMAGE =
  "https://pictures.s3.yandex.net/resources/moved_object_1604080599.jpg";

export default function Card({ card, onCardLike, onCardDelete, onCardClick }) {
  const { currentUser } = useContext(CurrentUserContext);
  const [imageSrc, setImageSrc] = useState(card.link || FALLBACK_CARD_IMAGE);

  useEffect(() => {
    setImageSrc(card.link || FALLBACK_CARD_IMAGE);
  }, [card.link]);

  const isLiked = Boolean(card.isLiked);

  const isOwn =
    currentUser && currentUser._id && card.ownerId === currentUser._id;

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
        src={imageSrc}
        alt={card.name}
        className="grid__card-image"
        onClick={handleImageClick}
        onError={() => setImageSrc(FALLBACK_CARD_IMAGE)}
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
