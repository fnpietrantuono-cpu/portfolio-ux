import { createBrowserRouter } from "react-router";
import Home from "../App";
import UadeAppCase from "../pages/UadeAppCase";
import AlmundoCase from "../pages/AlmundoCase";
import AsistenteIaCase from "../pages/AsistenteIaCase";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/app-docentes",
    Component: UadeAppCase,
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
