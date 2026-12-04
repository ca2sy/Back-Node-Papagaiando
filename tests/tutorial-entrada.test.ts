import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    perfil: {
      count: vi.fn(),
    },
    $queryRaw: vi.fn(),
  },
}));

vi.mock("../src/config/prisma", () => ({ prisma: prismaMock }));

import app from "../src/app";
import { generateToken } from "../src/utils/jwt";

const usuarioId = "e9c934f8-0a6a-4f70-a22f-77f4bf630124";
const perfilId = "825e6594-f52a-450d-bf92-817e49d0bd9b";
const autenticado = {
  Authorization: `Bearer ${generateToken("responsavel@example.com", usuarioId)}`,
};

describe("entrada dos tutoriais", () => {
  let entradasRegistradas: Set<string>;

  beforeEach(() => {
    vi.clearAllMocks();
    entradasRegistradas = new Set();
    prismaMock.perfil.count.mockResolvedValue(1);
    prismaMock.$queryRaw.mockImplementation(
      async (_query: TemplateStringsArray, id: string, contexto: string) => {
        const chave = `${id}:${contexto}`;
        if (entradasRegistradas.has(chave)) return [];
        entradasRegistradas.add(chave);
        return [{ perfilId: id }];
      },
    );
  });

  it("marca a primeira chamada e retorna false nas seguintes", async () => {
    const url = `/perfis/${perfilId}/tutoriais/categorias/entrada`;

    const primeira = await request(app).post(url).set(autenticado);
    const segunda = await request(app).post(url).set(autenticado);

    expect(primeira.status).toBe(200);
    expect(primeira.body).toEqual({ primeiraVez: true });
    expect(segunda.status).toBe(200);
    expect(segunda.body).toEqual({ primeiraVez: false });
  });

  it("mantém uma entrada separada para cada contexto", async () => {
    const categorias = await request(app)
      .post(`/perfis/${perfilId}/tutoriais/categorias/entrada`)
      .set(autenticado);
    const botoes = await request(app)
      .post(`/perfis/${perfilId}/tutoriais/botoes/entrada`)
      .set(autenticado);
    const categoriasNovamente = await request(app)
      .post(`/perfis/${perfilId}/tutoriais/categorias/entrada`)
      .set(autenticado);

    expect(categorias.body).toEqual({ primeiraVez: true });
    expect(botoes.body).toEqual({ primeiraVez: true });
    expect(categoriasNovamente.body).toEqual({ primeiraVez: false });
  });

  it("nega a entrada quando o perfil pertence a outro usuário", async () => {
    prismaMock.perfil.count.mockResolvedValue(0);

    const resposta = await request(app)
      .post(`/perfis/${perfilId}/tutoriais/categorias/entrada`)
      .set(autenticado);

    expect(resposta.status).toBe(403);
    expect(prismaMock.$queryRaw).not.toHaveBeenCalled();
  });

  it("exige autenticação e rejeita contextos não suportados", async () => {
    const semAutenticacao = await request(app).post(
      `/perfis/${perfilId}/tutoriais/categorias/entrada`,
    );
    const contextoInvalido = await request(app)
      .post(`/perfis/${perfilId}/tutoriais/outro/entrada`)
      .set(autenticado);

    expect(semAutenticacao.status).toBe(401);
    expect(contextoInvalido.status).toBe(400);
    expect(prismaMock.$queryRaw).not.toHaveBeenCalled();
  });
});
