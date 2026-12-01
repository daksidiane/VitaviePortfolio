# Визуальная приёмка VitaVie → Figma

**Статус:** в работе  
**Обновлено:** 2026-12-01 (Main 03 `#BCD9E8`; hero `bg_image` composite; ранее: `--brand-text` Main 04; чеклист D/M ждёт re-QA vs Section 1)  
**Агент:** skill `.cursor/skills/vitavie-visual-qa`  
**Сборка:** `site/` → http://127.0.0.1:5173/  
**Эталон:** [VitaVie-portfolio](https://www.figma.com/design/U4CE2QcjArEMLjg9Hu3Idn/VitaVie-portfolio) → **Section 1 / Mode 2** (`44:4614`)  
**Поведение:** `materials/макет-компоненты.md`  
**Палитра:** `materials/рескин-section1.md` — brand text = **Main 04 `#3F859E`**, не Main 05; Main 03 / nav back = **`#BCD9E8`** (было `#CBE0EA`)

Правило: **один пункт за раз**. Desktop полностью, потом mobile. Адаптив «на все ширины» — позже.

### Цвета Mode 2 (заметка 2026-12-01)

После Pink→Main рескина текст сайта был слишком тёмный (`#1A2F35` / Main 05). В Figma Section 1 titles / about / cases / contacts / popup / active bar = **Main 04 `#3F859E`**. Карточки = Main 01, soft = Main 02, nav/sidebar = Main 03, TG·LI = Main 00, резюме = Gree 00. Hex в `:root` были верные; перепутана **семантическая** привязка `--brand-text`.

Легенда статуса: `todo` · `in_progress` · `pass` · `fail-blocked`

---

## Проход A — Desktop (1280)

| ID | Экран / состояние | Figma nodeId | Статус | Заметки |
|---|---|---|---|---|
| D1 | Nav 01 + hero (верх лендинга) | `2:2` / `3:1398` | pass | Розовый = 220px (не до низа фото); indicator; фото −137 на белом |
| D2 | About | `2:2` / `13:3054` | pass | h=347, gap 144, bg 577, кнопки 28px; убран лишний padding/gap |
| D3 | Cases — карточки default/select | `2:2` / `6:1556` | pass | 324×446, shadow default, hover lift; title 32 / desc 24 |
| D4 | Cases — case_card open | `9:1915` / `12:2431` | pass | +дожим: active без перегородки; 1-й пункт flush; featured video; thumbs 4.5 scroll |
| D5 | Nav 02 после скролла | `5:1470` | pass | h=128, роль•имя 16px, links, фото 110/−55 |
| D6 | Pop-up / media viewer | `12:2798` | pass | Overlay rgba(53,26,26,.6); modal 894×610 Pink04; white close/nav; thumbs 119 + white ring |
| D7 | Certificates + Contacts + низ | `2:2` / `9:1880` / `9:1854` | pass | Full-bleed certs, contacts 32px, smooth scroll ease-out; см. журнал |

### Журнал Desktop

### [D1] Nav 01 + hero — PASS (после reopen)
**Эталон:** `3:1398` (+ Introduction `6:1506`, button `13:3068`)  
**Сборка:** 1280×900, scrollY=0, nav state 01  
**Ложный pass ранее:** метрики DOM без чтения скрина — indicator был в DOM, но белый на толстой белой линии; полка клипилась `overflow:clip` на `.page` (плоский срез фото).  
**OK (pixel QA):** indicator 71×5 под «Обо мне» (белая полоса y59–63), на соседних табах только тонкая линия ~2px; полка U — по бокам фото на y280/350 цвет `#EACBCB`, в центре кожа фото.  
**Правки:** `.page` overflow visible + `.page__paint` для клипа watermark; линия меню 2px; indicator z-index 6 / 5px; `.nav__shelf`  
**Skill:** добавлен блок «Обязательная визуальная сверка» — запрет pass без видимых indicator и U-полки на скрине.  
**Коррекция высоты розового:** по пикселям Figma `3:1398` розовый обрывается на **y=220** (низ навбара); ниже по бокам белый; круг фото свисает до y=357. Убрана ошибочная `.nav__shelf` на 137px.  
**Следующий:** D2 About

### [D2] About — PASS
**Эталон:** `13:3054` + title `6:1508` (56px)  
**Сборка:** 1280, scroll к #about (nav state 02 ожидаем — детально в D5)  
**OK:** блок 347×≈1120; bg 577; текст 24px gap 144; left start / right end; кнопки Telegram/резюме/LinkedIn 28px py12 px24 gap16 поверх фото; title 56/97  
**FAIL→fix:** gap 24 и padding 16/48 раздували блок; bg `min(577,52%)`  
**Правки:** `site/src/style.css` (.about*)  
**Следующий:** D3 Cases default

### [D3] Cases default/select — PASS (правка 2026-11-29)
**Эталон:** `6:1556` + header `6:1558` + `materials/макет-компоненты.md`  
**Сборка:** 1280, секция Кейсы, карточки свёрнуты  
**OK:** h=324, media 446×324, gap 48, radius 32, bg #fff2f2; **default без тени** (плоская); select/hover: translateY(-6) + лёгкая тень `0 4px 2px / 25%`; title 32 / desc 24, «Подробнее» 24px white pill, gap 16  
**FAIL→fix:** ошибочно повесили тень на default — убрана; тень только у select  
**Правки:** `site/src/style.css` (.case-card*)  
**Следующий:** D4 Cases open

### [D4] Cases — case_card open — PASS
**Эталон:** `12:2431` (Property 1=open) + landing `9:1915`  
**Сборка:** 1280×900, группа «Фандрайзинг…» open, кейс B2B  
**OK:** сайдбар 356 / pink-back flush к radius; active item `#fff1f1` + индикатор 3px; контент gap 16; title 24/600; триада 3× равные `minmax(0,1fr)`, h=264, radius 24, `#f5e4e4`; materials label; featured 392; thumbs **151** (не квадрат), gap 8; resource-link 87; footer hint + «Свернуть» 173; open shadow; клик thumb → popup; «Свернуть» закрывает  
**FAIL→fix:** сайдбар был inset padding’ом карточки; триада колонки неравные (`1fr`→`minmax(0,1fr)`), h 290→264; thumbs были square aspect-ratio 1 → 151×~173  
**Правки:** `site/src/style.css` (.case-card.is-open, .case-open*, .triad*, .materials__thumb*)  
**Следующий:** D5 Nav 02

### [D4] follow-up — PASS (2026-11-29)
**Запрос:** (1) перегородка под активной плашкой (2) первый кейс — без куска фона сверху (3) Featured video inline (4) >5 медиа → 4.5 + drag (5) D7: плавный page-scroll  
**OK:** divider = inset у следующего пункта, у `.is-active` снят; 1-й active `padding-top:32` + radius 32 flush к верху сайдбара; `featured:'video'` → `<video controls>` stub; `ai-shorts` materials:7 → `.materials__thumbs--scroll` (~4.45 видно) + pointer drag; D7 в таблице чеклиста помечен  
**Правки:** `style.css`, `main.js`, `data.js`, `public/assets/featured-stub.mp4`, `qa-визуал.md`  
**Следующий:** D5

### [D5] Nav 02 после скролла — PASS
**Эталон:** `5:1470` Landing/Desktop/scroll down  
**Сборка:** 1280×900, scrollY>80 → `.nav.is-scrolled`  
**OK:** nav h=128 + shadow; header 64; роль «Контент менеджер • Виктория Шелли» 16px; имя справа скрыто; Ru/Fr скрыт; links Telegram / резюме / LinkedIn (35h, pink/green/pink); фото 110×110, overhang −55; indicator на табе; скролл-листенер переключает 01→02  
**FAIL→fix:** нет (геометрия совпала с макетом в пределах scrollbar ~15px)  
**Правки:** —  
**Следующий:** D6 Pop-up

### [D6] Pop-up / media viewer — PASS
**Эталон:** `12:2798` Pop-up/Desktop  
**Сборка:** 1280×900; кейс «Короткие AI-ролики» → клик Material thumb (не featured video)  
**OK (pixel + CDP):** overlay `rgba(53,26,26,0.6)`; modal 894×610 `#ac5a5a` r16 shadow `0 4px 14px /25%`; main 777×437 `#d9d9d9` r16; close 24 white X; prev/next 64 white chevrons; divider gradient; thumbs 119² gap16 `#d9d9d9` r16; active white ring 7 + shadow; strip overflow; next/prev/goto/overlay-close работают  
**FAIL→fix:** был светлый `#fff2f2` dialog, круглые белые кнопки, розовая обводка thumbs, main белый — приведено к макету  
**Правки:** `site/src/style.css` (.popup*), `site/src/main.js` (SVG icons, rebuild strip), `public/assets/popup-{close,prev,next}.svg`  
**Follow-up (высота):** на коротком viewport `height: min(610px, 100vh-32px)` + `flex:1` у strip давали почти full-screen. Исправлено: `height:610px; max-height:min(610px,90vh)`; strip `flex:0 0 auto`; main `max-height:min(437px, calc(90vh - 173px))`. CDP 1280×900 → **894×610**, gap ≈145; 1280×640 → 576 (90vh), не 100%.  
**Follow-up (thumb→popup, 2026-11-29):** у `ai-shorts` (materials>5 → `.materials__thumbs--scroll`) `setPointerCapture` на track переназначал `click` target на track → делегированный `[data-open-popup]` не находился, popup не открывался. Остальные кейсы без scroll-track были OK. Fix: в `bindThumbsDrag` помнить thumb с pointerdown и открывать popup, если capture «съел» target. Featured video по-прежнему inline.  
**Follow-up (popup strip scroll, 2026-11-29):** у длинной галереи (`ai-shorts`, 8) в popup не было drag-scroll — только CSS `overflow-x` без bind. Fix: `.popup__strip--scroll` (~4.5 thumbs) + общий `bindThumbsDrag` для strip; wheel на всём overlay → `scrollLeft` strip + `preventDefault` (страница не едет); на карточке wheel→horizontal только над `.materials__thumbs--scroll`. Короткие галереи (≤5) без `--scroll` / без drag.  
**Следующий:** D7 Certificates + Contacts + smooth scroll

### [D7] Certificates + Contacts + низ — PASS
**Эталон:** Landing/Desktop `2:2` низ; Certificate List `9:1880`; Certificates header `9:1885`; Contacts header `9:1854`; Contact Information `9:1896`; Contact Actions `9:1888`; Footer Background `12:2630`  
**Сборка:** 1280×900; scroll к #certificates / #contacts; nav click → page-scroll  
**OK (pixel + CDP):** titles 56/600 `#ac5a5a`; certs full-bleed (left 0, peek по краям), items **446×373** gap 16 radius 32 gray; marquee 40s + **pause on hover**; contacts info 32px / lh 1.2 / h≈77 (Figma 76); phone + email; CTAs Telegram 165×58 / резюме 267×58 + shadow / LinkedIn 154×58 (Figma 166/268/154×57); footer watermark; page pad-bottom 64; cert click → popup  
**OK (motion):** nav click = instant jump + settle ~48px с **easeOutExpo** (dy 19→10→4→…→0); titleTop=140 под nav 128; учтены collapse nav 01→02, reveal translateY, overflow-anchor  
**FAIL→fix:** карусель была inset в `--page-pad` (не full-bleed); contacts lh 1.4 (h 90); page-scroll дёрганый (native smooth + mid-transition nav + scroll anchoring)  
**Правки:** `site/src/style.css` (.certs full-bleed, .contacts-block__info, .btn--green shadow, html overflow-anchor), `site/src/main.js` (animateScrollY / scrollToSection)  
**Follow-up (certs UX + soft strip scroll, 2026-11-29):** select/hover сертификата как у case-card (`translateY(-6px)` + `box-shadow: 0 4px 2px`); padding у `.certs` чтобы тень снизу не клипалась; CSS-marquee → JS scroll-loop + drag/wheel; общий `createSoftScroller` (ease-out rAF) для certs, popup overlay wheel и materials thumbs; пауза marquee на hover/drag/wheel.  
**Follow-up (certs infinite loop, 2026-11-29):** упирался в начало/конец: (1) период брался как `scrollWidth/2`, при flex `gap` это не шаг копии → шов; (2) wrap в `[0, half)` держал scroll у native min и при широком viewport `half > maxScrollLeft`; (3) `touch-action: pan-x` пускал native overflow без wrap. Fix: 3 копии, период = `offsetLeft` первой кнопки 2-й копии, scroll в средней зоне `[p, 2p)`, `touch-action: none` + normalize на `scroll`.  
**Follow-up (footer watermark + page-scroll, 2026-11-29):** низ картинки `12:2630` уезжал ниже макета: у `.bg-watermark--footer` оставался `data-parallax="0.15"` → на scrollY≈2600 `translateY(+~47px)`, буквы VitaVie ~62px под CTA вместо ~15px как в Figma (`bottom: -641px` без сдвига). Fix: снят parallax с footer watermark; `bottom: -641px` сохранён. Page-scroll nav: `animateScrollY` + settle 48px / easeOutExpo / `overflow-anchor: none` на месте — проверено click Обо мне→Кейсы/Контакты (многошаговый scrollTo). Certs loop/soft scroller не трогались.  
**Follow-up (certs drag snap + page-scroll, 2026-11-29):** (1) **реальный баг**, не иллюзия одинаковых картинок: при middle-band wrap `scrollLeft ±period` pointer-формула `startScroll − dx` без компенсации baseline дралась с телепортом → рывок назад; soft-target мог доезжать к до-wrap цели. Fix: `setImmediate` возвращает teleport Δ → `startScroll += tele`; `setDragLock` глушит soft ease на время drag; wrapValue стабилизирован на границе hi≡lo. (2) Vertical: jump+48px/560ms ощущался рывком — заменён на **полный** `animateScrollY` **easeOutQuart**, длительность от дистанции (~700–1600ms); wheel пользователя прерывает анимацию (не над certs/thumbs/popup). Native wheel страницы без кастомного smoothing (в макете не требовался).  
**Follow-up (certs translateX + smooth wheel, 2026-11-29):** повторная приёмка — оба бага на live. Root cause: (1) `scrollLeft` infinite wrap модульно корректен, но телепорт ±period даёт визуальный yank (compositor/subpixel); (2) vertical «не плавный» = native wheel, не только nav. Fix: certs → `translate3d` на `.certs__track`, `overflow:hidden`, modular wrap + drag baseline tele; страница — Lenis-like wheel (accumulate+ease rAF), исключая certs/thumbs/popup; nav `animateScrollY` и wheel отменяют друг друга. Proof: drag 360 moves / 3 wraps / maxPhaseErr=0 / scrollLeft≡0; wheel +500px → 498.5 за 36 eased steps; wheel над certs pageΔ=0 + strip moves; nav→Контакты ~2500px continuous.  
**Follow-up (certs drag jerk + popup, 2026-11-29):** translate3d+phaseErr=0 всё ещё дёргался — mid-drag wrap ±period давал compositor hitch; hover-lift на карточках усиливал. Fix: во время drag `paint(startOffset−dx)` без mid-band wrap (emergency только у края клонов); wrap на pointerup/marquee/soft; `transition:none` на track; lift отключён в `.is-dragging`. Popup: `setPointerCapture` → click target=root, `[data-cert]` не находился — `downCert` + capture-click → `openPopup(5, idx)`. Proof: 450 moves, max\|trackΔ+ptrΔ\|≈0.001, wrapsEmergency=0, opposite=0; real click «Сертификат 3» → popup 5 thumbs.  
**Follow-up (popup inset + soft drag + certs marquee freeze, 2026-11-29):** (1) первый thumb лип к левой стенке pink modal — у `.popup__strip` был `padding: 10px 0 12px`. Fix: L/R **58px** как `.popup__stage` (main 777), `scroll-padding-inline: 58px`, короткие галереи `justify-content:center`. (2) popup drag без soft: `scroll-snap mandatory` + `touch-action:pan-x` дрались с JS/`fling`. Fix: snap off, `touch-action:none`, `setDragLock` + fling/coasting, preventDefault на pointer. (3) certs bounce: emergency wrap mid-drag + marquee RAF жил во время drag. Fix: HARD `stopMarquee`+`stopSoft` на pointerdown; только `paint(startOffset−dx)`; wrap×1 на pointerup; resume через 400ms.  
**Follow-up (materials thumbs soft scroll, 2026-11-29):** у `ai-shorts` (materials:7) полоса overflow’ила (~4.45), но `scroll-snap: x mandatory` + `touch-action: pan-x` дрались с `bindThumbsDrag` / soft fling — скролл ощущался сломанным/отсутствующим. Fix: как у popup — snap off, `touch-action: none`, `is-coasting`, soft wheel→horizontal. Proof: wheel 0→112 eased; drag+fling + coasting; click thumb → popup; `reels` (≤5) grid без `--scroll`.  
**Follow-up (certs: drag off, 2026-11-29):** по запросу — в сертификатах **выключен** pointer drag/scrub; остались soft wheel (horizontal, page Y blocked), infinite loop, marquee, click→popup, hover lift+shadow. CSS: убраны `cursor: grab/grabbing` и `.is-dragging`. Popup/thumbs/page-scroll не трогались.  
**Desktop regression (2026-11-29, 1280×900):** перед M1 — прогон live после отключения certs drag. Итог: всё PASS, правок по регрессии не потребовалось.
**Follow-up (certs loop seam empty, 2026-11-30):** у края цикла — «пол ячейки» пустоты, потом резко первая карточка. Root cause: не period/gap; при 3 копиях и wrap в `[p, 2p)` буфер справа при `x→2p` ≈ `period`, а viewport (mobile-карточки 139px на ширине ≥900 / coarse pointer, или ultrawide) часто **больше** period → дыра до wrap. Fix: `syncCopies` / `neededCertCopies` наращивает клоны так, что `(copies−2)·period ≥ viewport+item`; wrap по-прежнему `[p, 2p)`, drag не включали. Proof (CDP): до — emptyRight до ~241px у шва; после — copies 4@1280 / 6@2560, maxEmptyRight≈0, seamDelta=0; wheel± через полосу, `inBand`.

| Зона | Пункт | Статус |
|---|---|---|
| Nav / scroll | Nav 01 → 02 on scroll | PASS |
| Nav / scroll | Anchor smooth (Кейсы → titleTop≈140; Контакты — continuous ease, clamp у maxScroll) | PASS |
| Nav / scroll | Page wheel Lenis-like; над certs/thumbs/popup — horizontal only | PASS |
| Cases | Open: sidebar + triad + materials; featured image→popup; featured video inline (ai-shorts) | PASS |
| Cases | Gallery indices (featured + thumbs); popup strip count OK | PASS |
| Cases | ai-shorts thumbs: soft wheel + drag/fling; click→popup | PASS |
| Popup | 894×610; strip inset 58px; soft drag+fling+wheel; prev/next/close | PASS |
| Certificates | Wheel only (drag no-op); loop; click→popup; marquee when idle; pad for shadow | PASS |
| Contacts / footer | Watermark без parallax (`bottom:-641px`); contacts 32px / h≈77 | PASS |

**Следующий:** M1 Hero / шапка (mobile 375)

---

## Проход B — Mobile (375)

| ID | Экран / состояние | Figma nodeId | Статус | Заметки |
|---|---|---|---|---|
| M1 | Hero / шапка | `17:3992` | pass | Hero OK; follow-up 384: about gap/overlay/12px fixed — см. журнал |
| M2 | Cases свёрнуты | `17:3992` / `17:4013` | pass | Compact cards; Cases→About; icon social; About photo+layout follow-up 2026-11-30 — см. журнал |
| M3 | Cases раскрыты (аккордеон) | `16:3366` / `17:4226` | pass | Accordion + Floater + collapse ease-scroll — см. журнал |
| M4 | Certificates + Contacts | `17:3992` низ / `17:4038`–`17:4051` | pass | Compact certs 139×116; contacts 16px; footer wm 390 — см. журнал |
| M5 | Media viewer | по спеке (`12:2798` contrast only) | pass | Telegram fullscreen; thumbs 72²; swipe L/R + down; touch-pan OK — см. журнал |

### Журнал Mobile

### [M5] prep — touch-pan / finger drag
**Зачем:** узкое окно на десктопе показывает только mouse wheel; это ≠ скролл пальцем на тач-девайсе.  
**Проверить на M5:** (1) вертикальный page scroll — плавный finger-pan / pointer-touch (реальный телефон или DevTools с **touch**, не только resize viewport); (2) горизонтальные полосы с drag: materials thumbs (`--scroll`), popup strip — pan/fling пальцем; (3) **исключение по дизайну:** certificates — wheel-only, pointer drag no-op (не требовать finger-scrub).  
**Не считать pass:** «скролл мышкой в узком окне» без touch-событий.  
**Итог M5:** выполнено — см. «[M5] Media viewer» ниже.

### [M5] Media viewer — PASS
**Эталон:** mobile popup-макета нет (ответ #3 / `макет-компоненты.md`); contrast desktop `Pop-up/Desktop` `12:2798`; спека: fullscreen, карусель снизу, ✕/жесты как Telegram (`wireframes/карта-сайта.md`).  
**Сборка:** 375×812, `mobile:true` + `Emulation.setTouchEmulationEnabled`; кейс ai-shorts / cert → popup.  
**OK (visual):** fullscreen Pink04 `#ac5a5a` r0; main placeholder r12; ✕ top-right hit 44; chevrons 40 без overlap main; divider; strip снизу; thumbs **72²** r12 (и `--scroll`, и ≤5); active ring **3px** white; peek у длинной галереи.  
**OK (touch-pan, pointerType=touch):** popup strip pan 0→200; materials `--scroll` pan 0→160; page: `touch-action:auto` на html/body, нет touchmove-preventDefault на document (native finger scroll не блокируется); **certs** pointer drag no-op (transform unchanged), `touch-action:pan-y` / wheel-only — по исключению.  
**OK (gestures):** swipe L/R на кадре → next/prev; swipe down → close.  
**OK (desktop D6 regression 1280):** dialog **894×610** r16; main 777×437; thumbs h119 + ring 7; nav 64.  
**FAIL→fix:** `.popup__strip--scroll .popup__thumb` тянул desktop calc → **60×119** на mobile; ring 7 слишком толстый; nav 64 overlap main; не было Telegram-свайпов.  
**Правки:** `site/src/style.css` (mobile MQ popup*), `site/src/main.js` (`bindPopupGestures`).  
**Следующий:** чеклист visual QA **закрыт** (D1–D7, M1–M5). Далее этап 4 / закрытие этапа 3 в плане.

**Follow-up M5 (mobile viewer UX, 2026-11-30):** Telegram-like gestures + chrome idle + landscape lock.  
**Сборка:** Vite `:5173`; CDP touch emulation; portrait 375×812; landscape 844×390 + wide>900 with `mobile:true` (coarse); desktop 1280 regression.  
**Landscape strategy:** `isMobileLayout()` + CSS MQ = `(max-width: 900px), (hover: none) and (pointer: coarse)` — phone landscape stays fullscreen Pink04, not desktop 894×610 (даже при width>900, если coarse).  
**Gesture matrix (verified CDP):**

| Gesture / behavior | Status | Notes |
|---|---|---|
| Swipe L/R → next/prev | works | 0→1→0; axis lock ~10px; commit \|dx\|≥44 or \|vx\|≥0.35 |
| Swipe down → close | works | dy≥64 / velocity; closes popup |
| Pinch zoom | works | scale 1…4 (CDP → ~3.7); snap if &lt;1.08 |
| Pan when zoomed | works | translate while scale 2.5; clamps; no slide change |
| Double-tap zoom | works | toggle → 2.5 at tap point |
| Strip drag | works | soft scroller / fling (prior M5) |
| Auto-scroll strip to active | works | `animateTo` centers active after arrow when thumb was off-screen |
| Chrome auto-hide 3s | works | strip + arrows + divider → opacity 0; ✕ stays; timer 3s |
| Chrome reappear | works | any pointer removes `is-chrome-hidden` |
| Main media fills viewport | works | main = stage (375×684 @812; 844×262 @390 landscape) |
| Landscape → mobile viewer | works | 844 fullscreen r0; >900 + coarse → still mobile (not 894×610) |
| Desktop D6 894×610 | works | 894×610 r16; main 777×437; nav 64; thumb h119 |

**Правки follow-up:** `site/src/style.css`, `site/src/main.js`, `ПЛАН.md`.

**Follow-up M5 (thumb strip overlay, 2026-11-30):** нижнее меню (divider + strip) на mobile — **absolute overlay** поверх медиа (Telegram preview), не отдельная полоса в flex-колонке. Stage `inset:0` на весь viewport; chrome fade / pointer-events / жесты без изменений. Desktop D6 (894×610 strip below) не тронут.

**Follow-up M5 (popup top chrome, 2026-11-30):** mobile popup — `.popup__device-shade` (Device UI Bg, white→transparent h75) между медиа и ✕; z: stage 1 < shade 2 < close 3; Close `currentColor` → `#AC5A5A` (Pink 04). Desktop D6: shade `display:none`, Close остаётся white.

**Follow-up M5 (portrait-only top chrome, 2026-11-30):** Device UI Bg + Close `#AC5A5A` только при `.popup.is-portrait-media` (intrinsic `h > w` у img/video). Landscape/square: shade `display:none`, Close white. JS: probe на paint / next-prev / thumb goto / open. CDP 375: portrait cert-05 → shade block + rgb(172,90,90); landscape cert-01 / email → shade none + white; next/prev toggles. Desktop D6 (MQ off): без изменений.

**Follow-up M5 (drag-follow swipe, 2026-11-30):** mobile popup — медиа следует за пальцем (`popupSwipe` + `translate3d`); на release: threshold/velocity → animate off + next/prev, иначе spring-back. Направление: swipe left → next, right → previous. Pinch/pan-zoomed/chrome/strip без изменений. `ai-shorts` inventory: 4 unique SHA (featured.mp4, 01.mp4, 02.mp4, 03.webp) — не дубли.

**Follow-up M5 (video play dim, 2026-11-30):** mobile popup — при воспроизведении убран полупрозрачный scrim: native `controls` скрыты на play (tap = play/pause), webkit media-controls overlay transparent. Desktop controls без изменений.

**Follow-up M5 (Figma Close, 2026-11-30):** popup Device UI Bg + `is-media-under-close` / смена цвета Close сняты. Один Close из Figma `43:4549`: белый круг 47 (opacity 0.6) + shadow + icon `#FF8C90` (Pink 00); iOS/HID → `popup-close-back.svg`; Android/M3 → `popup-close-x.svg`; оба `data-popup-close`.

### [M1] Hero / шапка — PASS
**Эталон:** Landing/Mobile `17:3992` (photo `17:3995`, name `17:3996`, role `17:3997`, intro `17:3998`, lang `17:3999`, resume `17:4000`/`17:4001`, Hero Background `17:3993`)  
**Сборка:** 375×812, `mobile:true`, scrollY=0  
**OK (pixel + CDP):** нет sticky/розовой шапки и табов; порядок фото → имя → роль (без «•»-склейки); photo 110 @ y64 x132.5; name 32/600 lh24 #AC5A5A @ y182; role 16/600 lh24 @ y214; lang 125×36 @ 242/48, pink `#ff8c90` + check на Ru; intro 12px @ y246; resume green 28px py12 px24 ≈267×57.5 @ y328 (Figma button ≈326); watermark hero 390² @ −8/−86 opacity 0.2; device-shade top.  
**FAIL→fix:** photo y48→64; name lh 1.2→24; main pad/gap раздували intro; btn--lg тянул desktop 40px/378×79 → mobile 28/py12; watermark desktop top−390; about `margin-bottom:−230` наезжал «Кейсы» на текст (сброшен в MQ).  
**Правки:** `site/src/style.css` (mobile MQ: nav header/name/role, main/hero-lead/btn--lg, watermark--hero, about mb)  
**Заметки вне M1:** в Figma segmented «En», в продукте/коде **Fr** (RU/FR) — не меняли; порядок секций Cases→About как в mobile-фрейме — на M2.  
**Следующий:** M2 Cases свёрнуты

**Follow-up (384 user screenshot, 2026-11-29):** сверка live 384/375 vs Figma `17:3992` + About `17:4002`/`17:4004`/`17:4005`.  
**Hero M1 (375):** без регрессии — photo 110 @ y64 x132.5; name/role/intro y182/214/246; resume ≈267×57.5 @ y328; watermark −8/−86 390; lang 125×36 @ right 8 / top 48.  
**FAIL→fix (mobile MQ only):** (1) зазор CTA→«Обо мне» раздут desktop title 56/min-h97/pad32 → 32/24, frame pt16 pb8 h48, gap btn→title ≈0; (2) about-фото in-flow 320 + текст left 16px + grid overflow ~507 от nowrap btn-row → absolute 243×243 @ x66 (как `17:4004`), content pt80, текст 12 center width 100%, btn--md 16/py8, wrap.  
**Совпадает:** порядок Hero-блока, размеры фото/резюме/watermark/lang.  
**Не совпадает / deferred:** DOM-порядок About→Cases (Figma mobile Cases→About) — M2; about-кнопки текст «Telegram/Скачать резюме/LinkedIn» vs Figma icon+«Резюме»; Ru/Fr vs En.  
**Вердикт:** M1 hero **pass** удерживается; About mobile spacing/layout существенно ближе к макету — полный About+Cases re-QA на M2.  
**Правки follow-up:** `site/src/style.css` `@media (max-width: 900px)` — section-title / #about / #cases, .about* overlay+typography, .about .btn-row/.btn--md.

**Follow-up M1 (Device UI / watermark / hero-lead / name, 2026-11-29):**
1. **Device UI Bg — в скоупе QA.** Figma `17:4221`: white gradient h75 (не pink). **Поведение:** верхняя шторка `.device-shade--top` **только после** ухода Ru/Fr с экрана (`lang.getBoundingClientRect().bottom <= 0`); на scrollY≈0 скрыта, иначе перекрывает переключатель. Floater Bg (низ) — с Case Floater. JS: `updateDeviceShade()` из `updateFloater` / scroll / resize / init.
2. **Watermark:** `left:-8` + parallax `translateX(-50%)` уводило box на ≈−203. Fix: mobile `left:50%; top:-86; 390²; transform:translateX(-50%)` (375→−7.5, 384→−3) + совместимо с parallax.
3. **hero-lead:** двойной pad `main 16` + `lead 16` сужал текст; pad сброшен → width = content (343@375 / 352@384), как Figma `17:3998` w343.
4. **nav__name «р»:** `lh:24` + `overflow:hidden` клипали десцендер. Fix: `lh:48; overflow:visible; margin-bottom:-24` (net ≈24 → role y214).
**Правки:** `site/src/style.css` (device-shade white + `.is-visible`, watermark, hero-lead, nav__name); `site/src/main.js` (`updateDeviceShade`).
**CDP 375/384:** top — shade off, lang y48; scroll — shade on white h75; wm −7.5/−86/390 @375; lead pad0; name/role 182/214.
**Spacing follow-up:** lh:48 на имени сдвигал глифы вниз и давал name↔role overlap (−16). Вернули layout Figma: name `lh/h:24` + `overflow:visible` (десцендер в gap 8). CDP gaps **8 / 8 / 24**; Y photo64 name182 role214 lead246 btn328 (Figma btn≈326).

### [M2] Cases свёрнуты — PASS
**Эталон:** Landing/Mobile `17:3992` (Cases Section `17:4011`, Case `17:4013`…`17:4033`, About `17:4002`/`17:4007`)  
**Сборка:** 375×812, `mobile:true`, Cases collapsed; sanity 384  
**OK (pixel + CDP 375):** порядок **Cases → About** (CSS `order`, desktop DOM About→Cases не тронут); cards w343, h≈90/105 (Figma 89/103 ±2), gap 8; bg `#fff1f1`, r16, shadow `0 4px 4px /25%`; без media; title 16/600, teaser 12 (body скрыт); «Подробнее» pink-back `#eacbcb` 12px py4 px8; gaps lead→btn 24, btn→Cases 8, title→card 8, Cases→About 8; Cases y≈394 / About ≈954 (Figma 391/946). Social About/Contacts: TG/LI 48×35 icon-only, Resume 115×35 icon+«Резюме».  
**OK (desktop regression 1280):** About→Cases; card 324 + media; social текст Telegram/Скачать резюме/LinkedIn, icons `display:none`.  
**FAIL→fix:** были desktop-карточки ~458px с media/radius32/без тени; About→Cases; text-кнопки вместо icon-row.  
**Правки:** `site/src/style.css` (mobile MQ: main gap 8, order Cases/About, compact case-card, social icons); `site/src/main.js` (`renderSocialRow`, teaser/body classes); assets `icon-telegram.svg`, `icon-resume.svg`, `icon-linkedin.svg`.  
**Вне M2 / на M3:** Case Floater, аккордеон open (`16:3366` / `17:4226`).  
**Следующий:** M3 Cases раскрыты

**Follow-up post-M2 (scroll jerk + gap@384, 2026-11-29):**
1. **Рывок фото+имени:** desktop `.nav.is-scrolled` на mobile схлопывал `nav__header` pad 64→0 (−64px yank @ scrollY>80). Fix: `is-scrolled` только desktop (`isMobileLayout()`); CSS defense — mobile `.nav.is-scrolled .nav__header` держит `64px 16px 0`. Device UI Bg без изменений (после ухода Ru/Fr, white, fixed). CDP 375/384: maxYank=0, pad/h стабильны, shade @ langBottom≤0.
2. **«Отступ справа» @384:** не letterbox «адаптив ещё не делали» — контент уже fluid (`width:100%`, pad 16/16). Баг: parallax на mobile снимал `translateX(-50%)` у `.about__bg` → left:50% без центра → overflow ~+51px (scrollW 435@384). Fix: всегда `translateX(-50%) translateY(...)`. После: scrollW=clientW, about @ (W−243)/2.
**Правки:** `site/src/main.js`, `site/src/style.css`. Desktop 01→02 без регрессии.

**Hotfix lang check (2026-11-29):** галочка Ru/Fr была белой (`fill="white"` в SVG через `<img>`). Inline SVG + `fill="currentColor"` — цвет как у подписи сегмента (desktop white / mobile `#ff8c90`).

**Follow-up About mobile photo+layout (2026-11-30):** сверка live vs Figma `17:4004` / `17:4005` / `17:4007` (375 + sanity 384).  
**Image:** `bg_image_02/mobile` (`17:4004`) и `bg_image_02/desktop` (`14:3299`) — **один и тот же asset** (SHA256 совпадает с `site/public/assets/about-bg.png`, 1154²). Отдельный mobile-файл не нужен; под MQ остаётся `/assets/about-bg.png`.  
**FAIL→fix (mobile MQ only):** (1) photo `top:0` vs Figma content@1002 / photo@993 → `top:-9px` (зазор title↔photo −1px); (2) parallax на mobile сдвигал лицо под текст — отключён для `.about__bg`; (3) не было пустой строки Figma между bio и CTA → `margin-top:12px` у `.about__right`, text h≈99 (Figma 98); (4) containment: `min-height:229`, `overflow-x:clip`, `min-width:0` / `overflow-wrap`, btn `flex-shrink:0` + `nowrap` — нет horizontal overflow, TG/LI/Resume 48×32 / 115×35 / 48×32 fully in view.  
**CDP 375:** photo 243 @ x66; textFromPhoto 89; content≈230; scrollW=clientW; icon-row. **384:** photo centered (W−243)/2, btnInView, no overflow.  
**Desktop 1280 regression:** About 577/−230, bg 577 top0, content 347, 2-col 24px, labels Telegram/Скачать резюме/LinkedIn, icons none — без изменений.  
**Правки:** `site/src/style.css` (mobile `.about*`); `site/src/main.js` (`updateParallax` skip about on mobile).

**Follow-up About parallax + gradient + reveal + Hero parallax (2026-11-30):**
1. **Gradient (mobile MQ):** Figma `bg_image_02/mobile/gradient` `44:4871` (was `31:4378`) — `linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 40%)`, слой 343×175 @ top+68px от фото → `.about__bg::after`.
2. **About mobile parallax:** baseline = CSS `translateX(-50%)` / `translateY(0)`; offset только `≥0` (section-relative, `(0.45·vh − top)·0.2·0.55`, max 18px) — текст не поднимается выше текущего отношения к фото.
3. **Hero Background:** `.bg-watermark--hero[data-parallax]` — `translateX(-50%) translateY(y×0.25×0.1)`; footer без parallax.
4. **Reveal:** `#about` title + `.about` — тот же `.reveal` / IO, что certs/contacts; parallax на дочернем `.about__bg` (не конфликтует с transform родителя).
**Правки:** `site/src/style.css`, `site/src/main.js`, `ПЛАН.md`.

**Follow-up About mobile photo hard-pop (2026-11-30):**
**FAIL→FIX:** `bg_image_02/mobile` (`.about__bg`) резко выезжал из-под нижнего края. Root cause: `.about.reveal` с `translateY(28px)` + mobile `overflow-x:clip` (CSS → overflow-y тоже clip) клипил absolute-фото → wipe снизу.  
**Fix:** (1) mobile `.about` → `overflow:visible`; (2) секция без Y-transform — фото fade-in на месте, текст `translateY(20px)` + opacity; (3) IO `rootMargin` −8% → −4%. Gradient / downward parallax / Hero / desktop без регрессии.  
**CDP 375:** overflow `visible`; about transform `none`; bg opacity 0.13→0.66→0.84→0.97→1 при `translateX(-50%)` без Y; content Y 17→0.  
**Правки:** `site/src/style.css`, `site/src/main.js`.

### [M3] Cases раскрыты (аккордеон) — PASS
**Эталон:** `Landing/Mobile/case open` `16:3366` + `17:4226` (Case details `17:4239`, Floater `17:4280`, Cases+footer `16:3517`)  
**Сборка:** 375×812, `mobile:true`; группа open → accordion кейсов  
**OK (pixel + CDP):** outer open `#fdfafa` r16 p8 gap8 shadow `0 4px 2px`; case-acc `#fff1f1` r12 p8 w327; expanded chevron↓ / collapsed →; triad stacked `#f5e4e4` r8 p8 12px h≈66–68; featured 309×195 r12; thumbs 4× ~74×75 gap4; resource links arrow слева 12px, `#f5e3e3` r12 h≈30–31; footer title+«Свернуть» 12px; Case Floater title+Свернуть (когда низ карточки за краем) + Floater Bg; первый open → первый кейс; restore remembered; несколько кейсов могут быть open.  
**OK (collapse scroll):** сворачивание кейса и группы → `animateScrollY` / easeOutQuart к началу блока под Device UI Bg (cardTop≈83 при shade 75). Desktop open (sidebar) без регрессии; M1–M2 compact cards сохранены.  
**FAIL→fix:** был desktop-сайдбар на mobile; Floater только текст; нет ease-scroll при collapse.  
**Правки:** `site/src/main.js` (mobile accordion render, `toggleMobileCase`, `scrollToBlockStart`, floater HTML); `site/src/style.css` (mobile open/acc/floater); assets `icon-collapse-case.svg`, `icon-expand-case.svg`, `arrow-up-end-sm.svg`.  
**Следующий:** M4 Certificates + Contacts (mobile)

**Follow-up post-M3 (Case Floater, 2026-11-30):**
1. **Layering:** Case Floater был под Floater Bg (`z-index` 45 < shade 50) — плашка визуально под белой шторкой. Fix: floater `z-index: 55` + `pointer-events: auto`; shade остаётся `pointer-events: none`.
2. **«Свернуть»:** handler был верный (`collapseGroup` → M2 collapsed card + `scrollToBlockStart`), но `updateFloater` на каждом scroll пересобирал `innerHTML` и убивал кнопку mid-tap. Fix: DOM floater только при смене `groupId` (`dataset.floaterGroup`).
3. **Поведение:** Floater «Свернуть» = как footer — сворачивает **открытую группу** в compact card (не отдельный case-acc); remembered cases сохраняются; ease-scroll к началу карточки (cardTop≈83 при shade).
**Правки:** `site/src/style.css`, `site/src/main.js`. CDP 375: floaterZ=55 > shadeZ=50; click → open=[]; floater/shade off.

### [M4] Certificates + Contacts — PASS
**Эталон:** Landing/Mobile `17:3992` низ; Certificates Section `17:4038`; Certificate Gallery `17:4040` (items `17:4041`…); Contacts Section `17:4045`; Contact Details `17:4047`; Social Links `17:4048`; Footer Background `17:3994`  
**Сборка:** 375×812, `mobile:true`; scroll к #certificates / #contacts; sanity geometry + popup click  
**OK (pixel + CDP):** titles 32/600 lh24 `#ac5a5a`; certs full-bleed w375; items **139×116** gap **5** r**10** (Figma 138.7×116 / ≈5 / ≈10); peek по краям; flat (без desktop lift); contacts info **16px** h**38** center; CTAs 48×35 / 115×35 / 48×35 icon-row; gaps title→gallery 8 / gallery→contacts 8 / info→btns 16; footer wm **390²** @ x≈−7.5 `bottom:−195` (Figma −8/1393); page pad-bottom 16; Device UI top shade on при scroll; Case Floater / Floater Bg off (cases collapsed).  
**OK (behavior):** marquee idle движется; **wheel-only** (drag не включён); click cert → popup fullscreen (5 thumbs); desktop D7 без регрессии (446×373 gap16 r32; contacts 32px h77; footer −641/1284).  
**FAIL→fix:** были desktop-пропорции items 263×240 gap16 r32 + pad тени; contacts info 32px h77; footer wm 600/desktop −641.  
**Правки:** `site/src/style.css` (mobile MQ: `.certs*` compact, `.contacts-block__info` 16px, `.bg-watermark--footer` 390/−195, `.page` pb16).  
**Следующий:** M5 Media viewer (mobile, Telegram-паттерн)

---

## Вне скоупа этой приёмки

- Резиновая адаптивность / промежуточные breakpoints
- Чистовой контент, GIF, PDF, переводы FR
- Оптимизация веса медиа (этап 4)
