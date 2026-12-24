// isiva.in — menu, publication search, photo fallback, footer year
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const TA=document.documentElement.lang==='ta',tr=(en,ta)=>TA?ta:en; // Tamil pages use the second text
const nav=$('.nav'),burger=$('.burger'),subs=$$('.nav button');
const shut=x=>subs.forEach(b=>{if(b!==x){b.setAttribute('aria-expanded','false');b.nextElementSibling.classList.remove('open')}});
const closeAll=()=>{shut();nav.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
subs.forEach(b=>b.addEventListener('click',()=>{shut(b);b.setAttribute('aria-expanded',String(b.nextElementSibling.classList.toggle('open')))}));
document.addEventListener('click',e=>{if(!e.target.closest('.top')||e.target.closest('.nav a'))closeAll()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#year').textContent=new Date().getFullYear();

// If a photo file is missing, show a captioned tile instead of a broken image
const tile=i=>{const d=document.createElement('div'),s=document.createElement('span');d.className='ph '+i.className;s.textContent=i.alt;d.append(s);i.replaceWith(d)};
$$('main img').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.loading!=='lazy')tile(i);else i.addEventListener('error',()=>tile(i))});

const q=$('#pubSearch');
if(q){let tag='all';const items=$$('.pub-item');
 const run=()=>{const t=q.value.trim().toLowerCase();let n=0;
  items.forEach(i=>{const ok=(tag==='all'||i.dataset.tags.split(' ').includes(tag))&&i.textContent.toLowerCase().includes(t);i.hidden=!ok;n+=ok});
  $$('.yr').forEach(y=>y.hidden=!$('.pub-item:not([hidden])',y));
  $('#pubCount').textContent=tr(`Showing ${n} of ${items.length} selected publications`,`தேர்ந்தெடுத்த ${items.length} வெளியீடுகளில் ${n} காட்டப்படுகின்றன`);$('#emptyState').hidden=n>0};
 q.addEventListener('input',run);
 $$('.pub-filter').forEach(b=>b.addEventListener('click',()=>{tag=b.dataset.filter;$$('.pub-filter').forEach(x=>{x.classList.toggle('is-active',x===b);x.setAttribute('aria-pressed',x===b)});run()}));run()}

// ---- Motion -------------------------------------------------
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fmt=n=>n.toLocaleString('en-IN');
// Count a figure up to its value, keeping any "+" or " yrs"
const count=(e,from,to,tail='')=>{if(calm||from===to){e.textContent=fmt(to)+tail;return}
 const run=e.run=(e.run||0)+1,t0=performance.now(),f=t=>{if(e.run!==run)return;const k=Math.min(1,Math.max(0,(t-t0)/1100)),v=1-(1-k)**3;e.textContent=fmt(Math.round(from+(to-from)*v))+tail;if(k<1)requestAnimationFrame(f)};
 requestAnimationFrame(f)};
const parse=e=>{const m=e.textContent.match(/^([\d,]+)(.*)$/);return m&&[+m[1].replace(/,/g,''),m[2]]};
$$('.figs dd').forEach(e=>{const p=parse(e);if(p&&!calm)count(e,0,p[0],p[1])});
if(!calm&&'IntersectionObserver' in window){
 const eye=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;eye.unobserve(x.target);const e=x.target;
  if(e.classList.contains('bars')){e.classList.add('go');return}
  e.classList.add('in');setTimeout(()=>e.classList.remove('rv','in'),1200)}),{rootMargin:'0px 0px -6% 0px'});
 $$('.doors article,.steps li,.calls li,.pain li,.gal figure,.head,.section-head,.about>*,.threads article,.net dl>div,.focus-item,.grad-col,.timeline-item,.classroom-block>*,.product-hero>*,.product-card,.event-featured>*,.rim-card,.future-grid .card,.photo-mosaic>*,.mantra-block>*,.two-col>*,.fiber-col,.type-item,.char-item,.ref-card,.cta-section .wrap').forEach(e=>{
  e.style.setProperty('--d',Math.min(5,[...e.parentNode.children].indexOf(e)%6));e.classList.add('rv');eye.observe(e)});
 $$('.bars').forEach(e=>eye.observe(e))}

// ---- Live publication data from OpenAlex ---------------------
// Found by ORCID. If the service ever asks for a key, paste a free one from openalex.org/settings/api.
const ORCID='0000-0001-7505-1273',KEY='',API='https://api.openalex.org/',DAY=864e5;
const get=async(name,path)=>{const k='oa-'+name;try{const c=JSON.parse(localStorage.getItem(k));if(c&&Date.now()-c.t<DAY)return c.d}catch{}
 const r=await fetch(API+path+(KEY?(path.includes('?')?'&':'?')+'api_key='+KEY:''));if(!r.ok)throw Error(r.status);const d=await r.json();return d};
const keep=(name,d)=>{try{localStorage.setItem('oa-'+name,JSON.stringify({t:Date.now(),d}))}catch{}return d};
const cached=n=>{try{return Date.now()-JSON.parse(localStorage.getItem('oa-'+n)).t<DAY}catch{return false}};
const live=$$('[data-live]');
if(live.length)(async()=>{
 const was=cached('author'),a=await get('author','authors/orcid:'+ORCID);
 const v={works:a.works_count,cites:a.cited_by_count,h:a.summary_stats.h_index,i10:a.summary_stats.i10_index};
 if(!Object.values(v).every(n=>n>0))return;
 if(!was)keep('author',{works_count:a.works_count,cited_by_count:a.cited_by_count,summary_stats:a.summary_stats,counts_by_year:a.counts_by_year});
 live.forEach(e=>{const k=e.dataset.live;if(k==='when')e.textContent=tr('updated automatically','தானாகப் புதுப்பிக்கப்பட்டது');else{const p=parse(e);count(e,p?p[0]:0,v[k])}});
 const b=$('#cites'),ys=(a.counts_by_year||[]).filter(y=>y.cited_by_count>0).sort((x,y)=>x.year-y.year).slice(-15);
 if(b&&ys.length>3){const top=Math.max(...ys.map(y=>y.cited_by_count));b.replaceChildren(...ys.map(y=>{const l=document.createElement('li'),n=document.createElement('b'),i=document.createElement('i'),s=document.createElement('span');n.textContent=y.cited_by_count;i.style.setProperty('--k',y.cited_by_count/top);s.textContent=y.year;l.append(n,i,s);return l}))}
})().catch(()=>{});

const box=$('#works');
if(box)(async()=>{
 let all;if(cached('works'))all=await get('works','');else{all=[];
  for(let p=1,n=1;all.length<n&&p<6;p++){const r=await get('page'+p,`works?filter=author.orcid:${ORCID}&sort=publication_date:desc&per_page=100&page=${p}&select=doi,title,publication_year,type,cited_by_count,primary_location`);n=r.meta.count;if(!r.results.length)break;all.push(...r.results.map(w=>({t:w.title,y:w.publication_year,k:w.type,c:w.cited_by_count,d:w.doi,s:w.primary_location?.source?.display_name})))}
  if(!all.length)throw 0;keep('works',all)}
 const seen=new Set(),plain=t=>new DOMParser().parseFromString(t,'text/html').body.textContent;
 const list=all.filter(w=>{if(!w.t||/erratum|paratext|retraction/.test(w.k))return false;w.t=plain(w.t);const k=w.t.toLowerCase().replace(/[^a-z0-9]/g,'');return !seen.has(k)&&seen.add(k)});
 let shown=0,year,col;const more=$('#more');box.replaceChildren();
 const add=()=>{list.slice(shown,shown+20).forEach(w=>{
   if(w.y!==year){const s=document.createElement('section'),h=document.createElement('h2');s.className='yr';h.textContent=year=w.y;col=document.createElement('div');s.append(h,col);box.append(s)}
   const a=document.createElement('article'),t=document.createElement('div'),m=document.createElement('div');a.className='pub-row';t.className='pub-item__title';m.className='pub-item__meta';t.textContent=w.t;
   m.textContent=[w.s,w.c?tr(`Cited by ${w.c}`,`மேற்கோள்கள்: ${w.c}`):''].filter(Boolean).join(' · ');
   if(/^https:\/\/doi\.org\//.test(w.d||'')){const l=document.createElement('a');l.href=w.d;l.target='_blank';l.rel='noopener';l.textContent='DOI';if(m.textContent)m.append(' · ');m.append(l)}
   a.append(t,m);col.append(a)});
  shown=Math.min(list.length,shown+20);more.hidden=shown>=list.length;more.textContent=tr(`Show more (${list.length-shown} left)`,`மேலும் காட்டு (மீதம் ${list.length-shown})`)};
 more.addEventListener('click',add);add();
})().catch(()=>{const n=$('#worksNote');if(n&&!n.textContent.includes('isiva.in'))n.textContent=tr('The list could not load just now. Please see the Google Scholar profile below.','பட்டியலை இப்போது பெற முடியவில்லை. கீழே உள்ள Google Scholar பக்கத்தைப் பார்க்கவும்.')});
}
