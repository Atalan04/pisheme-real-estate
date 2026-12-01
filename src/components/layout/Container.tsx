import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`className="mx-auto mt-25 max-w-225 p-2.5 min-[601px]:max-[900px]:p-5 min-[901px]:p-0"  ${className}`}
    >
      {children}
    </div>
  );
}
