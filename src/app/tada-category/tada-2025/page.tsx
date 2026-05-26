'use client';

import DynamicPage from '@/components/DynamicPage';

export default function Tada2025Page() {
  const breadcrumbs = [{"label": "TADA"}, {"label": "TADA 2025"}];
  const fallbackContent = `TADA 2025 India Winning projects PROJECT NAME Athira-Paras Residence ARCHITECT Rakesh Kakkoth COMPANY NAME Studio ACIS More Details PROJECT NAME House 148 ARCHITECT Ashwin Lovekar, Anjali Lovekar COMPANY NAME Lovekar Design Associates More Details PROJECT NAME The Colour Burst House ARCHITECT Rakesh Kakkoth COMPANY NAME Lijo.Reny.Architects More Details PROJECT NAME Western Valley House ARCHITECT Vignesh Sekar, Abishek Raj COMPANY NAME STO.M.P.. Architects More Details`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/11/13-_20Central_20Court_20Patio_20_282_29.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/TADA-Banner.jpeg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/11/010.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/11/Facade_20_281_29-scaled.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/11/athira-paras-residence-studio-acis_2.jpg"];
  
  return (
    <DynamicPage
      slug="tada-2025"
      title="TADA 2025 Archives"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/11/13-_20Central_20Court_20Patio_20_282_29.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="tada"
    />
  );
}
