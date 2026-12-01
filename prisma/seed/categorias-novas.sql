-- 20 categorias padrao adicionadas as 9 originais (ids reais, ja aplicadas
-- em producao via Prisma Client). Guardado aqui so para reproduzir em outro
-- ambiente (ex.: banco de dev/staging) -- rodar no SQL Editor do Supabase.
-- Idempotente: ON CONFLICT (id) DO NOTHING.
--
-- As imagens seguem a convencao das categorias existentes
-- (papagaiando-imagens/categorias/padrao/<arquivo>.jpeg) mas os arquivos
-- ainda nao foram enviados ao Storage -- ate la, aparecem quebradas no app.

insert into tb_categorias (id, nome, url_imagem, padrao, perfil_id)
values
  ('20bb5e24-0770-4750-8eee-6a6ca491e518', 'Lugares', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Lugares.jpeg', true, null),
  ('eec5464e-bba3-4251-882e-713537706126', 'Brinquedos', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Brinquedos.jpeg', true, null),
  ('cb961911-61d3-49db-843b-08b06746f0d4', 'Música', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Musica.jpeg', true, null),
  ('1936507a-86c6-4e7a-8659-cfcf459ca59b', 'Esportes', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Esportes.jpeg', true, null),
  ('6f6dc660-9d64-4201-a744-b6962c75990d', 'Transporte', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Transporte.jpeg', true, null),
  ('87fd30a2-34eb-4c2f-8174-98a67d111118', 'Natureza', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Natureza.jpeg', true, null),
  ('4463728c-2f8c-4217-9f38-adcb9950293c', 'Clima', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Clima.jpeg', true, null),
  ('2d23442c-688a-42b4-a6b2-3fdd0dc88c25', 'Escola', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Escola.jpeg', true, null),
  ('dbd4d53c-a860-40a1-9c40-d205dc185cf6', 'Higiene', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Higiene.jpeg', true, null),
  ('4cd0a75c-84af-4ac9-bafe-a3e89719a7e8', 'Saúde', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Saude.jpeg', true, null),
  ('9b310eda-618c-4002-b66b-9cd802425e3c', 'Família', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Familia.jpeg', true, null),
  ('99a0e90d-b727-4ae2-9dbf-8cecfb179d04', 'Profissões', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Profissoes.jpeg', true, null),
  ('27ca46a4-477b-44e5-930d-d60a8635903f', 'Números', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Numeros.jpeg', true, null),
  ('7c253a1d-2f25-49d3-bec6-2bf06faeb070', 'Formas', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Formas.jpeg', true, null),
  ('fafedc99-e0e8-43b1-8f9d-ec4b4db1770f', 'Tecnologia', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Tecnologia.jpeg', true, null),
  ('120c532a-3ba7-4c7a-80d4-e84c8fc6bb8a', 'Festas', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Festas.jpeg', true, null),
  ('2f86f2c7-4b6d-46d7-bfc5-870a4fad4ec5', 'Bebidas', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Bebidas.jpeg', true, null),
  ('c46a8ff4-5a7c-4cfc-910e-eae4db5250f3', 'Casa', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Casa.jpeg', true, null),
  ('e9c2de56-6e69-444e-a91d-ffd3829a7d18', 'Perguntas', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Perguntas.jpeg', true, null),
  ('8d9d976f-dd0e-464b-8411-0c512bbabeef', 'Ferramentas', 'https://bkueynyjbvxuavboqnja.supabase.co/storage/v1/object/public/papagaiando-imagens/categorias/padrao/Ferramentas.jpeg', true, null)
on conflict (id) do nothing;
