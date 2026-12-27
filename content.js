/* ============================================================
   Africa NextGen RP — Content (Rules / Police / Admin Application)
   ------------------------------------------------------------
   النصوص العربية كما أرسلها مالك السيرفر.
   النصوص الإنجليزية ترجمة احترافية مطابقة للمعنى.
   ============================================================ */

(function () {
  "use strict";

  /* ---------------- مقدمة + مفاهيم الرول بلاي ---------------- */
  const RP_INTRO = {
    en: "Roleplay is a form of gaming in which players portray characters within a fictional setting. The player controls their character's actions, either by narrating them or by performing them in-game.",
    ar: "هي شكل من الألعاب يتقمّص فيها اللاعبون شخصيات في إطار خيالي. يتحكّم اللاعب في تصرّفات الشخصية سواء من خلال سرد أفعالها، أو من خلال أفعال حقيقية."
  };

  const CONCEPTS = [
    {
      id: "metagaming",
      group: "info",
      en: {
        title: "Metagaming",
        body: "Using information obtained outside of the roleplay (in real life) and using it inside the game."
      },
      ar: {
        title: "Metagaming",
        body: "هو استعمال معلومات يتحصل عليها الشخص خارج لعبة الأدوار أي في الحياة الحقيقية (أي خارج الرول بلاي) واستخدامها داخل لعبة."
      }
    },
    {
      id: "powergaming",
      group: "info",
      en: {
        title: "Powergaming",
        body: "Performing extraordinary actions with your character inside the game that you cannot perform in real life."
      },
      ar: {
        title: "Powergaming",
        body: "هو القيام بأفعال خارقة للعادة من طرف شخصيتك داخل اللعبة والتي لا يمكنك فعلها في الحياة الواقعية."
      }
    },
    {
      id: "glitch",
      group: "info",
      en: {
        title: "Using Glitch",
        body: "Abusing game mechanics, glitches, or bugs to gain an unfair advantage is not allowed."
      },
      ar: {
        title: "Using Glitch",
        body: "لا يُسمح بإساءة استخدام آليات اللعبة أو الثغرات أو الأخطاء للحصول على ميزة غير عادلة."
      }
    },
    {
      id: "rdm",
      group: "combat",
      en: {
        title: "RDM — Random Deathmatch (free kills)",
        body: "You may not kill or injure someone without prior interaction. In addition, there must be a reason or motive behind your actions — the desire to harm or an attempt to kill. Killing local NPCs is also considered RDM."
      },
      ar: {
        title: "RDM: Random DeathMatch (free kills)",
        body: "لا يمكنك قتل أو إصابة شخص ما دون تدخل مسبق. بالإضافة إلى ذلك، يجب أن يكون هناك سبب أو دافع وراء أفعالك المتمثلة في الرغبة في الأذى أو محاولة القتل. وقتل السكان المحليين (NPCs) بمثابة RDM."
      }
    },
    {
      id: "vdm",
      group: "combat",
      en: {
        title: "Car-Kill (VDM)",
        body: "Running over citizens with a vehicle is strictly forbidden, whether you are inside or outside the vehicle, with a reason or without one."
      },
      ar: {
        title: "Car-Kill (VDM):",
        body: "ممنوع منعا باتا دهس المواطنين بالسيارة سوآءا كان داخل أو خارج السيارة، بسبب أو بدون سبب."
      }
    },
    {
      id: "revenge",
      group: "combat",
      en: {
        title: "Revenge Kill",
        body: "If you are killed in a scenario, you may not return to the same place to take revenge on the person or people who killed you. You must avoid dealing with the people who killed you and the area where you died for at least 30 minutes."
      },
      ar: {
        title: "Revenge Kill",
        body: "إذا قُتلت في سيناريو فلن تتمكن من العودة إلى نفس المكان للانتقام من الشخص أو الأشخاص الذين قتلوك. يجب عليك تجنب التعامل مع الأشخاص الذين قتلوك والمنطقة التي قتلت فيها لمدة 30 دقيقة على الأقل."
      }
    },
    {
      id: "fairplay",
      group: "combat",
      en: {
        title: "Fairplay",
        body: "Sportsmanship and fairness — such as not exploiting numerical superiority in firefights, whether against the police or the gangs. You must also give the other player the chance to play their own roleplay."
      },
      ar: {
        title: "Fairplay:",
        body: "الإنصاف والتحلي بالروح الرياضية كعدم استغلاح الأكثرية العددية في الاشتباكات سواء مع الشرطة او مع العصابات. وعليك أيضاً إعطاء اللاعب الآخر فرصة للعب الرول بلاي الخاص به."
      }
    },
    {
      id: "vol",
      group: "life",
      en: {
        title: "Value of Life",
        body: "You must value your life at all times. For example, if someone holds a gun to your head, think carefully about your actions. You must also accept the risks according to the situation you get involved in. If you see someone being shot in the street, do not go there out of fear for your life. There is a difference between merely carrying a gun and aiming it at someone: if you are standing there without aiming your weapon at anyone and someone takes action against you, that is your mistake — because you did not keep the threat active, and the threat is only kept active in the case of a hostage."
      },
      ar: {
        title: "Value of Life",
        body: "يجب أن تقدر حياتك في جميع الأوقات على سبيل المثال، إذا كان شخص ما يحمل مسدسًا إلى رأسك، فيجب عليك التفكير مليًا في أفعالك. أيضا يجب عليك أن تتحمل المخاطر وفقًا للموقف الذي تتورط فيه. إذا رأيت شخصًا يُطلق عليه الرصاص في الشارع، لا تذهب هناك خوفا على حياتك. هناك فرق بين مجرد حمل بندقيتك وبين توجيه بندقيتك نحو شخص ما, إذا كنت واقفًا هناك ولا توجه بندقيتك نحو شخص ما وقام باتخاذ إجراء ضدك، فهذا خطأك لأنك لم تبقي التهديد نشطًا الا في حالة وجود رهينة."
      }
    },
    {
      id: "pain",
      group: "life",
      en: {
        title: "Pain RP",
        body: "Playing the pain in RP. If you are injured — in a hospital scene, or in a fight, for example — you must roleplay in a way that matches the situation you find yourself in. Any violation of this basis is subject to penalties."
      },
      ar: {
        title: "PAIN RP",
        body: "يشير هذا المصطلح إلى لعب الألم في RP. إذا كنت مصابًا، في مشهد الطبيب، أو كنت تقاتل على سبيل المثال، فيجب أن تلعب دور RP بما يتوافق مع الموقف الذي تجد نفسك فيه. أي خرق لهذا الأساس سيخضع للعقوبات."
      }
    },
    {
      id: "nlr",
      group: "life",
      en: {
        title: "New Life Rule",
        body: "The moment you die, as soon as you appear again, you do not remember the circumstances of your death and you do not seek revenge. You must act as if nothing happened."
      },
      ar: {
        title: "New Life Rule:",
        body: "في اللحظة التي تموت فيها بمجرد ظهورك مرة أخرى، لا تتذكر ملابسات وفاتك. ولا تبحث عن الانتقام. يجب أن تتصرف كما لو لم يحدث شيء."
      }
    },
    {
      id: "mort",
      group: "life",
      en: {
        title: "Mort-RP",
        body: "The permanent death of your character. You must create a new character and forget everything you remember from your old character, such as friends and unknown locations."
      },
      ar: {
        title: "Mort-RP:",
        body: "الموت النهائي لشخصيتك ويجب عليك إنشاء شخصية جديدة مع نسيان كل شئ تتذكره في شخصيتك القديمة مثل اصدقائك و الاماكن الغير معروفة."
      }
    },
    {
      id: "force",
      group: "character",
      en: {
        title: "Force RP",
        body: "Forcing a person to act in a certain way when the other options are possible."
      },
      ar: {
        title: "FORCE RP",
        body: "يشير هذا المصطلح إلى إجبار الشخص على التصرف بطريقة معينة، عندما تكون الخيارات الأخرى ممكنة."
      }
    },
    {
      id: "coherence",
      group: "character",
      en: {
        title: "Cohérence RP",
        body: "Performing acts that contradict your character's logic, or doing unreasonable things (a police officer committing criminal acts)."
      },
      ar: {
        title: "Cohérence RP:",
        body: "القيام بأعمال منافية لمنطق شخصيتك أو القيام بأمور غير منطقية (شرطي يقوم بأعمال إجرامية)."
      }
    },
    {
      id: "mix",
      group: "character",
      en: {
        title: "Mix RP",
        body: "Mixing RP with HRP (real life). Example: if a problem happens between you and another player outside the game, you may not bring the problem into RP — and the opposite is also true."
      },
      ar: {
        title: "MIX RP",
        body: "يشير هذا المصطلح إلى الخلط بين RP و HRP. مثال:عند حدوث مشكلة بينك وبين لاعب آخر خارج اللعبة لا يمكنك ادخال المشكل داخل RP. والعكس ايضا."
      }
    },
    {
      id: "masse",
      group: "character",
      en: {
        title: "Masse-RP",
        body: "You must take into account that there are people in the residential areas, the police station, the hospital, the public and private companies, etc. Example: you cannot enter a gang area when there are no players inside it."
      },
      ar: {
        title: "Masse-RP:",
        body: "يجب أن تأخذ بعين الاعتبار ان هناك سكان في الأحياء السكنية ...مركز الشرطة ...المستشفى ...والشركات العامة والخاصة ...الخ. كمثال لايمكن الدخول الى منطقة عصابة في حالة عدم وجود لاعبين فيها."
      }
    },
    {
      id: "baiting",
      group: "forbidden",
      en: {
        title: "Baiting",
        body: "Baiting the police with fake crimes to kidnap or rob them is not allowed. You may not kill yourself or a friend to bait the medics into coming so you can kidnap / rob them."
      },
      ar: {
        title: "Baiting",
        body: "لا يُسمح بإغراء الشرطة بجرائم وهمية لاختطافهم أو سرقتهم. لا يمكنك قتل نفسك أو صديق لإغراء الأطباء لاختطافهم / سرقتهم."
      }
    },
    {
      id: "fuir",
      group: "forbidden",
      en: {
        title: "Fuir le RP (Leaving the RP)",
        body: "Leaving the game during active roleplay scenarios is not allowed. Just because you are \"unconscious / fallen\" does not mean the scenario is over — you must respect the other people participating in the scenario. You may not flee to safe zones while being chased by the police or a gang."
      },
      ar: {
        title: "Fuir le rp",
        body: "لا يُسمح بالخروج من اللعبة أثناء سيناريوهات الرول بلاي النشطة. فقط لأنك \"فاقد الوعي/سقطت\" لا يعني أن السيناريو قد انتهى. عليك أن تحترم الأشخاص الآخرين المشاركين في السيناريو. لا يجوز لك الهروب الى المناطق الامنة في حالة المطاردة من قبل الشرطة أو عصابة."
      }
    },
    {
      id: "bunny",
      group: "forbidden",
      en: {
        title: "Bunny Jump",
        body: "Jumping repeatedly to move faster."
      },
      ar: {
        title: "Bunny Jump:",
        body: "القفز بشكل متكرر للتقدم بشكل أسرع."
      }
    },
    {
      id: "chicken",
      group: "forbidden",
      en: {
        title: "Chicken Run",
        body: "Running around everywhere to dodge gunfire."
      },
      ar: {
        title: "Chicken Run:",
        body: "الركض في كل مكان لتفادي إطلاق النار."
      }
    }
  ];

  const GROUP_ORDER = ["info", "combat", "life", "character", "forbidden"];

  /* ---------------- قوانين الشرطة ---------------- */
  const POLICE_SECTIONS = [
    {
      id: "greeting",
      en: {
        title: "Greeting & Military Discipline",
        items: [
          "When an officer enters the police station, all personnel must give the required military salute.",
          "After the salute, the officer has the right to reply with \"At ease\".",
          "During field situations or security interventions, the military salute is not enforced so that it does not hinder the mission."
        ]
      },
      ar: {
        title: "التحية والانضباط العسكري",
        items: [
          "عند دخول ضابط إلى مركز الشرطة، يجب على جميع الأفراد تقديم التحية العسكرية الواجبة.",
          "بعد التحية يحق للضابط الرد بـ \"استرح\".",
          "أثناء الحالات الميدانية أو التدخلات الأمنية لا تُفرض التحية العسكرية حتى لا تعيق سير المهمة."
        ]
      }
    },
    {
      id: "chain",
      en: {
        title: "Respect for the Chain of Command",
        items: [
          "All higher ranks must be respected and their orders followed, as long as they are within the police laws.",
          "Arguing or raising your voice at a higher rank is prohibited, on duty or off duty.",
          "If you do not understand a specific order, you have the right to ask for clarification respectfully."
        ]
      },
      ar: {
        title: "احترام التسلسل القيادي",
        items: [
          "يجب احترام جميع الرتب الأعلى والتقيد بأوامرها ما دامت ضمن قوانين الشرطة.",
          "يمنع الجدال أو رفع الصوت على الرتب الأعلى داخل أو خارج الخدمة.",
          "في حال عدم فهم أمر معين، يحق للفرد طلب توضيح باحترام."
        ]
      }
    },
    {
      id: "corruption",
      en: {
        title: "Reporting Corruption & Betrayal",
        items: [
          "When a member or officer is suspected of being a traitor or involved in illegal acts, the responsible officers must be informed immediately.",
          "Evidence must be presented before any accusation is made.",
          "If an officer is confirmed to be a traitor, a direct report is raised to police command to take the necessary action.",
          "Publishing accusations among members without going through command is prohibited."
        ]
      },
      ar: {
        title: "الإبلاغ عن الفساد والخيانة",
        items: [
          "عند الاشتباه في وجود فرد أو ضابط خائن أو متورط في أعمال غير قانونية، يجب إبلاغ الضباط المسؤولين فوراً.",
          "يجب تقديم الأدلة قبل توجيه أي اتهام.",
          "في حال التأكد من وجود ضابط خائن، يتم رفع تقرير مباشر إلى قيادة الشرطة لاتخاذ الإجراءات اللازمة.",
          "يمنع نشر الاتهامات بين الأفراد دون الرجوع للقيادة."
        ]
      }
    },
    {
      id: "radio",
      en: {
        title: "Using the Radio",
        items: [
          "Follow the radio rules exactly as you were trained.",
          "Talking off-topic or disturbing the official frequencies is prohibited.",
          "Priority is given to reports and emergency situations.",
          "Use the communication codes and procedures approved by the administration."
        ]
      },
      ar: {
        title: "استخدام الراديو",
        items: [
          "يجب الالتزام بقواعد الراديو كما تم التدريب عليها.",
          "يمنع التحدث خارج الموضوع أو إزعاج الترددات الرسمية.",
          "تعطى الأولوية للبلاغات والحالات الطارئة.",
          "يجب استخدام رموز وإجراءات التواصل المعتمدة من الإدارة."
        ]
      }
    },
    {
      id: "promotions",
      en: {
        title: "Promotions",
        items: [
          "Requesting a promotion directly from command, or repeatedly, is prohibited.",
          "Promotions are based on activity, discipline, competence, and reports.",
          "A member who demands a promotion may face administrative accountability."
        ]
      },
      ar: {
        title: "الترقيات",
        items: [
          "يمنع طلب الترقية من القيادة بشكل مباشر أو متكرر.",
          "تتم الترقيات بناءً على النشاط والانضباط والكفاءة والتقارير.",
          "فرد يطالب بالترقية قد يتعرض للمساءلة الإدارية."
        ]
      }
    },
    {
      id: "attendance",
      en: {
        title: "Attendance & Service",
        items: [
          "Adhere to the service hours and the instructions issued by command.",
          "Leaving your post or ending your shift without notifying your direct supervisor is prohibited.",
          "You must stay ready while on duty."
        ]
      },
      ar: {
        title: "الحضور والخدمة",
        items: [
          "يجب الالتزام بأوقات الخدمة والتعليمات الصادرة من القيادة.",
          "يمنع ترك الموقع أو إنهاء الدوام دون إشعار المسؤول المباشر.",
          "يجب المحافظة على الجاهزية أثناء الخدمة."
        ]
      }
    },
    {
      id: "secrecy",
      en: {
        title: "Confidentiality",
        items: [
          "Leaking information, security plans, or citizen data is prohibited.",
          "Sharing police content with parties that are not authorized is prohibited."
        ]
      },
      ar: {
        title: "السرية",
        items: [
          "يمنع تسريب المعلومات أو الخطط الأمنية أو بيانات المواطنين.",
          "يمنع مشاركة محتوى الشرطة مع جهات غير مخولة."
        ]
      }
    },
    {
      id: "penalties",
      en: {
        title: "Penalties",
        items: [
          "Breaking the laws may lead to:",
          "Verbal warning.",
          "Written warning.",
          "Point deduction.",
          "Rank freeze.",
          "Demotion."
        ]
      },
      ar: {
        title: "العقوبات",
        items: [
          "مخالفة القوانين قد تؤدي إلى:",
          "إنذار شفهي.",
          "إنذار كتابي.",
          "خصم نقاط.",
          "تجميد الرتبة.",
          "تنزيل رتبة."
        ]
      }
    }
  ];

  /* ---------------- رموز الراديو ---------------- */
  const RADIO_CODES = [
    { code: "Code 0", ar: "Priorité Fi Radio (طلب السكوت في الراديو)", en: "Radio priority / request silence on the radio" },
    { code: "Code 1", ar: "إطلاق النار", en: "Shooting / shots fired" },
    { code: "Code 2", ar: "مطاردة", en: "Chase / pursuit" },
    { code: "Code 3", ar: "بيع المخدرات", en: "Selling drugs" },
    { code: "Code 4", ar: "سرقة منزل", en: "Home robbery" },
    { code: "Code 5", ar: "سرقة بقالة", en: "Store robbery" },
    { code: "Code 6", ar: "سرقة البنك الصغير", en: "Small bank robbery" },
    { code: "Code 7", ar: "سرقة محل المجوهرات", en: "Jewelry store robbery" },
    { code: "Code 8", ar: "سرقة البنك المركزي", en: "Central bank robbery" },
    { code: "Code 9", ar: "طلب وسيلة نقل", en: "Request transport" },
    { code: "Code 10", ar: "خطف شرطي", en: "Kidnapping a police officer" },
    { code: "Code 11", ar: "اجتماع أفراد الشرطة", en: "Police personnel meeting" },
    { code: "Code 12", ar: "تسجيل دخول", en: "Sign in / login" },
    { code: "Code 13", ar: "تسجيل خروج", en: "Sign out / logout" },
    { code: "Code 14", ar: "سرقة مركبة", en: "Vehicle theft" },
    { code: "Code 15", ar: "شغب / أعمال شغب", en: "Riot / public disturbance" },
    {
      code: "Code 16",
      ar: "تنبيه عدم الانضباط في الراديو (يُستخدم حصرياً من قبل مركز العمليات أو ضابط ذي رتبة عالية عند ملاحظة أن أفراد الشرطة يتحدثون في الراديو بشكل غير جدي أو غير منضبط).",
      en: "Radio discipline warning (used exclusively by the Operations Center or a high-ranking officer when police personnel are talking on the radio in a non-serious or undisciplined way)."
    }
  ];

  const TEN_CODES = [
    { code: "10-1", ar: "بلاغ كاذب", en: "False report" },
    { code: "10-2", ar: "سلبي", en: "Negative" },
    { code: "10-3", ar: "وقف الإرسال", en: "Stop transmitting" },
    { code: "10-4", ar: "وصلت الرسالة", en: "Message received" },
    { code: "10-5", ar: "طلب التعزيز", en: "Request backup" },
    { code: "10-6", ar: "مشغول", en: "Busy" },
    { code: "10-7", ar: "اكتملت الخدمة", en: "Out of service / service complete" },
    { code: "10-8", ar: "في الخدمة", en: "In service" },
    { code: "10-9", ar: "كرر الرسالة الأخيرة", en: "Repeat the last message" }
  ];

  const ZERO_CODES = [
    { code: "0-01", ar: "جاري التعامل مع الحالة", en: "Handling the situation" },
    { code: "0-02", ar: "هل أنت في الخدمة / الاستماع؟", en: "Are you in service / listening?" },
    { code: "0-03", ar: "في الاستماع، أرسل", en: "Listening, go ahead" },
    { code: "0-04", ar: "أخذ غفوة / استراحة", en: "Taking a break / resting" },
    { code: "0-05", ar: "تم التعامل مع الحالة", en: "Situation handled" }
  ];

  /* ---------------- التقديم للإدارة (بنص المالك حرفياً) ---------------- */
  const ADMIN = {
    en: {
      requirements: [
        "Your age must be over 18.",
        "You must understand all the laws of the city.",
        "Previous experience is preferred."
      ],
      steps: [
        "If you are ready, go to the tickets channel and open a ticket named: high staff ticket (Note: do not change its name, even when translating to Arabic)."
      ],
      fieldsTitle: "Then write:",
      fields: ["Name", "Age", "Experience", "Availability", "Reason"],
      resultTitle: "After that, if your request is approved, you will automatically receive the role named:",
      resultRole: "waiting rec staff",
      resultNote: "(do not translate the name).",
      resultAfter:
        "Then a voice channel named waiting rec will open for you, where you wait until the responsible person comes and conducts the interview with you."
    },
    ar: {
      requirements: [
        "يجب أن يكون عمرك فوق 18 عاماً.",
        "وأن تفهم جميع قوانين المدينة.",
        "ومن الأفضل أن تكون لديك خبرة سابقة."
      ],
      steps: [
        "إذا كنت جاهزاً، يجب عليك الذهاب إلى قناة التذاكر وفتح تذكرة باسم: high staff ticket (ملاحظة: لا تغيّر اسمه، حتى عند الترجمة إلى العربية)."
      ],
      fieldsTitle: "بعد ذلك، اكتب:",
      fields: ["الاسم (Name)", "العمر (Age)", "الخبرة (Experience)", "التوفر (Availability)", "السبب (Reason)"],
      resultTitle: "بعد ذلك، إذا تمت الموافقة على طلبك، ستحصل تلقائياً على رتبة باسم:",
      resultRole: "waiting rec staff",
      resultNote: "(لا تترجم الاسم).",
      resultAfter:
        "ثم ستُفتح لك قناة صوتية باسم waiting rec، حيث تنتظر حتى يأتي الشخص المسؤول ويجري المقابلة معك."
    }
  };

  window.SITE_CONTENT = {
    rpIntro: RP_INTRO,
    concepts: CONCEPTS,
    groupOrder: GROUP_ORDER,
    policeSections: POLICE_SECTIONS,
    radioCodes: RADIO_CODES,
    tenCodes: TEN_CODES,
    zeroCodes: ZERO_CODES,
    admin: ADMIN
  };
})();
