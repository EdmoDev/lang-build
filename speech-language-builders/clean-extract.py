#!/usr/bin/env python3
"""
FINAL CLEAN EXTRACTION - Only actual content images per page.
No WordPress theme assets. No duplicates. Only real photos/content.
"""
import urllib.request, brotli, gzip, re, os, subprocess, time

BASE = "/Users/edmondniyubushobozi/.openclaw-autoclaw/workspace/speech-language-builders"

def dl(url, dest):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=30) as r:
            with open(dest, 'wb') as f:
                f.write(r.read())
        return os.path.getsize(dest)
    except:
        return 0

def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=30) as r:
        d = r.read()
        enc = r.headers.get('Content-Encoding', '')
        if enc == 'br': d = brotli.decompress(d)
        elif enc == 'gzip': d = gzip.decompress(d)
        return d.decode('utf-8', errors='replace')

# Define EXACTLY which images belong to each page
# URL -> (filename, source_url)
PAGES = {
    "home": [
        ("slb-logo-main.jpg", "https://speechlanguagebuilders.com/wp-content/uploads/2019/10/SLB-Logo-1030x864.jpg"),
        ("slb-logo-transparent.png", "https://speechlanguagebuilders.com/wp-content/uploads/2019/10/logo-transparent-1030x837.png"),
        ("slb-logo-favicon.jpg", "https://speechlanguagebuilders.com/wp-content/uploads/2019/10/SLB-Logo.jpg"),
        ("partner-canada-life.svg", "https://speechlanguagebuilders.com/wp-content/uploads/2019/10/The_Canada_Life_Assurance_Company_logo_post-amalgamation.svg"),
        ("partner-jordans-principle.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/jordans-principle-logo.png"),
        ("partner-saskatchewan-cds.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2019/10/Saskatchewan-CDS.png"),
        ("partner-manulife.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/800x600_Manulife_rgb.jpg"),
        ("partner-metis-nation.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/M_tis_Nation___Saskatchewan_M_tis_Nation___Saskatchewan_Takes_Le.jpg"),
        ("partner-sun-life.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/Sun_life-9028adf42efe4d1daa8a562c94ee2cda.png"),
        ("partner-blue-cross.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2019/10/bluecross.jpg"),
        ("partner-rbc-insurance.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2019/10/rbc-insurance-e1570901611655.png"),
        ("partner-green-shield.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2019/10/green-shield-canada-insurance-logo-300x169.png"),
    ],
    "our-team": [
        ("team-colleen-portrait.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/Colleen-scaled.jpg"),
        ("team-group-photo.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2021/08/slb-photos-0091-scaled.jpg"),
        ("team-founder-portrait.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2021/02/01-29-2021-SLB-00311.png"),
        ("team-founder-office.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2021/03/01-29-2021-SLB-0051.jpg"),
        ("team-anastasia-halipchak.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2022/04/Anastasia.jpg"),
        ("team-janae-portrait.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2022/08/Janae-2-scaled.jpg"),
        ("team-leanne-sudom.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2022/11/Leanne.jpg"),
        ("team-chamique.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/05/Chamique.jpg"),
        ("team-vanessa-portrait.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/Vanessa-3-scaled.jpg"),
        ("team-sandy-portrait.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/Sandy-scaled.jpg"),
    ],
    "contact": [
        ("slb-logo-main.jpg", "https://speechlanguagebuilders.com/wp-content/uploads/2019/10/SLB-Logo.jpg"),
    ],
    "book-appointment": [
        ("jane-check-in-booking.png", "https://speechlanguagebuilders.com/wp-content/uploads/2019/10/Jane-Check-In.png"),
    ],
    "childrens-speech-therapy": [
        ("children-therapy-play.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2019/10/slb-photos-016-1.png"),
        ("clinic-photo-children.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-010-scaled.jpg"),
    ],
    "stuttering-therapy": [
        ("child-therapy-session.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2019/10/slb-photos-013.png"),
    ],
    "social-connections-clinic": [
        ("clinic-photo-group-030.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-030-scaled.jpg"),
        ("clinic-photo-group-034.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-034-scaled.jpg"),
    ],
    "social-connections-flag-football": [
        ("flag-football-action.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2024/07/RYFFL_June15_-28-scaled.jpg"),
        ("flag-football-promo-video.mp4", "https://speechlanguagebuilders.com/wp-content/uploads/2024/11/16-REG-FOOTBALL17-RPT-1.mp4"),
    ],
    "voice-therapy": [
        ("team-janae-portrait.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2022/08/Janae-2-scaled.jpg"),
    ],
    "accent-training": [
        ("clinic-photo-accent.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-021-scaled.jpg"),
    ],
    "adult-speech-therapy": [
        ("clinic-photo-adult.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-023-scaled.jpg"),
    ],
    "psychological-assessment": [
        ("team-lynn-terryann.png", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/06/Lynn-and-Terryann.png"),
        ("clinic-photo-psych-002.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-002-scaled.jpg"),
        ("clinic-photo-psych-004.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-004-scaled.jpg"),
    ],
    "music-therapy": [
        ("clinic-photo-music.jpg", "https://i0.wp.com/speechlanguagebuilders.com/wp-content/uploads/2025/12/2025-09-29-SLB-026-scaled.jpg"),
    ],
}

total = 0
total_size = 0
for page, images in PAGES.items():
    img_dir = os.path.join(BASE, page, "images")
    vid_dir = os.path.join(BASE, page, "videos")
    os.makedirs(img_dir, exist_ok=True)
    os.makedirs(vid_dir, exist_ok=True)
    
    print(f"\n--- {page} ---")
    for fname, url in images:
        is_video = fname.endswith(('.mp4', '.webm'))
        dest_dir = vid_dir if is_video else img_dir
        dest = os.path.join(dest_dir, fname)
        
        # Skip if exists and > 1KB
        if os.path.exists(dest) and os.path.getsize(dest) > 1000:
            print(f"  [skip] {fname} ({os.path.getsize(dest)/1024/1024:.1f}MB)")
            continue
        
        size = dl(url, dest)
        if size > 1000:
            tag = "VIDEO" if is_video else "IMAGE"
            print(f"  [{tag}] {fname} ({size/1024/1024:.1f}MB)")
            total += 1
            total_size += size
        else:
            print(f"  [FAIL] {fname} - got {size} bytes")
        time.sleep(0.3)

print(f"\n{'='*50}")
print(f"Downloaded {total} files ({total_size/1024/1024:.1f} MB total)")
print(f"{'='*50}")
