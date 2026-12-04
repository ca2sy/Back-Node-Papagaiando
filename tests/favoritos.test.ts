import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    perfil: {
      count: vi.fn(),
      delete: vi.fn(),
    },
    botao: {
      count: vi.fn(),
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
    favorito: {
      findMany: vi.fn(),
      upsert: vi.fn(),
      deleteMany: vi.fn(),
    },
    categoria: {
      count: vi.fn(),
    },
    personalizacaoCategoria: {
      deleteMany: vi.fn(),
    },
    personalizacaoBotao: {
      deleteMany: vi.fn(),
    },
    $transaction: vi.fn(),
  },
}));

vi.mock("../src/config/prisma", () => ({ prisma: prismaMock }));

import app from "../src/app";
import * as botaoService from "../src/services/botao.service";
import * as perfilService from "../src/services/perfil.service";
import { generateToken } from "../src/utils/jwt";

const usuarioId = "e9c934f8-0a6a-4f70-a22f-77f4bf630124";
const outroUsuarioId = "0b4ca69c-c820-48aa-95af-3aa8dd678a45";
const perfilId = "825e6594-f52a-450d-bf92-817e49d0bd9b";
const botaoId = "3b309251-91e3-48b3-a680-f874c6757ed4";
const categoriaId = "3c6f4a8d-1c70-4718-8bed-b7f426090c3e";
const autenticado = {
  Authorization: `Bearer ${generateToken("responsavel@example.com", usuarioId)}`,
};

function favorito(
  overrides: {
    perfilDono?: string | null;
    padrao?: boolean;
    botaoOculto?: boolean;
    categoriaOculta?: boolean;
  } = {},
) {
  return {
    botao: {
      id: botaoId,
      nome: "Botão",
      urlImagem: "imagem.png",
      urlAudio: "audio.mp3",
      categoriaId,
      padrao: overrides.padrao ?? true,
      perfilId: overrides.perfilDono ?? null,
      personalizacoes: overrides.botaoOculto
        ? [{ nome: null, urlImagem: null, urlAudio: null, oculto: true }]
        : [{ nome: "Nome personalizado", urlImagem: null, urlAudio: null, oculto: false }],
      categoria: {
        padrao: true,
        perfilId: null,
        personalizacoes: overrides.categoriaOculta
          ? [{ oculto: true }]
          : [{ oculto: false }],
      },
    },
  };
}

describe("favoritos por perfil", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.perfil.count.mockResolvedValue(1);
    prismaMock.perfil.delete.mockResolvedValue({});
    prismaMock.botao.count.mockResolvedValue(0);
    prismaMock.botao.delete.mockResolvedValue({});
    prismaMock.favorito.findMany.mockResolvedValue([]);
    prismaMock.favorito.upsert.mockResolvedValue({});
    prismaMock.favorito.deleteMany.mockResolvedValue({ count: 0 });
    prismaMock.$transaction.mockResolvedValue([]);
  });

  it("exige autenticação e autorização do perfil", async () => {
    const semToken = await request(app).get(`/perfis/${perfilId}/favoritos`);
    prismaMock.perfil.count.mockResolvedValue(0);
    const semAcesso = await request(app)
      .get(`/perfis/${perfilId}/favoritos`)
      .set(autenticado);

    expect(semToken.status).toBe(401);
    expect(semAcesso.status).toBe(403);
    expect(prismaMock.favorito.findMany).not.toHaveBeenCalled();
  });

  it("retorna os dados da tela e omite favoritos ocultos ou inacessíveis", async () => {
    prismaMock.favorito.findMany.mockResolvedValue([
      favorito(),
      favorito({ botaoOculto: true }),
      favorito({ categoriaOculta: true }),
      favorito({ padrao: false, perfilDono: outroUsuarioId }),
    ]);

    const resposta = await request(app)
      .get(`/perfis/${perfilId}/favoritos`)
      .set(autenticado);

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([
      {
        id: botaoId,
        nome: "Nome personalizado",
        urlImagem: "imagem.png",
        urlAudio: "audio.mp3",
        categoriaId,
        padrao: true,
      },
    ]);
  });

  it("persiste favorito por chave única e permite repetir a inclusão", async () => {
    prismaMock.botao.findUnique.mockResolvedValue({
      id: botaoId,
      padrao: true,
      perfilId: null,
      categoria: { padrao: true, perfilId: null },
    });

    const primeira = await request(app)
      .put(`/perfis/${perfilId}/favoritos/${botaoId}`)
      .set(autenticado);
    const segunda = await request(app)
      .put(`/perfis/${perfilId}/favoritos/${botaoId}`)
      .set(autenticado);

    expect(primeira.status).toBe(204);
    expect(segunda.status).toBe(204);
    expect(prismaMock.favorito.upsert).toHaveBeenCalledTimes(2);
    expect(prismaMock.favorito.upsert).toHaveBeenCalledWith({
      where: { perfilId_botaoId: { perfilId, botaoId } },
      update: {},
      create: { perfilId, botaoId },
    });
  });

  it("responde 404 para botões inexistentes ou inacessíveis", async () => {
    prismaMock.botao.findUnique
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({
        id: botaoId,
        padrao: false,
        perfilId: outroUsuarioId,
        categoria: { padrao: true, perfilId: null },
      });

    const inexistente = await request(app)
      .put(`/perfis/${perfilId}/favoritos/${botaoId}`)
      .set(autenticado);
    const inacessivel = await request(app)
      .put(`/perfis/${perfilId}/favoritos/${botaoId}`)
      .set(autenticado);

    expect(inexistente.status).toBe(404);
    expect(inacessivel.status).toBe(404);
    expect(prismaMock.favorito.upsert).not.toHaveBeenCalled();
  });

  it("remove favoritos idempotentemente", async () => {
    const primeira = await request(app)
      .delete(`/perfis/${perfilId}/favoritos/${botaoId}`)
      .set(autenticado);
    const segunda = await request(app)
      .delete(`/perfis/${perfilId}/favoritos/${botaoId}`)
      .set(autenticado);

    expect(primeira.status).toBe(204);
    expect(segunda.status).toBe(204);
    expect(prismaMock.favorito.deleteMany).toHaveBeenCalledTimes(2);
  });

  it("remove favoritos ao excluir o perfil", async () => {
    prismaMock.categoria.count.mockResolvedValue(0);
    prismaMock.$transaction.mockImplementation(async (operacoes) =>
      Promise.all(operacoes),
    );

    await perfilService.deletarPerfil(perfilId, usuarioId);

    expect(prismaMock.favorito.deleteMany).toHaveBeenCalledWith({
      where: { perfilId },
    });
  });

  it("remove favoritos ao excluir o botão", async () => {
    prismaMock.botao.findUnique.mockResolvedValue({
      id: botaoId,
      padrao: false,
      perfilId,
      perfil: { usuarioId },
    });
    prismaMock.$transaction.mockImplementation(async (operacoes) =>
      Promise.all(operacoes),
    );

    await botaoService.deletarBotao(botaoId, usuarioId);

    expect(prismaMock.favorito.deleteMany).toHaveBeenCalledWith({
      where: { botaoId },
    });
  });
});
