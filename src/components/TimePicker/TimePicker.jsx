import React, { useState } from "react";
import { Calendar } from "primereact/calendar";

export const TimePicker = ({
  label,
  value,
  onChange,
  required = false,
  ...props
}) => {
  const handleChange = (val) => {
    if (!val) return;
    onChange && onChange(val);
  };

  return (
    <div>
      {label && (
        <label
          htmlFor={props.id || props.name || "calendar-timeonly"}
          className="label"
        >
          {label} {required && <span className="label-error">*</span>}
        </label>
      )}
      <Calendar
        id="calendar-timeonly"
        value={value}
        onChange={(e) => handleChange(e.value)}
        className="w-full"
        timeOnly
        hourFormat="24"
        {...props}
      />
    </div>
  );
};
