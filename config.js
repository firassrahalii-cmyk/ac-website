/* ============================================================
   Africa NextGen RP — Site Configuration
   ------------------------------------------------------------
   أضف/عدّل هذه القيم فقط — كل شيء آخر يعمل تلقائياً.
   ============================================================ */

window.SITE_CONFIG = {
  /* Discord Developer Portal → General Information → Application ID */
  CLIENT_ID: "1509812039906889808",

  /* معرّف سيرفرك في Discord (Settings → Advanced → Developer Mode ON → Right-click server → Copy ID) */
  GUILD_ID: "1503086337388187758",

  /*
   * رابط إعادة التوجيه (Redirect URI).
   * اتركه فارغاً "" ليُكتشف تلقائياً من عنوان الصفحة الحالي.
   * أو ضع رابطاً يدوياً مطابقاً تماماً لما سجّلته في Discord Portal، مثال:
   * REDIRECT_URI: "https://username.github.io/africa-nextgen-rp/"
   */
  REDIRECT_URI: "",

  /* الصلاحيات المطلوبة: الهوية + عضويتك ورتبك في السيرفر */
  SCOPES: "identify guilds.members.read",

  /* رتبة "طلب قيد المراجعة" — الاسم كما هو في سيرفرك (لا يُترجم) */
  PENDING_ROLE_NAME: "waiting rec staff",

  /* (اختياري) أسماء رتب القبول والرفض — اتركها فارغة إن لم تكن موجودة */
  ACCEPTED_ROLE_NAMES: [],
  REJECTED_ROLE_NAMES: [],

  /* رابط انضمام السيرفر (اختياري) — يظهر لمن ليس عضواً */
  DISCORD_INVITE: ""
};
