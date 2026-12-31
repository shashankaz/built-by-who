import "server-only";

import { headers } from "next/headers";

import { Ratelimit } from "@upstash/ratelimit";

import { redis } from "@/lib/redis";

const attempts = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "15 m"),
  prefix: "attempts",
});

export const hasTooManyAttempts = async () => {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for") ?? "unknown";
  const [address] = forwardedFor.split(",");

  const { success } = await attempts.limit(address);

  return !success;
};
