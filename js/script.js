'use strict';

document.addEventListener('DOMContentLoaded', function () {
  initBurgerMenu();
  initSearch();
  initHeroSlider();
  initTabs();
  initAccordion();
});

/* Бургер-меню в шапке */
function initBurgerMenu() {
  var burger = document.querySelector('.header-menu');
  var nav = document.querySelector('.header-nav');

  if (!burger || !nav) return;

  var navLinks = nav.querySelectorAll('.header-link');

  function setMenuState(isOpen) {
    burger.classList.toggle('header-menu--active', isOpen);
    nav.classList.toggle('header-nav--active', isOpen);
    document.body.classList.toggle('stop-scroll', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  }

  burger.addEventListener('click', function () {
    setMenuState(!burger.classList.contains('header-menu--active'));
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuState(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && burger.classList.contains('header-menu--active')) {
      setMenuState(false);
      burger.focus();
    }
  });
}

/* Раскрывающаяся форма поиска */
function initSearch() {
  var toggle = document.querySelector('.header-search');
  var form = document.querySelector('.search-form');
  var closeBtn = document.querySelector('.header-search-close');
  var input = document.querySelector('.header-search-text');

  if (!toggle || !form || !closeBtn) return;

  function setSearchState(isOpen) {
    form.classList.toggle('search-form--active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      if (input) input.focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setSearchState(!form.classList.contains('search-form--active'));
  });

  closeBtn.addEventListener('click', function () {
    setSearchState(false);
  });

  form.addEventListener('submit', function (event) {
    if (input && !input.value.trim()) {
      event.preventDefault();
      input.focus();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && form.classList.contains('search-form--active')) {
      setSearchState(false);
    }
  });
}

/* Слайдер в hero-блоке */
function initHeroSlider() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.hero-skrit', {
    speed: 300,
    loop: true,
    pagination: {
      el: '.hero-pagination',
      type: 'bullets',
      clickable: true,
    },
  });
}

/* Табы «Как мы работаем» */
function initTabs() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.how-line'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.tabs-item'));
  var list = document.querySelector('.how-list');

  if (!tabs.length || !panels.length || !list) return;

  function activateTab(tab) {
    var path = tab.dataset.path;

    tabs.forEach(function (item) {
      var isActive = item === tab;
      item.classList.toggle('tabs-nav__btn--active', isActive);
      item.setAttribute('aria-selected', String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach(function (panel) {
      panel.classList.toggle('tabs-item--active', panel.dataset.target === path);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateTab(tab);
    });
  });

  list.addEventListener('keydown', function (event) {
    var current = tabs.indexOf(document.activeElement);

    if (current === -1) return;

    var nextIndex = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (current + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (current - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    tabs[nextIndex].focus();
    activateTab(tabs[nextIndex]);
  });
}

/* Аккордеон «Часто задаваемые вопросы» */
function initAccordion() {
  if (typeof Accordion === 'undefined') return;

  new Accordion('.accordion-list', {
    elementClass: 'accordion',
    triggerClass: 'faq__btn',
    panelClass: 'accordion__content',
    activeClass: 'accordion--active',
    ariaEnabled: true,
    showMultiple: false,
  });
}
