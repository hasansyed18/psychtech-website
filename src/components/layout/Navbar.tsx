import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, Users, X } from "lucide-react";
import { BrandMark } from "../common/BrandMark";
import { COMMUNITY_URL, NAV_LINKS } from "../../content/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-brand" onClick={() => setOpen(false)}>
          <BrandMark className="nav-mark" />
          <span>
            <strong>PsycTech Club</strong>
            <small>Learn · Connect · Build · Innovate</small>
          </span>
        </Link>

        <nav id="site-menu" className={`nav-links ${open ? "is-open" : ""}`}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <a className="btn btn-solid nav-join-menu" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
            <Users size={18} /> Join Community
          </a>
        </nav>

        <a className="btn btn-solid nav-join" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
          <Users size={18} /> Join Community
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export { Navbar };
