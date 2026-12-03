import { Link } from "react-router";

export default function CaseNavigation() {
  return (
    <footer className="case-navigation">
      <div className="case-container case-navigation-inner">
        <Link to="/#trabajos">← Volver a trabajos</Link>
        <Link to="/webcampus">Siguiente proyecto: Webcampus docentes →</Link>
      </div>
    </footer>
  );
}
