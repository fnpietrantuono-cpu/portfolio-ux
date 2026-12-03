import { createBrowserRouter } from "react-router";
import Home from "../App";
import AlmundoCase from "../pages/AlmundoCase";
import AsistenteIaCase from "../pages/AsistenteIaCase";
import AppDocentesCase from "../pages/AppDocentesCase";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/app-docentes",
    Component: AppDocentesCase,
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



import { createBrowserRouter } from "react-router";
import Home from "../App";
import AlmundoCase from "../pages/AlmundoCase";
import AsistenteIaCase from "../pages/AsistenteIaCase";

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
    path: "/webcampus",
    Component: AsistenteIaCase,
  },
  {
    path: "*",
    Component: Home,
  },
]);
