(function () {
  var cfg = window.SITE_CONFIG || {};
  var form = document.getElementById('adForm');
  var statusEl = document.getElementById('status');
  var submitBtn = document.getElementById('submitBtn');

  document.getElementById('arenaName').textContent = cfg.arenaName;
  document.getElementById('year').textContent = new Date().getFullYear();

  // Light / dark theme toggle (light by default, choice remembered)
  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });


  // Sample-ad slideshow on the hero screens: IT screen, Non-IT screen and the main screen
  // take turns being highlighted, and each shows its own category of sample ads.
  (function () {
    var U = function (id) { return 'https://images.unsplash.com/photo-' + id + '?w=720&q=70&auto=format&fit=crop'; };
    var IT = [
      { img: U('1517694712202-14dd9538aa97'), t: 'Learn to Code', s: 'Weekend batches open' },
      { img: U('1461749280684-dccba630e2f6'), t: 'Build Your App', s: 'Web &amp; mobile development' },
      { img: U('1498050108023-c5249f4df085'), t: 'Hire Top Developers', s: 'IT jobs &amp; recruitment' },
      { img: U('1518770660439-4636190af475'), t: 'Smart Hardware', s: 'Laptops, gadgets &amp; networking' },
      { img: U('1550751827-4bd374c3f58b'), t: 'Secure Your Business', s: 'Cloud &amp; cyber security' }
    ];
    var NON = [
      { img: U('1555396273-367ea4eb4db5'), t: 'Taste the Difference', s: 'Family restaurant offers' },
      { img: U('1490645935967-10de6ba17061'), t: 'Fresh &amp; Healthy', s: 'Organic meals daily' },
      { img: U('1534438327276-14e5300c3a48'), t: 'Get Fit, Stay Strong', s: 'Join our gym today' },
      { img: U('1556742049-0cfed4f6a45d'), t: 'Shop Local', s: 'Weekend store discounts' },
      { img: U('1517248135467-4c7edcad34c4'), t: 'Book Your Table', s: 'Celebrate with us' }
    ];
    var root = document.getElementById('screens');
    if (!root) return;
    // The single LCD plays IT and Non-IT sample ads alternately; the matching
    // plain card below is highlighted while its category is on air.
    var ads = [];
    for (var n = 0; n < 5; n++) { ads.push({ cat: 'it', a: IT[n] }); ads.push({ cat: 'nonit', a: NON[n] }); }
    var box = root.querySelector('.slides');
    var cards = { it: root.querySelector('[data-cat="it"]'), nonit: root.querySelector('[data-cat="nonit"]') };
    ads.forEach(function (x) {
      var d = document.createElement('div');
      d.className = 'slide';
      d.innerHTML = '<img alt="" src="' + x.a.img + '"><div class="cap">' + x.a.t + '<small>' + x.a.s + '</small></div>';
      box.appendChild(d);
    });
    var cur = -1;
    function turn() {
      if (cur >= 0) box.children[cur].classList.remove('on');
      cur = (cur + 1) % ads.length;
      box.children[cur].classList.add('on');
      var cat = ads[cur].cat;
      cards.it.classList.toggle('active', cat === 'it');
      cards.nonit.classList.toggle('active', cat === 'nonit');
    }
    turn();
    setInterval(turn, 3500);
  })();

  // Scroll reveal
  // Extra scroll transitions: reveal more elements and stagger them
  document.querySelectorAll('fieldset, .actions, .check, .foot, .addr, .mapbox, .stats li, .section > .muted').forEach(function (el, i) {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
      el.style.transitionDelay = (el.matches('.stats li') ? (i % 3) * 0.12 : 0) + 's';
    }
  });
  document.querySelectorAll('.ccard li').forEach(function (li, i) {
    li.style.setProperty('--i', i % 5);
  });
  var mapbox = document.querySelector('.mapbox');
  if (mapbox) mapbox.classList.add('from-right');
  var addr = document.querySelector('.addr');
  if (addr) addr.classList.add('from-left');

  // Parallax: background glows and hero screens drift at different speeds while scrolling
  var g1 = document.querySelector('.g1'), g2 = document.querySelector('.g2'), scr = document.getElementById('screens');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      if (g1) g1.style.translate = '0 ' + (y * 0.25) + 'px';
      if (g2) g2.style.translate = '0 ' + (-y * 0.18) + 'px';
      if (scr && y < 900) scr.style.translate = '0 ' + (y * -0.06) + 'px';
      ticking = false;
    });
  }, { passive: true });

  // Announcer: a person with a megaphone walks left -> right along the bottom of the screen
  // as you scroll (walks back, facing left, when you scroll up) and pauses when you stop.
  (function () {
    var m = document.getElementById('mega');
    if (!m) return;
    var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    var cx = null, last = window.scrollY, face = 1, idle = 0;
    var bubble = document.getElementById('mbubble');
    // What the character does (and says) depends on which section you are reading
    var scenes = [
      { sel: '.hero',        act: 'announce', say: 'Advertise your brand here! \ud83d\udce2' },
      { sel: '#categories',  act: 'wave',     say: 'IT or Non-IT, everyone is welcome \ud83d\udc4b' },
      { sel: '#how',         act: 'announce', say: 'Just 4 easy steps to go live!' },
      { sel: '#enquire',     act: 'jump',     say: 'Fill the form, it takes a minute \u270d\ufe0f' },
      { sel: '#visit',       act: 'wave',     say: 'Come and visit us \ud83d\udccd' }
    ];
    scenes.forEach(function (s) { s.el = document.querySelector(s.sel); });
    var scene = null;
    function pickScene() {
      var mid = window.innerHeight * 0.5, found = scenes[0];
      scenes.forEach(function (s) {
        if (!s.el) return;
        var r = s.el.getBoundingClientRect();
        if (r.top <= mid) found = s;
      });
      if (found !== scene) {
        scene = found;
        m.classList.remove('act-announce', 'act-wave', 'act-jump');
        m.classList.add('act-' + found.act);
        bubble.textContent = found.say;
        bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
      }
    }
    function frame() {
      var vw = window.innerWidth, vh = window.innerHeight, w = m.offsetWidth, hh = m.offsetHeight;
      var max = Math.max(1, document.documentElement.scrollHeight - vh);
      var p = Math.min(1, Math.max(0, window.scrollY / max));
      var d = window.scrollY - last; last = window.scrollY;
      if (Math.abs(d) > 0.3) { face = d > 0 ? 1 : -1; idle = 0; } else idle++;
      var tx = 8 + (vw - w - 100) * p;
      if (cx === null) cx = -w;
      var moving = Math.abs(tx - cx) > 1.5;
      cx += (tx - cx) * 0.07;
      pickScene();
      m.classList.toggle('walking', moving);
      var bw = bubble.offsetWidth, bx = Math.max(8, Math.min(vw - bw - 8, cx + w * 0.35));
      bubble.style.transform = 'translate(' + bx + 'px,' + (vh - hh - 6 - bubble.offsetHeight - 6) + 'px)';
      m.style.transform = 'translate(' + cx + 'px,' + (vh - hh - 6) + 'px) scaleX(' + face + ')';
      if (!reduce) requestAnimationFrame(frame);
    }
    frame();
    if (reduce) window.addEventListener('scroll', frame, { passive: true });
  })();

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // Sticky nav style + scroll progress bar
  var nav = document.getElementById('nav');
  var bar = document.getElementById('progress');
  function onScroll() {
    nav.classList.toggle('stuck', window.scrollY > 20);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3D tilt on cards (mouse devices only)
  if (window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.tilt').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = 'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-4px)';
      });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
  }

  function waLink(text) {
    return 'https://wa.me/' + encodeURIComponent(cfg.whatsappNumber) + '?text=' + encodeURIComponent(text);
  }

  // Email address is assembled here (not written in the HTML) to reduce spam harvesting
  (function () {
    var addr = ['mail2yellareswari', 'gmail.com'].join('@');
    var t = document.getElementById('mailText'), l = document.getElementById('mailLink');
    if (t) t.textContent = addr;
    if (l) l.href = 'mailto:' + addr + '?subject=' + encodeURIComponent('Advertising enquiry');
  })();

  // Generic WhatsApp buttons (opens a chat to the owner's number)
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.href = waLink(el.getAttribute('data-wa'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  var today = new Date().toISOString().split('T')[0];
  form.elements.start_date.min = today;

  function summary() {
    var f = form.elements;
    return [
      'New ad enquiry',
      'Business: ' + f.business_name.value,
      'Contact: ' + f.contact_person.value,
      'Phone: ' + f.phone.value,
      'Email: ' + f.email.value,
      'Category: ' + f.category.value + ' (' + f.industry.value + ')',
      'Format: ' + f.ad_format.value,
      'Screens: ' + f.screens.value,
      'Duration: ' + f.duration.value,
      'Start: ' + f.start_date.value,
      f.ad_link.value ? 'Link: ' + f.ad_link.value : '',
      f.message.value ? 'Notes: ' + f.message.value : ''
    ].filter(Boolean).join('\n');
  }

  function setStatus(msg, isErr) {
    statusEl.textContent = msg;
    statusEl.className = isErr ? 'err' : '';
  }

  // Send the filled-in form to the owner's WhatsApp instead of email
  document.getElementById('waFormBtn').addEventListener('click', function () {
    if (!form.checkValidity()) { form.reportValidity(); return; }
    window.open(waLink(summary()), '_blank', 'noopener');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.elements.botcheck.checked) return; // spam trap

    if (!cfg.web3formsKey || cfg.web3formsKey.indexOf('YOUR_') === 0) {
      setStatus('Email delivery is not set up yet. Please use "Send via WhatsApp instead".', true);
      return;
    }

    var data = new FormData(form);
    data.append('access_key', cfg.web3formsKey);
    data.append('subject', 'New ad enquiry: ' + form.elements.business_name.value + ' (' + form.elements.category.value + ')');
    data.append('from_name', cfg.arenaName + ' Ads website');
    data.delete('consent');

    submitBtn.disabled = true;
    setStatus('Sending…');

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.success) throw new Error(res.message || 'Failed');
        form.hidden = true;
        var t = document.getElementById('thanks');
        t.hidden = false;
        document.getElementById('waThanks').href = waLink('Hi, I have just submitted an ad enquiry for ' + form.elements.business_name.value + '.');
        document.getElementById('waThanks').target = '_blank';
        t.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function () {
        setStatus('Sorry, something went wrong. Please try again or use "Send via WhatsApp instead".', true);
        submitBtn.disabled = false;
      });
  });
})();
