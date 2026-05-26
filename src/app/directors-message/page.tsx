'use client';

import DynamicPage from '@/components/DynamicPage';

export default function DirectorsMessagePage() {
  const breadcrumbs = [{"label": "About Tostem", "href": "/about-tostem"}, {"label": "Leader's Message"}];
  const fallbackContent = `Leader India, LHT Asia Home / Leader India, LHT Asia Leader India, LHT Asia Hardeep Singh works as Leader India LHT Asia and is responsible for Tostem operations in India.. Responsibilities include all customer concerns including sales, service and process management through a nation wide network of channel partners.. The Tostem main office is at Manesar from where the operations are managed.. The sales and service teams work at main cities in India.

Channel partners cover 75 cities and Tostem has serviced orders in over 300 cities.. There are close to 100 Tostem Studio across India including Manesar & Mumbai which are company owned.. The Tostem window is of pre-engineered design and is delivered to site in a box.. This ensures last mile quality is achieved and Tostem takes responsibility for issue of warranty certificates.

Tostem team will be happy to respond to all customer issues for which you can call at 1800-1036-855 or write at support.lwsindia@lixil.com Why Tostem Total Housing Solutions Japanese Innovation Pre Engineered System Windows Quality Assurance and Testing TOSTEM Product Performance TOSTEM Surface and Colour Protection Awards & Recognitions German Design Award 2021 1 Sep 2021 Red Dot Award 2021 25 Mar 2021 iF Design Award 2019 11 Mar 2019 Certificates TOSTEM products are tested and certified by all major Global Standards, which ensure superior quality and consistent performance.. ASTM - American Society for Testing and Materials American Architectural Manufacturers Association (AAMA) Japanese Industrial Standards (JIS) SGS System Certification ISO 9001 Thai Industrial Standards Institutes (TISI)`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/jis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/tis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/09/HardeepSingh.jpeg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg"];
  
  return (
    <DynamicPage
      slug="directors-message"
      title="Leader India, LHT Asia"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="why-tostem"
    />
  );
}
