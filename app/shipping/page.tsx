import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Shipping and Delivery", alternates: { canonical: "/shipping" } };

export default function Shipping() {
  return (
    <LegalLayout title="Shipping and Delivery" intro="How and when your order reaches you.">
      <h2>Where we deliver</h2>
      <p>We deliver physical products across Nigeria. Enter your full address, city and state at checkout so we can reach you.</p>

      <h2>Delivery fees</h2>
      <p>If a delivery fee applies it is shown at checkout before you pay. It is added to your order total and paid through Paystack.</p>

      <h2>Timing</h2>
      <ul>
        <li>We prepare orders after payment is confirmed and will contact you on the phone number you gave us to arrange delivery.</li>
        <li>Delivery times depend on your location and our delivery partners. We will give you an estimate when we call.</li>
        <li>Please keep your phone reachable. If we cannot reach you after reasonable attempts, we may hold the order and contact you by email.</li>
      </ul>

      <h2>Receiving your order</h2>
      <p>Check your package on delivery. If it is damaged or incorrect, follow the steps in our <Link href="/refunds">Refunds and Returns policy</Link>.</p>

      <h2>Services</h2>
      <p>Bookings for services have no delivery. We confirm the date, time and format with you after payment.</p>

      <h2>Questions</h2>
      <p>Call {siteConfig.phone} or email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
    </LegalLayout>
  );
}
