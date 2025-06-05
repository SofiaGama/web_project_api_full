import React from "react";
import Popup from "../Popup/Popup";
import successIcon from "../../images/success.svg";
import errorIcon from "../../images/error.svg";

function InfoTooltip({ isOpen, onClose, isSuccess, message }) {
  return (
    <Popup isOpen={isOpen} onClose={onClose}>
      <div className="popup__status">
        <img
          className="popup__status-icon"
          src={isSuccess ? successIcon : errorIcon}
          alt={isSuccess ? "Sucesso" : "Erro"}
        />
        <p className="popup__status-message">{message}</p>
      </div>
    </Popup>
  );
}

export default InfoTooltip;
