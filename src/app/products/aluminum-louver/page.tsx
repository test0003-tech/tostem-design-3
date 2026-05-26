'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AluminumLouverPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Airflow System", "href": "/categories/airflow-system"}, {"label": "Aluminium Louvers"}];
  const fallbackContent = `Aluminum Louver Home / Aluminium Windows / Aluminum Louver We 70 Aluminum Louver Enquire Now × This is a rich text area, you can add whatever copy you like First name Phone * Email * Postal code *`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/P79_WE70_Alumium_Louver_01-800x700.png"];
  
  return (
    <DynamicPage
      slug="aluminum-louver"
      title="Aluminum Louver at Best Price Manufacturer & Supplier in India"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/P79_WE70_Alumium_Louver_01-800x700.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="airflow-system"
    />
  );
}
