import { requireSession } from "@/lib/session";

export const SignedInAs = async () => {
  const { email } = await requireSession();

  return <>Signed in as {email}.</>;
};
