'use client';

import DynamicPage from '@/components/DynamicPage';

export default function VentilationSlotsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Airflow System", "href": "/categories/airflow-system"}, {"label": "Ventilation Slots"}];
  const fallbackContent = `Ventilation Slots Home / Ventilation Slots Want to enjoy a good breeze without sacrificing home security?. TOSTEM India's Ventilation Slots are the solution you need.. Rather than being open like a typical window, the Ventilation Slots allow controlled airflow into a room for that cooler indoor temperature while filtering out dirt.. With fully integrated insect screens, you can enjoy airflow without the nuisance of bugs, while maintaining an appealing appearance and compatibility with our existing aluminium windows.

After years of outdoor exposure, the Ventilation Slots have still maintained their appearance and functionality.. Product Features Experience the superior design and durability of TOSTEM India’s Aluminum windows with ventilation slots, crafted using Japanese Technology for lasting performance.. JIS A-3 Airtight Performance Certified Anodised TEXGUARD Coating Tested as per Global Standards Pre-Engineered Designs`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nantawan-Rama-9-046.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/04/Window-in-a-box...jpeg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/rubber-gasket-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Vive-32-lowres.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology-a.jpg"];
  
  return (
    <DynamicPage
      slug="ventilation-slots"
      title="Ventilation Slots by TOSTEM India"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="airflow-system"
    />
  );
}
