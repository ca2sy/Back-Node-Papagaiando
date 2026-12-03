import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import * as usuarioController from "../controllers/usuario.controller";
import { requireAuth } from "../middleware/jwtAuth.middleware";
import { loginLimiter, senhaLimiter } from "../middleware/rateLimit.middleware";

const router = Router();

router.post("/login", loginLimiter, authController.login);
router.post("/verificar-senha", senhaLimiter, requireAuth, authController.verificarSenha);

router.post("/esqueci-senha", senhaLimiter, usuarioController.esqueciSenha);
router.post("/redefinir-senha", senhaLimiter, usuarioController.redefinirSenha);

export default router;