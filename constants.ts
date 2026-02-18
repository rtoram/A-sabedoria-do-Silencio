
import { Chapter, Quote, PodcastEpisode, MediaItem, Story } from './types';

export const CHAPTERS: Chapter[] = [
  { id: 1, title: "Capítulo 1", content: "O Tao que pode ser nomeado não é o Tao Eterno.\nO nome que pode ser dito não é o nome Eterno.\n\nO Sem-Nome é a origem do Céu e da Terra.\nO Com-Nome é a mãe de todas as coisas.\n\nLivre de desejos, vislumbra-se o mistério.\nCom desejos, vislumbram-se as manifestações.\n\nAmbos surgem da mesma fonte,\nMas possuem nomes diferentes.\n\nO mistério dos mistérios\nÉ a porta para toda a compreensão.", reflection: "A realidade suprema transcende as palavras. A verdadeira paz vem de aceitar o inefável sem tentar rotulá-lo." },
  { id: 2, title: "Capítulo 2", content: "Sob o céu, todos reconhecem a beleza como tal, e assim surge a feiura.\nTodos reconhecem o bem como tal, e assim surge o mal.\n\nO Ser e o Não-Ser criam um ao outro.\nO Difícil e o Fácil sustentam um ao outro.\nO Longo e o Curto definem um ao outro.\nO Alto e o Baixo dependem um ao outro.\nO Som e o Silêncio harmonizam um ao outro.\nO Antes e o Depois seguem um ao outro.\n\nPortanto, o sábio age sem esforço e ensina sem palavras.", reflection: "A dualidade é o motor do mundo. O sábio vive no equilíbrio, onde os opostos se dissolvem na unidade." },
  { id: 3, title: "Capítulo 3", content: "Não exaltar os talentosos evita a rivalidade.\nNão valorizar o que é difícil de obter evita o roubo.\nNão exibir o que é desejável evita a confusão do coração.\n\nPortanto, o sábio governa esvaziando a mente e enchendo o ventre,\nenfraquecendo a ambição e fortalecendo o caráter.\nAo praticar a não-ação, tudo se resolve em paz.", reflection: "A simplicidade é o caminho para a ordem. Reduzir os desejos artificiais é o segredo da tranquilidade social." },
  { id: 4, title: "Capítulo 4", content: "O Tao é um vaso vazio, mas por mais que seja usado, nunca transborda.\nÉ insondável, como o ancestral de todas as coisas.\n\nSuaviza as arestas, desata os nós,\nSuaviza a luz, une-se ao pó.\n\nParece estar sempre presente,\nNão sei de quem é filho, parece ter vindo antes de Deus.", reflection: "O Tao é a fonte inesgotável. Ele não se impõe, apenas sustenta tudo o que existe com sua presença sutil." },
  { id: 5, title: "Capítulo 5", content: "O Céu e a Terra não têm preferências; tratam todas as coisas como cães de palha.\nO sábio não tem preferências; trata todas as pessoas como cães de palha.\n\nO espaço entre o Céu e a Terra é como um fole.\nEstá vazio, mas é inesgotável.\nQuanto mais se move, mais produz.\nFalar demais leva ao esgotamento. Melhor é manter-se no centro.", reflection: "A imparcialidade da natureza é o modelo para a sabedoria. O silêncio preserva a energia vital." },
  { id: 6, title: "Capítulo 6", content: "O espírito do vale nunca morre.\nÉ chamado de a Mulher Misteriosa.\nA porta da Mulher Misteriosa é a raiz do Céu e da Terra.\n\nIninterrupto, como se existisse,\nUse-o e ele nunca falhará.", reflection: "O princípio feminino e receptivo é a força eterna da criação. A suavidade é o canal da vida." },
  { id: 7, title: "Capítulo 7", content: "O Céu é eterno e a Terra duradoura.\nPor que são eles eternos e duradouros? Porque não vivem para si mesmos.\nPor isso, podem viver para sempre.\n\nPortanto, o sábio coloca-se em último lugar e acaba por ser o primeiro.\nEle é desapegado de si mesmo e assim se preserva.\nNão é pelo seu desinteresse que ele alcança a sua perfeição?", reflection: "O altruísmo e o desapego do ego são os caminhos para a verdadeira imortalidade e realização." },
  { id: 8, title: "Capítulo 8", content: "A bondade suprema é como a água.\nA água beneficia todas as coisas sem lutar.\nEla flui para os lugares mais baixos, que os homens desprezam.\nPor isso, assemelha-se ao Tao.\n\nNo morar, escolha a terra. No pensar, escolha a profundidade.\nNo agir, escolha a competência. No mover-se, escolha o tempo certo.\nPorque ela não luta, ela está livre de culpas.", reflection: "A água é o professor supremo: humildade, adaptabilidade e força persistente sem agressividade." },
  { id: 9, title: "Capítulo 9", content: "Encher um vaso até o limite não é tão bom quanto parar a tempo.\nAfiar demais uma lâmina fará com que ela perca o corte rapidamente.\n\nOrgulhar-se de riqueza e títulos é semear a própria ruína.\nRetirar-se quando a obra está terminada: esse é o caminho do Céu.", reflection: "O excesso e a vaidade são as sementes do fracasso. A maestria está em saber o momento de parar." },
  { id: 10, title: "Capítulo 10", content: "Podes tornar a tua respiração suave como a de um recém-nascido?\nPodes limpar o espelho da tua mente até que não reste mancha?\nAmar as pessoas e governar o estado sem usar de astúcia?\nCriar sem possuir. Agir sem esperar méritos.\nLiderar sem dominar. Esta é a Virtude Misteriosa.", reflection: "A verdadeira força reside na suavidade. Liderar com integridade significa empoderar sem controlar." },
  { id: 11, title: "Capítulo 11", content: "Trinta raios convergem para o cubo, mas é o vazio do centro que faz a roda girar.\nMoldamos o barro para fazer um vaso, mas é o vazio interno que contém a água.\nAbrimos portas e janelas para fazer uma casa, mas é o vazio que a torna habitável.\nPortanto, o que existe serve para a posse, mas o que não existe serve para a utilidade.", reflection: "Valorizamos o visível, mas é o invisível — o vazio — que dá propósito e utilidade às coisas." },
  { id: 12, title: "Capítulo 12", content: "As cinco cores cegam os olhos. As cinco notas ensurdecem os ouvidos.\nOs cinco sabores embotam o paladar.\nA corrida e a caça enlouquecem a mente.\n\nPortanto, o sábio foca no que sente no ventre, e não no que vê com os olhos.\nEle abandona o externo e escolhe o interno.", reflection: "A sobrecarga sensorial nos afasta da essência. A paz vem de ouvir a intuição, não os desejos externos." },
  { id: 13, title: "Capítulo 13", content: "O favor e a desonra trazem inquietação. O sucesso e o fracasso são como doenças.\nPor que o favor e a desonra trazem inquietação?\nPorque o favor é inferior. Obtê-lo traz medo; perdê-lo traz medo.\nSem o 'eu', o que haveria para temer?", reflection: "O medo do julgamento alheio nasce do apego ao ego. Sem ego, a opinião dos outros perde o poder." },
  { id: 14, title: "Capítulo 14", content: "Olha-se e não se vê: o Invisível. Escuta-se e não se ouve: o Inaudível.\nTenta-se tocar e não se alcança: o Sutil.\n\nO Tao não tem forma, mas contém todas as formas.\nÉ a Imagem do Sem-Imagem.\nSegue-o e não verás suas costas, encontra-o e não verás seu rosto.", reflection: "O Tao é a essência primordial que unifica tudo, embora escape à nossa percepção sensorial comum." },
  { id: 15, title: "Capítulo 15", content: "Os mestres da antiguidade eram sutis e profundos.\nEram cautelosos, como quem atravessa um rio gelado.\nEram simples, como madeira bruta. Eram abertos, como um vale.\n\nQuem pode, através da quietude, fazer a lama assentar e a água clarear?", reflection: "A clareza não é alcançada pelo esforço, mas pela paciência. Deixe a vida sossegar e a verdade aparecerá." },
  { id: 16, title: "Capítulo 16", content: "Alcança o vazio supremo, mantém a paz imperturbável.\nTodas as coisas surgem e crescem, e cada uma retorna à sua raiz.\nRetornar à raiz é encontrar a quietude. A quietude é cumprir o destino.\nConhecer o Eterno é ser iluminado.", reflection: "A meditação é o ato de retornar à fonte. No silêncio da origem, encontramos nossa luz e propósito." },
  { id: 17, title: "Capítulo 17", content: "Do melhor governante, as pessoas mal sabem que existe.\nAo próximo, elas amam e louvam. Ao próximo, elas temem. Ao próximo, elas desprezam.\n\nQuando o mestre termina seu trabalho, as pessoas dizem: 'Nós mesmos fizemos isso'.", reflection: "A liderança invisível é a mais poderosa. Ela guia sem impor, permitindo que todos sintam sua própria força." },
  { id: 18, title: "Capítulo 18", content: "Quando o grande Tao é abandonado, surgem a 'bondade' e a 'justiça'.\nQuando a inteligência e a esperteza aparecem, surge a grande hipocrisia.\n\nQuando o estado cai na desordem, surgem os 'ministros leais'.", reflection: "Virtudes artificiais são sinais de que a harmonia natural foi perdida. A verdadeira bondade é espontânea." },
  { id: 19, title: "Capítulo 19", content: "Abandona a santidade e a sabedoria, e as pessoas serão mais felizes.\nAbandona a 'justiça' e a 'moralidade', e as pessoas retornarão ao amor natural.\n\nManifesta a simplicidade. Abraça a madeira bruta.\nDiminui o egoísmo. Reduz os desejos.", reflection: "Menos regras e mais essência. A solução para os problemas do mundo é o retorno à simplicidade do ser." },
  { id: 20, title: "Capítulo 20", content: "Abandona o aprendizado e não terás preocupações.\nQual a diferença entre 'sim' e 'não'? Qual a diferença entre 'bem' e 'mal'?\n\nEu, porém, estou calmo e sem rumo, como um recém-nascido que ainda não aprendeu a sorrir.\nAs pessoas são brilhantes; eu sou sombrio. As pessoas são espertas; eu sou obtuso.", reflection: "A sabedoria do Tao muitas vezes parece tolice para o mundo. O sábio se contenta em estar à margem." },
  { id: 21, title: "Capítulo 21", content: "A grande virtude consiste em seguir apenas o Tao.\nO Tao é algo vago e elusivo. Elusivo e vago, contém imagens.\nVago e elusivo, contém sementes.\n\nDesde os tempos antigos, seu nome nunca foi esquecido.\nPor meio dele, conhecemos a origem de todas as coisas.", reflection: "O Tao é a matriz invisível da realidade. Segui-lo é estar em sintonia com as leis fundamentais da existência." },
  { id: 22, title: "Capítulo 22", content: "Curva-te e serás íntegro. Inclina-te e serás reto.\nEsvazia-te e serás cheio. Desgasta-te e serás novo.\n\nEle não se exibe, por isso brilha. Ele não se afirma, por isso é notado.\nEle não luta, por isso ninguém pode lutar contra ele.", reflection: "A flexibilidade e a humildade não são fraquezas, mas estratégias supremas de sobrevivência e influência." },
  { id: 23, title: "Capítulo 23", content: "Falar pouco é natural.\nUm vendaval não dura a manhã inteira. Uma tempestade não dura o dia inteiro.\n\nQuem segue o Tao, une-se ao Tao. Quem segue a Virtude, une-se à Virtude.\nQuem segue a perda, une-se à perda.", reflection: "A natureza favorece a economia de energia. Alinhe-se aos ritmos naturais e você encontrará estabilidade." },
  { id: 24, title: "Capítulo 24", content: "Quem se põe na ponta dos pés não fica firme.\nQuem dá passos longos demais não caminha bem.\n\nQuem se exibe não é iluminado. Quem se justifica não é ouvido.\nPara o Tao, esses atos são como sobras de comida. O seguidor do Tao evita essas coisas.", reflection: "O esforço forçado e a autopromoção são contrários ao fluxo. A verdadeira força é natural e discreta." },
  { id: 25, title: "Capítulo 25", content: "Havia algo formado no caos, antes do Céu e da Terra nascerem.\nSilencioso e vazio, solitário e imutável.\n\nPode ser considerado a Mãe do Universo.\nO homem segue a Terra. A Terra segue o Céu. O Céu segue o Tao. O Tao segue a si mesmo.", reflection: "O Tao é a lei suprema e espontânea. Tudo no universo é um reflexo desse movimento primordial." },
  { id: 26, title: "Capítulo 26", content: "O pesado é a raiz do leve. A quietude é o senhor do movimento.\n\nPortanto, o sábio viaja o dia todo sem perder de vista sua bagagem.\nEmbora existam visões gloriosas, ele permanece calmo e desapegado.", reflection: "Mantenha o seu centro. Não deixe que o movimento externo ou as distrações perturbem a sua paz interna." },
  { id: 27, title: "Capítulo 27", content: "Um bom viajante não deixa rastros. Um bom orador não deixa margem para críticas.\nO sábio está sempre salvando as pessoas, por isso ninguém é abandonado.\n\nO homem bom é o professor do homem mau.\nO homem mau é o material para o homem bom.", reflection: "A maestria é agir de forma tão impecável que não há rastro de esforço. Todos têm valor no Tao." },
  { id: 28, title: "Capítulo 28", content: "Conhece a tua força, mas mantém a tua fraqueza. Sê o riacho do mundo.\nConhece o brilho, mas mantém a obscuridade. Sê o vale do mundo.\n\nO sábio usa os utensílios para governar, mas não destrói a madeira bruta.", reflection: "Equilibrar polaridades é a chave. Não perca sua essência original ao lidar com as complexidades do mundo." },
  { id: 29, title: "Capítulo 29", content: "Queres dominar o mundo e mudá-lo? Eu creio que isso não pode ser feito.\nO mundo é um vaso sagrado, não pode ser manipulado.\n\nQuem tenta mudá-lo, o estraga. Quem tenta prendê-lo, o perde.\nO sábio evita o excesso, o extravagante e o extremo.", reflection: "A aceitação é a forma mais alta de mudança. Tentar forçar o mundo ao nosso desejo só gera destruição." },
  { id: 30, title: "Capítulo 30", content: "Quem ajuda o governante pelo caminho do Tao não usa armas para forçar o mundo.\nTais atos costumam retornar sobre si mesmos.\n\nOnde as tropas acampam, crescem espinhos.\nO sábio obtém resultados e para. Ele não usa o sucesso para se vangloriar.", reflection: "A força gera resistência. A verdadeira vitória é aquela que resolve o conflito sem precisar de violência." },
  { id: 31, title: "Capítulo 31", content: "As armas são instrumentos de mau agouro, todas as pessoas as detestam.\nMesmo na vitória, não há beleza nas armas. Quem celebra a vitória, celebra o massacre.\n\nA paz e a quietude são o que o sábio valoriza.", reflection: "O conflito é uma falha na harmonia. O sábio busca a paz como o estado natural e superior da existência." },
  // Os demais capítulos seguem o mesmo padrão...
  { id: 32, title: "Capítulo 32", content: "O Tao é eternamente sem nome. Embora pequeno na simplicidade, ninguém pode dominá-lo.\nSe os reis pudessem segui-lo, todas as coisas se harmonizariam por si mesmas.\nAs pessoas viveriam em paz sem ordens.", reflection: "A ordem natural é superior a qualquer sistema de controle humano. O Tao é a lei invisível da harmonia." }
];

export const QUOTES: Quote[] = CHAPTERS.map(ch => ({
  id: ch.id,
  text: ch.content.split('\n')[0],
  reflection: ch.reflection || "",
  chapterId: ch.id
}));

export const PODCASTS: PodcastEpisode[] = [
  {
    id: '1',
    title: "O Silêncio de Gandhi",
    description: "Como o líder indiano utilizava o silêncio semanal para regenerar sua alma e fortalecer sua resistência não-violenta.",
    duration: "18:20",
    date: "20 Out 2023",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverUrl: "https://picsum.photos/seed/gandhi/400/400"
  },
  {
    id: '2',
    title: "Steve Jobs e o Zen",
    description: "A influência do budismo zen e da simplicidade do Tao no design e na filosofia de vida do criador da Apple.",
    duration: "22:45",
    date: "12 Out 2023",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverUrl: "https://picsum.photos/seed/jobs/400/400"
  },
  {
    id: '3',
    title: "A Quietude de Mandela",
    description: "Como os anos de prisão ensinaram Nelson Mandela sobre a paciência e o fluxo natural da história.",
    duration: "15:10",
    date: "05 Out 2023",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverUrl: "https://picsum.photos/seed/mandela/400/400"
  }
];

export const MEDIA_GALLERY: MediaItem[] = [
  {
    id: '1',
    title: "Rio de Jade",
    type: 'video',
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "A fluidez constante que esculpe montanhas.",
    category: 'Natureza e Fluxo'
  },
  {
    id: '2',
    title: "Amanhecer no Vale",
    type: 'image',
    url: "https://picsum.photos/seed/dawn1/1200/800",
    description: "A luz que surge do vazio da noite.",
    category: 'Meditações Visuais'
  },
  {
    id: '3',
    title: "Bambu ao Vento",
    type: 'video',
    url: "https://www.w3schools.com/html/movie.mp4",
    description: "Flexibilidade é a força da vida.",
    category: 'Citações Animadas'
  }
];

export const STORIES: Story[] = [
  {
    id: '1',
    title: "A Partida de Lao-Tsé",
    content: "Diz a lenda que Lao-Tsé, aos 80 anos, cansado da corrupção da corte, montou em um búfalo d'água e partiu para o oeste. No Passo Han-gu, o guarda Yin Xi sentiu sua sabedoria e implorou que ele escrevesse seus pensamentos. Em uma noite, Lao-Tsé redigiu os 5.000 caracteres do Tao Te Ching e desapareceu nas montanhas. Seu legado não foi o poder, mas o silêncio escrito.",
    quoteId: 1,
    imageUrl: "https://picsum.photos/seed/laotse_story/400/300"
  },
  {
    id: '2',
    title: "O Sonho de Zhuangzi",
    content: "Zhuangzi sonhou que era uma borboleta, voando alegremente. Ao acordar, ele era Zhuangzi novamente. Mas ele se perguntou: 'Sou Zhuangzi que sonhou ser uma borboleta, ou sou uma borboleta sonhando ser Zhuangzi?'. Esta história é a base do pensamento sobre a unidade de todas as coisas e a ilusão do 'eu' separado.",
    quoteId: 2,
    imageUrl: "https://picsum.photos/seed/butterfly_story/400/300"
  },
  {
    id: '3',
    title: "O Arqueiro e o Tao",
    content: "Lieh-Tzu era um arqueiro que se vangloriava de sua técnica. Um mestre o levou a um precipício e disse: 'Atire daqui'. Lieh-Tzu tremeu. O mestre disse: 'O arqueiro perfeito atira sem esforço, pois ele não atira – o Tao atira através dele'. Quando o arqueiro esquece o arco e o alvo, ele nunca erra.",
    quoteId: 10,
    imageUrl: "https://picsum.photos/seed/archer/400/300"
  },
  {
    id: '4',
    title: "Thich Nhat Hanh: O Monge da Paz",
    content: "Exilado do Vietnã, este monge ensinou ao mundo o 'Mindfulness'. Ele viveu o princípio do Tao de ser como a água, fluindo através dos obstáculos da guerra e do exílio para nutrir a paz em milhões de corações. Sua vida foi um exemplo de Wu Wei (não-ação) no ativismo social.",
    quoteId: 8,
    imageUrl: "https://picsum.photos/seed/monk/400/300"
  },
  {
    id: '5',
    title: "A Simplicidade de Diógenes",
    content: "Embora grego, Diógenes viveu princípios taoístas radicais. Morava em um barril e buscava a natureza. Quando Alexandre o Grande lhe perguntou o que poderia fazer por ele, Diógenes respondeu: 'Saia da frente do meu sol'. Ele entendia que a maior riqueza é não ter desejos inúteis.",
    quoteId: 46,
    imageUrl: "https://picsum.photos/seed/diogenes/400/300"
  }
];
