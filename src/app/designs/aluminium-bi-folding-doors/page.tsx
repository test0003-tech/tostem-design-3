'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AluminiumBiFoldingDoorsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Aluminium Doors", "href": "/categories/aluminium-doors-design-prices"}, {"label": "Folding (Bi Fold) Doors"}];
  const fallbackContent = `Aluminium Folding (Bi Fold) Doors Home / Aluminium Doors / Aluminium Folding (Bi Fold) Doors TOSTEM INDIA introduces a range of highly resilient, stunning, and space-saving Aluminium Folding and Bi Fold Doors for contemporary homeowners.. The Japanese innovation used in manufacturing our folding doors brings the perfection of world-class aluminium doors manufacturing into your home and office spaces.. Product Features Redefining quality benchmarks in the industry, TOSTEM Aluminum Folding Doors & Bi Fold Doors are engineered using Japanese Technology to withstand the harshest weather conditions.. Patented TEXGUARD Coating for long-lasting lustre Wide Glass Panels & Narrow Sightlines for expansive views Crescent Lock for excellent safety & security Rubber Gaskets for better sealing against dust, noise, and water`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-28-1-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Aluminium-Bi-Folding-Doors.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-47-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/Folding-door-8-panels.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Baan-Pattarin-20-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-71-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/07/folding-door-12-16-panel.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-30-260X286-copy.jpg"];
  
  return (
    <DynamicPage
      slug="aluminium-bi-folding-doors"
      title="Folding Doors: Aluminium Folding & Bi Fold Door Designs, Prices, Manufacturers"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-28-1-260X286-copy.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="aluminium-doors"
    />
  );
}
