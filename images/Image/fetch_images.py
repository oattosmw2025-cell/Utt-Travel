"""Download reference photos from Wikimedia Commons with attribution metadata.

Usage: python3 tools/fetch_images.py
Writes images to ./images and credits to ./images/credits.json
"""
import json, re, time, urllib.parse, urllib.request, pathlib, html

UA = "UttaraditTravelSite/1.0 (educational demo)"
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "images"
OUT.mkdir(exist_ok=True)

FILES = {
    "hero": "Sirikit Dam panorama January 2014.jpg",
    "sirikit": "Sirikitdam 01.jpg",
    "phusoidao": "Phu Soi Dao National Park.jpg",
    "phrathaen": "Wat Phra Thaen Sila At, Uttaradit.jpg",
    "phrafang": "Wat Phra Fang 2020 02.jpg",
    "phrayuen": "Laplae - Wat Phra Yuen Phutthabat Yukhon วัดพระยืนพุทธบาทยุคล (2026) - img 04.jpg",
    "phraya": "Phraya Phichai Dap Hak Monument.jpg",
    "phalueat": "Pha Lueat, Tha Pla District, Uttaradit 53190, Thailand - panoramio.jpg",
    "bolek": "Bo Lek Nam Phi (Nam Pi iron mines) 06.jpg",
    "phutthamonthon": "Provincial Phutthamonthon Park of Uttaradit 2021 01.jpg",
    "nanriver": "Nan River, Uttaradit (I).jpg",
    "khaophan": "Khao phan phak.jpg",
    "khaophankhai": "Khao phan khai muan.jpg",
    "market": "The food market in Uttaradit municipality.jpg",
    "camping": "Phu Soi Dao camping area.JPG",
    "ferry": "Ferry Sirikit Dam Nan river 2014 a.jpg",
    "cityhall": "Uttaradit City Hall.JPG",
    "phrathaen2": "Wat Phra Thaen Sila At 2014.jpg",
    "phrafang2": "Wat Phra Fang 2020 04.jpg",
    "phrafang3": "Wat Phra Fang 02.JPG",
    "sirikit2": "Sirikit Dam IMG 7748.jpg",
    "panorama": "Panorama in Uttaradit (from Uttaradit Rajabhat University).jpg",
}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


credits = {}
for key, title in FILES.items():
    api = (
        "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo"
        "&iiprop=url|extmetadata&iiurlwidth=1400&titles="
        + urllib.parse.quote("File:" + title)
    )
    for attempt in range(4):
        try:
            data = json.loads(get(api))
            break
        except Exception as e:  # rate limited -> back off
            print("retry", key, e)
            time.sleep(5 * (attempt + 1))
    page = next(iter(data["query"]["pages"].values()))
    if "imageinfo" not in page:
        print("MISSING", key, title)
        continue
    info = page["imageinfo"][0]
    meta = info.get("extmetadata", {})
    dest = OUT / f"{key}.jpg"
    if not dest.exists():
        for attempt in range(4):
            try:
                dest.write_bytes(get(info.get("thumburl") or info["url"]))
                break
            except Exception as e:
                print("retry dl", key, e)
                time.sleep(5 * (attempt + 1))
    credits[key] = {
        "file": title,
        "page": info["descriptionurl"],
        "artist": strip(meta.get("Artist", {}).get("value")) or "Unknown",
        "license": strip(meta.get("LicenseShortName", {}).get("value")) or "See source",
    }
    print("ok", key, credits[key]["artist"], credits[key]["license"])
    time.sleep(1.5)

(OUT / "credits.json").write_text(json.dumps(credits, ensure_ascii=False, indent=2))
print("done", len(credits))
