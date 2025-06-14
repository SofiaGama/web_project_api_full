import { useEffect, useRef, useState } from "react";

const useInputValidation = (value) => {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const input = inputRef.current;
    if (input && touched) {
      const isValid = input.validity.valid;
      const message = input.validationMessage;

      setIsInvalid(!isValid);
      setError(isValid ? "" : message);
    }
  }, [value, touched]);

  const markAsTouched = () => setTouched(true);

  return { inputRef, error, isInvalid, markAsTouched, touched };
};

export default useInputValidation;
