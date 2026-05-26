'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AtisWindowsDoorsSeriesPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "ATIS Series"}];
  const fallbackContent = `ATIS Home / ATIS ATIS is not a window frame, it’s a moving art.. ATIS believes in beauty of simplicity with no obstruction or distractions.. The patent design of ATIS is not only aesthetically pleasing, but has an enormous amount of innovation and technology ‘build within’.. Product Features ATIS streamline design with beautiful functionality ensures smooth lines, surfaces, and smooth operations Minimal design frame L-Fit handles, easy operation with style Thin, light and invisible Insect screen Slim style, wider glass area`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2025/06/19-Atis-AW-TH-ATIS-Sliding-Door_6P3T.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/05/Copy-of-9.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/P42_WEPLUS_Casement_Window_Multi_Lock_01-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/01-3-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/05/Copy-of-8.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/05/Copy-of-10.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/1_ProductLineUp_DoubleSlidngDoor_Natural_White-2.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/16-Atis-Casement-Window_Operator-Handle.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg"];
  
  return (
    <DynamicPage
      slug="atis-windows-doors-series"
      title="Tostem ATIS Series: Aluminium Windows & Doors Designs, Price, Colors, Manufacturer"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2025/06/19-Atis-AW-TH-ATIS-Sliding-Door_6P3T.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="aluminium-doors"
    />
  );
}
