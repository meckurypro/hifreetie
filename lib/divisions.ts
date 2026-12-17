import { BriefcaseBusiness, CalendarHeart, GraduationCap, Leaf, MessagesSquare, Plane, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Service } from "@/lib/types";

/** Each line of work has its own colour mood. `deep` carries ivory text, `mid` and `soft` colour the artwork, `tint` is the pale page background. */
export type Tone = { deep: string; mid: string; soft: string; tint: string };

/**
 * Hifreety's lines of work. Each one has its own page at /services/<slug>.
 * `db` must match `site_services.division`: that is how a service finds its page.
 * To add a line of work, add an entry here (and artwork in DivisionArt) and its services in the database.
 * The home page, /services, footer and sitemap follow. Photos are set in the Hifreety admin console: Website, then Photos.
 */
export type Division = { slug: string; db: string; name: string; short: string; intro: string; topic: string; action: string; Icon: LucideIcon; tone: Tone };

export const DIVISIONS: Division[] = [
  { slug: "travel", db: "Tourism & Travel", name: "Travel and tours", short: "Trips planned around your budget.", Icon: Plane, topic: "Tourism and travel", action: "Plan a trip",
    intro: "Holidays, family trips and group excursions, within Nigeria and abroad, planned around your budget.", tone: { deep: "#0B3340", mid: "#14566A", soft: "#8FB9C2", tint: "#EDF4F5" } },
  { slug: "event-planning", db: "Event Planning", name: "Event planning", short: "Weddings, ceremonies and company events.", Icon: CalendarHeart, topic: "Event planning", action: "Plan an event",
    intro: "Weddings, naming ceremonies, company events, exhibitions and private celebrations.", tone: { deep: "#3A1226", mid: "#6B2445", soft: "#D9A0B4", tint: "#FAF0F2" } },
  { slug: "catering", db: "Food & Catering", name: "Food and catering", short: "Catering for events, offices and homes.", Icon: UtensilsCrossed, topic: "Food and catering", action: "Plan a menu",
    intro: "Catering for events, offices and private occasions, priced for your date, guests and menu.", tone: { deep: "#5A2410", mid: "#97431F", soft: "#E9B48F", tint: "#FCF2EA" } },
  { slug: "education", db: "Education & Training", name: "Education and training", short: "Montessori and parent workshops.", Icon: GraduationCap, topic: "Education and training", action: "Join a workshop",
    intro: "Practical workshops for teachers, caregivers and parents of young children.", tone: { deep: "#3C3A10", mid: "#6F6A1E", soft: "#D8CE86", tint: "#F8F5E6" } },
  { slug: "counselling", db: "Guidance & Counselling", name: "Guidance and counselling", short: "Private one-to-one sessions.", Icon: MessagesSquare, topic: "Guidance and counselling", action: "Book a session",
    intro: "Private, confidential conversations about personal, family and career questions.", tone: { deep: "#262746", mid: "#45477A", soft: "#AFB1D6", tint: "#F1F1F8" } },
  { slug: "business-advice", db: "Business Services", name: "Business advice", short: "Help to start or grow a business.", Icon: BriefcaseBusiness, topic: "Business services", action: "Get advice",
    intro: "Clear, practical help with your idea, structure, pricing and next steps.", tone: { deep: "#083526", mid: "#14604A", soft: "#95C3AE", tint: "#EDF5F0" } },
];

/** The shop sits beside the services wherever they are listed. */
export const HERBAL = { slug: "herbal", name: "Herbal wellness", short: "Drinks, tonics and capsules.", action: "Visit the shop", Icon: Leaf, href: "/shop", tone: { deep: "#23401A", mid: "#42702F", soft: "#B5CF9B", tint: "#F1F6EB" } as Tone };

/** Button wording for each bookable service. Anything not listed says "Book this". */
const BOOK_LABEL: Record<string, string> = {
  "trip-planning-session": "Plan my trip",
  "event-planning-consultation": "Plan my event",
  "montessori-teacher-training": "Book my place",
  "parent-caregiver-workshop": "Book my place",
  "guidance-counselling-session": "Book my session",
  "business-advisory-session": "Book my session",
};
export const bookLabel = (slug: string) => BOOK_LABEL[slug] ?? "Book this";

export const divisionHref = (d: Pick<Division, "slug">) => `/services/${d.slug}`;
export const divisionOf = (s: Pick<Service, "division">) => DIVISIONS.find((d) => d.db === s.division);
