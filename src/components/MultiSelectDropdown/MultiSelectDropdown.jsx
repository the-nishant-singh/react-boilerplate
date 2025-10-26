import React from "react";
import { useField } from "formik";
import classes from "./index.module.css";
import { MultiSelect } from "primereact/multiselect";

export const FMultiSelectDropdown = ({
  label,
  options,
  required,
  ...props
}) => {
  const [field, meta, helpers] = useField(props);
  const { value } = field;
  const { setValue, setTouched } = helpers;

  const onChange = (e) => {
    setValue(e.value);
    props.onChange && props.onChange(e.value);
  };

  return (
    <div>
      {label && (
        <label htmlFor={props.id || props.name} className="label">
          {label} {required && <span className="label-error">*</span>}
        </label>
      )}
      <MultiSelect
        id={props.id || props.name}
        value={value}
        options={options}
        onBlur={() => setTouched(true)}
        onChange={(e) => onChange(e)}
        display="comma"
        filter
        filterPlaceholder="Search..."
        onFocus={() => helpers.setTouched && helpers.setTouched(true)}
        className={`w-full ${meta.touched && meta.error ? "p-invalid" : ""}`}
        maxSelectedLabels={2}
        {...props}
      />
      {meta.touched && meta.error && (
        <label className="label label-error">{meta.error}</label>
      )}
    </div>
  );
};
