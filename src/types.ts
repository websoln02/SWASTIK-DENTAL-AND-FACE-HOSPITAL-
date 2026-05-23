export interface Treatment {
  id: string;
  title: string;
  category: "dental" | "aesthetic" | "preventive";
  shortDesc: string;
  longDesc: string;
  iconName: string; // Used to resolve to Lucide icon
  duration: string;
  benefits: string[];
  image: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TransformationItem {
  id: string;
  title: string;
  description: string;
  beforeImg: string;
  afterImg: string;
  category: "dental" | "aesthetic";
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  treatmentName: string;
  comment: string;
  date: string;
  avatarLetter: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "interior" | "treatment" | "equipment" | "staff";
  image: string;
  aspectRatio: "square" | "video" | "wide";
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Appointment {
  id: string;
  fullName: string;
  phone: string;
  treatment: string;
  date: string;
  timeSlot: string;
  message?: string;
  status: "pending" | "confirmed";
  createdAt: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}
