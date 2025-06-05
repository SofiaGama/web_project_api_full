import React from "react";
import Popup from "../Popup";

function PopupImage({ isOpen, onClose, card }) {
  if (!card) return null;

  return (
    <Popup isOpen={isOpen} onClose={onClose} className="popup_type-view-card">
      <div className="popup__content">
        <img
          src={card?.link}
          alt={card?.name}
          className="popup__image view__image"
        />
        <h2 className="popup__title popup__title-viewer">{card?.name}</h2>
      </div>
    </Popup>
  );
}

export default PopupImage;
