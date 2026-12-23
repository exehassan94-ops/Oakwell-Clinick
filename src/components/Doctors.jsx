import { Info } from "lucide-react";
import { doctors } from "../data/site.js";
import { ButtonLink } from "./Button.jsx";
import { Photo } from "./Photo.jsx";
import { SectionIntro } from "./SectionIntro.jsx";

export function Doctors({ onBook }) {
  return (
    <section className="section doctors" id="doctors" aria-labelledby="doctors-title">
      <div className="container">
        <SectionIntro id="doctors-title" label="Our doctors" title="Meet the doctors you will see." className="section-intro--split">
          <p className="demo-note">
            <Info size={16} aria-hidden="true" />
            <span>
              Demonstration profiles. The names are fictional and the portraits are licensed stock
              photographs, not clinic staff.
            </span>
          </p>
        </SectionIntro>
        <ul className="doctor-list" data-reveal>
          {doctors.map((doctor) => (
            <li key={doctor.name} className="doctor">
              <Photo
                id={doctor.photo}
                alt={doctor.alt}
                ratio={4 / 5}
                position={doctor.position}
                sizes="(min-width: 960px) 30vw, (min-width: 640px) 45vw, 100vw"
              />
              <h3>{doctor.name}</h3>
              <p className="doctor__speciality">{doctor.speciality}</p>
              <p className="doctor__intro">{doctor.intro}</p>
              <ButtonLink
                href="#appointment"
                variant="secondary"
                onClick={() => onBook(doctor.department)}
              >
                Book an Appointment
                <span className="visually-hidden"> with {doctor.name}</span>
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
