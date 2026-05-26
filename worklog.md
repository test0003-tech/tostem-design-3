---
Task ID: 1
Agent: Main Agent
Task: Fix inner page sidebars to show section navigation instead of only Enquire/Download Brochure

Work Log:
- Analyzed the original Tostem India website to understand the sidebar pattern
- Discovered the original site has section-based navigation sidebars (About Us, Why Tostem, etc.) showing sibling page links
- Added SECTION_SIDEBARS mapping to page-data.ts with 11 section groups
- Created SectionSidebar component with section nav links (current page excluded) + Enquire Now form + Call Now + Download Brochure
- Updated DynamicPage component to accept `section` prop and render SectionSidebar
- Updated ContentPage component similarly
- Created FloatingCTA component with fixed-position Enquire Now / Download Brochure / Call Now buttons (desktop + mobile)
- Added FloatingCTA to root layout
- Updated all 60 page files with correct section prop via automated script
- Verified build succeeds and pages render correctly with section sidebars

Stage Summary:
- All inner pages now show proper section navigation sidebars matching the original Tostem website
- "About Us" pages show links to other About pages, "Why Tostem" pages show links to other Why Tostem pages, etc.
- Product pages show relevant designs/series within their category
- Enquire Now, Call Now, and Download Brochure are now available as floating fixed-position elements AND within the sidebar
- Current page is automatically excluded from the sidebar navigation links
