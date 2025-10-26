import { Tooltip } from "primereact/tooltip";
import { useState } from "react";
// import { useId } from "react";

const generateSafeId = () =>
  `tooltip-${Math.random().toString(36).substr(2, 9)}`;

const CustomTooltip = (props) => {
  const [id] = useState(generateSafeId); // Only generate once per render

  return (
    <>
      <span id={id} className="inline-block">
        {props.children}
      </span>
      <Tooltip
        target={`#${id}`}
        placeholder="Top"
        content={props.content}
        style={{
          maxWidth: "40vw",
          maxHeight: "40vw"
        }}
      />
    </>
  );
};

export default CustomTooltip;
