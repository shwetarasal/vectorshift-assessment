import React from "react";
import BaseNode from "../components/BaseNode";

export const APINode = ({ id, data }) => {
  return (
    <BaseNode
      title="API"
      inputs={["request"]}
      outputs={["response"]}
    >
      <div>API Request</div>
    </BaseNode>
  );
};