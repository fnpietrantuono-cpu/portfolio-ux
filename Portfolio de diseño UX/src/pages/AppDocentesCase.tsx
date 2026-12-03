import { useEffect, useState } from "react";
import { Link } from "react-router";
import { content, type Language } from "../App";
import "../styles/almundo.css";

const asset = (name: string) => encodeURI(`/assets/${name}`);

const caseCopy = {
  ES: {
    back: "← Volver a trabajos",
    category: "PRODUCT DESIGN | IOS & ANDROID",
    title: "App docentes UADE",
    intro:
      "Aplicación móvil de gestión académica para el cuerpo docente de UADE, diseñada para consultar cursos, agenda, asistencia, horas dictadas y novedades desde el celular.",
    projectTitle: ["Empecemos", "Cómo fue el proyecto"],
    facts: [
      ["Mi rol", "Product Designer"],
      [
        "El equipo",
        "Trabajo colaborativo en equipo ágil Scrum junto a diseñadores, desarrolladores y referentes académicos de UADE.",
      ],
      ["Categoría de la app", "Mobile App (iOS / Android)\nEducación / Gestión docente"],
    ],
    needTitle: "¿Cuál era la necesidad?",
    need: "Los docentes necesitaban resolver consultas rápidas sobre sus cursos, horarios, aulas, asistencia y avisos desde el teléfono sin depender siempre de la computadora entre clases.",
    researchTitle: ["1.ª etapa", "Research con docentes"],
    researchIntro:
      "Realizamos encuestas y entrevistas con docentes de distintas modalidades para detectar sus tareas más frecuentes en mobile y sus principales fricciones.",
    results: [
      ["80%", "Consultaba horarios, aulas y comisiones antes de entrar a clase"],
      ["75%", "Valoró recibir avisos rápidos sobre cambios de aula y novedades"],
      ["80%", "Destacó ver asistencia y horas dictadas desde el celular"],
    ],
    personasTitle: ["Conociendo al usuario", "Perfiles de docentes"],
    personas: [
      {
        name: "Docente titular / adjunto",
        role: "Sedes y turnos rotativos",
        bio: "Busca ver rápido sus materias, aula y asistencia.",
        image: "handsome-man-standing-street-holding-laptop 2.png",
      },
      {
        name: "Docente híbrido / online",
        role: "Cursada presencial y virtual",
        bio: "Prioriza agenda, horas dictadas y notificaciones al día.",
        image: "Mask group.png",
      },
    ],
    wireframesTitle: ["Arquitectura y estructura", "Wireframes y flujos principales"],
    wireframesIntro:
      "Definimos la navegación y jerarquía de pantallas priorizando los accesos cotidianos: inicio, agenda, notificaciones y detalle del curso.",
    wireframes: ["Moc_1 1.png", "moc3.png", "moc4.png", "moc5.png"],
    solutionsTitle: ["Diseño de interfaz", "Prototipos y pantallas finales"],
    blocks: [
      {
        title: "Home y resumen de cursos",
        description:
          "Pantalla principal con el resumen del día, agenda y acceso directo a los cursos activos con horarios y aulas.",
        images: ["Home 2.png", "miscursos2 2.png"],
      },
      {
        title: "Agenda semanal y control de horas",
        description:
          "Organización de clases y eventos por fecha junto al detalle de horas dictadas por materia y período.",
        images: ["Agenda 2.png", "mis_horas 2.png"],
      },
      {
        title: "Gestión de comisiones y asistencia",
        description:
          "Vista del curso con accesos clave, seguimiento de asistencia y avisos en un flujo simple y directo.",
        images: ["miscursos 4.png", "asistencia 2.png", "asistencia 3.png"],
      },
    ],
    nextCaseLabel: "Siguiente caso:",
    nextCaseTitle: "Almundo app →",
  },
  EN: {
    back: "← Back to work",
    category: "PRODUCT DESIGN | IOS & ANDROID",
    title: "UADE Faculty App",
    intro:
      "Mobile academic management app for UADE faculty, designed to check courses, schedule, attendance, teaching hours, and updates on mobile.",
    projectTitle: ["Let's start", "How the project unfolded"],
    facts: [
      ["My role", "Product Designer"],
      [
        "The team",
        "Collaborative Scrum agile squad working alongside designers, developers, and UADE academic stakeholders.",
      ],
      ["App category", "Mobile App (iOS / Android)\nEducation / Faculty Management"],
    ],
    needTitle: "What was the need?",
    need: "Faculty needed quick mobile access to courses, schedules, classrooms, attendance, and alerts without relying solely on desktop between classes.",
    researchTitle: ["1st stage", "Faculty research"],
    researchIntro:
      "We ran surveys and interviews with instructors across formats to identify top mobile tasks and key friction points.",
    results: [
      ["80%", "Checked schedules, classrooms, and sections before class"],
      ["75%", "Valued instant alerts on classroom changes and updates"],
      ["80%", "Highlighted tracking attendance and teaching hours on mobile"],
    ],
    personasTitle: ["Understanding users", "Faculty profiles"],
    personas: [
      {
        name: "Lead / Associate Professor",
        role: "Multiple campuses & shifts",
        bio: "Wants fast access to courses, classroom, and attendance.",
        image: "handsome-man-standing-street-holding-laptop 2.png",
      },
      {
        name: "Hybrid / Online Instructor",
        role: "In-person & virtual classes",
        bio: "Focuses on schedule, teaching hours, and timely alerts.",
        image: "Mask group.png",
      },
    ],
    wireframesTitle: ["Architecture & structure", "Wireframes and main flows"],
    wireframesIntro:
      "We shaped navigation and screen hierarchy around daily shortcuts: home, schedule, notifications, and course view.",
    wireframes: ["Moc_1 1.png", "moc3.png", "moc4.png", "moc5.png"],
    solutionsTitle: ["Interface design", "Prototypes and final screens"],
    blocks: [
      {
        title: "Home and course overview",
        description:
          "Main screen with daily overview, schedule, and direct access to active courses, times, and classrooms.",
        images: ["Home 2.png", "miscursos2 2.png"],
      },
      {
        title: "Weekly schedule and teaching hours",
        description:
          "Daily and event schedule alongside teaching hours broken down by course and period.",
        images: ["Agenda 2.png", "mis_horas 2.png"],
      },
      {
        title: "Course management and attendance",
        description:
          "Course detail with quick actions, attendance tracking, and updates in a clean mobile flow.",
        images: ["miscursos 4.png", "asistencia 2.png", "asistencia 3.png"],
      },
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

function CaseTitle({ first, second }: { first: string; second?: string }) {
  return (
    <div className="case-title-group">
      <span className="case-title-eyebrow">
        <span className="case-title-line" aria-hidden="true" />
        <em>{first}</em>
      </span>
      {second && <h2 className="case-title">{second}</h2>}
    </div>
  );
}

export default function AppDocentesCase() {
  const [language, setLanguage] = useState<Language>("ES");
  const copy = caseCopy[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="case-page">
      <CaseHeader language={language} onLanguageChange={setLanguage} />

      <section className="case-hero case-container">
        <div className="case-hero-copy">
          <Link className="case-back" to="/#trabajos">
            {copy.back}
          </Link>
          <p className="case-kicker">{copy.category}</p>
          <h1>{copy.title}</h1>
          <p className="case-intro">{copy.intro}</p>
        </div>
        <div className="case-hero-visual">
          <img
            className="case-composite case-composite-hero"
            src={asset("portada_2 2.png")}
            alt="App docentes UADE"
          />
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.projectTitle[0]} second={copy.projectTitle[1]} />
        <div className="case-facts">
          {copy.facts.map(([title, description]) => (
            <article key={title}>
              <span />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div
          className="case-feature case-feature-need"
          style={{ alignItems: "center", gap: "48px", marginTop: "56px" }}
        >
          <div className="case-need-visual" style={{ textAlign: "center" }}>
            <img
              className="case-composite case-composite-need"
              src={asset("miscursos2 2.png")}
              alt="Pantalla Mis cursos"
              style={{ maxHeight: "480px", width: "auto", maxWidth: "100%", objectFit: "contain" }}
            />
          </div>
          <div className="case-need-copy">
            <h3>{copy.needTitle}</h3>
            <p>{copy.need}</p>
          </div>
        </div>
      </section>

      <section className="case-section case-container">
        <div className="case-heading-row">
          <CaseTitle first={copy.researchTitle[0]} second={copy.researchTitle[1]} />
          <p>{copy.researchIntro}</p>
        </div>
        <div className="case-results">
          {copy.results.map(([percentage, label], idx) => (
            <article key={idx}>
              <div
                className="result-ring"
                style={{ ["--value" as string]: parseInt(percentage, 10) }}
              >
                <span>{percentage}</span>
              </div>
              <p>{label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.personasTitle[0]} second={copy.personasTitle[1]} />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            marginTop: "32px",
          }}
        >
          {copy.personas.map((persona) => (
            <article
              key={persona.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
                padding: "12px 0",
              }}
            >
              <img
                src={asset(persona.image)}
                alt={persona.name}
                style={{
                  width: "84px",
                  height: "84px",
                  flexShrink: 0,
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
              <div>
                <p style={{ color: "#c084fc", fontSize: "12px", margin: "0 0 4px" }}>{persona.role}</p>
                <h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>{persona.name}</h3>
                <p style={{ color: "#b3b3b3", margin: 0, fontSize: "14px", lineHeight: 1.45 }}>
                  {persona.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-container">
        <div className="case-heading-row">
          <CaseTitle first={copy.wireframesTitle[0]} second={copy.wireframesTitle[1]} />
          <p>{copy.wireframesIntro}</p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "16px",
            maxWidth: "920px",
            margin: "36px auto 0",
            alignItems: "start",
          }}
        >
          {copy.wireframes.map((img) => (
            <img
              key={img}
              src={asset(img)}
              alt=""
              style={{
                width: "100%",
                maxHeight: "420px",
                objectFit: "contain",
                borderRadius: "12px",
              }}
            />
          ))}
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.solutionsTitle[0]} second={copy.solutionsTitle[1]} />
        {copy.blocks.map((block) => (
          <div
            className="case-copy-screens"
            key={block.title}
            style={{ alignItems: "center", gap: "48px", marginTop: "48px" }}
          >
            <div>
              <h3>{block.title}</h3>
              <p>{block.description}</p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${block.images.length}, minmax(0, 1fr))`,
                gap: "16px",
                alignItems: "center",
              }}
            >
              {block.images.map((img) => (
                <img
                  key={img}
                  src={asset(img)}
                  alt=""
                  style={{
                    width: "100%",
                    maxHeight: "520px",
                    objectFit: "contain",
                    borderRadius: "12px",
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      <footer className="case-navigation">
        <div className="case-container case-navigation-inner">
          <Link to="/#trabajos">{copy.back}</Link>
          <Link to="/almundo">
            {copy.nextCaseLabel} {copy.nextCaseTitle}
          </Link>
        </div>
      </footer>
    </main>
  );
}
