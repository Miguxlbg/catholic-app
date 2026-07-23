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
- `/perfil` e `/login`: autenticação por e-mail/senha do Supabase e painel com contagens reais, preservando o estado de visitante quando não há sessão.
- Progresso de leitura é salvo para usuários autenticados; sem sessão, o leitor continua inteiramente navegável.
- A busca do Catecismo usa o índice `tsvector` do Supabase quando a base está configurada e mantém busca local no modo demo.
- Scripts de importação para Ave Maria, ACF, PDF local do Catecismo e o texto oficial em português da Santa Sé.
- Catálogo pesquisável de fontes apologéticas com download de metadados em `/downloads/catalogo-fontes-apologetica.json`.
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
SUPABASE_SERVICE_ROLE_KEY= # somente no terminal de importação; nunca no browser
```

### Importação de dados licenciados

1. Crie o projeto no Supabase, execute `schema.sql` no SQL Editor e configure as três variáveis públicas/Gemini acima.
2. No terminal, exporte `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (a chave de serviço é usada apenas pelos scripts):

```bash
# Baixam as fontes públicas configuradas quando nenhum arquivo local é informado.
npm run import:ave-maria
npm run import:acf

# Alternativa local, caso você possua um PDF autorizado.
npm run import:catechism -- /caminho/Catecismo.pdf

# Fonte oficial online em português da Santa Sé — primeiro valide, depois importe.
npm run import:catechism:vatican -- --dry-run
npm run import:catechism:vatican -- --accept-vatican-terms

# Um resultado incompleto é bloqueado por padrão. Esta exceção exige revisão editorial.
npm run import:catechism:vatican -- --accept-vatican-terms --allow-incomplete

# Gera um pacote de metadados públicos a partir do Supabase.
npm run export:data

# Só inclua textos quando possuir direitos explícitos de redistribuição.
npm run export:data -- --include-text --confirm-rights
```

Os importadores fazem *upsert*, portanto podem ser repetidos. O importador local do Catecismo aborta se localizar menos de 2.800 parágrafos e imprime uma amostra de 20 números para conferência manual no PDF. O importador da Santa Sé baixa a página índice oficial, descobre as páginas de conteúdo, valida a faixa de parágrafos e não grava nada no modo `--dry-run`. A importação online bloqueia automaticamente qualquer extração incompleta; use `--allow-incomplete` somente depois de uma revisão editorial documentada das lacunas. O exportador gera apenas metadados por padrão e bloqueia textos bíblicos/catequéticos sem `--confirm-rights`. Revise os termos de uso, o formato dos JSONs e o resumo no terminal antes de qualquer publicação.

> **Licença Ave Maria:** a tradução é comercial (Editora Ave Maria). Este projeto a trata exclusivamente como material de demonstração pessoal. Não publique, redistribua ou monetize o texto sem a licença expressa do titular.

### Fontes apologéticas pesquisadas

A seção **Apologética** inclui uma curadoria de links para o Catecismo e Compêndio oficiais da Santa Sé, documentos do Concílio Vaticano II, Catholic Answers, New Advent (Enciclopédia, Padres e Suma), Lírio Católico, O Fiel Católico, Called to Communion, Padre Paulo Ricardo e conjuntos técnicos bíblicos. O botão **Baixar catálogo** entrega os metadados em JSON para pesquisa offline. O download contém links e temas — não copia artigos, livros, PDFs ou traduções protegidos. Cada referência deve ser lida no original e usada conforme sua licença, atribuição e contexto editorial.

## Integração já preparada vs. próxima etapa

**Já integrado:** client Supabase condicional, adaptador central de dados com normalização relacional, busca FTS do Catecismo, login/cadastro por e-mail, progresso de leitura autenticado, API de avaliação Gemini condicional, schema SQL e estados demonstrativos.

**Depende de insumos externos:** criar o projeto Supabase e executar o schema, fornecer as credenciais, importar os JSONs revisados e fornecer/revisar as 13 respostas apologéticas restantes. O PDF não é mais obrigatório: há um importador validável a partir do texto oficial online da Santa Sé. Textos protegidos e conteúdo doutrinário ainda exigem confirmação de direitos e revisão editorial antes da publicação.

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

1. Criar o projeto Supabase, executar `schema.sql` e entregar as credenciais para validação do caminho real.
2. Executar a validação online do Catecismo e revisar qualquer lacuna reportada antes do upload; o PDF é apenas uma alternativa local autorizada.
3. Fornecer e revisar os argumentos das 13 objeções restantes antes de inseri-los como conteúdo validado.
4. Adicionar favoritos e persistência do treino depois que houver objeções reais no banco para validar ponta a ponta.
5. Adicionar testes unitários e E2E com uma instância Supabase de teste.

## Status

- Plataforma-alvo: **Vercel**
- Estado: scaffold demonstrativo funcional, build local validado
- Armazenamento atual: mocks; Supabase opcional
