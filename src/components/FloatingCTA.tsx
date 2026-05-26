'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Phone } from 'lucide-react';

export default function FloatingCTA() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <>
      {/* Download Brochure - Fixed bottom left */}
      <div className="fixed bottom-0 left-0 z-40 hidden md:block">
        <Link
          href="/e-catalogue"
          className="flex items-center gap-2 bg-[#c41230] text-white px-4 py-3 text-sm font-medium hover:bg-[#a50f28] transition-colors shadow-lg"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Brochure
        </Link>
      </div>

      {/* Call Now - Fixed bottom left (next to download brochure) */}
      <div className="fixed bottom-0 left-[190px] z-40 hidden md:block">
        <a
          href="tel:18001036855"
          className="flex items-center gap-2 bg-[#1a1a2e] text-white px-4 py-3 text-sm font-medium hover:bg-[#2a2a4e] transition-colors shadow-lg"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
      </div>

      {/* Enquire Now - Fixed right side */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block">
        {!showEnquiry ? (
          <button
            onClick={() => setShowEnquiry(true)}
            className="bg-[#c41230] text-white px-3 py-8 text-sm font-bold shadow-lg hover:bg-[#a50f28] transition-colors"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            Enquire Now
          </button>
        ) : (
          <div className="bg-white shadow-2xl border border-gray-200 w-72 p-5 relative">
            <button
              onClick={() => setShowEnquiry(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-bold text-[#1a1a2e] mb-1">Enquire Now</h3>
            <p className="text-xs text-gray-500 mb-4">Fill in your details and we will get back to you</p>
            <form className="space-y-2.5" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="First name" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <input type="email" placeholder="Email" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <input type="tel" placeholder="Phone" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <input type="text" placeholder="Postal code" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <button type="submit" className="w-full bg-[#c41230] hover:bg-[#a50f28] text-white py-2 text-sm font-medium transition-colors rounded">
                Submit
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile floating buttons */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-lg">
        <div className="flex">
          <a
            href="tel:18001036855"
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-[#1a1a2e] border-r border-gray-200"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <Link
            href="/e-catalogue"
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-[#c41230]"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Brochure
          </Link>
          <button
            onClick={() => setShowEnquiry(!showEnquiry)}
            className="flex-1 bg-[#c41230] text-white py-3 text-sm font-bold"
          >
            Enquire Now
          </button>
        </div>
      </div>

      {/* Mobile enquiry popup */}
      {showEnquiry && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setShowEnquiry(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute bottom-14 left-0 right-0 bg-white p-5 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-[#1a1a2e]">Enquire Now</h3>
              <button onClick={() => setShowEnquiry(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-2.5" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="First name" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <input type="email" placeholder="Email" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <input type="tel" placeholder="Phone" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <input type="text" placeholder="Postal code" className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#c41230] rounded" />
              <button type="submit" className="w-full bg-[#c41230] hover:bg-[#a50f28] text-white py-2 text-sm font-medium transition-colors rounded">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
