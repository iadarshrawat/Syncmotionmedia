"use client";

import React from "react";

interface UnderlineTextProps {
  children: string;
  className?: string;
}

export default function UnderlineText({ children, className = "" }: UnderlineTextProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        className="absolute left-0 bottom-0 w-full"
        height="12"
        viewBox={`0 0 ${children.length * 8} 12`}
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
      >
        <path
          d={`M 2 8 Q ${children.length * 4} 2, ${children.length * 8 - 2} 8`}
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
