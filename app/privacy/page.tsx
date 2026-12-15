import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" intro="What we collect, why we collect it and how we look after it.">
      <p>{siteConfig.legalName} (&ldquo;Hifreety&rdquo;, &ldquo;we&rdquo;) respects your privacy. This policy explains how we process personal data under the Nigeria Data Protection Act 2023 (NDPA) and other applicable law. We are the data controller for the information described below.</p>

      <h2>1. Data we collect</h2>
      <ul>
        <li><strong>Order and booking details:</strong> your name, email address, phone number, delivery address (for physical goods), order contents, order notes and order status.</li>
        <li><strong>Enquiry details:</strong> your name, email, optional phone number and the message you send through our contact form.</li>
        <li><strong>Payment information:</strong> payments are made on Paystack's secure pages. We receive only the payment status, amount, channel (for example card or bank transfer) and reference. We never see or store your full card number or PIN.</li>
        <li><strong>Technical data:</strong> basic information such as IP address and browser type that our hosting provider processes to deliver the site and keep it secure.</li>
        <li><strong>Your cart:</strong> the contents of your cart are kept in your own browser's local storage so it is still there when you return. It is not sent to us until you check out.</li>
      </ul>

      <h2>2. Why we use it and our lawful basis</h2>
      <ul>
        <li>To process and deliver your order, confirm your booking and contact you about it (performance of a contract).</li>
        <li>To reply to your enquiries (your consent and our legitimate interest in running our business).</li>
        <li>To prevent fraud and keep our systems secure, and to keep financial records (legitimate interest and legal obligation).</li>
        <li>To send you occasional offers and news, only if you ticked the optional box (consent). You can withdraw it at any time.</li>
      </ul>

      <h2>3. Who we share it with</h2>
      <p>We do not sell your personal data. We share it only with service providers who help us run the business, under appropriate safeguards:</p>
      <ul>
        <li><strong>Paystack</strong>, to process your payment.</li>
        <li><strong>Supabase</strong>, which hosts our database.</li>
        <li><strong>Vercel</strong>, which hosts this website.</li>
        <li>Delivery and logistics partners, who receive your name, phone number and address so they can deliver your order.</li>
        <li>Regulators, courts or law enforcement where the law requires it.</li>
      </ul>
      <p>Some of these providers process data outside Nigeria. Where that happens we rely on appropriate safeguards as required by the NDPA.</p>

      <h2>4. How long we keep it</h2>
      <p>We keep order and payment records for as long as needed to fulfil your order and to meet tax, accounting and legal requirements, generally up to six years. Enquiries are kept for as long as needed to deal with them and for a reasonable period afterwards. We then delete or anonymise the data.</p>

      <h2>5. Your rights</h2>
      <p>Under the NDPA you have the right to access your personal data, have it corrected, have it deleted in certain circumstances, restrict or object to its processing, receive a copy in a portable format, and withdraw consent where we rely on it. To exercise a right, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We may need to verify your identity first.</p>
      <p>If you are unhappy with how we handle your data you can complain to the Nigeria Data Protection Commission (NDPC).</p>

      <h2>6. Security</h2>
      <p>We use encrypted connections (HTTPS), restrict database access to our servers, and rely on the security of Paystack and our hosting providers. No online system is perfectly secure, but we take reasonable steps to protect your data and will notify you and the regulator of a breach where the law requires.</p>

      <h2>7. Cookies and local storage</h2>
      <p>This site uses only what is needed to work: local storage to remember your cart. We do not use advertising or tracking cookies. Paystack may use its own cookies on its payment pages.</p>

      <h2>8. Children</h2>
      <p>This site is not directed at children under 18, and we do not knowingly collect their data. If you think a child has given us data, contact us and we will delete it.</p>

      <h2>9. Changes</h2>
      <p>We may update this policy. The latest version is always on this page, with the date above.</p>

      <h2>10. Contact</h2>
      <p>{siteConfig.legalName}, {siteConfig.address}. Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call {siteConfig.phone}. See also our <Link href="/terms">Terms of Service</Link>.</p>
    </LegalLayout>
  );
}
