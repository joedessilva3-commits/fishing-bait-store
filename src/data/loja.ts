// Dados da loja JS Pesca. Edite este arquivo para mudar preços, produtos ou contato.

export const loja = {
  nome: 'JS Pesca',
  slogan: 'Pesca e Ração',
  endereco: {
    linha1: 'Avenida Marciano Pires',
    linha2: 'Rua Santo Antônio, nº 76',
  },
  telefone: '+55 34 99103-2522',
  telefoneExibicao: '(34) 99103-2522',
  telefoneDigitos: '5534991032522',
  instagram: 'js_pesca',
}

export const whatsappUrl = (mensagem?: string) =>
  `https://wa.me/${loja.telefoneDigitos}${
    mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''
  }`

export const instagramUrl = `https://www.instagram.com/${loja.instagram}/`

export const telefoneUrl = `tel:+${loja.telefoneDigitos}`

export const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${loja.endereco.linha1}, ${loja.endereco.linha2}`,
)}`

/** URL otimizada pelo Netlify Image CDN */
export const imagem = (arquivo: string, largura: number) =>
  `/.netlify/images?url=/img/${arquivo}&w=${largura}&fm=webp&q=75`

export type CategoriaId =
  'iscas' | 'chumbadas' | 'equipamentos' | 'vestuario' | 'racao'

export type Categoria = {
  id: CategoriaId
  nome: string
  descricao: string
  imagem?: string
}

export const categorias: Categoria[] = [
  {
    id: 'iscas',
    nome: 'Iscas vivas',
    descricao: 'Iscas vivas fresquinhas para a sua pescaria.',
    imagem: 'iscas.png',
  },
  {
    id: 'chumbadas',
    nome: 'Chumbadas',
    descricao: 'Chumbadas e chumbinhos de vários pesos.',
  },
  {
    id: 'equipamentos',
    nome: 'Varas e molinetes',
    descricao: 'Molinetes, kits, carretilhas e varas.',
    imagem: 'equipamentos.png',
  },
  {
    id: 'vestuario',
    nome: 'Roupas e coletes',
    descricao: 'Camisas, calças e coletes para o rio.',
    imagem: 'roupas.png',
  },
  {
    id: 'racao',
    nome: 'Ração',
    descricao: 'Ração para os seus animais.',
    imagem: 'racao.png',
  },
]

export type Produto = {
  id: string
  nome: string
  categoria: CategoriaId
  descricao: string
  /** Texto de preço já formatado. Sem preço = "Consulte". */
  preco?: string
  prefixoPreco?: string
  unidade?: string
  selo?: string
}

export const produtos: Produto[] = [
  {
    id: 'iscas-vivas',
    nome: 'Iscas vivas',
    categoria: 'iscas',
    descricao:
      'Iscas vivas fresquinhas, ótimas para tucunaré, traíra, dourado e pesca de barranco.',
    prefixoPreco: 'a partir de',
    preco: 'R$ 12',
    selo: 'Mais pedida',
  },
  {
    id: 'chumbadas',
    nome: 'Chumbadas',
    categoria: 'chumbadas',
    descricao: 'Vários pesos e formatos para rio, represa e barranco.',
  },
  {
    id: 'chumbinhos',
    nome: 'Chumbinhos',
    categoria: 'chumbadas',
    descricao: 'Chumbinhos para ajustar a linha e a boia na medida certa.',
  },
  {
    id: 'molinete',
    nome: 'Molinete',
    categoria: 'equipamentos',
    descricao: 'Modelos para quem está começando e para o pescador experiente.',
  },
  {
    id: 'kit-molinete',
    nome: 'Kit de molinete',
    categoria: 'equipamentos',
    descricao: 'Kit pronto para sair pescando. Pergunte as opções disponíveis.',
    selo: 'Kit',
  },
  {
    id: 'carretilha',
    nome: 'Carretilha',
    categoria: 'equipamentos',
    descricao: 'Carretilhas para arremessos longos e peixes de briga.',
  },
  {
    id: 'vara-carretilha',
    nome: 'Vara de carretilha',
    categoria: 'equipamentos',
    descricao: 'Varas de carretilha com um preço bom de verdade.',
    selo: 'Preço bom',
  },
  {
    id: 'camisa',
    nome: 'Camisa de pesca',
    categoria: 'vestuario',
    descricao: 'Camisas de pesca leves e de manga longa para o sol do rio.',
    prefixoPreco: 'de',
    preco: 'R$ 80 a R$ 100',
  },
  {
    id: 'calca',
    nome: 'Calça de pesca',
    categoria: 'vestuario',
    descricao: 'Calças confortáveis para barranco, barco e trilha.',
  },
  {
    id: 'colete-marine',
    nome: 'Colete da Marine',
    categoria: 'vestuario',
    descricao: 'Colete da Marine para pescar embarcado com segurança.',
  },
  {
    id: 'colete-reforcado',
    nome: 'Colete reforçado',
    categoria: 'vestuario',
    descricao: 'Colete reforçado, mais resistente para o uso pesado.',
  },
  {
    id: 'racao',
    nome: 'Ração',
    categoria: 'racao',
    descricao: 'Ração para os seus animais. Consulte marcas e tamanhos.',
  },
]
