(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7177],{24073:(e,t,n)=>{"use strict";n.d(t,{InitInClient:()=>s});let o={config:{},data:{},path:"/",state:{},serverRendered:!0,$root:{constructor:{config:{devtools:!1}}}},i={__NUXT__:o,$nuxt:o,__VUE__:!0};n(82876).Bk&&(()=>{if("u">typeof window)for(let e in i)e in window||(window[e]=i[e])})();let s=()=>null},36478:()=>{},55539:(e,t,n)=>{Promise.resolve().then(n.bind(n,24073)),Promise.resolve().then(n.t.bind(n,36478,23))},82876:(e,t,n)=>{"use strict";n.d(t,{Bk:()=>o,Cu:()=>s,fL:()=>i});let o=!0,i=!1,s=!1}},e=>{e.O(0,[8555,6867,1200,7358],()=>e(e.s=55539)),_N_E=e.O()}]);
// Academic navigation for direct loads and Next.js transitions.
;(()=>{
if(document.getElementById('ky-style'))return
const css=document.createElement('style')
css.id='ky-style'
css.textContent=`
:root{--ky:#991b30;--ky-line:color-mix(in srgb,currentColor 16%,transparent)}
[data-theme=dark],.dark{--ky:#ff949c}
.ky-links,.ky-dir,.ky-back,.ky-id{font-family:system-ui,sans-serif}
.ky-id{font-size:14px;letter-spacing:.1em;font-weight:600;color:var(--ky);margin-bottom:16px}
.ky-id:before{display:inline-block;content:"";width:32px;height:1px;background:currentColor;vertical-align:middle;margin-right:12px}
.ky-links{display:flex;align-items:center;gap:6px 18px;flex-wrap:wrap;margin:22px 0 12px;font-size:15px;font-weight:550}
.ky-links a,.ky-dir a,.ky-back{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;color:inherit}
.ky-links a:first-child{background:#931c32;color:white;padding:0 17px;border-radius:8px;gap:14px}
.ky-links a:hover,.ky-dir a:hover,.ky-back:hover{color:var(--ky);text-decoration:underline;text-underline-offset:5px}
.ky-links a:first-child:hover{background:#701329;color:white}
.ky-links a:focus-visible,.ky-dir a:focus-visible,.ky-back:focus-visible{outline:2px solid var(--ky);outline-offset:3px}
.ky-dir{display:grid;grid-template-columns:1fr 1fr;column-gap:28px;font-size:15px}
.ky-dir a{justify-content:space-between;border-bottom:1px solid var(--ky-line);padding:10px 0}
.ky-dir a:after{content:"↗";color:var(--ky)}
.ky-dir h2{grid-column:1/-1;font-size:24px;font-weight:600;margin-bottom:14px}
.ky-dir+.home-activity{display:none}
.ky-back{margin:8px 0 4px max(0px,calc((100% - 1080px)/2));font-size:14px;color:var(--ky);font-weight:550}
.home-hero:has(.ky-links){height:auto!important;min-height:0!important;max-width:1160px;padding-top:clamp(40px,9vh,110px)}
.home-hero:has(.ky-links)>div{height:auto!important;align-items:center}
.home-hero:has(.ky-links)>div>div{height:auto!important;margin-top:0}
.home-hero:has(.ky-links) .hero-affiliation{display:none}
.home-hero:has(.ky-links) .group:has(.hero-name){line-height:1.45!important}
.home-hero:has(.ky-links) div:has(>.hero-avatar-ring){translate:none!important;transform:none!important}
.home-hero:has(.ky-links) div:has(>.hero-quote){position:relative!important;inset:auto;width:100%;margin:52px auto 0;opacity:.75!important}
.home-hero:has(.ky-links) .hero-scroll-cue{display:none}
.home-hero:has(.ky-links)+.home-research-panel{max-width:1160px;margin:56px auto 0;padding:32px 16px;border-top:1px solid var(--ky-line)}
.home-research-panel:has(.ky-dir)>div{align-items:flex-start}
@media(max-width:1023px){
.home-hero:has(.ky-links){padding-top:14px}
.home-hero:has(.ky-links)>div{display:flex;flex-flow:column nowrap}
.home-hero:has(.ky-links)>div>div:nth-child(2){order:-1;margin-bottom:22px}
.home-hero:has(.ky-links) div:has(>.hero-avatar-ring){width:112px;height:112px}
.ky-id{text-align:center;margin-bottom:9px}.ky-id:before{display:none}
.ky-links{justify-content:center;column-gap:16px;font-size:14px}
.home-hero:has(.ky-links) div:has(>.hero-quote){margin-top:24px}
.home-hero:has(.ky-links)+.home-research-panel{margin-top:34px;padding:24px 0}
.ky-dir{margin-top:28px;column-gap:18px}
}
@media(max-width:520px){.ky-links{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.ky-links a{justify-content:center;border:1px solid var(--ky-line);border-radius:8px}.ky-links a:first-child{padding:0;gap:5px}.home-hero .group:has(.hero-name) h1{font-size:clamp(22px,6vw,30px)!important}}
@media print{.ky-back{display:none}}
`
document.head.append(css)
const links=[['Research','research'],['CV','cv'],['Articles','posts'],['Notes','notes'],['Atlas','atlas'],['About','about'],['Theorems','theorems'],['Course PDFs','course-notes'],['Projects','projects'],['Timeline','timeline'],['Quant','stock-research'],['Quotes','says'],['Friends','friends'],['Message','message']]
function render(){
for(const el of document.querySelectorAll('.header--grid__logo span,footer a'))if(el.textContent==='Sherr1')el.textContent='sherr1'
if(document.title.includes('Sherr1'))document.title=document.title.replaceAll('Sherr1','sherr1')
const main=document.querySelector('main.fill-content')
if(!main)return
const hero=main.querySelector('.home-hero')
if(!hero){
 if(location.pathname!=='/'&&!main.querySelector('.ky-back')){
 const back=document.createElement('a');back.href='/';back.className='ky-back';back.textContent='← Home';main.prepend(back)}
 return
}
main.querySelector('.ky-back')?.remove()
const stats=hero.querySelector('.hero-stats'),activity=main.querySelector('.home-activity')
if(stats&&!hero.querySelector('.ky-links')){
 const id=document.createElement('div');id.className='ky-id';id.textContent='sherr1   /   Nankai University'
 stats.parentElement.prepend(id)
}
for(const [el,cls,label,items] of [[stats,'ky-links','Main navigation',links.slice(0,6)],[activity,'ky-dir','Explore',links.slice(6)]]){
 if(!el||main.querySelector('.'+cls))continue
 const nav=document.createElement('nav');nav.className=cls;nav.setAttribute('aria-label',label)
 if(el===activity){const h=document.createElement('h2');h.textContent='Explore';nav.append(h)}
 for(const [name,path] of items){const a=document.createElement('a');a.href='/'+path+'/';a.textContent=name+(path==='research'?'  →':'');nav.append(a)}
 el.before(nav)
}
}
function start(){render();let pending=false;new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;render()})}}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true})
})()
