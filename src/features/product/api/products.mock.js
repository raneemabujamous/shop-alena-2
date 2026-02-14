import whiteHero from '../../../assets/images/Products/white-dress-hero.png';
import blackHero from '../../../assets/images/Products/black-dress-hero.jpg';
import navyHero from '../../../assets/images/Products/navy-dress-hero.png';
import related1 from '../../../assets/images/Products/white-dress-hero.png';
import related2 from '../../../assets/images/Products/white-dress-side.png';
import related3 from '../../../assets/images/Products/white-dress-back.jpg';
import related4 from '../../../assets/images/Products/black-dress-hero.jpg';
import related5 from '../../../assets/images/Products/black-dress-side.jpg';
import related6 from '../../../assets/images/Products/black-dress-back.png';
import related7 from '../../../assets/images/Products/navy-dress-hero.png';

export const productsMock = [
  {
    id: 'prod-001',
    title: 'White Bare Shoulder Crepe Midi Dress',
    currency: 'SAR',
    basePrice: 521.0,
    image: whiteHero,
    category: 'Dresses',
    tags: ['white', 'crepe', 'midi', 'bare shoulder', 'elegant', 'formal'],
  },
  {
    id: 'prod-002',
    title: 'Black Bare Shoulder Crepe Midi Dress',
    currency: 'SAR',
    basePrice: 550.0,
    image: blackHero,
    category: 'Dresses',
    tags: ['black', 'crepe', 'midi', 'bare shoulder', 'elegant', 'formal'],
  },
  {
    id: 'prod-003',
    title: 'Navy Bare Shoulder Crepe Midi Dress',
    currency: 'SAR',
    basePrice: 521.0,
    image: navyHero,
    category: 'Dresses',
    tags: ['navy', 'crepe', 'midi', 'bare shoulder', 'elegant', 'formal'],
  },
  {
    id: 'prod-004',
    title: 'V-Neck Dress',
    currency: 'SAR',
    basePrice: 480.0,
    image: related1,
    category: 'Dresses',
    tags: ['v-neck', 'dress', 'casual', 'elegant'],
  },
  {
    id: 'prod-005',
    title: 'Long Sleeve Gown',
    currency: 'SAR',
    basePrice: 620.0,
    image: related2,
    category: 'Dresses',
    tags: ['long sleeve', 'gown', 'formal', 'elegant', 'evening'],
  },
  {
    id: 'prod-006',
    title: 'A-Line Midi',
    currency: 'SAR',
    basePrice: 490.0,
    image: related3,
    category: 'Dresses',
    tags: ['a-line', 'midi', 'casual', 'flattering'],
  },
  {
    id: 'prod-007',
    title: 'Floral Maxi',
    currency: 'SAR',
    basePrice: 580.0,
    image: related4,
    category: 'Dresses',
    tags: ['floral', 'maxi', 'summer', 'casual', 'pattern'],
  },
  {
    id: 'prod-008',
    title: 'Satin Slip Dress',
    currency: 'SAR',
    basePrice: 450.0,
    image: related5,
    category: 'Dresses',
    tags: ['satin', 'slip', 'elegant', 'evening', 'luxury'],
  },
  {
    id: 'prod-009',
    title: 'Embroidered Abaya',
    currency: 'SAR',
    basePrice: 700.0,
    image: related6,
    category: 'Abayas',
    tags: ['embroidered', 'abaya', 'traditional', 'elegant', 'modest'],
  },
  {
    id: 'prod-010',
    title: 'Pleated Skirt',
    currency: 'SAR',
    basePrice: 350.0,
    image: related7,
    category: 'Tops',
    tags: ['pleated', 'skirt', 'casual', 'versatile'],
  },
];

export function searchProducts(query) {
  if (!query || !query.trim()) {
    return productsMock;
  }

  const searchTerm = query.toLowerCase().trim();
  
  return productsMock.filter((product) => {
    const titleMatch = product.title.toLowerCase().includes(searchTerm);
    const categoryMatch = product.category.toLowerCase().includes(searchTerm);
    const tagsMatch = product.tags.some((tag) => tag.toLowerCase().includes(searchTerm));
    
    return titleMatch || categoryMatch || tagsMatch;
  });
}

