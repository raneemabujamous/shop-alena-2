import whiteHero from '../../../assets/images/Products/white-dress-hero.png';
import whiteSide from '../../../assets/images/Products/white-dress-side.png';
import whiteBack from '../../../assets/images/Products/white-dress-back.jpg';
import blackHero from '../../../assets/images/Products/black-dress-hero.jpg';
import blackSide from '../../../assets/images/Products/black-dress-side.jpg';
import blackBack from '../../../assets/images/Products/black-dress-back.png';
import navyHero from '../../../assets/images/Products/navy-dress-hero.png';
import related1 from '../../../assets/images/Products/white-dress-hero.png';
import related2 from '../../../assets/images/Products/white-dress-side.png';
import related3 from '../../../assets/images/Products/white-dress-back.jpg';
import related4 from '../../../assets/images/Products/black-dress-hero.jpg';
import related5 from '../../../assets/images/Products/black-dress-side.jpg';
import related6 from '../../../assets/images/Products/black-dress-back.png';
import related7 from '../../../assets/images/Products/navy-dress-hero.png';

export const productMock = {
  id: 'prod-001',
  title: {
    en: 'White Bare Shoulder Crepe Midi Dress',
    ar: 'فستان كريب ميدي أبيض بكتف مكشوف',
  },
  currency: 'SAR',
  basePrice: 521,
  variants: [
    {
      id: 'var-white',
      label: 'White',
      hero: {
        id: 'img-white-hero',
        src: whiteHero,
        alt: 'White dress front view',
      },
      gallery: [
        {
          id: 'img-white-1',
          src: whiteSide,
          alt: 'White dress side view',
        },
        {
          id: 'img-white-2',
          src: whiteBack,
          alt: 'White dress back view',
        },
        
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    },
    {
      id: 'var-black',
      label: 'Black',
      hero: {
        id: 'img-black-hero',
        src: blackHero,
        alt: 'Black dress front view',
      },
      gallery: [
        {
          id: 'img-black-1',
          src: blackSide,
          alt: 'Black dress side view',
        },
        {
          id: 'img-black-2',
          src: blackBack,
          alt: 'Black dress back view',
        },
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      priceOverride: 550.00,
    },
    {
      id: 'var-navy',
      label: 'Navy',
      hero: {
        id: 'img-navy-hero',
        src: navyHero,
        alt: 'Navy dress front view',
      },
      gallery: [],
      sizes: ['S', 'M', 'L', 'XL'],
    },
  ],
  details: {
    material: '100% Crepe Fabric',
    cleaning: 'Dry clean only. Do not bleach. Iron at low temperature.',
    description: {
      en: 'Indulge in luxurious elegance with our Bare shoulder Crepe Midi dress. Featuring a flattering bare shoulder design and crafted from high-quality crepe fabric, this dress exudes sophistication and exclusivity. Perfect for any occasion, it will be your go-to choice for effortless style and graceful charm.',
      ar: 'استمتعي بالفخامة والأناقة مع فستاننا الكريب ميدي بكتف مكشوف. يتميز بتصميم كتف مكشوف أنيق ومصنوع من قماش الكريب عالي الجودة، هذا الفستان ينضح بالأناقة والحصرية. مثالي لأي مناسبة، سيكون خيارك المفضل للأناقة السهلة والسحر الرائع.',
    },
  },
  related: [
    {
      id: 'rel-001',
      title: {
        en: 'V-Neck Dress',
        ar: 'فستان بحرف V',
      },
      price: 480.00,
      image: related1,
    },
    {
      id: 'rel-002',
      title: {
        en: 'Long Sleeve Gown',
        ar: 'ثوب بأكمام طويلة',
      },
      price: 620.00,
      image: related2,
    },
    {
      id: 'rel-003',
      title: {
        en: 'A-Line Midi',
        ar: 'فستان A-Line ميدي',
      },
      price: 490.00,
      image: related3,
    },
    {
      id: 'rel-004',
      title: {
        en: 'Floral Maxi',
        ar: 'فستان ماكسي مزهر',
      },
      price: 580.00,
      image: related4,
    },
    {
      id: 'rel-005',
      title: {
        en: 'Satin Slip Dress',
        ar: 'فستان ساتان',
      },
      price: 450.00,
      image: related5,
    },
    {
      id: 'rel-006',
      title: {
        en: 'Embroidered Abaya',
        ar: 'عباءة مطرزة',
      },
      price: 700.00,
      image: related6,
    },
    {
      id: 'rel-007',
      title: {
        en: 'Pleated Skirt',
        ar: 'تنورة مطوية',
      },
      price: 350.00,
      image: related7,
    },
  ],
  reviews: [
    {
      id: 'rev-001',
      author: 'Sarah Ahmed',
      rating: 5,
      comment: 'Absolutely love this dress! The fabric is luxurious and the fit is perfect. I got so many compliments when I wore it to a wedding. Highly recommend!',
      date: {
        en: '2 weeks ago',
        ar: 'منذ أسبوعين',
      },
      size: 'M',
      verified: true,
    },
    {
      id: 'rev-002',
      author: 'Fatima Al-Mansouri',
      rating: 5,
      comment: 'Beautiful dress, exactly as shown. The quality is excellent and it feels very comfortable. The crepe fabric drapes beautifully. Will definitely order again!',
      date: {
        en: '1 month ago',
        ar: 'منذ شهر',
      },
      size: 'L',
      verified: true,
    },
    {
      id: 'rev-003',
      author: 'Noor Hassan',
      rating: 4,
      comment: 'Great dress overall! The design is elegant and the material is good quality. Only minor issue is that it runs slightly small, so I would recommend sizing up.',
      date: {
        en: '1 month ago',
        ar: 'منذ شهر',
      },
      size: 'S',
      verified: true,
    },
    {
      id: 'rev-004',
      author: 'Layla Mohammed',
      rating: 5,
      comment: 'Stunning dress! Perfect for special occasions. The bare shoulder design is elegant and the length is just right. Very satisfied with my purchase.',
      date: {
        en: '2 months ago',
        ar: 'منذ شهرين',
      },
      size: 'M',
      verified: true,
    },
    {
      id: 'rev-005',
      author: 'Mariam Ali',
      rating: 4,
      comment: 'Lovely dress with great attention to detail. The fit is flattering and the fabric feels premium. Delivery was fast too. Would recommend!',
      date: {
        en: '2 months ago',
        ar: 'منذ شهرين',
      },
      size: 'XL',
      verified: true,
    },
  ],
};


