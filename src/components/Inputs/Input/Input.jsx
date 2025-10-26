import { useField, useFormikContext } from "formik";
import React from "react";
import { InputText } from "primereact/inputtext";

export const FInput = ({
  label,
  required = false,
  size = "small",
  ...props
}) => {
  const [field, meta] = useField(props);

  return (
    <div>
      {label && (
        <label htmlFor={props.id || props.name} className="label">
          {label} {required && <span className="label-error">*</span>}
        </label>
      )}
      <InputText
        {...field}
        {...props}
        size={size}
        id={props.id || props.name}
        className={`w-full ${meta.touched && meta.error ? "p-invalid" : ""}`}
      />
      {meta.touched && meta.error && (
        <label className="label label-error">{meta.error}</label>
      )}
    </div>
  );
};
