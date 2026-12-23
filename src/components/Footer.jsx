import { clinic, navLinks, services } from "../data/site.js";
import { Logo } from "./Logo.jsx";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo />
            <p>
              A multi-speciality clinic for adults and children, offering general medicine and
              specialist care in one place.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2>Clinic</h2>
            <ul>
              {navLinks.slice(1).map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
              <li><a href="#appointment">Book an Appointment</a></li>
            </ul>
          </nav>
          <div>
            <h2>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.id}><a href="#services">{s.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>{clinic.address.join(", ")}</li>
              <li><a href={clinic.phoneHref}>{clinic.phone}</a></li>
              <li><a href={`mailto:${clinic.email}`}>{clinic.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="site-footer__legal">
          <p>
            <strong>Privacy:</strong> this site sets no cookies, runs no analytics and does not
            store or send anything entered in the appointment form.
          </p>
          <p>
            © {new Date().getFullYear()} Oakwell Clinic. Portfolio demonstration: the clinic, doctors,
            address and contact details are fictional. Photography from Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
