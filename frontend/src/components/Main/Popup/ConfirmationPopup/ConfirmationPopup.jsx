import React from "react";
import Popup from "../Popup";

function PopupConfirmation({ isOpen, onClose, onConfirm, message, isLoading }) {
  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      name="confirmation"
      contentClassName="popup__content-confirmation"
    >
      <h2 className="popup__title">{message || "Tem certeza?"}</h2>
      <button
        type="button"
        className="form__submit-button form__submit-button-confirmation"
        onClick={onConfirm}
      >
        {isLoading ? "Deletando..." : "Sim"}
      </button>
    </Popup>
  );
}

export default PopupConfirmation;
