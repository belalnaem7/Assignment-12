import { Router } from "express";
import { AuthServices } from "./auth.service";
import validation from "../../middleware/validation.middleware";
import { signupSchema } from "./auth.validation";

const authRouter = Router();

const authService = new AuthServices();


authRouter.post('/signup',validation(signupSchema),authService.signUp)









export default authRouter;