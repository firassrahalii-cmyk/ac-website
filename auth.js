/* ============================================================
   Africa NextGen RP — Discord OAuth2 (Authorization Code + PKCE)
   ------------------------------------------------------------
   يعمل مباشرة من المتصفح بدون أي خادم (تم التحقق من دعم CORS).
   ============================================================ */

(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const API = "https://discord.com/api/v10";
  const SESSION_KEY = "anrp_session";
  const VERIFIER_KEY = "anrp_pkce_verifier";
  const STATE_KEY = "anrp_oauth_state";

  /* ------------------------- أدوات ------------------------- */

  function base64UrlEncode(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function randomString(length) {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, (b) => chars[b % chars.length]).join("");
  }

  async function sha256(plain) {
    const data = new TextEncoder().encode(plain);
    return crypto.subtle.digest("SHA-256", data);
  }

  /* رابط إعادة التوجيه: يُكتشف تلقائياً ما لم يُحدد يدوياً في config */
  function redirectUri() {
    if (CFG.REDIRECT_URI) return CFG.REDIRECT_URI;
    let url = location.origin + location.pathname;
    url = url.replace(/index\.html$/i, "");
    return url;
  }

  function isHosted() {
    return (
      location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1"
    );
  }

  /* ------------------------- الجلسة ------------------------- */

  function saveSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function sessionExpired(session) {
    return !session || (session.expires_at && Date.now() >= session.expires_at);
  }

  /* ------------------------- بدء تسجيل الدخول ------------------------- */

  async function login() {
    if (!isHosted()) {
      window.APP.showError("error.notHosted");
      return;
    }

    const verifier = randomString(64); /* 43-128 chars as required */
    const state = randomString(24);
    const challenge = base64UrlEncode(await sha256(verifier));

    sessionStorage.setItem(VERIFIER_KEY, verifier);
    sessionStorage.setItem(STATE_KEY, state);

    const params = new URLSearchParams({
      response_type: "code",
      client_id: CFG.CLIENT_ID,
      scope: CFG.SCOPES,
      redirect_uri: redirectUri(),
      state: state,
      code_challenge: challenge,
      code_challenge_method: "S256",
      prompt: "consent"
    });

    location.href = "https://discord.com/oauth2/authorize?" + params.toString();
  }

  /* ------------------------- استبدال الكود بالتوكن ------------------------- */

  async function exchangeCode(code) {
    const verifier = sessionStorage.getItem(VERIFIER_KEY);
    sessionStorage.removeItem(VERIFIER_KEY);
    sessionStorage.removeItem(STATE_KEY);

    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code: code,
      redirect_uri: redirectUri(),
      code_verifier: verifier || "",
      client_id: CFG.CLIENT_ID
      /* لا نستخدم Client Secret — أمان PKCE */
    });

    const res = await fetch(API + "/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    });

    if (!res.ok) throw new Error("token_exchange_failed");
    return res.json();
  }

  async function refreshToken(session) {
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: session.refresh_token,
      client_id: CFG.CLIENT_ID
    });

    const res = await fetch(API + "/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    });

    if (!res.ok) return null;
    const data = await res.json();
    return {
      ...session,
      access_token: data.access_token,
      refresh_token: data.refresh_token || session.refresh_token,
      expires_at: Date.now() + (data.expires_in || 604800) * 1000
    };
  }

  /* ------------------------- جلب بيانات المستخدم والرتب ------------------------- */

  async function apiGet(path, token) {
    const res = await fetch(API + path, {
      headers: { Authorization: "Bearer " + token }
    });
    if (!res.ok) {
      const err = new Error("api_failed");
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function fetchProfile(session) {
    const token = session.access_token;

    /* الهوية: الاسم والصورة */
    const user = await apiGet("/users/@me", token);

    /* العضوية والرتب في سيرفرك */
    let member = null;
    let memberError = null;
    try {
      member = await apiGet(
        "/users/@me/guilds/" + CFG.GUILD_ID + "/member",
        token
      );
    } catch (e) {
      memberError = e.status === 404 ? "not_member" : "member_failed";
    }

    /* أسماء وألوان الرتب (إذا فشل نعرض المعرّفات فقط) */
    let roles = [];
    if (member && Array.isArray(member.roles)) {
      try {
        const guildRoles = await apiGet("/guilds/" + CFG.GUILD_ID + "/roles", token);
        const map = {};
        guildRoles.forEach((r) => (map[r.id] = r));
        roles = member.roles
          .map((id) => map[id] || { id: id, name: id, color: 0 })
          .map((r) => ({
            id: r.id,
            name: r.name,
            color: r.color || 0,
            position: typeof r.position === "number" ? r.position : 0
          }))
          .sort((a, b) => b.position - a.position);
      } catch (e) {
        roles = member.roles.map((id) => ({ id: id, name: id, color: 0, position: 0 }));
      }
    }

    return { user, member, roles, memberError };
  }

  /* ------------------------- معالجة العودة من Discord ------------------------- */

  async function handleCallback() {
    const params = new URLSearchParams(location.search);
    const code = params.get("code");
    const state = params.get("state");
    const error = params.get("error");

    if (!code && !error) return null;

    /* تنظيف الرابط من المعاملات */
    const cleanUrl =
      location.origin + location.pathname + location.hash;
    history.replaceState({}, document.title, cleanUrl);

    if (error) {
      return { ok: false, error: "exchange" };
    }

    const savedState = sessionStorage.getItem(STATE_KEY);
    if (!state || !savedState || state !== savedState) {
      return { ok: false, error: "invalidState" };
    }

    try {
      const tokenData = await exchangeCode(code);
      const session = {
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || null,
        expires_at: Date.now() + (tokenData.expires_in || 604800) * 1000
      };
      const profile = await fetchProfile(session);
      saveSession({ ...session, user: profile.user });
      return { ok: true, session, profile };
    } catch (e) {
      return { ok: false, error: "exchange" };
    }
  }

  /* ------------------------- استعادة جلسة محفوظة ------------------------- */

  async function restoreSession() {
    let session = getSession();
    if (!session) return null;

    if (sessionExpired(session)) {
      if (!session.refresh_token) {
        clearSession();
        return null;
      }
      const refreshed = await refreshToken(session);
      if (!refreshed) {
        clearSession();
        return null;
      }
      saveSession(refreshed);
      session = refreshed;
    }

    try {
      const profile = await fetchProfile(session);
      return { ok: true, session, profile };
    } catch (e) {
      if (e.status === 401) {
        clearSession();
        return null;
      }
      /* خطأ شبكة مؤقت: نعرض الجلسة المحفوظة كما هي */
      return {
        ok: true,
        session,
        profile: {
          user: session.user || null,
          member: null,
          roles: [],
          memberError: "offline"
        }
      };
    }
  }

  /* ------------------------- تسجيل الخروج ------------------------- */

  async function logout() {
    const session = getSession();
    if (session && session.access_token) {
      try {
        const body = new URLSearchParams({
          token: session.access_token,
          client_id: CFG.CLIENT_ID
        });
        await fetch(API + "/oauth2/token/revoke", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString()
        });
      } catch (e) {
        /* نتجاهل أخطاء الإلغاء — الجلسة تُمسح محلياً بأي حال */
      }
    }
    clearSession();
  }

  window.AUTH = {
    login,
    logout,
    handleCallback,
    restoreSession,
    getSession,
    redirectUri
  };
})();
