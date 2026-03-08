import React from "react";
import BaseNode from "../components/BaseNode";

export const ImageNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Image"
      inputs={["image_input"]}
      outputs={["image_output"]}
    >
      <div>Image Processor</div>
    </BaseNode>
  );
};