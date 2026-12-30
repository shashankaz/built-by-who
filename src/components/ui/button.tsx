import Link from "next/link";

import { cn } from "cn";

const base =
  "inline-flex cursor-pointer items-center justify-center border bg-linear-to-b font-medium whitespace-nowrap transition-[filter,translate] duration-150 active:translate-y-px disabled:cursor-wait disabled:opacity-70";

const variants = {
  primary:
    "border-button-edge from-button-top via-button-mid via-45% to-button-bottom text-white shadow-button hover:brightness-120",
  secondary:
    "border-edge from-white to-canvas text-ink shadow-button-light hover:brightness-97",
};

const sizes = {
  small: "h-9 rounded-[0.625rem] px-3.5 text-sm",
  regular: "h-11 rounded-xl px-4.5 text-[0.9375rem] sm:px-5 sm:text-base",
};

type ButtonStyle = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

type LinkButtonProps = ButtonStyle &
  Omit<React.ComponentProps<typeof Link>, "className">;

type NativeButtonProps = ButtonStyle &
  Omit<React.ComponentProps<"button">, "className"> & { href?: undefined };

type ButtonProps = LinkButtonProps | NativeButtonProps;

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "regular",
  ...props
}) => {
  const className = cn(base, variants[variant], sizes[size]);

  if (props.href !== undefined)
    return <Link {...props} className={className} />;

  return <button type="button" {...props} className={className} />;
};
