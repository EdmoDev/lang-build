#!/usr/bin/env python3
"""
Phase 2: Deep image extraction - find all images including 
CSS backgrounds, WordPress CDN, lazy-loaded, and hero images.
Also download YouTube videos.
"""
import urllib.request, brotli, gzip, re, os, subprocess, json, time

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

NAME_HINTS = {
    "SLB-Logo": "slb-logo",
    "logo-transparent": "slb-logo-transparent",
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
    "01-29-2021-SLB-00311": "team-therapist-office-1",
    "01-29-2021-SLB-0051": "team-therapist-office-2",
    "Anastasia": "team-anastasia-halipchak",
    "Vanessa": "team-vanessa",
    "Janae": "team-janae",
    "Leanne": "team-leanne-sudom",
    "Chamique": "team-chamique",
    "Sandy": "team-sandy",
    "Colleen": "team-colleen",
    "Lynn-and-Terryann": "team-lynn-loutzenhiser-terryann-mccurry",
    "RYFFL_June15": "flag-football-action",
    "entypo-fontello": "icon-font",
    "fontello": "icon-font",
}

def get_ext(url):
    path = url.split('?')[0].split('#')[0]
    ext = path.rsplit('.', 1)[-1].lower() if '.' in path else ''
    if ext in ('jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'avif', 'mp4', 'webm', 'pdf'):
        return ext
    return 'jpg'

def generate_name(url, page, index):
    for hint, name in NAME_HINTS.items():
        if hint.lower() in url.lower():
            return f"{name}.{get_ext(url)}"
    # Try to extract meaningful part from URL
    m = re.search(r'/uploads/[^/]+/([^/?#]+\.(?:jpg|jpeg|png|gif|webp|svg|avif|mp4|webm))', url, re.I)
    if m:
        base = m.group(1)
        # Clean it up
        base = re.sub(r'[-_]?\d{3,}x\d{3,}', '', base)  # remove size suffixes like -1030x837
        base = re.sub(r'[-_]?(scaled|e\d+)$', '', base)
        base = base.replace('-scaled', '').replace('-1', '').replace('-2', '')
        if len(base) > 5:
            return f"{page}-{base}"
    return f"{page}-image-{index:03d}.{get_ext(url)}"

def download_file(url, dest, retries=2):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
            })
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = resp.read()
                with open(dest, 'wb') as f:
                    f.write(data)
                return os.path.getsize(dest)
        except Exception as e:
            if attempt == retries:
                return 0
            time.sleep(1)
    return 0

def extract_all_media_urls(html):
    """Aggressively extract all image/video URLs from HTML."""
    urls = []
    
    # Pattern 1: All src attributes with image extensions
    for m in re.finditer(r'(?:src|data-src|data-lazy-src|data-bg|data-image|poster)=["\']([^"\']+)["\']', html, re.I):
        urls.append(m.group(1))
    
    # Pattern 2: CSS url() values
    for m in re.finditer(r'url\(["\']?([^"\'()]+\.(?:jpg|jpeg|png|gif|webp|svg|avif|mp4|webm))', html, re.I):
        urls.append(m.group(1))
    
    # Pattern 3: Any wp-content/uploads URLs
    for m in re.finditer(r'(https?://[^\s"\'<>]+\.(?:jpg|jpeg|png|gif|webp|svg|avif|mp4|webm)(?:\?[^\s"\'<>]*)?)', html, re.I):
        urls.append(m.group(1))
    
    # Normalize and deduplicate
    normalized = set()
    result = []
    for url in urls:
        # Fix protocol-relative URLs
        if url.startswith('//'):
            url = 'https:' + url
        elif url.startswith('/'):
            url = 'https://speechlanguagebuilders.com' + url
        
        # Skip tracking pixels, icons, fonts
        lower = url.lower()
        if any(x in lower for x in ['pixel', 'spacer', '1x1', 'blank', 'gradient', 
                                       'entypo', 'fontello', '.woff', '.ttf', '.eot',
                                       'emoji', 'captcha', 'analytics']):
            continue
        
        # Normalize: strip query params for dedup but keep URL for download
        base = re.sub(r'\?.*$', '', url)
        # For wp.com CDN, strip size params
        if 'i0.wp.com' in url or 'i1.wp.com' in url or 'i2.wp.com' in url:
            base = re.sub(r'\?.*$', '', url)
        
        if base not in normalized:
            normalized.add(base)
            result.append(url)
    
    return result

# Remove the fake 67-byte images first
for page_name, _ in PAGES:
    img_dir = os.path.join(BASE, page_name, "images")
    for f in os.listdir(img_dir):
        fp = os.path.join(img_dir, f)
        if os.path.isfile(fp) and os.path.getsize(fp) < 200:
            os.remove(fp)
            print(f"  Removed tiny file: {page_name}/images/{f}")

total_new = 0
for page_name, url in PAGES:
    raw_html_path = os.path.join(BASE, page_name, "content", "raw.html")
    if not os.path.exists(raw_html_path):
        print(f"  SKIP {page_name} - no raw HTML")
        continue
    
    with open(raw_html_path, 'r') as f:
        html = f.read()
    
    img_dir = os.path.join(BASE, page_name, "images")
    vid_dir = os.path.join(BASE, page_name, "videos")
    existing = set(os.listdir(img_dir)) if os.path.exists(img_dir) else set()
    
    media_urls = extract_all_media_urls(html)
    new_count = 0
    
    for idx, murl in enumerate(media_urls):
        filename = generate_name(murl, page_name, idx)
        # For wp.com CDN, download the full-size version (strip fit= params)
        dl_url = murl
        if 'i0.wp.com' in murl:
            # Remove resize params to get original
            dl_url = re.sub(r'\?.*$', '', murl)
        
        dest = os.path.join(img_dir, filename)
        if filename in existing:
            continue
        
        size = download_file(dl_url, dest)
        if size > 500:  # Skip files under 500 bytes (tracking pixels etc.)
            print(f"  {page_name}: {filename} ({size:,} bytes)")
            new_count += 1
            total_new += 1
    
    print(f"  {page_name}: {new_count} new images downloaded")

print(f"\nTotal new images: {total_new}")

# Now download YouTube videos
print("\n" + "="*60)
print("Downloading YouTube videos...")
print("="*60)

yt_dl = os.path.expanduser("~/.openclaw-autoclaw/skills/video-transcript-downloader-1.0.0")
for page_name, url in PAGES:
    vid_links = os.path.join(BASE, page_name, "videos", "video-links.txt")
    if not os.path.exists(vid_links):
        continue
    with open(vid_links, 'r') as f:
        lines = f.readlines()
    
    for line in lines:
        m = re.search(r'https://(www\.)?youtube\.com/watch\?v=([a-zA-Z0-9_-]+)', line)
        if m:
            vid_id = m.group(2)
            dest_dir = os.path.join(BASE, page_name, "videos")
            dest = os.path.join(dest_dir, f"{page_name}-{vid_id}.mp4")
            if os.path.exists(dest) and os.path.getsize(dest) > 10000:
                print(f"  [skip] {page_name}-{vid_id}.mp4 already exists")
                continue
            
            print(f"  Downloading: {page_name}-{vid_id}...")
            result = subprocess.run(
                ['yt-dlp', '-f', 'best[height<=720]', '-o', dest, f'https://www.youtube.com/watch?v={vid_id}'],
                capture_output=True, text=True, timeout=120
            )
            if result.returncode == 0:
                size = os.path.getsize(dest) if os.path.exists(dest) else 0
                print(f"    OK: {size:,} bytes")
            else:
                print(f"    FAILED: {result.stderr[:200]}")

print("\nDONE!")
