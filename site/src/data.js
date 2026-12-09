/** Тексты этапа 8 — по materials/конспект-заказчика.md */

import { asset } from './asset.js'

/** Этап 5: ассеты сертификатов (без подписей — только src / pdf) */
export const certificates = [
  { src: asset('/assets/certs/cert-01-google-ai-en.webp') },
  { src: asset('/assets/certs/cert-04-neuro-pro-en.webp') },
  { src: asset('/assets/certs/cert-05-business-booster.webp') },
  { src: asset('/assets/certs/cert-06-vibe-coding-en.webp') },
  { src: asset('/assets/certs/cert-08-elements-ai.webp') },
  { src: asset('/assets/certs/cert-09-inco-linkedin.webp') },
  { src: asset('/assets/certs/cert-10-project-manager-diploma.webp') },
]

/** Резюме PDF (этап 5) */
export const resumeHref = asset('/assets/ViktoriaChelly_cv.pdf')

export const telegramHref = 'https://t.me/Victoria_Danilko_Chelly'
export const linkedinHref = 'https://www.linkedin.com/in/viktoria-danilko-chelly/'

/** Max — отдельный контакт, не подменяет телефон +7 (920) */
export const maxHref = 'https://max.ru/u/f9LHodD0cOJc3pmnCV8Ph3SkyBorT56XPy5UJY63F3p-bl9V48NVm6-hlUk'

/**
 * gallery[0] = featured; остальное = thumbs.
 * type: image | video; у video — poster для превью thumbs/popup.
 * materials = gallery.length - 1 (если gallery задана); без gallery — 0 (без stub-плит).
 * Кейсы без локальной gallery остаются видимыми (триада + ссылки); пустая зона медиа OK.
 * links.href — живые URL для гостя (без `#`-заглушек).
 * Пустые problem / done / result не рисуются.
 */
export const groups = [
  {
    id: 'social',
    title: 'Контент и присутствие в соцсетях',
    teaser: 'Контент, который держит аудиторию и голос бренда.',
    body: 'Контент, копирайтинг, визуалы и видео, ведение каналов',
    /* Figma image_cases Property 1=Content_and_brands */
    image: asset('/assets/image_cases/social.webp'),
    cases: [
      {
        id: 'channels',
        title: 'Ведение каналов и соцсетей',
        problem:
          'Без регулярного ведения учебная группа замолкает: вопросы остаются без ответа, расписание и задания теряются.',
        done: 'Расписание занятий, домашние задания, утренние ритуалы и ответы участникам.',
        result: 'Группа ведётся регулярно: участники получают задания, расписание и ответы по курсу.',
        materials: 2,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/channels/featured.webp') },
          { type: 'image', src: asset('/assets/cases/channels/01.webp') },
          { type: 'image', src: asset('/assets/cases/channels/02.webp') },
        ],
        links: [],
      },
      {
        id: 'copywriting',
        title: 'Копирайтинг',
        problem: 'Канал не привлекал достаточное количество подписчиков.',
        done: 'Визуалы и иллюстрации, видео и моушен, курирование групп в мессенджерах.',
        result: 'Регулярное присутствие бренда в ленте.',
        materials: 2,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/linkedin/featured.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/02.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/03.webp') },
        ],
        links: [
          { label: 'Instagram wisdomway.de', href: 'https://www.instagram.com/wisdomway.de' },
          {
            label: 'Статья LinkedIn',
            href: 'https://www.linkedin.com/pulse/lautomatisation-plut%C3%B4t-que-les-prompts-complexes-lia-%C3%A0-viktoria-g1rje',
          },
        ],
      },
      {
        id: 'flav',
        title: 'Flav Art — визуалы продукта',
        problem: 'Продукту нужен коммерческий визуальный ряд.',
        done: 'Карточки товара, креативы, короткие ролики.',
        result: 'Готовый визуал бренда еды.',
        materials: 4,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/flav/featured.mp4'),
            poster: asset('/assets/cases/flav/featured-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/flav/01.webp') },
          { type: 'image', src: asset('/assets/cases/flav/02.webp') },
          {
            type: 'video',
            src: asset('/assets/cases/flav/03.mp4'),
            poster: asset('/assets/cases/flav/03-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/flav/04.mp4'),
            poster: asset('/assets/cases/flav/04-poster.webp'),
          },
        ],
        links: [],
      },
      {
        id: 'avatar-video',
        title: 'Бот-примерка одежды',
        problem: 'Съёмка спикера недоступна.',
        done: 'Ролик с говорящим аватаром.',
        result: 'Контент без съёмки.',
        materials: 6,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/avatar-video/featured.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/01.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/02.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/03.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/04.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/05.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/06.webp') },
        ],
        links: [],
      },
      {
        id: 'reels',
        title: 'Рилс на Google Flow',
        problem: 'Нужен короткий вертикальный ролик.',
        done: 'Рилс с процессом на Google Flow.',
        result: 'Готовый вертикальный контент.',
        materials: 0,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/reels/featured.mp4'),
            poster: asset('/assets/cases/reels/featured-poster.webp'),
          },
        ],
        links: [],
      },
      {
        id: 'ai-shorts',
        title: 'Короткие AI-ролики',
        problem: 'Нужен быстрый motion-контент.',
        done: 'Набор коротких AI-роликов и оверлеев.',
        result: 'Пакет motion-экспериментов.',
        materials: 3,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/ai-shorts/featured.mp4'),
            poster: asset('/assets/cases/ai-shorts/featured-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/ai-shorts/01.mp4'),
            poster: asset('/assets/cases/ai-shorts/01-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/ai-shorts/02.mp4'),
            poster: asset('/assets/cases/ai-shorts/02-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/ai-shorts/03.webp') },
        ],
        links: [],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI системы для маркетинга',
    teaser: 'Не разовые посты, а инструменты, которые ускоряют работу.',
    body: 'Инструменты, которые ускоряют работу и автоматизируют рутину. Приложения по созданию контента, визуалов и анализа аудитории и автопостинг.',
    /* Figma image_cases Property 1=AI_systems */
    image: asset('/assets/image_cases/ai.webp'),
    cases: [
      {
        id: 'ai-ops',
        title: 'Аналитика рекламных компаний',
        problem:
          'Значительные временные затраты на регулярный анализ метрик публикаций и подготовка рекомендаций.',
        done: 'Было создано приложение для анализа рекламных компаний и работе с возражениями.',
        result:
          'Сокращение времени на анализ рекламной компании до 90%, снижение времени создания контента до 70%, повышение ROI рекламы до 40%.',
        materials: 0,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/ai-ops/featured.mp4'),
            poster: asset('/assets/cases/ai-ops/featured-poster.webp'),
          },
        ],
        links: [
          {
            label: 'Vitavie AI Suite',
            href: 'https://sites.google.com/view/vitavieaisuite?usp=sharing',
          },
          { label: 'Видео на YouTube', href: 'https://youtu.be/0l-SrJ7KYbc' },
        ],
      },
      {
        id: 'insight',
        title: 'Аналитика и контент стратегия',
        problem: 'Потеря времени на ручную аналитику и поиск инсайтов.',
        done: 'Веб приложение.',
        result: 'Сокращение времени на разработку и аналитику контент стратегии соцсетей до 90%.',
        materials: 0,
        featured: 'image',
        links: [
          {
            label: 'Демо приложения',
            href: 'https://social-media-insight-ai-313102575548.europe-west2.run.app/',
          },
        ],
      },
      {
        id: 'postmagic',
        title: 'Автопостинг в VK',
        problem: 'Затраты времени на ручную подготовку и публикацию постов о товарах.',
        done: 'Приложение.',
        result:
          'Сокращение времени на подготовку и публикацию контента на 80%, автоматизация выхода постов по расписанию.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'postmagic-ai.lovable.app', href: 'https://postmagic-ai.lovable.app/' }],
      },
      {
        id: 'objection',
        title: 'Работа с возражениями',
        problem:
          'Затраты времени на анализ отзывов, поиск подходящей стратегии отработки возражений и формулирование ответов.',
        done: 'Приложение помощник при возражениях.',
        result: 'Рост доли успешно отработанных возражений до 15%.',
        materials: 0,
        featured: 'image',
        links: [
          {
            label: 'Демо ai objection handler',
            href: 'https://vitaviebeja-star.github.io/objection-ai/',
          },
        ],
      },
      {
        id: 'bots-skills',
        title: 'Боты и скилы для маркетинга',
        problem: 'Разрозненные ИИ платформы под каждую задачу и долгая настройка.',
        done: 'Созданы боты на базе единой платформы (скилы - можно обращаться в едином чате).',
        result: 'Увеличена скорость создания контента. Без лишних переходов между инструментами.',
        materials: 2,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/email/01.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/04.webp') },
          { type: 'image', src: asset('/assets/cases/copywriting/bot-01.webp') },
        ],
        links: [],
      },
    ],
  },
  {
    id: 'fundraising',
    title: 'Оформление заявок на гранты и субсидии для бизнеса и НКО',
    teaser: 'Контент, который приводит деньги и доноров.',
    body: 'Краудфандинг и сборы, соцсети НКО, стратегии имейл рассылок, поиск бизнес-партнеров',
    /* Figma Case Image 106:650 */
    image: asset('/assets/image_cases/fundraising.webp'),
    cases: [
      {
        id: 'social-fund',
        title: 'Контент соцсетей НКО',
        problem: 'Аудитория и доверие к НКО требуют регулярного вовлечения.',
        done: 'Посты-отчеты, истории, геймификация и конкурсы, опросы.',
        result: 'Живой контент для донатов и доверия.',
        materials: 4,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/social-fund/featured.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/01.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/02.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/03.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/04.webp') },
        ],
        links: [
          { label: 'Отчёт for-future.ru', href: 'https://for-future.ru/report-26' },
          { label: 'Пост VK', href: 'https://vk.ru/wall-83276920_1366' },
        ],
      },
      {
        id: 'email',
        title: 'Стратегия email-рассылок',
        problem: 'Нет системного плана привлечения и удержания доноров через почту.',
        done: 'Анализ и стратегия рассылок, зона ответственности фандрайзера.',
        result: 'План email-коммуникаций для доноров.',
        materials: 0,
        featured: 'image',
        links: [
          {
            label: 'Аналитическая записка (образец)',
            href: 'https://docs.google.com/document/d/1v3EXUfTUNErnBk_Ps8FV_Fo42y4xAxcu/edit?usp=sharing',
          },
        ],
      },
      {
        id: 'b2b',
        title: 'B2B для бизнес-партнёров',
        problem: 'Бизнесу непонятно, зачем участвовать в зоозащите и что они получают взамен.',
        done: 'Видеопрезентация с озвучкой, таймлайн в документе, баннер «Забота — это стандарт».',
        result: 'Упакованное партнёрское предложение: КСО, вовлечение сотрудников, PR.',
        materials: 1,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/b2b/featured.mp4'),
            poster: asset('/assets/cases/b2b/featured-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/b2b/01.webp') },
        ],
        links: [
          {
            label: 'Видео на Дзене',
            href: 'https://dzen.ru/video/watch/6b08274804559e3fa7f18c85?share_to=link',
          },
        ],
      },
      {
        id: 'grant-digest',
        title: 'Дайджест конкурсов и грантов',
        problem: 'НКО и бизнес узнают о грантах и конкурсах слишком поздно или не находят их вовсе.',
        done: 'Инструмент ищет гранты и конкурсы для НКО и бизнеса и собирает их в одном месте.',
        result: 'Подходящие программы видны сразу, без ручного обхода площадок.',
        materials: 0,
        featured: 'image',
        gallery: [{ type: 'image', src: asset('/assets/cases/grant-digest/featured.webp') }],
        links: [
          {
            label: 'Инструмент',
            href: 'https://viktahub.github.io/grant-portfolio/',
          },
        ],
      },
      {
        id: 'crowdfunding',
        title: 'Краудфандинг',
        problem: 'Нужен поток доноров на проекты НКО через крауд-платформы.',
        done: 'Кампании на planeta.ru, РВБ "Участие", donation.ru и т.д.. Посты о сборах, мероприятиях и событиях.',
        result: 'Удачные краудфандинговые сборы.',
        materials: 0,
        featured: 'image',
        links: [
          {
            label: 'Статья: сборы на крауд-платформах',
            href: 'https://prodobro.ru/projects/pozabotimsya-o-bezdomnih-jivotnih',
          },
          { label: 'RWB', href: 'https://esg.rwb.ru/charity/162' },
          {
            label: 'Сделай',
            href: 'https://sdelai.org/listing/224-spasennye-zhizni-na-novom-meste-pomozhem-koman-1794851505606',
          },
        ],
      },
    ],
  },
  {
    id: 'sites',
    title: 'Сайты и цифровая упаковка',
    teaser: 'Поверхности, где живёт бренд.',
    body: 'Ведение for-future.ru, ребрендинг flkn.ru, пробные Tilda, Google Sites CV.',
    /* Figma image_cases Property 1=Sites */
    image: asset('/assets/image_cases/sites.webp'),
    cases: [
      {
        id: 'for-future',
        title: 'Ведение for-future.ru',
        problem: 'Сайт фонда нуждается в постоянном ведении.',
        done: 'Оформление и поддержка страниц.',
        result: 'Живой сайт фонда.',
        materials: 0,
        featured: 'image',
        links: [
          { label: 'for-future.ru/yellow', href: 'https://for-future.ru/yellow' },
          {
            label: 'Анонс: Кофе во благо',
            href: 'https://sites.google.com/view/coffevoblago/full-page-embed',
          },
        ],
      },
      {
        id: 'flkn',
        title: 'Ребрендинг flkn.ru',
        problem: 'Устаревший цифровой образ.',
        done: 'Обновление сайта после ребрендинга.',
        result: 'Обновлённая упаковка бренда.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'flkn.ru', href: 'https://flkn.ru/' }],
      },
      {
        id: 'tilda',
        title: 'Прототипы на Tilda',
        problem: 'Нужны быстрые лендинги и CV-сайты.',
        done: 'Прототипы на Tilda.',
        result: 'Готовые быстрые посадочные.',
        materials: 0,
        featured: 'image',
        links: [
          { label: 'Tilda CV', href: 'https://viktoria-cv.tilda.ws/' },
          { label: 'Tilda fitnessprofi', href: 'https://viktoria-cv.tilda.ws/fitnessprofi' },
        ],
      },
    ],
  },
]

export const copy = {
  role: 'Контент менеджер',
  name: 'Виктория Шелли',
  hero: 'Разрабатываю контент-стратегии, создаю информационные и образовательные материалы с учётом особенностей аудитории.',
  aboutLeft:
    '13 лет в образовании и НКО. Разрабатываю и реализую маркетинговые стратегии, пишу грантовые заявки. Веду соцсети, рассылки и учебные группы, поддерживаю вовлечённость участников, автоматизирую рабочие процессы с помощью ИИ.',
  aboutRight:
    'Напишите мне в Telegram или Max - уверена, что могу быть полезна вашей команде!',
  phone: '+7 (920) 215 62 21',
  email: 'viktoriachelly@gmail.com',
  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'cases', label: 'Кейсы' },
    { id: 'certificates', label: 'Сертификаты' },
    { id: 'contacts', label: 'Контакты' },
  ],
}
