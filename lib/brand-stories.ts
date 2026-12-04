export type BrandStory = {
  name: string;
  logo: string;
  image: string;
  imageAlt: string;
  category: string;
  headline: string;
  position?: string;
};

export const BRAND_STORIES: BrandStory[] = [
  {
    name: 'KEEN', logo: '/brands/keen-logo.jpg',
    image: '/brands/keen-campaign.webp',
    imageAlt: 'KEEN footwear campaign with outdoor sandals',
    category: 'Footwear / Everyday adventure', headline: 'A little further outside.',
  },
  {
    name: 'Gramicci', logo: '/brands/gramicci-logo.jpg',
    image: '/brands/gramicci-campaign.webp',
    imageAlt: 'Gramicci outdoor clothing styled with a yellow overshirt and relaxed trousers',
    category: 'Clothing / Freedom to move', headline: 'Made to move your way.',
    position: 'center 25%',
  },
  {
    name: 'Snow Peak', logo: '/brands/snow-peak-logo.png',
    image: '/brands/snow-peak-campaign.webp',
    imageAlt: 'Snow Peak Fieldrise camping collection in the outdoors',
    category: 'Outdoor living / Japanese design', headline: 'Make time for the outdoors.',
  },
  {
    name: 'YETI', logo: '/brands/yeti-logo.jpg',
    image: '/brands/yeti-campaign.webp',
    imageAlt: 'YETI insulated drinkware out on the water',
    category: 'Drinkware / Built for the wild', headline: 'Take the long way home.',
  },
  {
    name: 'NANGA', logo: '/brands/nanga-logo.jpg',
    image: '/brands/nanga-campaign.webp',
    imageAlt: 'NANGA Aurora winter campaign beneath the northern lights',
    category: 'Clothing / Mountain heritage', headline: 'Warmth for what’s ahead.',
  },
  {
    name: 'Topo Designs', logo: '/brands/topo-designs-logo.png',
    image: '/brands/topo-designs-campaign.webp',
    imageAlt: 'Topo Designs yellow and green backpack worn on an everyday outing',
    category: 'Bags / Colorado roots', headline: 'Pack a different perspective.',
  },
  {
    name: 'NEMO Equipment', logo: '/brands/nemo-logo.png',
    image: '/brands/nemo-campaign.webp',
    imageAlt: 'NEMO camping equipment on a snowy mountain at sunrise',
    category: 'Camp equipment / Sleep outside', headline: 'Find your room with a view.',
  },
];
