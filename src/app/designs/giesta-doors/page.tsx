'use client';

import DynamicPage from '@/components/DynamicPage';

export default function GiestaDoorsPage() {
  const breadcrumbs = [{"label": "Our Product"}, {"label": "Steel Entrance Doors", "href": "/categories/steel-entrance-doors"}, {"label": "Giesta Doors"}];
  const fallbackContent = `GIESTA Entrance Doors Home / GIESTA Entrance Doors TOSTEM INDIA introduces an exquisite collection of aesthetic, reliable, and sturdy Giesta Entrance Doors for the contemporary homeowner.. Available in 7 colours and 10 designs, our Giesta collection features magnificent entrance doors in high-quality wood design patterns and metallic finish.. Our reliable top-shelf entrance doors come with user-friendly doors handles for ease of operation and high-security lock system to safeguard your home from blunt forces and potential break-ins.. Product Features Ideal for use as doors for main entrance and condominiums, TOSTEM GIESTA Doors is a high quality wood graining steel door that stands distinguished as a top-shelf quality housing product. 70+ Colour & Design Combinations Tested as per ASTM and JIS Standards Anti-Rust Epoxy Coating Factory Made, Engineered Product`;
  const fallbackImages = ["https://www.tostemindia.com/wp-content/uploads/2025/01/007-rt.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/06/japanese-technology-a.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/01/008-rt.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-16.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-32.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/05/sgs.jpg", "https://www.tostemindia.com/wp-content/uploads/2024/05/if_designed.jpg", "https://www.tostemindia.com/wp-content/uploads/2021/06/pre-engineered.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/01/88-Hillside-15.jpg", "https://www.tostemindia.com/wp-content/uploads/2025/01/Nirvana-Beyond-15-lowres.jpg"];
  
  return (
    <DynamicPage
      slug="giesta-doors"
      title="Premium GIESTA Entrance Doors By TOSTEM India"
      breadcrumbs={breadcrumbs}
      heroImage="https://www.tostemindia.com/wp-content/uploads/2025/01/007-rt.jpg"
      fallbackContent={fallbackContent}
      fallbackImages={fallbackImages}
      section="steel-entrance-doors"
    />
  );
}
