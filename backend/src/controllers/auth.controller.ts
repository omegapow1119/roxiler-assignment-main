import { Router } from "express";
import { authService } from "../services/auth.service";
import { body, validationResult } from "express-validator";
import { validateJwt } from "../middleware/validate-jwt";

const auth = Router();

auth.post(
  "/sign-up",
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Invalid email"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("address").notEmpty().withMessage("Address is required"),
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password, address } = req.body;
      const { accessToken, refreshToken, user } = await authService.signUp(
        name,
        email,
        password,
        address
      );
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false, // Set to true in production with HTTPS
        sameSite: "none", // Allows cross-origin cookies
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        path: "/",
      });
      return res.status(201).json({ accessToken, refreshToken, user });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
    }
  }
);

auth.post(
  "/sign-in",
  body("email").isEmail().withMessage("Invalid email"),
  body("password").notEmpty().withMessage("Password is required"),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const { accessToken, refreshToken, user } = await authService.signIn(
        email,
        password
      );
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false, // Set to true in production with HTTPS
        sameSite: "none", // Allows cross-origin cookies
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        path: "/",
      });
      return res.status(200).json({ accessToken, refreshToken, user });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
    }
  }
);

auth.put(
  "/update-password",
  validateJwt,
  body("currentPassword")
    .notEmpty()
    .withMessage("Current password is required"),
  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("New password must be at least 6 characters"),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { currentPassword, newPassword } = req.body;
      const userId = req.user?.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      await authService.updatePassword(userId, currentPassword, newPassword);
      return res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
    }
  }
);

auth.post("/sign-out", (req, res) => {
  res.clearCookie("refreshToken");
  res.status(200).json({ message: "Sign-out successful" });
});

auth.post("/refresh", async (req, res) => {
  try {
    console.log(req.cookies);
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      return res.status(401).json({ error: "No refresh token provided" });
    }

    const { accessToken, user } = await authService.refreshToken(refreshToken);

    return res.status(200).json({ accessToken, user });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
  }
});

export default auth;
