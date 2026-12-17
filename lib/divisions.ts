import { BriefcaseBusiness, CalendarHeart, GraduationCap, MessagesSquare, Plane, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Service } from "@/lib/types";

/**
 * Hifreety's lines of work. Each one has its own page at /services/<slug>.
 * `db` must match `site_services.division`: that is how a service finds its page.
 * To add a line of work, add an entry here and its services in the database. The home page, /services, footer and sitemap follow.
 */
export type Division = { slug: string; db: string; name: string; short: string; title: string; intro: string; topic: string; Icon: LucideIcon };

export const DIVISIONS: Division[] = [
  { slug: "travel", db: "Tourism & Travel", name: "Travel and tours", short: "Trips planned around your budget", Icon: Plane, topic: "Tourism and travel",
    title: "Travel and tours", intro: "Holidays, family trips and group excursions, within Nigeria and abroad, planned around your budget." },
  { slug: "event-planning", db: "Event Planning", name: "Event planning", short: "Weddings, ceremonies and company events", Icon: CalendarHeart, topic: "Event planning",
    title: "Event planning", intro: "Weddings, naming ceremonies, company events, exhibitions and private celebrations." },
  { slug: "catering", db: "Food & Catering", name: "Food and catering", short: "Catering for events, offices and homes", Icon: UtensilsCrossed, topic: "Food and catering",
    title: "Food and catering", intro: "Catering for events, offices and private occasions, priced for your date, guests and menu." },
  { slug: "education", db: "Education & Training", name: "Education and training", short: "Montessori and parent workshops", Icon: GraduationCap, topic: "Education and training",
    title: "Education and training", intro: "Practical workshops for teachers, caregivers and parents of young children." },
  { slug: "counselling", db: "Guidance & Counselling", name: "Guidance and counselling", short: "Private one-to-one sessions", Icon: MessagesSquare, topic: "Guidance and counselling",
    title: "Guidance and counselling", intro: "Private, confidential conversations about personal, family and career questions." },
  { slug: "business-advice", db: "Business Services", name: "Business advice", short: "Help to start or grow a business", Icon: BriefcaseBusiness, topic: "Business services",
    title: "Business advice", intro: "Clear, practical help with your idea, structure, pricing and next steps." },
];

export const divisionHref = (d: Division) => `/services/${d.slug}`;
export const divisionOf = (s: Pick<Service, "division">) => DIVISIONS.find((d) => d.db === s.division);
