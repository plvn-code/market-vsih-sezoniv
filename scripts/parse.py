"""Caption parsing helpers for the catalogue (sizes, condition, measurements, brand, price, clean text)."""
import re

BRANDS = ["SNOW AKASAKA", "Super Snow", "AUDSA", "SAGESSE", "BATEBEILE", "AOLUGANG", "KEROM", "Helly Hansen", "Icepeak",
          "ICEPEAK", "Brunotti", "Columbia", "Tenson", "Quiksilver", "Mountain Warehouse", "Celsius", "Push Ball", "CMP",
          "Thinsulate", "ALE EDITION", "KOTA", "AKASAKA", "SNOW"]
SIZE_ORDER = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL", "7XL", "8XL"]
EMOJI = re.compile("[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⃣←-⇿⌀-⏿■-◿✀-➿〰〽㊗㊙]+")
DROP = re.compile(r"(пиш|direct|дірект|директ|допоможемо|підберемо|відправ|доставка|напиш|встигни|поспішай|кількість обмежена|обирай|бронюй|не пропусті|не відкладай|зустрічай|зустрічай|підкорюй|готова|обирайте|#)", re.I)


def clean(s):
    s = EMOJI.sub("", s).replace("•", "").replace("▫️", "").replace("▪️", "")
    s = re.sub(r"^[\s\*\-–—✅✨]+", "", s)
    return re.sub(r"\s{2,}", " ", s).strip(" .!—-")


def brand(cap):
    for b in BRANDS:
        if re.search(r"\b" + re.escape(b) + r"\b", cap, re.I):
            return {"ICEPEAK": "Icepeak", "AKASAKA": "SNOW AKASAKA"}.get(b, b)
    return None


def condition(cap):
    c = cap.lower()
    if "сток" in c or "стоков" in c or "з біркою" in c:
        return "stock"
    if "б/у" in c or "б-у" in c or "в хорошому стані" in c or "у хорошому стані" in c or "у відмінному стані" in c or "в відмінному стані" in c or "стан 5" in c or "хорошому б/у" in c:
        return "used"
    return "new"


def _lat(t):
    return t.upper().replace("М", "M").replace("Х", "X").replace("С", "S").replace("Л", "L").replace("ХL", "XL")


def sizes(cap):
    found = []
    m = re.search(r"Розміри?[^\n:]*:\s*([^\n]+)", cap) or re.search(r"Розміри?\s+((?:від\s+)?[XSMLxsmlМм0-9/ ,•–\-до]+)", cap)
    if m:
        txt = _lat(m.group(1)).replace("ВІД", "").replace("ДО", "-")
        rng = re.search(r"(XS|S|M|L|XL|\dXL)\s*[–\-]\s*(XS|S|M|L|XL|\dXL)", txt)
        if rng:
            a, b = SIZE_ORDER.index(rng.group(1)), SIZE_ORDER.index(rng.group(2))
            found = SIZE_ORDER[a:b + 1]
        else:
            toks = re.findall(r"(?<![A-Z])(XS|S|M|L|XL|\dXL)(?![A-Z])", txt)
            if "/" in txt and len(toks) == 2:
                found = ["/".join(toks)]
            else:
                found = [t for t in SIZE_ORDER if t in toks]
    if not found:
        m = re.search(r"розмір[іу]?\s+((?:XS|S|M|L|XL|\dXL|[МмSs])(?:\s*/\s*(?:XS|S|M|L|XL|[МмLl]))?)", cap, re.I)
        if m:
            found = [_lat(m.group(1)).replace(" ", "")]
    return found


def price(cap):
    m = re.search(r"(?:Ціна[^\n\d]*|лише\s*)(\d[\d\s]{2,6})\s*(?:грн|₴)?", cap) or re.search(r"(\d[\d ]{2,6})\s*грн", cap)
    if m:
        v = int(re.sub(r"\D", "", m.group(1)))
        if 300 <= v <= 30000:
            return v
    return None


MEAS = re.compile(r"(рукав(?: від [а-яі]+)?|пог|півобхват грудей|напівобхват грудей|напівобхват талії|півобхват талії|по низу|довжина(?: куртки)?|пояс(?: півобхват| піобхват)?|талія|стегна|зріст)\s*[:—–-]?\s*(?:—\s*)?([\d\-–]+(?:\s*см)?(?:\s*\([^)]*\))?)", re.I)


def measurements(cap):
    out = {"jacket": [], "pants": []}
    part = "jacket"
    for line in cap.split("\n"):
        l = clean(line)
        if re.match(r"^штани\b", l, re.I) and len(l) < 40:
            part = "pants"
        for m in MEAS.finditer(l):
            k = m.group(1).lower()
            k = {"пог": "Півобхват грудей", "напівобхват грудей": "Півобхват грудей", "півобхват грудей": "Півобхват грудей",
                 "напівобхват талії": "Півобхват талії", "пояс піобхват": "Пояс, півобхват", "пояс півобхват": "Пояс, півобхват",
                 "пояс": "Пояс, півобхват", "талія": "Талія, півобхват", "стегна": "Стегна, півобхват"}.get(k, k[:1].upper() + k[1:])
            v = m.group(2).strip()
            if not v.endswith("см"):
                v = re.sub(r"\s*\(", " см (", v, 1) if "(" in v else v + " см"
            target = "pants" if (part == "pants" or k.startswith("Пояс") or k.startswith("Стегна") or k.startswith("Талія")) else "jacket"
            if "штан" in cap.lower()[:40] and "куртк" not in cap.lower()[:60]:
                target = "pants"
            out[target].append([k, v])
    return out


def features(cap):
    """Bullet-ish lines from the caption that describe the item (no CTA, no sizes/prices)."""
    out = []
    for line in cap.split("\n")[1:]:
        l = clean(line)
        if len(l) < 8 or DROP.search(l) or re.search(r"розмір|ціна|грн|замір|орієнтуйтесь|рукав|пог\b|довжина|півобхват|пояс|по низу|плечі", l, re.I):
            continue
        out.append(l[0].upper() + l[1:])
    return out


def size_table(cap):
    """Rows like «S: довжина — 66 см | плечі — 41 см | ОГ — 49 см | рукав — 62 см | низ — 51 см»."""
    rows = []
    for line in cap.split("\n"):
        m = re.match(r"^\W*(XS|S|M|L|XL|\dXL)\s*:\s*(.+\|.+)$", line.strip())
        if not m:
            continue
        cells = {}
        for part in m.group(2).split("|"):
            kv = re.match(r"\s*([^—\-:]+?)\s*[—\-:]\s*(\d+)", part)
            if kv:
                k = kv.group(1).strip().lower()
                k = {"ог": "Півобхват грудей", "низ": "Півобхват низу"}.get(k, k[:1].upper() + k[1:])
                cells[k] = kv.group(2)
        rows.append([m.group(1), cells])
    return rows
