import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { clinic, faqs } from "../data/site.js";

export function Faq() {
  const uid = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__intro" data-reveal>
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title">Before your visit.</h2>
          <p>
            Practical answers about appointments and visiting the clinic. If your question is not
            here, the front desk is happy to help on <a href={clinic.phoneHref}>{clinic.phone}</a>.
          </p>
        </div>
        <div className="accordion" data-reveal>
          {faqs.map((item, index) => {
            const open = openIndex === index;
            const buttonId = `${uid}-q${index}`;
            const panelId = `${uid}-a${index}`;
            return (
              <div className={`accordion__item${open ? " is-open" : ""}`} key={item.q}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} className="accordion__panel" hidden={!open}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
