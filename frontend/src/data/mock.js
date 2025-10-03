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
      image: "https://images.unsplash.com/photo-1702743599501-a821d0b38b66?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85"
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
      image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85"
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
      image: "https://images.unsplash.com/photo-1544945582-052b29cd29e4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85"
    }
  ],

  // Tours by category
  tours: {
    praias: [
      {
        id: 1,
        name: "Praias do Sul",
        description: "Praia do Francês, Barra de São Miguel, Praia do Gunga",
        price: 80,
        duration: "8 horas",
        notes: "Ideal para relaxar e curtir o mar",
        image: "https://images.unsplash.com/photo-1616181839580-afeceae27575?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85"
      },
      {
        id: 2,
        name: "Praias do Norte",
        description: "Paripueira, Barra de Santo Antônio, Piscinas Naturais",
        price: 70,
        duration: "8 horas",
        notes: "Águas cristalinas e piscinas naturais",
        image: "https://images.pexels.com/photos/10154915/pexels-photo-10154915.jpeg"
      }
    ],
    mar: [
      {
        id: 3,
        name: "Passeio de Catamaran",
        description: "Navegação pela costa de Maceió com paradas para banho",
        price: 60,
        duration: "4 horas",
        notes: "Sujeito às condições climáticas",
        image: "https://images.unsplash.com/photo-1611681441792-2897411006e4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85"
      }
    ],
    aventura: [
      {
        id: 4,
        name: "Passeio de Buggy",
        description: "Aventura pelas dunas e praias com buggy 4x4",
        price: 100,
        duration: "6 horas",
        notes: "Emoção garantida!",
        image: "https://images.unsplash.com/photo-1551560506-6274399b7f81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85"
      }
    ],
    noturno: [
      {
        id: 5,
        name: "City Tour Noturno",
        description: "Conheça os pontos turísticos de Maceió à noite",
        price: 50,
        duration: "3 horas",
        notes: "Experiência única da cidade",
        image: "https://images.pexels.com/photos/3002804/pexels-photo-3002804.jpeg"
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
    "https://images.unsplash.com/photo-1557858832-b23c89645f0b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1702743599501-a821d0b38b66?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1544945582-052b29cd29e4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHx0cm9waWNhbCUyMHBhcmFkaXNlfGVufDB8fHx8MTc1OTQxNjU0Mnww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1696946672350-9771ef794701?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1616181839580-afeceae27575?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85",
    "https://images.unsplash.com/photo-1611681441792-2897411006e4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxNYWNlaSVDMyVCMyUyMGJlYWNoJTIwQnJhemlsfGVufDB8fHx8MTc1OTQ2ODUwNnww&ixlib=rb-4.1.0&q=85",
    "https://images.pexels.com/photos/34116007/pexels-photo-34116007.jpeg"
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