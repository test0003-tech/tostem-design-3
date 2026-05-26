import subprocess, json, os, re, sys

with open('urls.txt') as f:
    urls = [line.strip() for line in f if line.strip()]

os.makedirs('pages', exist_ok=True)

for i, url in enumerate(urls):
    slug = url.rstrip('/').split('/')[-1] or 'home'
    if slug.startswith('http'):
        slug = 'home'
    outfile = f'pages/{slug}.json'
    if os.path.exists(outfile):
        print(f"[{i+1}/{len(urls)}] SKIP (exists): {slug}")
        continue
    print(f"[{i+1}/{len(urls)}] Scraping: {url} -> {slug}")
    try:
        result = subprocess.run(
            ['z-ai', 'function', '-n', 'page_reader', '-a', json.dumps({"url": url}), '-o', outfile],
            capture_output=True, text=True, timeout=60
        )
        if result.returncode == 0:
            print(f"  OK")
        else:
            print(f"  ERROR: {result.stderr[:200]}")
    except subprocess.TimeoutExpired:
        print(f"  TIMEOUT")
    except Exception as e:
        print(f"  ERROR: {e}")

print("\nDone! Processing results...")

# Process all scraped pages
all_data = {}
for fname in os.listdir('pages'):
    if fname.endswith('.json'):
        try:
            with open(f'pages/{fname}') as f:
                d = json.load(f)
            data = d.get('data', {})
            html = data.get('html', '')
            # Extract text
            text = re.sub(r'<script[^>]*>[\s\S]*?</script>', '', html, flags=re.IGNORECASE)
            text = re.sub(r'<style[^>]*>[\s\S]*?</style>', '', text, flags=re.IGNORECASE)
            text = re.sub(r'<[^>]+>', ' ', text)
            text = re.sub(r'\s+', ' ', text).strip()
            # Extract images
            imgs = re.findall(r'src=["\x27](https?://[^"\x27]+\.(jpg|jpeg|png|gif|webp|svg))["\x27]', html, re.IGNORECASE)
            unique_imgs = list(set([img[0] for img in imgs]))
            
            slug = fname.replace('.json', '')
            all_data[slug] = {
                'title': data.get('title', ''),
                'url': data.get('url', ''),
                'text': text[:10000],
                'images': unique_imgs[:30],
                'publishedTime': data.get('publishedTime', '')
            }
            print(f"Processed: {slug} - {data.get('title', 'No title')}")
        except Exception as e:
            print(f"Error processing {fname}: {e}")

# Save processed data
with open('all_pages_data.json', 'w') as f:
    json.dump(all_data, f, indent=2)
print(f"\nTotal pages processed: {len(all_data)}")
