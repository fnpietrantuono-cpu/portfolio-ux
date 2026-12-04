import { useEffect, useState } from "react";
import { Link } from "react-router";
import { content, type Language } from "../App";
import "../styles/almundo.css";

const asset = (name: string) => encodeURI(`/assets/${name}`);

// Imágenes finales que van al pie de la página (si la extensión no es .png, cambiala acá)
const finalScreens = ["bloque1.png", "bloque2.png"];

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
    needsTitle: ["Usuarios", "Necesidades"],
    needsPoints: [
      "Ante la primera pregunta de nuestra investigación, sobre el nivel de satisfacción de webcampus, descubrimos que de por sí, la tasa de satisfacción era baja: la mayoría manifestó que la plataforma web le quedaba chica ya que no existía una app y la versión responsive les resultaba incómoda.",
      "Ante la consulta sobre si querían una app de webcampus, la mayoría expresó que sí lo usarían para todas sus actividades salvo la de pasar notas por la responsabilidad que implicaba.",
      "Todos coincidieron en que sería útil ver información sobre los cursos en los que daban clases.",
      "Encontraban una gran dificultad para comunicarse con los alumnos y querían abordarlos por la mayor cantidad de canales posibles: acceder a las novedades y notificaciones de la Universidad, como lo hacían los alumnos, y tener un acceso directo a Teams, ya que los alumnos les escribían por ese canal a toda hora del día.",
    ],
    personasTitle: ["Conociendo al usuario", "Perfiles de docentes"],
    personas: [
      {
        name: "Bautista",
        quote: '"Practicamente hago todo con el celular"',
        meta: [
          "Es docente y también, administrativo",
          "Trabaja hace 6 años en la institución",
        ],
        frustrations: [
          "Los procesos muy burocráticos",
          "Repetir varias veces un mismo mensaje",
          "El sistema no se ajusta a todas sus necesidades:",
          "Realizar tareas presenciales cuando podrían ser desde la app",
        ],
        goals: [
          "Tener una comunicación fluida con los alumnos, que puedan comentarle y reaccionar",
          "Poder hacer sus tareas desde la app del celu",
          "Que haya integración entre las secciones de la plataforma",
          "Tener un resumen con información de los alumnos: promedio, año, % de asistencia",
        ],
        image: "handsome-man-standing-street-holding-laptop 2.png",
      },
      {
        name: "Patricia",
        quote: '"Amo investigar nuevos recursos para mis clases"',
        meta: [
          "Vive con sus dos hijos en zona sur",
          "Le encanta ir a talleres para distenderse",
        ],
        frustrations: [
          "Que no haya un canal único de comunicación",
          "Que haya más de una plataforma estudiantil",
          "El sistema es poco flexible y no permite customización",
          "Perder mucho tiempo en cuestiones que deberían estar automatizadas",
        ],
        goals: [
          "Usar la pataforma dentro de la clase para cuestiones prioritarias",
          "Poder comunicarse con los alumnos de forma unilateral",
          "Poder acceder a la información de sus cursos de manera más rápida y sin tener que ingresar a la plataforma en la pc",
        ],
        image: "Mask group.png",
      },
    ],
    architectureTitle: ["Flujos de navegación", "Arquitectura de la app"],
    architectureImage: "ai-docentes.png",
    wireframesTitle: ["Exploración", "Diseño de wireframes"],
    wireframes: ["Moc_1 1.png", "moc3.png", "moc4.png", "moc5.png"],
    solutionsTitle: ["Diseño de interfaz", "Prototipos y pantallas finales"],
    blocks: [
      {
        title: "Home y resumen de cursos",
        description:
          "Pantalla principal con el resumen del día, agenda y acceso directo a los cursos activos con horarios y aulas.",
        images: ["Home 2.png", "miscursos2 2.png"],
        imageSide: "right",
      },
      {
        title: "Agenda semanal y control de horas",
        description:
          "Organización de clases y eventos por fecha junto al detalle de horas dictadas por materia y período.",
        images: ["Agenda 2.png", "mis_horas 2.png"],
        imageSide: "left",
      },
      {
        title: "Gestión de comisiones y asistencia",
        description:
          "Vista del curso con accesos clave, seguimiento de asistencia y avisos en un flujo simple y directo.",
        images: ["asistencia.png"],
        imageSide: "right",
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
    needsTitle: ["Users", "Needs"],
    needsPoints: [
      "Regarding satisfaction with Webcampus, most faculty reported low satisfaction because there was no mobile app and the responsive web version felt uncomfortable.",
      "Most faculty said they would use a Webcampus app for daily tasks except grading due to the responsibility involved.",
      "All participants agreed it would be useful to see information about the courses they teach.",
      "Faculty reported friction communicating with students and wanted more channels: access to university news and notifications, plus direct Teams access since students messaged them there throughout the day.",
    ],
    personasTitle: ["Understanding users", "Faculty profiles"],
    personas: [
      {
        name: "Bautista",
        quote: '"I practically do everything on my phone"',
        meta: [
          "Faculty member and administrative staff",
          "6 years at the institution",
        ],
        frustrations: [
          "Overly bureaucratic processes",
          "Repeating the same message multiple times",
          "System does not fit all needs:",
          "Doing in-person tasks that could be done in the app",
        ],
        goals: [
          "Smooth communication with students, including comments and reactions",
          "Complete tasks from the mobile app",
          "Integration across sections of the platform",
          "Summary of student data: average, year, % attendance",
        ],
        image: "handsome-man-standing-street-holding-laptop 2.png",
      },
      {
        name: "Patricia",
        quote: '"I love researching new resources for my classes"',
        meta: [
          "Lives with her two children in southern Buenos Aires",
          "Enjoys workshops to unwind",
        ],
        frustrations: [
          "No single communication channel",
          "More than one student platform",
          "Inflexible system with no customization",
          "Wasting time on tasks that should be automated",
        ],
        goals: [
          "Use the platform during class for priority matters",
          "Communicate with students one-way",
          "Access course info faster without logging in on a desktop PC",
        ],
        image: "Mask group.png",
      },
    ],
    architectureTitle: ["Navigation flows", "App architecture"],
    architectureImage: "ai-docentes.jpg",
    wireframesTitle: ["Exploration", "Wireframe design"],
    wireframes: ["Moc_1 1.png", "moc3.png", "moc4.png", "moc5.png"],
    solutionsTitle: ["Interface design", "Prototypes and final screens"],
    blocks: [
      {
        title: "Home and course overview",
        description:
          "Main screen with daily overview, schedule, and direct access to active courses, times, and classrooms.",
        images: ["Home 2.png", "miscursos2 2.png"],
        imageSide: "right",
      },
      {
        title: "Weekly schedule and teaching hours",
        description:
          "Daily and event schedule alongside teaching hours broken down by course and period.",
        images: ["Agenda 2.png", "mis_horas 2.png"],
        imageSide: "left",
      },
      {
        title: "Course management and attendance",
        description:
          "Course detail with quick actions, attendance tracking, and updates in a clean mobile flow.",
        images: ["asistencia.png"],
        imageSide: "right",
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

/**
- Recorta el margen transparente de un PNG al cargarlo,
- así todos los celulares quedan del mismo tamaño.
 */
function CroppedImage({ src, maxWidth = 240 }: { src: string; maxWidth?: number }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) throw new Error("no ctx");
        ctx.drawImage(img, 0, 0);

        const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let minX = width;
        let minY = height;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            // alpha > 200: solo el cuerpo del celular, ignora sombras suaves
            if (data[(y * width + x) * 4 + 3] > 200) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX < 0) throw new Error("empty image");

        const w = maxX - minX + 1;
        const h = maxY - minY + 1;
        const out = document.createElement("canvas");
        out.width = w;
        out.height = h;
        out.getContext("2d")!.drawImage(canvas, minX, minY, w, h, 0, 0, w, h);

        if (!cancelled) setUrl(out.toDataURL("image/png"));
      } catch {
        if (!cancelled) setUrl(src);
      }
    };

    img.onerror = () => {
      if (!cancelled) setUrl(src);
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!url) return <div style={{ width: "100%", maxWidth: `${maxWidth}px`, aspectRatio: "1 / 2" }} />;

  return (
    <img
      src={url}
      alt=""
      style={{ width: "100%", maxWidth: `${maxWidth}px`, height: "auto", display: "block" }}
    />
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
              src={asset("partida.png")}
              alt="Pantalla partida de la app docentes"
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
        <div className="case-heading-row">
          <CaseTitle first={copy.needsTitle[0]} second={copy.needsTitle[1]} />
          <ul
            style={{
              margin: 0,
              paddingLeft: "20px",
              color: "#d4d4d4",
              fontSize: "15px",
              lineHeight: 1.65,
              display: "grid",
              gap: "12px",
            }}
          >
            {copy.needsPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.personasTitle[0]} second={copy.personasTitle[1]} />
        <div style={{ display: "grid", gap: "36px", marginTop: "32px" }}>
          {copy.personas.map((persona) => (
            <article
              key={persona.name}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "28px",
                alignItems: "start",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(192, 132, 252, 0.14)",
                  borderRadius: "14px",
                  padding: "20px",
                }}
              >
                <img
                  src={asset(persona.image)}
                  alt={persona.name}
                  style={{
                    width: "88px",
                    height: "88px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    marginBottom: "14px",
                  }}
                />
                <h3 style={{ margin: "0 0 8px", fontSize: "22px" }}>{persona.name}</h3>
                <p
                  style={{
                    margin: "0 0 14px",
                    fontSize: "14px",
                    lineHeight: 1.45,
                    color: "#f5f5f5",
                  }}
                >
                  {persona.quote}
                </p>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "16px",
                    color: "#d4d4d4",
                    fontSize: "13px",
                    lineHeight: 1.5,
                    display: "grid",
                    gap: "8px",
                  }}
                >
                  {persona.meta.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: "grid", gap: "20px", paddingTop: "8px" }}>
                <div>
                  <h4 style={{ margin: "0 0 8px", fontSize: "16px", color: "#c084fc" }}>
                    {language === "ES" ? "Frustraciones" : "Frustrations"}
                  </h4>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "18px",
                      color: "#e5e5e5",
                      fontSize: "14px",
                      lineHeight: 1.55,
                      display: "grid",
                      gap: "4px",
                    }}
                  >
                    {persona.frustrations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ margin: "0 0 8px", fontSize: "16px", color: "#c084fc" }}>
                    {language === "ES" ? "Objetivos" : "Goals"}
                  </h4>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "18px",
                      color: "#e5e5e5",
                      fontSize: "14px",
                      lineHeight: 1.55,
                      display: "grid",
                      gap: "4px",
                    }}
                  >
                    {persona.goals.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.architectureTitle[0]} second={copy.architectureTitle[1]} />
        <div style={{ marginTop: "28px" }}>
          <img
            src={asset(copy.architectureImage)}
            alt={copy.architectureTitle[1]}
            style={{
              width: "100%",
              maxHeight: "620px",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
        </div>
      </section>

      {/* WIREFRAMES (sección corregida) */}
      <section className="case-section case-container">
        <CaseTitle first={copy.wireframesTitle[0]} second={copy.wireframesTitle[1]} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "24px",
            alignItems: "center",
            justifyItems: "center",
            marginTop: "48px",
          }}
        >
          {copy.wireframes.map((img) => (
            <CroppedImage key={img} src={asset(img)} maxWidth={240} />
          ))}
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.solutionsTitle[0]} second={copy.solutionsTitle[1]} />
        {copy.blocks.map((block) => (
          <div
            className="case-copy-screens"
            key={block.title}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              alignItems: "center",
              gap: "36px",
              marginTop: "48px",
            }}
          >
            <div style={{ order: block.imageSide === "left" ? 2 : 1 }}>
              <h3>{block.title}</h3>
              <p>{block.description}</p>
            </div>
            <div
              style={{
                order: block.imageSide === "left" ? 1 : 2,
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

      {/* PANTALLAS FINALES: bloque1 y bloque2 */}
      <section className="case-section case-container">
        <div
          style={{
            display: "grid",
            gap: "32px",
            marginTop: "24px",
          }}
        >
          {finalScreens.map((img) => (
            <img
              key={img}
              src={asset(img)}
              alt=""
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          ))}
        </div>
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
