import { WhatsAppIcon } from "@/components/Icons";
import { siteConfig, whatsappHref } from "@/lib/config";

/** Shown instead of Add to cart while a product has no price: opens WhatsApp with the product name already typed. */
export function AskPrice({ name, className = "btn-ink w-full" }: { name: string; className?: string }) {
  return (
    <a className={className} target="_blank" rel="noopener noreferrer" href={whatsappHref(siteConfig.phone, `Hello Hifreety, please send me the price of ${name}.`)}>
      <WhatsAppIcon className="h-5 w-5" /> Ask for the price
    </a>
  );
}
