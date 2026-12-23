import { steps } from "../data/site.js";
import { photos } from "../data/photos.js";
import { Photo } from "./Photo.jsx";

export function Experience() {
  return (
    <section className="section experience" aria-labelledby="experience-title">
      <div className="container experience__grid">
        <div className="experience__aside">
          <div data-reveal>
            <p className="eyebrow">Your visit</p>
            <h2 id="experience-title">What to expect when you visit.</h2>
            <p className="experience__lead">
              From the first call to your follow-up, you will know who you are seeing, why, and
              what happens next.
            </p>
          </div>
          <Photo
            {...photos.support}
            ratio={3 / 2}
            className="experience__photo"
            sizes="(min-width: 960px) 34vw, 100vw"
          />
        </div>
        <ol className="steps" data-reveal>
          {steps.map((step, index) => (
            <li key={step.title} className="step">
              <span className="step__number" aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
