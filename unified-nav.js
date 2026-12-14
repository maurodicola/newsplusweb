/* Stesso gruppo di pulsanti su tutte le pagine interne di TEST. */
(function(){
const iconBack='<svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
const iconHome='<svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/></svg>';
const iconTheme='<svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20V2Z"/><path d="M12 2a10 10 0 0 1 0 20"/><path d="M12 5v14"/></svg>';
const storage='newsplus-test-theme';
function init(){
const article=document.querySelector('.article-header');
const directory=document.querySelector('.test-header-actions, body > header .test-unified-nav');
const tv=!article&&!directory&&document.querySelector('header .test-back');
const target=directory|| (article?article:tv?document.querySelector('body > header'):null);
if(!target)return;
let nav;
if(directory){nav=directory;nav.replaceChildren();document.querySelector('body > header #theme')?.remove();}
else {nav=document.createElement('nav');if(article){const old=article.querySelector('.article-nav-icons');if(old)old.remove();article.prepend(nav);}else{document.querySelector('header .test-back')?.remove();document.querySelector('header .home-icon')?.remove();document.querySelector('header #theme')?.remove();const h=target.querySelector('h1');h?.insertAdjacentElement('afterend',nav);}}
nav.classList.add('test-unified-nav');
nav.setAttribute('aria-label','Navigazione');
const articlePath=!!article;
const homeHref=articlePath?'../../':'../';
const back=document.createElement('button');back.type='button';back.className='test-unified-control';back.dataset.tooltip='Indietro';back.setAttribute('aria-label','Indietro');back.innerHTML=iconBack;back.addEventListener('click',()=>{if(history.length>1)history.back();else location.href=homeHref;});
const home=document.createElement('a');home.className='test-unified-control';home.href=homeHref;home.dataset.tooltip='Home';home.setAttribute('aria-label','Torna alla home');home.innerHTML=iconHome;
const theme=document.createElement('button');theme.type='button';theme.className='test-unified-control';theme.dataset.tooltip='Giorno / notte';theme.setAttribute('aria-label','Cambia modalità giorno e notte');theme.innerHTML=iconTheme;
nav.append(back,home,theme);
const existingMiaHeader=!article?document.querySelector('body > header.mia-header'):null;
const masthead=article?document.querySelector('.editorial-bar'):(existingMiaHeader||document.createElement('div'));
if(masthead){
 if(article){
   masthead.classList.add('newsplus-global-masthead');
   masthead.querySelector('#editorial-theme')?.remove();
   masthead.append(nav);
 }else if(existingMiaHeader){
   masthead.classList.add('newsplus-global-masthead');
   masthead.append(nav);
 }else{
   masthead.className='newsplus-global-masthead';
   const brand=document.createElement('a');
   brand.className='newsplus-global-brand';
   brand.href='../';
   brand.innerHTML='News<b>+</b> Web';
   masthead.append(brand,nav);
   const pageHeader=document.querySelector('body > header');
   if(pageHeader)pageHeader.before(masthead);
 }
}

function apply(dark){document.documentElement.classList.toggle('newsplus-test-dark',dark);if(article||tv)document.body.classList.toggle('dark',dark);try{localStorage.setItem(storage,dark?'dark':'light')}catch(e){}}
let dark=false;try{dark=localStorage.getItem(storage)==='dark'}catch(e){}
apply(dark);
theme.addEventListener('click',()=>apply(!document.documentElement.classList.contains('newsplus-test-dark')));
const top=document.querySelector('.back-to-top');if(top){top.addEventListener('click',()=>{nav.querySelector('.test-unified-control')?.focus({preventScroll:true});});}
}

/* Tooltip unico: compare al passaggio del mouse e quando l'elemento
   riceve il fuoco da tastiera o telecomando (Fire TV). */
function initTooltips(){
const tip=document.createElement('div');tip.className='np-tooltip';tip.setAttribute('aria-hidden','true');document.body.appendChild(tip);let current=null;
function show(el){current=el;tip.textContent=el.getAttribute('data-tooltip');const r=el.getBoundingClientRect();tip.style.left=(r.left+r.width/2)+'px';tip.style.top=(r.bottom+8)+'px';requestAnimationFrame(()=>{const tr=tip.getBoundingClientRect();const x=Math.min(Math.max(tr.left,8),innerWidth-tr.width-8);tip.style.left=(x+tr.width/2)+'px';if(tr.bottom>innerHeight-8)tip.style.top=(r.top-tr.height-8)+'px';tip.classList.add('is-visible')});}
function hide(el){if(current!==el)return;current=null;tip.classList.remove('is-visible');}
document.querySelectorAll('[data-tooltip]').forEach(el=>{el.addEventListener('mouseenter',()=>show(el));el.addEventListener('mouseleave',()=>hide(el));el.addEventListener('focus',()=>show(el));el.addEventListener('blur',()=>hide(el));});
addEventListener('scroll',()=>{if(current)hide(current);},{passive:true});
}
function start(){init();initTooltips();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
