import { useEffect, useState } from "react";
import { Link } from "react-router";
import { content, type Language } from "../App";
import "../styles/uade.css";

const asset = (name: string) => `/assets/uade/${name}`;

const caseCopy = {
  ES: {
    back: "← Volver a trabajos",
    category: "WEB DESIGN - IA | UADE BIBLIOTECA",
    title: "Asistente IA",
    intro:
      "Plataforma web de apoyo académico con inteligencia artificial para consultar el catálogo de la Biblioteca UADE, copiar citas en formato APA 7 y derivar búsquedas a ChatGPT.",
    projectTitle: ["Empecemos", "Cómo fue el proyecto"],
    meta: [
      ["MI ROL:", "Diseñadora UI"],
      [
        "QUÉ HICIMOS",
        "Generar una plataforma online que permite copiar citas de la Biblioteca o con integración de ChatGPT.",
      ],
      [
        "OBJETIVO:",
        "Crear una interfaz limpia y minimalista que tenga buena jerarquía de la información y permita una rápida visualización de los elementos.",
      ],
      [
        "INTEGRACIÓN CON CHATGPT",
        "Crear accesos directos desde la plataforma hacia un asistente con IA que guía en la búsqueda de bibliografía alternativa y genera citas en formato APA 7.",
      ],
    ],
    problemsTitle: ["Punto de partida", "Problemas que abordé"],
    problems: [
      "Armar citas bajo normas APA es complejo y técnico; cualquier error de formato o puntuación resta puntos en la entrega.",
      "El alumno debía alternar entre su documento, los libros y las guías de estilo para verificar detalles técnicos, interrumpiendo su redacción.",
      "Sin filtros por fecha, idioma o formato impreso o digital, costaba identificar bibliografía actualizada y según la modalidad.",
      "Al investigar en sitios separados, resultaba difícil guardar y organizar las fuentes para reutilizarlas a lo largo del cuatrimestre.",
    ],
    solutionsTitle: ["Experiencia asistida", "Soluciones planteadas"],
    solutions: [
      "Cada tarjeta incluye un botón de copiado rápido que entrega la cita ya formateada bajo las normas APA 7, evitando errores técnicos y ahorrando tiempo.",
      "Una jerarquía visual clara prioriza el título, el autor y el año en cada card, permitiendo escanear y validar los resultados de un vistazo.",
      "El metabuscador incorpora filtros por modalidad de carrera, antigüedad, idioma y formato (impreso o digital) para encontrar bibliografía pertinente al instante.",
      "Una sección de favoritos permite guardar y centralizar las fuentes clave desde cualquier tarjeta para reutilizarlas a lo largo del cuatrimestre.",
    ],
    flowTitle: ["Recorrido de búsqueda", "Flujo del metabuscador"],
    steps: [
      {
        title: "Búsqueda inicial",
        description:
          "El usuario inicia su búsqueda seleccionando la modalidad de carrera e ingresando la temática o materia a consultar.",
        image: "paso-1.png",
        alt: "Pantalla inicial del metabuscador de bibliografía con IA de UADE",
      },
      {
        title: "Resultados y acciones",
        description:
          "El usuario refina su búsqueda mediante filtros laterales (publicación, idioma y formato) y desde cada tarjeta puede copiar la cita en normas APA 7, guardarla en favoritos o derivar la consulta al asistente IA.",
        image: "paso-2.png",
        alt: "Resultados de búsqueda con filtros laterales y tarjetas con acciones APA 7, favoritos y asistente IA",
      },
      {
        title: "La vista ampliada",
        description:
          "Desde esta ventana emergente, el estudiante consulta los datos editoriales y la sinopsis del material, manteniendo acceso directo para copiar la cita APA, guardarlo en favoritos o consultar al asistente IA.",
        image: "paso-3.png",
        alt: "Ventana emergente con detalle del libro, sinopsis y acciones rápidas",
      },
      {
        title: "Personalización del sitio",
        description:
          "El usuario accede a un panel lateral de Favoritos donde centraliza, consulta y gestiona los libros guardados para reutilizarlos en sus entregas.",
        image: "paso-4.png",
        alt: "Panel lateral de favoritos con los libros guardados por el usuario",
      },
    ],
    chatgptTitle: ["Asistente conversacional", "Integración con ChatGPT"],
    chatgptPoints: [
      "Desde el momento cero, el usuario puede decidir no buscar las citas en el asistente bibliográfico y buscarlo directamente con inteligencia artificial.",
      "Analiza qué bibliografía del catálogo se adapta mejor a una materia o trabajo práctico mediante prompts prearmados.",
      "Sugiere cómo complementar libros físicos con recursos digitales según si la cursada es presencial u online.",
      "Adapta y entrega cualquier referencia bibliográfica en formato APA 7 directamente en la conversación.",
    ],
    nextCaseLabel: "Siguiente caso:",
    nextCaseTitle: "Almundo app →",
  },
  EN: {
    back: "← Back to work",
    category: "WEB DESIGN - AI | UADE LIBRARY",
    title: "AI Assistant",
    intro:
      "An AI-powered academic web platform to search the UADE Library catalog, copy APA 7 citations, and hand off queries to ChatGPT.",
    projectTitle: ["Let's start", "How the project unfolded"],
    meta: [
      ["MY ROLE:", "UI Designer"],
      [
        "WHAT WE BUILT",
        "An online platform that lets users copy citations from the Library or through ChatGPT integration.",
      ],
      [
        "GOAL:",
        "Create a clean, minimalist interface with strong information hierarchy and fast visual scanning.",
      ],
      [
        "CHATGPT INTEGRATION",
        "Direct entry points from the platform into an AI assistant that guides searches for alternative bibliography and generates APA 7 citations.",
      ],
    ],
    problemsTitle: ["Starting point", "Problems addressed"],
    problems: [
      "Formatting citations in APA style is technical and detailed; small formatting or punctuation errors can cost points on assignments.",
      "Students had to switch between their document, books, and style guides to verify details, interrupting their writing flow.",
      "Without filters for publication recency, language, or print/digital format, finding up-to-date bibliography by track was slow.",
      "Researching across separate tools made it hard to save and organize sources across the semester.",
    ],
    solutionsTitle: ["Assisted experience", "Solutions designed"],
    solutions: [
      "Each card includes a quick-copy button that provides a ready-to-use APA 7 citation, reducing formatting errors and saving time.",
      "Clear visual hierarchy highlights title, author, and year on every card so results can be scanned and validated at a glance.",
      "The metasearch includes filters by degree track, recency, language, and format (print or digital) to surface relevant sources right away.",
      "A Favorites section lets users save and centralize key sources from any card to reuse throughout the term.",
    ],
    flowTitle: ["Search journey", "Metasearch flow"],
    steps: [
      {
        title: "Initial search",
        description:
          "Users start their search by choosing the degree track and entering the topic or course to look up.",
        image: "paso-1.png",
        alt: "Initial screen of the UADE AI bibliography metasearch",
      },
      {
        title: "Results and actions",
        description:
          "Users refine results with side filters (publication, language, and format) and from each card can copy the APA 7 citation, save to favorites, or send the query to the AI assistant.",
        image: "paso-2.png",
        alt: "Search results with side filters and cards for APA 7 copy, favorites, and AI assistant",
      },
      {
        title: "Expanded view",
        description:
          "From this modal window, students review publishing details and the book synopsis while keeping quick access to copy the APA citation, save to favorites, or ask the AI assistant.",
        image: "paso-3.png",
        alt: "Modal dialog showing book metadata, synopsis, and quick actions",
      },
      {
        title: "Site personalization",
        description:
          "Users open a Favorites side drawer to centralize, review, and manage saved books for their coursework.",
        image: "paso-4.png",
        alt: "Favorites drawer listing saved books",
      },
    ],
    chatgptTitle: ["Conversational assistant", "ChatGPT integration"],
    chatgptPoints: [
      "From the very start, users can choose to go straight to AI instead of starting in the bibliographic search.",
      "Helps evaluate which catalog bibliography fits a course or assignment using ready-made prompts.",
      "Suggests how to combine print books with digital resources depending on whether the course is in-person or online.",
      "Formats and delivers bibliographic references in APA 7 directly inside the chat.",
    ],
    nextCaseLabel: "Next case:",
    nextCaseTitle: "Almundo app →",
  },
} as const;

function CaseHeader({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = content[language];

  const select = (next: Language) => {
    onLanguageChange(next);
    setOpen(false);
  };

  return (
    <header className="site-header page-width">
      <Link className="brand" to="/">
        Florencia Pietrantuono
      </Link>
      <nav aria-label={copy.nav.label}>
        <Link to="/#trabajos">{copy.nav.work}</Link>
        <Link to="/#especialidades">{copy.nav.specialties}</Link>
        <Link to="/#contacto">{copy.nav.contact}</Link>
        <div className="language-picker">
          <button
            className="language"
            type="button"
            aria-label={language === "ES" ? "Seleccionar idioma" : "Select language"}
            aria-expanded={open}
            aria-haspopup="menu"
            onClick={() => setOpen((value) => !value)}
          >
            {language} <span aria-hidden="true">▾</span>
          </button>
          {open && (
            <div className="language-menu" role="menu">
              <button type="button" role="menuitem" onClick={() => select("ES")}>
                Español (ES)
              </button>
              <button type="button" role="menuitem" onClick={() => select("EN")}>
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
          onClick={() => setMobileMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        {mobileMenuOpen && (
          <div className="mobile-nav-panel">
            <Link to="/#trabajos" onClick={() => setMobileMenuOpen(false)}>
              {copy.nav.work}
            </Link>
            <Link to="/#especialidades" onClick={() => setMobileMenuOpen(false)}>
              {copy.nav.specialties}
            </Link>
            <Link to="/#contacto" onClick={() => setMobileMenuOpen(false)}>
              {copy.nav.contact}
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

function UadeTitle({ first, second }: { first: string; second: string }) {
  return (
    <div className="uade-title-group">
      <span className="uade-eyebrow">
        <span className="uade-line" aria-hidden="true" />
        <em>{first}</em>
      </span>
      <h2 className="uade-heading">{second}</h2>
    </div>
  );
}

export default function AsistenteIaCase() {
  const [language, setLanguage] = useState<Language>("ES");
  const copy = caseCopy[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="uade-page">
      <CaseHeader language={language} onLanguageChange={setLanguage} />

      <section className="uade-hero uade-container">
        <Link className="uade-back" to="/#trabajos">
          {copy.back}
        </Link>
        <p className="uade-kicker">{copy.category}</p>
        <h1 className="uade-hero-title">{copy.title}</h1>
        <p className="uade-intro">{copy.intro}</p>
        <div className="uade-hero-frame">
          <img src={asset("hero.png")} alt="Metabuscador de bibliografía con IA de UADE" />
        </div>
      </section>

      <section className="uade-section uade-container">
        <div className="uade-two-col">
          <UadeTitle first={copy.projectTitle[0]} second={copy.projectTitle[1]} />
          <div className="uade-meta-list">
            {copy.meta.map(([label, text]) => (
              <div className="uade-meta-item" key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="uade-section uade-container">
        <div className="uade-two-col">
          <UadeTitle first={copy.problemsTitle[0]} second={copy.problemsTitle[1]} />
          <ul className="uade-bullet-list">
            {copy.problems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="uade-section uade-container">
        <div className="uade-two-col">
          <UadeTitle first={copy.solutionsTitle[0]} second={copy.solutionsTitle[1]} />
          <ul className="uade-bullet-list">
            {copy.solutions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="uade-section uade-container">
        <UadeTitle first={copy.flowTitle[0]} second={copy.flowTitle[1]} />
        <div className="uade-steps">
          {copy.steps.map((step, index) => {
            const imageFirstOnDesktop = index % 2 === 1;
            return (
              <article
                className={`uade-step ${imageFirstOnDesktop ? "uade-step--image-left" : "uade-step--text-left"}`}
                key={step.title}
              >
                <div className="uade-step-copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <div className="uade-step-media">
                  <img src={asset(step.image)} alt={step.alt} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="uade-section uade-container">
        <div className="uade-two-col">
          <UadeTitle first={copy.chatgptTitle[0]} second={copy.chatgptTitle[1]} />
          <ul className="uade-bullet-list">
            {copy.chatgptPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="uade-chatgpt-frame">
          <img src={asset("chatgpt.png")} alt="Asistente bibliográfico en ChatGPT para UADE" />
        </div>
      </section>

      <footer className="uade-footer uade-container">
        <div>
          <span>{copy.nextCaseLabel}</span>
          <Link to="/almundo">{copy.nextCaseTitle}</Link>
        </div>
        <Link to="/#trabajos">{copy.back}</Link>
      </footer>
    </main>
  );
}
