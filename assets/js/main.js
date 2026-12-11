/* ============================================================
   AHS – main.js
   Renders configuration-driven content and powers all
   interactions: navigation, galleries, comparison sliders,
   lightbox, enquiry form, and floating actions.
   ============================================================ */
(function () {
  'use strict';

  var CFG = window.AHS_CONFIG || {};
  var GAL = window.AHS_GALLERY || { projects: [], beforeAfter: [] };
  var BIZ = CFG.business || {};

  /* ---------------- Helpers ---------------- */
  function isPlaceholder(value) {
    if (value === null || value === undefined) return true;
    var v = String(value).trim();
    if (!v) return true;
    return /^\[.*\]$/.test(v);
  }

  function displayValue(value) {
    return isPlaceholder(value) ? String(value || '[TO BE SUPPLIED]') : String(value);
  }

  function digitsOnly(value) {
    return String(value || '').replace(/[^\d]/g, '');
  }

  // Build a valid tel: URL from a value that may list several numbers
  // ("8779393194 / 9702944515"). The first number is dialled.
  function telHref(value) {
    var first = String(value || '').split('/')[0];
    var digits = digitsOnly(first);
    if (digits.length === 10) digits = '91' + digits;
    return 'tel:+' + digits;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (key === 'text') node.textContent = attrs[key];
        else if (key === 'html') node.innerHTML = attrs[key];
        else if (key === 'className') node.className = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    (children || []).forEach(function (child) {
      if (typeof child === 'string') node.appendChild(document.createTextNode(child));
      else if (child) node.appendChild(child);
    });
    return node;
  }

  var projectBySlug = {};
  (GAL.projects || []).forEach(function (p) { projectBySlug[p.slug] = p; });

  function projectImgPath(slug, size) {
    return 'assets/images/projects/' + slug + '-' + (size || 800) + '.jpg';
  }

  /* ---------------- Contact details ---------------- */
  function renderContactDetails() {
    var values = {
      phone: BIZ.phone,
      email: BIZ.email,
      address: BIZ.address
    };
    document.querySelectorAll('[data-contact-value]').forEach(function (node) {
      var key = node.getAttribute('data-contact-value');
      var raw = values[key];
      node.textContent = displayValue(raw);
      if (isPlaceholder(raw)) node.classList.add('is-placeholder');
    });
    document.querySelectorAll('[data-contact-link]').forEach(function (node) {
      var key = node.getAttribute('data-contact-link');
      var raw = values[key];
      if (isPlaceholder(raw)) {
        node.hidden = true;
        return;
      }
      node.hidden = false;
      node.textContent = raw;
      node.href = key === 'phone' ? telHref(raw) : 'mailto:' + raw;
    });
  }

  /* ---------------- Social links ---------------- */
  function renderSocialLinks() {
    var host = document.getElementById('socialLinks');
    if (!host) return;
    var social = BIZ.social || {};
    var icons = {
      facebook: '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2.2l.8-3h-3V8.5c0-.3.2-.5.5-.5H14Z"/></svg>',
      instagram: '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8"/></svg>',
      linkedin: '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 11v5M8 8v.5M12 16v-3a2 2 0 0 1 4 0v3"/></svg>'
    };
    var added = 0;
    Object.keys(icons).forEach(function (key) {
      var url = social[key];
      if (isPlaceholder(url)) return;
      added++;
      var a = el('a', { href: url, target: '_blank', rel: 'noopener', 'aria-label': key.charAt(0).toUpperCase() + key.slice(1) });
      a.innerHTML = icons[key];
      host.appendChild(a);
    });
    if (!added) {
      host.appendChild(el('p', { className: 'social-note', text: 'Social links will be added when supplied.' }));
    }
  }

  /* ---------------- WhatsApp float + contact ---------------- */
  function whatsappHref() {
    if (isPlaceholder(BIZ.whatsapp)) return '';
    var text = BIZ.whatsappMessage || 'Hello Aditi Hospitality Services, I would like to enquire about your services.';
    return 'https://wa.me/' + digitsOnly(BIZ.whatsapp) + '?text=' + encodeURIComponent(text);
  }

  function renderWhatsApp() {
    var node = document.getElementById('whatsappFloat');
    var href = whatsappHref();
    if (node) {
      if (!href) { node.hidden = true; } else { node.hidden = false; node.href = href; }
    }
    var hero = document.getElementById('heroWhatsapp');
    if (hero) {
      if (!href) { hero.hidden = true; } else { hero.hidden = false; hero.href = href; }
    }
    var contact = document.getElementById('whatsappContact');
    var contactLink = document.getElementById('whatsappContactLink');
    var preheaderItem = document.getElementById('preheaderWhatsapp');
    var preheaderLink = document.getElementById('preheaderWhatsappLink');
    if (contact) contact.hidden = !href;
    if (contactLink && href) { contactLink.href = href; contactLink.target = '_blank'; contactLink.rel = 'noopener'; contactLink.textContent = 'WhatsApp support'; }
    if (preheaderItem) preheaderItem.hidden = !href;
    if (preheaderLink && href) {
      preheaderLink.href = href; preheaderLink.target = '_blank'; preheaderLink.rel = 'noopener';
      preheaderLink.textContent = 'WhatsApp';
    }
  }

  /* ---------------- Services ---------------- */
  var serviceIcons = [
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m3 11 9-7 9 7"/><path d="M5 10v9h14v-9"/><path d="M10 19v-5h4v5"/></svg>',
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15"/><path d="M15 9h4v11"/><path d="M3 20h18"/><path d="M8 8h4M8 12h4M8 16h4"/></svg>',
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M4 12h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"/><path d="M8 19v2M16 19v2"/></svg>',
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M9 4v16M15 4v16"/></svg>',
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 18h16M4 14h16M7 10l5-6 5 6"/><path d="M9 10v4M15 10v4"/></svg>',
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="m18 15 .9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15Z"/></svg>',
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/></svg>'
  ];
  var serviceDescriptions = {
    'Home Cleaning': 'Regular and one-time cleaning for homes, including living areas, kitchens and bathrooms.',
    'Office Cleaning': 'Professional cleaning for offices and workspaces to keep them tidy, fresh and presentable.',
    'Sofa and Chair Cleaning': 'Upholstery cleaning for sofas and chairs to refresh fabric and remove day-to-day buildup.',
    'Carpet Cleaning': 'Careful carpet cleaning to lift dirt, refresh fibres and improve indoor freshness.',
    'Floor and Marble Care': 'Cleaning and care for floors and marble surfaces to keep their finish looking its best.',
    'Deep Cleaning': 'Detailed, top-to-bottom cleaning for spaces that need extra time and attention.',
    'Pest Control': 'Pest control enquiries handled with a professional, safety-conscious approach.'
  };

  function renderServices() {
    var grid = document.getElementById('servicesGrid');
    var select = document.getElementById('service');
    (CFG.services || []).forEach(function (name, index) {
      if (grid) {
        var col = el('div', { className: 'col-md-6 col-lg-4' });
        var card = el('article', { className: 'service-card reveal' });
        var icon = el('div', { className: 'service-icon' });
        icon.innerHTML = serviceIcons[index % serviceIcons.length];
        card.appendChild(icon);
        card.appendChild(el('h3', { text: name }));
        card.appendChild(el('p', { text: serviceDescriptions[name] || 'Professional cleaning service.' }));
        card.appendChild(el('a', { href: '#contact', className: 'card-link', text: 'Enquire about this service', 'data-service': name }));
        col.appendChild(card);
        grid.appendChild(col);
      }
      if (select) {
        var option = el('option', { value: name, text: name });
        var other = select.querySelector('option[value="Other / Not sure"]');
        select.insertBefore(option, other || null);
      }
    });
  }

  /* ---------------- Business hours ---------------- */
  function renderHours() {
    var body = document.getElementById('hoursBody');
    var hours = BIZ.hours || { confirmed: false, schedule: [] };
    if (body) {
      (hours.schedule || []).forEach(function (row) {
        var tr = el('tr');
        tr.appendChild(el('td', { text: row.day }));
        tr.appendChild(el('td', { text: row.hours }));
        body.appendChild(tr);
      });
    }
    var badge = document.getElementById('hoursBadge');
    if (badge) {
      badge.textContent = hours.confirmed ? 'Confirmed' : 'Awaiting confirmation';
    }
  }

  /* ---------------- Client logos ---------------- */
  function renderClientLogos() {
    var host = document.getElementById('clientLogos');
    if (!host) return;
    var logos = BIZ.clientLogos || [];
    if (!logos.length) {
      host.appendChild(el('p', {
        className: 'mb-0',
        text: 'Approved client logos will be displayed here once they are supplied. No client names are shown until they are confirmed.'
      }));
      return;
    }
    var grid = el('div', { className: 'client-grid' });
    logos.forEach(function (logo) {
      grid.appendChild(el('img', { src: logo.src, alt: logo.alt || 'Client logo' }));
    });
    host.appendChild(grid);
  }

  /* ---------------- Reviews ---------------- */
  function renderReviews() {
    var link = document.getElementById('reviewLink');
    var note = document.getElementById('reviewNote');
    if (!link) return;
    if (isPlaceholder(BIZ.reviewUrl)) {
      // No dead link: hide the button until a real review URL exists.
      link.hidden = true;
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('tabindex', '-1');
      link.setAttribute('href', '#');
      if (note) note.textContent = 'The direct review link has not been supplied yet – the Google Maps profile link is active.';
    } else {
      link.hidden = false;
      link.href = BIZ.reviewUrl;
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener');
      if (note) note.textContent = 'Opens our Google Business Profile reviews.';
    }
  }

  /* ---------------- Map ---------------- */
  function renderMap() {
    var frame = document.getElementById('mapFrame');
    if (frame && BIZ.mapEmbedUrl) frame.src = BIZ.mapEmbedUrl;
    document.querySelectorAll('[data-map-link]').forEach(function (a) {
      if (BIZ.mapUrl) a.href = BIZ.mapUrl;
    });
  }

  /* ---------------- Project gallery ---------------- */
  var activeFilter = 'all';
  var visibleProjects = [];

  function renderGallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;
    (GAL.projects || []).forEach(function (project) {
      var img = el('img', {
        src: projectImgPath(project.slug, 800),
        srcset: projectImgPath(project.slug, 800) + ' 800w, ' + projectImgPath(project.slug, 1600) + ' 1600w',
        sizes: '(max-width: 767px) 50vw, 260px',
        alt: 'Cleaning project photograph by Aditi Hospitality Services – ' + project.caption,
        loading: 'lazy',
        decoding: 'async'
      });
      var btn = el('button', {
        type: 'button',
        className: 'gallery-item',
        'data-category': [].concat(project.category).join(' '),
        'data-slug': project.slug,
        'aria-label': 'Open ' + project.caption + ' in the viewer'
      }, [img, el('span', { className: 'gallery-caption', text: project.caption })]);
      grid.appendChild(btn);
    });
    applyFilter('all');
  }

  function applyFilter(filter) {
    activeFilter = filter;
    var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    visibleProjects = [];
    items.forEach(function (item) {
      var categories = (item.getAttribute('data-category') || '').split(' ');
      var show = filter === 'all' || categories.indexOf(filter) !== -1;
      item.hidden = !show;
      if (show) visibleProjects.push(item.getAttribute('data-slug'));
    });
    var status = document.getElementById('galleryStatus');
    if (status) {
      if (!visibleProjects.length) {
        status.textContent = 'No project photographs in this category yet.';
      } else {
        status.textContent = 'Showing ' + visibleProjects.length + ' of ' + items.length + ' project photographs.';
      }
    }
    var empty = document.getElementById('galleryEmpty');
    if (visibleProjects.length) {
      if (empty) empty.remove();
    } else if (!empty) {
      var grid = document.getElementById('galleryGrid');
      if (grid) grid.appendChild(el('p', { className: 'gallery-empty', id: 'galleryEmpty', text: 'Nothing to show here yet – photographs will appear once this category is verified.' }));
    }
  }

  function initFilters() {
    var buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
  }

  /* ---------------- Before / After sliders ---------------- */
  function renderBeforeAfter() {
    var host = document.getElementById('baList');
    if (!host) return;
    (GAL.beforeAfter || []).forEach(function (pair, index) {
      var projectA = projectBySlug[pair.imageA] || {};
      var projectB = projectBySlug[pair.imageB] || {};
      var card = el('article', { className: 'ba-card reveal' });
      var viewport = el('div', { className: 'ba-viewport' });

      viewport.appendChild(el('img', {
        className: 'ba-img',
        src: projectImgPath(pair.imageB),
        alt: 'Comparison photograph – ' + (projectB.caption || 'project photograph'),
        loading: 'lazy'
      }));
      var top = el('img', {
        className: 'ba-img ba-img-top',
        src: projectImgPath(pair.imageA),
        alt: 'Comparison photograph – ' + (projectA.caption || 'project photograph'),
        loading: 'lazy'
      });
      viewport.appendChild(top);
      viewport.appendChild(el('span', { className: 'ba-label ba-label-a', text: pair.labelA || 'Photo 1' }));
      viewport.appendChild(el('span', { className: 'ba-label ba-label-b', text: pair.labelB || 'Photo 2' }));

      var range = el('input', {
        type: 'range',
        min: '0',
        max: '100',
        value: '50',
        step: '1',
        className: 'ba-range',
        'aria-label': 'Comparison position between ' + (pair.labelA || 'photo 1') + ' and ' + (pair.labelB || 'photo 2')
      });
      var handle = el('div', { className: 'ba-handle', 'aria-hidden': 'true' });
      viewport.appendChild(range);
      viewport.appendChild(handle);

      function update(value) {
        var v = Number(value);
        top.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
        handle.style.left = v + '%';
      }
      range.addEventListener('input', function () { update(range.value); });
      update(50);

      card.appendChild(viewport);

      var meta = el('div', { className: 'ba-meta' });
      if (!pair.verified) {
        meta.appendChild(el('span', { className: 'ba-badge', text: 'Candidate – pending verification' }));
        meta.appendChild(el('p', { className: 'mt-2', text: pair.description || 'Awaiting verification.' }));
      } else {
        meta.appendChild(el('p', { text: pair.description || '' }));
      }
      var openBtn = el('button', { type: 'button', className: 'ba-open', text: 'View full size' });
      openBtn.addEventListener('click', function () {
        openPairLightbox(index);
      });
      meta.appendChild(openBtn);
      card.appendChild(meta);
      host.appendChild(card);
    });
  }

  /* ---------------- Lightbox ---------------- */
  var lightboxState = { mode: 'gallery', items: [], pairIndex: 0 };

  function openGalleryLightbox(slug) {
    var visible = visibleProjects.slice();
    if (!visible.length) return;
    lightboxState = { mode: 'gallery', items: visible, index: Math.max(0, visible.indexOf(slug)), pairIndex: 0 };
    renderLightbox();
    showLightbox();
  }

  function openPairLightbox(index) {
    lightboxState = { mode: 'pair', items: GAL.beforeAfter || [], index: index, pairIndex: index };
    renderLightbox();
    showLightbox();
  }

  function showLightbox() {
    var modalEl = document.getElementById('lightbox');
    if (!modalEl) return;
    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }

  function renderLightbox() {
    var stage = document.getElementById('lightboxStage');
    var title = document.getElementById('lightboxTitle');
    var prev = document.getElementById('lightboxPrev');
    var next = document.getElementById('lightboxNext');
    if (!stage) return;
    stage.innerHTML = '';
    if (lightboxState.mode === 'gallery') {
      var slug = lightboxState.items[lightboxState.index];
      var project = projectBySlug[slug] || { caption: slug };
      var img = el('img', {
        src: projectImgPath(slug, 1600),
        alt: 'Cleaning project photograph by Aditi Hospitality Services – ' + project.caption
      });
      stage.appendChild(img);
      var caption = el('p', { className: 'mb-0', text: project.caption + ' · ' + (lightboxState.index + 1) + ' of ' + lightboxState.items.length });
      stage.appendChild(caption);
      if (title) title.textContent = 'Project Photograph';
      if (prev) prev.disabled = lightboxState.index <= 0;
      if (next) next.disabled = lightboxState.index >= lightboxState.items.length - 1;
    } else {
      var pair = lightboxState.items[lightboxState.index];
      if (!pair) return;
      var wrap = el('div', { className: 'lightbox-pair' });
      [['imageA', 'labelA'], ['imageB', 'labelB']].forEach(function (keys) {
        var figure = el('figure');
        figure.appendChild(el('img', {
          src: projectImgPath(pair[keys[0]], 1600),
          alt: 'Comparison photograph – ' + (projectBySlug[pair[keys[0]]] || {}).caption
        }));
        figure.appendChild(el('figcaption', { text: pair[keys[1]] || '' }));
        wrap.appendChild(figure);
      });
      stage.appendChild(wrap);
      stage.appendChild(el('p', { className: 'mb-0', text: 'Pair ' + (lightboxState.index + 1) + ' of ' + lightboxState.items.length + (pair.verified ? '' : ' · candidate – pending verification') }));
      if (title) title.textContent = 'Comparison Photographs';
      if (prev) prev.disabled = lightboxState.index <= 0;
      if (next) next.disabled = lightboxState.index >= lightboxState.items.length - 1;
    }
  }

  function initLightbox() {
    document.addEventListener('click', function (event) {
      var item = event.target.closest('.gallery-item');
      if (item) openGalleryLightbox(item.getAttribute('data-slug'));
    });
    var prev = document.getElementById('lightboxPrev');
    var next = document.getElementById('lightboxNext');
    if (prev) prev.addEventListener('click', function () {
      if (lightboxState.index > 0) { lightboxState.index--; renderLightbox(); }
    });
    if (next) next.addEventListener('click', function () {
      if (lightboxState.index < lightboxState.items.length - 1) { lightboxState.index++; renderLightbox(); }
    });
    // Keyboard navigation while the lightbox is open.
    var modalEl = document.getElementById('lightbox');
    if (modalEl) modalEl.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight' && next) next.click();
      if (event.key === 'ArrowLeft' && prev) prev.click();
    });
  }

  /* ---------------- Enquiry form ---------------- */
  var formState = { message: '' };

  function fieldValue(id) {
    var node = document.getElementById(id);
    return node ? node.value : '';
  }

  function setError(id, message) {
    var field = document.getElementById(id);
    var error = document.getElementById(id + 'Error');
    if (error) error.textContent = message || '';
    if (field) {
      field.classList.toggle('is-invalid', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function validateName() {
    var v = fieldValue('fullName').trim();
    if (!v) return 'Please enter your full name.';
    if (v.length < 2) return 'Your name should be at least 2 characters.';
    return '';
  }

  function validateMobile() {
    var v = fieldValue('mobile').trim();
    if (!v) return 'Please enter your mobile number.';
    if (!/^[+]?[\d\s\-().]{7,20}$/.test(v)) return 'Use digits, spaces, brackets, dashes or a leading +.';
    var digits = digitsOnly(v);
    if (digits.length < 8 || digits.length > 15) return 'Please enter a valid mobile number (8–15 digits).';
    return '';
  }

  function validateEmail() {
    var v = fieldValue('email').trim();
    if (!v) return '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address.';
    return '';
  }

  function validateService() {
    return fieldValue('service') ? '' : 'Please select the service you need.';
  }

  function validateAll() {
    var errors = {
      fullName: validateName(),
      mobile: validateMobile(),
      email: validateEmail(),
      service: validateService()
    };
    Object.keys(errors).forEach(function (key) { setError(key, errors[key]); });
    var firstInvalid = Object.keys(errors).filter(function (k) { return errors[k]; })[0];
    if (firstInvalid) {
      var node = document.getElementById(firstInvalid);
      if (node) node.focus();
    }
    return !firstInvalid;
  }

  function buildMessage() {
    var email = fieldValue('email').trim() || 'Not provided';
    var company = fieldValue('company').trim() || 'Not provided';
    var message = fieldValue('message').trim() || 'Not provided';
    var lines = [
      'Full Name: ' + fieldValue('fullName').trim(),
      'Mobile Number: ' + fieldValue('mobile').trim(),
      'Email Address: ' + email,
      'Company / Organisation: ' + company,
      'Service Required: ' + fieldValue('service'),
      'Additional Message: ' + message
    ];
    return lines.join('\n');
  }

  // Ready-to-use email fallback when no submission endpoint is configured.
  function buildMailto() {
    if (isPlaceholder(BIZ.email)) return '';
    var name = fieldValue('fullName').trim();
    var subject = 'Website enquiry' + (name ? ' from ' + name : '');
    return 'mailto:' + BIZ.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(formState.message);
  }

  function setFormStatus(text, type) {
    var status = document.getElementById('formStatus');
    if (!status) return;
    status.textContent = text || '';
    status.className = 'form-status' + (type ? ' is-' + type : '');
  }

  function initForm() {
    var form = document.getElementById('enquiryForm');
    if (!form) return;

    // Service cards preselect the service in the enquiry form.
    document.querySelectorAll('[data-service]').forEach(function (link) {
      link.addEventListener('click', function () {
        var select = document.getElementById('service');
        if (select) {
          select.value = link.getAttribute('data-service');
          setError('service', '');
        }
      });
    });

    // WhatsApp enquiry: validate, then open WhatsApp with the same message.
    var whatsappBtn = document.getElementById('whatsappEnquiry');
    if (whatsappBtn) {
      if (isPlaceholder(BIZ.whatsapp)) {
        whatsappBtn.hidden = true;
      } else {
        whatsappBtn.hidden = false;
        whatsappBtn.addEventListener('click', function (event) {
          if (!validateAll()) {
            event.preventDefault();
            setFormStatus('Please review the highlighted fields and try again.', 'error');
            return;
          }
          whatsappBtn.href = 'https://wa.me/' + digitsOnly(BIZ.whatsapp) + '?text=' + encodeURIComponent(buildMessage());
          setFormStatus('WhatsApp is opening in a new tab – press send there to deliver your enquiry.');
        });
      }
    }

    ['fullName', 'mobile', 'email', 'service'].forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      node.addEventListener('blur', function () {
        var msg = id === 'fullName' ? validateName() : id === 'mobile' ? validateMobile() : id === 'email' ? validateEmail() : validateService();
        setError(id, msg);
      });
      node.addEventListener('input', function () { setError(id, ''); });
    });

    var sendBtn = document.getElementById('sendBtn');
    var originalSendLabel = sendBtn ? sendBtn.textContent : 'Send Enquiry';
    var hint = document.getElementById('formHint');

    function refreshHint() {
      if (!hint) return;
      var endpoint = (CFG.contact || {}).apiEndpoint;
      if (!isPlaceholder(endpoint)) {
        hint.textContent = 'Sent securely; you will see a confirmation only when the service confirms receipt.';
      } else if (!isPlaceholder(BIZ.email)) {
        hint.textContent = 'Opens in your email app, ready to send.';
      } else {
        hint.textContent = 'Online submission is not configured yet.';
      }
    }
    refreshHint();

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setFormStatus('');
      if (!validateAll()) {
        setFormStatus('Please review the highlighted fields and try again.', 'error');
        return;
      }

      var payload = {
        fullName: fieldValue('fullName').trim(),
        mobile: fieldValue('mobile').trim(),
        email: fieldValue('email').trim(),
        company: fieldValue('company').trim(),
        service: fieldValue('service'),
        message: fieldValue('message').trim()
      };
      formState.message = buildMessage();

      var endpoint = (CFG.contact || {}).apiEndpoint;

      if (!isPlaceholder(endpoint)) {
        // Next.js API integration: success is shown only when the service confirms.
        if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = 'Sending…'; }
        setFormStatus('Sending your enquiry…');
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json().catch(function () { return {}; });
        }).then(function () {
          setFormStatus('Your enquiry was received. We will contact you during business hours.', 'success');
          form.reset();
          refreshHint();
        }).catch(function () {
          setFormStatus('We could not send your enquiry. Please try again or contact us directly.', 'error');
        }).finally(function () {
          if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = originalSendLabel; }
        });
      } else if (!isPlaceholder(BIZ.email)) {
        // Email fallback: opens a pre-filled message. No delivery claim.
        var name = payload.fullName;
        var subject = 'Website enquiry' + (name ? ' from ' + name : '');
        window.location.href = 'mailto:' + BIZ.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(formState.message);
        setFormStatus('Your message has been opened in your email app – press send there to deliver it.');
      } else {
        setFormStatus('Online submission is not configured. Please use the phone number above or try again later.', 'error');
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  /* ---------------- Misc UI ---------------- */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function initYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  }

  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      var show = window.scrollY > 500;
      btn.hidden = !show;
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  function initMobileNav() {
    document.querySelectorAll('#mainNav .nav-link, #mainNav .btn').forEach(function (link) {
      link.addEventListener('click', function () {
        var nav = document.getElementById('mainNav');
        if (nav && nav.classList.contains('show')) {
          var collapse = bootstrap.Collapse.getOrCreateInstance(nav);
          collapse.hide();
        }
      });
    });
  }

  function initReveal() {
    if (window.gsap && window.ScrollTrigger) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    var targets = document.querySelectorAll('.reveal, .section-heading, .work-block, .hours-card, .review-panel, .contact-form, .findus-panel, .client-panel');
    targets.forEach(function (t) { t.classList.add('reveal'); });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (t) { observer.observe(t); });
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    document.querySelectorAll('#mainNav .nav-link').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href && href.charAt(0) === '#') links[href.slice(1)] = a;
    });
    var sections = document.querySelectorAll('main section[id]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          Object.keys(links).forEach(function (key) { links[key].classList.remove('active'); });
          var link = links[entry.target.id];
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    renderContactDetails();
    renderSocialLinks();
    renderWhatsApp();
    renderServices();
    renderHours();
    renderClientLogos();
    renderReviews();
    renderMap();
    renderGallery();
    initFilters();
    renderBeforeAfter();
    initLightbox();
    initForm();
    initYear();
    initBackToTop();
    initMobileNav();
    initReveal();
    initScrollSpy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
