import Image from "next/image";
import { UserRound } from "lucide-react";
import { avatarColour, initialsFromName, isLightColour } from "@/core/profile/avatar";
import { cn } from "@/lib/utils";

export function UserAvatar({
  src,
  name,
  colour,
  size,
  className,
}: {
  src: string | null | undefined;
  name: string;
  colour?: string | null;
  size: number;
  className?: string;
}) {
  const hasHostedPhoto = Boolean(src?.startsWith("http"));

  if (src && hasHostedPhoto) {
    return (
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        unoptimized
        className={cn("shrink-0 rounded-full object-cover", className)}
        style={{ width: size, height: size }}
      />
    );
  }

  const initials = initialsFromName(name);

  if (initials) {
    const backgroundColor = avatarColour(name, colour);

    return (
      <span
        aria-hidden
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
          isLightColour(backgroundColor) ? "text-neutral-900" : "text-white",
          className,
        )}
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.38),
          backgroundColor,
        }}
      >
        {initials}
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-neutral-200 text-neutral-500", className)}
      style={{ width: size, height: size }}
    >
      <UserRound className="size-1/2" strokeWidth={1.75} />
    </span>
  );
}
