# BM9 Eventos

Site institucional da BM9 Eventos, desenvolvido pela Nokt. O projeto usa Next.js com App Router e inclui as fotografias e fontes servidas pelo site.

## Instalação e desenvolvimento

Use Node.js 22 e npm. Com acesso ao repositório privado, clone o projeto e inicie o servidor de desenvolvimento.

```sh
git clone https://github.com/daneves/bm9-landing.git
cd bm9-landing
npm ci
npm run dev
```

Acesse [http://127.0.0.1:3000](http://127.0.0.1:3000). No PowerShell, use `npm.cmd` se a política local bloquear `npm.ps1`.

## Validação e produção local

```sh
npm run typecheck
npm run build
npm run start
```

## Deploy na Vercel

1. No painel da equipe de destino na Vercel, crie um projeto importando `daneves/bm9-landing` pela integração com o GitHub. A conta usada no deploy e a integração precisam ter acesso ao repositório privado.
2. Confirme o preset **Next.js**, a raiz do repositório como **Root Directory** e `main` como branch de produção.
3. Mantenha a instalação e a saída padrão do preset. O comando de build é `npm run build`. O projeto atual funciona sem variáveis de ambiente.
4. Inicie o deploy pelo painel quando a publicação for aprovada. Depois do build, abra a URL gerada e verifique a página, as galerias e os canais de contato.

[Documentação da integração da Vercel com o GitHub](https://vercel.com/docs/git/vercel-for-github)

## Atualização de conteúdo

- `src/content/site.ts` concentra a marca provisória, histórico, serviços, cases, parceiros, contatos e referências de mídia. Preencha os endereços oficiais em `channels` para ativar os links. Preencha `brand.logo` com arquivo local e dimensões para usar o novo logotipo.
- `src/app/globals.css` reúne fontes e cores nas propriedades de `:root`. Barlow Condensed e Inter são servidas localmente com as respectivas licenças em `public/fonts`.
- `public/media` contém as fotografias ilustrativas geradas com a ferramenta integrada de imagens. Ao inserir material oficial, revise o texto alternativo, o campo `illustrative` e o enquadramento em `position`. Na abertura e na história, `mobilePosition` permite definir um ponto focal próprio para telas estreitas.
- Para atualizar os cases, mantenha a capa e liste as fotos na ordem desejada em `gallery`. Cada ficha abre na landing. As descrições atuais são históricas.
- Os metadados básicos ficam em `src/app/layout.tsx`. A prévia está com indexação desativada. Revise essa configuração e o domínio oficial quando a publicação for aprovada.

## Pendências internas de conteúdo

- **Identidade e texto institucional.** A versão atual usa uma assinatura tipográfica provisória. Validar o texto institucional e cadastrar o logotipo oficial em `brand.logo`.
- **Serviços.** Os serviços exibidos vêm do portfólio histórico. Confirmar a oferta vigente e revisar os títulos e descrições em `services` antes da publicação.
- **Portfólio e imagens.** Validar os cases, datas, locais e descrições com a BM9 e obter autorização para uso das fotos oficiais. As imagens atuais da abertura, história, serviços, capas, galerias e contato foram geradas por IA e estão identificadas como ilustrativas. Substituir pelos registros autorizados e atualizar `illustrative` e os textos alternativos.
- **Clientes e parceiros.** Confirmar as marcas e obter os arquivos oficiais e a autorização para exibi-los. Cadastrar nome e arquivo em `partners` para que a seção e a faixa animada apareçam automaticamente.
- **Canais de contato.** Validar o número e o endereço oficial do WhatsApp e os perfis oficiais do Instagram e Facebook. Até o preenchimento de `channels`, o botão do cabeçalho leva à seção de contato e os canais aparecem na seção e no rodapé sem links externos.
