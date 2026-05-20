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

/* ── Side nav active section detection ── */
(function(){
  var ids=['hero','about','skills','accomplishments','experience','certifications','portfolio','education','contact'];
  var items=document.querySelectorAll('.snav-item');
  if(items.length === 0) return;
  function onScroll(){
    var scrollY=window.scrollY+window.innerHeight/2;
    var active=ids[0];
    ids.forEach(function(id){
      var el=document.getElementById(id);
      if(el&&el.offsetTop<=scrollY)active=id;
    });
    items.forEach(function(item,i){
      item.classList.toggle('active',ids[i]===active);
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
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
