// Mock data for Oscar Indica Turismo Maceió

export const mockData = {
  // Company information
  company: {
    name: "Oscar Indica Turismo Maceió",
    logo: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/213leths_72341A76-47E8-4E89-B6AB-1B189E362084.png",
    whatsapp: "https://wa.me/message/UUE3NEY4HHDRE1",
    instagram: "@oscarindica",
    tiktok: "@oscarindica",
    tiktok_url: "https://www.tiktok.com/@oscarindica",
    phone: "(11) 97877-1080"
  },

  // Hero section
  hero: {
    backgroundImage: "https://images.unsplash.com/photo-1557858832-b23c89645f0b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85",
    title: "Viva Maceió com a Oscar Indica Turismo",
    subtitle: "Passeios exclusivos com guias credenciados e suporte total"
  },

  // About section
  about: {
    image: "https://images.unsplash.com/photo-1696946672350-9771ef794701?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85",
    title: "Nossa Empresa",
    text: "A Oscar Indica Turismo é uma empresa especializada em proporcionar as melhores experiências turísticas em Maceió e região. Com anos de atuação no mercado, conhecemos cada cantinho especial de Alagoas e trabalhamos com guias credenciados para garantir passeios únicos e inesquecíveis. Nosso compromisso é oferecer o melhor atendimento e a tradicional hospitalidade alagoana."
  },

  // Combos
  combos: [
    {
      id: 1,
      days: 2,
      title: "Combo 2 Dias",
      description: "Maragogi + Praia do Gunga",
      includes: [
        "Maragogi - Transporte ida e volta",
        "Piscinas naturais e Caminho de Moisés",
        "Não paga day use (só o que consumir)",
        "Praia do Gunga - Transporte ida e volta",
        "Guia e motorista credenciado",
        "Busca direto no hotel",
        "Suporte completo durante todo o passeio"
      ],
      price: 155,
      image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/wiawng5u_IMG_5854.jpeg"
    },
    {
      id: 2,
      days: 3,
      title: "Combo 3 Dias",
      description: "Maragogi + Praia do Gunga + Milagres",
      includes: [
        "Maragogi - Piscinas naturais e Caminho de Moisés",
        "Praia do Gunga - Transporte ida e volta",
        "Milagres - Transporte ida e volta",
        "Não paga day use (só o que consumir)",
        "Guia e motorista credenciado",
        "Busca direto no hotel",
        "Suporte completo durante todo o passeio"
      ],
      price: 200,
      image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/ezih63ip_IMG_5848.jpeg"
    },
    {
      id: 3,
      days: 4,
      title: "Combo 4 Dias",
      description: "Experiência completa: Maragogi + Gunga + Milagres + Francês",
      includes: [
        "Maragogi - Piscinas naturais e Caminho de Moisés",
        "Praia do Gunga - Transporte ida e volta",
        "Milagres - Transporte ida e volta",
        "Praia do Francês - Transporte ida e volta",
        "Não paga day use (só o que consumir)",
        "Guia e motorista credenciado",
        "Busca direto no hotel",
        "Suporte completo durante todo o passeio"
      ],
      price: 225,
      image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/wiawng5u_IMG_5854.jpeg"
    }
  ],

  // Tours by category  
  tours: {
    mar: [
      {
        id: 1,
        name: "Piscinas Naturais",
        description: "Passeio para piscinas naturais em Maceió (Ponta Verde ou Pajuçara)",
        price: 80,
        duration: "Meio dia",
        notes: "Privativo e compartilhado • Verificar disponibilidade",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/7tkj0b0j_IMG_5871.jpeg",
        category: "mar"
      },
      {
        id: 2,
        name: "Caiaque Transparente Maceió",
        description: "Passeio de caiaque transparente em águas cristalinas",
        price: 170,
        duration: "Por consultar",
        notes: "Experiência única com recifes visíveis",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/kvktpgyx_IMG_5840.jpeg",
        category: "mar"
      }
    ],
    praias: [
      {
        id: 9,
        name: "Praia do Francês",
        description: "Uma das praias mais famosas de Alagoas com letreiro 'EU AMO BRASIL'",
        price: 40,
        duration: "Dia inteiro",
        notes: "Transporte ida e volta • Não paga day use (só o que consumir)",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/wwafehon_IMG_5850.jpeg",
        category: "praias"
      },
      {
        id: 10,
        name: "Porto de Galinhas",
        description: "Famosas piscinas naturais de Porto de Galinhas com jangada tradicional",
        price: 120,
        duration: "Dia inteiro", 
        notes: "Transporte ida e volta • Passeio de jangada incluso",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/ffi4ug9q_IMG_5851.jpeg",
        category: "praias"
      }
    ],
    aventura: [
      {
        id: 3,
        name: "Buggy Gunga",
        description: "Passeio de buggy em Gunga, Maragogi, Milagres",
        price: 75,
        duration: "Consultar duração",
        notes: "Privativo e compartilhado • Consultar valores e duração",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/bbwobc7u_IMG_5875.jpeg",
        category: "aventura"
      },
      {
        id: 4,
        name: "Quadriciclo no Gunga",
        description: "Quadriciclo no Gunga para 2 pessoas",
        price: 200,
        duration: "1h a 1h30",
        notes: "Para 2 pessoas",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/8grpfcnp_IMG_5849.jpeg",
        category: "aventura"
      },
      {
        id: 5,
        name: "Paramotor Maceió",
        description: "Passeio de paramotor em Maceió com opções de duração",
        price: 300,
        duration: "7 ou 10 minutos",
        notes: "7 min: R$ 300 • 10 min: R$ 350",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/zyyte8o1_IMG_5872.jpeg",
        category: "aventura"
      },
      {
        id: 6,
        name: "Helicóptero Maceió",
        description: "Passeio de helicóptero sobrevoando Maceió e região",
        price: 450,
        duration: "10 a 15 minutos",
        notes: "Vista única da cidade e praias • Experiência inesquecível",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/ch0x2ijk_IMG_5839.jpeg",
        category: "aventura"
      },
      {
        id: 7,
        name: "Tirolesa Aventura",
        description: "Tirolesa e atividades de arborismo em meio à natureza",
        price: 80,
        duration: "2 horas",
        notes: "Adrenalina garantida • Equipamentos inclusos • Para todos os níveis",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/fwwil8ig_IMG_5843.jpeg",
        category: "aventura"
      }
    ],
    noturno: [
      {
        id: 8,
        name: "Banho de Lua Inesquecível",
        description: "21h30 de pura diversão - DJ ao vivo, espetáculo de fogo e bebidas",
        price: 80,
        duration: "Noite toda",
        notes: "Muita animação e alegria • Bebidas no local • De R$ 100 por R$ 79,99",
        image: "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/1f49v24s_IMG_5847.jpeg",
        category: "noturno"
      }
    ]
  },

  // Differentials
  differentials: [
    {
      icon: "MapPin",
      title: "Buscamos no hotel",
      description: "Transporte incluso direto do seu hotel"
    },
    {
      icon: "Award",
      title: "Guias credenciados",
      description: "Profissionais certificados e experientes"
    },
    {
      icon: "Headphones",
      title: "Suporte completo",
      description: "Assistência durante toda a viagem"
    }
  ],

  // Gallery images
  gallery: [
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/wiawng5u_IMG_5854.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/xwjiga3t_IMG_5855.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/sufxyrh2_IMG_5856.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/qvi8k3c5_IMG_5857.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/nr13rh9r_IMG_5858.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/wwafehon_IMG_5850.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/lejdod6g_IMG_5852.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/ffi4ug9q_IMG_5851.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/r49y9nro_IMG_5853.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/8grpfcnp_IMG_5849.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/umk0xyf2_IMG_5845.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/ezih63ip_IMG_5848.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/1f49v24s_IMG_5847.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/xkt1u4yx_IMG_5846.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/04gtmbu7_IMG_5844.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/ch0x2ijk_IMG_5839.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/kvktpgyx_IMG_5840.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/xdxly7ga_IMG_5841.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/1ofqq01r_IMG_5842.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/fwwil8ig_IMG_5843.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/v7nqz05o_IMG_5837.jpeg",
    "https://customer-assets.emergentagent.com/job_oscarindica/artifacts/bygrdrn2_IMG_5835.jpeg",
    "https://customer-assets.emergentagent.com/job_oscar indica/artifacts/i01cdv2b_IMG_5838.jpeg"
  ],

  // FAQ
  faq: [
    {
      question: "Como funcionam as marés em Maceió?",
      answer: "As marés em Maceió variam durante o dia. Recomendamos consultar a tábua de marés antes de escolher o horário do passeio para aproveitar melhor as piscinas naturais."
    },
    {
      question: "Qual a política de cancelamento?",
      answer: "Cancelamentos podem ser feitos até 24 horas antes do passeio sem custo. Em caso de condições climáticas adversas, reagendamos sem custos adicionais."
    },
    {
      question: "O que levar nos passeios?",
      answer: "Recomendamos levar protetor solar, chapéu, óculos de sol, canga, roupa de banho e uma muda de roupa. Água e lanche leve também são importantes."
    },
    {
      question: "Quais as formas de pagamento?",
      answer: "Aceitamos dinheiro, PIX, cartões de débito e crédito (até 3x sem juros). Também oferecemos facilidades para grupos maiores."
    },
    {
      question: "Os passeios são adequados para crianças?",
      answer: "Sim! Nossos passeios são family-friendly. Temos cadeirinhas de segurança e sempre consideramos o conforto das famílias na escolha dos destinos."
    }
  ]
};