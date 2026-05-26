'use client';

import DynamicPage from '@/components/DynamicPage';

export default function AluminiumInteriorDoorPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Interior"}];
  const fallbackContent = `TOSTEM Interior Series: IN16 Home / Aluminium Interior TOSTEM introduces its new IN16 interior series, embodying Japan's wisdom in the art of harmonious living.. We create dividers that are not only made to divide, it's a seamless canvas for personal spaces.. Designed with Japanese precision and a modern yet minimal sensibility, the IN16 series transforms interiors into fluid living spaces that are connected in form and unified in function.. Product Features Slim 16mm Vertical Profiles Concealed Functional Hardware Flush Glazing for Easy Cleaning Multiple Door Type Compatibility`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2025/07/sgs.webp", "https://www.tostemindia.com/wp-content/uploads/2021/06/handle-1.png", "https://www.tostemindia.com/wp-content/uploads/2021/06/wide-glass-panel-1.png", "https://www.tostemindia.com/wp-content/uploads/2020/08/blog-cleaning-window-422x329.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/06/pre-engineered.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/redot_img.webp", "https://www.tostemindia.com/wp-content/uploads/2025/08/Product-Option2-529X399.jpeg", "https://www.tostemindia.com/wp-content/uploads/2021/02/155_Tips_To_Choose_The_Best_Aluminium_Windows_And_Doors_841x467-1-422x329.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://www.tostemindia.com/wp-content/uploads/2021/01/33Amazing_Aluminium_Door_Designs_To_Transform_Your_Home_841x467-422x329.png"];
  
  return (
    <DynamicPage
      slug="aluminium-interior-door"
      title="Aluminium Interior Doors - Modern Slim Design | TOSTEM India"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2025/07/sgs.webp"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="interior"
    />
  );
}
