import React from "react";
import closeIcon from "../../../images/Close_Icon.svg";

export default function Popup({
  onClose,
  title,
  children,
  contentClassName = "",
}) {
  return (
    <div className="popup">
      <div className={`popup__content ${contentClassName}`}>
        <button
          aria-label="Close popup"
          className="popup__close-button"
          type="button"
          onClick={onClose}
        >
          <img src={closeIcon} alt="Ícone de um X" />
        </button>
        {title && <h3 className="popup__title">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
