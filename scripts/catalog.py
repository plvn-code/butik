"""Catalogue settings for BUTIK — everything else is parsed from the @butikshopstyle captions by parse.py.

build.py takes every carousel/photo post since SINCE that has priced articles:
  · a post with one article        → that product's own photos
  · a post with several articles   → a look («образ»); its most expensive article (usually the coat / fur)
                                      gets the look photos as its product photos
  · «Светр №N | Фото K» edits       → each article gets photo K
Reels only contribute facts (latest price, colours, sizes) — their covers are not used.

Here we only fix what the captions can't say cleanly: names, categories, photos to drop (text cards),
covers, posts to skip. Nothing is invented: no price in the caption → the article is not in the catalogue.
"""

SINCE = (2026, 8, 25)

# posts we never use: logo replicas (CC hats), sale boards with prices drawn on the photos, collages
SKIP_POSTS = {
    "DgGXB9Zjpdf", "DgDlcFfiAyv",  # hats with a CC logo
    "DgRspIBCB1F", "DgFmniQiGW_", "DgCyl2-Done", "DgCx0iIjtWe", "DgCUueBDlBR", "DgBg0bCCN20", "Dft0Da4Dg3R",  # sale boards
    "DfmvHU4jt4p",  # «shopping day» flat-lay boards with prices
    "Df181YfDn17",  # leggings notebook cards (text on every frame)
}

# articles never listed: brand-name replicas
SKIP_ART = {"52 08680"}  # «Світшот Dior»

# carousel frames to drop (title cards, collages, text overlays)
SKIP_IMG = {
    "DgKmv_iiIhM": [0],
    "DgKH6aGDkOw": [0],
    "DfuaIIqCBoU": [0],
    "Df7P4pLjvsA": [5],
    "Df6vKdXDsMN": [0, 1, 2, 3, 4, 5, 6, 7],
    "Df1rtQkjvEl": [12],
    "DfzsZUpiJwZ": [0],
    "Dfe7x5JDj10": [0],
    "Dd6MimxDhNX": [0],
    "Dc3FkVEDnmN": [0],
}

# first frame for the card / look cover (carousel index)
COVER = {
    "DfJsG8Pjvi1": 2,
    "DfHWghzDlE5": 2,
    "De9JyWkjth6": 1,
    "DfzsZUpiJwZ": 1,
    "DeZTHjLDqaK": 1,
    "Dc24vkvDjFU": 1,
}

# article → product name (captions often say just «Шуба», «Сумка»); brand words are not used
NAMES = {
    "53 09108": "Коротка шуба з коміром",
    "59 08488": "Шкіряна сумка з клапаном",
    "59 09102": "Шкіряна сумка висока",
    "53 09400": "Кашемірові штани з кантом",
    "53 08691": "Штани з щільного трикотажу",
    "55 08720": "Хутряна пов’язка",
    "52 08896": "Костюм: спідниця та жакет",
    "53 08443": "Об’ємний шарф-хустка",
    "53 09002": "Штани-аладіни",
    "52 09140": "Глянцева червона куртка",
    "55 03671": "Хутряна жилетка-шубка",
    "53 09388": "Подовжена шуба з коміром",
    "53 08721": "Хутряний шарф",
    "55 06440": "Сукня-поло",
    "59 08989": "Лаковий шопер",
    "59 08829": "Компактна сумка",
    "55 06842": "Пряме пальто з поясом",
    "52 08662": "Об’ємна стьобана куртка",
    "52 08979": "Куртка з високим коміром",
    "52 08661": "Молочний пуховик",
    "52 08294": "Куртка кольору охри",
    "52 06688": "Джинсова куртка",
    "52 08614": "Чорна куртка",
    "52 04936": "Куртка металік",
    "55 07363": "Чорний жакет",
    "55 08727": "Коричневий жакет",
    "55 08866": "Фактурний жакет",
    "55 07354": "Сірий жакет",
    "55 07696": "Жакет кольору кемел",
    "55 08686": "Червоне пальто",
    "55 06837": "Бежеве пальто з поясом",
    "55 09191": "Чорне пальто максі",
    "55 08901": "Чорний тренч",
    "55 08999": "Світлий тренч",
    "52 08636": "Ангоровий светр вільного крою",
    "52 06459": "Базовий светр",
    "52 08675": "Светр із вишивкою",
    "52 07299": "Темно-синій світшот",
    "52 07845": "Світшот на кожен день",
    "510 07762": "Блакитна сорочка оверсайз",
    "510 07889": "Рожева сорочка",
    "510 07732": "Сорочка із зав’язками",
    "52 08587": "Трикотажний костюм із коміром поло",
    "52 07891": "Костюм із воланом",
    "55 09032": "Шифонова мінісукня",
    "53 06319": "Фактурна шуба",
    "53 08659": "Коротка бежева шуба",
    "53 09107": "Пухнаста коротка шуба",
    "55 07720": "Оливкове пальто оверсайз",
    "55 09096": "Вільне пальто оверсайз",
    "55 07353": "Сіре пальто оверсайз",
    "52 06642": "Джинсовий бомбер",
    "52 08703": "Светр з ангори з коротким рукавом",
    "59 09013": "Шкіряна сумка із затяжкою",
    "52 09363": "Дублянка",
    "55 08648": "Приталений жакет-пальто",
}

# reels whose cover frame shows one product clearly → that product's photo
REEL_PRODUCT = {
    "DgSkQZXIFCD": "53 09389", "DgPVaPEIEKP": "52 09354", "DgACV28ON8V": "53 09388", "DfMyRgPucZ4": "52 08923",
    "DfHHvFVOWVl": "52 08915", "DfExbnCuea4": "52 08660", "De_4LWTORW-": "52 08558", "De_qUUDO_Os": "53 06319",
    "DerGfxyuikF": "55 06440", "DetfQZbOB6p": "59 08829", "DfuPwYmuKFN": "52 09140", "Df7RBQxO21y": "52 07940",
    "DfhHHeYuh8i": "55 03671", "De4eAjkurM2": "59 08989", "DetZSrzOV25": "52 08587", "DfT3J5oTKNX": "55 08720",
    "Df109CYuDsR": "55 06662", "DfuQNQ6Osat": "52 09363", "DfuQK07uSnH": "55 02293", "DfuQL_2ur8N": "53 09143",
    "Df1z_AGucvO": "55 08913", "DfZr2voOGmK": "55 09145", "DfmOCjiO8kV": "55 09191", "DfZmPJzOkTF": "55 08690",
    "DgPMNXeIz5A": "52 09364", "DgKL--loF5M": "52 09088", "DgPLZB9Ihpw": "510 08744",
}

# reels with a flat-lay board of the whole outfit (white background) → a look with that one frame
REEL_LOOKS = {"DgPOTnOorbf", "DgPQuIAoyrl", "Df108FwOcm5", "DfCJBO4uly-", "DfCF0wbuu4L", "Deq6KHiOpSX",
              "Deyv0f5uJ3N", "DewX7ErOL3t", "DewUpWUuZEH", "DewR5R8uyWd"}

# reel covers of the shops (BUTIK lettering) → editorial images
# hero + editorial frames (1440×1920)
HERO = ["DfMk9brDu2X_0", "DfzqCtaiHnS_0", "DfjXX1DDjG9_0",
        "De1Zt2zjrId_0", "DebYX_bDni7_0", "DeG-bpBjram_0",
        "DeWoOyaDkYa_1", "DeWrnyAjh2U_1", "DeU6bMCDqeV_1"]
EDITORIAL = ["DfkFu_1Dpof_3", "Df7P4pLjvsA_1", "De_W4NTjmbT_0", "DfJqaqrDvEY_2", "DfJsG8Pjvi1_0", "De1Zt2zjrId_2",
             "DeWrnyAjh2U_2", "DeWp8LtDpXz_2", "DeWoOyaDkYa_2", "DeWnC_JDtIQ_3", "DeWlChJDpjb_1", "DeV-XwtDni4_2",
             "DeU6bMCDqeV_3", "DeUjddBjnzj_3", "DeROTrHDoM6_2", "DfzsZUpiJwZ_4", "DfJqaqrDvEY_0"]

STORE_SHOTS = ["DgSk0pNoDrC_0", "DgFDmGoomdd_0", "DfWsINlObDa_0", "DeylzaIuzRL_0", "DfCKuDzuDae_0", "DgSjI4Kois2_0"]

# article → category, when the name keyword is not enough
CATS = {}

# look titles (else the first caption line, trimmed)
LOOK_TITLES = {
    "Deq9Mw6Dh0g": "Елегантність, що не залежить від трендів",
    "Dd6PBtnjktD": "Светри-поло й теплий трикотаж",
    "DczDai6jjZi": "Світшоти на кожен день",
    "Df7P4pLjvsA": "Сіре пальто оверсайз і капелюшок із вуаллю",
    "DgKPE6eiE0J": "Дублянка-бомбер і червоний акцент",
    "DgJDIHbiARm": "Дві сторони однієї дублянки",
    "DfkFu_1Dpof": "Good girls wear black",
}
