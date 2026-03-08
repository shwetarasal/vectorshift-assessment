import React from "react";
import { Handle, Position } from "reactflow";

const BaseNode = ({ title, inputs = [], outputs = [], children }) => {
  return (
    <div
      style={{
        border: "1px solid #333",
        borderRadius: "8px",
        padding: "10px",
        background: "white",
        minWidth: "180px",
        position: "relative"
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: "5px" }}>{title}</div>

      {/* Dynamic Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input}
          type="target"
          position={Position.Left}
          id={input}
          style={{ top: 40 + index * 20 }}
        />
      ))}

      <div>{children}</div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output}
          type="source"
          position={Position.Right}
          id={output}
          style={{ top: 40 + index * 20 }}
        />
      ))}
    </div>
  );
};

export default BaseNode;