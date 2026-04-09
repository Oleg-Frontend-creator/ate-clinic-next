export interface Doctor {
  name: string;
  specialty: string;
  bio: string;
  img: string;
  slug?: string;
}

export interface Service {
  title: string;
  desc: string;
  price: string;
  img: string;
  slug?: string;
}

export interface Promotion {
  title: string;
  desc: string;
  badge: string;
  color: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}

export interface GalleryImage {
  src: string;
  label: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  service: string;
}
