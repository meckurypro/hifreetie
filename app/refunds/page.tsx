import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "Refunds and Returns", alternates: { canonical: "/refunds" } };

export default function Refunds() {
  return (
    <LegalLayout title="Refunds and Returns" intro="What happens if something is wrong, or you change your plans.">
      <h2>Products</h2>
      <p>Because herbal supplements are consumable and sealed for hygiene and safety, we cannot accept returns of opened or used products unless they are faulty.</p>
      <ul>
        <li><strong>Damaged, defective or wrong item:</strong> contact us within <strong>48 hours</strong> of delivery with your order reference and a photo. We will replace the item or refund you in full, including delivery.</li>
        <li><strong>Unopened items:</strong> if you change your mind, contact us within <strong>48 hours</strong> of delivery. If the product is sealed and unused, we will agree a return with you. You pay the return delivery cost, and we refund the product price once it reaches us in good condition.</li>
        <li><strong>Out of stock after payment:</strong> we will refund you in full for the unavailable item.</li>
      </ul>

      <h2>Services and bookings</h2>
      <ul>
        <li><strong>Cancel or reschedule:</strong> tell us at least <strong>48 hours</strong> before your session and we will reschedule it or refund you in full.</li>
        <li><strong>Less than 48 hours&rsquo; notice, or no-show:</strong> the fee may be non-refundable because we have reserved time for you. We will always consider genuine emergencies.</li>
        <li><strong>If we cancel or cannot deliver:</strong> you receive a full refund or a new date of your choice.</li>
        <li><strong>Training and workshops:</strong> you may transfer your place to another person with prior notice.</li>
      </ul>

      <h2>How refunds are paid</h2>
      <p>Approved refunds are returned to your original payment method through Paystack. Timing depends on your bank or card issuer and is usually 5 to 10 working days after we approve the refund.</p>

      <h2>How to ask for a refund</h2>
      <p>Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call {siteConfig.phone} with your order reference (it looks like HFR-XXXXXXXX) and a short description. This policy does not affect your statutory rights. See also our <Link href="/terms">Terms of Service</Link>.</p>
    </LegalLayout>
  );
}
