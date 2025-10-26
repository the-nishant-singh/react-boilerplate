import React, { useState } from "react";
import { Calendar } from "primereact/calendar";

export const MonthPicker = ({
  label,
  value,
  onChange,
  required = false,
  ...props
}) => {
  const [rekey, setRekey] = useState(0);
  const handleChange = (e) => {
    onChange && onChange(e);
    setRekey((k) => k + 1); // NOTE: for month selector to disable the focus so new selecttion is not blocked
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
        onChange={(e) => handleChange(e.value)}
        className={`w-full`}
        dateFormat="MM yy"
        view="month"
        // showButtonBar
        {...props}
      />
    </div>
  );
};
