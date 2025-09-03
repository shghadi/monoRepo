import React from "react";

export const Button: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <button className="px-3 py-1 rounded bg-blue-500 text-white">
      {children}
    </button>
  );
};

export default Button;

