/** Тексты этапа 8 — materials/конспект-заказчика-2.md, конспект-заказчика-3.md */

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

/** Резюме PDF по языкам (RU / EN / FR) */
export const resumeByLang = {
  ru: {
    href: asset('/assets/ViktoriaChelly_cv_RU.pdf'),
    filename: 'ViktoriaChelly_cv_RU.pdf',
  },
  en: {
    href: asset('/assets/VictoriaShelly_CV_EN.pdf'),
    filename: 'VictoriaShelly_CV_EN.pdf',
  },
  fr: {
    href: asset('/assets/ViktoriaChelly_CV_FR.pdf'),
    filename: 'ViktoriaChelly_CV_FR.pdf',
  },
}
export const resumeHref = resumeByLang.ru.href

export const telegramHref = 'https://t.me/Victoria_Danilko_Chelly'
export const linkedinHref = 'https://www.linkedin.com/in/viktoria-danilko-chelly/'

/** Max — отдельный контакт, не подменяет телефон +7 (920) */
export const maxHref = 'https://max.ru/u/f9LHodD0cOJc3pmnCV8Ph3SkyBorT56XPy5UJY63F3p-bl9V48NVm6-hlUk'

const DZEN_VIDEO = 'https://dzen.ru/video/watch/6b08274804559e3fa7f18c85?share_to=link'
const YOUTUBE_VIDEO = 'https://youtu.be/0l-SrJ7KYbc'

/**
 * gallery[0] = featured; остальное = thumbs.
 * type: image | video; у video — poster для превью thumbs/popup.
 * summary — короткое описание кейса от 1-го лица без подложки.
 * links.href — живые URL для гостя (без `#`-заглушек).
 */
export const groups = [
  {
    id: 'social',
    title: 'Контент и присутствие в соцсетях',
    body: 'Создание контента и развитие коммуникации с аудиторией.',
    image: asset('/assets/image_cases/social.webp'),
    cases: [
      {
        id: 'copywriting',
        title: 'Копирайтинг',
        summary: 'Пишу статьи и посты для соцсетей и рассылок: объясняю сложные темы простым языком.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/social-fund/featured.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/01.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/02.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/03.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/04.webp') },
        ],
        links: [
          { label: 'Посты в Instagram', href: 'https://www.instagram.com/wisdomway.de' },
          { label: 'Посты в Telegram', href: 'https://t.me/ya_kotoshef/478' },
          { label: 'Посты на Dzen.ru', href: 'https://dzen.ru/we_work_for_future' },
          {
            label: 'Посты в LinkedIn',
            href: 'https://www.linkedin.com/pulse/je-cherche-un-marketeur-capable-de-me-faire-gagner-danilko-chelly-ifaef/',
          },
        ],
      },
      {
        id: 'study-groups',
        title: 'Ведение учебных групп',
        summary:
          'Веду учебные группы: публикую расписание и задания, отвечаю на вопросы и поддерживаю активность участников.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/channels/01.webp') },
          { type: 'image', src: asset('/assets/cases/channels/02.webp') },
          { type: 'image', src: asset('/assets/cases/channels/featured.webp') },
        ],
        links: [],
      },
      {
        id: 'product-visuals',
        title: 'Рекламные визуалы продукта',
        summary: 'Оформляю баннеры и карточки под требования разных площадок.',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/flav/03.mp4'),
            poster: asset('/assets/cases/flav/03-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/flav/01.webp') },
          { type: 'image', src: asset('/assets/cases/flav/02.webp') },
          {
            type: 'video',
            src: asset('/assets/cases/flav/featured.mp4'),
            poster: asset('/assets/cases/flav/featured-poster.webp'),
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
        id: 'publication-visuals',
        title: 'Иллюстрации публикаций',
        summary: 'Оформляю обложки и графику для постов, статей и разделов в соцсетях.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/publication-visuals/01.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/02.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/03.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/04.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/05.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/06.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/07.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/08.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/09.webp') },
          { type: 'image', src: asset('/assets/cases/publication-visuals/10.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/featured.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/02.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/03.webp') },
        ],
        links: [],
      },
      {
        id: 'avatars',
        title: 'Аватары и видеоаватары',
        summary: 'Создаю цифровые портреты для профилей в соцсетях и выпуска роликов без съёмки спикера.',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/avatars/essaie.mp4'),
            poster: asset('/assets/cases/avatars/essaie-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/avatars/01.webp') },
          { type: 'image', src: asset('/assets/cases/avatars/02.webp') },
          { type: 'image', src: asset('/assets/cases/avatars/03.webp') },
          { type: 'image', src: asset('/assets/cases/avatars/04.webp') },
          { type: 'image', src: asset('/assets/cases/avatars/05.webp') },
          { type: 'image', src: asset('/assets/cases/avatars/06.webp') },
        ],
        links: [],
      },
      {
        id: 'motion',
        title: 'Видео и моушен',
        summary: 'Делаю короткие ролики и видеопрезентации под задачи бизнеса и проектов.',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/reels/featured.mp4'),
            poster: asset('/assets/cases/reels/featured-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/motion/01.mp4'),
            poster: asset('/assets/cases/motion/01-poster.webp'),
          },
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
        ],
        links: [
          { label: 'Видеопрезентация для поиска инвестиций', href: DZEN_VIDEO },
          { label: 'Видеопрезентация продукта', href: YOUTUBE_VIDEO },
        ],
      },
    ],
  },
  {
    id: 'sites',
    title: 'Сайты и лендинги',
    body: 'Создание и развитие сайтов с учётом потребностей аудитории и целей организации.',
    image: asset('/assets/image_cases/sites.webp'),
    cases: [
      {
        id: 'for-future',
        title: 'Ведение сайта',
        summary: 'Обновляю разделы сайта: регулярно добавляю тексты, материалы и оформляю страницы.',
        gallery: [{ type: 'image', src: asset('/assets/cases/sites/for-future.webp') }],
        links: [{ label: 'Сайт НКО', href: 'https://for-future.ru/yellow' }],
      },
      {
        id: 'flkn',
        title: 'Ребрендинг сайта компании',
        summary: 'Изучаю аудиторию, упрощаю путь до заявки и обновляю тексты и оформление страниц.',
        gallery: [{ type: 'image', src: asset('/assets/cases/sites/flkn.webp') }],
        links: [{ label: 'Сайт flkn.ru', href: 'https://flkn.ru/' }],
      },
      {
        id: 'tilda',
        title: 'Создание сайтов-визиток',
        summary: 'Собираю сайты-визитки на конструкторе: продумываю структуру, оформляю страницы и публикую.',
        gallery: [{ type: 'image', src: asset('/assets/cases/sites/ai-consulting.webp') }],
        links: [
          { label: 'Сайт LOUX Bali', href: 'https://viktoria-cv.tilda.ws/' },
          { label: 'Сайт Фитнес ПРОФИ', href: 'https://viktoria-cv.tilda.ws/fitnessprofi' },
          {
            label: 'Сайт ИИ консалтинг',
            href: 'https://vitaviebeja-star.github.io/vitavie-ai-consulting/',
          },
        ],
      },
      {
        id: 'landings',
        title: 'Оформление лендингов',
        summary: 'Оформляю посадочные страницы под запуск курсов, мероприятий и разовых акций.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/sites/vitavie-edu.webp') },
          { type: 'image', src: asset('/assets/cases/sites/coffevoblago.webp') },
        ],
        links: [
          {
            label: 'Лендинг: анонс обучения',
            href: 'https://sunday-sprint-ai-sb67vhk.gamma.site/',
          },
          {
            label: 'Лендинг: анонс акции',
            href: 'https://sites.google.com/view/coffevoblago/full-page-embed',
          },
        ],
      },
    ],
  },
  {
    id: 'strategy',
    title: 'Маркетинговые стратегии и аналитика',
    body: 'Стратегии, аналитика и контент-планы. Посты оформлены так, чтобы их было удобно подключать к Make и n8n.',
    image: asset('/assets/image_cases/strategy.webp'),
    cases: [
      {
        id: 'auto-collect',
        title: 'Авто-сбор информации',
        summary: 'Настраиваю автоматический сбор писем, новостей о грантах и субсидиях и подбор тем для постов.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/auto-collect/02.webp') },
          { type: 'image', src: asset('/assets/cases/auto-collect/01.webp') },
          { type: 'image', src: asset('/assets/cases/auto-collect/03.webp') },
          { type: 'image', src: asset('/assets/cases/auto-collect/04.webp') },
          { type: 'image', src: asset('/assets/cases/auto-collect/05.webp') },
          { type: 'image', src: asset('/assets/cases/auto-collect/06.webp') },
        ],
        links: [],
      },
      {
        id: 'briefs',
        title: 'Аналитические записки',
        summary: 'Изучаю рынок, аудиторию и конкурентов, собираю брендбуки и готовлю отчёты по маркетингу.',
        links: [
          {
            label: 'Аналитика: рассылки',
            href: 'https://docs.google.com/document/d/1v3EXUfTUNErnBk_Ps8FV_Fo42y4xAxcu/edit?usp=sharing',
          },
          {
            label: 'Аналитика: продвижение проекта',
            href: 'https://drive.google.com/file/d/1WBNMt5OmL-Zs6iLhEUXLg1dse-RUGhmb/view?usp=sharing',
          },
          {
            label: 'Аналитика: брендбук',
            href: 'https://docs.google.com/document/d/1C7j7tp8cAPpJgbz8jdohZy8NaiRsrIIO33gRkINeUrE/edit?usp=drive_link',
          },
          {
            label: 'Анализ рынка и конкурентов',
            href: 'https://docs.google.com/document/d/1dgEGw5PkXdJp8pI5gdUwyoPjnE9BygJLS4iKPTgZRnM/edit?tab=t.0',
          },
        ],
      },
      {
        id: 'content-plans',
        title: 'Контент-планы',
        summary: 'Составляю контент-планы, тексты постов и рассылок, готовые к загрузке в сервисы автопостинга.',
        links: [
          {
            label: 'Контент стратегия',
            href: 'https://docs.google.com/document/d/1pEzic28c1peiaaZOWKdUmMzezQlAztGCSgOGh9exWYo/edit?tab=t.0',
          },
          {
            label: 'Контент-план',
            href: 'https://docs.google.com/document/d/1El-I4JaGCdvOW4F6dH0VDl_PgzT4Dyv7vjHuHsABJjg/edit?tab=t.0',
          },
          {
            label: 'Контент',
            href: 'https://docs.google.com/document/d/1tHrG_5bRFGSiY_WsHfQ1o6co8Gd7ntdlMI78x9tfrTU/edit?usp=sharing',
          },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI-системы и автоматизации',
    body: 'Разработка AI-инструментов для автоматизации и создание RAG-систем.',
    image: asset('/assets/image_cases/ai.webp'),
    cases: [
      {
        id: 'ai-ops',
        title: 'Аналитика рекламных кампаний',
        summary: 'Считаю цену заявки, снижаю траты на рекламу и готовлю ответы на отзывы через разработанный веб-помощник.',
        gallery: [{ type: 'image', src: asset('/assets/cases/ai-ops/screen.webp') }],
        links: [
          {
            label: 'Демо: Vitavie AI Suite',
            href: 'https://sites.google.com/view/vitavieaisuite?usp=sharing',
          },
        ],
      },
      {
        id: 'insight',
        title: 'Автоанализ публикаций',
        summary: 'Автоматизирую оценку постов: мой ИИ-сервис оценивает охваты, отклик и форматы и предлагает улучшения.',
        gallery: [{ type: 'image', src: asset('/assets/cases/insight/demo.webp') }],
        links: [
          {
            label: 'Демо: SMM AI-Аналитик',
            href: 'https://social-media-insight-ai-313102575548.europe-west2.run.app/',
          },
        ],
      },
      {
        id: 'postmagic',
        title: 'Автопостинг в VK',
        summary: 'Автоматизирую подготовку и выпуск постов в VK по расписанию с помощью собственного приложения.',
        gallery: [{ type: 'image', src: asset('/assets/cases/postmagic/generator.webp') }],
        links: [{ label: 'Генератор постов и автопостинг ВК', href: 'https://postmagic-ai.lovable.app/' }],
      },
      {
        id: 'objection',
        title: 'Работа с возражениями',
        summary: 'Ускоряю разбор отзывов и подготовку ответов на возражения клиентов с помощью собранного мной ИИ-приложения.',
        gallery: [{ type: 'image', src: asset('/assets/cases/objection/demo.webp') }],
        links: [
          {
            label: 'Демо: Работа с возражениями',
            href: 'https://vitaviebeja-star.github.io/objection-ai/',
          },
        ],
      },
      {
        id: 'bots-skills',
        title: 'Боты и скилы для маркетинга',
        summary: 'Ускоряю выпуск текстов, картинок и видео с помощью связки скилов на одной платформе.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/email/01.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/04.webp') },
          { type: 'image', src: asset('/assets/cases/copywriting/bot-01.webp') },
          { type: 'image', src: asset('/assets/cases/bots-skills/04.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/06.webp') },
          { type: 'image', src: asset('/assets/cases/reports-rag/02.webp') },
        ],
        links: [],
      },
      {
        id: 'reports-rag',
        title: 'Создание отчетов и RAG системы',
        summary: 'Автоматизирую сборку отчётов и проверку данных по ФЗ-152 через собственного ИИ-помощника с базой знаний.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/reports-rag/01.webp') },
          { type: 'image', src: asset('/assets/cases/reports-rag/03.webp') },
          { type: 'image', src: asset('/assets/cases/reports-rag/04.webp') },
          { type: 'image', src: asset('/assets/cases/reports-rag/05.webp') },
        ],
        links: [],
      },
    ],
  },
  {
    id: 'fundraising',
    title: 'Оформление заявок на гранты и субсидии для бизнеса и НКО',
    body: 'Привлечение финансирования, сотрудничество с бизнесом и коммуникация с донорами.',
    image: asset('/assets/image_cases/fundraising.webp'),
    cases: [
      {
        id: 'grant-portfolio',
        title: 'Грант-портфолио',
        summary: 'Готовлю заявки на гранты и субсидии. Имею опыт привлечения средств.',
        gallery: [{ type: 'image', src: asset('/assets/cases/grant-applications/featured.webp') }],
        links: [
          {
            label: 'Портфолио грантовых проектов',
            href: 'https://viktahub.github.io/grant-portfolio/',
          },
        ],
      },
      {
        id: 'project-dev',
        title: 'Разработка проектов',
        summary: 'Составляю планы и структуру проектов для НКО и бизнеса, проверяю бизнес-планы под требования инвесторов.',
        gallery: [
          { type: 'image', src: asset('/assets/cases/project-dev/nahoul-bio.webp') },
          { type: 'image', src: asset('/assets/cases/project-dev/pfki-01.webp') },
          { type: 'image', src: asset('/assets/cases/project-dev/pfki-02.webp') },
          { type: 'image', src: asset('/assets/cases/project-dev/pfki-03.webp') },
          { type: 'image', src: asset('/assets/cases/project-dev/pfki-04.webp') },
          { type: 'image', src: asset('/assets/cases/project-dev/bizplan-budget.webp') },
        ],
        links: [
          {
            label: 'Разработка концепции проекта',
            href: 'https://docs.google.com/document/d/1iFnZYbwEcMgTCVZqCZF9Pv0J1movAL1-Ut5CSHgFy18/edit?tab=t.0#heading=h.bnbpyt4itv7r',
          },
          {
            label: 'Аудит бизнес-плана под субсидии',
            href: 'https://sites.google.com/view/rapport-strategique-nahoul-bio/full-page-embed',
          },
          {
            label: 'Логическая матрица проекта',
            href: 'https://docs.google.com/spreadsheets/d/1KEp_TggPPBGu0zCoEZUd8TF0cpBjO1gz/edit?gid=219806613#gid=219806613',
          },
        ],
      },
      {
        id: 'invest',
        title: 'Поиск инвестиций и краудфандинг',
        summary: 'Оформляю сборы на площадках народного финансирования и готовлю материалы для поиска партнёров и инвесторов.',
        links: [
          {
            label: 'Краудфандинг на Prodobro.ru',
            href: 'https://prodobro.ru/projects/pozabotimsya-o-bezdomnih-jivotnih',
          },
          { label: 'Краудфандинг на Planeta.ru', href: 'https://planeta.ru/campaigns/233378' },
          { label: 'Поиск бизнес-партнёров', href: DZEN_VIDEO },
          { label: 'Поиск инвестиций', href: YOUTUBE_VIDEO },
        ],
      },
    ],
  },
]

export const copy = {
  role: 'Контент менеджер',
  name: 'Виктория Шелли',
  location: 'Работа в международной среде • Тунис / Россия',
  locationShort: 'Тунис / Россия',
  hero: '',
  metrics: [
    {
      id: 'experience',
      value: '13+ лет',
      label: 'Общий опыт работы',
      art: '/assets/metrics/timeline.png',
    },
    {
      id: 'community',
      value: '2 500 чел.',
      label: 'Аудитория сопровождаемых каналов',
      art: '/assets/metrics/people.png',
    },
    {
      id: 'efficiency',
      value: 'До 90%',
      label: 'Экономия времени на аналитику и контент-стратегию',
      art: '/assets/metrics/speed.png',
    },
    {
      id: 'fundraising',
      value: '50 млн ₽',
      label: 'Привлечённое финансирование',
      note: 'Автор и разработчик грантовых заявок',
      art: '/assets/metrics/graphic.png',
    },
  ],
  aboutLeft:
    '13 лет в образовании и НКО. Разрабатываю маркетинговые стратегии и грантовые заявки, веду соцсети, рассылки и учебные группы, автоматизирую задачи с помощью ИИ.',
  aboutRight: 'Напишите мне - уверена, что могу быть полезна вашей команде!',
  phone: '+7 (920) 215 62 21',
  email: 'viktoriachelly@gmail.com',
  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'cases', label: 'Кейсы' },
    { id: 'certificates', label: 'Сертификаты' },
    { id: 'contacts', label: 'Контакты' },
  ],
}
