import React from "react";
import BaseNode from "./BaseNode";

export const FilterNode = () => {
  return (
    <BaseNode
      title="Filter Node"
      inputs={[{ id: "filter-input" }]}
      outputs={[{ id: "filter-output" }]}
    >
      <div>Filter incoming data</div>
    </BaseNode>
  );
};