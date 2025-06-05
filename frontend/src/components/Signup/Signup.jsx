import { useState } from "react";
import { Link } from "react-router-dom";
import useInputValidation from "../../contexts/useInputValidation";

const Signup = ({ handleRegistration, isLoading }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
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

  function handleSubmit(e) {
    e.preventDefault();
    handleRegistration(data);
  }

  return (
    <div className="signup">
      <p className="signup__title">Inscrever-se</p>
      <form className="form signup__form" onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          id="email"
          name="email"
          type="email"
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
          placeholder="Senha"
          id="password"
          name="password"
          type="password"
          className={`form__input form__signin-input ${
            passwordValidation.isInvalid ? "form__input-invalid" : ""
          } `}
          minLength={8}
          value={data.password}
          ref={passwordValidation.inputRef}
          onBlur={passwordValidation.markAsTouched}
          onChange={handleChange}
          required
        />
        <span
          className={`form__error ${
            emailValidation.isInvalid ? "form__error-invalid" : ""
          }`}
        >
          {passwordValidation.error}
        </span>
        <input
          placeholder="Confirme a senha"
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          className={`form__input form__signin-input ${
            passwordValidation.isInvalid ? "form__input-invalid" : ""
          } `}
          minLength={8}
          value={data.confirmPassword}
          ref={passwordValidation.inputRef}
          onBlur={passwordValidation.markAsTouched}
          onChange={handleChange}
          required
        />
        <span
          className={`form__error ${
            emailValidation.isInvalid ? "form__error-invalid" : ""
          }`}
        >
          {passwordValidation.error}
        </span>
        <div className="signup__content-button">
          <button
            type="submit"
            className={`signup__submit-button ${
              !data.email || !data.password || !data.confirmPassword
                ? "signup__submit-button-inactive"
                : ""
            }`}
          >
            {isLoading ? "Inscrevendo..." : "Inscreva-se aqui"}
          </button>
        </div>
      </form>
      <div className="signup-link-message">
        <p>Já tem uma conta?</p>
        <Link to="/signin" className="signup-link">
          Faça o login aqui!
        </Link>
      </div>
    </div>
  );
};

export default Signup;
