import type { StoreCollection } from '@/lib/store-data'

export const collections: StoreCollection[] = [
  { slug: 'new-arrivals', title: 'New Arrivals', description: 'The latest finds added to the original store.', sourceHandle: 'all', primary: true },
  { slug: 'mens-fashion', title: 'Men', description: 'Clothing, footwear and accessories for men.', sourceHandle: 'mens-fashion', primary: true },
  { slug: 'kids-girls', title: 'Kids', description: 'Everyday clothing, footwear, toys and accessories for kids.', sourceHandle: 'kids', primary: true },
  { slug: 'newborn-baby', title: 'New Born', description: 'Newborn outfits, baby essentials and thoughtful first finds.', sourceHandle: 'new-born-baby-suits', primary: true },
  { slug: 'women-accessories', title: 'Women', description: 'Women’s apparel, accessories, jewellery and footwear.', sourceHandle: 'ladies-suit', primary: true },
  { slug: 'home-essentials', title: 'Home Essentials', description: 'Bedding, kitchen, dining, home decor and useful everyday tools.', sourceHandle: 'bed-sheet', primary: true },
  { slug: 'beauty-personal-care', title: 'Beauty & Personal Care', description: 'Fragrances, skin care, cosmetics and hair care.', sourceHandle: 'fragrances', primary: true },
  { slug: 'electronics', title: 'Electronic Accessories', description: 'Useful accessories for everyday devices.', sourceHandle: 'earphones', primary: true },
  { slug: 'stationery-craft', title: 'Stationery & Craft', description: 'Stationery, pencil cases and supplies for creative work.', sourceHandle: 'pencil-cases-boxes', primary: true },
  { slug: 'birthday-party', title: 'Birthday and Party', description: 'Small details and supplies for celebrations.', sourceHandle: 'birthday-and-party', primary: true },
  { slug: 'formal-wear', title: 'Formal Wear', description: 'Polished pieces and shoes for a sharper finish.', sourceHandle: 'mens-formal-shirt', primary: false },
  { slug: 'footwear', title: 'Footwear', description: 'Shoes and easy everyday steps for all ages.', sourceHandle: 'mens-foot-wear', primary: false },
  { slug: 'fragrances', title: 'Fragrances', description: 'Fragrance finds from the public catalogue.', sourceHandle: 'fragrances', primary: false },
  { slug: 'cosmetics', title: 'Cosmetics', description: 'Beauty and personal-care accessories.', sourceHandle: 'makeup-tools-kits', primary: false },
  { slug: 'toys', title: 'Toys', description: 'Playtime picks and little surprises.', sourceHandle: 'cars', primary: false },
  { slug: 'tools', title: 'Tools', description: 'Practical tools and handy little helpers.', sourceHandle: 'wall-hooks', primary: false },
]
