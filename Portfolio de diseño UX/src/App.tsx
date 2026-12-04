import { type MouseEvent, useState } from "react";

export type Language = "ES" | "EN";

const projectImages = ["/assets/29dff.png", "/assets/ef924.png", "/assets/d774d.png"];
const projectRoutes = ["/app-docentes", "/almundo", "/asistente-ia"] as const;

const tools = [
  { name: "Figma", icon: "/assets/figma.svg" },
  { name: "Illustrator", icon: "/assets/illustrator.svg" },
  { name: "Photoshop", icon: "/assets/photoshop.svg" },
  { name: "Hotjar", icon: "/assets/hotjar.svg" },
  { name: "Microsoft Clarity", icon: "/assets/clarity.svg" },
  { name: "Trello", icon: "/assets/trello.svg" },
  { name: "Jira", icon: "/assets/jira.svg" },
  { name: "ChatGPT", icon: "/assets/chatgpt.svg" },
  { name: "Gemini", icon: "/assets/gemini.svg" },
  { name: "Lovable", icon: "/assets/lovable.svg" },
] as const;

export const content = {
  ES: {
    nav: {
      work: "Mis trabajos",
      specialties: "Mis especialidades",
      contact: "Contacto",
      label: "Navegación principal",
    },
    hero: {
      eyebrow: "Hola, soy Florencia Pietrantuono",
      title: "DISEÑADORA UX UI",
      subtitle: "& de producto",
      description:
        "Diseño sitios web, apps y productos digitales, apoyándome en investigación, métricas e inteligencia artificial.",
      cv: "Descargar mi CV",
      cvFile: "/assets/Florpietrantuono-cv-es.pdf",
      linkedin: "Ver mi LinkedIn",
    },
    workTitle: ["MIS TRABAJOS", "destacados"],
    projects: [
      {
        category: "PRODUCT DESIGN - APP MOBILE",
        title: "App docentes",
        description:
          "App móvil de gestión académica para simplificar el seguimiento y las tareas diarias del cuerpo docente de UADE.",
      },
      {
        category: "PRODUCT DESIGN - APP MOBILE",
        title: "Almundo app",
        description:
          "Diseño end-to-end de la aplicación móvil de viajes para explorar, comparar y reservar vuelos y hoteles.",
      },
      {
        category: "WEB DESIGN - IA",
        title: "Asistente IA",
        description:
          "Plataforma web con inteligencia artificial para agilizar la búsqueda bibliográfica y generar citas en normas APA 7.",
      },
    ],
    caseButton: "Ver caso",
    specialtiesTitle: ["¿EN QUÉ ÁREAS", "sumo valor?"],
    specialties: [
      {
        title: "UX Research & métricas",
        description:
          "Investigo el comportamiento de los usuarios mediante entrevistas, pruebas de usabilidad y analítica web con Hotjar, Clarity y Google Analytics.",
      },
      {
        title: "Sistemas de diseño",
        description:
          "Diseño flujos, arquitecturas de información, prototipos interactivos y sistemas de diseño escalables en Figma, cuidando la usabilidad y cada detalle visual.",
      },
      {
        title: "Product design",
        description:
          "Acompaño el diseño end-to-end de apps y plataformas web junto a equipos ágiles de producto y desarrollo, conectando las necesidades del usuario con los objetivos del negocio.",
      },
      {
        title: "IA aplicada al diseño",
        description:
          "Potencio el research, la ideación y el prototipado integrando herramientas de IA generativa en mi flujo de trabajo.",
      },
    ],
    contactTitle: ["¿TRABAJAMOS", "juntos?"],
    contact:
      "Estoy abierta a nuevas oportunidades laborales donde pueda aportar mi mirada integral en diseño de producto e investigación con usuarios. Me motiva crear interfaces intuitivas, escalables y bien pensadas, acompañando todo el proceso desde el descubrimiento hasta la implementación del mismo.",
    emailButton: "Escribime por email",
    linkedinButton: "Escribime por LinkedIn",
  },
  EN: {
    nav: {
      work: "My work",
      specialties: "My expertise",
      contact: "Contact",
      label: "Main navigation",
    },
   <div className="hero-inner page-width" id="inicio">
          <div className="hero-copy">
            <p className="hero-eyebrow">{copy.hero.eyebrow}</p>

            <div className="hero-heading">
              <h1 className="hero-title">{copy.hero.title}</h1>
              <p className="hero-subtitle">{copy.hero.subtitle}</p>
            </div>

            <p className="hero-description">{copy.hero.description}</p>

            <div className="hero-actions">
              <a className="button button-primary" href={copy.hero.cvFile} download>
                {copy.hero.cv} <Arrow dark />
              </a>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/florenciapietrantuono/"
                target="_blank"
                rel="noreferrer"
              >
                {copy.hero.linkedin} <Arrow />
              </a>
            </div>
          </div>

          <img className="profile" src="/assets/6d17e.png" alt="Florencia Pietrantuono" />
        </div>
      </section>
    workTitle: ["MY FEATURED", "work"],
    projects: [
      {
        category: "PRODUCT DESIGN - MOBILE APP",
        title: "Faculty app",
        description:
          "A mobile academic management app that simplifies tracking and daily tasks for UADE faculty.",
      },
      {
        category: "PRODUCT DESIGN - MOBILE APP",
        title: "Almundo app",
        description:
          "End-to-end design of a mobile travel app for exploring, comparing, and booking flights and hotels.",
      },
      {
        category: "WEB DESIGN - AI",
        title: "AI Assistant",
        description:
          "An AI-powered web platform that streamlines bibliographic searches and generates APA 7 citations.",
      },
    ],
    caseButton: "View case",
    specialtiesTitle: ["WHERE DO I", "add value?"],
    specialties: [
      {
        title: "UX Research & metrics",
        description:
          "I study user behavior through interviews, usability testing, and web analytics with Hotjar, Clarity, and Google Analytics.",
      },
      {
        title: "Design systems",
        description:
          "I design flows, information architectures, interactive prototypes, and scalable design systems in Figma, with close attention to usability and visual detail.",
      },
      {
        title: "Product design",
        description:
          "I support the end-to-end design of apps and web platforms with agile product and development teams, connecting user needs with business goals.",
      },
      {
        title: "AI applied to design",
        description:
          "I enhance research, ideation, and prototyping by integrating generative AI tools into my workflow.",
      },
    ],
    contactTitle: ["LET'S WORK", "together?"],
    contact:
      "I'm open to new professional opportunities where I can contribute my holistic approach to product design and user research. I'm driven to create intuitive, scalable, thoughtful interfaces and support the entire process, from discovery through implementation.",
    emailButton: "Email me",
    linkedinButton: "Message me on LinkedIn",
  },
} as const;

export function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <span aria-hidden="true" className={`arrow ${dark ? "arrow-dark" : ""}`}>
      →
    </span>
  );
}

export function SectionTitle({ first, second }: { first: string; second: string }) {
  return (
    <h2 className="section-title">
      <span>{first}</span>
      <em>{second}</em>
    </h2>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("ES");
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = content[language];

  const selectLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    setLanguageMenuOpen(false);
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main>
      <section className="hero">
        <header className="site-header page-width">
          <a className="brand" href="#inicio" onClick={handleBrandClick}>
            Florencia Pietrantuono
          </a>
          <nav aria-label={copy.nav.label}>
            <a href="#trabajos">{copy.nav.work}</a>
            <a href="#especialidades">{copy.nav.specialties}</a>
            <a href="#contacto">{copy.nav.contact}</a>
            <div className="language-picker">
              <button
                className="language"
                type="button"
                aria-label={language === "ES" ? "Seleccionar idioma" : "Select language"}
                aria-expanded={languageMenuOpen}
                aria-haspopup="menu"
                onClick={() => setLanguageMenuOpen((open) => !open)}
              >
                {language} <span aria-hidden="true">▾</span>
              </button>
              {languageMenuOpen && (
                <div className="language-menu" role="menu">
                  <button type="button" role="menuitem" onClick={() => selectLanguage("ES")}>
                    Español (ES)
                  </button>
                  <button type="button" role="menuitem" onClick={() => selectLanguage("EN")}>
                    English (EN)
                  </button>
                </div>
              )}
            </div>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={language === "ES" ? "Abrir menú" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
            {mobileMenuOpen && (
              <div className="mobile-nav-panel">
                <a href="#trabajos" onClick={() => setMobileMenuOpen(false)}>
                  {copy.nav.work}
                </a>
                <a href="#especialidades" onClick={() => setMobileMenuOpen(false)}>
                  {copy.nav.specialties}
                </a>
                <a href="#contacto" onClick={() => setMobileMenuOpen(false)}>
                  {copy.nav.contact}
                </a>
              </div>
            )}
          </nav>
        </header>

        <div className="hero-inner page-width" id="inicio">
          <div
            className="hero-copy"
            style={{
              width: "fit-content",
              maxWidth: "100%",
              fontFamily: "'Schibsted Grotesk', sans-serif",
            }}
          >
            <p
              className="hero-eyebrow"
              style={{
                fontSize: "18px",
                fontWeight: 400,
                color: "#FFFFFF",
                textAlign: "left",
                letterSpacing: "normal",
                wordSpacing: "normal",
                margin: 0,
                transform: "translateY(-16px)",
              }}
            >
              {copy.hero.eyebrow}
            </p>
            <div
              style={{
                width: "64px",
                height: "2px",
                backgroundColor: "#FFFFFF",
                margin: "14px 0 20px auto",
              }}
            />
            <h1
              className="hero-title"
              style={{
                fontSize: "38px",
                fontWeight: 700,
                lineHeight: 1.05,
                color: "#FFFFFF",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              {copy.hero.title}
            </h1>
            <p
              className="hero-subtitle"
              style={{
                fontSize: "36px",
                fontStyle: "italic",
                fontWeight: 400,
                lineHeight: 1.1,
                color: "#C084FC",
                textAlign: "right",
                margin: "4px 0 36px 0",
              }}
            >
              {copy.hero.subtitle}
            </p>
            <div
              className="hero-actions"
              style={{
                display: "flex",
                width: "100%",
                gap: "16px",
                justifyContent: "flex-end",
              }}
            >
              <a className="button button-primary" href={copy.hero.cvFile} download>
                {copy.hero.cv} <Arrow dark />
              </a>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/florenciapietrantuono/"
                target="_blank"
                rel="noreferrer"
              >
                {copy.hero.linkedin} <Arrow />
              </a>
            </div>
          </div>
          <img className="profile" src="/assets/6d17e.png" alt="Florencia Pietrantuono" />
        </div>
      </section>

      <section
        className="tools-marquee-section"
        aria-label={language === "ES" ? "Herramientas" : "Tools"}
      >
        <div className="tools-marquee">
          <div className="tools-track">
            {[...tools, ...tools].map((tool, index) => (
              <div className="tool-pill" key={`${tool.name}-${index}`}>
                <img src={tool.icon} alt="" aria-hidden="true" />
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="work-section" id="trabajos">
        <div className="page-width">
          <SectionTitle first={copy.workTitle[0]} second={copy.workTitle[1]} />
          <div className="project-grid">
            {copy.projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-image">
                  <img src={projectImages[index]} alt="" />
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <a className="case-link" href={projectRoutes[index]}>
                  {copy.caseButton} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specialties-section" id="especialidades">
        <div className="page-width">
          <SectionTitle first={copy.specialtiesTitle[0]} second={copy.specialtiesTitle[1]} />
          <div className="specialties-list">
            {copy.specialties.map((item, index) => (
              <article className="specialty" key={item.title}>
                <div className="specialty-name">
                  <span>{String(index + 1).padStart(2, "0")} .</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-inner page-width">
          <SectionTitle first={copy.contactTitle[0]} second={copy.contactTitle[1]} />
          <div className="contact-copy">
            <p>{copy.contact}</p>
            <div className="button-row">
              <a className="button button-primary" href="mailto:fnpietrantuono@gmail.com">
                {copy.emailButton} <Arrow dark />
              </a>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/florenciapietrantuono/"
                target="_blank"
                rel="noreferrer"
              >
                {copy.linkedinButton} <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
