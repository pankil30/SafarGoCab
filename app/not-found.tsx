import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="kicker">404</p>
      <h1 className="title mt-3">This road doesn&apos;t exist</h1>
      <p className="mt-3 text-slate-600">The page you are looking for may have moved.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-taxi">Go home</Link>
        <Link href="/most-popular-routes" className="btn-line">Browse routes</Link>
      </div>
    </section>
  );
}
