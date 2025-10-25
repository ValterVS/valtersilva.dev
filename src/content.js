// ARQUIVO DE CONTEÚDO EDITÁVEL
// Edite este arquivo para personalizar todos os textos, links e informações do site
export const content = {
  // HEADER
  header: {
    logo: "ValterSilva.Dev",
    navigation: [{
      label: "Home",
      href: "#home"
    }, {
      label: "Sobre",
      href: "#sobre"
    }, {
      label: "Projetos",
      href: "#projetos"
    }, {
      label: "Skills",
      href: "#skills"
    }, {
      label: "Contato",
      href: "#contato"
    }]
  },
  // HERO SECTION
  hero: {
    headline: "Valter da Silva",
    subheadline: "Desenvolvedor Full-Stack especializado em React e Java",
    ctaText: "Ver Projetos",
    ctaLink: "#projetos",
    backgroundImage: "/Creative_WebPage_Design.jpg"
  },
  // ABOUT SECTION
  about: {
    title: "Sobre Mim",
    profileImage: "https://i.imgur.com/SrZwayk.png",
    bio: "Sou desenvolvedor apaixonado por programação e tecnologia. Tenho experiência em suporte técnico e desenvolvimento de projetos acadêmicos e freelancers, trabalho com tecnologias modernas como React, Java e Spring Boot. Meu foco é construir aplicações modernas e perfomaticas, e sempre evoluir como profissional e pessoa.",
    highlights: ["20+ projetos entregues", "Especialista em React e Java", "Graduando em Engenharia de Software"]
  },
  // PROJECTS SECTION
  projects: {
    title: "Projetos",
    categories: ["Todos", "Frontend", "Backend", "Fullstack", "Outros"],
    items: [{
      id: 1,
      title: "E-commerce Platform",
      description: "Plataforma completa de e-commerce com painel administrativo e integração de pagamentos",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
      tags: ["React", "Node.js", "MongoDB"],
      category: "Fullstack",
      github: "https://github.com",
      demo: "https://demo.com"
    }, {
      id: 2,
      title: "Dashboard Analytics",
      description: "Dashboard interativo para visualização de dados e métricas em tempo real",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["React", "TypeScript", "Chart.js"],
      category: "Frontend",
      github: "https://github.com",
      demo: "https://demo.com"
    }, {
      id: 3,
      title: "API RESTful",
      description: "API robusta para gerenciamento de usuários e autenticação JWT",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
      tags: ["Java", "Spring Boot", "PostgreSQL"],
      category: "Backend",
      github: "https://github.com",
      demo: null
    }, {
      id: 4,
      title: "Mobile App",
      description: "Aplicativo mobile para gerenciamento de tarefas e produtividade",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      tags: ["React Native", "Firebase"],
      category: "Fullstack",
      github: "https://github.com",
      demo: "https://demo.com"
    }, {
      id: 5,
      title: "Landing Page",
      description: "Landing page moderna e responsiva para startup de tecnologia",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["React", "Tailwind CSS"],
      category: "Frontend",
      github: "https://github.com",
      demo: "https://demo.com"
    }, {
      id: 6,
      title: "Sistema de Blog",
      description: "CMS personalizado para criação e gerenciamento de conteúdo",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
      tags: ["Node.js", "Express", "MySQL"],
      category: "Backend",
      github: "https://github.com",
      demo: null
    }]
  },
  // SKILLS SECTION
  skills: {
    title: "Tecnologias & Skills",
    items: [{
      name: "React",
      level: 95
    }, {
      name: "JavaScript / TypeScript",
      level: 90
    }, {
      name: "Node.js",
      level: 85
    }, {
      name: "Java / Spring Boot",
      level: 80
    }, {
      name: "HTML & CSS",
      level: 95
    }, {
      name: "PostgreSQL / MongoDB",
      level: 75
    }, {
      name: "Git & GitHub",
      level: 90
    }, {
      name: "Docker",
      level: 70
    }]
  },
  // CONTACT SECTION
  contact: {
    title: "Entre em Contato",
    subtitle: "Tem um projeto em mente? Vamos conversar!",
    form: {
      namePlaceholder: "Seu nome",
      emailPlaceholder: "Seu e-mail",
      messagePlaceholder: "Sua mensagem",
      submitText: "Enviar"
    },
    social: [{
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: "linkedin"
    }, {
      name: "GitHub",
      url: "https://github.com",
      icon: "github"
    }, {
      name: "Email",
      url: "mailto:dev@email.com",
      icon: "email"
    }]
  },
  // FOOTER
  footer: {
    text: "© 2024 Dev Portfolio. Feito com React.",
    signature: "Desenvolvido com ❤️"
  }
};