import os
import re
import sys
import json
import requests
from urllib.parse import urlparse
import yt_dlp


def clean_url(url: str) -> str:
    if not url:
        return url
    parsed = urlparse(url)
    if parsed.scheme and parsed.netloc:
        return f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
    return url.strip()


def extract_shortcode(url: str) -> str | None:
    try:
        parsed = urlparse(url)
        parts = [p for p in parsed.path.split('/') if p]
        if len(parts) >= 2 and parts[0] in {"p", "reel", "tv"}:
            return parts[1]
        if len(parts) >= 3 and parts[0] == "stories":
            return parts[2]
    except Exception:
        return None
    return None


def resolve_media(url: str):
    cleaned = clean_url(url)
    shortcode = extract_shortcode(cleaned)

    if not shortcode:
        return None

    ydl_opts = {
        'skip_download': True,
        'quiet': True,
        'no_warnings': True,
        'extract_flat': False,
        'dump_single_json': True,
        'user_agent': 'Mozilla/5.0',
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(cleaned, download=False)
            if not info:
                return None

            if info.get('url'):
                return {
                    'url': info['url'],
                    'type': 'video' if info.get('ext') == 'mp4' or info.get('is_video') else 'image',
                    'title': info.get('title') or shortcode,
                }

            if info.get('formats'):
                video = None
                for fmt in reversed(info['formats']):
                    if fmt.get('url') and fmt.get('vcodec') not in (None, 'none'):
                        video = fmt
                        break
                if video:
                    return {
                        'url': video['url'],
                        'type': 'video',
                        'title': info.get('title') or shortcode,
                    }

            if info.get('thumbnail'):
                return {
                    'url': info['thumbnail'],
                    'type': 'image',
                    'title': info.get('title') or shortcode,
                }
    except Exception as e:
        return None

    return None


if __name__ == '__main__':
    if len(sys.argv) > 1:
        url = sys.argv[1]
        result = resolve_media(url)
        print(json.dumps(result))
    else:
        print(json.dumps({'error': 'url required'}))
