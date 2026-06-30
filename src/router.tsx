import { createBrowserRouter } from "react-router-dom";
import { RootProviders, AppShell, HomeRedirect } from "./App";
import {
  LoginPage,
  Overview,
  KnowledgeCopilot,
  Documents,
  Agents,
  Maintenance,
  Compliance,
  LessonsLearned,
  Ontology,
  Profile,
} from "./pages";

export const router = createBrowserRouter([
  {
    element: <RootProviders />,
    children: [
      { path: "/login", element: <LoginPage /> },
      {
        element: <AppShell />,
        children: [
          { path: "/", element: <HomeRedirect /> },
          { path: "/overview", element: <Overview /> },
          { path: "/copilot", element: <KnowledgeCopilot /> },
          { path: "/documents", element: <Documents /> },
          { path: "/agents", element: <Agents /> },
          { path: "/maintenance", element: <Maintenance /> },
          { path: "/compliance", element: <Compliance /> },
          { path: "/lessons", element: <LessonsLearned /> },
          { path: "/ontology", element: <Ontology /> },
          { path: "/profile", element: <Profile /> },
        ],
      },
    ],
  },
]);
