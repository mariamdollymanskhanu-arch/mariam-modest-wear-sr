export type Category = {
  slug: string
  name: string
  navLabel: string
  description: string
  image: string
}

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  price: number
  description: string
  material: string
  care: string
  sizes: string[]
  colours: string[]
  stock: number
  image: string
  isNew?: boolean
  isPopular?: boolean
  isFeatured?: boolean
  active: boolean
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Ready for Collection'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled'

export type PaymentStatus = 'Pending' | 'Successful' | 'Failed' | 'Refunded'

export type PaymentMethod = 'mobile-money' | 'pay-on-delivery'

export type CartItem = {
  productId: string
  size: string
  colour: string
  quantity: number
}

export type OrderItem = CartItem & {
  name: string
  price: number
  image: string
}

export type Order = {
  id: string
  createdAt: string
  customer: { name: string; phone: string; email?: string }
  fulfilment: 'delivery' | 'collection'
  address?: string
  zone?: string
  deliveryFee: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  total: number
  notes?: string
}

export const WHATSAPP_NUMBER = '23276000000'
export const WHATSAPP_DISPLAY = '+232 76 000 000'
export const BUSINESS_EMAIL = 'hello@mariamsmodestwear.sl'
export const COLLECTION_POINT = 'Wilkinson Road, Freetown (Mon to Sat, 10am to 6pm)'

export const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Processing',
  'Ready for Collection',
  'Dispatched',
  'Delivered',
  'Cancelled',
]

export const DELIVERY_ZONES = [
  { id: 'freetown-central', name: 'Freetown Central', fee: 50, eta: '1 to 2 days' },
  { id: 'freetown-east', name: 'Freetown East', fee: 60, eta: '1 to 2 days' },
  { id: 'freetown-west', name: 'Freetown West & Lumley', fee: 70, eta: '1 to 2 days' },
  { id: 'western-rural', name: 'Western Area Rural', fee: 100, eta: '2 to 3 days' },
  { id: 'provinces', name: 'Bo, Kenema, Makeni & other towns', fee: 180, eta: '3 to 5 days' },
]

export const CATEGORIES: Category[] = [
  {
    slug: 'abayas',
    name: 'Abayas',
    navLabel: 'Abayas',
    description: 'Flowing, graceful abayas for every day and every occasion.',
    image: '/images/abaya.png',
  },
  {
    slug: 'school-sets',
    name: 'Modest School Sets',
    navLabel: 'School Sets',
    description: 'Neat, comfortable and modest sets made for the school day.',
    image: '/images/school-set.png',
  },
  {
    slug: 'trousers',
    name: 'Long Trousers',
    navLabel: 'Trousers',
    description: 'Relaxed, wide-leg and tailored trousers with full coverage.',
    image: '/images/trousers.png',
  },
  {
    slug: 'shirts',
    name: 'Long-Sleeved Shirts',
    navLabel: 'Shirts',
    description: 'Soft, refined long-sleeved shirts that layer beautifully.',
    image: '/images/shirt.png',
  },
  {
    slug: 'tops',
    name: 'Long Tops',
    navLabel: 'Long Tops',
    description: 'Tunics and long tops for effortless, elegant layering.',
    image: '/images/long-top.png',
  },
  {
    slug: 'dresses',
    name: 'Modest Dresses',
    navLabel: 'Dresses',
    description: 'Floor-length dresses for celebrations and quiet elegance.',
    image: '/images/dress.png',
  },
  {
    slug: 'hijabs',
    name: 'Hijabs',
    navLabel: 'Hijabs',
    description: 'Chiffon, jersey and satin hijabs in our signature tones.',
    image: '/images/hijab.png',
  },
  {
    slug: 'accessories',
    name: 'Fashion Accessories',
    navLabel: 'Accessories',
    description: 'Pins, underscarves and finishing touches for every look.',
    image: '/images/accessories.png',
  },
]

const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    slug: 'noor-gold-trim-abaya',
    name: 'Noor Gold Trim Abaya',
    category: 'abayas',
    price: 850,
    description:
      'A flowing deep brown abaya finished with a delicate gold trim along the sleeves and front. Elegant enough for occasions, comfortable enough for every day.',
    material: 'Premium nida fabric',
    care: 'Hand wash cold. Hang to dry. Cool iron.',
    sizes: ALL_SIZES,
    colours: ['Deep Brown', 'Black', 'Navy'],
    stock: 14,
    image: '/images/abaya.png',
    isFeatured: true,
    isPopular: true,
    active: true,
  },
  {
    id: 'p2',
    slug: 'safa-everyday-abaya',
    name: 'Safa Everyday Abaya',
    category: 'abayas',
    price: 620,
    description:
      'A lightweight open-front abaya designed for warm days. Simple lines and a relaxed drape make it a dependable everyday piece.',
    material: 'Breathable crepe',
    care: 'Machine wash gentle. Do not tumble dry.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Cream', 'Beige', 'Deep Brown'],
    stock: 9,
    image: '/images/hero.png',
    isNew: true,
    active: true,
  },
  {
    id: 'p3',
    slug: 'classic-school-set',
    name: 'Classic Modest School Set',
    category: 'school-sets',
    price: 480,
    description:
      'A neat long-sleeved white blouse paired with a full-length navy skirt. Comfortable for long school days and easy to care for.',
    material: 'Poly-cotton blend',
    care: 'Machine wash warm. Iron medium.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colours: ['Navy & White', 'Black & White'],
    stock: 22,
    image: '/images/school-set.png',
    isPopular: true,
    active: true,
  },
  {
    id: 'p4',
    slug: 'linen-wide-leg-trousers',
    name: 'Linen Wide-Leg Trousers',
    category: 'trousers',
    price: 350,
    description:
      'Relaxed wide-leg trousers in soft linen with an elasticated waist. Full length, breathable and effortlessly elegant.',
    material: 'Linen blend',
    care: 'Machine wash cold. Iron while damp.',
    sizes: ALL_SIZES,
    colours: ['Beige', 'Cream', 'Deep Brown'],
    stock: 18,
    image: '/images/trousers.png',
    isNew: true,
    isFeatured: true,
    active: true,
  },
  {
    id: 'p5',
    slug: 'tailored-palazzo-trousers',
    name: 'Tailored Palazzo Trousers',
    category: 'trousers',
    price: 390,
    description:
      'Flowing palazzo trousers with a structured waistband. Pair with a long top or shirt for a polished modest look.',
    material: 'Soft crepe',
    care: 'Hand wash cold. Hang to dry.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Black', 'Taupe'],
    stock: 0,
    image: '/images/trousers.png',
    active: true,
  },
  {
    id: 'p6',
    slug: 'ivory-satin-long-shirt',
    name: 'Ivory Satin Long Shirt',
    category: 'shirts',
    price: 420,
    description:
      'An oversized long-sleeved satin shirt that falls to the hips. Luminous, soft and perfect for layering.',
    material: 'Satin',
    care: 'Hand wash cold. Cool iron on reverse.',
    sizes: ALL_SIZES,
    colours: ['Ivory', 'Champagne', 'Deep Brown'],
    stock: 11,
    image: '/images/shirt.png',
    isFeatured: true,
    isPopular: true,
    active: true,
  },
  {
    id: 'p7',
    slug: 'sage-tunic-long-top',
    name: 'Sage Tunic Long Top',
    category: 'tops',
    price: 380,
    description:
      'A knee-length tunic with long sleeves and side slits for easy movement. Wear it over trousers for a graceful everyday outfit.',
    material: 'Cotton voile',
    care: 'Machine wash gentle. Hang to dry.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['Sage', 'Cream', 'Dusty Rose'],
    stock: 6,
    image: '/images/long-top.png',
    isNew: true,
    active: true,
  },
  {
    id: 'p8',
    slug: 'amira-pleated-maxi-dress',
    name: 'Amira Pleated Maxi Dress',
    category: 'dresses',
    price: 950,
    description:
      'A floor-length pleated dress with long sleeves and a softly gathered waist. Made for weddings, Eid and special moments.',
    material: 'Pleated chiffon with lining',
    care: 'Dry clean recommended.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['Dusty Rose', 'Champagne', 'Sage'],
    stock: 5,
    image: '/images/dress.png',
    isNew: true,
    isFeatured: true,
    isPopular: true,
    active: true,
  },
  {
    id: 'p9',
    slug: 'premium-chiffon-hijab',
    name: 'Premium Chiffon Hijab',
    category: 'hijabs',
    price: 120,
    description:
      'A soft, lightweight chiffon hijab with a gentle drape that holds its shape all day.',
    material: 'Premium chiffon',
    care: 'Hand wash cold.',
    sizes: ['One Size'],
    colours: ['Cream', 'Beige', 'Soft Gold', 'Deep Brown'],
    stock: 40,
    image: '/images/hijab.png',
    isPopular: true,
    active: true,
  },
  {
    id: 'p10',
    slug: 'jersey-everyday-hijab',
    name: 'Jersey Everyday Hijab',
    category: 'hijabs',
    price: 95,
    description: 'A stretchy, breathable jersey hijab that needs no pins. Easy, comfortable and secure.',
    material: 'Cotton jersey',
    care: 'Machine wash cold.',
    sizes: ['One Size'],
    colours: ['Black', 'Beige', 'Navy'],
    stock: 32,
    image: '/images/hijab.png',
    isNew: true,
    active: true,
  },
  {
    id: 'p11',
    slug: 'gold-hijab-pin-set',
    name: 'Gold Hijab Pin Set',
    category: 'accessories',
    price: 75,
    description: 'A set of six gold-tone hijab pins with pearl detailing, presented in a keepsake pouch.',
    material: 'Gold-tone alloy, faux pearl',
    care: 'Keep dry. Store in pouch.',
    sizes: ['One Size'],
    colours: ['Gold'],
    stock: 25,
    image: '/images/accessories.png',
    active: true,
  },
  {
    id: 'p12',
    slug: 'tan-structured-handbag',
    name: 'Tan Structured Handbag',
    category: 'accessories',
    price: 560,
    description: 'A structured tan handbag with gold hardware. Roomy enough for daily essentials.',
    material: 'Vegan leather',
    care: 'Wipe clean with a damp cloth.',
    sizes: ['One Size'],
    colours: ['Tan', 'Cream'],
    stock: 4,
    image: '/images/accessories.png',
    isFeatured: true,
    active: true,
  },
]

export function formatPrice(amount: number) {
  return `Le ${amount.toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
}

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)
}

export function whatsappLink(message = "Hello Mariam's Modest Wear, I have a question.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const LOW_STOCK_THRESHOLD = 5
