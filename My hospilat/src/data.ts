/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, ExpertiseService, Testimonial } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'mountain-view-resort',
    title: 'L\'Horizon Alpine Chalet Reserve',
    category: 'Elite Penthouse Suite',
    location: 'Engadin Valley, St. Moritz, Switzerland',
    year: 'St. Moritz Reserve',
    image: 'https://images.unsplash.com/photo-1548625361-155deee223d2?q=80&w=1200&auto=format&fit=crop',
    description: 'Surgically integrated modern alpine architecture overlooking majestic snow-touched pine peaks. Features a timber-clad private fireplace, soaring 6-meter window facades, personal geothermal thermal pools, and dedicated mountain guide.',
    metrics: {
      firstLabel: 'Suite Footprint',
      firstValue: '340 m²',
      secondLabel: 'Geothermal Thermal Pool Temp',
      secondValue: '39°C Constant'
    },
    details: [
      'St. Moritz private ski-in/ski-out helipad access with exclusive alpine lounge privileges.',
      'Acoustically micro-calibrated sleeping quarters featuring hand-carded natural Swiss wool fill.',
      'Floor-to-ceiling retractable insulated triple-glazed walls facing alpine glaciers.',
      'Circadian custom lighting matched to local snow reflection gradients.'
    ]
  },
  {
    id: 'oceanfront-luxury-hotel',
    title: 'L\'Horizon Amalfi Cliffside Sanctuary',
    category: 'Panoramic Ocean Estate',
    location: 'Amalfi Coast, Positano, Italy',
    year: 'Mediterranean Reserve',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
    description: 'Breathtaking Roman-inspired sanctuary perched on sheer Positano cliffs. Floating travertine stairs lead to a stunning saltwater infinity pool, raw linen-draped outdoor dining cabanas, and spectacular sunset views.',
    metrics: {
      firstLabel: 'Infinity Pool Size',
      firstValue: '22 Meter',
      secondLabel: 'Ocean Elevation Vista',
      secondValue: '120m Above Sea'
    },
    details: [
      'Retractable floor-to-ceiling glass arches bringing Mediterranean winds and sea spray directly inside.',
      'Scented air circulating with hints of organic local Amalfi lemons and coastal white sage.',
      'Private yacht charter service accessible via custom carved cliffside lift.',
      'Historical fresco artwork curated inside a limestone sanctuary bar.'
    ]
  },
  {
    id: 'wellness-retreat-experience',
    title: 'L\'Horizon Kyoto Bamboo Ryokan',
    category: 'Classic Garden Villa',
    location: 'Higashiyama Forest, Kyoto, Japan',
    year: 'Kyoto Sanctuary',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&auto=format&fit=crop',
    description: 'An ultra-private wellness retreat positioned adjacent to silent bamboo forests. Crafted using traditional interlocking Hinoki pine, featuring open-air mineral garden baths and private Zen garden sand circles.',
    metrics: {
      firstLabel: 'Private Garden Space',
      firstValue: '150 m²',
      secondLabel: 'Hot Spring Mineral Content',
      secondValue: 'High Onsen Class'
    },
    details: [
      'Acoustically isolated authentic tatami tea pavilion built with interlocking joints.',
      'Natural volcanic plaster walls regulating moisture and purifying incoming bamboo forest breeze.',
      'Bespoke yukata loungewear woven with high-thread count Egyptian linen and local raw silk.',
      'Bespoke scent therapy calibrated precisely to shift according to regional diurnal hours.'
    ]
  },
  {
    id: 'private-island-villas',
    title: 'L\'Horizon Overwater Ocean Residence',
    category: 'Lagoon Sanctuary Villa',
    location: 'Noonu Atoll Reserves, Maldives',
    year: 'Maldives Sanctuary',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1200&auto=format&fit=crop',
    description: 'An architectural marvel hovering beautifully over crystal-clear lagoon waters. Features retractable sun roofs for celestial star watching, overwater glass flooring panels, and a water slide entering the ocean directly.',
    metrics: {
      firstLabel: 'Lagoon Deck Area',
      firstValue: '280 m²',
      secondLabel: 'Coral Reef Proximity',
      secondValue: '15 Meters Only'
    },
    details: [
      'Powered 100% by high-efficiency architectural aesthetic solar shingles.',
      'Direct descent sea ladders with private luxury scuba gear prepared inside the suite villa.',
      'Under-villa underwater marine lounge with reinforced curved acrylic viewing walls.',
      'Inhouse chef preparation available from raw catch-of-the-day dining lists.'
    ]
  },
  {
    id: 'boutique-heritage-resort',
    title: 'L\'Horizon Historic Palace Duplex',
    category: 'Heritage Grand Suite',
    location: 'Florence Historic Center, Italy',
    year: 'Florence Suite',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    description: 'Experience pure nobility inside a meticulously restored 15th-century historical palace. Merges grand classical wood ceilings and majestic frescoes with state-of-the-art silent climate and biometric controls.',
    metrics: {
      firstLabel: 'Ceiling Clearance',
      firstValue: '6.5 Meters',
      secondLabel: 'Historical Fresco Preservation',
      secondValue: 'Circa 1482'
    },
    details: [
      'Original restored fresco art details guarded under UV-balanced glass lighting.',
      'Temperature and moisture maintained at museum-level precision completely silently.',
      'Bespoke in-wall absolute sound insulation system preventing any city noise infiltration.',
      'Private keyless biometric entry with automated welcome scent spray customization.'
    ]
  },
  {
    id: 'luxury-hospitality-platform',
    title: 'L\'Horizon Ocean-Edge Estate',
    category: 'Exclusive Beach Villa',
    location: 'Gustavia Coastal Slopes, St. Barths',
    year: 'St. Barths Estate',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop',
    description: 'Perched on high white sandy beaches, this multi-pavilioned estate delivers infinite views of yacht passages. Featuring private sand beaches, personal full-time butlers, and bespoke sound and cinema hubs.',
    metrics: {
      firstLabel: 'Private Beachfront',
      firstValue: '60 Meters',
      secondLabel: 'Dedicated Attendants',
      secondValue: '1:1 Guest Ratio'
    },
    details: [
      'Gourmet open-air professional chef kitchen featuring bespoke wood-burning ovens.',
      'Custom beach-side fire pit and outdoor open cinema layout prepared nightly.',
      'Smart water desalinization system providing fresh mineralized drinking water in suite.',
      'State-of-the-art surround sound array concealed entirely in structural columns.'
    ]
  }
];

export const SERVICES_DATA: ExpertiseService[] = [
  {
    id: 'guest-experience-design',
    title: 'The Elite Guest Journey',
    description: 'We orchestrate your entire stay starting from pre-arrival customization—calibrating bed linen fiber metrics, custom scent preferences, acoustic noise cancel levels, and airport helicopter pickup times.',
    iconName: 'Compass',
    features: [
      'Helicopter / Private Yacht airport transfer logistics',
      'Personal boutique butler assigned to your party 24/7',
      'Diurnal absolute circadian room automation templates',
      'Personal preference database remembered globally'
    ]
  },
  {
    id: 'resort-architecture',
    title: 'Sanctuaries & Wellbeing Spas',
    description: 'World-renowned medical spa and wellbeing procedures integrated directly into the natural springs. From deep hot-stone therapies to mineral onsens, rejuvenating body and mind.',
    iconName: 'Sparkles',
    features: [
      'Private geothermal spring therapy circuits',
      'Bespoke personalized aromatherapy sessions',
      'Lightless volcanic clay soundproof meditation spheres',
      'Expert certified physical regeneration therapists'
    ]
  },
  {
    id: 'booking-platforms',
    title: 'Michelin Culinary Creations',
    description: 'Private multi-Michelin-starred dining inside your suite or on spectacular ocean cliffs. Featuring bespoke menus custom-tailored by our resident chefs according to your personal nutritional specifications.',
    iconName: 'CalendarRange',
    features: [
      'Personal in-suite chef-on-demand service',
      'Cellar access to ultra-premium vintage local vineyards',
      'Ingredients harvested fresh daily from our private gardens',
      'Bespoke ocean-side cliffside table arrangements'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    quote: 'L\'Horizon does not simply host its guests; they protect their peace and elevate their consciousness. Our two weeks in the Alpine Chalet Reserve was absolute tranquility—every breath and detail was pristine.',
    author: 'Baroness Helena von Wertheim',
    role: 'Elite Member',
    property: 'Alpine Chalet Group',
    rating: 5
  },
  {
    id: 't2',
    quote: 'Choosing the Amalfi Sanctuary for our private retreat was the best choice of our year. Returning from high-pressure corporate schedules, their custom sensory and aromatherapy options let us recover completely.',
    author: 'Gianluca Barberini',
    role: 'Managing Director',
    property: 'Barberini Equities, Milan',
    rating: 5
  },
  {
    id: 't3',
    quote: 'The level of customized smart suite personalization is unprecedented. Before our yacht even reached the Maldives resort, our preferred room twilight ambient temperature, humidity, pillow density, and sunset scents were ready.',
    author: 'Sarah Naidoo',
    role: 'Legacy Patron',
    property: 'Maldives Ocean Guest',
    rating: 5
  }
];
