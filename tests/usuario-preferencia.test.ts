import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import bcrypt from "bcrypt";

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    usuario: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

vi.mock("../src/config/prisma", () => ({ prisma: prismaMock }));

import app from "../src/app";
import { generateToken } from "../src/utils/jwt";

const usuarioId = "e9c934f8-0a6a-4f70-a22f-77f4bf630124";
const usuario = {
  id: usuarioId,
  nome: "Responsável",
  email: "responsavel@example.com",
  senha: bcrypt.hashSync("senha-segura", 10),
  senhaResponsavelObrigatoria: true,
};

describe("preferência de senha do responsável", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.usuario.findUnique.mockResolvedValue(usuario);
  });

  it("inclui a preferência na resposta do login", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: usuario.email, senha: "senha-segura" });

    expect(res.status).toBe(200);
    expect(res.body.senhaResponsavelObrigatoria).toBe(true);
  });

  it("retorna e atualiza a preferência apenas para a conta autenticada", async () => {
    const token = generateToken(usuario.email, usuarioId);
    const autenticado = { Authorization: `Bearer ${token}` };

    const perfil = await request(app).get("/usuarios/me").set(autenticado);
    expect(perfil.status).toBe(200);
    expect(perfil.body).toMatchObject({
      id: usuarioId,
      senhaResponsavelObrigatoria: true,
    });

    prismaMock.usuario.update.mockResolvedValue({
      id: usuarioId,
      nome: usuario.nome,
      email: usuario.email,
      senhaResponsavelObrigatoria: false,
    });

    const atualizacao = await request(app)
      .put("/usuarios/me")
      .set(autenticado)
      .send({ senhaResponsavelObrigatoria: false });

    expect(atualizacao.status).toBe(200);
    expect(atualizacao.body.senhaResponsavelObrigatoria).toBe(false);
    expect(prismaMock.usuario.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: usuarioId },
        data: { senhaResponsavelObrigatoria: false },
      }),
    );
  });
});
