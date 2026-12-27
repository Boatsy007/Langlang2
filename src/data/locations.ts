// ─── Gippsland service-area / location pages ───────────────────────────────
// Each town page carries genuinely distinct, locally-relevant copy (NOT a
// find-and-replace template) to avoid thin "doorway page" duplication. The
// business itself is in Traralgon — these are honest service-area pages, not
// claims of a physical shopfront in each town.

export interface LocationArea {
  slug: string // URL is /motorbike-shop-<slug>
  town: string
  region: string
  lat: number
  lng: number
  metaTitle: string
  metaDescription: string
  h1: string
  heroIntro: string
  intro: string[]
  localHeading: string
  localParagraphs: string[]
  nearby: string[] // slugs of related location pages to cross-link
  faqs: { q: string; a: string }[]
}

// Cross-link target that is NOT in this list (the original Traralgon page).
export const TRARALGON_LINK = {
  slug: 'traralgon',
  town: 'Traralgon',
  href: '/motorbike-shop-traralgon',
}

export const locationAreas: LocationArea[] = [
  // ── MORWELL ──────────────────────────────────────────────────────────────
  {
    slug: 'morwell',
    town: 'Morwell',
    region: 'Latrobe Valley, Gippsland',
    lat: -38.2355,
    lng: 146.3947,
    metaTitle:
      'Motorcycle Restoration Morwell | Vintage & Classic Bike Restorers — Lang Restorations',
    metaDescription:
      'Vintage, classic and motocross motorcycle restoration for Morwell and the Latrobe Valley. Engine rebuilds, vapour blasting and parts restoration — minutes from Morwell at Lang Restorations, Traralgon.',
    h1: 'Motorcycle Restoration in Morwell',
    heroIntro:
      'Morwell sits right next door to our Traralgon workshop, so for Morwell riders and collectors a specialist vintage motorcycle restorer is barely ten minutes up the highway.',
    intro: [
      'Morwell and the wider Latrobe Valley are full of motorcycles tucked away in sheds — project bikes handed down through families, machines bought years ago with good intentions, and old motocross bikes that stopped running long ago. Lang Restorations gives those bikes a local home, without the project having to be freighted to Melbourne or interstate.',
      'We are a restoration workshop rather than a general service shop, which means we take on the bikes most places turn away: the ones that need engine work, machining, corrosion repair, parts hunting and correct refinishing rather than a quick once-over.',
    ],
    localHeading: 'A restoration workshop on Morwell’s doorstep',
    localParagraphs: [
      'Because Morwell is only a short drive from the workshop, dropping off a bike (or just coming in to talk a project through) is easy — there is no long haul and no need to trust a courier with a rare machine before you have even met the restorer.',
      'The Latrobe Valley has a long mechanical and industrial history, and that shows in the bikes we see from Morwell: well-used, often modified over the decades, and worth bringing back properly. Whether it is a Japanese classic, a vintage two-stroke motocross bike or an old road bike, we assess each one on its own condition before quoting any work.',
    ],
    nearby: ['moe', 'sale'],
    faqs: [
      {
        q: 'Is there a motorcycle restorer near Morwell?',
        a: 'Yes. Lang Restorations is based in Traralgon, around ten minutes from Morwell, and specialises in vintage, classic and motocross motorcycle restoration for the Latrobe Valley.',
      },
      {
        q: 'Can I drop my bike off from Morwell?',
        a: 'Easily — the workshop is a short drive from Morwell. Get in touch first so we can talk through the project and arrange a time to assess the motorcycle.',
      },
      {
        q: 'Do you restore old motocross bikes from the Latrobe Valley?',
        a: 'Yes. Vintage and classic motocross bikes are a core part of our work, including Honda, Yamaha, Kawasaki and Suzuki two-strokes.',
      },
    ],
  },

  // ── MOE ──────────────────────────────────────────────────────────────────
  {
    slug: 'moe',
    town: 'Moe',
    region: 'Latrobe Valley, Gippsland',
    lat: -38.1736,
    lng: 146.268,
    metaTitle:
      'Motorcycle Restoration Moe & Newborough | Vintage & Classic Bike Restorers — Lang Restorations',
    metaDescription:
      'Vintage, classic and motocross motorcycle restoration for Moe, Newborough and west Latrobe Valley. Engine rebuilds, vapour blasting and ground-up restorations at Lang Restorations, Traralgon.',
    h1: 'Motorcycle Restoration in Moe',
    heroIntro:
      'For owners in Moe and Newborough, a specialist vintage motorcycle restoration workshop is about twenty minutes east along the Princes Highway — no need to send a project into Melbourne.',
    intro: [
      'Moe sits at the western end of the Latrobe Valley, where Gippsland starts to climb toward the Baw Baw ranges. It is a town with real heritage — Old Gippstown, the historical park on its doorstep, is a reminder of how much of the region’s past is worth preserving. Old motorcycles are part of that story, and Lang Restorations exists to bring them back properly.',
      'We focus on restoration rather than routine servicing: engine rebuilds, frame and chassis work, vapour blasting, zinc plating, aluminium repair and correct cosmetic refinishing, right through to complete ground-up builds.',
    ],
    localHeading: 'Heritage machines, restored close to home',
    localParagraphs: [
      'The kind of owner who lives near Moe’s heritage attractions often appreciates exactly what a proper restoration involves — originality, correct finishes and mechanical honesty, not just fresh paint over tired parts. That is the standard the workshop is built around.',
      'Being in nearby Traralgon means Moe and Newborough owners get a specialist restorer within easy reach, whether the bike is a running classic that needs refreshing or a long-dormant project that has not turned over in years.',
    ],
    nearby: ['morwell', 'warragul'],
    faqs: [
      {
        q: 'Where is the nearest motorcycle restorer to Moe?',
        a: 'Lang Restorations in Traralgon is roughly twenty minutes from Moe and Newborough, specialising in vintage, classic and motocross motorcycle restoration.',
      },
      {
        q: 'Can you restore a bike that has not run for years?',
        a: 'In many cases, yes. The motorcycle needs to be assessed for engine condition, corrosion, missing parts and overall scope before the work is planned.',
      },
      {
        q: 'Do you do engine rebuilds for Moe owners?',
        a: 'Yes. Engine rebuilding is often central to a restoration and can also be carried out as standalone work depending on the bike.',
      },
    ],
  },

  // ── SALE ─────────────────────────────────────────────────────────────────
  {
    slug: 'sale',
    town: 'Sale',
    region: 'Wellington Shire, Gippsland',
    lat: -38.106,
    lng: 147.073,
    metaTitle:
      'Motorcycle Restoration Sale | Vintage & Classic Bike Restorers — Lang Restorations',
    metaDescription:
      'Vintage, classic and motocross motorcycle restoration for Sale and Wellington Shire. Engine rebuilds, vapour blasting and parts restoration — around 45 minutes away at Lang Restorations, Traralgon.',
    h1: 'Motorcycle Restoration in Sale',
    heroIntro:
      'Sale owners sit at the gateway to the Gippsland Lakes, and a specialist vintage motorcycle restoration workshop is a straightforward drive west — about 45 minutes along the highway in Traralgon.',
    intro: [
      'As the main centre of Wellington Shire, Sale has a strong engineering and aviation streak — RAAF Base East Sale has shaped the town for generations. That mechanical culture tends to produce exactly the sort of owner who wants a motorcycle restored correctly, with attention to how it actually goes together rather than just how it looks.',
      'Lang Restorations takes on the work general workshops usually pass up: complete restorations, engine rebuilds, machining, corrosion and aluminium repair, plating and period-correct finishing.',
    ],
    localHeading: 'A specialist restorer within reach of Sale',
    localParagraphs: [
      'For owners around Sale, the alternative to a Gippsland restorer is usually freighting a bike across Melbourne. Keeping the project in the region means you can see the workshop, meet the person doing the work and discuss the restoration directly — which matters when a bike has real value or history.',
      'From the Lakes district through to Maffra and Stratford, we work with owners who want a motorcycle brought back to a high standard. Transport can be arranged for suitable projects where a drive is not practical.',
    ],
    nearby: ['morwell', 'bairnsdale'],
    faqs: [
      {
        q: 'Is there a motorcycle restorer near Sale?',
        a: 'Lang Restorations in Traralgon is around 45 minutes from Sale and specialises in vintage, classic and motocross motorcycle restoration for Wellington Shire and the Lakes district.',
      },
      {
        q: 'Do I have to drive my bike from Sale to the workshop?',
        a: 'Not necessarily. Many owners drive their project in, but transport can be arranged for suitable restorations if that is easier.',
      },
      {
        q: 'What kinds of motorcycles do you restore?',
        a: 'Japanese classics, vintage motocross two-strokes, mini bikes such as the Honda Z50, and older British motorcycles are all part of our work.',
      },
    ],
  },

  // ── WARRAGUL ─────────────────────────────────────────────────────────────
  {
    slug: 'warragul',
    town: 'Warragul',
    region: 'Baw Baw Shire, West Gippsland',
    lat: -38.162,
    lng: 145.931,
    metaTitle:
      'Motorcycle Restoration Warragul & Drouin | Vintage & Classic Bike Restorers — Lang Restorations',
    metaDescription:
      'Vintage, classic and motocross motorcycle restoration for Warragul, Drouin and Baw Baw Shire. A Gippsland specialist restorer you can reach without driving into Melbourne — Lang Restorations, Traralgon.',
    h1: 'Motorcycle Restoration in Warragul',
    heroIntro:
      'Warragul and Drouin sit on the Melbourne side of Gippsland, and that is exactly why a local specialist matters — you can have a bike restored properly without driving it into the city.',
    intro: [
      'West Gippsland’s dairy country around Warragul and Drouin is one of the fastest-growing parts of the region, with plenty of riders and collectors among the new and established residents. Being closer to Melbourne, it is tempting to send a restoration into the city — but a Gippsland workshop keeps the project regional, often with more personal attention and less overhead.',
      'Lang Restorations is a restoration specialist, not a high-volume service centre. The focus is on bringing older motorcycles back to a high standard: engine rebuilds, frame work, vapour blasting, plating, aluminium repair and correct refinishing.',
    ],
    localHeading: 'A regional alternative to driving into Melbourne',
    localParagraphs: [
      'From Warragul, the workshop in Traralgon is a comfortable drive east along the Princes Highway — and it means your bike stays in Gippsland rather than disappearing into a city workshop you rarely get to visit.',
      'Whether it is a classic road bike, a 1980s or 1990s motocross machine, or a vintage mini bike, each project is assessed on its own condition so the restoration is scoped honestly from the start.',
    ],
    nearby: ['moe', 'morwell'],
    faqs: [
      {
        q: 'Is there a motorcycle restorer near Warragul?',
        a: 'Yes. Lang Restorations in Traralgon serves Warragul, Drouin and Baw Baw Shire, specialising in vintage, classic and motocross motorcycle restoration — without having to drive into Melbourne.',
      },
      {
        q: 'Why use a Gippsland restorer instead of a Melbourne one?',
        a: 'Keeping the project regional usually means more personal attention, direct contact with the person doing the work, and no need to freight a valuable bike across the city.',
      },
      {
        q: 'Do you restore motocross bikes from the 80s and 90s?',
        a: 'Yes. Vintage and evo motocross bikes from that era are a core part of our restoration work.',
      },
    ],
  },

  // ── BAIRNSDALE ───────────────────────────────────────────────────────────
  {
    slug: 'bairnsdale',
    town: 'Bairnsdale',
    region: 'East Gippsland',
    lat: -37.826,
    lng: 147.621,
    metaTitle:
      'Motorcycle Restoration Bairnsdale | East Gippsland Vintage Bike Restorers — Lang Restorations',
    metaDescription:
      'Vintage, classic and motocross motorcycle restoration for Bairnsdale and East Gippsland. A regional specialist restorer far closer than Melbourne — Lang Restorations, Traralgon.',
    h1: 'Motorcycle Restoration in Bairnsdale',
    heroIntro:
      'Bairnsdale is the hub of East Gippsland, and while it is around an hour east of the workshop, that is still far closer than sending a motorcycle all the way to Melbourne.',
    intro: [
      'East Gippsland stretches from Bairnsdale out to the Lakes, the high country and the coast — big country where a specialist restoration workshop is not always close by. For owners around Bairnsdale, Lang Restorations in Traralgon is the nearest proper restoration option before the long run into the city.',
      'We take on the bikes that need real work: engine rebuilds, machining, corrosion and aluminium repair, vapour blasting, plating, frame work and complete ground-up restorations, finished with correct paint and detail.',
    ],
    localHeading: 'The nearest proper restorer for East Gippsland',
    localParagraphs: [
      'Bairnsdale’s historic streetscape and its role as East Gippsland’s main centre mean there are plenty of older, valued motorcycles in the district worth preserving. Rather than trusting a rare bike to a long freight run to Melbourne, owners can keep the project in Gippsland.',
      'For projects where the drive is not practical, transport can be arranged. Either way, the aim is the same: an honest assessment first, then a restoration carried out to a standard that holds up to scrutiny.',
    ],
    nearby: ['sale', 'morwell'],
    faqs: [
      {
        q: 'Where is the nearest motorcycle restorer to Bairnsdale?',
        a: 'Lang Restorations in Traralgon is around an hour from Bairnsdale and is the nearest specialist vintage and classic motorcycle restoration workshop for East Gippsland before Melbourne.',
      },
      {
        q: 'Can you arrange transport from East Gippsland?',
        a: 'Yes. Owners around Bairnsdale often drive the bike in, but transport can be arranged for suitable restoration projects.',
      },
      {
        q: 'Do you restore rare or collectible motorcycles?',
        a: 'Yes. Correct finishes, original components and model accuracy are central to our work, which matters for collectible and historically significant bikes.',
      },
    ],
  },
]

export function getLocationBySlug(slug: string): LocationArea | undefined {
  return locationAreas.find((l) => l.slug === slug)
}
