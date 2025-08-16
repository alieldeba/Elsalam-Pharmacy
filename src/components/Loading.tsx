import React from "react";

function Loading({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center font-bold print-none ${className}`}
    >
      <p>جاري التحميل ...</p>
    </div>
  );
}

export default Loading;
