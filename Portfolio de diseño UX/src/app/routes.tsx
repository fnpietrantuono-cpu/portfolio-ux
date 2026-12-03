import { createBrowserRouter } from "react-router";
import Home from "../App";
import AlmundoCase from "../pages/AlmundoCase.tsx";
import AsistenteIaCase from "../pages/AsistenteIaCase.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/almundo",
    Component: AlmundoCase,
  },
  {
    path: "/asistente-ia",
    Component: AsistenteIaCase,
  },
  {
    path: "*",
    Component: Home,
  },
]);
