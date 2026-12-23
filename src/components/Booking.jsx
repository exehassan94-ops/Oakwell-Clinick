import { useId, useMemo, useRef, useState } from "react";
import { CircleAlert, CircleCheck, Info, Phone } from "lucide-react";
import { clinic, services } from "../data/site.js";

const BOOKING_WINDOW_DAYS = 60;
const departments = [...services.map((s) => ({ value: s.id, label: s.name })), { value: "unsure", label: "Not sure yet" }];
const empty = { name: "", phone: "", department: "", date: "", time: "" };

function toDateValue(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, "0");
  return `${((h + 11) % 12) + 1}:${m} ${h < 12 ? "am" : "pm"}`;
}

/** Half-hour slots within opening hours. Same-day slots start at least an hour from now. */
function slotsFor(value, now) {
  if (!value) return [];
  const date = parseDate(value);
  const [open, close] = date.getDay() === 0 ? [9 * 60, 13 * 60] : [8 * 60 + 30, 20 * 60];
  const isToday = value === toDateValue(now);
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 60 : 0;
  const slots = [];
  for (let t = open; t + 30 <= close; t += 30) {
    if (t >= earliest) slots.push({ value: String(t), label: formatTime(t) });
  }
  return slots;
}

function validate(values, now) {
  const errors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Enter your full name.";
  else if (name.length < 2 || !/^[\p{L}][\p{L} .'-]*$/u.test(name)) {
    errors.name = "Use letters only, for example Priya Sharma.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) errors.phone = "Enter a contact number so the clinic can confirm.";
  else if (!/^[+\d\s()-]+$/.test(values.phone) || digits.length < 10 || digits.length > 13) {
    errors.phone = "Enter a valid phone number with 10 to 13 digits.";
  }

  if (!values.department) errors.department = "Choose a department, or select “Not sure yet”.";

  const today = toDateValue(now);
  const last = new Date(now);
  last.setDate(last.getDate() + BOOKING_WINDOW_DAYS);
  if (!values.date) errors.date = "Choose a preferred date.";
  else if (values.date < today) errors.date = "Choose today or a later date.";
  else if (values.date > toDateValue(last)) errors.date = `Choose a date within the next ${BOOKING_WINDOW_DAYS} days.`;
  else if (slotsFor(values.date, now).length === 0) errors.date = "No times are left on this date. Choose another day.";

  if (!errors.date && !values.time) errors.time = "Choose a preferred time.";
  else if (values.date && !errors.date && !slotsFor(values.date, now).some((s) => s.value === values.time)) {
    errors.time = "This time is no longer available. Choose another.";
  }
  return errors;
}

const order = ["name", "phone", "department", "date", "time"];

export function Booking({ department, onDepartmentChange, firstFieldRef }) {
  const uid = useId();
  const [fields, setFields] = useState(empty);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("editing");
  const [summary, setSummary] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const refs = useRef({});
  const resultRef = useRef(null);

  // The department is lifted to App so service and doctor links can preselect it.
  const values = { ...fields, department };
  const now = new Date();
  const today = toDateValue(now);
  const lastDay = new Date(now);
  lastDay.setDate(lastDay.getDate() + BOOKING_WINDOW_DAYS);
  const errors = validate(values, now);
  const slots = useMemo(() => slotsFor(fields.date, new Date()), [fields.date]);

  function update(name, value) {
    if (name === "department") return onDepartmentChange(value);
    setFields((current) => {
      const next = { ...current, [name]: value };
      if (name === "date" && !slotsFor(value, new Date()).some((s) => s.value === current.time)) next.time = "";
      return next;
    });
  }

  function fieldProps(name) {
    const invalid = Boolean(touched[name] && errors[name]);
    return {
      id: `${uid}-${name}`,
      name,
      value: values[name],
      onChange: (e) => update(name, e.target.value),
      onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? `${uid}-${name}-error` : undefined,
      ref: (node) => {
        refs.current[name] = node;
        if (name === "name" && firstFieldRef) firstFieldRef.current = node;
      },
    };
  }

  function errorFor(name) {
    if (!touched[name] || !errors[name]) return null;
    return (
      <p className="field__error" id={`${uid}-${name}-error`}>
        <CircleAlert size={15} aria-hidden="true" />
        {errors[name]}
      </p>
    );
  }

  function submit(event) {
    event.preventDefault();
    setTouched(Object.fromEntries(order.map((n) => [n, true])));
    const invalid = order.filter((n) => errors[n]);
    if (invalid.length) {
      setAnnouncement(`Please check ${invalid.length === 1 ? "1 field" : `${invalid.length} fields`} before continuing.`);
      refs.current[invalid[0]]?.focus();
      return;
    }
    // Demonstration only: nothing is sent or stored. Keep just what the summary shows.
    setSummary({
      department: departments.find((d) => d.value === department)?.label,
      date: parseDate(fields.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
      time: formatTime(Number(fields.time)),
    });
    setFields(empty);
    setTouched({});
    setAnnouncement("");
    setStatus("done");
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  function reset() {
    setSummary(null);
    onDepartmentChange("");
    setStatus("editing");
    requestAnimationFrame(() => refs.current.name?.focus());
  }

  return (
    <section className="section booking" id="appointment" aria-labelledby="booking-title">
      <div className="container booking__grid">
        <div className="booking__intro" data-reveal>
          <p className="eyebrow">Appointments</p>
          <h2 id="booking-title">Request an appointment.</h2>
          <p>
            Tell us when you would like to come in. The front desk would normally call you back
            within working hours to confirm a time with the right doctor.
          </p>
          <div className="demo-note demo-note--block" role="note">
            <Info size={18} aria-hidden="true" />
            <p>
              <strong>This form is a demonstration.</strong> It does not create a real appointment,
              and nothing you enter is sent, saved or shared.
            </p>
          </div>
          <p className="booking__phone">
            <Phone size={16} aria-hidden="true" />
            <span>Prefer to call? <a href={clinic.phoneHref}>{clinic.phone}</a></span>
          </p>
        </div>

        <div className="booking__panel">
          {status === "done" ? (
            <div className="booking__result" ref={resultRef} tabIndex={-1} aria-labelledby={`${uid}-result`}>
              <CircleCheck size={28} aria-hidden="true" />
              <h3 id={`${uid}-result`}>Your request looks complete</h3>
              <p>
                In a live version, the clinic would now contact you to confirm
                {summary?.department && summary.department !== "Not sure yet" ? ` your ${summary.department} appointment` : " your appointment"}
                {" "}on {summary?.date} at {summary?.time}.
              </p>
              <p className="booking__result-note">
                Because this is a demonstration, no appointment has been made and your details have
                already been cleared from the page.
              </p>
              <button type="button" className="btn btn--secondary" onClick={reset}>Make another request</button>
            </div>
          ) : (
            <form className="booking__form" noValidate onSubmit={submit}>
              <div className="field">
                <label htmlFor={`${uid}-name`}>Full name</label>
                <input type="text" autoComplete="name" {...fieldProps("name")} />
                {errorFor("name")}
              </div>
              <div className="field">
                <label htmlFor={`${uid}-phone`}>Contact number</label>
                <input type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98450 12345" {...fieldProps("phone")} />
                {errorFor("phone")}
              </div>
              <div className="field field--wide">
                <label htmlFor={`${uid}-department`}>Preferred department</label>
                <select {...fieldProps("department")}>
                  <option value="">Select a department</option>
                  {departments.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
                {errorFor("department")}
              </div>
              <div className="field">
                <label htmlFor={`${uid}-date`}>Preferred date</label>
                <input type="date" min={today} max={toDateValue(lastDay)} {...fieldProps("date")} />
                {errorFor("date")}
              </div>
              <div className="field">
                <label htmlFor={`${uid}-time`}>Preferred time</label>
                <select disabled={!fields.date || slots.length === 0} {...fieldProps("time")}>
                  <option value="">{fields.date ? (slots.length ? "Select a time" : "No times left") : "Choose a date first"}</option>
                  {slots.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                {errorFor("time")}
              </div>
              <div className="booking__submit field--wide">
                <button type="submit" className="btn btn--primary">Request Appointment</button>
                <p className="booking__hint">All fields are required.</p>
              </div>
              <p className="visually-hidden" aria-live="polite">{announcement}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
