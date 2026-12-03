/* ==========================================================================
   LUMENA — Lógica Interactiva del Prototipo Navegable (10 Pantallas)
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.LumenaData;
  var ILLU = window.LumenaIllustrations;
  var STORAGE_KEY = "lumena_prototype_state_v1";

  var breathingTimerId = null;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createInitialState() {
    return {
      currentScreen: "inicio",
      viewMode: "desktop",
      protoBarHidden: false,
      authTab: "register",
      user: {
        loggedIn: false,
        name: "Valeria",
        fullName: "Valeria Sánchez",
        email: "valeria@correo.com",
        privacyAccepted: true
      },
      intake: {
        completed: false,
        reasons: ["estres"],
        duration: "Algunas semanas",
        feelingScore: 3,
        modality: "Virtual",
        style: "Herramientas prácticas",
        notes: "",
        urgentFlag: false
      },
      serviceFilters: {
        modality: "Todas",
        area: "todas",
        query: ""
      },
      bookingDraft: {
        modalityName: "Psicoterapia Individual",
        format: "Virtual",
        proId: "garcia",
        dateId: DATA.bookingDates[1].id,
        time: "10:00 a. m.",
        reminderChannel: "Correo y WhatsApp",
        reschedulingId: null
      },
      appointments: [
        {
          id: "apt-101",
          modalityName: "Psicoterapia Individual",
          format: "Virtual",
          proId: "garcia",
          dateId: "2026-12-04",
          dateLabel: "Viernes 4 dic",
          time: "10:00 a. m.",
          status: "Confirmada"
        }
      ],
      planGoals: [
        {
          id: "g1",
          title: "Identificar señales tempranas de sobrecarga laboral",
          agreedWith: "Dra. Sofía García · Sesión del 27 nov",
          progress: 75,
          note: "Estoy logrando notar cuando aprieto los hombros antes de las reuniones."
        },
        {
          id: "g2",
          title: "Establecer un ritual breve de cierre al terminar el día",
          agreedWith: "Dra. Sofía García · Sesión del 27 nov",
          progress: 50,
          note: "Logré dejar el celular fuera de la mesa al cenar 3 días esta semana."
        },
        {
          id: "g3",
          title: "Practicar límites claros sin culpa con tareas adicionales",
          agreedWith: "Dra. Sofía García · Próximo enfoque",
          progress: 25,
          note: "Conversaremos ejemplos concretos en la próxima sesión."
        }
      ],
      planActivities: [
        {
          id: "act1",
          title: "Respiración consciente 4-4-6 antes de dormir (5 min)",
          freq: "Sugerencia diaria suave",
          done: true,
          actionType: "breathing"
        },
        {
          id: "act2",
          title: "Completar 3 registros breves de bienestar en la semana",
          freq: "En la sección Seguimiento",
          done: false,
          actionType: "seguimiento"
        },
        {
          id: "act3",
          title: "Leer la guía breve para soltar la tensión al final del día",
          freq: "Lectura de 4 min",
          done: false,
          actionType: "resource"
        }
      ],
      checkins: [
        {
          id: "chk-1",
          dateLabel: "27 nov",
          moodId: "cansancio",
          sleep: 3,
          calm: 2,
          tags: ["Día con mucha carga"],
          note: "Semana intensa, pero me ayudó conversar en mi sesión."
        },
        {
          id: "chk-2",
          dateLabel: "29 nov",
          moodId: "estable",
          sleep: 4,
          calm: 3,
          tags: ["Caminé al aire libre", "Hice una pausa"],
          note: "Salí a caminar 20 minutos sin audífonos y dormí mejor."
        },
        {
          id: "chk-3",
          dateLabel: "1 dic",
          moodId: "calma",
          sleep: 4,
          calm: 4,
          tags: ["Dormí mejor", "Practiqué respiración"],
          note: "Me sentí más tranquila al cerrar la tarde a tiempo."
        }
      ],
      checkinDraft: {
        moodId: "calma",
        sleep: 4,
        calm: 4,
        tags: ["Hice una pausa"],
        note: ""
      },
      reminders: {
        checkinEnabled: true,
        checkinTime: "8:00 p. m.",
        breathingEnabled: true,
        appointmentEnabled: true,
        pausedAll: false
      },
      workshopFilter: "Todos",
      enrolledWorkshops: ["taller-estres"],
      billingCycle: "monthly",
      selectedMembership: "acompana",
      chatMessages: [
        {
          sender: "bot",
          text: "Hola, soy el canal de orientación de LUMENA. Puedo ayudarte a elegir servicio, resolver dudas de citas o explicarte cómo cuidamos tu privacidad. (Este chat es informativo y no realiza diagnósticos)."
        }
      ],
      openFaqIndex: 0
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      var parsed = JSON.parse(raw);
      var base = createInitialState();
      return Object.assign(base, parsed, {
        user: Object.assign(base.user, parsed.user || {}),
        intake: Object.assign(base.intake, parsed.intake || {}),
        serviceFilters: Object.assign(base.serviceFilters, parsed.serviceFilters || {}),
        bookingDraft: Object.assign(base.bookingDraft, parsed.bookingDraft || {}),
        checkinDraft: Object.assign(base.checkinDraft, parsed.checkinDraft || {}),
        reminders: Object.assign(base.reminders, parsed.reminders || {})
      });
    } catch (err) {
      return createInitialState();
    }
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Sin almacenamiento persistente disponible; funciona en memoria.
    }
  }

  function showToast(message) {
    var region = document.getElementById("toastRegion");
    if (!region) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3400);
  }

  function getPro(id) {
    for (var i = 0; i < DATA.professionals.length; i++) {
      if (DATA.professionals[i].id === id) return DATA.professionals[i];
    }
    return DATA.professionals[0];
  }

  function getMood(id) {
    for (var i = 0; i < DATA.moodOptions.length; i++) {
      if (DATA.moodOptions[i].id === id) return DATA.moodOptions[i];
    }
    return DATA.moodOptions[2];
  }

  function getScreenIndex(id) {
    for (var i = 0; i < DATA.screens.length; i++) {
      if (DATA.screens[i].id === id) return i;
    }
    return 0;
  }

  function navigateTo(screenId) {
    var idx = getScreenIndex(screenId);
    state.currentScreen = DATA.screens[idx].id;
    saveState();
    renderAll();

    var root = document.getElementById("screenRoot");
    if (root) {
      root.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    closeDrawer();
  }

  /* ========================================================================
     Modales y Drawer Móvil
     ======================================================================== */

  function openModal(title, bodyHtml, footerHtml) {
    var backdrop = document.getElementById("modalBackdrop");
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = bodyHtml;
    document.getElementById("modalFooter").innerHTML =
      footerHtml || '<button type="button" class="btn btn-primary btn-sm" id="modalDefaultClose">Entendido</button>';
    backdrop.classList.remove("hidden");
    backdrop.setAttribute("aria-hidden", "false");

    var defaultBtn = document.getElementById("modalDefaultClose");
    if (defaultBtn) {
      defaultBtn.addEventListener("click", closeModal);
    }
  }

  function closeModal() {
    if (breathingTimerId) {
      clearInterval(breathingTimerId);
      breathingTimerId = null;
    }
    var backdrop = document.getElementById("modalBackdrop");
    backdrop.classList.add("hidden");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function openPrivacyModal() {
    openModal(
      "Aviso de Privacidad y Confidencialidad",
      '<div class="stack-md">' +
        '<p>En <strong>LUMENA</strong> cuidamos tu historia y tus datos personales con respeto y confidencialidad.</p>' +
        '<div class="card-soft" style="padding:14px 16px;">' +
          '<strong>1. Qué datos guardamos</strong>' +
          '<p style="margin:4px 0 0;">Tu nombre o apodo preferido, correo de contacto, motivo general de consulta y tus citas programadas.</p>' +
        '</div>' +
        '<div class="card-soft" style="padding:14px 16px;">' +
          '<strong>2. Secreto profesional y acceso</strong>' +
          '<p style="margin:4px 0 0;">La información de tu proceso solo puede ser revisada por el profesional que tú elijas. Nunca vendemos ni compartimos datos con terceros o empleadores.</p>' +
        '</div>' +
        '<div class="card-soft" style="padding:14px 16px;">' +
          '<strong>3. Alcance ético de la plataforma</strong>' +
          '<p style="margin:4px 0 0;">LUMENA no realiza diagnósticos automáticos ni sustituye el criterio ni la evaluación presencial o virtual de un profesional de la psicología.</p>' +
        '</div>' +
        '<p style="margin:0;font-size:13px;">Puedes solicitar la descarga o eliminación total de tu cuenta en cualquier momento desde Ayuda y contacto.</p>' +
      '</div>',
      '<button type="button" class="btn btn-primary btn-sm" id="modalPrivacyOk">Cerrar aviso</button>'
    );
    document.getElementById("modalPrivacyOk").addEventListener("click", closeModal);
  }

  function openBreathingModal() {
    openModal(
      "Respiración consciente 4-4-6",
      '<div style="text-align:center;" class="stack-md">' +
        '<p style="margin:0;">Acompaña el movimiento del círculo con una respiración suave, sin forzar.</p>' +
        '<div id="breathingCircle" class="breathing-circle">Inhala · 4s</div>' +
        '<p id="breathingInstruction" style="font-weight:700;color:var(--brand-primary);margin:0;">Inhala suavemente por la nariz...</p>' +
        '<p style="font-size:13px;color:var(--text-muted);margin:0;">Ciclo: 4s inhalar · 4s sostener · 6s exhalar despacio</p>' +
      '</div>',
      '<button type="button" class="btn btn-secondary btn-sm" id="modalBreathDone">Finalizar pausa</button>'
    );

    document.getElementById("modalBreathDone").addEventListener("click", closeModal);

    var circle = document.getElementById("breathingCircle");
    var instr = document.getElementById("breathingInstruction");
    var phases = [
      { label: "Inhala · 4s", text: "Inhala suavemente por la nariz...", scale: "scale(1.16)", duration: 4000 },
      { label: "Sostén · 4s", text: "Sostén el aire con calma...", scale: "scale(1.16)", duration: 4000 },
      { label: "Exhala · 6s", text: "Exhala lento soltando los hombros...", scale: "scale(0.92)", duration: 6000 }
    ];
    var step = 0;

    function runPhase() {
      if (!document.getElementById("breathingCircle")) return;
      var p = phases[step];
      circle.textContent = p.label;
      circle.style.transform = p.scale;
      instr.textContent = p.text;
      step = (step + 1) % phases.length;
    }

    runPhase();
    breathingTimerId = setInterval(runPhase, 4500);
  }

  function openDrawer() {
    var bd = document.getElementById("mobileDrawerBackdrop");
    bd.classList.remove("hidden");
    bd.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    var bd = document.getElementById("mobileDrawerBackdrop");
    bd.classList.add("hidden");
    bd.setAttribute("aria-hidden", "true");
  }

  /* ========================================================================
     Barra de Presentación del Prototipo y Chrome de la App
     ======================================================================== */

  function renderChrome() {
    document.getElementById("headerLogo").innerHTML = ILLU.logo(42);
    document.getElementById("footerLogo").innerHTML = ILLU.logo(28);

    // Vista Escritorio vs Celular
    document.body.classList.toggle("preview-mobile", state.viewMode === "mobile");
    document.getElementById("btnViewDesktop").classList.toggle("is-active", state.viewMode === "desktop");
    document.getElementById("btnViewMobile").classList.toggle("is-active", state.viewMode === "mobile");

    // Barra de prototipo colapsable
    var bar = document.getElementById("prototypeBar");
    var restore = document.getElementById("btnShowProtoBar");
    bar.classList.toggle("hidden", state.protoBarHidden);
    restore.classList.toggle("hidden", !state.protoBarHidden);

    var idx = getScreenIndex(state.currentScreen);
    var currentMeta = DATA.screens[idx];
    document.getElementById("protoCurrentTitle").textContent = currentMeta.number + ". " + currentMeta.title;
    document.getElementById("btnPrevScreen").disabled = idx === 0;
    document.getElementById("btnNextScreen").disabled = idx === DATA.screens.length - 1;

    // Tira de las 10 pantallas
    var stripHtml = DATA.screens
      .map(function (s) {
        var active = s.id === state.currentScreen ? " is-active" : "";
        return (
          '<button type="button" class="proto-pill' +
          active +
          '" data-proto-screen="' +
          s.id +
          '">' +
          s.number +
          ". " +
          escapeHtml(s.short) +
          "</button>"
        );
      })
      .join("");
    document.getElementById("protoScreenStrip").innerHTML = stripHtml;

    // Botón de autenticación en header
    var authBtn = document.getElementById("btnHeaderAuth");
    if (state.user.loggedIn) {
      authBtn.textContent = "Hola, " + state.user.name;
    } else {
      authBtn.textContent = "Iniciar sesión";
    }

    // Activos en nav desktop y mobile bottom nav
    document.querySelectorAll(".nav-link, .bottom-nav-item").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-nav") === state.currentScreen);
    });

    // Links del drawer móvil
    var drawerHtml = DATA.screens
      .map(function (s) {
        var active = s.id === state.currentScreen ? " is-active" : "";
        return (
          '<button type="button" class="drawer-link' +
          active +
          '" data-drawer-nav="' +
          s.id +
          '">' +
          s.number +
          ". " +
          escapeHtml(s.title) +
          "</button>"
        );
      })
      .join("");
    document.getElementById("drawerMenuLinks").innerHTML = drawerHtml;
  }

  /* ========================================================================
     1. Pantalla: Inicio
     ======================================================================== */

  function renderInicio() {
    return (
      '<div class="stack-lg screen-enter">' +
        '<section class="hero-card">' +
          '<div>' +
            '<span class="eyebrow">💜 Espacio cálido y confidencial</span>' +
            '<h1 class="hero-title">Tu bienestar emocional, <span>acompañado a tu ritmo</span></h1>' +
            '<p class="hero-desc">' +
              'LUMENA es una plataforma cercana de orientación y atención psicológica donde puedes dar el primer paso con tranquilidad, elegir a tu profesional y llevar un seguimiento respetuoso de tu proceso.' +
            '</p>' +
            '<div class="row-wrap">' +
              '<button type="button" class="btn btn-primary" data-nav="servicios">Conocer los servicios</button>' +
              '<button type="button" class="btn btn-outline" data-nav="registro">' +
                (state.user.loggedIn ? "Mi cuenta (" + escapeHtml(state.user.name) + ")" : "Comenzar / Crear cuenta") +
              '</button>' +
            '</div>' +
            '<div class="trust-pills">' +
              '<span class="trust-pill">🔒 100% Confidencial</span>' +
              '<span class="trust-pill">💬 Lenguaje cercano</span>' +
              '<span class="trust-pill">💻 Virtual y presencial</span>' +
            '</div>' +
          '</div>' +
          '<div class="hero-illu-wrap">' +
            '<div class="hero-illu-box">' + ILLU.heroHugHeart() + '</div>' +
          '</div>' +
        '</section>' +

        '<section>' +
          '<h2 class="section-title">¿Qué necesitas hoy?</h2>' +
          '<div class="grid-4">' +
            '<button type="button" class="quick-tile" data-nav="evaluacion">' +
              '<div class="quick-tile-icon">📝</div>' +
              '<strong>Evaluación inicial</strong>' +
              '<span>Cuéntanos brevemente qué buscas</span>' +
            '</button>' +
            '<button type="button" class="quick-tile" data-nav="reserva">' +
              '<div class="quick-tile-icon">📅</div>' +
              '<strong>Agendar cita</strong>' +
              '<span>Elige modalidad, día y hora</span>' +
            '</button>' +
            '<button type="button" class="quick-tile" data-nav="talleres">' +
              '<div class="quick-tile-icon">🪷</div>' +
              '<strong>Talleres y grupos</strong>' +
              '<span>Espacios moderados en comunidad</span>' +
            '</button>' +
            '<button type="button" class="quick-tile" data-nav="ayuda">' +
              '<div class="quick-tile-icon">💬</div>' +
              '<strong>Ayuda y orientación</strong>' +
              '<span>Dudas frecuentes y líneas urgentes</span>' +
            '</button>' +
          '</div>' +
        '</section>' +

        '<section>' +
          '<h2 class="section-title">Tu recorrido en LUMENA, paso a paso</h2>' +
          '<div class="grid-4">' +
            '<div class="card step-card">' +
              '<span class="step-num">1</span>' +
              '<h3>Acceso seguro</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:14px;">Crea tu cuenta cuidando tu privacidad desde el inicio.</p>' +
            '</div>' +
            '<div class="card step-card">' +
              '<span class="step-num">2</span>' +
              '<h3>Admisión cercana</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:14px;">Selecciona tu motivo general para orientar mejor tu encuentro.</p>' +
            '</div>' +
            '<div class="card step-card">' +
              '<span class="step-num">3</span>' +
              '<h3>Elige y reserva</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:14px;">Revisa perfiles de psicólogos verificados y agenda a tu ritmo.</p>' +
            '</div>' +
            '<div class="card step-card">' +
              '<span class="step-num">4</span>' +
              '<h3>Plan y seguimiento</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:14px;">Visualiza objetivos acordados, actividades y talleres grupales.</p>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div class="clinical-notice">' +
          '<span class="clinical-notice-icon" aria-hidden="true">🛡️</span>' +
          '<div>' +
            '<strong>Compromiso ético de LUMENA:</strong> Acompañamos tu bienestar con profesionales calificados. ' +
            'La plataforma <strong>no realiza diagnósticos automáticos</strong> ni reemplaza la evaluación presencial o virtual de un especialista.' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     2. Pantalla: Registro e inicio de sesión
     ======================================================================== */

  function renderRegistro() {
    if (state.user.loggedIn) {
      return (
        '<div class="stack-lg screen-enter">' +
          '<div class="page-header">' +
            '<div>' +
              '<span class="eyebrow eyebrow-mint">✓ Sesión iniciada de forma confidencial</span>' +
              '<h1 class="page-title">Bienvenida/o, ' + escapeHtml(state.user.name) + '</h1>' +
              '<p class="page-subtitle">Tu espacio está activo y protegido bajo nuestro aviso de privacidad.</p>' +
            '</div>' +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="card stack-md">' +
              '<div class="row-wrap">' +
                '<div class="pro-avatar">' + ILLU.avatar("valeria") + '</div>' +
                '<div>' +
                  '<h2 style="margin:0;font-size:19px;">' + escapeHtml(state.user.fullName) + '</h2>' +
                  '<p style="margin:2px 0 0;color:var(--text-secondary);">' + escapeHtml(state.user.email) + '</p>' +
                '</div>' +
              '</div>' +
              '<div class="card-mint" style="font-size:13.5px;">' +
                '<strong>Privacidad aceptada:</strong> Tu cuenta resguarda tus registros y solo los comparte con el profesional que elijas.' +
              '</div>' +
              '<div class="row-wrap">' +
                '<button type="button" class="btn btn-primary" data-nav="evaluacion">Ir a Evaluación inicial →</button>' +
                '<button type="button" class="btn btn-outline" data-nav="plan">Ver Mi plan</button>' +
              '</div>' +
              '<div>' +
                '<button type="button" class="link-btn" id="btnLogoutDemo">Cerrar sesión y probar registro nuevo</button>' +
              '</div>' +
            '</div>' +
            '<div class="card-soft stack-md" style="align-items:center;text-align:center;justify-content:center;">' +
              '<div style="width:180px;">' + ILLU.meditationCalm() + '</div>' +
              '<h3>¿Es tu primera vez aquí?</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:14px;">Te invitamos a completar la evaluación inicial para conocer tus preferencias antes de elegir profesional.</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    var isReg = state.authTab === "register";
    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">🔐 Paso 2 · Acceso confidencial</span>' +
            '<h1 class="page-title">Registro e inicio de sesión</h1>' +
            '<p class="page-subtitle">Crea tu cuenta en pocos segundos para guardar tus citas, tu plan y tu seguimiento de forma privada.</p>' +
          '</div>' +
        '</div>' +

        '<div class="auth-shell">' +
          '<aside class="auth-aside">' +
            '<div class="stack-md">' +
              '<div style="width:190px;margin:0 auto;">' + ILLU.meditationCalm() + '</div>' +
              '<h2 style="font-size:21px;text-align:center;">Un espacio diseñado para cuidarte</h2>' +
              '<ul class="feature-list">' +
                '<li><span>💜</span><span>Puedes usar tu nombre o el apodo con el que te sientas más cómoda/o.</span></li>' +
                '<li><span>🔒</span><span>Tus datos y formularios están protegidos bajo confidencialidad.</span></li>' +
                '<li><span>🩺</span><span>Atención humana real, sin diagnósticos automatizados.</span></li>' +
              '</ul>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btnReadPrivacyAside">Leer aviso de privacidad completo</button>' +
          '</aside>' +

          '<div class="card stack-md">' +
            '<div class="row-between">' +
              '<div class="segmented" role="tablist">' +
                '<button type="button" class="segmented-btn' + (isReg ? " is-active" : "") + '" id="tabAuthRegister">Crear cuenta</button>' +
                '<button type="button" class="segmented-btn' + (!isReg ? " is-active" : "") + '" id="tabAuthLogin">Iniciar sesión</button>' +
              '</div>' +
              '<button type="button" class="link-btn" id="btnQuickDemoUser" style="font-size:13px;">Entrar como Valeria (Demo)</button>' +
            '</div>' +

            '<div id="authErrorBox" class="form-error hidden"></div>' +

            '<form id="authForm" class="stack-md" novalidate>' +
              (isReg
                ? '<div class="field">' +
                    '<label class="field-label" for="authName">¿Cómo te gustaría que te llamemos?</label>' +
                    '<input id="authName" class="input-control" type="text" placeholder="Ej. Valeria o Vale" value="" required />' +
                  '</div>'
                : "") +
              '<div class="field">' +
                '<label class="field-label" for="authEmail">Correo electrónico</label>' +
                '<input id="authEmail" class="input-control" type="email" placeholder="nombre@correo.com" value="' + (isReg ? "" : "valeria@correo.com") + '" required />' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="authPass">Contraseña</label>' +
                '<div class="input-wrap">' +
                  '<input id="authPass" class="input-control" type="password" placeholder="Mínimo 6 caracteres" value="' + (isReg ? "" : "lumena2026") + '" required />' +
                  '<button type="button" class="input-toggle-btn" id="btnTogglePass" aria-label="Mostrar u ocultar contraseña">👁️</button>' +
                '</div>' +
              '</div>' +
              '<label class="checkbox-card">' +
                '<input type="checkbox" id="authPrivacyCheck" ' + (isReg ? "" : "checked") + ' />' +
                '<span>Acepto las <button type="button" class="link-btn" id="btnOpenPrivacyInline">Políticas de Privacidad y Confidencialidad</button> de LUMENA y comprendo que la plataforma no realiza diagnósticos automáticos.</span>' +
              '</label>' +
              '<button type="submit" class="btn btn-primary btn-block">' +
                (isReg ? "Crear mi cuenta confidencial" : "Ingresar a mi espacio") +
              '</button>' +
            '</form>' +

            (!isReg
              ? '<div style="text-align:center;">' +
                  '<button type="button" class="link-btn" id="btnForgotPass" style="font-size:13.5px;">¿Olvidaste tu contraseña?</button>' +
                '</div>'
              : "") +

            '<div class="divider-text">o continúa rápidamente</div>' +
            '<div class="grid-2">' +
              '<button type="button" class="btn btn-outline btn-sm" id="btnSocialGoogle">Continuar con Google</button>' +
              '<button type="button" class="btn btn-outline btn-sm" id="btnSocialApple">Continuar con Apple</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     3. Pantalla: Evaluación inicial
     ======================================================================== */

  function renderEvaluacion() {
    var reasonsHtml = DATA.consultationReasons
      .map(function (r) {
        var sel = state.intake.reasons.indexOf(r.id) !== -1 ? " is-selected" : "";
        return (
          '<button type="button" class="choice-card' + sel + '" data-intake-reason="' + r.id + '">' +
            '<span class="choice-emoji" aria-hidden="true">' + r.emoji + '</span>' +
            '<div>' +
              '<strong>' + escapeHtml(r.title) + '</strong>' +
              '<span>' + escapeHtml(r.desc) + '</span>' +
            '</div>' +
          '</button>'
        );
      })
      .join("");

    var durations = ["Últimos días", "Algunas semanas", "Varios meses", "Solo quiero explorar"];
    var durationsHtml = durations
      .map(function (d) {
        var sel = state.intake.duration === d ? " is-selected" : "";
        return '<button type="button" class="pill-select' + sel + '" data-intake-duration="' + escapeHtml(d) + '">' + escapeHtml(d) + '</button>';
      })
      .join("");

    var modalities = ["Virtual", "Presencial", "Indiferente"];
    var modHtml = modalities
      .map(function (m) {
        var sel = state.intake.modality === m ? " is-selected" : "";
        return '<button type="button" class="pill-select' + sel + '" data-intake-modality="' + escapeHtml(m) + '">' + escapeHtml(m) + '</button>';
      })
      .join("");

    var styles = ["Escucha y contención", "Herramientas prácticas", "Exploración personal", "Que me orienten"];
    var stylesHtml = styles
      .map(function (st) {
        var sel = state.intake.style === st ? " is-selected" : "";
        return '<button type="button" class="pill-select' + sel + '" data-intake-style="' + escapeHtml(st) + '">' + escapeHtml(st) + '</button>';
      })
      .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">🌿 Paso 3 · Admisión sin etiquetas</span>' +
            '<h1 class="page-title">Evaluación inicial</h1>' +
            '<p class="page-subtitle">Estas preguntas breves ayudan a orientar tu acompañamiento. Responde con total calma y solo lo que desees compartir.</p>' +
          '</div>' +
          (state.intake.completed ? '<span class="badge badge-mint">✓ Formulario guardado</span>' : "") +
        '</div>' +

        '<div class="clinical-notice">' +
          '<span class="clinical-notice-icon" aria-hidden="true">ℹ️</span>' +
          '<div>' +
            '<strong>Aclaración importante:</strong> Este formulario de admisión sirve únicamente para conocer tu motivo general de consulta y preferencias. ' +
            '<strong>No genera diagnósticos automáticos</strong> ni reemplaza la evaluación de un profesional.' +
          '</div>' +
        '</div>' +

        '<div class="card stack-lg">' +
          '<div>' +
            '<h2 class="section-title">1. ¿Qué te motiva a buscar acompañamiento hoy?</h2>' +
            '<p class="field-hint" style="margin:-6px 0 12px;">Puedes elegir una o varias opciones generales.</p>' +
            '<div class="choice-grid">' + reasonsHtml + '</div>' +
          '</div>' +

          '<div class="grid-2">' +
            '<div class="stack-sm">' +
              '<h3 style="font-size:16px;">2. ¿Desde cuándo sientes esta inquietud?</h3>' +
              '<div class="pill-select-group">' + durationsHtml + '</div>' +
            '</div>' +
            '<div class="stack-sm">' +
              '<h3 style="font-size:16px;">3. Modalidad y estilo preferido</h3>' +
              '<div class="pill-select-group" style="margin-bottom:8px;">' + modHtml + '</div>' +
              '<div class="pill-select-group">' + stylesHtml + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="field">' +
            '<label class="field-label" for="intakeNotes">4. Si deseas, cuéntanos brevemente algo más sobre tu momento actual (opcional y confidencial)</label>' +
            '<textarea id="intakeNotes" class="textarea-control" placeholder="Ej. Me gustaría ordenar mis horarios y manejar mejor la tensión de la semana...">' + escapeHtml(state.intake.notes) + '</textarea>' +
          '</div>' +

          '<div class="card-soft stack-sm">' +
            '<strong style="font-size:14.5px;">Verificación de seguridad emocional</strong>' +
            '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">¿Sientes que atraviesas una crisis o riesgo inmediato en este momento?</p>' +
            '<div class="row-wrap">' +
              '<button type="button" class="pill-select' + (!state.intake.urgentFlag ? " is-selected" : "") + '" id="btnIntakeNoUrgent">No, busco acompañamiento programado</button>' +
              '<button type="button" class="pill-select' + (state.intake.urgentFlag ? " is-selected" : "") + '" id="btnIntakeYesUrgent">Sí, necesito orientación urgente ahora</button>' +
            '</div>' +
            (state.intake.urgentFlag
              ? '<div class="card-urgent" style="margin-top:8px;">' +
                  '<strong>Estamos aquí para orientarte de inmediato</strong>' +
                  '<p style="margin:6px 0 12px;font-size:13.5px;">LUMENA no es un servicio de emergencias 24/7. Si estás en riesgo inmediato, revisa nuestras líneas gratuitas de atención urgente.</p>' +
                  '<button type="button" class="btn btn-urgent btn-sm" data-nav="ayuda">Ver líneas de ayuda urgente ahora</button>' +
                '</div>'
              : "") +
          '</div>' +

          '<div class="row-between">' +
            '<button type="button" class="btn btn-outline" data-nav="servicios">Saltar e ir a servicios</button>' +
            '<button type="button" class="btn btn-primary" id="btnSaveIntake">Guardar evaluación y ver profesionales →</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     4. Pantalla: Servicios y profesionales
     ======================================================================== */

  function renderServicios() {
    var modalitiesHtml = DATA.modalities
      .map(function (m) {
        return (
          '<article class="card modality-card">' +
            '<div>' +
              '<div class="row-between" style="margin-bottom:8px;">' +
                '<span class="badge badge-purple">' + escapeHtml(m.badge) + '</span>' +
                '<span style="font-weight:800;color:var(--brand-primary);">' + escapeHtml(m.price) + '</span>' +
              '</div>' +
              '<h3 style="font-size:17.5px;">' + escapeHtml(m.name) + '</h3>' +
              '<p style="margin:0 0 10px;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(m.desc) + '</p>' +
            '</div>' +
            '<div class="stack-sm">' +
              '<span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">⏱ ' + escapeHtml(m.duration) + ' · ' + escapeHtml(m.format) + '</span>' +
              '<button type="button" class="btn btn-secondary btn-sm btn-block" data-book-modality="' + escapeHtml(m.name) + '">Agendar esta modalidad</button>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    var filteredPros = DATA.professionals.filter(function (pro) {
      var modOk = state.serviceFilters.modality === "Todas" || pro.modalities.indexOf(state.serviceFilters.modality) !== -1;
      var areaOk = state.serviceFilters.area === "todas" || pro.areas.indexOf(state.serviceFilters.area) !== -1;
      var q = state.serviceFilters.query.trim().toLowerCase();
      var qOk =
        !q ||
        pro.name.toLowerCase().indexOf(q) !== -1 ||
        pro.approach.toLowerCase().indexOf(q) !== -1 ||
        pro.bio.toLowerCase().indexOf(q) !== -1;
      return modOk && areaOk && qOk;
    });

    var prosHtml = filteredPros.length
      ? filteredPros
          .map(function (pro) {
            var matchesIntake =
              state.intake.completed &&
              pro.areas.some(function (a) {
                return state.intake.reasons.indexOf(a) !== -1;
              });

            return (
              '<article class="card pro-card">' +
                '<div class="pro-top">' +
                  '<div class="pro-avatar">' + ILLU.avatar(pro.avatarKey) + '</div>' +
                  '<div style="flex:1;">' +
                    '<div class="row-between">' +
                      '<h3 style="margin:0;font-size:17.5px;">' + escapeHtml(pro.name) + '</h3>' +
                      (matchesIntake ? '<span class="badge badge-mint">Afín a tu consulta</span>' : "") +
                    '</div>' +
                    '<p style="margin:2px 0 4px;font-size:13.5px;color:var(--brand-primary);font-weight:700;">' +
                      escapeHtml(pro.role) + ' · ' + escapeHtml(pro.license) +
                    '</p>' +
                    '<span style="font-size:12.5px;color:var(--text-muted);">Enfoque: ' + escapeHtml(pro.approach) + '</span>' +
                  '</div>' +
                '</div>' +
                '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(pro.bio) + '</p>' +
                '<div class="row-wrap">' +
                  pro.modalities
                    .map(function (md) {
                      return '<span class="badge badge-purple">' + escapeHtml(md) + '</span>';
                    })
                    .join("") +
                  '<span class="slot-chip">Próxima: ' + escapeHtml(pro.nextSlot) + '</span>' +
                '</div>' +
                '<div class="row-wrap">' +
                  '<button type="button" class="btn btn-outline btn-sm" data-pro-detail="' + pro.id + '">Ver perfil y horarios</button>' +
                  '<button type="button" class="btn btn-primary btn-sm" data-pro-book="' + pro.id + '">Reservar cita →</button>' +
                '</div>' +
              '</article>'
            );
          })
          .join("")
      : '<div class="card-soft" style="grid-column:1/-1;text-align:center;">' +
          '<p style="margin:0 0 10px;">No encontramos profesionales con esa combinación exacta de filtros.</p>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btnResetProFilters">Ver todo el equipo</button>' +
        '</div>';

    var areaOptions = '<option value="todas">Todos los motivos</option>' +
      DATA.consultationReasons
        .map(function (r) {
          var sel = state.serviceFilters.area === r.id ? " selected" : "";
          return '<option value="' + r.id + '"' + sel + '>' + escapeHtml(r.title) + '</option>';
        })
        .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">🪷 Paso 4 · Modalidades y equipo</span>' +
            '<h1 class="page-title">Servicios y profesionales</h1>' +
            '<p class="page-subtitle">Conoce nuestras modalidades de atención y elige al profesional con quien sientas mayor afinidad.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" data-nav="membresias">Ver membresías y tarifas</button>' +
        '</div>' +

        '<section>' +
          '<h2 class="section-title">Modalidades de acompañamiento</h2>' +
          '<div class="grid-4">' + modalitiesHtml + '</div>' +
        '</section>' +

        '<section class="stack-md">' +
          '<div class="row-between">' +
            '<h2 class="section-title" style="margin:0;">Equipo profesional disponible</h2>' +
            (state.intake.completed
              ? '<span class="badge badge-mint">Mostrando afinidad con tu evaluación inicial</span>'
              : "") +
          '</div>' +

          '<div class="card" style="padding:16px;">' +
            '<div class="grid-3">' +
              '<div class="field">' +
                '<label class="field-label" for="filterModality">Modalidad</label>' +
                '<select id="filterModality" class="select-control">' +
                  '<option value="Todas"' + (state.serviceFilters.modality === "Todas" ? " selected" : "") + '>Virtual y Presencial</option>' +
                  '<option value="Virtual"' + (state.serviceFilters.modality === "Virtual" ? " selected" : "") + '>Solo Virtual</option>' +
                  '<option value="Presencial"' + (state.serviceFilters.modality === "Presencial" ? " selected" : "") + '>Solo Presencial</option>' +
                '</select>' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="filterArea">Motivo de consulta</label>' +
                '<select id="filterArea" class="select-control">' + areaOptions + '</select>' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="filterQuery">Buscar por nombre o enfoque</label>' +
                '<input id="filterQuery" class="input-control" type="search" placeholder="Ej. García, humanista..." value="' + escapeHtml(state.serviceFilters.query) + '" />' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="grid-2">' + prosHtml + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  /* ========================================================================
     5. Pantalla: Reserva de cita
     ======================================================================== */

  function getOccupiedSlotsFor(pro, dateId, excludeAptId) {
    var taken = pro.occupiedTimes.slice();
    state.appointments.forEach(function (apt) {
      if (apt.id !== excludeAptId && apt.proId === pro.id && apt.dateId === dateId && taken.indexOf(apt.time) === -1) {
        taken.push(apt.time);
      }
    });
    return taken;
  }

  function renderReserva() {
    var draft = state.bookingDraft;
    var selectedPro = getPro(draft.proId);

    // Garantizar formato válido para el profesional y horario disponible
    if (selectedPro.modalities.indexOf(draft.format) === -1) {
      draft.format = selectedPro.modalities[0];
    }
    var occupiedSlots = getOccupiedSlotsFor(selectedPro, draft.dateId, draft.reschedulingId);
    if (occupiedSlots.indexOf(draft.time) !== -1) {
      for (var sIdx = 0; sIdx < DATA.timeSlots.length; sIdx++) {
        if (occupiedSlots.indexOf(DATA.timeSlots[sIdx]) === -1) {
          draft.time = DATA.timeSlots[sIdx];
          break;
        }
      }
    }

    var proCardsHtml = DATA.professionals
      .map(function (p) {
        var sel = p.id === draft.proId ? " is-selected" : "";
        return (
          '<button type="button" class="pro-mini-card' + sel + '" data-book-pro="' + p.id + '">' +
            '<div class="pro-avatar pro-avatar-sm">' + ILLU.avatar(p.avatarKey) + '</div>' +
            '<strong>' + escapeHtml(p.name.replace("Dra. ", "Dra. ").replace("Dr. ", "Dr. ")) + '</strong>' +
            '<span>' + escapeHtml(p.modalities.join(" / ")) + '</span>' +
          '</button>'
        );
      })
      .join("");

    var datesHtml = DATA.bookingDates
      .map(function (d) {
        var sel = d.id === draft.dateId ? " is-selected" : "";
        return (
          '<button type="button" class="date-pill' + sel + '" data-book-date="' + d.id + '">' +
            '<span>' + escapeHtml(d.day) + '</span>' +
            '<strong>' + escapeHtml(d.num) + '</strong>' +
          '</button>'
        );
      })
      .join("");

    var timesHtml = DATA.timeSlots
      .map(function (t) {
        var isOccupied = occupiedSlots.indexOf(t) !== -1;
        var sel = !isOccupied && draft.time === t ? " is-selected" : "";
        return (
          '<button type="button" class="time-pill' + sel + '" data-book-time="' + escapeHtml(t) + '"' + (isOccupied ? " disabled" : "") + '>' +
            escapeHtml(t) + (isOccupied ? " (Ocupado)" : "") +
          '</button>'
        );
      })
      .join("");

    var selectedDateObj = DATA.bookingDates.filter(function (d) {
      return d.id === draft.dateId;
    })[0] || DATA.bookingDates[0];

    var modalityOptions = DATA.modalities
      .map(function (m) {
        var sel = draft.modalityName === m.name ? " selected" : "";
        return '<option value="' + escapeHtml(m.name) + '"' + sel + '>' + escapeHtml(m.name) + ' (' + escapeHtml(m.duration) + ')</option>';
      })
      .join("");

    var appointmentsHtml = state.appointments.length
      ? state.appointments
          .map(function (apt) {
            var p = getPro(apt.proId);
            return (
              '<div class="card-soft stack-sm" style="padding:15px;">' +
                '<div class="row-between">' +
                  '<span class="badge badge-mint">✓ ' + escapeHtml(apt.status) + '</span>' +
                  '<span class="badge badge-purple">' + escapeHtml(apt.format) + '</span>' +
                '</div>' +
                '<div>' +
                  '<strong>' + escapeHtml(apt.modalityName) + '</strong>' +
                  '<p style="margin:3px 0 0;font-size:13.5px;color:var(--text-secondary);">' +
                    escapeHtml(p.name) + ' · ' + escapeHtml(apt.dateLabel) + ' a las ' + escapeHtml(apt.time) +
                  '</p>' +
                '</div>' +
                '<div class="row-wrap">' +
                  '<button type="button" class="btn btn-outline btn-sm" data-reschedule-apt="' + apt.id + '">Reprogramar</button>' +
                  '<button type="button" class="link-btn" data-cancel-apt="' + apt.id + '" style="font-size:13px;color:#b42318;">Cancelar cita</button>' +
                '</div>' +
              '</div>'
            );
          })
          .join("")
      : '<p style="margin:0;color:var(--text-muted);font-size:14px;">Aún no tienes citas activas programadas.</p>';

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">📅 Paso 5 · Agenda flexible</span>' +
            '<h1 class="page-title">' + (draft.reschedulingId ? "Reprogramar tu cita" : "Reserva de cita") + '</h1>' +
            '<p class="page-subtitle">Selecciona modalidad, profesional, fecha y horario con disponibilidad en tiempo real.</p>' +
          '</div>' +
        '</div>' +

        '<div class="booking-layout">' +
          '<div class="card stack-md">' +
            '<div class="field">' +
              '<label class="field-label" for="bookModalitySelect">1. Servicio</label>' +
              '<select id="bookModalitySelect" class="select-control">' + modalityOptions + '</select>' +
            '</div>' +

            '<div class="field">' +
              '<span class="field-label">2. Modalidad de atención</span>' +
              '<div class="segmented">' +
                '<button type="button" class="segmented-btn' + (draft.format === "Virtual" ? " is-active" : "") + '" data-book-format="Virtual">💻 Virtual</button>' +
                '<button type="button" class="segmented-btn' + (draft.format === "Presencial" ? " is-active" : "") + '" data-book-format="Presencial"' +
                  (selectedPro.modalities.indexOf("Presencial") === -1 ? " disabled title='Este profesional solo atiende en modalidad virtual'" : "") +
                '>🏡 Presencial</button>' +
              '</div>' +
              (draft.format === "Presencial"
                ? '<span class="field-hint">Sede LUMENA Miraflores · Calle Las Acacias 245 (espacios privados y silenciosos).</span>'
                : '<span class="field-hint">Recibirás un enlace de videollamada cifrado 15 minutos antes de tu sesión.</span>') +
            '</div>' +

            '<div class="field">' +
              '<span class="field-label">3. Elige a tu profesional</span>' +
              '<div class="pro-mini-grid">' + proCardsHtml + '</div>' +
            '</div>' +

            '<div class="field">' +
              '<span class="field-label">4. Selecciona una fecha</span>' +
              '<div class="date-strip">' + datesHtml + '</div>' +
            '</div>' +

            '<div class="field">' +
              '<span class="field-label">5. Horarios disponibles</span>' +
              '<div class="time-grid">' + timesHtml + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="stack-md">' +
            '<div class="card stack-md">' +
              '<h2 class="section-title" style="margin:0;">Resumen de tu cita</h2>' +
              '<div class="stack-sm" style="font-size:14px;">' +
                '<div class="row-between"><span style="color:var(--text-muted);">Servicio</span><strong>' + escapeHtml(draft.modalityName) + '</strong></div>' +
                '<div class="row-between"><span style="color:var(--text-muted);">Modalidad</span><strong>' + escapeHtml(draft.format) + '</strong></div>' +
                '<div class="row-between"><span style="color:var(--text-muted);">Profesional</span><strong>' + escapeHtml(selectedPro.name) + '</strong></div>' +
                '<div class="row-between"><span style="color:var(--text-muted);">Fecha y hora</span><strong>' + escapeHtml(selectedDateObj.label) + ' · ' + escapeHtml(draft.time) + '</strong></div>' +
                '<div class="row-between"><span style="color:var(--text-muted);">Cobertura</span><strong style="color:var(--mint-accent);">' +
                  (state.selectedMembership === "esencia" ? "Pago individual (S/ 110)" : "Incluida en tu membresía") +
                '</strong></div>' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="bookReminderSelect">Recordatorio previo</label>' +
                '<select id="bookReminderSelect" class="select-control">' +
                  '<option value="Correo y WhatsApp"' + (draft.reminderChannel === "Correo y WhatsApp" ? " selected" : "") + '>Correo electrónico y WhatsApp (24 h antes)</option>' +
                  '<option value="Solo correo"' + (draft.reminderChannel === "Solo correo" ? " selected" : "") + '>Solo correo electrónico</option>' +
                  '<option value="Sin recordatorios"' + (draft.reminderChannel === "Sin recordatorios" ? " selected" : "") + '>Sin recordatorios automáticos</option>' +
                '</select>' +
              '</div>' +
              '<button type="button" class="btn btn-primary btn-block" id="btnConfirmBooking">' +
                (draft.reschedulingId ? "Guardar nueva fecha y hora" : "Confirmar cita") +
              '</button>' +
              (draft.reschedulingId
                ? '<button type="button" class="btn btn-outline btn-sm btn-block" id="btnCancelReschedule">Cancelar reprogramación</button>'
                : "") +
              '<p style="margin:0;font-size:12.5px;color:var(--text-muted);text-align:center;">Puedes reprogramar sin recargo hasta 24 h antes (o 12 h con Plan Acompaña).</p>' +
            '</div>' +

            '<div class="card stack-md">' +
              '<h3 style="margin:0;font-size:17px;">Mis citas programadas</h3>' +
              appointmentsHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     6. Pantalla: Mi plan de bienestar
     ======================================================================== */

  function renderPlan() {
    var doneCount = state.planActivities.filter(function (a) {
      return a.done;
    }).length;
    var progressPct = Math.min(100, 40 + doneCount * 15);
    var nextApt = state.appointments[0];
    var nextPro = nextApt ? getPro(nextApt.proId) : getPro("garcia");

    var goalsHtml = state.planGoals
      .map(function (g) {
        return (
          '<div class="goal-item stack-sm">' +
            '<div class="row-between">' +
              '<strong>' + escapeHtml(g.title) + '</strong>' +
              '<span class="badge badge-purple">' + g.progress + '%</span>' +
            '</div>' +
            '<span style="font-size:12.5px;color:var(--text-muted);">Acordado con ' + escapeHtml(g.agreedWith) + '</span>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + g.progress + '%;"></div></div>' +
            '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">“' + escapeHtml(g.note) + '”</p>' +
          '</div>'
        );
      })
      .join("");

    var actsHtml = state.planActivities
      .map(function (a) {
        var actionBtn =
          a.actionType === "breathing"
            ? '<button type="button" class="btn btn-secondary btn-sm" id="btnPlanBreath">Guiar 5 min</button>'
            : a.actionType === "seguimiento"
            ? '<button type="button" class="btn btn-secondary btn-sm" data-nav="seguimiento">Ir a registro</button>'
            : '<button type="button" class="btn btn-secondary btn-sm" id="btnPlanResource">Leer guía</button>';

        return (
          '<div class="activity-item' + (a.done ? " is-done" : "") + '">' +
            '<label style="display:flex;align-items:flex-start;gap:11px;cursor:pointer;flex:1;">' +
              '<input type="checkbox" data-toggle-activity="' + a.id + '" ' + (a.done ? "checked" : "") + ' style="width:19px;height:19px;margin-top:2px;accent-color:var(--mint-accent);" />' +
              '<div>' +
                '<strong style="display:block;font-size:14.5px;' + (a.done ? "text-decoration:line-through;color:var(--text-muted);" : "") + '">' + escapeHtml(a.title) + '</strong>' +
                '<span style="font-size:12.5px;color:var(--text-muted);">' + escapeHtml(a.freq) + '</span>' +
              '</div>' +
            '</label>' +
            actionBtn +
          '</div>'
        );
      })
      .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">💜 Paso 6 · Acompañamiento continuo</span>' +
            '<h1 class="page-title">Mi plan de bienestar</h1>' +
            '<p class="page-subtitle">Hola, ' + escapeHtml(state.user.name) + '. Aquí encuentras tus próximas citas, objetivos acordados y actividades sugeridas junto a tu profesional.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-nav="seguimiento">Registrar cómo me siento hoy</button>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div class="card-soft stack-md">' +
            '<div class="row-between">' +
              '<div>' +
                '<span class="badge badge-mint">Tu proceso emocional</span>' +
                '<h2 style="margin:8px 0 2px;font-size:20px;">Semana 4 de acompañamiento</h2>' +
                '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Avanzas a tu propio ritmo; cada pequeño paso suma.</p>' +
              '</div>' +
              '<strong style="font-size:22px;color:var(--brand-primary);">' + progressPct + '%</strong>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + progressPct + '%;"></div></div>' +
            '<div class="card" style="padding:14px 16px;">' +
              '<span style="font-size:13.5px;color:var(--text-secondary);">✓ Evaluación inicial completada · ✓ Primera sesión realizada · ✓ ' + doneCount + ' actividad(es) practicada(s) esta semana</span>' +
            '</div>' +
          '</div>' +

          '<div class="card stack-md">' +
            '<div class="row-between">' +
              '<h2 style="margin:0;font-size:18px;">Próxima cita acordada</h2>' +
              '<span class="badge badge-purple">' + (nextApt ? escapeHtml(nextApt.format) : "Sin cita") + '</span>' +
            '</div>' +
            (nextApt
              ? '<div class="row-wrap">' +
                  '<div class="pro-avatar pro-avatar-sm">' + ILLU.avatar(nextPro.avatarKey) + '</div>' +
                  '<div>' +
                    '<strong style="display:block;font-size:16px;">' + escapeHtml(nextPro.name) + '</strong>' +
                    '<span style="font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(nextApt.modalityName) + ' · ' + escapeHtml(nextApt.dateLabel) + ' · ' + escapeHtml(nextApt.time) + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="row-wrap">' +
                  '<button type="button" class="btn btn-primary btn-sm" id="btnPrepareSession">Preparar mi sala / datos</button>' +
                  '<button type="button" class="btn btn-outline btn-sm" data-nav="reserva">Gestionar o reprogramar</button>' +
                '</div>'
              : '<p style="margin:0;color:var(--text-secondary);">Aún no tienes una próxima sesión agendada.</p>' +
                '<button type="button" class="btn btn-primary btn-sm" data-nav="reserva">Reservar nueva cita</button>') +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<section class="card stack-md">' +
            '<div>' +
              '<h2 class="section-title" style="margin-bottom:4px;">Objetivos acordados con tu profesional</h2>' +
              '<p style="margin:0;font-size:13px;color:var(--text-muted);">Definidos de mutuo acuerdo en tus sesiones, nunca por algoritmos automáticos.</p>' +
            '</div>' +
            goalsHtml +
          '</section>' +

          '<section class="card stack-md">' +
            '<div>' +
              '<h2 class="section-title" style="margin-bottom:4px;">Actividades sugeridas entre sesiones</h2>' +
              '<p style="margin:0;font-size:13px;color:var(--text-muted);">Prácticas suaves propuestas por tu profesional para tu día a día.</p>' +
            '</div>' +
            actsHtml +
          '</section>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     7. Pantalla: Seguimiento
     ======================================================================== */

  function buildWellnessChartSvg(checkins) {
    var items = checkins.slice(-6);
    var width = 520;
    var height = 165;
    var padX = 40;
    var padY = 24;
    var usableW = width - padX * 2;
    var usableH = height - padY * 2;

    var points = items.map(function (c, i) {
      var mood = getMood(c.moodId);
      var x = items.length === 1 ? width / 2 : padX + (i * usableW) / (items.length - 1);
      var y = padY + ((5 - mood.score) / 4) * usableH;
      return { x: x, y: y, label: c.dateLabel, emoji: mood.emoji, score: mood.score };
    });

    var poly = points
      .map(function (p) {
        return p.x.toFixed(1) + "," + p.y.toFixed(1);
      })
      .join(" ");

    var gridLines = [1, 2, 3, 4, 5]
      .map(function (lvl) {
        var gy = padY + ((5 - lvl) / 4) * usableH;
        return '<line x1="' + padX + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padX) + '" y2="' + gy.toFixed(1) + '" stroke="#EDE6FC" stroke-width="1"/>';
      })
      .join("");

    var dots = points
      .map(function (p) {
        return (
          '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="6" fill="#52359B" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 12).toFixed(1) + '" text-anchor="middle" font-size="14">' + p.emoji + '</text>' +
          '<text x="' + p.x.toFixed(1) + '" y="' + (height - 4) + '" text-anchor="middle" font-size="11.5" fill="#5C527A" font-weight="600">' + escapeHtml(p.label) + '</text>'
        );
      })
      .join("");

    return (
      '<svg viewBox="0 0 ' + width + ' ' + height + '" style="width:100%;max-width:540px;height:auto;display:block;" role="img" aria-label="Evolución de bienestar en tus últimos registros">' +
      gridLines +
      (points.length > 1 ? '<polyline fill="none" stroke="#7C5DC7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + poly + '"/>' : "") +
      dots +
      '</svg>'
    );
  }

  function renderSeguimiento() {
    var draft = state.checkinDraft;
    var moodBtnsHtml = DATA.moodOptions
      .map(function (m) {
        var sel = draft.moodId === m.id ? " is-selected" : "";
        return (
          '<button type="button" class="mood-btn' + sel + '" data-checkin-mood="' + m.id + '">' +
            '<span class="mood-emoji" aria-hidden="true">' + m.emoji + '</span>' +
            '<span>' + escapeHtml(m.label) + '</span>' +
          '</button>'
        );
      })
      .join("");

    var tagsHtml = DATA.quickTags
      .map(function (t) {
        var sel = draft.tags.indexOf(t) !== -1 ? " is-selected" : "";
        return '<button type="button" class="pill-select' + sel + '" data-checkin-tag="' + escapeHtml(t) + '">' + escapeHtml(t) + '</button>';
      })
      .join("");

    var historyHtml = state.checkins
      .slice()
      .reverse()
      .map(function (c) {
        var mood = getMood(c.moodId);
        return (
          '<div class="card-soft stack-sm" style="padding:14px 16px;">' +
            '<div class="row-between">' +
              '<strong>' + mood.emoji + " " + escapeHtml(mood.label) + ' · ' + escapeHtml(c.dateLabel) + '</strong>' +
              '<span style="font-size:12.5px;color:var(--text-muted);">Descanso: ' + c.sleep + '/5 · Calma: ' + c.calm + '/5</span>' +
            '</div>' +
            (c.tags.length
              ? '<div class="row-wrap">' +
                  c.tags
                    .map(function (tg) {
                      return '<span class="badge badge-purple">' + escapeHtml(tg) + '</span>';
                    })
                    .join("") +
                '</div>'
              : "") +
            (c.note ? '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">“' + escapeHtml(c.note) + '”</p>' : "") +
          '</div>'
        );
      })
      .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">🌱 Paso 7 · Registro personal</span>' +
            '<h1 class="page-title">Seguimiento de bienestar</h1>' +
            '<p class="page-subtitle">Un espacio breve para registrar cómo te sientes y configurar recordatorios amables que acompañen tu rutina.</p>' +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<section class="card stack-md">' +
            '<h2 class="section-title" style="margin:0;">Registro breve de hoy</h2>' +
            '<div class="field">' +
              '<span class="field-label">¿Cómo te has sentido hoy?</span>' +
              '<div class="mood-grid">' + moodBtnsHtml + '</div>' +
            '</div>' +

            '<div class="grid-2">' +
              '<div class="field">' +
                '<label class="field-label" for="sliderSleep">Calidad de descanso: <strong id="valSleep">' + draft.sleep + '/5</strong></label>' +
                '<input id="sliderSleep" class="range-slider" type="range" min="1" max="5" value="' + draft.sleep + '" />' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="sliderCalm">Sensación de calma: <strong id="valCalm">' + draft.calm + '/5</strong></label>' +
                '<input id="sliderCalm" class="range-slider" type="range" min="1" max="5" value="' + draft.calm + '" />' +
              '</div>' +
            '</div>' +

            '<div class="field">' +
              '<span class="field-label">¿Qué acompañó tu día?</span>' +
              '<div class="pill-select-group">' + tagsHtml + '</div>' +
            '</div>' +

            '<div class="field">' +
              '<label class="field-label" for="checkinNoteInput">Nota breve para ti (opcional)</label>' +
              '<textarea id="checkinNoteInput" class="textarea-control" placeholder="Escribe una frase sobre tu día o algo que quieras recordar en tu próxima sesión...">' + escapeHtml(draft.note) + '</textarea>' +
            '</div>' +

            '<button type="button" class="btn btn-primary btn-block" id="btnSaveCheckin">Guardar registro de bienestar</button>' +
            '<p style="margin:0;font-size:12.5px;color:var(--text-muted);">Este registro no emite puntajes clínicos ni diagnósticos automáticos; es una herramienta personal de autocuidado.</p>' +
          '</section>' +

          '<div class="stack-md">' +
            '<section class="card stack-md">' +
              '<h2 class="section-title" style="margin:0;">Tu evolución reciente</h2>' +
              '<div class="chart-box">' + buildWellnessChartSvg(state.checkins) + '</div>' +
              '<div class="stack-sm">' + historyHtml + '</div>' +
            '</section>' +

            '<section class="card stack-md">' +
              '<div class="row-between">' +
                '<h3 style="margin:0;font-size:17.5px;">Recordatorios de seguimiento</h3>' +
                '<span class="badge ' + (state.reminders.pausedAll ? "badge-peach" : "badge-mint") + '">' +
                  (state.reminders.pausedAll ? "En pausa" : "Activos") +
                '</span>' +
              '</div>' +

              '<div class="toggle-row">' +
                '<div>' +
                  '<strong style="display:block;font-size:14px;">Registro breve de bienestar</strong>' +
                  '<span style="font-size:12.5px;color:var(--text-muted);">Lunes, miércoles y viernes · ' + escapeHtml(state.reminders.checkinTime) + '</span>' +
                '</div>' +
                '<label class="switch"><input type="checkbox" id="remCheckinToggle"' + (state.reminders.checkinEnabled && !state.reminders.pausedAll ? " checked" : "") + ' /><span class="switch-slider"></span></label>' +
              '</div>' +

              '<div class="toggle-row">' +
                '<div>' +
                  '<strong style="display:block;font-size:14px;">Pausa de respiración sugerida</strong>' +
                  '<span style="font-size:12.5px;color:var(--text-muted);">Recordatorio suave diario · 9:30 p. m.</span>' +
                '</div>' +
                '<label class="switch"><input type="checkbox" id="remBreathingToggle"' + (state.reminders.breathingEnabled && !state.reminders.pausedAll ? " checked" : "") + ' /><span class="switch-slider"></span></label>' +
              '</div>' +

              '<div class="toggle-row">' +
                '<div>' +
                  '<strong style="display:block;font-size:14px;">Aviso previo de citas</strong>' +
                  '<span style="font-size:12.5px;color:var(--text-muted);">24 h y 1 h antes de cada sesión</span>' +
                '</div>' +
                '<label class="switch"><input type="checkbox" id="remAptToggle"' + (state.reminders.appointmentEnabled && !state.reminders.pausedAll ? " checked" : "") + ' /><span class="switch-slider"></span></label>' +
              '</div>' +

              '<button type="button" class="btn btn-outline btn-sm" id="btnPauseAllReminders">' +
                (state.reminders.pausedAll ? "Reanudar recordatorios amables" : "Pausar todos los recordatorios temporalmente") +
              '</button>' +
            '</section>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     8. Pantalla: Talleres y comunidad
     ======================================================================== */

  function renderTalleres() {
    var categories = ["Todos", "Talleres prácticos", "Grupos de escucha", "Bienestar corporal"];
    var filterPills = categories
      .map(function (cat) {
        var sel = state.workshopFilter === cat ? " is-selected" : "";
        return '<button type="button" class="pill-select' + sel + '" data-ws-filter="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
      })
      .join("");

    var filtered = DATA.workshops.filter(function (w) {
      return state.workshopFilter === "Todos" || w.category === state.workshopFilter;
    });

    var workshopsHtml = filtered
      .map(function (w) {
        var isEnrolled = state.enrolledWorkshops.indexOf(w.id) !== -1;
        var spots = Math.max(0, w.spotsLeft - (isEnrolled && w.id !== "taller-estres" ? 1 : 0));
        return (
          '<article class="card stack-md">' +
            '<div class="row-between">' +
              '<span class="badge badge-purple">' + escapeHtml(w.category) + '</span>' +
              '<span class="badge ' + (isEnrolled ? "badge-mint" : "badge-peach") + '">' +
                (isEnrolled ? "✓ Lugar reservado" : spots + " cupos disponibles") +
              '</span>' +
            '</div>' +
            '<div>' +
              '<h3 style="font-size:18px;">' + escapeHtml(w.title) + '</h3>' +
              '<p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(w.desc) + '</p>' +
            '</div>' +
            '<div class="stack-sm" style="font-size:13.5px;color:var(--text-secondary);">' +
              '<span>📅 <strong>' + escapeHtml(w.date) + '</strong> · ' + escapeHtml(w.time) + '</span>' +
              '<span>🧭 Modera: <strong>' + escapeHtml(w.moderator) + '</strong></span>' +
              '<span>📍 ' + escapeHtml(w.modality) + '</span>' +
            '</div>' +
            '<div class="row-wrap">' +
              '<button type="button" class="btn ' + (isEnrolled ? "btn-mint" : "btn-primary") + ' btn-sm" data-ws-toggle="' + w.id + '">' +
                (isEnrolled ? "Inscrita/o ✓ (Anular reserva)" : "Reservar mi lugar") +
              '</button>' +
              (isEnrolled
                ? '<button type="button" class="btn btn-outline btn-sm" data-ws-room="' + w.id + '">Acceder a sala grupal</button>'
                : "") +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    var resourcesHtml = DATA.resources
      .map(function (r) {
        return (
          '<div class="card-soft stack-sm">' +
            '<div class="row-between">' +
              '<span class="badge badge-purple">' + escapeHtml(r.tag) + '</span>' +
              '<span style="font-size:12.5px;color:var(--text-muted);">' + escapeHtml(r.readTime) + '</span>' +
            '</div>' +
            '<h3 style="margin:0;font-size:17px;">' + escapeHtml(r.title) + '</h3>' +
            '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(r.summary) + '</p>' +
            '<div>' +
              (r.interactiveBreathing
                ? '<button type="button" class="btn btn-primary btn-sm" id="btnWorkshopBreath">Iniciar práctica guiada</button>'
                : '<button type="button" class="btn btn-outline btn-sm" id="btnWorkshopGuide">Leer guía completa</button>') +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">🤝 Paso 8 · Espacios grupales seguros</span>' +
            '<h1 class="page-title">Talleres y comunidad</h1>' +
            '<p class="page-subtitle">Calendario de talleres prácticos y círculos moderados por profesionales de LUMENA en grupos reducidos.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnGroupRules">Ver acuerdos de comunidad</button>' +
        '</div>' +

        '<div class="card-mint row-between">' +
          '<div>' +
            '<strong>Espacios cuidados y moderados en vivo</strong>' +
            '<p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">Todos los encuentros son guiados por un psicólogo de LUMENA, bajo confidencialidad y sin presión para hablar o encender cámara.</p>' +
          '</div>' +
        '</div>' +

        '<div class="pill-select-group">' + filterPills + '</div>' +
        '<div class="grid-2">' + workshopsHtml + '</div>' +

        '<section class="stack-md">' +
          '<h2 class="section-title" style="margin:0;">Recursos de autocuidado para tu semana</h2>' +
          '<div class="grid-2">' + resourcesHtml + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  /* ========================================================================
     9. Pantalla: Membresías
     ======================================================================== */

  function renderMembresias() {
    var isQuarterly = state.billingCycle === "quarterly";

    var plansHtml = DATA.memberships
      .map(function (m) {
        var price = isQuarterly ? m.quarterlyPrice : m.monthlyPrice;
        var isActive = state.selectedMembership === m.id;
        return (
          '<article class="card pricing-card' + (m.featured ? " is-featured" : "") + '">' +
            '<div class="stack-md">' +
              '<div class="row-between">' +
                '<span class="badge ' + (m.featured ? "badge-purple" : "badge-mint") + '">' +
                  (m.featured ? "Más elegida" : isActive ? "Tu plan actual" : "Flexible") +
                '</span>' +
                (isActive ? '<span class="badge badge-mint">✓ Seleccionado</span>' : "") +
              '</div>' +
              '<div>' +
                '<h2 style="font-size:21px;margin:0;">' + escapeHtml(m.name) + '</h2>' +
                '<p style="margin:4px 0 0;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(m.tagline) + '</p>' +
              '</div>' +
              '<div>' +
                '<div class="price-tag">' + (price === 0 ? "S/ 0" : "S/ " + price) + ' <span class="price-period">' + (price === 0 ? "afiliación" : "/ mes") + '</span></div>' +
                '<span style="font-size:13px;color:var(--brand-primary);font-weight:700;">' + escapeHtml(m.sessionNote) + '</span>' +
              '</div>' +
              '<ul class="feature-list">' +
                m.benefits
                  .map(function (b) {
                    return '<li><span style="color:var(--mint-accent);font-weight:800;">✓</span><span>' + escapeHtml(b) + '</span></li>';
                  })
                  .join("") +
              '</ul>' +
            '</div>' +
            '<div class="stack-sm">' +
              '<p style="margin:0;font-size:12.5px;color:var(--text-muted);">' + escapeHtml(m.conditions) + '</p>' +
              '<button type="button" class="btn ' + (isActive ? "btn-mint" : m.featured ? "btn-primary" : "btn-outline") + ' btn-block" data-select-plan="' + m.id + '">' +
                (isActive ? "Plan activo ✓" : "Elegir " + escapeHtml(m.name)) +
              '</button>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow">✨ Paso 9 · Planes transparentes</span>' +
            '<h1 class="page-title">Membresías y condiciones</h1>' +
            '<p class="page-subtitle">Compara opciones claras sin permanencia forzosa ni cargos ocultos. Precios referenciales en soles (PEN), impuestos incluidos.</p>' +
          '</div>' +
          '<div class="segmented">' +
            '<button type="button" class="segmented-btn' + (!isQuarterly ? " is-active" : "") + '" id="btnBillMonthly">Mensual</button>' +
            '<button type="button" class="segmented-btn' + (isQuarterly ? " is-active" : "") + '" id="btnBillQuarterly">Trimestral (-15%)</button>' +
          '</div>' +
        '</div>' +

        '<div class="grid-3">' + plansHtml + '</div>' +

        '<section class="card stack-md">' +
          '<h2 class="section-title" style="margin:0;">Comparativa rápida de beneficios</h2>' +
          '<div class="comparison-table-wrap">' +
            '<table class="comparison-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Característica</th>' +
                  '<th>Plan Esencia</th>' +
                  '<th>Plan Acompaña</th>' +
                  '<th>Plan Integral</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr><td>Evaluación inicial</td><td>Sin costo</td><td>Sin costo</td><td>Sin costo</td></tr>' +
                '<tr><td>Sesiones incluidas / mes</td><td>Pago por sesión</td><td>2 sesiones</td><td>4 sesiones + 1 familiar</td></tr>' +
                '<tr><td>Talleres y grupos moderados</td><td>1 abierto al mes</td><td>Ilimitados</td><td>Ilimitados</td></tr>' +
                '<tr><td>Reprogramación sin recargo</td><td>Hasta 24 h antes</td><td>Hasta 12 h antes</td><td>Hasta 12 h antes</td></tr>' +
                '<tr><td>Permanencia mínima</td><td>Ninguna</td><td>Ninguna</td><td>Ninguna</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>' +

        '<div class="card-soft stack-sm">' +
          '<strong>Condiciones claras y alcance del servicio</strong>' +
          '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">' +
            'Puedes cambiar de plan, pausar o cancelar tu renovación antes del próximo ciclo con un clic. ' +
            'Ninguna membresía incluye atención médica psiquiátrica, prescripción de medicamentos ni cobertura de urgencias hospitalarias.' +
          '</p>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     10. Pantalla: Ayuda y contacto
     ======================================================================== */

  function renderAyuda() {
    var chatHtml = state.chatMessages
      .map(function (msg) {
        var cls = msg.sender === "user" ? "chat-user" : "chat-bot";
        return '<div class="chat-bubble ' + cls + '">' + escapeHtml(msg.text) + '</div>';
      })
      .join("");

    var faqsHtml = DATA.faqs
      .map(function (item, idx) {
        var isOpen = state.openFaqIndex === idx;
        return (
          '<div class="faq-item">' +
            '<button type="button" class="faq-trigger" data-faq-index="' + idx + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
              '<span>' + escapeHtml(item.q) + '</span>' +
              '<span>' + (isOpen ? "−" : "+") + '</span>' +
            '</button>' +
            (isOpen ? '<div class="faq-answer">' + escapeHtml(item.a) + '</div>' : "") +
          '</div>'
        );
      })
      .join("");

    return (
      '<div class="stack-lg screen-enter">' +
        '<div class="page-header">' +
          '<div>' +
            '<span class="eyebrow eyebrow-peach">🛟 Paso 10 · Orientación y apoyo</span>' +
            '<h1 class="page-title">Ayuda y contacto</h1>' +
            '<p class="page-subtitle">Encuentra respuestas rápidas, canales de orientación administrativa y pautas claras para solicitar ayuda urgente.</p>' +
          '</div>' +
        '</div>' +

        '<section class="card-urgent stack-md">' +
          '<div class="row-between">' +
            '<h2 style="margin:0;font-size:20px;color:var(--urgent-accent);">Pautas para solicitar ayuda urgente</h2>' +
            '<span class="badge badge-peach">Atención inmediata externa 24/7</span>' +
          '</div>' +
          '<p style="margin:0;font-size:14.5px;color:var(--text-primary);">' +
            'LUMENA ofrece sesiones y acompañamiento programado; <strong>no es un servicio de emergencias médicas o psicológicas 24/7</strong>. ' +
            'Si tú o alguien cercano está en peligro inmediato, atraviesa una crisis intensa o siente que podría hacerse daño, sigue estos pasos ahora:' +
          '</p>' +
          '<div class="grid-3">' +
            '<div class="card" style="padding:15px;">' +
              '<strong>1. Llama a líneas gratuitas</strong>' +
              '<p style="margin:6px 0 10px;font-size:13.5px;color:var(--text-secondary);">Perú: <strong>Línea 113 (Opción 5)</strong> Salud Mental MINSA o <strong>SAMU 106</strong> (24 horas).</p>' +
              '<button type="button" class="btn btn-urgent btn-sm" data-copy-line="113">Copiar número 113</button>' +
            '</div>' +
            '<div class="card" style="padding:15px;">' +
              '<strong>2. Acude a urgencias</strong>' +
              '<p style="margin:6px 0 10px;font-size:13.5px;color:var(--text-secondary);">Dirígete al servicio de emergencias del hospital o centro de salud más cercano, o llama al <strong>105</strong>.</p>' +
            '</div>' +
            '<div class="card" style="padding:15px;">' +
              '<strong>3. Acompáñate de alguien</strong>' +
              '<p style="margin:6px 0 0;font-size:13.5px;color:var(--text-secondary);">Comunícate con un familiar, amistad o persona de confianza para no estar a solas mientras recibes atención.</p>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div class="grid-2">' +
          '<section class="card stack-md">' +
            '<div>' +
              '<h2 class="section-title" style="margin-bottom:4px;">Chat de orientación LUMENA</h2>' +
              '<p style="margin:0;font-size:13px;color:var(--text-muted);">Resuelve dudas sobre citas, modalidades o privacidad. No realiza evaluaciones clínicas ni diagnósticos.</p>' +
            '</div>' +
            '<div id="supportChatBox" class="chat-box">' + chatHtml + '</div>' +
            '<div class="pill-select-group">' +
              '<button type="button" class="pill-select" data-chat-topic="profesional">¿Cómo elijo profesional?</button>' +
              '<button type="button" class="pill-select" data-chat-topic="modalidad">Modalidad virtual o presencial</button>' +
              '<button type="button" class="pill-select" data-chat-topic="privacidad">Privacidad de datos</button>' +
            '</div>' +
            '<form id="supportChatForm" class="row-wrap">' +
              '<input id="supportChatInput" class="input-control" style="flex:1;" type="text" placeholder="Escribe tu consulta de orientación..." />' +
              '<button type="submit" class="btn btn-primary btn-sm">Enviar</button>' +
            '</form>' +
          '</section>' +

          '<section class="card stack-md">' +
            '<h2 class="section-title" style="margin:0;">Escríbenos directamente</h2>' +
            '<div class="card-soft stack-sm" style="padding:14px 16px;font-size:13.5px;">' +
              '<span>📧 <strong>Correo:</strong> hola@lumena.bienestar.pe</span>' +
              '<span>💬 <strong>Orientación WhatsApp:</strong> Lun - Sáb, 8:00 a. m. a 8:00 p. m.</span>' +
              '<span>📍 <strong>Sede presencial:</strong> Calle Las Acacias 245, Miraflores</span>' +
            '</div>' +
            '<form id="contactForm" class="stack-sm">' +
              '<div class="field">' +
                '<label class="field-label" for="contactSubject">Motivo de contacto</label>' +
                '<select id="contactSubject" class="select-control">' +
                  '<option value="Orientación sobre servicios">Orientación sobre servicios</option>' +
                  '<option value="Ayuda con una cita o membresía">Ayuda con una cita o membresía</option>' +
                  '<option value="Privacidad o eliminación de datos">Privacidad o eliminación de datos</option>' +
                '</select>' +
              '</div>' +
              '<div class="field">' +
                '<label class="field-label" for="contactMessage">Tu mensaje</label>' +
                '<textarea id="contactMessage" class="textarea-control" placeholder="Cuéntanos en qué podemos orientarte..."></textarea>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary">Enviar mensaje de contacto</button>' +
            '</form>' +
          '</section>' +
        '</div>' +

        '<section class="stack-md">' +
          '<h2 class="section-title" style="margin:0;">Preguntas frecuentes</h2>' +
          '<div class="stack-sm">' + faqsHtml + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  /* ========================================================================
     Render Principal y Vinculación de Eventos por Pantalla
     ======================================================================== */

  function renderScreen() {
    var root = document.getElementById("screenRoot");
    var html = "";
    switch (state.currentScreen) {
      case "inicio":
        html = renderInicio();
        break;
      case "registro":
        html = renderRegistro();
        break;
      case "evaluacion":
        html = renderEvaluacion();
        break;
      case "servicios":
        html = renderServicios();
        break;
      case "reserva":
        html = renderReserva();
        break;
      case "plan":
        html = renderPlan();
        break;
      case "seguimiento":
        html = renderSeguimiento();
        break;
      case "talleres":
        html = renderTalleres();
        break;
      case "membresias":
        html = renderMembresias();
        break;
      case "ayuda":
        html = renderAyuda();
        break;
      default:
        html = renderInicio();
    }
    root.innerHTML = html;
    bindScreenEvents();
  }

  function bindScreenEvents() {
    // Enlaces generales [data-nav] dentro de screenRoot
    document.querySelectorAll("#screenRoot [data-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigateTo(btn.getAttribute("data-nav"));
      });
    });

    if (state.currentScreen === "registro") bindRegistroEvents();
    if (state.currentScreen === "evaluacion") bindEvaluacionEvents();
    if (state.currentScreen === "servicios") bindServiciosEvents();
    if (state.currentScreen === "reserva") bindReservaEvents();
    if (state.currentScreen === "plan") bindPlanEvents();
    if (state.currentScreen === "seguimiento") bindSeguimientoEvents();
    if (state.currentScreen === "talleres") bindTalleresEvents();
    if (state.currentScreen === "membresias") bindMembresiasEvents();
    if (state.currentScreen === "ayuda") bindAyudaEvents();
  }

  function bindRegistroEvents() {
    var logoutBtn = document.getElementById("btnLogoutDemo");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        state.user.loggedIn = false;
        state.authTab = "register";
        saveState();
        renderAll();
        showToast("Sesión cerrada. Puedes probar el registro de una cuenta nueva.");
      });
      return;
    }

    document.getElementById("tabAuthRegister").addEventListener("click", function () {
      state.authTab = "register";
      renderAll();
    });
    document.getElementById("tabAuthLogin").addEventListener("click", function () {
      state.authTab = "login";
      renderAll();
    });
    document.getElementById("btnReadPrivacyAside").addEventListener("click", openPrivacyModal);
    document.getElementById("btnOpenPrivacyInline").addEventListener("click", openPrivacyModal);

    document.getElementById("btnTogglePass").addEventListener("click", function () {
      var pass = document.getElementById("authPass");
      pass.type = pass.type === "password" ? "text" : "password";
    });

    document.getElementById("btnQuickDemoUser").addEventListener("click", function () {
      state.user.loggedIn = true;
      state.user.name = "Valeria";
      state.user.fullName = "Valeria Sánchez";
      state.user.email = "valeria@correo.com";
      state.user.privacyAccepted = true;
      saveState();
      showToast("Bienvenida, Valeria. Cuenta demo activada.");
      navigateTo("evaluacion");
    });

    var forgotBtn = document.getElementById("btnForgotPass");
    if (forgotBtn) {
      forgotBtn.addEventListener("click", function () {
        openModal(
          "Recuperar acceso",
          '<p>Ingresa tu correo y te enviaremos un enlace confidencial para restablecer tu contraseña sin mostrar datos sensibles.</p>' +
            '<input id="recoverEmailInput" class="input-control" type="email" placeholder="nombre@correo.com" value="' + escapeHtml(state.user.email) + '"/>',
          '<button type="button" class="btn btn-primary btn-sm" id="btnSendRecover">Enviar enlace</button>'
        );
        document.getElementById("btnSendRecover").addEventListener("click", function () {
          closeModal();
          showToast("Si el correo existe, recibirás las instrucciones de recuperación.");
        });
      });
    }

    function socialDemo(provider) {
      state.user.loggedIn = true;
      state.user.name = "Valeria";
      state.user.fullName = "Valeria Sánchez";
      state.user.email = "valeria@correo.com";
      state.user.privacyAccepted = true;
      saveState();
      showToast("Ingreso simulado con " + provider + " respetando aviso de privacidad.");
      navigateTo("evaluacion");
    }
    document.getElementById("btnSocialGoogle").addEventListener("click", function () {
      socialDemo("Google");
    });
    document.getElementById("btnSocialApple").addEventListener("click", function () {
      socialDemo("Apple");
    });

    document.getElementById("authForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var errBox = document.getElementById("authErrorBox");
      var email = document.getElementById("authEmail").value.trim();
      var pass = document.getElementById("authPass").value.trim();
      var priv = document.getElementById("authPrivacyCheck").checked;
      var nameInput = document.getElementById("authName");
      var name = nameInput ? nameInput.value.trim() : "Valeria";

      if (state.authTab === "register" && name.length < 2) {
        errBox.textContent = "Por favor indícanos cómo prefieres que te llamemos.";
        errBox.classList.remove("hidden");
        return;
      }
      if (!email || email.indexOf("@") === -1) {
        errBox.textContent = "Ingresa un correo electrónico válido.";
        errBox.classList.remove("hidden");
        return;
      }
      if (pass.length < 6) {
        errBox.textContent = "La contraseña debe tener al menos 6 caracteres.";
        errBox.classList.remove("hidden");
        return;
      }
      if (!priv) {
        errBox.textContent = "Para cuidar tus datos, es necesario aceptar las Políticas de Privacidad.";
        errBox.classList.remove("hidden");
        return;
      }

      errBox.classList.add("hidden");
      state.user.loggedIn = true;
      state.user.name = name.split(" ")[0];
      state.user.fullName = name;
      state.user.email = email;
      state.user.privacyAccepted = true;
      saveState();
      showToast("Cuenta protegida lista. Continuemos con tu evaluación inicial.");
      navigateTo("evaluacion");
    });
  }

  function bindEvaluacionEvents() {
    document.querySelectorAll("[data-intake-reason]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-intake-reason");
        var idx = state.intake.reasons.indexOf(id);
        if (idx === -1) {
          state.intake.reasons.push(id);
        } else if (state.intake.reasons.length > 1) {
          state.intake.reasons.splice(idx, 1);
        }
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-intake-duration]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.intake.duration = btn.getAttribute("data-intake-duration");
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-intake-modality]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.intake.modality = btn.getAttribute("data-intake-modality");
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-intake-style]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.intake.style = btn.getAttribute("data-intake-style");
        saveState();
        renderAll();
      });
    });

    document.getElementById("intakeNotes").addEventListener("input", function (e) {
      state.intake.notes = e.target.value;
      saveState();
    });

    document.getElementById("btnIntakeNoUrgent").addEventListener("click", function () {
      state.intake.urgentFlag = false;
      saveState();
      renderAll();
    });

    document.getElementById("btnIntakeYesUrgent").addEventListener("click", function () {
      state.intake.urgentFlag = true;
      saveState();
      renderAll();
    });

    document.getElementById("btnSaveIntake").addEventListener("click", function () {
      state.intake.completed = true;
      if (state.intake.modality === "Virtual" || state.intake.modality === "Presencial") {
        state.serviceFilters.modality = state.intake.modality;
        state.bookingDraft.format = state.intake.modality;
      }
      saveState();
      showToast("Preferencias guardadas. Te mostramos modalidades y profesionales afines.");
      navigateTo("servicios");
    });
  }

  function bindServiciosEvents() {
    document.querySelectorAll("[data-book-modality]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.bookingDraft.modalityName = btn.getAttribute("data-book-modality");
        saveState();
        navigateTo("reserva");
      });
    });

    document.getElementById("filterModality").addEventListener("change", function (e) {
      state.serviceFilters.modality = e.target.value;
      saveState();
      renderAll();
    });

    document.getElementById("filterArea").addEventListener("change", function (e) {
      state.serviceFilters.area = e.target.value;
      saveState();
      renderAll();
    });

    document.getElementById("filterQuery").addEventListener("input", function (e) {
      state.serviceFilters.query = e.target.value;
      saveState();
      renderScreen();
      var qInput = document.getElementById("filterQuery");
      if (qInput) {
        qInput.focus();
        qInput.setSelectionRange(qInput.value.length, qInput.value.length);
      }
    });

    var resetBtn = document.getElementById("btnResetProFilters");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.serviceFilters = { modality: "Todas", area: "todas", query: "" };
        saveState();
        renderAll();
      });
    }

    document.querySelectorAll("[data-pro-detail]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pro = getPro(btn.getAttribute("data-pro-detail"));
        var sched = pro.weeklySlots
          .map(function (s) {
            return '<span class="slot-chip">' + escapeHtml(s) + "</span>";
          })
          .join(" ");
        openModal(
          pro.name,
          '<div class="stack-md">' +
            '<div class="row-wrap">' +
              '<div class="pro-avatar">' + ILLU.avatar(pro.avatarKey) + "</div>" +
              "<div>" +
                '<strong style="display:block;font-size:16px;">' + escapeHtml(pro.role) + "</strong>" +
                '<span style="font-size:13px;color:var(--brand-primary);font-weight:700;">' + escapeHtml(pro.license) + " · " + escapeHtml(pro.languages) + "</span>" +
              "</div>" +
            "</div>" +
            '<p style="margin:0;">' + escapeHtml(pro.bio) + "</p>" +
            '<div class="card-soft" style="padding:12px 14px;"><strong>Formación y enfoque:</strong><p style="margin:4px 0 0;">' + escapeHtml(pro.education) + " (" + escapeHtml(pro.approach) + ")</p></div>" +
            '<div><strong>Horarios habituales de atención:</strong><div class="row-wrap" style="margin-top:8px;">' + sched + "</div></div>" +
          "</div>",
          '<button type="button" class="btn btn-outline btn-sm" id="modalProClose">Cerrar</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="modalProBook">Reservar con ' + escapeHtml(pro.name.split(" ")[1]) + "</button>"
        );
        document.getElementById("modalProClose").addEventListener("click", closeModal);
        document.getElementById("modalProBook").addEventListener("click", function () {
          closeModal();
          state.bookingDraft.proId = pro.id;
          saveState();
          navigateTo("reserva");
        });
      });
    });

    document.querySelectorAll("[data-pro-book]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.bookingDraft.proId = btn.getAttribute("data-pro-book");
        saveState();
        navigateTo("reserva");
      });
    });
  }

  function bindReservaEvents() {
    document.getElementById("bookModalitySelect").addEventListener("change", function (e) {
      state.bookingDraft.modalityName = e.target.value;
      saveState();
      renderAll();
    });

    document.querySelectorAll("[data-book-format]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        state.bookingDraft.format = btn.getAttribute("data-book-format");
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-book-pro]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.bookingDraft.proId = btn.getAttribute("data-book-pro");
        var pro = getPro(state.bookingDraft.proId);
        if (pro.occupiedTimes.indexOf(state.bookingDraft.time) !== -1) {
          for (var i = 0; i < DATA.timeSlots.length; i++) {
            if (pro.occupiedTimes.indexOf(DATA.timeSlots[i]) === -1) {
              state.bookingDraft.time = DATA.timeSlots[i];
              break;
            }
          }
        }
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-book-date]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.bookingDraft.dateId = btn.getAttribute("data-book-date");
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-book-time]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        state.bookingDraft.time = btn.getAttribute("data-book-time");
        saveState();
        renderAll();
      });
    });

    document.getElementById("bookReminderSelect").addEventListener("change", function (e) {
      state.bookingDraft.reminderChannel = e.target.value;
      saveState();
    });

    var cancelResched = document.getElementById("btnCancelReschedule");
    if (cancelResched) {
      cancelResched.addEventListener("click", function () {
        state.bookingDraft.reschedulingId = null;
        saveState();
        renderAll();
      });
    }

    document.getElementById("btnConfirmBooking").addEventListener("click", function () {
      var d = state.bookingDraft;
      var pro = getPro(d.proId);
      var dateObj = DATA.bookingDates.filter(function (x) {
        return x.id === d.dateId;
      })[0] || DATA.bookingDates[0];

      if (d.reschedulingId) {
        state.appointments = state.appointments.map(function (a) {
          if (a.id !== d.reschedulingId) return a;
          return {
            id: a.id,
            modalityName: d.modalityName,
            format: d.format,
            proId: d.proId,
            dateId: d.dateId,
            dateLabel: dateObj.label,
            time: d.time,
            status: "Reprogramada"
          };
        });
        d.reschedulingId = null;
        showToast("Cita reprogramada correctamente.");
      } else {
        state.appointments.unshift({
          id: "apt-" + Date.now(),
          modalityName: d.modalityName,
          format: d.format,
          proId: d.proId,
          dateId: d.dateId,
          dateLabel: dateObj.label,
          time: d.time,
          status: "Confirmada"
        });
      }

      saveState();
      renderAll();

      openModal(
        "¡Tu cita está reservada!",
        '<div class="stack-md">' +
          '<div class="card-mint"><strong>✓ Confirmación confidencial</strong><p style="margin:4px 0 0;">Hemos enviado el detalle por ' + escapeHtml(d.reminderChannel) + ".</p></div>" +
          "<p style='margin:0;'><strong>Profesional:</strong> " + escapeHtml(pro.name) + "<br/><strong>Servicio:</strong> " + escapeHtml(d.modalityName) + " (" + escapeHtml(d.format) + ")<br/><strong>Cuándo:</strong> " + escapeHtml(dateObj.label) + " a las " + escapeHtml(d.time) + "</p>" +
        "</div>",
        '<button type="button" class="btn btn-outline btn-sm" id="modalAptStay">Quedarme aquí</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="modalAptGoPlan">Ir a Mi plan de bienestar →</button>'
      );
      document.getElementById("modalAptStay").addEventListener("click", closeModal);
      document.getElementById("modalAptGoPlan").addEventListener("click", function () {
        closeModal();
        navigateTo("plan");
      });
    });

    document.querySelectorAll("[data-reschedule-apt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var aptId = btn.getAttribute("data-reschedule-apt");
        var apt = state.appointments.filter(function (a) {
          return a.id === aptId;
        })[0];
        if (!apt) return;
        state.bookingDraft.modalityName = apt.modalityName;
        state.bookingDraft.format = apt.format;
        state.bookingDraft.proId = apt.proId;
        state.bookingDraft.dateId = apt.dateId;
        state.bookingDraft.time = apt.time;
        state.bookingDraft.reschedulingId = apt.id;
        saveState();
        renderAll();
        showToast("Elige el nuevo día y horario para actualizar tu cita.");
      });
    });

    document.querySelectorAll("[data-cancel-apt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var aptId = btn.getAttribute("data-cancel-apt");
        openModal(
          "Cancelar cita programada",
          "<p>¿Deseas cancelar esta cita? Puedes reprogramarla si prefieres mantener tu espacio en otro horario.</p>",
          '<button type="button" class="btn btn-outline btn-sm" id="modalKeepApt">Mantener cita</button>' +
            '<button type="button" class="btn btn-urgent btn-sm" id="modalConfirmCancelApt">Sí, cancelar cita</button>'
        );
        document.getElementById("modalKeepApt").addEventListener("click", closeModal);
        document.getElementById("modalConfirmCancelApt").addEventListener("click", function () {
          state.appointments = state.appointments.filter(function (a) {
            return a.id !== aptId;
          });
          saveState();
          closeModal();
          renderAll();
          showToast("La cita ha sido cancelada sin cargos.");
        });
      });
    });
  }

  function bindPlanEvents() {
    document.querySelectorAll("[data-toggle-activity]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var id = chk.getAttribute("data-toggle-activity");
        state.planActivities = state.planActivities.map(function (a) {
          if (a.id === id) a.done = chk.checked;
          return a;
        });
        saveState();
        renderAll();
        showToast(chk.checked ? "¡Qué bien! Actividad marcada como practicada." : "Actividad marcada como pendiente.");
      });
    });

    var breathBtn = document.getElementById("btnPlanBreath");
    if (breathBtn) breathBtn.addEventListener("click", openBreathingModal);

    var resBtn = document.getElementById("btnPlanResource");
    if (resBtn) {
      resBtn.addEventListener("click", function () {
        var r = DATA.resources[0];
        openModal(r.title, "<p>" + escapeHtml(r.content) + "</p>");
      });
    }

    var prepBtn = document.getElementById("btnPrepareSession");
    if (prepBtn) {
      prepBtn.addEventListener("click", function () {
        openModal(
          "Preparar tu próxima sesión",
          '<div class="stack-sm">' +
            '<p style="margin:0;">Busca un lugar tranquilo donde puedas hablar con privacidad. Si es virtual, el enlace seguro se habilita 15 minutos antes.</p>' +
            '<div class="card-soft" style="padding:12px 14px;"><strong>Sugerencia breve:</strong><p style="margin:4px 0 0;">Anota en 1 o 2 frases qué tema te gustaría priorizar al comenzar la conversación.</p></div>' +
          "</div>"
        );
      });
    }
  }

  function bindSeguimientoEvents() {
    document.querySelectorAll("[data-checkin-mood]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.checkinDraft.moodId = btn.getAttribute("data-checkin-mood");
        saveState();
        renderAll();
      });
    });

    var sleepEl = document.getElementById("sliderSleep");
    sleepEl.addEventListener("input", function (e) {
      state.checkinDraft.sleep = Number(e.target.value);
      document.getElementById("valSleep").textContent = state.checkinDraft.sleep + "/5";
      saveState();
    });

    var calmEl = document.getElementById("sliderCalm");
    calmEl.addEventListener("input", function (e) {
      state.checkinDraft.calm = Number(e.target.value);
      document.getElementById("valCalm").textContent = state.checkinDraft.calm + "/5";
      saveState();
    });

    document.querySelectorAll("[data-checkin-tag]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tag = btn.getAttribute("data-checkin-tag");
        var idx = state.checkinDraft.tags.indexOf(tag);
        if (idx === -1) state.checkinDraft.tags.push(tag);
        else state.checkinDraft.tags.splice(idx, 1);
        saveState();
        renderAll();
      });
    });

    document.getElementById("checkinNoteInput").addEventListener("input", function (e) {
      state.checkinDraft.note = e.target.value;
      saveState();
    });

    document.getElementById("btnSaveCheckin").addEventListener("click", function () {
      var now = new Date();
      var months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
      var dateLabel = now.getDate() + " " + months[now.getMonth()];

      state.checkins.push({
        id: "chk-" + Date.now(),
        dateLabel: dateLabel,
        moodId: state.checkinDraft.moodId,
        sleep: state.checkinDraft.sleep,
        calm: state.checkinDraft.calm,
        tags: state.checkinDraft.tags.slice(),
        note: state.checkinDraft.note.trim()
      });

      state.checkinDraft.note = "";
      saveState();
      renderAll();
      showToast("Registro de bienestar guardado en tu seguimiento.");
    });

    document.getElementById("remCheckinToggle").addEventListener("change", function (e) {
      state.reminders.pausedAll = false;
      state.reminders.checkinEnabled = e.target.checked;
      saveState();
      renderAll();
      showToast("Preferencia de recordatorio actualizada.");
    });

    document.getElementById("remBreathingToggle").addEventListener("change", function (e) {
      state.reminders.pausedAll = false;
      state.reminders.breathingEnabled = e.target.checked;
      saveState();
      renderAll();
    });

    document.getElementById("remAptToggle").addEventListener("change", function (e) {
      state.reminders.pausedAll = false;
      state.reminders.appointmentEnabled = e.target.checked;
      saveState();
      renderAll();
    });

    document.getElementById("btnPauseAllReminders").addEventListener("click", function () {
      state.reminders.pausedAll = !state.reminders.pausedAll;
      saveState();
      renderAll();
      showToast(state.reminders.pausedAll ? "Recordatorios pausados con respeto a tu descanso." : "Recordatorios amables reactivados.");
    });
  }

  function bindTalleresEvents() {
    document.querySelectorAll("[data-ws-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.workshopFilter = btn.getAttribute("data-ws-filter");
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-ws-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-ws-toggle");
        var idx = state.enrolledWorkshops.indexOf(id);
        if (idx === -1) {
          state.enrolledWorkshops.push(id);
          showToast("Lugar reservado. Recibirás el acceso antes del inicio.");
        } else {
          state.enrolledWorkshops.splice(idx, 1);
          showToast("Has liberado tu lugar en este taller.");
        }
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-ws-room]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-ws-room");
        var ws = DATA.workshops.filter(function (w) {
          return w.id === id;
        })[0];
        if (!ws) return;
        openModal(
          "Acceso a espacio grupal moderado",
          '<div class="stack-md">' +
            '<div class="card-mint"><strong>Sala moderada por ' + escapeHtml(ws.moderator) + "</strong><p style='margin:4px 0 0;'>" + escapeHtml(ws.date) + " · " + escapeHtml(ws.time) + "</p></div>" +
            "<p style='margin:0;'>Cuando llegue la hora del encuentro, podrás ingresar con tu nombre o apodo. Recuerda que encender el micrófono o la cámara es completamente opcional.</p>" +
          "</div>"
        );
      });
    });

    document.getElementById("btnGroupRules").addEventListener("click", function () {
      openModal(
        "Acuerdos de convivencia y confidencialidad",
        '<ul class="feature-list">' +
          "<li><span>🔒</span><span><strong>Confidencialidad grupal:</strong> Lo compartido en el espacio se queda en el grupo.</span></li>" +
          "<li><span>🤝</span><span><strong>Escucha respetuosa:</strong> Evitamos juzgar o dar consejos no solicitados.</span></li>" +
          "<li><span>🎙️</span><span><strong>A tu ritmo:</strong> Participas hablando o solo escuchando, como prefieras ese día.</span></li>" +
          "<li><span>🧭</span><span><strong>Moderación profesional:</strong> Siempre hay un psicólogo de LUMENA guiando el encuentro.</span></li>" +
        "</ul>"
      );
    });

    var wb = document.getElementById("btnWorkshopBreath");
    if (wb) wb.addEventListener("click", openBreathingModal);

    var wg = document.getElementById("btnWorkshopGuide");
    if (wg) {
      wg.addEventListener("click", function () {
        var r = DATA.resources[0];
        openModal(r.title, "<p>" + escapeHtml(r.content) + "</p>");
      });
    }
  }

  function bindMembresiasEvents() {
    document.getElementById("btnBillMonthly").addEventListener("click", function () {
      state.billingCycle = "monthly";
      saveState();
      renderAll();
    });

    document.getElementById("btnBillQuarterly").addEventListener("click", function () {
      state.billingCycle = "quarterly";
      saveState();
      renderAll();
    });

    document.querySelectorAll("[data-select-plan]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-select-plan");
        var plan = DATA.memberships.filter(function (m) {
          return m.id === id;
        })[0];
        if (!plan) return;
        var price = state.billingCycle === "quarterly" ? plan.quarterlyPrice : plan.monthlyPrice;

        openModal(
          "Confirmar selección: " + plan.name,
          '<div class="stack-md">' +
            '<p style="margin:0;">Has elegido <strong>' + escapeHtml(plan.name) + '</strong> (' + (price === 0 ? "Sin cuota fija" : "S/ " + price + " / mes") + ").</p>" +
            '<div class="card-soft" style="padding:12px 14px;"><strong>Condiciones del plan:</strong><p style="margin:4px 0 0;">' + escapeHtml(plan.conditions) + "</p></div>" +
            '<p style="margin:0;font-size:13px;color:var(--text-muted);">En este prototipo puedes cambiar libremente de plan para revisar su cobertura en la reserva de citas.</p>' +
          "</div>",
          '<button type="button" class="btn btn-outline btn-sm" id="modalPlanCancel">Cancelar</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="modalPlanSave">Confirmar plan</button>'
        );

        document.getElementById("modalPlanCancel").addEventListener("click", closeModal);
        document.getElementById("modalPlanSave").addEventListener("click", function () {
          state.selectedMembership = id;
          saveState();
          closeModal();
          renderAll();
          showToast(plan.name + " activado en tu perfil.");
        });
      });
    });
  }

  function bindAyudaEvents() {
    document.querySelectorAll("[data-copy-line]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var num = btn.getAttribute("data-copy-line");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(num).catch(function () {});
        }
        showToast("Número " + num + " copiado (Línea gratuita de Salud Mental MINSA).");
      });
    });

    function pushChatReply(userText, topicHint) {
      state.chatMessages.push({ sender: "user", text: userText });
      var lower = (topicHint || userText).toLowerCase();
      var reply = DATA.supportReplies.profesional;
      if (lower.indexOf("modalidad") !== -1 || lower.indexOf("virtual") !== -1 || lower.indexOf("presencial") !== -1) {
        reply = DATA.supportReplies.modalidad;
      } else if (lower.indexOf("privac") !== -1 || lower.indexOf("dato") !== -1 || lower.indexOf("confiden") !== -1) {
        reply = DATA.supportReplies.privacidad;
      } else if (lower.indexOf("urgen") !== -1 || lower.indexOf("crisis") !== -1 || lower.indexOf("emerg") !== -1 || lower.indexOf("mal") !== -1) {
        reply = DATA.supportReplies.urgencia;
      }
      state.chatMessages.push({ sender: "bot", text: reply });
      saveState();
      renderAll();
      var box = document.getElementById("supportChatBox");
      if (box) box.scrollTop = box.scrollHeight;
    }

    document.querySelectorAll("[data-chat-topic]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var topic = btn.getAttribute("data-chat-topic");
        pushChatReply(btn.textContent, topic);
      });
    });

    document.getElementById("supportChatForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("supportChatInput");
      var val = input.value.trim();
      if (!val) return;
      pushChatReply(val, val);
    });

    document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("contactMessage").value.trim();
      if (msg.length < 5) {
        showToast("Por favor escribe brevemente tu consulta antes de enviar.");
        return;
      }
      document.getElementById("contactMessage").value = "";
      showToast("Mensaje enviado. Nuestro equipo de orientación responderá a " + state.user.email + ".");
    });

    document.querySelectorAll("[data-faq-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-faq-index"));
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        saveState();
        renderAll();
      });
    });
  }

  function renderAll() {
    renderChrome();
    renderScreen();
  }

  /* ========================================================================
     Inicialización Global
     ======================================================================== */

  function initGlobalEvents() {
    document.querySelectorAll("[data-nav]").forEach(function (el) {
      el.addEventListener("click", function () {
        navigateTo(el.getAttribute("data-nav"));
      });
    });

    document.getElementById("protoScreenStrip").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-proto-screen]");
      if (btn) navigateTo(btn.getAttribute("data-proto-screen"));
    });

    document.getElementById("drawerMenuLinks").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-drawer-nav]");
      if (btn) navigateTo(btn.getAttribute("data-drawer-nav"));
    });

    document.getElementById("btnPrevScreen").addEventListener("click", function () {
      var idx = getScreenIndex(state.currentScreen);
      if (idx > 0) navigateTo(DATA.screens[idx - 1].id);
    });

    document.getElementById("btnNextScreen").addEventListener("click", function () {
      var idx = getScreenIndex(state.currentScreen);
      if (idx < DATA.screens.length - 1) navigateTo(DATA.screens[idx + 1].id);
    });

    document.getElementById("btnViewDesktop").addEventListener("click", function () {
      state.viewMode = "desktop";
      saveState();
      renderChrome();
    });

    document.getElementById("btnViewMobile").addEventListener("click", function () {
      state.viewMode = "mobile";
      saveState();
      renderChrome();
    });

    document.getElementById("btnToggleProtoBar").addEventListener("click", function () {
      state.protoBarHidden = true;
      saveState();
      renderChrome();
    });

    document.getElementById("btnShowProtoBar").addEventListener("click", function () {
      state.protoBarHidden = false;
      saveState();
      renderChrome();
    });

    document.getElementById("btnResetDemo").addEventListener("click", function () {
      state = createInitialState();
      saveState();
      renderAll();
      showToast("Recorrido reiniciado al estado inicial.");
    });

    document.getElementById("btnFooterPrivacy").addEventListener("click", openPrivacyModal);
    document.getElementById("btnMobileDrawer").addEventListener("click", openDrawer);
    document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);
    document.getElementById("mobileDrawerBackdrop").addEventListener("click", function (e) {
      if (e.target.id === "mobileDrawerBackdrop") closeDrawer();
    });

    document.getElementById("btnCloseModal").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", function (e) {
      if (e.target.id === "modalBackdrop") closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal();
        closeDrawer();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initGlobalEvents();
    renderAll();
  });
})();
