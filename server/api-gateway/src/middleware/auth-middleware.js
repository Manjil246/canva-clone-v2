import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.AUTH_GOOGLE_ID);

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Access Denied. No token provided",
    });
  }

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.AUTH_GOOGLE_ID,
    });
    const payload = ticket.getPayload();
    //Add user info in req.user
    req.user = {
      userId: payload["sub"],
      email: payload["email"],
      name: payload["name"],
    };

    //Add user id to headers in downstream services
    req.headers["x-user-id"] = payload["sub"];
    req.headers["x-user-email"] = payload["email"];
    req.headers["x-user-name"] = payload["name"];
    next();
  } catch (error) {
    console.error("Invalid token", error);
    return res.status(401).json({
      error: "Access Denied. Invalid token",
    });
  }
};
