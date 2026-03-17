import { Router } from "express";
import { register } from "../controllers/auth.controller.js";
import { registerValidation } from "../validations/auth.validation.js";

const authRouter = Router();

authRouter.post("/register", registerValidation, register);

export default authRouter;