import React from "react";
import BaseNode from "../components/BaseNode";

export const DatabaseNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Database"
      inputs={["query"]}
      outputs={["result"]}
    >
      <div>Database Query</div>
    </BaseNode>
  );
};