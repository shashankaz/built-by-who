import "server-only";

import { headers } from "next/headers";

import { Ratelimit } from "@upstash/ratelimit";

import { redis } from "@/lib/redis";

const attempts = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "15 m"),
  prefix: "attempts",
});

const enquiries = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 h"),
  prefix: "enquiries",
  timeout: 2000,
});

const getAddress = async () => {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for") ?? "unknown";
  const [address] = forwardedFor.split(",");

  return address;
};

export const hasTooManyAttempts = async () => {
  const { success } = await attempts.limit(await getAddress());

  return !success;
};

/** If the counter can't be reached, the enquiry goes through: a lost customer costs more than some spam. */
export const hasTooManyEnquiries = async () => {
  const address = await getAddress();

  try {
    const { success } = await enquiries.limit(address);

    return !success;
  } catch (error) {
    console.error("Enquiries not counted:", error);

    return false;
  }
};
