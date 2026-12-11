(function () {
  // Mobile Navigation Drawer
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hasAttribute('hidden');
      if (isOpen) {
        mobileDrawer.setAttribute('hidden', '');
        navToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.removeAttribute('hidden');
        navToggle.setAttribute('aria-expanded', 'true');
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Dual-Mode Interactive Workflow Tabs + Schematic State
  const wfTabs = document.querySelectorAll('.wf-tab');
  const wfDetails = document.querySelectorAll('.wf-detail');
  const svgNodePump = document.getElementById('svgNodePump');
  const svgPathDirect = document.getElementById('svgPathDirect');
  const svgPathPump = document.getElementById('svgPathPump');
  const svgEndTitle = document.getElementById('svgEndTitle');
  const svgEndSub = document.getElementById('svgEndSub');

  const schematicStates = {
    '1': {
      pumpOpacity: '0.35',
      directOpacity: '1',
      pumpPathOpacity: '0.25',
      endTitle: 'Garden Shower',
      endSub: '4.5+ GPM · Soap-Free',
    },
    '2': {
      pumpOpacity: '1',
      directOpacity: '0.2',
      pumpPathOpacity: '1',
      endTitle: '1/4" Foam Cannon',
      endSub: 'Gun-Tip Soap Injection',
    },
    '3': {
      pumpOpacity: '0.6',
      directOpacity: '0.9',
      pumpPathOpacity: '0.4',
      endTitle: 'Bleed & Unclip',
      endSub: 'Zero-Valve Safe Reset',
    },
  };

  function selectStep(step) {
    wfTabs.forEach((tab) => {
      const active = tab.getAttribute('data-step') === step;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    wfDetails.forEach((card) => {
      const active = card.getAttribute('data-detail') === step;
      if (active) {
        card.removeAttribute('hidden');
      } else {
        card.setAttribute('hidden', '');
      }
      card.classList.toggle('is-active', active);
    });

    const cfg = schematicStates[step];
    if (cfg && svgNodePump && svgPathDirect && svgPathPump && svgEndTitle && svgEndSub) {
      svgNodePump.setAttribute('opacity', cfg.pumpOpacity);
      svgPathDirect.setAttribute('opacity', cfg.directOpacity);
      svgPathPump.setAttribute('opacity', cfg.pumpPathOpacity);
      svgEndTitle.textContent = cfg.endTitle;
      svgEndSub.textContent = cfg.endSub;
    }
  }

  wfTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectStep(tab.getAttribute('data-step'));
    });
  });

  // Inquiry Form -> Clean pre-filled mailto + Copy Email fallback
  const inquiryForm = document.getElementById('inquiryForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const formFeedback = document.getElementById('formFeedback');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const topic = document.getElementById('inquiryType').value;
      const name = document.getElementById('senderName').value.trim();
      const message = document.getElementById('senderMessage').value.trim();
      const subject = encodeURIComponent(`[RYEWICK] ${topic} — ${name}`);
      const body = encodeURIComponent(`Name / Organization: ${name}\nTopic: ${topic}\n\n${message}\n`);
      window.location.href = `mailto:hello@ryewickgarden.com?subject=${subject}&body=${body}`;
      if (formFeedback) {
        formFeedback.textContent = 'Opening your default email client addressed to hello@ryewickgarden.com.';
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('hello@ryewickgarden.com');
        if (formFeedback) {
          formFeedback.textContent = 'Copied hello@ryewickgarden.com to clipboard.';
        }
      } catch {
        if (formFeedback) {
          formFeedback.textContent = 'Official email: hello@ryewickgarden.com';
        }
      }
    });
  }

  // Legal Modals
  const modalBtns = document.querySelectorAll('[data-modal]');
  modalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialog = document.getElementById(btn.getAttribute('data-modal'));
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialog = btn.closest('dialog');
      if (dialog) dialog.close();
    });
  });

  document.querySelectorAll('dialog.legal-dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        dialog.close();
      }
    });
  });
})();
