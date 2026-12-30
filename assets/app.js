
document.addEventListener('DOMContentLoaded',function(){
 var ann=document.getElementById('announce');var close=document.getElementById('announce-close');
 if(close&&ann){close.addEventListener('click',function(){ann.remove();});}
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
  function run(){var q=fq.value.toLowerCase(),shown=0;cards.forEach(function(c){var ok=c.textContent.toLowerCase().indexOf(q)>-1&&(!fw.value||c.getAttribute('data-weight')===fw.value)&&(!fe.value||c.getAttribute('data-era')===fe.value);c.style.display=ok?'':'none';if(ok)shown++;});if(count)count.textContent=shown+' profile(s) shown';}
  [fq,fw,fe].forEach(function(el){el.addEventListener('input',run);el.addEventListener('change',run);});run();}
 // Search page
 var sq=document.getElementById('site-search-q'),results=document.getElementById('search-results');
 if(sq&&results){var params=new URLSearchParams(location.search);sq.value=params.get('q')||'';
  fetch('/search-index.json').then(function(r){return r.json();}).then(function(index){
   function run(){var q=sq.value.trim().toLowerCase();if(!q){results.innerHTML='<p>Type a word such as jab, gloves, Ali or scoring.</p>';return;}
    var hits=index.filter(function(x){return (x.title+' '+x.category+' '+x.description).toLowerCase().indexOf(q)>-1;});
    results.innerHTML=hits.length?hits.map(function(x){return '<article class="card"><a class="thumbwrap" href="'+x.url+'"><img src="'+x.image+'" alt="'+x.alt+'" loading="lazy" width="800" height="500"></a><div class="pad"><p class="tag">'+x.category+'</p><h3><a href="'+x.url+'">'+x.title+'</a></h3><p class="excerpt">'+x.description+'</p><a class="more" href="'+x.url+'">See More</a></div></article>';}).join(''):'<div class="empty"><h3>No results found</h3><p>Try a shorter word, or browse Training, Techniques and Learn from the menu.</p></div>';}
   sq.addEventListener('input',run);run();}).catch(function(){results.innerHTML='<p>Search index could not be loaded. Please browse the menu categories.</p>';});}
});
