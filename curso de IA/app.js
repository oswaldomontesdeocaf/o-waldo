const escapeHtml = (value) => String(value == null ? "" : value)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

(function () {
  "use strict";
  const isDev = location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:";
  const dbg = (...args) => { if (isDev) console.log(...args); };
  const dberr = (...args) => { if (isDev) console.error(...args); };
  dbg("[APP] app.js cargado correctamente");

  const STORAGE_KEY = "course_user_profile_v1";
  const SHEET_SCRIPT_URL = window.SHEET_SCRIPT_URL || "";

  // Nombres de administrador (en minúsculas para comparar sin distinguir mayúsculas).
  // Solo estas cuentas ven el panel de visitantes.
  const ADMIN_NAMES = ["oswaldo montes de oca", "el jinete", "oswaldo"];

  function isAdmin() {
    const name = (state.profile && state.profile.name) || "";
    return ADMIN_NAMES.includes(String(name).trim().toLowerCase());
  }

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const state = {
    profile: null,
    activeBlock: "bloque-1",
    activeLessonId: null,
    editingName: false,
    lastFocused: null
  };

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return {
        name: typeof data.name === "string" ? data.name : "",
        city: typeof data.city === "string" ? data.city : "",
        genero: typeof data.genero === "string" ? data.genero : "otro",
        joinedAt: data.joinedAt || new Date().toISOString(),
        completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
        quizAnswers: data.quizAnswers && typeof data.quizAnswers === "object" ? data.quizAnswers : {},
        pendingSheetSync: Boolean(data.pendingSheetSync)
      };
    } catch (_) { return null; }
  }

  function saveProfile() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profile)); } catch (_) { }
  }

  const ALL_LESSONS = [];
  (window.COURSE_BLOCKS || []).forEach((block) => {
    block.levels.forEach((level) => {
      level.modules.forEach((mod) => {
        mod.lessons.forEach((lesson) => {
          ALL_LESSONS.push(Object.assign({}, lesson, {
            blockId: block.id, blockLabel: block.label,
            levelId: level.id, levelNum: level.num, levelTitle: level.title,
            moduleId: mod.id, moduleCode: mod.code, moduleTitle: mod.title
          }));
        });
      });
    });
  });

  const getLessonIndex = (id) => ALL_LESSONS.findIndex((l) => l.id === id);
  const isCompleted = (id) => Boolean(state.profile && state.profile.completedLessons.indexOf(id) !== -1);

  const getContent = (id) => {
    const all = [window.LESSON_CONTENT_A, window.LESSON_CONTENT_B, window.LESSON_CONTENT_C];
    for (const c of all) { if (c && c[id]) return c[id]; }
    return null;
  };

  const SIM_FOR_VISUAL = window.SIM_FOR_VISUAL || {};

  const el = {
    levels: $("#levels-container"),
    tabs: $$(".block-tab"),
    landing: $("#landing-view"),
    lessonView: $("#lesson-view"),
    statusBanner: $("#status-banner"),
    statusName: $("#status-name"),
    statusProgress: $("#status-progress"),
    statusBarFill: $("#status-bar-fill"),
    userPill: $("#user-pill"),
    mobileUser: $("#mobile-user"),
    userAvatar: $("#user-avatar"),
    userAvatarIcon: $("#user-avatar .user-avatar__icon"),
    userAvatarName: $("#user-avatar .user-avatar__name"),
    userAvatarStatus: $("#user-avatar-status"),
    burger: $("#nav-burger"),
    drawer: $("#mobile-nav-drawer"),
    modal: $("#register-modal"),
    modalForm: $("#modal-form"),
    modalSuccess: $("#modal-success"),
    modalName: $("#modal-name"),
    modalFeedback: $("#modal-feedback"),
    modalCity: $("#modal-city"),
    modalGenero: $("#modal-genero"),
    inlineForm: $("#inline-form"),
    inlineName: $("#inline-name"),
    inlineFeedback: $("#inline-feedback"),
    inlineCity: $("#inline-city"),
    inlineGenero: $("#inline-genero"),
    heroCta: $("#hero-cta"),
    lesson: {
      back: $("#lesson-back"),
      complete: $("#lesson-complete"),
      breadcrumb: $("#lesson-breadcrumb"),
      code: $("#lesson-code"),
      title: $("#lesson-title"),
      summary: $("#lesson-summary"),
      bullets: $("#lesson-bullets"),
      material: $("#lesson-material"),
      materialText: $("#lesson-material-text"),
      quiz: $("#lesson-quiz"),
      answer: $("#quiz-answer"),
      reveal: $("#quiz-reveal"),
      revealBox: $("#quiz-reveal-box"),
      points: $("#quiz-points"),
      prev: $("#lesson-prev"),
      next: $("#lesson-next")
    },
    stats: {
      btn: $("#btn-stats"),
      panel: $("#stats-panel"),
      close: $("#stats-close"),
      total: $("#stats-total"),
      paises: $("#stats-paises"),
      list: $("#stats-list"),
      note: $("#stats-note")
    }
  };

  function renderLevels() {
    const block = (window.COURSE_BLOCKS || []).find((b) => b.id === state.activeBlock);
    if (!block) return;
    el.levels.innerHTML = block.levels.map((level, index) => {
      const lessonCount = level.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
      const modulesHtml = level.modules.map((mod) => {
        const lessonsHtml = mod.lessons.map((lesson) => `
          <button type="button" class="lesson-card" data-lesson="${escapeHtml(lesson.id)}">
            <span class="lesson-card__top">
              <span class="lesson-card__code">${escapeHtml(lesson.code)}</span>
              <span class="lesson-card__status">${escapeHtml(lesson.format)}</span>
            </span>
            <span class="lesson-card__title">${escapeHtml(lesson.title)}</span>
            <span class="lesson-card__summary">${escapeHtml(lesson.summary)}</span>
          </button>`).join("");
        return `
          <article class="module-card">
            <header class="module-card__header">
              <span class="module-card__level">NIVEL ${escapeHtml(level.num)} · MÓDULO ${escapeHtml(mod.code)}</span>
              <h3 class="module-card__title">${escapeHtml(mod.title)}</h3>
              <p class="module-card__objective">${escapeHtml(mod.objective)}</p>
            </header>
            <div class="module-card__lessons">${lessonsHtml}</div>
          </article>`;
      }).join("");
      return `
        <details class="level" data-level="${escapeHtml(level.id)}"${index === 0 ? " open" : ""}>
          <summary class="level__summary">
            <span class="level__num">${escapeHtml(level.num)}</span>
            <span class="level__headings">
              <span class="level__title">${escapeHtml(level.title)}</span>
              <span class="level__objective">${escapeHtml(level.objective)}</span>
            </span>
            <span class="level__chevron" aria-hidden="true">⌄</span>
          </summary>
          <div class="level__body">
            <p class="level__meta">${escapeHtml(block.label)} · ${level.modules.length} MÓDULOS · ${lessonCount} LECCIONES</p>
            <div class="modules-grid">${modulesHtml}</div>
          </div>
        </details>`;
    }).join("");
    syncLessonCards();
  }

  function syncLessonCards() {
    $$('[data-lesson]', el.levels).forEach((card) => {
      const done = isCompleted(card.getAttribute("data-lesson"));
      card.classList.toggle("lesson-card--done", done);
      const status = $(".lesson-card__status", card);
      if (status) {
        status.textContent = done ? "✓ COMPLETADA" : (card.getAttribute("data-original-status") || status.textContent);
      }
      if (!card.getAttribute("data-original-status")) {
        card.setAttribute("data-original-status", status ? status.textContent : "");
      }
    });
  }

  function renderList(items) { return items.map((i) => `<li>${escapeHtml(i)}</li>`).join(""); }
  function renderSteps(items) { return items.map((i) => `<li>${escapeHtml(i)}</li>`).join(""); }
  function renderTerms(items) { return items.map((t) => `<dt>${escapeHtml(t.term)}</dt><dd>${escapeHtml(t.def)}</dd>`).join(""); }

  function renderResources(res) {
    const section = (key, label) => {
      const arr = res[key] || [];
      if (!arr.length) return "";
      return `<div class="resource-group"><span class="mono resource-group__label">${escapeHtml(label)}</span><div class="resource-grid lesson-resources">${arr.map((r) => `<a class="resource-card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer"><span class="resource-card__type mono">${key === "readings" ? "LECTURA" : key === "videos" ? "VIDEO" : key === "tools" ? "HERRAMIENTA" : "SITIO"}</span><span class="resource-card__title">${escapeHtml(r.title)}</span><span class="resource-card__note">${escapeHtml(r.note || "")}</span><span class="resource-card__from mono">${new URL(r.url).hostname}</span></a>`).join("")}</div></div>`;
    };
    return section("readings", "Lecturas") + section("videos", "Videos") + section("tools", "Herramientas") + section("sites", "Sitios");
  }

  function renderEvaluation(content) {
    const q = content.evaluation;
    if (!q) return '<p class="mono">Sin autoevaluación disponible para esta lección.</p>';
    const currentId = state.activeLessonId;
    const checked = (state.profile && state.profile.quizAnswers && state.profile.quizAnswers[currentId] !== undefined) ? state.profile.quizAnswers[currentId] : null;
    const shown = (checked !== null);
    return `<div class="quiz-question"><span class="quiz-question__num mono">PREGUNTA</span><span class="quiz-question__text">${escapeHtml(q.question)}</span></div><div class="quiz-options">${q.options.map((opt, i) => `<label class="quiz-option ${shown && i === q.answer ? "is-correct" : ""} ${shown && checked === i && i !== q.answer ? "is-wrong" : ""}"><input type="radio" name="quiz-${escapeHtml(currentId)}" value="${i}" ${shown ? "disabled" : ""} ${shown && checked === i ? "checked" : ""}>${escapeHtml(opt)}</label>`).join("")}</div>${shown ? `<div class="quiz-feedback ${checked === q.answer ? "" : "quiz-feedback--bad"}">${checked === q.answer ? "¡Correcto! " : "Respuesta incorrecta. "}${escapeHtml(q.explanation)}</div>` : ""}<div class="sim-actions" style="margin-top:var(--space-4)"><button class="ui-btn ui-btn--${shown ? "secondary" : "primary"}" id="quiz-submit" ${shown ? "disabled" : ""}>${shown ? "Respondida" : "Responder"}</button></div>`;
  }

  function showFeedback(node, message, type) {
    if (!node) return;
    node.hidden = false;
    node.textContent = message;
    node.classList.remove("form-feedback--error", "form-feedback--ok");
    node.classList.add(type === "error" ? "form-feedback--error" : "form-feedback--ok");
  }

  async function sendRegistration(profile) {
    dbg("[SEND]", profile.name, profile.city);
    if (!SHEET_SCRIPT_URL) return false;
    try {
      const res = await fetch(SHEET_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ name: profile.name, city: profile.city || "", genero: profile.genero || "otro", joinedAt: profile.joinedAt, source: "ia-sin-caja-negra-web" })
      });
      dbg("[SEND] status:", res.status);
      if (!res.ok) throw new Error("Error: " + res.status);
      return true;
    } catch (err) {
      dberr("[SEND] Error:", err);
      profile.pendingSheetSync = true;
      saveProfile();
      return false;
    }
  }

  async function register(nameRaw, feedbackNode) {
    dbg("[REGISTER]", nameRaw, feedbackNode ? feedbackNode.id : "no-node");
    try {
      const clean = String(nameRaw || "").trim().replace(/\s+/g, " ");
      if (clean.length < 2) { showFeedback(feedbackNode, "Escribe tu nombre (al menos 2 caracteres).", "error"); return false; }
      if (clean.length > 80) { showFeedback(feedbackNode, "Nombre demasiado largo (máx. 80).", "error"); return false; }

      const isModal = feedbackNode && feedbackNode.id === "modal-feedback";

      const cityInput = isModal ? document.getElementById("modal-city") : document.getElementById("inline-city");
      const cityRaw = cityInput ? cityInput.value : "";
      const city = String(cityRaw || "").trim().replace(/\s+/g, " ").slice(0, 80);

      const generoInput = isModal ? document.getElementById("modal-genero") : document.getElementById("inline-genero");
      const genero = generoInput ? generoInput.value : "otro";

      const editing = state.editingName && state.profile;
      state.profile = {
        name: clean, city: city, genero: genero,
        joinedAt: editing ? state.profile.joinedAt : new Date().toISOString(),
        completedLessons: editing ? state.profile.completedLessons : (state.profile ? state.profile.completedLessons : []),
        quizAnswers: state.profile ? state.profile.quizAnswers : {},
        pendingSheetSync: Boolean(SHEET_SCRIPT_URL)
      };

      // Guardar siempre en localStorage (registro local funciona sin red)
      let guardadoLocalmente = false;
      try { saveProfile(); guardadoLocalmente = true; } catch (_) { guardadoLocalmente = false; }

      // Intentar enviar a Google Sheets (no bloquea si falla)
      let sheetOk = false;
      if (guardadoLocalmente && SHEET_SCRIPT_URL) {
        try {
          sheetOk = await sendRegistration(state.profile);
        } catch (sendErr) {
          dberr("[REGISTER] sendRegistration falló:", sendErr);
          sheetOk = false;
        }
      }

      // syncUI puede fallar si algún elemento del DOM no existe; no debe romper el registro
      try { syncUI(); } catch (_) {}

      const isInline = feedbackNode && feedbackNode.id === "inline-feedback";
      try { $("#success-name").textContent = clean; } catch (_) {}

      if (isInline) {
        try {
          showFeedback(feedbackNode, "Acceso activado. ¡Bienvenido! " + (sheetOk ? "Registro guardado." : "Guardado localmente."), "ok");
          el.inlineForm.hidden = true;
          el.inlineName.value = "";
          el.inlineCity.value = "";
          el.inlineGenero.value = "otro";
        } catch (_) {}
      } else {
        try {
          el.modalForm.hidden = true;
          el.modalSuccess.hidden = false;
          el.modalName.value = "";
          el.modalCity.value = "";
          el.modalGenero.value = "otro";
        } catch (_) {}
      }
      return true;
    } catch (err) {
      dberr("[REGISTER] Error:", err);
      if (feedbackNode) showFeedback(feedbackNode, "Error al registrar. Intenta de nuevo.", "error");
      return false;
    }
  }

  function openRegister(editMode) {
    state.lastFocused = document.activeElement;
    state.editingName = Boolean(editMode);
    el.modalForm.hidden = false;
    el.modalSuccess.hidden = true;
    el.modalFeedback.hidden = true;
    el.modalFeedback.textContent = "";
    $("#modal-title").textContent = editMode ? "Editar nombre" : "Registro rápido";
    $("#modal-submit").textContent = editMode ? "Guardar nombre" : "Desbloquear curso";
    el.modalName.value = editMode && state.profile ? state.profile.name : "";
    el.modal.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => el.modalName.focus());
  }

  function closeRegister() {
    el.modal.hidden = true;
    document.body.style.overflow = "";
    state.editingName = false;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") state.lastFocused.focus();
  }

  function openStats() {
    const S = el.stats;
    S.panel.hidden = false;
    document.body.style.overflow = "hidden";
    S.total.textContent = "–"; S.paises.textContent = "–";
    S.list.innerHTML = ""; S.note.hidden = false; S.note.textContent = "Cargando visitantes…";
    loadStats();
  }

  function closeStats() { el.stats.panel.hidden = true; document.body.style.overflow = ""; }

  async function loadStats() {
    // Nota: Google Apps Script solo responde a GET si define doGet(e).
    // Según el README, el receptor implementado es doPost(e) (registro).
    // Si el panel dice "No se pudieron cargar los visitantes", es porque el
    // Apps Script no tiene doGet(e) que devuelva los registros como JSON.
    // Agrega doGet(e) al proyecto de Apps Script (ver nota al final de este archivo).
    if (!SHEET_SCRIPT_URL) {
      el.stats.note.textContent = "Configura la URL de Google Apps Script (window.SHEET_SCRIPT_URL).";
      el.stats.note.hidden = false;
      return;
    }
    try {
      const res = await fetch(SHEET_SCRIPT_URL, { method: "GET", mode: "cors" });
      if (!res.ok) throw new Error("Error HTTP " + res.status + " al cargar visitantes");
      const data = await res.json();
      const records = Array.isArray(data.records) ? data.records : Array.isArray(data) ? data : [];
      el.stats.total.textContent = records.length;
      el.stats.paises.textContent = new Set(records.map((r) => r.city).filter(Boolean)).size;
      el.stats.note.hidden = true;
      el.stats.list.innerHTML = records.slice().reverse().map((r) => `<div class="stats-row"><span class="stats-row__name">${escapeHtml(r.name || "Anónimo")}</span><span class="stats-row__city">${escapeHtml(r.city || "—")}</span></div>`).join("");
    } catch (e) {
      dberr("[STATS] Error:", e);
      el.stats.note.textContent = "No se pudieron cargar los visitantes. Falta doGet(e) en el Google Apps Script.";
      el.stats.note.hidden = false;
    }
  }

  function syncUI() {
    const name = (state.profile && state.profile.name) || "";
    const hasProfile = Boolean(name);
    if (el.userPill) { el.userPill.hidden = !hasProfile; if (hasProfile) el.userPill.textContent = "ID: " + name; }
    if (el.mobileUser) { el.mobileUser.hidden = !hasProfile; if (hasProfile) el.mobileUser.textContent = "SESIÓN ACTIVA: " + name; }
    if (el.statusBanner) el.statusBanner.hidden = !hasProfile;
    if (el.statusName) el.statusName.textContent = name;
    const done = state.profile ? state.profile.completedLessons.length : 0;
    const pct = ALL_LESSONS.length ? Math.round((done / ALL_LESSONS.length) * 100) : 0;
    if (el.statusProgress) el.statusProgress.textContent = pct + "%";
    if (el.statusBarFill) el.statusBarFill.style.width = pct + "%";
    if (el.heroCta) el.heroCta.firstChild.textContent = hasProfile ? "Continuar en módulos " : "Empezar gratis ahora ";
    // El panel de visitantes es solo del administrador: se muestra solo si el perfil coincide.
    if (el.stats && el.stats.btn) el.stats.btn.hidden = !(hasProfile && isAdmin());

    // Aviso de registro requerido: se muestra solo si NO hay perfil activo.
    const avisoRegistro = document.getElementById("registro-requerido");
    if (avisoRegistro) avisoRegistro.hidden = hasProfile;

    // Actualizar avatar según género
    updateAvatar(hasProfile, state.profile ? state.profile.genero : null);

    syncLessonCards();
  }

  function updateAvatar(hasProfile, genero) {
    const src = genero === "hombre" ? "usuario hombre.jpg" : genero === "mujer" ? "usuario mujer.jpg" : "usuario.png";
    const name = (state.profile && state.profile.name) || "";
    if (el.userAvatar) {
      el.userAvatar.hidden = !hasProfile;
      if (hasProfile) {
        el.userAvatar.innerHTML = `<img src="${src}" alt="Usuario" class="user-avatar__img" width="24" height="24" loading="lazy"><span class="user-avatar__name">${escapeHtml(name)}</span>`;
      }
    }
    if (el.userAvatarStatus) {
      el.userAvatarStatus.hidden = !hasProfile;
      if (hasProfile) {
        el.userAvatarStatus.innerHTML = `<img src="${src}" alt="Usuario" class="user-avatar__img" width="20" height="20" style="border-radius:50%;vertical-align:middle;margin-right:6px;" loading="lazy">`;
      }
    }
  }

  function handleCta() { openRegister(false); }

  el.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeBlock = tab.getAttribute("data-block");
      el.tabs.forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
      renderLevels();
    });
  });

  $$(".lesson-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabName = tab.getAttribute("data-tab");
      showTab(tabName);
    });
  });

  el.levels.addEventListener("click", (event) => {
    if (!state.profile) {
      openRegister(false);
      return;
    }
    const card = event.target.closest("[data-lesson]");
    if (!card) return;
    showLesson(card.getAttribute("data-lesson"));
  });

  $$('[data-open-register]').forEach((btn) => btn.addEventListener("click", handleCta));
  $("#edit-name").addEventListener("click", () => openRegister(true));
  $("#success-edit").addEventListener("click", () => openRegister(true));
  $("#go-first-lesson").addEventListener("click", () => { closeRegister(); showLesson("0.1.1"); });
  $("#modal-close").addEventListener("click", closeRegister);
  el.modal.addEventListener("click", (e) => { if (e.target === el.modal) closeRegister(); });
  el.stats.btn.addEventListener("click", openStats);
  el.stats.close.addEventListener("click", closeStats);
  el.stats.panel.addEventListener("click", (e) => { if (e.target === el.stats.panel) closeStats(); });

  el.modalForm.addEventListener("submit", async (e) => { e.preventDefault(); await register(el.modalName.value, el.modalFeedback); });
  el.inlineForm.addEventListener("submit", async (e) => { e.preventDefault(); await register(el.inlineName.value, el.inlineFeedback); });

  el.burger.addEventListener("click", () => {
    const open = el.drawer.hidden;
    el.drawer.hidden = !open;
    el.burger.setAttribute("aria-expanded", String(open));
    el.burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    $("span", el.burger).textContent = open ? "✕" : "☰";
  });

  $$('.navbar__mobile-link').forEach((link) => { link.addEventListener("click", () => { el.drawer.hidden = true; el.burger.setAttribute("aria-expanded", "false"); $("span", el.burger).textContent = "☰"; }); });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!el.modal.hidden) closeRegister();
    else if (!el.drawer.hidden) { el.drawer.hidden = true; el.burger.setAttribute("aria-expanded", "false"); }
    else if (state.activeLessonId) closeLesson();
  });

  el.lesson.back.addEventListener("click", closeLesson);
  el.lesson.complete.addEventListener("click", () => toggleCompleted(state.activeLessonId));
  el.lesson.prev.addEventListener("click", () => { const idx = getLessonIndex(state.activeLessonId); if (idx > 0) showLesson(ALL_LESSONS[idx - 1].id); });
  el.lesson.next.addEventListener("click", () => { const idx = getLessonIndex(state.activeLessonId); if (idx < ALL_LESSONS.length - 1) showLesson(ALL_LESSONS[idx + 1].id); });

  // Guardar respuesta de autoevaluación al hacer clic en "Responder"
  document.getElementById("lesson-eval").addEventListener("click", (e) => {
    const btn = e.target.closest("#quiz-submit");
    if (!btn) return;
    if (!state.profile) return;
    const checked = document.querySelector(`input[name="quiz-${escapeHtml(state.activeLessonId)}"]:checked`);
    if (!checked) {
      btn.textContent = "Selecciona una respuesta primero";
      setTimeout(() => { btn.textContent = "Responder"; }, 1500);
      return;
    }
    const value = +checked.value;
    if (!state.profile.quizAnswers) state.profile.quizAnswers = {};
    state.profile.quizAnswers[state.activeLessonId] = value;
    saveProfile();
    showLesson(state.activeLessonId);
  });

  window.renderLabSim = renderLabSim;
  renderLevels();
  renderLabMenu();
  syncUI();

  const revealElements = document.querySelectorAll('.section-block, .level, .module-card, .lesson-card, .benefit-card, .fit-card, .resource-card, .gallery-card, .lesson-view__box, .modal-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealElements.forEach((el) => { el.classList.add('reveal'); revealObserver.observe(el); });

  dbg("[APP] Inicialización completa");

  function showLesson(id) {
  dbg("[LESSON] showLesson:", id);
  const idx = getLessonIndex(id);
  if (idx === -1) return;
  const lesson = ALL_LESSONS[idx];
  const content = getContent(id) || {};
  state.activeLessonId = id;
  const L = el.lesson;

  L.breadcrumb.textContent = `${lesson.blockLabel} · NIVEL ${lesson.levelNum} · MÓDULO ${lesson.moduleCode}`;
  L.code.textContent = lesson.code;
  L.title.textContent = lesson.title;
  L.summary.textContent = lesson.summary;

  el.lesson.bullets.innerHTML = renderList(content.concept || lesson.bullets || []);
  const prose = document.getElementById("lesson-concept-text");
  if (prose) prose.innerHTML = (content.concept || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");

  const mech = document.getElementById("lesson-mechanics");
  if (mech) mech.innerHTML = renderList(content.mechanics || []);
  document.getElementById("lesson-example-title").textContent = content.example ? content.example.title : "Ejemplo";
  document.getElementById("lesson-example-steps").innerHTML = renderSteps((content.example && content.example.steps) || []);
  document.getElementById("lesson-example-result").textContent = (content.example && content.example.result) || "";
  document.getElementById("lesson-terms").innerHTML = renderTerms(content.terms || []);

  document.getElementById("lesson-exercise-title").textContent = content.exercise ? content.exercise.title : "Ejercicio";
  document.getElementById("lesson-exercise-goal").textContent = (content.exercise && content.exercise.goal) || "";
  document.getElementById("lesson-exercise-steps").innerHTML = renderSteps((content.exercise && content.exercise.steps) || []);
  document.getElementById("lesson-exercise-deliverable").textContent = (content.exercise && content.exercise.deliverable) || "";

  document.getElementById("lesson-lab-title").textContent = content.lab ? content.lab.title : "Laboratorio";
  document.getElementById("lesson-lab-excel").innerHTML = renderSteps((content.lab && content.lab.excel) || []);
  const colabBlock = document.getElementById("lesson-lab-colab");
  const colabCode = ((content.lab && content.lab.colab) || []).map((l) => escapeHtml(l)).join("\n");
  colabBlock.innerHTML = colabCode ? `<pre><code>${colabCode}</code></pre>` : "";

  document.getElementById("lesson-eval").innerHTML = renderEvaluation(content);
  document.getElementById("lesson-resources").innerHTML = renderResources(content.resources || {});

  const visualKey = content.visual;
  const simId = visualKey && SIM_FOR_VISUAL[visualKey];
  const imgEl = document.getElementById("lesson-visual-img");
  const svgForSim = simId && window.SVG_ASSETS?.[simId];
  const svgForVisual = visualKey && window.SVG_ASSETS?.[visualKey];
  const labPanel = document.getElementById("panel-laboratorio");

  if (simId) {
    if (svgForSim) { imgEl.innerHTML = svgForSim; imgEl.alt = "Simulación"; imgEl.style.cursor = "pointer"; imgEl.onclick = () => window.openSim(simId); }
    else if (svgForVisual) { imgEl.innerHTML = svgForVisual; imgEl.alt = "Ilustración"; imgEl.style.cursor = "zoom-in"; }
    else { imgEl.innerHTML = ""; imgEl.alt = ""; }
    const openBtn = document.getElementById("lesson-open-sim");
    if (openBtn) { openBtn.hidden = false; openBtn.onclick = () => window.openSim(simId); }
    if (labPanel) labPanel.hidden = false;
  } else {
    imgEl.innerHTML = ""; imgEl.alt = "";
    const openBtn = document.getElementById("lesson-open-sim");
    if (openBtn) openBtn.hidden = true;
    if (labPanel) labPanel.hidden = true;
  }

  showTab("concepto");
  L.prev.disabled = idx === 0;
  L.next.disabled = idx === ALL_LESSONS.length - 1;
  updateCompleteButton();

  if (typeof renderMathInElement !== "undefined") {
    ["lesson-concept-text","lesson-mechanics","lesson-example-steps","lesson-terms","lesson-exercise-steps","lesson-lab-excel","lesson-eval","lesson-resources"].forEach((id) => {
      const elId = document.getElementById(id);
      if (elId) renderMathInElement(elId, { delimiters: [{left:"\\[",right:"\\]",display:true},{left:"\\(",right:"\\)",display:false},{left:"$$",right:"$$",display:true}], throwOnError: false });
    });
  }

  el.landing.hidden = true;
  el.lessonView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  L.title.setAttribute("tabindex", "-1");
  L.title.focus({ preventScroll: true });
}

let currentTab = "concepto";
function showTab(tab) {
  currentTab = tab;
  $$(".lesson-tab").forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-tab") === tab));
  $$(".lesson-panel").forEach((p) => p.hidden = p.id !== "panel-" + tab);
  document.getElementById("panel-" + tab).hidden = false;
}

function closeLesson() { el.lessonView.hidden = true; el.landing.hidden = false; state.activeLessonId = null; window.scrollTo({ top: 0, behavior: "smooth" }); }

function updateCompleteButton() {
  const id = state.activeLessonId; if (!id) return;
  const done = isCompleted(id);
  el.lesson.complete.textContent = done ? "✓ Completada" : "Marcar como completada";
  el.lesson.complete.classList.toggle("ui-btn--primary", !done);
  el.lesson.complete.classList.toggle("ui-btn--secondary", done);
}

function toggleCompleted(id) {
  if (!state.profile) return;
  const list = state.profile.completedLessons;
  const idx = list.indexOf(id);
  if (idx === -1) list.push(id); else list.splice(idx, 1);
  saveProfile(); syncUI(); updateCompleteButton();
}

window.openSim = function (simId) {
  try {
    dbg("[SIM] Abriendo simulación:", simId);
    const sim = (window.SIMULATIONS || []).find((s) => s.id === simId);
    if (!sim) {
      dberr("[SIM] Simulación no encontrada:", simId);
      return;
    }
    const laboratorio = document.getElementById("laboratorio");
    if (!laboratorio) {
      dberr("[SIM] Elemento #laboratorio no encontrado");
      return;
    }
    laboratorio.hidden = false;
    window.scrollTo({ top: laboratorio.offsetTop, behavior: "smooth" });
    if (typeof renderLabSim === "function") {
      renderLabSim(sim);
    } else {
      dberr("[SIM] renderLabSim no es una función");
    }
  } catch (err) {
    dberr("[SIM] Error:", err);
  }
};

function renderLabSim(sim) {
  dbg("[SIM] renderLabSim llamado con:", sim.id, sim.title);
  try {
    const panel = document.getElementById("lab-panel");
    if (!panel) {
      dberr("[SIM] Elemento #lab-panel no encontrado");
      return;
    }
    panel.innerHTML = `<div class="lab-panel__head"><h3>${escapeHtml(sim.title)}</h3><span>${escapeHtml(sim.tag)}</span></div><p class="lab-panel__desc">${escapeHtml(sim.desc)}</p><div id="sim-render-host"></div>`;
    const host = document.getElementById("sim-render-host");
    if (!host) {
      dberr("[SIM] Elemento #sim-render-host no encontrado");
      return;
    }
    if (typeof sim.init === "function") {
      sim.init(host);
    } else {
      dberr("[SIM] La simulación no tiene función init:", sim.id);
    }
    $$('.lab-menu__btn').forEach((b) => b.classList.remove("is-active"));
    const btn = document.getElementById("lab-btn-" + sim.id);
    if (btn) btn.classList.add("is-active");
    if (window.stopSimulations) window.stopSimulations();
  } catch (err) {
    dberr("[SIM] Error en renderLabSim:", err);
  }
}

window.showLesson = showLesson;

function renderLabMenu() {
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const menu = document.getElementById("lab-menu");
  if (!menu) return;
  menu.innerHTML = (window.SIMULATIONS || []).map((sim) => `<button class="lab-menu__btn" id="lab-btn-${esc(sim.id)}" type="button" role="tab">${esc(sim.title)}</button>`).join("");
  menu.addEventListener("click", (event) => {
    const btn = event.target.closest(".lab-menu__btn");
    if (!btn) return;
    const sim = (window.SIMULATIONS || []).find((s) => s.id === btn.getAttribute("id").replace("lab-btn-", ""));
    if (sim && window.renderLabSim) window.renderLabSim(sim);
  });
  const first = (window.SIMULATIONS || [])[0];
  if (first && window.renderLabSim) window.renderLabSim(first);
}

  /* =====================================================================
     SECCIÓN RECURSOS Y GALERÍA (landing)
     ===================================================================== */
  const RECURSOS_LANDING = [
    /* ---------- LECTURAS ---------- */
    {
      tipo: "lectura",
      titulo: "Neural Networks and Deep Learning",
      nota: "Libro gratuito y clásico de Michael Nielsen para entender redes neuronales desde cero, con ejemplos visuales y código accesible.",
      url: "http://neuralnetworksanddeeplearning.com/"
    },
    {
      tipo: "lectura",
      titulo: "Hands-On Machine Learning con Scikit-Learn, Keras y TensorFlow",
      nota: "Guía práctica de Aurélien Géron para pasar de Excel a modelos reales en Python, con énfasis en la intuición detrás de cada algoritmo.",
      url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/"
    },
    {
      tipo: "lectura",
      titulo: "Deep Learning Book — Ian Goodfellow",
      nota: "Referencia académica fundamental sobre aprendizaje profundo, disponible gratuitamente en línea.",
      url: "https://www.deeplearningbook.org/"
    },
    {
      tipo: "lectura",
      titulo: "The Hundred-Page Machine Learning Book",
      nota: "Resumen conciso y accesible de los conceptos esenciales de machine learning, ideal para repasar rápido antes de cada módulo.",
      url: "https://themlbook.com/"
    },
    {
      tipo: "lectura",
      titulo: "Guía de estadística para ciencia de datos",
      nota: "Repaso práctico de media, mediana, desviación estándar, correlación y regresión, base indispensable para la IA.",
      url: "https://www.khanacademy.org/math/statistics-probability"
    },
    /* ---------- VIDEOS ---------- */
    {
      tipo: "video",
      titulo: "3Blue1Brown — Redes neuronales",
      nota: "Serie visual excepcional que explica retropropagación y redes neuronales sin fórmulas densas.",
      url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCv-3bwG"
    },
    {
      tipo: "video",
      titulo: "StatQuest con Josh Starmer",
      nota: "Explicaciones cortas y claras de estadística, machine learning y IA para no matemáticos.",
      url: "https://www.youtube.com/c/statquest"
    },
    {
      tipo: "video",
      titulo: "Sentdex — Python para análisis de datos",
      nota: "Tutoriales paso a paso de Python, Pandas, NumPy y Scikit-learn orientados a análisis de datos y machine learning.",
      url: "https://www.youtube.com/c/sentdex"
    },
    {
      tipo: "video",
      titulo: "Excel para IA y análisis de datos",
      nota: "Colección de tutoriales prácticos de funciones avanzadas, Solver y tablas dinámicas aplicadas a modelos de IA en Excel.",
      url: "https://www.youtube.com/results?search_query=excel+para+inteligencia+artificial+analisis+de+datos"
    },
    /* ---------- HERRAMIENTAS ---------- */
    {
      tipo: "herramienta",
      titulo: "Google Colab",
      nota: "Entorno gratuito de Python en la nube para ejecutar notebooks sin instalar nada.",
      url: "https://colab.research.google.com/"
    },
    {
      tipo: "herramienta",
      titulo: "Excel Online",
      nota: "Versión gratuita de Excel en el navegador para practicar las hojas del curso.",
      url: "https://office.live.com/start/Excel.aspx"
    },
    {
      tipo: "herramienta",
      titulo: "Solver de Excel",
      nota: "Complemento integrado de Excel para optimización de parámetros y minimización de error en modelos de regresión y redes neuronales.",
      url: "https://support.microsoft.com/es-es/office/definir-y-resolver-un-problema-mediante-solver-55121d50-8e1a-4c2f-9f0d-4b5e5e5e5e5e"
    },
    {
      tipo: "herramienta",
      titulo: "Notion",
      nota: "Espacio de trabajo todo en uno para organizar notas, progreso del curso y entregables de los ejercicios de Excel.",
      url: "https://www.notion.so/"
    },
    /* ---------- SITIOS ---------- */
    {
      tipo: "sitio",
      titulo: "Scikit-learn — Documentación oficial",
      nota: "Referencia completa de algoritmos de machine learning en Python.",
      url: "https://scikit-learn.org/stable/"
    },
    {
      tipo: "sitio",
      titulo: "Kaggle",
      nota: "Plataforma con datasets gratuitos, notebooks y competiciones de ciencia de datos.",
      url: "https://www.kaggle.com/"
    },
    {
      tipo: "sitio",
      titulo: "Pandas — Documentación oficial",
      nota: "Librería de Python para manipulación y análisis de datos, equivalente avanzado a las tablas de Excel.",
      url: "https://pandas.pydata.org/docs/"
    },
    {
      tipo: "sitio",
      titulo: "Hugging Face",
      nota: "Comunidad de desarrolladores de IA con modelos, datasets y espacios gratuitos para probar y compartir proyectos.",
      url: "https://huggingface.co/"
    },
    /* ---------- DESCARGAS ---------- */
    {
      tipo: "descarga",
      titulo: "Plantilla base del curso",
      nota: "Hoja de Excel con la estructura base para empezar a practicar los algoritmos del Bloque I.",
      url: "assets/excel/plantilla_base.xlsx"
    },
    {
      tipo: "descarga",
      titulo: "Dataset de regresión",
      nota: "Archivo CSV para practicar regresión lineal en Excel.",
      url: "assets/datos/regresion.csv"
    },
    {
      tipo: "descarga",
      titulo: "Dataset XOR",
      nota: "Archivo CSV con el problema XOR para practicar redes neuronales y clasificación binaria en Excel.",
      url: "assets/datos/xor.csv"
    },
    {
      tipo: "descarga",
      titulo: "Dataset K-Means",
      nota: "Archivo CSV para practicar agrupamiento no supervisado (clustering) en Excel y Python.",
      url: "assets/datos/kmeans.csv"
    },
    {
      tipo: "descarga",
      titulo: "Dataset de clasificación",
      nota: "Archivo CSV con datos etiquetados para practicar modelos de clasificación y matriz de confusión.",
      url: "assets/datos/clasificacion.csv"
    },
    {
      tipo: "descarga",
      titulo: "30 épocas de descenso del gradiente",
      nota: "Hoja de Excel con 30 épocas visibles del algoritmo de descenso de gradiente para entender el ajuste de pesos paso a paso.",
      url: "assets/excel/descenso_gradiente_30_epocas.xlsx"
    },
    {
      tipo: "descarga",
      titulo: "Neurona forward en Excel",
      nota: "Hoja de Excel interactiva para simular el paso forward de una neurona artificial con pesos y sesgos ajustables.",
      url: "assets/excel/neurona_forward.xlsx"
    }
  ];

  const GALERIA_LANDING = [
    { titulo: "Pipeline de aprendizaje", alt: "Infografía del pipeline del curso", svg: "celdas.svg" },
    { titulo: "Pesos y error", alt: "Infografía de pesos y función de error", svg: "gradiente.svg" },
    { titulo: "Retropropagación", alt: "Infografía del ciclo de retropropagación", svg: "backprop.svg" },
    { titulo: "Neurona en Excel", alt: "Infografía de la neurona forward en Excel", svg: "neurona.svg" },
    { titulo: "Python y IA moderna", alt: "Infografía del salto a Python, LLMs y agentes", svg: "xls-python.svg" },
    { titulo: "Descenso del gradiente", alt: "Infografía del descenso de gradiente y ajuste de parámetros", svg: "gradiente.svg" },
    { titulo: "Matriz de confusión", alt: "Infografía de métricas de clasificación y matriz de confusión", svg: "confusion.svg" },
    { titulo: "K-Means clustering", alt: "Infografía de agrupamiento no supervisado", svg: "kmeans.svg" },
    { titulo: "Regresión lineal", alt: "Infografía de regresión lineal y línea de mejor ajuste", svg: "recta.svg" }
  ];

  function renderRecursosLanding() {
    const grid = document.getElementById("resource-grid");
    if (!grid) return;
    const chips = document.querySelectorAll(".filter-chip");

    function render(filter) {
      const items = filter === "todos"
        ? RECURSOS_LANDING
        : RECURSOS_LANDING.filter((r) => {
            const map = {
              lectura: "lectura",
              video: "video",
              herramienta: "herramienta",
              sitio: "sitio",
              descarga: "descarga"
            };
            return map[filter] === r.tipo;
          });

      grid.innerHTML = items.map((r) => {
        const label = {
          lectura: "LECTURA",
          video: "VIDEO",
          herramienta: "HERRAMIENTA",
          sitio: "SITIO",
          descarga: "DESCARGA"
        }[r.tipo] || r.tipo.toUpperCase();
        const isDownload = r.tipo === "descarga";
        return `
          <a class="resource-card" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer"${isDownload ? " download" : ""}>
            <span class="resource-card__type mono">${escapeHtml(label)}</span>
            <span class="resource-card__title">${escapeHtml(r.titulo)}</span>
            <span class="resource-card__note">${escapeHtml(r.nota)}</span>
            <span class="resource-card__from mono">${new URL(r.url).hostname}</span>
          </a>
        `;
      }).join("");
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        render(chip.getAttribute("data-filter"));
      });
    });

    render("todos");
  }

  function renderGaleriaLanding() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.innerHTML = GALERIA_LANDING.map((g) => `
      <figure class="gallery-card">
        <img class="gallery-img" src="assets/img/${g.svg}" alt="${escapeHtml(g.alt)}" loading="lazy" width="400" height="300">
        <figcaption class="gallery-caption mono">${escapeHtml(g.titulo)}</figcaption>
      </figure>
    `).join("");
  }

  renderRecursosLanding();
  renderGaleriaLanding();

})();

/* =====================================================================
   NOTA: PARA QUE LOS VISITANTES CARGUEN (doGet en Google Apps Script)
   =====================================================================
   La lectura de visitantes se hace con GET a window.SHEET_SCRIPT_URL.
   Google Apps Script solo responde a GET si define la función doGet(e).
   El README indica que el receptor desplegado es doPost(e) (solo registro),
   por eso los visitantes no cargaban ("No se pudieron cargar los visitantes").

   SOLUCIÓN: agrega esta función al proyecto de Google Apps Script y vuelve a
   desplegarlo como "Aplicación web" (acceso: Cualquier persona):

   function doGet(e) {
     try {
       // Reemplaza 'ID_DE_TU_HOJA' por el ID real de tu hoja de Google Sheets.
       const ss = SpreadsheetApp.openById('ID_DE_TU_HOJA');
       const sheet = ss.getSheetByName('Inscritos');
       if (!sheet) {
         return ContentService.createTextOutput(JSON.stringify({ error: "Hoja 'Inscritos' no encontrada" }))
           .setMimeType(ContentService.MimeType.JSON);
       }
       const rows = sheet.getDataRange().getValues(); // fila 0 = encabezados
       const headers = rows[0] || [];
       const records = rows.slice(1).map((row) => ({
         name: row[0] || "",
         city: row[1] || "",
         joinedAt: row[2] || "",
         source: row[3] || ""
       }));
       return ContentService.createTextOutput(JSON.stringify({ records }))
         .setMimeType(ContentService.MimeType.JSON);
     } catch (err) {
       return ContentService.createTextOutput(JSON.stringify({ error: String(err) }))
         .setMimeType(ContentService.MimeType.JSON);
     }
   }

   Encabezados esperados en la pestaña 'Inscritos': Nombre, Ciudad/Fecha, Origen (según tu doPost).
   Después de desplegar, pega la nueva URL de ejecución en:
     <script>window.SHEET_SCRIPT_URL = "https://script.google.com/macros/s/TU_NUEVO_ID/exec";</script>
   ===================================================================== */
