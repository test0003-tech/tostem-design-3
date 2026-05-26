'use client';

import DynamicPage from '@/components/DynamicPage';

export default function FacadeCurtainWallPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Facades", "href": "/categories/aluminium-building-architectural-facades"}, {"label": "Curtain Wall Facades"}];
  const fallbackContent = `Aluminium Curtain Wall Home / Aluminium Façades / Aluminium Curtain Wall Aluminium Curtain Wall Ez’ assures reliable quality and excellent value.. Beautiful appearance is created by bringing glass from the middle to the front area.. Air Tightness JIS A-4 : 2m³/h-m² Noise Insulation JIS : 25dB Water Tightness JIS W-5 : 500 Pa Wind Pressure JIS S-3 : 1600 Pa *Sound performance test has been done in JIS standard Controlled environment.. Performance will vary by room condition.`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/Facades-Curtain-Wall.jpg"];
  
  return (
    <DynamicPage
      slug="facade-curtain-wall"
      title="Curtain Wall: Aluminium Facades Curtain Cladding Wall Glass Design, Prices, Manufacturer"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/Facades-Curtain-Wall.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="facades"
    />
  );
}
