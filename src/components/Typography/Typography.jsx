import React from "react";
import classes from "./Typography.module.css";

const Typography = ({
  size = "base",
  content,
  subtext = false,
  className = ""
}) => {
  const variantClass = subtext ? "subtext" : `text-${size}`;

  return (
    <div
      className={`${classes.text} ${classes[variantClass]} ${
        className ? className : ""
      }`}
    >
      {content}
    </div>
  );
};

export default Typography;
