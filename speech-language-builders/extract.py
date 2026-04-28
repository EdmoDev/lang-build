#!/usr/bin/env python3
"""
Extract all content, images, and videos from speechlanguagebuilders.com
Organized by page into categorized folders.
"""
import urllib.request, brotli, gzip, re, os, json, time

BASE = "/Users/edmondniyubushobozi/.openclaw-autoclaw/workspace/speech-language-builders"

PAGES = [
    ("home", "https://speechlanguagebuilders.com/"),
    ("our-team", "https://speechlanguagebuilders.com/our-team-speech-and-language-builders/"),
    ("speech-therapy-services", "https://speechlanguagebuilders.com/speech-therapy-services/"),
    ("about", "https://speechlanguagebuilders.com/learn-more-about-speech-language-builders/"),
    ("contact", "https://speechlanguagebuilders.com/contact-speech-language-builders/"),
    ("book-appointment", "https://speechlanguagebuilders.com/book-online-with-speech-language-builders/"),
    ("program-registration", "https://speechlanguagebuilders.com/contact-slb-program-registration/"),
    ("special-interest-camps", "https://speechlanguagebuilders.com/special-interest-camps/"),
    ("social-skills", "https://speechlanguagebuilders.com/social-skills/"),
    ("social-connections-clinic", "https://speechlanguagebuilders.com/social-connections-group-clinic/"),
    ("social-connections-flag-football", "https://speechlanguagebuilders.com/social-connections-group-flag-football/"),
    ("voice-therapy", "https://speechlanguagebuilders.com/voice-therapy/"),
    ("accent-training", "https://speechlanguagebuilders.com/accent-training/"),
    ("childrens-speech-therapy", "https://speechlanguagebuilders.com/childrensspeechtherapy/"),
    ("adult-speech-therapy", "https://speechlanguagebuilders.com/adult-speech-therapy/"),
    ("stuttering-therapy", "https://speechlanguagebuilders.com/stuttering-therapy/"),
    ("autism-services", "https://speechlanguagebuilders.com/autism-services/"),
    ("psychological-assessment", "https://speechlanguagebuilders.com/psychologicalassessment/"),
    ("music-therapy", "https://speechlanguagebuilders.com/music-therapy/"),
    ("employment", "https://speechlanguagebuilders.com/employment-opportunities/"),
]

# Naming hints for images based on URL patterns
NAME_HINTS = {
    "SLB-Logo": "slb-logo",
    "logo-transparent": "slb-logo-transparent",
    "logo": "logo",
    "Canada_Life": "partner-canada-life",
    "bluecross": "partner-blue-cross",
    "rbc-insurance": "partner-rbc-insurance",
    "green-shield": "partner-green-shield",
    "Manulife": "partner-manulife",
    "Sun_life": "partner-sun-life",
    "jordans-principle": "partner-jordans-principle",
    "Saskatchewan-CDS": "partner-saskatchewan-cds",
    "C_tis_Nation": "partner-metis-nation",
    "Jane-Check-In": "jane-check-in-booking",
    "slb-photos-016": "children-therapy-play",
    "slb-photos-013": "child-therapy-session",
    "slb-photos-0091": "team-group-photo",
    "01-29-2021-SLB-00311": "team-therapist-1",
    "01-29-2021-SLB-0051": "team-therapist-2",
    "Anastasia": "team-anastasia",
    "Vanessa": "team-vanessa",
    "Janae": "team-janae",
    "Leanne": "team-leanne",
    "Chamique": "team-chamique",
    "Sandy": "team-sandy",
    "Colleen": "team-colleen",
    "Lynn-and-Terryann": "team-lynn-terryann",
    "2025-09-29-SLB": "clinic-photo",
    "RYFFL_June15": "flag-football-program",
}

def fetch_html(url):
    req = urllib.request.Request(url, headers={
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml',
    })
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
        encoding = resp.headers.get('Content-Encoding', '')
        if encoding == 'br':
            data = brotli.decompress(data)
        elif encoding == 'gzip':
            data = gzip.decompress(data)
        return data.decode('utf-8', errors='replace')

def get_ext(url):
    """Get file extension from URL, handling query strings."""
    path = url.split('?')[0].split('#')[0]
    ext = path.rsplit('.', 1)[-1].lower() if '.' in path else ''
    if ext in ('jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'avif', 'mp4', 'webm', 'pdf'):
        return ext
    return 'jpg'  # default

def generate_name(url, page, index, alt_text=""):
    """Generate a descriptive filename."""
    # Try URL-based hints first
    for hint, name in NAME_HINTS.items():
        if hint.lower() in url.lower():
            ext = get_ext(url)
            return f"{name}.{ext}"
    
    # Try alt text
    if alt_text:
        clean = re.sub(r'[^a-zA-Z0-9\s-]', '', alt_text).strip().lower()
        clean = re.sub(r'\s+', '-', clean)[:60]
        if clean:
            ext = get_ext(url)
            return f"{page}-{clean}.{ext}"
    
    # Fallback: page-based numbered
    ext = get_ext(url)
    return f"{page}-image-{index:03d}.{ext}"

def download_file(url, dest):
    """Download a file with retries."""
    try:
        req = urllib.request.Request(url, headers={
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        })
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
            with open(dest, 'wb') as f:
                f.write(data)
        return os.path.getsize(dest)
    except Exception as e:
        return 0

def extract_images(html):
    """Extract all image URLs with alt text."""
    results = []
    # Standard img tags
    pattern = r'<img[^>]*(?:src|data-src|data-lazy-src)=["\']([^"\']+)["\'][^>]*(?:alt=["\']([^"\']*)["\'])?'
    for m in re.finditer(pattern, html, re.I):
        url, alt = m.group(1), m.group(2) or ""
        # Skip tiny tracking pixels and icons
        if any(x in url.lower() for x in ['pixel', 'spacer', '1x1', 'blank', 'gradient']):
            continue
        if url.startswith('//'):
            url = 'https:' + url
        elif url.startswith('/'):
            url = 'https://speechlanguagebuilders.com' + url
        results.append((url, alt))
    
    # Background images in style attributes
    bg_pattern = r'background-image:\s*url\(["\']?([^"\'()]+)["\']?\)'
    for m in re.finditer(bg_pattern, html, re.I):
        url = m.group(1)
        if url.startswith('//'):
            url = 'https:' + url
        elif url.startswith('/'):
            url = 'https://speechlanguagebuilders.com' + url
        if any(x in url.lower() for x in ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg']):
            results.append((url, ""))
    
    # Deduplicate by URL
    seen = set()
    unique = []
    for url, alt in results:
        # Normalize: remove query params for dedup but keep original for download
        base_url = url.split('?')[0]
        if base_url not in seen:
            seen.add(base_url)
            unique.append((url, alt))
    return unique

def extract_videos(html):
    """Extract video URLs and embeds."""
    videos = []
    # YouTube
    for m in re.finditer(r'(?:youtube\.com/embed/|youtu\.be/)([a-zA-Z0-9_-]+)', html):
        videos.append(("youtube", f"https://www.youtube.com/watch?v={m.group(1)}"))
    # Vimeo
    for m in re.finditer(r'vimeo\.com/(\d+)', html):
        videos.append(("vimeo", f"https://vimeo.com/{m.group(1)}"))
    # Direct video files
    for m in re.finditer(r'["\'](https?://[^"\']*\.(?:mp4|webm|ogg|mov))["\']', html, re.I):
        videos.append(("direct", m.group(1)))
    # Deduplicate
    seen = set()
    unique = []
    for vtype, url in videos:
        if url not in seen:
            seen.add(url)
            unique.append((vtype, url))
    return unique

def extract_text(html):
    """Extract readable text from HTML."""
    # Remove script and style
    text = re.sub(r'<script[^>]*>.*?</script>', '', html, flags=re.S|re.I)
    text = re.sub(r'<style[^>]*>.*?</style>', '', text, flags=re.S|re.I)
    # Remove HTML tags but keep newlines for block elements
    text = re.sub(r'<br\s*/?>', '\n', text, flags=re.I)
    text = re.sub(r'</?(p|div|h[1-6]|li|tr|section|article|header|footer|nav|main)[^>]*>', '\n', text, flags=re.I)
    text = re.sub(r'<[^>]+>', '', text)
    # Clean up entities
    text = text.replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&nbsp;', ' ').replace('&#8211;', '—').replace('&#8217;', "'").replace('&#8220;', '"').replace('&#8221;', '"')
    # Remove excessive whitespace
    lines = [l.strip() for l in text.split('\n')]
    text = '\n'.join(l for l in lines if l)
    return text

def extract_title(html):
    m = re.search(r'<title[^>]*>(.*?)</title>', html, re.I|re.S)
    return m.group(1).strip() if m else "Unknown"

# ===================== MAIN =====================
manifest_all = []
total_images = 0
total_videos = 0
errors = []

for page_name, url in PAGES:
    page_dir = os.path.join(BASE, page_name)
    img_dir = os.path.join(page_dir, "images")
    vid_dir = os.path.join(page_dir, "videos")
    content_dir = os.path.join(page_dir, "content")
    
    os.makedirs(img_dir, exist_ok=True)
    os.makedirs(vid_dir, exist_ok=True)
    os.makedirs(content_dir, exist_ok=True)
    
    print(f"\n{'='*60}")
    print(f"Processing: {page_name} ({url})")
    print(f"{'='*60}")
    
    try:
        html = fetch_html(url)
        print(f"  Fetched {len(html)} chars of HTML")
    except Exception as e:
        print(f"  ERROR fetching: {e}")
        errors.append(f"{page_name}: fetch failed - {e}")
        time.sleep(1)
        continue
    
    # 1. Save raw HTML
    with open(os.path.join(content_dir, "raw.html"), "w") as f:
        f.write(html)
    
    # 2. Extract and save text
    title = extract_title(html)
    text = extract_text(html)
    with open(os.path.join(content_dir, "page-content.md"), "w") as f:
        f.write(f"# {title}\n\n")
        f.write(f"**Source:** {url}\n\n---\n\n")
        f.write(text)
    print(f"  Saved text content ({len(text)} chars)")
    
    # 3. Extract and download images
    images = extract_images(html)
    manifest = []
    print(f"  Found {len(images)} unique images")
    
    for idx, (img_url, alt) in enumerate(images):
        filename = generate_name(img_url, page_name, idx, alt)
        dest = os.path.join(img_dir, filename)
        
        if os.path.exists(dest) and os.path.getsize(dest) > 100:
            size = os.path.getsize(dest)
            print(f"    [skip] {filename} ({size} bytes) - already exists")
        else:
            size = download_file(img_url, dest)
            if size > 0:
                print(f"    [ok] {filename} ({size} bytes)")
            else:
                print(f"    [FAIL] {filename}")
                errors.append(f"{page_name}: failed to download {img_url}")
        
        manifest.append({
            "original_url": img_url,
            "saved_filename": filename,
            "alt_text": alt,
            "size_bytes": os.path.getsize(dest) if os.path.exists(dest) else 0
        })
        total_images += 1
    
    # Save image manifest
    with open(os.path.join(content_dir, "image-manifest.md"), "w") as f:
        f.write(f"# Image Manifest - {title}\n\n")
        f.write(f"Source: {url}\n\n")
        for entry in manifest:
            f.write(f"- **{entry['saved_filename']}** ({entry['size_bytes']} bytes)\n")
            f.write(f"  - Original: {entry['original_url']}\n")
            if entry['alt_text']:
                f.write(f"  - Alt: {entry['alt_text']}\n")
            f.write("\n")
    
    # 4. Extract videos
    videos = extract_videos(html)
    if videos:
        with open(os.path.join(vid_dir, "video-links.txt"), "w") as f:
            f.write(f"# Videos found on {title}\n")
            f.write(f"Source: {url}\n\n")
            for vtype, vid_url in videos:
                f.write(f"[{vtype.upper()}] {vid_url}\n")
                print(f"  [video] {vtype}: {vid_url}")
                if vtype == "direct":
                    ext = get_ext(vid_url)
                    filename = f"{page_name}-video-{total_videos+1:03d}.{ext}"
                    dest = os.path.join(vid_dir, filename)
                    size = download_file(vid_url, dest)
                    if size > 0:
                        f.write(f"  -> Downloaded: {filename} ({size} bytes)\n")
                    total_videos += 1
    else:
        print(f"  No videos found")
    
    time.sleep(0.5)  # Be polite

# Save overall summary
summary = f"""# Speech Language Builders - Content Extraction Summary

Total pages processed: {len(PAGES)}
Total images found: {total_images}
Total video links: {total_videos}
Errors: {len(errors)}

## Pages
"""
for page_name, url in PAGES:
    page_dir = os.path.join(BASE, page_name)
    img_count = len([f for f in os.listdir(os.path.join(page_dir, "images")) if os.path.isfile(os.path.join(page_dir, "images", f))])
    summary += f"- **{page_name}**: {img_count} images\n"

if errors:
    summary += f"\n## Errors\n"
    for e in errors:
        summary += f"- {e}\n"

with open(os.path.join(BASE, "EXTRACTION-SUMMARY.md"), "w") as f:
    f.write(summary)

print(f"\n{'='*60}")
print(f"DONE! Total: {len(PAGES)} pages, {total_images} images, {total_videos} videos")
print(f"Saved to: {BASE}")
print(f"Errors: {len(errors)}")
print(f"{'='*60}")
