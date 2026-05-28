import React from "react";
import BaseNode from "./BaseNode";

export const MathNode = () => {
  return (
    <BaseNode
      title="Math Node"
      inputs={[
        { id: "math-input-1" },
        { id: "math-input-2" },
      ]}
      outputs={[{ id: "math-output" }]}
    >
      <div>Perform calculations</div>
    </BaseNode>
  );
};