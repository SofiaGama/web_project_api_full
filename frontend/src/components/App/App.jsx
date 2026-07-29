import React, { useState, useEffect } from "react";
import {
  Route,
  Routes,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { removeToken, setToken } from "../../utils/token.js";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.jsx";
import Signin from "../Signin/Signin.jsx";
import Signup from "../Signup/Signup.jsx";
import * as auth from "../../utils/auth.js";
import Header from "../Header/Header.jsx";
import Main from "../Main/Main.jsx";
import Footer from "../Footer/Footer.jsx";
import api from "../../utils/api.js";
import { CurrentUserContext } from "../../contexts/CurrentUserContext.js";
import EditProfile from "../Main/Popup/EditProfile/EditProfile.jsx";
import Popup from "../Main/Popup/Popup.jsx";
import EditAvatar from "../Main/Popup/EditAvatar/EditAvatar.jsx";
import NewCard from "../Main/Popup/NewCard/NewCard.jsx";
import PopupConfirmation from "../Main/Popup/ConfirmationPopup/ConfirmationPopup.jsx";
import PopupImage from "../Main/Popup/PopupImage/PopupImage.jsx";
import sucessIcon from "../../images/sucessIcon.svg";
import errorIcon from "../../images/errorIcon.svg";
import { saveProfile } from "../../utils/profileStorage.js";
import { getAuthErrorMessage } from "../../utils/authErrors.js";

function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const [userEmail, setUserEmail] = useState("");
  const [cards, setCards] = useState([]);
  const [cardToDelete, setCardToDelete] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuToggle = () => setIsMenuOpen((prev) => !prev);

  const handleSignOut = async () => {
    await removeToken();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setUserEmail("");
    setCards([]);
    navigate("/signin", { replace: true });
  };

  const handleRegistration = ({ email, password, confirmPassword }) => {
    if (password !== confirmPassword) {
      setIsSuccess(false);
      setInfoMessage("As senhas não coincidem.");
      setIsInfoTooltipOpen(true);
      return;
    }
    setIsLoading(true);
    auth
      .signup(email, password)
      .then((result) => {
        if (result?.autoLogin && result.token) {
          setToken(result.token);
          api.setToken(result.token);
          return auth.getUserData().then((user) => {
            setUserEmail(user.email);
            setCurrentUser(user);
            saveProfile(user._id, user);
            setIsLoggedIn(true);
            setIsSuccess(true);
            setInfoMessage("Cadastro realizado com sucesso!");
            setIsInfoTooltipOpen(true);
            setTimeout(() => {
              setIsInfoTooltipOpen(false);
              navigate("/", { replace: true });
            }, 1500);
          });
        }

        setIsSuccess(true);
        setInfoMessage("Cadastro realizado com sucesso! Faça login.");
        setIsInfoTooltipOpen(true);
        setTimeout(() => {
          setIsInfoTooltipOpen(false);
          navigate("/signin");
        }, 2000);
      })
      .catch((err) => {
        setIsSuccess(false);
        setInfoMessage(getAuthErrorMessage(err));
        setIsInfoTooltipOpen(true);
        console.error("Erro no cadastro", err);
      })
      .finally(() => setIsLoading(false));
  };

  const handleLogin = ({ email, password }) => {
    if (!email || !password) return;
    setIsLoading(true);
    auth
      .signin(email, password)
      .then((data) => {
        if (!data.token) throw new Error("Token não recebido");
        setToken(data.token);
        api.setToken(data.token);
        return auth.getUserData();
      })
      .then((user) => {
        setUserEmail(user.email);
        setCurrentUser(user);
        saveProfile(user._id, user);
        setIsLoggedIn(true);
        navigate("/", { replace: true });
      })
      .catch((err) => {
        console.error("Erro no login:", err);
        setIsLoggedIn(false);
        removeToken();
        setIsSuccess(false);
        setInfoMessage(getAuthErrorMessage(err));
        setIsInfoTooltipOpen(true);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      try {
        const session = await auth.getSession();
        if (!session) {
          if (!cancelled) {
            setIsLoggedIn(false);
            setIsCheckingSession(false);
          }
          return;
        }

        api.setToken(session.access_token);
        const user = await auth.getUserData();
        if (cancelled) return;

        setUserEmail(user.email);
        setCurrentUser(user);
        saveProfile(user._id, user);
        setIsLoggedIn(true);
      } catch (err) {
        console.error("Token inválido:", err);
        await removeToken();
        if (!cancelled) {
          setIsLoggedIn(false);
          navigate("/signin", { replace: true });
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
          setIsCheckingSession(false);
        }
      }
    };

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  useEffect(() => {
    if (!isLoggedIn || !currentUser?._id) return;

    api
      .getInitialCards()
      .then((cardsFromApi) => {
        setCards(cardsFromApi);
      })
      .catch((error) => console.error("Erro ao buscar cartões:", error));
  }, [isLoggedIn, currentUser]);

  const openPopup = (popupType, card = null) => {
    if (popupType === "viewCard") setSelectedCard(card);
    else if (popupType === "confirmation") setCardToDelete(card);
    setIsPopupOpen(popupType);
  };

  const closePopup = () => {
    setIsPopupOpen(null);
    setCardToDelete(null);
    setSelectedCard(null);
    setIsInfoTooltipOpen(false);
  };

  const handleUpdatedUser = (data) => {
    setIsLoading(true);
    let apiCallPromise;

    if (data.avatar !== undefined) {
      apiCallPromise = api.updateUserAvatar({ avatar: data.avatar });
    } else {
      apiCallPromise = api.updateUserInfo({
        name: data.name,
        about: data.about,
      });
    }

    apiCallPromise
      .then((updatedBackendUser) => {
        setCurrentUser(updatedBackendUser);
        closePopup();
      })
      .catch((err) => {
        console.error("Erro ao atualizar o perfil:", err);
        setIsSuccess(false);
        setInfoMessage("Erro ao atualizar o perfil. Tente novamente.");
        setIsInfoTooltipOpen(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  async function handleCardLike(card) {
    try {
      const newCard = await api.changeLikeCardStatus(card._id, !card.isLiked);
      setCards((state) =>
        state.map((c) => (c._id === card._id ? newCard : c))
      );
    } catch (error) {
      console.error("Erro ao curtir/descurtir o cartão:", error);
    }
  }

  async function handleCardDelete() {
    if (!cardToDelete) return;
    setIsLoading(true);
    try {
      await api.deleteCard(cardToDelete._id);
      setCards((prevCards) =>
        prevCards.filter((card) => card._id !== cardToDelete._id)
      );
      closePopup();
    } catch (err) {
      console.error("Erro ao excluir o cartão:", err);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddCardSubmit({ name, link }) {
    setIsLoading(true);
    try {
      const newCardFromBackend = await api.createCard({ name, link });
      setCards((prevCards) => [newCardFromBackend, ...prevCards]);
      closePopup();
    } catch (error) {
      console.error("Erro ao adicionar novo cartão:", error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isCheckingSession)
    return <div className="loading">Verificando sessão...</div>;

  if (!currentUser && isLoggedIn)
    return <div className="loading">Carregando usuário...</div>;

  return (
    <CurrentUserContext.Provider value={{ currentUser, handleUpdatedUser }}>
      <div id="pagina" className="page">
        <Header
          userEmail={userEmail}
          onMenuToggle={handleMenuToggle}
          isMenuOpen={isMenuOpen}
          onSignOut={handleSignOut}
        />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Main
                  cards={cards}
                  onCardLike={handleCardLike}
                  onCardDelete={(card) => openPopup("confirmation", card)}
                  openPopup={openPopup}
                  isPopupImageOpen={isPopupOpen === "viewCard"}
                  selectedCard={selectedCard}
                  closeAllPopups={closePopup}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/signin"
            element={<Signin handleLogin={handleLogin} isLoading={isLoading} />}
          />
          <Route
            path="/signup"
            element={
              <Signup
                handleRegistration={handleRegistration}
                isLoading={isLoading}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        {!["/signin", "/signup"].includes(location.pathname) && <Footer />}
        {isInfoTooltipOpen && (
          <Popup onClose={closePopup} title="">
            <div className="popup__tooltip">
              <img
                src={isSuccess ? sucessIcon : errorIcon}
                alt={isSuccess ? "Sucesso" : "Erro"}
                className="popup__tooltip-icon"
              />
              <p className="popup__tooltip-message">{infoMessage}</p>
            </div>
          </Popup>
        )}
        {isPopupOpen === "editProfile" && (
          <Popup onClose={closePopup} title="Editar Perfil">
            <EditProfile closePopup={closePopup} />
          </Popup>
        )}
        {isPopupOpen === "editAvatar" && (
          <Popup onClose={closePopup} title="Alterar Avatar">
            <EditAvatar closePopup={closePopup} isLoading={isLoading} />
          </Popup>
        )}
        {isPopupOpen === "newCard" && (
          <Popup onClose={closePopup} title="Novo Card">
            <NewCard
              onAddCardSubmit={handleAddCardSubmit}
              closePopup={closePopup}
              isLoading={isLoading}
            />
          </Popup>
        )}
        {isPopupOpen === "confirmation" && (
          <PopupConfirmation
            isOpen={true}
            onClose={closePopup}
            onConfirm={handleCardDelete}
            isLoading={isLoading}
          />
        )}
        {isPopupOpen === "viewCard" && selectedCard && (
          <PopupImage card={selectedCard} onClose={closePopup} />
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
