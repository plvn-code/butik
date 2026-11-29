"""Parse BUTIK Instagram captions into items: name, price, old price, article, colours, sizes.

Caption styles seen on @butikshopstyle (2026):
  ▫️ Шуба — 4 445 грн / арт. 53 09108            (name + price, article on the next line)
  01. Шуба Chanel — 4 445 грн Арт. 53 09108       (one line)
  • Шкіряний берет | арт. 51 08869 | 1 399 uah
  Пальто оверсайз — 5 285 → 4 599 грн            (old → new)
  Пальто з хутром / Було: 5 685 грн / Зараз — 2 999 грн / Арт. 55 06662
  Светр №1 | Фото 2 — арт. 52 09076 | 38–40 | Білий, сірий | 1 535 грн → 1 382 грн
  Пальто-жакет — 2 965 UAH / 55 07383            (bare article)
  Арт. 53 09398 / Ціна — 1 235 грн               (article before price, name in the lead text)
"""
import re

ART = re.compile(r"(?:\b(?:арт(?:икул)?|aрт|art)\.?\s*:?\s*)(\d{2,3})\s?(\d{4,5})\b|(?:^|[|/]\s*)(5\d{1,2}|10)\s(\d{4,5})\b", re.I)
NUM = r"\d{1,2}(?:[\s  ]?\d{3})|\d{3,4}"
PRICE = re.compile(rf"(?<![\d])({NUM})\s*(?:(?:грн|uah)?\s*(?:→|->)\s*({NUM}))?\s*(?:грн|uah)", re.I)
INSTEAD = re.compile(rf"({NUM})\s*(?:грн|uah)?\s*замість\s*({NUM})\s*(?:грн|uah)", re.I)
COLORS = re.compile(r"(?:кольор[иі]?|колір)(?:\s+(?:в|у)\s+(?:наявності|асортименті))?\s*:?\s*([^\n|]+)", re.I)
SIZES = re.compile(r"(?:розмір[и]?|size)\s*[:.]?\s*([0-9XSMLxsml][0-9XSMLxsml ,|/–\-]*)", re.I)


def num(s):
    return int(re.sub(r"\D", "", s)) if s else None


def art_of(text):
    m = ART.search(text)
    if not m:
        return None
    a, b = (m.group(1), m.group(2)) if m.group(1) else (m.group(3), m.group(4))
    return f"{a} {b.zfill(5)}"


def clean_name(s):
    s = re.sub(r"^[\s▫️•▪️\-–—*·0-9.|]+", "", s)
    s = re.sub(r"[🤍🤎🖤❤️‍🔥🔥✨💌🍂🏷️]", "", s)
    s = re.sub(r"\s*(№\s*\d+).*$", r" \1", s)
    s = re.sub(r"\s*[—:\-|]+\s*$", "", s).strip(" .,:|")
    s = re.sub(r"^(вартість|ціна|акційна ціна)$", "", s, flags=re.I)
    return s[:1].upper() + s[1:] if s else s


def split_lines(cap):
    lines = []
    for ln in cap.split("\n"):
        ln = ln.strip()
        if not ln:
            continue
        # «Шуба — 4 445 грн Арт. 53 09108 Кольори: …» → keep as one line (one item)
        lines.append(ln)
    return lines


def pipe_item(ln):
    """«Светр №1 | Фото 2 — арт. 52 09076 | 38–40 | Білий, сірий | 1 535 грн → 1 382 грн»"""
    if ln.count("|") < 3:
        return None
    a = art_of(ln)
    p = PRICE.search(ART.sub(lambda m: "#" * len(m.group(0)), ln))
    if not a or not p:
        return None
    segs = [x.strip() for x in ln.split("|")]
    name = clean_name(re.split(r"\s[—–-]\s", segs[0])[0])
    photo = re.search(r"фото\s*(\d+)", ln, re.I)
    sizes = next((x for x in segs[1:] if re.fullmatch(r"\d{2}\s*[–-]\s*\d{2}|\d{2}(?:\s*,\s*\d{2})*", x)), None)
    colors = next((x for x in segs[1:] if re.fullmatch(r"[А-Яа-яІіЇїЄєҐґʼ’'\- ,]+", x) and len(x) > 2), None)
    old, price = (num(p.group(1)), num(p.group(2))) if p.group(2) else (None, num(p.group(1)))
    return {"name": name, "price": price, "old": old, "art": a, "sizes": sizes,
            "colors": [c.strip().lower() for c in colors.split(",")] if colors else None,
            "photo": int(photo.group(1)) - 1 if photo else None}


def items(cap):
    """Return a list of dicts {name, price, old, art, colors, sizes} in caption order (deduped by article)."""
    lines = split_lines(cap)
    out, cur = [], None

    def flush():
        nonlocal cur
        if cur and cur.get("art") and cur.get("price"):
            if not any(o["art"] == cur["art"] for o in out):
                out.append(cur)
        cur = None

    pending_name = None
    for ln in lines:
        ln = re.sub(r"→\s*стало\s*", "→ ", ln)
        low = ln.lower()
        pipe = pipe_item(ln)
        if pipe:
            flush()
            if not any(o["art"] == pipe["art"] for o in out):
                out.append(pipe)
            continue
        a = art_of(ln)
        p = PRICE.search(ART.sub(lambda m: "#" * len(m.group(0)), ln))
        inst = INSTEAD.search(ln)
        is_promo_line = re.search(r"вартість образу|уся капсула|до \d|−50|-50|акці[яї] діє|разом за|вигода|повна вартість|сертифікат|номінал|пакування|капсула —|уся капсула", low)
        if p and not is_promo_line:
            before = ln[: p.start()]
            name = clean_name(re.split(r"\s[—–-]\s|:\s|\|", before)[0]) if before.strip() else ""
            if re.match(r"^(було|зараз|ціна|вартість|акційна|🔥|black friday|\d)", name, re.I) or len(name) < 3:
                name = ""
            price, old = None, None
            if inst:
                price, old = num(inst.group(1)), num(inst.group(2))
            elif p.group(2):
                old, price = num(p.group(1)), num(p.group(2))
            else:
                price = num(p.group(1))
            if re.match(r"\s*було", ln, re.I) and cur:
                cur["old"] = old or price
                if old:
                    cur["price"] = price
                continue
            if re.match(r"\s*(🔥\s*)?зараз", ln, re.I) and cur:
                cur["price"] = price
                continue
            if name:
                if cur and cur.get("art") and cur.get("price"):
                    flush()
                elif cur and not cur.get("art"):
                    cur = None
                cur = {"name": name, "price": price, "old": old, "art": a, "colors": None, "sizes": None}
            elif cur and not cur.get("price"):
                cur["price"], cur["old"] = price, old
                cur["art"] = cur.get("art") or a
            elif cur is None:
                cur = {"name": pending_name or "", "price": price, "old": old, "art": a, "colors": None, "sizes": None}
            elif cur and cur.get("art") and not a and not name:
                cur["price"], cur["old"] = price, old
        elif a:
            if cur and not cur.get("art"):
                cur["art"] = a
            elif cur and cur.get("art") and cur["art"] != a:
                flush()
                cur = {"name": pending_name or "", "price": None, "old": None, "art": a, "colors": None, "sizes": None}
            elif cur is None:
                cur = {"name": pending_name or "", "price": None, "old": None, "art": a, "colors": None, "sizes": None}
        else:
            if not re.search(r"\d", ln) and 3 < len(ln) < 50 and not re.search(r"пиш|direct|дірект|замовлен|гортай|модель|стиліст|макіяж|локація|обирай", low):
                pending_name = clean_name(ln)
        if cur is not None:
            c = COLORS.search(ln)
            if c and not cur.get("colors"):
                cur["colors"] = [x.strip(" .🤎🤍❤️") for x in re.split(r",|\||\bта\b|\bі\b", c.group(1)) if x.strip(" .🤎🤍❤️")]
            s = SIZES.search(ln)
            if s and not cur.get("sizes"):
                cur["sizes"] = s.group(1).strip(" ,|")
            if a and not cur.get("art"):
                cur["art"] = a
    flush()
    return out
