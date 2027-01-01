import { cn } from "cn";

type ReminderProps = {
  className?: string;
  children: React.ReactNode;
};

/** A note to ourselves about something missing. Show it only when `showReminders` is on. */
export const Reminder: React.FC<ReminderProps> = ({ className, children }) => {
  return (
    <p
      className={cn(
        "flex items-center justify-center rounded-[3px] border border-dashed border-current/60 p-4 text-center",
        className,
      )}
    >
      {children}
    </p>
  );
};
