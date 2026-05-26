'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AirflowSystemPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Airflow System"}];
  const fallbackContent = `Airflow System Home / Airflow System Understanding the unique needs of Indian homes, Tostem presents its innovative Airflow System, designed to enhance your living space with improved ventilation, safety, and style.. We know how important fresh, circulating air is for a healthy and comfortable home, especially in India's diverse climate.. Designed with both comfort & security in mind, our Airflow System provides a constant flow of fresh air without relying on energy-consuming appliances, helping you save on electricity costs while enjoying a cooler, fresher, and odor-free environment protected against insects & intruders.. Product Features Setting new quality benchmarks in the housing industry, TOSTEM Airflow System are engineered using Japanese Technology to withstand the harshest weather conditions.

Naturally Ventilated Home Enhanced Security with Peace of Mind Effort-less Airflow Control Perfect Integration with Tostem Products`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Beyond-49-lowres.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Beyond-17-lowres.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Beyond-19-lowres.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Perfect-Integration-with-Tostem-Products.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Effort-less-Airflow-Control.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Through-67-lowres.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Beyond-51-lowres.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Grand-Bangkok-Boulevard-15.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Tara-Keree-43.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Grace-Land-10.png"];
  
  return (
    <DynamicPage
      slug="airflow-system"
      title="TOSTEM Airflow System - Premium Ventilation Solutions"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/07/Nirvana-Beyond-49-lowres.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="airflow-system"
    />
  );
}
