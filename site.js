{
const $=id=>document.getElementById(id);
const MENUS=window.MENUS||[],INFO=window.MENU_INFO||{};
const PHONE='0426545009';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tierTxt=(t,i)=>{const nx=t[i+1];return nx?`${t[i][0]}–${nx[0]-1} guests`:`${t[i][0]}+ guests`};
const rateFor=(m,n)=>{if(!m.tiers)return m.from;let r=m.tiers[0][1];for(const [min,p] of m.tiers)if(n>=min)r=p;return r};
const lowTxt=m=>m.tiers?` for ${m.tiers[m.tiers.length-1][0]}+ guests`:'';
const tierBoxes=m=>m.tiers?`<div class="tiers" aria-label="Price per person">${m.tiers.map((t,i)=>`<div><b>$${t[1]}</b><span>${tierTxt(m.tiers,i)}</span></div>`).join('')}</div>`:'';
const money=x=>'$'+x.toLocaleString('en-AU');
const priceHTML=m=>m.from?`from $${m.from} <small>pp</small>`:'<small>Price on request</small>';

/* nav */
const burger=$('burger'),links=$('links');
if(burger){
  burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
}

/* mobile quick bar: show once the first screen is scrolled past */
const bar=$('bar');
if(bar){const hero=document.querySelector('.hero,.ptitle');const io=new IntersectionObserver(es=>bar.classList.toggle('on',!es[0].isIntersecting));if(hero)io.observe(hero)}

/* hero: keep only the video that is shown (background on phones, card on computers) */
{const bg=document.querySelector('.hbg'),card=document.querySelector('.hcard video');
 if(bg&&card){(matchMedia('(max-width:860px)').matches?card:bg).remove()}}

/* gallery videos: load and play only when on screen */
const lazy=document.querySelectorAll('video[data-lazy]');
if(lazy.length){const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.35});lazy.forEach(v=>vio.observe(v))}

/* home: compact menu cards -> booking page */
const mc=$('mcards');
if(mc)mc.innerHTML=MENUS.map(m=>`<a class="mc${m.custom?' cu':''}" href="book.html#${m.id}"><h3>${m.name.replace(' Menu','')}</h3><span class="pr">${m.from?`from $${m.from} <small>pp</small>`:'<small>Price on request</small>'}</span>${m.tiers?`<span class="lo">${lowTxt(m).trim()}</span>`:''}<span class="tag">${INFO[m.id].tag}${m.tiers?`<br><b class="drop">$${m.tiers[0][1]} pp for ${m.tiers[0][0]}–${m.tiers[1][0]-1} guests</b>`:''}</span><span class="go">${m.custom?'Build my menu →':'See dishes &amp; book →'}</span></a>`).join('');

/* reviews: show 6, then more */
const rg=$('rgrid'),rm=$('rmore');
if(rg&&rm){const cards=[...rg.children];if(cards.length<=6)rm.hidden=true;else{cards.slice(6).forEach(c=>c.hidden=true);rm.textContent=`Show ${cards.length-6} more reviews`;rm.addEventListener('click',()=>{cards.forEach(c=>c.hidden=false);rm.hidden=true})}}

/* book page: 3-step booking */
const f=$('f');
if(f){
  const st={kids:'no',delivery:'yes',step:1};
  const cur=()=>MENUS.find(m=>m.id===$('menu').value);
  const num=id=>Math.max(0,parseInt($(id).value,10)||0);
  $('menu').insertAdjacentHTML('beforeend',MENUS.map(m=>`<option value="${m.id}">${m.name}${m.from?` – from $${m.from} pp${lowTxt(m)}`:''}</option>`).join(''));

  function render(){
    const m=cur(),d=$('detail');
    if(!m){d.innerHTML='';return}
    if(m.custom){
      const keep=$('custom')?$('custom').value:'';
      d.innerHTML=`<div class="cgrid">
        <div class="fld" id="cFld"><label for="custom">Tell us what you'd like</label><textarea id="custom" rows="9" placeholder="Write the dishes you'd like for each course…"></textarea><div class="err">Please tell us what you'd like on your menu.</div></div>
        <aside class="ex"><h4>Example</h4><p><b>Entree:</b> Chicken chilly, samosa chat, badam sadheko</p><p><b>Main:</b> Pulao, dal makhani, goat curry, aalu cauli</p><p><b>Dessert:</b> Rasmalai or kheer</p><p class="hint" style="margin-top:10px">Mention any dietary needs too, like vegetarian or mild spice.</p></aside>
      </div><p class="hint" style="margin:12px 0 0">We'll get back to you with a price. Prefer to talk? Call <a href="tel:${PHONE}">0426 545 009</a>.</p>`;
      $('custom').value=keep;$('custom').addEventListener('input',()=>$('cFld').classList.remove('bad'));
      return}
    let n=0;
    d.innerHTML=`<div class="mhead"><h3>${m.name}</h3><span class="pr">from $${m.from} <small>per person${lowTxt(m)||(m.note?' · '+m.note:'')}</small></span></div>`+
     m.courses.map(([c,items])=>`${m.courses.length>1?`<div class="course">${c}</div>`:'<div style="height:6px"></div>'}`+items.map(it=>{
       if(typeof it==='string')return `<div class="item"><div class="inc">${it} <i>Included</i></div></div>`;
       const k='c'+(n++);
       return `<div class="item" data-k="${k}" data-l="${it[0]}"><span class="lbl">${it[0]} <small>– choose one</small></span><div class="chips" role="radiogroup" aria-label="${it[0]}">${it[1].map(o=>`<label class="chip"><input type="radio" name="${k}" value="${o}"><span>${o}</span></label>`).join('')}</div><div class="err">Please choose one.</div></div>`;
     }).join('')).join('')+(m.extras?`<p class="hint" style="margin:14px 0 0">${m.extras}</p>`:'');
    d.querySelectorAll('.item[data-k]').forEach(el=>el.addEventListener('change',()=>el.classList.remove('bad')));
  }
  const extraPP=()=>{let x=0;document.querySelectorAll('#detail .item input:checked').forEach(r=>{const k=/\+\$(\d+) pp/.exec(r.value);if(k)x+=+k[1]});return x};
  function est(){const m=cur();if(!m||!m.tiers)return null;const n=num('adults'),pp=rateFor(m,n)+extraPP(),food=pp*n,kids=st.kids==='yes'?num('kids')*10:0,del=st.delivery==='yes'?40:0;return{n,pp,food,kids,del,total:food+kids+del}}
  function calc(){
    const m=cur(),n=num('adults');
    const c=$('calc'),e=est();
    if(!e||e.n<15){c.hidden=true;return}
    c.hidden=false;
    c.innerHTML=`<div><span>${esc(m.name)}: ${e.n} guests × ${money(e.pp)}</span><b>${money(e.food)}</b></div>`+(e.kids?`<div><span>Kids' meals: ${num('kids')} × $10</span><b>${money(e.kids)}</b></div>`:'')+(e.del?`<div><span>Delivery</span><b>$40</b></div>`:'')+`<div class="tot"><span>Estimated total</span><b>${money(e.total)} <small>+ GST</small></b></div>`;
  }
  const tb=()=>{const m=cur();$('tierBox').innerHTML=m&&m.tiers?`<p class="tierh">${esc(m.name)} price per person</p>`+tierBoxes(m):''};
  $('menu').addEventListener('change',()=>{$('menuFld').classList.remove('bad');render();tb();calc()});
  $('detail').addEventListener('change',calc);
  ['adults','kids'].forEach(id=>$(id).addEventListener('input',calc));
  document.addEventListener('click',e=>{if(e.target.closest('[data-s],.seg button'))setTimeout(calc,0)});
  const pre=location.hash.slice(1);
  if(MENUS.some(m=>m.id===pre)){$('menu').value=pre;render()}
  setTimeout(()=>{tb();calc()},0);

  document.querySelectorAll('.seg').forEach(s=>s.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    st[s.dataset.t]=b.dataset.v;
    s.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    if(s.dataset.t==='kids')$('kidRow').hidden=b.dataset.v!=='yes';
  }));
  document.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>{const i=$(b.dataset.s);i.value=Math.max(+i.min||1,num(b.dataset.s)+(+b.dataset.d));i.closest('.fld')?.classList.remove('bad')}));
  ['name','phone','date','time','loc'].forEach(id=>$(id).addEventListener('input',()=>$(id).closest('.fld').classList.remove('bad')));
  $('adults').addEventListener('input',()=>$('gFld').classList.remove('bad'));
  const t=new Date();$('date').min=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;

  let first=null;
  const flag=el=>{el.classList.add('bad');first=first||el};
  function check(step){
    first=null;
    if(step===1){
      const m=cur();
      if(!m)flag($('menuFld'));
      else if(m.custom){if(!$('custom').value.trim())flag($('cFld'))}
      else if(!m.custom)document.querySelectorAll('#detail .item[data-k]').forEach(el=>{if(!el.querySelector('input:checked'))flag(el)});
    }
    if(step===2){['date','time','loc'].forEach(id=>{if(!$(id).value.trim())flag($(id).closest('.fld'))});if(num('adults')<15)flag($('gFld'))}
    if(step===3){['name','phone'].forEach(id=>{if(!$(id).value.trim())flag($(id).closest('.fld'))})}
    if(first){first.scrollIntoView({behavior:'smooth',block:'center'});const x=first.querySelector('input,select,textarea');x&&x.focus({preventScroll:true});return false}
    return true;
  }
  const dishes=()=>{const out=[];const cu=$('custom');if(cu&&cur()&&cur().custom){return cu.value.trim().split(/\n+/).map(s=>s.trim()).filter(Boolean)}document.querySelectorAll('#detail .item').forEach(el=>{if(!el.dataset.k){out.push(el.querySelector('.inc').firstChild.textContent.trim());return}const r=el.querySelector('input:checked');if(r)out.push(el.dataset.l.replace(/ \(.*/,'')+': '+r.value)});return out};
  const v=id=>$(id).value.trim();
  const fmtDate=()=>v('date')?new Date(v('date')+'T00:00').toLocaleDateString('en-AU',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):'';

  function review(){
    const m=cur(),ds=dishes();
    $('review').innerHTML=`<h3>Your booking</h3><dl>
      <dt>Menu</dt><dd>${esc(m.name)}${m.from&&!m.tiers?` (from $${m.from} pp)`:''}</dd>
      <dt>Date</dt><dd>${esc(fmtDate())}, ${esc(v('time'))}</dd>
      <dt>Location</dt><dd>${esc(v('loc'))}</dd>
      <dt>Guests</dt><dd>${num('adults')} adults${st.kids==='yes'?` + ${num('kids')} kids' meals`:''}</dd>
      <dt>Delivery</dt><dd>${st.delivery==='yes'?'Yes ($40)':'No, pick up'}</dd>${(e=>e?`<dt>Price</dt><dd>${money(e.pp)} per person</dd><dt>Estimate</dt><dd><b>${money(e.total)}</b> + GST</dd>`:'')(est())}</dl>
      ${ds.length?`<ul>${ds.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      <p style="margin:10px 0 0"><a href="#" data-goto="1">Change menu</a> · <a href="#" data-goto="2">Change event</a></p>`;
  }
  function go(n){
    st.step=n;
    document.querySelectorAll('[data-step]').forEach(c=>c.hidden=+c.dataset.step!==n);
    document.querySelectorAll('#steps li').forEach((li,i)=>{li.classList.toggle('on',i+1===n);li.classList.toggle('done',i+1<n)});
    if(n===3)review();
    $('steps').scrollIntoView({behavior:'smooth',block:'start'});
  }
  f.addEventListener('click',e=>{
    if(e.target.closest('[data-next]')){if(check(st.step))go(st.step+1)}
    else if(e.target.closest('[data-prev]'))go(st.step-1);
    else{const g=e.target.closest('[data-goto]');if(g){e.preventDefault();go(+g.dataset.goto)}}
  });

  let text='';
  f.addEventListener('submit',e=>{
    e.preventDefault();
    if(!check(3))return;
    const m=cur();
    const L=['NAKHA: CHHE – CATERING BOOKING REQUEST','','Name: '+v('name'),'Phone: '+v('phone')];
    if(v('email'))L.push('Email: '+v('email'));
    L.push('','Date: '+fmtDate(),'Time: '+v('time'),'Location: '+v('loc'));
    if(v('desc'))L.push('Event: '+v('desc'));
    L.push('Adult guests: '+num('adults'),'','Menu: '+m.name+(m.custom?' (my own menu, please send me a price)':''));
    dishes().forEach(c=>L.push('• '+c));
    L.push('',"Kids' meals: "+(st.kids==='yes'?num('kids'):'No'),'Delivery: '+(st.delivery==='yes'?'Yes':'No – pick up'));
    const E=est();if(E)L.push('','Price: '+money(E.pp)+' per person','Estimated total: '+money(E.total)+' + GST');
    text=L.join('\n');
    $('sum').textContent=text;
    $('wa').href='https://wa.me/61426545009?text='+encodeURIComponent(text);
    $('sms').href='sms:'+PHONE+'?&body='+encodeURIComponent(text);
    $('tick').hidden=true;$('home').hidden=true;$('fail').hidden=true;
    $('done').classList.add('on');
    const dT=$('dT'),dP=$('dP');
    dT.textContent='Sending…';dP.textContent='Sending your booking request to Nakha: Chhe…';
    const payload={access_key:'47369dd7-a62a-4ec8-bd2a-5a238a720d64',subject:'New booking – '+v('name')+' – '+fmtDate(),from_name:'Nakha: Chhe website',
      name:v('name'),phone:v('phone'),'event date':fmtDate(),'event time':v('time'),location:v('loc'),'adult guests':String(num('adults')),menu:m.name,
      dishes:dishes().join('\n')||'—','kids meals':st.kids==='yes'?String(num('kids')):'No',delivery:st.delivery==='yes'?'Yes ($40)':'No – pick up',
      'event description':v('desc')||'—',botcheck:''};
    if(E){payload['price per person']=money(E.pp);payload['estimated total']=money(E.total)+' + GST'}
    if(v('email'))payload.email=v('email');
    const ctl=new AbortController();setTimeout(()=>ctl.abort(),10000);
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:ctl.signal})
     .then(r=>r.json()).then(r=>{if(!r||!r.success)throw 0;
       $('tick').hidden=false;$('home').hidden=false;
       dT.textContent='Booking request sent!';
       dP.innerHTML='Thank you, '+esc(v('name').split(' ')[0])+'. We\'ll get back to you on <b style="color:var(--ink)">'+esc(v('phone'))+'</b> as soon as possible to confirm your booking.';
       $('home').focus()})
     .catch(()=>{$('fail').hidden=false;dT.textContent='Almost done';dP.innerHTML='We couldn\'t send your booking automatically. Please send these details to Nakha: Chhe on <b style="color:var(--ink)">0426 545 009</b>.';$('close').focus()});
  });
  const close=()=>$('done').classList.remove('on');
  $('close').addEventListener('click',close);
  $('done').addEventListener('click',e=>{if(e.target.id==='done')close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  $('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);$('copy').textContent='Copied!'}catch(_){$('copy').textContent='Select the text above to copy'}setTimeout(()=>$('copy').textContent='Copy details',2000)});
}
}
