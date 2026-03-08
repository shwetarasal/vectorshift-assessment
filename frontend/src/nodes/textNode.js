import React, { useState, useEffect } from "react";
import BaseNode from "../components/BaseNode";
import { useUpdateNodeInternals } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState("");
  const [variables, setVariables] = useState([]);

  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    const regex = /{{(.*?)}}/g;
    const matches = [...text.matchAll(regex)];

    const vars = matches.map((m) => m[1].trim());

    setVariables(vars);

    // 🔑 Tell ReactFlow the node structure changed
    updateNodeInternals(id);

  }, [text, id, updateNodeInternals]);

  return (
    <BaseNode
      title="Text"
      inputs={variables}
      outputs={["output"]}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text..."
        style={{
          width: "100%",
          minHeight: "60px",
          resize: "vertical"
        }}
      />
    </BaseNode>
  );
};