import { prisma } from "../config/prisma";
import { ResourceNotFoundError } from "../errors";
import { validarPropriedadePerfil } from "./authorization.service";
import { mesclar } from "./botao.service";

function botaoPodeSerFavoritado(
  botao: { padrao: boolean; perfilId: string | null },
  categoria: { padrao: boolean; perfilId: string | null },
  perfilId: string,
): boolean {
  return (
    (botao.padrao || botao.perfilId === perfilId) &&
    (categoria.padrao || categoria.perfilId === perfilId)
  );
}

export async function listarFavoritos(perfilId: string, usuarioId: string) {
  await validarPropriedadePerfil(perfilId, usuarioId);

  const favoritos = await prisma.favorito.findMany({
    where: { perfilId },
    include: {
      botao: {
        include: {
          categoria: {
            include: { personalizacoes: { where: { perfilId } } },
          },
          personalizacoes: { where: { perfilId } },
        },
      },
    },
  });

  return favoritos.flatMap(({ botao }) => {
    const personalizado = botao.personalizacoes[0];
    const categoriaOculta = botao.categoria.personalizacoes.some(
      (personalizacao) => personalizacao.oculto,
    );

    if (
      !botaoPodeSerFavoritado(botao, botao.categoria, perfilId) ||
      personalizado?.oculto ||
      categoriaOculta
    ) {
      return [];
    }

    const botaoEfetivo = mesclar(botao, personalizado);
    return [
      {
        id: botaoEfetivo.id,
        nome: botaoEfetivo.nome,
        urlImagem: botaoEfetivo.urlImagem,
        urlAudio: botaoEfetivo.urlAudio,
        categoriaId: botaoEfetivo.categoriaId,
        padrao: botaoEfetivo.padrao,
      },
    ];
  });
}

export async function adicionarFavorito(
  perfilId: string,
  botaoId: string,
  usuarioId: string,
): Promise<void> {
  await validarPropriedadePerfil(perfilId, usuarioId);

  const botao = await prisma.botao.findUnique({
    where: { id: botaoId },
    include: { categoria: true },
  });

  if (
    !botao ||
    !botaoPodeSerFavoritado(botao, botao.categoria, perfilId)
  ) {
    throw ResourceNotFoundError.byId("Botao", botaoId);
  }

  await prisma.favorito.upsert({
    where: { perfilId_botaoId: { perfilId, botaoId } },
    update: {},
    create: { perfilId, botaoId },
  });
}

export async function removerFavorito(
  perfilId: string,
  botaoId: string,
  usuarioId: string,
): Promise<void> {
  await validarPropriedadePerfil(perfilId, usuarioId);
  await prisma.favorito.deleteMany({ where: { perfilId, botaoId } });
}
