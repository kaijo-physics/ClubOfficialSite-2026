import Link from "next/link";
import type { ComponentProps } from "react";

const pill =
  "inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading";

export const iconButtonClassName =
  "border-line bg-surface hover:border-line-strong inline-flex size-11 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary: `${pill} bg-blue-500 text-white hover:bg-blue-400`,
  secondary: `${pill} border border-line bg-surface text-body hover:bg-surface-muted`,
  icon: iconButtonClassName,
  unstyled: "",
};

type ButtonProps = { variant?: keyof typeof variants } & (
  | ComponentProps<typeof Link>
  | (ComponentProps<"button"> & { href?: undefined })
);

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = [variants[variant], className].filter(Boolean).join(" ");

  if (props.href !== undefined) {
    return <Link {...props} className={classes} />;
  }

  return (
    <button {...props} type={props.type ?? "button"} className={classes} />
  );
}
