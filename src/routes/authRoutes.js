import { Router } from "express";
import { loginValidation, registerValidation, requestResetEmailSchema, resetPasswordSchema } from "../validations/authValidation.js";
import { loginUser, logoutUser, refreshUserSession, registerUser, requestResetEmail, resetPassword } from "../controllers/authController.js";

const router = Router();

router.post('/auth/register', registerValidation, registerUser);
router.post('/auth/login', loginValidation, loginUser);
router.post('/auth/logout', logoutUser);
router.post('/auth/refresh', refreshUserSession);
router.post('/auth/request-reset-email', requestResetEmailSchema, requestResetEmail);
router.post('/auth/reset-password', resetPasswordSchema, resetPassword)
export default router;
