import { Clock } from "lucide-react";
import { clinic } from "../data/site.js";
import { photos } from "../data/photos.js";
import { ButtonLink } from "./Button.jsx";
import { Photo } from "./Photo.jsx";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Multi-speciality clinic</p>
          <h1 id="hero-title">Thoughtful care for every stage of life.</h1>
          <p className="hero__lead">
            Personalised medical care, experienced healthcare professionals and a comfortable
            environment for you and your family.
          </p>
          <div className="hero__actions">
            <ButtonLink href="#appointment">Book an Appointment</ButtonLink>
            <ButtonLink href="#services" variant="secondary">Explore Our Services</ButtonLink>
          </div>
          <p className="hero__hours">
            <Clock size={16} aria-hidden="true" />
            <span>
              Open {clinic.hours[0].days}, {clinic.hours[0].time}
            </span>
          </p>
        </div>
        <figure className="hero__media">
          <Photo
            {...photos.hero}
            ratio={4 / 5}
            priority
            position="62% 40%"
            sizes="(min-width: 960px) 44vw, 100vw"
          />
        </figure>
      </div>
    </section>
  );
}
