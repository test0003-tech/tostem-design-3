'use client';

import DynamicPage from '@/components/DynamicPage';

export default function OurPurposeAndBehaviourPage() {
  const breadcrumbs = [{"label": "About Tostem", "href": "/about-tostem"}, {"label": "Our Purpose And Behaviour"}];
  const fallbackContent = `Our Purpose And Behaviour Home / Our Purpose And Behaviour LIXIL was founded over 100 years back, when its predecessors combined Japanese craftsmanship of design and color, with the properties of clay to produce one of Japan’s first ceramic tiles for homes.. Keeping the same spirit over the years, LIXIL has created products that have redefined the spaces we call home.. Architects and designers have played a key role throughout LIXIL’s rich history, integrating functionality with refined aesthetics.. This has been the foundation of what we call our Living Culture – a way in which we ensure that our products are always relevant to people, our lifestyles, and the times in which we live.

Living Culture embodies LIXIL’s passion to be the Link to Good Living.. The spirit of Living Culture will continue to be at the core of every product we make and the service we provide, around the world, and for generations to come.. LIXIL Core Philosophy The Group’s superior products and services contribute to improving people’s comfort and lifestyles.. MAKE BETTER HOMES A REALITY FOR EVERYONE, EVERYWHERE LIXIL Behaviors The three LIXIL Behaviors provide a unified way of working for all LIXIL employees, helping to make LIXIL a purpose-driven entrepreneurial company for sustainable growth.

Know more about LIXIL About Us About Tostem Leader India, LHT Asia Lixil Window System Awards Awards & Recognitions German Design Award 2021 Red Dot Award 2021 iF Design Award 2021 Certificates TOSTEM products are tested and certified by all major Global Standards, which ensure superior quality and consistent performance.. ASTM - American Society for Testing and Materials American Architectural Manufacturers Association (AAMA) Japanese Industrial Standards (JIS) SGS System Certification ISO 9001 Thai Industrial Standards Institutes (TISI)`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/05/red-dot-winner2021-1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/behave-a.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/behave-b.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/02/lixil-1.png", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/jis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/behave-c.png"];
  
  return (
    <DynamicPage
      slug="our-purpose-and-behaviour"
      title="LIXIL CORE and Behaviors -Tostem India | Leading Aluminium Windows, Doors Manufacturer"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="about-us"
    />
  );
}
