import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalLayout title="Terms of Service" intro="The rules for using this website and buying from Hifreety.">
      <p>These terms govern your use of this website and any purchase or booking you make through it. By placing an order or booking a service you agree to them. If you do not agree, please do not use the site to buy.</p>

      <h2>1. Who we are</h2>
      <p>This website is operated by <strong>{siteConfig.legalName}</strong>, a private company limited by shares registered in Nigeria under the Companies and Allied Matters Act 2020 (RC {siteConfig.rc}). Our office is at {siteConfig.address}. Contact us on <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a> or <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>

      <h2>2. Using the website</h2>
      <p>You agree to use the site lawfully and not to interfere with its operation, attempt to gain unauthorised access, submit false information, or use automated tools to scrape or place orders. You must be at least 18 years old, or have a parent or guardian's consent, to place an order.</p>

      <h2>3. Products</h2>
      <ul>
        <li>We describe and photograph products as accurately as we can. Colours, packaging and illustrations may differ slightly from what you receive.</li>
        <li>Herbal supplements are food supplements. They are not medicines and are not intended to diagnose, treat, cure or prevent any disease. Please read our <Link href="/disclaimer">Health Disclaimer</Link>.</li>
        <li>Products are offered while stock lasts. If an item you ordered becomes unavailable we will tell you and refund you in full for that item.</li>
      </ul>

      <h2>4. Services and bookings</h2>
      <p>Paying for a service secures a booking request. We will contact you by phone or email to confirm the date, time, format (online or in person) and any other details. If we cannot provide the service at a time that suits you, we will offer an alternative or a full refund. Some services are quote-only and are not charged online.</p>

      <h2>5. Prices and payment</h2>
      <ul>
        <li>All prices are in Nigerian Naira (₦). Delivery fees, if any, are shown at checkout before you pay.</li>
        <li>Payments are processed by <strong>Paystack</strong>. We do not receive or store your card or bank details. Paystack's own terms and privacy policy apply to your payment.</li>
        <li>We may correct pricing errors. If a price was clearly wrong, we will contact you and give you the choice to proceed at the correct price or cancel with a full refund.</li>
        <li>An order is accepted when we receive confirmation of successful payment from Paystack.</li>
      </ul>

      <h2>6. Delivery</h2>
      <p>Delivery is covered in our <Link href="/shipping">Shipping and Delivery policy</Link>. Risk in the goods passes to you when they are delivered to the address you gave us.</p>

      <h2>7. Cancellations, returns and refunds</h2>
      <p>Our <Link href="/refunds">Refunds and Returns policy</Link> forms part of these terms. Nothing in these terms limits any right you have under Nigerian consumer protection law.</p>

      <h2>8. Intellectual property</h2>
      <p>The Hifreety name, logo, text, images and design of this site belong to {siteConfig.legalName} or its licensors. You may not copy, reproduce or use them commercially without our written permission.</p>

      <h2>9. Our responsibility to you</h2>
      <p>We will provide products and services with reasonable care and skill. We are not liable for loss that was not a foreseeable result of our breach, for events outside our reasonable control (such as network failures, strikes, severe weather or transport disruption), or for misuse of products contrary to their instructions. Nothing in these terms excludes liability that cannot lawfully be excluded, including for fraud.</p>

      <h2>10. Personal data</h2>
      <p>We handle your personal data as described in our <Link href="/privacy">Privacy Policy</Link>.</p>

      <h2>11. Changes</h2>
      <p>We may update these terms from time to time. The version published on this page when you place an order applies to that order.</p>

      <h2>12. Governing law and disputes</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria. Please contact us first so we can try to resolve any complaint informally. If we cannot, the courts of Lagos State have jurisdiction, subject to any mandatory rights you have as a consumer.</p>

      <h2>13. Contact</h2>
      <p>Questions about these terms? Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
    </LegalLayout>
  );
}
