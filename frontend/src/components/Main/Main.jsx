// Main.jsx

import React, { useContext, useEffect, useState } from "react";
import pencil from "../../images/Edit_Button.svg";
import vector from "../../images/vector.svg";
import Card from "../Main/Popup/Card/Card";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";
import PopupImage from "./Popup/PopupImage/PopupImage";
import defaultAvatar from "../../images/profileavatar.jpg";

function Main({
  openPopup,
  cards,
  onCardLike,
  onCardDelete,
  isPopupImageOpen,
  selectedCard,
  closeAllPopups,
}) {
  const { currentUser } = useContext(CurrentUserContext);
  const [avatarSrc, setAvatarSrc] = useState(
    currentUser?.avatar || defaultAvatar
  );

  useEffect(() => {
    setAvatarSrc(currentUser?.avatar || defaultAvatar);
  }, [currentUser?.avatar]);

  if (!currentUser) return null;

  return (
    <main className="main">
      <section className="profile">
        <button
          aria-label="Edit Avatar"
          type="button"
          className="profile__avatar-edit-button"
          id="avatar"
          onClick={() => openPopup("editAvatar")}
        />
        <div className="profile__content">
          <img
            src={avatarSrc}
            alt="foto do perfil"
            className="profile__avatar"
            onError={() => setAvatarSrc(defaultAvatar)}
          />
          <div className="profile__middle">
            <h1 className="profile__name">{currentUser.name}</h1>
            <button
              aria-label="Edit profile"
              type="button"
              className="profile__button-form2"
              onClick={() => openPopup("editProfile")}
            >
              <img
                src={pencil}
                className="profile__image"
                alt="Editar perfil"
              />
            </button>
            <p className="profile__text">{currentUser.about}</p>
          </div>
        </div>
        <button
          type="button"
          className="profile__button-fill"
          onClick={() => openPopup("newCard")}
        >
          <img
            src={vector}
            alt="Adicionar novo card"
            className="profile__button-fill-vector"
          />
        </button>
      </section>

      <section className="grid">
        {cards.map((card) => (
          <Card
            key={card._id}
            card={card}
            onCardLike={onCardLike}
            onCardClick={(card) => openPopup("viewCard", card)}
            onCardDelete={onCardDelete}
          />
        ))}
      </section>

      <PopupImage
        isOpen={isPopupImageOpen}
        card={selectedCard}
        onClose={closeAllPopups}
      />
    </main>
  );
}

export default Main;
