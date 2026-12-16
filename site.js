
(function(){
 var b=document.querySelector('.burger'),m=document.querySelector('.menu');
 if(b){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
 var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var els=[].slice.call(document.querySelectorAll('.reveal'));
 if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}
 else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}
 // count-up 600ms
 [].slice.call(document.querySelectorAll('[data-count]')).forEach(function(el){
  var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,done=false;
  function fmt(v){return v.toLocaleString('ko-KR',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
  if(rm){el.textContent=fmt(to);return}
  var o=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!done){done=true;var t0=performance.now();(function s(t){var p=Math.min(1,(t-t0)/600);var e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(s);else el.textContent=fmt(to)})(t0)}});o.observe(el)});
})();
