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

// Give every box a name for screen readers: its own label, or its table heading
{const name=e=>{if(e.getAttribute('aria-label')||e.labels?.length||e.type==='hidden')return;const f=e.closest('.field')?.querySelector('label'),td=e.closest('td'),tb=td?.closest('table');let n=f?.textContent;
if(!n&&tb){const h=tb.querySelectorAll('thead th')[td.cellIndex]?.textContent.trim(),r=td.parentNode.cells[0],v=r&&(r.querySelector('input')?.value||r.textContent.trim());n=[r!==td&&v,h].filter(Boolean).join(', ')}
n=(n||e.placeholder||e.closest('div')?.previousElementSibling?.textContent||'').trim().slice(0,90);if(n)e.setAttribute('aria-label',n)};
const all=()=>document.querySelectorAll('input,select,textarea').forEach(name);let w;all();new MutationObserver(()=>{clearTimeout(w);w=setTimeout(all,200)}).observe(document.body,{childList:true,subtree:true})}
