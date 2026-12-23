// All clinic details below are fictional demonstration content.

export const clinic = {
  name: "Oakwell Clinic",
  address: ["14 Linden Road", "Oakwell Green"],
  phone: "+91 80 0000 0000",
  phoneHref: "tel:+918000000000",
  email: "appointments@oakwell-clinic.example",
  hours: [
    { days: "Monday to Saturday", time: "8:30 am – 8:00 pm" },
    { days: "Sunday", time: "9:00 am – 1:00 pm" },
  ],
};

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    id: "general-medicine",
    name: "General Medicine",
    text: "Consultations for fevers, infections, long-term conditions such as diabetes and blood pressure, and anything you are unsure about.",
  },
  {
    id: "dental-care",
    name: "Dental Care",
    text: "Check-ups, cleaning, fillings and advice on tooth sensitivity or gum problems, with a clear explanation before any treatment.",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    text: "Assessment of rashes, acne, eczema, hair loss and changing moles, with treatment plans that fit your daily routine.",
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    text: "Care for newborns, children and teenagers, including growth checks, vaccinations and help when your child is unwell.",
  },
  {
    id: "womens-health",
    name: "Women's Health",
    text: "Menstrual and hormonal concerns, pregnancy planning, routine screening and private conversations at your own pace.",
  },
  {
    id: "preventive-checkups",
    name: "Preventive Health Checkups",
    text: "Structured checkups with blood tests and a follow-up consultation to go through the results and what they mean for you.",
  },
];

export const doctors = [
  {
    name: "Dr. Thomas Reid",
    speciality: "General Medicine",
    department: "general-medicine",
    intro: "Sees adults with everyday illnesses and long-term conditions, and prefers to spend the first visit understanding your full history.",
    photo: "photo-1758691461935-202e2ef6b69f",
    alt: "Portrait of a grey-haired doctor in a white coat, seated at a desk",
    position: "60% 20%",
  },
  {
    name: "Dr. Clara Sen",
    speciality: "Dermatology",
    department: "dermatology",
    intro: "Focuses on common skin and hair conditions and on explaining treatment options in plain terms, including when no treatment is needed.",
    photo: "photo-1758691462651-611d730c5272",
    alt: "Portrait of a doctor with dark hair and glasses, seated at a consultation desk",
    position: "50% 25%",
  },
  {
    name: "Dr. Daniel Ortiz",
    speciality: "Paediatrics",
    department: "paediatrics",
    intro: "Looks after children from birth to eighteen and makes time for parents' questions about growth, sleep and vaccinations.",
    photo: "photo-1758691463582-11aea602cd4a",
    alt: "Portrait of a doctor with a beard and glasses, arms folded, stethoscope around his neck",
    position: "50% 20%",
  },
];

export const steps = [
  {
    title: "Booking an appointment",
    text: "Request a time online or call the front desk. You will receive a confirmation with the doctor's name and anything you should bring, such as previous reports or a list of current medicines.",
  },
  {
    title: "Your first consultation",
    text: "Consultations are booked for twenty minutes, so there is time to talk through your symptoms and history before any examination. You are welcome to bring a family member with you.",
  },
  {
    title: "A plan made with you",
    text: "Your doctor explains what they think is happening, the options available and the reasons for any tests. Nothing is arranged until you have agreed to it.",
  },
  {
    title: "Follow-up support",
    text: "Test results are discussed with you by a doctor, not just sent by message. If you need a follow-up visit or a referral to a specialist, the front desk will arrange it before you leave.",
  },
];

export const faqs = [
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Appointments are recommended so that a doctor is available when you arrive. Walk-in patients are seen between 9:00 and 11:00 am on weekdays, in order of arrival.",
  },
  {
    q: "What should I bring to my first visit?",
    a: "Please bring a photo ID, any previous prescriptions or test reports, and a list of medicines you currently take, including supplements.",
  },
  {
    q: "How long does a consultation take?",
    a: "Most consultations last about twenty minutes. Preventive health checkups take longer because they include blood tests; we will tell you the expected time when you book.",
  },
  {
    q: "How do I cancel or change an appointment?",
    a: "Call the front desk at least two hours before your appointment and we will move it to another time that suits you.",
  },
  {
    q: "Is the clinic accessible for wheelchair users?",
    a: "Yes. The entrance is step-free, all consultation rooms are on the ground floor and there is an accessible toilet. Let us know when booking if you need any other help during your visit.",
  },
  {
    q: "What should I do in a medical emergency?",
    a: "Oakwell Clinic is not an emergency service. For chest pain, difficulty breathing, severe bleeding or any life-threatening situation, call your local emergency number or go to the nearest hospital emergency department.",
  },
];
