'use client';

import DynamicPage from '@/components/DynamicPage';

export default function GlassLouverPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Airflow System", "href": "/categories/airflow-system"}, {"label": "Glass Louvers"}];
  const fallbackContent = `Glass Louvered Window Home / Airflow System / Glass Louvered Window Glass Louvered Window Water Tightness JIS: W-1 (100 Pa) Enquire Now × This is a rich text area, you can add whatever copy you like First name Phone * Email * Postal code *`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/2018-03-09-TOSTEM-0189_01-800x700.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/07/water-tightness-ico.jpg"];
  
  return (
    <DynamicPage
      slug="glass-louver"
      title="Glass Louvered Window at Best Price - Manufacturer & Supplier in India"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/2018-03-09-TOSTEM-0189_01-800x700.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="airflow-system"
    />
  );
}
