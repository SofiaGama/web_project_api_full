import { useState, useEffect } from "react";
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
  const confirmPasswordValidation = useInputValidation(data.confirmPassword);

  const [passwordsMatchError, setPasswordsMatchError] = useState("");

  useEffect(() => {
    if (
      confirmPasswordValidation.touched &&
      data.confirmPassword &&
      data.password
    ) {
      if (data.password !== data.confirmPassword) {
        setPasswordsMatchError("As senhas não coincidem.");
      } else {
        setPasswordsMatchError("");
      }
    } else if (confirmPasswordValidation.touched && !data.confirmPassword) {
      setPasswordsMatchError("A confirmação de senha é obrigatória.");
    } else {
      setPasswordsMatchError("");
    }
  }, [data.password, data.confirmPassword, confirmPasswordValidation.touched]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  function handleSubmit(e) {
    e.preventDefault();

    emailValidation.markAsTouched();
    passwordValidation.markAsTouched();
    confirmPasswordValidation.markAsTouched();

    if (data.password !== data.confirmPassword) {
      setPasswordsMatchError("As senhas não coincidem.");
    } else {
      setPasswordsMatchError("");
    }

    const isFormValid =
      !emailValidation.isInvalid &&
      !passwordValidation.isInvalid &&
      !confirmPasswordValidation.isInvalid &&
      !passwordsMatchError;

    if (isFormValid) {
      handleRegistration(data);
    }
  }

  const isSubmitButtonActive =
    data.email &&
    data.password &&
    data.confirmPassword &&
    !emailValidation.isInvalid &&
    !passwordValidation.isInvalid &&
    !confirmPasswordValidation.isInvalid &&
    !passwordsMatchError;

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
            emailValidation.isInvalid && emailValidation.touched
              ? "form__input-invalid"
              : ""
          }`}
          ref={emailValidation.inputRef}
          value={data.email}
          onChange={handleChange}
          onBlur={emailValidation.markAsTouched}
          required
        />
        <span
          className={`form__error ${
            emailValidation.isInvalid && emailValidation.touched
              ? "form__error-invalid"
              : ""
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
            passwordValidation.isInvalid && passwordValidation.touched
              ? "form__input-invalid"
              : ""
          }`}
          minLength={8}
          value={data.password}
          ref={passwordValidation.inputRef}
          onBlur={passwordValidation.markAsTouched}
          onChange={handleChange}
          required
        />
        <span
          className={`form__error ${
            passwordValidation.isInvalid && passwordValidation.touched
              ? "form__error-invalid"
              : ""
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
            (confirmPasswordValidation.isInvalid || passwordsMatchError) &&
            confirmPasswordValidation.touched
              ? "form__input-invalid"
              : ""
          }`}
          minLength={8}
          value={data.confirmPassword}
          ref={confirmPasswordValidation.inputRef}
          onBlur={confirmPasswordValidation.markAsTouched}
          onChange={handleChange}
          required
        />
        <span
          className={`form__error ${
            (confirmPasswordValidation.isInvalid || passwordsMatchError) &&
            confirmPasswordValidation.touched
              ? "form__error-invalid"
              : ""
          }`}
        >
          {confirmPasswordValidation.error || passwordsMatchError}
        </span>

        <div className="signup__content-button">
          <button
            type="submit"
            className={`signup__submit-button ${
              !isSubmitButtonActive ? "signup__submit-button-inactive" : ""
            }`}
            disabled={!isSubmitButtonActive}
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
