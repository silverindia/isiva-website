// isiva.in — menu for the free teaching tools
{
const nav=document.querySelector('.top .nav'),burger=document.querySelector('.top .burger'),subs=[...document.querySelectorAll('.top .nav button')];
const shut=x=>subs.forEach(b=>{if(b!==x){b.setAttribute('aria-expanded','false');b.nextElementSibling.classList.remove('open')}});
burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
subs.forEach(b=>b.addEventListener('click',()=>{shut(b);b.setAttribute('aria-expanded',String(b.nextElementSibling.classList.toggle('open')))}));
document.addEventListener('click',e=>{if(!e.target.closest('.top')){shut();nav.classList.remove('open')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){shut();nav.classList.remove('open')}});
document.querySelector('#year').textContent=new Date().getFullYear();
}
