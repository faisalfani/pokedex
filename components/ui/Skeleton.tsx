import type { ReactNode } from "react";

interface SkeletonProps {
  className?: string;
  children?: ReactNode;
}

export default function Skeleton({ className = "", children }: SkeletonProps) {
  return (
    <div className={`skeleton rounded-xl ${className}`} aria-hidden="true">
      {children}
    </div>
  );
}
