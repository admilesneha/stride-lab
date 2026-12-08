const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const src=(id,w=800)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
// name, category, price, photo id, tags
const P=[
['Air Jordan 1 Off-White University Blue','Air Jordan',189999,16304369,'trend best'],
['Air Jordan 1 Purple','Air Jordan',16995,15632277,'trend new'],
['Air Jordan 1 Purple Studio','Air Jordan',15995,15632274,''],
['Air Max 1/97 Sean Wotherspoon','Air Max',74999,18946637,'trend best'],
['Air Max 1 SP Concepts Heavy','Air Max',18995,18946899,'new'],
['Air Max Red Black','Air Max',12995,8278491,''],
['Dunk Low Medium Olive','Dunk',9695,20298289,'trend new'],
['Dunk Low Setsubun','Dunk',11895,16100538,'best'],
['Dunk Low Colour','Dunk',10795,8871469,'new'],
['Air Force 1 Night','Air Force 1',8195,12611637,'best'],
['Air Force 1 Red Accent','Air Force 1',9695,4277507,'trend'],
['Air Force 1 White','Air Force 1',7495,10726876,''],
['Running Black','Running',8995,4123897,'new'],
['Running White','Running',7995,3557818,''],
['Road Running Trainer','Running',10295,3490360,'best']
].map(([name,cat,price,img,tags],id)=>({id,name,cat,price,img,tags}));
const inr=n=>'₹'+n.toLocaleString('en-IN');
const COL={Black:'#111',White:'#fff',Orange:'#ff4d12',Blue:'#2438ff'},pick={};
let bag=[],wish=new Set();
try{const s=JSON.parse(localStorage.stride);bag=s.bag;wish=new Set(s.wish)}catch{}
const swatches=p=>Object.entries(COL).map(([n,c])=>`<button class="sw" style="background:${c}" data-col="${n}" data-id="${p.id}" aria-label="${n}" title="${n}" aria-pressed="${(pick[p.id]||'Black')===n}"></button>`).join('');
const photo=(p,w)=>`<img src="${src(p.img,w)}" alt="${p.name}" loading="lazy">`;
const card=p=>`<article class="card"><div class="pic">${photo(p)}<button class="heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${p.name}">♥</button><button class="quick" data-view="${p.id}">Quick View</button></div><h3>${p.name}</h3><p>${p.cat}</p><div>${swatches(p)}</div><div class="row"><strong>${inr(p.price)}</strong><button class="btn" data-add="${p.id}">Add to Bag</button></div></article>`;
const draw=(el,list)=>el.innerHTML=list.map(card).join('');
// if a photo fails, swap in another real one
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.dataset.f){i.dataset.f=1;i.src=src(2529147)}},true);
$$('img[data-p]').forEach(i=>i.src=src(i.dataset.p,i.dataset.w||1200));
$$('[data-list]').forEach(el=>{const k=el.dataset.list;draw(el,P.filter(p=>p.cat===k||p.tags.includes(k)))});
$('#filters').innerHTML=['All',...new Set(P.map(p=>p.cat))].map((c,i)=>`<button class="btn ${i?'':'on'}" data-cat="${c}">${c}</button>`).join('');
draw($('#all'),P);
function sync(){$('#bc').textContent=bag.reduce((a,l)=>a+l.q,0);$('#wc').textContent=wish.size;$$('[data-wish]').forEach(b=>b.setAttribute('aria-pressed',wish.has(+b.dataset.wish)));try{localStorage.stride=JSON.stringify({bag,wish:[...wish]})}catch{}}
function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(e.t);e.t=setTimeout(()=>e.className='',2000)}
const modal=$('#modal'),body=$('#body');
const line=(p,info,btn)=>`<div class="line">${photo(p,160)}<span>${p.name}<br>${info}</span>${btn}</div>`;
function open(type,id){
 if(type==='view'){const p=P[id];body.innerHTML=`<div class="two">${photo(p)}<div><h2>${p.name}</h2><p>${p.cat}, ${inr(p.price)}</p><p>${swatches(p)}</p><select id="size" aria-label="Size">${[6,7,8,9,10,11].map(s=>`<option ${s===8?'selected':''}>UK ${s}</option>`).join('')}</select><button class="btn hot" data-add="${id}">Add to Bag</button></div></div>`}
 if(type==='search'){body.innerHTML='<h2>Search</h2><input id="q" placeholder="Try Dunk or running" aria-label="Search products"><div id="res"></div>';find('')}
 if(type==='bag')body.innerHTML='<h2>Your bag</h2>'+(bag.length?bag.map((l,i)=>line(P[l.id],`${l.size}, ${l.col}, qty ${l.q}, ${inr(P[l.id].price*l.q)}`,`<button data-rm="${i}">Remove</button>`)).join('')+`<h3>Total ${inr(bag.reduce((a,l)=>a+P[l.id].price*l.q,0))}</h3><p>This is a demo, so there is no checkout.</p>`:'<p>Your bag is empty. Add a pair from the collections.</p>');
 if(type==='wish')body.innerHTML='<h2>Saved</h2>'+(wish.size?[...wish].map(i=>line(P[i],inr(P[i].price),`<button data-view="${i}">View</button>`)).join(''):'<p>Tap a heart to save a pair here.</p>');
 if(!modal.open)modal.showModal();
}
function find(q){const r=P.filter(p=>(p.name+p.cat).toLowerCase().includes(q.toLowerCase()));$('#res').innerHTML=r.map(p=>line(p,inr(p.price),`<button data-view="${p.id}">View</button>`)).join('')||'<p>No matches. Try a collection name.</p>'}
addEventListener('input',e=>e.target.id==='q'&&find(e.target.value));
addEventListener('click',e=>{
 const t=e.target.closest('button,nav a');if(!t)return;const d=t.dataset;
 if(t.closest('nav'))$('#nav').classList.remove('open');
 if(t.id==='menu')t.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
 if(t.matches('.close'))modal.close();
 if(d.open)open(d.open);
 if(d.view)open('view',+d.view);
 if(d.col){pick[d.id]=d.col;$$(`[data-col][data-id="${d.id}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.col===d.col))}
 if(d.add){const id=+d.add,size=modal.open&&$('#size')?$('#size').value:'UK 8',col=pick[id]||'Black',l=bag.find(x=>x.id===id&&x.size===size&&x.col===col);l?l.q++:bag.push({id,size,col,q:1});if(modal.open)modal.close();toast('Added to bag: '+size+', '+col);sync()}
 if(d.wish){const id=+d.wish;wish.has(id)?wish.delete(id):wish.add(id);sync()}
 if(d.rm){bag.splice(+d.rm,1);sync();open('bag')}
 if(d.cat){$$('[data-cat]').forEach(b=>b.classList.toggle('on',b===t));draw($('#all'),P.filter(p=>d.cat==='All'||p.cat===d.cat));window.ScrollTrigger&&ScrollTrigger.refresh()}
});
$('#news').onsubmit=e=>{e.preventDefault();$('#newsMsg').textContent='Subscribed (demo: your email is not sent anywhere).';e.target.reset()};
sync();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=$$('.steps article').indexOf(e.target);$$('.stage img').forEach((m,n)=>m.classList.toggle('on',n===i))}),{rootMargin:'-60% 0px -30% 0px'});
$$('.steps article').forEach(a=>io.observe(a));
if(window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 mm.add('(min-width:851px)',()=>{
  gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'+=90%',pin:true,scrub:1}}).to('#heroImg',{scale:1.25,opacity:.4},0).to('.heroText',{yPercent:-35,opacity:0},0);
  const t=$('.track');t.style.overflow='visible';const dist=()=>t.scrollWidth-innerWidth;
  gsap.to(t,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.rail',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
  return()=>t.style.overflow='';
 });
 mm.add('(max-width:850px)',()=>{gsap.to('#heroImg',{yPercent:15,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})});
 $$('.reveal').forEach(el=>{gsap.fromTo(el,{clipPath:'inset(12% 10%)'},{clipPath:'inset(0% 0%)',scrollTrigger:{trigger:el,start:'top 85%',end:'top 20%',scrub:true}});gsap.fromTo($('img',el),{scale:1.3,yPercent:-6},{scale:1.05,yPercent:6,scrollTrigger:{trigger:el,scrub:true}})});
 const w=$('.words');w.innerHTML=w.textContent.split(' ').map(x=>`<span>${x}</span>`).join(' ');
 gsap.from('.words span',{opacity:.12,stagger:.1,scrollTrigger:{trigger:w,start:'top 80%',end:'bottom 45%',scrub:true}});
 ScrollTrigger.create({trigger:'#new',start:'top 50%',end:'bottom 50%',onToggle:s=>document.body.style.background=s.isActive?'#eeede9':''});
}
