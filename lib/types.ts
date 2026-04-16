export type NavItem = {
  label: string;
  href: string;
  cta?: boolean;
  children?: NavItem[];
};

export type FooterGroup = {
  title: string;
  items: NavItem[];
};

export type IconName =
  | "mower"
  | "seasonal"
  | "mulch"
  | "shield"
  | "check"
  | "map"
  | "phone"
  | "mail"
  | "quote"
  | "star"
  | "clock"
  | "menu"
  | "close"
  | "sprout"
  | "arrow"
  | "trim";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: IconName;
  image: string;
  bullets: string[];
  featured: boolean;
};

export type Review = {
  name: string;
  location: string;
  rating: 5;
  service: string;
  quote: string;
  source: string;
  isPlaceholder: boolean;
};

export type GalleryProject = {
  slug: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
};

export type ServiceAreaGroup = {
  title: string;
  areas: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  image: string;
};
