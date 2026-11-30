(function(){
  var langs=['ko','en','ru'];
  function pick(){var h=(location.hash||'').slice(1);if(langs.indexOf(h)>=0)return h;try{var s=localStorage.getItem('lang');if(langs.indexOf(s)>=0)return s}catch(e){}return 'ko'}
  function set(l){
    document.querySelectorAll('.lang').forEach(function(s){s.hidden=s.dataset.lang!==l});
    document.querySelectorAll('[data-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l)});
    document.documentElement.lang=l;
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  document.querySelectorAll('[data-set]').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.set);history.replaceState(null,'','#'+b.dataset.set)})});
  window.addEventListener('hashchange',function(){set(pick())});
  set(pick());
})();
