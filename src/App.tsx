import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MovieTransitionProvider } from "./components/MovieTransitionProvider";
import AboutPage from "./pages/AboutPage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";

const pageTitles: Record<string, string> = {
  "/": "Joseph Lash — Developer & Photographer",
  "/about": "About — Joseph Lash",
  "/projects": "Projects — Joseph Lash",
  "/experience": "Experience — Joseph Lash",
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] ?? pageTitles["/"];
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <MovieTransitionProvider>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MovieTransitionProvider>
  );
}
