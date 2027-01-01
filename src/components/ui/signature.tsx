import { cn } from "cn";

type SignatureProps = { className?: string };

/** Our name, small, with the stroke a sign painter leaves under it. Sized by the text size around it. */
export const Signature: React.FC<SignatureProps> = ({ className }) => {
  return (
    <span
      className={cn(
        "relative inline-block pb-[0.3em] font-display leading-none whitespace-nowrap",
        className,
      )}
    >
      Build by Who
      <svg
        aria-hidden="true"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[0.26em] w-full text-vermilion"
      >
        <path
          fill="currentColor"
          d="M2 9.6C38 4.4 92 1.6 139 2.3c22 .3 43 1.5 59 3.9-20-.7-43-.9-66 .1C88 8.200 45 10.300 14 13.200 7 13.800 0 10 2 9.600Z"
        />
      </svg>
    </span>
  );
};
