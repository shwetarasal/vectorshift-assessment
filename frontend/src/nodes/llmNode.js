import React from "react";
import BaseNode from "../components/BaseNode";

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      title="LLM"
      inputs={["prompt"]}
      outputs={["response"]}
    >
      <div>LLM Model</div>
    </BaseNode>
  );
};