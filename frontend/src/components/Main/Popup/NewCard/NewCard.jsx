import React, { useState } from "react";
import { useEffect } from "react";
import useInputValidation from "../../../../contexts/useInputValidation";

export default function NewCard({ onAddCardSubmit, isLoading }) {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  const nameValidation = useInputValidation(name);
  const linkValidation = useInputValidation(link);

  useEffect(() => {
    setName("");
    setLink("");
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    onAddCardSubmit({ name, link });
  }

  const isFormValid =
    name && link && !nameValidation.isInvalid && !linkValidation.isInvalid;

  return (
    <form
      className="form form__type-add-card"
      name="add-card"
      id="form-values"
      onSubmit={handleSubmit}
      noValidate
    >
      <input
        type="text"
        name="name"
        className={`form__input ${
          nameValidation.isInvalid ? "form__input-invalid" : ""
        } `}
        ref={nameValidation.inputRef}
        onBlur={nameValidation.markAsTouched}
        placeholder="Título"
        id="titulo"
        minLength="2"
        maxLength="30"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <span
        className={`form__error ${
          nameValidation.isInvalid ? "form__error-invalid" : ""
        }`}
      >
        {nameValidation.error}
      </span>

      <input
        type="url"
        name="link"
        className={`form__input ${
          linkValidation.isInvalid ? "form__input-invalid" : ""
        } `}
        placeholder="Link de imagem"
        id="link"
        required
        ref={linkValidation.inputRef}
        onBlur={linkValidation.markAsTouched}
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />
      <span
        className={`form__error ${
          linkValidation.isInvalid ? "form__error-invalid" : ""
        }`}
      >
        {linkValidation.error}
      </span>
      <button
        className={`form__submit-button ${
          !isFormValid ? "form__submit-button-inactive" : ""
        }`}
        type="submit"
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}
