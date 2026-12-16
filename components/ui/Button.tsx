import Link from "next/link";
import type { ComponentProps } from "react";

const sharedClasses =
  "inline-flex items-center justify-center rounded-full border transition-colors active:duration-75 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2";

export const iconButtonClassName = `${sharedClasses} size-11 border-line bg-surface hover:border-line-strong active:border-line-strong`;

const buttonColors = {
  primary: "border-heading bg-heading text-white hover:bg-heading/90 active:bg-heading/90",
  secondary: "border-line bg-surface text-body hover:bg-surface-muted active:bg-surface-muted",
};

const textButtonClassName = `${sharedClasses} focus-visible:outline-heading gap-2 px-6 py-3 text-sm font-medium`;

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "text" | "wide" | "icon";
  priority?: keyof typeof buttonColors;
};

export default function Button({
  variant = "text",
  priority = "secondary",
  className = "",
  ...props
}: ButtonProps) {
  if (variant === "icon") {
    return (
      <Link {...props} className={`${iconButtonClassName} ${className}`} />
    );
  }

  const size =
    variant === "wide"
      ? "w-full sm:min-h-12 sm:w-fit sm:min-w-80 sm:text-base"
      : "";
  return (
    <Link
      {...props}
      className={`${textButtonClassName} ${buttonColors[priority]} ${size} ${className}`}
    />
  );
}
