'use client';

import DynamicPage from '@/components/DynamicPage';

export default function VentilationDoorsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Aluminium Doors", "href": "/categories/aluminium-doors-design-prices"}, {"label": "Ventilation Doors"}];
  const fallbackContent = `Aluminium Ventilation Doors Home / Aluminium Doors / Aluminium Ventilation Doors TOSTEM introduces a magnificent collection of JIS-certified premium Aluminium Ventilation Doors for the contemporary homeowner.. Featuring partially and fully openable ventilation windows on the door frame, these aluminium doors do a remarkable job at allowing aerial ventilation into your homes and office spaces.. The use of Japanese manufacturing technology ensures industry-tested performance and durability across our Ventilation Door Designs.. The integrated airflow ventilation system facilitates uninterrupted air circulation to cool down your rooms, reduce humidity, and remove unpleasant odors.

Product Features TOSTEM Aluminum Ventilation Doors defines new quality benchmarks in the housing industry and revolutionises your home and office spaces.. JIS A-3 Airtight Performance Certified for dust blocking Fully and Partially Openable Ventilation AirFlow Slot for Ventilation with flap Detachable Insect Screen for Cleaning`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Aluminium-Ventilation-Doors-260X286.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Nirvana-Beyond-52-lowres-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/P82_WE70_Ventilation_Door_01.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Nirvana-Beyond-51-lowres-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Vive-88-lowres-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/01/Nirvana-Beyond-45-lowres-260X286-copy.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/11/Aluminium-Ventilation-Doors.jpg"];
  
  return (
    <DynamicPage
      slug="ventilation-doors"
      title="Ventilation Doors: Aluminium Ventilation Doors Designs, Prices & Manufacturers"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="aluminium-doors"
    />
  );
}
