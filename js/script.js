(function(){
  "use strict";

  /* Mobile nav toggle */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function(){
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click', function(){ navLinks.classList.remove('open'); });
    });
  }

  /* Scroll cue */
  var scrollCue = document.getElementById('scrollCue');
  if (scrollCue) {
    scrollCue.addEventListener('click', function(){
      var next = document.getElementById('bienvenue');
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* Countdown to the wedding */
  var WEDDING_DATE = new Date('2027-09-08T16:00:00+02:00').getTime();
  var dEl = document.getElementById('cd-days');
  var hEl = document.getElementById('cd-hours');
  var mEl = document.getElementById('cd-mins');
  var sEl = document.getElementById('cd-secs');

  function pad(n){ return String(n).padStart(2, '0'); }

  function tick(){
    var now = Date.now();
    var diff = WEDDING_DATE - now;
    if (diff < 0) diff = 0;
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins = Math.floor((diff % 3600000) / 60000);
    var secs = Math.floor((diff % 60000) / 1000);
    if (dEl) dEl.textContent = pad(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(mins);
    if (sEl) sEl.textContent = pad(secs);
  }
  tick();
  setInterval(tick, 1000);

  /* Franglais toggle: swaps hero copy between French and its wink-wink English translation */
  var langToggle = document.getElementById('langToggle');
  var frenchMode = true;
  if (langToggle) {
    langToggle.addEventListener('click', function(){
      frenchMode = !frenchMode;
      var attr = frenchMode ? 'data-fr' : 'data-en';
      document.querySelectorAll('[data-en][data-fr]').forEach(function(el){
        el.textContent = el.getAttribute(attr);
      });
      langToggle.textContent = frenchMode ? '🇫🇷 Mode Français' : '🇬🇧 English Mode';
    });
  }

  /* RSVP form: front-end only for now.
     To actually collect responses, point this form at a service like
     Formspree, Netlify Forms, or a Google Form, then swap this handler
     for a real submit (or remove preventDefault). */
  var form = document.getElementById('rsvpForm');
  var thanks = document.getElementById('rsvpThanks');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      form.hidden = true;
      if (thanks) thanks.hidden = false;
      launchConfetti();
    });
  }

  function launchConfetti(){
    var layer = document.getElementById('confettiLayer');
    if (!layer) return;
    var pieces = ['🥐','🍷','⚜️','🥖','🧀','🥂'];
    for (var i = 0; i < 32; i++) {
      (function(){
        var span = document.createElement('span');
        span.className = 'confetti-piece';
        span.textContent = pieces[Math.floor(Math.random() * pieces.length)];
        span.style.left = (Math.random() * 100) + 'vw';
        span.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
        span.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
        layer.appendChild(span);
        setTimeout(function(){ span.remove(); }, 4200);
      })();
    }
  }

})();
