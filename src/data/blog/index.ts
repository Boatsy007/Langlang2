import type { BlogPost } from '@/types'
import { motorcycleRestorationCost } from './posts/motorcycle-restoration-cost'
import { motorcycleEngineRebuildCost } from './posts/motorcycle-engine-rebuild-cost'
import { motorcycleRestorationTime } from './posts/motorcycle-restoration-time'
import { isMotorcycleRestorationWorthTheCost } from './posts/is-motorcycle-restoration-worth-the-cost'
import { hondaCr500HistoryMcgrathTribute } from './posts/honda-cr500-history-mcgrath-tribute'
import { hondaZ50HistoryValueBuyingGuide } from './posts/honda-z50-history-value-buying-guide'
import { bsaBantamD3PlungerHistoryRestoration } from './posts/bsa-bantam-d3-plunger-history-restoration'
import { whatsIncludedFullMotorcycleRestoration } from './posts/whats-included-full-motorcycle-restoration'
import { motorcycleWontStart10ThingsToCheck } from './posts/motorcycle-wont-start-10-things-to-check'
import { harleyDavidsonJe1925 } from './posts/1925-harley-davidson-je'

// ─── All posts (newest first) ─────────────────────────────────────────────────
// To add a new post: import it here and add it to the array.

export const blogPosts: BlogPost[] = [
  harleyDavidsonJe1925,
  motorcycleWontStart10ThingsToCheck,
  whatsIncludedFullMotorcycleRestoration,
  bsaBantamD3PlungerHistoryRestoration,
  hondaZ50HistoryValueBuyingGuide,
  hondaCr500HistoryMcgrathTribute,
  isMotorcycleRestorationWorthTheCost,
  motorcycleRestorationTime,
  motorcycleEngineRebuildCost,
  motorcycleRestorationCost,
]

// ─── Utilities ────────────────────────────────────────────────────────────────

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category)
}

export function getRelatedBlogPosts(post: BlogPost, limit = 3): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit)
}

export const blogCategories = [
  'Restoration Guides',
  'Service Deep-Dives',
  'Workshop Notes',
  'Buying Advice',
  'Brand Spotlights',
] as const

export const BLOG_AUTHOR = {
  name: 'Lang Restorations',
  title: 'Vintage Motorcycle Restoration Specialists',
  bio: 'Lang Restorations has been restoring vintage and classic motorcycles from a specialist workshop in Traralgon, Gippsland since 2004. Over two decades of ground-up restorations, engine rebuilds, vapour blasting and factory-correct finishing for collectors and riders across Victoria and Australia. Honda, Yamaha, Kawasaki and Suzuki specialists.',
  image: '/images/logo.png',
  imageWebp: '/images/logo.webp',
  location: 'Traralgon, Gippsland, Victoria',
  established: 2004,
  expertise: [
    'Vintage Motocross Restoration',
    'Honda CR & Z50 Specialist',
    'Two-Stroke Engine Rebuilds',
    'Vapour Blasting',
    'Zinc Plating',
    'Aluminium TIG Welding',
    'Factory-Correct Finishing',
  ],
} as const
