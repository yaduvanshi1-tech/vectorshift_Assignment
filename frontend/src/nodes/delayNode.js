import React from "react";
import BaseNode from "./BaseNode";

export const DelayNode = () => {
  return (
    <BaseNode
      title="Delay Node"
      inputs={[{ id: "delay-input" }]}
      outputs={[{ id: "delay-output" }]}
    >
      <div>Add execution delay</div>
    </BaseNode>
  );
};