import { redirect } from "next/navigation";

import { getSession } from "@/lib/session";

export const SignedInRedirect = async () => {
  const session = await getSession();

  if (session) {
    redirect("/admin/leads");
  }

  return null;
};
