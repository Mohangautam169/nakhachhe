/* Nakha: Chhe chat helper — answers common questions from menus.js, with WhatsApp / call for everything else */
{
const MENUS=(window.MENUS||[]).filter(m=>!m.custom),INFO=window.MENU_INFO||{};
const WA='https://wa.me/61426545009',TEL='0426545009',TEL_TXT='0426 545 009';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=m=>m.name.replace(' Menu','');
const rate=(m,n)=>{if(!m.tiers)return m.from;let r=m.tiers[0][1];for(const [min,p] of m.tiers)if(n>=min)r=p;return r};
const money=x=>'$'+x.toLocaleString('en-AU');

/* styles */
const css=`
#nc-btn{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:40;display:flex;align-items:center;gap:8px;min-height:52px;padding:0 20px 0 16px;border:0;border-radius:999px;background:var(--red,#c8102e);color:#fff;font:700 15px/1 'Plus Jakarta Sans',Inter,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer}
#nc-btn svg{width:22px;height:22px}
#nc-btn:focus-visible,#nc button:focus-visible,#nc a:focus-visible,#nc input:focus-visible{outline:3px solid var(--gold,#b8955e);outline-offset:2px}
#nc{position:fixed;right:18px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:41;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));display:flex;flex-direction:column;background:var(--card,#fff);color:var(--ink,#191516);border:1px solid var(--line,#e6e1df);border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.3);overflow:hidden;font:15px/1.5 Inter,sans-serif}
#nc[hidden]{display:none}#nc:focus{outline:none}
#nc header{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 16px;background:var(--dark,#1b1718);color:#fff}
#nc header img{width:36px;height:36px;border-radius:50%;background:#fff;object-fit:contain}
#nc header b{display:block;font:700 15px/1.2 'Plus Jakarta Sans',Inter,sans-serif}
#nc header small{color:#cfc6c6;font-size:13px}
#nc header button{margin-left:auto;width:44px;height:44px;border:0;border-radius:10px;background:transparent;color:#fff;font-size:26px;line-height:1;cursor:pointer}
#nc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:var(--bg,#f6f4f2)}
#nc .m{max-width:88%;padding:10px 13px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--line,#e6e1df);overflow-wrap:anywhere}
#nc .m.me{align-self:flex-end;background:var(--red,#c8102e);color:#fff;border-color:transparent}
#nc .m p{margin:0 0 6px}#nc .m p:last-child{margin:0}
#nc .m ul{margin:4px 0 6px;padding-left:18px}
#nc .m a{color:var(--red,#c8102e);font-weight:600}
#nc .chips{display:flex;flex-wrap:wrap;gap:6px}
#nc .chips button,#nc .chips a{min-height:38px;padding:6px 12px;border:1px solid var(--red,#c8102e);border-radius:999px;background:var(--card,#fff);color:var(--red,#c8102e);font:600 14px/1.2 Inter,sans-serif;text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}
#nc .chips a.wa{border-color:#1f8f4e;color:#1f8f4e}
#nc form{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,#e6e1df);background:var(--card,#fff)}
#nc input{flex:1;min-height:44px;padding:0 12px;border:1px solid var(--line,#e6e1df);border-radius:12px;background:var(--bg,#f6f4f2);color:inherit;font:16px Inter,sans-serif}
#nc form button{min-width:64px;border:0;border-radius:12px;background:var(--red,#c8102e);color:#fff;font:700 15px Inter,sans-serif;cursor:pointer}
#nc .note{font-size:13px;color:var(--soft,#6f6667)}
#bar .nc-bar{flex:1;min-height:46px;border:1.5px solid rgba(255,255,255,.75);border-radius:12px;background:transparent;color:#fff;font:700 16px/1 Inter,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
#bar .nc-bar svg{width:18px;height:18px}
@media(max-width:700px){#nc-btn{display:none}#nc{right:12px;left:12px;width:auto;bottom:calc(78px + env(safe-area-inset-bottom));height:min(540px,calc(100dvh - 110px))}}
@media(prefers-reduced-motion:reduce){#nc *{scroll-behavior:auto!important}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);

/* widget */
document.body.insertAdjacentHTML('beforeend',`
<button id="nc-btn" type="button" aria-expanded="false" aria-controls="nc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/></svg>Ask us</button>
<div id="nc" tabindex="-1" role="dialog" aria-label="Chat with Nakha: Chhe" hidden>
  <header><img src="logo.webp" alt=""><span><b>Nakha: Chhe helper</b><small>Quick answers about our catering</small></span><button type="button" id="nc-x" aria-label="Close chat">×</button></header>
  <div id="nc-log" aria-live="polite"></div>
  <form id="nc-f"><input id="nc-q" autocomplete="off" placeholder="e.g. price for 30 guests, Large menu" aria-label="Type your question"><button type="submit">Send</button></form>
</div>`);
const $=id=>document.getElementById(id),btn=$('nc-btn'),box=$('nc'),log=$('nc-log'),q=$('nc-q');

const say=(html,me)=>{log.insertAdjacentHTML('beforeend',`<div class="m${me?' me':''}">${html}</div>`);log.scrollTop=log.scrollHeight};
const chips=list=>`<div class="chips">${list.map(c=>c.href?`<a${c.wa?' class="wa"':''} href="${c.href}"${/^https/.test(c.href)?' target="_blank" rel="noopener"':''}>${esc(c.t)}</a>`:`<button type="button" data-q="${esc(c.q||c.t)}">${esc(c.t)}</button>`).join('')}</div>`;
const HUMAN=[{t:'WhatsApp us',href:WA,wa:1},{t:'Call '+TEL_TXT,href:'tel:'+TEL}];
const MAIN=[{t:'Menus & prices'},{t:'Price for my group'},{t:'Delivery'},{t:'How do I book?'},{t:'Vegetarian options'},{t:'Talk to a person'}];
const more=`<p class="note">Anything else? Ask below, or:</p>`+chips(HUMAN);

/* answers */
const findMenu=t=>(t=t.replace(/(small|large|big) (group|number|party)/g,''),0)||MENUS.find(m=>t.includes(short(m).toLowerCase()))||(/puja/.test(t)?MENUS.find(m=>m.id==='puja'):null);
const findN=t=>{const x=t.match(/\b(\d{1,4})\b/);return x?+x[1]:null};
const menuList=()=>`<p>Here are our menus (per person, excluding GST):</p><ul>${MENUS.map(m=>`<li><b>${esc(short(m))}</b> from $${m.from} · ${esc(INFO[m.id]?.tag||'')}</li>`).join('')}<li><b>Customised</b> · your menu, your way, price on request</li></ul><p>Tap one to see what's in it.</p>`+chips(MENUS.map(m=>({t:short(m),q:short(m)+' menu'}))) ;
const menuDetail=m=>{
  const parts=m.courses.map(([course,items])=>`<p><b>${esc(course)}</b></p><ul>${items.map(i=>typeof i==='string'?`<li>${esc(i)}</li>`:`<li>${esc(i[0])}: choose ${esc(i[1].join(', '))}</li>`).join('')}</ul>`).join('');
  const price=m.tiers?`<p>From <b>$${m.from} pp</b> for ${m.tiers[m.tiers.length-1][0]}+ guests. Ask me “price for 20 guests ${esc(short(m))}” for your group.</p>`:`<p>From <b>$${m.from} pp</b>.</p>`;
  return `<p><b>${esc(m.name)}</b></p>${parts}${price}${m.extras?`<p class="note">${esc(m.extras)}</p>`:''}`+chips([{t:'Book this menu',href:'book.html#'+m.id},{t:'All menus',q:'menus'}]);
};
const quote=(m,n)=>{
  if(n<15)return `<p>Our menus are for a minimum of <b>15 adult guests</b>. For smaller groups, please give us a call and we'll see what we can do.</p>`+chips(HUMAN);
  const pp=rate(m,n);
  return `<p><b>${esc(m.name)}</b> for <b>${n} guests</b>: about <b>$${pp} pp</b>, so roughly <b>${money(pp*n)}</b> for the food.</p><p class="note">Excludes GST. Delivery is $40 and kids' meals are $10 each. Some dessert choices cost a little extra. We confirm your final price with you.</p>`+chips([{t:'Book this menu',href:'book.html#'+m.id},{t:'Another menu',q:'price for '+n+' guests'}]);
};
const askMenuFor=n=>`<p>Great, ${n} guests. Which menu are you thinking of?</p>`+chips(MENUS.map(m=>({t:short(m),q:`price for ${n} guests ${short(m)}`})));

const GEN=['chicken','curry','rice','plain','spicy','with','achar','fried','small','each','chilly','chilli','aalu','aloo','sadheko','sadeko','dessert','yoghurt','cream','paneer','fish','roll','menu'];
const dishWho=t=>{
  const hits={};
  for(const m of MENUS)for(const [,items] of m.courses)for(const i of items){const names=typeof i==='string'?[i]:i[1].filter(x=>!/^with /.test(x));for(const d of names){const w=d.toLowerCase().replace(/\(.*?\)|[^a-z ]/g,' ').replace(/\s+/g,' ').trim();if(w.length>3&&(t.includes(' '+w+' ')||w.split(' ').some(x=>x.length>3&&!GEN.includes(x)&&new RegExp(' '+x+'s? ').test(t)))){(hits[d]=hits[d]||new Set).add(short(m))}}}
  const ks=Object.keys(hits);if(!ks.length)return null;
  return `<p>${ks.slice(0,6).map(d=>`<b>${esc(d)}</b> is on our ${[...hits[d]].map(esc).join(', ')} menu${hits[d].size>1?'s':''}.`).join('<br>')}</p>`+more;
};

const RULES=[
  [/\b(hi|hello|namaste|hey|namaskar)\b/,()=>`<p>Namaste! 🙏 How can I help with your event?</p>`+chips(MAIN)],
  [/person|human|someone|talk|speak|whatsapp|call|phone|contact|number/,()=>`<p>Happy to help directly. WhatsApp or call us on <b>${TEL_TXT}</b>.</p>`+chips(HUMAN)],
  [/deliver|pick ?up|pickup|collect|queanbeyan|area|suburb/,()=>`<p>We deliver across <b>Canberra and surrounding areas, including Queanbeyan</b>. Delivery is <b>$40</b>, right to your door. You can also choose to pick up.</p>`+more],
  [/kid|child|children/,()=>`<p>Yes, we have a kids' meal for <b>$10 per kid</b>: French fries, chicken nuggets, a spring roll and juice. You can add it to any menu.</p>`+more],
  [/gst|tax/,()=>`<p>All our prices <b>exclude GST</b>. We confirm your final price with you before your event.</p>`+more],
  [/minimum|small group|few people|less than|fewer/,()=>`<p>Our menus are for a minimum of <b>15 adult guests</b>. For smaller groups, please give us a call.</p>`+chips(HUMAN)],
  [/notice|advance|how early|last minute|urgent|tomorrow|soon/,()=>`<p>Please book at least <b>4–5 days</b> before your event so we can prepare everything fresh. For anything sooner, call us and we'll see what we can do.</p>`+chips(HUMAN)],
  [/veg|vegan|paneer|allerg|gluten|dairy|nut|halal|diet/,()=>`<p>Most menus include vegetarian choices, such as <b>Matar Paneer, Palak Paneer, Rajma, Dal Makhani, Cauli Aalu</b> and tomato achar with tofu.</p><p>For a fully vegetarian menu, allergies or other dietary needs, choose <b>Customised Menu</b> when you book, or message us so we can plan it with you.</p>`+chips([{t:'Customised menu',href:'book.html#custom'},...HUMAN])],
  [/custom|own menu|mix|change dish|swap|special request/,()=>`<p>Yes! Choose <b>Customised Menu</b> when you book, or WhatsApp us, and we'll put together a menu and price for your event.</p>`+chips([{t:'Build my menu',href:'book.html#custom'},...HUMAN])],
  [/reply|respond|hear back|confirm/,()=>`<p>We get back to you <b>within 12 hours</b> of your booking request to go over the details and confirm your final price.</p>`+more],
  [/book|order|reserve|enquir|inquir/,()=>`<p>Booking takes about two minutes:</p><ul><li>Choose your menu and dishes</li><li>We confirm with you within 12 hours</li><li>We cook and deliver</li></ul><p>Please book at least 4–5 days ahead.</p>`+chips([{t:'Book now',href:'book.html'},...HUMAN])],
  [/review|feedback|rating/,()=>`<p>You can read real messages from our customers on our reviews page.</p>`+chips([{t:'Read reviews',href:'reviews.html'}])],
];

function answer(raw){
  const t=' '+raw.toLowerCase().replace(/[^\w\s+$-]/g,' ')+' ';
  const m=findMenu(t),n=findN(t),priceAsk=/price|cost|how much|quote|rate|kati|\$|guest|people|pax|person/.test(t);
  if(/my group/.test(t))return `<p>How many adult guests are you expecting? Type a number, like <b>25</b>.</p>`;
  if(m&&n)return quote(m,n);
  if(n&&(priceAsk||/^\s*\d+\s*$/.test(t)))return n<15?quote(MENUS[0],n):askMenuFor(n);
  if(m)return menuDetail(m);
  if(/menu|price|cost|how much|dish|food|kati/.test(t)&&!/deliver|kid|gst/.test(t)){const d=dishWho(t);return d||menuList()}
  for(const [re,f] of RULES)if(re.test(t))return f();
  const d=dishWho(t);if(d)return d;
  return `<p>Sorry, I'm not sure about that one. Our team can help you straight away:</p>`+chips(HUMAN)+chips([{t:'Menus & prices'},{t:'How do I book?'}]);
}
const ask=txt=>{txt=txt.trim();if(!txt)return;say(`<p>${esc(txt)}</p>`,1);setTimeout(()=>say(answer(txt)),250)};

/* events */
/* phones: 'Ask us' sits in the bottom bar between Book now and WhatsApp */
const bar=document.getElementById('bar');
let bb=null;
if(bar){bar.children[0]?.insertAdjacentHTML('afterend',`<button type="button" class="nc-bar" aria-controls="nc" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/></svg>Ask us</button>`);bb=bar.querySelector('.nc-bar')}
let opener=btn;
let started=false;
const open=o=>{box.hidden=!o;btn.setAttribute('aria-expanded',o);bb?.setAttribute('aria-expanded',o);if(o){if(!started){started=true;say(`<p>Namaste! 🙏 I can answer quick questions about our menus, prices, delivery and booking.</p>`+chips(MAIN))}if(matchMedia('(pointer:fine)').matches)q.focus();else box.focus({preventScroll:true})}else opener.focus()};
btn.addEventListener('click',()=>{opener=btn;open(box.hidden)});
bb?.addEventListener('click',()=>{opener=bb;open(box.hidden)});
$('nc-x').addEventListener('click',()=>open(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)open(false)});
$('nc-f').addEventListener('submit',e=>{e.preventDefault();ask(q.value);q.value=''});
log.addEventListener('click',e=>{const b=e.target.closest('button[data-q]');if(b)ask(b.dataset.q)});
}
