import { describe, expect, it } from "vitest";
import request from "supertest";
import app from "../src/app";
import { usuarioUpdateSchema } from "../src/dtos/usuario.dto";

describe("usuarioUpdateSchema", () => {
  it("aceita a preferência de senha como booleano opcional", () => {
    expect(usuarioUpdateSchema.parse({ senhaResponsavelObrigatoria: false }))
      .toEqual({ senhaResponsavelObrigatoria: false });
    expect(usuarioUpdateSchema.parse({})).toEqual({});
  });

  it("rejeita valores não booleanos para a preferência", () => {
    expect(() =>
      usuarioUpdateSchema.parse({ senhaResponsavelObrigatoria: "false" }),
    ).toThrow();
  });
});

describe("GET /health", () => {
  it("retorna status ok", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});

describe("rota inexistente", () => {
  it("retorna 404 com corpo de erro padronizado", async () => {
    const res = await request(app).get("/rota-que-nao-existe");

    expect(res.status).toBe(404);
    expect(res.body.errorCode).toBe("RESOURCE_NOT_FOUND");
  });
});

describe("POST /auth/login", () => {
  it("retorna 400 de validação quando o corpo está vazio", async () => {
    const res = await request(app).post("/auth/login").send({});

    expect(res.status).toBe(400);
    expect(res.body.errorCode).toBe("VALIDATION_ERROR");
  });

  it("retorna 400 de validação para email inválido", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "nao-e-email", senha: "qualquer" });

    expect(res.status).toBe(400);
    expect(res.body.errorCode).toBe("VALIDATION_ERROR");
  });
});

describe("POST /usuarios", () => {
  it("retorna 400 quando a senha é menor que 8 caracteres", async () => {
    const res = await request(app)
      .post("/usuarios")
      .send({ nome: "Teste", email: "teste@example.com", senha: "123" });

    expect(res.status).toBe(400);
    expect(res.body.errorCode).toBe("VALIDATION_ERROR");
  });
});

describe("rotas protegidas", () => {
  it("retorna 401 quando não envia token", async () => {
    const res = await request(app).get("/usuarios/me");

    expect(res.status).toBe(401);
  });
});
