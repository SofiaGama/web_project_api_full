import closeIcon from "../../../../images/Close_Icon.svg";

export default function ImagePopup({ card, onClose }) {
  return (
    <div className={`popup popup_type_view-card ${card ? "popup_opened" : ""}`}>
      <div className="popup__content">
        <button
          aria-label="Close popup"
          type="button"
          class="popup__close-button popup__close-button_view-card"
          onClick={onClose}
        >
          <img src={closeIcon} alt="Ícone de um x" />
        </button>
        {card && (
          <>
            <img className="popup__image" src={card.link} alt={card.name} />
            <h2 className="popup__title popup__title-viewer">{card.name}</h2>
          </>
        )}
      </div>
    </div>
  );
}
