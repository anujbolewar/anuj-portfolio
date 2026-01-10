/**
 * Form Validation Hook
 *
 * @hook
 * @description Manages form state, validation, and submission
 * Provides error handling and field-level validation
 *
 * @param {Object} initialValues - Initial form values
 * @param {Function} validationSchema - Validation function
 * @param {Function} onSubmit - Submit handler
 *
 * @returns {Object} Form state and handlers
 *
 * @example
 * const { values, errors, handleChange, handleSubmit } = useForm({
 *   name: '',
 *   email: ''
 * }, validateContactForm, submitForm);
 */
import { useState, useCallback } from "react";

const useForm = (initialValues, validationSchema, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle input change
   */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  /**
   * Handle input blur (mark as touched)
   */
  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((prev) => ({
        ...prev,
        [name]: true,
      }));

      // Validate on blur
      if (validationSchema) {
        const fieldErrors = validationSchema({ [name]: values[name] });
        setErrors((prev) => ({
          ...prev,
          ...fieldErrors,
        }));
      }
    },
    [values, validationSchema]
  );

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setIsSubmitting(true);

      // Validate all fields
      if (validationSchema) {
        const formErrors = validationSchema(values);
        setErrors(formErrors);

        if (Object.keys(formErrors).length > 0) {
          setIsSubmitting(false);
          return;
        }
      }

      try {
        await onSubmit(values);
        // Reset form on success
        setValues(initialValues);
        setErrors({});
        setTouched({});
      } catch (error) {
        setErrors({ submit: error.message });
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validationSchema, onSubmit, initialValues]
  );

  /**
   * Reset form
   */
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
};

export default useForm;
