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
    body: 'Создание контента и развитие коммуникации с аудиторией.',
    /* Figma image_cases Property 1=Content_and_brands */
    image: asset('/assets/image_cases/social.webp'),
    cases: [
      {
        id: 'channels',
        title: 'Ведение каналов и соцсетей',
        problem: 'Подготовка контента для 5 каналов занимала 6 рабочих дней.',
        done: 'Систематизировала подготовку контента и ведение групп.',
        result: 'Подготовка контента для 5 каналов за 3 дня вместо 6.',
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
        problem: 'Экспертные темы требовали адаптации для широкой аудитории.',
        done: 'Писала статьи и посты, создавала инфографику.',
        result: 'Экспертные знания доступны неспециалистам.',
        materials: 7,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/linkedin/featured.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/02.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/03.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/featured.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/01.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/02.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/03.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/04.webp') },
        ],
        links: [
          { label: 'Instagram wisdomway.de', href: 'https://www.instagram.com/wisdomway.de' },
          {
            label: 'Статья LinkedIn',
            href: 'https://www.linkedin.com/pulse/lautomatisation-plut%C3%B4t-que-les-prompts-complexes-lia-%C3%A0-viktoria-g1rje',
          },
          { label: 'Отчёт for-future.ru', href: 'https://for-future.ru/report-26' },
          { label: 'Пост VK', href: 'https://vk.ru/wall-83276920_1366' },
        ],
      },
      {
        id: 'flav',
        title: 'Flav Art — визуалы продукта',
        problem: 'Без рекламных материалов возможности продвижения продукции были ограничены.',
        done: 'Разработала рекламные материалы для разных площадок.',
        result: 'У бренда есть визуальный контент для продвижения продукции.',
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
        problem: 'При генерации новых образов было сложно сохранять внешность аватара.',
        done: 'Разработала бота для смены одежды на фотографии.',
        result: 'Аватар сохраняет внешность и детали одежды в разных образах.',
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
        problem: 'Производство видео зависело от доступности спикера.',
        done: 'Создала видеоролик с AI-аватаром в Google Flow.',
        result: 'Видео для рекламы и презентаций без съёмки спикера.',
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
        problem: 'Анимация усложняла самостоятельное производство контента.',
        done: 'Создала серию анимированных роликов с помощью ИИ.',
        result: 'Возможность самостоятельно создавать анимированный контент.',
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
    title: 'AI-системы для маркетинга',
    body: 'Разработка ИИ-инструментов для автоматизации маркетинговых задач и сокращения трудозатрат.',
    /* Figma image_cases Property 1=AI_systems */
    image: asset('/assets/image_cases/ai.webp'),
    cases: [
      {
        id: 'ai-ops',
        title: 'Аналитика рекламных компаний',
        problem: 'Анализ рекламных метрик занимал много времени.',
        done: 'Автоматизировала анализ метрик и подготовку рекомендаций.',
        result: 'Расчётный эффект: экономия времени до 90% и рост ROI до 40%.',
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
        problem: 'Ручная аналитика замедляла разработку контент-стратегии.',
        done: 'Автоматизировала анализ источников, расчёт метрик и поиск инсайтов.',
        result: 'Экономия до 90% времени на аналитику и стратегию.',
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
        problem: 'Каждый пост приходилось готовить и публиковать вручную.',
        done: 'Автоматизировала создание постов и публикацию по расписанию.',
        result: 'Экономия 80% времени на подготовку и публикацию.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'postmagic-ai.lovable.app', href: 'https://postmagic-ai.lovable.app/' }],
      },
      {
        id: 'objection',
        title: 'Работа с возражениями',
        problem: 'Индивидуальная отработка возражений занимала много времени.',
        done: 'Автоматизировала анализ возражений и подбор аргументов.',
        result: 'Персонализированные ответы формируются автоматически.',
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
        problem: 'Маркетинговые задачи требовали работы в разных ИИ-сервисах.',
        done: 'Создала специализированных ботов на единой платформе.',
        result: 'Контент создаётся без переключения между сервисами.',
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
    body: 'Привлечение финансирования, сотрудничество с бизнесом и коммуникация с донорами.',
    /* Figma Case Image 106:650 */
    image: asset('/assets/image_cases/fundraising.webp'),
    cases: [
      {
        id: 'email',
        title: 'Стратегия email-рассылок',
        problem: 'У НКО не было единого плана работы с донорами по email.',
        done: 'Разработала и внедрила стратегию рассылок.',
        result: 'НКО системно взаимодействует с донорами через email.',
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
        problem: 'Бизнесу была непонятна ценность партнёрства с НКО.',
        done: 'Разработала партнёрское предложение и презентацию.',
        result: 'У НКО есть новые бизнес-партнёры.',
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
        id: 'grant-applications',
        title: 'Подготовка грантовых заявок',
        problem: 'Собственных средств организаций не хватало для реализации проектов.',
        done: 'Разрабатывала концепции, бюджеты и заявки на финансирование.',
        result: 'Более 44 млн ₽ финансирования проектов.',
        materials: 0,
        featured: 'image',
        gallery: [{ type: 'image', src: asset('/assets/cases/grant-applications/featured.webp') }],
        links: [
          {
            label: 'Портфолио грантовых проектов',
            href: 'https://viktahub.github.io/grant-portfolio/',
          },
        ],
      },
      {
        id: 'grant-digest',
        title: 'Дайджест конкурсов и грантов',
        problem: 'НКО и бизнес поздно узнавали о грантах и конкурсах.',
        done: 'Автоматизировала мониторинг программ финансирования.',
        result: 'Подходящие программы доступны без ручного поиска.',
        materials: 0,
        featured: 'image',
        gallery: [{ type: 'image', src: asset('/assets/cases/grant-digest/featured.webp') }],
        links: [],
      },
      {
        id: 'crowdfunding',
        title: 'Краудфандинг',
        problem: 'Проекты НКО конкурировали за внимание доноров с другими благотворительными инициативами.',
        done: 'Готовила контент для сборов на Planeta.ru, «Участие» и других площадках.',
        result: 'Проекты представлены на специализированных площадках с собственной аудиторией.',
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
    body: 'Создание и развитие сайтов с учётом потребностей аудитории и целей организации.',
    /* Figma image_cases Property 1=Sites */
    image: asset('/assets/image_cases/sites.webp'),
    cases: [
      {
        id: 'for-future',
        title: 'Ведение for-future.ru',
        problem: 'Без регулярных обновлений посетители могли пропустить информацию о проектах.',
        done: 'Оформляла и наполняла разделы сайта НКО.',
        result: 'Около 60 оформленных разделов и подразделов сайта.',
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
        problem: 'Без понятного пути к подписке и пожертвованию НКО рисковала терять потенциальных сторонников.',
        done: 'Исследовала ЦА, разработала тексты и путь пользователя.',
        result: 'Сайт направляет посетителей к подписке и пожертвованию.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'flkn.ru', href: 'https://flkn.ru/' }],
      },
      {
        id: 'tilda',
        title: 'Прототипы на Tilda',
        problem: 'Привлечение разработчиков увеличивало стоимость создания сайтов.',
        done: 'Самостоятельно создала сайты на Tilda.',
        result: 'Сайт без написания кода создается за 4 часа.',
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
      value: 'В 2 раза',
      label: 'Сокращены затраты времени на производство контента',
      art: '/assets/metrics/speed.png',
    },
    {
      id: 'fundraising',
      value: '44+ млн ₽',
      label: 'Привлечённое финансирование',
      note: 'Автор и разработчик грантовых заявок',
      art: '/assets/metrics/graphic.png',
    },
  ],
  aboutLeft:
    '13 лет в образовании и НКО. Разрабатываю и реализую маркетинговые стратегии, пишу грантовые заявки. Веду соцсети, рассылки и учебные группы, поддерживаю вовлечённость участников, автоматизирую рабочие процессы с помощью ИИ.',
  aboutRight:
    'Напишите мне - уверена, что могу быть полезна вашей команде!',
  phone: '+7 (920) 215 62 21',
  email: 'viktoriachelly@gmail.com',
  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'cases', label: 'Кейсы' },
    { id: 'certificates', label: 'Сертификаты' },
    { id: 'contacts', label: 'Контакты' },
  ],
}
