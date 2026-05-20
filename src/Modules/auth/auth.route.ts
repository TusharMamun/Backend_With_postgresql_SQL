import { Router } from "express";
import { Authcontroller } from "./auth.controller";

const router = Router();
router.post("/login",Authcontroller.loginUser)

export const authRouter = router