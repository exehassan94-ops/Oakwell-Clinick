import { useCallback, useRef, useState } from "react";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { InfoStrip } from "./components/InfoStrip.jsx";
import { About } from "./components/About.jsx";
import { Services } from "./components/Services.jsx";
import { Doctors } from "./components/Doctors.jsx";
import { Experience } from "./components/Experience.jsx";
import { Booking } from "./components/Booking.jsx";
import { Faq } from "./components/Faq.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";
import { useReveal } from "./hooks/useReveal.js";

export function App() {
  const [department, setDepartment] = useState("");
  const bookingField = useRef(null);
  useReveal();

  // Links still point at #appointment, so booking works by plain navigation too.
  const chooseDepartment = useCallback((id) => {
    setDepartment(id);
    requestAnimationFrame(() => bookingField.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <InfoStrip />
        <About />
        <Services onBook={chooseDepartment} />
        <Doctors onBook={chooseDepartment} />
        <Experience />
        <Booking department={department} onDepartmentChange={setDepartment} firstFieldRef={bookingField} />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
