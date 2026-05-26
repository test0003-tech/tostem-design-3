'use client';

import DynamicPage from '@/components/DynamicPage';

export default function TotalHousingSolutionsPage() {
  const breadcrumbs = [{"label": "Why Tostem", "href": "/japanese-innovation"}, {"label": "Total Housing Solutions"}];
  const fallbackContent = `Total Housing Solutions Home / Total Housing Solutions TOSTEM – One of the first, large scale manufacturers of aluminum windows in the world As the leading Japanese brand for global housing and building materials, TOSTEM stands apart as one that deeply understands the needs of people.. TOSTEM’s comprehensive range of solutions ensures comfortable home living driven by a simple and seamless user experience.. TOSTEM is known for its people-centric home solutions.. It has to its credit a half-century of experience and expertise in balancing design and technology to anticipate the needs of people today, and their families for generations to come.

TOSTEM A Complete Housing Solution TOSTEM engages in product development, manufacturing, and marketing of a diverse range of home products, such as window sashes, entrance doors, and exterior products.. Our product portfolio allows us to provide complete “lifestyle solutions” that are flexible, integrated, and coordinated to consumer needs, delivering everyday satisfaction.. Why Tostem Japanese Innovation Pre Engineered System Windows Quality Assurance and Testing TOSTEM Product Performance TOSTEM Surface and Colour Protection Awards & Recognitions German Design Award 2021 1 Sep 2021 Red Dot Award 2021 25 Mar 2021 iF Design Award 2019 11 Mar 2019 Certificates TOSTEM products are tested and certified by all major Global Standards, which ensure superior quality and consistent performance.. ASTM - American Society for Testing and Materials American Architectural Manufacturers Association (AAMA) Japanese Industrial Standards (JIS) SGS System Certification ISO 9001 Thai Industrial Standards Institutes (TISI)`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/ths-thumb2.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/ths-thumb3.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/jis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/11/ths-housing.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/tis.jpg"];
  
  return (
    <DynamicPage
      slug="total-housing-solutions"
      title="Total Housing Solutions"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/ths-thumb2.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="why-tostem"
    />
  );
}
