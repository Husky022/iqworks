/* ============================================================
   IQworks — site interactions
   ============================================================ */
(function(){
  'use strict';

  /* ---------- NAV scroll state ---------- */
  var nav = document.querySelector('.nav');
  function onScroll(){
    if(window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = document.querySelector('.nav-burger');
  var mobile = document.querySelector('.mobile-menu');
  if(burger && mobile){
    burger.addEventListener('click', function(){ mobile.classList.add('open'); });
    mobile.querySelectorAll('a, .close').forEach(function(a){
      a.addEventListener('click', function(){ mobile.classList.remove('open'); });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.14, rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* ---------- animated stat counters ---------- */
  function animateCount(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = (el.getAttribute('data-dec')==='1');
    var dur = 1400, start = null;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts-start)/dur, 1);
      var eased = 1 - Math.pow(1-p, 3);
      var v = target*eased;
      el.textContent = dec ? v.toFixed(1) : Math.round(v).toString();
      if(p<1) requestAnimationFrame(step);
      else el.textContent = dec ? target.toFixed(1) : target;
    }
    requestAnimationFrame(step);
  }
  var statIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ animateCount(e.target); statIO.unobserve(e.target); }
    });
  }, {threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){ statIO.observe(el); });

  /* ---------- portfolio filters ---------- */
  var filters = document.querySelectorAll('.pf-filter');
  var items = document.querySelectorAll('.pf-item');
  filters.forEach(function(f){
    f.addEventListener('click', function(){
      filters.forEach(function(x){ x.classList.remove('active'); });
      f.classList.add('active');
      var cat = f.getAttribute('data-cat');
      items.forEach(function(it){
        var show = (cat==='all' || it.getAttribute('data-cat')===cat);
        it.style.display = show ? '' : 'none';
      });
    });
  });

  /* ============================================================
     SCENARIOS INTERACTIVE DEMO
     ============================================================ */
  var SCENES = {
    morning:{
      name:'Утро', time:'07:30', day:'Будний день',
      sky:'linear-gradient(180deg,#ffd9a8,#ffb37a 45%,#ff9e6b)',
      view:'linear-gradient(180deg,#ffd9a8,#f6a96a)', viewBlur:'brightness(1)',
      blinds:10, light:45, lightColor:'rgba(255,221,170,.30)',
      temp:'21.5', tempV:60, lightsTxt:'45%', blindsTxt:'Открыты', security:false,
      lampShade:'#ffd9a8', lampGlow:'0 0 40px rgba(255,200,140,.5)',
      chips:['Свет 45%','Климат 21.5°','Шторы ↑']
    },
    day:{
      name:'День', time:'13:00', day:'Будний день',
      sky:'linear-gradient(180deg,#9ec8f0,#bfe0fb 60%,#e8f4ff)',
      view:'linear-gradient(180deg,#9ec8f0,#dcefff)', viewBlur:'brightness(1.1)',
      blinds:5, light:0, lightColor:'rgba(255,255,255,0)',
      temp:'23.0', tempV:72, lightsTxt:'Выкл', blindsTxt:'Открыты', security:false,
      lampShade:'#2a261d', lampGlow:'none',
      chips:['Свет выкл','Климат 23.0°','Дневной свет']
    },
    evening:{
      name:'Вечер', time:'19:45', day:'Будний день',
      sky:'linear-gradient(180deg,#3a2a52,#a85a4a 55%,#ff9356)',
      view:'linear-gradient(180deg,#3a2a52,#ff9356)', viewBlur:'brightness(.85)',
      blinds:55, light:72, lightColor:'rgba(255,180,120,.34)',
      temp:'22.0', tempV:64, lightsTxt:'72%', blindsTxt:'50%', security:false,
      lampShade:'#ffcaa0', lampGlow:'0 0 50px rgba(255,170,110,.65)',
      chips:['Свет 72%','Климат 22.0°','Шторы 50%']
    },
    night:{
      name:'Ночь', time:'23:30', day:'Будний день',
      sky:'linear-gradient(180deg,#0a1226,#10203f 60%,#1a2c4d)',
      view:'linear-gradient(180deg,#070d1c,#14233f)', viewBlur:'brightness(.6)',
      blinds:96, light:16, lightColor:'rgba(255,170,110,.20)',
      temp:'20.0', tempV:52, lightsTxt:'16%', blindsTxt:'Закрыты', security:false,
      lampShade:'#5a3a26', lampGlow:'0 0 28px rgba(255,150,90,.4)',
      chips:['Свет 16%','Климат 20.0°','Шторы ↓']
    },
    cinema:{
      name:'Кино', time:'21:10', day:'Выходной',
      sky:'linear-gradient(180deg,#07060a,#0d0b14)',
      view:'linear-gradient(180deg,#050409,#0a0810)', viewBlur:'brightness(.4)',
      blinds:100, light:6, lightColor:'rgba(120,90,255,.16)',
      temp:'21.0', tempV:58, lightsTxt:'6%', blindsTxt:'Закрыты', security:false,
      lampShade:'#241a3a', lampGlow:'0 0 26px rgba(120,90,255,.4)',
      chips:['Свет 6%','Климат 21.0°','Режим кино']
    },
    away:{
      name:'Охрана', time:'10:00', day:'Никого нет дома',
      sky:'linear-gradient(180deg,#1a1a1a,#222 60%,#2b2b2b)',
      view:'linear-gradient(180deg,#888,#bbb)', viewBlur:'brightness(.7) grayscale(.4)',
      blinds:80, light:0, lightColor:'rgba(255,255,255,0)',
      temp:'18.0', tempV:40, lightsTxt:'Выкл', blindsTxt:'80%', security:true,
      lampShade:'#2a261d', lampGlow:'none',
      chips:['Охрана ВКЛ','Климат эко 18°','Имитация присутствия']
    }
  };

  var demo = document.querySelector('#demo');
  if(demo){
    var sky = demo.querySelector('.sky');
    var view = demo.querySelector('.window .view');
    var blinds = demo.querySelector('.blinds');
    var glow = demo.querySelector('.lightglow');
    var lampShade = demo.querySelector('.lamp .shade');
    var chipsBox = demo.querySelector('.scene-chips');
    var timeT = demo.querySelector('.scene-time .t');
    var timeD = demo.querySelector('.scene-time .d');
    var panelScene = demo.querySelector('.panel h3');
    // metrics
    var mLights = demo.querySelector('[data-m="lights"] .val');
    var mLightsBar = demo.querySelector('[data-m="lights"] i');
    var mTemp = demo.querySelector('[data-m="temp"] .val');
    var mTempBar = demo.querySelector('[data-m="temp"] i');
    var mBlinds = demo.querySelector('[data-m="blinds"] .val');
    var mBlindsBar = demo.querySelector('[data-m="blinds"] i');
    var mSec = demo.querySelector('[data-m="security"] .val');

    function applyScene(key){
      var s = SCENES[key];
      if(!s) return;
      sky.style.background = s.sky;
      view.style.background = s.view;
      view.style.filter = s.viewBlur;
      blinds.style.height = s.blinds + '%';
      glow.style.background = 'radial-gradient(ellipse 70% 60% at 70% 35%,'+s.lightColor+',transparent 70%)';
      glow.style.opacity = s.light>0 ? 1 : 0;
      lampShade.style.background = s.lampShade;
      lampShade.style.boxShadow = s.lampGlow;
      timeT.textContent = s.time;
      timeD.textContent = s.day;
      panelScene.textContent = 'Сценарий · ' + s.name;
      // chips
      chipsBox.innerHTML = '';
      s.chips.forEach(function(c){
        var d = document.createElement('div');
        d.className = 'chip-live';
        d.innerHTML = '<span class="dot"></span>' + c;
        chipsBox.appendChild(d);
      });
      // metrics
      mLights.textContent = s.lightsTxt;
      mLightsBar.style.width = s.light + '%';
      mTemp.textContent = s.temp + '°';
      mTempBar.style.width = s.tempV + '%';
      mBlinds.textContent = s.blindsTxt;
      mBlindsBar.style.width = (100 - s.blinds) + '%';
      if(s.security){ mSec.textContent = 'Под охраной'; mSec.className = 'val armed'; }
      else { mSec.textContent = 'Снято'; mSec.className = 'val disarmed'; }
    }

    var btns = demo.querySelectorAll('.scene-btn');
    btns.forEach(function(b){
      b.addEventListener('click', function(){
        btns.forEach(function(x){ x.classList.remove('active'); });
        b.classList.add('active');
        applyScene(b.getAttribute('data-scene'));
      });
    });
    // init
    applyScene('evening');
    var evBtn = demo.querySelector('[data-scene="evening"]');
    if(evBtn) evBtn.classList.add('active');
  }

  /* ---------- form ---------- */
  var form = document.querySelector('#leadForm');
  if(form){
    // audience segmented
    form.querySelectorAll('.seg button').forEach(function(b){
      b.addEventListener('click', function(e){
        e.preventDefault();
        var grp = b.parentElement;
        grp.querySelectorAll('button').forEach(function(x){ x.classList.remove('active'); });
        b.classList.add('active');
      });
    });
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var wrap = form.parentElement;
      form.style.display='none';
      var ok = document.createElement('div');
      ok.className='form-ok';
      ok.innerHTML = '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#FF5B2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg>'+
        '<div class="big">Заявка отправлена</div><p>Свяжемся с вами в течение рабочего дня и подготовим предварительную смету.</p>';
      wrap.appendChild(ok);
    });
  }

  /* ---------- live clock in nav (subtle tech detail) ---------- */
  // (kept minimal — no clutter)

})();
