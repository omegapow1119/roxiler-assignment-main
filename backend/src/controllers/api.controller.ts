import { Router } from "express";
import auth from "./auth.controller";
import user from "./user.controller";
import stores from "./stores.controller";

const api = Router();

api.use("/auth", auth);
api.use("/user", user);
api.use("/stores", stores);

export default api;
