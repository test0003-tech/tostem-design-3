'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and info */}
          <div>
            <img
              src="https://www.tostemindia.com/wp-content/themes/tostem/images/white-logo.png"
              alt="TOSTEM"
              className="h-10 mb-4"
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              TOSTEM is a globally trusted Japanese brand known for its high-quality aluminium windows and doors. With a legacy of over 100 years, we blend thoughtful design with practical functionality.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://www.facebook.com/TostemIndia" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z"/></svg>
              </a>
              <a href="https://www.instagram.com/tostemindia/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.64.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07,2.7.27.27,2.69.07,7.05,0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.36,2.62,6.78,6.98,6.98C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.35-.2,6.78-2.62,6.98-6.98C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z"/></svg>
              </a>
              <a href="https://www.youtube.com/@tostemindia" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="YouTube">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5,6.19a3.02,3.02,0,0,0-2.12-2.14C19.5,3.5,12,3.5,12,3.5s-7.5,0-9.38.55A3.02,3.02,0,0,0,.5,6.19,31.58,31.58,0,0,0,0,12a31.58,31.58,0,0,0,.5,5.81,3.02,3.02,0,0,0,2.12,2.14c1.88.55,9.38.55,9.38.55s7.5,0,9.38-.55a3.02,3.02,0,0,0,2.12-2.14A31.58,31.58,0,0,0,24,12,31.58,31.58,0,0,0,23.5,6.19ZM9.55,15.57V8.43L15.82,12Z"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/tostemindia/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45,20.45H16.89V14.88c0-1.33,0-3.04-1.85-3.04s-2.14,1.45-2.14,2.94v5.67H9.34V9h3.41v1.56h.05a3.74,3.74,0,0,1,3.37-1.85c3.6,0,4.27,2.37,4.27,5.46v6.28ZM5.34,7.43A2.07,2.07,0,1,1,7.41,5.36,2.07,2.07,0,0,1,5.34,7.43Zm1.78,13H3.56V9H7.12ZM22.22,0H1.77A1.75,1.75,0,0,0,0,1.73V22.27A1.75,1.75,0,0,0,1.77,24H22.22A1.76,1.76,0,0,0,24,22.27V1.73A1.76,1.76,0,0,0,22.22,0Z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#c8a951] font-bold mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about-tostem" className="text-gray-300 text-sm hover:text-white transition-colors">About Tostem</Link></li>
              <li><Link href="/japanese-innovation" className="text-gray-300 text-sm hover:text-white transition-colors">Japanese Innovation</Link></li>
              <li><Link href="/pre-engineered-system-windows" className="text-gray-300 text-sm hover:text-white transition-colors">Pre Engineered System Windows</Link></li>
              <li><Link href="/e-catalogue" className="text-gray-300 text-sm hover:text-white transition-colors">E-Catalogue</Link></li>
              <li><Link href="/gallery" className="text-gray-300 text-sm hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/blog" className="text-gray-300 text-sm hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/testimonials" className="text-gray-300 text-sm hover:text-white transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-[#c8a951] font-bold mb-4 text-sm uppercase tracking-wide">Our Products</h4>
            <ul className="space-y-2">
              <li><Link href="/categories/aluminium-doors-design-prices" className="text-gray-300 text-sm hover:text-white transition-colors">Aluminium Doors</Link></li>
              <li><Link href="/categories/aluminium-windows-design-prices" className="text-gray-300 text-sm hover:text-white transition-colors">Aluminium Windows</Link></li>
              <li><Link href="/categories/steel-entrance-doors" className="text-gray-300 text-sm hover:text-white transition-colors">Steel Entrance Doors</Link></li>
              <li><Link href="/categories/airflow-system" className="text-gray-300 text-sm hover:text-white transition-colors">Airflow System</Link></li>
              <li><Link href="/categories/aluminium-building-architectural-facades" className="text-gray-300 text-sm hover:text-white transition-colors">Facades</Link></li>
              <li><Link href="/categories/aluminium-interior-door" className="text-gray-300 text-sm hover:text-white transition-colors">Interior</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#c8a951] font-bold mb-4 text-sm uppercase tracking-wide">Contact Us</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                <strong className="text-white">LIXIL Window Systems Pvt. Ltd.</strong><br />
                Plot No. 75, Sector 8, IMT Manesar,<br />
                Gurgaon, Haryana 122050
              </p>
              <p>
                <strong className="text-white">Phone:</strong><br />
                <a href="tel:18001036855" className="hover:text-white transition-colors">18001036855 (Toll Free)</a>
              </p>
              <p>
                <strong className="text-white">Email:</strong><br />
                <a href="mailto:support.lwsindia@lixil.com" className="hover:text-white transition-colors">support.lwsindia@lixil.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 text-xs">
            Copyright {new Date().getFullYear()} TOSTEM India. All Rights Reserved. Part of LIXIL Group.
          </p>
          <div className="flex gap-4">
            <Link href="/contact" className="text-gray-400 text-xs hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="text-gray-400 text-xs hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
