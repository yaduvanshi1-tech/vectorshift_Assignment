import { Handle, Position } from "reactflow";

const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
}) => {
  return (
    <div
      style={{
        width: 240,
        minHeight: 140,
        background: "#1e1e2f",
        color: "white",
        border: "1px solid #34344a",
        borderRadius: "16px",
        padding: "14px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        position: "relative",
        transition: "0.2s ease",
      }}
    >
      {/* INPUT HANDLES */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{
            top: 45 + index * 28,
            background: "#8b5cf6",
            width: 10,
            height: 10,
            border: "2px solid white",
          }}
        />
      ))}

      {/* OUTPUT HANDLES */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{
            top: 45 + index * 28,
            background: "#06b6d4",
            width: 10,
            height: 10,
            border: "2px solid white",
          }}
        />
      ))}

      {/* TITLE */}
      <div
        style={{
          fontSize: "17px",
          fontWeight: "600",
          marginBottom: "12px",
          borderBottom: "1px solid #34344a",
          paddingBottom: "8px",
        }}
      >
        {title}
      </div>

      {/* CONTENT */}
      <div
        style={{
          fontSize: "14px",
          color: "#d1d5db",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default BaseNode;