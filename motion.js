document.documentElement.classList.add('js');
(function(){
  var els=document.querySelectorAll('.reveal,.stagger,.stall,[data-count]');
  function count(el){var end=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=null,d=1600;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=pre+end.toLocaleString()+suf;return}
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(end*e).toLocaleString()+suf;if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step)}
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.dataset.count)count(e)});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');if(en.target.dataset.count)count(en.target);io.unobserve(en.target)}})},{threshold:.2});
  els.forEach(function(e){io.observe(e)});
  // pause background videos when offscreen
  var vio=new IntersectionObserver(function(es){es.forEach(function(en){var v=en.target;if(en.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})});
  document.querySelectorAll('video.bg').forEach(function(v){vio.observe(v)});
})();
