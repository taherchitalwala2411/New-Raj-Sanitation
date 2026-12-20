export type PageId = 'home' | 'about' | 'products' | 'enquiry';

export type NavSection = 'home' | 'about' | 'products' | 'brands' | 'contact';

export interface EnquiryPrefill {
  product?: string;
  category?: string;
  brand?: string;
}

export interface NavigationOptions {
  section?: string;
  category?: string;
  brand?: string;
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
