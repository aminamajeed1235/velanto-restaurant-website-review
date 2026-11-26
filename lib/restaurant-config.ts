export const restaurantConfig = {
  name: 'VELANTO BY RAR',
  phone: '+92 320 8778888',
  whatsappNumber: '923208778888',
  whatsappEnabled: false,
  address: 'Outlet #7 & 8, One Destination, Sector C, DHA, Multan 60000, Pakistan',
  openingHours: '2 PM–1 AM daily',
  openingHoursConfirmed: false,
  delivery: { enabled: true, fee: null as number | null },
} as const

export type MenuCategory = 'Burgers' | 'Slow-Cooked Meats' | 'Sides' | 'Drinks' | 'Combos'
export type MenuProduct = {
  id: string
  category: MenuCategory
  name: string
  description: string
  price: number
  image: string
  available: boolean
  addOns?: { id: string; label: string; price: number }[]
  recommended?: string[]
}

export const menuCategories: MenuCategory[] = ['Burgers', 'Slow-Cooked Meats', 'Sides', 'Drinks', 'Combos']

export const demoMenu: MenuProduct[] = [
  { id: 'classic-smash', category: 'Burgers', name: 'Classic Smash Burger', price: 1050, description: 'Double smashed beef patties, melted cheddar, fresh lettuce, pickles and signature sauce.', image: '/velanto-hero.png', available: true, addOns: [{ id: 'extra-cheddar', label: 'Extra cheddar', price: 150 }], recommended: ['classic-fries', 'chilled-soft-drink'] },
  { id: 'double-cheese', category: 'Burgers', name: 'Double Cheese Smash', price: 1250, description: 'Two juicy beef patties, double cheddar cheese, caramelised onions and house sauce.', image: '/menu-double-cheese.png', available: true, addOns: [{ id: 'extra-cheddar', label: 'Extra cheddar', price: 150 }], recommended: ['loaded-cheese-fries'] },
  { id: 'bbq-beef', category: 'Burgers', name: 'BBQ Beef Burger', price: 1350, description: 'Beef patty, smoked BBQ sauce, crispy onions, cheddar and fresh lettuce.', image: '/menu-bbq-burger.png', available: true, addOns: [{ id: 'extra-cheddar', label: 'Extra cheddar', price: 150 }], recommended: ['classic-fries'] },
  { id: 'spicy-inferno', category: 'Burgers', name: 'Spicy Inferno Burger', price: 1300, description: 'Double beef patty, spicy mayo, jalapeños, cheese and fresh vegetables.', image: '/velanto-hero.png', available: true, addOns: [{ id: 'extra-cheddar', label: 'Extra cheddar', price: 150 }], recommended: ['mint-margarita'] },
  { id: 'ultimate-beef', category: 'Burgers', name: 'The Ultimate Beef Burger', price: 1550, description: 'Premium double beef patty, layered cheese, caramelised onions and signature sauce.', image: '/menu-double-cheese.png', available: true, addOns: [{ id: 'extra-cheddar', label: 'Extra cheddar', price: 150 }], recommended: ['loaded-cheese-fries'] },
  { id: 'slow-brisket', category: 'Slow-Cooked Meats', name: 'Slow-Cooked Beef Brisket', price: 1850, description: 'Tender slow-cooked beef brisket served with a rich sauce.', image: '/velanto-brisket.png', available: true, recommended: ['classic-fries'] },
  { id: 'beef-shank', category: 'Slow-Cooked Meats', name: 'Beef Shank Special', price: 2200, description: 'Slow-cooked beef shank with a rich, savoury sauce.', image: '/menu-beef-shank.png', available: true },
  { id: 'baked-mutton', category: 'Slow-Cooked Meats', name: 'Baked Mutton Special', price: 2450, description: 'Rich baked mutton served as a hearty main course.', image: '/menu-mutton.png', available: true },
  { id: 'classic-fries', category: 'Sides', name: 'Classic Fries', price: 350, description: 'Golden, crisp fries. A familiar favourite alongside your meal.', image: '/menu-fries.png', available: true },
  { id: 'loaded-cheese-fries', category: 'Sides', name: 'Loaded Cheese Fries', price: 550, description: 'A generous serving of fries with a rich cheese topping.', image: '/menu-fries.png', available: true },
  { id: 'onion-rings', category: 'Sides', name: 'Crispy Onion Rings', price: 450, description: 'Crisp golden onion rings with a delicate crunch.', image: '/menu-onion-rings.png', available: true },
  { id: 'chicken-nuggets', category: 'Sides', name: 'Chicken Nuggets', price: 550, description: 'Crisp golden bites, made for sharing or keeping to yourself.', image: '/menu-onion-rings.png', available: true },
  { id: 'garlic-mayo', category: 'Sides', name: 'Garlic Mayo Dip', price: 150, description: 'A creamy garlic mayo dip for the side of your choice.', image: '/menu-fries.png', available: true },
  { id: 'chilled-soft-drink', category: 'Drinks', name: 'Chilled Soft Drink', price: 180, description: 'A chilled soft drink to go with your meal.', image: '/menu-drinks.png', available: true },
  { id: 'fresh-lemonade', category: 'Drinks', name: 'Fresh Lemonade', price: 250, description: 'Bright, refreshing lemonade served chilled.', image: '/menu-drinks.png', available: true },
  { id: 'mint-margarita', category: 'Drinks', name: 'Mint Margarita', price: 350, description: 'A fresh mint and citrus cooler, served cold.', image: '/menu-drinks.png', available: true },
  { id: 'chocolate-milkshake', category: 'Drinks', name: 'Chocolate Milkshake', price: 450, description: 'A rich, chilled chocolate milkshake.', image: '/menu-milkshake.png', available: true },
  { id: 'vanilla-milkshake', category: 'Drinks', name: 'Vanilla Milkshake', price: 450, description: 'A smooth, chilled vanilla milkshake.', image: '/menu-milkshake.png', available: true },
  { id: 'classic-combo', category: 'Combos', name: 'Classic Burger Combo', price: 1350, description: 'Burger, fries and soft drink.', image: '/velanto-hero.png', available: true },
  { id: 'double-cheese-combo', category: 'Combos', name: 'Double Cheese Combo', price: 1550, description: 'Double cheese burger, fries and soft drink.', image: '/menu-double-cheese.png', available: true },
  { id: 'ultimate-meal', category: 'Combos', name: 'Ultimate Meal', price: 1850, description: 'Premium burger, loaded fries and drink.', image: '/menu-bbq-burger.png', available: true },
]

export const chatbotResponses = {
  menu: 'Browse Burgers, Slow-Cooked Meats, Sides, Drinks and Combos below. All dishes and prices shown are demonstration content.',
  popular: 'A few demo menu favourites: Classic Smash Burger (Rs. 1,050), Double Cheese Smash (Rs. 1,250), and Slow-Cooked Beef Brisket (Rs. 1,850). These are illustrative, not confirmed restaurant items.',
  combos: 'Demo combos: Classic Burger Combo (Rs. 1,350), Double Cheese Combo (Rs. 1,550), and Ultimate Meal (Rs. 1,850). Prices are illustrative.',
  order: 'Browse a category, add items to your cart, review your order and prepare a WhatsApp message. WhatsApp ordering is not live until the restaurant confirms its number. You will need to press Send in WhatsApp.',
  location: 'Outlet #7 & 8, One Destination, Sector C, DHA, Multan, Pakistan. The exact map pin has not been verified, so please confirm the location before visiting.',
  hours: 'Public listings report 2 PM–1 AM daily. These hours are provisional and need confirmation from the restaurant.',
  contact: 'The publicly listed number is +92 320 8778888. Please confirm it with the restaurant; live WhatsApp ordering is currently disabled.',
} as const
