export const glossaryData = [
  // ===================== GA4 & WEB ANALYTICS =====================
  {
    term: "GA4 (Google Analytics 4)",
    ar: "تحليلات جوجل الجيل الرابع",
    category: "GA4 & Analytics",
    definition: "منصة تحليلات الويب والتطبيقات الحديثة من جوجل القائمة على نموذج الأحداث (Event-Based)، تتيح تتبع رحلة العميل عبر أجهزة متعددة وتوقع سلوك الشراء بالذكاء الاصطناعي.",
    formula: "Event-based data model replacing Universal Analytics"
  },
  {
    term: "Engagement Rate (GA4)",
    ar: "معدل التفاعل في GA4",
    category: "GA4 & Analytics",
    definition: "المقياس البديل لمعدل الارتداد (Bounce Rate) القديم. يحسب نسبة الجلسات التي استمرت أكثر من 10 ثوانٍ، أو احتوت على تحويل (Conversion)، أو تصفح فيها المستخدم صفحتين أو أكثر.",
    formula: "Engagement Rate = (Engaged Sessions ÷ Total Sessions) × 100%"
  },
  {
    term: "Bounce Rate (GA4)",
    ar: "معدل الارتداد في GA4",
    category: "GA4 & Analytics",
    definition: "في GA4 هو النسبة المتبقية من الجلسات غير المتفاعلة (أي 100% ناقص معدل التفاعل). إذا كان معدل التفاعل 70%، فإن الارتداد يكون 30%.",
    formula: "Bounce Rate = 100% - Engagement Rate"
  },
  {
    term: "Data-Driven Attribution (DDA)",
    ar: "الإسناد المعتمد على البيانات",
    category: "GA4 & Analytics",
    definition: "نموذج الإسناد الافتراضي في GA4، يستخدم خوارزميات الذكاء الاصطناعي لتوزيع الفضل في عملية الشراء على كل نقطة اتصال وإعلان ساهم في قرار العميل بنسب متفاوتة.",
    formula: "Algorithmic multi-touch attribution"
  },
  {
    term: "First-Click vs Last-Click Attribution",
    ar: "إسناد النقرة الأولى مقابل النقرة الأخيرة",
    category: "GA4 & Analytics",
    definition: "إسناد النقرة الأولى يعطي 100% من فضل البيع للإعلان الأول الذي عرّف العميل بالبراند، بينما إسناد النقرة الأخيرة يعطي الفضل بالكامل للإعلان الأخير الذي ضغط عليه قبل الدفع مباشرة.",
    formula: "First Click = Awareness focus | Last Click = Conversion focus"
  },
  {
    term: "Enhanced Measurement (GA4)",
    ar: "القياس المحسن في GA4",
    category: "GA4 & Analytics",
    definition: "ميزة تلقائية في GA4 تقيس تلقائياً التمرير لأسفل الصفحة (Scroll 90%)، الروابط الصادرة (Outbound clicks)، البحث الداخلي، وتحميل الملفات ومشاهدات يوتيوب بدون أكواد.",
    formula: "Automatic event collection toggle in GA4 Data Stream"
  },
  {
    term: "User ID (GA4)",
    ar: "معرّف المستخدم الموحد",
    category: "GA4 & Analytics",
    definition: "ميزة تتيح ربط زيارات نفس العميل المسجل عبر الهاتف واللابتوب تحت حساب واحد، لمعرفة هل تصفح على الموبايل ثم اشترى لاحقاً من الكمبيوتر.",
    formula: "Cross-device user journey stitching"
  },
  {
    term: "Google Signals",
    ar: "إشارات جوجل",
    category: "GA4 & Analytics",
    definition: "بيانات تتبع مجمعة من مستخدمي جوجل المسجلين الذين فعلوا تخصيص الإعلانات، تتيح تقارير ديموغرافية (السن، النوع، الاهتمامات) وتتبع التنقل بين الأجهزة في GA4.",
    formula: "Aggregated Google-account demographic data"
  },
  {
    term: "Event Parameters (GA4)",
    ar: "معلمات الأحداث في GA4",
    category: "GA4 & Analytics",
    definition: "معلومات تفصيلية إضافية تُرسل مع كل حدث. مثلاً مع حدث purchase ترسل معلمات مثل value وcurrency وitems لتحديد اسم المنتج وسعره.",
    formula: "gtag('event', 'purchase', { value: 500, currency: 'EGP' })"
  },
  {
    term: "Custom Dimensions & Metrics (GA4)",
    ar: "الأبعاد والمقاييس المخصصة",
    category: "GA4 & Analytics",
    definition: "إنشاء أبعاد ومقاييس خاصة ببيزنسك غير موجودة افتراضياً، مثل تصنيف نوع العميل (B2B مقابل B2C) أو مدة الاشتراك أو طريقة الشحن المفضلة.",
    formula: "Registered custom event parameters in GA4 Admin"
  },
  {
    term: "Conversion Path (GA4)",
    ar: "مسار التحويل المتعدد",
    category: "GA4 & Analytics",
    definition: "تقرير في GA4 يوضح التتابع الزمني الكامل للإعلانات والقنوات التي مر بها العميل (مثال: إعلان فيسبوك ⬅ ثم إعلان جوجل ⬅ ثم بحث مباشر ثم الشراء).",
    formula: "Multi-channel funnel touchpoint history"
  },

  // ===================== TRACKING & GTM =====================
  {
    term: "GTM (Google Tag Manager)",
    ar: "مدير وسوم جوجل",
    category: "Tracking & GTM",
    definition: "أداة مركزية تسمح بإضافة وإدارة وتعديل كل أكواد وبيكسلات التتبع (Meta, Google, TikTok, Snapchat, Hotjar) في موقعك من واجهة سهلة دون تعديل الكود المصدري للموقع.",
    formula: "Centralized Tag Management System"
  },
  {
    term: "DataLayer (GTM)",
    ar: "طبقة البيانات",
    category: "Tracking & GTM",
    definition: "كائن جافاسكريبت (JavaScript Object) ينشئه المبرمج أو المتجر لجمع بيانات المنتجات والأسعار والعملاء وتمريرها مباشرة إلى GTM لتوزيعها على كل المنصات الإعلانية بدقة.",
    formula: "window.dataLayer = window.dataLayer || []; dataLayer.push({...})"
  },
  {
    term: "Trigger (GTM)",
    ar: "المشغل أو شرط التفعيل",
    category: "Tracking & GTM",
    definition: "الشرط أو الحدث الذي يحدد متى ينطلق الوسم (Tag). أمثلة: عند النقر على زر محدد، أو فتح صفحة معينة (Thank You)، أو عند إرسال استمارة بنجاح.",
    formula: "Event listener + condition filter in GTM"
  },
  {
    term: "CAPI (Conversions API)",
    ar: "واجهة تحويلات الخادم لميتا",
    category: "Tracking & GTM",
    definition: "بروتوكول تتبع مباشر من سيرفر موقعك إلى سيرفر ميتا مباشرة، يتجاوز حواجب الإعلانات (Ad Blockers) وقيود متصفحات iOS Safari لضمان تسجيل 100% من المبيعات.",
    formula: "Server-to-Server direct API endpoint connection"
  },
  {
    term: "Event Deduplication",
    ar: "إلغاء تكرار الأحداث",
    category: "Tracking & GTM",
    definition: "عملية مطابقة يتم فيها إرسال نفس الطلب عبر البيكسل العادي والـ CAPI معاً، مع إرفاق نفس معرّف الحدث (event_id)، فتدمج المنصة الإشارتين وتحتسب عملية شراء واحدة فقط.",
    formula: "event_name + event_id match = 1 single conversion counted"
  },
  {
    term: "Event Match Quality (EMQ)",
    ar: "جودة مطابقة الأحداث في ميتا",
    category: "Tracking & GTM",
    definition: "نقطة تقييم من 1 إلى 10 تمنحها ميتا لبيانات CAPI بناءً على نسبة البيانات المطابقة المشفرة المرسلة (رقم الهاتف، الإيميل، الاسم، الـ IP، المدينة). النتيجة 8+ تعتبر ممتازة.",
    formula: "Customer information parameters match rate (1 to 10)"
  },
  {
    term: "Server-Side GTM (sGTM)",
    ar: "إدارة الوسوم من جانب الخادم",
    category: "Tracking & GTM",
    definition: "تشغيل حاوية GTM على سيرفر سحابي خاص (مثل Cloud Run)، بحيث يستقبل السيرفر البيانات أولاً، وينظفها، ثم يرسلها للمنصات، مما يرفع سرعة الموقع ويزيد أمان البيانات.",
    formula: "Cloud-hosted proxy container for tagging"
  },
  {
    term: "First-Party vs Third-Party Cookies",
    ar: "ملفات تعريف الارتباط الخاصة بالطرف الأول والثالث",
    category: "Tracking & GTM",
    definition: "ملفات الطرف الأول يضعها نطاق موقعك وتظل محفوظة وموثوقة، بينما ملفات الطرف الثالث تضعها منصات خارجية ويتم حظرها تدريجياً بواسطة المتصفحات الحديثة.",
    formula: "1st party: yourdomain.com | 3rd party: facebook.com tag on your site"
  },
  {
    term: "Consent Mode v2",
    ar: "وضع الموافقة الأوروبي الإصدار الثاني",
    category: "Tracking & GTM",
    definition: "آلية تفرضها جوجل للامتثال لقوانين الخصوصية، تضبط إشارات البيكسل تلقائياً بحسب موافقة أو رفض الزائر لملفات الكوكيز الإعلانية (ad_storage وad_user_data).",
    formula: "gtag('consent', 'update', { ad_storage: 'granted' })"
  },
  {
    term: "UTM Parameters",
    ar: "معلمات روابط التتبع",
    category: "Tracking & GTM",
    definition: "خمس ملحقات قياسية تلحق بنهاية الرابط (utm_source, utm_medium, utm_campaign, utm_content, utm_term) لتحديد مصدر الحملة والإعلان داخل التحليلات.",
    formula: "?utm_source=meta&utm_medium=cpc&utm_campaign=summer&utm_content=v1"
  },
  {
    term: "SKAdNetwork (SKAN) & Apple ATT",
    ar: "بروتوكول أبل لتتبع تطبيقات iOS",
    category: "Tracking & GTM",
    definition: "إطار خصوصية أبل الذي يقيد تتبع مستخدمي iPhone ويوفر بيانات إعلانية مجملة ومجهولة الهوية مع تأخير زمني من 24 إلى 48 ساعة لحماية خصوصية المستخدمين.",
    formula: "Apple's privacy-preserving attribution API"
  },

  // ===================== FINANCIAL & E-COMMERCE METRICS =====================
  {
    term: "MER (Marketing Efficiency Ratio)",
    ar: "مقياس كفاءة التسويق الشامل (Blended ROAS)",
    category: "Finance & Metrics",
    definition: "المقياس الحقيقي الأكثر مصداقية لكفاءة البيزنس: إجمالي إيرادات المتجر من كل القنوات مقسوماً على إجمالي المصروف الإعلاني في كل المنصات مجتمعة.",
    formula: "MER = Total Store Revenue ÷ Total Marketing Ad Spend"
  },
  {
    term: "ROAS (Return On Ad Spend)",
    ar: "العائد على الإنفاق الإعلاني",
    category: "Finance & Metrics",
    definition: "إجمالي قيمة المبيعات المنسوبة لحملة معينة مقسوماً على المبلغ المصروف في هذه الحملة على لوحة الإعلانات.",
    formula: "ROAS = Attributed Revenue ÷ Ad Spend"
  },
  {
    term: "Break-Even ROAS",
    ar: "عائد نقطة التعادل الإعلاني",
    category: "Finance & Metrics",
    definition: "أقل عائد إعلاني يجب أن تحققه الحملة لتغطية كل تكاليف المنتج والشحن والتشغيل دون أن يخسر البيزنس جنيهاً واحداً.",
    formula: "Break-Even ROAS = 1 ÷ Gross Profit Margin %"
  },
  {
    term: "AOV (Average Order Value)",
    ar: "متوسط قيمة الطلب",
    category: "Finance & Metrics",
    definition: "متوسط الفلوس التي يدفعها العميل في الفاتورة الواحدة. رفعه عبر العروض المجمعة (Bundles) والـ Upsell هو أسرع طريقة لمضاعفة الـ ROAS.",
    formula: "AOV = Total Revenue ÷ Total Number of Orders"
  },
  {
    term: "CAC (Customer Acquisition Cost)",
    ar: "تكلفة الاستحواذ على عميل",
    category: "Finance & Metrics",
    definition: "المبلغ الإجمالي المصروف في التسويق والإعلانات مقسوماً على عدد العملاء الجدد المكتسبين في تلك الفترة.",
    formula: "CAC = Total Ad Spend ÷ Number of New Customers"
  },
  {
    term: "nCAC (New Customer Acquisition Cost)",
    ar: "تكلفة الاستحواذ على عميل جديد تماماً",
    category: "Finance & Metrics",
    definition: "عزل ميزانية استقطاب الجماهير الباردة (Cold Traffic) وقسمتها على العملاء الجدد فقط الذين لم يشتروا من المتجر من قبل إطلاقاً.",
    formula: "nCAC = Prospecting Spend ÷ First-Time Buyers"
  },
  {
    term: "LTV / CLV (Customer Lifetime Value)",
    ar: "القيمة الدائمة للعميل",
    category: "Finance & Metrics",
    definition: "إجمالي الأرباح والمبيعات التي يدرها العميل على متجرك طوال مدة علاقته بالبراند على مدار أشهر أو سنوات.",
    formula: "LTV = AOV × Purchase Frequency × Retention Lifespan"
  },
  {
    term: "LTV : CAC Ratio",
    ar: "نسبة القيمة الدائمة لتكلفة الاستحواذ",
    category: "Finance & Metrics",
    definition: "المؤشر المالي الذهبي لصحة الشركة. النسبة المثالية في المشاريع القوية المستدامة هي 3:1 أو أعلى (كل جنيه تصرفه في الاكتساب يرجع 3 جنيهات على المدى الطويل).",
    formula: "Healthy Benchmark: LTV / CAC >= 3.0"
  },
  {
    term: "COGS (Cost of Goods Sold)",
    ar: "تكلفة البضاعة المباعة",
    category: "Finance & Metrics",
    definition: "التكلفة المباشرة لتصنيع أو شراء المنتج (المواد الخام، التصنيع، الشحن من المصنع)، دون احتساب المصاريف الإدارية والتسويقية.",
    formula: "Direct product manufacturing or wholesale cost"
  },
  {
    term: "Contribution Margin (CM)",
    ar: "هامش المساهمة الربحية",
    category: "Finance & Metrics",
    definition: "المبلغ المتبقي من المبيعات بعد خصم تكلفة البضاعة وتكلفة الشحن والمصروف الإعلاني المباشر، والذي يغطي المصاريف الثابتة ويشكل صافي الربح.",
    formula: "Contribution Margin = Revenue - (COGS + Shipping + Ad Spend)"
  },
  {
    term: "Repeat Purchase Rate (RPR)",
    ar: "معدل تكرار الشراء",
    category: "Finance & Metrics",
    definition: "النسبة المئوية للعملاء الذين عادوا للشراء من متجرك مرتين أو أكثر. ارتفاع هذا المعدل يعفيك من الصرف المستمر على إعلانات الاكتساب الباردة.",
    formula: "RPR = (Customers with >1 purchase ÷ Total Customers) × 100%"
  },
  {
    term: "Churn Rate",
    ar: "معدل التسرب وفقدان العملاء",
    category: "Finance & Metrics",
    definition: "نسبة العملاء أو المشتركين الذين توقفوا عن التعامل مع متجرك أو ألغوا اشتراكهم خلال فترة زمنية محددة.",
    formula: "Churn Rate = (Lost Customers ÷ Customers at Start) × 100%"
  },
  {
    term: "COD Confirmation Rate & Delivery Rate",
    ar: "نسبة تأكيد وتسليم طلبات الدفع عند الاستلام",
    category: "Finance & Metrics",
    definition: "في أسواق الدفع عند الاستلام، نسبة تأكيد الطلب هاتفياً (Confirmation Rate يجب أن تكون 80%+)، ونسبة الاستلام الفعلي من شركة الشحن (Delivery Rate يجب أن تكون 70%+).",
    formula: "Delivered Orders ÷ Total Placed Orders × 100%"
  },

  // ===================== CORE AD METRICS & KPIS =====================
  {
    term: "CPM (Cost Per Mille)",
    ar: "تكلفة كل ألف ظهور",
    category: "Metrics & KPIs",
    definition: "المبلغ الذي تحاسبك عليه المنصة الإعلانية مقابل عرض إعلانك 1,000 مرة في مزاد الظهور.",
    formula: "CPM = (Total Spend ÷ Impressions) × 1,000"
  },
  {
    term: "CTR (Click-Through Rate)",
    ar: "معدل النقر إلى الظهور",
    category: "Metrics & KPIs",
    definition: "نسبة الأشخاص الذين ضغطوا على إعلانك مقارنة بعدد مرات ظهوره. ينقسم إلى CTR (All) وCTR (Link Click-Through Rate) وهو الأهم لقياس التحويل للموقع.",
    formula: "CTR = (Clicks ÷ Impressions) × 100%"
  },
  {
    term: "CPC (Cost Per Click)",
    ar: "تكلفة النقرة الواحدة",
    category: "Metrics & KPIs",
    definition: "المبلغ الذي تخصمه المنصة منك في كل مرة يضغط فيها شخص على رابط إعلانك.",
    formula: "CPC = Total Spend ÷ Total Link Clicks"
  },
  {
    term: "CPA (Cost Per Acquisition)",
    ar: "تكلفة الشراء أو الإجراء المكتمل",
    category: "Metrics & KPIs",
    definition: "متوسط ما تصرفه على الإعلانات للحصول على طلب شراء واحد مكتمل على الموقع أو عميل محتمل.",
    formula: "CPA = Total Spend ÷ Total Conversions"
  },
  {
    term: "Frequency",
    ar: "التكرار الإعلاني",
    category: "Metrics & KPIs",
    definition: "متوسط عدد المرات التي شاهد فيها الشخص الواحد إعلانك. ارتفاعه فوق 3.0 في الجماهير الباردة يدل على تشبع الجمهور وبداية إرهاق الإعلان.",
    formula: "Frequency = Impressions ÷ Reach"
  },
  {
    term: "Hook Rate / Thumb-Stop Rate",
    ar: "معدل الخطاف وإيقاف التمرير",
    category: "Metrics & KPIs",
    definition: "نسبة الأشخاص الذين شاهدوا أول 3 ثوانٍ من الفيديو الإعلاني مقارنة بإجمالي مرات الظهور. المقياس الذهبي هو 30% فأكثر.",
    formula: "Hook Rate = (3-Second Video Plays ÷ Impressions) × 100%"
  },
  {
    term: "Hold Rate / Retention Rate",
    ar: "معدل استمرار المشاهدة",
    category: "Metrics & KPIs",
    definition: "نسبة الأشخاص الذين أكملوا مشاهدة 15 ثانية أو 100% من الفيديو مقارنة بمن شاهدوا أول 3 ثوانٍ. يقيس جودة قصة الإعلان وقدرته على الإقناع.",
    formula: "Hold Rate = (ThruPlays or 100% Plays ÷ 3-Second Plays) × 100%"
  },
  {
    term: "Drop-Off Rate (Click to Landing Page View)",
    ar: "نسبة فقدان الزيارات بين النقرة والموقع",
    category: "Metrics & KPIs",
    definition: "الفرق بين من ضغطوا على رابط الإعلان ومن وصلوا لصفحة الموقع بالفعل. إذا كانت نسبة الفقدان تتجاوز 25%، فهذا يعني أن الموقع بطيء جداً في التحميل.",
    formula: "Drop-Off = 1 - (Landing Page Views ÷ Link Clicks)"
  },
  {
    term: "Add to Cart Rate (ATC %)",
    ar: "معدل الإضافة للسلة",
    category: "Metrics & KPIs",
    definition: "نسبة زوار الموقع الذين أضافوا المنتج لسلة الشراء. المعدل الصحي في المتاجر يتراوح بين 5% إلى 10%.",
    formula: "ATC % = (Adds to Cart ÷ Total Unique Visitors) × 100%"
  },
  {
    term: "Cart Abandonment Rate",
    ar: "معدل السلات المتروكة",
    category: "Metrics & KPIs",
    definition: "نسبة العملاء الذين أضافوا منتجات للسلة لكنهم غادروا دون إتمام عملية الدفع. المتوسط العالمي حوالي 70%. علاجه إعلانات إعادة الاستهداف ورسائل الواتساب.",
    formula: "Abandoned Carts % = (1 - (Purchases ÷ Adds to Cart)) × 100%"
  },

  // ===================== META ADS SPECIFIC =====================
  {
    term: "Advantage+ Shopping Campaigns (ASC)",
    ar: "حملات شوبينج الذكية في ميتا",
    category: "Meta Ads",
    definition: "الجيل الأحدث من حملات مبيعات التجارة الإلكترونية، تعتمد بالكامل على خوارزميات الذكاء الاصطناعي في اختيار الجماهير والمواضع والكرييتف معاً في حملة واحدة مدمجة.",
    formula: "Fully automated AI-driven e-commerce campaign"
  },
  {
    term: "Advantage+ Audience",
    ar: "جمهور Advantage+ المقترح",
    category: "Meta Ads",
    definition: "نظام الاستهداف الحديث في ميتا، حيث تقدم اقتراحات إرشادية (Suggestions) للمنصة، وتعطي الخوارزمية الحرية للتوسع والبحث عن مشترين خارج هذه الاهتمامات إذا حققت نتائج أرخص.",
    formula: "Audience controls (hard limits) + Suggestions (AI flexibility)"
  },
  {
    term: "CBO (Advantage Campaign Budget)",
    ar: "ميزانية الحملة التلقائية",
    category: "Meta Ads",
    definition: "تحديد الميزانية الإجمالية على مستوى الحملة ككل، ودع الذكاء الاصطناعي يوزع الفلوس لحظة بلحظة على المجموعة الإعلانية الأكثر مبيعاً وأقل تكلفة.",
    formula: "Campaign-level budget distribution"
  },
  {
    term: "ABO (Ad Set Budget Optimization)",
    ar: "ميزانية المجموعة الإعلانية الفردية",
    category: "Meta Ads",
    definition: "تحديد ميزانية ثابتة لكل مجموعة إعلانية على حدة. الاستخدام الأمثل لها هو مرحلة اختبار الأفكار والجماهير لضمان عدم تحيز المنصة لمجموعة على حساب أخرى.",
    formula: "Ad set-level fixed budget allocation"
  },
  {
    term: "3:2:2 Creative Testing Method",
    ar: "منهجية 3:2:2 لاختبار الكرييتف",
    category: "Meta Ads",
    definition: "أقوى استراتيجية اختبار في ميتا عبر الـ Dynamic Creative: تضع في إعلان ديناميكي 3 فيديوهات أو صور مختلفة، مع نصين إعلانيين (2 Copies)، وعنوانين رئيسيين (2 Headlines).",
    formula: "3 Creatives × 2 Primary Texts × 2 Headlines"
  },
  {
    term: "Lookalike Audience (LAL)",
    ar: "الجمهور الشبيه",
    category: "Meta Ads",
    definition: "جمهور جديد تستخرجه خوارزمية ميتا يمثل أكثر نسبة تشابه وسلوك (من 1% إلى 10%) مع أفضل عملائك السابقين المشترين في المتجر.",
    formula: "1% to 10% similarity based on seed customer data"
  },
  {
    term: "Custom Audience",
    ar: "الجمهور المخصص",
    category: "Meta Ads",
    definition: "جمهور تم إنشاؤه بناءً على بيانات وتفاعل سابق مع علامتك التجارية، مثل قائمة أرقام الهواتف والإيميلات، زوار الموقع، أو المتفاعلين مع إنستجرام.",
    formula: "1st-party engagement / website retargeting segment"
  },
  {
    term: "Broad Targeting",
    ar: "الاستهداف المفتوح / الواسع",
    category: "Meta Ads",
    definition: "تشغيل الإعلانات دون تحديد أي اهتمامات أو سلوكيات إطلاقاً، وتحديد السن والدولة فقط، والاعتماد على نص وتصميم الإعلان نفسه كفلتر يجذب العميل المهتم.",
    formula: "Age + Gender + Location with Zero Detailed Interests"
  },
  {
    term: "Cost Cap & Bid Cap",
    ar: "سقف التكلفة وسقف المزايدة",
    category: "Meta Ads",
    definition: "استراتيجيات مزايدة يدوية تمنع ميتا من شراء عمليات تحويل تتجاوز سعراً محدداً مسبقاً (مثال: لا تشتري أوردر بأكثر من 150 ج.م)، مما يحمي هوامش الأرباح في المواسم الشرسة.",
    formula: "Manual bidding constraints to cap CPA"
  },
  {
    term: "Creative Fatigue",
    ar: "إرهاق الإعلان وتشبع الجمهور",
    category: "Meta Ads",
    definition: "تراجع أداء الإعلان وارتفاع تكلفة الشراء بعد رؤية الجمهور له عدة مرات وتجاوز التكرار لمعدلات مرتفعة. علاجه ضخ زوايا إعلانية وفيديوهات جديدة أسبوعياً.",
    formula: "Rising Frequency + Dropping CTR + Rising CPA"
  },
  {
    term: "Auction Overlap",
    ar: "تداخل المزاد الذاتي",
    category: "Meta Ads",
    definition: "عندما تطلق مجموعات إعلانية متعددة في نفس الحساب تستهدف نفس الجمهور، فتنافس إعلاناتك بعضها البعض في المزاد، وتقوم ميتا بإيقاف بعضها لحمايتك.",
    formula: "Internal audience collision in the same ad account"
  },
  {
    term: "Learning Phase & Learning Limited",
    ar: "مرحلة التعلم والتعلم المحدود",
    category: "Meta Ads",
    definition: "تحتاج المجموعة الإعلانية لحوالي 50 حدث تحويل في 7 أيام للخروج من مرحلة التعلم. إذا لم تحققها بسبب صغر الميزانية أو صعوبة الهدف، تظهر حالة Learning Limited.",
    formula: "Requires ~50 conversion events in 7 days"
  },

  // ===================== CREATIVE & CONTENT STRATEGY =====================
  {
    term: "UGC (User Generated Content)",
    ar: "المحتوى المصنوع من المستخدمين",
    category: "Creative Strategy",
    definition: "فيديوهات وتجارب حقيقية يصورها عملاء حقيقيون أو صناع محتوى بكاميرا الهاتف العادية دون مبالغة إعلانية، وهي الأكثر ثقة والأعلى تحويلاً في السوشيال ميديا اليوم.",
    formula: "Authentic, native-style mobile video content"
  },
  {
    term: "The Hook (First 3 Seconds)",
    ar: "الخطاف البصري واللفظي",
    category: "Creative Strategy",
    definition: "أول ثانيتين إلى 3 ثوانٍ في الفيديو، وظيفتها الوحيدة كسر نمط التصفح (Pattern Interrupt) وإجبار المستخدم على إيقاف إصبعه عن التمرير والاستماع.",
    formula: "Scroll-stopping opening visual/audio statement"
  },
  {
    term: "Hook Variation Testing",
    ar: "اختبار تنويع الخطافات",
    category: "Creative Strategy",
    definition: "أسرع وأرخص طريقة لصناعة إعلانات جديدة: أخذ نفس الفيديو الإعلاني الرابح بالكامل، وصناعة 5 نسخ منه بتغيير أول 3 ثوانٍ فقط (5 خطافات مختلفة).",
    formula: "Same core body + 5 different 3-second opening hooks"
  },
  {
    term: "Visual Social Proof",
    ar: "الإثبات الاجتماعي البصري",
    category: "Creative Strategy",
    definition: "عرض لقطات حقيقية للمنتج أثناء التغليف، تعليقات العملاء ورسائل الواتساب التي تمدح جودته، وصور المشاهير أو تقييمات النجوم لزرع الثقة الفورية.",
    formula: "Customer reviews + unboxing clips inside the creative"
  },
  {
    term: "Call to Action (CTA)",
    ar: "الدعوة الصريحة لاتخاذ إجراء",
    category: "Creative Strategy",
    definition: "الطلب الواضح والمباشر من المشاهد في نهاية الإعلان (مثال: «اضغط على الرابط بالأسفل واطلب نسختك بخصم 30% قبل نفاد الكمية»).",
    formula: "Direct, unambiguous command to take the next step"
  },

  // ===================== CRO & LANDING PAGES =====================
  {
    term: "CRO (Conversion Rate Optimization)",
    ar: "تحسين معدل التحويل",
    category: "CRO & Pages",
    definition: "علم وممارسة تحسين صفحات الهبوط وعملية الشراء لرفع نسبة من يشترون بالفعل من إجمالي الزوار دون الحاجة لزيادة ميزانية الإعلانات.",
    formula: "CR % = (Purchases ÷ Total Visitors) × 100%"
  },
  {
    term: "Message Match",
    ar: "تطابق الرسالة الإعلانية مع الموقع",
    category: "CRO & Pages",
    definition: "تطابق العنوان والصورة والخصم المكتوب في الإعلان مع أول ما يراه العميل عند فتح صفحة الهبوط فوراً لمنع الحيرة والارتداد السريع.",
    formula: "Ad Headline & Creative = Landing Page Header & Visuals"
  },
  {
    term: "Above The Fold",
    ar: "المساحة المرئية الأولى لصفحة الهبوط",
    category: "CRO & Pages",
    definition: "الجزء الذي يظهر على شاشة هاتف العميل فور فتح الرابط دون الحاجة للتمرير لأسفل (Scroll)، ويجب أن يحتوي على العنوان والصورة وزر الشراء.",
    formula: "Initial visible screen view without scrolling"
  },
  {
    term: "Sticky Buy Button",
    ar: "زر الشراء العائم / الثابت",
    category: "CRO & Pages",
    definition: "زر شراء ثابت يظل ملازماً لأسفل شاشة الهاتف طوال تصفح العميل لصفحة المنتج، بحيث يستطيع الضغط عليه في أي لحظة دون البحث عن الزر.",
    formula: "Floating mobile checkout button"
  },
  {
    term: "One-Page Checkout",
    ar: "الدفع والطلب في صفحة واحدة",
    category: "CRO & Pages",
    definition: "دمج سلة المشتريات ونموذج إدخال بيانات الاسم والعنوان وزر تأكيد الطلب في نفس صفحة المنتج مباشرة دون المرور بـ 4 خطوات معقدة.",
    formula: "Zero-friction single page order form"
  },
  {
    term: "A/B Split Testing",
    ar: "الاختبار المقارن A/B",
    category: "CRO & Pages",
    definition: "توجيه نصف الزوار لنسخة (A) من صفحة الهبوط ونصفهم الآخر لنسخة (B) مع تغيير متغير واحد فقط (مثل لون الزر أو صياغة العنوان) لمعرفة أيهما يبيع أكثر.",
    formula: "50/50 traffic split to determine conversion winner"
  }
];
