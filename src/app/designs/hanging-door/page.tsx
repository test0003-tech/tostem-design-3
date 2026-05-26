'use client';

import DynamicPage from '@/components/DynamicPage';

export default function HangingDoorPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Interior", "href": "/categories/aluminium-interior-door"}, {"label": "Hanging Doors"}];
  const fallbackContent = `Hanging Door Home / Hanging Door The Hanging Door from TOSTEM’s IN16 Interior Series is a sleek, multi-panel sliding system that smoothly connects your spaces.. Designed to dissolve boundaries, stylish, flexible, and easy to use, it connects interiors with elegance and minimalism and redefines modern design with its sleek and unified vertical profiles that create a clean, seamless look.. With Japanese precision and concealed hardware, the IN16 Hanging Door delivers smooth, silent operation while maintaining durability and style.. Product Features Soft close: Smooth, Silent & graceful closure every time enhancing safety Telescopic motion: Connected and smooth operations seamlessly adapt into various spaces.

Suspension roller: Ensure a smooth and stable sliding system.. Seamless look: Sleek and unified vertical profiles that create a clean, seamless Look`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2025/09/TOSTEM-CAT-P26-HANGING-DOOR-4P4T-DUSK-GRAY_D-1.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/06/handle-1.png", "https://www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png", "https://www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/09/01_INTERIOR_Hanging-Door_3P3T_Autumn-Brown-2nd-4000-1.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/jis_7_11zon.webp"];
  
  return (
    <DynamicPage
      slug="hanging-door"
      title="Premium Sliding Hanging Doors | Sleek Interior Door Designs"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2025/09/TOSTEM-CAT-P26-HANGING-DOOR-4P4T-DUSK-GRAY_D-1.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="interior"
    />
  );
}
