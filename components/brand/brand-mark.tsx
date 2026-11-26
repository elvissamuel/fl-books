import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const logoSourceSize = 1559;
const visibleLogo = { left: 311, top: 453, width: 955, height: 518 };
const trimmedLogoHeight = 50;
const trimmedScale = trimmedLogoHeight / visibleLogo.height;

const trimmedFrame = {
  width: Math.round(visibleLogo.width * trimmedScale),
  height: trimmedLogoHeight,
};

const trimmedImage = {
  width: logoSourceSize * trimmedScale,
  height: logoSourceSize * trimmedScale,
  left: -visibleLogo.left * trimmedScale,
  top: -visibleLogo.top * trimmedScale,
};

export function BrandMark({
  className,
  tone = "brand",
  trimmed = false,
}: {
  className?: string;
  tone?: "brand" | "light";
  trimmed?: boolean;
}) {
  const light = tone === "light";
  const source = light ? "/AFL-Books-04.png" : "/AFL-Books-03.png";

  if (trimmed) {
    return (
      <Link
        href="/"
        aria-label="AFL Books home"
        className="relative inline-flex shrink-0 overflow-hidden"
        style={trimmedFrame}
      >
        <Image
          src={source}
          alt="AFL Books"
          width={logoSourceSize}
          height={logoSourceSize}
          sizes="160px"
          priority
          className={cn("absolute max-w-none", light && "brightness-0 invert", className)}
          style={trimmedImage}
        />
      </Link>
    );
  }

  return (
    <Link href="/" aria-label="AFL Books home" className="inline-flex shrink-0 items-center">
      <Image
        src={source}
        alt="AFL Books"
        width={logoSourceSize}
        height={logoSourceSize}
        sizes="(min-width: 768px) 128px, 96px"
        priority
        className={cn("h-24 w-auto", light && "brightness-0 invert", className)}
      />
    </Link>
  );
}
