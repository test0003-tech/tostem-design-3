'use client';

import DynamicPage from '@/components/DynamicPage';

export default function SwingDoorPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Interior", "href": "/categories/aluminium-interior-door"}, {"label": "Swing Doors"}];
  const fallbackContent = `Swing Door Home / Swing Door The TOSTEM IN16 Swing Door is built for those who want interiors that look seamless and feel refined.. With invisible hinges, noiseless motion, and precision-engineered panels, it transforms everyday functionality into a statement of elegance.. Product Features Concealed Hinges: Sleek design with no visible hardware.. Boundless Floor Option: Rail-free installation for a smooth, barrier-free passage.

Panel catch Option: Enhance functionality and minimize visual interruptions.. Unified 16mm Profiles: Door and frame merge into one clean aesthetic.`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png", "https://www.tostemindia.com/wp-content/uploads/2025/09/image-1-2.png", "https://www.tostemindia.com/wp-content/uploads/2021/06/handle-1.png", "https://www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/09/showcase-1.jpg", "https://www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/09/01_INTERIOR_Hanging-Door_3P3T_Autumn-Brown-2nd-4000-1.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg"];
  
  return (
    <DynamicPage
      slug="swing-door"
      title="TOSTEM Swing Doors | Premium Aluminium Swing Door India"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2021/06/pf-4.png"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="interior"
    />
  );
}
