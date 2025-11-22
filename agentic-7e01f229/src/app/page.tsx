"use client";

import type { JSX } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";

type Language = "en" | "ar";

const translations = {
  en: {
    languageName: "English",
    alternateLanguageName: "العربية",
    brandAlt: "DP2030 RainSeal cloud logo with balloon",
    hero: {
      eyebrow: "DP2030 CloudMark RainSeal",
      badge: "Certified Digital Asset",
      title: "DP2030 Traveler's Guide: FIFA World Cup 2026",
      subtitle:
        "A bilingual planning companion engineered for fans crossing the United States, Mexico, and Canada with confidence.",
      details: [
        { label: "Tournament Window", value: "11 June – 19 July 2026" },
        { label: "Host Nations", value: "United States • Mexico • Canada" },
        { label: "Matches & Venues", value: "104 matches • 16 host cities" },
      ],
      highlights: [
        {
          title: "Tri-nation ready",
          description:
            "Aligned entry, currency, and connectivity guidance calibrated for the unique US/MX/CA route.",
        },
        {
          title: "Matchday logistics",
          description:
            "Timeline from ticket drops to stadium access, layered with ground transport callouts and weather watch.",
        },
        {
          title: "DP2030 protection",
          description:
            "The DP2030 cloud & rain imprint authenticates this asset and locks your planning framework to a single source.",
        },
      ],
      ctaPrimary: "Download printable checklist",
      ctaSecondary: "Build your tri-nation route",
    },
    snapshot: {
      title: "Tournament snapshot",
      items: [
        {
          label: "Opening match",
          value: "Estadio Azteca, Mexico City",
          note: "June 11 • Elevation 2,200 m — hydrate & acclimatise",
        },
        {
          label: "Final",
          value: "MetLife Stadium, New York / New Jersey",
          note: "July 19 • Expect humid afternoons & late-evening breezes",
        },
        {
          label: "Weather pulse",
          value: "Early summer variability",
          note: "Prep layers for Canada nights & sun protection for US south",
        },
        {
          label: "Budget bands",
          value: "Avg $180–$420 nightly stays",
          note: "Secure cancellable rooms near transit hubs first",
        },
      ],
      advisory:
        "Data validated Q2 2024. Monitor federation updates for ticketing waves and any additional host city activations.",
    },
    countryTitle: "Nation-by-nation strategy",
    countryIntro:
      "Zoom into the major host cities, entry rules, and local rituals across the three nations. Use the tip blocks to anchor your travel rhythm.",
    countryGuides: [
      {
        country: "United States",
        summary:
          "Eleven host cities with mega-stadium capacity, from New York / New Jersey to Los Angeles. Book early for July weekends.",
        cities: [
          "New York / New Jersey",
          "Los Angeles",
          "Dallas",
          "Atlanta",
          "San Francisco Bay Area",
          "Miami",
          "Seattle",
          "Houston",
          "Kansas City",
          "Boston",
          "Philadelphia",
        ],
        pillars: [
          {
            title: "Entry & visas",
            points: [
              "Visa Waiver travellers: submit ESTA at least 72 hours in advance; others secure B1/B2 with stadium itinerary proof.",
              "Passport must be valid 6+ months beyond your final departure from North America.",
              "Digital copies of tickets and accommodation proofs speed up customs conversations—store securely offline.",
            ],
          },
          {
            title: "Transport pulse",
            points: [
              "Domestic flights link host hubs; target flexible fares around knockout weekends.",
              "Rail options: Amtrak (Northeast Corridor) + Brightline (Florida) for matchday congestion avoidance.",
              "Ride-hailing surge pricing spikes post-match—set stadium pick-up points outside security perimeters.",
            ],
          },
          {
            title: "Matchday highlights",
            points: [
              "MetLife & AT&T stadiums enforce clear-bag rules—max 12\"x6\"x12\" transparent.",
              "Tap into city fan festivals: LA Live, Centennial Olympic Park, Seattle Seattle Center.",
              "Weather watch: heat indexes in Texas & Georgia exceed 35°C; hydrate and plan shade breaks.",
            ],
          },
        ],
        tip: "Anchor your base near rapid transit (PATH, MARTA, DART) and stage same-day flights only when there is a back-up bus or rail option.",
      },
      {
        country: "Mexico",
        summary:
          "Three iconic host cities with football heritage and high-altitude energy: Mexico City, Guadalajara, Monterrey.",
        cities: ["Ciudad de México", "Guadalajara", "Monterrey"],
        pillars: [
          {
            title: "Entry & visas",
            points: [
              "Most travellers receive 180-day Forma Migratoria Múltiple (FMM) on arrival—complete online to skip lines.",
              "Keep your FMM stub and a printed hotel confirmation; random checks occur around stadium perimeters.",
              "Carry small denominations of MXN for local vendors—cards widely accepted but street food is often cash-only.",
            ],
          },
          {
            title: "Transport pulse",
            points: [
              "Mexico City: Metro + Metrobús move fastest on matchdays; buy rechargeable tarjeta in advance.",
              "Intercity hops via Aeroméxico, Viva Aerobus, Volaris—book morning slots to avoid afternoon storms.",
              "Authorized taxi ranks (Sitio) and vetted ride-hailing pick-up zones are safest late at night.",
            ],
          },
          {
            title: "Matchday highlights",
            points: [
              "Estadio Azteca renovation adds 360° hospitality village—arrive 2 hours early to clear security.",
              "Taste local classics: tacos al pastor (CDMX), tortas ahogadas (Guadalajara), cabrito (Monterrey).",
              "Altitude strategy: schedule light activities first 48 hours; supplement water with electrolytes.",
            ],
          },
        ],
        tip: "Expect afternoon showers—pack a light waterproof layer and use the DP2030 cloud icon to mark weather-dependent excursions.",
      },
      {
        country: "Canada",
        summary:
          "Two cutting-edge venues hosting world-class fixtures: Toronto's BMO Field (expanded) and Vancouver's BC Place.",
        cities: ["Toronto", "Vancouver"],
        pillars: [
          {
            title: "Entry & visas",
            points: [
              "Visa-exempt travellers require an eTA for air arrivals—link it to the passport used for US/MX entry.",
              "Declare goods over CAD 10,000 and large camera gear; Canada Border Services are thorough but efficient.",
              "Weather-adapted packing: evenings can dip below 12°C even in July, especially on the Pacific Coast.",
            ],
          },
          {
            title: "Transport pulse",
            points: [
              "Toronto: UP Express from Pearson to Union Station; add PRESTO card for TTC and GO Transit.",
              "Vancouver: Canada Line SkyTrain reaches BC Place swiftly; load Compass Card with day passes.",
              "Domestic flights via Air Canada and WestJet connect to Montreal or Calgary for training-camp tourism.",
            ],
          },
          {
            title: "Matchday highlights",
            points: [
              "Fan districts: Toronto Waterfront World Cup Village, Vancouver False Creek activations.",
              "Cuisine focus: poutine variations, Pacific salmon, specialty coffee for early kick-offs.",
              "Sunset matches in Vancouver demand layering—windbreakers recommended inside BC Place concourses.",
            ],
          },
        ],
        tip: "Bundle Vancouver + Seattle matches—train or coach across the border with Nexus/Global Entry lanes where eligible.",
      },
    ],
    checklist: {
      title: "DP2030 travel checklist",
      note: "Mark each item as you secure it. Keep both cloud-stamped digital copies and a printed pack in your travel binder.",
      categories: [
        {
          title: "Travel essentials",
          items: [
            "Multi-city flights with no-change-fee protection across USA, Mexico, Canada.",
            "Passport valid through January 2027; spare biometric photos for emergency replacements.",
            "Comprehensive travel insurance covering sport events, delays, and medical evacuation.",
            "Hotel reservations with free cancellation near verified transit lines.",
          ],
        },
        {
          title: "Tickets & matchday",
          items: [
            "FIFA ticketing app paired with backup PDF versions on encrypted storage.",
            "Stadium clear bag + compact rain poncho sized for carry-on compliance.",
            "Local SIM/eSIM QR code downloaded before departure with tournament alerts enabled.",
            "Pre-booked stadium shuttles or verified rideshare pick-up loops.",
          ],
        },
        {
          title: "Money & connectivity",
          items: [
            "Notify banks of tri-country transactions; enable contactless cards and set daily spend caps.",
            "USD cash for USA, MXN pesos for Mexico, CAD dollars for Canada in small denominations.",
            "Portable power bank (20,000 mAh) and universal travel adapters (Type A/B for USA/MX, Type A/B for CA).",
            "Cloud-synced expense tracker with offline mode to split costs among your group.",
          ],
        },
        {
          title: "Wellbeing & culture",
          items: [
            "Altitude acclimatisation plan for Mexico City and Guadalajara (arrive 48 hours early).",
            "Vaccination and medication letter (Arabic/English) to ease customs checks.",
            "Curated local experiences—museum nights, culinary tours, indigenous heritage stops.",
            "Emergency contacts file: embassies, DP2030 concierge, tournament hotline.",
          ],
        },
      ],
    },
    crossBorder: {
      title: "Cross-border rhythm",
      subtitle:
        "Keep these tri-nation fundamentals at your fingertips to avoid last-minute friction.",
      rows: [
        {
          label: "Documents",
          value:
            "Passport validity 6+ months; ESTA (USA) + eTA (Canada) + FMM (Mexico). Store hard copies inside your DP2030 cloud folder.",
        },
        {
          label: "Air & land crossings",
          value:
            "Allow 3 hours for airport transitions. Declare merchandise over $800 when re-entering the USA and keep receipts handy.",
        },
        {
          label: "Health & safety",
          value:
            "Digital vaccine card, travel health insurance card, and local emergency numbers. Monitor regional advisories for heat or storms.",
        },
        {
          label: "Connectivity",
          value:
            "Tri-region eSIM (USA/MX/CA) or add-on roaming with your home carrier. Download offline maps for each host city.",
        },
      ],
    },
    faq: {
      title: "Top questions from traveling fans",
      subtitle:
        "Curated answers from previous tournament travelers and DP2030 concierge notes.",
      items: [
        {
          question: "How should I sequence matches across three countries?",
          answer:
            "Start in Mexico for the opener, fly to the US East Coast for group-stage depth, then finish in Canada or the US West. Build buffers of at least 36 hours between international hops.",
        },
        {
          question: "Is dedicated travel insurance really necessary?",
          answer:
            "Yes. Policies covering trip disruption, medical needs, and ticket value are essential. Confirm emergency language assistance in English and Arabic.",
        },
        {
          question: "What is the best way to stay connected on the move?",
          answer:
            "Activate a tri-country eSIM or an international roaming plan before departure. Pair with portable Wi-Fi for group coordination and stadium app updates.",
        },
      ],
    },
    footer: {
      tagline: "DP2030 RainSeal confirms the authenticity of this digital travel blueprint.",
      rights: "© 2024 DP2030 CloudMark RainSeal. All rights reserved.",
    },
  },
  ar: {
    languageName: "العربية",
    alternateLanguageName: "English",
    brandAlt: "شعار DP2030 بسحابة وماطرون مع بالون أزرق وأبيض",
    hero: {
      eyebrow: "ختم الحماية DP2030 CloudMark",
      badge: "منتج رقمي موثّق",
      title: "دليل المسافر DP2030: نهائيات كأس العالم فيفا 2026",
      subtitle:
        "رفيق تخطيط ثنائي اللغة يمنح المشجعين الثقة أثناء التنقّل بين الولايات المتحدة والمكسيك وكندا.",
      details: [
        { label: "الفترة الزمنية للبطولة", value: "11 يونيو – 19 يوليو 2026" },
        { label: "الدول المضيفة", value: "الولايات المتحدة • المكسيك • كندا" },
        { label: "عدد المباريات والملاعب", value: "104 مباراة • 16 مدينة مضيفة" },
      ],
      highlights: [
        {
          title: "جاهزية ثلاثية الدول",
          description:
            "تنسيق كامل لمتطلبات الدخول، العملات، والاتصال لمسار الولايات المتحدة / المكسيك / كندا.",
        },
        {
          title: "لوجستيات يوم المباراة",
          description:
            "خط زمني من طرح التذاكر إلى بوابات الملاعب مع تنبيهات النقل الأرضي والطقس.",
        },
        {
          title: "حماية DP2030",
          description:
            "بصمة السحابة والمطر من DP2030 تؤكد أصالة المنتج الرقمي وتحفظ إطار التخطيط الخاص بك.",
        },
      ],
      ctaPrimary: "حمّل قائمة التحقق القابلة للطباعة",
      ctaSecondary: "صمّم مسارك عبر الدول الثلاث",
    },
    snapshot: {
      title: "لمحة سريعة عن البطولة",
      items: [
        {
          label: "المباراة الافتتاحية",
          value: "استاد أزتيكا، مكسيكو سيتي",
          note: "11 يونيو • ارتفاع 2200 م — اشرب الماء وتأقلم مع الارتفاع",
        },
        {
          label: "النهائي",
          value: "ملعب متلايف، نيويورك / نيوجيرسي",
          note: "19 يوليو • رطوبة عالية بعد الظهر وهواء عليل مساءً",
        },
        {
          label: "نبض الطقس",
          value: "تنوع مناخي في مطلع الصيف",
          note: "جهّز طبقات للّيل البارد في كندا وواقي شمس للجنوب الأمريكي",
        },
        {
          label: "نطاقات الميزانية",
          value: "متوسط 420 – 180 دولاراً لليلة",
          note: "احجز مبكراً قرب محطات النقل مع إمكانية الإلغاء المجاني",
        },
      ],
      advisory:
        "المعلومات محدّثة حتى الربع الثاني 2024. راقب تحديثات الاتحاد الدولي بشأن موجات التذاكر وإعلانات المدن.",
    },
    countryTitle: "إستراتيجية كل دولة",
    countryIntro:
      "تعرّف على المدن المضيفة الرئيسة، متطلبات الدخول، والعادات المحلية في الدول الثلاث. استخدم فقرة النصيحة لتثبيت إيقاع رحلتك.",
    countryGuides: [
      {
        country: "الولايات المتحدة",
        summary:
          "إحدى عشرة مدينة مضيفة بطاقة ملاعب ضخمة من نيويورك / نيوجيرسي إلى لوس أنجلوس. احجز مبكراً لعطلات يوليو.",
        cities: [
          "نيويورك / نيوجيرسي",
          "لوس أنجلوس",
          "دالاس",
          "أتلانتا",
          "منطقة خليج سان فرانسيسكو",
          "ميامي",
          "سياتل",
          "هيوستن",
          "كانساس سيتي",
          "بوسطن",
          "فيلادلفيا",
        ],
        pillars: [
          {
            title: "الدخول والتأشيرات",
            points: [
              "مسافرو برنامج الإعفاء: قدّم طلب ESTA قبل 72 ساعة على الأقل؛ الآخرون يحتاجون تأشيرة B1/B2 مع إثبات جدول المباريات.",
              "يجب أن يكون جواز السفر صالحاً لمدة لا تقل عن ستة أشهر بعد مغادرتك الأخيرة لأمريكا الشمالية.",
              "النسخ الرقمية من التذاكر وحجوزات السكن تسرّع الإجراءات؛ خزّنها في مجلد آمن دون اتصال.",
            ],
          },
          {
            title: "نبض المواصلات",
            points: [
              "رحلات داخلية تربط المدن المضيفة؛ اختر تذاكر مرنة خصوصاً لعطلات نهاية الأسبوع.",
              "القطارات: أمترَك في الشمال الشرقي وBrightline في فلوريدا لتجنّب الازدحام يوم المباراة.",
              "أسعار خدمات التوصيل ترتفع بعد صافرة النهاية—حدّد نقطة الالتقاء خارج نطاق التفتيش الأمني.",
            ],
          },
          {
            title: "مزايا يوم المباراة",
            points: [
              "ملعبا متلايف وAT&T يفرضان حقائب شفافة بحد أقصى 30×15×30 سم.",
              "استفد من مهرجانات الجماهير: LA Live، حديقة Centennial Olympic، سياتل سنتر.",
              "تابع حالة الطقس: مؤشرات الحرارة في تكساس وجورجيا قد تتجاوز 35°م، تأكّد من الترطيب.",
            ],
          },
        ],
        tip: "اختر السكن قرب وسائل النقل السريعة (PATH، MARTA، DART) وجدول الرحلات في اليوم ذاته فقط إذا كان لديك خيار بديل بالحافلة أو القطار.",
      },
      {
        country: "المكسيك",
        summary:
          "ثلاث مدن أسطورية ذات إرث كروي وطاقة مرتفعة: مكسيكو سيتي، غوادالاخارا، مونتيري.",
        cities: ["مكسيكو سيتي", "غوادالاخارا", "مونتيري"],
        pillars: [
          {
            title: "الدخول والتأشيرات",
            points: [
              "أغلب المسافرين يحصلون على نموذج FMM لمدة 180 يوماً عند الوصول—أكمله إلكترونياً لتقليل وقت الانتظار.",
              "احتفظ بجزء نموذج FMM مطبوعاً مع تأكيد الفندق؛ هناك تفتيشات عشوائية قرب الملاعب.",
              "احتفظ بفئات صغيرة من البيزو المكسيكي؛ البطاقات مقبولة لكن الأكشاك الشعبية تحتاج نقداً.",
            ],
          },
          {
            title: "نبض المواصلات",
            points: [
              "في مكسيكو سيتي: المترو وMetrobús الأسرع يوم المباراة؛ اشترِ بطاقة قابلة لإعادة الشحن مسبقاً.",
              "تنقل بين المدن عبر Aeroméxico أو Viva Aerobus أو Volaris—اختر الرحلات الصباحية لتفادي العواصف.",
              "اعتمد على سيارات الأجرة الرسمية (Sitio) أو نقاط استلام التطبيقات المصرّح بها ليلاً.",
            ],
          },
          {
            title: "مزايا يوم المباراة",
            points: [
              "تجديد استاد أزتيكا أضاف قرية ضيافة 360°—تواجد قبل ساعتين لتجاوز التفتيش.",
              "تذوّق الأطباق المحلية: تاكوس آل باستور، تورتاس أغوغاداس، كابريتو شمالي.",
              "خطّة الارتفاع: حافظ على أنشطة خفيفة خلال أول 48 ساعة وأضف أملاحاً إلى الماء.",
            ],
          },
        ],
        tip: "توقع زخات مطر مسائية—احمل معطفاً خفيفاً مضاداً للماء واستخدم أيقونة سحابة DP2030 لتحديد الأنشطة المرتبطة بالطقس.",
      },
      {
        country: "كندا",
        summary:
          "ملعبان متطوران يستضيفان مواجهات عالمية: BMO فيلد في تورونتو وBC بليس في فانكوفر.",
        cities: ["تورونتو", "فانكوفر"],
        pillars: [
          {
            title: "الدخول والتأشيرات",
            points: [
              "المعفون من التأشيرة يحتاجون إلى eTA للرحلات الجوية—اربطها بنفس جواز السفر المستخدم في الولايات المتحدة والمكسيك.",
              "صرّح عن أموال تتجاوز 10,000 دولار كندي والمعدات الاحترافية؛ الجمارك الكندية دقيقة وسريعة.",
              "جهّز ملابس دافئة للمساء: قد تنخفض الحرارة إلى أقل من 12°م حتى في يوليو.",
            ],
          },
          {
            title: "نبض المواصلات",
            points: [
              "تورونتو: قطار UP Express من المطار إلى محطة يونيون؛ اشترِ بطاقة PRESTO لاستخدام TTC وGO.",
              "فانكوفر: خط كندا SkyTrain يوصل سريعاً إلى BC Place؛ استخدم بطاقة Compass مع باقات اليوم الكامل.",
              "رحلات داخلية عبر Air Canada وWestJet تربط مونتريال وكالغاري لرحلات التحضير.",
            ],
          },
          {
            title: "مزايا يوم المباراة",
            points: [
              "مناطق المشجعين: قرية الواجهة المائية في تورونتو، فعاليات False Creek في فانكوفر.",
              "أطباق يجب تجربتها: أنواع البوتين، سلمون المحيط الهادئ، قهوة مختصة للمباريات المبكرة.",
              "مباريات الغروب في فانكوفر تتطلب طبقات إضافية—يُنصح بسترة مقاومة للرياح داخل الممرات.",
            ],
          },
        ],
        tip: "ادمج رحلات فانكوفر وسياتل—القطار أو الحافلة عبر الحدود أسهل مع بطاقات Nexus أو Global Entry للمؤهلين.",
      },
    ],
    checklist: {
      title: "قائمة التحقق DP2030",
      note: "ضع علامة على كل عنصر بمجرد تأمينه، واحتفظ بنسخة سحابية مختومة وأخرى مطبوعة داخل ملف الرحلة.",
      categories: [
        {
          title: "أساسيات السفر",
          items: [
            "تذاكر طيران متعددة المدن مع إمكانية التعديل المجاني بين أمريكا والمكسيك وكندا.",
            "جواز سفر صالح حتى يناير 2027 وصور بيومترية احتياطية للحالات الطارئة.",
            "تأمين سفر شامل يشمل الأحداث الرياضية والتأخيرات والإخلاء الطبي.",
            "حجوزات فنادق قابلة للإلغاء قرب خطوط النقل المعتمدة.",
          ],
        },
        {
          title: "التذاكر ويوم المباراة",
          items: [
            "تطبيق تذاكر فيفا مع نسخ PDF احتياطية مخزّنة بتشفير.",
            "حقيبة شفافة مطابقة للمعايير مع معطف مطري خفيف قابل للطي.",
            "شريحة eSIM أو SIM محلية محمّلة مسبقاً مع تفعيل التنبيهات.",
            "حجوزات مواصلات إلى الملاعب أو مسارات استلام سيارات موثّقة.",
          ],
        },
        {
          title: "المال والاتصال",
          items: [
            "إبلاغ البنوك بالمدفوعات في الدول الثلاث وتفعيل البطاقات اللاتلامسية.",
            "نقد بعملات USD وMXN وCAD بفئات صغيرة للطوارئ والمشتريات السريعة.",
            "بطارية محمولة 20000 مللي أمبير ومحوّل كهرباء عالمي يناسب المقابس المحلية.",
            "جدول مصاريف متزامن مع السحابة يعمل دون اتصال لتنظيم الميزانية.",
          ],
        },
        {
          title: "الصحة والثقافة",
          items: [
            "خطة للتأقلم مع الارتفاع في مكسيكو سيتي وغوادالاخارا (الوصول قبل 48 ساعة).",
            "شهادة تطعيم وخطاب أدوية باللغتين العربية والإنجليزية لتسهيل الإجراءات.",
            "تجارب محلية مختارة: ليالي المتاحف، جولات الطهي، محطات التراث الأصلي.",
            "ملف جهات الطوارئ: السفارات، خدمة DP2030، الخط الساخن للبطولة.",
          ],
        },
      ],
    },
    crossBorder: {
      title: "إيقاع العبور بين الدول",
      subtitle:
        "حافظ على هذه القواعد الأساسية لتجنب أي تأخير أو مفاجآت في التنقل.",
      rows: [
        {
          label: "الوثائق",
          value:
            "جواز سفر بصلاحية 6 أشهر على الأقل؛ ESTA للولايات المتحدة + eTA لكندا + نموذج FMM للمكسيك مع نسخ مطبوعة ورقمية مختومة.",
        },
        {
          label: "العبور جواً وبراً",
          value:
            "خصص 3 ساعات للانتقال بين المطارات. صرّح عن المقتنيات الرياضية التي تتجاوز 800 دولار عند دخول الولايات المتحدة مجدداً.",
        },
        {
          label: "الصحة والسلامة",
          value:
            "بطاقة لقاح رقمية، بطاقة التأمين الصحي، وأرقام الطوارئ المحلية. تابع التنبيهات للحرارة أو العواصف.",
        },
        {
          label: "الاتصال",
          value:
            "شريحة eSIM تغطي USA/MX/CA أو باقة تجوال مفعّلة مسبقاً. حمّل خرائط المدن للعمل دون اتصال.",
        },
      ],
    },
    faq: {
      title: "أبرز الأسئلة من المسافرين",
      subtitle:
        "إجابات مستخلصة من تجارب بطولات سابقة وملاحظات فريق دعم DP2030.",
      items: [
        {
          question: "كيف أنسّق حضور المباريات بين الدول الثلاث؟",
          answer:
            "ابدأ في المكسيك للمباراة الافتتاحية، ثم انتقل إلى الساحل الشرقي الأمريكي لمباريات المجموعات، واختم في كندا أو الساحل الغربي. امنح نفسك 36 ساعة كحد أدنى بين كل رحلة دولية.",
        },
        {
          question: "هل التأمين المتخصص ضروري فعلاً؟",
          answer:
            "نعم، فهو يغطي إلغاء الرحلات، الحالات الطبية، وقيمة التذاكر. تأكد من وجود دعم لغوي بالإنجليزية والعربية.",
        },
        {
          question: "ما أفضل طريقة للبقاء على اتصال أثناء التنقل؟",
          answer:
            "فعّل شريحة eSIM تغطي الدول الثلاث أو باقة تجوال قبل السفر. أضف جهاز واي فاي متنقل لتنسيق المجموعة واستلام تحديثات الملاعب.",
        },
      ],
    },
    footer: {
      tagline:
        "ختم DP2030 RainSeal يؤكد أصالة هذا الدليل الرقمي ويحميه من النسخ غير المصرّح.",
      rights: "© 2024 DP2030 CloudMark RainSeal. جميع الحقوق محفوظة.",
    },
  },
} as const;

export default function Home(): JSX.Element {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }
  }, [language]);

  const content = translations[language];
  const isArabic = language === "ar";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="absolute bottom-16 right-10 h-72 w-72 rounded-full bg-blue-700/25 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-sky-500/20 via-transparent to-transparent" />
      </div>

      <main
        dir={isArabic ? "rtl" : "ltr"}
        className={`relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-10 sm:px-10 md:px-16 ${
          isArabic ? "font-[var(--font-noto-arabic)]" : ""
        }`}
      >
        <header className="flex flex-col gap-8 rounded-3xl bg-slate-900/50 p-8 shadow-xl ring-1 ring-white/10 backdrop-blur-lg md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative mx-auto h-24 w-24 sm:mx-0">
                <Image
                  src="/dp2030-logo.svg"
                  alt={content.brandAlt}
                  fill
                  sizes="96px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col gap-3 text-center sm:text-start">
                <span className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">
                  <span>DP2030</span>
                  <span>{content.hero.eyebrow}</span>
                </span>
                <div className="flex flex-col gap-2">
                  <h1 className="text-3xl font-semibold leading-tight text-slate-50 md:text-4xl lg:text-5xl">
                    {content.hero.title}
                  </h1>
                  <p className="text-base text-slate-200/90 md:text-lg">
                    {content.hero.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3 sm:justify-start">
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/40 px-3 py-1 text-xs font-semibold text-sky-100 ring-1 ring-blue-300/40">
                    <span role="img" aria-hidden="true">
                      ☁️
                    </span>
                    {content.hero.badge}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end">
              <div className="flex items-center gap-2 rounded-full bg-white/5 p-1 ring-1 ring-white/10">
                {(Object.keys(translations) as Language[]).map((code) => {
                  const active = language === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLanguage(code)}
                      aria-pressed={active}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                        active
                          ? "bg-sky-500 text-slate-900 shadow"
                          : "text-slate-200/80 hover:text-slate-100"
                      }`}
                    >
                      {translations[code].languageName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {content.hero.details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-sky-200">
                  {detail.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-50">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {content.hero.highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 shadow-inner"
              >
                <h3 className="text-lg font-semibold text-slate-50">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 text-center sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#checklist"
              className="flex items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/40 transition hover:bg-sky-300"
            >
              <span role="img" aria-hidden="true">
                📄
              </span>
              {content.hero.ctaPrimary}
            </a>
            <a
              href="#guides"
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-sky-100 transition hover:bg-white/10"
            >
              <span role="img" aria-hidden="true">
                🗺️
              </span>
              {content.hero.ctaSecondary}
            </a>
          </div>
        </header>

        <section
          aria-labelledby="snapshot-heading"
          className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-white/10 md:p-10"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="snapshot-heading"
                className="text-2xl font-semibold text-slate-50"
              >
                {content.snapshot.title}
              </h2>
            </div>
            <p className="text-sm text-slate-300/80 md:max-w-2xl">
              {content.snapshot.advisory}
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {content.snapshot.items.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-sky-200">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-50">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-slate-200/80">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="guides"
          aria-labelledby="guides-heading"
          className="rounded-3xl bg-slate-950/60 p-8 ring-1 ring-white/10 md:p-10"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="guides-heading"
                className="text-2xl font-semibold text-slate-50"
              >
                {content.countryTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-300/85 md:max-w-3xl">
                {content.countryIntro}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-6">
            {content.countryGuides.map((country) => (
              <article
                key={country.country}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg md:p-8"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-sky-100">
                      {country.country}
                    </h3>
                    <p className="mt-2 text-sm text-slate-200/90">
                      {country.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-start gap-2 lg:max-w-sm">
                    {country.cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full bg-slate-900/70 px-3 py-1 text-xs text-sky-100 ring-1 ring-sky-500/40"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {country.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl bg-slate-950/70 p-5 ring-1 ring-white/10"
                    >
                      <h4 className="text-base font-semibold text-slate-50">
                        {pillar.title}
                      </h4>
                      <ul className="mt-4 space-y-3 text-sm text-slate-200/85">
                        {pillar.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 leading-relaxed"
                          >
                            <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-sky-400/10 p-4 text-sm text-sky-100 ring-1 ring-sky-500/40">
                  <span className="font-semibold text-sky-200">
                    {isArabic ? "نصيحة DP2030:" : "DP2030 Insight:"}
                  </span>{" "}
                  {country.tip}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="checklist"
          aria-labelledby="checklist-heading"
          className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-white/10 md:p-10"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                id="checklist-heading"
                className="text-2xl font-semibold text-slate-50"
              >
                {content.checklist.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300/80 md:max-w-3xl">
                {content.checklist.note}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sky-200 ring-1 ring-sky-500/40">
              <span role="img" aria-hidden="true">
                ✅
              </span>
              {isArabic ? "قائمة محمية بختم السحابة" : "Cloud-sealed checklist"}
            </span>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {content.checklist.categories.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner"
              >
                <h3 className="text-lg font-semibold text-sky-100">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-200/85">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 leading-relaxed"
                    >
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="cross-border"
          aria-labelledby="cross-border-heading"
          className="rounded-3xl bg-slate-950/60 p-8 ring-1 ring-white/10 md:p-10"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h2
                id="cross-border-heading"
                className="text-2xl font-semibold text-slate-50"
              >
                {content.crossBorder.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300/85 md:max-w-3xl">
                {content.crossBorder.subtitle}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {content.crossBorder.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-2 rounded-2xl bg-slate-900/70 p-6 ring-1 ring-white/10"
              >
                <span className="text-xs uppercase tracking-[0.18em] text-sky-200">
                  {row.label}
                </span>
                <p className="text-sm leading-relaxed text-slate-200/90">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-white/10 md:p-10"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h2
                id="faq-heading"
                className="text-2xl font-semibold text-slate-50"
              >
                {content.faq.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300/85 md:max-w-3xl">
                {content.faq.subtitle}
              </p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {content.faq.items.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 shadow-inner transition"
              >
                <summary className="cursor-pointer text-base font-semibold text-sky-100 outline-none transition group-open:text-sky-300">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/85">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mb-10 flex flex-col items-center gap-3 text-center text-sm text-slate-400">
          <div className="relative h-16 w-16">
            <Image
              src="/dp2030-logo.svg"
              alt={content.brandAlt}
              fill
              sizes="64px"
              className="object-contain"
            />
          </div>
          <p className="text-slate-200/85">{content.footer.tagline}</p>
          <p>{content.footer.rights}</p>
        </footer>
      </main>
    </div>
  );
}
