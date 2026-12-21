import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type InlineSegment,
} from '../data/blog';
import { buildWhatsAppUrl } from '../data/catalogue';
import { CategoryIcon } from '../components/CategoryIcon';
import type { NavigationOptions, PageId } from '../types/navigation';

interface BlogPageProps {
  selectedSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

function ArticleImage({
  article,
  aspectClassName = 'aspect-[16/9]',
}: {
  article: BlogArticle;
  aspectClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${aspectClassName} w-full bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden flex items-center justify-center`}
    >
      {!failed ? (
        <img
          src={article.imageUrl}
          alt={article.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 p-6 text-center w-full h-full bg-light-surface-container-low">
          <CategoryIcon category={article.category} className="w-10 h-10 text-light-outline" />
          <span className="text-label-md text-light-on-surface-variant">{article.category}</span>
        </div>
      )}
    </div>
  );
}

function RichParagraph({
  segments,
  onSelectArticle,
  onNavigate,
  className,
}: {
  segments: InlineSegment[];
  onSelectArticle: (slug: string | null) => void;
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
  className: string;
}) {
  return (
    <p className={className}>
      {segments.map((segment, index) => {
        switch (segment.type) {
          case 'articleLink':
            return (
              <a
                key={index}
                href={`/blog/${segment.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelectArticle(segment.slug);
                }}
                className="text-accent-blue font-medium underline underline-offset-4 decoration-accent-blue/40 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                {segment.label}
              </a>
            );
          case 'categoryLink':
            return (
              <a
                key={index}
                href="/products"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('products', { category: segment.category });
                }}
                className="text-accent-blue font-medium underline underline-offset-4 decoration-accent-blue/40 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                {segment.label}
              </a>
            );
          case 'contactLink':
            return (
              <a
                key={index}
                href="/contact"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('enquiry', { section: 'enquiry-form' });
                }}
                className="text-accent-blue font-medium underline underline-offset-4 decoration-accent-blue/40 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                {segment.label}
              </a>
            );
          case 'externalLink':
            return (
              <a
                key={index}
                href={segment.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1 text-accent-blue font-medium underline underline-offset-4 decoration-accent-blue/40 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                <span>{segment.label}</span>
                <ExternalLink className="w-3.5 h-3.5 self-center shrink-0" aria-hidden="true" />
              </a>
            );
          case 'text':
          default:
            return <span key={index}>{segment.value}</span>;
        }
      })}
    </p>
  );
}

export function BlogPage({ selectedSlug, onSelectArticle, onNavigate }: BlogPageProps) {
  const [activeTopic, setActiveTopic] = useState<string>('All Topics');

  const activeArticle = useMemo(
    () => (selectedSlug ? BLOG_ARTICLES.find((a) => a.slug === selectedSlug) ?? null : null),
    [selectedSlug]
  );

  const visibleArticles = useMemo(() => {
    if (activeTopic === 'All Topics') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === activeTopic);
  }, [activeTopic]);

  if (activeArticle) {
    const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug);
    const whatsappHref = buildWhatsAppUrl(
      `Hello New Raj Sanitation, I read "${activeArticle.title}" and would like to enquire about ${activeArticle.primaryKeyword}.`
    );

    return (
      <article className="bg-light-surface flex-1">
        {/* Back Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="bg-light-surface-container-low border-b border-light-outline-variant"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
            <a
              href="/blog"
              onClick={(event) => {
                event.preventDefault();
                onSelectArticle(null);
              }}
              className="inline-flex items-center gap-2 text-label-lg text-accent-blue hover:text-light-primary transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to All Guides</span>
            </a>
            <span className="text-label-md text-light-on-surface-variant hidden sm:inline">
              {activeArticle.category}
            </span>
          </div>
        </nav>

        {/* Article Header — Single H1 */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-label-md text-light-on-surface-variant">
            <span className="text-accent-blue font-semibold">{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={activeArticle.isoDate}>{activeArticle.publishedDate}</time>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {activeArticle.author}</span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile md:text-display-lg text-light-primary text-balance">
            {activeArticle.title}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            {activeArticle.excerpt}
          </p>
        </header>

        {/* Featured Photograph */}
        <figure className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <ArticleImage article={activeArticle} aspectClassName="aspect-[16/9]" />
          </div>
          <figcaption className="mt-3 text-label-md text-light-on-surface-variant">
            {activeArticle.imageCaption}
          </figcaption>
        </figure>

        {/* Article Content — Question H2s immediately followed by direct AEO answers */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            {activeArticle.intro.map((segments, index) => (
              <RichParagraph
                key={index}
                segments={segments}
                onSelectArticle={onSelectArticle}
                onNavigate={onNavigate}
                className="font-body text-[17px] leading-[1.75] text-light-on-surface"
              />
            ))}
          </div>

          {activeArticle.sections.map((section) => (
            <section key={section.question} className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-light-primary text-balance">
                {section.question}
              </h2>

              <p className="font-body text-[16.5px] leading-[1.7] font-medium text-light-on-surface bg-light-surface-container-low border border-light-outline-variant rounded-md p-5">
                {section.directAnswer}
              </p>

              {section.paragraphs.map((segments, index) => (
                <RichParagraph
                  key={index}
                  segments={segments}
                  onSelectArticle={onSelectArticle}
                  onNavigate={onNavigate}
                  className="font-body text-[16px] leading-[1.75] text-light-on-surface-variant"
                />
              ))}

              {section.subsections?.map((sub) => (
                <div key={sub.subheading} className="flex flex-col gap-2 pt-1">
                  <h3 className="font-headline text-title-lg text-light-primary">
                    {sub.subheading}
                  </h3>
                  {sub.paragraphs.map((segments, index) => (
                    <RichParagraph
                      key={index}
                      segments={segments}
                      onSelectArticle={onSelectArticle}
                      onNavigate={onNavigate}
                      className="font-body text-[16px] leading-[1.75] text-light-on-surface-variant"
                    />
                  ))}
                </div>
              ))}

              {section.points && (
                <ul className="border-t border-light-outline-variant pt-4 flex flex-col gap-2.5">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-body-md text-light-on-surface"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-accent-blue shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Summary Takeaways */}
          <aside className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-light-primary">
              What should you remember before buying?
            </h2>
            <ul className="flex flex-col gap-2.5">
              {activeArticle.takeaways.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-md text-light-on-surface-variant"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-accent-blue shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Reputed Outbound References */}
          <aside className="border-t border-light-outline-variant pt-6 flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-light-primary">
              Official References &amp; Further Reading
            </h3>
            <ul className="flex flex-col gap-2.5">
              {activeArticle.sources.map((source) => (
                <li key={source.href} className="text-body-md text-light-on-surface-variant">
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent-blue font-medium hover:text-light-primary underline underline-offset-4 decoration-accent-blue/40"
                  >
                    <span>{source.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true"> — </span>
                  <span>{source.note}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Contextual CTA */}
          <div className="bg-light-primary-container text-light-on-primary-container rounded-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline text-title-lg">
                Need help with {activeArticle.primaryKeyword}?
              </h3>
              <p className="text-body-md text-light-on-primary-container/85">
                Browse what we supply or send your material list directly to our Grant Road shop.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/products"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('products', { category: activeArticle.category });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-light-surface text-light-primary text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap"
              >
                <span>View Products</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-whatsapp text-on-whatsapp text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Internal Links to All Other Articles */}
        <section className="bg-light-surface-container-low border-t border-light-outline-variant py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <h2 className="font-headline text-headline-md text-light-primary">
              Which other guides can help with your project?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {relatedArticles.map((article) => (
                <a
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onSelectArticle(article.slug);
                  }}
                  className="group text-left bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
                >
                  <ArticleImage article={article} aspectClassName="aspect-[16/9]" />
                  <div className="p-6 flex flex-col gap-2.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-label-md text-light-on-surface-variant">
                      <span className="text-accent-blue font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-primary group-hover:text-accent-blue transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant flex-1">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-label-lg text-accent-blue pt-2">
                      <span>Read {article.primaryKeyword} Guide</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </article>
    );
  }

  return (
    <>
      {/* Blog Listing Header — Single H1 */}
      <section className="bg-light-surface border-b border-light-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-label-md font-semibold text-accent-blue">
              New Raj Sanitation Blog
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Simple Buying Guides for Sanitaryware &amp; Plumbing
            </h1>
            <p className="text-body-lg text-light-on-surface-variant">
              Clear answers on Jaquar Sanitaryware, GI pipe price per kg, plumbing materials, and
              bathroom fittings—written from real questions at our Grant Road shop.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BLOG_CATEGORIES.map((topic) => {
              const isSelected = topic === activeTopic;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveTopic(topic)}
                  className={`inline-flex items-center px-4 py-2 rounded font-body text-label-lg whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue ${
                    isSelected
                      ? 'bg-light-primary-container text-light-on-primary-container border border-light-primary-container'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low hover:border-light-primary'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-light-surface-container-low py-12 lg:py-16 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <h2 className="text-body-md text-light-on-surface-variant tabular-nums font-normal">
            Showing {visibleArticles.length} guide{visibleArticles.length === 1 ? '' : 's'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-light-primary"
              >
                <a
                  href={`/blog/${article.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onSelectArticle(article.slug);
                  }}
                  className="text-left flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-inset"
                >
                  <ArticleImage article={article} aspectClassName="aspect-[16/9]" />
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-label-md text-light-on-surface-variant">
                      <span className="text-accent-blue font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.isoDate}>{article.publishedDate}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-primary group-hover:text-accent-blue transition-colors text-balance">
                      {article.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant flex-1">
                      {article.excerpt}
                    </p>
                    <div className="pt-2 flex items-center justify-between gap-2 text-label-lg text-accent-blue border-t border-light-outline-variant/60 mt-1">
                      <span>Read {article.primaryKeyword} Guide</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
