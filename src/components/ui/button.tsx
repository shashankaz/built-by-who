import Link from "next/link";

import { cn } from "cn";

const base =
  "inline-flex w-fit cursor-pointer items-center justify-center rounded-[3px] font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-wait disabled:opacity-70";

const variants = {
  primary: "bg-vermilion text-white hover:bg-vermilion-deep",
  secondary:
    "border border-current/55 bg-transparent text-inherit hover:border-current hover:bg-current/8",
};

const sizes = {
  small: "h-10 px-4 text-[0.9375rem]",
  regular: "h-13 px-6 text-[1.0625rem]",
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
