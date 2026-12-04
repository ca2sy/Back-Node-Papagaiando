CREATE TABLE "tb_favoritos" (
    "perfil_id" UUID NOT NULL,
    "botao_id" UUID NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tb_favoritos_pkey" PRIMARY KEY ("perfil_id", "botao_id"),
    CONSTRAINT "tb_favoritos_perfil_id_fkey" FOREIGN KEY ("perfil_id") REFERENCES "tb_perfis"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "tb_favoritos_botao_id_fkey" FOREIGN KEY ("botao_id") REFERENCES "tb_botoes"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
