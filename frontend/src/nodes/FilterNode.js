import React from "react";
import BaseNode from "../components/BaseNode";

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Filter"
      inputs={["data"]}
      outputs={["filtered"]}
    >
      <div>Data Filter</div>
    </BaseNode>
  );
};