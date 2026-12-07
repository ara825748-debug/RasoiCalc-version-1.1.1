/* ===========================================================
   RasoiCalc – language switch (English / हिंदी)
   Needs hindi.js (the word lists). Load it BEFORE script.js.

   lang.get()                -> 'en' or 'hi'
   lang.t('key', {x: 1})     -> screen / PDF text in the current language
   lang.dish('Gulab Jamun')  -> डिश का नाम (English name if no Hindi word)
   lang.category(...)  lang.ingredient(key, englishFallback)  lang.unit('kg')
   =========================================================== */
(function () {
  'use strict';

  const EN = {
    lblCaterer: "Caterer's Name:",
    lblClient: "Client's Name:",
    lblAddress: "Client's Address:",
    lblInclude: 'Also generate ingredient list invoice',
    lblPeople: 'Number of people:',
    phCaterer: 'e.g. Shahi Rasoi Caterers',
    phClient: 'e.g. Ramesh Sharma',
    phAddress: 'e.g. B-42, Green Park Extension, New Delhi',
    btnSubmit: 'Submit',
    btnEdit: 'Edit',
    btnDone: 'Done',
    editHint: 'Edit mode: changes update the overall list and both PDFs',
    btnMenuPdf: 'Download Catering Menu PDF',
    btnIngPdf: 'Download Ingredient List PDF',
    toggleLabel: 'Language',

    overall: 'Over All Ingredients',
    allRemoved: 'All dishes have been removed. Select dishes and press Submit to start again.',
    delDishBtn: 'Delete dish',
    btnOk: 'OK',
    btnCancel: 'Cancel',
    btnDelete: 'Delete',
    dlgNotice: 'Notice',
    dlgConfirm: 'Are you sure?',
    dlgMissingTitle: 'Missing details',
    dlgMissingMsg: "Please fill in the caterer's name, client's name and client's address.",
    dlgPeopleTitle: 'Number of people',
    dlgPeopleMsg: 'Please enter the number of people (at least 1).',
    dlgNoDishTitle: 'No dish selected',
    dlgNoDishMsg: 'Please select at least one dish.',
    dlgNothingTitle: 'Nothing to download',
    dlgNothingMsg: 'Please fill in the form, select at least one dish and press Submit first.',
    dlgLibTitle: 'PDF library not loaded',
    dlgLibMsg: 'Please check your internet connection and reload the page.',
    dlgDelDishTitle: 'Delete dish?',
    dlgDelDishMsg: 'Remove "{name}" and all its ingredients from this order?',
    dlgDelIngTitle: 'Delete ingredient?',
    dlgDelIngMsg: 'Remove "{ing}" from {dish}?',

    // PDFs
    pdfMenuTitle: 'Catering Menu Sheet',
    pdfIngTitle: 'Ingredient List Invoice',
    pdfCaterer: 'CATERER',
    pdfClientName: 'Client Name',
    pdfClientAddr: 'Client / Event Address',
    pdfGuests: 'Guests',
    pdfSelectedMenu: 'Selected Menu',
    pdfItem: '{n} item',
    pdfItems: '{n} items',
    pdfIngredient: '{n} ingredient',
    pdfIngredients: '{n} ingredients',
    pdfCont: '(cont.)',
    pdfClientColon: 'Client:',
    pdfAddressColon: 'Address:',
    pdfGuestsColon: 'Guests:',
    pdfDateColon: 'Date:',
    pdfPage: 'Page {i} of {n}',
    pdfFooter: "RasoiCalc  -  Plan the menu, we'll do the maths",
  };

  const HIUI = {
    lblCaterer: 'केटरर का नाम:',
    lblClient: 'ग्राहक का नाम:',
    lblAddress: 'ग्राहक का पता:',
    lblInclude: 'सामग्री सूची इनवॉइस भी बनाएँ',
    lblPeople: 'लोगों की संख्या:',
    phCaterer: 'जैसे: शाही रसोई केटरर्स',
    phClient: 'जैसे: रमेश शर्मा',
    phAddress: 'जैसे: बी-42, ग्रीन पार्क एक्सटेंशन, नई दिल्ली',
    btnSubmit: 'सबमिट करें',
    btnEdit: 'एडिट',
    btnDone: 'हो गया',
    editHint: 'एडिट मोड: बदलाव कुल सामग्री और दोनों PDF में दिखेंगे',
    btnMenuPdf: 'केटरिंग मेन्यू PDF डाउनलोड करें',
    btnIngPdf: 'सामग्री सूची PDF डाउनलोड करें',
    toggleLabel: 'भाषा',

    overall: 'कुल सामग्री',
    allRemoved: 'सभी डिश हटा दी गई हैं। दोबारा शुरू करने के लिए डिश चुनें और सबमिट करें।',
    delDishBtn: 'डिश हटाएँ',
    btnOk: 'ठीक है',
    btnCancel: 'रद्द करें',
    btnDelete: 'हटाएँ',
    dlgNotice: 'सूचना',
    dlgConfirm: 'क्या आप निश्चित हैं?',
    dlgMissingTitle: 'जानकारी अधूरी है',
    dlgMissingMsg: 'कृपया केटरर का नाम, ग्राहक का नाम और ग्राहक का पता भरें।',
    dlgPeopleTitle: 'लोगों की संख्या',
    dlgPeopleMsg: 'कृपया लोगों की संख्या भरें (कम से कम 1)।',
    dlgNoDishTitle: 'कोई डिश नहीं चुनी',
    dlgNoDishMsg: 'कृपया कम से कम एक डिश चुनें।',
    dlgNothingTitle: 'डाउनलोड के लिए कुछ नहीं है',
    dlgNothingMsg: 'कृपया फ़ॉर्म भरें, कम से कम एक डिश चुनें और पहले सबमिट करें।',
    dlgLibTitle: 'PDF लाइब्रेरी लोड नहीं हुई',
    dlgLibMsg: 'कृपया इंटरनेट कनेक्शन जाँचें और पेज दोबारा खोलें।',
    dlgDelDishTitle: 'डिश हटाएँ?',
    dlgDelDishMsg: 'इस ऑर्डर से "{name}" और उसकी सारी सामग्री हटाएँ?',
    dlgDelIngTitle: 'सामग्री हटाएँ?',
    dlgDelIngMsg: '{dish} से "{ing}" हटाएँ?',

    pdfMenuTitle: 'केटरिंग मेन्यू शीट',
    pdfIngTitle: 'सामग्री सूची इनवॉइस',
    pdfCaterer: 'केटरर',
    pdfClientName: 'ग्राहक का नाम',
    pdfClientAddr: 'ग्राहक / कार्यक्रम का पता',
    pdfGuests: 'मेहमान',
    pdfSelectedMenu: 'चयनित मेन्यू',
    pdfItem: '{n} आइटम',
    pdfItems: '{n} आइटम',
    pdfIngredient: '{n} सामग्री',
    pdfIngredients: '{n} सामग्री',
    pdfCont: '(जारी)',
    pdfClientColon: 'ग्राहक:',
    pdfAddressColon: 'पता:',
    pdfGuestsColon: 'मेहमान:',
    pdfDateColon: 'तारीख:',
    pdfPage: 'पृष्ठ {i} / {n}',
    pdfFooter: 'RasoiCalc  -  मेन्यू आप चुनिए, हिसाब हम करेंगे',
  };

  const STORAGE_KEY = 'rasoicalc.lang';
  let current = 'en';
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'hi') current = 'hi';
  } catch (e) {}

  const isHi = () => current === 'hi';

  function t(key, params) {
    let text = (isHi() ? HIUI[key] : EN[key]) || EN[key] || key;
    if (params) {
      Object.keys(params).forEach((p) => {
        text = text.split('{' + p + '}').join(params[p]);
      });
    }
    return text;
  }

  const pick = (table, key, fallback) =>
    isHi() && table && table[key] ? table[key] : fallback !== undefined ? fallback : key;

  const lang = {
    get: () => current,
    isHindi: isHi,
    t,
    dish: (label) => pick(HI.dishes, label),
    category: (name) => pick(HI.categories, name),
    ingredient: (key, englishFallback) => pick(HI.ingredients, key, englishFallback),
    unit: (u) => pick(HI.units, u),
    set(next) {
      current = next === 'hi' ? 'hi' : 'en';
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch (e) {}
      apply();
      document.dispatchEvent(new CustomEvent('langchange', { detail: current }));
    },
  };
  window.lang = lang;

  /* ---------- screen text ---------- */

  // remember the English text of every category and dish once
  document.querySelectorAll('details > summary').forEach((s) => {
    s.dataset.en = s.textContent.replace(/\s+/g, ' ').trim();
  });
  document.querySelectorAll('.options label').forEach((label) => {
    const node = [...label.childNodes].find(
      (n) => n.nodeType === 3 && n.nodeValue.trim(),
    );
    if (!node) return;
    label.dataset.en = node.nodeValue.replace(/\s+/g, ' ').trim();
    label._textNode = node;
  });

  function apply() {
    document.documentElement.lang = isHi() ? 'hi' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('details > summary').forEach((s) => {
      s.textContent = lang.category(s.dataset.en);
    });
    document.querySelectorAll('.options label').forEach((label) => {
      if (label._textNode) label._textNode.nodeValue = ' ' + lang.dish(label.dataset.en);
    });

    const toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(isHi()));
      toggle.setAttribute('aria-label', t('toggleLabel') + ': ' + (isHi() ? 'हिंदी' : 'English'));
      toggle.querySelectorAll('.lang-opt').forEach((o) => {
        o.classList.toggle('active', o.dataset.lang === current);
      });
    }
  }

  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.addEventListener('click', () => lang.set(isHi() ? 'en' : 'hi'));

  apply();
})();
