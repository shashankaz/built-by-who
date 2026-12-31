import { jwtVerify, SignJWT } from "jose";

export const sessionCookie = "session";
export const sessionSeconds = 60 * 60 * 24;

const algorithm = "HS256";

const getSecret = () => {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is not set.");
  }

  return new TextEncoder().encode(secret);
};

export const createSessionToken = (sessionId: string) =>
  new SignJWT({ sessionId })
    .setProtectedHeader({ alg: algorithm })
    .setIssuedAt()
    .setExpirationTime(`${sessionSeconds}s`)
    .sign(getSecret());

export const readSessionToken = async (token = "") => {
  const secret = getSecret();

  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: [algorithm],
    });

    return typeof payload.sessionId === "string" ? payload.sessionId : null;
  } catch {
    return null;
  }
};
