# Рескин Section 1 / Mode 2

**Старт:** 2026-12-01  
**Макет:** [VitaVie-portfolio](https://www.figma.com/design/U4CE2QcjArEMLjg9Hu3Idn/VitaVie-portfolio) → Section 1 `44:4614`, Mode 2  
**Статус:** код подключён; `--brand-text` = Main 04 (исправлено 2026-12-01); полный visual QA — в очереди этапа 5/6

## Палитра Mode 2 → роли (Figma Section 1)

| Token | Hex | Роль в макете / на сайте |
|---|---|---|
| Main 00 | `#4FB6D3` | accent — TG·LI кнопки, gif-chip, popup close icon |
| Main 01 | `#F1FAFF` | card — case cards, active sidebar item |
| Main 02 | `#E3F0F5` | soft / link — triad panels, resource links |
| Main 03 | `#BCD9E8` | back — nav chrome, open-group sidebar |
| Main 04 | `#3F859E` | **brand text** — titles, body, case copy, contacts, active bar, popup dialog |
| Main 05 | `#1A2F35` | ink-deep — shadow/overlay tint only (в Landing почти не fill) |
| Gree 00 | `#C2D357` | CTA green (резюме) |
| White | `#FFFFFF` | фон страницы, кнопки «Свернуть» / pills |

CSS: `--main-00…05`, `--green-00`, `--white` + semantic `--brand-text` (= Main 04), `--accent` / `--btn-accent` (= Main 00), `--bg-*`, `--ink-deep` (= Main 05).

### Исправление 2026-12-01 (перепутанные роли)

При рескине Pink→Main ошибочно повесили `--brand-text` на **Main 05** (по аналогии «самый тёмный = текст»). В Section 1 Mode 2 весь бренд-текст и popup = **Main 04**; Main 05 только для теней/оверлея. Стрелки SVG тоже были `#1A2F35` → `#3F859E`.

## image_cases → группы

| Figma variant | Группа `data.js` | Файл |
|---|---|---|
| Fundrising_NKO | fundraising | `public/assets/image_cases/fundraising.webp` |
| Content_and_brands | social | `…/social.webp` |
| AI_systems | ai | `…/ai.webp` |
| Sites | sites | `…/sites.webp` |
| Video_motion | video | `…/video.webp` |

Исходники PNG: `materials/assets-source/image_cases/`. Figma set `57:673`.

## Фоны Section 1

| Слот | Источник Figma | Файл |
|---|---|---|
| Hero / Footer watermark | Hero `44:4617` / Footer `44:4618` (instance component `bg_image` `3:7`); mobile `44:5068` / `44:5069` | `public/assets/hero-bg.webp` + source `materials/assets-source/hero-bg-section1.png` — **composite** flattened export of `bg_image` (Image + 2× Linear white fades), не raw image fill; L–R 100%, hero bottom-anchored, footer top-anchored ~50%; CSS без сдвига |
| About photo | bg_image_02/desktop `44:4625` | `public/assets/about-bg.webp` |

## Сделано в коде

- Токены Pink → Main; классы `btn--accent` / `nav__link--accent`
- `image_cases` на collapsed cards **только desktop** (mobile Figma 17:4013 — без media)
- SVG/favicon без pink fills; стрелки = Main 04
- Hero opacity 0.3 под Section 1
- Hero/Footer watermark: L–R pin + aspect 1:1; hero bottom-anchored (desktop top 582 / mobile 112 @ `max-width:900` only); footer `bottom:0` + `translateY(50%)` (видно верх кадра, как 643/1284 и 195/390)
- `--brand-text` → Main 04; popup overlay tint → Main 05
- Правка 2026-12-01 (post-reskin): footer снова виден; mobile без category thumbs; дубль `<img>` у media убран; `asset()` комментарий про base `/VitaviePortfolio/`
- Правка 2026-12-01 (watermark): `hero-bg.webp` / `hero-bg-section1.png` — свежий fill из `44:4617` (тот же hash у `44:4618`); якоря CSS без изменений
- Правка 2026-12-01 (Main 03 + composite): Main 03 → `#BCD9E8` (Mode 2); `bg_image` `3:7` экспортирован как flattened PNG (все 3 visible fills), не URL одного Image fill

## Осталось

- Полный visual QA desktop 1280 + mobile 375 vs Section 1 (Landing + case open)
- Сверка, что Landing-фреймы в Figma уже на Mode 2 (в файле chrome ещё может быть Pink, Mode 2 — целевая палитра заказчика)
