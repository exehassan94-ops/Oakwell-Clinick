import { photos } from "../data/photos.js";
import { Photo } from "./Photo.jsx";

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media" data-reveal>
          <Photo
            {...photos.hallway}
            ratio={4 / 5}
            className="about__photo-main"
            sizes="(min-width: 960px) 36vw, 70vw"
          />
          <Photo
            {...photos.waiting}
            ratio={1}
            className="about__photo-inset"
            sizes="(min-width: 960px) 20vw, 45vw"
          />
        </div>
        <div className="about__copy">
          <div data-reveal>
            <p className="eyebrow">About the clinic</p>
            <h2 id="about-title">A neighbourhood clinic that makes time for each patient.</h2>
          </div>
          <div className="prose" data-reveal>
            <p>
              Oakwell Clinic brings general practice and several specialities under one roof, so
              families can see the doctor they need without travelling across the city. Many
              patients come to us for one concern and stay because their records, doctors and
              follow-ups are all in the same place.
            </p>
            <p>
              We schedule fewer appointments per hour than most busy practices. That leaves room to
              listen, examine properly and explain what we find before suggesting any test or
              treatment.
            </p>
          </div>
          <dl className="about__points" data-reveal>
            <div>
              <dt>Unhurried consultations</dt>
              <dd>Twenty-minute appointments as standard, longer for checkups and complex histories.</dd>
            </div>
            <div>
              <dt>Clear explanations</dt>
              <dd>Your doctor will tell you what each test is for and what the results mean.</dd>
            </div>
            <div>
              <dt>Accessible by design</dt>
              <dd>Step-free entrance, ground-floor rooms and an accessible toilet.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
