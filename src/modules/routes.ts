import { Router } from "express";
import authRouter from "./authModuels/auth.controller.js";

const router = Router();

router.use('/auth',authRouter)




export default router;