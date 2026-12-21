import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Trash2,
  User,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONTACT,
  CUSTOMER_TYPES,
  ENQUIRY_BRANDS,
  ENQUIRY_CATEGORIES,
} from '../data/catalogue';
import type { EnquiryPrefill, SubmittedEnquiry } from '../types/navigation';

interface EnquiryContactPageProps {
  prefill: EnquiryPrefill;
  prefillKey: number;
}

const STORAGE_KEY = 'nrs_recent_enquiries';

function loadRecentEnquiries(): SubmittedEnquiry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function EnquiryContactPage({ prefill, prefillKey }: EnquiryContactPageProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [customerType, setCustomerType] = useState(CUSTOMER_TYPES[0]);
  const [category, setCategory] = useState(
    prefill.category && ENQUIRY_CATEGORIES.includes(prefill.category)
      ? prefill.category
      : ENQUIRY_CATEGORIES[0]
  );
  const [brand, setBrand] = useState(
    prefill.brand && ENQUIRY_BRANDS.some((b) => b.value === prefill.brand) ? prefill.brand : ''
  );
  const [product, setProduct] = useState(prefill.product ?? '');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const [lastSubmitted, setLastSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [recentEnquiries, setRecentEnquiries] = useState<SubmittedEnquiry[]>(loadRecentEnquiries);

  useEffect(() => {
    if (prefill.product !== undefined) {
      setProduct(prefill.product);
    }
    if (prefill.category && ENQUIRY_CATEGORIES.includes(prefill.category)) {
      setCategory(prefill.category);
    }
    if (prefill.brand !== undefined && ENQUIRY_BRANDS.some((b) => b.value === prefill.brand)) {
      setBrand(prefill.brand);
    }
  }, [prefill, prefillKey]);

  const buildSummaryText = (entry: {
    name: string;
    mobile: string;
    customerType: string;
    category: string;
    brand: string;
    product: string;
    quantity: string;
    location: string;
    message: string;
  }) => {
    const lines = [
      `Hello New Raj Sanitation, I would like to enquire about ${entry.product.trim() || entry.category}${entry.brand ? ` (${entry.brand})` : ''}.`,
    ];
    if (entry.name.trim()) lines.push(`Name: ${entry.name.trim()} (${entry.customerType})`);
    if (entry.mobile.trim()) lines.push(`Mobile: ${entry.mobile.trim()}`);
    if (entry.quantity.trim()) lines.push(`Quantity: ${entry.quantity.trim()}`);
    if (entry.location.trim()) lines.push(`Location: ${entry.location.trim()}`);
    if (entry.message.trim()) lines.push(`Notes: ${entry.message.trim()}`);
    return lines.join('\n');
  };

  const whatsappUrl = buildWhatsAppUrl(
    buildSummaryText({
      name,
      mobile,
      customerType,
      category,
      brand,
      product,
      quantity,
      location,
      message,
    })
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const record: SubmittedEnquiry = {
      id: `NRS-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      customerType,
      category,
      brand,
      product: product.trim(),
      quantity: quantity.trim(),
      location: location.trim(),
      message: message.trim(),
    };

    setLastSubmitted(record);
    setCopied(false);

    const updated = [record, ...recentEnquiries].slice(0, 5);
    setRecentEnquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleCopySummary = async () => {
    if (!lastSubmitted) return;
    const text = buildSummaryText(lastSubmitted);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleClearHistory = () => {
    setRecentEnquiries([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="bg-light-surface-container-low py-12 lg:py-16 flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Product Enquiry Form */}
        <section
          id="enquiry-form"
          className="scroll-mt-24 lg:col-span-7 flex flex-col gap-6"
        >
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-5">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                Product Enquiry Form
              </h1>
              <p className="text-body-md text-light-on-surface-variant">
                Send your product requirement directly—no account or login needed. Our team will
                follow up with availability and quotation details.
              </p>
            </div>

            {lastSubmitted && (
              <div
                role="status"
                className="bg-accent-sky border border-accent-blue rounded-md p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2 text-on-accent-sky">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h2 className="font-headline text-title-md">Enquiry Prepared</h2>
                  </div>
                  <span className="font-mono text-label-md tabular-nums">{lastSubmitted.id}</span>
                </div>
                <p className="text-body-md text-on-accent-sky">
                  Thank you, {lastSubmitted.name}. Your enquiry for{' '}
                  {lastSubmitted.product || lastSubmitted.category} (Qty: {lastSubmitted.quantity},
                  Location: {lastSubmitted.location}) is ready. You can also click &ldquo;Enquire
                  via WhatsApp&rdquo; to send these details directly.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-accent-blue bg-light-surface text-on-accent-sky text-label-md font-semibold hover:bg-light-surface-container-low transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-whatsapp text-on-whatsapp text-label-md font-semibold hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Customer Name *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or business name"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Mobile Number *</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">
                  Email Address (Optional)
                </span>
                <input
                  type="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Customer Type *</span>
                <select
                  required
                  value={customerType}
                  onChange={(e) => setCustomerType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {CUSTOMER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Product Category *</span>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {ENQUIRY_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">
                  Brand Preference (Optional)
                </span>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {ENQUIRY_BRANDS.map((item) => (
                    <option key={item.label} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-label-lg text-light-on-surface">
                  Product Name (Optional)
                </span>
                <input
                  type="text"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="e.g., CPVC Pipes & Fittings, Wash Basin, Manhole Cover"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Quantity Required *</span>
                <input
                  type="text"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 25 pieces, 100 meters, Bulk"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Project Location *</span>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Andheri, Thane, Navi Mumbai"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-label-lg text-light-on-surface">
                  Additional Requirements or Message
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share pipe sizes, delivery timeline, or any specific project notes..."
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="sm:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-lg hover:bg-light-primary transition-colors duration-150 whitespace-nowrap"
                >
                  Submit Enquiry
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-whatsapp text-on-whatsapp font-body text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          {recentEnquiries.length > 0 && (
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
                <h2 className="font-headline text-title-md text-light-primary">
                  Recent Prepared Enquiries
                </h2>
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="inline-flex items-center gap-1 text-label-md text-light-on-surface-variant hover:text-light-error transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>
              <ul className="divide-y divide-light-outline-variant">
                {recentEnquiries.map((entry) => (
                  <li key={entry.id} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-title-md text-light-on-surface">
                        {entry.product || entry.category}
                      </span>
                      <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">
                        {entry.id}
                      </span>
                    </div>
                    <p className="text-label-md text-light-on-surface-variant">
                      {[
                        entry.name,
                        entry.brand || null,
                        `Qty: ${entry.quantity}`,
                        entry.location,
                        entry.createdAt,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Right Column: Contact Us & Coverage Map */}
        <aside id="contact" className="scroll-mt-24 lg:col-span-5 flex flex-col gap-6">
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
              <h2 className="font-headline text-headline-md text-light-primary">Contact Us</h2>
              <p className="text-body-md text-light-on-surface-variant">
                New Raj Sanitation — Mumbai, Maharashtra, India
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-label-md text-light-on-surface-variant">Owner</span>
                  <span className="font-headline text-title-md text-light-primary">
                    {BUSINESS_CONTACT.ownerName}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-label-md text-light-on-surface-variant">
                    Business Phone Numbers
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-headline text-title-md text-light-primary">
                    <a
                      href={BUSINESS_CONTACT.phonePrimaryHref}
                      className="hover:underline tabular-nums whitespace-nowrap"
                    >
                      {BUSINESS_CONTACT.phonePrimaryDisplay}
                    </a>
                    <span className="text-light-outline" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={BUSINESS_CONTACT.phoneSecondaryHref}
                      className="hover:underline tabular-nums whitespace-nowrap"
                    >
                      {BUSINESS_CONTACT.phoneSecondaryDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-label-md text-light-on-surface-variant">WhatsApp</span>
                  <a
                    href={`https://wa.me/${BUSINESS_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-headline text-title-md text-whatsapp hover:underline tabular-nums"
                  >
                    {BUSINESS_CONTACT.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-label-md text-light-on-surface-variant">
                    Business Email Address
                  </span>
                  <a
                    href={BUSINESS_CONTACT.emailHref}
                    className="font-headline text-title-md text-light-primary hover:underline break-words"
                  >
                    {BUSINESS_CONTACT.emailDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-label-md text-light-on-surface-variant">
                    Business Address
                  </span>
                  <p className="text-body-md text-light-on-surface break-words">
                    {BUSINESS_CONTACT.addressDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Service Coverage Map Card */}
          <div className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-2">
              <h3 className="font-headline text-title-md text-light-primary">
                Location &amp; Service Coverage
              </h3>
              <span className="text-label-md text-light-on-surface-variant whitespace-nowrap">
                Mumbai &amp; Nearby Regions
              </span>
            </div>

            <div className="aspect-[16/10] bg-light-surface-container-low relative overflow-hidden">
              <svg
                viewBox="0 0 480 300"
                className="w-full h-full"
                role="img"
                aria-label="Stylised map showing New Raj Sanitation supply coverage across Mumbai, Thane, and Navi Mumbai"
              >
                <rect width="480" height="300" fill="#eef4fb" />
                {/* Subtle grid lines */}
                <g stroke="#d5e3fc" strokeWidth="1">
                  <line x1="0" y1="60" x2="480" y2="60" />
                  <line x1="0" y1="120" x2="480" y2="120" />
                  <line x1="0" y1="180" x2="480" y2="180" />
                  <line x1="0" y1="240" x2="480" y2="240" />
                  <line x1="96" y1="0" x2="96" y2="300" />
                  <line x1="192" y1="0" x2="192" y2="300" />
                  <line x1="288" y1="0" x2="288" y2="300" />
                  <line x1="384" y1="0" x2="384" y2="300" />
                </g>

                {/* Simplified coastline landmass */}
                <path
                  d="M175 0 L390 0 L480 0 L480 300 L295 300 L275 245 L258 205 L245 170 L232 135 L208 165 L192 205 L182 250 L165 268 L152 248 L158 205 L162 155 L155 100 L168 45 Z"
                  fill="#ffffff"
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                />

                {/* Creek / harbour shape */}
                <path
                  d="M208 165 L232 135 L245 170 L258 205 L275 245 L295 300 L218 300 L204 252 L198 210 Z"
                  fill="#e7f2ff"
                />

                {/* Coverage radius */}
                <circle
                  cx="215"
                  cy="148"
                  r="98"
                  fill="#006398"
                  fillOpacity="0.08"
                  stroke="#006398"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Key Mumbai arterial lines */}
                <g stroke="#cbd5e1" strokeWidth="1.5" fill="none">
                  <path d="M172 25 L178 95 L184 150 L176 210 L165 258" />
                  <path d="M178 95 L248 75 L312 62" />
                  <path d="M184 150 L252 152 L322 185 L350 245" />
                </g>

                {/* Primary hub pin — Grant Road */}
                <g transform="translate(172, 224)">
                  <circle r="11" fill="#0f2c59" fillOpacity="0.16" />
                  <circle r="5.5" fill="#0f2c59" stroke="#ffffff" strokeWidth="2" />
                </g>

                {/* Regional zone markers */}
                <g fill="#006398">
                  <circle cx="252" cy="74" r="3.5" />
                  <circle cx="322" cy="185" r="3.5" />
                  <circle cx="184" cy="146" r="3.5" />
                  <circle cx="176" cy="60" r="3.5" />
                </g>

                {/* Labels */}
                <g fontFamily="Instrument Sans, sans-serif" fontSize="11" fill="#1a1b1f">
                  <text x="188" y="227" fontWeight="600" fill="#00173b">
                    Grant Road (NRS)
                  </text>
                  <text x="196" y="149" fill="#44474f">
                    Central Mumbai
                  </text>
                  <text x="262" y="78" fill="#44474f">
                    Thane
                  </text>
                  <text x="332" y="189" fill="#44474f">
                    Navi Mumbai
                  </text>
                  <text x="186" y="64" fill="#44474f">
                    Borivali / Mira Rd
                  </text>
                  <text x="38" y="176" fontSize="10" fill="#515f74">
                    Arabian Sea
                  </text>
                </g>
              </svg>
            </div>

            <div className="px-6 py-4 border-t border-light-outline-variant bg-light-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-body-md text-light-on-surface-variant">
                {BUSINESS_CONTACT.addressDisplay}
              </span>
              <a
                href={BUSINESS_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-label-lg text-accent-blue hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
