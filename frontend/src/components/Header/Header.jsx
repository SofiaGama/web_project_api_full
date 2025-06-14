import { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { CurrentUserContext } from "../../contexts/CurrentUserContext";

import logo from "../../images/logo.png";
import openMenu from "../../images/menuIcon.svg";
import closeMenu from "../../images/Close_Icon.svg";

function Header({ onSignOut, onMenuToggle, isMenuOpen, userEmail }) {
  const { currentUser } = useContext(CurrentUserContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = !!currentUser;

  const showLoggedInNav =
    isLoggedIn &&
    location.pathname !== "/signin" &&
    location.pathname !== "/signup";

  function buttonNavigate() {
    if (location.pathname === "/signin") {
      navigate("/signup");
    } else {
      navigate("/signin");
    }
  }

  const getButtonTitle = () => {
    if (location.pathname === "/signin") return "Inscrever-se";
    if (location.pathname === "/signup") return "Entrar";
    return "";
  };

  return (
    <>
      {showLoggedInNav && isMenuOpen && (
        <div className="header__mobile-menu">
          <div className="header__mobile-menu-content">
            <button className="header__button header__button_profile">
              {userEmail}
            </button>
            <button
              onClick={onSignOut}
              className="header__button header__button_logout"
            >
              Sair
            </button>
          </div>
        </div>
      )}

      <header className="header">
        <img src={logo} alt="Logo around" className="header__logo" />
        {showLoggedInNav ? (
          <>
            {/* Desktop */}
            <div className="header__buttons header__buttons_mobile-hidden">
              <button className="header__button header__button_profile">
                {userEmail}
              </button>
              <button
                onClick={onSignOut}
                className="header__button header__button_logout"
              >
                Sair
              </button>
            </div>
            {/* Mobile */}
            <div className="header__buttons header__buttons_desktop-hidden">
              <button className="header__button" onClick={onMenuToggle}>
                <img
                  className="header__button-icon"
                  src={isMenuOpen ? closeMenu : openMenu}
                  alt="Ícone de menu para mobile"
                />
              </button>
            </div>
          </>
        ) : (
          <button className="header__button" onClick={buttonNavigate}>
            {getButtonTitle()}
          </button>
        )}
      </header>
    </>
  );
}

export default Header;
