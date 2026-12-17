(function () {
  'use strict';

  /* --- 1. MOBIL MENYU --- */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
    navMenu.classList.toggle('is-open', isOpen);
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        menuToggle.getAttribute('aria-expanded') === 'true' &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* --- 2. PORTFOLIO SARALASH --- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const workCards = document.querySelectorAll('.work-card');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const selected = tab.getAttribute('data-filter');

      filterTabs.forEach(function (btn) {
        const isCurrent = btn === tab;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      workCards.forEach(function (card) {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const shouldShow = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  /* --- 3. LOYIHA TAFSILOTLARI OYNASI (MODAL) --- */
  const CASE_STUDIES = {
    quvvat: {
      category: 'Brending va mobil ilova',
      title: 'Quvvat — Elektr quvvatlash tarmog‘i',
      client: 'Quvvat Energy',
      duration: '6 hafta',
      result: '+44% faol haydovchilar',
      serviceValue: 'mobile',
      challenge:
        'Haydovchilar bo‘sh quvvatlash nuqtasini topish va to‘lovni tez amalga oshirishda bir nechta murakkab bosqichlardan o‘tishga majbur bo‘layotgan edi.',
      solution:
        'Xarita va zaxira qilish oqimini uchta qadamga qisqartirdik, shoxobchalar bandligini real vaqt rang belgisi bilan ko‘rsatdik va yagona brend belgisini yaratdik.',
      deliverables: [
        'Logotip va rang tizimi',
        'iOS va Android ilova maketlari',
        'Bekat terminali ekrani',
        'Komponentlar kutubxonasi'
      ]
    },
    yolchi: {
      category: 'Veb-platforma',
      title: 'Yo‘lchi — Yuk tashish boshqaruv tizimi',
      client: 'Yo‘lchi Logistika',
      duration: '7 hafta',
      result: 'Hujjat rasmiylashtirish 2 barobar tezlashdi',
      serviceValue: 'website',
      challenge:
        'Dispetcherlar katta jadvallar orasida kerakli reys va yuk holatini topishga ko‘p vaqt sarflab, xatolarga yo‘l qo‘yayotgan edi.',
      solution:
        'Asosiy ekranni uchta ustuvor bo‘limga ajratdik, tezkor qidiruv va holat belgilari tizimini joriy qilib, barcha jadvallarni bitta ko‘rinishga keltirdik.',
      deliverables: [
        'Foydalanuvchi rollari xaritasi',
        'Boshqaruv paneli maketlari',
        'Hisobotlar va jadval tuzilmasi',
        'Dasturchilar uchun qo‘llanma'
      ]
    },
    sabo: {
      category: 'Elektron tijorat',
      title: 'Sabo Botanika — Tabiiy parvarish do‘koni',
      client: 'Sabo Botanika',
      duration: '5 hafta',
      result: '+38% onlayn savdo ulushi',
      serviceValue: 'branding',
      challenge:
        'Mahsulotlar tabiiy tarkibi va hashamatli ko‘rinishi onlayn katalogda yetarlicha ochib berilmagan, buyurtma sahifasi esa cho‘zilib ketgan edi.',
      solution:
        'Yumshoq tabiiy ranglar va yirik mahsulot tasvirlari bilan katalog yaratdik, savatcha va yetkazib berish tanlovini bitta ixcham oynaga jamladik.',
      deliverables: [
        'Qadoq va yorliq dizayni',
        'Onlayn do‘kon veb-maketlari',
        'Mobil xarid ko‘rinishi',
        'Ijtimoiy tarmoq shablonlari'
      ]
    },
    tolovchi: {
      category: 'Moliyaviy mobil ilova',
      title: 'To‘lovchi — Kundalik to‘lovlar ilovasi',
      client: 'To‘lovchi MChJ',
      duration: '8 hafta',
      result: 'O‘tkazma vaqti 12 soniyagacha qisqardi',
      serviceValue: 'mobile',
      challenge:
        'Foydalanuvchilar ko‘p ishlatadigan kommunal va karta o‘tkazmalari menyular ichida yashiringan, bosh ekran esa ortiqcha bannerlar bilan to‘lgan edi.',
      solution:
        'Eng ko‘p ishlatiladigan amallarni bosh ekranning yuqori qismiga chiqardik, xarajatlar tahlilini tushunarli grafiklar bilan boyitdik.',
      deliverables: [
        '42 ta mobil ekran maketi',
        'Interaktiv bosiladigan prototip',
        'Belgilar va illyustratsiyalar',
        'Dizayn tizimi hujjati'
      ]
    },
    memor: {
      category: 'Brending va veb-sayt',
      title: 'Me’mor — Qurilish va loyihalash byurosi',
      client: 'Me’mor Byuro',
      duration: '4 hafta',
      result: '2.3 barobar ko‘proq loyiha so‘rovlari',
      serviceValue: 'website',
      challenge:
        'Byuroning yirik me’moriy ishlari eski saytda sifatsiz ko‘rinar, mijozlar loyiha chizmalari va qavat rejalarini qulay ko‘ra olmas edi.',
      solution:
        'Keng bo‘shliqlar, aniq panjara va qavat rejalarini solishtirish blokiga ega taqdimot saytini hamda bosma katalog uslubini ishlab chiqdik.',
      deliverables: [
        'Korporativ uslub qo‘llanmasi',
        'Kompaniya veb-sayti dizayni',
        'Loyiha taqdimot katalogi',
        'Bosma materiallar maketi'
      ]
    },
    kitobxon: {
      category: 'Mobil ilova va katalog',
      title: 'Kitobxon — Audio va elektron kitoblar',
      client: 'Kitobxon Nashriyoti',
      duration: '6 hafta',
      result: 'Kunlik tinglash davomiyligi +52%',
      serviceValue: 'mobile',
      challenge:
        'O‘quvchilar matn o‘lchamini sozlash va audio pleyerda boblar orasida o‘tishda qiynalayotgan edi.',
      solution:
        'O‘qish va tinglash rejimlarini bitta tugma bilan almashtirish imkonini yaratdik, tungi o‘qish uchun ko‘zni asraydigan rang tartibini qo‘shdik.',
      deliverables: [
        'Mobil ilova interfeysi',
        'Audio pleyer va o‘quvchi oynasi',
        'Obuna sahifasi dizayni',
        'Veb-katalog ko‘rinishi'
      ]
    }
  };

  const caseModal = document.getElementById('caseModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalDuration = document.getElementById('modalDuration');
  const modalResult = document.getElementById('modalResult');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalDeliverables = document.getElementById('modalDeliverables');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalSecondaryClose = document.getElementById('modalSecondaryClose');
  const modalOrderBtn = document.getElementById('modalOrderBtn');

  let activeCaseId = null;
  let lastFocusedTrigger = null;

  function openCaseModal(caseId, triggerEl) {
    const item = CASE_STUDIES[caseId];
    if (!item || !caseModal) return;

    activeCaseId = caseId;
    lastFocusedTrigger = triggerEl || null;

    modalCategory.textContent = item.category;
    modalTitle.textContent = item.title;
    modalClient.textContent = item.client;
    modalDuration.textContent = item.duration;
    modalResult.textContent = item.result;
    modalChallenge.textContent = item.challenge;
    modalSolution.textContent = item.solution;

    modalDeliverables.innerHTML = '';
    item.deliverables.forEach(function (label) {
      const li = document.createElement('li');
      li.textContent = label;
      modalDeliverables.appendChild(li);
    });

    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeCaseModal() {
    if (!caseModal || caseModal.hidden) return;
    caseModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-case-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const caseId = btn.getAttribute('data-case-id');
      openCaseModal(caseId, btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCaseModal);
  if (modalSecondaryClose) modalSecondaryClose.addEventListener('click', closeCaseModal);

  if (caseModal) {
    caseModal.addEventListener('click', function (event) {
      if (event.target === caseModal) {
        closeCaseModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && caseModal && !caseModal.hidden) {
      closeCaseModal();
    }
  });

  /* --- 4. LOYIHA HAJMI VA NARX HISOBLAGICHI --- */
  const SERVICE_CONFIG = {
    website: {
      label: 'Veb-sayt dizayni',
      baseMin: 12,
      baseMax: 16,
      weeksMin: 2,
      weeksMax: 3,
      deliverables: [
        'Bozor va raqobatchilar tahlili',
        'Kompyuter va telefon ekranlari maketi',
        'Dasturchilar uchun tartibli komponentlar'
      ]
    },
    branding: {
      label: 'Brending va uslub',
      baseMin: 10,
      baseMax: 14,
      weeksMin: 2,
      weeksMax: 3,
      deliverables: [
        'Logotip va belgilar majmuasi',
        'Ranglar va shriftlar qoidasi',
        'Brend qo‘llanmasi va bosma maketlar'
      ]
    },
    mobile: {
      label: 'Mobil ilova interfeysi',
      baseMin: 18,
      baseMax: 24,
      weeksMin: 3,
      weeksMax: 5,
      deliverables: [
        'Foydalanuvchi harakat yo‘llari xaritasi',
        'iOS va Android ekran maketlari',
        'Holatlar va tugmalar tizimi'
      ]
    },
    complex: {
      label: 'Kompleks brend va mahsulot',
      baseMin: 28,
      baseMax: 36,
      weeksMin: 5,
      weeksMax: 7,
      deliverables: [
        'To‘liq brend uslubi va logotip',
        'Veb-sayt va mobil ilova interfeysi',
        'Yagona dizayn tizimi kutubxonasi'
      ]
    }
  };

  const SCALE_MULT = {
    compact: { label: 'Ixcham', factor: 0.75, weekDelta: 0 },
    standard: { label: 'Standart', factor: 1, weekDelta: 1 },
    extended: { label: 'Kengaytirilgan', factor: 1.45, weekDelta: 2 }
  };

  const ADDON_CONFIG = {
    copywriting: { label: 'O‘zbek tilida matn va sarlavhalar', price: 3, weeks: 1 },
    prototype: { label: 'Interaktiv bosiladigan prototip', price: 2, weeks: 0 },
    supervision: { label: 'Ishga tushirishda mualliflik nazorati', price: 4, weeks: 1 }
  };

  const calcState = {
    service: 'website',
    scale: 'standard',
    addons: ['prototype']
  };

  const calcServiceButtons = document.querySelectorAll('#calcServiceGroup .calc-pill');
  const calcScaleButtons = document.querySelectorAll('#calcScaleGroup .scale-card');
  const calcAddonCheckboxes = document.querySelectorAll('#calcAddonsGroup input[type="checkbox"]');
  const calcPriceEl = document.getElementById('calcPrice');
  const calcDurationEl = document.getElementById('calcDuration');
  const calcDeliverablesEl = document.getElementById('calcDeliverables');
  const calcResetBtn = document.getElementById('calcResetBtn');
  const applyEstimateBtn = document.getElementById('applyEstimateBtn');

  function updateCalculator() {
    const svc = SERVICE_CONFIG[calcState.service];
    const scl = SCALE_MULT[calcState.scale];
    if (!svc || !scl) return;

    let priceMin = Math.round(svc.baseMin * scl.factor);
    let priceMax = Math.round(svc.baseMax * scl.factor);
    let weeksMin = svc.weeksMin + scl.weekDelta;
    let weeksMax = svc.weeksMax + scl.weekDelta;

    const listItems = svc.deliverables.slice();

    calcState.addons.forEach(function (addonKey) {
      const addon = ADDON_CONFIG[addonKey];
      if (addon) {
        priceMin += addon.price;
        priceMax += addon.price;
        weeksMin += addon.weeks;
        weeksMax += addon.weeks;
        listItems.push(addon.label);
      }
    });

    if (calcPriceEl) {
      calcPriceEl.textContent = priceMin + ' – ' + priceMax + ' mln so‘m';
    }
    if (calcDurationEl) {
      calcDurationEl.textContent = weeksMin + ' – ' + weeksMax + ' hafta';
    }
    if (calcDeliverablesEl) {
      calcDeliverablesEl.innerHTML = '';
      listItems.forEach(function (text) {
        const li = document.createElement('li');
        li.textContent = text;
        calcDeliverablesEl.appendChild(li);
      });
    }
  }

  calcServiceButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      calcState.service = btn.getAttribute('data-service');
      calcServiceButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateCalculator();
    });
  });

  calcScaleButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      calcState.scale = btn.getAttribute('data-scale');
      calcScaleButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateCalculator();
    });
  });

  calcAddonCheckboxes.forEach(function (checkbox) {
    checkbox.addEventListener('change', function () {
      calcState.addons = Array.from(calcAddonCheckboxes)
        .filter(function (cb) { return cb.checked; })
        .map(function (cb) { return cb.value; });
      updateCalculator();
    });
  });

  if (calcResetBtn) {
    calcResetBtn.addEventListener('click', function () {
      calcState.service = 'website';
      calcState.scale = 'standard';
      calcState.addons = [];

      calcServiceButtons.forEach(function (b) {
        const active = b.getAttribute('data-service') === 'website';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      calcScaleButtons.forEach(function (b) {
        const active = b.getAttribute('data-scale') === 'standard';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      calcAddonCheckboxes.forEach(function (cb) {
        cb.checked = false;
      });
      updateCalculator();
      showToast('Hisoblagich parametrlari tozalandi.');
    });
  }

  /* --- 5. FORMA VA TOAST BILDIRISHNOMA --- */
  const projectForm = document.getElementById('projectForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessText = document.getElementById('formSuccessText');
  const newInquiryBtn = document.getElementById('newInquiryBtn');

  const nameInput = document.getElementById('zd-name');
  const phoneInput = document.getElementById('zd-phone');
  const typeSelect = document.getElementById('zd-type');
  const msgInput = document.getElementById('zd-msg');

  const errName = document.getElementById('err-name');
  const errPhone = document.getElementById('err-phone');
  const errMsg = document.getElementById('err-msg');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 3600);
  }

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function validateForm() {
    let valid = true;

    const nameVal = nameInput ? nameInput.value.trim() : '';
    if (nameVal.length < 2) {
      setFieldError(nameInput, errName, 'Iltimos, kamida 2 ta harfdan iborat ismingizni kiriting.');
      valid = false;
    } else {
      setFieldError(nameInput, errName, '');
    }

    const phoneVal = phoneInput ? phoneInput.value.trim() : '';
    const digitsCount = phoneVal.replace(/\D/g, '').length;
    const isTelegram = /^@[a-zA-Z0-9_]{4,}$/.test(phoneVal);
    if (!isTelegram && digitsCount < 9) {
      setFieldError(phoneInput, errPhone, 'Telefon raqamini (kamida 9 ta raqam) yoki @foydalanuvchi nomini kiriting.');
      valid = false;
    } else {
      setFieldError(phoneInput, errPhone, '');
    }

    const msgVal = msgInput ? msgInput.value.trim() : '';
    if (msgVal.length < 8) {
      setFieldError(msgInput, errMsg, 'Loyiha haqida kamida bir jumla (8 ta belgi) yozing.');
      valid = false;
    } else {
      setFieldError(msgInput, errMsg, '');
    }

    return valid;
  }

  [
    { input: nameInput, err: errName },
    { input: phoneInput, err: errPhone },
    { input: msgInput, err: errMsg }
  ].forEach(function (pair) {
    if (pair.input) {
      pair.input.addEventListener('input', function () {
        if (pair.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(pair.input, pair.err, '');
        }
      });
    }
  });

  if (projectForm) {
    projectForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validateForm()) {
        showToast('Iltimos, ajratilgan maydonlarni to‘g‘ri to‘ldiring.');
        return;
      }

      const clientName = nameInput.value.trim();
      const selectedText = typeSelect.options[typeSelect.selectedIndex].text;

      projectForm.hidden = true;
      if (formSuccess) {
        if (formSuccessText) {
          formSuccessText.textContent =
            'Rahmat, ' +
            clientName +
            '! "' +
            selectedText +
            '" yo‘nalishi bo‘yicha arizangiz qabul qilindi. 24 soat ichida aloqaga chiqamiz.';
        }
        formSuccess.hidden = false;
      }
      showToast('Arizangiz muvaffaqiyatli yuborildi.');
    });
  }

  if (newInquiryBtn) {
    newInquiryBtn.addEventListener('click', function () {
      if (projectForm) {
        projectForm.reset();
        projectForm.hidden = false;
      }
      if (formSuccess) formSuccess.hidden = true;
      setFieldError(nameInput, errName, '');
      setFieldError(phoneInput, errPhone, '');
      setFieldError(msgInput, errMsg, '');
      if (nameInput) nameInput.focus();
    });
  }

  if (applyEstimateBtn) {
    applyEstimateBtn.addEventListener('click', function () {
      if (projectForm && projectForm.hidden && newInquiryBtn) {
        newInquiryBtn.click();
      }
      if (typeSelect) {
        typeSelect.value = calcState.service;
      }
      const scaleLabel = SCALE_MULT[calcState.scale].label;
      const addonNames = calcState.addons
        .map(function (key) { return ADDON_CONFIG[key].label; })
        .join(', ');
      const priceStr = calcPriceEl ? calcPriceEl.textContent : '';
      const durStr = calcDurationEl ? calcDurationEl.textContent : '';

      if (msgInput) {
        msgInput.value =
          'Hisoblagich natijasi: ' +
          SERVICE_CONFIG[calcState.service].label +
          ', hajm: ' +
          scaleLabel +
          (addonNames ? ', qo‘shimcha: ' + addonNames : '') +
          '. Taxminiy byudjet: ' +
          priceStr +
          ' (' +
          durStr +
          ').';
        setFieldError(msgInput, errMsg, '');
      }

      const formSection = document.getElementById('loyiha');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(function () {
        if (nameInput) nameInput.focus();
      }, 350);
      showToast('Hisob natijasi ariza maydoniga o‘tkazildi.');
    });
  }

  if (modalOrderBtn) {
    modalOrderBtn.addEventListener('click', function () {
      const item = CASE_STUDIES[activeCaseId];
      closeCaseModal();
      if (!item) return;

      if (projectForm && projectForm.hidden && newInquiryBtn) {
        newInquiryBtn.click();
      }
      if (typeSelect && item.serviceValue) {
        typeSelect.value = item.serviceValue;
      }
      if (msgInput) {
        msgInput.value =
          '"' + item.title + '" loyihasi kabi yechim buyurtma qilmoqchiman.';
        setFieldError(msgInput, errMsg, '');
      }
      const formSection = document.getElementById('loyiha');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(function () {
        if (nameInput) nameInput.focus();
      }, 350);
    });
  }

  /* Boshlang‘ich hisobni chiqarish */
  updateCalculator();
})();
