import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type HoneycombLoaderProps = ComponentPropsWithoutRef<"div">;

export function HoneycombLoader({ className, ...props }: HoneycombLoaderProps) {
  return (
    <div role="status" aria-label="Loading" {...props} className={cn("honeycomb", className)}>
      {Array.from({ length: 7 }, (_, index) => <div key={index} aria-hidden="true" />)}
    </div>
  );
}

// Preserve the supplied component's import name for standalone use.
export const Component = HoneycombLoader;
