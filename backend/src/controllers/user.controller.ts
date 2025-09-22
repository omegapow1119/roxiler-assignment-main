import { Router } from "express";
import { userService } from "../services/user.service";
import { validateJwt } from "../middleware/validate-jwt";
import { body, validationResult } from "express-validator";

const user = Router();

user.use(validateJwt);

user.get("/", async (req, res) => {
  const userId = req.user.userId;
  const user = await userService.getUserById(userId);
  console.log(user);
  res.json(user);
});

user.post(
  "/",
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("address").notEmpty().withMessage("Address is required"),
  body("role").notEmpty().withMessage("Role is required"),
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, address, role } = req.body;
    const newUser = await userService.createUser(
      name,
      email,
      password,
      address,
      role
    );
    res.status(201).json(newUser);
  }
);

user.get("/search", async (req, res) => {
  const { q } = req.query;

  const users = await userService.searchUsers(q as string);
  res.json(users);
});

export default user;
