"""Build src/data/catalog.json + public/images from research/ig.json (captions) and research/raw (photos).
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
Raw photos can be deleted afterwards — existing WebPs are reused (see CLAUDE.md)."""
import json, os, sys, glob, re, datetime
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
from catalog import SINCE, SKIP_POSTS, SKIP_IMG, SKIP_ART, COVER, NAMES, CATS, LOOK_TITLES, REEL_PRODUCT, REEL_LOOKS, STORE_SHOTS, HERO, EDITORIAL  # noqa: E402
from parse import items as parse_items  # noqa: E402

RAW = os.path.join(ROOT, "research/raw")
PUB = os.path.join(ROOT, "public/images")
POSTS = sorted(json.load(open(os.path.join(ROOT, "research/ig.json"))), key=lambda p: p["t"])  # oldest → newest
START = datetime.datetime(*SINCE).timestamp()
NOW = datetime.datetime(2026, 11, 29).timestamp()

# hero / editorial frames (1440×1920)
ED = list(dict.fromkeys(HERO + EDITORIAL + STORE_SHOTS))

CAT_RULES = [
    ("bags", r"сумк|шопер|клатч|багет|рюкзак|бананк|саквояж"),
    ("hats", r"шапк|берет|капелю|кепк|вушанк|кубанк|балаклав|капор|таблетк|пов[’'ʼ]?язк|бейс|панам"),
    ("acc", r"шарф|хустк|рукави|окуляр|пояс|ремін|комір|палантин"),
    ("outer", r"шуб|пальт|дублян|куртк|пуховик|парк|тренч|бомбер|пуфер|кейп|пончо|плащ"),
    ("suits", r"костюм|комплект|трійк"),
    ("dresses", r"сукн|спідниц|сарафан"),
    ("base", r"легін|легенс|боді|комбінезон|футболк|лонг|майк|корсет|топ\b"),
    ("pants", r"джинс|штан|шорт|брюк|аладін|палацо|палаццо"),
    ("knit", r"светр|кардиган|гольф|світшот|джемпер|поло|жилет|в[’'ʼ]язан"),
    ("shirts", r"сорочк|блуз"),
    ("jackets", r"жакет"),
]

TR = dict(zip("абвгґдеєжзиіїйклмнопрстуфхцчшщьюя", ["a","b","v","h","g","d","e","ie","zh","z","y","i","i","i","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","iu","ia"]))


def slugify(s):
    s = "".join(TR.get(c, c) for c in s.lower())
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def category(name, art):
    """the keyword that comes first in the name wins: «Пальто-шуба з поясом» → outer, «Хутряний шарф» → acc"""
    if art in CATS:
        return CATS[art]
    low = name.lower()
    hits = [(m.start(), k, cid) for k, (cid, rx) in enumerate(CAT_RULES) for m in [re.search(rx, low)] if m]
    return min(hits)[2] if hits else None


PRIORITY = ["outer", "suits", "jackets", "dresses", "knit", "shirts", "pants", "base", "bags", "hats", "acc"]
COLOUR = re.compile(r"чорн|біл|сір|беж|коричн|шоколад|кемел|молочн|бордо|графіт|хакі|блакит|син|червон|рожев|пудр|зелен|жовт|оранж|помаранч|слив|капучино|моко|айвор|кав|брауні|денім|м[’'ʼ]?ят|олив|бурштин|горіх|мармур|кремов|лаванд|фіолет|бузк|vanilla|ваніл|золот|срібл|океан|пісоч|карамел|вишн|бурган", re.I)


def short_title(s):
    s = re.sub(r"@butikshopstyle", "BUTIK", s)
    s = re.sub(r"@[\w.]+", "", s)
    s = re.sub(r"[^\w\s«»\"’'ʼ()+,.\-–—/|:&!?]", "", s).strip(" .|:")
    s = re.sub(r"\s*\|\s*BUTIK$", "", s)
    if len(s) > 58:
        s = re.split(r"\s[—–]\s|:\s|\.\s|,\s", s)[0]
    return re.sub(r"\s{2,}", " ", s).strip(" .,")


def raw_path(pid):
    p = os.path.join(RAW, pid + ".jpg")
    return p if os.path.exists(p) else None


def have(pid, folder="p"):
    return raw_path(pid) or os.path.exists(os.path.join(PUB, folder, pid + ".webp"))


def fit(src, w, h):
    im = Image.open(src).convert("RGB")
    r = w / h
    if im.width / im.height > r:
        nw = int(im.height * r); x = (im.width - nw) // 2; im = im.crop((x, 0, x + nw, im.height))
    else:
        nh = int(im.width / r); y = (im.height - nh) // 2; im = im.crop((0, y, im.width, y + nh))
    return im.resize((w, h), Image.LANCZOS)


def save(im, path, q=80):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=q, method=6)


def frames(post):
    code = post["code"]
    idx = [i for i, m in enumerate(post["imgs"]) if not m.get("v") and i not in SKIP_IMG.get(code, []) and have(f"{code}_{i}")]
    c = COVER.get(code)
    if c is not None and c in idx:
        idx.remove(c); idx.insert(0, c)
    return [f"{code}_{i}" for i in idx]


def colours(lst):
    out = []
    for c in lst or []:
        c = re.sub(r"\s*(розмір\w*|арт\.?).*$", "", c, flags=re.I).strip(" .,:;").lower()
        if 2 < len(c) < 24 and COLOUR.search(c) and not re.search(r"\d|наявн|direct|дірект|уточн|пиш|замовл|розмір|асортимент|образ", c) and c not in out:
            out.append(c)
    return out


def sizes(s):
    if not s:
        return []
    s = s.replace("|", ",").replace("/", ",").strip(" ,")
    m = re.fullmatch(r"(\d{2})\s*[–-]\s*(\d{2})", s)
    if m:
        a, b = int(m.group(1)), int(m.group(2))
        if 24 <= a <= 31 and b <= 32:  # jeans waist sizes
            return [str(x) for x in range(a, b + 1)]
        return [f"{a}–{b}"] if b - a <= 4 else [str(x) for x in range(a, b + 1, 2)]
    parts = [x.strip() for x in re.split(r",|\s{2,}", s) if x.strip()]
    if parts and all(re.fullmatch(r"\d{2}|XS|S|M|L|XL|onesize", p, re.I) for p in parts):
        return [p.upper() if not p.isdigit() else p for p in parts]
    return []


# ── 1. facts for every article (all posts, reels too; newer posts override older ones) ──────────────
facts = {}
for post in POSTS:
    if post["code"] in SKIP_POSTS:
        continue
    for it in parse_items(post["cap"]):
        a = it["art"]
        if a in SKIP_ART:
            continue
        f = facts.setdefault(a, {"names": [], "price": None, "colors": [], "sizes": [], "t": post["t"]})
        if it["name"] and not re.match(r"^(арт|кольори|колір|розмір|ціна|black friday|sale)", it["name"], re.I):
            f["names"].append(it["name"])
        regular = it["old"] or it["price"]
        if regular and regular > 150:
            f["price"] = regular
        c = colours(it.get("colors"))
        if len(c) >= len(f["colors"]):
            f["colors"] = c or f["colors"]
        sz = sizes(it.get("sizes"))
        if sz:
            f["sizes"] = sz
        f["t"] = post["t"]


LEAD_SKIP = re.compile(r"\d|арт|пиш|дірект|direct|директ|замовлен|наявн|@|акці|black friday|знижк|ціна|гортай|обирай|кольор|розмір|було|зараз|butik \|", re.I)


def lead_of(cap):
    out = []
    for l in cap.split("\n")[:8]:
        l = re.sub(r"[^\w\s«»\"’'ʼ()+,.\-–—/:!?]", "", l).strip(" ▫•")
        if len(l) > 35 and not LEAD_SKIP.search(l) and not l.isupper():
            out.append(l if l[-1] in ".!?" else l + ".")
        if len(out) == 2:
            break
    return " ".join(out) or None


leads = {}
for post in POSTS:
    its = parse_items(post["cap"]) if post["code"] not in SKIP_POSTS else []
    arts = set(i["art"] for i in its)
    if len(arts) == 1:
        ld = lead_of(post["cap"])
        if ld:
            leads[arts.pop()] = ld


def best_name(a):
    if a in NAMES:
        return NAMES[a]
    names = [n for n in facts[a]["names"] if len(n) > 3 and not re.search(r"№|!|\?|образ|деталь|для твоїх", n)]
    if not names:
        return None
    # the most descriptive of the recent names
    recent = names[-4:]
    n = max(recent, key=lambda x: (len(x.split()) <= 6, len(x)))
    n = re.sub(r",\s*(\S+)$", lambda m: "" if COLOUR.search(m.group(1)) else m.group(0), n)
    n = re.sub(r"^[^\w«]+", "", n)
    return re.sub(r"\"", "", n).strip()


# ── 2. photos + looks ─────────────────────────────────────────────────────────────────────────────
photos, looks = {}, []
for post in POSTS:
    if post["t"] < START or post["code"] in SKIP_POSTS:
        continue
    if post["type"] == "clips":
        code = post["code"]
        if code in REEL_PRODUCT and have(code + "_0"):
            photos.setdefault(REEL_PRODUCT[code], []).append((post["t"] - 86400 * 365, [code + "_0"], "reel"))
        if code in REEL_LOOKS and have(code + "_0"):
            arts = list(dict.fromkeys(i["art"] for i in parse_items(post["cap"]) if i["art"] in facts and best_name(i["art"])))
            if len(arts) >= 2:
                looks.append({"id": code, "title": LOOK_TITLES.get(code) or short_title(post["cap"].split("\n")[0]), "text": lead_of(post["cap"]),
                              "photos": [code + "_0"], "items": arts, "main": None, "flat": True,
                              "date": datetime.datetime.fromtimestamp(post["t"]).strftime("%Y-%m-%d"), "credits": []})
        continue
    its = [i for i in parse_items(post["cap"]) if i["art"] in facts and best_name(i["art"])]
    if not its:
        continue
    fr = frames(post)
    if not fr:
        continue
    arts = list(dict.fromkeys(i["art"] for i in its))
    if any(i.get("photo") is not None for i in its):  # «Светр №N | Фото K»
        for i in its:
            pid = f"{post['code']}_{i['photo']}" if i.get("photo") is not None else None
            if pid and pid in fr:
                photos.setdefault(i["art"], []).insert(0, (post["t"], [pid], "own"))
        continue
    if len(arts) == 1:
        photos.setdefault(arts[0], []).append((post["t"], fr, "own"))
        continue
    def rank(a):
        c = category(best_name(a), a)
        return (PRIORITY.index(c) if c in PRIORITY else 99, -(facts[a]["price"] or 0))
    main = min(arts, key=rank)
    photos.setdefault(main, []).append((post["t"], fr, "look"))
    cap_lines = [l.strip() for l in post["cap"].split("\n") if l.strip()]
    title = LOOK_TITLES.get(post["code"]) or short_title(cap_lines[0])
    text = None
    for l in cap_lines[1:4]:
        if not re.search(r"\d|арт|пиш|дірект|direct|@", l, re.I) and len(l) > 30:
            text = re.sub(r"[🤍🤎🖤❤️‍🔥✨💌🍂🍃🐆🎀]", "", l).strip()
            break
    credits = re.findall(r"(Модель|Стиліст|Стилізація|Макіяж|Локація)\s*[:—-]\s*@?([\w.]+)", post["cap"])
    looks.append({"id": post["code"], "title": title, "text": text, "photos": fr[:12], "items": arts, "main": main,
                  "date": datetime.datetime.fromtimestamp(post["t"]).strftime("%Y-%m-%d"),
                  "credits": [[k, v] for k, v in credits]})

# ── 3. products ───────────────────────────────────────────────────────────────────────────────────
products, slug_of = [], {}
for a, srcs in photos.items():
    name = best_name(a)
    cat = category(name, a)
    if not cat:
        print("no category:", a, name); continue
    own = [s for s in srcs if s[2] == "own"]
    look = [s for s in srcs if s[2] == "look"]
    reel = [s for s in srcs if s[2] == "reel"]
    own.sort(key=lambda s: -s[0]); look.sort(key=lambda s: -s[0])
    ids = []
    for _, fr, _ in own + look + reel:
        for pid in fr:
            if pid not in ids:
                ids.append(pid)
    ids = ids[:10]
    f = facts[a]
    slug = f"{slugify(name)}-{a.replace(' ', '')}"
    slug_of[a] = slug
    t = max(s[0] + (86400 * 365 if s[2] == "reel" else 0) for s in srcs)
    products.append({
        "slug": slug, "art": a, "name": name, "category": cat, "price": f["price"],
        "colors": f["colors"], "sizes": f["sizes"], "photos": ids, "lead": leads.get(a),
        "source": ids[0].rsplit("_", 1)[0],
        "date": datetime.datetime.fromtimestamp(t).strftime("%Y-%m-%d"),
        "isNew": NOW - t < 21 * 86400,
    })

for lk in looks:
    lk["items"] = [{"art": a, "name": best_name(a), "price": facts[a]["price"], "slug": slug_of.get(a), "cat": category(best_name(a), a)} for a in lk["items"]]
    lk["total"] = sum(i["price"] or 0 for i in lk["items"])
looks.sort(key=lambda l: l["date"], reverse=True)
products.sort(key=lambda p: p["date"], reverse=True)

if "--dry" in sys.argv:
    from collections import Counter
    print(len(products), "products", len(looks), "looks", Counter(p["category"] for p in products))
    for p in products:
        print(p["art"], "|", p["category"], "|", p["name"], "|", p["price"], "|", ", ".join(p["colors"]), "|", " ".join(p["sizes"]), "|", len(p["photos"]), p["photos"][0])
    print()
    for l in looks:
        print(l["id"], l["date"], "|", l["title"][:60], "|", len(l["photos"]), "|", l["total"], "|", " + ".join((i["name"] or "?") + ("*" if i["slug"] else "") for i in l["items"]))
    sys.exit()

# ── 4. images ─────────────────────────────────────────────────────────────────────────────────────
want = set(pid for p in products for pid in p["photos"]) | set(pid for l in looks for pid in l["photos"])
done = 0
for pid in want:
    out = os.path.join(PUB, "p", pid + ".webp")
    if not os.path.exists(out):
        save(fit(raw_path(pid), 960, 1280), out); done += 1
for pid in ED:
    out = os.path.join(PUB, "ed", pid + ".webp")
    if not os.path.exists(out):
        save(fit(raw_path(pid), 1440, 1920), out, 82); done += 1
removed = 0
for d, ids in {"p": want, "ed": set(ED)}.items():
    for f in glob.glob(os.path.join(PUB, d, "*.webp")):
        if os.path.basename(f)[:-5] not in ids:
            os.remove(f); removed += 1

os.makedirs(os.path.join(ROOT, "src/data"), exist_ok=True)
json.dump({"products": products, "looks": looks}, open(os.path.join(ROOT, "src/data/catalog.json"), "w"), ensure_ascii=False, indent=1)
print(f"{len(products)} products, {len(looks)} looks, {len(want)} photos; {done} images written, {removed} removed")
