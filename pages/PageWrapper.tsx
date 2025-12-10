import React from "react";

const PageWrapper = ({
  children,
  width = "800px",    // default width, can pass px, %, or Tailwind class
  height = "auto",    // default height
  padding = "2rem",   // default padding
  className = "",     // any extra custom classes
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div
        className={`bg-slate-800 rounded-2xl shadow-lg ${className}`}
        style={{
          width,
          height,
          padding,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default PageWrapper;
