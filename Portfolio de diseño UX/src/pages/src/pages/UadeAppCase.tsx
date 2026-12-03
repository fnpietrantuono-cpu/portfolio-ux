import { useEffect, useState } from "react";
import { Link } from "react-router";
import { content, type Language } from "../App";
import "../styles/uade.css";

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

const caseCopy = {
  ES: {
    back: "← Volver a trabajos",
    category: "PRODUCT DESIGN - APP MOBILE | UADE",
    title: "App docentes",
    intro:
      "Aplicación móvil de gestión académica pensada para facilitar el seguimiento y las tareas cotidianas de los docentes de UADE desde el celular.",
    projectTitle: ["Empecemos", "Cómo fue el proyecto"],
    meta: [
      ["MI ROL:", "Diseñadora UX/UI"],
      [
        "CONTEXTO",
        "Trabajo en equipo híbrido con diseñadores y desarrolladores para resolver necesidades de gestión académica docente.",
      ],
      [
        "OBJETIVO:",
        "Centralizar información y acciones frecuentes en una interfaz mobile clara, rápida y fácil de consultar entre clases.",
      ],
    ],
    highlightsTitle: ["Aportes clave", "Enfoque de diseño"],
    highlights: [
      "Organización de flujos y vistas pensadas para el uso diario del cuerpo docente en movilidad.",
      "Apoyo en investigación con usuarios, pruebas de usabilidad y análisis de comportamiento con herramientas de analítica.",
      "Cuidado de la jerarquía visual, la consistencia de componentes y la claridad en cada pantalla.",
    ],
    nextCaseLabel: "Siguiente caso:",
    nextCaseTitle: "Almundo app →",
  },
  EN: {
    back: "← Back to work",
    category: "PRODUCT DESIGN - MOBILE APP | UADE",
    title: "Faculty app",
    intro:
      "A mobile academic management app designed to simplify daily tracking and routine tasks for UADE faculty on the go.",
    projectTitle: ["Let's start", "How the project unfolded"],
    meta: [
      ["MY ROLE:", "UX/UI Designer"],
      [
        "CONTEXT",
        "Collaborative hybrid team work with designers and developers to address academic management needs for faculty.",
      ],
      [
        "GOAL:",
        "Bring key information and frequent actions together in a clear, fast mobile interface suited to busy class schedules.",
      ],
    ],
    highlightsTitle: ["Key contributions", "Design approach"],
    highlights: [
      "Flows and screens structured around everyday mobile tasks for teaching staff.",
      "Supported user research, usability testing, and behavioral insights using analytics tools.",
      "Strong focus on visual hierarchy, component consistency, and scannable layouts.",
    ],
    nextCaseLabel: "Next case:",
    nextCaseTitle: "Almundo app →",
  },
} as const;

export default function UadeAppCase() {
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
          <img src="/assets/29dff.png" alt="Vista del caso App docentes de UADE" />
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
          <UadeTitle first={copy.highlightsTitle[0]} second={copy.highlightsTitle[1]} />
          <ul className="uade-bullet-list">
            {copy.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
