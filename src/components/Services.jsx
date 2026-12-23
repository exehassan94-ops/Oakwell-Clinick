import { ArrowRight } from "lucide-react";
import { services } from "../data/site.js";
import { SectionIntro } from "./SectionIntro.jsx";

export function Services({ onBook }) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionIntro id="services-title" label="Services" title="Care for the whole family, in one place." className="section-intro--split">
          <p>
            Each department is led by doctors who also work closely with general medicine, so a
            referral within the clinic rarely means starting your history from the beginning.
          </p>
        </SectionIntro>
        <ol className="service-list" data-reveal>
          {services.map((service, index) => (
            <li key={service.id} className="service">
              <span className="service__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.name}</h3>
              <p>{service.text}</p>
              <a className="text-link" href="#appointment" onClick={() => onBook(service.id)}>
                Book an appointment
                <span className="visually-hidden"> for {service.name}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
