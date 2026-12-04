CREATE TABLE "tb_entradas_tutorial" (
    "perfil_id" UUID NOT NULL,
    "contexto" VARCHAR(20) NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tb_entradas_tutorial_pkey" PRIMARY KEY ("perfil_id", "contexto"),
    CONSTRAINT "tb_entradas_tutorial_contexto_check" CHECK ("contexto" IN ('categorias', 'botoes')),
    CONSTRAINT "tb_entradas_tutorial_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "tb_perfis"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO "tb_entradas_tutorial" ("perfil_id", "contexto")
SELECT perfil."id", contexto."valor"
FROM "tb_perfis" AS perfil
CROSS JOIN (VALUES ('categorias'), ('botoes')) AS contexto("valor")
ON CONFLICT ("perfil_id", "contexto") DO NOTHING;
