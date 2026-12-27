
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Container } from "../common/Container";
import { Button } from "../common/Button";
import logo from "../../assets/branding/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Events", path: "/events" },
  { name: "Projects", path: "/projects" },
  { name: "Team", path: "/team" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/85 backdrop-blur-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="PsychTech logo" className="h-11 w-11 object-contain" />
            <span className="font-display text-xl font-extrabold text-forest-900">
              PsychTech
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-emerald-700"
                      : "text-muted hover:text-forest-900"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/collaborate">
              <Button size="sm">Let's Collaborate</Button>
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-forest-900 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-border py-5 md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-muted hover:text-emerald-700"
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/collaborate" onClick={() => setMenuOpen(false)}>
  <Button className="w-full">Let's Collaborate</Button>
</Link>
          </div>
        )}
      </Container>
    </header>
  );
}
