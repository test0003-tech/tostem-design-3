'use client';

import DynamicPage from '@/components/DynamicPage';

export default function Tada2023Page() {
  const breadcrumbs = [{"label": "TADA"}, {"label": "TADA 2023"}];
  const fallbackContent = `Top Winning Architect for India PROJECT NAME The Spruce House More Details PROJECT NAME The Stonic wall Residence More Details PROJECT NAME The House of 3 Courtyard More Details PROJECT NAME The Hidden House More Details`;
  const fallbackImages = ["https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/TADA-Banner.jpeg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Front-Image-5-scaled-1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/01-2-1-scaled-1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Front-Image-3-scaled-1.jpg", "https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/Front-Image-8-scaled-1.jpg"];
  
  return (
    <DynamicPage
      slug="tada-2023"
      title="TADA 2023 Archives"
      breadcrumbs={breadcrumbs}
      heroImage="https://cdn-ildpppi.nitrocdn.com/xjROyyheOXReIMzlTkTVBhxlcelzUnWY/assets/images/optimized/rev-c76f7e6/www.tostemindia.com/wp-content/uploads/2025/06/TADA-Banner.jpeg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="tada"
    />
  );
}
