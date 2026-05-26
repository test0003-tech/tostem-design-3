'use client';

import Link from 'next/link';
import { ChevronRight, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ContentPageProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  heroImage?: string;
  content: React.ReactNode;
  showEnquiry?: boolean;
}

export default function ContentPage({ title, breadcrumbs, heroImage, content, showEnquiry = true }: ContentPageProps) {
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

          {/* Sidebar */}
          {showEnquiry && (
            <div className="space-y-6">
              {/* Enquiry Form */}
              <div className="bg-[#1a1a2e] text-white p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-4">Enquire Now</h3>
                <p className="text-gray-300 text-sm mb-4">Send your query</p>
                <form className="space-y-3">
                  <input type="text" placeholder="First name" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951]" />
                  <input type="email" placeholder="Email" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951]" />
                  <input type="tel" placeholder="Phone" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951]" />
                  <input type="text" placeholder="Postal code" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951]" />
                  <button type="submit" className="w-full bg-[#c41230] hover:bg-[#a50f28] text-white py-2.5 text-sm font-medium transition-colors">
                    Submit
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="bg-[#f5f5f5] p-6 rounded-lg">
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-4">Contact Us</h3>
                <div className="space-y-3">
                  <a href="tel:18001036855" className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#c41230] transition-colors">
                    <Phone className="w-4 h-4 shrink-0" />
                    18001036855 (Toll Free)
                  </a>
                  <a href="mailto:support.lwsindia@lixil.com" className="flex items-center gap-3 text-sm text-gray-600 hover:text-[#c41230] transition-colors">
                    <Mail className="w-4 h-4 shrink-0" />
                    support.lwsindia@lixil.com
                  </a>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    Plot No. 75, Sector 8, IMT Manesar, Gurgaon, Haryana 122050
                  </div>
                </div>
              </div>

              {/* Download Brochure */}
              <div className="bg-[#c41230] text-white p-6 rounded-lg text-center">
                <h3 className="text-lg font-bold mb-2">Download Brochure</h3>
                <p className="text-sm text-white/80 mb-4">Get our complete product catalog</p>
                <Link href="/e-catalogue" className="inline-flex items-center gap-2 bg-white text-[#c41230] px-4 py-2 text-sm font-medium hover:bg-gray-100 transition-colors">
                  Download <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
