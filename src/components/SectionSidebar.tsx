'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Phone, ArrowRight } from 'lucide-react';
import { SECTION_SIDEBARS } from '@/lib/page-data';

interface SectionSidebarProps {
  section: string; // key into SECTION_SIDEBARS
}

export default function SectionSidebar({ section }: SectionSidebarProps) {
  const pathname = usePathname();
  const sectionDef = SECTION_SIDEBARS[section];

  if (!sectionDef) return null;

  // Filter out the current page from the sidebar links
  const siblingLinks = sectionDef.items.filter(
    (item) => item.href !== pathname
  );

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="bg-[#1a1a2e] text-white px-5 py-3">
          <h3 className="text-base font-bold">{sectionDef.heading}</h3>
        </div>
        <ul className="divide-y divide-gray-100">
          {siblingLinks.map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.href}
                className="flex items-center justify-between px-5 py-3 text-sm text-gray-700 hover:bg-[#f9f0f2] hover:text-[#c41230] transition-colors group"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#c41230] transition-colors shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Enquire Now Card */}
      <div className="bg-[#1a1a2e] text-white p-5 rounded-lg">
        <h3 className="text-base font-bold mb-2">Enquire Now</h3>
        <p className="text-gray-300 text-xs mb-4">Get in touch with our experts</p>
        <form className="space-y-2.5" onSubmit={e => e.preventDefault()}>
          <input type="text" placeholder="First name" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
          <input type="email" placeholder="Email" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
          <input type="tel" placeholder="Phone" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
          <input type="text" placeholder="Postal code" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-xs placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
          <button type="submit" className="w-full bg-[#c41230] hover:bg-[#a50f28] text-white py-2 text-xs font-medium transition-colors rounded">
            Submit
          </button>
        </form>
      </div>

      {/* Call Now */}
      <a
        href="tel:18001036855"
        className="flex items-center gap-3 bg-[#f5f5f5] px-5 py-4 rounded-lg hover:bg-[#eaeaea] transition-colors group"
      >
        <div className="w-10 h-10 bg-[#c41230] rounded-full flex items-center justify-center shrink-0">
          <Phone className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Call Now</p>
          <p className="text-sm font-bold text-[#1a1a2e] group-hover:text-[#c41230] transition-colors">1800-103-6855</p>
        </div>
      </a>

      {/* Download Brochure */}
      <Link
        href="/e-catalogue"
        className="flex items-center justify-between bg-[#c41230] text-white px-5 py-4 rounded-lg hover:bg-[#a50f28] transition-colors group"
      >
        <div>
          <p className="text-sm font-bold">Download Brochure</p>
          <p className="text-xs text-white/70">Get our complete product catalog</p>
        </div>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
