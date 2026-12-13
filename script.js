(function () {
  'use strict';

  var PROJECTS = {
    fim: {
      eyebrow: '01 / SECURITY & SYSTEMS',
      title: 'File Integrity Monitor (FIM)',
      problem:
        'Silent configuration drift or unauthorized file modifications on Linux hosts often go unnoticed until a downstream service breaks or an audit fails.',
      approach:
        'Built a lightweight Python baseline-and-verify pipeline that hashes target directory trees with SHA-256, compares snapshots against a signed baseline, and reports created, modified, or deleted paths cleanly.',
      stack: ['Python', 'SHA-256', 'Linux', 'Filesystem Hashing'],
      linkText: 'Repository / Write-up [Add Link] ↗',
      linkHref: '#projects'
    },
    kyber: {
      eyebrow: '02 / POST-QUANTUM CRYPTOGRAPHY',
      title: 'CRYSTALS-Kyber Post-Quantum Study',
      problem:
        'Classical key-exchange primitives face long-term harvest-now-decrypt-later exposure, making hands-on familiarity with NIST-standardized lattice schemes essential.',
      approach:
        'Traced polynomial ring arithmetic, Module-LWE noise sampling, key generation, encapsulation, and decapsulation across Kyber-512, Kyber-768, and Kyber-1024 parameter sets with reproducible benchmark notes.',
      stack: ['Python', 'ML-KEM / FIPS 203', 'Module-LWE', 'Benchmarking'],
      linkText: 'Technical Notes / Repo [Add Link] ↗',
      linkHref: '#projects'
    },
    netsec: {
      eyebrow: '03 / TRAFFIC & FIREWALL ANALYSIS',
      title: 'Network Security Lab & Traffic Analysis',
      problem:
        'Spotting lateral reconnaissance, malformed headers, and stateful firewall misconfigurations requires structured packet-level triage.',
      approach:
        'Documented repeatable packet-analysis playbooks, evaluated host and perimeter firewall rulesets, and verified alert triggers against simulated anomalous traffic captures.',
      stack: ['Linux', 'Wireshark', 'TCP/IP', 'Firewall Auditing'],
      linkText: 'Lab Report / Artifacts [Add Link] ↗',
      linkHref: '#projects'
    }
  };

  /* 1. Scroll-Spy for Full-Screen Chapters */
  var sections = document.querySelectorAll('.screen');
  var navLinks = document.querySelectorAll('.site-nav a');
  var railItems = document.querySelectorAll('.rail-item');
  var chapterCounter = document.getElementById('chapter-counter');
  var sectionOrder = Array.prototype.map.call(sections, function (s) {
    return s.id;
  });

  function setActiveSection(sectionId) {
    var index = sectionOrder.indexOf(sectionId);
    if (index === -1) return;

    navLinks.forEach(function (link) {
      if (link.getAttribute('data-section') === sectionId) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    railItems.forEach(function (item) {
      var isActive = item.getAttribute('data-section') === sectionId;
      item.classList.toggle('is-active', isActive);
      if (isActive) {
        item.setAttribute('aria-current', 'location');
      } else {
        item.removeAttribute('aria-current');
      }
    });

    if (chapterCounter) {
      chapterCounter.textContent = '0' + (index + 1) + ' / 0' + sectionOrder.length;
    }
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var id = link.getAttribute('data-section');
      if (id) setActiveSection(id);
    });
  });

  railItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var id = item.getAttribute('data-section');
      if (id) setActiveSection(id);
    });
  });

  if ('IntersectionObserver' in window) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* 2. Project Category Filtering */
  var filterTabs = document.querySelectorAll('.filter-tab');
  var projectWraps = document.querySelectorAll('.project-row-wrap');
  var emptyState = document.getElementById('empty-state');
  var resetFilterBtn = document.getElementById('reset-filter-btn');

  function applyFilter(category) {
    var visibleCount = 0;

    filterTabs.forEach(function (tab) {
      var isActive = tab.getAttribute('data-filter') === category;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    projectWraps.forEach(function (wrap) {
      var cats = (wrap.getAttribute('data-categories') || '').split(/\s+/);
      var matches = category === 'all' || cats.indexOf(category) !== -1;
      wrap.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      applyFilter(tab.getAttribute('data-filter') || 'all');
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', function () {
      applyFilter('all');
    });
  }

  /* 3. Native Light-Dismiss Modal Project Dossier */
  var dialog = document.getElementById('project-dialog');
  var dialogEyebrow = document.getElementById('dialog-eyebrow');
  var dialogTitle = document.getElementById('dialog-title');
  var dialogProblem = document.getElementById('dialog-problem');
  var dialogApproach = document.getElementById('dialog-approach');
  var dialogStack = document.getElementById('dialog-stack');
  var dialogLink = document.getElementById('dialog-link');
  var projectButtons = document.querySelectorAll('.project-row');

  function openProjectDialog(projectId) {
    var data = PROJECTS[projectId];
    if (!data || !dialog) return;

    if (dialogEyebrow) dialogEyebrow.textContent = data.eyebrow;
    if (dialogTitle) dialogTitle.textContent = data.title;
    if (dialogProblem) dialogProblem.textContent = data.problem;
    if (dialogApproach) dialogApproach.textContent = data.approach;
    if (dialogLink) {
      dialogLink.textContent = data.linkText;
      dialogLink.setAttribute('href', data.linkHref);
    }

    if (dialogStack) {
      dialogStack.innerHTML = '';
      data.stack.forEach(function (item) {
        var chip = document.createElement('span');
        chip.textContent = item;
        dialogStack.appendChild(chip);
      });
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  projectButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-project-id');
      if (id) openProjectDialog(id);
    });
  });

  // Fallback for browsers without <dialog closedby="any"> support
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', function (event) {
      if (event.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      var inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    });
  }

  /* 4. Copy Email with Inline Feedback */
  var copyButtons = document.querySelectorAll('.copy-email-btn');

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) { }
    document.body.removeChild(textarea);
    return ok;
  }

  copyButtons.forEach(function (btn) {
    var labelEl = btn.querySelector('.copy-label');
    var originalText = labelEl ? labelEl.textContent : '';
    var resetTimer = null;

    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-email') || '';
      var wrapper = btn.closest('.contact-email-actions');
      var feedback = wrapper ? wrapper.querySelector('.copy-feedback') : null;

      function showSuccess() {
        if (labelEl) labelEl.textContent = 'Copied ✓ · ' + email;
        if (feedback) feedback.textContent = 'Copied to clipboard (' + email + ')';
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          if (labelEl) labelEl.textContent = originalText;
          if (feedback) feedback.textContent = '';
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showSuccess, function () {
          if (fallbackCopy(email)) showSuccess();
        });
      } else if (fallbackCopy(email)) {
        showSuccess();
      }
    });
  });

  /* 5. Live Local Clock (UTC+8 Malaysia) */
  var clockEl = document.getElementById('local-clock');

  function updateClock() {
    if (!clockEl) return;
    try {
      var formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kuala_Lumpur',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      clockEl.textContent = formatted + ' MYT · UTC+8';
    } catch (e) {
      clockEl.textContent = 'MYT · UTC+8';
    }
  }

  updateClock();
  window.setInterval(updateClock, 30000);
})();
