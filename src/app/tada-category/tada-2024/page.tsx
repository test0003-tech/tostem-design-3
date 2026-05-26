'use client';

import DynamicPage from '@/components/DynamicPage';

export default function Tada2024Page() {
  const breadcrumbs = [{"label": "TADA"}, {"label": "TADA 2024"}];
  const fallbackContent = `Meet Special Mention Winners for Sustainability Living PROJECT NAME Nature’s Island ARCHITECT Sanjay M.. Patil COMPANY NAME Environ Planners More Details Meet Building Of the Year Winners PROJECT NAME Wildgrass – House in the Nilgiris ARCHITECT Soumitro Ghosh, Nisha Mathew, Sahana M Bhat More Details PROJECT NAME The Slab ARCHITECT Anas Kunnathpeedikayil COMPANY NAME Zackle Engineering More Details PROJECT NAME The House Veiled In Brick ARCHITECT RENY LIJO More Details`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Copy-of-4.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Front-Image-2.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/1-1-scaled-1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/TADA-Banner.jpeg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Copy-of-DSC08872-Edit-scaled-1.jpg"];
  
  return (
    <DynamicPage
      slug="tada-2024"
      title="TADA 2024 Archives"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Copy-of-4.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="tada"
    />
  );
}
