import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
};

export const TextLink: React.FC<TextLinkProps> = ({ href, children }) => {
  return (
    <Link
      href={href}
      className="text-[1.0625rem] font-semibold underline decoration-current/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-current sm:text-lg"
    >
      {children}
    </Link>
  );
};
