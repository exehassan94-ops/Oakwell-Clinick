import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/site.js";
import { Logo } from "./Logo.jsx";
import { ButtonLink } from "./Button.jsx";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu if the viewport grows past the breakpoint.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 960px)");
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (open) panel.current?.querySelector("a")?.focus();
  }, [open]);

  function close({ restoreFocus = false } = {}) {
    setOpen(false);
    if (restoreFocus) toggle.current?.focus();
  }

  return (
    <header
      id="top"
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      onKeyDown={(e) => e.key === "Escape" && open && close({ restoreFocus: true })}
      onBlur={(e) => open && !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <div className="container site-header__bar">
        <Logo />
        <nav
          ref={panel}
          id="site-nav"
          className={`site-nav${open ? " is-open" : ""}`}
          aria-label="Main"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => close()}>{link.label}</a>
              </li>
            ))}
          </ul>
          <ButtonLink href="#appointment" className="site-nav__cta" onClick={() => close()}>
            Book an Appointment
          </ButtonLink>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
  );
}
