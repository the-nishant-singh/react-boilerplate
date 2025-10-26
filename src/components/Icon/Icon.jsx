import { Tooltip } from "primereact/tooltip";
import React, { useId } from "react";

const IconComponent = ({
  icon: Icon,
  size = "var(--font-lg)",
  style = {},
  tooltip,
  tooltipProps,
}) => {
  const id = useId();
  const sanitizedId = id.replace(/[^a-zA-Z0-9-_]/g, "");
  const className = `icon-tooltip${sanitizedId}`;

  return (
    <>
      {tooltip && (
        <Tooltip
          target={`.${className}`}
          position="top"
          {...tooltipProps}
          content={tooltip}
          mouseTrack
          mouseTrackLeft={10}
        />
      )}
      <span className={className} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Icon
          style={{
            width: size,
            height: size,
            color: "var(--primary-color)",
            cursor: "pointer",
            ...style,
          }}
        />
      </span>
    </>
  );
};

export default IconComponent;
