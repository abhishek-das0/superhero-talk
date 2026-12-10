import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request

HEROES = [
    "Spider-Man", "Batman", "Superman", "Wonder Woman", "Iron Man",
    "Captain America", "Thor", "Hulk", "Black Panther", "Flash",
    "Aquaman", "Green Lantern", "Wolverine", "Deadpool", "Doctor Strange",
    "Black Widow", "Hawkeye", "Scarlet Witch", "Vision", "Ant-Man",
    "Wasp", "Captain Marvel", "Star-Lord", "Groot", "Rocket Raccoon",
    "Gamora", "Drax", "Shang-Chi", "Miles Morales", "Spider-Gwen",
    "Supergirl", "Batgirl", "Robin", "Nightwing", "Cyborg",
    "Shazam", "Green Arrow", "Hawkgirl", "Martian Manhunter", "Falcon",
    "Winter Soldier", "War Machine", "Daredevil", "Luke Cage", "Iron Fist",
    "Jessica Jones", "Punisher", "Silver Surfer", "Mister Fantastic", "Invisible Woman",
    "Human Torch", "Thing", "Professor X", "Cyclops", "Storm"
]

WIKI_TITLE_OVERRIDES = {
    "Flash": "Flash (DC Comics character)",
    "Thor": "Thor (Marvel Comics)",
    "Vision": "Vision (Marvel Comics)",
    "Wasp": "Wasp (character)",
    "Robin": "Robin (character)",
    "Cyborg": "Cyborg (DC Comics)",
    "Shazam": "Captain Marvel (DC Comics)",
    "Falcon": "Falcon (comics)",
    "Thing": "Thing (comics)",
    "Storm": "Storm (Marvel Comics)",
    "Drax": "Drax the Destroyer",
    "Spider-Gwen": "Gwen Stacy (Earth-65)"
}

HEADERS = {
    "User-Agent": "SuperheroTalkKidsApp/1.0 (https://github.com/abhishek-das0/superhero-talk; personal-educational-project)"
}

os.makedirs("heroes", exist_ok=True)


def slugify(name: str) -> str:
    return re.sub(r"(^-|-$)", "", re.sub(r"[^a-z0-9]+", "-", name.lower()))


def fetch_json(url: str):
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=20) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = 5 * (attempt + 1)
                print(f"Rate limited (429), waiting {wait}s...")
                time.sleep(wait)
            else:
                raise
    return {}


def find_image_url(hero_name: str):
    wiki_title = urllib.parse.quote(WIKI_TITLE_OVERRIDES.get(hero_name, hero_name))
    wiki_url = (
        f"https://en.wikipedia.org/w/api.php?action=query&titles={wiki_title}"
        "&prop=pageimages&pithumbsize=600&redirects=1&format=json"
    )
    data = fetch_json(wiki_url)
    for page in data.get("query", {}).get("pages", {}).values():
        thumb = page.get("thumbnail", {}).get("source")
        if thumb and re.search(r"\.(jpe?g|png|webp)(\?|$)", thumb, re.IGNORECASE):
            return thumb

    q = urllib.parse.quote(f"{hero_name} superhero cosplay")
    commons_url = (
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search"
        f"&gsrsearch={q}&gsrnamespace=6&gsrlimit=5&prop=imageinfo"
        "&iiprop=url&iiurlwidth=600&format=json"
    )
    data = fetch_json(commons_url)
    for page in data.get("query", {}).get("pages", {}).values():
        info_list = page.get("imageinfo") or []
        if info_list:
            img_url = info_list[0].get("thumburl") or info_list[0].get("url")
            if img_url and re.search(r"\.(jpe?g|png|webp)(\?|$)", img_url, re.IGNORECASE):
                return img_url
    return None


def download_image(img_url: str, out_path: str):
    for attempt in range(4):
        try:
            req = urllib.request.Request(img_url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=25) as resp:
                raw = resp.read()
                if len(raw) < 3000:
                    raise ValueError("Image file too small / invalid")
                with open(out_path, "wb") as f:
                    f.write(raw)
                return True
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = 5 * (attempt + 1)
                print(f"Rate limited on image download, waiting {wait}s...")
                time.sleep(wait)
            else:
                raise
    return False


results = []

for name in HEROES:
    slug = slugify(name)
    rel_path = f"heroes/{slug}.jpg"
    out_path = os.path.join("heroes", f"{slug}.jpg")

    if os.path.exists(out_path) and os.path.getsize(out_path) > 3000:
        print(f"Already exists: {rel_path}")
        results.append({"id": slug, "name": name, "emoji": "🦸", "img": rel_path})
        continue

    try:
        img_url = find_image_url(name)
        if not img_url:
            print(f"No image found for: {name}")
            results.append({"id": slug, "name": name, "emoji": "🦸", "img": None})
        else:
            ok = download_image(img_url, out_path)
            if ok:
                print(f"Downloaded: {rel_path}")
                results.append({"id": slug, "name": name, "emoji": "🦸", "img": rel_path})
            else:
                results.append({"id": slug, "name": name, "emoji": "🦸", "img": None})
    except Exception as err:
        print(f"Failed {name}: {err}")
        results.append({"id": slug, "name": name, "emoji": "🦸", "img": None})

    time.sleep(1.5)

with open("heroes-data.js", "w", encoding="utf-8") as f:
    f.write("const HEROES_DATA = " + json.dumps(results, indent=2) + ";\n")

print(f"Done! Saved {len(results)} entries to heroes-data.js")