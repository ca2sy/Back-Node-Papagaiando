import { Router } from "express";
import * as favoritoController from "../controllers/favorito.controller";
import * as perfilController from "../controllers/perfil.controller";
import { requireAuth } from "../middleware/jwtAuth.middleware";

const router = Router();

router.use(requireAuth); 

router.post("/", perfilController.criarPerfil);
router.get("/me", perfilController.listarMeusPerfis); 
router.get("/:perfilId/favoritos", favoritoController.listarFavoritos);
router.put(
  "/:perfilId/favoritos/:botaoId",
  favoritoController.adicionarFavorito,
);
router.delete(
  "/:perfilId/favoritos/:botaoId",
  favoritoController.removerFavorito,
);
router.post(
  "/:perfilId/tutoriais/:contexto/entrada",
  perfilController.registrarEntradaTutorial,
);
router.get("/:id", perfilController.buscarPorId);
router.put("/:id", perfilController.atualizarPerfil);
router.delete("/:id", perfilController.deletarPerfil);

export default router;