import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useInRouterContext, useLocation } from "react-router";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home/Home";
import About from "./pages/About";
import ComingSoon from "./pages/ComingSoon";
import Contact from "./pages/Contact";
import { NAV_LINKS } from "./content/site";
import "./styles/pages.css";

function Site() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const page = NAV_LINKS.find((link) => link.to === pathname);
    document.title =
  pathname === "/"
    ? "PsycTech Club | Student Technology Community in Bidar"
    : page
      ? `${page.label} | PsycTech Club`
      : "PsycTech Club";
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<ComingSoon key="events" page="events" />} />
          <Route path="/projects" element={<ComingSoon key="projects" page="projects" />} />
          <Route path="/team" element={<ComingSoon key="team" page="team" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/collaborate" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} PsycTech Club · Level Up Like Never Before
      </footer>
    </>
  );
}

/* Works whether or not main.tsx already provides a router. */
export default function App() {
  const hasRouter = useInRouterContext();
  return hasRouter ? <Site /> : <BrowserRouter><Site /></BrowserRouter>;
}

export { App };
