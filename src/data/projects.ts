export type PastelTone = "sage" | "butter" | "lavender" | "peach" | "sky";

export interface Project {
  id: string;
  title: string;
  kind: "Herramienta" | "Juego" | "Web" | "Experimento";
  year: string;
  tone: PastelTone;
  featured?: boolean;
  description: string;
  personalNote: string;
  builtWith: string;
  githubUrl: string;
  demoUrl?: string;
}

export const featuredProject: Project = {
  id: "track-cli",
  title: "TrackCLI",
  kind: "Herramienta",
  year: "2026",
  tone: "sage",
  featured: true,
  description:
    "Herramienta de línea de comandos para descargar música; solo necesitas saber su nombre, su enlace en YouTube o traer tu playlist desde Spotify o Apple Music.",
  personalNote:
    "Necesitaba descargar música de manera rápida para poder reproducir en mi carro; quería una herramienta eficiente y que evitara videoclips, no encontré ninguna.",
  builtWith: "Desarrollado con Node.js",
  githubUrl: "https://github.com/01-Menjivar/TrackCLI"
};

export const projects: Project[] = [
  {
    id: "memory-pokemon",
    title: "Memory Pokémon Game",
    kind: "Juego",
    year: "2024",
    tone: "butter",
    description:
      "Juego web de memoria donde volteas cartas y emparejas Pokémon usando datos en vivo de la PokeAPI, con puntaje por partida.",
    personalNote:
      "Lo hice para practicar manejo de estado en React, consumo de APIs y animaciones con CSS puro sin meter librerías externas.",
    builtWith: "Desarrollado con React",
    githubUrl: "https://github.com/01-Menjivar/MemoryPokemonGame",
    demoUrl: "https://memory-pokemon-game.vercel.app/"
  }
];

export interface ExperienceRole {
  title: string;
  employmentType: string;
  period: string;
  duration: string;
  current?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  monogram: string;
  tone: PastelTone;
  totalDuration?: string;
  modality: "Híbrido" | "Presencial" | "Remoto";
  roles: ExperienceRole[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "diimo-technologies",
    company: "DiiMO Technologies",
    monogram: "DM",
    tone: "sage",
    totalDuration: "8 meses",
    modality: "Híbrido",
    roles: [
      {
        title: "Coordinador de proyectos",
        employmentType: "Jornada parcial",
        period: "may. de 2026 - actualidad",
        duration: "7 meses",
        current: true
      },
      {
        title: "Diseñador de experiencias de usuario",
        employmentType: "Contrato de formación",
        period: "abr. de 2026 - jul. de 2026",
        duration: "4 meses"
      }
    ]
  },
  {
    id: "chivo-wallet",
    company: "Chivo Wallet",
    monogram: "CW",
    tone: "lavender",
    modality: "Presencial",
    roles: [
      {
        title: "Soporte técnico y Desarrollo Web",
        employmentType: "Contrato de prácticas",
        period: "ene. de 2025 - mar. de 2025",
        duration: "3 meses"
      }
    ]
  },
  {
    id: "crai-uca",
    company: "Centro de Recursos para el Aprendizaje y la Investigación P. Florentino Idoate, S.J.",
    monogram: "UCA",
    tone: "butter",
    modality: "Presencial",
    roles: [
      {
        title: "Asistente de Soporte TI",
        employmentType: "Contrato de prácticas",
        period: "ene. de 2024 - jun. de 2024",
        duration: "6 meses"
      }
    ]
  }
];

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  tone: PastelTone;
  illustration: "fullstack" | "typescript" | "cicd" | "nextjs" | "uiux";
  url?: string;
  summary: string;
}

export const certifications: Certification[] = [
  {
    title: "Full Stack Open: Core Certification",
    issuer: "University of Helsinki",
    year: "2024",
    tone: "lavender",
    illustration: "fullstack",
    url: "https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/dad1f58321e5b087cfbf6c910a2876e1",
    summary:
      "Desarrollo moderno con React, Redux, Node.js, Express, bases de datos relacionales y no relacionales, autenticación y testing."
  },
  {
    title: "Full Stack Open: TypeScript",
    issuer: "University of Helsinki",
    year: "2026",
    tone: "butter",
    illustration: "typescript",
    url: "https://courses.mooc.fi/certificates/validate/aat45bndnj3yzs9",
    summary:
      "Sistema de tipos de TypeScript, tipado en cliente y servidor, y APIs seguras."
  },
  {
    title: "Full Stack Open: CI / CD",
    issuer: "University of Helsinki",
    year: "2026",
    tone: "sage",
    illustration: "cicd",
    url: "https://courses.mooc.fi/certificates/validate/6st9gv49k6dnxjh",
    summary:
      "Pipelines de integración y despliegue continuo con GitHub Actions, testing automatizado y estrategias de release."
  },
  {
    title: "Full Stack Open: Next.js",
    issuer: "University of Helsinki",
    year: "2026",
    tone: "sky",
    illustration: "nextjs",
    url: "https://courses.mooc.fi/certificates/validate/7jr7jtgvq4jcrcb",
    summary:
      "Arquitectura moderna en Next.js con App Router, Server Components, renderizado híbrido, rutas dinámicas y optimización web."
  },
  {
    title: "Fundamentos de Diseño de Interfaces UI y UX",
    issuer: "INSAFORP",
    year: "2023",
    tone: "peach",
    illustration: "uiux",
    summary:
      "Principios de arquitectura de información, usabilidad, prototipado y diseño centrado en el usuario."
  }
];

export interface TechPillar {
  label: string;
  subtitle: string;
  tone: PastelTone;
  items: string[];
}

export const techPillars: TechPillar[] = [
  {
    label: "Frontend e interfaces",
    subtitle: "Interfaces web y móviles, componentes y estilos",
    tone: "butter",
    items: ["TypeScript", "React", "Next.js", "Astro", "Tailwind CSS", "React Native", "JavaScript", "CSS3"]
  },
  {
    label: "Backend, motores y datos",
    subtitle: "APIs, bases de datos y lógica de servidor",
    tone: "lavender",
    items: ["Node.js", "C#", "Spring Boot", "PostgreSQL", "Supabase", "MongoDB", "Python"]
  },
  {
    label: "Herramientas y entorno",
    subtitle: "Control de versiones, contenedores, CI/CD y testing",
    tone: "sage",
    items: ["Git", "Docker", "GitHub Actions", "Cypress"]
  }
];
