'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AluminiumFixedWindowPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Aluminium Windows", "href": "/categories/aluminium-windows-design-prices"}, {"label": "Fixed Windows"}];
  const fallbackContent = `Aluminium Fixed Windows Home / Aluminium Windows / Aluminium Fixed Windows TOSTEM introduces a vibrant collection of reliable Aluminium Fixed Windows for the contemporary homeowner.. The use of cutting-edge Japanese technology in the manufacturing process means that our aluminium windows are industry-tested for optimal performance across all weather conditions.. Product Features TOSTEM Aluminum Fixed Windows redefines quality benchmarks in the housing industry and transforms your homes into contemporary spaces of aesthetic delight.. Patented TEXGUARD Coating for long-lasting lustre Wide Glass Panels & Narrow Sightlines for expansive views Crescent Lock for excellent safety & security Rubber Gaskets for better sealing against dust, noise, and water`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/11/Fixed-Window-.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/25_PH_I326_006_100_Natural_White.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/07/Fixed-window.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Grace-Land-05.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/2_DR.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Nantawan-Rama-9-039-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Boulevard-%E0%B9%80%E0%B8%AA%E0%B8%A3%E0%B8%B5%E0%B9%84%E0%B8%97%E0%B8%A2-04.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/rubber-gasket-1.png"];
  
  return (
    <DynamicPage
      slug="aluminium-fixed-window"
      title="Fixed Window: Aluminium Fixed Windows Designs, Prices & Manufacturers"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/11/Fixed-Window-.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="aluminium-windows"
    />
  );
}
