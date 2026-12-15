/**
 * MAAS Wholesale Qatar - Bilingual Translation Engine (English / Arabic)
 * Handles instant client-side switching, DOM text node translation,
 * RTL/LTR layout adjustment, font switching, and state persistence.
 */

(function () {
  'use strict';

  // ── Translation Dictionary ──────────────────────────────────────────────────
  const DICTIONARY = {
    // Navigation & Header
    "Home": "الرئيسية",
    "About": "من نحن",
    "Products": "المنتجات",
    "Services": "الخدمات",
    "Catalogue": "الكتالوج",
    "Contact": "اتصل بنا",
    "Request a quote": "طلب تسعيرة",
    "Request a Quote": "طلب تسعيرة",
    "Request quote": "طلب تسعيرة",
    "Open Sat - Thu, 6:00 AM - 6:00 PM": "مفتوح السبت - الخميس، 6:00 ص - 6:00 م",
    "Open Sat - Thu, 7:00 AM - 5:00 PM": "مفتوح السبت - الخميس، 6:00 ص - 6:00 م",
    "Doha, Qatar": "الدوحة، قطر",
    "Download PDF Catalogue": "تحميل دليل المنتجات (PDF)",
    "Download Full Catalogue (PDF)": "تحميل الكتالوج كاملاً (PDF)",
    "Download Catalogue": "تحميل الكتالوج",
    "Download Catalogue (PDF)": "تحميل الكتالوج (PDF)",
    "Dispatching Wholesale Fleet & Food Supplies...": "جاري تجهيز أسطول التوزيع وإمدادات الأغذية...",
    "Click to enter →": "انقر للدخول ←",
    "MAAS Wholesale Trading": "ماس لتجارة الجملة",
    "MAAS WHOLESALE": "ماس لتجارة الجملة",

    // Hero Section
    "Fast Nationwide Delivery in Qatar": "⚡ توصيل سريع لكافة مناطق قطر",
    "100% Temperature-Controlled Fleet": "أسطول مبرد ومتحكم بدرجة حرارته 100%",
    "Established 2001": "تأسست عام 2001",
    "Premier wholesale supplier for food service & retail in Qatar": "المورد الرائد بالجملة لقطاع خدمات الأغذية والتجزئة في قطر",
    "food service & retail": "خدمات الأغذية والتجزئة",
    "Premier wholesale supplier for": "المورد الرائد بالجملة لقطاع",
    "in Qatar": "في قطر",
    "Food, groceries, pantry staples, cold-chain goods, and disposables. Sourced from 25+ countries and delivered nationwide from our dedicated warehouse, chillers, and fleet.": "أغذية ومواد تموينية ومستلزمات أساسية وسلع مبردة ومستهلكات. نستورد من أكثر من 25 دولة ونوصل لجميع مناطق قطر من مستودعاتنا ومبرداتنا وأسطولنا المخصص.",
    "Browse Products": "تصفح المنتجات",
    "Orders & Inquiries": "الطلبات والاستفسارات",
    "WhatsApp Support": "دعم الواتساب",
    "Email RFQ & Inquiries": "البريد الإلكتروني للطلبات",

    // Overview & Stats
    "Who We Are": "من نحن",
    "Company Overview": "نبذة عن الشركة",
    "MAAS is a pioneering food service, wholesale and distribution enterprise established in 2001. Operating with independent logistics facilities, an in-house sales network, and a temperature-controlled fleet, we supply leading branded goods to modern supermarkets, hypermarkets, and traditional trade across the State of Qatar.": "ماس هي شركة رائدة في خدمات الأغذية وتجارة الجملة والتوزيع تأسست عام 2001. ومن خلال مرافق لوجستية مستقلة وشبكة مبيعات داخلية وأسطول نقل مبرد، نقوم بتوريد أبرز السلع ذات العلامات التجارية إلى كبرى المتاجر والهايبرماركت ومتاجر التجزئة في دولة قطر.",
    "We import from more than 25 countries worldwide, consistently supplying luxury hotels, restaurants, industrial caterers, bakeries, airlines, and commercial retail chains with an unwavering commitment to quality and prompt delivery.": "نستورد من أكثر من 25 دولة حول العالم، ونلبي احتياجات الفنادق الفاخرة والمطاعم وشركات التموين والمخابز وخطوط الطيران ومتاجر التجزئة مع التزام تام بالجودة العالية ودقة مواعيد التسليم.",
    "More About MAAS": "المزيد عن ماس",
    "Year Established": "سنة التأسيس",
    "Over two decades of wholesale leadership in Qatar": "أكثر من عقدين من الريادة في تجارة الجملة بقطر",
    "Customers Served": "عميل نخدمهم",
    "Hotels, caterers, restaurants and retail chains": "فنادق وشركات تموين ومطاعم وسلاسل تجزئة",
    "Source Countries": "دولة استيراد",
    "Direct global import network": "شبكة استيراد وتوريد عالمية مباشرة",
    "Global Brands": "علامة تجارية",
    "Private labels & internationally recognised lines": "علامات تجارية خاصة وعالمية معتمدة",

    // Client Sectors
    "Client Sectors": "قطاعات العملاء",
    "Trusted supplier for every commercial kitchen & shelf": "المورد المعتمد لكل مطبخ تجاري ورف متجر",
    "Hotels & Resorts": "الفنادق والمنتجعات",
    "5-star hospitality & fine dining": "ضيافة 5 نجوم وأرقى المطاعم",
    "Restaurants & Cafes": "المطاعم والمقاهي",
    "QSRs, casual & cloud kitchens": "الوجبات السريعة والمطابخ السحابية",
    "Industrial Catering": "التموين والإعاشة",
    "Camps, events & institutional": "المخيمات والفعاليات والمؤسسات",
    "Commercial Bakeries": "المخابز التجارية",
    "Flour, butter & dry goods": "طحين وزبدة ومواد تموينية جافة",
    "Hypermarkets": "الهايبرماركت",
    "Supermarkets & retail shelves": "السوبرماركت ومتاجر التجزئة",
    "Airlines & Maritime": "الطيران والتموين البحري",
    "In-flight & naval supplies": "إمدادات الطيران والتموين البحري",
    "Whom we serve": "القطاعات التي نخدمها",
    "A dedicated commercial team covers the food service sector, institutional kitchens, and retail distribution across Qatar.": "فريق تجاري متخصص يغطي قطاع خدمات الأغذية والمطابخ المؤسسية وتوزيع التجزئة في قطر.",
    "5-star hotels & resorts": "فنادق ومنتجعات 5 نجوم",
    "Restaurants & cafes": "المطاعم والمقاهي",
    "Catering companies": "شركات التموين والضيافة",
    "Commercial bakeries": "المخابز التجارية",
    "Food trucks & popups": "عربات الطعام والمطاعم المؤقتة",
    "Cloud & central kitchens": "المطابخ السحابية والمركزية",
    "Airlines and maritime": "خطوط الطيران والتموين البحري",
    "Government & institutions": "الجهات الحكومية والمؤسسات",
    "QSR chains": "سلاسل مطاعم الوجبات السريعة",
    "Naval & offshore fleets": "الأساطيل والمنصات البحرية",
    "Supermarkets & groceries": "السوبرماركت والبقالات",

    // Brands & Categories
    "Brand Portfolio": "محفظة العلامات التجارية",
    "Brands": "العلامات التجارية",
    "Internationally recognized brands": "علامات تجارية معترف بها عالمياً",
    "Our distributed brand portfolio": "محفظة العلامات التجارية الموزعة لدينا",
    "Exclusive private labels packed for MAAS, alongside market-leading international lines distributed across Qatar.": "علامات تجارية خاصة معبأة خصيصاً لماس، إلى جانب كبرى العلامات العالمية الموزعة في قطر.",
    "Exclusive private labels packed for MAAS, alongside recognized international consumer packaged goods.": "علامات تجارية خاصة معبأة خصيصاً لماس، إلى جانب علامات تجارية استهلاكية عالمية معتمدة.",
    "Wholesale Portfolio": "قطاعات التوريد بالجملة",
    "Comprehensive food supply sectors": "قطاعات توريد الأغذية الشاملة",
    "Imported from over 25 countries, stored in independent multi-zone facilities, and delivered nationwide in commercial packs for hotels, restaurants, catering, and retail.": "نستورد من أكثر من 25 دولة، ونخزن في مرافق مستقلة متعددة المناطق، ونوزع لكافة مناطق قطر بعبوات تجارية مخصصة للفنادق والمطاعم والتموين والتجزئة.",
    "View Products in Catalogue": "عرض المنتجات في الكتالوج",
    "Browse items in catalogue": "تصفح الأصناف في الكتالوج",
    "Fresh & Frozen Meats, Poultry & Seafood": "اللحوم والدواجن والمأكولات البحرية الطازجة والمجمدة",
    "Premium beef, lamb, poultry, duck, turkey, cold cuts, tuna, shrimps, and salmon selected for marbling, tenderness, and taste.": "أجود لحوم البقر والضأن والدواجن والبط والرومي واللحوم الباردة والتونة والروبيان والسلمون المختارة بعناية للمذاق والطراوة.",
    "Confectionery & Bakery Products": "منتجات الحلويات والمخابز",
    "Commercial bread bases, dessert and pastry ingredients, alongside pureed, canned, and frozen fruits to serve all bakery needs.": "خلطات الخبز التجارية، ومكونات الحلويات والمعجنات، إلى جانب الفواكه المهروسة والمعلبة والمجمدة لتلبية كافة احتياجات المخابز.",
    "Dry Goods, Snacks & Canned Lines": "المواد الجافة والخفيفة والمعلبات",
    "High-quality imported canned goods, snacks, sauces, and condiments with options for customized OEM packaging carrying client branding.": "معلبات وأغذية خفيفة وصلصات مستوردة عالية الجودة مع إمكانية التعبئة والتغليف المخصص بشعار العميل.",
    "Rice, Specialty Grains & Flour": "الأرز والحبوب المتخصصة والطحين",
    "Basmati, sella, jeerakashala and specialty rice, premium wheat flour, tamarind, edible salt, and pure tea.": "أرز بسمتي وسيلا وجيراكاشالا وأنواع متخصصة، وطحين قمح فاخر، وتمر هندي، وملح طعام، وشاي نقي.",
    "Dairy, Oils & Cooking Essentials": "منتجات الألبان والزيوت ومستلزمات الطهي",
    "Pure butter ghee, evaporated milk, sunflower and corn cooking oils, gourmet mayonnaise, and natural honey in foodservice sizes.": "سمن نقي، وحليب مبخر، وزيوت طهي عباد الشمس والذرة، ومايونيز فاخر، وعسل طبيعي بأحجام مخصصة لخدمات الأغذية.",
    "Kitchen, Housekeeping & Packaging": "مستلزمات المطبخ والنظافة والتغليف",
    "Storm commercial laundry and dish detergents, liquid hand soaps, surface sanitizers, and PACCO single-use food packaging.": "منظفات ستورم التجارية للملابس والأطباق، وصابون اليدين السائل، ومعقمات الأسطح، ومستهلكات تغليف الأغذية من باكو.",
    "Commercial Partnerships": "شراكات تجارية",
    "Serving Qatar's leading retail & food service markets": "خدمة كبرى أسواق التجزئة وقطاع خدمات الأغذية في قطر",
    "Tailored distribution arrangements that enable our clients to manage costs, improve administration, and ensure timely deliveries.": "ترتيبات توزيع مصممة خصيصاً لتمكين عملائنا من ضبط التكاليف وتحسين الإدارة وضمان دقة مواعيد التوريد.",
    "Modern & Traditional Retail Outreach": "الانتشار في قطاع التجزئة الحديث والتقليدي",
    "The strength of MAAS Wholesale retail distribution channel is our accomplished deals and marketing group that guarantees powerful visibility of our brands. We maintain active outreach and inclusion across hypermarkets, supermarkets, and self-service grocery stores throughout Qatar.": "تكمن قوة قناة توزيع التجزئة في ماس هول سيل في فريق التسويق والمبيعات المتمرس الذي يضمن رؤية قوية لعلاماتنا التجارية وانتشاراً فعالاً في كبرى الهايبرماركت والسوبرماركت والمتاجر في قطر.",
    "Hypermarkets & Supermarket Chains": "سلاسل الهايبرماركت والسوبرماركت",
    "Self-Service & Traditional Grocery Stores": "متاجر الخدمة الذاتية والبقالات التقليدية",
    "Strategic Brand Visibility & Merchandising": "الظهور الاستراتيجي للعلامات التجارية والترويج التجاري",
    "Hospitality & Food Service Partners": "شركاء الضيافة وخدمات الأغذية",
    "From 5-star hotels to fine dining, cafes, bakeries, food trucks, and commercial catering, we bring the same passion you put into your kitchen. Reclaim time with our scheduled refrigerated deliveries, reliable stockholding, and direct commercial support.": "من الفنادق الفاخرة إلى المطاعم والمقاهي والمخابز وعربات الطعام وشركات التموين، نشارككم الشغف ذاته. وفروا وقتكم مع توريداتنا المبردة المنتظمة ومخزوننا الموثوق ودعمنا التجاري المباشر.",
    "5-Star Hotels, Resorts & Catering Operations": "فنادق ومنتجعات 5 نجوم وعمليات التموين",
    "Bakeries, QSR Chains & Cloud Kitchens": "المخابز وسلاسل الوجبات السريعة والمطابخ السحابية",
    "Airlines, Marine Vessels & Institutional Supply": "خطوط الطيران والسفن البحرية والتوريد المؤسسي",
    "5-Star Hotels & Resorts": "فنادق ومنتجعات 5 نجوم",
    "Restaurants & Fine Dining": "المطاعم والضيافة الراقية",
    "Cafes & Eateries": "المقاهي ومنافذ المأكولات",
    "Catering Companies": "شركات التموين والضيافة",
    "Commercial Bakeries": "المخابز التجارية",
    "Food Trucks": "عربات الطعام",
    "Home Kitchens": "المطابخ المنزلية",
    "Airlines & Marine Ships": "خطوط الطيران والسفن البحرية",
    "Government & Private Institutions": "الجهات الحكومية والمؤسسات الخاصة",
    "QSR Chains": "سلاسل الوجبات السريعة",
    "Naval Fleets in the Region": "الأساطيل البحرية في المنطقة",
    "Hypermarkets & Supermarkets": "الهايبرماركت والسوبرماركت",

    // Value Pillars
    "Why Choose MAAS": "لماذا تختار ماس",
    "The wholesale distributor built for scale & reliability": "الموزع بالجملة المصمم لتلبية أعلى معايير الموثوقية والسعة",
    "HACCP Quality": "جودة معتمدة بنظام الهاسب (HACCP)",
    "Strict HACCP-based food safety management with active temperature integrity across storage and transit.": "إدارة صارمة لسلامة الأغذية مع مراقبة نشطة لدرجات الحرارة أثناء التخزين والنقل.",
    "Reliable Cold Chain": "سلسلة تبريد موثوقة",
    "In-house commercial chillers, freezers, and a refrigerated fleet delivering direct across Qatar.": "مبردات ومجمدات صناعية متطورة وأسطول نقل مبرد يغطي كافة مناطق قطر.",
    "Enterprise Service": "خدمة مؤسسية ذكية",
    "Hand-held computers for rapid check-in, real-time stock verification, and instantaneous invoicing.": "أجهزة ذكية متطورة للاستلام الفوري، وتأكيد المخزون في نفس اللحظة، وإصدار الفواتير فوراً.",
    "24+ Years Heritage": "أكثر من 24 عاماً من الخبرة",
    "Supplying Qatar’s premier hospitality and retail sector since 2001 with 50+ global FMCG brands.": "نلبي احتياجات قطاع الضيافة والتجزئة الرائد في قطر منذ عام 2001 بأكثر من 50 علامة تجارية عالمية.",

    // Infrastructure
    "Infrastructure": "البنية التحتية",
    "Modern storage, fleet, and distribution": "مستودعات حديثة، وأسطول متطور، وشبكة توزيع متكاملة",
    "Our central facilities feature expansive dry storage alongside industrial chillers and freezers. Supported by an extensive fleet of multi-temperature delivery vehicles, we maintain seamless supply lines to all municipalities in Qatar.": "تضم مرافقنا المركزية مساحات تخزين جاف واسعة إلى جانب مبردات ومجمدات صناعية. وبدعم من أسطول ضخم من شاحنات التوصيل متعددة درجات الحرارة، نضمن استمرارية سلاسل التوريد لجميع مناطق قطر.",
    "Qatar Cold-Chain Fleet": "أسطول التبريد في قطر",
    "Continuous temperature logging from receiving dock to client kitchen.": "تسجيل مستمر لدرجات الحرارة من رصيف الاستلام حتى مطبخ العميل.",
    "Temperature Integrity Protocol:": "بروتوكول سلامة درجات الحرارة:",
    "Guaranteed cold-chain monitoring for frozen, chilled, and sensitive foods.": "مراقبة مضمونة لسلسلة التبريد للأغذية المجمدة والمبردة والحساسة.",
    "Digital Accountability:": "توثيق رقمي فوري:",
    "On-truck mobile computers for immediate check-in, proof of delivery, and instant invoice generation.": "أجهزة ذكية مرافقة للشاحنات للاستلام وإثبات التسليم وإصدار الفواتير الفورية.",
    "Flexible Logistics:": "مرونة لوجستية عالية:",
    "Scheduled recurring deliveries or direct collection options from our central facility.": "مواعيد توصيل دورية مجدولة أو خيارات الاستلام المباشر من مرافقنا المركزية.",
    "Explore Services": "استكشف خدماتنا",
    "Inquire About Delivery Routes": "استفسر عن مسارات التوصيل",

    // FAQ
    "FAQ": "الأسئلة الشائعة",
    "Wholesale buyer questions": "الأسئلة الشائعة لمشتري الجملة",
    "Quick answers about ordering, delivery schedules, and wholesale pricing in Qatar.": "إجابات سريعة حول آلية الطلب، ومواعيد التوصيل، وأسعار الجملة في قطر.",
    "How quickly can MAAS deliver to our location in Qatar?": "ما هي سرعة توصيل ماس إلى موقعنا داخل قطر؟",
    "We operate a daily distribution fleet covering Doha, Al Rayyan, Al Wakrah, Lusail, Al Khor, and surrounding areas. For regular accounts, deliveries are scheduled according to your weekly demand patterns, with emergency top-ups available.": "ندير أسطول توزيع يومي يغطي الدوحة والريان والوكرة ولوسيل والخور والمناطق المجاورة. للعملاء الدائمين، تُجدول التوصيلات وفق نمط الطلب الأسبوعي، مع توفير توريد طارئ عند الحاجة.",
    "What are the minimum order quantities (MOQ)?": "ما هو الحد الأدنى لكمية الطلب (MOQ)؟",
    "Because we specialize in commercial wholesale and food service distribution, products are sold by carton, sack, or master case pack sizes. Contact our sales team for specific item MOQs and volume tier discounts.": "نظراً لتخصصنا في تجارة الجملة وتوريد خدمات الأغذية، تباع المنتجات بالكرتون أو الشوال أو صناديق الشحن الكبرى. تواصل مع فريق مبيعاتنا لمعرفة الحدود الدنيا لكل صنف والخصومات حسب الكميات.",
    "Can you provide HACCP and health documentation for inspections?": "هل يمكنكم تقديم شهادات الهاسب (HACCP) والوثائق الصحية للتفتيش؟",
    "Yes, MAAS operates under strict HACCP guidelines and complies fully with Qatar Ministry of Public Health standards. Batch certificates, health documentation, and temperature logs are available upon request.": "نعم، تعمل ماس وفق معايير نظام الهاسب (HACCP) وتلتزم التزاماً كاملاً باشتراطات وزارة الصحة العامة القطرية. نوفر شهادات الإفراج الصحي وتقارير درجات الحرارة عند الطلب.",
    "How do we set up a corporate credit or supply account?": "كيف نفتح حساب توريد أو تسهيلات ائتمانية للشركات؟",
    "You can submit your business details via our Request a Quote form or message our sales team on WhatsApp (+974 3000 9265). A dedicated account manager will guide you through registration, pricing terms, and credit application.": "يمكنكم تقديم بيانات منشأتكم عبر نموذج طلب تسعيرة أو مراسلة فريقنا عبر واتساب (+974 3000 9265). سيتولى مدير حسابات مخصص مرافقتكم لإتمام التسجيل وقوائم الأسعار وطلب التسهيلات.",

    // Bottom CTA
    "Partner With MAAS": "شارك ماس في النجاح",
    "Ready to supply your kitchen, hotel or retail shelves?": "جاهزون لتوريد مستلزمات مطبخك أو فندقك أو أرفف متاجرك؟",
    "Send your required item list and weekly volumes. Our commercial sales representatives will respond with tailored wholesale pricing and guaranteed delivery schedules.": "أرسل قائمة الأصناف المطلوبة والكميات الأسبوعية، وسيتواصل معك مسؤولو المبيعات بعروض أسعار مخصصة ومواعيد تسليم مضمونة.",
    "Chat on WhatsApp": "تحدث عبر واتساب",
    "Quick WhatsApp": "واتساب سريع",

    // About Page specific
    "Pioneering the wholesale space, committed to your growth.": "ريادة في قطاع الجملة، والتزام تام بنمو أعمالكم.",
    "MAAS Wholesale Trading was established in 2001 and distributes internationally recognised brands across Qatar through its own storage, sales force and delivery network.": "تأسست شركة ماس لتجارة الجملة في عام 2001، وتقوم بتوزيع علامات تجارية عالمية مرموقة في جميع أنحاء قطر عبر مستودعاتها وفريق مبيعاتها وشبكة توزيعها المستقلة.",
    "Two decades of distribution excellence in Qatar": "عقدان من التميز في التوزيع داخل دولة قطر",
    "MAAS operates with independent storage and modern operational facilities, an experienced in-house sales force, an extensive refrigerated fleet of vehicles, and a specialized commercial marketing team dedicated to branded items in both modern retail and traditional food trade.": "تعمل ماس بمرافق تخزين مستقلة وحديثة، وفريق مبيعات داخلي متمرس، وأسطول شاحنات مبرد واسع، وفريق تسويق تجاري متخصص للمنتجات في كل من تجارة التجزئة الحديثة وتجارة الأغذية التقليدية.",
    "We import high-demand wholesale goods from over 25 countries worldwide and proudly represent 50 international and private brands in Qatar. Our comprehensive distribution network covers every municipality in Qatar, reliably supplying more than 2,000 commercial clients.": "نستورد سلع جملة عالية الطلب من أكثر من 25 دولة ونمثل بفخر 50 علامة تجارية عالمية وخاصة في قطر. تغطي شبكة توزيعنا الشاملة كل بلدية في قطر وتورد بثقة لأكثر من 2,000 عميل تجاري.",
    "Our product portfolio ranges from bulk basmati rice, specialty grains, flour, and edible oils to sauces, dairy, dry foodstuff, commercial cleaning detergents, and single-use disposables.": "تشمل منتجاتنا الأرز البسمتي بكميات ضخمة، الحبوب التخصصية، الطحين، زيوت الطعام، الصلصات، الألبان، الأغذية الجافة، منظفات الغسيل التجارية، والمستهلكات الورقية.",
    "Explore Catalogue": "استكشف الكتالوج",
    "Quality control & compliance": "مراقبة الجودة والامتثال",
    "Consumer safety and product hygiene is always our topmost priority.": "سلامة المستهلك ونظافة المنتجات تأتي دائماً في قمة أولوياتنا.",
    "We operate strict HACCP-based food safety management systems and adhere strictly to international hygiene control regulations. Our dedicated Quality Assurance team maintains verification programs that meet and exceed rigorous customer requirements, from overseas supplier origin right to your kitchen.": "نطبق أنظمة إدارة سلامة الأغذية المعتمدة على الهاسب (HACCP) ونلتزم بمعايير النظافة الدولية. يتولى فريق ضمان الجودة لدينا برامج تحقق تلبي وتتجاوز متطلبات العملاء الصارمة من بلد المنشأ حتى مطبخك.",
    "Cold chain and warehousing": "سلسلة التبريد والمستودعات",
    "Our central storage infrastructure includes multi-zone ambient warehousing together with industrial in-house chillers and deep-freeze facilities. An advanced temperature integrity protocol guarantees uninterrupted cold-chain preservation throughout intake, staging, and final transit.": "تشتمل بنيتنا التحتية المركزية على مستودعات جافة متعددة المناطق ومبردات ومجمدات صناعية متطورة. يضمن بروتوكول سلامة درجات الحرارة الحفاظ على سلسلة التبريد دون انقطاع أثناء الاستلام والتجهيز والنقل.",
    "Supply chain reliability & fleet": "موثوقية سلاسل الإمداد والأسطول",
    "Our delivery fleet operates on integrated mobile computers for streamlined dock check-in, real-time order tracking, instantaneous digital invoicing, and immediate audit documentation. We continually optimize logistics routes to provide predictable, punctual delivery across Qatar.": "يعمل أسطول التوصيل بأجهزة ذكية مدمجة لتسهيل الاستلام في الأرصفة، وتتبع الطلبات المباشر، وإصدار الفواتير الرقمية الفورية، والتوثيق المالي السريع. نحرص دائماً على تحسين مسارات النقل لضمان التوصيل في الموعد المحدد.",
    "Talk to our sales team": "تحدث مع فريق مبيعاتنا",

    // Services Page specific
    "Wholesale services for every commercial kitchen and retail shelf.": "خدمات تجارة الجملة لكل مطبخ تجاري ورف تجزئة.",
    "For more than 24 years, MAAS has reliably supplied high-volume food service operations with scheduled refrigerated truck deliveries or direct pickup from our central facility.": "لأكثر من 24 عاماً، تقدم ماس إمدادات موثوقة لعمليات خدمات الأغذية الكبرى عبر شاحنات مبردة مجدولة أو الاستلام المباشر من مرافقنا المركزية.",
    "Bulk Food Supply & Importation": "توريد واستيراد الأغذية بالجملة",
    "Meat, seafood, dairy, fresh produce and bakery lines, plus rice, flour, oils and condiments, sourced from over 25 countries and delivered across Qatar.": "لحوم، مأكولات بحرية، ألبان، منتجات طازجة ومخبوزات، بالإضافة إلى الأرز والطحين والزيوت والتوابل، مستوردة من أكثر من 25 دولة وموزعة في كافة مناطق قطر.",
    "Cold Storage & Multi-Temp Logistics": "التخزين المبرد واللوجستيات متعددة درجات الحرارة",
    "In-house commercial chillers and deep-freezers with a continuous temperature integrity system keep chilled and frozen stock in prime condition.": "مبردات ومجمدات صناعية داخلية بنظام مراقبة مستمر لدرجات الحرارة تحفظ المخزون المبرد والمجمد بأعلى جودة.",
    "Dry Goods, Staples & Canned Lines": "المواد الجافة والأساسية والمعلبات",
    "Basmati rice, fine flour, tamarind, pickles, gourmet sauces, canned vegetables, tuna, pure salt, tea and evaporated milk in wholesale packs.": "أرز بسمتي، طحين فاخر، تمر هندي، مخللات، صلصات فاخرة، خضار معلب، تونة، ملح نقي، شاي وحليب مبخر بعبوات جملة.",
    "Consolidated Pallet Ordering": "طلبات منصات البضائع المجمعة",
    "Combine frozen, chilled, dry pantry goods, and housekeeping disposables into a single delivery, with instant digital invoicing on the truck.": "اجمع بين المجمد والمبرد والجاف ومستهلكات النظافة في شحنة واحدة، مع فواتير رقمية فورية عند الاستلام.",
    "Private Labeling & OEM Packaging": "العلامات التجارية الخاصة والتعبئة التعاقدية (OEM)",
    "Customized bulk and retail packaging carrying your private brand or restaurant identity, backed by our international packing facilities.": "تعبئة مخصصة للجملة والتجزئة تحمل علامتك التجارية أو هوية مطعمك، بدعم من مرافق التعبئة الدولية لدينا.",
    "Kitchen, Housekeeping & Disposables": "مستلزمات المطابخ والنظافة والمستهلكات",
    "Heavy-duty dish wash, liquid detergents, surface sanitizers, hand wash, biodegradable paper cups and napkins for hospitality and catering facilities.": "سائل غسيل أطباق عالي الكفاءة، منظفات سائلة، معقمات أسطح، غسول يدين، أكواب ورقية صديقة للبيئة ومناديل للمنشآت والتموين.",
    "Commercial Service": "خدمة تجارية",
    "Inquire for Contract": "استفسر عن عقود التوريد",
    "Customized Quotes": "عروض أسعار مخصصة",
    "Tell us what you need to stock": "أخبرنا باحتياجات التوريد لديكم",
    "Share your product lines, expected weekly volumes, and delivery locations across Qatar. Our commercial sales representatives will provide an itemized quote with volume pricing.": "شاركنا قائمة منتجاتك، والكميات الأسبوعية المتوقعة، ومواقع التوصيل في قطر، وسيقدم ممثلو المبيعات عرض أسعار مفصلاً بأسعار خاصة للجملة.",

    // Products Page specific
    "Product catalogue": "دليل المنتجات",
    "Every item in the MAAS catalogue with its wholesale pack size. Open a product for details or add it to a quote request.": "كل صنف في كتالوج ماس مع حجم العبوة للجملة. افتح أي منتج لعرض التفاصيل أو إضافته لطلب التسعيرة.",
    "Search by product, brand or pack size": "ابحث بالمنتج أو العلامة التجارية أو حجم العبوة",
    "Brand": "العلامة التجارية",
    "Pack size": "حجم العبوة",
    "Pricing": "الأسعار",
    "On request": "عند الطلب",
    "Ask on WhatsApp": "استفسر عبر واتساب",
    "All": "الكل",
    "Pack": "العبوة",
    "Pack:": "العبوة:",
    "No products match your search. Try another word or choose All.": "لا توجد منتجات تطابق بحثك. جرّب كلمة أخرى أو اختر الكل.",
    "Filter": "تصفية",
    "Filters": "تصفية الفئات",
    "Filter by Category": "تصفية حسب القسم",
    "All Categories": "جميع الأقسام",
    "Clear Filter": "إلغاء التصفية",
    "Close Filters": "إغلاق",
    "Categories": "أقسام المنتجات",
    "Khayrat Beef Burger": "برجر بقري خيرات",

    // Product Categories
    "Basmati Rice": "أرز بسمتي",
    "Sella Basmati Rice": "أرز بسمتي سيلا",
    "Jeerakashala Rice": "أرز جيراكاشالا",
    "Specialty & Regional Rice": "أرز متخصص وإقليمي",
    "Other Rice": "أصناف أرز أخرى",
    "Flour": "طحين",
    "Flour & Rice Powders": "الطحين ودقيق الأرز",
    "Spices & Masalas": "البهارات والتوابل",
    "Pickles & Pastes": "المخللات والمعاجين",
    "Sauces & Condiments": "الصلصات والتوابل السائلة",
    "Tamarind": "تمر هندي",
    "Pickle": "مخللات",
    "Ketchup": "كاتشب",
    "Mayonnaise": "مايونيز",
    "Honey": "عسل طبيعي",
    "Peanut Butter": "زبدة الفول السوداني",
    "Juices & Puffed Rice": "عصائر وأرز منتفخ",
    "Oil Range": "تشكيلة الزيوت",
    "Cooking Oils": "زيوت الطهي",
    "Water": "مياه معبأة",
    "Beverages & Water": "المشروبات والمياه",
    "Tea & Coffee": "الشاي والقهوة",
    "Condiments, Sauces & Syrups": "الصلصات والتوابل والشراب",
    "Canned Foods": "أغذية معلبة",
    "Evaporated Milk & Tea Powder": "حليب مبخر وشاي",
    "Salt": "ملح طعام",
    "Laundry & Detergents": "منظفات ومساحيق غسيل",
    "Detergents & Cleaning": "المنظفات ومواد التنظيف",
    "Disposable": "مستهلكات وورقيات",
    "Disposables & Packaging": "المستهلكات والتغليف",
    "Frozen Poultry & Parts": "دواجن مجمدة وأجزاؤها",
    "Frozen Poultry & Meats": "الدواجن واللحوم المجمدة",
    "Frozen Delicacies": "مقبلات وأطباق شهية مجمدة",
    "Frozen Vegetables": "خضروات مجمدة",
    "Frozen Vegetables & Sides": "الخضروات والمقبلات المجمدة",
    "Fruit & Fruit Pulps": "فواكه ولب الفواكه",
    "Dessert Mixes": "خلطات الحلويات",
    "Bakery & Dessert Mixes": "المخبوزات وخلطات الحلويات",
    "Dairy & Ghee": "منتجات الألبان والسمن",
    "Noodles & Vermicelli": "نودلز وشعيرية",
    "Breakfast Range": "أصناف الإفطار والمخبوزات",
    "Staples & Pantry": "المواد الغذائية الأساسية",

    // Contact Page specific
    "Contact MAAS Wholesale": "تواصل مع ماس لتجارة الجملة",
    "Reach our sales and orders team directly by phone, WhatsApp, or email, or visit our Doha office and Birkat Al Awamer warehouse.": "تواصل مع فريق المبيعات والطلبات مباشرة عبر الهاتف أو الواتساب أو البريد الإلكتروني، أو قم بزيارة مكتبنا في الدوحة ومستودعنا في بركة العوامر.",
    "Product Inquiry": "استفسار عن منتج",
    "Inquire via Email": "استفسر عبر البريد الإلكتروني",
    "Tell us what you buy and how often. Our sales team replies with pricing and a delivery schedule.": "أخبرنا باحتياجاتك ومعدل الشراء، وسيقوم فريق مبيعاتنا بالرد بقائمة الأسعار ومواعيد التسليم.",
    "Thank you. Your request has been received and our team will contact you soon.": "شكراً لك. تم استلام طلبك وسيتواصل معك فريقنا في أقرب وقت.",
    "Please fill in your name, email and message, then send again.": "يرجى ملء الاسم والبريد الإلكتروني والرسالة، ثم المحاولة مرة أخرى.",
    "Company / Business Name": "اسم الشركة / المنشأة",
    "Your Name *": "الاسم الكريم *",
    "Work Email *": "البريد الإلكتروني للعمل *",
    "Phone or WhatsApp": "الهاتف أو الواتساب",
    "Business Sector": "قطاع العمل",
    "Expected Volume or Frequency": "الكمية أو وتيرة الطلب المتوقعة",
    "Products of Interest": "المنتجات المطلوبة",
    "Delivery Requirements & Message *": "متطلبات التوصيل وملاحظاتك *",
    "Send Quotation Request": "إرسال طلب عرض الأسعار",
    "Talk to us directly": "تحدث إلينا مباشرة",
    "Customer support and orders": "خدمة العملاء والطلبات",
    "WhatsApp": "واتساب",
    "Office": "المكتب",
    "Email": "البريد الإلكتروني",
    "Connect with MAAS Wholesale": "تواصل مع ماس لتجارة الجملة",
    "Review us on Google Page": "قيّمنا على صفحة جوجل",
    "Office and warehouse": "المكتب والمستودع",
    "Office Address": "عنوان المكتب",
    "Warehouse Address": "عنوان المستودع",
    "Office:": "المكتب:",
    "Warehouse:": "المستودع:",
    "Operating hours": "أوقات العمل",
    "Open in Google Maps →": "فتح في خرائط جوجل ←",
    "Open Office in Google Maps →": "فتح موقع المكتب في خرائط جوجل ←",
    "Open Warehouse in Google Maps →": "فتح موقع المستودع في خرائط جوجل ←",
    "Office Map": "خريطة المكتب",
    "Warehouse Map": "خريطة المستودع",
    "View Office Location →": "عرض موقع المكتب ←",
    "Building No: 140, Street: 2, Zone: 57, Doha, Qatar": "مبنى رقم 140، شارع 2، منطقة 57، الدوحة، قطر",
    "Building No: 138, Street: 3155, Zone: 91, Birkat Al Awamer, Qatar": "مبنى رقم 138، شارع 3155، منطقة 91، بركة العوامر، قطر",

    // Placeholders
    "e.g. Grand Pearl Hotel": "مثال: فندق اللؤلؤة الكبير",
    "Full name": "الاسم بالكامل",
    "name@company.qa": "name@company.qa",
    "+974 ...": "+974 ...",
    "e.g. 50 cartons weekly": "مثال: 50 كرتون أسبوعياً",
    "Item names, brands or pack sizes": "أسماء الأصناف، العلامات التجارية أو أحجام العبوات",
    "Specify delivery location in Qatar, timing schedule, and any special logistics details": "حدد موقع التوصيل في قطر، الجدول الزمني المطلوب، وأي تفاصيل لوجستية خاصة",

    // Business Sector Dropdown Options
    "Hotel / Resort": "فندق / منتجع",
    "Restaurant / Cafe": "مطعم / مقهى",
    "Catering Company": "شركة تموين وضيافة",
    "Commercial Bakery": "مخبز تجاري",
    "Supermarket / Hypermarket": "سوبرماركت / هايبرماركت",
    "Institution / Government": "مؤسسة / جهة حكومية",
    "Other": "أخرى",

    // Footer
    "Quick Links": "روابط سريعة",
    "Contact Details": "معلومات الاتصال",
    "Orders:": "الطلبات:",
    "WhatsApp:": "واتساب:",
    "Tel:": "الهاتف:",
    "Email:": "البريد:",
    "MAAS Wholesale Trading. All rights reserved.": "ماس لتجارة الجملة. جميع الحقوق محفوظة.",
    "Designed and Developed by": "تصميم وتطوير بواسطة",
    "Chat with MAAS Wholesale on WhatsApp": "محادثة ماس لتجارة الجملة عبر واتساب"
  };

  // Reverse mapping for English recovery
  const REVERSE_DICTIONARY = {};
  Object.keys(DICTIONARY).forEach(en => {
    REVERSE_DICTIONARY[DICTIONARY[en]] = en;
  });

  // Current language state
  let currentLang = 'en';

  /** Get saved language preference from localStorage or cookie */
  function getInitialLang() {
    try {
      const stored = localStorage.getItem('maas_lang');
      if (stored === 'ar' || stored === 'en') return stored;
      const cookieMatch = document.cookie.match(/(?:^|; )maas_lang=([^;]*)/);
      if (cookieMatch && (cookieMatch[1] === 'ar' || cookieMatch[1] === 'en')) {
        return cookieMatch[1];
      }
    } catch (e) {}
    return 'en';
  }

  /** Translate a single string */
  function t(str) {
    if (!str) return str;
    const trimmed = String(str).trim();
    if (currentLang === 'ar') {
      return DICTIONARY[trimmed] || str;
    } else {
      return REVERSE_DICTIONARY[trimmed] || str;
    }
  }

  /** Update text nodes in an element */
  function translateNode(node) {
    if (!node) return;

    // Handle text nodes
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue;
      const trimmed = text.trim();
      if (!trimmed || trimmed.length < 2) return;

      // Skip script/style parent
      const parentTag = node.parentElement ? node.parentElement.tagName.toLowerCase() : '';
      if (['script', 'style', 'noscript', 'code'].includes(parentTag)) return;

      if (currentLang === 'ar') {
        if (!node._origText) {
          node._origText = text;
        }
        if (DICTIONARY[trimmed]) {
          const leadingWs = text.match(/^\s*/)[0];
          const trailingWs = text.match(/\s*$/)[0];
          node.nodeValue = leadingWs + DICTIONARY[trimmed] + trailingWs;
        }
      } else {
        if (node._origText !== undefined) {
          node.nodeValue = node._origText;
        } else if (REVERSE_DICTIONARY[trimmed]) {
          const leadingWs = text.match(/^\s*/)[0];
          const trailingWs = text.match(/\s*$/)[0];
          node.nodeValue = leadingWs + REVERSE_DICTIONARY[trimmed] + trailingWs;
        }
      }
      return;
    }

    // Handle Element nodes
    if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();
      if (['script', 'style', 'noscript'].includes(tag)) return;

      // Translate attributes: placeholder, title, aria-label
      if (node.hasAttribute('placeholder')) {
        const ph = node.getAttribute('placeholder');
        if (currentLang === 'ar') {
          if (!node._origPlaceholder) node._origPlaceholder = ph;
          if (DICTIONARY[ph]) node.setAttribute('placeholder', DICTIONARY[ph]);
        } else if (node._origPlaceholder) {
          node.setAttribute('placeholder', node._origPlaceholder);
        }
      }

      if (node.hasAttribute('title')) {
        const title = node.getAttribute('title');
        if (currentLang === 'ar') {
          if (!node._origTitle) node._origTitle = title;
          if (DICTIONARY[title]) node.setAttribute('title', DICTIONARY[title]);
        } else if (node._origTitle) {
          node.setAttribute('title', node._origTitle);
        }
      }

      // Handle select options
      if (tag === 'option') {
        const optText = node.textContent.trim();
        if (currentLang === 'ar') {
          if (!node._origText) node._origText = optText;
          if (DICTIONARY[optText]) node.textContent = DICTIONARY[optText];
        } else if (node._origText) {
          node.textContent = node._origText;
        }
        return;
      }

      // Recurse into children
      const children = Array.from(node.childNodes);
      for (let i = 0; i < children.length; i++) {
        translateNode(children[i]);
      }
    }
  }

  /** Update UI buttons and document meta for the active language */
  function updateLanguageControls() {
    const isAr = currentLang === 'ar';

    // 1. HTML tag attributes
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    // 2. Update all toggle button labels (showing the other language to switch to)
    document.querySelectorAll('.langToggleText').forEach(el => {
      el.textContent = isAr ? 'English' : 'العربية';
    });

    document.querySelectorAll('.langCurrentDesc').forEach(el => {
      el.textContent = isAr ? 'اللغة الحالية: العربية' : 'Current: English';
    });

    // 3. Update document title
    if (isAr) {
      if (!document._origTitle) document._origTitle = document.title;
      document.title = document.title
        .replace('MAAS Wholesale Qatar', 'ماس لتجارة الجملة قطر')
        .replace('Product Catalogue', 'دليل المنتجات')
        .replace('About', 'من نحن')
        .replace('Services', 'الخدمات')
        .replace('Contact & RFQ', 'اتصل بنا وطلب تسعيرة')
        .replace('Home', 'الرئيسية');
    } else if (document._origTitle) {
      document.title = document._origTitle;
    }
  }

  /** Apply language across the full DOM */
  function applyLanguage(lang) {
    currentLang = lang;
    try {
      localStorage.setItem('maas_lang', lang);
      document.cookie = 'maas_lang=' + lang + ';path=/;max-age=31536000';
    } catch (e) {}

    updateLanguageControls();
    translateNode(document.body);

    // Notify listeners (e.g. products page)
    window.dispatchEvent(new CustomEvent('maasLangChanged', { detail: { lang } }));
  }

  /** Toggle language between English and Arabic */
  function toggleLang() {
    const next = currentLang === 'ar' ? 'en' : 'ar';
    applyLanguage(next);
  }

  // Export / Attach to global
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DICTIONARY, t };
  }
  if (typeof window !== 'undefined') {
    window.maasI18n = {
      getLang: () => currentLang,
      setLang: applyLanguage,
      toggleLang: toggleLang,
      t: t
    };
  }

  // Initialize as soon as DOM is interactive
  function init() {
    if (typeof document === 'undefined') return;
    const targetLang = getInitialLang();
    if (targetLang === 'ar') {
      applyLanguage('ar');
    } else {
      updateLanguageControls();
    }

    // Watch for dynamically added nodes (modal, products render, etc.)
    if (typeof MutationObserver !== 'undefined' && document.body) {
      const observer = new MutationObserver(mutations => {
        if (currentLang !== 'ar') return;
        mutations.forEach(mutation => {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
              translateNode(node);
            }
          });
        });
      });

      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
