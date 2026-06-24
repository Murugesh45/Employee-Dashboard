import { useState, useCallback } from "react";

export function useForm(initialValues, validators = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = useCallback(
    (fieldValues = values) => {
      const errs = {};
      Object.keys(validators).forEach((key) => {
        const error = validators[key](fieldValues[key], fieldValues);
        if (error) errs[key] = error;
      });
      return errs;
    },
    [values, validators]
  );

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const errs = validate();
      setErrors(errs);
    },
    [validate]
  );

  const handleSubmit = useCallback(
    (onValid) => (e) => {
      e.preventDefault();
      const allTouched = Object.keys(values).reduce(
        (acc, k) => ({ ...acc, [k]: true }),
        {}
      );
      setTouched(allTouched);
      const errs = validate();
      setErrors(errs);
      if (Object.keys(errs).length === 0) onValid(values);
    },
    [values, validate]
  );

  const reset = useCallback((newValues = initialValues) => {
    setValues(newValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return { values, errors, touched, handleChange, handleBlur, handleSubmit, reset, setValues };
}
