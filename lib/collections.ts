import type { StoreCollection } from '@/lib/store-data'

export const collections: StoreCollection[] = [
  { slug: 'newborn-baby', title: 'Newborn & Baby', description: 'Little looks, newborn essentials and first-size finds.', sourceHandle: 'new-born-baby-suits', primary: true },
  { slug: 'mens-fashion', title: "Men's Fashion", description: 'Everyday staples, footwear and easy-to-wear pieces.', sourceHandle: 'mens-fashion', primary: true },
  { slug: 'kids-girls', title: 'Kids & Girls', description: 'Playful picks and practical sizes for growing days.', sourceHandle: 'kids', primary: true },
  { slug: 'home-essentials', title: 'Home Essentials', description: 'Useful details for kitchen, bedroom and everyday living.', sourceHandle: 'home-essentials', primary: true },
  { slug: 'formal-wear', title: 'Formal Wear', description: 'Polished pieces and shoes for a sharper finish.', sourceHandle: 'mens-formal-wear', primary: false },
  { slug: 'women-accessories', title: 'Women Accessories', description: 'Accessories and carry-alls from the wider catalogue.', sourceHandle: 'women-accessories', primary: false },
  { slug: 'footwear', title: 'Footwear', description: 'Shoes and easy everyday steps for all ages.', sourceHandle: 'mens-foot-wear', primary: false },
  { slug: 'fragrances', title: 'Fragrances', description: 'Fragrance finds from the public catalogue.', sourceHandle: 'fragrances-1', primary: false },
  { slug: 'cosmetics', title: 'Cosmetics', description: 'Beauty and personal-care accessories.', sourceHandle: 'cosmetics', primary: false },
  { slug: 'toys', title: 'Toys', description: 'Playtime picks and little surprises.', sourceHandle: 'cars', primary: false },
  { slug: 'electronics', title: 'Electronics', description: 'Useful electronic accessories from the catalogue.', sourceHandle: 'electronic-accessories', primary: false },
  { slug: 'tools', title: 'Tools', description: 'Practical tools and handy little helpers.', sourceHandle: 'hardware-tools', primary: false },
]
