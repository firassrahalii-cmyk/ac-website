/* ============================================================
   Africa NextGen RP — Internationalization (EN / AR + RTL)
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "anrp_lang";

  const STRINGS = {
    en: {
      "nav.profile": "Profile",
      "nav.rules": "Server Rules",
      "nav.police": "Police Rules",
      "nav.admin": "Admin Application",
      "nav.login": "Login with Discord",
      "nav.logout": "Log out",
      "nav.menu": "Menu",

      "hero.tag": "SERIOUS ROLEPLAY",
      "hero.title": "Welcome to Africa NextGen RP",
      "hero.sub":
        "A serious roleplay city — learn the laws, respect the RP and live the story.",
      "hero.note":
        "Discord login is required to access the rules and your profile",
      "hero.scroll": "Scroll down",

      "section.profile": "Your Profile",
      "profile.username": "Username",
      "profile.displayName": "Display name",
      "profile.roles": "Roles",
      "profile.status": "Application status",
      "profile.status.none": "No application submitted",
      "profile.status.pending": "Under Review",
      "profile.status.accepted": "Accepted",
      "profile.status.rejected": "Rejected",
      "profile.noRoles": "No special roles",
      "profile.notMember":
        "You are not a member of the Africa NextGen RP server yet. Join the server first, then log in again.",
      "profile.joinedAt": "Member since",
      "profile.memberId": "Member ID",

      "section.rules": "Server Rules",
      "section.rules.lead":
        "All players must follow these rules, inside and outside of roleplay scenarios.",
      "rules.intro.title": "What is Roleplay?",
      "rules.concepts": "Core Concepts",

      "group.info": "Information & Gameplay",
      "group.combat": "Combat & Killing",
      "group.life": "Life & Reality",
      "group.character": "Character & World",
      "group.forbidden": "Forbidden Behavior",

      "section.police": "Police Rules",
      "section.police.lead":
        "The police faction follows a strict internal discipline. Violations are subject to the penalties listed below.",
      "police.codes.title": "Police Radio Codes",
      "police.codes.code": "Code",
      "police.codes.desc": "Meaning",
      "police.codes.main": "Main Codes",
      "police.codes.ten": "Ten-Codes (10-)",
      "police.codes.zero": "Operations Codes (0-)",

      "section.admin": "Admin Application",
      "admin.lead":
        "Want to join the staff team? Follow the steps below exactly.",
      "admin.requirements": "Requirements",
      "admin.steps": "How to apply",
      "admin.fields": "Information to write in the ticket",
      "admin.result": "After approval",
      "admin.note": "Note",

      "common.loading": "Connecting to Discord…",
      "common.close": "Close",
      "common.step": "Step",
      "common.field": "Field",

      "error.invalidState":
        "The login session expired or is invalid. Please try again.",
      "error.exchange":
        "Could not complete the Discord login. Please try again.",
      "error.hosted":
        "Discord login only works when the site is hosted online (https://).",
      "error.notHosted":
        "Discord login requires the site to be online. Upload it to GitHub Pages first, then register its URL in the Discord Developer Portal (see README.md).",
      "error.network":
        "Network error — check your connection and try again.",
      "error.generic": "Something went wrong. Please try again.",

      "hostNotice.title": "⚠ You are viewing a local copy",
      "hostNotice.body":
        "Discord login only works on a hosted site — Discord does not allow sign-in from local files. Upload the folder to GitHub Pages, then register the site URL in Discord Developer Portal → OAuth2 → Redirects (full steps in README.md).",

      "toast.loggedOut": "You have been logged out."
    },

    ar: {
      "nav.profile": "الملف الشخصي",
      "nav.rules": "قوانين السيرفر",
      "nav.police": "قوانين الشرطة",
      "nav.admin": "التقديم للإدارة",
      "nav.login": "تسجيل الدخول عبر Discord",
      "nav.logout": "تسجيل الخروج",
      "nav.menu": "القائمة",

      "hero.tag": "رول بلاي جاد",
      "hero.title": "أهلاً بك في Africa NextGen RP",
      "hero.sub":
        "مدينة رول بلاي جاد — ادرس القوانين، احترم الـ RP، واعيش الحكاية.",
      "hero.note":
        "تسجيل الدخول عبر ديسكورد مطلوب للوصول إلى القوانين وملفك الشخصي",
      "hero.scroll": "انزل للأسفل",

      "section.profile": "ملفك الشخصي",
      "profile.username": "اسم المستخدم",
      "profile.displayName": "الاسم الظاهر",
      "profile.roles": "الرتب",
      "profile.status": "حالة طلب التقديم",
      "profile.status.none": "لم يتم التقديم",
      "profile.status.pending": "قيد المراجعة",
      "profile.status.accepted": "مقبول",
      "profile.status.rejected": "مرفوض",
      "profile.noRoles": "لا توجد رتب خاصة",
      "profile.notMember":
        "أنت لست عضواً في سيرفر Africa NextGen RP بعد. انضم إلى السيرفر أولاً ثم سجّل الدخول مرة أخرى.",
      "profile.joinedAt": "عضو منذ",
      "profile.memberId": "معرّف العضو",

      "section.rules": "قوانين السيرفر العامة",
      "section.rules.lead":
        "على جميع اللاعبين الالتزام بهذه القوانين داخل وخارج سيناريوهات الرول بلاي.",
      "rules.intro.title": "مفهوم الرول بلاي",
      "rules.concepts": "المفاهيم الأساسية",

      "group.info": "المعلومات واللعب",
      "group.combat": "القتل والاشتباكات",
      "group.life": "الحياة والواقع",
      "group.character": "الالتزام بالشخصية",
      "group.forbidden": "السلوك الممنوع",

      "section.police": "قوانين الشرطة",
      "section.police.lead":
        "يتبع قطاع الشرطة انضباطاً داخلياً صارماً. المخالفات تخضع للعقوبات المذكورة أدناه.",
      "police.codes.title": "رموز الراديو الخاصة بالشرطة",
      "police.codes.code": "الرمز",
      "police.codes.desc": "المعنى",
      "police.codes.main": "الرموز الرئيسية",
      "police.codes.ten": "رموز العشرية (10-)",
      "police.codes.zero": "رموز العمليات (0-)",

      "section.admin": "التقديم للإدارة",
      "admin.lead": "هل تريد الانضمام إلى فريق الإدارة؟ اتبع الخطوات أدناه بدقة.",
      "admin.requirements": "المتطلبات",
      "admin.steps": "كيفية التقديم",
      "admin.fields": "المعلومات المطلوبة كتابتها في التذكرة",
      "admin.result": "بعد الموافقة",
      "admin.note": "ملاحظة",

      "common.loading": "جارٍ الاتصال بديسكورد…",
      "common.close": "إغلاق",
      "common.step": "خطوة",
      "common.field": "حقل",

      "error.invalidState":
        "انتهت صلاحية جلسة الدخول أو أنها غير صالحة. حاول مرة أخرى.",
      "error.exchange": "تعذّر إكمال تسجيل الدخول عبر ديسكورد. حاول مرة أخرى.",
      "error.hosted":
        "تسجيل الدخول عبر ديسكورد يعمل فقط عندما يكون الموقع منشوراً على الإنترنت (https://).",
      "error.notHosted":
        "تسجيل الدخول عبر ديسكورد يتطلب أن يكون الموقع منشوراً على الإنترنت. ارفعه على GitHub Pages أولاً، ثم سجّل رابطه في Discord Developer Portal (الخطوات في README.md).",
      "error.network": "خطأ في الاتصال — تحقق من شبكتك وحاول مجدداً.",
      "error.generic": "حدث خطأ ما. حاول مرة أخرى.",

      "hostNotice.title": "⚠ أنت تعاين نسخة محلية",
      "hostNotice.body":
        "تسجيل الدخول عبر ديسكورد يعمل فقط على موقع منشور — ديسكورد لا يسمح بالدخول من ملفات محلية. ارفع المجلد على GitHub Pages، ثم سجّل رابط الموقع في Discord Developer Portal → OAuth2 → Redirects (الخطوات الكاملة في README.md).",

      "toast.loggedOut": "تم تسجيل خروجك."
    }
  };

  let current = localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";

  function t(key) {
    const dict = STRINGS[current] || STRINGS.en;
    return dict[key] !== undefined ? dict[key] : STRINGS.en[key] || key;
  }

  function applyDom() {
    const isAr = current === "ar";
    document.documentElement.lang = current;
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    /* زر اللغة يعرض اللغة المتاحة للتبديل */
    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.querySelector(".lang-label").textContent = isAr ? "EN" : "AR";
    }

    document.title =
      current === "ar"
        ? "Africa NextGen RP — رول بلاي جاد"
        : "Africa NextGen RP — Serious Roleplay";
  }

  function setLanguage(lang) {
    current = lang === "ar" ? "ar" : "en";
    localStorage.setItem(STORAGE_KEY, current);
    applyDom();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: current } }));
  }

  function toggle() {
    setLanguage(current === "ar" ? "en" : "ar");
  }

  function getLanguage() {
    return current;
  }

  window.I18N = { t, setLanguage, toggle, getLanguage, applyDom };
})();
