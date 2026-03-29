export const coposEspeciais = [
  {
    id: 'ce1',
    nome: 'Açaí Tradicional 300ml',
    descricao: 'Açaí puro cremoso com granola, leite condensado e banana.',
    preco: 14.00,
    tamanho: '300ml',
    imagem: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
  },
  {
    id: 'ce2',
    nome: 'Açaí Premium 400ml',
    descricao: 'Açaí com morango, granola, mel e leite condensado.',
    preco: 17.00,
    tamanho: '400ml',
    imagem: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
  },
  {
    id: 'ce3',
    nome: 'Açaí Especial 500ml',
    descricao: 'Açaí com nutella, morango, granola e chantilly.',
    preco: 19.00,
    tamanho: '500ml',
    imagem: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
  },
  {
    id: 'ce4',
    nome: 'Açaí Gigante 700ml',
    descricao: 'Açaí com frutas da estação, granola, leite condensado e cobertura especial.',
    preco: 25.00,
    tamanho: '700ml',
    imagem: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
  },
];

export const salgados = [
  {
    id: 's1',
    nome: 'Coxinha de Frango',
    descricao: 'Coxinha crocante recheada com frango desfiado temperado.',
    preco: 5.00,
    tamanho: 'Unidade',
    imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
  {
    id: 's2',
    nome: 'Empada de Queijo',
    descricao: 'Empada assada com recheio cremoso de queijo e ervas.',
    preco: 5.00,
    tamanho: 'Unidade',
    imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
  {
    id: 's3',
    nome: 'Enroladinho de Salsicha',
    descricao: 'Massa crocante com salsicha temperada por dentro.',
    preco: 4.00,
    tamanho: 'Unidade',
    imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
  {
    id: 's4',
    nome: 'Pastel de Carne',
    descricao: 'Pastel frito recheado com carne moída temperada.',
    preco: 6.00,
    tamanho: 'Unidade',
    imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
];

export const bolos = [
  {
    id: 'b1',
    nome: 'Bolo de Chocolate',
    descricao: 'Fatia generosa de bolo de chocolate com cobertura cremosa.',
    preco: 8.00,
    tamanho: 'Fatia',
    imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
  },
  {
    id: 'b2',
    nome: 'Bolo de Cenoura',
    descricao: 'Fatia de bolo de cenoura com cobertura de brigadeiro.',
    preco: 7.00,
    tamanho: 'Fatia',
    imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
  },
  {
    id: 'b3',
    nome: 'Bolo Red Velvet',
    descricao: 'Bolo aveludado vermelho com cream cheese.',
    preco: 10.00,
    tamanho: 'Fatia',
    imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
  },
];

export const bebidas = [
  {
    id: 'beb1',
    nome: 'Água Mineral',
    descricao: 'Água mineral gelada 500ml.',
    preco: 3.00,
    tamanho: '500ml',
    imagem: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80',
  },
  {
    id: 'beb2',
    nome: 'Refrigerante Lata',
    descricao: 'Refrigerante gelado em lata 350ml.',
    preco: 5.00,
    tamanho: '350ml',
    imagem: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80',
  },
  {
    id: 'beb3',
    nome: 'Suco Natural',
    descricao: 'Suco natural de frutas frescas 300ml.',
    preco: 7.00,
    tamanho: '300ml',
    imagem: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80',
  },
];

export const combos = [
  {
    id: 'combo1',
    nome: 'Combo Madrugadão',
    descricao: '1 copo de açaí personalizado + 1 salgado à sua escolha.',
    copos: 1,
    salgados: 1,
    desconto: 2,
  },
  {
    id: 'combo2',
    nome: 'Combo Casal da Madruga',
    descricao: '2 copos de açaí personalizados + 2 salgados à sua escolha.',
    copos: 2,
    salgados: 2,
    desconto: 5,
  },
  {
    id: 'combo3',
    nome: 'Combo Família ou Amigos',
    descricao: '3 copos de açaí personalizados + 3 salgados à sua escolha.',
    copos: 3,
    salgados: 3,
    desconto: 10,
  },
];

export const tamanhosCopo = [
  { ml: 300, preco: 14, maxCremes: 2, maxAcomp: 3, maxFrutas: 1, maxCobertura: 1 },
  { ml: 400, preco: 17, maxCremes: 2, maxAcomp: 3, maxFrutas: 2, maxCobertura: 1 },
  { ml: 500, preco: 19, maxCremes: 2, maxAcomp: 5, maxFrutas: 2, maxCobertura: 1 },
  { ml: 700, preco: 25, maxCremes: 2, maxAcomp: 6, maxFrutas: 3, maxCobertura: 1 },
];
