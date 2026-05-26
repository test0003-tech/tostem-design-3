'use client';

import DynamicPage from '@/components/DynamicPage';

export default function FacadeStoreFrontPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Facades", "href": "/categories/aluminium-building-architectural-facades"}, {"label": "Store Front Facades"}];
  const fallbackContent = `Aluminium Store Front Home / Aluminium Façades / Aluminium Store Front Aluminium Store Front E’z is best suited for shop-fronts and low rise commercial buildings.. It provides excellent value for businesses with uncompromised functionality.. Air Tightness JIS A-4 : 2m³/h-m² Noise Insulation JIS : 25dB Water Tightness JIS W-5 : 500 Pa Wind Pressure JIS S-3 : 1600 Pa *Sound performance test has been done in JIS standard Controlled environment.. Performance will vary by room condition.`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/01-28-800x700.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/wind-pressure-ico.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/air-tighness.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/water-tightness-ico.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/noise-pollution-ico.jpg"];
  
  return (
    <DynamicPage
      slug="facade-store-front"
      title="Store Front: Aluminium Facades Store Front Glass Design, Prices, Manufacturer"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/01-28-800x700.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="facades"
    />
  );
}
