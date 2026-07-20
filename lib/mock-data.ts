import type { BibleBook, BibleVerse, BibleVersion, CatechismParagraph, Category, Objection } from './types'

export const bibleVersions: BibleVersion[] = [
  { id: 1, code: 'CAT-DEMO', name: 'Tradução Católica — Demonstração', tradition: 'catholic', includes_deuterocanonicals: true },
  { id: 2, code: 'PROT-DEMO', name: 'Tradução Protestante — Demonstração', tradition: 'protestant', includes_deuterocanonicals: false },
]

export const bibleBooks: BibleBook[] = [
  { id: 1, name: 'Gênesis', slug: 'genesis', testament: 'AT', is_deuterocanonical: false, chapters: 50 },
  { id: 2, name: 'Salmos', slug: 'salmos', testament: 'AT', is_deuterocanonical: false, chapters: 150 },
  { id: 3, name: 'Tobias', slug: 'tobias', testament: 'AT', is_deuterocanonical: true, chapters: 14 },
  { id: 4, name: 'Sabedoria', slug: 'sabedoria', testament: 'AT', is_deuterocanonical: true, chapters: 19 },
  { id: 5, name: 'Mateus', slug: 'mateus', testament: 'NT', is_deuterocanonical: false, chapters: 28 },
  { id: 6, name: 'João', slug: 'joao', testament: 'NT', is_deuterocanonical: false, chapters: 21 },
  { id: 7, name: 'Romanos', slug: 'romanos', testament: 'NT', is_deuterocanonical: false, chapters: 16 },
  { id: 8, name: 'Tiago', slug: 'tiago', testament: 'NT', is_deuterocanonical: false, chapters: 5 },
]

// PLACEHOLDERS autorais: não reproduzem traduções bíblicas publicadas.
export const bibleVerses: BibleVerse[] = [
  { version_id: 1, book_id: 5, chapter: 16, verse: 18, text: '[Paráfrase demonstrativa] Cristo confia a Pedro uma missão visível e promete sustentar sua Igreja.' },
  { version_id: 2, book_id: 5, chapter: 16, verse: 18, text: '[Paráfrase demonstrativa] Jesus fala da edificação de sua comunidade e da firmeza diante do mal.' },
  { version_id: 1, book_id: 6, chapter: 6, verse: 51, text: '[Paráfrase demonstrativa] Jesus se apresenta como alimento vivo oferecido para a vida do mundo.' },
  { version_id: 2, book_id: 6, chapter: 6, verse: 51, text: '[Paráfrase demonstrativa] Cristo anuncia o pão vivo e a vida concedida por seu dom.' },
  { version_id: 1, book_id: 8, chapter: 2, verse: 24, text: '[Paráfrase demonstrativa] A fé autêntica se torna visível nas obras e não permanece isolada.' },
  { version_id: 2, book_id: 8, chapter: 2, verse: 24, text: '[Paráfrase demonstrativa] A confiança viva produz ações concretas como seu fruto necessário.' },
  { version_id: 1, book_id: 3, chapter: 12, verse: 12, text: '[Paráfrase demonstrativa] A oração da família é apresentada diante de Deus como testemunho de fidelidade.' },
]

// PLACEHOLDERS autorais: não reproduzem o Catecismo oficial.
export const catechismParagraphs: CatechismParagraph[] = [
  { number: 80, part: 'A profissão da fé', section: 'A transmissão da Revelação', text: '[Resumo demonstrativo] Escritura e Tradição pertencem ao mesmo depósito da fé e servem conjuntamente à transmissão do Evangelho.' },
  { number: 1374, part: 'A celebração do mistério cristão', section: 'A Eucaristia', text: '[Resumo demonstrativo] A fé católica professa a presença singular de Cristo no sacramento eucarístico.' },
  { number: 971, part: 'A profissão da fé', section: 'Maria na vida da Igreja', text: '[Resumo demonstrativo] A honra dada a Maria é distinta da adoração, que pertence somente a Deus.' },
  { number: 2010, part: 'A vida em Cristo', section: 'Graça e mérito', text: '[Resumo demonstrativo] Toda iniciativa salvífica vem da graça; a resposta humana é possível porque Deus age primeiro.' },
]

export const categories: Category[] = [
  { id: 1, name: 'Igreja e autoridade', slug: 'igreja-autoridade' },
  { id: 2, name: 'Maria e os santos', slug: 'maria-santos' },
  { id: 3, name: 'Sacramentos', slug: 'sacramentos' },
  { id: 4, name: 'Salvação', slug: 'salvacao' },
]

export const objections: Objection[] = [
  {
    id: 1, category_id: 2, title: 'Católicos adoram Maria e os santos?', source: 'Objeção comum em debates',
    question_text: 'Se vocês rezam para Maria e para os santos, isso não é adoração e idolatria?', slug: 'catolicos-adoram-maria',
    summary: 'A Igreja distingue adoração, devida somente a Deus, de veneração e pedido de intercessão.',
    full_answer: [
      'A pergunta costuma reunir práticas diferentes sob a mesma palavra. Na doutrina católica, adoração é o reconhecimento de Deus como Criador e fim último; nenhuma criatura pode recebê-la.',
      'Pedir a intercessão de um santo segue a lógica da comunhão dos cristãos: assim como alguém pede oração a um amigo na terra, pede-se a oração daqueles que já estão unidos a Cristo. A eficácia continua vindo de Deus.',
      'Maria recebe honra singular por sua relação com Cristo, nunca como divindade. Uma prática popular que contradiga essa distinção precisa ser corrigida pela própria doutrina católica, não tomada como definição dela.'
    ],
    bible_refs: [
      { reference: 'Lucas 1,48', note: 'A bem-aventurança de Maria é reconhecida sem divinizá-la.' },
      { reference: 'Apocalipse 5,8', note: 'Imagem celestial das orações apresentadas diante de Deus.' },
      { reference: '1 Timóteo 2,1', note: 'A intercessão entre membros do povo de Deus é recomendada.' },
    ],
    catechism_refs: [{ number: 971, note: 'Distingue a honra mariana da adoração devida a Deus.' }],
    historical_note: 'A distinção entre adoração e veneração aparece de forma consistente no vocabulário teológico da Igreja antiga.',
    keywords: ['adoração', 'veneração', 'intercessão', 'comunhão', 'santos', 'Deus']
  },
  {
    id: 2, category_id: 1, title: 'A Bíblia é a única autoridade?', source: 'Debate sobre sola Scriptura',
    question_text: 'Por que aceitar Tradição se somente a Bíblia deveria ser a regra de fé?', slug: 'biblia-unica-autoridade',
    summary: 'A própria Escritura mostra a fé sendo transmitida por escrito e oralmente numa Igreja com autoridade de ensino.',
    full_answer: [
      'O católico reconhece a Escritura como Palavra de Deus inspirada e normativa. A divergência está em afirmar que ela ensina ser a única autoridade formal, separada da Tradição apostólica e da Igreja.',
      'O Novo Testamento descreve ensinamentos transmitidos oralmente e comunidades chamadas a conservar o que receberam. Também não apresenta uma lista inspirada de seus próprios livros; o cânon foi discernido na vida da Igreja.',
      'Escritura, Tradição apostólica e Magistério não competem. O Magistério serve ao depósito recebido, e toda interpretação deve permanecer submetida à verdade revelada.'
    ],
    bible_refs: [
      { reference: '2 Tessalonicenses 2,15', note: 'Menciona tradições transmitidas de viva voz e por carta.' },
      { reference: '1 Timóteo 3,15', note: 'Chama a Igreja de coluna e sustentáculo da verdade.' },
      { reference: '2 Timóteo 2,2', note: 'Apresenta uma cadeia viva de transmissão do ensinamento.' },
    ],
    catechism_refs: [{ number: 80, note: 'Resume a unidade entre Escritura e Tradição.' }],
    keywords: ['Escritura', 'Tradição', 'Igreja', 'autoridade', 'apóstolos', 'transmissão']
  },
  {
    id: 3, category_id: 3, title: 'A Eucaristia é apenas símbolo?', source: 'Objeção sacramental',
    question_text: 'Quando Jesus fala de pão e vinho, não está usando apenas uma metáfora?', slug: 'eucaristia-apenas-simbolo',
    summary: 'O discurso eucarístico e a prática apostólica apontam para uma realidade sacramental, não para um símbolo vazio.',
    full_answer: [
      'A linguagem bíblica possui simbolismo, mas símbolo e realidade não se excluem no pensamento sacramental. O sinal comunica aquilo que Deus promete realizar.',
      'O realismo das palavras de Cristo e a seriedade com que Paulo trata a participação na ceia são difíceis de reduzir a mera lembrança mental.',
      'A Igreja entende que Cristo se dá verdadeiramente sob sinais sacramentais, sem afirmar uma presença materialista ou uma repetição de seu sacrifício.'
    ],
    bible_refs: [
      { reference: 'João 6,51-58', note: 'O discurso insiste no dom de Cristo como alimento para a vida.' },
      { reference: '1 Coríntios 10,16', note: 'Paulo fala de participação real no corpo e no sangue.' },
      { reference: '1 Coríntios 11,27-29', note: 'A advertência pressupõe uma realidade sagrada objetiva.' },
    ],
    catechism_refs: [{ number: 1374, note: 'Resume a doutrina da presença eucarística.' }],
    keywords: ['Eucaristia', 'presença', 'Cristo', 'sacramento', 'corpo', 'comunhão']
  },
  {
    id: 4, category_id: 4, title: 'Boas obras compram a salvação?', source: 'Objeção sobre graça e mérito',
    question_text: 'Católicos acreditam que podem merecer o céu por suas próprias obras?', slug: 'obras-compram-salvacao',
    summary: 'A salvação é dom gratuito; as obras são resposta da graça e fruto de uma fé viva.',
    full_answer: [
      'A doutrina católica rejeita que o ser humano possa salvar a si mesmo ou colocar Deus em dívida. A iniciativa, o perdão e a capacidade de responder vêm da graça.',
      'Ao mesmo tempo, a graça não torna a liberdade humana irrelevante. Deus transforma a pessoa para que ela ame e aja; essas obras não substituem a fé, mas manifestam uma fé viva.',
      'Quando a tradição fala em mérito, trata da promessa de Deus de coroar seus próprios dons na vida do fiel, nunca de uma compra independente da salvação.'
    ],
    bible_refs: [
      { reference: 'Efésios 2,8-10', note: 'A graça salva e cria para as boas obras.' },
      { reference: 'Tiago 2,24', note: 'A fé isolada de obras é confrontada.' },
      { reference: 'Filipenses 2,12-13', note: 'A ação humana ocorre porque Deus age primeiro.' },
    ],
    catechism_refs: [{ number: 2010, note: 'Toda possibilidade de mérito começa na graça.' }],
    keywords: ['graça', 'fé', 'obras', 'salvação', 'Deus', 'resposta']
  },
]

export const featuredComparisons = [
  { book: 'mateus', chapter: 16, verse: 18, label: 'Mateus 16,18' },
  { book: 'joao', chapter: 6, verse: 51, label: 'João 6,51' },
  { book: 'tiago', chapter: 2, verse: 24, label: 'Tiago 2,24' },
]
