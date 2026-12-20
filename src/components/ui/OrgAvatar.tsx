import { cn } from "@/src/lib/utils";

interface OrgAvatarProps {
  shortName: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const OrgAvatar = ({ shortName, size = "md", className }: OrgAvatarProps) => {
  if (!shortName) return null;

  const len = shortName.length;

  const sizeClasses = {
    sm: "h-10 w-10 rounded-xl",
    md: "h-11 w-11 rounded-xl",
    lg: "h-16 w-16 rounded-2xl",
  };

  // Scale font size based on length to ensure it fits
  const fontClass =
    len <= 3 ? "text-xs" :
    len <= 5 ? "text-[10px]" :
    len <= 8 ? "text-[8px]" :
    "text-[7px]";

  // Break long shortNames at natural separators or midpoint for wrapping
  const display = (() => {
    if (len <= 6) return shortName.toUpperCase();

    // Break at hyphen if present (e.g. "darul-ulum" → "DARUL" / "ULUM")
    if (shortName.includes("-")) {
      const parts = shortName.split("-");
      return parts.map((p) => p.toUpperCase()).join("\n");
    }

    // Otherwise break at midpoint
    const mid = Math.ceil(len / 2);
    return (shortName.slice(0, mid) + "\n" + shortName.slice(mid)).toUpperCase();
  })();

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden font-bold leading-tight text-center whitespace-pre-wrap break-all",
        "bg-primary-50 text-primary-700 dark:bg-primary-950/50 dark:text-primary-200",
        sizeClasses[size],
        fontClass,
        className,
      )}
    >
      {display}
    </span>
  );
};

export default OrgAvatar;
