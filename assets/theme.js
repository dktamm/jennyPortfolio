
(function(){
  var root=document.documentElement;
  try{if(sessionStorage.getItem('portfolio-theme')==='dark')root.dataset.theme='dark';}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
    var button=document.querySelector('.theme-toggle');
    if(!button)return;
    function update(){
      var dark=root.dataset.theme==='dark';
      button.setAttribute('aria-pressed',String(dark));
      button.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
      button.title=dark?'Switch to light mode':'Switch to dark mode';
    }
    button.addEventListener('click',function(){
      var theme=root.dataset.theme==='dark'?'light':'dark';
      root.dataset.theme=theme;
      try{sessionStorage.setItem('portfolio-theme',theme);}catch(e){}
      update();
    });
    update();
  });
})();

document.addEventListener('DOMContentLoaded',function(){
  var header=document.querySelector('body > header');
  if(!header)return;
  var idleTimer;
  function reveal(){
    header.classList.remove('is-scrolling');
  }
  window.addEventListener('scroll',function(){
    clearTimeout(idleTimer);
    if(window.scrollY>0 && !header.contains(document.activeElement)){
      header.classList.add('is-scrolling');
    }else{
      reveal();
    }
    idleTimer=setTimeout(reveal,180);
  },{passive:true});
  header.addEventListener('focusin',reveal);
});

/* Category context lives in the URL, so new tabs, refresh and Back retain it. */
document.addEventListener('DOMContentLoaded',function(){
 const labels={all:'All work',movement:'Technical design',athleisure:'Athleisure',lifestyle:'Lifestyle athleisure',everyday:'Bags',intimates:'Intimates'};
 const params=new URLSearchParams(location.search);
 const category=Object.hasOwn(labels,params.get('category'))?params.get('category'):'all';
 const preview=location.pathname==='/work-preview.html'||params.get('view')==='preview';
 const home=preview?'/work-preview.html':'/';
 if(preview){labels.movement='Technical design';labels.lifestyle='Lifestyle athleisure';}
 const grid=document.querySelector('#projects');
 const filters=Array.from(document.querySelectorAll('[data-filter]'));
 function destination(cat){return home+(preview?'?v=4&category=':'?category=')+cat+'#work';}
 function apply(cat,update){
   if(!Object.hasOwn(labels,cat))cat='all';
   if(grid){
     grid.classList.toggle('is-filtered',cat!=='all');
     grid.querySelectorAll('.project').forEach(function(card){
       card.hidden=cat!=='all'&&!card.dataset.category.split(' ').includes(cat);
       if(card.tagName==='A'){
         const target=new URL(card.href,location.origin);
         target.searchParams.set('category',cat);
         if(preview)target.searchParams.set('view','preview');else target.searchParams.delete('view');
         card.href=target.pathname+target.search;
       }
     });
     filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===cat)));
   }
   if(update)history.replaceState(null,'',destination(cat));
   if(window.updatePreviewCategory)window.updatePreviewCategory(cat);
 }
 if(grid&&filters.length){
   filters.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.filter,true)));
   apply(category,false);
   window.addEventListener('pageshow',()=>apply(new URLSearchParams(location.search).get('category')||'all',false));
   window.addEventListener('popstate',()=>apply(new URLSearchParams(location.search).get('category')||'all',false));
 }
 if(!grid){
   document.querySelectorAll('.back-link').forEach(a=>{a.href=destination(category);a.textContent=category==='all'?'All work':'Back to '+labels[category];});
   document.querySelectorAll('nav a').forEach(a=>{if(a.textContent.trim()==='Work')a.href=destination(category);});
 }
 if(preview){
   document.querySelectorAll('a.brand').forEach(a=>a.href='/work-preview.html');
   document.querySelectorAll('nav a').forEach(a=>{if(a.textContent.trim()==='About')a.href='/about.html?view=preview&category='+category;});
 }
});
