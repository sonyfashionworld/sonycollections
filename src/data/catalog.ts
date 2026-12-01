export type FilterKey = 'all' | 'blouses' | 'ethnic' | 'lehengas' | 'works';

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<FilterKey, 'all'>;
  categoryLabel: string;
  shortTag: string;
  description: string;
  styles: string[];
  image: string;
  imageFocus?: string;
}

export const BOUTIQUE_INFO = {
  brandName: 'SONY Collections',
  tagline: "Ladies Fashion Tailor's",
  address: 'Bhagyanagar Colony, opp. K.P.H.B, Kukatpally, Hyderabad, 500072',
  primaryPhone: '9246872340',
  secondaryPhone: '9966767369',
  whatsappCountryCode: '91',
  hoursWeekday: 'Monday – Saturday: 10:00 AM – 8:30 PM',
  hoursSunday: 'Sunday: By Appointment',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bhagyanagar+Colony+opp+KPHB+Kukatpally+Hyderabad+500072',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2995963953585!2d78.3910!3d17.4947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9162463e2cf7%3A0x7d0793b8e860959!2sKPHB%20Colony%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin',
  heroImage: '/src/assets/images/hero_boutique_tailoring_1796097916153.jpg',
  logoUrl: '/assets/sony-logo.png',
};

export const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'blouses', label: 'Blouses & Cuts' },
  { key: 'ethnic', label: 'Ethnic & Suits' },
  { key: 'lehengas', label: 'Lehengas & Ghagras' },
  { key: 'works', label: 'Specialty & Works' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'blouse',
    title: 'Blouse',
    category: 'blouses',
    categoryLabel: 'Blouses & Cuts',
    shortTag: 'Custom Fit',
    description:
      'Custom tailored professional blouse stitching with precise fitting and fine finishing.',
    styles: ['Classic Saree Blouse', 'Lining & Piping Finish', 'Boat & Deep Necklines'],
    image: '/src/assets/images/cat_bridal_blouse_1796097915018.jpg',
    imageFocus: 'object-center',
  },
  {
    id: 'prince-cut-blouse',
    title: 'Prince cut Blouse',
    category: 'blouses',
    categoryLabel: 'Blouses & Cuts',
    shortTag: 'Structured Seam',
    description:
      'Expertly structured prince cut blouses offering refined contours and supreme elegance.',
    styles: ['Front & Back Open', 'Padded / Non-Padded', 'Bridal Silk Tailoring'],
    image: '/src/assets/images/cat_bridal_blouse_1796097915018.jpg',
    imageFocus: 'object-[50%_25%]',
  },
  {
    id: 'katori-blouse',
    title: 'Katori Blouse',
    category: 'blouses',
    categoryLabel: 'Blouses & Cuts',
    shortTag: 'Precision Drape',
    description:
      'Traditional and modern katori blouse styles tailored for impeccable posture and comfort.',
    styles: ['Single & Double Katori', 'Cross-Cut Support', 'Daily & Festive Wear'],
    image: '/src/assets/images/cat_maggam_embroidery_1796097917592.jpg',
    imageFocus: 'object-center',
  },
  {
    id: 'long-blouse',
    title: 'Long Blouse',
    category: 'blouses',
    categoryLabel: 'Blouses & Cuts',
    shortTag: 'Traditional Podavu',
    description:
      'Ghagra podavu and pattu lehenga podavu blouses crafted for grand traditional attire.',
    styles: ['Ghagra Podavu', 'Pattu Lehenga Podavu', 'Extended Waistline'],
    image: '/src/assets/images/cat_designer_lehenga_1796097915986.jpg',
    imageFocus: 'object-[50%_15%]',
  },
  {
    id: 'dress',
    title: 'Dress',
    category: 'ethnic',
    categoryLabel: 'Ethnic & Suits',
    shortTag: 'Custom Silhouette',
    description:
      'Panjabi tops, umbrella tops, anarkalis, and crop tops tailored with custom silhouettes.',
    styles: ['Panjabi Tops', 'Umbrella Tops', 'Anarkalis & Crop Tops'],
    image: '/src/assets/images/cat_ethnic_salwar_1796097915896.jpg',
    imageFocus: 'object-[25%_20%]',
  },
  {
    id: 'salwar',
    title: 'Salwar',
    category: 'ethnic',
    categoryLabel: 'Ethnic & Suits',
    shortTag: 'Tailored Ease',
    description:
      'Comfortable and stylish salwars, narrow pants, and palazos crafted to your exact measurement.',
    styles: ['Classic Salwar', 'Narrow Pants', 'Flared Palazos'],
    image: '/src/assets/images/cat_ethnic_salwar_1796097915896.jpg',
    imageFocus: 'object-[25%_80%]',
  },
  {
    id: 'chudi',
    title: 'Chudi',
    category: 'ethnic',
    categoryLabel: 'Ethnic & Suits',
    shortTag: 'Graceful Flare',
    description:
      'Normal and direct chudidar stitching designed for graceful flare and absolute ease.',
    styles: ['Normal Chudidar', 'Direct Cut Chudidar', 'Matched Gathers'],
    image: '/src/assets/images/cat_ethnic_salwar_1796097915896.jpg',
    imageFocus: 'object-[75%_35%]',
  },
  {
    id: 'patiala',
    title: 'Patiala',
    category: 'ethnic',
    categoryLabel: 'Ethnic & Suits',
    shortTag: 'Pleated Drape',
    description:
      'Semi, dhoti, full, and kali patialas featuring authentic pleating and traditional styling.',
    styles: ['Semi Patiala', 'Dhoti & Full Patiala', 'Kali Patiala'],
    image: '/src/assets/images/cat_ethnic_salwar_1796097915896.jpg',
    imageFocus: 'object-[75%_65%]',
  },
  {
    id: 'lehenga',
    title: 'Lehenga',
    category: 'lehengas',
    categoryLabel: 'Lehengas & Ghagras',
    shortTag: 'Bridal Couture',
    description:
      'Exquisite bridal and festive lehengas, belts, petticoats, and can-can volume structuring.',
    styles: ['Bridal & Festive Lehengas', 'Waist Belts & Petticoats', 'Can-Can Structuring'],
    image: '/src/assets/images/cat_designer_lehenga_1796097915986.jpg',
    imageFocus: 'object-center',
  },
  {
    id: 'ghagra',
    title: 'Ghagra',
    category: 'lehengas',
    categoryLabel: 'Lehengas & Ghagras',
    shortTag: 'Regal Fall',
    description:
      'Kalli, normal, and fish-cut ghagras tailored to provide a gorgeous flare and regal fall.',
    styles: ['Kalli Ghagra', 'Normal Flared Ghagra', 'Fish-Cut Ghagra'],
    image: '/src/assets/images/cat_designer_lehenga_1796097915986.jpg',
    imageFocus: 'object-[50%_75%]',
  },
  {
    id: 'body-lehenga',
    title: 'Body Lehenga',
    category: 'lehengas',
    categoryLabel: 'Lehengas & Ghagras',
    shortTag: 'Seamless Fit',
    description:
      'Pane, laining, and multi-piece body lehengas engineered for a seamless silhouette.',
    styles: ['Pane Body Lehenga', 'Full Lining Finish', 'Multi-Piece Styling'],
    image: '/src/assets/images/cat_designer_lehenga_1796097915986.jpg',
    imageFocus: 'object-[50%_40%]',
  },
  {
    id: 'fish-cut-peticoat',
    title: 'Fish Cut Peticoat',
    category: 'lehengas',
    categoryLabel: 'Lehengas & Ghagras',
    shortTag: 'Mermaid Support',
    description:
      'Fish cut and kalli petticoats tailored to support mermaid and flared designer sarees.',
    styles: ['Fish Cut Petticoat', 'Kalli Support Petticoat', 'Custom Waistband'],
    image: '/src/assets/images/cat_saree_finishing_1796097917179.jpg',
    imageFocus: 'object-[50%_30%]',
  },
  {
    id: 'sarees',
    title: 'Sarees',
    category: 'works',
    categoryLabel: 'Specialty & Works',
    shortTag: 'Hand Finishing',
    description:
      'Falls, mullu, fancy kuchu, borders, net attachment, and pico finishing.',
    styles: ['Falls & Pico', 'Mullu & Fancy Kuchu', 'Borders & Net Attachment'],
    image: '/src/assets/images/cat_saree_finishing_1796097917179.jpg',
    imageFocus: 'object-center',
  },
  {
    id: 'design-works',
    title: 'Design Works',
    category: 'works',
    categoryLabel: 'Specialty & Works',
    shortTag: 'Artisan Craft',
    description:
      'Maggam work, computer embroidery, arya thread work, and specialized artisan styling.',
    styles: ['Maggam Work', 'Computer Embroidery', 'Arya Thread Work'],
    image: '/src/assets/images/cat_maggam_embroidery_1796097917592.jpg',
    imageFocus: 'object-[50%_60%]',
  },
];
