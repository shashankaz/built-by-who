"use client";

import { Button } from "@/components/ui/button";
import { heading } from "@/components/ui/styles";

type ManageWorkErrorProps = { retry: () => void };

const ManageWorkError: React.FC<ManageWorkErrorProps> = ({ retry }) => {
  return (
    <>
      <h1 className={heading}>Your work didn&apos;t load</h1>
      <p className="mt-4 mb-8 max-w-[52ch] text-lg leading-relaxed text-ink-soft">
        Check that the database is running, that DATABASE_URL is set in .env and
        that the Project table exists.
      </p>
      <Button onClick={() => retry()}>Try again</Button>
    </>
  );
};

export default ManageWorkError;
