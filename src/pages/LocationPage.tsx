import { Link, Navigate } from 'react-router-dom'
import { business } from '@/data/siteContent'
import { getLocationBySlug, TRARALGON_LINK } from '@/data/locations'
import { useInView } from '@/hooks/useInView'
import { Seo } from '@/components/Seo'
import { Picture } from '@/components/Picture'
import {
  buildGraph,
  businessNode,
  webPageNode,
  breadcrumbNode,
  articleFaqNode,
  localAreaServiceNode,
} from '@/data/schema'

const BASE = 'https://langrestorations.com.au'
const link = 'text-red-400 underline underline-offset-2 hover:text-red-300 transition-colors'

function FadeIn({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView()
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}
    >
      {children}
    </div>
  )
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-5 scroll-mt-24">
      {children}
    </h2>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-zinc-400 leading-relaxed text-lg mb-4">{children}</p>
}

export function LocationPage({ slug }: { slug: string }) {
  const loc = getLocationBySlug(slug)
  if (!loc) return <Navigate to="/motorbike-shop-traralgon" replace />

  const url = `${BASE}/motorbike-shop-${loc.slug}`
  const heroImg = '/images/services/vintage-restoration.jpg'

  // Related location pages to cross-link (named towns + the Traralgon page).
  const nearbyLinks = [
    ...loc.nearby
      .map(getLocationBySlug)
      .filter((l): l is NonNullable<typeof l> => Boolean(l))
      .map((l) => ({ town: l.town, href: `/motorbike-shop-${l.slug}` })),
    TRARALGON_LINK,
  ]

  return (
    <main className="min-h-screen bg-zinc-950">
      <Seo
        title={loc.metaTitle}
        description={loc.metaDescription}
        canonical={url}
        ogTitle={loc.metaTitle}
        ogDescription={loc.metaDescription}
        ogImage={`${BASE}${heroImg}`}
        jsonLd={buildGraph([
          businessNode,
          localAreaServiceNode({ url, town: loc.town, lat: loc.lat, lng: loc.lng }),
          webPageNode({
            url,
            name: loc.metaTitle,
            description: loc.metaDescription,
            image: `${BASE}${heroImg}`,
          }),
          breadcrumbNode([
            { name: 'Home', url: `${BASE}/` },
            { name: `Motorcycle Restoration ${loc.town}`, url },
          ]),
          articleFaqNode(url, loc.faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ])}
      />

      {/* Hero */}
      <section className="relative py-24 sm:py-32 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-6">
                {loc.region} · Serving owners from {loc.town}
              </p>
              <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
                {loc.h1}
              </h1>
              <p className="text-xl text-zinc-400 leading-relaxed mb-8">{loc.heroIntro}</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-black text-sm font-semibold hover:bg-zinc-100 transition-colors"
                >
                  Contact the Workshop
                </Link>
                <Link
                  to="/for-sale"
                  className="inline-flex items-center px-8 py-4 rounded-xl bg-transparent text-white text-sm font-semibold ring-1 ring-zinc-700 hover:ring-zinc-500 hover:bg-zinc-900 transition-all"
                >
                  Bikes for Sale
                </Link>
              </div>
            </div>
            <FadeIn className="rounded-2xl overflow-hidden ring-1 ring-zinc-800 bg-zinc-900">
              <Picture
                src={heroImg}
                alt={`Vintage motorcycle restoration for ${loc.town}, ${loc.region} — Lang Restorations`}
                className="w-full h-full object-cover aspect-[4/3]"
                loading="eager"
                fetchPriority="high"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {loc.intro.map((para) => (
            <P key={para}>{para}</P>
          ))}

          <div className="mt-14">
            <H2 id="local">{loc.localHeading}</H2>
            {loc.localParagraphs.map((para) => (
              <P key={para}>{para}</P>
            ))}
          </div>

          {/* Engine image */}
          <FadeIn className="my-12 rounded-2xl overflow-hidden ring-1 ring-zinc-800 bg-zinc-900">
            <Picture
              src="/images/services/engine-rebuild.jpg"
              alt={`Vintage motorcycle engine rebuild for ${loc.town} owners — Lang Restorations, Traralgon`}
              className="w-full object-cover aspect-video"
              loading="lazy"
            />
          </FadeIn>

          <div className="mt-14">
            <H2 id="what-we-restore">What We Restore</H2>
            <P>
              Lang Restorations is a specialist{' '}
              <Link to="/services/vintage-motorcycle-restoration" className={link}>
                motorcycle restoration
              </Link>{' '}
              workshop — not a high-volume servicing shop. Work includes complete restorations,{' '}
              <Link to="/services/engine-rebuilds" className={link}>engine rebuilds</Link>,{' '}
              <Link to="/services/vapour-blasting" className={link}>vapour blasting</Link>,{' '}
              <Link to="/services/aluminium-repairs" className={link}>aluminium repair</Link>,{' '}
              <Link to="/services/zinc-plating" className={link}>zinc plating</Link>,{' '}
              <Link to="/services/frame-repairs" className={link}>frame repairs</Link> and{' '}
              <Link to="/services/parts-restoration" className={link}>parts restoration</Link>.
            </P>
            <P>
              We work on Japanese classics, vintage motocross two-strokes, mini bikes such as the{' '}
              <Link to="/blog/honda-z50-history-value-buying-guide" className={link}>Honda Z50</Link>,
              larger two-strokes like the{' '}
              <Link to="/blog/honda-cr500-history-jeremy-mcgrath-tribute-for-sale" className={link}>
                Honda CR500
              </Link>
              , and older British motorcycles. See the standard across our{' '}
              <Link to="/builds" className={link}>completed builds</Link>, and if you are weighing up a
              project, our guide to{' '}
              <Link to="/blog/how-much-does-motorcycle-restoration-cost" className={link}>
                how much motorcycle restoration costs
              </Link>{' '}
              is a good starting point.
            </P>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <H2 id="faq">Frequently Asked Questions — {loc.town}</H2>
            <div className="divide-y divide-zinc-800 border-t border-zinc-800 mt-4">
              {loc.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="text-white font-semibold mb-2">{f.q}</h3>
                  <p className="text-zinc-400 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby areas */}
          <div className="mt-16">
            <H2 id="nearby">Other Gippsland Areas We Serve</H2>
            <P>
              Lang Restorations works with motorcycle owners across Gippsland. Explore restoration in
              other nearby areas:
            </P>
            <ul className="flex flex-wrap gap-3 mt-2">
              {nearbyLinks.map((n) => (
                <li key={n.href}>
                  <Link
                    to={n.href}
                    className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-zinc-300 ring-1 ring-zinc-700 hover:ring-zinc-500 hover:bg-zinc-900 transition-all"
                  >
                    Motorcycle Restoration {n.town}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 sm:py-28 bg-zinc-900/30 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
              Restoring a Motorcycle near {loc.town}?
            </h2>
            <p className="text-lg text-zinc-400 leading-relaxed mb-8">
              Whether you have a complete motorcycle, an unfinished project or a bike that has been
              sitting for years, the first step is an honest assessment of what it needs. Get in touch
              to talk it through.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-black text-sm font-semibold hover:bg-zinc-100 transition-colors"
              >
                Contact the Workshop
              </Link>
              <Link
                to="/for-sale"
                className="inline-flex items-center px-8 py-4 rounded-xl bg-transparent text-white text-sm font-semibold ring-1 ring-zinc-700 hover:ring-zinc-500 hover:bg-zinc-900 transition-all"
              >
                View Bikes for Sale
              </Link>
            </div>
            <p className="text-sm text-zinc-600 mt-8">
              Lang Restorations · {business.location} ·{' '}
              <a href={`tel:${business.phone.replace(/\s/g, '')}`} className={link}>
                {business.phone}
              </a>
            </p>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
