import { CalendarCheck, Clock, MapPin, Phone } from "lucide-react";
import { clinic } from "../data/site.js";

export function InfoStrip() {
  return (
    <section className="info-strip" aria-label="Clinic information">
      <div className="container">
        <dl className="info-strip__list">
          <div>
            <dt><Clock size={18} aria-hidden="true" />Opening hours</dt>
            {clinic.hours.map((h) => (
              <dd key={h.days}>{h.days.replace("Monday to Saturday", "Mon – Sat")}: {h.time}</dd>
            ))}
          </div>
          <div>
            <dt><MapPin size={18} aria-hidden="true" />Location</dt>
            <dd>{clinic.address.join(", ")}</dd>
            <dd><a href="#contact">Directions and parking</a></dd>
          </div>
          <div>
            <dt><Phone size={18} aria-hidden="true" />Front desk</dt>
            <dd><a href={clinic.phoneHref}>{clinic.phone}</a></dd>
            <dd>Answered during opening hours</dd>
          </div>
          <div>
            <dt><CalendarCheck size={18} aria-hidden="true" />Appointments</dt>
            <dd>Book online or by phone</dd>
            <dd>Walk-ins weekdays, 9:00 – 11:00 am</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
