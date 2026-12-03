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
      "Diseño de la aplicación móvil de gestión académica para el cuerpo docente de UADE, pensada para centralizar cursos, agenda, asistencia, horas dictadas y comunicaciones en un solo lugar.",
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
    need: "Los docentes necesitaban una experiencia móvil ágil para consultar sus materias asignadas, horarios, aulas, asistencia y novedades sin depender exclusivamente de la versión web de escritorio entre clase y clase.",
    researchTitle: ["1.ª etapa", "Research con docentes"],
    researchIntro:
      "Realizamos encuestas y entrevistas con docentes de distintas modalidades para identificar qué tareas resolvían con mayor frecuencia desde el celular y cuáles eran los principales puntos de fricción.",
    results: [
      ["80%", "Necesitaba consultar rápidamente horarios, aulas y comisiones antes de ingresar a clase"],
      ["75%", "Valoró recibir notificaciones inmediatas sobre cambios de aula, avisos y novedades"],
      ["80%", "Destacó la utilidad de registrar y visualizar asistencia y horas dictadas desde el móvil"],
    ],
    personasTitle: ["Conociendo al usuario", "Perfiles de docentes"],
    personas: [
      {
        name: "Docente titular / adjunto",
        role: "Dicta materias en múltiples sedes y turnos",
        bio: "Necesita acceder de un vistazo a sus cursos activos, confirmar el aula asignada minutos antes de entrar y revisar el listado de alumnos y la asistencia sin demoras.",
        image: "handsome-man-standing-street-holding-laptop 2.png",
      },
      {
        name: "Docente de modalidad híbrida / online",
        role: "Combina clases presenciales y virtuales",
        bio: "Busca mantener organizada su agenda semanal, hacer seguimiento de sus horas dictadas y enterarse al instante de avisos administrativos o mensajes de la cátedra.",
        image: "Mask group.png",
      },
    ],
    wireframesTitle: ["Arquitectura y estructura", "Wireframes y flujos principales"],
    wireframesIntro:
      "Definimos la estructura de navegación y jerarquía de pantallas priorizando los accesos más frecuentes: inicio con resumen del día, agenda semanal, detalle de cada curso y centro de notificaciones.",
    wireframes: ["Moc_1 1.png", "moc3.png", "moc4.png", "moc5.png"],
    solutionsTitle: ["Diseño de interfaz", "Prototipos y pantallas finales"],
    blocks: [
      {
        title: "Home y resumen de cursos",
        description:
          "Pantalla principal con acceso inmediato a los cursos activos, estado de cursada, horarios y aula asignada para facilitar el ingreso diario del docente.",
        images: ["Home 2.png", "miscursos2 2.png"],
      },
      {
        title: "Agenda semanal y control de horas",
        description:
          "Visualización clara del cronograma de clases por día y seguimiento detallado de las horas dictadas por materia y período.",
        images: ["Agenda 2.png", "mis_horas 2.png"],
      },
      {
        title: "Gestión de comisiones y asistencia",
        description:
          "Acceso directo al detalle de cada curso, toma y consulta de asistencia por clase y alertas en tiempo real desde el centro de notificaciones.",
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
      "Design of the mobile academic management application for UADE faculty, built to centralize courses, schedules, attendance, teaching hours, and notifications in one place.",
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
    need: "Faculty members needed a fast mobile experience to check assigned courses, schedules, classrooms, attendance, and updates between classes without relying solely on the desktop web portal.",
    researchTitle: ["1st stage", "Faculty research"],
    researchIntro:
      "We ran surveys and interviews with instructors across different teaching formats to identify the tasks they performed most often on mobile and their main pain points.",
    results: [
      ["80%", "Needed quick access to schedules, classrooms, and course sections right before class"],
      ["75%", "Valued instant notifications about classroom changes and academic updates"],
      ["80%", "Highlighted tracking attendance and teaching hours directly from their phone"],
    ],
    personasTitle: ["Understanding users", "Faculty profiles"],
    personas: [
      {
        name: "Lead / Associate Professor",
        role: "Teaches across multiple campuses and shifts",
        bio: "Needs at-a-glance access to active courses, classroom assignments minutes before class, and fast attendance tracking.",
        image: "handsome-man-standing-street-holding-laptop 2.png",
      },
      {
        name: "Hybrid / Online Instructor",
        role: "Combines in-person and virtual sessions",
        bio: "Wants an organized weekly schedule, clear visibility into logged teaching hours, and immediate administrative alerts.",
        image: "Mask group.png",
      },
    ],
    wireframesTitle: ["Architecture & structure", "Wireframes and main flows"],
    wireframesIntro:
      "We defined the navigation structure and screen hierarchy prioritizing daily shortcuts: home overview, weekly schedule, course details, and notification center.",
    wireframes: ["Moc_1 1.png", "moc3.png", "moc4.png", "moc5.png"],
    solutionsTitle: ["Interface design", "Prototypes and final screens"],
    blocks: [
      {
        title: "Home and course overview",
        description:
          "Main dashboard giving immediate access to active courses, status, schedules, and assigned classrooms.",
        images: ["Home 2.png", "miscursos2 2.png"],
      },
      {
        title: "Weekly schedule and teaching hours",
        description:
          "Clear daily class timeline and detailed tracking of teaching hours by course and term.",
        images: ["Agenda 2.png", "mis_horas 2.png"],
      },
      {
        title: "Course management and attendance",
        description:
          "Direct access to course details, class-by-class attendance records, and real-time alerts.",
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

        <div className="case-feature case-feature-need">
          <div className="case-need-visual">
            <img
              className="case-composite case-composite-need"
              src={asset("22222222222222222222222222222222 1.png")}
              alt="Pantalla Mis cursos"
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
        <div style={{ display: "grid", gap: "32px" }}>
          {copy.personas.map((persona) => (
            <article
              key={persona.name}
              style={{
                display: "grid",
                gridTemplateColumns: "140px 1fr",
                gap: "28px",
                alignItems: "center",
                padding: "24px",
                border: "1px solid #262626",
                borderRadius: "16px",
              }}
            >
              <img
                src={asset(persona.image)}
                alt={persona.name}
                style={{ width: "140px", height: "140px", objectFit: "cover", borderRadius: "12px" }}
              />
              <div>
                <p style={{ color: "#c084fc", fontSize: "13px", margin: "0 0 6px" }}>{persona.role}</p>
                <h3 style={{ margin: "0 0 10px", fontSize: "20px" }}>{persona.name}</h3>
                <p style={{ color: "#b3b3b3", margin: 0, fontSize: "15px", lineHeight: 1.55 }}>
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
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "20px",
            marginTop: "40px",
          }}
        >
          {copy.wireframes.map((img) => (
            <img
              key={img}
              src={asset(img)}
              alt=""
              style={{ width: "100%", borderRadius: "12px" }}
            />
          ))}
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.solutionsTitle[0]} second={copy.solutionsTitle[1]} />
        {copy.blocks.map((block) => (
          <div className="case-copy-screens" key={block.title}>
            <div>
              <h3>{block.title}</h3>
              <p>{block.description}</p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${block.images.length}, minmax(0, 1fr))`,
                gap: "16px",
              }}
            >
              {block.images.map((img) => (
                <img
                  key={img}
                  src={asset(img)}
                  alt=""
                  style={{ width: "100%", borderRadius: "12px" }}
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
