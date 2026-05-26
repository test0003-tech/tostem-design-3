'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';

const heroSlides = [
  {
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/08/Header-Image_IN-16-1171x506.jpg",
    title: "TOSTEM - World's Leading Aluminium Windows and Doors Brand",
    subtitle: "Japanese Innovation in Window Design",
  },
  {
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Vive-32-lowres-2-1171x506.jpg",
    title: "Premium Aluminium Doors & Windows",
    subtitle: "Designed for Modern Living",
  },
  {
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Exteriors-23.jpg",
    title: "Pre-Engineered System Windows",
    subtitle: "Quality Meets Innovation",
  },
];

const productCategories = [
  {
    title: "Aluminium Doors",
    href: "/categories/aluminium-doors-design-prices",
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/02/Amazing-Aluminium-Door-422x329.jpg",
    description: "TOSTEM brings you the finest-designed aluminium doors for your home and office spaces. From aluminium bi-fold doors to sliding doors, folding doors, casement doors..."
  },
  {
    title: "Aluminium Windows",
    href: "/categories/aluminium-windows-design-prices",
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/awning-window.png",
    description: "At TOSTEM India, we redefine the concept of aluminium windows manufactured with cutting-edge design, superior performance, and modern functionality. Our products are a perfect..."
  },
  {
    title: "Steel Entrance Doors",
    href: "/categories/steel-entrance-doors",
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Door-Loock-122x124.jpg",
    description: "TOSTEM introduces ultra-modern steel front doors designed to enhance the look and security of contemporary homes. Available in exquisite patterns and premium colours, these..."
  },
  {
    title: "Aluminium Facades",
    href: "/categories/aluminium-building-architectural-facades",
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png",
    description: "TOSTEM INDIA introduces an exquisite collection of highly durable, performance-tested, and impeccably designed aluminium glass facades. Engineered with cutting-edge Japanese innovation..."
  },
  {
    title: "Aluminium Interior",
    href: "/categories/aluminium-interior-door",
    image: "https://www.tostemindia.com/wp-content/uploads/2025/07/sgs.webp",
    description: "TOSTEM introduces its new IN16 interior series, embodying Japan's wisdom in the art of harmonious living. We create dividers that are not only made..."
  },
  {
    title: "Airflow System",
    href: "/categories/airflow-system",
    image: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Beyond-49-lowres.png",
    description: "Understanding the unique needs of Indian homes, Tostem presents its innovative Airflow System, designed to enhance your living space with improved ventilation, safety, and..."
  },
];

const testimonials = [
  {
    name: "Mr. Amarnath",
    company: "Deltra Global",
    text: "Excellent quality and service. TOSTEM windows have transformed our space completely.",
    rating: 5,
  },
  {
    name: "Mr. Dheeraj",
    company: "Deltra Aluminum Doors & Windows",
    text: "The Japanese innovation in these windows is truly remarkable. Highly recommended!",
    rating: 5,
  },
];

const whyTostem = [
  {
    icon: "🇯🇵",
    title: "Japanese Innovation",
    description: "Over 100 years of Japanese engineering excellence in every product",
    href: "/japanese-innovation",
  },
  {
    icon: "⚙️",
    title: "Pre Engineered System",
    description: "Factory-made precision with error-free site delivery and installation",
    href: "/pre-engineered-system-windows",
  },
  {
    icon: "🛡️",
    title: "Patented 'TEXGUARD' Technology",
    description: "Long-lasting protection and scratch resistance for up to 40 years",
    href: "/anodized-aluminum-windows-surface-colour-protection",
  },
  {
    icon: "🏆",
    title: "Award Winning Product",
    description: "Recognised with Red Dot, iF, Best100, and German Design Awards",
    href: "/awards",
  },
];

const galleryImages = [
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Copy-of-05.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Plover-13.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Tara-Keree-43.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Chantra-Khiri-13.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Baan-Nawat-35.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/SJP1544-Edit.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Exion-11.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-1-748x441.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-2-461x629.jpg",
  "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-3.jpg",
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative h-[50vh] md:h-[70vh] lg:h-[85vh] overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <div className="max-w-2xl">
                  <p className="text-[#c8a951] text-sm md:text-base font-medium mb-2 tracking-wider uppercase">{slide.subtitle}</p>
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">{slide.title}</h1>
                  <div className="flex gap-4">
                    <Link href="/e-catalogue" className="bg-[#c41230] hover:bg-[#a50f28] text-white px-6 py-3 text-sm font-medium transition-colors inline-flex items-center gap-2">
                      Explore Products <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="/contact" className="border border-white hover:bg-white hover:text-[#1a1a2e] text-white px-6 py-3 text-sm font-medium transition-colors">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 transition-colors" aria-label="Previous slide">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 transition-colors" aria-label="Next slide">
          <ChevronRight className="w-6 h-6" />
        </button>
        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`hero-slider-dot w-3 h-3 rounded-full ${idx === currentSlide ? 'bg-[#c41230] scale-130' : 'bg-white/60'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* What Makes Tostem Leading Brand */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">What Makes Tostem a Leading Brand</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Tostem products are developed to withstand the harshest weather conditions, setting new quality benchmarks and yardsticks in the industry, which is what makes TOSTEM a leading brand in home solutions around the world.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyTostem.map((item) => (
              <Link key={item.href} href={item.href} className="group p-6 border border-gray-200 hover:border-[#c41230] hover:shadow-lg transition-all text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-2 group-hover:text-[#c41230] transition-colors">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
                <span className="inline-block mt-3 text-[#c41230] text-sm font-medium group-hover:underline">Know More</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-10 text-center">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((cat) => (
              <Link key={cat.href} href={cat.href} className="group bg-white overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1a1a2e] mb-2 group-hover:text-[#c41230] transition-colors">{cat.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">{cat.description}</p>
                  <span className="text-[#c41230] text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Know More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About TOSTEM Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">TOSTEM - World&apos;s Leading Aluminium Windows and Doors Brand</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                TOSTEM is a globally trusted Japanese brand known for its high-quality aluminium windows and doors. With a legacy of over 100 years, we blend thoughtful design with practical functionality, setting global benchmarks in the building materials industry.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our products, considered as an all-time favourite around the country, have been awarded with prestigious recognitions like the Red Dot, iF, Best100, and German Design Awards. Keeping quality as our priority, each of our aluminium doors and windows is built to meet international testing standards and features our patented TEXGUARD coating, offering long-lasting protection and scratch resistance for up to 40 years.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At TOSTEM, we focus on precision, durability, and a seamless user experience. Our window-in-a-box concept ensures error-free site delivery and installation. Each unit is pre-engineered to offer a perfect fit and includes system-integrated features like EPDM coatings, rubber gaskets for superior sealing, and smooth functionality.
              </p>
              <Link href="/about-tostem" className="bg-[#c41230] hover:bg-[#a50f28] text-white px-6 py-3 text-sm font-medium transition-colors inline-flex items-center gap-2">
                Read More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Exteriors-23.jpg"
                alt="TOSTEM Products"
                className="w-full h-[400px] object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#1a1a2e] text-white p-6 hidden lg:block">
                <p className="text-4xl font-bold text-[#c8a951]">100+</p>
                <p className="text-sm">Years of Legacy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-2 text-center">Testimonials</h2>
          <p className="text-gray-300 text-center mb-10">We have a wealth of happy customers who can&apos;t help but shout about our excellent services.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c8a951] text-[#c8a951]" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">&quot;{t.text}&quot;</p>
                <p className="text-white font-semibold">- {t.name} | {t.company}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-[#c8a951] hover:text-white transition-colors inline-flex items-center gap-2 text-sm font-medium">
              View all testimonials <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1a1a2e] mb-10 text-center">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="aspect-square overflow-hidden group cursor-pointer">
                <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/gallery" className="bg-[#c41230] hover:bg-[#a50f28] text-white px-6 py-3 text-sm font-medium transition-colors inline-flex items-center gap-2">
              View Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#1a1a2e] to-[#003d6b]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Space?</h2>
          <p className="text-gray-300 mb-8">Discover the perfect windows and doors for your home with TOSTEM&apos;s Japanese innovation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/e-catalogue" className="bg-[#c41230] hover:bg-[#a50f28] text-white px-8 py-3 font-medium transition-colors inline-flex items-center gap-2 justify-center">
              Download E-Catalogue <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="border border-white hover:bg-white hover:text-[#1a1a2e] text-white px-8 py-3 font-medium transition-colors inline-flex items-center gap-2 justify-center">
              Get a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
