import { useField } from "formik";
import { InputTextarea } from "primereact/inputtextarea";

export const FInputArea = ({
  label,
  required = false,
  size = "small",
  rows = 5,
  cols = 50,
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
      <InputTextarea
        {...field}
        {...props}
        rows={rows}
        cols={cols}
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
