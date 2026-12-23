import { Mail, MapPin, Phone } from "lucide-react";
import { clinic } from "../data/site.js";
import { ButtonLink } from "./Button.jsx";
import { LocationMap } from "./LocationMap.jsx";

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__details" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Visiting the clinic.</h2>
          <address className="contact__list">
            <p>
              <MapPin size={18} aria-hidden="true" />
              <span>
                {clinic.address.join(", ")}
                <small>Demonstration address</small>
              </span>
            </p>
            <p>
              <Phone size={18} aria-hidden="true" />
              <a href={clinic.phoneHref}>{clinic.phone}</a>
            </p>
            <p>
              <Mail size={18} aria-hidden="true" />
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </p>
          </address>
          <table className="hours">
            <caption>Opening hours</caption>
            <tbody>
              {clinic.hours.map((h) => (
                <tr key={h.days}>
                  <th scope="row">{h.days}</th>
                  <td>{h.time}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Public holidays</th>
                <td>Closed</td>
              </tr>
            </tbody>
          </table>
          <p className="contact__parking">
            Patient parking is behind the clinic, entered from Mill Lane. The entrance is step-free.
          </p>
          <ButtonLink href="#appointment">Book an Appointment</ButtonLink>
        </div>
        <div data-reveal>
          <LocationMap />
        </div>
      </div>
    </section>
  );
}
