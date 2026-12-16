export type Product = {
  id: string
  name: string
  category: string
  price: number
  size: string
  image: string
  accent: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'DF-MILK-01',
    name: 'Golden Morning Milk',
    category: 'Fresh Milk',
    price: 68,
    size: '1 L',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=900&q=85',
    accent: '#c9a34a',
    badge: 'Fresh today',
  },
  {
    id: 'DF-PAN-02',
    name: 'Cloudsoft Paneer',
    category: 'Paneer',
    price: 145,
    size: '200 g',
    image: 'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?auto=format&fit=crop&w=900&q=85',
    accent: '#789681',
    badge: 'Small batch',
  },
  {
    id: 'DF-CURD-03',
    name: 'Cultured Garden Curd',
    category: 'Curd',
    price: 82,
    size: '400 g',
    image: 'https://images.unsplash.com/photo-1571212515416-fca77acfce70?auto=format&fit=crop&w=900&q=85',
    accent: '#5d8068',
  },
  {
    id: 'DF-GHEE-04',
    name: 'Bilona Golden Ghee',
    category: 'Ghee',
    price: 620,
    size: '500 ml',
    image: 'https://images.unsplash.com/photo-1625938145744-e380515399bf?auto=format&fit=crop&w=900&q=85',
    accent: '#d0ac52',
    badge: 'Limited',
  },
  {
    id: 'DF-BUT-05',
    name: 'Cultured Farm Butter',
    category: 'Butter',
    price: 210,
    size: '250 g',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=900&q=85',
    accent: '#c4ae76',
  },
  {
    id: 'DF-CHA-06',
    name: 'Salted Farm Buttermilk',
    category: 'Buttermilk',
    price: 55,
    size: '300 ml',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=85',
    accent: '#89a0a0',
  },
]
