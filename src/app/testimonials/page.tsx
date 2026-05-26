'use client';

import DynamicPage from '@/components/DynamicPage';

export default function TestimonialsPage() {
  const breadcrumbs = [{"label": "Knowledge Experience"}, {"label": "Testimonials"}];
  const fallbackContent = `Testimonials Home / Testimonials Mr.. Pratap’s Experience with TOSTEM Windows & Doors View Full Testimonial Mr.. Amarnath | Deltra Global View Full Testimonial Mr.. Dheeraj View Full Testimonial Deltra Aluminum Doors & Windows View Full Testimonial Showing 4 of 4 results Awards & Recognitions German Design Award 2021 1 Sep 2021 Red Dot Award 2021 25 Mar 2021 iF Design Award 2021 11 Mar 2021 Certificates TOSTEM products are tested and certified by all major Global Standards, which ensure superior quality and consistent performance.

ASTM - American Society for Testing and Materials American Architectural Manufacturers Association (AAMA) Japanese Industrial Standards (JIS) SGS System Certification ISO 9001 Thai Industrial Standards Institutes (TISI)`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/jis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/tis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg"];
  
  return (
    <DynamicPage
      slug="testimonials"
      title="Tostem India: Customer Testimonials and Reviews on Aluminium Windows & Doors"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="knowledge-experience"
    />
  );
}
