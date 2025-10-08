export const combos = [
  {
    id: 1,
    title: "Combo 2 Dias",
    subtitle: "Maragogi + Praia do Gunga",
    price: "155",
    duration: "2 dias",
    minGroup: 2,
    popular: false,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    includes: [
      "Maragogi - Transporte ida e volta",
      "Piscinas naturais e Caminho de Moisés",
      "Não paga day use (só o que consumir)",
      "Praia do Gunga - Transporte ida e volta",
      "Guia e motorista credenciado",
      "Busca direto no hotel",
      "Suporte completo durante todo o passeio"
    ]
  },
  {
    id: 2,
    title: "Combo 3 Dias",
    subtitle: "Maragogi + Praia do Gunga + Milagres",
    price: "200",
    duration: "3 dias",
    minGroup: 2,
    popular: true,
    image: "https://images.unsplash.com/photo-1573160103600-19bb3cd0d0f9?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    includes: [
      "Maragogi - Piscinas naturais e Caminho de Moisés",
      "Praia do Gunga - Transporte ida e volta",
      "Milagres - Transporte ida e volta",
      "Não paga day use (só o que consumir)",
      "Guia e motorista credenciado",
      "Busca direto no hotel",
      "Suporte completo durante todo o passeio"
    ]
  },
  {
    id: 3,
    title: "Combo 4 Dias",
    subtitle: "Experiência completa: Maragogi + Gunga + Milagres + Francês",
    price: "225",
    duration: "4 dias",
    minGroup: 2,
    popular: false,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    includes: [
      "Maragogi - Piscinas naturais e Caminho de Moisés",
      "Praia do Gunga - Transporte ida e volta",
      "Milagres - Transporte ida e volta",
      "Praia do Francês - Transporte ida e volta",
      "Não paga day use (só o que consumir)",
      "Guia e motorista credenciado",
      "Busca direto no hotel",
      "Suporte completo durante todo o passeio"
    ]
  }
];

export const individualTours = [
  {
    id: 1,
    title: "Piscinas Naturais",
    description: "Passeio para piscinas naturais em Maceió (Ponta Verde ou Pajuçara)",
    price: "80",
    duration: "Meio dia",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1571059510726-d45793e6ebf8?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Privativo e compartilhado • Verificar disponibilidade"
  },
  {
    id: 2,
    title: "Caiaque Transparente Maceió",
    description: "Passeio de caiaque transparente em águas cristalinas",
    price: "170",
    duration: "Por consultar",
    category: "Aventura",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Experiência única com recifes visíveis"
  },
  {
    id: 3,
    title: "Banho de Lua Inesquecível",
    description: "2h30 de pura diversão com DJ ao vivo, espetáculo de fogo impressionante, bebidas disponíveis no local e muita animação",
    price: "79.99",
    duration: "2h30",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Promoção especial de R$ 100 por R$ 79,99 • Experiência noturna única"
  },
  {
    id: 4,
    title: "Maragogi",
    description: "Transporte ida e volta para as famosas piscinas naturais e Caminho de Moisés. Experiência única nas águas cristalinas",
    price: "120",
    duration: "Dia inteiro",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1573159968935-c4ad90c07fb7?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Transporte incluso • Não paga day use do restaurante (só o que consumir)"
  },
  {
    id: 5,
    title: "Praia do Gunga",
    description: "Uma das praias mais famosas de Alagoas com falésias coloridas e mar cristalino. Transporte ida e volta incluso",
    price: "40",
    duration: "Dia inteiro",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Transporte ida e volta • Não paga day use (só o que consumir) • Passeio a parte"
  },
  {
    id: 6,
    title: "Praia do Francês",
    description: "Uma das praias mais famosas de Alagoas com letreiro 'EU AMO BRASIL' e águas cristalinas perfeitas para relaxar",
    price: "40",
    duration: "Dia inteiro",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Transporte ida e volta • Não paga day use (só o que consumir) • Passeio a parte"
  },
  {
    id: 7,
    title: "Milagres",
    description: "Águas cristalinas paradisíacas perfeitas para um banho relaxante. Uma experiência única em praias praticamente desertas",
    price: "65",
    duration: "Dia inteiro",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1571059510726-d45793e6ebf8?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Transporte ida e volta • Day use 30$ • Passeio a parte"
  },
  {
    id: 8,
    title: "Jet Ski",
    description: "Adrenalina pura nas águas cristalinas de Maceió e Maragogi. Experiência emocionante de 15 a 20 minutos sobre as ondas",
    price: "150",
    duration: "15 a 20 min",
    category: "Aventura",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Maceió / Maragogi • Drone a negociar • Experiência individual"
  },
  {
    id: 9,
    title: "Passeio de Lancha",
    description: "Passeio exclusivo de lancha pelas águas cristalinas de Maceió ou Maragogi. Experiência VIP com acesso aos melhores pontos",
    price: "120",
    duration: "Meio dia",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Maceió / Maragogi • Privativo e compartilhado • Verificar disponibilidade • Experiência exclusiva"
  },
  {
    id: 10,
    title: "9 Ilhas",
    description: "Passeio completo conhecendo as 9 ilhas com almoço regional incluso, show ao vivo a bordo e parada para banho na Barra Grande",
    price: "120",
    duration: "Dia completo",
    category: "Mar",
    image: "https://images.unsplash.com/photo-1573159968935-c4ad90c07fb7?w=400&h=300&fit=crop&crop=center&auto=format&q=80",
    details: "Saída de Maceió • Saída 11:45 até 18:00 • Almoço incluso • Show ao vivo • Feira de artesanato no Jaraguá"
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
  "https://images.unsplash.com/photo-1571059510726-d45793e6ebf8?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
  "https://images.unsplash.com/photo-1573160103600-19bb3cd0d0f9?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
  "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
  "https://images.unsplash.com/photo-1573159968935-c4ad90c07fb7?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
  "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=600&h=400&fit=crop&crop=center&auto=format&q=80"
];

export const faqs = [
  {
    id: 1,
    question: "Como funcionam as marés em Maceió?",
    answer: "As marés em Maceió seguem um padrão regular. Para os passeios de piscinas naturais, sempre verificamos a tábua de marés para garantir o melhor momento para o banho. Nossos guias são experientes e conhecem os melhores horários para cada atividade."
  },
  {
    id: 2,
    question: "Qual a política de cancelamento?",
    answer: "Cancelamentos podem ser feitos até 24 horas antes do passeio sem custos adicionais. Em caso de condições climáticas adversas, reagendamos ou reembolsamos integralmente. Entre em contato pelo WhatsApp para mais detalhes sobre nossa política."
  },
  {
    id: 3,
    question: "O que levar nos passeios?",
    answer: "Recomendamos: protetor solar, chapéu ou boné, óculos de sol, roupa de banho, toalha, sandálias antiderrapantes e uma muda de roupa. Para passeios longos, leve também um lanche e água."
  },
  {
    id: 4,
    question: "Quais as formas de pagamento?",
    answer: "Aceitamos dinheiro, cartão de débito/crédito, PIX e transferência bancária. O pagamento pode ser feito no momento da reserva ou no dia do passeio. Entre em contato para mais detalhes sobre parcelamento."
  },
  {
    id: 5,
    question: "Os passeios são adequados para crianças?",
    answer: "Sim! Nossos passeios são family-friendly. Crianças até 5 anos não pagam (dividindo espaço com os pais). Temos coletes salva-vidas e sempre priorizamos a segurança de toda a família."
  }
];