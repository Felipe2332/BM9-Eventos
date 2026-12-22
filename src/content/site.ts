export type Visual = {
  src: string
  alt: string
  illustrative: boolean
  position?: string
  mobilePosition?: string
}

export type Case = {
  id: string
  title: string
  category: string
  description: string
  cover: Visual
  gallery: readonly Visual[]
}

type Brand = {
  name: string
  wordmark: string
  suffix: string
  logo: { src: string, width: number, height: number } | null
}

type Channel = { label: string, href: string | null }
type Partner = { name: string, logo: string }

function preview(file: string, alt: string, position?: string, mobilePosition?: string): Visual {
  return { src: `/media/${file}.webp`, alt, illustrative: true, position, mobilePosition }
}

export const brand: Brand = {
  name: 'BM9 Eventos',
  wordmark: 'BM9',
  suffix: 'Eventos',
  logo: null,
}

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'A BM9', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
] as const

export const channels: Record<'whatsapp' | 'instagram' | 'facebook', Channel> = {
  whatsapp: { label: 'WhatsApp', href: null },
  instagram: { label: 'Instagram', href: null },
  facebook: { label: 'Facebook', href: null },
}

export const partners: readonly Partner[] = []

export const hero = {
  backstage: preview('backstage', 'Estrutura e equipamentos nos bastidores de um show', 'center', '85% center'),
  stage: preview('palco-v3', 'Feixes de luz âmbar e vermelha vistos da lateral de um palco', '62% center', '72% 44%'),
  photo: preview('hero', 'Plateia em silhueta diante de um palco com iluminação vermelha', 'center 56%', '86% 53%'),
  location: 'São Paulo, SP',
}

export const history = {
  year: '2003',
  body: 'A BM9 Eventos começou em São Paulo, produzindo eventos em casas noturnas. O contato com o público jovem levou a produtora ao universo das festas universitárias, que fazem parte de uma trajetória com formaturas e Carnaval.',
  photos: [
    preview('history', 'Público em uma casa noturna, em uma cena em preto e branco', 'center 61%'),
    preview('historia-v3', 'Artista em silhueta e plateia sob iluminação vermelha', '38% center', '32% center'),
  ],
}

export const services = [
  { id: 'producao', title: 'Produção de eventos', description: 'Planejamento, montagem e operação de eventos.', photo: preview('producao-v3', 'Equipe técnica operando a mesa de som diante do palco', 'center 55%') },
  { id: 'estrutura', title: 'Estrutura', description: 'Palco, montagem e infraestrutura para receber o público.', photo: preview('structure', 'Técnico diante de uma estrutura metálica de palco') },
  { id: 'cenografia', title: 'Cenografia', description: 'Soluções de ambientação para o espaço do evento.', photo: preview('scenography', 'Instalação cenográfica com tecido e iluminação vermelha') },
  { id: 'atracoes', title: 'Atrações', description: 'Apresentações artísticas para a programação.', photo: preview('attractions', 'Músicos de um grupo de sopro e percussão em cena') },
  { id: 'show-bar', title: 'Show bar', description: 'Preparo e serviço de bebidas no evento.', photo: preview('bar', 'Bartender servindo uma bebida sob luz lateral') },
  { id: 'buffet', title: 'Buffet', description: 'Serviço de alimentação para os convidados.', photo: preview('buffet', 'Finalização de pequenas porções para um evento') },
]

const baile = preview('baile', 'Baile de máscaras sob um lustre com iluminação quente')
const carnaval = preview('carnival', 'Multidão e confetes em um desfile de Carnaval de rua')
const peruada = preview('peruada', 'Público de festival universitário ao ar livre no fim de tarde')
const pandora = preview('pandora', 'Pista de música com feixes de luz em azul e magenta')

export const cases: readonly Case[] = [
  {
    id: 'baile-do-xi',
    title: 'Baile do XI',
    category: 'Festa universitária',
    description: 'O Baile do XI faz parte do histórico de festas universitárias da BM9. O acervo também registra edições temáticas, incluindo bailes de máscaras.',
    cover: baile,
    gallery: [baile, preview('banquet', 'Salão de eventos com mesas e iluminação cênica')],
  },
  {
    id: 'bloco-vou-de-taxi',
    title: 'Bloco Vou de Táxi',
    category: 'Carnaval de rua',
    description: 'O Carnaval de São Paulo de 2017 aparece no portfólio histórico da BM9 com o Bloco Vou de Táxi.',
    cover: carnaval,
    gallery: [carnaval, preview('carnaval-galeria-v3', 'Grupo de músicos com instrumentos de sopro e percussão em um Carnaval de rua')],
  },
  {
    id: 'peruada',
    title: 'Peruada',
    category: 'Festa universitária',
    description: 'A Peruada aparece em várias edições no acervo da BM9, incluindo os registros de 2008 e 2012.',
    cover: peruada,
    gallery: [peruada, preview('peruada-galeria-v3', 'Público de uma festa universitária diante do palco ao anoitecer')],
  },
  {
    id: 'pandora',
    title: 'Pandora',
    category: 'Evento musical',
    description: 'Pandora integra o portfólio histórico da BM9 com registro de evento no Audio Club, em São Paulo.',
    cover: pandora,
    gallery: [pandora, preview('stage', 'Vista de bastidores de um palco com iluminação vermelha')],
  },
]

export const closing = preview('encore', 'Público visto do palco sob um feixe de luz', 'center 38%')
