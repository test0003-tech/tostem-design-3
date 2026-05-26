import { NextRequest, NextResponse } from 'next/server';

const SLUG_TO_URL: Record<string, string> = {
  'about-tostem': 'https://www.tostemindia.com/about-tostem/',
  'directors-message': 'https://www.tostemindia.com/directors-message/',
  'our-purpose-and-behaviour': 'https://www.tostemindia.com/our-purpose-and-behaviour',
  'lixil-window-system': 'https://www.tostemindia.com/lixil-window-system/',
  'awards': 'https://www.tostemindia.com/awards',
  'total-housing-solutions': 'https://www.tostemindia.com/total-housing-solutions/',
  'japanese-innovation': 'https://www.tostemindia.com/japanese-innovation/',
  'pre-engineered-system-windows': 'https://www.tostemindia.com/pre-engineered-system-windows/',
  'quality-assurance-and-services': 'https://www.tostemindia.com/quality-assurance-and-services/',
  'soundproof-window-door-performance': 'https://www.tostemindia.com/soundproof-window-door-performance/',
  'anodized-aluminum-windows-surface-colour-protection': 'https://www.tostemindia.com/anodized-aluminum-windows-surface-colour-protection',
  'anodised-aluminium-windows-doors-colour': 'https://www.tostemindia.com/anodised-aluminium-windows-doors-colour/',
  'soundproof-insulated-doors-and-windows': 'https://www.tostemindia.com/soundproof-insulated-doors-and-windows/',
  'aluminium-doors-design-prices': 'https://www.tostemindia.com/categories/aluminium-doors-design-prices/',
  'aluminium-windows-design-prices': 'https://www.tostemindia.com/categories/aluminium-windows-design-prices/',
  'steel-entrance-doors': 'https://www.tostemindia.com/categories/steel-entrance-doors/',
  'airflow-system': 'https://www.tostemindia.com/categories/airflow-system/',
  'aluminium-building-architectural-facades': 'https://www.tostemindia.com/categories/aluminium-building-architectural-facades/',
  'aluminium-interior-door': 'https://www.tostemindia.com/categories/aluminium-interior-door/',
  'aluminium-sliding-doors': 'https://www.tostemindia.com/designs/aluminium-sliding-doors/',
  'aluminium-casement-doors': 'https://www.tostemindia.com/designs/aluminium-casement-doors/',
  'aluminium-french-doors': 'https://www.tostemindia.com/designs/aluminium-french-doors/',
  'aluminium-bi-folding-doors': 'https://www.tostemindia.com/designs/aluminium-bi-folding-doors/',
  'aluminium-corner-slider-door': 'https://www.tostemindia.com/designs/aluminium-corner-slider-door/',
  'aluminium-slide-fold-doors': 'https://www.tostemindia.com/designs/aluminium-slide-fold-doors/',
  'ventilation-doors': 'https://www.tostemindia.com/designs/ventilation-doors/',
  'aluminium-sliding-windows-designs': 'https://www.tostemindia.com/designs/aluminium-sliding-windows-designs/',
  'aluminium-casement-windows': 'https://www.tostemindia.com/designs/aluminium-casement-windows/',
  'aluminium-hung-awning-windows': 'https://www.tostemindia.com/designs/aluminium-hung-awning-windows/',
  'aluminium-fixed-window': 'https://www.tostemindia.com/designs/aluminium-fixed-window/',
  'aluminium-glass-to-glass-corner-window': 'https://www.tostemindia.com/designs/aluminium-glass-to-glass-corner-window/',
  'aluminium-french-windows': 'https://www.tostemindia.com/designs/aluminium-french-windows/',
  'aluminium-tilt-slide-windows': 'https://www.tostemindia.com/designs/aluminium-tilt-slide-windows/',
  'aluminium-slit-windows': 'https://www.tostemindia.com/designs/aluminium-slit-windows/',
  'aluminium-vertical-sliding-windows': 'https://www.tostemindia.com/designs/aluminium-vertical-sliding-windows/',
  'grants-windows-doors-series': 'https://www.tostemindia.com/series/grants-windows-doors-series/',
  'atis-windows-doors-series': 'https://www.tostemindia.com/series/atis-windows-doors-series/',
  'we-plus-windows-doors-series': 'https://www.tostemindia.com/series/we-plus-windows-doors-series/',
  'we-70-windows-doors-series': 'https://www.tostemindia.com/series/we-70-windows-doors-series/',
  'giesta-doors': 'https://www.tostemindia.com/designs/giesta-doors/',
  'giesta-ventilation-doors': 'https://www.tostemindia.com/designs/giesta-ventilation-doors/',
  'ventilation-slots': 'https://www.tostemindia.com/designs/ventilation-slots/',
  'aluminum-louver': 'https://www.tostemindia.com/products/aluminum-louver/',
  'glass-louver': 'https://www.tostemindia.com/products/glass-louver/',
  'facade-curtain-wall': 'https://www.tostemindia.com/products/facade-curtain-wall',
  'facade-store-front': 'https://www.tostemindia.com/products/facade-store-front/',
  'hanging-door': 'https://www.tostemindia.com/designs/hanging-door/',
  'swing-door': 'https://www.tostemindia.com/designs/swing-door/',
  'fixed-divider': 'https://www.tostemindia.com/designs/fixed-divider/',
  'e-catalogue': 'https://www.tostemindia.com/e-catalogue/',
  'modern-window-door-design': 'https://www.tostemindia.com/modern-window-door-design/',
  'gallery': 'https://www.tostemindia.com/gallery/',
  'tada-2025': 'https://www.tostemindia.com/tada-category/tada-2025/',
  'tada-2024': 'https://www.tostemindia.com/tada-category/tada-2024/',
  'tada-2023': 'https://www.tostemindia.com/tada-category/tada-2023/',
  'what-is-pre-engineered-system-window': 'https://www.tostemindia.com/what-is-pre-engineered-system-window/',
  'planning-a-system-window': 'https://www.tostemindia.com/planning-a-system-window/',
  'system-aluminum-windows': 'https://www.tostemindia.com/system-aluminum-windows/',
  'blog': 'https://www.tostemindia.com/blog/',
  'glossary': 'https://www.tostemindia.com/glossary/',
  'testimonials': 'https://www.tostemindia.com/testimonials/',
  'contact': 'https://www.tostemindia.com/contact/',
};

// Simple in-memory cache
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 3600000; // 1 hour

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug');

  if (!slug || !SLUG_TO_URL[slug]) {
    return NextResponse.json({ error: 'Invalid slug' }, { status: 400 });
  }

  // Check cache
  const cached = cache.get(slug);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return NextResponse.json(cached.data);
  }

  try {
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();

    const result = await zai.functions.invoke('page_reader', {
      url: SLUG_TO_URL[slug],
    });

    const html = result?.data?.html || '';
    
    // Extract text content
    let text = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Remove nav menu repetition
    const navEnd = 'Find a TOSTEM Studio';
    const navIdx = text.indexOf(navEnd);
    if (navIdx > 0) {
      text = text.substring(navIdx + navEnd.length).trim();
    }

    // Remove footer content
    const footerMarkers = ['Follow Us:', 'Quick Links', 'Copyright', 'All Rights Reserved'];
    for (const marker of footerMarkers) {
      const fidx = text.indexOf(marker);
      if (fidx > 200) {
        text = text.substring(0, fidx).trim();
      }
    }

    // Extract images
    const imgRegex = /src=["'](https?:\/\/[^"']+\.(jpg|jpeg|png|gif|webp))["']/gi;
    const images: string[] = [];
    let match;
    while ((match = imgRegex.exec(html)) !== null) {
      const url = match[1];
      if (!url.includes('logo') && !url.includes('icon') && !url.includes('sm.png') && !url.includes('favicon')) {
        if (!images.includes(url)) images.push(url);
      }
    }

    const responseData = {
      title: result?.data?.title || '',
      text: text.substring(0, 12000),
      images: images.slice(0, 20),
    };

    // Cache the result
    cache.set(slug, { data: responseData, timestamp: Date.now() });

    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Page content fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch page content' }, { status: 500 });
  }
}
