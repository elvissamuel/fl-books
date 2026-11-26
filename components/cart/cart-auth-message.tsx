"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LogIn } from "lucide-react";
import { AnimatedMessage } from "@/components/feedback/animated-message";

const signInMessage = "Sign in to add books to your cart.";

export function CartAuthMessage({
  message,
  className,
}: {
  message: string;
  className?: string;
}) {
  const pathname = usePathname();
  const [here, setHere] = useState(pathname);

  useEffect(() => {
    setHere(window.location.pathname + window.location.search);
  }, [pathname]);

  function renderMessage(shownMessage: string) {
    if (shownMessage !== signInMessage) {
      return shownMessage;
    }

    return (
      <span className="flex items-center justify-center gap-2 rounded-[5px] border border-[#fe7e48]/30 bg-[#fff4ee] px-3 py-2 text-[13px] leading-5 text-[#1c1f24]">
        <LogIn className="size-4 shrink-0 text-[#fe7e48]" strokeWidth={1.75} />
        <span>
          <a
            href={`/login?next=${encodeURIComponent(here)}`}
            className="font-semibold text-brand underline underline-offset-2 hover:text-brand-hover"
          >
            Sign in
          </a>{" "}
          to add books to your cart.
        </span>
      </span>
    );
  }

  return <AnimatedMessage message={message} className={className} renderMessage={renderMessage} />;
}
