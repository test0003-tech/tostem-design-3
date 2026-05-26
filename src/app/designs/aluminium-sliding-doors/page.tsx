'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AluminiumSlidingDoorsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Aluminium Doors", "href": "/categories/aluminium-doors-design-prices"}, {"label": "Sliding Doors"}];
  const fallbackContent = `Aluminium Sliding Doors Home / Aluminium Doors / Aluminium Sliding Doors TOSTEM introduces an exquisite collection of highly aesthetic and design-perfect Aluminium Sliding Doors for contemporary homeowners.. The use of Japanese innovation and patented TEXGUARD coating in our aluminium sliding doors make our aluminium doors the gold standard of quality and durability.. Available in single aluminium sliding doors as well as two, three, four, and six-panel designs, our aluminium sliding doors sizes can be easily fitted in small and large door spaces making these sliding doors an ideal housing solution for all properties.. Elevate your living space with TOSTEM's aluminium sliding doors.

As the leader in the window and door industry, TOSTEM India brings the essence of Japanese innovation right to your doorstep.. The Aluminium frame Sliding Doors are not just entrances; they're a statement of elegance and advanced functionality, crafted to transform your home into a sanctuary of contemporary living.. Product Features Redefining quality benchmarks in the industry, TOSTEM Aluminum Sliding Doors are engineered using cutting-edge Japanese Technology for optimal quality and performance.. Patented TEXGUARD Coating for long-lasting lustre Wide Glass Panels & Narrow Sightlines for expansive views Crescent Lock for excellent safety & security Rubber Gaskets for better sealing against dust, noise, and water`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2025/06/19-Atis-AW-TH-ATIS-Sliding-Door_6P3T.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/07/sliding-door-2-panels-on-2-tracks-we-plus.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/Sliding-door-3-panels-on-3-tracks.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/12/10-4-260X286.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/1_ProductLineUp_DoubleSlidngDoor_Natural_White-2.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/08/01-9.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/07/Sliding-door-3-panels-on-3-tracks.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/12/09-Kitchen-7-260X286.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/12/05-Central-Dry-Court-1-260x286-1.jpg"];
  
  return (
    <DynamicPage
      slug="aluminium-sliding-doors"
      title="Aluminum Sliding Door - Latest Designs, Prices, and Manufacturers"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2025/06/19-Atis-AW-TH-ATIS-Sliding-Door_6P3T.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="aluminium-doors"
    />
  );
}
