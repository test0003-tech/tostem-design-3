'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NAV_STRUCTURE } from '@/lib/page-data';
import { Menu, X, ChevronDown, ChevronRight, Phone } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProductTab, setActiveProductTab] = useState(0);
  const [mobileOpenSection, setMobileOpenSection] = useState<string | null>(null);
  const [mobileOpenSub, setMobileOpenSub] = useState<string | null>(null);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#1a1a2e] text-white text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span className="hidden sm:inline">Japanese Innovation in Window Design</span>
          <div className="flex items-center gap-4 ml-auto">
            <a href="tel:18001036855" className="flex items-center gap-1 hover:text-[#c8a951] transition-colors">
              <Phone className="w-3 h-3" />
              18001036855
            </a>
            <Link href="/contact" className="hover:text-[#c8a951] transition-colors">Enquire Now</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/07/logo-tostemindia.png"
              alt="TOSTEM India"
              className="h-10 lg:h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center h-full">
            {/* About Tostem */}
            <div className="nav-item relative h-full flex items-center">
              <Link href="/about-tostem" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                About Tostem <ChevronDown className="w-3 h-3" />
              </Link>
              <div className="nav-dropdown absolute top-full left-0 bg-white shadow-xl rounded-b-lg min-w-[220px] py-2 z-50">
                {NAV_STRUCTURE.about.items.map((item) => (
                  <Link key={item.href} href={item.href} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f5f5f5] hover:text-[#c41230] transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Why Tostem */}
            <div className="nav-item relative h-full flex items-center">
              <Link href="/japanese-innovation" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                Why Tostem <ChevronDown className="w-3 h-3" />
              </Link>
              <div className="nav-dropdown absolute top-full left-0 bg-white shadow-xl rounded-b-lg min-w-[280px] py-2 z-50">
                {NAV_STRUCTURE.whyTostem.items.map((item) => (
                  <Link key={item.href} href={item.href} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f5f5f5] hover:text-[#c41230] transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Our Product - Mega Menu */}
            <div className="nav-item relative h-full flex items-center">
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                Our Product <ChevronDown className="w-3 h-3" />
              </button>
              <div className="mega-menu-panel absolute top-full left-0 right-0 bg-white shadow-2xl z-50" style={{ marginLeft: '-50vw', marginRight: '-50vw', width: '100vw' }}>
                <div className="max-w-7xl mx-auto px-4 py-6">
                  <div className="flex">
                    {/* Product category tabs */}
                    <div className="w-52 shrink-0 border-r border-gray-200 pr-4">
                      {NAV_STRUCTURE.ourProduct.categories.map((cat, idx) => (
                        <button
                          key={cat.href}
                          className={`w-full text-left px-3 py-3 text-sm font-medium rounded-l transition-colors ${
                            activeProductTab === idx
                              ? 'bg-[#1a1a2e] text-white'
                              : 'text-[#1a1a2e] hover:bg-gray-100'
                          }`}
                          onMouseEnter={() => setActiveProductTab(idx)}
                          onClick={() => setActiveProductTab(idx)}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                    {/* Active category content */}
                    <div className="flex-1 pl-6">
                      {NAV_STRUCTURE.ourProduct.categories[activeProductTab] && (
                        <div className="grid grid-cols-2 gap-8">
                          {/* Designs column */}
                          <div>
                            <h4 className="text-sm font-bold text-[#1a1a2e] mb-3 uppercase tracking-wide border-b border-gray-200 pb-2">Our Designs</h4>
                            <div className="space-y-1">
                              {NAV_STRUCTURE.ourProduct.categories[activeProductTab].designs.map((design) => (
                                <Link
                                  key={design.href}
                                  href={design.href}
                                  className="block py-1.5 text-sm text-gray-700 hover:text-[#c41230] transition-colors"
                                >
                                  {design.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                          {/* Series column */}
                          {NAV_STRUCTURE.ourProduct.categories[activeProductTab].series.length > 0 && (
                            <div>
                              <h4 className="text-sm font-bold text-[#1a1a2e] mb-3 uppercase tracking-wide border-b border-gray-200 pb-2">Our Series</h4>
                              <div className="space-y-2">
                                {NAV_STRUCTURE.ourProduct.categories[activeProductTab].series.map((series) => (
                                  <Link
                                    key={series.href}
                                    href={series.href}
                                    className="block py-1 hover:text-[#c41230] transition-colors"
                                  >
                                    <span className="text-sm font-semibold text-[#1a1a2e]">{series.label}</span>
                                    {series.desc && (
                                      <span className="text-xs text-gray-500 ml-2">{series.desc}</span>
                                    )}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Driving Experience */}
            <div className="nav-item relative h-full flex items-center">
              <Link href="/e-catalogue" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                Driving Experience <ChevronDown className="w-3 h-3" />
              </Link>
              <div className="nav-dropdown absolute top-full left-0 bg-white shadow-xl rounded-b-lg min-w-[260px] py-2 z-50">
                {NAV_STRUCTURE.drivingExperience.items.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f5f5f5] hover:text-[#c41230] transition-colors"
                    {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* TADA */}
            <div className="nav-item relative h-full flex items-center">
              <Link href="/tada-category/tada-2025" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                TADA <ChevronDown className="w-3 h-3" />
              </Link>
              <div className="nav-dropdown absolute top-full left-0 bg-white shadow-xl rounded-b-lg min-w-[180px] py-2 z-50">
                {NAV_STRUCTURE.tada.items.map((item) => (
                  <Link key={item.href} href={item.href} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f5f5f5] hover:text-[#c41230] transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Knowledge Experience */}
            <div className="nav-item relative h-full flex items-center">
              <Link href="/blog" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                Knowledge Experience <ChevronDown className="w-3 h-3" />
              </Link>
              <div className="nav-dropdown absolute top-full left-0 bg-white shadow-xl rounded-b-lg min-w-[280px] py-2 z-50">
                {NAV_STRUCTURE.knowledge.items.map((item) => (
                  <div key={item.href + item.label}>
                    <Link
                      href={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f5f5f5] hover:text-[#c41230] transition-colors"
                    >
                      {item.label}
                    </Link>
                    {'subItems' in item && item.subItems && (
                      <div className="pl-4">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-1.5 text-xs text-gray-500 hover:text-[#c41230] transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Reach Us */}
            <div className="nav-item relative h-full flex items-center">
              <Link href="/contact" className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1a1a2e] hover:text-[#c41230] transition-colors">
                Reach Us <ChevronDown className="w-3 h-3" />
              </Link>
              <div className="nav-dropdown absolute top-full right-0 bg-white shadow-xl rounded-b-lg min-w-[220px] py-2 z-50">
                {NAV_STRUCTURE.reachUs.items.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f5f5f5] hover:text-[#c41230] transition-colors"
                    {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 max-h-[80vh] overflow-y-auto">
            {/* About */}
            <MobileNavSection
              title="About Tostem"
              isOpen={mobileOpenSection === 'about'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'about' ? null : 'about')}
            >
              {NAV_STRUCTURE.about.items.map((item) => (
                <Link key={item.href} href={item.href} className="block py-2 pl-8 text-sm text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </MobileNavSection>

            {/* Why Tostem */}
            <MobileNavSection
              title="Why Tostem"
              isOpen={mobileOpenSection === 'why'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'why' ? null : 'why')}
            >
              {NAV_STRUCTURE.whyTostem.items.map((item) => (
                <Link key={item.href} href={item.href} className="block py-2 pl-8 text-sm text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </MobileNavSection>

            {/* Our Product */}
            <MobileNavSection
              title="Our Product"
              isOpen={mobileOpenSection === 'product'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'product' ? null : 'product')}
            >
              {NAV_STRUCTURE.ourProduct.categories.map((cat) => (
                <div key={cat.href} className="border-t border-gray-100">
                  <button
                    className="flex items-center justify-between w-full py-2 pl-8 pr-4 text-sm font-medium text-[#1a1a2e]"
                    onClick={() => setMobileOpenSub(mobileOpenSub === cat.label ? null : cat.label)}
                  >
                    {cat.label}
                    <ChevronRight className={`w-4 h-4 transition-transform ${mobileOpenSub === cat.label ? 'rotate-90' : ''}`} />
                  </button>
                  {mobileOpenSub === cat.label && (
                    <div className="pl-12 pb-2">
                      <p className="text-xs font-bold text-gray-500 uppercase py-1">Designs</p>
                      {cat.designs.map((d) => (
                        <Link key={d.href} href={d.href} className="block py-1 text-sm text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                          {d.label}
                        </Link>
                      ))}
                      {cat.series.length > 0 && (
                        <>
                          <p className="text-xs font-bold text-gray-500 uppercase py-1 mt-2">Series</p>
                          {cat.series.map((s) => (
                            <Link key={s.href} href={s.href} className="block py-1 text-sm text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                              {s.label}
                            </Link>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </MobileNavSection>

            {/* Driving Experience */}
            <MobileNavSection
              title="Driving Experience"
              isOpen={mobileOpenSection === 'driving'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'driving' ? null : 'driving')}
            >
              {NAV_STRUCTURE.drivingExperience.items.map((item) => (
                <Link key={item.href + item.label} href={item.href} className="block py-2 pl-8 text-sm text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </MobileNavSection>

            {/* TADA */}
            <MobileNavSection
              title="TADA"
              isOpen={mobileOpenSection === 'tada'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'tada' ? null : 'tada')}
            >
              {NAV_STRUCTURE.tada.items.map((item) => (
                <Link key={item.href} href={item.href} className="block py-2 pl-8 text-sm text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </MobileNavSection>

            {/* Knowledge */}
            <MobileNavSection
              title="Knowledge Experience"
              isOpen={mobileOpenSection === 'knowledge'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'knowledge' ? null : 'knowledge')}
            >
              {NAV_STRUCTURE.knowledge.items.map((item) => (
                <div key={item.href + item.label}>
                  <Link href={item.href} className="block py-2 pl-8 text-sm text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                    {item.label}
                  </Link>
                  {'subItems' in item && item.subItems?.map((sub) => (
                    <Link key={sub.href} href={sub.href} className="block py-1 pl-12 text-xs text-gray-500" onClick={() => setMobileMenuOpen(false)}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ))}
            </MobileNavSection>

            {/* Reach Us */}
            <MobileNavSection
              title="Reach Us"
              isOpen={mobileOpenSection === 'reach'}
              onToggle={() => setMobileOpenSection(mobileOpenSection === 'reach' ? null : 'reach')}
            >
              {NAV_STRUCTURE.reachUs.items.map((item) => (
                <Link key={item.href + item.label} href={item.href} className="block py-2 pl-8 text-sm text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </MobileNavSection>
          </div>
        )}
      </header>
    </>
  );
}

function MobileNavSection({ title, isOpen, onToggle, children }: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-gray-100">
      <button
        className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-[#1a1a2e]"
        onClick={onToggle}
      >
        {title}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && <div className="pb-2">{children}</div>}
    </div>
  );
}
