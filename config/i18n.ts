export type Locale = "en" | "hu";

export const locales: Locale[] = ["en", "hu"];

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "hu";
}

export const translations = {

  // English translations
  en: {
    metadata: {
      title: "Dániel Nyíri • Portfolio",
      description: "Full-Stack Developer portfolio of Dániel Nyíri.",
    },
    loading: {
      eyebrow: "PORTFOLIO / INITIALIZING",
      title: "Loading portfolio",
      message: "Preparing the English version…",
      link: "Continue to English portfolio",
    },
    language: {
      label: "Change language",
      english: "English",
      hungarian: "Magyar",
    },
    nav: {
      status: "Active job seeker",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      links: {
        overview: "Overview",
        about: "About",
        projects: "Projects",
        docs: "Docs",
        contact: "Contact",
      },
    },
    quickActions: {
      github: { label: "Open GitHub", hint: "action" },
      linkedin: { label: "Open LinkedIn", hint: "action" },
      email: { label: "Write an email", hint: "action" },
    },
    search: {
      button: "Quick search",
      dialogLabel: "Quick search",
      placeholder: "Jump to a page or run an action…",
      noResults: "No results",
      pageHint: "page",
    },
    themeToggle: "Toggle color theme",
    hero: {
      name: "Dániel Nyíri",
      role: "Full-Stack Developer",
      description:
        "I build modern web and mobile applications, backends and CI/CD pipelines. My goal is clean code and a great user experience.",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      profileAlt: "Dániel Nyíri's profile photo",
      sector: "IT sector",
      id: "id",
      access: "access",
    },
    about: {
      title: "About",
      experience: "Experiences",
      education: "Educations",
      techStack: "Tech Stack",
      internRole: "Software Engineer Intern",
      internTasks: [
        "Developing modern web applications using Next.js and TypeScript.",
        "Fixing various issues and bugs.",
        "Refactoring existing components.",
      ],
      educationMsc: "Computer Science Engineer (MSc)",
      placeMSc: "University of Miskolc",
      educationBsc: "Computer Science Operational Engineer (BSc)",
      placeBSc: "University of Miskolc",
      stack: {
        languages: "Languages",
        frontend: "Frontend & Mobile",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools",
      },
    },
    projects: {
      title: "Projects",
      filterLabel: "Filter projects",
      filters: {
        All: "All",
        Web: "Web",
        Mobile: "Mobile",
        Backend: "Backend",
        DevOps: "DevOps",
        Engineer: "Engineering",
      },
      types: {
        Web: "Web",
        Mobile: "Mobile",
        Backend: "Backend",
        DevOps: "DevOps",
        Engineer: "Engineering",
      },
      project: "project",
      projects: "projects",
      noProjectFound: "No projects found.",
      active: "Active",
      documentation: "Documentation",
      github: "GitHub",
      screenshotAlt: "{name} screenshot",
      titles: {
        listify: "Listify",
        "cadcam-lathe-chuck": "4 Jaw Lathe Chuck"
      },
      descriptions: {
        listify: "Shopping list and finance tracker app with AI assistant.",
        "cadcam-lathe-chuck": "1:1 CAD-CAM model of a 4 jaw lathe chuck.",
      },
    },
    docs: {
      title: "Documents",
      filename: "filename",
      type: "type",
      size: "size",
      lastUpdate: "last update",
      names: {
        "cv-hun": "CV Hungarian version",
        "cv-eng": "CV English version",
      },
    },
    contact: {
      title: "Contact Me",
      message:
        "New project or collaboration? Send me a message, and I'll get back to you within a day.",
      copyEmail: "Copy email",
      form: {
        name: "name",
        email: "email",
        message: "message",
        send: "Send message",
      },
    },
    copy: {
      copied: "Copied",
      failed: "Unable to copy",
    },
    footer: "built from coffee and commits",
  },

  // Hungarian translations
  hu: {
    metadata: {
      title: "Nyíri Dániel • Portfólió",
      description: "Nyíri Dániel full-stack fejlesztői portfóliója.",
    },
    loading: {
      eyebrow: "PORTFÓLIÓ / BETÖLTÉS",
      title: "Portfólió betöltése",
      message: "A magyar verzió előkészítése…",
      link: "Folytatás a magyar portfólióval",
    },
    language: {
      label: "Nyelv választása",
      english: "English",
      hungarian: "Magyar",
    },
    nav: {
      status: "Aktív álláskereső",
      openMenu: "Menü megnyitása",
      closeMenu: "Menü bezárása",
      links: {
        overview: "Áttekintés",
        about: "Rólam",
        projects: "Projektek",
        docs: "Dokumentumok",
        contact: "Kapcsolat",
      },
    },
    quickActions: {
      github: { label: "GitHub megnyitása", hint: "művelet" },
      linkedin: { label: "LinkedIn megnyitása", hint: "művelet" },
      email: { label: "E-mail írása", hint: "művelet" },
    },
    search: {
      button: "Gyors keresés",
      dialogLabel: "Gyorskeresés",
      placeholder: "Ugrás egy szakaszra vagy művelet indítása…",
      noResults: "Nincs találat",
      pageHint: "oldal",
    },
    themeToggle: "Témaváltás",
    hero: {
      name: "Nyíri Dániel",
      role: "Full-stack fejlesztő",
      description:
        "Modern web- és mobilalkalmazásokat, backendeket és CI/CD pipeline-okat építek. A célom a tiszta kód és a kiváló felhasználói élmény.",
      viewProjects: "Projektek megnézése",
      contactMe: "Kapcsolat",
      profileAlt: "Nyíri Dániel profilképe",
      sector: "IT szektor",
      id: "id",
      access: "access",
    },
    about: {
      title: "Rólam",
      experience: "Tapasztalatok",
      education: "Tanulmányok",
      techStack: "Technológiai ismeretek",
      internRole: "Szoftverfejlesztő gyakornok",
      internTasks: [
        "Next.js és TypeScript alapú modern webalkalmazás fejlesztése.",
        "Különböző hibajegyek és bugok javítása.",
        "Meglévő komponensek refaktorálása.",
      ],
      educationMsc: "Mérnökinformatikus MSc",
      placeMSc: "Miskolci Egyetem",
      educationBsc: "Üzemmérnök-informatikus BSc",
      placeBSc: "Miskolci Egyetem",
      stack: {
        languages: "Nyelvek",
        frontend: "Frontend és mobil",
        backend: "Backend",
        databases: "Adatbázisok",
        tools: "Eszközök",
      },
    },
    projects: {
      title: "Projektek",
      filterLabel: "Projektek szűrése",
      filters: {
        All: "Mind",
        Web: "Web",
        Mobile: "Mobil",
        Backend: "Backend",
        DevOps: "DevOps",
        Engineer: "Mérnöki",
      },
      types: {
        Web: "Web",
        Mobile: "Mobil",
        Backend: "Backend",
        DevOps: "DevOps",
        Engineer: "Mérnöki",
      },
      project: "projekt",
      projects: "projekt",
      noProjectFound: "Nem található projekt.",
      active: "Aktív",
      documentation: "Dokumentáció",
      github: "GitHub",
      screenshotAlt: "{name} képernyőképe",
      titles: {
        listify: "Listify",
        "cadcam-lathe-chuck": "4 Pofás Esztergatokmány"
      },
      descriptions: {
        listify: "Bevásárlólista- és pénzügykövető alkalmazás AI-asszisztenssel.",
        "cadcam-lathe-chuck": "Egy négypofás esztergatokmány 1:1 méretarányú CAD-CAM modellje.",
      },
    },
    docs: {
      title: "Dokumentumok",
      filename: "fájlnév",
      type: "típus",
      size: "méret",
      lastUpdate: "frissítve",
      names: {
        "cv-hun": "Magyar nyelvű CV",
        "cv-eng": "Angol nyelvű CV",
      },
    },
    contact: {
      title: "Kapcsolat",
      message:
        "Új projekt vagy együttműködés? Írj nekem, és egy napon belül válaszolok.",
      copyEmail: "E-mail másolása",
      form: {
        name: "név",
        email: "e-mail",
        message: "üzenet",
        send: "Üzenet küldése",
      },
    },
    copy: {
      copied: "Másolva",
      failed: "A másolás nem sikerült",
    },
    footer: "kávéból és commitokból építve",
  },
};

export type Messages = (typeof translations)[Locale];
