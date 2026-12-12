/* ========================================
   Abdullah Ahmed Ashan — Portfolio Scripts
   Shared across all pages
   ======================================== */

/* ── Modal functions for portfolio (used on index only) ── */

function openModal(card){
  var img=card.querySelector('.portfolio-img');
  var data=card.querySelector('.modal-data');
  if(!img || !data) return;
  document.getElementById('modal-img').src=img.src;
  document.getElementById('modal-img').classList.remove('revealed');
  document.getElementById('modal-reveal-btn').classList.remove('hidden');
  document.getElementById('modal-title').textContent=data.querySelector('.md-title').textContent;
  document.getElementById('modal-desc').textContent=data.querySelector('.md-desc').textContent;
  document.getElementById('modal-tool-badge').textContent=data.querySelector('.md-tool').textContent+' · '+data.querySelector('.md-year').textContent;
  document.getElementById('modal-overlay').classList.add('active');
  document.body.style.overflow='hidden';
}
function revealImg(){
  document.getElementById('modal-img').classList.add('revealed');
  document.getElementById('modal-reveal-btn').classList.add('hidden');
}
function closeModal(){
  var overlay = document.getElementById('modal-overlay');
  if(!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow='';
}
function handleOverlayClick(e){if(e.target===document.getElementById('modal-overlay'))closeModal();}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});

/* ── Sidebar active section ── */
(function(){
  var links=[].slice.call(document.querySelectorAll('.sb-link'));
  if(!links.length) return;
  var secs=links.map(function(a){return document.getElementById(a.dataset.target);});
  function onScroll(){
    var y=window.scrollY+window.innerHeight*0.4, act=0;
    secs.forEach(function(s,i){ if(s && s.offsetTop<=y) act=i; });
    links.forEach(function(a,i){
      var on=i===act; a.classList.toggle('active',on);
      if(on) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();

/* ── Top nav: solid background on scroll ── */
(function(){
  var nav = document.getElementById('top-nav');
  if(!nav) return;
  function onScroll(){
    if(window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

/* ── Mobile burger menu ── */
(function(){
  var burger = document.getElementById('nav-burger');
  var links  = document.getElementById('nav-links');
  if(!burger || !links) return;
  burger.addEventListener('click', function(){
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && links.classList.contains('open')){
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
})();

/* ── Dark mode toggle ── */
(function(){
  var t = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', t);
  if(t === 'dark') {
    var icon = document.getElementById('toggle-icon');
    if(icon) icon.textContent = '☀️';
  }
})();
function toggleTheme(){
  var cur = document.documentElement.getAttribute('data-theme') || 'light';
  var next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  var icon = document.getElementById('toggle-icon');
  if(icon) icon.textContent = next === 'dark' ? '☀️' : '🌙';
}

/* ═══════════════════════════════════════════
   LANGUAGE SWITCHER — AR / EN
   ═══════════════════════════════════════════ */
(function(){
  var currentLang = localStorage.getItem('lang') || 'en';

  function applyLang(lang){
    var html = document.documentElement;
    var icon = document.getElementById('lang-icon');
    var isAr = lang === 'ar';

    /* Direction & lang attribute */
    html.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    html.setAttribute('lang', isAr ? 'ar' : 'en');

    /* Toggle icon */
    if(icon) icon.textContent = isAr ? 'EN' : 'AR';

    /* Swap all translated elements */
    var elements = document.querySelectorAll('[data-i18n-ar]');
    elements.forEach(function(el){
      var arText = el.getAttribute('data-i18n-ar');
      var enText = el.getAttribute('data-i18n-en');

      /* Store original English content first time */
      if(!enText){
        enText = el.innerHTML;
        el.setAttribute('data-i18n-en', enText);
      }

      /* Apply the target language */
      if(isAr){
        el.innerHTML = arText;
      } else {
        el.innerHTML = enText;
      }
    });

    /* Persist preference */
    localStorage.setItem('lang', lang);
    currentLang = lang;
  }

  /* Public function called by the button */
  window.toggleLang = function(){
    applyLang(currentLang === 'ar' ? 'en' : 'ar');
  };

  /* Apply on load (respects saved preference) */
  document.addEventListener('DOMContentLoaded', function(){
    if(currentLang === 'ar') applyLang('ar');
  });
})();

/* ═══════════════════════════════════════
   SCROLL REVEAL ANIMATIONS
   ═══════════════════════════════════════ */
(function(){
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function(el){
      observer.observe(el);
    });
  });
})();

/* ═══════════════════════════════════════
   CONTACT FORM — Web3Forms AJAX
   ═══════════════════════════════════════ */
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var form = document.getElementById('contact-form');
    if(!form) return;

    var btn       = document.getElementById('form-btn');
    var btnText   = document.getElementById('form-btn-text');
    var successEl = document.getElementById('form-success');
    var errorEl   = document.getElementById('form-error');
    var errorMsg  = document.getElementById('form-error-msg');

    function hide(el){ if(el) el.style.display = 'none'; }
    function show(el){ if(el) el.style.display = 'flex'; }

    function setLoading(loading){
      if(!btn) return;
      btn.disabled = loading;
      if(loading){
        btn.innerHTML = '<div class="spinner"></div><span>Sending...</span>';
      } else {
        btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg><span data-i18n-ar="إرسال الرسالة">Send Message</span>';
        btn.disabled = false;
      }
    }

    form.addEventListener('submit', function(e){
      e.preventDefault();
      hide(successEl); hide(errorEl);

      /* Basic validation */
      var name  = (form.querySelector('[name="name"]')?.value    || '').trim();
      var email = (form.querySelector('[name="email"]')?.value   || '').trim();
      var subj  = (form.querySelector('[name="subject_line"]')?.value || '').trim();
      var msg   = (form.querySelector('[name="message"]')?.value || '').trim();

      if(!name || !email || !subj || !msg){
        if(errorMsg) errorMsg.textContent = 'Please fill in all fields.';
        show(errorEl); return;
      }

      /* Check key is configured */
      var key = (form.querySelector('[name="access_key"]')?.value || '').trim();
      if(!key || key === 'YOUR_ACCESS_KEY_HERE'){
        if(errorMsg) errorMsg.textContent = 'Access Key not configured — see instructions below.';
        show(errorEl); return;
      }

      setLoading(true);

      var data = new FormData(form);
      /* Rename subject_line → subject for the actual email subject */
      data.append('subject', '[Portfolio] ' + subj);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data
      })
      .then(function(res){ return res.json(); })
      .then(function(data){
        setLoading(false);
        if(data.success){
          show(successEl);
          form.reset();
          setTimeout(function(){ hide(successEl); }, 7000);
        } else {
          if(errorMsg) errorMsg.textContent = data.message || 'Submission failed. Try again.';
          show(errorEl);
        }
      })
      .catch(function(err){
        setLoading(false);
        if(errorMsg) errorMsg.textContent = 'Network error. Check your connection and try again.';
        show(errorEl);
      });
    });
  });
})();

/* ═══════════════════════════════════════
   MODERN MOTION — Progress, Counters, Reveals
   ═══════════════════════════════════════ */

/* ── Scroll progress bar ── */
(function(){
  var bar = document.getElementById('scroll-progress');
  if(!bar) return;
  function update(){
    var h = document.documentElement;
    var scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + '%';
  }
  window.addEventListener('scroll', update, {passive:true});
  update();
})();

/* ── Animated number counters in hero stats ── */
(function(){
  function animateCount(el, target, suffix, duration){
    var start = 0;
    var startTime = null;
    function step(ts){
      if(!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      /* easeOutExpo */
      var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      el.textContent = Math.round(eased * target) + suffix;
      if(progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      var el = entry.target;
      observer.unobserve(el);
      var text = el.textContent.trim();
      var match = text.match(/^(\d+)(.*)$/);
      if(!match) return;
      var target = parseInt(match[1], 10);
      var suffix = match[2] || '';
      el.parentElement.classList.add('counted');
      animateCount(el, target, suffix, 1400);
    });
  }, {threshold: 0.6});

  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('.stat-num, .acc-num').forEach(function(el){
      observer.observe(el);
    });
  });
})();

/* ── Badge wall + section title observers ── */
(function(){
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.2});

  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('.badge-wall, .section-title').forEach(function(el){
      obs.observe(el);
    });
  });
})();

/* ── Parallax on hero shapes (mouse move) ── */
(function(){
  var hero = document.getElementById('hero');
  if(!hero) return;
  var shapes = null;
  hero.addEventListener('mousemove', function(e){
    if(window.innerWidth < 900) return;
    if(!shapes) shapes = hero.querySelectorAll('.geo-shape');
    var cx = (e.clientX / window.innerWidth - 0.5);
    var cy = (e.clientY / window.innerHeight - 0.5);
    shapes.forEach(function(s, i){
      var depth = (i % 3 + 1) * 8;
      s.style.marginLeft = (cx * depth) + 'px';
      s.style.marginTop = (cy * depth) + 'px';
    });
  }, {passive:true});
})();

/* Hero name: stagger the blur-in letter by letter */
(function(){
  var letters = document.querySelectorAll('.hero-name .bl');
  letters.forEach(function(el, i){ el.style.animationDelay = (120 + i * 55) + 'ms'; });
})();
