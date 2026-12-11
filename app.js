/* Клиника ДНК — Косметология (Дубна) | Ultra-Lean Vanilla JS (0 dependencies) */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmtRub = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";

  /* 1. Accessibility Vision Mode (ГОСТ Р 52872) */
  const bviBtns = $$("[data-bvi-toggle]");
  const setBvi = (on) => {
    document.body.classList.toggle("is-bvi", on);
    bviBtns.forEach((b) => {
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? "Обычная версия" : "Для слабовидящих";
    });
    try { localStorage.setItem("dnk_bvi", on ? "1" : "0"); } catch (_) {}
  };
  try { if (localStorage.getItem("dnk_bvi") === "1") setBvi(true); } catch (_) {}
  bviBtns.forEach((b) => b.addEventListener("click", () => setBvi(!document.body.classList.contains("is-bvi"))));

  /* 2. Mobile Drawer */
  const drawer = $("#mobileDrawer");
  const burger = $("#burgerBtn");
  const toggleDrawer = (open) => {
    if (!drawer) return;
    if (open) toggleWa(false);
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    if (burger) burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("is-overlay-open", open);
  };
  if (burger) burger.addEventListener("click", () => toggleDrawer(true));
  $$("[data-close-drawer]").forEach((el) => el.addEventListener("click", () => toggleDrawer(false)));

  /* 3. Services Filter + Live Search */
  const svcCards = $$(".svc-card");
  const svcChips = $$("#svcFilters .chip");
  const svcSearch = $("#svcSearch");
  const svcEmpty = $("#svcEmpty");
  let activeSvcCat = "all";

  const filterServices = () => {
    const q = (svcSearch ? svcSearch.value : "").trim().toLowerCase();
    let shown = 0;
    svcCards.forEach((card) => {
      const cat = card.dataset.cat || "";
      const hay = (card.textContent || "").toLowerCase();
      const okCat = activeSvcCat === "all" || cat === activeSvcCat;
      const okQ = !q || hay.includes(q);
      const vis = okCat && okQ;
      card.hidden = !vis;
      if (vis) shown++;
    });
    if (svcEmpty) svcEmpty.hidden = shown > 0;
  };

  svcChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      svcChips.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeSvcCat = btn.dataset.filter || "all";
      filterServices();
    });
  });
  if (svcSearch) svcSearch.addEventListener("input", filterServices);

  /* 4. Equipment Filter */
  const eqCards = $$(".equip-card");
  const eqChips = $$("#eqFilters .chip");
  eqChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      eqChips.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const f = btn.dataset.filter || "all";
      eqCards.forEach((c) => {
        const tags = (c.dataset.filter || "").split(" ");
        c.hidden = !(f === "all" || tags.includes(f));
      });
    });
  });

  /* 5. Specialists Filter */
  const docCards = $$(".doc-card");
  const docChips = $$("#docFilters .chip");
  docChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      docChips.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const g = btn.dataset.filter || "all";
      docCards.forEach((c) => {
        c.hidden = !(g === "all" || c.dataset.group === g);
      });
    });
  });

  /* 6. Interactive 3-Step Procedure Matcher Quiz */
  const quizData = {
    lift: {
      title: "Безоперационный лифтинг и плотность кожи",
      devices: "InMode Morpheus8 · DOUBLO HIFU · RF Forma",
      price: "от 9 900 ₽ (консультация в день визита 1 990 ₽)",
      doctor: "Вербовская Ирина Павловна / Калинкина Алина Николаевна",
      note: "Сфокусированный ультразвук и микроигольчатый RF работают в глубоких слоях дермы и SMAS, возвращая чёткий овал лица без хирургии."
    },
    glow: {
      title: "Экспресс-сияние и увлажнение «на выход»",
      devices: "DERMADROP TDA · PROFACIAL 4-в-1 · Peach Peel",
      price: "от 3 500 ₽ (акция «Чистая кожа и сияние» — 6 800 ₽)",
      doctor: "Вартанян Офелия Вилсоновна / Царёва Ольга Михайловна",
      note: "Комфортные безинъекционные методики с мгновенным эффектом свежести, ровного тона и глубокого увлажнения — без следов и реабилитации."
    },
    skin: {
      title: "Ровный тон: пигментация, сосуды, акне, постакне",
      devices: "InMode Lumecca IPL · HELEO4 PDT · Pico-K · CO₂ Eraser-C-RF",
      price: "от 6 900 ₽ (HELEO4) / от 9 900 ₽ (Lumecca IPL)",
      doctor: "Вербовская Ирина Павловна / Вартанян Офелия Вилсоновна",
      note: "Фотодинамика купирует воспаления и розацеа, а IPL Lumecca и пикосекундный лазер Pico-K прицельно стирают пигмент, сосуды и следы постакне."
    },
    body: {
      title: "Моделирование силуэта, тонус и гладкость",
      devices: "ICOONE Laser · InMode Body FX · AROSHA LX9 · DIOLAZE XL",
      price: "курс ICOONE 6×60 мин — 22 900 ₽ / Body FX от 10 900 ₽",
      doctor: "Салтанова Юлия Валериевна / Вербовская Ирина Павловна",
      note: "Синергия лимфодренажа ICOONE и RF-липолиза Body FX уменьшает объёмы без синяков, подтягивает кожу и дарит спа-лёгкость."
    },
    dna: {
      title: "Персональная стратегия красоты по ДНК",
      devices: "7 ДНК-панелей: Skin Max · Forever Young · Anti Age · Acne · Hair Max",
      price: "сдаётся 1 раз на всю жизнь + план врача",
      doctor: "Калинкина Алина Николаевна / Вербовская Ирина Павловна",
      note: "Точная расшифровка синтеза коллагена, риска пигментации и дефицитов помогает вкладывать бюджет только в процедуры с максимальным откликом."
    },
    men: {
      title: "Мужская косметология без лишних следов",
      devices: "PROFACIAL · DOUBLO HIFU · Pico-K (тату) · ICOONE · Гипергидроз",
      price: "от 3 500 ₽ (ProFacial) / консультация 1 990 ₽ в день визита",
      doctor: "Калинкина Алина Николаевна / Юсупова Радима Аптиевна",
      note: "Сдержанные протоколы под плотную мужскую кожу: свежесть, чёткий контур нижней трети лица, контроль потоотделения и удаление тату."
    }
  };

  const quizState = { step: 0, goal: "glow", comfort: "Без реабилитации (сразу в дела)", zone: "Лицо и шея" };
  const quizSteps = $$(".quiz-step");
  const quizDots = $$(".quiz-step-dot");
  const quizBack = $("#quizBack");
  const quizReset = $("#quizReset");
  const quizResultEl = $("#quizResult");

  const renderQuiz = () => {
    quizSteps.forEach((s, i) => { s.hidden = i !== quizState.step; });
    quizDots.forEach((d, i) => {
      d.classList.toggle("is-done", i < quizState.step);
      d.classList.toggle("is-current", i === quizState.step);
    });
    if (quizBack) quizBack.hidden = quizState.step === 0 || quizState.step === 3;
    if (quizReset) quizReset.hidden = quizState.step !== 3;
    if (quizState.step === 3 && quizResultEl) {
      const rec = quizData[quizState.goal] || quizData.glow;
      const summary = `${rec.title} (${quizState.comfort}, ${quizState.zone})`;
      quizResultEl.innerHTML = `
        <div>
          <span class="eyebrow">Персональная рекомендация</span>
          <h3>${rec.title}</h3>
          <p class="section__lead" style="margin-top:8px">${rec.note}</p>
          <p style="margin:12px 0 6px;font-size:14px"><strong>Рекомендуемые технологии:</strong> ${rec.devices}</p>
          <p style="margin:0 0 6px;font-size:14px"><strong>Специалисты:</strong> ${rec.doctor}</p>
          <p style="margin:0;font-size:14px"><strong>Параметры запроса:</strong> ${quizState.comfort} · ${quizState.zone}</p>
        </div>
        <div style="background:#fff;border:1px solid var(--border);border-radius:16px;padding:18px;display:grid;gap:12px">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-3);font-weight:700">Ориентир стоимости</div>
          <div style="font-family:var(--font-serif);font-size:24px;font-weight:600;color:var(--forest);line-height:1.15">${rec.price}</div>
          <button type="button" class="btn btn--primary btn--full" data-open-booking data-prefill="${summary.replace(/"/g, "&quot;")}">Записаться по программе</button>
        </div>
      `;
    }
  };

  $$(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepIdx = Number(btn.dataset.step);
      const val = btn.dataset.val;
      if (stepIdx === 0) quizState.goal = val;
      if (stepIdx === 1) quizState.comfort = val;
      if (stepIdx === 2) quizState.zone = val;
      quizState.step = stepIdx + 1;
      renderQuiz();
    });
  });
  if (quizBack) quizBack.addEventListener("click", () => { quizState.step = Math.max(0, quizState.step - 1); renderQuiz(); });
  if (quizReset) quizReset.addEventListener("click", () => { quizState.step = 0; renderQuiz(); });

  /* 7. Interactive Visit Budget Calculator (with automatic same-day consultation savings!) */
  const calcInputs = $$("#calcList input[type='checkbox']");
  const calcTotalEl = $("#calcTotal");
  const calcSavingEl = $("#calcSaving");
  const calcBookBtn = $("#calcBookBtn");

  const updateCalc = () => {
    let sum = 0;
    const chosen = [];
    let hasConsult = false;
    let hasProc = false;
    calcInputs.forEach((cb) => {
      const wrap = cb.closest(".calc-item");
      if (wrap) wrap.classList.toggle("is-checked", cb.checked);
      if (cb.checked) {
        const price = Number(cb.dataset.price || 0);
        const isConsult = cb.dataset.id === "consult";
        if (isConsult) hasConsult = true;
        else hasProc = true;
        sum += price;
        chosen.push(cb.dataset.name);
      }
    });
    let saving = 0;
    if (hasConsult && hasProc) {
      saving = 1900; // 3 890 -> 1 990 when combined with a same-day procedure
      sum -= saving;
    }
    if (calcTotalEl) calcTotalEl.textContent = sum > 0 ? fmtRub(sum) : "0 ₽";
    if (calcSavingEl) {
      calcSavingEl.textContent = saving > 0
        ? "Учтена спеццена консультации в день процедуры: 1 990 ₽ вместо 3 890 ₽ (−1 900 ₽)"
        : chosen.length
          ? "Выбрано позиций: " + chosen.length
          : "Отметьте интересующие процедуры для расчёта";
    }
    if (calcBookBtn) {
      calcBookBtn.dataset.prefill = chosen.length
        ? `Расчёт визита (${fmtRub(sum)}): ${chosen.join(" + ")}`
        : "Первичная консультация врача-косметолога";
    }
  };
  calcInputs.forEach((cb) => cb.addEventListener("change", updateCalc));
  updateCalc();

  /* 8. Modals (Booking, Service Detail, Lightbox) */
  const bookingModal = $("#bookingModal");
  const bookingTopic = $("#bookingTopic");
  const bookingDoctor = $("#bookingDoctor");
  const bookingForm = $("#bookingForm");
  const bookingSuccess = $("#bookingSuccess");

  const serviceModal = $("#serviceModal");
  const serviceModalTitle = $("#serviceModalTitle");
  const serviceModalBody = $("#serviceModalBody");

  const lightbox = $("#lightboxModal");
  const lightboxImg = $("#lightboxImg");
  const lightboxCap = $("#lightboxCap");

  const openModal = (el) => {
    if (!el) return;
    toggleWa(false);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.body.classList.add("is-overlay-open");
  };
  const closeAllModals = () => {
    [bookingModal, serviceModal, lightbox].forEach((m) => {
      if (!m) return;
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
    document.body.classList.remove("is-overlay-open");
  };

  document.addEventListener("click", (e) => {
    const bookTrigger = e.target.closest("[data-open-booking]");
    if (bookTrigger) {
      closeAllModals();
      toggleDrawer(false);
      if (bookingForm) bookingForm.hidden = false;
      if (bookingSuccess) bookingSuccess.hidden = true;
      if (bookingTopic) bookingTopic.value = bookTrigger.dataset.prefill || "Первичная консультация врача-косметолога";
      if (bookingDoctor && bookTrigger.dataset.doctor) {
        bookingDoctor.value = bookTrigger.dataset.doctor;
      } else if (bookingDoctor) {
        bookingDoctor.value = "Любой свободный врач";
      }
      openModal(bookingModal);
      const nameInput = $("#bookingName");
      if (nameInput) setTimeout(() => nameInput.focus(), 80);
      return;
    }

    const svcTrigger = e.target.closest("[data-open-service]");
    if (svcTrigger) {
      const tpl = document.getElementById("tpl-" + svcTrigger.dataset.openService);
      if (tpl && serviceModalTitle && serviceModalBody) {
        serviceModalTitle.textContent = svcTrigger.dataset.title || "Направление";
        serviceModalBody.innerHTML = tpl.innerHTML;
        openModal(serviceModal);
      }
      return;
    }

    const lbTrigger = e.target.closest("[data-lightbox]");
    if (lbTrigger && lightboxImg && lightboxCap) {
      lightboxImg.src = lbTrigger.dataset.lightbox;
      lightboxImg.alt = lbTrigger.dataset.cap || "Интерьер Клиники ДНК Косметология";
      lightboxCap.textContent = lbTrigger.dataset.cap || "";
      openModal(lightbox);
      return;
    }

    if (e.target.closest("[data-close-modal]")) {
      closeAllModals();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      toggleDrawer(false);
      toggleWa(false);
    }
  });

  /* 9. Floating WhatsApp Write / Call Popover */
  const waFloat = $("#waFloat");
  const waFab = $("#waFab");
  const waMenu = $("#waMenu");
  const toggleWa = (open) => {
    if (!waFloat) return;
    waFloat.classList.toggle("is-open", open);
    if (waFab) waFab.setAttribute("aria-expanded", String(open));
    if (waMenu) waMenu.setAttribute("aria-hidden", String(!open));
  };
  if (waFab) {
    waFab.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWa(!waFloat.classList.contains("is-open"));
    });
  }
  const waClose = $("#waClose");
  if (waClose) waClose.addEventListener("click", () => toggleWa(false));
  document.addEventListener("click", (e) => {
    if (waFloat && waFloat.classList.contains("is-open") && !e.target.closest("#waFloat")) {
      toggleWa(false);
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = ($("#bookingName")?.value || "").trim();
      const phone = ($("#bookingPhone")?.value || "").trim();
      const topic = (bookingTopic?.value || "").trim();
      const doc = (bookingDoctor?.value || "").trim();
      const channel = ($("#bookingChannel")?.value || "phone");
      if (!phone) return;
      const msg = `Здравствуйте! Хочу записаться в «ДНК Косметология» (Дубна, Понтекорво 19).\nИмя: ${name || "не указано"}\nТелефон: ${phone}\nУслуга: ${topic}\nСпециалист: ${doc}`;
      const waUrl = "https://wa.me/79251189995?text=" + encodeURIComponent(msg);
      const tgUrl = "https://t.me/dnkcliniccosmetology";

      bookingForm.hidden = true;
      if (bookingSuccess) {
        bookingSuccess.hidden = false;
        bookingSuccess.innerHTML = `
          <div class="form-ok">
            <strong style="display:block;font-size:17px;color:var(--forest);margin-bottom:6px">Заявка подготовлена!</strong>
            <p style="margin:0 0 12px">Администратор отделения «ДНК Косметология» свяжется с вами по номеру <strong>${phone}</strong> в рабочие часы (Пн–Пт 08:00–20:00, Сб–Вс 08:00–17:00).</p>
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--ink-2)"><strong>Выбранный запрос:</strong> ${topic}<br><strong>Специалист:</strong> ${doc}</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn--primary btn--sm" href="${waUrl}" target="_blank" rel="noopener">Отправить сразу в WhatsApp ↗</a>
              <a class="btn btn--outline btn--sm" href="${tgUrl}" target="_blank" rel="noopener">Написать в Telegram ↗</a>
              <a class="btn btn--outline btn--sm" href="tel:+79251189995">Позвонить +7 (925) 118-99-95</a>
            </div>
          </div>
        `;
      }
      if (channel === "whatsapp") {
        window.open(waUrl, "_blank", "noopener");
      }
    });
  }
})();
