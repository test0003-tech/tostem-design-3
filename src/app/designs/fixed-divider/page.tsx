'use client';

import DynamicPage from '@/components/DynamicPage';

export default function FixedDividerPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Interior", "href": "/categories/aluminium-interior-door"}, {"label": "Fixed Divider"}];
  const fallbackContent = `Fixed Divider Home / Fixed Divider The TOSTEM IN16 Fixed Divider is the perfect solution for homeowners, architects, and designers who want to create distinct spaces without compromising openness.. Designed with ultra-slim 16mm frames and a seamless finish, our Fixed Divider allows you to introduce privacy and definition while preserving the natural light and spacious feel of your interiors.. Ideal for homes, offices, and hospitality environments, the Fixed Divider becomes a design statement; balancing function, aesthetics, and Japanese precision engineering.. Product Features Ultra-slim 16mm aluminum profiles for seamless aesthetics One divider, Infinite Designs Concealed hinges, joints, and screws for an uncluttered appearance.

Compatible with the entire IN16 Interior Series for seamless design integration`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2025/09/Product-Option2-529X399-1.jpeg", "https://www.tostemindia.com/wp-content/uploads/2021/06/handle-1.png", "https://www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/09/Product-Option2-529X399.jpeg", "https://www.tostemindia.com/wp-content/uploads/2025/09/01_INTERIOR_Hanging-Door_3P3T_Autumn-Brown-2nd-4000-1.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/tis_8_11zon.webp", "https://www.tostemindia.com/wp-content/uploads/2024/05/redot_img.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/05/aama.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/07/jis_7_11zon.webp"];
  
  return (
    <DynamicPage
      slug="fixed-divider"
      title="TOSTEM IN16 Fixed Divider | Slim Aluminium Partition"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2025/09/Product-Option2-529X399-1.jpeg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="interior"
    />
  );
}
