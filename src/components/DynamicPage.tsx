'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, Loader2 } from 'lucide-react';
import SectionSidebar from './SectionSidebar';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface DynamicPageProps {
  slug: string;
  title: string;
  breadcrumbs: BreadcrumbItem[];
  heroImage?: string;
  fallbackContent?: string;
  fallbackImages?: string[];
  section?: string; // key into SECTION_SIDEBARS - determines which nav links appear in sidebar
}

export default function DynamicPage({
  slug,
  title,
  breadcrumbs,
  heroImage,
  fallbackContent,
  fallbackImages = [],
  section,
}: DynamicPageProps) {
  const [pageContent, setPageContent] = useState<string>('');
  const [pageImages, setPageImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch(`/api/page-content?slug=${encodeURIComponent(slug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.text) setPageContent(data.text);
          if (data.images) setPageImages(data.images);
        }
      } catch {
        // Use fallback
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, [slug]);

  const content = pageContent || fallbackContent || '';
  const images = pageImages.length > 0 ? pageImages : fallbackImages;

  // Split content into paragraphs - support both \n\n and sentence-based splitting
  const paragraphs = content
    .split(/\n\n+/)
    .flatMap(p => {
      const trimmed = p.trim();
      if (trimmed.length < 30) return [];
      // If a paragraph is very long, split by sentences
      if (trimmed.length > 500) {
        const sentences = trimmed.match(/[^.!?]+[.!?]+/g) || [trimmed];
        const groups: string[] = [];
        let current = '';
        for (const s of sentences) {
          current += s;
          if (current.length > 300) {
            groups.push(current.trim());
            current = '';
          }
        }
        if (current.trim()) groups.push(current.trim());
        return groups;
      }
      return [trimmed];
    })
    .filter(p => p.length > 20)
    .slice(0, 20);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-[#f5f5f5] py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm flex-wrap">
            <Link href="/" className="text-gray-500 hover:text-[#c41230] transition-colors">Home</Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-gray-400" />
                {crumb.href ? (
                  <Link href={crumb.href} className="text-gray-500 hover:text-[#c41230] transition-colors">{crumb.label}</Link>
                ) : (
                  <span className="text-[#1a1a2e] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Image */}
      {heroImage && (
        <div className="relative h-[30vh] md:h-[40vh] overflow-hidden">
          <img src={heroImage} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-4 w-full pb-8">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">{title}</h1>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {!heroImage && <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-8">{title}</h1>}

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-[#c41230]" />
                <span className="ml-3 text-gray-500">Loading content...</span>
              </div>
            ) : (
              <div className="prose max-w-none">
                {paragraphs.map((para, idx) => (
                  <p key={idx} className="text-gray-600 leading-relaxed mb-4">{para}</p>
                ))}

                {/* Images Grid */}
                {images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                    {images.slice(0, 9).map((img, idx) => (
                      <div key={idx} className="aspect-[4/3] overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow group">
                        <img
                          src={img}
                          alt={`${title} - Image ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar - Section Navigation + Enquire/Contact/Brochure */}
          <div className="lg:col-span-1">
            {section ? (
              <SectionSidebar section={section} />
            ) : (
              /* Fallback for pages without a section - show basic sidebar */
              <div className="space-y-6">
                <a
                  href="tel:18001036855"
                  className="flex items-center gap-3 bg-[#f5f5f5] px-5 py-4 rounded-lg hover:bg-[#eaeaea] transition-colors group"
                >
                  <div className="w-10 h-10 bg-[#c41230] rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Call Now</p>
                    <p className="text-sm font-bold text-[#1a1a2e] group-hover:text-[#c41230]">1800-103-6855</p>
                  </div>
                </a>
                <Link
                  href="/e-catalogue"
                  className="flex items-center justify-between bg-[#c41230] text-white px-5 py-4 rounded-lg hover:bg-[#a50f28] transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold">Download Brochure</p>
                    <p className="text-xs text-white/70">Get our complete product catalog</p>
                  </div>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
