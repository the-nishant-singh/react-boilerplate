import { Button as PButton } from "primereact/button";

const Button = ({ label, size = "small", ...props }) => {
  return (
    <PButton label={label} className={`p-button`} size={size} {...props} />
  );
};
export default Button;
