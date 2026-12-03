import { createBrowserRouter } from "react-router";
import Home from "../App";
import AlmundoCase from "../pages/AlmundoCase.tsx";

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
    path: "*",
    Component: Home,
  },
]);
