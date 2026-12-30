
/* ===== pro animation: reveal + image fade (runs immediately, defer script) ===== */
(function(){
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.add('js-anim');
 function markImg(img){if(img.complete){img.classList.add('loaded');}
  else{img.addEventListener('load',function(){img.classList.add('loaded');},{once:true});
       img.addEventListener('error',function(){img.classList.add('loaded');},{once:true});}}
 document.querySelectorAll('.thumbwrap img,.featured img,.hero-mini img,.mega-thumb img').forEach(markImg);
 window.__bwMarkImgs=function(root){(root||document).querySelectorAll('.thumbwrap img,.featured img').forEach(markImg);};
 if(reduced||!('IntersectionObserver' in window))return;
 var sel='section.block .wrap>h2.sec,section.block .wrap>.sub,.card,.pagehead .featured,.article h2,.article .callout,aside .box,.empty,.newsletter .wrap>*,.cta .wrap>*,footer .foot>div';
 var els=[].slice.call(document.querySelectorAll(sel));
 var vh=window.innerHeight||800;
 var pending=els.filter(function(el){return el.getBoundingClientRect().top>vh*0.88;});
 if(!pending.length)return;
 pending.forEach(function(el){
  var parent=el.parentElement,idx=0;
  if(parent){idx=[].indexOf.call(parent.children,el);}
  var delay=Math.min(idx%4,3)*80;
  el.classList.add('reveal-pending');
  el.style.transitionDelay=delay+'ms';
  el.setAttribute('data-reveal-delay',delay);
 });
 var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   if(!en.isIntersecting)return;
   var el=en.target,d=parseInt(el.getAttribute('data-reveal-delay')||'0',10);
   el.classList.add('in');io.unobserve(el);
   setTimeout(function(){el.style.transitionDelay='';el.classList.remove('reveal-pending','in');},950+d);
  });
 },{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
 pending.forEach(function(el){io.observe(el);});
})();
document.addEventListener('DOMContentLoaded',function(){
 var ann=document.getElementById('announce');var close=document.getElementById('announce-close');
 if(close&&ann){close.addEventListener('click',function(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ann.remove();return;}ann.classList.add('dismissing');setTimeout(function(){ann.remove();},320);});}
 var burger=document.getElementById('burger');var drawer=document.getElementById('drawer');
 if(burger&&drawer){function setDrawer(open){drawer.classList.toggle('open',open);burger.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.classList.toggle('drawer-open',open);}
  burger.addEventListener('click',function(){setDrawer(!drawer.classList.contains('open'));});
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDrawer(false);});});
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){setDrawer(false);}});}
 var header=document.querySelector('header.site');
 if(header){var hTick=false;window.addEventListener('scroll',function(){if(hTick)return;hTick=true;requestAnimationFrame(function(){header.classList.toggle('scrolled',window.scrollY>40);hTick=false;});},{passive:true});}
 var backTop=document.getElementById('back-top');
 if(backTop){window.addEventListener('scroll',function(){backTop.classList.toggle('show',window.scrollY>600);},{passive:true});
  backTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});}
 document.querySelectorAll('nav.main .item').forEach(function(it){var a=it.querySelector('a.top');if(!a||!it.querySelector('.mega'))return;
  function set(v){a.setAttribute('aria-expanded',v);it.classList.toggle('open',v);}
  it.addEventListener('mouseenter',function(){set(true);});it.addEventListener('mouseleave',function(){set(false);});
  it.addEventListener('focusin',function(){set(true);});it.addEventListener('focusout',function(){if(!it.contains(document.activeElement))set(false);});});
 var heroBg=document.querySelector('.hero-bg');
 if(heroBg&&window.matchMedia('(min-width:1025px)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var ticking=false;
  window.addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){
   var y=Math.min(window.scrollY,900);heroBg.style.transform='translateY('+(y*0.16)+'px)';ticking=false;});},{passive:true});}
 var sBtn=document.getElementById('search-toggle');var sBox=document.getElementById('searchbox');
 if(sBtn&&sBox){sBtn.addEventListener('click',function(){var open=sBox.classList.toggle('open');sBtn.setAttribute('aria-expanded',open);var i=sBox.querySelector('input');if(open&&i)i.focus();});}
 document.querySelectorAll('form[data-honest]').forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var n=f.querySelector('.form-result');if(n){n.hidden=false;n.textContent=f.getAttribute('data-honest');}});});
 // Fighter directory filter
 var fq=document.getElementById('fighter-q');
 if(fq){var fw=document.getElementById('fighter-weight'),fe=document.getElementById('fighter-era'),cards=[].slice.call(document.querySelectorAll('[data-fighter]')),count=document.getElementById('fighter-count');
  function run(){var q=fq.value.toLowerCase(),shown=0;cards.forEach(function(c){var ok=c.textContent.toLowerCase().indexOf(q)>-1&&(!fw.value||c.getAttribute('data-weight')===fw.value)&&(!fe.value||c.getAttribute('data-era')===fe.value);c.style.display=ok?'':'none';if(ok){shown++;c.classList.remove('reveal-pop');void c.offsetWidth;c.classList.add('reveal-pop');}});if(count)count.textContent=shown+' profile(s) shown';}
  [fq,fw,fe].forEach(function(el){el.addEventListener('input',run);el.addEventListener('change',run);});run();}
 // Search page
 var sq=document.getElementById('site-search-q'),results=document.getElementById('search-results');
 if(sq&&results){var params=new URLSearchParams(location.search);sq.value=params.get('q')||'';
  fetch('/search-index.json').then(function(r){return r.json();}).then(function(index){
   function run(){var q=sq.value.trim().toLowerCase();if(!q){results.innerHTML='<p>Type a word such as jab, gloves, Ali or scoring.</p>';return;}
    var hits=index.filter(function(x){return (x.title+' '+x.category+' '+x.description).toLowerCase().indexOf(q)>-1;});
    results.innerHTML=hits.length?hits.map(function(x){return '<article class="card reveal-pop"><a class="thumbwrap" href="'+x.url+'"><img src="'+x.image+'" alt="'+x.alt+'" loading="lazy" width="800" height="500"></a><div class="pad"><p class="tag">'+x.category+'</p><h3><a href="'+x.url+'">'+x.title+'</a></h3><p class="excerpt">'+x.description+'</p><a class="more" href="'+x.url+'">See More</a></div></article>';}).join(''):'<div class="empty"><h3>No results found</h3><p>Try a shorter word, or browse Training, Techniques and Learn from the menu.</p></div>';}
   sq.addEventListener('input',function(){run();if(window.__bwMarkImgs)window.__bwMarkImgs(results);});run();if(window.__bwMarkImgs)window.__bwMarkImgs(results);}).catch(function(){results.innerHTML='<p>Search index could not be loaded. Please browse the menu categories.</p>';});}
});
