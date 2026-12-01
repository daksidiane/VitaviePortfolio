# QA — этап 6 (тестирование)

**Старт:** 2026-12-01  
**Сборка:** локальный Vite `http://127.0.0.1:5173/VitaviePortfolio/` (актуальный код) + прод Pages  
**Правило:** один блок за проход; не чинить всё подряд без фиксации бага.

## Узкие места и краевые случаи (приоритет)

| ID | Риск | Почему узкое место | Статус |
|----|------|-------------------|--------|
| T1 | Desktop nav 01↔02 + аватар | Недавняя анимация; sync с высотой; flash / залипание | `pass` (после фикса) |
| T2 | PDF «Скачать резюме» (3 зелёные CTA) | Дубль убирали; `download` + base `/VitaviePortfolio/` | `pass` |
| T3 | Ассеты на Pages (404 / base) | `asset()` + project site; битые img/video | `pass` |
| T4 | Кейсы без gallery vs с media + popup | Пустая media-зона; openPopup early-return; Escape/overlay | `pass` |
| T5 | Mobile / coarse: nav без is-scrolled, аккордеон | `isMobileLayout()`; landscape phone | `pass` |
| T6 | Certificates карусель + INCO как картинка | Wheel-only; INCO webp в превью и popup | `pass` |
| T7 | Scroll-spy / табы nav во время анимации скролла | `navLockUntil` / pin scrolled | `pass` (баг pin=`false` закрыт в T1) |
| T8 | Внешние TG / LinkedIn | `target=_blank`, не глотать click | `pass` |
| T9 | Видео featured → popup autoplay | contain/pillarbox; play affordance | `pass` |
| T10 | Resize desktop↔mobile на лету | Перерисовка open group / popup chrome | `pass` (после фикса) |
| T11 | Large desktop 2560 / 3840 (4K) + popup scale | Контент не «плывёт»; desktop popup `--popup-scale` до ×2 / fit | `pass` (после фикса scroll + popup scale) |
| T12 | Hybrid: мышь + touch | Surface/ноут с тачем: `pointer:fine` + touch; sticky hover, жесты vs click, nav 01↔02 | `pass` |
| T13 | Foldables (iPhone Duo + Android fold) | Cover↔inner resize; короткий landscape; split ~385; mobile chrome | `pass` |
| T14 | Site downscale (короткий / узкий desktop CSS viewport) | Когда высота/ширина < эталона лендинга — пропорциональный даунскейл до безопасного пола; OS scale 150–200% | `pass` (после фикса) |

### T11 — критерии (когда дойдём)

- Viewport: **2560×1440**, затем **3840×2160** (deviceScaleFactor 1, desktop, не mobile); регресс **1920×1080**.
- Колонка контента ограничена (`--content-max` / page pad), не растянута на всю ширину экрана.
- Hero / nav 01–02: читаемые роли/имя, фото и pills не разъезжаются.
- Кейсы (свёрнутые + open): сетка/карточки без огромных пустот и без обрезания.
- Certificates strip и contacts: адекватная ширина, не микротекст и не «капля по центру океана».
- Desktop popup: `--popup-scale = min(2, availW/894, availH/610)`; media stage масштабируется вместе с карточкой; на коротком desktop целиком влезает.
- Скрин + CDP: ширина `.nav`, main content, gap до краёв viewport; размеры `.popup__dialog` / `.popup__main`.

### T14 — критерии (site downscale)

- Сценарии CSS viewport ниже эталона лендинга (напр. **1280×720**, **1366×768**, короткий **1280×640**, эмуляция OS scale **~960×540** @ DPR2 как 1920×1080@200%).
- Сайт (не только popup) пропорционально ужимается до безопасного пола — без горизонтального overflow и без клипа hero/nav/CTA.
- Desktop layout остаётся desktop при width≥901 + fine pointer; mobile chrome только по своему MQ.
- Popup уже fit через `--popup-scale` (T11); T14 — страница целиком.

### T12 — критерии (когда дойдём)

- Эмуляция / устройство: ширина ≥ 901, при этом доступен touch (`maxTouchPoints ≥ 1`) и fine pointer / hover (не чистый phone coarse).
- `isMobileLayout()` ожидаемо **false** (desktop chrome), но touch-жесты на media/popup/certs не ломают click мышью.
- Карточки кейсов: после tap нет залипшего `:hover` / `is-pressed` (sticky hover).
- Popup / thumbs / certs strip: drag пальцем и click мышью оба работают; нет конфликта preventDefault на весь page scroll без нужды.
- Nav 01↔02: скролл колесом и touch-swipe страницы оба переключают состояние; фото/высота согласованы.
- Открытая группа: sidebar click (мышь) и tap не дают двойного срабатывания.

### T13 — критерии (когда дойдём)

**Источник размеров iPhone Duo:** WebKit / Safari 27.1 (2026-10-23). Эмуляция: `mobile:true` + touch; DPR 3 где уместно.

| Поза | W × H (SVH) | Зачем |
|------|-------------|--------|
| Duo outer portrait | **382×580** | самый узкий cover |
| Duo outer landscape | **594×368** | короткий «книжный» landscape |
| Duo inner portrait | **669×867** | почти квадратный tablet-phone |
| Duo inner landscape | **951×585** | широкий inner (таббар сверху как iPad) |
| Duo split (каждый pane) | **385×571** | два окна рядом ≈ cover |
| Android Fold cover (реф.) | **412×960** | Z Fold–класс cover |
| Android Fold inner (реф.) | **984×1092** или **750×832** | почти квадрат / tall inner |

**Поведение**
- Cover → inner (и обратно) на лету: как T10 — open group accordion↔…; popup chrome; video letterbox; **без** desktop sidebar на width≤900 / coarse.
- Outer landscape 594×368: nav/hero/CTA не клипаются по высоте; popup fullscreen usable.
- Inner 669 / 951: всё ещё `isMobileLayout` (narrow или coarse); не «плывёт» как 4K desktop.
- Split 385: аккордеон/кейсы/contacts читаемы, без горизонтального overflow.
- Device Posture / Viewport Segments API — **не блокер** (preview за флагами); достаточно resize + позы выше.

## Протокол

1. Взять первый `todo` / `in_progress`.
2. Воспроизвести на целевом viewport.
3. Зафиксировать: pass / fail + шаги + ожидаемое / факт.
4. Следующий пункт — только после записи результата.

---

## Журнал

### T1 — Desktop nav 01↔02 + аватар

- Viewport: 1280×800, desktop  
- Дата: 2026-12-01

**Ожидание**
- 01: nav 220px, фото видно (scale 1, opacity 1)
- scrollY > 80: за `--nav-state-duration` (0.35s) высота → 128; фото ↑0.5h, alpha→0, scale→0.4; к концу 02 фото не видно; pills TG/LI/резюме
- scroll наверх: обратная траектория
- клик по табу: nav и фото согласованы (без «живой» аватарки на 02)

**Найдено (fail → fix)**
1. Keyframes `nav-photo-leave/enter` зависали (`Animation.startTime = null`, `currentTime = 0`) → фото оставалось visible на 02 или invisible на 01.  
   **Fix:** CSS `transition` на opacity/transform (как у height), без keyframes.
2. `state.navScrolledPin = false` при клике «Обо мне» глушило 01→02: проверка `pin != null` истинна для `false`.  
   **Fix:** флаг `navScrollPinActive`.
3. При `nav.style.transition='none'` (таб) фото должно тоже мгновенно в конец.  
   **Fix:** класс `is-nav-instant`.

**Перепроверка**
- leave mid (~120–400ms): opacity/scale/ty и height двигаются параллельно → к ~600ms: op=0, scale=0.4, h=128, links=flex  
- enter mid → back to op=1, scale=1, h=220  
- tab: сразу op=0, scale=0.4, h=128  
- скрин 02: круглой аватарки в шапке нет  

**Результат:** `pass` (локально после фикса; на Pages ещё не залито)

### T2 — PDF «Скачать резюме»

- Viewport: 1280×800 + проверка URL на Pages  
- Дата: 2026-12-01

**Ожидание**
- Все зелёные CTA ведут на один PDF под base `/VitaviePortfolio/`
- `download="ViktoriaChelly_cv.pdf"`; click не `preventDefault`
- Файл отдаётся 200, `application/pdf`, валидный `%PDF-`
- Nav-кнопка доступна в состоянии 02; hero / about / contacts — на странице

**Проверка**
- В DOM 4 ссылки `data-external="resume"`: nav + hero (`btn--lg`) + about social + contacts (одна разметка `renderSocialRow`)
- Все `href=/VitaviePortfolio/assets/ViktoriaChelly_cv.pdf`, `download` ок
- В 01 `.nav__links` `display:none` → nav-CTA не кликабельна (ок); в 02 — видна
- Click path: `defaultPrevented=false` для resume
- Fetch local: 200, 763841 B, `%PDF-`, `application/pdf`
- Fetch Pages: 200, 763841 B, `%PDF-`, `application/pdf`

**Заметка (не fail):** в a11y-дереве social-кнопка читается как «Скачать резюме Резюме» (full+short spans); визуально short скрыт CSS на desktop.

**Результат:** `pass`

### T3 — Ассеты / base на Pages

- URL: `https://daksidiane.github.io/VitaviePortfolio/`  
- Дата: 2026-12-01

**Ожидание**
- Все media URL под `/VitaviePortfolio/…` (не `/assets/…` с корня github.io)
- Нет 404 по img/video/pdf/webp из `data.js` / DOM
- Критичные: profile, hero/about bg, image_cases, certs, resume PDF

**Проверка**
- DOM/perf на проде: 43 URL origin, **0 broken**, все с project base
- Критичный список (10 шт.): все 200 (webp/pdf)
- Инвентарь `asset('/assets/…')` из `data.js`+`main.js`: **64/64 ok** на Pages
- Контроль: `https://daksidiane.github.io/assets/profile.webp` → **404** (base обязателен)

**Результат:** `pass`

### T4 — Кейсы с/без gallery + popup

- Viewport: 1280×800 desktop, local Vite  
- Дата: 2026-12-01

**Ожидание**
- Кейс без `gallery`: триада + ссылки, **нет** `[data-open-popup]`, popup не открывается
- Кейс с gallery: featured/thumbs кликабельны; popup показывает media; Escape / overlay / close закрывают
- next/prev/thumb navigate по галерее; video-featured открывает `<video>`

**Проверка**
- `planeta` (пусто): openPopupBtns=0, triad+ссылка есть, popup не открыть
- `social-fund`: 5 hit-зон (featured+4 thumbs); popup bg = featured.webp; next→01, prev→featured, goto3→03
- Escape / overlay / close → popup закрыт
- `sites` (for-future/flkn/tilda): все без gallery, 0 popup hits
- `reels` video: popup с `<video>` src featured.mp4, playing, readyState 4

**Результат:** `pass`

### T5 — Mobile / coarse: nav без is-scrolled, аккордеон

- Viewport: 375×812 portrait; 844×390 landscape; 932×430 wide+coarse  
- Дата: 2026-12-01  
- Сборка: local Vite + `Emulation.setDeviceMetricsOverride(mobile:true)` + touch emulation

**Ожидание**
- `isMobileLayout()` true при `max-width:900` **или** `(hover:none) and (pointer:coarse)`
- Nav: при scrollY>80 **нет** `is-scrolled` (pad 64, фото opacity 1, без схлопывания 01→02)
- Открытая группа: аккордеон (`.case-open__accordion`), **не** desktop sidebar
- Toggle кейсов expand/collapse; материалы/popup из expanded
- Landscape phone (в т.ч. width>900 + coarse): остаётся mobile chrome; popup fullscreen, не desktop 894×610
- Collapsed cards: category media `display:none` на mobile

**Проверка**
- 375×812: mq narrow+coarse+hoverNone → mobileLayout; scrollY 400/900 → `is-scrolled=false`, padTop=64, photoOp=1, navH≈238
- Fundraising open: accordion 4 кейса, sidebar=0; default `planeta` expanded; toggle `social-fund` / collapse `planeta` ок
- `social-fund` expanded: triad+materials, 5×`[data-open-popup]`; popup 375×812 fullscreen, featured.webp; close ✕ ок
- Collapsed sibling cards: `.case-card__media` → `display:none`
- 844×390: mobileLayout; nav без is-scrolled; accordion; popup 844×390 fullscreen (не 894×610)
- 932×430: **narrow=false**, coarse+hoverNone → mobileLayout **true**; nav pad 64 / photo 1 / links none; accordion; popup 932×430 fullscreen, `approx894x610=false`

**Результат:** `pass`

### T6 — Certificates карусель + INCO как картинка

- Viewport: 1280×800 desktop, local Vite  
- Дата: 2026-12-01

**Ожидание**
- 7 слайдов; marquee влево; hover → пауза
- Mouse: **wheel-only** (горизонталь), page Y не едет; pointer-drag мышью no-op
- Бесшовный loop (`emptyRight≈0`); click → popup со всеми сертификатами
- INCO: webp и в карусели, и в popup (как остальные); PDF в UI не открываем

**Проверка**
- Inventory: 7 unique / copies 3 / total DOM items 21; все webp 200
- Marquee двигается; `:hover` → `is-paused`, x стабилен
- Wheel +120 → stripΔ≈+119, pageΔ=0; wheel −180 → stripΔ≈−179
- Mouse drag delta = 0; seam emptyRight = 0
- Click cert0 → popup 7 thumbs; goto/inco5 → `cert-09-inco-linkedin.webp` в media
- Решение: ссылку «Открыть PDF» не делаем; `pdf` убран из `data.js`; файл `.pdf` может лежать в assets без ссылки из DOM

**Результат:** `pass`

### T8 — Внешние Telegram / LinkedIn

- Viewport: 1280×800 desktop, local Vite  
- Дата: 2026-12-01

**Ожидание**
- Все TG / LI: корректный `href`, `target=_blank`, `rel` с `noopener`
- Click не `preventDefault` (handler пропускает `telegram` / `linkedin`)
- Зоны: nav (состояние 02), about, contacts

**Проверка**
- 6 ссылок: 3× Telegram + 3× LinkedIn (nav / about / contacts)
- href: `https://t.me/Victoria_Danilko_Chelly` и `https://www.linkedin.com/in/viktoria-danilko-chelly/`
- Все `target=_blank`, `rel=noopener noreferrer`
- Click path: `defaultPrevented=false` на всех 6 + после bubble app-handler
- Nav 02 (scrollY>80): `.nav__links` `display:flex`, TG/LI видимы (~99×35 / 93×35)

**Результат:** `pass`

### T9 — Видео featured → popup autoplay

- Viewport: 1280×800 desktop + 375×812 mobile  
- Дата: 2026-12-01

**Ожидание**
- Featured video: play-аффорданс, `object-fit: contain`; vertical/square → чёрные уши (`is-letterbox`); wide → без ушей
- Click featured → popup `<video>`, autoplay, `contain`
- Desktop popup: pillarbox для non-wide; wide без ушей; native controls
- Mobile popup: **без** ушей; controls скрыты на play

**Проверка**
- `reels` (720×1280, aspect 0.56): featured play+contain+`is-letterbox`; popup playing, contain, `is-video-letterbox`, controls=true
- `b2b` (1280×720, aspect 1.78): featured `is-letterbox=false`; popup playing, letterbox=false, mediaBg transparent
- Mobile `reels`: featured letterbox остаётся; popup fullscreen, playing, letterbox=false, controls=false на play, `is-video-playing`
- Probe: reels/flav vertical; ai-shorts square; b2b/ai-ops wide

**Результат:** `pass`

### T10 — Resize desktop↔mobile на лету

- Viewport: 1280×800 ↔ 375×812 (local Vite + device metrics)  
- Дата: 2026-12-01

**Ожидание**
- Открытая группа: desktop sidebar ↔ mobile accordion без потери open/active
- Открытый popup: modal 894×610 ↔ fullscreen; close icon sync
- Video popup: letterbox/controls под текущий layout после смены breakpoint

**Найдено (fail → fix)**
1. При resize video popup уши/controls обновлялись только после next/prev (`paintPopupMedia`), не на лету.  
   **Fix:** `syncPopupVideoLayout()` / `syncPopupVideoChrome()` на **каждый** `resize` при открытом popup (letterbox смотрит на `isNarrowViewport` 900px, не только flip `isMobileLayout`).

**Перепроверка**
- Fundraising open + social-fund: 1280 sidebar → 375 accordion (social expanded) → 1280 sidebar active social-fund
- Image popup: 894×610 / `popup-close.svg` → fullscreen / `popup-close-x.svg` → обратно 894×610 / desktop close
- Reels **тот же** src без next: mobile letterbox=false → desktop letterbox+black bg+controls на лету → обратно mobile без ушей

**Результат:** `pass` (локально после фикса)

### T11 — Large desktop 2560 / 3840 (4K)

- Viewport: **2560×1440**, затем **3840×2160** (deviceScaleFactor 1, desktop)  
- Дата: 2026-12-01

**Ожидание**
- Колонка `--content-max: 1120px` + `--page-pad: 80px`, не на всю ширину
- Nav 01↔02, hero, open case, certs, contacts читаемы; без horizontal overflow; certs без дыры у шва

**Найдено (fail → fix)**
1. Boolean `ticking` в scroll-rAF мог залипнуть → nav 01↔02 переставал обновляться (заметно на 4K/частых scroll).  
   **Fix:** scroll handler синхронный (без coalesce-flag).
2. Pin от `scrollToSection` + wheel cancel оставлял nav 02.  
   **Fix:** `clearNavScrollPin()` + сброс `navLockUntil` на wheel; stale pin чистится в `updateNavScrollState`.

**Проверка**
- 2560: content/hero/open card **1120**; gaps ~713/728 (scrollbar); nav01 h220 photo 274 op1 → nav02 pills+tg; certs copies **3**, emptyRight **0**; contacts info 32px / btn 58; overflowX false
- 3840: content **1120**; gaps ~1353/1368; nav 01↔02 ok (после settle h220/photo274); certs copies **4** (28 items), emptyRight **0**; contacts ок; overflowX false

**Результат:** `pass` (локально после фикса)

### T11 follow-up — desktop popup scale (до ×2)

- Дата: 2026-12-01  
- Проблема: на 1920×1080@100% modal оставался Figma **894×610** — маловат относительно экрана.

**Решение**
- CSS `--popup-scale: min(2, (100vw−32px)/894px, (100vh−32px)/610px)` на `.popup`
- Все desktop-размеры dialog/main/thumbs/nav/pad × scale; mobile MQ сбрасывает scale=1 (fullscreen)
- Короче эталона → scale&lt;1, карточка целиком влезает (без inner scroll)

**OS scale / короткий desktop (ответы)**
1. Системный скейл 200% уменьшает CSS viewport (типично ~½) → тот же fit даунскейлит попап; layout в CSS px, DPR только для резкости растра.
2. Горизонтальный desktop ниже 610 CSS px по высоте: scale = availH/610 (&lt;1), dialog/main пропорционально меньше, всё на экране.

**CDP**
- 1920×1080: scale **1.718** → dialog **1536×1048**, main **1335×751**
- 1280×640: scale **0.997** → **891×608**, fits
- 3840×2160: scale **2.000** (cap) → **1788×1220**, main **1554×874**
- ~960×540 @ DPR2 (как 1920@200%): scale **0.833** → **745×508**, fits, desktop MQ

**Результат:** `pass` (popup scale); site-wide downscale → **T14**

### T12 — Hybrid: мышь + touch

- Viewport: 1280×800 desktop, **fine pointer + hover** (не phone coarse)  
- Дата: 2026-12-01  
- Метод: синтетические `PointerEvent` с `pointerType: touch|mouse` (см. заметку)

**Ожидание**
- `isMobileLayout() === false` при width≥901 и fine/hover
- Desktop chrome (sidebar); touch-жесты на certs/popup не ломают mouse click
- После tap нет sticky `:hover` / `is-pressed`
- Certs: mouse wheel-only; touch/pen drag ок; click → popup
- Nav 01↔02 от scroll (колесо / «палец» как scrollY)
- Sidebar mouse + touch без закрытия группы

**Заметка эмуляции:** `Emulation.setTouchEmulationEnabled` в Chromium ставит `pointer:coarse` + `hover:none` → `isMobileLayout=true` даже @1280 (это не Surface). Для T12 — fine MQ + synthetic touch pointers.

**Проверка**
- MQ: fine+hover, mobileLayout=false
- Tap open fundraising → sidebar (не accordion); `:hover`/`is-pressed` false
- Mouse → social-fund; touch → planeta; группа остаётся open + sidebar
- ScrollY 250/280 → `is-scrolled` + pills; назад наверх сбрасывается
- Certs: wheel Δ≈+109; mouse drag Δ=0; touch drag moves; click cert → popup; thumb goto3 ok
- Popup strip touch drag `scrollLeft` Δ≈376; page wheel не залочен глобально

**Результат:** `pass`

### T13 — Foldables (iPhone Duo + Android fold)

- Дата: 2026-12-01  
- Эмуляция: `mobile:true` + touch (coarse); DPR 3 (Duo) / 2.625 (Fold)  
- Сценарий: open `fundraising` → expand `social-fund` → popup; cover↔inner на лету

**Ожидание**
- Все позы: mobileLayout / accordion, не desktop sidebar; popup fullscreen (не 894×610)
- Cover→inner / inner→cover: open group + expanded case + popup сохраняются
- Outer landscape 594×368: nav/hero читаемы, overflowX нет, popup usable
- Split 385: тексты/contacts читаемы
- Inner width>900 (951 / 984) + coarse: всё ещё mobile chrome

**CDP**

| Поза | W×H | mobile | chrome | popup | overflowX | open state |
|------|-----|--------|--------|-------|-----------|------------|
| Duo outer portrait | 382×580 | true | accordion | 382×580 full | false | ok |
| Cover→inner | 669×867 | true | accordion | 669×867 full | false | social+popup keep |
| Duo outer landscape | 594×368 | true | accordion | full; close+strip in view | false | navH238 fits |
| Duo inner landscape | 951×585 | true (coarse) | accordion, no sidebar | full | false | ok |
| Duo split pane | 385×571 | true | accordion | — | false | titles/phone/email ok |
| Fold cover | 412×960 | true | accordion | full | false | ok |
| Fold inner | 984×1092 | true (coarse) | accordion, no sidebar | full | false | keep |
| Fold refold cover | 412×960 | true | accordion | full | false | keep |
| Fold inner alt | 750×832 | true | accordion | full | false | ok |

**Результат:** `pass`

### T14 — Site downscale (короткий / узкий desktop)

- Дата: 2026-12-01  
- Эталон: **1280×800** (визуал-QA); пол **0.75**; только downscale (не upscale)

**Ожидание**
- `--site-scale = max(0.75, min(1, 100vw/1280, 100vh/800))` на desktop; mobile MQ → 1
- `.page { zoom: var(--site-scale) }`; popup вне `.page` — свой scale
- Нет horizontal overflow; desktop chrome при width≥901 + fine; nav/CTA не клипаются

**Найдено (fail → fix)**
1. @960×540 (OS 200% sim) layout **сжимал** колонку (content≈397, triad≈124), а не сохранял пропорции 1120.  
   **Fix:** desktop `--site-scale` + `zoom` на `.page` (пол 0.75).

**CDP**

| Viewport | zoom | cases / content | chrome | overflowX |
|----------|------|-----------------|--------|-----------|
| 1280×800 | 1.00 | 1105 / 717 | desktop sidebar | ~0 (шум ≤2px) |
| 1280×720 | 0.90 | 1120 / 732 | desktop | false |
| 1280×640 | 0.80 | 1120 / 732 | desktop | false |
| 1366×768 | 0.96 | 1120 / 732 | desktop | false |
| 960×540 @DPR2 | **0.75** | 1100 / **712** (было ~397) | desktop sidebar | false |
| 1920×1080 | 1.00 | 1120 | desktop | false |
| 375 mobile | **1.00** | accordion | mobile | ≈0 |

Popup @960: dialog **745×508** (свой scale≈0.83), `popup zoom=1` — независимо от page 0.75.

**Результат:** `pass` (после фикса)
