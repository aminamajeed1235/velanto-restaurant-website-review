import Link from 'next/link'

export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">THE CUT PRICE</span><h1>We couldn&apos;t find that page.</h1><p>Try another department or head back to the catalogue.</p><Link className="button button-primary" href="/collections/all">Browse all finds</Link></main>
}
