# CATHOLIC — Apologética Católica

Scaffold funcional e demonstrativo em **Next.js App Router + TypeScript + Tailwind CSS + Supabase**, com Bíblia comparada, biblioteca apologética, Catecismo e treino de debate. O projeto funciona integralmente sem credenciais.

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para validar produção:

```bash
npm run build
npm start
```

## Funcionalidades concluídas

- Home editorial responsiva com hero, CTAs, dores do usuário, Bíblia comparada e objeções.
- Tema claro/escuro persistido no navegador.
- `/biblia`: livros por Testamento e identificação dos deuterocanônicos.
- `/biblia/[versao]/[livro]/[capitulo]`: leitor católico/protestante lado a lado e estado de livro ausente no cânon protestante.
- `/apologetica`: biblioteca com filtro por categoria.
- `/apologetica/[slug]`: resposta curta e longa, base bíblica, Catecismo, nota histórica e CTA de treino.
- `/catecismo`: busca por número, seção ou palavra-chave.
- `/catecismo/[numero]`: leitura de um parágrafo demonstrativo.
- `/treino`: desafio reformulável, resposta livre, pontuação e feedback.
- `/perfil` e `/login`: stubs prontos para Supabase Auth, com aviso claro de modo demo.
- `/api/debate`: Gemini opcional e fallback local determinístico.

## O que é mock

Os registros em `lib/mock-data.ts` seguem os formatos das tabelas de produção. Os textos bíblicos e do Catecismo são **paráfrases/placeholders autorais**, sinalizados no código e na interface; não reproduzem traduções ou o texto oficial protegido.

Sem `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `lib/data-source.ts` usa os mocks automaticamente. Com as variáveis presentes, o client Supabase é criado e a camada de dados tenta consultar as tabelas, mantendo fallback seguro.

Sem `GEMINI_API_KEY`, o treino usa uma heurística local de cobertura de palavras-chave e estrutura. Com a chave, o Gemini é limitado por prompt a **avaliar o texto somente contra o gabarito validado**, sem criar teologia nova; qualquer falha retorna ao avaliador local.

## Rotas e parâmetros

| Rota | Função |
|---|---|
| `/` | Home |
| `/biblia` | Lista de livros |
| `/biblia/cat-demo/mateus/16` | Exemplo do leitor; parâmetros: versão, slug do livro e capítulo |
| `/apologetica` | Biblioteca filtrável |
| `/apologetica/catolicos-adoram-maria` | Exemplo completo de resposta |
| `/catecismo` | Busca |
| `/catecismo/971` | Exemplo de parágrafo |
| `/treino?objecao=catolicos-adoram-maria` | Treino com objeção pré-selecionada |
| `/perfil` | Perfil demo |
| `/login` | Login demo |
| `POST /api/debate` | `{ "slug": string, "answer": string }` |

## Dados e Supabase

`schema.sql` cria:

- `bible_versions`, `bible_books`, `bible_verses`
- `catechism_paragraphs`
- `categories`, `objections`, `responses`
- `response_bible_refs`, `response_catechism_refs`
- `profiles`, `favorites`, `reading_progress`, `debate_sessions`
- índices, constraints, trigger de perfil e políticas RLS

Copie `.env.example` para `.env.local` somente quando tiver credenciais:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

## Integração já preparada vs. próxima etapa

**Já integrado:** client Supabase condicional, adaptador central de dados, API de avaliação Gemini condicional, schema SQL e estados demonstrativos.

**Ainda não ativado:** sessão real de usuário, gravação de favoritos/progresso/treinos e importação de conteúdo bíblico/Catecismo licenciado. Essas funções dependem de um projeto Supabase e de conteúdo com licença apropriada.

## Publicação na Vercel

1. Envie a pasta para um repositório Git.
2. Importe o repositório em [vercel.com](https://vercel.com).
3. Framework Preset: **Next.js**.
4. Não configure variáveis para publicar a demonstração; adicione-as depois para produção.
5. Execute o deploy. O comando de build é `npm run build`.

## Identidade visual

- Bordô `#5C1522`
- Dourado envelhecido `#B7924B`
- Marfim `#FAF6EE`
- Fraunces nos títulos e Inter no corpo
- Imagens fornecidas pelo solicitante em `public/images/`

## Próximos passos recomendados

1. Criar o projeto Supabase e executar `schema.sql`.
2. Implementar mapeamento completo das respostas relacionais em `lib/data-source.ts`.
3. Ativar login, favoritos, progresso e persistência das sessões.
4. Inserir conteúdo licenciado ou em domínio público com revisão jurídica e teológica.
5. Adicionar testes unitários e E2E.

## Status

- Plataforma-alvo: **Vercel**
- Estado: scaffold demonstrativo funcional, build local validado
- Armazenamento atual: mocks; Supabase opcional
