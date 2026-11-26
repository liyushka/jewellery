import React, { useState, useEffect, useMemo, useRef } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

const TRANSLATIONS = {
  uz: {
    brandName: 'JEWELLERY',
    announcement: 'Bepul sug‘urtalangan yetkazib berish • 585 va 750 probali asl oltin hamda sertifikatlangan briliantlar',
    navCatalog: 'Katalog',
    navCollections: 'Kolleksiyalar',
    navBespoke: 'Individual buyurtma',
    navCraft: 'Sifat va Kafolat',
    navReviews: 'Mijozlar fikri',
    searchPlaceholder: 'Uzuk, zirak, marjon yoki kolleksiya qidiring...',
    heroBadge: 'KUZ / QISH 2026 KOLLEKSIYASI',
    heroTitle: 'Abadiy nafislik va mukammal jilo san’ati',
    heroSubtitle:
      'Har bir zargarlik buyumi tajribali ustalar qo‘lida 750 probali oltin, platina va GIA sertifikatiga ega tabiiy qimmatbaho toshlardan yaratiladi.',
    heroPrimaryBtn: 'Kolleksiyani ko‘rish',
    heroSecondaryBtn: 'Individual dizayn',
    statYears: '18+ yillik tajriba',
    statCertified: '100% GIA & Proba sertifikati',
    statClients: '14 500+ mamnun mijozlar',
    statWarranty: 'Umrbod tozalash kafolati',
    categoriesTitle: 'Kategoriyalar bo‘yicha tanlang',
    categoriesSubtitle: 'Har bir uslub va unutilmas lahza uchun maxsus yaratilgan zargarlik yo‘nalishlari',
    catAll: 'Barchasi',
    catRings: 'Uzuklar',
    catNecklaces: 'Marjonlar',
    catEarrings: 'Ziraklar',
    catBracelets: 'Bilaguzuklar',
    catSets: 'To‘plamlar',
    catWatches: 'Soatlar',
    catalogTitle: 'Eksklyuziv Zargarlik Katalogi',
    catalogSubtitle: 'Metall turi, qimmatbaho tosh va narx bo‘yicha o‘zingizga mos bezakni toping',
    filterMetal: 'Metall turi:',
    metalAll: 'Barcha metallar',
    metalYellowGold: 'Sariq oltin 750',
    metalWhiteGold: 'Oq oltin 750',
    metalRoseGold: 'Pushti oltin 585',
    metalPlatinum: 'Platina 950',
    filterStone: 'Tosh turi:',
    stoneAll: 'Barcha toshlar',
    stoneDiamond: 'Briliant',
    stoneEmerald: 'Zumrad',
    stoneSapphire: 'Safir',
    stoneRuby: 'Yoqut',
    stonePearl: 'Marvarid',
    sortLabel: 'Saralash:',
    sortFeatured: 'Tavsiya etilgan',
    sortPriceAsc: 'Narx: arzondan qimmatga',
    sortPriceDesc: 'Narx: qimmatdan arzonga',
    sortNewest: 'Yangi kelganlar',
    showingCount: 'ta mahsulot ko‘rsatilmoqda',
    resetFilters: 'Filtrlarni tozalash',
    noProductsTitle: 'Hech narsa topilmadi',
    noProductsDesc: 'Qidiruv so‘zi yoki tanlangan filtrlarni o‘zgartirib ko‘ring.',
    addToCart: 'Savatchaga',
    addedToCart: 'Savatchada',
    quickView: 'Tezkor ko‘rish',
    addToFav: 'Sevimlilarga',
    removeFromFav: 'Sevimlilardan olish',
    newBadge: 'YANGI',
    bestsellerBadge: 'HIT',
    limitedBadge: 'CHEKLANGAN',
    sizeGuideBtn: 'Uzuk o‘lchami jadvali',
    bespokeTag: 'JEWELLERY ATELIER',
    bespokeTitle: 'Sizning tasavvuringizdagi yagona zargarlik buyumi',
    bespokeDesc:
      'Nikoh uzugi, oilaviy meros bezagi yoki maxsus sovg‘a uchun 3D-eskizdan tortib tayyor zargarlik asarigacha individual buyurtma bering.',
    bespokeName: 'Ismingiz',
    bespokePhone: 'Telefon raqamingiz',
    bespokeType: 'Buyurtma turi',
    bespokeMetal: 'Afzal ko‘rilgan metall',
    bespokeNotes: 'Tosh o‘lchami, gravyura yoki dizayn istagingiz...',
    bespokeSubmit: 'Konsultatsiyaga yozilish',
    bespokeSuccess: 'Arizangiz qabul qilindi! Bosh zargarimiz 15 daqiqa ichida siz bilan bog‘lanadi.',
    craftTag: 'HUNARMANDCHILIK VA SIFAT',
    craftTitle: 'Nima uchun aynan JEWELLERY?',
    craft1Title: 'Halol va aniq proba',
    craft1Desc: 'Barcha buyumlar davlat probasi va xalqaro sifat muhriga ega.',
    craft2Title: 'Tabiiy qimmatbaho toshlar',
    craft2Desc: 'Faqat konflikt-free, yuqori tiniqlikdagi sertifikatlangan toshlar.',
    craft3Title: 'Premium sovg‘a qadoqlash',
    craft3Desc: 'Har bir buyurtma baxmal quti, sertifikat va sovg‘a paketi bilan yetkaziladi.',
    craft4Title: 'Bepul servis va parvarish',
    craft4Desc: 'Yiliga ikki marta ultratovushli tozalash va jilolash mutlaqo bepul.',
    reviewsTag: 'MIJOZLAR ISHONCHI',
    reviewsTitle: 'Xaridorlarimiz taassurotlari',
    cartTitle: 'Xarid savatchasi',
    cartEmpty: 'Savatchangiz hozircha bo‘sh',
    cartEmptySub: 'Katalogdan o‘zingizga yoqqan zargarlik buyumini tanlang.',
    giftWrapLabel: 'Maxsus baxmal sovg‘a qutisi va tabriknoma qo‘shish (Bepul)',
    engravingPlaceholder: 'Bepul ichki gravyura matni (ixtiyoriy, masalan: A & M 2026)',
    cartSubtotal: 'Jami summa:',
    cartShipping: 'Sug‘urtalangan yetkazib berish:',
    freeText: 'BEPUL',
    checkoutBtn: 'Buyurtmani rasmiylashtirish',
    orderPlacedMsg: 'Buyurtmangiz muvaffaqiyatli rasmiylashtirildi! Menejerimiz tez orada bog‘lanadi.',
    favTitle: 'Sevimli buyumlar',
    favEmpty: 'Sevimlilar ro‘yxati bo‘sh',
    favEmptySub: 'Yoqtirgan zargarlik buyumlaridagi yurakcha belgisini bosing.',
    moveToCart: 'Savatchaga o‘tkazish',
    modalSpecs: 'Texnik xususiyatlar',
    modalMetal: 'Metall',
    modalStone: 'Asosiy tosh',
    modalCarat: 'Tosh vazni',
    modalWeight: 'Buyum og‘irligi',
    modalSelectSize: 'O‘lchamni tanlang:',
    sizeGuideTitle: 'Uzuk o‘lchamini aniqlash jadvali',
    sizeGuideDesc: 'Barmog‘ingiz aylanasini millimetrda o‘lchang va mos o‘lchamni tanlang:',
    footerDesc:
      'Zamonaviy zargarlik san’ati va klassik hashamat uyg‘unligi. Toshkent markazidagi flagman butik va butun O‘zbekiston bo‘ylab xavfsiz yetkazib berish.',
    footerNav: 'Bo‘limlar',
    footerService: 'Mijozlarga xizmat',
    footerDelivery: 'Yetkazib berish va to‘lov',
    footerCare: 'Zargarlik buyumlarini parvarishlash',
    footerReturn: 'Almashtirish va kafolat',
    footerBoutique: 'Flagman butik manzili',
    footerAddress: 'Toshkent sh., Amir Temur shoh ko‘chasi, 45-uy',
    footerHours: 'Har kuni: 10:00 – 21:00',
    footerNewsTitle: 'Yopiq kolleksiyalarga kirish',
    footerNewsDesc: 'Yangi kolleksiyalar va maxsus takliflardan birinchi bo‘lib xabardor bo‘ling.',
    footerEmailPlaceholder: 'Elektron pochtangiz...',
    footerSubscribe: 'Obuna bo‘lish',
    footerSubscribed: 'Rahmat! Siz maxsus klubga a’zo bo‘ldingiz.',
    footerRights: '© 2026 JEWELLERY Fine Jewelry House. Barcha huquqlar himoyalangan.',
  },
  ru: {
    brandName: 'JEWELLERY',
    announcement: 'Бесплатная застрахованная доставка • Золото 585 и 750 пробы и сертифицированные бриллианты',
    navCatalog: 'Каталог',
    navCollections: 'Коллекции',
    navBespoke: 'Индивидуальный заказ',
    navCraft: 'Качество и Гарантия',
    navReviews: 'Отзывы',
    searchPlaceholder: 'Поиск колец, серег, колье или коллекций...',
    heroBadge: 'КОЛЛЕКЦИЯ ОСЕНЬ / ЗИМА 2026',
    heroTitle: 'Искусство вечной элегантности и безупречного сияния',
    heroSubtitle:
      'Каждое украшение создаётся вручную мастерами-ювелирами из золота 750 пробы, платины и природных драгоценных камней с сертификатами GIA.',
    heroPrimaryBtn: 'Смотреть коллекцию',
    heroSecondaryBtn: 'Индивидуальный дизайн',
    statYears: '18+ лет ювелирного опыта',
    statCertified: '100% сертификаты GIA и пробы',
    statClients: '14 500+ довольных клиентов',
    statWarranty: 'Пожизненная гарантия чистки',
    categoriesTitle: 'Выбор по категориям',
    categoriesSubtitle: 'Ювелирные направления, созданные для особых моментов и ежедневного совершенства',
    catAll: 'Все изделия',
    catRings: 'Кольца',
    catNecklaces: 'Колье и подвески',
    catEarrings: 'Серьги',
    catBracelets: 'Браслеты',
    catSets: 'Комплекты',
    catWatches: 'Часы',
    catalogTitle: 'Эксклюзивный Ювелирный Каталог',
    catalogSubtitle: 'Подберите украшение по типу металла, драгоценному камню и стоимости',
    filterMetal: 'Металл:',
    metalAll: 'Все металлы',
    metalYellowGold: 'Жёлтое золото 750',
    metalWhiteGold: 'Белое золото 750',
    metalRoseGold: 'Розовое золото 585',
    metalPlatinum: 'Платина 950',
    filterStone: 'Камень:',
    stoneAll: 'Все камни',
    stoneDiamond: 'Бриллиант',
    stoneEmerald: 'Изумруд',
    stoneSapphire: 'Сапфир',
    stoneRuby: 'Рубин',
    stonePearl: 'Жемчуг',
    sortLabel: 'Сортировка:',
    sortFeatured: 'Рекомендуемые',
    sortPriceAsc: 'Цена: по возрастанию',
    sortPriceDesc: 'Цена: по убыванию',
    sortNewest: 'Новинки',
    showingCount: 'изделий найдено',
    resetFilters: 'Сбросить фильтры',
    noProductsTitle: 'Ничего не найдено',
    noProductsDesc: 'Попробуйте изменить поисковый запрос или параметры фильтра.',
    addToCart: 'В корзину',
    addedToCart: 'В корзине',
    quickView: 'Быстрый просмотр',
    addToFav: 'В избранное',
    removeFromFav: 'Убрать из избранного',
    newBadge: 'НОВИНКА',
    bestsellerBadge: 'ХИТ',
    limitedBadge: 'ЛИМИТ',
    sizeGuideBtn: 'Таблица размеров колец',
    bespokeTag: 'JEWELLERY ATELIER',
    bespokeTitle: 'Уникальное украшение по вашему эскизу',
    bespokeDesc:
      'Создайте помолвочное кольцо, фамильную реликвию или эксклюзивный подарок: от 3D-моделирования до финальной закрепки камней.',
    bespokeName: 'Ваше имя',
    bespokePhone: 'Номер телефона',
    bespokeType: 'Тип украшения',
    bespokeMetal: 'Предпочитаемый металл',
    bespokeNotes: 'Пожелания по камням, гравировке или дизайну...',
    bespokeSubmit: 'Записаться на консультацию',
    bespokeSuccess: 'Заявка принята! Наш главный ювелир свяжется с вами в течение 15 минут.',
    craftTag: 'МАСТЕРСТВО И СТАНДАРТЫ',
    craftTitle: 'Почему выбирают JEWELLERY?',
    craft1Title: 'Подлинная проба',
    craft1Desc: 'Каждое изделие имеет государственное клеймо и паспорт качества.',
    craft2Title: 'Природные камни',
    craft2Desc: 'Только сертифицированные камни высокой чистоты и эталонной огранки.',
    craft3Title: 'Премиальная упаковка',
    craft3Desc: 'Бархатный футляр, сертификат подлинности и фирменный пакет в комплекте.',
    craft4Title: 'Бесплатный сервис',
    craft4Desc: 'Ультразвуковая чистка и полировка дважды в год бесплатно для наших клиентов.',
    reviewsTag: 'ДОВЕРИЕ КЛИЕНТОВ',
    reviewsTitle: 'Впечатления наших покупателей',
    cartTitle: 'Корзина покупок',
    cartEmpty: 'Ваша корзина пока пуста',
    cartEmptySub: 'Выберите понравившееся украшение из нашего каталога.',
    giftWrapLabel: 'Добавить бархатный подарочный футляр и открытку (Бесплатно)',
    engravingPlaceholder: 'Бесплатная внутренняя гравировка (например: A & M 2026)',
    cartSubtotal: 'Итоговая сумма:',
    cartShipping: 'Застрахованная доставка:',
    freeText: 'БЕСПЛАТНО',
    checkoutBtn: 'Оформить заказ',
    orderPlacedMsg: 'Ваш заказ успешно оформлен! Менеджер свяжется с вами в ближайшее время.',
    favTitle: 'Избранные украшения',
    favEmpty: 'Список избранного пуст',
    favEmptySub: 'Нажмите на иконку сердца на понравившемся изделии.',
    moveToCart: 'Перенести в корзину',
    modalSpecs: 'Характеристики изделия',
    modalMetal: 'Металл',
    modalStone: 'Основной камень',
    modalCarat: 'Вес камня',
    modalWeight: 'Вес изделия',
    modalSelectSize: 'Выберите размер:',
    sizeGuideTitle: 'Таблица определения размера кольца',
    sizeGuideDesc: 'Измерьте окружность пальца в миллиметрах и выберите соответствующий размер:',
    footerDesc:
      'Гармония высокого ювелирного искусства и современной эстетики. Флагманский бутик в центре Ташкента и безопасная доставка по всей стране.',
    footerNav: 'Разделы',
    footerService: 'Клиентский сервис',
    footerDelivery: 'Доставка и оплата',
    footerCare: 'Уход за украшениями',
    footerReturn: 'Обмен и гарантия',
    footerBoutique: 'Флагманский бутик',
    footerAddress: 'г. Ташкент, пр-т Амира Темура, 45',
    footerHours: 'Ежедневно: 10:00 – 21:00',
    footerNewsTitle: 'Закрытый клуб коллекционеров',
    footerNewsDesc: 'Узнавайте первыми о закрытых показах и новых коллекциях.',
    footerEmailPlaceholder: 'Ваш e-mail...',
    footerSubscribe: 'Подписаться',
    footerSubscribed: 'Спасибо! Вы подписаны на закрытые анонсы.',
    footerRights: '© 2026 JEWELLERY Fine Jewelry House. Все права защищены.',
  },
  en: {
    brandName: 'JEWELLERY',
    announcement: 'Complimentary insured delivery • 14K & 18K solid gold and GIA-certified natural diamonds',
    navCatalog: 'Catalog',
    navCollections: 'Collections',
    navBespoke: 'Bespoke Atelier',
    navCraft: 'Craft & Warranty',
    navReviews: 'Reviews',
    searchPlaceholder: 'Search rings, earrings, necklaces, or collections...',
    heroBadge: 'AUTUMN / WINTER 2026 COLLECTION',
    heroTitle: 'The Art of Timeless Elegance and Pure Brilliance',
    heroSubtitle:
      'Every piece is handcrafted by master jewelers using solid 18K gold, platinum, and ethically sourced GIA-certified gemstones.',
    heroPrimaryBtn: 'Explore Collection',
    heroSecondaryBtn: 'Bespoke Design',
    statYears: '18+ Years of Heritage',
    statCertified: '100% GIA & Hallmarked',
    statClients: '14,500+ Happy Clients',
    statWarranty: 'Lifetime Complimentary Care',
    categoriesTitle: 'Shop by Category',
    categoriesSubtitle: 'Curated fine jewelry silhouettes crafted for milestone moments and daily poise',
    catAll: 'All Pieces',
    catRings: 'Rings',
    catNecklaces: 'Necklaces',
    catEarrings: 'Earrings',
    catBracelets: 'Bracelets',
    catSets: 'Bridal Sets',
    catWatches: 'Timepieces',
    catalogTitle: 'Exclusive Fine Jewelry Catalog',
    catalogSubtitle: 'Filter by precious metal, gemstone, and price to discover your signature piece',
    filterMetal: 'Precious Metal:',
    metalAll: 'All Metals',
    metalYellowGold: '18K Yellow Gold',
    metalWhiteGold: '18K White Gold',
    metalRoseGold: '14K Rose Gold',
    metalPlatinum: 'Platinum 950',
    filterStone: 'Gemstone:',
    stoneAll: 'All Gemstones',
    stoneDiamond: 'Diamond',
    stoneEmerald: 'Emerald',
    stoneSapphire: 'Sapphire',
    stoneRuby: 'Ruby',
    stonePearl: 'Pearl',
    sortLabel: 'Sort by:',
    sortFeatured: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortNewest: 'New Arrivals',
    showingCount: 'pieces displayed',
    resetFilters: 'Reset Filters',
    noProductsTitle: 'No pieces found',
    noProductsDesc: 'Try adjusting your search query or active filter selections.',
    addToCart: 'Add to Bag',
    addedToCart: 'In Bag',
    quickView: 'Quick View',
    addToFav: 'Save to Wishlist',
    removeFromFav: 'Remove from Wishlist',
    newBadge: 'NEW',
    bestsellerBadge: 'ICONIC',
    limitedBadge: 'LIMITED',
    sizeGuideBtn: 'Ring Size Guide',
    bespokeTag: 'JEWELLERY ATELIER',
    bespokeTitle: 'A One-of-a-Kind Piece Tailored to Your Story',
    bespokeDesc:
      'Commission an engagement ring, heirloom creation, or bespoke gift—guided from 3D CAD rendering to final hand-setting.',
    bespokeName: 'Your Name',
    bespokePhone: 'Phone Number',
    bespokeType: 'Piece Type',
    bespokeMetal: 'Preferred Metal',
    bespokeNotes: 'Share gemstone preferences, engraving text, or design notes...',
    bespokeSubmit: 'Request Private Consultation',
    bespokeSuccess: 'Request received! Our head jeweler will contact you within 15 minutes.',
    craftTag: 'CRAFTSMANSHIP & STANDARDS',
    craftTitle: 'Why Choose JEWELLERY?',
    craft1Title: 'Hallmarked Purity',
    craft1Desc: 'Every creation carries an official state assay hallmark and certificate.',
    craft2Title: 'Natural Gemstones',
    craft2Desc: 'Strictly conflict-free, high-clarity stones with precision cut grades.',
    craft3Title: 'Signature Packaging',
    craft3Desc: 'Delivered in a velvet presentation box with dossier and gift bag.',
    craft4Title: 'Lifetime Care',
    craft4Desc: 'Complimentary ultrasonic cleaning and polishing twice every year.',
    reviewsTag: 'CLIENT TRUST',
    reviewsTitle: 'Words From Our Collectors',
    cartTitle: 'Shopping Bag',
    cartEmpty: 'Your shopping bag is currently empty',
    cartEmptySub: 'Explore our catalog to add your favorite fine jewelry creations.',
    giftWrapLabel: 'Include velvet gift box & handwritten note (Complimentary)',
    engravingPlaceholder: 'Complimentary inside engraving (e.g., A & M 2026)',
    cartSubtotal: 'Subtotal:',
    cartShipping: 'Insured Courier Delivery:',
    freeText: 'FREE',
    checkoutBtn: 'Proceed to Checkout',
    orderPlacedMsg: 'Your order has been placed! Our concierge will reach out shortly.',
    favTitle: 'Saved Wishlist',
    favEmpty: 'Your wishlist is empty',
    favEmptySub: 'Tap the heart icon on any piece to save it here.',
    moveToCart: 'Move to Bag',
    modalSpecs: 'Technical Specifications',
    modalMetal: 'Metal',
    modalStone: 'Primary Stone',
    modalCarat: 'Carat Weight',
    modalWeight: 'Total Weight',
    modalSelectSize: 'Select Size:',
    sizeGuideTitle: 'Ring Size Conversion Guide',
    sizeGuideDesc: 'Measure your finger circumference in millimeters to find your ideal fit:',
    footerDesc:
      'Where haute joaillerie heritage meets contemporary architectural lines. Visit our flagship boutique in Tashkent or enjoy insured nationwide delivery.',
    footerNav: 'Navigation',
    footerService: 'Client Care',
    footerDelivery: 'Shipping & Payment',
    footerCare: 'Jewelry Care Guide',
    footerReturn: 'Returns & Warranty',
    footerBoutique: 'Flagship Boutique',
    footerAddress: '45 Amir Temur Avenue, Tashkent',
    footerHours: 'Daily: 10:00 AM – 9:00 PM',
    footerNewsTitle: 'Collector’s Private Circle',
    footerNewsDesc: 'Receive early access to private trunk shows and limited editions.',
    footerEmailPlaceholder: 'Enter your email...',
    footerSubscribe: 'Subscribe',
    footerSubscribed: 'Welcome! You are now subscribed to private previews.',
    footerRights: '© 2026 JEWELLERY Fine Jewelry House. All rights reserved.',
  },
};

const JEWELRY_PRODUCTS = [
  {
    id: 'jw-101',
    category: 'rings',
    metal: 'whiteGold',
    stone: 'diamond',
    price: 2450,
    oldPrice: 2800,
    badge: 'bestseller',
    isNew: false,
    carat: '1.20 ct (D / VVS1)',
    weight: '4.8 g',
    sizes: ['16', '16.5', '17', '17.5', '18'],
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Solitaire Imperial Briliant Uzuk',
      ru: 'Кольцо Solitaire Imperial с бриллиантом',
      en: 'Solitaire Imperial Diamond Ring',
    },
    description: {
      uz: '750 probali oq oltindan ishlangan klassik 6 tishli toj va GIA sertifikatli oval briliant.',
      ru: 'Классическая корона из белого золота 750 пробы с овальным бриллиантом сертификата GIA.',
      en: 'Classic six-prong 18K white gold setting crowned with a GIA-certified oval brilliant diamond.',
    },
  },
  {
    id: 'jw-102',
    category: 'necklaces',
    metal: 'yellowGold',
    stone: 'emerald',
    price: 3190,
    oldPrice: null,
    badge: 'new',
    isNew: true,
    carat: '1.85 ct (Zambia)',
    weight: '8.4 g',
    sizes: ['40 cm', '42 cm', '45 cm'],
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Muzo Zumradli Riviera Marjon',
      ru: 'Колье Riviera с изумрудом Музо',
      en: 'Muzo Emerald Riviera Necklace',
    },
    description: {
      uz: '18 karatli sariq oltin zanjir va chuqur yashil rangdagi tabiiy zumrad kulon.',
      ru: 'Цепь из жёлтого золота 750 пробы с подвеской из природного насыщенного изумруда.',
      en: '18K yellow gold articulated chain suspending a vivid green natural emerald pendant.',
    },
  },
  {
    id: 'jw-103',
    category: 'earrings',
    metal: 'roseGold',
    stone: 'diamond',
    price: 1680,
    oldPrice: 1950,
    badge: 'bestseller',
    isNew: false,
    carat: '0.90 ct total',
    weight: '5.2 g',
    sizes: ['Standard'],
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Aurora Pavé Halqa Ziraklar',
      ru: 'Серьги-кольца Aurora Pavé',
      en: 'Aurora Pavé Halo Earrings',
    },
    description: {
      uz: '585 probali pushti oltin va 48 ta mayda briliantlar bilan bezatilgan nafis halqa ziraklar.',
      ru: 'Изящные серьги из розового золота 585 пробы, инкрустированные 48 бриллиантами.',
      en: '14K rose gold huggie hoops micro-pavé set with 48 conflict-free round diamonds.',
    },
  },
  {
    id: 'jw-104',
    category: 'bracelets',
    metal: 'yellowGold',
    stone: 'diamond',
    price: 4200,
    oldPrice: null,
    badge: 'limited',
    isNew: true,
    carat: '3.10 ct total',
    weight: '14.6 g',
    sizes: ['16 cm', '17 cm', '18 cm'],
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Tennis Étoile Briliant Bilaguzuk',
      ru: 'Теннисный браслет Étoile с бриллиантами',
      en: 'Tennis Étoile Diamond Bracelet',
    },
    description: {
      uz: 'Uzluksiz jilo beruvchi 62 ta bir xil o‘lchamdagi briliantlardan terilgan hashamatli tennis bilaguzuk.',
      ru: 'Роскошный теннисный браслет из 62 идеально подобранных бриллиантов в жёлтом золоте.',
      en: 'Fluid line bracelet featuring 62 matched round diamonds set in articulated 18K yellow gold.',
    },
  },
  {
    id: 'jw-105',
    category: 'rings',
    metal: 'platinum',
    stone: 'sapphire',
    price: 3890,
    oldPrice: 4300,
    badge: 'limited',
    isNew: false,
    carat: '2.15 ct (Ceylon)',
    weight: '6.9 g',
    sizes: ['16', '17', '17.5', '18.5'],
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Royal Ceylon Safir Uzuk',
      ru: 'Кольцо Royal с цейлонским сапфиром',
      en: 'Royal Ceylon Sapphire Ring',
    },
    description: {
      uz: '950 probali sof platina gardishda ko‘k Seylon safiri va yon tomonlarida baguette briliantlar.',
      ru: 'Чистая платина 950 пробы с васильковым цейлонским сапфиром и багетными бриллиантами.',
      en: 'Platinum 950 ring centered with a royal blue Ceylon sapphire flanked by tapered baguettes.',
    },
  },
  {
    id: 'jw-106',
    category: 'necklaces',
    metal: 'whiteGold',
    stone: 'pearl',
    price: 1450,
    oldPrice: null,
    badge: 'new',
    isNew: true,
    carat: '11.5 mm Akoya',
    weight: '19.2 g',
    sizes: ['42 cm', '45 cm'],
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Lumière Akoya Marvarid Marjoni',
      ru: 'Жемчужное колье Lumière Akoya',
      en: 'Lumière Akoya Pearl Strand',
    },
    description: {
      uz: 'Yaponiya dengiz marvaridlari va briliantli yashirin oq oltin qulfga ega klassik marjon.',
      ru: 'Отборный морской жемчуг Акойя с невидимым замком из белого золота и бриллиантом.',
      en: 'Lustrous Japanese Akoya pearls hand-knotted on silk with a diamond-clasp white gold lock.',
    },
  },
  {
    id: 'jw-107',
    category: 'earrings',
    metal: 'yellowGold',
    stone: 'ruby',
    price: 2790,
    oldPrice: 3100,
    badge: 'bestseller',
    isNew: false,
    carat: '1.70 ct (Burma)',
    weight: '6.1 g',
    sizes: ['Standard'],
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Crimson Velvet Yoqutli Ziraklar',
      ru: 'Серьги Crimson Velvet с рубинами',
      en: 'Crimson Velvet Ruby Drop Earrings',
    },
    description: {
      uz: 'Tabiiy qizil yoqutlar atrofida nozik briliant hoshiyali kechki tadbirlar uchun ziraklar.',
      ru: 'Вечерние серьги с природными рубинами в ореоле из искрящихся белых бриллиантов.',
      en: 'Evening drop earrings showcasing pigeon-blood rubies framed by a delicate diamond halo.',
    },
  },
  {
    id: 'jw-108',
    category: 'sets',
    metal: 'whiteGold',
    stone: 'diamond',
    price: 5400,
    oldPrice: 6100,
    badge: 'limited',
    isNew: true,
    carat: '3.65 ct total',
    weight: '16.4 g',
    sizes: ['16.5', '17', '17.5'],
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Celeste Nikoh va Tantanali To‘plam',
      ru: 'Свадебный гарнитур Celeste',
      en: 'Celeste Bridal Suite (Necklace & Earrings)',
    },
    description: {
      uz: 'Marjon, zirak va uzukdan iborat to‘liq zargarlik ansambli — unutilmas kunlar uchun.',
      ru: 'Полный ювелирный ансамбль из колье, серег и кольца для самых торжественных событий.',
      en: 'Complete matching ensemble of necklace, drop earrings, and ring crafted for grand occasions.',
    },
  },
  {
    id: 'jw-109',
    category: 'watches',
    metal: 'roseGold',
    stone: 'diamond',
    price: 6850,
    oldPrice: null,
    badge: 'limited',
    isNew: true,
    carat: '1.40 ct bezel',
    weight: '64.0 g',
    sizes: ['28 mm', '32 mm'],
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Geneve Constellation Oltin Soat',
      ru: 'Ювелирные часы Geneve Constellation',
      en: 'Geneve Constellation Diamond Timepiece',
    },
    description: {
      uz: 'Shveytsariya mexanizmi, sadaf siferblat va briliantlar bilan bezatilgan pushti oltin korpus.',
      ru: 'Швейцарский механизм, перламутровый циферблат и безель из розового золота с бриллиантами.',
      en: 'Swiss movement timepiece featuring a mother-of-pearl dial and diamond-set 18K rose gold bezel.',
    },
  },
  {
    id: 'jw-110',
    category: 'bracelets',
    metal: 'roseGold',
    stone: 'pearl',
    price: 1290,
    oldPrice: 1490,
    badge: null,
    isNew: false,
    carat: '8.5 mm Pearl',
    weight: '9.8 g',
    sizes: ['16 cm', '17.5 cm'],
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Seraphina Qattiq Manjet Bilaguzuk',
      ru: 'Жёсткий браслет-кафф Seraphina',
      en: 'Seraphina Open Cuff Bracelet',
    },
    description: {
      uz: 'Zamonaviy minimalistik dizayndagi pushti oltin manjet, uchida marvarid va briliant aksenti bilan.',
      ru: 'Современный минималистичный кафф из розового золота с жемчугом и бриллиантовым акцентом.',
      en: 'Architectural open cuff in warm rose gold tipped with a lustrous pearl and diamond solitaire.',
    },
  },
  {
    id: 'jw-111',
    category: 'rings',
    metal: 'yellowGold',
    stone: 'emerald',
    price: 2950,
    oldPrice: null,
    badge: 'new',
    isNew: true,
    carat: '1.50 ct Emerald Cut',
    weight: '5.5 g',
    sizes: ['16', '16.5', '17', '18'],
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Verdant Art-Deco Zumrad Uzuk',
      ru: 'Кольцо Verdant Art-Deco с изумрудом',
      en: 'Verdant Art-Deco Emerald Ring',
    },
    description: {
      uz: '1920-yillar arxitekturasidan ilhomlangan pog‘onali qirrali zumrad va sariq oltin uzuk.',
      ru: 'Вдохновлённое эстетикой ар-деко кольцо с изумрудом изумрудной огранки в жёлтом золоте.',
      en: 'Step-cut emerald ring inspired by 1920s geometry, handcrafted in rich 18K yellow gold.',
    },
  },
  {
    id: 'jw-112',
    category: 'necklaces',
    metal: 'platinum',
    stone: 'sapphire',
    price: 3640,
    oldPrice: 4000,
    badge: 'bestseller',
    isNew: false,
    carat: '1.90 ct Tear-drop',
    weight: '7.3 g',
    sizes: ['40 cm', '42 cm', '45 cm'],
    image: 'https://images.unsplash.com/photo-1601121141799-c70a18722766?auto=format&fit=crop&w=900&q=85',
    title: {
      uz: 'Nocturne Safir Tomchi Kulon',
      ru: 'Подвеска-капля Nocturne с сапфиром',
      en: 'Nocturne Sapphire Teardrop Pendant',
    },
    description: {
      uz: 'Platina zanjirda noksimon kesimli ko‘k safir va uchta markiz briliantli nafis kulon.',
      ru: 'Грушевидный синий сапфир под тремя бриллиантами огранки «маркиз» на платиновой цепи.',
      en: 'Pear-cut blue sapphire suspended beneath three marquise diamonds on a fine platinum chain.',
    },
  },
];

const REVIEWS_DATA = [
  {
    id: 'rev-1',
    name: 'Malika Karimova',
    city: 'Toshkent',
    rating: 5,
    piece: 'Solitaire Imperial Diamond Ring',
    text: {
      uz: 'Turmush o‘rtog‘im bilan aynan shu butikdan nikoh uzugi tanladik. GIA sertifikati, qadoqlanishi va ustalar munosabati eng yuqori darajada.',
      ru: 'Выбирали здесь помолвочное кольцо. Сертификат GIA, бархатная упаковка и внимание мастеров к деталям на высочайшем уровне.',
      en: 'We chose my engagement ring here. The GIA dossier, velvet presentation, and master craftsmanship exceeded every expectation.',
    },
  },
  {
    id: 'rev-2',
    name: 'Elena Rostova',
    city: 'Samarqand',
    rating: 5,
    piece: 'Muzo Emerald Riviera Necklace',
    text: {
      uz: 'Zumradning rangi va jilosi hayotda suratdagidan ham go‘zal. Sug‘urtalangan kuryer 24 soat ichida eshigimgacha yetkazib berdi.',
      ru: 'Оттенок и глубина изумруда вживую ещё прекраснее, чем на фото. Застрахованный курьер доставил заказ за 24 часа.',
      en: 'The emerald hue and fire are even more captivating in person. Insured courier delivery arrived at my door within 24 hours.',
    },
  },
  {
    id: 'rev-3',
    name: 'Jasur Abdullayev',
    city: 'Toshkent',
    rating: 5,
    piece: 'Bespoke Atelier Order',
    text: {
      uz: 'Individual buyurtma asosida ichki gravyurali bilaguzuk yasatdik. 3D-maketni 2 kunda ko‘rsatishdi, natija esa san’at asari!',
      ru: 'Заказывали браслет с индивидуальной гравировкой. 3D-макет показали через 2 дня, а готовое изделие — настоящее произведение искусства!',
      en: 'Commissioned a custom engraved bracelet through the Atelier. We approved the 3D render in two days and the final piece is pure art.',
    },
  },
];

const RING_SIZES_TABLE = [
  { ruSize: '15.5', usSize: '5', euSize: '49', circumference: '49.0 mm' },
  { ruSize: '16.0', usSize: '5.5', euSize: '50', circumference: '50.3 mm' },
  { ruSize: '16.5', usSize: '6', euSize: '52', circumference: '51.8 mm' },
  { ruSize: '17.0', usSize: '6.5', euSize: '53', circumference: '53.4 mm' },
  { ruSize: '17.5', usSize: '7.5', euSize: '55', circumference: '55.0 mm' },
  { ruSize: '18.0', usSize: '8', euSize: '57', circumference: '56.5 mm' },
  { ruSize: '18.5', usSize: '8.5', euSize: '58', circumference: '58.1 mm' },
];

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('jewellery_lang') || 'uz');
  const [theme, setTheme] = useState(() => localStorage.getItem('jewellery_theme') || 'light');

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('jewellery_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('jewellery_favs');
      return saved ? JSON.parse(saved) : ['jw-101', 'jw-102'];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMetal, setSelectedMetal] = useState('all');
  const [selectedStone, setSelectedStone] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedModalSize, setSelectedModalSize] = useState('');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const [giftWrap, setGiftWrap] = useState(true);
  const [engravingText, setEngravingText] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [bespokeForm, setBespokeForm] = useState({
    name: '',
    phone: '',
    type: 'rings',
    metal: 'whiteGold',
    notes: '',
  });
  const [bespokeSubmitted, setBespokeSubmitted] = useState(false);

  const catalogRef = useRef(null);
  const bespokeRef = useRef(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  useEffect(() => {
    localStorage.setItem('jewellery_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('jewellery_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('jewellery_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('jewellery_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedCategory, selectedMetal, selectedStone, sortBy, searchQuery]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleToggleFavorite = (productId) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? t.removeFromFav : t.addToFav);
      return updated;
    });
  };

  const handleAddToCart = (product, chosenSize) => {
    const sizeToUse = chosenSize || product.sizes[0] || 'Standard';
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.selectedSize === sizeToUse
      );
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex] = {
          ...copy[existingIndex],
          quantity: copy[existingIndex].quantity + 1,
        };
        return copy;
      }
      return [
        ...prev,
        {
          ...product,
          selectedSize: sizeToUse,
          quantity: 1,
        },
      ];
    });
    setCheckoutSuccess(false);
    showToast(`${product.title[lang]} — ${t.addedToCart}`);
  };

  const handleUpdateQuantity = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.selectedSize === size) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const handleRemoveCartItem = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.selectedSize === size)));
  };

  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setSelectedModalSize(product.sizes[0] || 'Standard');
  };

  const filteredProducts = useMemo(() => {
    return JEWELRY_PRODUCTS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesMetal = selectedMetal === 'all' || item.metal === selectedMetal;
      const matchesStone = selectedStone === 'all' || item.stone === selectedStone;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title[lang].toLowerCase().includes(q) ||
        item.description[lang].toLowerCase().includes(q) ||
        item.stone.toLowerCase().includes(q);
      return matchesCat && matchesMetal && matchesStone && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      if (sortBy === 'newest') return Number(b.isNew) - Number(a.isNew);
      return 0;
    });
  }, [selectedCategory, selectedMetal, selectedStone, searchQuery, sortBy, lang]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const favoriteProducts = useMemo(
    () => JEWELRY_PRODUCTS.filter((p) => favorites.includes(p.id)),
    [favorites]
  );

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedMetal('all');
    setSelectedStone('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutSuccess(true);
    setCart([]);
    setEngravingText('');
  };

  const handleBespokeSubmit = (e) => {
    e.preventDefault();
    if (!bespokeForm.name.trim() || !bespokeForm.phone.trim()) return;
    setBespokeSubmitted(true);
    setBespokeForm({
      name: '',
      phone: '',
      type: 'rings',
      metal: 'whiteGold',
      notes: '',
    });
    setTimeout(() => setBespokeSubmitted(false), 6000);
  };

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const CATEGORIES_LIST = [
    {
      key: 'rings',
      label: t.catRings,
      count: '42',
      img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'necklaces',
      label: t.catNecklaces,
      count: '36',
      img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'earrings',
      label: t.catEarrings,
      count: '54',
      img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'bracelets',
      label: t.catBracelets,
      count: '28',
      img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'sets',
      label: t.catSets,
      count: '15',
      img: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'watches',
      label: t.catWatches,
      count: '12',
      img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div className={`jewellery-app theme-${theme}`}>
      {toastMessage && (
        <div className="toast-banner" role="status">
          <span className="toast-diamond">◆</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={totalCartItems}
        favCount={favorites.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFav={() => setIsFavOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToSection(catalogRef);
        }}
      />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content animate-slide-up">
            <span className="hero-eyebrow">{t.heroBadge}</span>
            <h1 className="hero-title">{t.heroTitle}</h1>
            <p className="hero-subtitle">{t.heroSubtitle}</p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-solid-gold"
                onClick={() => scrollToSection(catalogRef)}
              >
                {t.heroPrimaryBtn}
              </button>
              <button
                type="button"
                className="btn-outline-emerald"
                onClick={() => scrollToSection(bespokeRef)}
              >
                {t.heroSecondaryBtn}
              </button>
            </div>
          </div>

          <div className="hero-showcase animate-fade-in">
            <div className="hero-main-frame">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1100&q=85"
                alt="Jewellery High Jewelry Showcase"
                className="hero-main-img"
              />
              <div className="hero-floating-tag">
                <span className="tag-title">HAUTE JOAILLERIE</span>
                <span className="tag-sub">750 GOLD • GIA CERTIFIED</span>
              </div>
            </div>
          </div>
        </div>

        {/* SOLID TRUST STRIP */}
        <div className="trust-strip">
          <div className="trust-grid">
            <div className="trust-item">
              <span className="trust-icon">✦</span>
              <span>{t.statYears}</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">◈</span>
              <span>{t.statCertified}</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">❖</span>
              <span>{t.statClients}</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✧</span>
              <span>{t.statWarranty}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SHOWCASE */}
      <section id="collections" className="categories-section reveal-on-scroll">
        <div className="section-inner">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">{t.categoriesTitle}</h2>
              <p className="section-subtitle">{t.categoriesSubtitle}</p>
            </div>
            <button
              type="button"
              className="btn-text-link"
              onClick={() => setIsSizeGuideOpen(true)}
            >
              {t.sizeGuideBtn} →
            </button>
          </div>

          <div className="categories-grid">
            {CATEGORIES_LIST.map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`category-tile ${selectedCategory === cat.key ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat.key);
                  scrollToSection(catalogRef);
                }}
              >
                <div className="category-img-wrap">
                  <img src={cat.img} alt={cat.label} loading="lazy" />
                </div>
                <div className="category-meta">
                  <span className="category-name">{cat.label}</span>
                  <span className="category-count">{cat.count}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CATALOG SECTION */}
      <section id="catalog" ref={catalogRef} className="catalog-section">
        <div className="section-inner">
          <div className="catalog-top-bar reveal-on-scroll">
            <div>
              <h2 className="section-title">{t.catalogTitle}</h2>
              <p className="section-subtitle">{t.catalogSubtitle}</p>
            </div>
            <div className="catalog-counter-box">
              <strong>{filteredProducts.length}</strong> {t.showingCount}
            </div>
          </div>

          {/* CATEGORY TABS */}
          <div className="filter-tabs-bar">
            {[
              { id: 'all', label: t.catAll },
              { id: 'rings', label: t.catRings },
              { id: 'necklaces', label: t.catNecklaces },
              { id: 'earrings', label: t.catEarrings },
              { id: 'bracelets', label: t.catBracelets },
              { id: 'sets', label: t.catSets },
              { id: 'watches', label: t.catWatches },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`filter-pill ${selectedCategory === tab.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* DETAILED SELECT CONTROLS */}
          <div className="filter-controls-bar">
            <div className="control-group">
              <label htmlFor="metal-select">{t.filterMetal}</label>
              <select
                id="metal-select"
                value={selectedMetal}
                onChange={(e) => setSelectedMetal(e.target.value)}
              >
                <option value="all">{t.metalAll}</option>
                <option value="yellowGold">{t.metalYellowGold}</option>
                <option value="whiteGold">{t.metalWhiteGold}</option>
                <option value="roseGold">{t.metalRoseGold}</option>
                <option value="platinum">{t.metalPlatinum}</option>
              </select>
            </div>

            <div className="control-group">
              <label htmlFor="stone-select">{t.filterStone}</label>
              <select
                id="stone-select"
                value={selectedStone}
                onChange={(e) => setSelectedStone(e.target.value)}
              >
                <option value="all">{t.stoneAll}</option>
                <option value="diamond">{t.stoneDiamond}</option>
                <option value="emerald">{t.stoneEmerald}</option>
                <option value="sapphire">{t.stoneSapphire}</option>
                <option value="ruby">{t.stoneRuby}</option>
                <option value="pearl">{t.stonePearl}</option>
              </select>
            </div>

            <div className="control-group">
              <label htmlFor="sort-select">{t.sortLabel}</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="priceAsc">{t.sortPriceAsc}</option>
                <option value="priceDesc">{t.sortPriceDesc}</option>
                <option value="newest">{t.sortNewest}</option>
              </select>
            </div>

            {(selectedCategory !== 'all' ||
              selectedMetal !== 'all' ||
              selectedStone !== 'all' ||
              searchQuery.trim() !== '') && (
              <button type="button" className="btn-reset-filters" onClick={resetAllFilters}>
                ✕ {t.resetFilters}
              </button>
            )}
          </div>

          {/* PRODUCTS GRID */}
          {filteredProducts.length === 0 ? (
            <div className="empty-catalog-box">
              <h3>{t.noProductsTitle}</h3>
              <p>{t.noProductsDesc}</p>
              <button type="button" className="btn-solid-gold" onClick={resetAllFilters}>
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  t={t}
                  index={idx}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={() => handleToggleFavorite(product.id)}
                  onAddToCart={() => handleAddToCart(product)}
                  onQuickView={() => openQuickView(product)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BESPOKE ATELIER SECTION */}
      <section id="bespoke" ref={bespokeRef} className="bespoke-section reveal-on-scroll">
        <div className="bespoke-container">
          <div className="bespoke-visual">
            <img
              src="https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=1000&q=85"
              alt="Bespoke Jewelry Crafting"
            />
          </div>
          <div className="bespoke-form-panel">
            <span className="section-tag">{t.bespokeTag}</span>
            <h2 className="section-title">{t.bespokeTitle}</h2>
            <p className="section-subtitle">{t.bespokeDesc}</p>

            {bespokeSubmitted ? (
              <div className="bespoke-success-card">
                <span className="success-check">✓</span>
                <p>{t.bespokeSuccess}</p>
              </div>
            ) : (
              <form className="bespoke-form" onSubmit={handleBespokeSubmit}>
                <div className="form-row-two">
                  <input
                    type="text"
                    required
                    placeholder={t.bespokeName}
                    value={bespokeForm.name}
                    onChange={(e) => setBespokeForm({ ...bespokeForm, name: e.target.value })}
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t.bespokePhone}
                    value={bespokeForm.phone}
                    onChange={(e) => setBespokeForm({ ...bespokeForm, phone: e.target.value })}
                  />
                </div>
                <div className="form-row-two">
                  <select
                    value={bespokeForm.type}
                    onChange={(e) => setBespokeForm({ ...bespokeForm, type: e.target.value })}
                  >
                    <option value="rings">{t.catRings}</option>
                    <option value="necklaces">{t.catNecklaces}</option>
                    <option value="earrings">{t.catEarrings}</option>
                    <option value="bracelets">{t.catBracelets}</option>
                    <option value="sets">{t.catSets}</option>
                  </select>
                  <select
                    value={bespokeForm.metal}
                    onChange={(e) => setBespokeForm({ ...bespokeForm, metal: e.target.value })}
                  >
                    <option value="whiteGold">{t.metalWhiteGold}</option>
                    <option value="yellowGold">{t.metalYellowGold}</option>
                    <option value="roseGold">{t.metalRoseGold}</option>
                    <option value="platinum">{t.metalPlatinum}</option>
                  </select>
                </div>
                <textarea
                  rows="3"
                  placeholder={t.bespokeNotes}
                  value={bespokeForm.notes}
                  onChange={(e) => setBespokeForm({ ...bespokeForm, notes: e.target.value })}
                />
                <button type="submit" className="btn-solid-gold full-width">
                  {t.bespokeSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CRAFTSMANSHIP & GUARANTEES */}
      <section id="craft" className="craft-section reveal-on-scroll">
        <div className="section-inner">
          <div className="centered-heading">
            <span className="section-tag">{t.craftTag}</span>
            <h2 className="section-title">{t.craftTitle}</h2>
          </div>

          <div className="craft-grid">
            <div className="craft-card">
              <div className="craft-num">01</div>
              <h3>{t.craft1Title}</h3>
              <p>{t.craft1Desc}</p>
            </div>
            <div className="craft-card">
              <div className="craft-num">02</div>
              <h3>{t.craft2Title}</h3>
              <p>{t.craft2Desc}</p>
            </div>
            <div className="craft-card">
              <div className="craft-num">03</div>
              <h3>{t.craft3Title}</h3>
              <p>{t.craft3Desc}</p>
            </div>
            <div className="craft-card">
              <div className="craft-num">04</div>
              <h3>{t.craft4Title}</h3>
              <p>{t.craft4Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="reviews-section reveal-on-scroll">
        <div className="section-inner">
          <div className="centered-heading">
            <span className="section-tag">{t.reviewsTag}</span>
            <h2 className="section-title">{t.reviewsTitle}</h2>
          </div>

          <div className="reviews-grid">
            {REVIEWS_DATA.map((rev) => (
              <article key={rev.id} className="review-card">
                <div className="review-stars">{'★'.repeat(rev.rating)}</div>
                <p className="review-quote">“{rev.text[lang]}”</p>
                <div className="review-author-row">
                  <div>
                    <strong>{rev.name}</strong>
                    <span> • {rev.city}</span>
                  </div>
                  <span className="review-piece">{rev.piece}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK VIEW MODAL */}
      {quickViewProduct && (
        <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)}>
          <div className="modal-box quick-view-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <div className="qv-grid">
              <div className="qv-image-col">
                <img src={quickViewProduct.image} alt={quickViewProduct.title[lang]} />
              </div>
              <div className="qv-details-col">
                <span className="qv-category-label">
                  {t[`cat${quickViewProduct.category.charAt(0).toUpperCase() + quickViewProduct.category.slice(1)}`]}
                </span>
                <h2>{quickViewProduct.title[lang]}</h2>
                <div className="qv-price-row">
                  <span className="qv-price">${quickViewProduct.price.toLocaleString()}</span>
                  {quickViewProduct.oldPrice && (
                    <span className="qv-old-price">${quickViewProduct.oldPrice.toLocaleString()}</span>
                  )}
                </div>
                <p className="qv-desc">{quickViewProduct.description[lang]}</p>

                <div className="qv-specs-table">
                  <h4>{t.modalSpecs}</h4>
                  <div className="spec-row">
                    <span>{t.modalMetal}:</span>
                    <strong>
                      {t[`metal${quickViewProduct.metal.charAt(0).toUpperCase() + quickViewProduct.metal.slice(1)}`]}
                    </strong>
                  </div>
                  <div className="spec-row">
                    <span>{t.modalStone}:</span>
                    <strong>
                      {t[`stone${quickViewProduct.stone.charAt(0).toUpperCase() + quickViewProduct.stone.slice(1)}`]}
                    </strong>
                  </div>
                  <div className="spec-row">
                    <span>{t.modalCarat}:</span>
                    <strong>{quickViewProduct.carat}</strong>
                  </div>
                  <div className="spec-row">
                    <span>{t.modalWeight}:</span>
                    <strong>{quickViewProduct.weight}</strong>
                  </div>
                </div>

                <div className="qv-sizes">
                  <div className="qv-sizes-head">
                    <span>{t.modalSelectSize}</span>
                    {quickViewProduct.category === 'rings' && (
                      <button
                        type="button"
                        className="inline-link-btn"
                        onClick={() => setIsSizeGuideOpen(true)}
                      >
                        {t.sizeGuideBtn}
                      </button>
                    )}
                  </div>
                  <div className="size-pills">
                    {quickViewProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`size-pill ${selectedModalSize === sz ? 'active' : ''}`}
                        onClick={() => setSelectedModalSize(sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="qv-actions">
                  <button
                    type="button"
                    className="btn-solid-gold flex-1"
                    onClick={() => {
                      handleAddToCart(quickViewProduct, selectedModalSize);
                      setQuickViewProduct(null);
                    }}
                  >
                    {t.addToCart}
                  </button>
                  <button
                    type="button"
                    className={`btn-fav-square ${favorites.includes(quickViewProduct.id) ? 'active' : ''}`}
                    onClick={() => handleToggleFavorite(quickViewProduct.id)}
                  >
                    {favorites.includes(quickViewProduct.id) ? '♥' : '♡'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RING SIZE GUIDE MODAL */}
      {isSizeGuideOpen && (
        <div className="modal-backdrop" onClick={() => setIsSizeGuideOpen(false)}>
          <div className="modal-box size-guide-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setIsSizeGuideOpen(false)}
            >
              ✕
            </button>
            <h3>{t.sizeGuideTitle}</h3>
            <p className="size-guide-desc">{t.sizeGuideDesc}</p>
            <table className="size-table">
              <thead>
                <tr>
                  <th>RU / UZ</th>
                  <th>US</th>
                  <th>EU</th>
                  <th>MM</th>
                </tr>
              </thead>
              <tbody>
                {RING_SIZES_TABLE.map((row) => (
                  <tr key={row.ruSize}>
                    <td>
                      <strong>{row.ruSize}</strong>
                    </td>
                    <td>{row.usSize}</td>
                    <td>{row.euSize}</td>
                    <td>{row.circumference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <aside className="side-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>
                {t.cartTitle} ({totalCartItems})
              </h3>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="drawer-body">
              {checkoutSuccess ? (
                <div className="checkout-done-box">
                  <div className="done-diamond">◆</div>
                  <p>{t.orderPlacedMsg}</p>
                </div>
              ) : cart.length === 0 ? (
                <div className="drawer-empty">
                  <h4>{t.cartEmpty}</h4>
                  <p>{t.cartEmptySub}</p>
                </div>
              ) : (
                <>
                  <div className="cart-items-list">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.selectedSize}`} className="cart-item-row">
                        <img src={item.image} alt={item.title[lang]} />
                        <div className="cart-item-info">
                          <h4>{item.title[lang]}</h4>
                          <span className="cart-item-meta">
                            Size: {item.selectedSize} • ${item.price.toLocaleString()}
                          </span>
                          <div className="cart-qty-controls">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, item.selectedSize, -1)}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, item.selectedSize, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => handleRemoveCartItem(item.id, item.selectedSize)}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-extras">
                    <label className="gift-checkbox">
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                      />
                      <span>{t.giftWrapLabel}</span>
                    </label>
                    <input
                      type="text"
                      className="engraving-input"
                      placeholder={t.engravingPlaceholder}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && !checkoutSuccess && (
              <div className="drawer-footer">
                <div className="summary-line">
                  <span>{t.cartShipping}</span>
                  <strong className="free-badge">{t.freeText}</strong>
                </div>
                <div className="summary-line total">
                  <span>{t.cartSubtotal}</span>
                  <strong>${cartSubtotal.toLocaleString()}</strong>
                </div>
                <button
                  type="button"
                  className="btn-solid-gold full-width"
                  onClick={handleCheckout}
                >
                  {t.checkoutBtn}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* FAVORITES DRAWER */}
      {isFavOpen && (
        <div className="drawer-backdrop" onClick={() => setIsFavOpen(false)}>
          <aside className="side-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>
                {t.favTitle} ({favoriteProducts.length})
              </h3>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setIsFavOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="drawer-body">
              {favoriteProducts.length === 0 ? (
                <div className="drawer-empty">
                  <h4>{t.favEmpty}</h4>
                  <p>{t.favEmptySub}</p>
                </div>
              ) : (
                <div className="cart-items-list">
                  {favoriteProducts.map((item) => (
                    <div key={item.id} className="cart-item-row">
                      <img src={item.image} alt={item.title[lang]} />
                      <div className="cart-item-info">
                        <h4>{item.title[lang]}</h4>
                        <span className="cart-item-meta">${item.price.toLocaleString()}</span>
                        <button
                          type="button"
                          className="btn-move-cart"
                          onClick={() => {
                            handleAddToCart(item);
                            setIsFavOpen(false);
                            setIsCartOpen(true);
                          }}
                        >
                          {t.moveToCart}
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => handleToggleFavorite(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      <Footer
        t={t}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          scrollToSection(catalogRef);
        }}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />
    </div>
  );
}