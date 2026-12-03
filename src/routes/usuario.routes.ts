import { Router } from "express";
import * as usuarioController from "../controllers/usuario.controller";
import { requireAuth } from "../middleware/jwtAuth.middleware";
import { cadastroLimiter, senhaLimiter } from "../middleware/rateLimit.middleware";

const router = Router();

router.post("/", cadastroLimiter, usuarioController.criarUsuario);
router.post("/esqueci-senha", senhaLimiter, usuarioController.esqueciSenha);
router.get(
  "/validar-token-recuperacao",
  usuarioController.validarTokenRecuperacao,
);
router.post("/redefinir-senha", senhaLimiter, usuarioController.redefinirSenha);

router.get("/me", requireAuth, usuarioController.buscarMeuPerfil);
router.put("/me", requireAuth, usuarioController.atualizarMeuPerfil);
router.delete("/me", requireAuth, usuarioController.deletarMinhaConta);

export default router;