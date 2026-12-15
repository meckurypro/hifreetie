import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Health Disclaimer", alternates: { canonical: "/disclaimer" } };

export default function Disclaimer() {
  return (
    <LegalLayout title="Health Disclaimer" intro="Please read this before using any herbal product or wellness information from Hifreety.">
      <p>Hifreety&rsquo;s herbal products are sold as food supplements and herbal teas. They are <strong>not medicines</strong>, and they are not intended to diagnose, treat, cure or prevent any disease or medical condition.</p>

      <h2>Talk to a professional first</h2>
      <p>Speak to your doctor or pharmacist before using any herbal product if you:</p>
      <ul>
        <li>are pregnant, trying to conceive or breastfeeding;</li>
        <li>take prescription or over-the-counter medicines, since herbs can interact with them;</li>
        <li>have a medical condition, or are due to have surgery;</li>
        <li>are giving the product to a child.</li>
      </ul>

      <h2>Use as directed</h2>
      <p>Follow the serving suggestions on the pack. Do not exceed the suggested amount. Stop use and seek medical advice if you experience any adverse reaction. Check the ingredients list for anything you are allergic or sensitive to. Keep products sealed, cool and dry, and out of reach of children.</p>

      <h2>Information on this site</h2>
      <p>Content on this website is for general information only and is not medical advice. Individual results vary. Never delay or disregard professional medical advice because of something you read here.</p>

      <h2>Regulatory information</h2>
      <p>Where a product carries a NAFDAC registration number, it is shown on that product&rsquo;s page. If you have questions about a product&rsquo;s status, please <Link href="/contact">contact us</Link> or call {siteConfig.phone}.</p>
    </LegalLayout>
  );
}
