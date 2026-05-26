'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import SectionSidebar from './SectionSidebar';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ContentPageProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  heroImage?: string;
  content: React.ReactNode;
  section?: string; // key into SECTION_SIDEBARS
}

export default function ContentPage({ title, breadcrumbs, heroImage, content, section }: ContentPageProps) {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-[#f5f5f5] py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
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
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 w-full">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">{title}</h1>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {!heroImage && <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-8">{title}</h1>}
            {content}
          </div>

          {/* Sidebar - Section Navigation */}
          <div className="lg:col-span-1">
            {section && <SectionSidebar section={section} />}
          </div>
        </div>
      </div>
    </div>
  );
}
