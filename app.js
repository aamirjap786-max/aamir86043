(function(){
const $=(s)=>document.querySelector(s);
const app=$('#app'), side=$('#sidebar');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};
const split=(s)=>s.split('|');

function table(head,rows,cls){
  const w=el('div','tw'),t=el('table',cls);
  if(head){const tr=el('tr');split(head).forEach(h=>tr.appendChild(el('th',0,h)));const th=el('thead');th.appendChild(tr);t.appendChild(th);}
  const tb=el('tbody');
  rows.forEach(r=>{const tr=el('tr');(Array.isArray(r)?r:split(r)).forEach(c=>{const td=el('td');
    if(c==='[ ]'){const i=el('input');i.type='checkbox';td.appendChild(i);}else td.textContent=c;tr.appendChild(td);});tb.appendChild(tr);});
  t.appendChild(tb);w.appendChild(t);return w;
}

function numbers(){
  const out=document.createDocumentFragment();
  const base=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
  const tens={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
  const fr=(n)=>{
    if(n<20)return base[n];
    if(n===100)return 'cent';
    if(n<70){const t=Math.floor(n/10),u=n%10;return tens[t]+(u===0?'':u===1?' et un':'-'+base[u]);}
    if(n<80){const m=n-60;return 'soixante'+(m===11?' et onze':'-'+base[m]);}
    if(n===80)return 'quatre-vingts';
    return 'quatre-vingt-'+base[n-80];
  };
  out.appendChild(table('Number|French',['0|zéro']));
  const rows=[];
  for(let i=0;i<25;i++){const r=[];[1,26,51,76].forEach(s=>{const n=s+i;r.push(String(n),fr(n));});rows.push(r);}
  out.appendChild(el('p',0,''));
  out.appendChild(table(null,rows,'numgrid'));
  return out;
}

function block(b){
  const f=document.createDocumentFragment();
  if(b.h)f.appendChild(el('h3',0,b.h));
  if(b.p)f.appendChild(el('p',0,b.p));
  if(b.t)f.appendChild(table(b.t[0],b.t[1]));
  if(b.chips){const c=el('div','chips');b.chips.forEach(x=>c.appendChild(el('span',0,x)));f.appendChild(c);}
  if(b.note)f.appendChild(el('div','note',b.note));
  if(b.src)f.appendChild(el('p','src',b.src));
  if(b.numbers)f.appendChild(numbers());
  if(b.list){const u=el('ul');b.list.forEach(x=>u.appendChild(el('li',0,x)));f.appendChild(u);}
  return f;
}

function cover(){
  const d=window.GUIDE.dev,C=window.GUIDE.chapters;
  const w=el('section','page');
  const c=el('div','cover');
  c.appendChild(el('h1',0,'FRENCH'));
  c.appendChild(el('h2',0,'A1 to A2'));
  c.appendChild(el('p','sub','Complete beginner-to-elementary guide'));
  c.appendChild(el('p','sub','Grammar - Vocabulary - Numbers - Exam info'));
  const p=el('div','pills');p.appendChild(el('span','pill a1','A1 Beginner (Breakthrough)'));p.appendChild(el('span','pill a2','A2 Elementary (Waystage)'));c.appendChild(p);
  const by=el('div','byline','Created by');by.appendChild(el('b',0,d.name));c.appendChild(by);
  w.appendChild(c);
  const box=el('div','box');box.appendChild(el('h3',0,'Developer details'));
  const dl=el('dl','dev');
  d.fields.forEach(([k,v])=>{dl.appendChild(el('dt',0,k));dl.appendChild(el('dd',0,v));});
  box.appendChild(dl);w.appendChild(box);
  const ch=el('div','box');ch.appendChild(el('h3',0,'Chapters – what you will learn'));
  C.forEach((x,i)=>{
    const a=el('a','chcard '+x.lvl);a.href='#ch'+(i+1);
    a.appendChild(el('b',0,(i+1)+'. '+x.title));
    a.appendChild(el('small',0,x.lvl.toUpperCase()+'  •  PDF page '+x.pages));
    a.appendChild(el('p',0,x.learn));
    ch.appendChild(a);
  });
  w.appendChild(ch);return w;
}

function sheet(n){const s=el('article','sheet');if(n){const h=el('div','ph');h.appendChild(el('span',0,'French A1 - A2 Complete Guide'));h.appendChild(el('span',0,'Page '+n));s.appendChild(h);}return s;}

function chapter(i){
  const x=window.GUIDE.chapters[i];
  const w=el('section','page');
  const first=parseInt(x.pages.split('-')[0],10);
  let n=first;
  if(x.banner){const b=el('article','sheet banner '+x.lvl);b.appendChild(el('h2',0,x.banner[0]));b.appendChild(el('h3',0,x.banner[1]));b.appendChild(el('p',0,x.banner[2]));w.appendChild(b);n=first+1;}
  let s=sheet(n);w.appendChild(s);
  s.appendChild(el('h1','ct',x.title));
  x.blocks.forEach(b=>{
    if(b.pg){s=sheet(b.pg);w.appendChild(s);return;}
    s.appendChild(block(b));
  });
  return w;
}

function buildNav(){
  side.innerHTML='';
  const a=el('a',0,'Front page');a.href='#cover';a.dataset.k='cover';side.appendChild(a);
  window.GUIDE.chapters.forEach((x,i)=>{const l=el('a');l.href='#ch'+(i+1);l.dataset.k='ch'+(i+1);
    l.appendChild(document.createTextNode((i+1)+'. '+x.title+' '));l.appendChild(el('small',0,'('+x.lvl.toUpperCase()+')'));side.appendChild(l);});
}

function route(){
  const k=location.hash.slice(1)||'cover',N=window.GUIDE.chapters.length;
  let idx=k==='cover'?0:parseInt(k.replace('ch',''),10);
  if(!(idx>=0&&idx<=N))idx=0;
  app.innerHTML='';
  app.appendChild(idx===0?cover():chapter(idx-1));
  side.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.k===(idx===0?'cover':'ch'+idx)));
  $('#crumb').textContent=idx===0?'Front page':window.GUIDE.chapters[idx-1].title;
  $('#pos').textContent=idx===0?'Front page':'Chapter '+idx+' / '+N;
  $('#prev').disabled=idx===0;$('#next').disabled=idx===N;
  $('#prev').onclick=()=>{location.hash=idx-1===0?'cover':'ch'+(idx-1);};
  $('#next').onclick=()=>{location.hash='ch'+(idx+1);};
  side.classList.remove('open');window.scrollTo(0,0);
}
$('#menuBtn').onclick=()=>side.classList.toggle('open');
buildNav();window.addEventListener('hashchange',route);route();
})();
