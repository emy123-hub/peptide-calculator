(function () {
  'use strict';

  var SITE_PAGES = [
    {
      url: 'index.html',
      title: 'Peptide Calculator, 3-Step Syringe Units | MyPeptideMath',
      label: 'Calculator',
      keywords: 'peptide calculator reconstitution syringe units dosage math mcg mg mL U-100 U-50 U-40 vials doses'
    },
    {
      url: 'bpc-157.html',
      title: 'BPC-157 Dosage Calculator – How Many Units to Draw',
      label: 'Calculator',
      keywords: 'bpc-157 bpc 157 dosage calculator 5 mg 10 mg units draw reconstitution'
    },
    {
      url: 'tb-500.html',
      title: 'TB-500 Dosage Calculator – How Many Units to Draw',
      label: 'Calculator',
      keywords: 'tb-500 tb 500 tb500 dosage calculator 5 mg 10 mg units draw reconstitution'
    },
    {
      url: 'semaglutide.html',
      title: 'Semaglutide Dosage Calculator – How Many Units to Draw',
      label: 'Calculator',
      keywords: 'semaglutide dosage calculator 2 mg 5 mg 10 mg units draw reconstitution'
    },
    {
      url: 'tirzepatide.html',
      title: 'Tirzepatide Dosage Calculator – How Many Units to Draw',
      label: 'Calculator',
      keywords: 'tirzepatide dosage calculator 10 mg 20 mg 30 mg units draw reconstitution'
    },
    {
      url: 'retatrutide.html',
      title: 'Retatrutide Dosage Calculator | MyPeptideMath',
      label: 'Calculator',
      keywords: 'retatrutide dosage calculator 5 mg 10 mg 20 mg units draw reconstitution'
    },
    {
      url: 'cjc-1295-ipamorelin.html',
      title: 'CJC-1295 + Ipamorelin Dosage Calculator | MyPeptideMath',
      label: 'Calculator',
      keywords: 'cjc-1295 ipamorelin blend dosage calculator 5 mg 10 mg units draw reconstitution'
    },
    {
      url: 'ghk-cu.html',
      title: 'GHK-Cu Dosage Calculator | MyPeptideMath',
      label: 'Calculator',
      keywords: 'ghk-cu copper peptide blue dosage calculator 50 mg 100 mg units draw reconstitution'
    },
    {
      url: 'tesamorelin.html',
      title: 'Tesamorelin Dosage Calculator | MyPeptideMath',
      label: 'Calculator',
      keywords: 'tesamorelin dosage calculator 2 mg 5 mg 10 mg units draw reconstitution'
    },
    {
      url: 'mots-c-dosage-calculator.html',
      title: 'MOTS-c Dosage Calculator',
      label: 'Calculator',
      keywords: 'mots-c dosage calculator syringe units'
    },
    {
      url: 'pt-141-dosage-calculator.html',
      title: 'PT-141 Dosage Calculator',
      label: 'Calculator',
      keywords: 'pt-141 dosage calculator syringe units'
    },
    {
      url: 'how-to-reconstitute-peptides.html',
      title: 'How to Reconstitute Peptides: A Step-by-Step Beginner\'s Guide',
      label: 'Guide',
      keywords: 'reconstitute reconstitution mixing beginner guide bac water concentration formula'
    },
    {
      url: 'bacteriostatic-water.html',
      title: 'What Is Bacteriostatic Water? (And How It Differs From Sterile Water)',
      label: 'Guide',
      keywords: 'bacteriostatic water bac water sterile water 0.9% benzyl alcohol 28 days preservative'
    },
    {
      url: 'peptide-units-explained.html',
      title: 'Peptide Units Explained: mg vs mcg vs mL vs Syringe Units',
      label: 'Guide',
      keywords: 'peptide units explained mg mcg mL syringe unit conversion 1000 iu'
    },
    {
      url: 'bpc-157-dosage-chart.html',
      title: 'BPC-157 Dosage Chart',
      label: 'Chart',
      keywords: 'bpc-157 dosage chart syringe units'
    },
    {
      url: 'tb-500-dosage-chart.html',
      title: 'TB-500 Dosage Chart',
      label: 'Chart',
      keywords: 'tb-500 dosage chart syringe units'
    },
    {
      url: 'retatrutide-dosage-chart.html',
      title: 'Retatrutide Dosage Chart',
      label: 'Chart',
      keywords: 'retatrutide dosage chart syringe units'
    },
    {
      url: 'ghk-cu-dosage-chart.html',
      title: 'GHK-Cu Dosage Chart',
      label: 'Chart',
      keywords: 'ghk-cu dosage chart syringe units'
    },
    {
      url: 'tesamorelin-dosage-chart.html',
      title: 'Tesamorelin Dosage Chart',
      label: 'Chart',
      keywords: 'tesamorelin dosage chart syringe units'
    },
    {
      url: 'cjc-1295-ipamorelin-dosage-chart.html',
      title: 'CJC-1295 + Ipamorelin Dosage Chart',
      label: 'Chart',
      keywords: 'cjc-1295 ipamorelin dosage chart syringe units'
    },
    {
      url: 'tirzepatide-dosage-chart.html',
      title: 'Tirzepatide Dosage Chart: Units per Dose for Every Vial Size',
      label: 'Chart',
      keywords: 'tirzepatide dosage chart conversion table 10 mg 20 mg 30 mg units'
    },
    {
      url: 'semaglutide-dosage-chart.html',
      title: 'Semaglutide Dosage Chart: Units per Dose for Every Vial Size',
      label: 'Chart',
      keywords: 'semaglutide dosage chart conversion table 2 mg 5 mg 10 mg units'
    },
    {
      url: 'peptide-storage-guide.html',
      title: 'Peptide Storage Guide: How Long Do Peptides Last?',
      label: 'Guide',
      keywords: 'peptide storage guide fridge freezer shelf life 28-30 days travel discard'
    },
    {
      url: 'how-to-read-an-insulin-syringe.html',
      title: 'How to Read an Insulin Syringe: U-100, U-50 and U-40 Explained',
      label: 'Guide',
      keywords: 'read insulin syringe U-100 U-50 U-40 markings 0.3 mL 0.5 mL 1 mL'
    },
    {
      url: 'how-much-bac-water.html',
      title: 'How Much BAC Water Should You Add to a Peptide Vial?',
      label: 'Guide',
      keywords: 'how much bac water add 1 mL 2 mL 3 mL 5 mL concentration accuracy'
    },
    {
      url: 'about.html',
      title: 'About | MyPeptideMath',
      label: 'Info',
      keywords: 'about mypeptidemath site math learning tool contact email'
    },
    {
      url: 'disclaimer.html',
      title: 'Disclaimer | MyPeptideMath',
      label: 'Info',
      keywords: 'disclaimer medical advice safety legal fda laws math only'
    }
  ];

  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var header = document.querySelector('.site-header');
    var nav = document.getElementById('main-nav');
    if (toggle && header && nav) {
      toggle.addEventListener('click', function () {
        var isOpen = header.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          header.classList.remove('nav-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && header.classList.contains('nav-open')) {
          header.classList.remove('nav-open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
    }
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function searchPages(query) {
    var q = query.trim().toLowerCase();
    if (!q) return [];
    var terms = q.split(/\s+/);
    var scored = [];

    for (var i = 0; i < SITE_PAGES.length; i++) {
      var page = SITE_PAGES[i];
      var titleLower = page.title.toLowerCase();
      var haystack = titleLower + ' ' + page.keywords.toLowerCase() + ' ' + page.url.toLowerCase();
      var allMatch = true;
      for (var t = 0; t < terms.length; t++) {
        if (haystack.indexOf(terms[t]) === -1) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) {
        var score = 0;
        if (titleLower.indexOf(q) === 0) score += 100;
        else if (titleLower.indexOf(q) !== -1) score += 50;
        else {
          for (var j = 0; j < terms.length; j++) {
            if (titleLower.indexOf(terms[j]) !== -1) score += 20;
          }
        }
        if (page.url.indexOf(q) !== -1) score += 15;
        scored.push({ page: page, score: score, index: i });
      }
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.index - b.index;
    });

    return scored.map(function (item) { return item.page; });
  }

  function initSearch() {
    var wrap = document.querySelector('.header-search');
    var input = document.getElementById('site-search-input');
    var dropdown = document.getElementById('site-search-results');
    if (!wrap || !input || !dropdown) return;

    var currentResults = [];

    function closeDropdown() {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      currentResults = [];
    }

    function renderResults(query) {
      var trimmed = query.trim();
      if (!trimmed) {
        closeDropdown();
        return;
      }

      currentResults = searchPages(trimmed);
      if (currentResults.length === 0) {
        dropdown.innerHTML = '<div class="search-empty">No matching page found</div>';
        dropdown.hidden = false;
        return;
      }

      var html = '';
      for (var i = 0; i < currentResults.length; i++) {
        var item = currentResults[i];
        var badgeClass = (item.label === 'Calculator') ? 'search-badge blue' : 'search-badge gold';
        html += '<a href="' + escapeHtml(item.url) + '" class="search-result-item">' +
                  '<span class="search-result-title">' + escapeHtml(item.title) + '</span>' +
                  '<span class="' + badgeClass + '">' + escapeHtml(item.label) + '</span>' +
                '</a>';
      }
      dropdown.innerHTML = html;
      dropdown.hidden = false;
    }

    input.addEventListener('input', function () {
      renderResults(input.value);
    });

    input.addEventListener('focus', function () {
      if (input.value.trim()) {
        renderResults(input.value);
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (currentResults.length > 0) {
          window.location.href = currentResults[0].url;
        }
      } else if (e.key === 'Escape') {
        closeDropdown();
        input.blur();
      }
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  function init() {
    initNav();
    initSearch();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
