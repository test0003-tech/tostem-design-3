'use client';

import DynamicPage from '@/components/DynamicPage';

export default function GiestaVentilationDoorsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Steel Entrance Doors", "href": "/categories/steel-entrance-doors"}, {"label": "Giesta with Ventilation"}];
  const fallbackContent = `Giesta Ventilation Doors Home / Giesta Ventilation Doors TOSTEM introduces an exquisite collection of JIS-certified Giesta Ventilation Doors for the contemporary homeowner.. Recognised by Japan’s KIDS Design Award for its user-friendly and child safety design, ease-of-operation and customer safety is at the heart of our product engineering.. Our Giesta with Ventilation Entrance Doors features an integrated airflow window to facilitate uninterrupted air circulation and cool down your rooms, reduce humidity, and remove unpleasant odors.. The high-security multi-lock function system offers unparalleled security and safeguards your home from potential break-ins and lock tampering by ill-intentioned burglars and home intruders.

Product Features Ideal for use as doors for your main entrance and condominiums, TOSTEM Giesta with Ventilation Doors is a high-performance wood pattern steel door and a top-shelf housing product.. Installed with an easy to operate push, pull bar handle Frame sealed with foam for water tightness and anti-pinch Enhanced security with two locks that control three latches Insulation material for heat prevention and noise insulation`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/20220811TTS01-0879-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/20220811TTS01-0893-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/20220811TTS01-0898-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/20220811TTS01-0872-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg"];
  
  return (
    <DynamicPage
      slug="giesta-ventilation-doors"
      title="GIESTA Ventilation Doors by TOSTEM India"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="steel-entrance-doors"
    />
  );
}
