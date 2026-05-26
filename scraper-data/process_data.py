import json, os, re

pages_dir = 'pages'
all_data = {}

for fname in os.listdir(pages_dir):
    if fname.endswith('.json'):
        try:
            with open(f'{pages_dir}/{fname}') as f:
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
                'text': text[:15000],
                'images': unique_imgs[:50],
                'publishedTime': data.get('publishedTime', '')
            }
        except Exception as e:
            print(f"Error processing {fname}: {e}")

with open('all_pages_data.json', 'w') as f:
    json.dump(all_data, f, indent=2)
print(f"Total pages processed: {len(all_data)}")
for slug, data in all_data.items():
    print(f"  {slug}: {data['title'][:60]}")
