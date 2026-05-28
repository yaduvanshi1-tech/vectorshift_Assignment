import React from "react";
import BaseNode from "./BaseNode";

export const EmailNode = () => {
  return (
    <BaseNode
      title="Email Node"
      inputs={[{ id: "email-input" }]}
      outputs={[{ id: "email-output" }]}
    >
      <div>Send email notifications</div>
    </BaseNode>
  );
};