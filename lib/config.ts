export const siteConfig = {
  name: "Hifreety",
  legalName: "Hifreety Resources Ltd",
  rc: "9991213",
  tin: "2622456671725",
  tagline: "Building experiences. Creating value. Transforming lives.",
  motto: "Excellence in every experience.",
  description:
    "Hifreety Resources Ltd is a Lagos-based multi-sector enterprise: herbal supplements, tourism and travel, food and catering, education and training, event planning and business services.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "favourmorah888@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+234 814 581 9343",
  address: "No 1, Brown Close, Aguda, Surulere, Lagos State, Nigeria",
  ceo: "Counsellor Mrs. Morah Favour C. Makuachukwu",
  lastUpdated: "15 December 2026",
};

export const telHref = (phone: string) => "tel:" + phone.replace(/[^+\d]/g, "");
export const whatsappHref = (phone: string, text = "Hello Hifreety, I would like to make an enquiry.") =>
  `https://wa.me/${phone.replace(/[^\d]/g, "")}?text=${encodeURIComponent(text)}`;

export const NIGERIAN_STATES = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT (Abuja)","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara",
];
