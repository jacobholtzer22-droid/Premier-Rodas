import {
  Scissors,
  Leaf,
  Snowflake,
  Sprout,
  TreeDeciduous,
  Award,
  Clock,
  HeartHandshake,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ---------------------------------------------------------------- */
/*  Business info — single source of truth for contact details      */
/* ---------------------------------------------------------------- */

export const BUSINESS = {
  name: 'Rodas Premier Landscaping',
  shortName: 'Rodas Premier',
  legalName: 'Rodas Premier Lawn & Snow Services',
  tagline: 'Transforming Lawns, One Yard at a Time',
  blurb:
    'Full-service landscaping, lawn maintenance and snow removal for residential and commercial properties around Grand Rapids.',
  phone: '(616) 337-8944',
  phoneHref: 'tel:+16163378944',
  email: 'premierlawncare50@gmail.com',
  emailHref: 'mailto:premierlawncare50@gmail.com',
  area: 'Grand Rapids & West Michigan',
  hours: 'Mon–Sat 8 AM – 6 PM',
  facebook: 'https://www.facebook.com/profile.php?id=61566481028465',
};

/* ---------------------------------------------------------------- */
/*  Services                                                         */
/* ---------------------------------------------------------------- */

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  icon: LucideIcon;
  features: string[];
  image?: string;
  imageAlt?: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'landscaping',
    title: 'Landscaping',
    short:
      'Landscape design and installation, mulch and rock beds, planting, tear-outs, and spring and fall cleanups for homes and businesses.',
    long: 'From fresh garden beds to full property refreshes, our landscaping brings structure and beauty to your outdoor space. We handle design, planting, pruning, mulching, and seasonal cleanups, building landscapes that look incredible today and grow more beautiful over time.',
    icon: Leaf,
    image: '/images/gallery/rodas-492.jpg',
    imageAlt: 'Crew spreading river rock into a drainage bed under a deck with a compact track loader',
    features: [
      'Landscape design & installation',
      'Mulching & bed refreshes',
      'River rock & boulder beds',
      'Planting: trees, shrubs & perennials',
      'Pruning & shaping',
      'Spring & fall seasonal cleanups',
      'Landscape tear-outs',
      'Bush & shrub removal',
      'Retaining walls',
    ],
  },
  {
    slug: 'lawn-care',
    title: 'Lawn Care',
    short:
      'Weekly mowing, edging and trimming that keeps residential and commercial properties sharp all season long.',
    long: 'We specialize in creating and maintaining beautiful lawns that elevate the look of your home or business. From precision mowing and crisp edging to debris removal and customized care plans, every visit leaves your yard looking pristine, treated like it was our own.',
    icon: Scissors,
    image: '/images/gallery/rodas-045.jpg',
    imageAlt: 'Commercial stand-on mower on a large striped lawn in front of an office building',
    features: [
      'Precision mowing for a clean, even cut',
      'Trimming & edging for sharp, professional lines',
      'Debris removal to keep your lawn pristine',
      'Shrub & hedge trimming',
      'Customized lawn care plans',
    ],
  },
  {
    slug: 'snow-removal',
    title: 'Snow Removal',
    short:
      'Dependable snow plowing, sidewalk clearing and de-icing that keeps driveways and commercial lots safe all winter.',
    long: 'When the snow falls, we show up. Our efficient and reliable snow plowing and de-icing services keep your driveways, walkways, and lots clear and safe through every Michigan winter, with the dependable communication you can plan around.',
    icon: Snowflake,
    image: '/images/gallery/rodas-277.jpg',
    imageAlt: 'Rodas Premier plow truck with its blade down, actively plowing a snow-covered street between townhomes during a Michigan snowfall',
    features: [
      'Residential driveway plowing',
      'Commercial lot clearing',
      'Sidewalk & walkway clearing',
      'De-icing & salting',
      'Reliable storm-by-storm response',
    ],
  },
];

/* ---------------------------------------------------------------- */
/*  Testimonials                                                     */
/* ---------------------------------------------------------------- */

export const TESTIMONIALS = [
  {
    name: 'Mary',
    quote:
      'Wonderful company to work with. He was very conscientious with his work and did a thorough job like it was his own yard. Very professional and kind, I would highly recommend Premier Lawn Care.',
  },
  {
    name: 'Rodger Garrison',
    quote:
      'Rodas Premier Lawn and Snow Service is a reliable, consistent team that will more than meet your expectations. You will be rewarded by having their team’s services working for you.',
  },
  {
    name: 'Digla Mazariegos',
    quote:
      'Rodas Premier Lawn and Snow Services does an amazing job all the time and is always available for any extra clean-ups we need. Highly recommend.',
  },
];

/* ---------------------------------------------------------------- */
/*  Service areas                                                    */
/* ---------------------------------------------------------------- */

export const SERVICE_AREAS = [
  'Grand Rapids',
  'East Grand Rapids',
  'Walker',
  'Wyoming',
  'Plainfield',
  'Rockford',
];

/* ---------------------------------------------------------------- */
/*  About highlights                                                 */
/* ---------------------------------------------------------------- */

export const ABOUT_HIGHLIGHTS: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'Skilled Professionals',
    body: 'An experienced, passionate team of lawn care and landscaping technicians who take pride in every detail.',
    icon: Award,
  },
  {
    title: 'Dependable & On Time',
    body: 'Clear communication and reliable scheduling so you always know when we’ll be there, rain, shine, or snow.',
    icon: Clock,
  },
  {
    title: 'Treated Like Our Own',
    body: 'We care for every property as if it were our own home, that’s the difference our customers notice most.',
    icon: HeartHandshake,
  },
  {
    title: 'Lawn in Summer, Plows in Winter',
    body: 'Mowing and landscaping through the warm months, snow and ice in the cold ones. Same crew the whole way.',
    icon: TreeDeciduous,
  },
];

/* ---------------------------------------------------------------- */
/*  Gallery — real job photos live in the generated manifest at       */
/*  lib/gallery.ts (GALLERY_IMAGES). Optimized files: public/images/   */
/*  gallery/. Regenerate the manifest after adding/removing photos.    */
/* ---------------------------------------------------------------- */
