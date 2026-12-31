// 国名の候補と資料の検索、確認日と番号の表示、「基本」だけの表示
{const $=i=>document.getElementById(i),e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jq=$('jq');if(jq){let D,hit=[],cur=-1,one=null;const jl=$('jl'),jn=$('jn');
 const load=()=>D||=fetch('jurisdictions.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>Object.entries(d.jur).map(([k,j])=>({k,j,n:[j.ja,j.o,j.en,...j.alias].flatMap(x=>[x,...x.split(' / ')]).map(norm)}))).catch(()=>{D=null;jn.textContent='Could not load country suggestions. You can still search.';return[]});
 const mark=i=>{cur=i;[...jl.children].forEach((x,n)=>x.setAttribute('aria-selected',n===i));i<0?jq.removeAttribute('aria-activedescendant'):(jq.setAttribute('aria-activedescendant','jo'+i),jl.children[i].scrollIntoView({block:'nearest'}))};
 const show=async()=>{const t=jq.value.trim(),w=norm(t);jn.textContent='';if(!w){hit=[];one=null;jl.hidden=true;jq.setAttribute('aria-expanded',false);return}
  const a=await load();if(norm(jq.value.trim())!==w)return;const sc=x=>x.n.includes(w)?0:x.n.some(y=>y.startsWith(w))?1:w.length>1&&x.n.some(y=>y.includes(w))?2:9,
  r=a.map(x=>[sc(x),x,Math.min(...x.n.filter(y=>y.includes(w)).map(y=>y.length))]).filter(x=>x[0]<9).sort((x,y)=>x[0]-y[0]||x[2]-y[2]),ex=r.filter(x=>!x[0]);one=ex.length===1?ex[0][1]:null;
  hit=[...r.slice(0,7).map(x=>x[1]),null];
  jl.innerHTML=hit.map((x,i)=>`<li role="option" id="jo${i}" aria-selected="false">${x?`${e(x.j.ja)}<small>${e(x.j.o)}</small>`:`Search all sources for “${e(t)}”`}</li>`).join('');jl.hidden=false;jq.setAttribute('aria-expanded',true);cur=-1};
 // 候補の国を開く。最後の候補は、全資料の検索へ進む
 const open=i=>{hit[i]?location.href=hit[i].k+'.html':jq.form.submit()};
 jq.addEventListener('focus',load);jq.addEventListener('input',show);jq.addEventListener('keydown',v=>{if(v.isComposing)return;if(v.key==='ArrowDown'||v.key==='ArrowUp'){if(!hit.length)return;v.preventDefault();jl.hidden=false;mark((cur+(v.key==='ArrowDown'?1:-1)+hit.length)%hit.length)}else if(v.key==='Enter'){if(cur>=0&&!jl.hidden){v.preventDefault();open(cur)}else if(one){v.preventDefault();location.href=one.k+'.html'}}else if(v.key==='Escape'){jl.hidden=true;jq.setAttribute('aria-expanded',false)}});
 jl.addEventListener('mousedown',v=>{const l=v.target.closest('li');if(l){v.preventDefault();open([...jl.children].indexOf(l))}});jq.addEventListener('blur',()=>setTimeout(()=>{jl.hidden=true;jq.setAttribute('aria-expanded',false)},150));if(jq.value)show()}
// 7つの升に説明を付ける
const T=['Laws in force','Official gazette','Highest-court case law','Lower-court case law','Parliamentary records','Judicial statistics','Official English translation'],G={s2:'Available',s1:'Partial',sn:'Not yet surveyed',sx:'Needs manual check',sp:'By jurisdiction',se:'Original in English'};
addEventListener('pointerover',v=>{const i=v.target;if(i.tagName==='I'&&i.parentNode.classList?.contains('sp0')&&!i.title){const n=[...i.parentNode.children].indexOf(i);i.title=T[n]+(G[i.className]?': '+G[i.className]:'')}});
const kd=$('kd');if(kd){kd.hidden=false;let done=0;const f=d=>d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1-$2-$3');
 const set=on=>{kd.setAttribute('aria-pressed',on);kd.textContent=on?'Hide check dates and IDs':'Show check dates and IDs';if(on&&!done){done=1;for(const l of document.querySelectorAll('li[data-s]')){const s=document.createElement('span'),{s:id,d,k}=l.dataset,a=document.createElement('a');s.className='md2';s.append(`${id} · last checked ${f(d)}${k?k===d?'':` · last opened ${f(k)}`:' · never opened'}　`);a.href=`${document.body.dataset.repo}/issues/new?template=report.yml&page=${encodeURIComponent(location.origin+location.pathname)}&source=${encodeURIComponent(id+' '+l.querySelector('a').textContent)}`;a.target='_blank';a.rel='noopener';a.textContent='Report an error';s.append(a);l.append(s)}}document.querySelectorAll('.md2').forEach(x=>x.hidden=!on);try{localStorage.kd=on?1:''}catch{}};
 kd.addEventListener('click',()=>set(kd.getAttribute('aria-pressed')!=='true'));try{if(localStorage.kd)set(true)}catch{}}
const bo=$('bo');if(bo){const f=()=>$('m').classList.toggle('only',bo.checked);bo.addEventListener('change',f);f()}}
