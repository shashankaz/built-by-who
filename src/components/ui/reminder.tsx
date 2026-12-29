import { cn } from "cn";

type ReminderProps = {
  className?: string;
  children: React.ReactNode;
};

export const Reminder: React.FC<ReminderProps> = ({ className, children }) => {
  return (
    <p
      className={cn(
        "flex items-center justify-center rounded-xl border border-dashed border-ink-soft/60 p-4 text-center text-ink-soft",
        className,
      )}
    >
      {children}
    </p>
  );
};
