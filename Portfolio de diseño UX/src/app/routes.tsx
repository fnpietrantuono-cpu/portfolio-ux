
import { createBrowserRouter } from "react-router";
import App from "./App";
import AlmundoCase from "../pages/AlmundoCase";
import AsistentelaCase from "../pages/AsistentelaCase";
import AppDocentesCase from "../pages/AppDocentesCase";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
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
    Component: AsistentelaCase,
  },
  {
    path: "/webcampus",
    Component: AppDocentesCase,
  },
  {
    path: "*",
    Component: App,
  },
]);
