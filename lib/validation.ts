import { z } from "zod";

export function normalisePhone(input: string): string | null {
  const s = input.replace(/[\s\-().]/g, "");
  let out = s;
  if (s.startsWith("+")) out = s;
  else if (s.startsWith("00")) out = "+" + s.slice(2);
  else if (s.startsWith("234") && s.length === 13) out = "+" + s;
  else if (s.startsWith("0") && s.length === 11) out = "+234" + s.slice(1);
  return /^\+[0-9]{10,15}$/.test(out) ? out : null;
}

const phone = z
  .string()
  .trim()
  .min(7, "Enter a phone number")
  .transform((v, ctx) => {
    const n = normalisePhone(v);
    if (!n) {
      ctx.addIssue({ code: "custom", message: "Enter a valid phone number, e.g. 0814 581 9343 or +234 814 581 9343" });
      return z.NEVER;
    }
    return n;
  });

const email = z.string().trim().toLowerCase().email("Enter a valid email address").max(254);

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        kind: z.enum(["product", "service"]),
        id: z.string().uuid(),
        quantity: z.number().int().min(1).max(50),
      })
    )
    .min(1, "Your cart is empty")
    .max(40),
  expectedTotalKobo: z.number().int().nonnegative().optional(),
  customer: z.object({
    name: z.string().trim().min(2, "Enter your full name").max(120),
    email,
    phone,
    address: z.string().trim().max(250).optional().default(""),
    city: z.string().trim().max(100).optional().default(""),
    state: z.string().trim().max(60).optional().default(""),
    notes: z.string().trim().max(1000).optional().default(""),
    marketingOptIn: z.boolean().optional().default(false),
  }),
  acceptTerms: z.literal(true, { message: "Please accept the Terms and Privacy Policy" }),
  website: z.string().max(0).optional().default(""),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  email,
  phone: z
    .string()
    .trim()
    .optional()
    .transform((v, ctx) => {
      if (!v) return null;
      const n = normalisePhone(v);
      if (!n) {
        ctx.addIssue({ code: "custom", message: "Enter a valid phone number or leave it blank" });
        return z.NEVER;
      }
      return n;
    }),
  topic: z.string().trim().max(120).optional().default("General enquiry"),
  message: z.string().trim().min(5, "Tell us a little more").max(4000),
  acceptPrivacy: z.literal(true, { message: "Please accept the Privacy Policy" }),
  website: z.string().max(0).optional().default(""),
});
