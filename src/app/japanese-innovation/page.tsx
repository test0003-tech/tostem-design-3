'use client';

import DynamicPage from '@/components/DynamicPage';

export default function JapaneseInnovationPage() {
  const breadcrumbs = [{"label": "Why Tostem"}, {"label": "Japanese Innovation"}];
  const fallbackContent = `Japanese Innovation Home / Japanese Innovation JAPANESE ENGINEERING & TOSTEM QUALITY!. As the leading Japanese brand for global housing and building materials, TOSTEM stands apart as a one that deeply understands the needs of people coming from different countries and climates.. Japanese products like cars, have won the confidence of customers in India for very high reliability, finish, and performance.. With TOSTEM, customers will enjoy similar benefits and will appreciate owning a Japanese product.

TOSTEM products are lean in design and lean in cost.. This benefit comes from the excellence of design, high volume manufacturing, and cost control from ingot to fabricated window. 50 Years’ Performance History in different weather conditions!. Similar to Japan where the climate is both cold and cyclonic, India also faces extreme weather variations: from dry cold to hot humid, from minimal rains to severe cyclonic conditions, and therefore TOSTEM windows are designed to make windows safe against air and water ingress.. TOSTEM mass manufacturing!

TOSTEM is one of the first, large scale manufacturers of aluminum windows in the world.. The TOSTEM method of manufacturing uses dedicated machines (punch & die set) for every operation, as used in mass manufacturing, which helps in driving better process control and higher production output rates.. It is also easier to exercise quality control as there is a dedicated cell for each window design.. High precision process!

The punch system of manufacturing followed by TOSTEM is very accurate.. An anodizing finish is preferred as it has a uniform thickness of 20 microns.. Powder coating is also used, but is more difficult in production, as thickness usually varies between 60-120 microns.. Since manufacturing tolerances are so close – manufacturing accuracy and flatness are also very high, which makes for great ease during glazing and assembly.

Life cycle testing in accredited test lab!. The test lab in Japan is accredited by the Japanese Government.. The factory in Thailand has the largest testing facility for wind pressure, air tightness, water tightness, material composition, sound isolation, thermal insulation, light & UV resistance, profile and anodizing life test against both JIS and ASTM Standards.. Rollers are tested for 200,000 operations which is many times more than lifetime usage of the product.

Ease of operation!. Windows are intended to be opened and closed many times a day.. A key aspect of the design is that effort should be minimal so that even a child can safely open the window.. For instance, the effort required to open or close a 2-track / 4-panel WE Plus Door of 4200 mm width and 2400 mm height with single glass is under 50 N (5 Kgs).

The effort is so less that it does not require any mechanical assistance or automation.. Ease of storage & transportation!. The sash and frame are packed in separate boxes.. Gaskets are supplied in roll form.

The entire bundle is very compact which reduces transportation cost and transit damages.. Space required for storage at the site is much less which reduces the chances of theft.. Lead and lift requirements are much simplified.. Sustainable materials & fire safety Aluminum is 100% recyclable and has a higher resale value as compared to other window materials.

It is also environment friendly, fire-safe, and does not release toxic fumes in event of a fire.. The life of aluminum windows is much longer.. Why Tostem Total Housing Solutions Pre Engineered System Windows Quality Assurance and Testing TOSTEM Product Performance TOSTEM Surface and Colour Protection Awards & Recognitions German Design Award 2021 1 Sep 2021 Red Dot Award 2021 25 Mar 2021 iF Design Award 2019 11 Mar 2019 Certificates TOSTEM products are tested and certified by all major Global Standards, which ensure superior quality and consistent performance.. ASTM - American Society for Testing and Materials American Architectural Manufacturers Association (AAMA) Japanese Industrial Standards (JIS) SGS System Certification ISO 9001 Thai Industrial Standards Institutes (TISI)`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/11/jap-mass-manufacture-2.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/06/german_design.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/jap-innov-thumb1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/10/jap-innov-thumb2.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/jis.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2021/05/tis.jpg"];
  
  return (
    <DynamicPage
      slug="japanese-innovation"
      title="Japanese Innovation"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2020/11/jap-mass-manufacture-2.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="why-tostem"
    />
  );
}
