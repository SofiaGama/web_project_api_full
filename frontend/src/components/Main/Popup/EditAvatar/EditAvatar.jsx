import React, { useContext, useEffect, useState } from "react";
import useInputValidation from "../../../../contexts/useInputValidation";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

function EditAvatar({ closePopup, isLoading }) {
  const { handleUpdatedUser, currentUser } = useContext(CurrentUserContext);
  const [avatar, setAvatar] = useState("");

  const linkValidation = useInputValidation(avatar);

  useEffect(() => {
    setAvatar(currentUser.avatar || "");
  }, [currentUser]);

  function handleChange(e) {
    setAvatar(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await handleUpdatedUser({ avatar });
    closePopup();
  }

  const isFormValid = avatar && !linkValidation.isInvalid;

  return (
    <form
      className="form form_type_edit-avatar"
      id="avatarform"
      onSubmit={handleSubmit}
      noValidate
    >
      <input
        type="url"
        name="avatar"
        className={`form__input ${
          linkValidation.isInvalid ? "form__input-invalid" : ""
        }`}
        ref={linkValidation.inputRef}
        onBlur={linkValidation.markAsTouched}
        id="avatar"
        placeholder="Link da foto"
        value={avatar}
        onChange={handleChange}
        required
      />
      <span
        className={`form__error ${
          linkValidation.isInvalid ? "form__error-invalid" : ""
        }`}
      >
        {linkValidation.error}
      </span>
      <button
        type="submit"
        className={`form__submit-button form__submit-button-avatar ${
          !isFormValid ? "form__submit-button-inactive" : ""
        }`}
        disabled={!isFormValid}
      >
        {isLoading ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}

export default EditAvatar;
