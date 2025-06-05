import { useState } from "react";
import { Link } from "react-router-dom";
import useInputValidation from "../../contexts/useInputValidation";

const Signin = ({ handleLogin, isLoading }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const emailValidation = useInputValidation(data.email);
  const passwordValidation = useInputValidation(data.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(data);
  };

  return (
    <section className="signin">
      <h2 className="signin__title">Entrar</h2>
      <form onSubmit={handleSubmit} className="form signin__form">
        <input
          type="email"
          name="email"
          placeholder="Email"
          className={`form__input form__signin-input ${
            emailValidation.isInvalid ? "form__input-invalid" : ""
          } `}
          ref={emailValidation.inputRef}
          value={data.email}
          onChange={handleChange}
          onBlur={emailValidation.markAsTouched}
          required
        />
        <span
          className={`form__error ${
            emailValidation.isInvalid ? "form__error-invalid" : ""
          }`}
        >
          {emailValidation.error}
        </span>
        <input
          type="password"
          name="password"
          placeholder="Senha"
          minLength={8}
          className={`form__input form__signin-input ${
            passwordValidation.isInvalid ? "form__input-invalid" : ""
          }`}
          ref={passwordValidation.inputRef}
          value={data.password}
          onChange={handleChange}
          onBlur={passwordValidation.markAsTouched}
          required
        />
        <span
          className={`form__error ${
            passwordValidation.isInvalid ? "form__error-invalid" : ""
          }`}
        >
          {" "}
          {passwordValidation.error}
        </span>
        <div className="signin__content-button">
          <button
            type="submit"
            className={`signin__submit-button ${
              !data.email || !data.password
                ? "signin__submit-button-inactive"
                : ""
            }`}
          >
            {isLoading ? "Entrando..." : "Entrar"}
          </button>
        </div>
      </form>
      <div className="signin-link-message">
        <p>Ainda não é membro?</p>
        <Link to="/signup" className="signin-link">
          Inscreva-se aqui!
        </Link>
      </div>
    </section>
  );
};

export default Signin;
