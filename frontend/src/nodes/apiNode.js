import React from "react";
import BaseNode from "./BaseNode";

export const APINode = () => {
  return (
    <BaseNode
      title="API Node"
      inputs={[{ id: "api-input" }]}
      outputs={[{ id: "api-output" }]}
    >
      <div>Fetch data from API</div>
    </BaseNode>
  );
};