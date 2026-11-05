(function () {
  'use strict';

  var tabs = document.querySelectorAll('.tab');
  var panels = document.querySelectorAll('.tab-panel');
  function setActiveTab(index) {
    tabs.forEach(function (tab, i) {
      var selected = i === index;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel, i) {
      var active = i === index;
      panel.classList.toggle('is-active', active);
      panel.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      setActiveTab(index);
    });
    tab.addEventListener('keydown', function (e) {
      var next;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        next = (index + 1) % tabs.length;
        tabs[next].focus();
        setActiveTab(next);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        next = (index - 1 + tabs.length) % tabs.length;
        tabs[next].focus();
        setActiveTab(next);
      } else if (e.key === 'Home') {
        e.preventDefault();
        tabs[0].focus();
        setActiveTab(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        var last = tabs.length - 1;
        tabs[last].focus();
        setActiveTab(last);
      }
    });
  });

  var translations = {
    en: {
      pageTitle: 'Julian C. — Developer Portfolio',
      handle: 'UX / UI / WEB DEV',
      bio: 'Web designer and developer. Building Zaldo to simplify personal finances for Costa Ricans. Founder of Dieresis, where we design and build turnkey websites and web apps.',
      emailLabel: 'Email',
      tabProjects: 'Projects',
      tabContact: 'Contact',
      tagFintech: 'Fintech',
      tagAgency: 'Web Agency',
      descZaldo: "Turns your bank's email alerts into automatic expense tracking. Smart categories, spending limits, and clear monthly reports — no spreadsheets.",
      descDieresis: 'Custom web design and development: from agile landing pages to fully tailored, scalable websites.',
      live: 'Live',
      footer: 'ALL RIGHTS RESERVED, 2026, JULIAN CABADA',
      verified: 'Verified account',
      socialAria: 'Social links',
      emailAria: 'Email',
      tabsAria: 'Profile sections',
      openZaldo: 'Open Zaldo',
      openDieresis: 'Open Dieresis',
      langAria: 'Language'
    },
    es: {
      pageTitle: 'Julian C. — Portafolio de desarrollador',
      handle: 'UX / UI / WEB DEV',
      bio: 'Diseñador y desarrollador web. Construyendo Zaldo para simplificar las finanzas personales de los ticos. Fundador de Dieresis, diseñamos y desarrollamos sitios y aplicaciones web llave en mano.',
      emailLabel: 'Correo',
      tabProjects: 'Proyectos',
      tabContact: 'Contacto',
      tagFintech: 'Fintech',
      tagAgency: 'Agencia web',
      descZaldo: 'Convierte los correos de tu banco en control de gastos automático. Categorías inteligentes, límites de gasto y reportes mensuales claros — sin hojas de Excel.',
      descDieresis: 'Diseño y desarrollo web a medida: desde landing pages ágiles hasta sitios web escalables y personalizados.',
      live: 'En vivo',
      footer: 'TODOS LOS DERECHOS RESERVADOS, 2026, JULIAN CABADA',
      verified: 'Cuenta verificada',
      socialAria: 'Enlaces sociales',
      emailAria: 'Correo',
      tabsAria: 'Secciones del perfil',
      openZaldo: 'Abrir Zaldo',
      openDieresis: 'Abrir Dieresis',
      langAria: 'Idioma'
    }
  };

  var langButtons = document.querySelectorAll('.lang-btn');
  var langToggle = document.querySelector('.lang-toggle');
  var storedLang = null;

  try {
    storedLang = localStorage.getItem('lang');
  } catch (e) {}

  var currentLang = storedLang === 'es' || storedLang === 'en'
    ? storedLang
    : 'es';

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.en;
    currentLang = lang;

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] != null) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] != null) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] != null) el.setAttribute('alt', dict[key]);
    });

    if (langToggle && dict.langAria) {
      langToggle.setAttribute('aria-label', dict.langAria);
    }

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  applyLanguage(currentLang);

})();
