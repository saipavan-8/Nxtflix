const AUTH_ENDPOINT = "https://serverless-api-teal.vercel.app/api/auth/signin";

/**
 * Sign in with email and password.
 * Resolves with the auth token string on success.
 * Throws an Error with the API's message on failure.
 */
export async function signIn(email, password) {
  const response = await fetch(AUTH_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const message =
      (body && (body.message || body.error)) || "Unable to sign in. Please try again.";
    throw new Error(message);
  }

  const token = extractToken(body);

  if (!token) {
    throw new Error("Sign in succeeded but no token was returned.");
  }

  return {
    token,
    user: body?.data?.user ?? body?.user ?? null,
  };
}

function extractToken(body) {
  if (!body) return null;
  return (
    body.jwt_token ||
    body.token ||
    body.jwtToken ||
    body?.data?.token ||
    body?.data?.jwt_token ||
    body?.data?.jwtToken ||
    null
  );
}
