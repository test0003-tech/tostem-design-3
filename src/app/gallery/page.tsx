'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, X } from 'lucide-react';

const galleryImages = [
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Copy-of-05.jpg", category: "Doors" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Plover-13.jpg", category: "Windows" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Tara-Keree-43.jpg", category: "Doors" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Chantra-Khiri-13.jpg", category: "Windows" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Baan-Nawat-35.jpg", category: "Doors" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/SJP1544-Edit.jpg", category: "Windows" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Exion-11.jpg", category: "Facades" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-1-748x441.jpg", category: "Doors" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-2-461x629.jpg", category: "Windows" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/home-gallery-img-3.jpg", category: "Facades" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/1-19.jpg", category: "Doors" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/09-1.jpg", category: "Windows" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/AP-Palazzo-04.jpg", category: "Doors" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/SJP1631-Enhanced-NR-Edit.jpg", category: "Windows" },
  { src: "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/DSC03783-1.jpg", category: "Facades" },
];

const awards = [
  { title: "German Design Award 2021", date: "1 Sep 2021" },
  { title: "Red Dot Award 2021", date: "25 Mar 2021" },
  { title: "iF Design Award 2021", date: "11 Mar 2021" },
];

const certificates = [
  "ASTM - American Society for Testing and Materials",
  "American Architectural Manufacturers Association (AAMA)",
  "Japanese Industrial Standards (JIS)",
  "SGS System Certification",
  "ISO 9001",
  "Thai Industrial Standards Institutes (TISI)",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const categories = ['All', 'Doors', 'Windows', 'Facades'];
  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-[#f5f5f5] py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-[#c41230] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-[#1a1a2e] font-medium">Gallery</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-8">Gallery</h1>

        {/* Awards Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">Awards &amp; Recognitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award, idx) => (
              <div key={idx} className="bg-[#1a1a2e] text-white p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">{award.title}</h3>
                <p className="text-gray-300 text-sm">{award.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">Certificates</h2>
          <p className="text-gray-600 mb-4">TOSTEM products are tested and certified by all major Global Standards, which ensure superior quality and consistent performance.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert, idx) => (
              <div key={idx} className="border border-gray-200 p-4 rounded-lg hover:border-[#c41230] transition-colors">
                <p className="text-sm text-gray-700 font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Image Gallery */}
        <section>
          <h2 className="text-2xl font-bold text-[#1a1a2e] mb-6">Product Gallery</h2>
          
          {/* Category Filter */}
          <div className="flex gap-3 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#1a1a2e] text-white'
                    : 'bg-[#f5f5f5] text-[#1a1a2e] hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredImages.map((img, idx) => (
              <div
                key={idx}
                className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer group"
                onClick={() => setLightboxImage(img.src)}
              >
                <img
                  src={img.src}
                  alt={`Gallery - ${img.category}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 text-white p-2 hover:bg-white/20 rounded-full" onClick={() => setLightboxImage(null)}>
            <X className="w-6 h-6" />
          </button>
          <img src={lightboxImage} alt="Gallery preview" className="max-w-full max-h-[85vh] object-contain" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
