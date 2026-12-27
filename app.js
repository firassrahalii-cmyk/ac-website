/* ============================================================
   Africa NextGen RP — App (Rendering / Navigation / Effects)
   ============================================================ */

(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const C = window.SITE_CONTENT;
  const t = window.I18N.t;
  const lang = () => window.I18N.getLanguage();

  let profile = null; /* { user, member, roles, memberError } */

  /* ------------------------- أدوات ------------------------- */

  const $ = (sel) => document.querySelector(sel);

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined) node.setAttribute(k, v);
    });
    (Array.isArray(children) ? children : [children]).forEach((child) => {
      if (child == null) return;
      node.appendChild(
        typeof child === "string" ? document.createTextNode(child) : child
      );
    });
    return node;
  }

  function avatarUrl(user) {
    if (!user) return "";
    if (user.avatar)
      return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`;
    /* صورة افتراضية حسب نوع الحساب */
    const idx =
      user.discriminator && user.discriminator !== "0"
        ? (parseInt(user.discriminator, 10) - 1) % 5
        : Number((BigInt(user.id) >> 22n) % 6n);
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
  }

  function formatRoleColor(color) {
    return color ? "#" + color.toString(16).padStart(6, "0") : null;
  }

  /* ------------------------- حالة الأخطاء/التنبيهات ------------------------- */

  function showToast(message, isError = true) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.toggle("error", isError);
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 6000);
  }

  function showError(key) {
    showToast(t(key));
  }

  /* ------------------------- التنقل بين الواجهتين ------------------------- */

  function showLanding() {
    $("#landing").hidden = false;
    $("#dashboard").hidden = true;
    document.body.classList.remove("logged-in");
    setAuthUi(false);
  }

  function previewDashboard(fakeProfile) {
    profile = fakeProfile;
    showDashboard();
  }

  function showDashboard() {
    $("#landing").hidden = true;
    $("#dashboard").hidden = false;
    document.body.classList.add("logged-in");
    setAuthUi(true);
    renderAll();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function setAuthUi(loggedIn) {
    document.querySelectorAll("[data-auth-guest]").forEach((n) => {
      n.hidden = loggedIn;
    });
    document.querySelectorAll("[data-auth-user]").forEach((n) => {
      n.hidden = !loggedIn;
    });

    if (loggedIn && profile && profile.user) {
      const img = $("#chipAvatar");
      const url = avatarUrl(profile.user);
      if (url) {
        img.src = url;
        img.hidden = false;
      } else {
        img.hidden = true;
      }
      $("#chipName").textContent =
        profile.user.global_name || profile.user.username || "";
    }
  }

  /* ------------------------- الملف الشخصي ------------------------- */

  function applicationStatus(roles) {
    const names = roles.map((r) => (r.name || "").toLowerCase());
    const has = (list) =>
      Array.isArray(list) &&
      list.some((n) => names.includes(String(n).toLowerCase()));

    if (has(CFG.REJECTED_ROLE_NAMES)) return "rejected";
    if (has(CFG.ACCEPTED_ROLE_NAMES)) return "accepted";
    if (names.includes((CFG.PENDING_ROLE_NAME || "").toLowerCase()))
      return "pending";
    return "none";
  }

  function renderProfile() {
    const wrap = $("#profileCard");
    wrap.innerHTML = "";
    if (!profile) return;

    const L = lang();

    /* حالة عدم الانضمام للسيرفر */
    if (profile.memberError === "not_member") {
      const note = el("div", { class: "notice warning" }, [
        el("p", { text: t("profile.notMember") })
      ]);
      if (CFG.DISCORD_INVITE) {
        note.appendChild(
          el("a", {
            class: "btn btn-discord btn-sm",
            href: CFG.DISCORD_INVITE,
            target: "_blank",
            rel: "noopener",
            text: "Discord"
          })
        );
      }
      wrap.appendChild(note);
      return;
    }

    const user = profile.user || {};
    const status = applicationStatus(profile.roles || []);

    const card = el("div", { class: "profile-grid" });

    /* بطاقة الهوية */
    const identity = el("div", { class: "card profile-card glass" });
    const av = el("img", {
      class: "profile-avatar",
      src: avatarUrl(user),
      alt: ""
    });
    av.addEventListener("error", () => (av.hidden = true));
    identity.appendChild(av);
    identity.appendChild(
      el("div", { class: "profile-id" }, [
        el("span", { class: "profile-label", text: t("profile.displayName") }),
        el("strong", {
          class: "profile-name",
          text: user.global_name || user.username || "—"
        }),
        el("span", {
          class: "profile-username",
          text: user.username ? "@" + user.username : ""
        }),
        user.id
          ? el("span", {
              class: "profile-meta",
              text: `${t("profile.memberId")}: ${user.id}`
            })
          : null
      ])
    );
    card.appendChild(identity);

    /* بطاقة الحالة */
    const statusLabel = t("profile.status." + status);
    const statusClass =
      status === "accepted"
        ? "ok"
        : status === "rejected"
        ? "bad"
        : status === "pending"
        ? "warn"
        : "muted";

    const info = el("div", { class: "card profile-card glass" }, [
      el("div", { class: "profile-row" }, [
        el("span", { class: "profile-label", text: t("profile.status") }),
        el("span", { class: "status-badge " + statusClass, text: statusLabel })
      ]),
      el("div", { class: "profile-row roles-row" }, [
        el("span", { class: "profile-label", text: t("profile.roles") }),
        el("div", { class: "role-list" }, buildRoleBadges(profile.roles))
      ])
    ]);
    card.appendChild(info);

    wrap.appendChild(card);
  }

  function buildRoleBadges(roles) {
    if (!roles || roles.length === 0) {
      return [el("span", { class: "role-badge none", text: t("profile.noRoles") })];
    }
    return roles.map((r) => {
      const color = formatRoleColor(r.color);
      const badge = el("span", { class: "role-badge", text: r.name });
      if (color) {
        badge.style.color = color;
        badge.style.borderColor = color + "66";
        badge.style.background = color + "14";
        badge.style.boxShadow = "0 0 12px " + color + "33";
      } else {
        badge.classList.add("default");
      }
      return badge;
    });
  }

  /* ------------------------- قوانين السيرفر ------------------------- */

  function renderRules() {
    const wrap = $("#rulesBody");
    wrap.innerHTML = "";

    /* المقدمة */
    const intro = el("div", { class: "card glass concept-intro" }, [
      el("h3", { class: "card-title", text: t("rules.intro.title") }),
      el("p", { class: "muted-text", text: C.rpIntro[lang()] })
    ]);
    wrap.appendChild(intro);

    /* المفاهيم مجمّعة حسب المجموعة */
    C.groupOrder.forEach((group) => {
      const items = C.concepts.filter((c) => c.group === group);
      if (!items.length) return;

      const section = el("div", { class: "rule-group" }, [
        el("h3", { class: "group-title" }, [
          el("span", { class: "group-dot" }),
          el("span", { text: t("group." + group) })
        ])
      ]);

      const grid = el("div", { class: "concept-grid" });
      items.forEach((concept, i) => grid.appendChild(conceptCard(concept, i)));
      section.appendChild(grid);
      wrap.appendChild(section);
    });
  }

  function conceptCard(concept, index) {
    const data = concept[lang()] || concept.en;
    const num = String(index + 1).padStart(2, "0");

    const body = el("div", { class: "concept-body" }, [
      el("p", { text: data.body })
    ]);

    const card = el("article", { class: "card glass concept-card reveal" }, [
      el("button", {
        class: "concept-head",
        type: "button",
        "aria-expanded": "false"
      }, [
        el("span", { class: "concept-num", text: num }),
        el("span", { class: "concept-title", text: data.title }),
        el("span", { class: "concept-chevron", "aria-hidden": "true" })
      ]),
      body
    ]);

    const head = card.querySelector(".concept-head");
    head.addEventListener("click", () => {
      const open = card.classList.toggle("open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    });

    return card;
  }

  /* ------------------------- قوانين الشرطة ------------------------- */

  function renderPolice() {
    const wrap = $("#policeBody");
    wrap.innerHTML = "";
    const L = lang();

    C.policeSections.forEach((section) => {
      const data = section[L] || section.en;
      const card = el("div", { class: "card glass police-card reveal" }, [
        el("h3", { class: "card-title" }, [
          el("span", { class: "police-badge", text: "LSPD" }),
          el("span", { text: data.title })
        ]),
        el(
          "ul",
          { class: "rule-list" },
          data.items.map((item, i) =>
            el("li", { class: i === 0 && section.id === "penalties" ? "lead-item" : "" }, [
              el("span", { class: "li-dot" }),
              el("span", { text: item })
            ])
          )
        )
      ]);
      wrap.appendChild(card);
    });

    /* جداول رموز الراديو */
    const codesWrap = el("div", { class: "codes-block reveal" }, [
      el("h3", { class: "group-title" }, [
        el("span", { class: "group-dot" }),
        el("span", { text: t("police.codes.title") })
      ])
    ]);

    codesWrap.appendChild(codeTable(t("police.codes.main"), C.radioCodes, L));
    codesWrap.appendChild(codeTable(t("police.codes.ten"), C.tenCodes, L));
    codesWrap.appendChild(codeTable(t("police.codes.zero"), C.zeroCodes, L));

    wrap.appendChild(codesWrap);
  }

  function codeTable(title, rows, L) {
    const table = el("div", { class: "code-table glass" }, [
      el("div", { class: "code-table-title" }, [
        el("span", { class: "group-dot" }),
        el("span", { text: title })
      ])
    ]);

    const head = el("div", { class: "code-row code-head" }, [
      el("span", { text: t("police.codes.code") }),
      el("span", { text: t("police.codes.desc") })
    ]);
    table.appendChild(head);

    rows.forEach((row) => {
      table.appendChild(
        el("div", { class: "code-row" }, [
          el("code", { text: row.code }),
          el("span", { text: row[L] || row.en })
        ])
      );
    });

    return table;
  }

  /* ------------------------- التقديم للإدارة ------------------------- */

  function renderAdmin() {
    const wrap = $("#adminBody");
    wrap.innerHTML = "";
    const data = C.admin[lang()] || C.admin.en;
    const L = lang();

    /* المتطلبات */
    wrap.appendChild(
      el("div", { class: "card glass admin-card reveal" }, [
        el("h3", { class: "card-title", text: t("admin.requirements") }),
        el(
          "ul",
          { class: "rule-list" },
          data.requirements.map((item) =>
            el("li", {}, [
              el("span", { class: "li-dot check" }),
              el("span", { text: item })
            ])
          )
        )
      ])
    );

    /* خطوات التقديم */
    const steps = el("div", { class: "card glass admin-card reveal" }, [
      el("h3", { class: "card-title", text: t("admin.steps") })
    ]);
    data.steps.forEach((step, i) => {
      steps.appendChild(
        el("div", { class: "step-row" }, [
          el("span", { class: "step-num", text: String(i + 1) }),
          el("p", { html: highlightCode(step) })
        ])
      );
    });
    wrap.appendChild(steps);

    /* الحقول المطلوبة */
    const fields = el("div", { class: "card glass admin-card reveal" }, [
      el("h3", { class: "card-title", text: t("admin.fields") }),
      el("p", { class: "muted-text admin-fields-lead", text: data.fieldsTitle })
    ]);
    const fieldGrid = el("div", { class: "field-grid" });
    data.fields.forEach((f, i) => {
      fieldGrid.appendChild(
        el("div", { class: "field-chip" }, [
          el("span", { class: "field-index", text: String(i + 1) }),
          el("span", { text: f })
        ])
      );
    });
    fields.appendChild(fieldGrid);
    wrap.appendChild(fields);

    /* بعد الموافقة */
    const result = el("div", { class: "card glass admin-card success reveal" }, [
      el("h3", { class: "card-title", text: t("admin.result") }),
      el("p", {
        html:
          highlightCode(data.resultTitle) +
          " " +
          code(data.resultRole) +
          " " +
          highlightCode(data.resultNote)
      }),
      el("p", { html: highlightCode(data.resultAfter) })
    ]);
    wrap.appendChild(result);
  }

  function code(text) {
    return `<code class="inline-code">${escapeHtml(text)}</code>`;
  }
  function highlightCode(text) {
    return escapeHtml(text)
      .replace(/high staff ticket/g, code("high staff ticket"))
      .replace(/waiting rec staff/g, code("waiting rec staff"))
      .replace(/waiting rec/g, code("waiting rec"));
  }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ------------------------- عرض شامل ------------------------- */

  function renderAll() {
    renderProfile();
    renderRules();
    renderPolice();
    renderAdmin();
    observeReveals();
  }

  /* ------------------------- حركات الظهور ------------------------- */

  let observer = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((n) => n.classList.add("visible"));
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document
      .querySelectorAll(".reveal:not(.visible)")
      .forEach((n) => observer.observe(n));
  }

  /* ------------------------- التنقل ------------------------- */

  function setupNav() {
    /* قائمة الجوال */
    const menuBtn = $("#menuBtn");
    const navLinks = $("#navLinks");
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", (e) => {
      if (e.target.closest("a")) navLinks.classList.remove("open");
    });

    /* سكرول سلس + إغلاق القائمة */
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", id);
      });
    });

    /* شريط التنقل يحصل على خلفية عند التمرير */
    const onScroll = () => {
      $("#nav").classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------- التشغيل ------------------------- */

  async function init() {
    window.APP = {
      showError,
      showToast,
      /* معاينة سريعة للوحة التحكم (بيانات تجريبية) */
      preview: (fake) =>
        previewDashboard(
          fake || {
            user: {
              id: "123456789012345678",
              username: "test_player",
              global_name: "Test Player",
              avatar: null
            },
            member: { roles: ["r1", "r2"], joined_at: "2026-01-01T00:00:00.000Z" },
            roles: [
              { id: "r2", name: "Citizen", color: 5763719, position: 2 },
              { id: "r1", name: "waiting rec staff", color: 16705372, position: 5 }
            ],
            memberError: null
          }
        )
    };

    /* اللغة */
    window.I18N.applyDom();
    $("#langBtn").addEventListener("click", () => window.I18N.toggle());
    document.addEventListener("langchange", () => {
      if (document.body.classList.contains("logged-in")) renderAll();
    });

    /* الأزرار */
    $("#loginBtn").addEventListener("click", () => window.AUTH.login());
    $("#heroLoginBtn").addEventListener("click", () => window.AUTH.login());
    $("#logoutBtn").addEventListener("click", async () => {
      await window.AUTH.logout();
      profile = null;
      showLanding();
      showToast(t("toast.loggedOut"), false);
    });

    setupNav();

    /* الشعار: بديل تلقائي لو لم تكن الصورة محفوظة بعد */
    const heroLogo = $("#heroLogo");
    if (heroLogo) {
      const showFallback = () =>
        heroLogo.closest(".hero-logo-wrap").classList.add("failed");
      heroLogo.addEventListener("error", showFallback);
      if (heroLogo.complete && heroLogo.naturalWidth === 0) showFallback();
    }

    /* المعاينة المحلية: إشعار واضح بدل رسالة خطأ مبهمة */
    const hosted =
      location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1";
    if (!hosted) {
      $("#hostNotice").hidden = false;
    }

    /* معالجة العودة من Discord (?code=...) */
    const loading = $("#loading");
    let result = null;
    try {
      result = await window.AUTH.handleCallback();
    } catch (e) {
      result = { ok: false, error: "exchange" };
    }

    if (result && result.ok) {
      profile = result.profile;
      loading.hidden = true;
      showDashboard();
      if (profile.memberError === "not_member") renderProfile();
      return;
    }

    if (result && !result.ok) {
      loading.hidden = true;
      showLanding();
      showError("error." + result.error);
      return;
    }

    /* استعادة جلسة محفوظة؟ */
    loading.hidden = false;
    const restored = await window.AUTH.restoreSession();
    loading.hidden = true;

    if (restored && restored.ok) {
      profile = restored.profile;
      showDashboard();
      if (profile.memberError === "not_member") renderProfile();
    } else {
      showLanding();
    }

    observeReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
