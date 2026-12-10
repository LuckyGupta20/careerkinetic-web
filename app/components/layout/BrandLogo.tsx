import Image from "next/image";

type BrandLogoProps = {
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
};

const SIZE_MAP = {
  sm: "h-auto w-[108px]",
  md: "h-auto w-[124px] lg:w-[144px]",
  lg: "h-auto w-[152px] md:w-[172px]",
} as const;

export default function BrandLogo({
  size = "md",
  priority = false,
  className = "",
}: BrandLogoProps) {
  return (
    <Image
      src="/final logo.svg"
      alt="MyBodyQode"
      width={848}
      height={319}
      priority={priority}
      className={`${SIZE_MAP[size]} shrink-0 ${className}`.trim()}
    />
  );
}
