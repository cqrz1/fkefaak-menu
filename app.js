const IMG_BASE = "assets/img/t/";

const UI_TEXT = {
  ar: {
    docTitle: "على كيفك — منيو فلافل وشاورما وزيادة والطلب عبر واتساب",
    stripHeritage: "منذ ٢٠١٣م · ١٠ فروع بالأحساء والخبر · يومياً ٥ صباحاً – ٣ صباحاً",
    stripTax: "الأسعار شاملة ضريبة القيمة المضافة ١٥٪",
    brandName: "على كيفك",
    brandSub: "فلافل وشاورما وزيادة",
    navMenu: "المنيو",
    navBranches: "الفروع (10)",
    langBtn: "EN",
    headerCart: "السلة",
    heroPill: "الأحساء والخبر · منذ ٢٠١٣م",
    heroTitleHTML: 'ألذ فلافل وشاورما <span class="highlight-mark">على كيف كيفك</span>',
    heroDesc: "تصفّح قائمة الطعام الكاملة بالأسعار والسعرات، اختر أصنافك، وأرسل طلبك مباشرة إلى واتساب أقرب فرع لك بدون أي عمولات وسطاء.",
    heroBrowse: "تصفح المنيو",
    heroBranches: "اختر فرعك (10 فروع)",
    statHoursLabel: "ساعات العمل",
    statHoursVal: "٥ ص – ٣ ص يومياً",
    statBranchesLabel: "الفروع",
    statBranchesVal: "٨ بالأحساء · ٢ بالخبر",
    statBonatLabel: "مكافآت بونات",
    statBonatVal: "فلافل مجاني لأول تسجيل",
    showcaseTag1: "طازجة من القلاية",
    showcaseTitle1: "فلافل على كيفك",
    showcaseTag2: "شاورما دجاج",
    showcaseTag3: "برجر الخرافي",
    menuOverline: "قائمة الطعام",
    menuTitle: "اختر وجبتك على كيفك",
    searchPlaceholder: "ابحث في المنيو... شاورما، فلافل، مرجوجة، خرافي",
    searchAria: "ابحث في المنيو",
    bonatBadge: "برنامج الولاء · Bonat",
    bonatTitle: "كل طلب يقرّبك من مكافأتك",
    bonatDesc: "سجّل رقم جوالك لأول مرة عند الكاشير واحصل على ساندوتش فلافل مجاني، واجمع نقاطك في بونات لاستبدالها بوجبات مجانية (فلافل ٧٥ نقطة · برجر ٣٢٠ نقطة · صحن حمص).",
    appsBadge: "متوفرون أيضاً عبر",
    appsTitle: "تطبيقات التوصيل",
    appsDesc: "الطلب المباشر عبر واتساب الفروع يوفّر لك سعر المنيو الأصلي، كما نتواجد على تطبيقات التوصيل:",
    branchesOverline: "في خدمتكم يومياً ٥ ص – ٣ ص",
    branchesTitle: "فروعنا وأرقام التواصل (١٠ فروع)",
    cityAll: "الكل (10)",
    cityAhsa: "الأحساء (8)",
    cityKhobar: "الخبر (2)",
    miniAll: "الكل",
    miniAhsa: "الأحساء",
    miniKhobar: "الخبر",
    followLabel: "تابعونا على:",
    footerNote: "تصميم مقترح · نموذج تجريبي للمنيو والطلب المباشر لمطعم على كيفك فلافل وشاورما وزيادة. الأسعار الرسمية المثبتة من قائمة إنستغرام شاملة ضريبة القيمة المضافة ١٥٪.",
    currency: "ر.س",
    kcal: "سعرة",
    from: "ابتداءً من",
    addBtn: "أضف",
    chooseSizeBtn: "اختر الحجم",
    itemsWord: "أصناف",
    emptySearch: "ما لقينا صنف يطابق بحثك.. جرّب كلمة ثانية مثل شاورما أو فلافل.",
    variantsLabel: "اختر الحجم / النوع:",
    addToCart: (price) => `أضف للسلة · ${price} ر.س`,
    addedToast: (name) => `تمت إضافة "${name}" للسلة`,
    cartTitle: "سلة الطلبات",
    cartSub: "تُرسل رسالة مرتبة على واتساب الفرع المختار",
    cartEmpty: "السلة فاضية حالياً. أضف وجباتك المفضلة من المنيو وراح تتجمّع هنا.",
    pickerTitle: "اختر الفرع لاستلام الطلب:",
    pickerHintEmpty: "اختر أحد الفروع العشرة عشان نوجّه طلبك مباشرة لرقم الفرع.",
    pickerHintReady: (branchName, phone) => `سيُفتح واتساب فرع (${branchName}) على الرقم ${phone} برسالة طلب مرتّبة — اضغط إرسال فقط.`,
    cartTotalLabel: "الإجمالي (شامل الضريبة ١٥٪)",
    sendWa: "إرسال الطلب على واتساب",
    viewCart: "عرض السلة",
    mobileSummary: (qty) => `${qty} ${qty === 1 ? "صنف" : "أصناف"}`,
    map: "الموقع",
    call: "اتصال",
    cityNames: { ahsa: "الأحساء", khobar: "الخبر" },
    waBranch: "الفرع",
    waOrder: "الطلب",
    waTotal: "الإجمالي (شامل الضريبة 15%)",
    waName: "الاسم:",
    waAddress: "العنوان:",
    close: "إغلاق",
    appsList: ["هنقرستيشن", "جاهز", "كيتا", "نينجا", "مرسول", "تويو"]
  },
  en: {
    docTitle: "Ala Kaifak — Falafel, Shawarma & More Menu & WhatsApp Order",
    stripHeritage: "Since 2013 · 10 Branches in Al-Ahsa & Al-Khobar · Daily 5 AM – 3 AM",
    stripTax: "All prices include 15% VAT",
    brandName: "Ala Kaifak",
    brandSub: "Falafel, Shawarma & More",
    navMenu: "Menu",
    navBranches: "Branches (10)",
    langBtn: "عربي",
    headerCart: "Cart",
    heroPill: "Al-Ahsa & Al-Khobar · Since 2013",
    heroTitleHTML: 'Crispy Falafel & Shawarma <span class="highlight-mark">Just Your Way</span>',
    heroDesc: "Browse our full menu with prices and calories, pick your items, and send your order directly to your nearest branch on WhatsApp with zero aggregator fees.",
    heroBrowse: "Browse Menu",
    heroBranches: "Choose Branch (10)",
    statHoursLabel: "Opening Hours",
    statHoursVal: "5 AM – 3 AM Daily",
    statBranchesLabel: "Locations",
    statBranchesVal: "8 Al-Ahsa · 2 Al-Khobar",
    statBonatLabel: "Bonat Loyalty",
    statBonatVal: "Free Falafel on 1st Sign-up",
    showcaseTag1: "Fresh & Crispy",
    showcaseTitle1: "Signature Falafel",
    showcaseTag2: "Chicken Shawarma",
    showcaseTag3: "Al-Khurafi Burger",
    menuOverline: "Our Menu",
    menuTitle: "Order Just the Way You Like",
    searchPlaceholder: "Search menu... shawarma, falafel, marjouja, khurafi",
    searchAria: "Search menu",
    bonatBadge: "Loyalty Rewards · Bonat",
    bonatTitle: "Every Order Brings Rewards Closer",
    bonatDesc: "Register your mobile at the cashier for a free falafel sandwich on your first sign-up, and collect Bonat points for free meals (Falafel 75 pts · Burger 320 pts · Hummus Plate).",
    appsBadge: "Also Available On",
    appsTitle: "Delivery Platforms",
    appsDesc: "Direct WhatsApp branch ordering keeps in-store menu prices, and we are also available on:",
    branchesOverline: "Serving You Daily 5 AM – 3 AM",
    branchesTitle: "Our Branches & Contact Numbers (10)",
    cityAll: "All (10)",
    cityAhsa: "Al-Ahsa (8)",
    cityKhobar: "Al-Khobar (2)",
    miniAll: "All",
    miniAhsa: "Al-Ahsa",
    miniKhobar: "Al-Khobar",
    followLabel: "Follow us:",
    footerNote: "Proposed interactive menu & direct WhatsApp ordering demo for Ala Kaifak Falafel & Shawarma. Official Instagram highlight prices include 15% VAT.",
    currency: "SAR",
    kcal: "kcal",
    from: "From",
    addBtn: "Add",
    chooseSizeBtn: "Select Size",
    itemsWord: "items",
    emptySearch: "No matching dishes found. Try searching for shawarma, falafel, or burger.",
    variantsLabel: "Choose Size / Option:",
    addToCart: (price) => `Add to Cart · ${price} SAR`,
    addedToast: (name) => `Added "${name}" to cart`,
    cartTitle: "Your Order Cart",
    cartSub: "Sends a formatted order directly to your chosen branch on WhatsApp",
    cartEmpty: "Your cart is empty. Pick dishes from the menu and they will appear here.",
    pickerTitle: "Select Branch for Your Order:",
    pickerHintEmpty: "Choose one of our 10 branches to route your WhatsApp order directly.",
    pickerHintReady: (branchName, phone) => `Opens WhatsApp for ${branchName} (${phone}) with a ready order message — just tap Send.`,
    cartTotalLabel: "Total (incl. 15% VAT)",
    sendWa: "Send Order on WhatsApp",
    viewCart: "View Cart",
    mobileSummary: (qty) => `${qty} ${qty === 1 ? "item" : "items"}`,
    map: "Directions",
    call: "Call",
    cityNames: { ahsa: "Al-Ahsa", khobar: "Al-Khobar" },
    waBranch: "Branch",
    waOrder: "Order",
    waTotal: "Total (incl. 15% VAT)",
    waName: "Name:",
    waAddress: "Address:",
    close: "Close",
    appsList: ["HungerStation", "Jahez", "Keeta", "Ninja", "Mrsool", "ToYou"]
  }
};

const BRANCHES = [
  {
    id: "ahsa-nuzhah",
    city: "ahsa",
    name: { ar: "الأحساء — النزهة (المبرز)", en: "Al-Ahsa — Al-Nuzhah (Al-Mubarraz)" },
    short: { ar: "النزهة", en: "Al-Nuzhah" },
    addr: { ar: "طريق الأمير مشعل، حي النزهة، المبرز", en: "Al Amir Mishal Rd, Al Nuzha, Al Mubarraz" },
    phone: "0538530111",
    map: "https://maps.app.goo.gl/C7FPPk6j5mTcfUuz7"
  },
  {
    id: "ahsa-hazm",
    city: "ahsa",
    name: { ar: "الأحساء — الحزم (المبرز)", en: "Al-Ahsa — Al-Hazm (Al-Mubarraz)" },
    short: { ar: "الحزم", en: "Al-Hazm" },
    addr: { ar: "شارع الملك فيصل، الحزم الشمالي، المبرز", en: "King Faisal St, Alhazm Al Shimali, Al Mubarraz" },
    phone: "0554723859",
    map: "https://maps.app.goo.gl/St394CbRuecEjnYP7"
  },
  {
    id: "ahsa-sulaymaniyah",
    city: "ahsa",
    name: { ar: "الأحساء — السلمانية (الهفوف)", en: "Al-Ahsa — Al-Sulaymaniyah (Al-Hofuf)" },
    short: { ar: "السلمانية", en: "Al-Sulaymaniyah" },
    addr: { ar: "السلمانية، المعلمين الغربية، الهفوف", en: "Al-Sulaymaniyah, Al-Muallimin West, Al Hofuf" },
    phone: "0537574744",
    map: "https://maps.app.goo.gl/rfUG8HwmgLFYzs6P8"
  },
  {
    id: "ahsa-mahdood",
    city: "ahsa",
    name: { ar: "الأحساء — المحدود (الهفوف)", en: "Al-Ahsa — Al-Mahdood (Al-Hofuf)" },
    short: { ar: "المحدود", en: "Al-Mahdood" },
    addr: { ar: "حي المحدود، الحوراء، الهفوف", en: "Al-Mahdood, Alhawra, Al Hofuf" },
    phone: "0534430342",
    map: "https://maps.app.goo.gl/D5ik8FjfYo9KvpeT6"
  },
  {
    id: "ahsa-nayfiyah",
    city: "ahsa",
    name: { ar: "الأحساء — النايفية (جنوب الهفوف)", en: "Al-Ahsa — Al-Nayfiyah (South Hofuf)" },
    short: { ar: "النايفية", en: "Al-Nayfiyah" },
    addr: { ar: "قرب حديقة الملك عبدالله، جنوب الهفوف", en: "Near King Abdullah Park, Al Hofuf South" },
    phone: "0504747445",
    map: "https://maps.app.goo.gl/ywuDqJdUHqtJyTva7"
  },
  {
    id: "ahsa-hulailah",
    city: "ahsa",
    name: { ar: "الأحساء — الحليلة / الكلابية", en: "Al-Ahsa — Al-Hulailah / Al-Kulabiyah" },
    short: { ar: "الحليلة", en: "Al-Hulailah" },
    addr: { ar: "الكلابية، طريق جواثا، الحليلة", en: "Al Kulabiyah, Juatha Rd, Al-Hulailah" },
    phone: "0507474826",
    map: "https://maps.app.goo.gl/snYFcNKf4P9Mmp198"
  },
  {
    id: "ahsa-jurn",
    city: "ahsa",
    name: { ar: "الأحساء — الجرن", en: "Al-Ahsa — Al-Jurn" },
    short: { ar: "الجرن", en: "Al-Jurn" },
    addr: { ar: "الجرن / الصفا، الأحساء", en: "Al-Jurn / Al-Safa, Al-Ahsa" },
    phone: "0504474071",
    map: "https://maps.app.goo.gl/Np5kBEK7ZfkoDicd8"
  },
  {
    id: "ahsa-jafr",
    city: "ahsa",
    name: { ar: "الأحساء — الجفر", en: "Al-Ahsa — Al-Jafr" },
    short: { ar: "الجفر", en: "Al-Jafr" },
    addr: { ar: "مدينة الجفر، الفضول، الأحساء", en: "Madinat Al Jafr, Al Fodhool, Al-Ahsa" },
    phone: "0539082945",
    map: "https://maps.app.goo.gl/DChYfWTqxPiXMHZw7"
  },
  {
    id: "khobar-jisr",
    city: "khobar",
    name: { ar: "الخبر — الجسر", en: "Al-Khobar — Al-Jisr" },
    short: { ar: "الجسر · الخبر", en: "Al-Jisr" },
    addr: { ar: "شارع عبدالرحمن بن معاذ، حي الجسر، الخبر", en: "Abdulrahman Ibn Muath St, Al Jisr, Al Khobar" },
    phone: "0555423171",
    map: "https://maps.app.goo.gl/5Kq58W5HgBtWJELRA"
  },
  {
    id: "khobar-aziziyah",
    city: "khobar",
    name: { ar: "الخبر — العزيزية (الصواري)", en: "Al-Khobar — Al-Aziziyah (Al-Sawari)" },
    short: { ar: "العزيزية · الخبر", en: "Al-Aziziyah" },
    addr: { ar: "حي الصواري، العزيزية، الخبر", en: "Al Sawari, Al-Aziziyah, Al Khobar" },
    phone: "0502618883",
    map: "https://maps.app.goo.gl/f7DBCcVA5EgiuJA87"
  }
];

const CATEGORIES = [
  {
    id: "platters",
    name: { ar: "صحون الشاورما والجمعات", en: "Shawarma & Gathering Platters" },
    items: [
      {
        id: "mazaj-platter",
        name: { ar: "صحن المزاج", en: "Al-Mazaj Platter" },
        desc: {
          ar: "٦ قطع ساندويتش شاورما دجاج، ٦ قطع ساندويتش فلافل، بطاطس، حمص بالطحينة، ثومية ومخلل",
          en: "6 chicken shawarma sandwich pieces, 6 falafel sandwich pieces, fries, hummus with tahini, garlic sauce & pickles"
        },
        badge: { ar: "الأكثر طلباً", en: "Best Seller" },
        kcal: 2518,
        img: "mazaj-platter.webp",
        studio: true,
        options: [{ label: { ar: "صحن مشكل (١٢ قطعة)", en: "Mixed Platter (12 pcs)" }, price: 28 }]
      },
      {
        id: "shawarma-arabi-l",
        name: { ar: "شاورما عربي كبير", en: "Large Arabic Shawarma" },
        desc: {
          ar: "١٢ قطعة ساندويتش شاورما دجاج مشوي، بطاطس مقرمشة، ثومية ومخلل",
          en: "12 chicken shawarma sandwich pieces served with fries, garlic sauce & pickles"
        },
        badge: { ar: "للجمعات", en: "Sharing" },
        kcal: 1950,
        img: "shawarma-arabi-l.webp",
        studio: true,
        options: [{ label: { ar: "١٢ قطعة", en: "12 Pieces" }, price: 35 }]
      },
      {
        id: "shawarma-plate-l",
        name: { ar: "شاورما صحن كبير", en: "Large Shawarma Slices Plate" },
        desc: {
          ar: "شرائح شاورما دجاج وفيرة، بطاطس، ثومية، مخلل و٦ حبات خبز طازج",
          en: "Generous chicken shawarma slices with fries, garlic sauce, pickles & 6 fresh breads"
        },
        badge: { ar: "عائلي", en: "Family Size" },
        kcal: 2203,
        img: "shawarma-plate-l.webp",
        studio: true,
        options: [{ label: { ar: "صحن كبير + ٦ خبز", en: "Large Plate + 6 Breads" }, price: 59 }]
      }
    ]
  },
  {
    id: "shawarma",
    name: { ar: "وجبات الشاورما والمرجوجة", en: "Shawarma Meals & Al-Marjouja" },
    items: [
      {
        id: "shawarma-arabi-s",
        name: { ar: "شاورما عربي صغير", en: "Small Arabic Shawarma" },
        desc: {
          ar: "٦ قطع ساندويتش شاورما دجاج، بطاطس مقلية، ثومية ومخلل",
          en: "6 chicken shawarma sandwich pieces, french fries, garlic sauce & pickles"
        },
        kcal: 860,
        img: "shawarma-arabi-s.webp",
        studio: true,
        options: [{ label: { ar: "٦ قطع", en: "6 Pieces" }, price: 22 }]
      },
      {
        id: "shawarma-plate-s",
        name: { ar: "شاورما صحن صغير", en: "Small Shawarma Slices Plate" },
        desc: {
          ar: "شرائح شاورما دجاج، بطاطس، ثومية، مخلل و٣ حبات خبز",
          en: "Chicken shawarma slices, french fries, garlic sauce, pickles & 3 breads"
        },
        kcal: 1117,
        img: "shawarma-plate-s.webp",
        studio: true,
        options: [{ label: { ar: "صحن صغير + ٣ خبز", en: "Small Plate + 3 Breads" }, price: 32 }]
      },
      {
        id: "marjouja",
        name: { ar: "المرجوجة", en: "Al-Marjouja Bowl" },
        desc: {
          ar: "شرائح شاورما دجاج مع عيدان البطاطس والملفوف والكاتشب والطحينة والثومية في كوب كرافت",
          en: "Chopped chicken shawarma layered over fries, shredded cabbage, garlic sauce, tahini & ketchup"
        },
        badge: { ar: "ترند على كيفك", en: "Fan Favorite" },
        kcal: 790,
        img: "marjouja-bowl.webp",
        options: [{ label: { ar: "كوب عادي", en: "Regular Bowl" }, price: 12 }]
      },
      {
        id: "shawarma-sarookh",
        name: { ar: "شاورما صاروخ (صاج)", en: "Sarookh Saj Shawarma" },
        desc: {
          ar: "شاورما دجاج محمّصة بخبز الصاج مع الثومية والبطاطس والمخلل",
          en: "Toasted Saj wrap loaded with chicken shawarma, garlic sauce, fries & pickles"
        },
        kcal: 680,
        img: "shawarma-sarookh.webp",
        options: [{ label: { ar: "صاروخ صاج", en: "Saj Wrap" }, price: 15 }]
      },
      {
        id: "shawarma-small",
        name: { ar: "ساندوتش شاورما صغير", en: "Classic Small Shawarma" },
        desc: {
          ar: "ساندوتش شاورما دجاج على الصاج مع الثومية والبطاطس والمخلل",
          en: "Classic chicken shawarma wrap with garlic sauce, fries & pickles"
        },
        kcal: 420,
        img: "shawarma-wrap.webp",
        options: [{ label: { ar: "عادي", en: "Regular" }, price: 8 }]
      }
    ]
  },
  {
    id: "falafel",
    name: { ar: "ركن الفلافل", en: "Falafel Corner" },
    items: [
      {
        id: "falafel-sandwich",
        name: { ar: "ساندوتش فلافل على كيفك", en: "Ala Kaifak Falafel Sandwich" },
        desc: {
          ar: "فلافل مقرمشة طازجة بالطحينة والخضار والبطاطس واللفت المخلل",
          en: "Crispy fresh falafel wrapped with tahini sauce, veggies, fries & pickled turnip"
        },
        badge: { ar: "منذ ٢٠١٣", en: "Since 2013" },
        kcal: 460,
        img: "falafel-wrap.webp",
        options: [
          { label: { ar: "خبز عادي (شامي)", en: "Classic Pita Bread" }, price: 5 },
          { label: { ar: "خبز صاج محمّص", en: "Toasted Saj Wrap" }, price: 8 }
        ]
      },
      {
        id: "falafel-arabi-plate",
        name: { ar: "صحن فلافل عربي", en: "Arabic Falafel Platter" },
        desc: {
          ar: "ساندويتش فلافل مقطع مع البطاطس والحمص والخضار والمخلل",
          en: "Sliced Arabic falafel wraps served with fries, hummus, veggies & pickles"
        },
        kcal: 920,
        img: "falafel-wrap.webp",
        options: [
          { label: { ar: "صغير (٦ قطع)", en: "Small (6 pcs)" }, price: 16 },
          { label: { ar: "كبير (١٢ قطعة)", en: "Large (12 pcs)" }, price: 24 }
        ]
      },
      {
        id: "falafel-shami-plate",
        name: { ar: "صحن فلافل شامي", en: "Shami Falafel Platter" },
        desc: {
          ar: "حبات فلافل شامي مقرمشة تقدم مع الخبز والبطاطس والحمص والطحينة",
          en: "Crispy Shami falafel patties served with bread, fries, hummus & tahini"
        },
        kcal: 840,
        img: "falafel-balls.webp",
        options: [
          { label: { ar: "صغير (٦ حبات)", en: "Small (6 pcs)" }, price: 15 },
          { label: { ar: "وسط (١٥ حبة)", en: "Medium (15 pcs)" }, price: 23 },
          { label: { ar: "كبير (٢٥ حبة)", en: "Large (25 pcs)" }, price: 36 }
        ]
      },
      {
        id: "falafel-mix-plate",
        name: { ar: "صحن فلافل مشكل", en: "Mixed Falafel Platter" },
        desc: {
          ar: "فلافل مع باذنجان مقلي وبيض مسلوق وحمص وبطاطس ومخلل",
          en: "Falafel platter with fried eggplant, boiled egg, hummus, fries & pickles"
        },
        kcal: 980,
        img: "falafel-balls.webp",
        options: [
          { label: { ar: "صغير", en: "Small" }, price: 18 },
          { label: { ar: "وسط", en: "Medium" }, price: 34 },
          { label: { ar: "كبير", en: "Large" }, price: 46 }
        ]
      },
      {
        id: "falafel-pieces",
        name: { ar: "فلافل بالحبة", en: "Falafel Pieces" },
        desc: {
          ar: "حبات فلافل ذهبية مقرمشة ومبهرة على طريقة على كيفك",
          en: "Golden herb-spiced crispy falafel patties made fresh daily"
        },
        kcal: 360,
        img: "falafel-balls.webp",
        options: [
          { label: { ar: "٦ حبات", en: "6 Pieces" }, price: 6 },
          { label: { ar: "١٢ حبة", en: "12 Pieces" }, price: 12 }
        ]
      }
    ]
  },
  {
    id: "burgers",
    name: { ar: "برجر الخرافي والكرسبي", en: "Al-Khurafi Burger & Crispy" },
    items: [
      {
        id: "khurafi-burger",
        name: { ar: "برجر الخرافي", en: "Al-Khurafi Crispy Burger" },
        desc: {
          ar: "قطعة دجاج كرسبي مقرمشة بصوص على كيفك الخاص وعيدان البطاطس والخس في خبز بريوش",
          en: "Crispy fried chicken fillet topped with house sauce, crispy potato sticks & lettuce in a brioche bun"
        },
        badge: { ar: "خرافي", en: "Signature" },
        kcal: 710,
        img: "khurafi-burger.webp",
        options: [
          { label: { ar: "ساندوتش فقط", en: "Sandwich Only" }, price: 17 },
          { label: { ar: "وجبة (بطاطس + مشروب)", en: "Combo (Fries + Drink)" }, price: 25 }
        ]
      },
      {
        id: "ostora-burger",
        name: { ar: "برجر الأسطورة", en: "Al-Ostora Spicy Burger" },
        desc: {
          ar: "دجاج كرسبي مع فلفل هالبينو وشيدر وصوص خاص في خبز بريوش طازج",
          en: "Crispy chicken burger with jalapeno, melted cheese & special sauce in a toasted bun"
        },
        kcal: 690,
        img: "ostora-burger.webp",
        options: [
          { label: { ar: "ساندوتش فقط", en: "Sandwich Only" }, price: 16 },
          { label: { ar: "وجبة (بطاطس + مشروب)", en: "Combo (Fries + Drink)" }, price: 24 }
        ]
      },
      {
        id: "crispy-plate",
        name: { ar: "صحن تندرز كرسبي", en: "Crispy Tenders Meal" },
        desc: {
          ar: "٣ قطع دجاج كرسبي مقرمش مع بطاطس، كولسلو، خبز، ثومية وكاتشب",
          en: "3 crispy chicken tenders with fries, coleslaw, bread, garlic dip & ketchup"
        },
        kcal: 940,
        img: "khurafi-burger.webp",
        options: [{ label: { ar: "صحن كرسبي (٣ قطع)", en: "3 pcs Crispy Meal" }, price: 23 }]
      }
    ]
  },
  {
    id: "sides",
    name: { ar: "المقبلات والصوصات", en: "Sides & Sauces" },
    items: [
      {
        id: "garlic-dip",
        name: { ar: "ثومية على كيفك", en: "Signature Garlic Sauce" },
        desc: {
          ar: "كريم الثومية الغني والمحضّر يومياً في مطبخنا",
          en: "Rich whipped garlic dip prepared fresh in-house daily"
        },
        kcal: 190,
        img: "garlic-sauce.webp",
        options: [{ label: { ar: "علبة ثومية", en: "Cup" }, price: 6 }]
      },
      {
        id: "hummus-side",
        name: { ar: "صحن حمص بالطحينة", en: "Creamy Hummus Plate" },
        desc: {
          ar: "حمص ناعم بالطحينة وزيت الزيتون والسماق (متاح أيضاً ضمن مكافآت بونات)",
          en: "Smooth Levantine hummus with tahini, olive oil & sumac (also redeemable on Bonat)"
        },
        kcal: 340,
        img: "mazaj-platter.webp",
        studio: true,
        options: [{ label: { ar: "صحن حمص", en: "Plate" }, price: 8 }]
      },
      {
        id: "fries-side",
        name: { ar: "بطاطس مقلية مقرمشة", en: "Crispy French Fries" },
        desc: {
          ar: "بطاطس ذهبية مقرمشة تقدم ساخنة",
          en: "Golden crispy french fries served hot"
        },
        kcal: 380,
        img: "marjouja-bowl.webp",
        options: [{ label: { ar: "صحن بطاطس", en: "Regular" }, price: 8 }]
      }
    ]
  }
];

const state = {
  lang: "ar",
  search: "",
  activeCategory: CATEGORIES[0].id,
  footerCity: "all",
  drawerCity: "all",
  selectedBranchId: BRANCHES[0].id,
  cart: [],
  modalItem: null,
  modalOptIndex: 0,
  modalQty: 1
};

const els = {
  catTabs: document.getElementById("catTabs"),
  menuMain: document.getElementById("menuMain"),
  menuSearch: document.getElementById("menuSearch"),
  branchesGrid: document.getElementById("branchesGrid"),
  langToggle: document.getElementById("langToggle"),
  headerCartBtn: document.getElementById("headerCartBtn"),
  headerCartCount: document.getElementById("headerCartCount"),
  mobileCartBar: document.getElementById("mobileCartBar"),
  mobileCartSummary: document.getElementById("mobileCartSummary"),
  mobileCartTotal: document.getElementById("mobileCartTotal"),
  mobileOpenCartBtn: document.getElementById("mobileOpenCartBtn"),
  siteFooter: document.getElementById("branches"),
  dishDialog: document.getElementById("dishDialog"),
  closeDishBtn: document.getElementById("closeDishBtn"),
  dishDialogImg: document.getElementById("dishDialogImg"),
  dishDialogCat: document.getElementById("dishDialogCat"),
  dishDialogCal: document.getElementById("dishDialogCal"),
  dishDialogTitle: document.getElementById("dishDialogTitle"),
  dishDialogDesc: document.getElementById("dishDialogDesc"),
  dishVariantsBlock: document.getElementById("dishVariantsBlock"),
  dishVariantsList: document.getElementById("dishVariantsList"),
  dishQtyMinus: document.getElementById("dishQtyMinus"),
  dishQtyPlus: document.getElementById("dishQtyPlus"),
  dishQtyVal: document.getElementById("dishQtyVal"),
  dishAddBtn: document.getElementById("dishAddBtn"),
  cartDialog: document.getElementById("cartDialog"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartItemsList: document.getElementById("cartItemsList"),
  drawerBranchGrid: document.getElementById("drawerBranchGrid"),
  pickerHint: document.getElementById("pickerHint"),
  cartTotalAmount: document.getElementById("cartTotalAmount"),
  sendWaBtn: document.getElementById("sendWaBtn"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
let sectionObserver = null;

function t() {
  return UI_TEXT[state.lang];
}

function normalizeArabic(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u065F]/g, "");
}

function findItemById(id) {
  for (const cat of CATEGORIES) {
    const item = cat.items.find((i) => i.id === id);
    if (item) return { cat, item };
  }
  return null;
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

function formatPrice(val) {
  return `${val} ${t().currency}`;
}

function toWaNumber(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `966${digits.slice(1)}` : digits;
}

function applyLanguageText() {
  const tr = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.title = tr.docTitle;

  document.getElementById("stripHeritage").textContent = tr.stripHeritage;
  document.getElementById("stripTax").textContent = tr.stripTax;
  document.getElementById("brandName").textContent = tr.brandName;
  document.getElementById("brandSub").textContent = tr.brandSub;
  document.getElementById("navMenuLink").textContent = tr.navMenu;
  document.getElementById("navBranchesLink").textContent = tr.navBranches;
  els.langToggle.textContent = tr.langBtn;
  document.getElementById("headerCartLabel").textContent = tr.headerCart;

  document.querySelector("#heroPill span:last-child").textContent = tr.heroPill;
  document.getElementById("heroTitle").innerHTML = tr.heroTitleHTML;
  document.getElementById("heroDesc").textContent = tr.heroDesc;
  document.querySelector("#heroBrowseBtn span:first-child").textContent = tr.heroBrowse;
  document.getElementById("heroBranchesBtn").textContent = tr.heroBranches;

  document.getElementById("statHoursLabel").textContent = tr.statHoursLabel;
  document.getElementById("statHoursVal").textContent = tr.statHoursVal;
  document.getElementById("statBranchesLabel").textContent = tr.statBranchesLabel;
  document.getElementById("statBranchesVal").textContent = tr.statBranchesVal;
  document.getElementById("statBonatLabel").textContent = tr.statBonatLabel;
  document.getElementById("statBonatVal").textContent = tr.statBonatVal;

  document.getElementById("showcaseTag1").textContent = tr.showcaseTag1;
  document.getElementById("showcaseTitle1").textContent = tr.showcaseTitle1;
  document.getElementById("showcaseTag2").textContent = tr.showcaseTag2;
  document.getElementById("showcaseTag3").textContent = tr.showcaseTag3;

  document.getElementById("menuOverline").textContent = tr.menuOverline;
  document.getElementById("menuTitle").textContent = tr.menuTitle;
  els.menuSearch.placeholder = tr.searchPlaceholder;
  els.menuSearch.setAttribute("aria-label", tr.searchAria);

  document.getElementById("bonatBadge").textContent = tr.bonatBadge;
  document.getElementById("bonatTitle").textContent = tr.bonatTitle;
  document.getElementById("bonatDesc").textContent = tr.bonatDesc;
  document.getElementById("appsBadge").textContent = tr.appsBadge;
  document.getElementById("appsTitle").textContent = tr.appsTitle;
  document.getElementById("appsDesc").textContent = tr.appsDesc;
  const appChipNodes = document.querySelectorAll(".app-chip");
  tr.appsList.forEach((label, idx) => {
    if (appChipNodes[idx]) appChipNodes[idx].textContent = label;
  });

  document.getElementById("branchesOverline").textContent = tr.branchesOverline;
  document.getElementById("branchesTitle").textContent = tr.branchesTitle;
  document.getElementById("cityBtnAll").textContent = tr.cityAll;
  document.getElementById("cityBtnAhsa").textContent = tr.cityAhsa;
  document.getElementById("cityBtnKhobar").textContent = tr.cityKhobar;
  document.getElementById("drawerCityAll").textContent = tr.miniAll;
  document.getElementById("drawerCityAhsa").textContent = tr.miniAhsa;
  document.getElementById("drawerCityKhobar").textContent = tr.miniKhobar;

  document.getElementById("followLabel").textContent = tr.followLabel;
  document.getElementById("footerNote").textContent = tr.footerNote;
  document.getElementById("variantsLabel").textContent = tr.variantsLabel;
  document.getElementById("cartDialogTitle").textContent = tr.cartTitle;
  document.getElementById("cartSubTitle").textContent = tr.cartSub;
  document.getElementById("pickerTitle").textContent = tr.pickerTitle;
  document.getElementById("cartTotalLabel").textContent = tr.cartTotalLabel;
  document.getElementById("sendWaBtnText").textContent = tr.sendWa;
  els.mobileOpenCartBtn.textContent = tr.viewCart;
  els.closeDishBtn.setAttribute("aria-label", tr.close);
  els.closeCartBtn.setAttribute("aria-label", tr.close);
}

function renderTabs() {
  els.catTabs.innerHTML = "";
  for (const cat of CATEGORIES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-tab${state.activeCategory === cat.id ? " is-active" : ""}`;
    btn.dataset.catId = cat.id;
    btn.textContent = cat.name[state.lang];
    btn.addEventListener("click", () => {
      state.activeCategory = cat.id;
      syncActiveTabUI();
      const target = document.getElementById(`cat-${cat.id}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    els.catTabs.appendChild(btn);
  }
}

function syncActiveTabUI() {
  const buttons = els.catTabs.querySelectorAll(".cat-tab");
  buttons.forEach((btn) => {
    const isActive = btn.dataset.catId === state.activeCategory;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-current", isActive ? "true" : "false");
    if (isActive) {
      btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
  });
}

function renderMenu() {
  const tr = t();
  const query = normalizeArabic(state.search.trim());
  els.menuMain.innerHTML = "";

  if (sectionObserver) {
    sectionObserver.disconnect();
  }

  let totalRendered = 0;

  for (const cat of CATEGORIES) {
    const filtered = cat.items.filter((item) => {
      if (!query) return true;
      const haystack = normalizeArabic(
        `${item.name.ar} ${item.name.en} ${item.desc.ar} ${item.desc.en} ${cat.name.ar} ${cat.name.en}`
      );
      return haystack.includes(query);
    });

    if (filtered.length === 0) continue;
    totalRendered += filtered.length;

    const section = document.createElement("section");
    section.className = "menu-section";
    section.id = `cat-${cat.id}`;
    section.dataset.catId = cat.id;

    const head = document.createElement("div");
    head.className = "menu-section-head";
    head.innerHTML = `
      <h3 class="menu-section-title">${cat.name[state.lang]}</h3>
      <span class="menu-section-count">${filtered.length} ${tr.itemsWord}</span>
    `;
    section.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "dish-grid";

    for (const item of filtered) {
      const card = document.createElement("article");
      card.className = "dish-card";

      const minPrice = Math.min(...item.options.map((o) => o.price));
      const hasMultiple = item.options.length > 1;
      const priceText = hasMultiple ? `${tr.from} ${formatPrice(minPrice)}` : formatPrice(minPrice);
      const badgeHtml = item.badge ? `<span class="dish-badge">${item.badge[state.lang]}</span>` : "";
      const calHtml = item.kcal ? `<span class="dish-cal">${item.kcal} ${tr.kcal}</span>` : "";

      card.innerHTML = `
        <div class="dish-thumb-wrap${item.studio ? " is-studio" : ""}">
          <img src="${IMG_BASE}${item.img}" alt="${item.name[state.lang]}" loading="lazy" width="640" height="480" />
          ${badgeHtml}
          ${calHtml}
        </div>
        <div class="dish-body">
          <h4 class="dish-name">${item.name[state.lang]}</h4>
          <p class="dish-desc">${item.desc[state.lang]}</p>
          <div class="dish-foot">
            <span class="dish-price">${priceText}</span>
            <button type="button" class="dish-add-btn">
              <span>${hasMultiple ? tr.chooseSizeBtn : `+ ${tr.addBtn}`}</span>
            </button>
          </div>
        </div>
      `;

      const actionBtn = card.querySelector(".dish-add-btn");
      actionBtn.addEventListener("click", () => {
        if (hasMultiple) {
          openDishModal(cat, item);
        } else {
          addToCart(item, 0, 1);
          showToast(tr.addedToast(item.name[state.lang]));
        }
      });

      card.querySelector(".dish-thumb-wrap").addEventListener("click", () => openDishModal(cat, item));
      card.querySelector(".dish-thumb-wrap").style.cursor = "pointer";

      grid.appendChild(card);
    }

    section.appendChild(grid);
    els.menuMain.appendChild(section);
  }

  if (totalRendered === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-search";
    empty.textContent = tr.emptySearch;
    els.menuMain.appendChild(empty);
    return;
  }

  setupScrollSpy();
}

function setupScrollSpy() {
  const sections = els.menuMain.querySelectorAll(".menu-section");
  if (!sections.length) return;

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        const catId = visible[0].target.dataset.catId;
        if (catId && catId !== state.activeCategory) {
          state.activeCategory = catId;
          syncActiveTabUI();
        }
      }
    },
    { rootMargin: "-155px 0px -60% 0px", threshold: 0.01 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
}

function openDishModal(cat, item) {
  state.modalItem = item;
  state.modalOptIndex = 0;
  state.modalQty = 1;
  renderDishModal();
  els.dishDialog.showModal();
}

function renderDishModal() {
  const item = state.modalItem;
  if (!item) return;
  const tr = t();
  const found = findItemById(item.id);
  const mediaWrap = els.dishDialogImg.parentElement;
  mediaWrap.classList.toggle("is-studio", Boolean(item.studio));
  els.dishDialogImg.src = `${IMG_BASE}${item.img}`;
  els.dishDialogImg.alt = item.name[state.lang];
  els.dishDialogCat.textContent = found ? found.cat.name[state.lang] : "";
  els.dishDialogCal.textContent = item.kcal ? `${item.kcal} ${tr.kcal}` : "";
  els.dishDialogTitle.textContent = item.name[state.lang];
  els.dishDialogDesc.textContent = item.desc[state.lang];
  els.dishQtyVal.textContent = String(state.modalQty);

  els.dishVariantsBlock.hidden = item.options.length <= 1;
  els.dishVariantsList.innerHTML = "";

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `variant-option${state.modalOptIndex === idx ? " is-selected" : ""}`;
    btn.innerHTML = `
      <span>${opt.label[state.lang]}</span>
      <strong>${formatPrice(opt.price)}</strong>
    `;
    btn.addEventListener("click", () => {
      state.modalOptIndex = idx;
      renderDishModal();
    });
    els.dishVariantsList.appendChild(btn);
  });

  const activeOpt = item.options[state.modalOptIndex] || item.options[0];
  els.dishAddBtn.textContent = tr.addToCart(activeOpt.price * state.modalQty);
}

function addToCart(item, optIndex, qty) {
  const opt = item.options[optIndex] || item.options[0];
  const existing = state.cart.find(
    (entry) => entry.itemId === item.id && entry.optIndex === optIndex
  );
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      itemId: item.id,
      optIndex,
      price: opt.price,
      qty
    });
  }
  updateCartUI();
}

function updateCartUI() {
  const tr = t();
  const totalQty = state.cart.reduce((sum, e) => sum + e.qty, 0);
  const totalAmount = state.cart.reduce((sum, e) => sum + e.price * e.qty, 0);

  els.headerCartCount.textContent = String(totalQty);
  els.mobileCartBar.hidden = totalQty === 0;
  els.siteFooter.classList.toggle("has-mobile-bar", totalQty > 0);
  els.mobileCartSummary.textContent = tr.mobileSummary(totalQty);
  els.mobileCartTotal.textContent = formatPrice(totalAmount);
  els.cartTotalAmount.textContent = formatPrice(totalAmount);

  renderCartItems();
  renderDrawerBranches();

  const chosenBranch = BRANCHES.find((b) => b.id === state.selectedBranchId);
  els.sendWaBtn.disabled = totalQty === 0 || !chosenBranch;
  if (chosenBranch) {
    els.pickerHint.textContent = tr.pickerHintReady(chosenBranch.name[state.lang], chosenBranch.phone);
  } else {
    els.pickerHint.textContent = tr.pickerHintEmpty;
  }
}

function renderCartItems() {
  const tr = t();
  els.cartItemsList.innerHTML = "";

  if (state.cart.length === 0) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.textContent = tr.cartEmpty;
    els.cartItemsList.appendChild(empty);
    return;
  }

  state.cart.forEach((entry, idx) => {
    const found = findItemById(entry.itemId);
    if (!found) return;
    const opt = found.item.options[entry.optIndex] || found.item.options[0];

    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div class="cart-item-info">
        <strong>${found.item.name[state.lang]}</strong>
        <span>${opt.label[state.lang]} · ${formatPrice(entry.price * entry.qty)}</span>
      </div>
      <div class="qty-control">
        <button type="button" class="qty-btn" data-act="minus" aria-label="-">−</button>
        <span class="qty-val">${entry.qty}</span>
        <button type="button" class="qty-btn" data-act="plus" aria-label="+">+</button>
      </div>
    `;

    row.querySelector('[data-act="minus"]').addEventListener("click", () => {
      if (entry.qty > 1) {
        entry.qty -= 1;
      } else {
        state.cart.splice(idx, 1);
      }
      updateCartUI();
    });

    row.querySelector('[data-act="plus"]').addEventListener("click", () => {
      entry.qty += 1;
      updateCartUI();
    });

    els.cartItemsList.appendChild(row);
  });
}

function renderDrawerBranches() {
  els.drawerBranchGrid.innerHTML = "";
  const list = BRANCHES.filter(
    (b) => state.drawerCity === "all" || b.city === state.drawerCity
  );

  for (const branch of list) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `branch-pick-btn${state.selectedBranchId === branch.id ? " is-selected" : ""}`;
    btn.textContent = branch.short[state.lang];
    btn.addEventListener("click", () => {
      state.selectedBranchId = branch.id;
      updateCartUI();
    });
    els.drawerBranchGrid.appendChild(btn);
  }
}

function renderFooterBranches() {
  const tr = t();
  els.branchesGrid.innerHTML = "";
  const list = BRANCHES.filter(
    (b) => state.footerCity === "all" || b.city === state.footerCity
  );

  for (const branch of list) {
    const card = document.createElement("article");
    card.className = "branch-card";
    card.innerHTML = `
      <div class="branch-top">
        <h3 class="branch-name">${branch.name[state.lang]}</h3>
        <span class="branch-city-pill">${tr.cityNames[branch.city]}</span>
      </div>
      <p class="branch-addr">${branch.addr[state.lang]}</p>
      <div class="branch-actions">
        <a class="branch-action-link" href="tel:${branch.phone}">${tr.call} · ${branch.phone}</a>
        <a class="branch-action-link is-map" href="${branch.map}" target="_blank" rel="noopener noreferrer">${tr.map}</a>
      </div>
    `;
    els.branchesGrid.appendChild(card);
  }
}

function enableClosedByFallback() {
  if ("closedBy" in HTMLDialogElement.prototype) return;
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

function initEvents() {
  els.menuSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderMenu();
  });

  els.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    applyLanguageText();
    renderTabs();
    renderMenu();
    renderFooterBranches();
    updateCartUI();
    if (els.dishDialog.open) renderDishModal();
  });

  els.headerCartBtn.addEventListener("click", () => {
    updateCartUI();
    els.cartDialog.showModal();
  });

  els.mobileOpenCartBtn.addEventListener("click", () => {
    updateCartUI();
    els.cartDialog.showModal();
  });

  els.closeDishBtn.addEventListener("click", () => els.dishDialog.close());
  els.closeCartBtn.addEventListener("click", () => els.cartDialog.close());

  els.dishQtyMinus.addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      renderDishModal();
    }
  });

  els.dishQtyPlus.addEventListener("click", () => {
    state.modalQty += 1;
    renderDishModal();
  });

  els.dishAddBtn.addEventListener("click", () => {
    if (!state.modalItem) return;
    addToCart(state.modalItem, state.modalOptIndex, state.modalQty);
    showToast(t().addedToast(state.modalItem.name[state.lang]));
    els.dishDialog.close();
  });

  document.getElementById("footerCityFilter").addEventListener("click", (e) => {
    const btn = e.target.closest(".city-btn");
    if (!btn) return;
    state.footerCity = btn.dataset.city;
    document.querySelectorAll("#footerCityFilter .city-btn").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
    });
    renderFooterBranches();
  });

  document.getElementById("drawerCityFilter").addEventListener("click", (e) => {
    const btn = e.target.closest(".mini-city-btn");
    if (!btn) return;
    state.drawerCity = btn.dataset.city;
    document.querySelectorAll("#drawerCityFilter .mini-city-btn").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
    });
    renderDrawerBranches();
  });

  els.sendWaBtn.addEventListener("click", () => {
    const branch = BRANCHES.find((b) => b.id === state.selectedBranchId);
    if (state.cart.length === 0 || !branch) return;
    const tr = t();
    const totalAmount = state.cart.reduce((sum, e) => sum + e.price * e.qty, 0);

    const lines = state.cart.map((entry) => {
      const found = findItemById(entry.itemId);
      const itemName = found ? found.item.name[state.lang] : "";
      const optLabel = found ? (found.item.options[entry.optIndex] || found.item.options[0]).label[state.lang] : "";
      return `- ${itemName} (${optLabel}) × ${entry.qty} = ${formatPrice(entry.price * entry.qty)}`;
    });

    const message = [
      `${tr.waBranch}: ${branch.name[state.lang]}`,
      "",
      `${tr.waOrder}:`,
      ...lines,
      "",
      `${tr.waTotal}: ${formatPrice(totalAmount)}`,
      "",
      tr.waName,
      tr.waAddress
    ].join("\n");

    const url = `https://wa.me/${toWaNumber(branch.phone)}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

applyLanguageText();
renderTabs();
renderMenu();
renderFooterBranches();
updateCartUI();
enableClosedByFallback();
initEvents();
