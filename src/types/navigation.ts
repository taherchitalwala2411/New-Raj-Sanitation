export type PageId = 'home' | 'about' | 'products' | 'blog' | 'enquiry' | 'not-found';

export type NavSection = 'home' | 'about' | 'products' | 'brands' | 'blog' | 'contact' | 'none';

export interface EnquiryPrefill {
  product?: string;
  category?: string;
  brand?: string;
}

export interface NavigationOptions {
  section?: string;
  category?: string;
  brand?: string;
  blogSlug?: string;
  prefill?: EnquiryPrefill;
}

export interface SubmittedEnquiry {
  id: string;
  createdAt: string;
  name: string;
  mobile: string;
  email: string;
  customerType: string;
  category: string;
  brand: string;
  product: string;
  quantity: string;
  location: string;
  message: string;
}
