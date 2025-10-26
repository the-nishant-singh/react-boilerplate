import React from "react";
import { Tag as PTag } from "primereact/tag";

const Tag = ({ severity = "primary", label }) => {
  return (
    <div>
      <PTag value={`${label}`} severity={severity} />
    </div>
  );
};

export default Tag;
