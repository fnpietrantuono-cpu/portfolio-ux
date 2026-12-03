import { useEffect, useState } from "react";
import { Link } from "react-router";
import { content, type Language } from "../App";
import CaseNavigation from "../components/CaseNavigation";
import "../styles/almundo.css";

const asset = (name: string) => `/assets/almundo/${name}`;

const caseCopy = {
  ES: {
    back: "← Volver a trabajos",
    category: "PRODUCT DESIGN 2026 | IOS & ANDROID",
    title: "Almundo app",
    intro:
      "Diseño end-to-end de la nueva aplicación mobile de Almundo, en dos etapas: un MVP enfocado en la búsqueda, reserva y gestión de vuelos, y una segunda versión con ofertas, búsquedas recientes y hoteles, basada en research con usuarios.",
    projectTitle: ["Empecemos", "Cómo fue el proyecto"],
    facts: [
      ["Mi rol", "Product Designer"],
      [
        "El equipo",
        "Única product designer en un equipo de 6 personas (1 technical lead, 3 devs y 1 PO).",
      ],
      ["Categoría de la app", "Mobile App (iOS / Android)\nTurismo / Viajes"],
    ],
    metrics: [
      ["9", "meses de trabajo"],
      ["5", "flujos end to end"],
      ["+200", "pantallas entregadas"],
    ],
    needTitle: "¿Cuál era la necesidad del cliente?",
    need: "Almundo necesitaba transformar su experiencia web en una aplicación mobile clara y escalable. El desafío fue entender qué necesitaban los viajeros, priorizar los flujos principales y reducir la fricción durante la búsqueda, compra y gestión de sus reservas.",
    scopeTitle: ["1.ª etapa", "Cómo fue el MVP"],
    scopeIntro:
      "Partiendo de un research acotado, tomé como referencia la versión web existente y me basé en métricas de Clarity y encuestas previas para priorizar y jerarquizar la información.",
    mvpCardTitles: ["Onboarding", "Vuelos", "Mi Cuenta", "Checkout"],
    scopeCards: [
      [
        "Acceso",
        "Pantalla de bienvenida e introducción a la aplicación de Almundo. Registro e inicio de sesión ágil y acceso rápido con cuenta de Google.",
      ],
      [
        "Búsqueda",
        "Búsqueda flexible, filtros avanzados, detalle de itinerario y tarifas, selección de equipaje y servicios adicionales.",
      ],
      [
        "Checkout",
        "Flujo completo con múltiples medios de pago, validación de errores, confirmación y comprobantes.",
      ],
      [
        "Gestión",
        "Perfil, datos personales, centro de ayuda, historial e itinerarios de reservas y atajos contextuales pre-viaje.",
      ],
    ],
    architecture: ["Flujos de navegación", "Arquitectura de la app"],
    solutionsTitle: ["Prototipos", "Diseño de producto"],
    loginTitle: "Login y registro",
    login:
      "Estas pantallas dan la bienvenida al usuario facilitando el registro y el inicio de sesión ágil a través de Gmail o Apple, incorporando estados de error claros durante la carga de datos.",
    searchTitle: "Buscador de vuelos",
    search:
      "Es el eje de la app: siempre accesible desde el buscador, permite encontrar y comparar opciones. Al volver a la home, el usuario siempre vuelve a Vuelos para incentivar la fácil compra y búsqueda del producto estrella.",
    checkoutTitle: "Proceso de compra",
    checkout:
      "Diseñado para brindar certeza en cada paso del checkout: mantiene visible el desglose de precios en tiempo real ante cambios de moneda, medios de pago o descuentos aplicados, minimizando las dificultades y la tasa de abandono.",
    profileTitle: "Perfil y gestión de reservas",
    profile:
      "En esta sección el usuario encuentra sus datos personales y accede a la gestión de sus reservas, permitiéndole escanear el estado de cada una, el itinerario completo y la información útil para su viaje.",
    iterationsTitle: ["2.ª etapa", "Iteraciones y evolución"],
    iterationsLead: "De la compra a la retención diaria",
    iterations:
      "Con el MVP en producción, encuestamos a los primeros usuarios de la app para entender qué haría que la elijan en su día a día, y no solo cuando tienen un viaje próximo. Los números nos ayudaron a entender qué necesitábamos agregar en la segunda versión.",
    results: [
      ["65%", "Mantendrían la app instalada por ofertas y mejores precios"],
      ["35%", "Mantendrían la app para guardar viajes, búsquedas o destinos"],
      ["29%", "Pidieron hoteles o alojamientos en respuestas abiertas"],
    ],
    hotelsTitle: "Vertical hoteles",
    hotels:
      "En la segunda versión de la app, se agregó todo el flujo de hoteles end to end: desde que el usuario busca un hotel, mira el precio, lo busca en el mapa y realiza todo el proceso de compra hasta llegar a la pantalla de felicitaciones.",
  },
  EN: {
    back: "← Back to work",
    category: "PRODUCT DESIGN 2026 | IOS & ANDROID",
    title: "Almundo app",
    intro:
      "End-to-end design of Almundo's new mobile app in two stages: an MVP focused on flight search, booking, and management, followed by a second version with offers, recent searches, and hotels, informed by user research.",
    projectTitle: ["Let's start", "How the project unfolded"],
    facts: [
      ["My role", "Product Designer"],
      [
        "The team",
        "Sole product designer on a six-person team with one technical lead, three developers, and one PO.",
      ],
      ["App category", "Mobile App (iOS / Android)\nTravel / Tourism"],
    ],
    metrics: [
      ["9", "months of work"],
      ["5", "end-to-end flows"],
      ["+200", "screens delivered"],
    ],
    needTitle: "What did the client need?",
    need: "Almundo needed to transform its web experience into a clear, scalable mobile application. The challenge was to understand traveler needs, prioritize the main flows, and reduce friction throughout search, purchase, and booking management.",
    scopeTitle: ["1st stage", "How the MVP was built"],
    scopeIntro:
      "Starting with focused research, I used the existing website, Clarity metrics, and previous surveys to prioritize and organize the information.",
    mvpCardTitles: ["Onboarding", "Flights", "My Account", "Checkout"],
    scopeCards: [
      [
        "Access",
        "Welcome and introduction screens, quick registration and sign-in, and fast access through a Google account.",
      ],
      [
        "Search",
        "Flexible search, advanced filters, itinerary and fare details, baggage selection, and additional services.",
      ],
      [
        "Checkout",
        "A complete flow with multiple payment methods, error validation, confirmation, and receipts.",
      ],
      [
        "Management",
        "Profile, personal data, help center, booking history and itineraries, and contextual pre-trip shortcuts.",
      ],
    ],
    architecture: ["Navigation flows", "App architecture"],
    solutionsTitle: ["Prototypes", "Product design"],
    loginTitle: "Login and registration",
    login:
      "These screens welcome users and streamline registration and sign-in through Gmail or Apple, with clear error states while entering information.",
    searchTitle: "Flight search",
    search:
      "The core of the app is always accessible from search and makes it easy to find and compare options. Returning home always takes users back to Flights, encouraging quick discovery and purchase of the flagship product.",
    checkoutTitle: "Purchase process",
    checkout:
      "Designed to provide confidence at every checkout step, keeping the real-time price breakdown visible when currencies, payment methods, or discounts change and reducing friction and abandonment.",
    profileTitle: "Profile and booking management",
    profile:
      "Users can find their personal details and manage bookings, scan each booking's status, review the full itinerary, and access useful travel information.",
    iterationsTitle: ["2nd stage", "Iterations and growth"],
    iterationsLead: "From purchase to everyday retention",
    iterations:
      "With the MVP in production, we surveyed the first app users to understand what would make them choose it day to day, not only before a trip. The numbers showed us what needed to be added in the second version.",
    results: [
      ["65%", "Would keep the app installed for offers and better prices"],
      ["35%", "Would keep the app to save trips, searches, or destinations"],
      ["29%", "Requested hotels or accommodation in open responses"],
    ],
    hotelsTitle: "Hotels vertical",
    hotels:
      "The second app version added the complete end-to-end hotel flow: searching, reviewing prices and maps, and completing the entire purchase through the confirmation screen.",
  },
} as const;

const composite = (number: number) => asset(`composites/image-${number}.png`);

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

export default function AlmundoCase() {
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
            src={asset("composites/hero-phones.png")}
            alt=""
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
        <div className="case-metrics">
          {copy.metrics.map(([number, label]) => (
            <article key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
        <div className="case-feature case-feature-need">
          <div className="case-need-copy">
            <h3>{copy.needTitle}</h3>
            <p>{copy.need}</p>
          </div>
          <div className="case-need-visual">
            <img
              className="case-composite case-composite-need"
              src={asset("composites/need-clean.png")}
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="case-section case-container">
        <div className="case-heading-row">
          <CaseTitle first={copy.scopeTitle[0]} second={copy.scopeTitle[1]} />
          <p>{copy.scopeIntro}</p>
        </div>
        <div className="case-research-grid">
          <img className="case-composite case-plane" src={composite(6)} alt="" />
          <div className="mvp-card-titles">
            {copy.mvpCardTitles.map((title) => (
              <h3 key={title}>{title}</h3>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.architecture[0]} second={copy.architecture[1]} />
        <div className="architecture-board">
          <img
            src={asset("composites/architecture.png")}
            alt="Diagrama completo de arquitectura de información de Almundo app"
          />
        </div>
      </section>

      <section className="case-section case-container case-solutions-section">
        <CaseTitle first={copy.solutionsTitle[0]} second={copy.solutionsTitle[1]} />
        <div className="case-feature case-feature-screens">
          <img className="case-composite" src={asset("composites/login-clean.png")} alt="" />
          <div>
            <h3>{copy.loginTitle}</h3>
            <p>{copy.login}</p>
          </div>
        </div>

        <div className="case-copy-screens">
          <div>
            <h3>{copy.searchTitle}</h3>
            <p>{copy.search}</p>
          </div>
          <img className="case-composite" src={composite(4)} alt="" />
        </div>

        <div className="case-flow-heading">
          <h3>{copy.checkoutTitle}</h3>
          <p>{copy.checkout}</p>
        </div>
        <div className="case-checkout-flow">
          <img className="case-composite" src={composite(3)} alt="" />
        </div>

        <div className="case-copy-screens">
          <div>
            <h3>{copy.profileTitle}</h3>
            <p>{copy.profile}</p>
          </div>
          <img className="case-composite" src={composite(2)} alt="" />
        </div>
      </section>

      <section className="case-section case-container">
        <CaseTitle first={copy.iterationsTitle[0]} second={copy.iterationsTitle[1]} />
        <div className="case-heading-row iteration-intro">
          <h3>{copy.iterationsLead}</h3>
          <p>{copy.iterations}</p>
        </div>
        <div className="case-results">
          {copy.results.map(([percentage, label]) => (
            <article key={percentage}>
              <div className="result-ring">
                <span>{percentage}</span>
              </div>
              <p>{label}</p>
            </article>
          ))}
        </div>
        <div className="case-copy-screens hotels-row">
          <div>
            <h3>{copy.hotelsTitle}</h3>
            <p>{copy.hotels}</p>
          </div>
          <img className="case-composite" src={composite(1)} alt="" />
        </div>
      </section>

      <CaseNavigation />
    </main>
  );
}
