/* ==========================================================================
   SabyTheNoob — Creative Studio Engine
   Configure WHATSAPP_NUMBER (country code + digits, e.g. '919876543210')
   ========================================================================== */

(() => {
  'use strict';

  if (location.protocol.startsWith('http') && /\.html$/i.test(location.pathname)) {
    const cleanPath = location.pathname.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
    history.replaceState(null, '', cleanPath + location.search + location.hash);
  }

  const WHATSAPP_NUMBER = '918825819421';
  const SUPPORT_EMAIL = 'sabythenoob@gmail.com';
  const WEB3FORMS_ACCESS_KEY = '';

  const HERO_STAGES = [
    {
      badge: 'Product Engineering',
      badgeClass: 'badge-violet',
      tone: 'violet',
      topAlign: true,
      title: 'Mobile, Web & Desktop Apps',
      img: 'assets/actual-software-dashboard.png',
      target: '#services'
    },
    {
      badge: 'Interactive Worlds',
      badgeClass: 'badge-tangerine',
      tone: 'tangerine',
      title: 'Planet Explorer & XR Systems',
      img: 'assets/actual-immersive-game.png',
      target: '#services'
    },
    {
      badge: 'Hackathon Mentorship',
      badgeClass: 'badge-mint',
      tone: 'mint',
      title: 'Smart India Hackathon Industry Mentorship',
      img: 'assets/sih-2024-mentoring-desk.jpg',
      target: '#mentorship'
    },
    {
      badge: 'Technical Training',
      badgeClass: 'badge-amber',
      tone: 'amber',
      title: 'Unity, Blender & Applied AI',
      img: 'assets/actual-training-unity.png',
      target: '#services'
    }
  ];

  const GALLERY_ITEMS = [
    { src: 'assets/sih-2024-iit-tirupati-booth.jpg', caption: 'Smart India Hackathon 2024 Grand Finale — IIT Tirupati Finalist Teams' },
    { src: 'assets/sih-2024-mentoring-desk.jpg', caption: 'Live Team Mentorship During Smart India Hackathon 2024 Finals — IIT Tirupati' },
    { src: 'assets/sih-2022-xpand-reality.jpg', caption: 'Smart India Hackathon 2022 Grand Finale — Team Xpand Reality (Nagpur)' },
    { src: 'assets/kcg-innothon26-jury.jpg', caption: "INNOTHON ’26 Hackathon Jury & Prototype Evaluation — KCG CSE" },
    { src: 'assets/kcg-nexathon-mentoring.jpg', caption: "NEXATHON ’25 Jury & Onsite Mentorship — KCG" },
    { src: 'assets/kcg-fdp-speaker.jpg', caption: 'Faculty Development Program & Industry Keynote — KCG' },
    { src: 'assets/kcg-pitchperfect-24.jpg', caption: "PitchPerfect ’24 Industry Guest & Prototype Reviewer — KCG AI&DS" },
    { src: 'assets/sih-prep-workshop.jpg', caption: 'Hackathon Prep, Architecture & XR Code Review' }
  ];

  const $ = (id) => document.getElementById(id);

  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  function buildWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }

  function openWhatsApp(message) {
    const encoded = encodeURIComponent(message);
    const webUrl = buildWhatsAppUrl(message);
    if (isAndroid) {
      // Force standard WhatsApp Messenger (com.whatsapp) so Android does not launch WhatsApp Business
      window.location.href = `intent://send?phone=${WHATSAPP_NUMBER}&text=${encoded}#Intent;scheme=whatsapp;package=com.whatsapp;S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;
      return;
    }
    window.open(webUrl, '_blank', 'noopener,noreferrer');
  }

  function buildGmailUrl(subject, body) {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: SUPPORT_EMAIL,
      su: subject,
      body
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  }

  function buildMailtoUrl(subject, body) {
    return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function openSmartGmail(subject, body) {
    const mailtoUrl = buildMailtoUrl(subject, body);
    if (isAndroid) {
      window.location.href = `intent://compose?to=${encodeURIComponent(SUPPORT_EMAIL)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(mailtoUrl)};end`;
      return;
    }
    if (isIOS) {
      window.location.href = `googlegmail:///co?to=${encodeURIComponent(SUPPORT_EMAIL)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    window.open(buildGmailUrl(subject, body), '_blank', 'noopener,noreferrer');
  }

  function showToast(msg) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('saby-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f4f1fa' : '#070712');
    }
    const variant = theme === 'light' ? 'light' : 'dark';
    const svgLink = $('faviconSvg');
    const icoLink = $('faviconIco');
    const png48 = $('favicon48');
    const png32 = $('favicon32');
    const png16 = $('favicon16');
    const touch = $('appleTouchIcon');
    if (svgLink) svgLink.setAttribute('href', `assets/favicon-${variant}.svg?v=4`);
    if (icoLink) icoLink.setAttribute('href', `favicon-${variant}.ico?v=4`);
    if (png48) png48.setAttribute('href', `assets/favicon-${variant}-48x48.png?v=4`);
    if (png32) png32.setAttribute('href', `assets/favicon-${variant}-32x32.png?v=4`);
    if (png16) png16.setAttribute('href', `assets/favicon-${variant}-16x16.png?v=4`);
    if (touch) touch.setAttribute('href', `assets/apple-touch-icon-${variant}.png?v=4`);
  }

  function initTheme() {
    const saved = localStorage.getItem('saby-theme');
    const initial = (saved === 'light' || saved === 'dark')
      ? saved
      : (document.documentElement.getAttribute('data-theme') || 'dark');
    applyTheme(initial);
    const btn = $('themeToggleBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  }

  // Tactile specular sheen + subtle 3D perspective tilt on hero stage
  function initGlassDynamics() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    const stage = $('heroStage');
    if (stage && !reduced) {
      stage.addEventListener('mousemove', (e) => {
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `perspective(900px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg)`;
      });
      stage.addEventListener('mouseleave', () => {
        stage.style.transform = '';
      });
    }
  }

  function initHeroDeck() {
    const stageImg = $('heroStageImg');
    const stageBadge = $('heroStageBadge');
    const stageTitle = $('heroStageTitle');
    const stageBar = $('heroStageBar');
    const stageAction = $('heroStageAction');
    const tabs = document.querySelectorAll('.stage-tab');
    const stageBox = $('heroStage');
    if (!stageImg || !tabs.length) return;

    let idx = 0;
    let paused = false;

    function setSlide(i) {
      idx = i;
      const item = HERO_STAGES[i];
      stageImg.src = item.img;
      stageImg.classList.toggle('media-top', Boolean(item.topAlign));
      stageBadge.textContent = item.badge;
      stageBadge.className = item.badgeClass;
      stageTitle.textContent = item.title;
      document.body.dataset.stageTone = item.tone || 'violet';
      if (stageBar) stageBar.style.width = `${((i + 1) / HERO_STAGES.length) * 100}%`;
      tabs.forEach((t, n) => {
        const active = n === i;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }
    setSlide(0);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        paused = true;
        setSlide(Number(tab.dataset.stage));
      });
    });

    if (stageAction) {
      const goTarget = () => {
        const targetHash = HERO_STAGES[idx].target;
        if (targetHash === '#mentorship' && initShowcaseTabs.activate) {
          initShowcaseTabs.activate('mentorship', true);
          return;
        }
        const sec = document.querySelector(targetHash);
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      };
      stageAction.addEventListener('click', goTarget);
      stageAction.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTarget(); }
      });
    }

    if (stageBox) {
      stageBox.addEventListener('mouseenter', () => { paused = true; });
      stageBox.addEventListener('mouseleave', () => { paused = false; });
    }

    setInterval(() => {
      if (!paused && !document.hidden) {
        setSlide((idx + 1) % HERO_STAGES.length);
      }
    }, 4500);
  }

  function initShowcaseTabs() {
    const tabs = document.querySelectorAll('[data-showcase]');
    const panels = document.querySelectorAll('.showcase-panel');
    if (!tabs.length || !panels.length) return;

    function activateTab(id, scrollIntoView) {
      let matched = false;
      tabs.forEach((t) => {
        const active = t.dataset.showcase === id;
        if (active) matched = true;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (!matched) return;

      panels.forEach((p) => {
        p.hidden = p.id !== id;
      });

      if (scrollIntoView) {
        const host = $('showcase');
        if (host) host.scrollIntoView({ behavior: 'smooth' });
      }
    }

    tabs.forEach((t) => {
      t.addEventListener('click', () => activateTab(t.dataset.showcase, false));
    });

    document.querySelectorAll('a[href="#products"], a[href="#mentorship"], a[href="#youtube"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const id = link.getAttribute('href').slice(1);
        activateTab(id, true);
      });
    });

    const initialHash = (location.hash || '').slice(1);
    if (initialHash === 'products' || initialHash === 'mentorship' || initialHash === 'youtube') {
      activateTab(initialHash, false);
    }

    initShowcaseTabs.activate = activateTab;
  }

  function initServiceFilters() {
    const filterTabs = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('#servicesGrid .visual-service-card');
    if (!filterTabs.length || !cards.length) return;

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        cards.forEach((card) => {
          card.hidden = filter !== 'all' && card.dataset.category !== filter;
        });
      });
    });
  }

  function initScrollAndDock() {
    const links = [...document.querySelectorAll('.primary-nav .nav-link[href^="#"]')];
    const sections = links.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    const dock = $('quickDock');
    const topBtn = $('backToTopBtn');

    function syncScrollUI() {
      const y = window.scrollY;
      if (dock) dock.classList.toggle('dock-visible', y > 260);
      if (topBtn) topBtn.hidden = y < 450;

      if (sections.length) {
        let activeId = '';
        if (y >= 160) {
          const probe = y + 170;
          for (const sec of sections) {
            if (sec.hidden) continue;
            const top = sec.getBoundingClientRect().top + y;
            if (top <= probe) activeId = sec.id;
          }
        }
        links.forEach((l) => {
          l.classList.toggle('active', Boolean(activeId) && l.getAttribute('href') === `#${activeId}`);
        });
      }
    }

    window.addEventListener('scroll', syncScrollUI, { passive: true });
    syncScrollUI();

    if (topBtn) {
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  function initGalleryLightbox() {
    const backdrop = $('lightboxBackdrop');
    if (!backdrop) return;
    let currentIdx = 0;

    function showPhoto(i) {
      currentIdx = (i + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      const item = GALLERY_ITEMS[currentIdx];
      $('lightboxImg').src = item.src;
      $('lightboxImg').alt = item.caption;
      $('lightboxCaption').textContent = item.caption;
      backdrop.hidden = false;
      $('lightboxCloseBtn').focus();
    }

    function close() {
      backdrop.hidden = true;
    }

    document.querySelectorAll('[data-gallery-idx]').forEach((el) => {
      const idx = Number(el.dataset.galleryIdx);
      el.addEventListener('click', () => showPhoto(idx));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPhoto(idx); }
      });
    });

    if ($('lbPrevBtn')) $('lbPrevBtn').addEventListener('click', () => showPhoto(currentIdx - 1));
    if ($('lbNextBtn')) $('lbNextBtn').addEventListener('click', () => showPhoto(currentIdx + 1));
    if ($('lightboxCloseBtn')) $('lightboxCloseBtn').addEventListener('click', close);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });

    document.addEventListener('keydown', (e) => {
      if (backdrop.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') showPhoto(currentIdx - 1);
      else if (e.key === 'ArrowRight') showPhoto(currentIdx + 1);
    });
  }

  function bindEvents() {
    const emailEl = $('displayEmail');
    if (emailEl) emailEl.textContent = SUPPORT_EMAIL;

    [$('headerWaBtn'), $('contactWaDirectBtn'), $('dockWaBtn')].forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', () => {
          openWhatsApp('Hi Saby, I would like to connect regarding your software services, mentorship, or training programs.');
        });
      }
    });

    const copyEmailBtn = $('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(SUPPORT_EMAIL);
          showToast(`Copied ${SUPPORT_EMAIL}`);
        } catch (_) {
          showToast(SUPPORT_EMAIL);
        }
      });
    }

    const founderGmailBtn = $('founderGmailBtn');
    if (founderGmailBtn) {
      founderGmailBtn.addEventListener('click', () => {
        openSmartGmail(
          'Inquiry — SabytheNoob Interactive',
          'Hi Saby,\n\nI would like to connect regarding your software services, Applied AI systems, mentorship, or training programs.'
        );
        showToast(isAndroid || isIOS ? 'Opening Gmail app' : 'Opening Gmail in browser');
      });
    }

    document.querySelectorAll('[data-wa-msg]').forEach((btn) => {
      btn.addEventListener('click', () => openWhatsApp(btn.dataset.waMsg));
    });

    document.querySelectorAll('[data-pick-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = $('contactTopic');
        const msg = $('contactMsg');
        const form = $('contactForm');

        if (topic) topic.value = btn.dataset.pickService;
        if (msg && btn.dataset.starter) msg.value = btn.dataset.starter;

        document.querySelectorAll('.intent-chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.pickService === btn.dataset.pickService);
        });

        const contact = $('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
        if (form) {
          form.classList.add('highlighted');
          setTimeout(() => form.classList.remove('highlighted'), 1400);
        }
        if (msg) msg.focus();
      });
    });

    const contactForm = $('contactForm');
    function getContactPayload() {
      const name = ($('contactName')?.value || '').trim();
      const contact = ($('contactEmail')?.value || '').trim();
      const topic = $('contactTopic')?.value || 'General Inquiry';
      const details = ($('contactMsg')?.value || '').trim();
      const subject = `[SabyTheNoob] ${topic}${name ? ` — ${name}` : ''}`;
      const body = [
        'Hi Saby,',
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Area of Interest: ${topic}`,
        `Details: ${details}`
      ].join('\n');
      return { name, contact, topic, details, subject, body };
    }

    if (contactForm) {
      contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!contactForm.reportValidity()) return;
        const payload = getContactPayload();

        if (WEB3FORMS_ACCESS_KEY) {
          const btn = $('sendGmailBtn');
          if (btn) btn.disabled = true;
          try {
            const res = await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: payload.subject,
                from_name: payload.name,
                replyto: payload.contact,
                message: payload.body
              })
            });
            if (!res.ok) throw new Error('Submit failed');
            contactForm.reset();
            showToast(`Inquiry sent to ${SUPPORT_EMAIL}`);
          } catch (_) {
            openSmartGmail(payload.subject, payload.body);
            showToast(isAndroid || isIOS ? 'Opening Gmail app' : 'Opening Gmail in browser');
          } finally {
            if (btn) btn.disabled = false;
          }
          return;
        }

        openSmartGmail(payload.subject, payload.body);
        showToast(isAndroid || isIOS ? `Opening Gmail app to ${SUPPORT_EMAIL}` : `Opening Gmail in browser to ${SUPPORT_EMAIL}`);
      });
    }

    const sendMailtoBtn = $('sendMailtoBtn');
    if (sendMailtoBtn && contactForm) {
      sendMailtoBtn.addEventListener('click', () => {
        if (!contactForm.reportValidity()) return;
        const payload = getContactPayload();
        window.location.href = buildMailtoUrl(payload.subject, payload.body);
        showToast('Opening default email app');
      });
    }

    const sendWaFormBtn = $('sendWaFormBtn');
    if (sendWaFormBtn && contactForm) {
      sendWaFormBtn.addEventListener('click', () => {
        if (!contactForm.reportValidity()) return;
        const payload = getContactPayload();
        openWhatsApp(payload.body);
        showToast('Opening WhatsApp with your inquiry');
      });
    }

    const copyBtn = $('copyContactBriefBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const payload = getContactPayload();
        const formatted = `To: ${SUPPORT_EMAIL}\nSubject: ${payload.subject}\n\n${payload.body}`;
        try {
          await navigator.clipboard.writeText(formatted);
          showToast('Email & brief copied for PC paste');
        } catch (_) {
          showToast(`Send to ${SUPPORT_EMAIL}`);
        }
      });
    }

    const mobileBtn = $('mobileMenuBtn');
    const mobileDrawer = $('mobileDrawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const open = !mobileDrawer.hidden;
        mobileDrawer.hidden = open;
        mobileBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileDrawer.hidden) {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initGlassDynamics();
    initHeroDeck();
    initShowcaseTabs();
    initServiceFilters();
    initScrollAndDock();
    initGalleryLightbox();
    bindEvents();
  });
})();
