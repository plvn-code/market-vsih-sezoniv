"""Build public/images + src/data/products.json from scripts/catalog.py, research/ig.json and research/raw/p.
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
Raw captures can be deleted afterwards — existing WebPs are reused (see CLAUDE.md)."""
import json, os, sys, glob, re, datetime
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
from catalog import ITEMS  # noqa: E402
from parse import brand, condition, sizes, price, measurements, features, size_table, clean  # noqa: E402

RAW = os.path.join(ROOT, "research/raw/p")
PUB = os.path.join(ROOT, "public/images")
IG = {p["code"]: p for p in json.load(open(os.path.join(ROOT, "research/ig.json")))}
NOW = datetime.datetime(2026, 11, 29).timestamp()

# hero / editorial frames (1440×1920) and the «full kit» flat lays (1080×1350)
ED = ["DgDGIx_iP0t_0", "Df9O63uCFEK_0", "DgDBPc7iBCB_1", "Df8Ud0AiOVg_0", "DgD4cXriPXk_0", "Df-t-IIEd4J_1",
      "Df8VnJaiBpB_1", "DgBULeTCFCV_2", "DgOPjcsCGwP_0", "Df9O63uCFEK_2", "DgDGIx_iP0t_9", "Df32aZhiMCv_0",
      "Dda9SU0iEvn_0", "DdZqrk-CCx2_0", "Ddb70AdgmUE_0", "Df-1EhXiOkQ_1", "DgBP_iIiNCw_0", "Df8Ud0AiOVg_7"]
KITS = ["Dfg_eK9I2KW", "Dfg-To0Idsd", "Dfg9AABIWqG", "Dffw41Mocp8", "DffwZwcIpG9", "Dffv0Xxow77", "DexZKw1o9R4", "DexFosJoUz1"]


def raw_path(pid):
    for suffix in ("", "v"):
        p = os.path.join(RAW, pid + suffix + ".jpg")
        if os.path.exists(p):
            return p
    return None


def fit(src, w, h, pad=False):
    im = Image.open(src).convert("RGB")
    r = w / h
    if pad and im.width / im.height > r + 0.08:
        # square promo cards: keep the whole picture on white instead of cutting the text off
        canvas = Image.new("RGB", (w, h), (255, 255, 255))
        im.thumbnail((w, h), Image.LANCZOS)
        canvas.paste(im, ((w - im.width) // 2, (h - im.height) // 2))
        return canvas
    if im.width / im.height > r:
        nw = int(im.height * r); x = (im.width - nw) // 2; im = im.crop((x, 0, x + nw, im.height))
    else:
        nh = int(im.width / r); y = (im.height - nh) // 2; im = im.crop((0, y, im.width, y + nh))
    return im.resize((w, h), Image.LANCZOS)


def save(im, path, q=80):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=q, method=6)


def photo_ids(item):
    post = IG[item["code"]]
    n = len(post["imgs"])
    idx = item.get("only") or [i for i in range(n) if not post["imgs"][i]["video"]] or [0]
    idx = [i for i in idx if i not in item.get("skip", [])]
    cover = item.get("cover")
    if cover is not None and cover in idx:
        idx.remove(cover); idx.insert(0, cover)
    return [f"{item['code']}_{i}" for i in idx]


def details(cap, item):
    out = []
    for f in features(cap):
        f = re.sub(r"\s*[,.]\s*$", "", f)
        if len(f) > 3 and f not in out and not re.match(r"^(новинка|хіт|топ|друзі|дівчат)", f, re.I):
            out.append(f)
    return out[:9]


SKIP = re.compile(r"пиш|direct|дірект|директ|допоможемо|підберемо|відправ|доставк|замір|орієнтуйтесь|рукав|\bпог\b|довжина|пояс|обхват|плечі|ціна|грн|розміри|кількість обмежена|встигни|поспішай", re.I)


def lead(cap):
    """Up to three descriptive sentences of the caption (no CTA / sizes / measurements / prices)."""
    text = "\n".join(clean(l) for l in cap.strip().split("\n"))
    out = []
    for raw in re.split(r"(?<=[.!?])\s+|\n+", text):
        t = raw.strip(" .!?")
        if len(t) < 12 or SKIP.search(t) or (t.isupper() and len(t) < 60):
            continue
        t = re.sub(r"\s*розмір[у]?\s+[XSMLxsmlМм0-9/]+(?:\s*[-–]\s*[XSMLxsml0-9]+)?", "", t, flags=re.I)
        t = re.sub(r"^(лижний|гірськолижний)\s+(б/у\s+)?костюм\s*(б/у)?\s*(в|у)\s+", "Костюм у ", t, flags=re.I)
        t = re.sub(r"\s{2,}", " ", t).strip(" ,.")
        if len(t) < 12:
            continue
        t = t[:1].upper() + t[1:]
        out.append(t + ("!" if raw.strip().endswith("!") else "."))
        if len(out) >= 3 or sum(len(x) for x in out) > 220:
            break
    s = " ".join(out)
    return s if len(s) >= 20 else None


products, want = [], set()
for it in ITEMS:
    cap = IG[it["code"]]["cap"]
    ids = photo_ids(it)
    for pid in ids:
        if not raw_path(pid) and not os.path.exists(os.path.join(PUB, "p", pid + ".webp")):
            raise SystemExit(f"{it['slug']}: missing {pid}")
    want.update(ids)
    table = size_table(cap)
    sz = it.get("sizes") or [r[0] for r in table] or sizes(cap)
    t = IG[it["code"]]["t"]
    cond = it.get("cond") or condition(cap)
    products.append({
        "slug": it["slug"],
        "source": it["code"],
        "name": it["name"],
        "category": it["category"],
        "also": it.get("also", []),
        "gender": it["gender"],
        "condition": cond,
        "brand": it.get("brand") or brand(cap),
        "price": price(cap),
        "sizes": sz,
        "anySize": not sz and bool(re.search(r"(всі|усі) розміри|розміри в наявності|великий вибір розмірів|розміри підберемо|підберемо за вашими параметрами|від найменших до великих", cap, re.I)),
        "sizeTable": table,
        "measure": {"jacket": [], "pants": []} if table or (cond == "new" and "замір" not in cap.lower()) else measurements(cap),
        "lead": it.get("lead") or lead(cap),
        "details": details(cap, it),
        "photos": ids,
        "date": datetime.datetime.fromtimestamp(t).strftime("%Y-%m-%d"),
        "isNew": NOW - t < 45 * 86400 and cond == "new",
        "hit": bool(it.get("hit")),
    })

slugs = [p["slug"] for p in products]
assert len(slugs) == len(set(slugs)), "duplicate slug"

done = 0
for pid in want:
    out = os.path.join(PUB, "p", pid + ".webp")
    if not os.path.exists(out):
        save(fit(raw_path(pid), 960, 1280, pad=True), out); done += 1
for pid in ED:
    out = os.path.join(PUB, "ed", pid + ".webp")
    if not os.path.exists(out):
        save(fit(raw_path(pid), 1440, 1920), out, 82); done += 1
for code in KITS:
    out = os.path.join(PUB, "kit", code + ".webp")
    if not os.path.exists(out):
        save(fit(raw_path(code + "_0"), 1080, 1350), out, 82); done += 1

# drop images that are no longer referenced
keep = {"p": want, "ed": set(ED), "kit": set(KITS)}
removed = 0
for d, ids in keep.items():
    for f in glob.glob(os.path.join(PUB, d, "*.webp")):
        if os.path.basename(f)[:-5] not in ids:
            os.remove(f); removed += 1

os.makedirs(os.path.join(ROOT, "src/data"), exist_ok=True)
json.dump(products, open(os.path.join(ROOT, "src/data/products.json"), "w"), ensure_ascii=False, indent=1)
print(f"{len(products)} products, {len(want)} photos; {done} images written, {removed} removed")
