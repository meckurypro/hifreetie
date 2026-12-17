import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="font-display font-semibold text-7xl text-gold-dark">404</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">This page has wandered off</h1>
      <p className="mx-auto mt-3 max-w-md text-charcoal/70">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/" className="btn-ink">Go home</Link><Link href="/shop" className="btn-dark-outline">Browse the shop</Link></div>
    </div>
  );
}
