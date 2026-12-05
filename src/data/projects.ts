export type ProjectSection = {
  title: string;
  text: string;
};

export type ProjectContent = {
  heroTitle: {
    en: string;
    it: string;
  };
  heroSubtitle: {
    en: string;
    it: string;
  };
  sections?: {
    en: ProjectSection[];
    it: ProjectSection[];
  };
  cta?: {
    label: {
      en: string;
      it: string;
    };
    href: string;
  };
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  tags: string[];
  type: string;
  skills: string[];
  scale: string;
  startDate: string;
  endDate?: string;
  dateLabel: {
    en: string;
    it: string;
  };
  status?: "wip" | "ready";
  coverImage?: string;
  content: ProjectContent;
};

export const projects: Project[] = [
  {
    id: "omnia",
    title: "Project Omnia — KD3335 Community",
    slug: "project-omnia",
    description:
      "Created and scaled the largest Italian community around KD3335, managing a distributed team and international collaborations.",
    tags: ["Community", "Leadership", "International"],
    type: "Leadership & Communities",
    skills: ["Leadership", "Communication", "Strategy", "Community Building"],
    scale: "Large",
    startDate: "2021-01-01",
    endDate: "2023-12-31",
    dateLabel: {
      en: "2021–2023",
      it: "2021–2023"
    },
    status: "ready",
    coverImage: "/images/project-omnia-kd3335.png",
    content: {
      heroTitle: {
        en: "Project Omnia — KD3335 Community",
        it: "Project Omnia — KD3335 Community"
      },
      heroSubtitle: {
        en: "International community leadership in a distributed gaming ecosystem.",
        it: "Leadership di community internazionale in un ecosistema di gioco distribuito."
      },
      sections: {
        it: [
          {
            title: "Overview",
            text:
              "Project Omnia è stata una community internazionale costruita attorno al videogioco Rise of Kingdoms e sviluppata principalmente durante il periodo del Covid-19. Il progetto ha raggiunto il suo picco sul server KD3335, dove si è evoluto da un gruppo informale a una struttura organizzata con circa 500 membri attivi provenienti da Italia, Corea del Sud, Canada, Australia, Germania, Vietnam e altre regioni del mondo. Nel tempo, quella che era una semplice community di gioco ha assunto caratteristiche sempre più vicine a un ecosistema organizzativo distribuito, con dinamiche interne, ruoli e processi che andavano oltre la dimensione ludica."
          },
          {
            title: "Role & Leadership",
            text:
              "All’interno di Project Omnia ho ricoperto il ruolo di principale figura di coordinamento, con responsabilità assimilabili a quelle di un general manager in un contesto digitale distribuito. Ero il punto di riferimento operativo e strategico del progetto, occupandomi della gestione del reclutamento, del coordinamento interno del team, della risoluzione dei conflitti, della comunicazione con altri gruppi e giocatori e della rappresentanza pubblica della community. Il mio ruolo richiedeva un continuo bilanciamento tra attività operative quotidiane e decisioni strategiche, con un coinvolgimento diretto in molteplici aree del progetto."
          },
          {
            title: "Team Structure & Operations",
            text:
              "Il progetto era sostenuto da un team interno di circa 20 persone con ruoli differenziati e complementari, organizzato in modo simile a una micro-struttura aziendale decentralizzata. Le attività includevano moderazione e governance della community, processi di recruitment e onboarding, coordinamento strategico delle attività in-game, gestione della comunicazione esterna e supporto tecnico e organizzativo attraverso strumenti digitali, incluso lo sviluppo e la gestione di una piattaforma web dedicata."
          },
          {
            title: "Scale & Impact",
            text:
              "Nel suo momento di massima espansione, Project Omnia ha coinvolto circa 500 utenti attivi operando in un contesto altamente competitivo e internazionale. L’ecosistema generato attorno al progetto includeva una significativa attività economica interna al gioco, con risorse complessive mobilitate dai partecipanti che superavano i 100.000 euro nei primi mesi di piena attività."
          },
          {
            title: "Reflection",
            text:
              "Project Omnia rappresenta la mia prima esperienza concreta di leadership in un sistema digitale complesso. Tra i 17 e i 19 anni ho sviluppato competenze pratiche nella gestione di comunità internazionali, coordinamento di team distribuiti, comunicazione strategica e mediazione dei conflitti."
          }
        ],
        en: [
          {
            title: "Overview",
            text:
              "Project Omnia was an international community built around the videogame Rise of Kingdoms and developed primarily during the Covid-19 period. The project reached its peak on server KD3335, where it evolved from an informal group into an organized structure with around 500 active members from Italy, South Korea, Canada, Australia, Germany, Vietnam, and other regions worldwide. Over time, what began as a simple gaming community took on characteristics closer to a distributed organizational ecosystem, with internal dynamics, roles, and processes that went beyond play."
          },
          {
            title: "Role & Leadership",
            text:
              "Within Project Omnia I held the main coordination role, with responsibilities comparable to those of a general manager in a distributed digital context. I served as the operational and strategic reference point for the project, managing recruitment, internal team coordination, conflict resolution, communication with other groups and players, and the public representation of the community. The role required a continuous balance between daily operational activities and strategic decision-making, with direct involvement across multiple areas of the project."
          },
          {
            title: "Team Structure & Operations",
            text:
              "The project was supported by an internal team of around 20 people with differentiated and complementary roles, organized similarly to a decentralized micro-company structure. Activities included community moderation and governance, recruitment and onboarding processes, strategic coordination of in-game activities, external communication management, and technical and organizational support through digital tools, including the development and management of a dedicated web platform."
          },
          {
            title: "Scale & Impact",
            text:
              "At its peak, Project Omnia involved about 500 active users operating in a highly competitive and international context. The ecosystem generated around the project included significant in-game economic activity, with total resources mobilized by participants exceeding €100,000 in the first months of full activity."
          },
          {
            title: "Reflection",
            text:
              "Project Omnia represents my first concrete leadership experience in a complex digital system. Between the ages of 17 and 19 I developed practical skills in managing international communities, coordinating distributed teams, strategic communication, and conflict mediation."
          }
        ]
      }
    }
  },
  {
    id: "communication-space",
    title: "Communication Space — Personal Platform & Digital Hub",
    slug: "communication-space",
    description:
      "Designed and developed a personal digital platform to showcase projects, research, and services.",
    tags: ["Web", "Personal Branding", "Design"],
    type: "Projects",
    skills: ["Development", "Communication", "Strategy"],
    scale: "Small",
    startDate: "2026-04-01",
    dateLabel: {
      en: "April 2026",
      it: "Aprile 2026"
    },
    status: "wip",
    coverImage: "/images/portfolio-placeholder.svg",
    content: {
      heroTitle: {
        en: "Communication Space",
        it: "Communication Space"
      },
      heroSubtitle: {
        en: "Work in progress.",
        it: "Work in progress."
      }
    }
  },
  {
    id: "cost-of-making-it",
    title: "The Cost of Making It — Interactive Narrative Experience",
    slug: "cost-of-making-it",
    description:
      "Developing an interactive storytelling experience exploring ambition, trade-offs, and creative careers.",
    tags: ["Storytelling", "Game Design", "Creative"],
    type: "Creative",
    skills: ["Communication", "Strategy", "Development"],
    scale: "Medium",
    startDate: "2026-05-01",
    dateLabel: {
      en: "May 2026",
      it: "Maggio 2026"
    },
    status: "wip",
    coverImage: "/images/portfolio-placeholder.svg",
    content: {
      heroTitle: {
        en: "The Cost of Making It",
        it: "The Cost of Making It"
      },
      heroSubtitle: {
        en: "Work in progress.",
        it: "Work in progress."
      }
    }
  }
];
