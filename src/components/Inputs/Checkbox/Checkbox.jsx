import { Checkbox as PrimeCheckbox } from "primereact/checkbox";
import classes from "./Checkbox.module.css";

export const Checkbox = ({ name, label, defaultValue, onChange }) => {
  const handleChange = (e) => {
    onChange && onChange(e.checked); // PrimeReact uses `e.checked`
  };

  return (
    <div className={classes.CheckboxWrapper}>
      <PrimeCheckbox
        inputId={name}
        checked={defaultValue}
        onChange={handleChange}
        name={name}
      />
      {label && (
        <label htmlFor={name} className={`label`}>
          {label}
        </label>
      )}
    </div>
  );
};
