"use client";

import React from "react";
import { cn } from "@/lib/utils";

type ProgressProps = {
  value?: number; // 0 to 100
  className?: string;
};

function Progress({ value = 0, className }: ProgressProps) {
  return (
    <div
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className
      )}
    >
      <div
        className="h-full bg-primary transition-all duration-300 ease-in-out"
        style={{
          width: `${Math.min(Math.max(value, 0), 100)}%`,
        }}
      />
    </div>
  );
}

export { Progress };