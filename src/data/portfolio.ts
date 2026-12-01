export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
}

export const portfolio = {
  name: "Rafael Rivas Garcia",
  shortName: "Rafael Rivas",
  wordmark: "Rafael Rivas",
  brandInitials: "RR",
  portrait: {
    src: "https://avatars.githubusercontent.com/u/178828761?v=4&s=800",
    alt: "Retrato de Rafael Rivas Garcia",
  },
  displayName: ["Rafael", "Rivas Garcia"],
  title: "Desenvolvimento de software e Dados/BI",
  introduction: "Sou estudante de Engenharia de Software na UCSAL e busco uma oportunidade de estágio em tecnologia. Quero aprender com a equipe e contribuir na prática.",
  about: [
    "Gosto de entender como as coisas funcionam, organizar ideias e aprender colocando a mão no código. Tenho interesse em desenvolvimento de software e em transformar dados em informações úteis.",
    "Estou construindo minha trajetória em tecnologia, com abertura para explorar diferentes áreas e desenvolver novas habilidades. Procuro um ambiente em que possa aprender, colaborar e evoluir junto com a equipe.",
  ],
  education: "Engenharia de Software",
  university: "Universidade Católica do Salvador",
  universityShort: "UCSAL",
  availability: "Em busca de estágio em tecnologia",
  resume: {
    src: "/documents/Curriculo_Rafael_Rivas_Garcia.pdf",
    filename: "Curriculo_Rafael_Rivas_Garcia.pdf",
  },
  // Preencha com uma URL HTTPS e um endereço de e-mail para mostrar os botões.
  links: {
    linkedin: "https://www.linkedin.com/in/rafaelrivas-link",
    github: "https://github.com/rafaelrivasg",
    email: "rafaelrivasgarciarrg@gmail.com",
  },
  // Ferramentas já utilizadas; não representam níveis de domínio.
  technologies: [
    { name: "Java", category: "Linguagens", icon: "/icons/java.svg" },
    { name: "Python", category: "Linguagens", icon: "/icons/python.svg" },
    { name: "JavaScript", category: "Linguagens", icon: "/icons/javascript.svg" },
    { name: "TypeScript", category: "Linguagens", icon: "/icons/typescript.svg" },
    { name: "Lua", category: "Linguagens", icon: "/icons/lua.svg" },
    { name: "HTML", category: "Interfaces web", icon: "/icons/html5.svg" },
    { name: "CSS", category: "Interfaces web", icon: "/icons/css3.svg" },
    { name: "React", category: "Interfaces web", icon: "/icons/react.svg" },
    { name: "Vite", category: "Interfaces web", icon: "/icons/vitejs.svg" },
    { name: "SQL", category: "Dados e bibliotecas", icon: "/icons/sql.svg" },
    { name: "PostgreSQL", category: "Dados e bibliotecas", icon: "/icons/postgresql.svg" },
    { name: "pandas", category: "Dados e bibliotecas", icon: "/icons/pandas.svg" },
    { name: "SQLAlchemy", category: "Dados e bibliotecas", icon: "/icons/sqlalchemy.svg" },
    { name: "scikit-learn", category: "Dados e bibliotecas", icon: "/icons/scikitlearn.svg" },
    { name: "Git", category: "Ambiente e versionamento", icon: "/icons/git.svg" },
    { name: "GitHub", category: "Ambiente e versionamento", icon: "/icons/github.svg" },
    { name: "Node.js", category: "Ambiente e versionamento", icon: "/icons/nodejs.svg" },
    { name: "npm", category: "Ambiente e versionamento", icon: "/icons/npm.svg" },
    { name: "Maven", category: "Ambiente e versionamento", icon: "/icons/maven.svg" },
    { name: "Jupyter Notebook", category: "Análise e banco de dados", icon: "/icons/jupyter.svg" },
    { name: "pgAdmin", category: "Análise e banco de dados", icon: "/icons/database-tool.svg" },
    { name: "FiveM", category: "Scripts e FiveM", icon: "/icons/terminal.svg" },
    { name: "Qbox", category: "Scripts e FiveM", icon: "/icons/box.svg" },
    { name: "ox_inventory", category: "Scripts e FiveM", icon: "/icons/inventory.svg" },
    { name: "ox_target", category: "Scripts e FiveM", icon: "/icons/target.svg" },
  ],
  // Adicione aqui seus projetos pessoais reais. Uma lista vazia oculta a seção e a navegação.
  projects: [] as Project[],
};

export type Portfolio = typeof portfolio;

export function webLink(value?: string): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function emailLink(value?: string): string | undefined {
  const email = value?.trim();
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? "mailto:" + email
    : undefined;
}
