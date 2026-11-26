"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AnimatedMessage({
  message,
  className,
  role = "alert",
  renderMessage,
}: {
  message: string | null | undefined;
  className?: string;
  role?: "alert" | "status";
  renderMessage?: (message: string) => ReactNode;
}) {
  const currentMessage = message ?? "";
  const [lastShownMessage, setLastShownMessage] = useState(currentMessage);

  if (currentMessage && currentMessage !== lastShownMessage) {
    setLastShownMessage(currentMessage);
  }

  const visible = currentMessage.length > 0;
  const content = renderMessage ? renderMessage(lastShownMessage) : lastShownMessage;

  return (
    <div
      aria-live="polite"
      className={cn(
        "grid transition-[grid-template-rows,opacity,translate] duration-300 ease-out motion-reduce:transition-none",
        visible ? "grid-rows-[1fr] translate-x-0 opacity-100" : "grid-rows-[0fr] -translate-x-3 opacity-0",
      )}
    >
      <div className="overflow-hidden">
        <p
          role={visible ? role : undefined}
          className={cn(
            "animate-in duration-300 fade-in-0 slide-in-from-left-3 motion-reduce:animate-none",
            className,
          )}
        >
          {content}
        </p>
      </div>
    </div>
  );
}
