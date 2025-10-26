import React, { useState } from "react";
import { Calendar } from "primereact/calendar";
import { useField } from "formik";

export const FDateRangePicker = ({ label, required, ...props }) => {
  const [field, meta, helpers] = useField(props);
  const { value } = field;
  const { setValue, setTouched } = helpers;

  return (
    <div>
      {label && (
        <label htmlFor={props.id || props.name} className="label">
          {label} {required && <span className="label-error">*</span>}
        </label>
      )}

      <Calendar
        value={value}
        onChange={(e) => setValue(e.value)}
        onBlur={() => setTouched(true)}
        selectionMode="range"
        dateFormat="dd/mm/yy"
        readOnlyInput
        hideOnRangeSelection
        className={`w-full ${meta.touched && meta.error ? "p-invalid" : ""}`}
        {...props}
      />

      {meta.touched && meta.error && (
        <label className="label label-error">{meta.error}</label>
      )}
    </div>
  );
};

export const DateRangePicker = ({
  label,
  value,
  onChange,
  required = false,
  ...props
}) => {
  const [rekey, setRekey] = useState(0);
  const handleChange = (e) => {
    onChange && onChange(e);
    setRekey((k) => k + 1); // NOTE: for selector to disable the focus so new selecttion is not blocked
  };

  return (
    <div>
      {label && (
        <label htmlFor={props.id || props.name} className="label">
          {label} {required && <span className="label-error">*</span>}
        </label>
      )}
      <Calendar
        key={rekey}
        value={value}
        onChange={(e) => {
          handleChange(e.value);
        }}
        selectionMode="range"
        dateFormat="dd/mm/yy"
        className={`w-full`}
        readOnlyInput
        hideOnRangeSelection
        {...props}
      />
    </div>
  );
};
