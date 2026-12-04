import type { Request, Response } from "express";
import * as favoritoService from "../services/favorito.service";
import { getUsuarioLogadoId, getUuidParam } from "../utils/request";

export async function listarFavoritos(
  req: Request,
  res: Response,
): Promise<void> {
  const favoritos = await favoritoService.listarFavoritos(
    getUuidParam(req, "perfilId"),
    getUsuarioLogadoId(req),
  );
  res.json(favoritos);
}

export async function adicionarFavorito(
  req: Request,
  res: Response,
): Promise<void> {
  await favoritoService.adicionarFavorito(
    getUuidParam(req, "perfilId"),
    getUuidParam(req, "botaoId"),
    getUsuarioLogadoId(req),
  );
  res.status(204).send();
}

export async function removerFavorito(
  req: Request,
  res: Response,
): Promise<void> {
  await favoritoService.removerFavorito(
    getUuidParam(req, "perfilId"),
    getUuidParam(req, "botaoId"),
    getUsuarioLogadoId(req),
  );
  res.status(204).send();
}
