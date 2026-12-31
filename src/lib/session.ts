import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { randomUUID } from "node:crypto";

import { redis } from "@/lib/redis";
import {
  createSessionToken,
  readSessionToken,
  sessionCookie,
  sessionSeconds,
} from "@/lib/session-token";

type Session = { email: string };

const getSessionKey = (sessionId: string) => `session:${sessionId}`;

const getSessionId = async () => {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(sessionCookie);
  const token = cookie?.value;

  return readSessionToken(token);
};

export const startSession = async (session: Session) => {
  const sessionId = randomUUID();
  const sessionKey = getSessionKey(sessionId);
  const token = await createSessionToken(sessionId);

  await redis.set(sessionKey, session, { ex: sessionSeconds });

  const cookieStore = await cookies();
  cookieStore.set(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionSeconds,
  });
};

export const getSession = cache(async () => {
  const sessionId = await getSessionId();

  if (!sessionId) {
    return null;
  }

  const sessionKey = getSessionKey(sessionId);

  return redis.get<Session>(sessionKey);
});

export const requireSession = async () => {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return session;
};

export const endSession = async () => {
  const sessionId = await getSessionId();

  if (sessionId) {
    const sessionKey = getSessionKey(sessionId);
    await redis.del(sessionKey);
  }

  const cookieStore = await cookies();
  cookieStore.delete(sessionCookie);
};
