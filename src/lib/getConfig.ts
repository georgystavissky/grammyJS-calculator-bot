// TODO: Указать реальные цены
export const getConfig = () => {
    return {
        basePrice: 500,
        urgencyMultiplier: {
            low: 1,
            high: 2.0,
        },
        services: [
            {
                id: "design_logo",
                name: "🎨 Дизайн логотипа",
                price: 5000,
                measurement: "шт",
                description:
                    "Профессиональная разработка фирменного логотипа с 3 вариантами концепций, презентацией и гайдлайном",
                minVolume: 1,
                maxVolume: 1,
                category: "дизайн",
            },
            {
                id: "design_landing",
                name: "📱 Дизайн лендинга",
                price: 10000,
                measurement: "страница",
                description:
                    "Продающий дизайн посадочной страницы с адаптивной версткой, анимациями и UX-прототипом",
                minVolume: 1,
                maxVolume: 10,
                category: "дизайн",
            },
            {
                id: "text_article",
                name: "📝 Написание статьи",
                price: 800,
                measurement: "1000 знаков",
                description:
                    "SEO-оптимизированный экспертный контент с уникальностью 95%+, ключевыми словами и мета-тегами",
                minVolume: 1,
                maxVolume: 50,
                category: "копирайтинг",
            },
            {
                id: "text_rewrite",
                name: "✍️ Рерайтинг текста",
                price: 500,
                measurement: "1000 знаков",
                description:
                    "Глубокий рерайт с повышением уникальности до 90%, улучшением структуры и стилистики",
                minVolume: 1,
                maxVolume: 100,
                category: "копирайтинг",
            },
            {
                id: "seo_audit",
                name: "🔍 SEO-аудит сайта",
                price: 10000,
                measurement: "сайт",
                description:
                    "Полный технический и коммерческий аудит сайта до 500 страниц с рекомендациями по продвижению",
                minVolume: 1,
                maxVolume: 1,
                category: "SEO",
            },
            {
                id: "seo_optimization",
                name: "🚀 SEO-продвижение",
                price: 20000,
                measurement: "месяц",
                description:
                    "Комплексное продвижение в ТОП-10 Яндекс и Google, ежемесячные отчеты и корректировка стратегии",
                minVolume: 1,
                maxVolume: 12,
                category: "SEO",
            },
            {
                id: "dev_bot",
                name: "🤖 Telegram бот",
                price: 4000,
                measurement: "проект",
                description:
                    "Разработка бота любой сложности с интеграцией платежей, БД, админ-панелью и технической поддержкой 1 месяц",
                minVolume: 1,
                maxVolume: 1,
                category: "разработка",
            },
            {
                id: "dev_website",
                name: "💻 Создание сайта",
                price: 40000,
                measurement: "проект",
                description:
                    "Разработка сайта под ключ на современных фреймворках с адаптивным дизайном, CMS и базовой SEO-оптимизацией",
                minVolume: 1,
                maxVolume: 50,
                category: "разработка",
            },
            {
                id: "photo_product",
                name: "📸 Предметная фотосъемка",
                price: 1500,
                measurement: "товар",
                description:
                    "Профессиональная съемка товара на циклораме с постобработкой, подготовка для маркетплейсов",
                minVolume: 1,
                maxVolume: 100,
                category: "фото",
            },
            {
                id: "photo_retouch",
                name: "✨ Ретушь фото",
                price: 800,
                measurement: "фото",
                description:
                    "Профессиональная ретушь: цветокоррекция, удаление дефектов, работа с кожей и обработка фона",
                minVolume: 1,
                maxVolume: 500,
                category: "фото",
            },
            {
                id: "smm_content",
                name: "📱 Контентмейкинг",
                price: 3500,
                measurement: "пост",
                description:
                    "Комплексный контент: текст + дизайн + стратегия публикации для Instagram, ВКонтакте, Telegram",
                minVolume: 1,
                maxVolume: 30,
                category: "SMM",
            },
            {
                id: "smm_target",
                name: "🎯 Настройка таргета",
                price: 20000,
                measurement: "кампания",
                description:
                    "Настройка и запуск таргетированной рекламы в соцсетях с оптимизацией по конверсиям и аудиториям",
                minVolume: 1,
                maxVolume: 10,
                category: "SMM",
            },
        ],
    };
};
