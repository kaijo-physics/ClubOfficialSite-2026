import Link from "next/link";
import type { ComponentProps } from "react";

const sharedClasses =
  "inline-flex items-center justify-center rounded-full border border-line bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
const textButtonClassName = `${sharedClasses} gap-2 px-6 py-3 text-sm text-body hover:bg-surface-muted focus-visible:outline-heading`;
export const iconButtonClassName = `${sharedClasses} size-11 hover:border-line-strong`;

type ButtonProps = ComponentProps<typeof Link> & { variant?: "icon" };

export default function Button({
  variant,
  className = "",
  ...props
}: ButtonProps) {
  const buttonClasses =
    variant === "icon" ? iconButtonClassName : textButtonClassName;
  return <Link {...props} className={`${buttonClasses} ${className}`} />;
}
