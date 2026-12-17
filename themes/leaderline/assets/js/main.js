(function(){
  var d=document, root=d.documentElement;
  root.classList.add('js');
  var header=d.querySelector('[data-header]');
  function onScroll(){ if(header){ header.classList.toggle('scrolled', window.scrollY>30); } }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var tgl=d.querySelector('[data-nav-toggle]');
  if(tgl){
    tgl.addEventListener('click', function(){
      var open=d.body.classList.toggle('nav-open');
      tgl.setAttribute('aria-expanded', open?'true':'false');
    });
    d.querySelectorAll('.main-nav a').forEach(function(a){ a.addEventListener('click', function(){ d.body.classList.remove('nav-open'); tgl.setAttribute('aria-expanded','false'); }); });
  }
  var reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el){
    var target=parseInt(el.getAttribute('data-count'),10); if(isNaN(target)||reduce) return;
    var start=target>1000?target-25:0, t0=null, dur=1400;
    function step(ts){ if(!t0) t0=ts; var k=Math.min((ts-t0)/dur,1); var e=1-Math.pow(1-k,3);
      el.textContent=Math.round(start+(target-start)*e); if(k<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var items=d.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ items.forEach(function(e){e.classList.add('in')}); return; }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in');
      en.target.querySelectorAll('[data-count]').forEach(countUp); io.unobserve(en.target);} });
  },{threshold:0, rootMargin:'0px 0px -6% 0px'});
  items.forEach(function(e){ io.observe(e); });
})();
