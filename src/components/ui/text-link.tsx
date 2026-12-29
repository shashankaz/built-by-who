import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
};

export const TextLink: React.FC<TextLinkProps> = ({ href, children }) => {
  return (
    <Link
      href={href}
      className="text-lg font-medium underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
    >
      {children}
    </Link>
  );
};
