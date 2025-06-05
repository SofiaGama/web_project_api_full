import { useState, useContext, useEffect } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";
import useInputValidation from "../../../../contexts/useInputValidation";

export default function EditProfile() {
  const { currentUser, handleUpdatedUser } = useContext(CurrentUserContext);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameValidation = useInputValidation(name);
  const textValidation = useInputValidation(description);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "");
      setDescription(currentUser.about || "");
    }
  }, [currentUser]);

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await handleUpdatedUser({ name, about: description });
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    name &&
    description &&
    !nameValidation.isInvalid &&
    !textValidation.isInvalid;

  return (
    <form
      className="form form_type_edit-profile"
      id="editp"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        id="name"
        name="userName"
        placeholder="Nome"
        className={`form__input ${
          nameValidation.isInvalid ? "form__input-invalid" : ""
        } `}
        minLength="2"
        maxLength="40"
        required
        onBlur={nameValidation.markAsTouched}
        ref={nameValidation.inputRef}
        value={name}
        onChange={handleNameChange}
      />
      <span
        className={`form__error ${
          nameValidation.isInvalid ? "form__error-invalid" : ""
        }`}
      >
        {nameValidation.error}
      </span>
      <input
        type="text"
        id="position"
        name="userDescription"
        placeholder="Cargo"
        className={`form__input ${
          textValidation.isInvalid ? "form__input-invalid" : ""
        } `}
        minLength="2"
        maxLength="200"
        required
        onBlur={textValidation.markAsTouched}
        ref={textValidation.inputRef}
        value={description}
        onChange={handleDescriptionChange}
      />
      <span
        className={`form__error ${
          textValidation.isInvalid ? "form__error-invalid" : ""
        }`}
      >
        {textValidation.error}
      </span>
      <button
        className={`form__submit-button ${
          !isFormValid ? "form__submit-button-inactive" : ""
        }`}
        type="submit"
        disabled={!isFormValid}
      >
        {isSubmitting ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}
