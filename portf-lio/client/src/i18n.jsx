import React, { createContext, useContext, useEffect, useState } from 'react'

const translations = {
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects' },
    home: {
      greeting: 'Hello — I am Ítalo Taveira',
      roles: ['Junior Full Stack Developer', 'Cofounder at RecepciontAI', 'React • Node.js • TypeScript'],
      welcome: 'Welcome to my portfolio.',
      viewProjects: 'View projects',
      about: 'About'
    },
    about: { title: 'About me', body: 'Junior Full Stack Developer based in Franca, Brazil, and Computer Science student at Uni-FACEF (2024-2027). Cofounder and full-stack developer at RecepciontAI, an AI WhatsApp receptionist SaaS in production with real clients (React, Node.js, TypeScript, n8n, PostgreSQL, Supabase). Previously a FullStack intern at VISCOM working with Vue.js/Vuetify. I build with React, Vue, Node.js and AI automation, and I am looking for a remote junior developer role.' },
    skills: { title: 'Skills', searchPlaceholder: 'Search skills...', noData: 'No skills found.', categories: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', design: 'Design' } },
    projects: { title: 'Projects', noProjects: 'No projects yet.', openProject: 'Open project', copyLink: 'Copy link', copySuccess: 'Link copied to clipboard', copyFail: "Couldn't copy link", descriptionNotProvided: 'Description not provided.' },
    footer: { github: 'GitHub', linkedin: 'LinkedIn' },
    common: { close: 'Close' }
  },
  pt: {
    nav: { home: 'Apresentação', about: 'Sobre', skills: 'Skills', projects: 'Projetos' },
    home: {
      greeting: 'Olá — eu sou Ítalo Taveira',
      roles: ['Desenvolvedor Full Stack Júnior', 'Cofundador da RecepciontAI', 'React • Node.js • TypeScript'],
      welcome: 'Bem-vindo ao meu portfólio.',
      viewProjects: 'Ver projetos',
      about: 'Sobre'
    },
    about: { title: 'Sobre mim', body: 'Desenvolvedor Full Stack Júnior de Franca/SP, estudante de Ciência da Computação na Uni-FACEF (2024-2027). Cofundador e desenvolvedor full-stack da RecepciontAI, SaaS de recepcionista por WhatsApp com IA em produção com clientes reais (React, Node.js, TypeScript, n8n, PostgreSQL, Supabase). Antes, estágio FullStack na VISCOM com Vue.js/Vuetify. Construo com React, Vue, Node.js e automação com IA, e busco uma vaga júnior remota.' },
    skills: { title: 'Skills', searchPlaceholder: 'Pesquisar skills...', noData: 'Nenhuma skill encontrada.', categories: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', design: 'Design' } },
    projects: { title: 'Projetos', noProjects: 'Sem projetos ainda.', openProject: 'Abrir projeto', copyLink: 'Copiar link', copySuccess: 'Link copiado para a área de transferência', copyFail: 'Não foi possível copiar o link', descriptionNotProvided: 'Descrição não fornecida.' },
    footer: { github: 'GitHub', linkedin: 'LinkedIn' },
    common: { close: 'Fechar' }
  },
  es: {
    nav: { home: 'Inicio', about: 'Acerca', skills: 'Habilidades', projects: 'Proyectos' },
    home: {
      greeting: 'Hola — soy Ítalo Taveira',
      roles: ['Desarrollador Full Stack Junior', 'Cofundador de RecepciontAI', 'React • Node.js • TypeScript'],
      welcome: 'Bienvenido a mi portafolio.',
      viewProjects: 'Ver proyectos',
      about: 'Acerca'
    },
    about: { title: 'Sobre mí', body: 'Desarrollador Full Stack Junior de Franca, Brasil, estudiante de Ciencia de la Computación en Uni-FACEF (2024-2027). Cofundador y desarrollador full-stack de RecepciontAI, SaaS de recepcionista por WhatsApp con IA en producción con clientes reales (React, Node.js, TypeScript, n8n, PostgreSQL, Supabase). Antes, pasantía FullStack en VISCOM con Vue.js/Vuetify. Busco un puesto junior remoto.' },
    skills: { title: 'Habilidades', searchPlaceholder: 'Buscar skills...', noData: 'Sin resultados.', categories: { frontend: 'Frontend', backend: 'Backend', devops: 'DevOps', design: 'Diseño' } },
    projects: { title: 'Proyectos', noProjects: 'Sin proyectos todavía.', openProject: 'Abrir proyecto', copyLink: 'Copiar enlace', copySuccess: 'Enlace copiado al portapapeles', copyFail: 'No se pudo copiar el enlace', descriptionNotProvided: 'Descripción no proporcionada.' },
    footer: { github: 'GitHub', linkedin: 'LinkedIn' },
    common: { close: 'Cerrar' }
  }
}

const LanguageContext = createContext()

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const raw = localStorage.getItem('lang')
      return raw || 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang])

  const t = (path) => {
    const parts = path.split('.')
    let node = translations[lang]
    for (const p of parts) {
      if (!node) return path
      node = node[p]
    }
    return typeof node === 'string' ? node : node
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useTranslation = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider')
  return { t: ctx.t, lang: ctx.lang, setLang: ctx.setLang }
}

export default translations
