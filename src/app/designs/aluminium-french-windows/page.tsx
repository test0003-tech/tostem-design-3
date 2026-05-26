'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AluminiumFrenchWindowsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Aluminium Windows", "href": "/categories/aluminium-windows-design-prices"}, {"label": "French Windows"}];
  const fallbackContent = `Aluminium French Windows Home / Aluminium Windows / Aluminium French Windows TOSTEM INDIA introduces a range of impeccably aesthetic and design-optimised Aluminium French Windows for contemporary homeowners.. Designed with the pristine goodness of premium Japanese technology, our aluminium french windows come with unmatched performance like never before.. Transform your residential and commercial spaces into an archetype of refined perfection.. Our aluminium french windows strike the perfect balance between old-world charm and new age contemporary aesthetics, making them a must-have for homeowners today.

Product Features Setting the tone for new quality benchmarks in the industry, TOSTEM Aluminum French Windows are engineered using Japanese Technology to withstand the harshest weather conditions.. Patented TEXGUARD Coating for long-lasting lustre Wide Glass Panels & narrow sightlines for expansive views Rubber Gaskets for better sealing against dust, noise, and water Crescent Lock for greater safety & security`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/French-Windows.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/rubber-gasket-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology-a.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/window-in-the-box.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/01/French-Windows.jpg"];
  
  return (
    <DynamicPage
      slug="aluminium-french-windows"
      title="Aluminum French Windows Design - Prices & Features"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/window1.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="aluminium-windows"
    />
  );
}
