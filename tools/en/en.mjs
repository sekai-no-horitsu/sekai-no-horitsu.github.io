// 英語版を作る。日本語版の元データとひな型（build.mjs）を写し、対訳表で英語に置き換えてから組み立てる。
// 使い方: node tools/en/en.mjs 出力先 [--sample]   --sample は非公開の見本（解析、確認用タグ、正規アドレスを入れない）
// 公開用は node tools/en/en.mjs en 。日本語版の build.mjs のあとに動かす。サイトマップは日本語版と一つにまとめてある。
// 訳のない日本語が残ったら、その一覧を missing.txt に書き出す。毎月の点検のあとは、その分だけ訳を足せばよい。
import fs from 'node:fs';import path from 'node:path';import{execFileSync}from'node:child_process';
import{load,live,site,events,ROOT,read}from'../lib.mjs';import{LANG,TEXT,W,JS}from'./words.mjs';import{BUILD,SEARCH,COMPARE,OPENNESS,LIB,ENUM}from'./template.mjs';import{PAT,split}from'./sent.mjs';import{RULE}from'./paren.mjs';import{report,REASON,CLASS}from'./report.mjs';
const OUT=path.resolve(process.argv[2]||''),SAMPLE=process.argv.includes('--sample');if(!process.argv[2])throw Error('出力先を指定する');
const D=load(),J=D.J,G=site(),R=JSON.parse(read('tools/en/translations.json')),T=JSON.parse(read('tools/en/titles.json')),miss=new Map,JP=/[ぁ-んァ-ヶ一-龥]/;
const no=(k,s)=>{miss.set(s,k);return s},pick=(t,s,k)=>!s?s:t[s]??TEXT[s]??(JP.test(s)?no(k,s):s);
const rule=(rs,s)=>{for(const[r,x]of rs)if(r.test(s))return s.replace(r,x);return null};
const cut=s=>{const m=s.match(/^(.*?)((?:（[^（）]*）)*)$/);return[m[1],[...m[2].matchAll(/（([^）]*)）/g)].flatMap(x=>x[1].split('、'))]};
const paren=(p,j)=>{let r=rule(RULE,p)??R.paren[p]??(JP.test(p)?no('かっこ',p):p);if(j==='om'||j==='bh')r=r.replace(/^Decree No/,'Royal Decree No');return r};
const title=(j,s,l)=>{if(T[j]?.title[s])return T[j].title[s];const lat=l?.orig&&!/[^\x00-\x7f’‘“”–—§é]/.test(l.orig);if(l&&/^英語/.test(l.lang)&&lat)return l.orig;
 const[b,p]=cut(s),en=R.base[b]??R.base[s];if(!en)return l?.orig&&lat?l.orig:no('題名',s);const q=[...new Set(p.map(x=>paren(x,j)))].filter(x=>x!=='same source'&&!(R.base[b]||'').includes(`(${x})`));return R.base[b]?en+(q.length?` (${q.join(', ')})`:''):en};
const note=(j,s)=>!s?s:T[j]?.note[s]??TEXT[s]??TEXT[s.replace(/。$/,'')]??split(s).map(x=>rule(PAT,x)??R.note[x]??TEXT[x]??(JP.test(x)?no('説明',x):x)).map(x=>/[.!?”]$/.test(x)?x:x+'.').join(' ').replace(/^([^.]*)\.$/,'$1');
const cutL=s=>{const r=[];let d=0,c='';for(const x of s){if(x==='（')d++;if(x==='）')d--;if(/[、・]/.test(x)&&!d){r.push(c);c=''}else c+=x}return[...r,c]};
const lang=s=>{if(!s)return s;if(LANG[s])return LANG[s];const h=s.endsWith('ほか')?' and others':'',a=cutL(s.replace(/ほか$/,'')).map(x=>LANG[x]);return a.every(Boolean)?a.join(', ')+h:no('言語',s)};
const en=x=>ENUM[x]??(JP.test(x)?no('分類',x):x);
// 訳語の表は英語版には出さない（英語を公用語とする国では英語を英語に訳すことになり、ほかの国でも正式名称と食い違いやすい）。公的な用語集へのリンクだけを残す
// 組み立て用の写し
const TMP=fs.mkdtempSync('/tmp/en-');for(const d of['tools','data','reports','methodology','history/events','stats'])fs.mkdirSync(`${TMP}/${d}`,{recursive:true});
const put=(f,s)=>fs.writeFileSync(`${TMP}/${f}`,s),jl=a=>a.map(x=>JSON.stringify(x)+'\n').join('');
const enums=Object.entries(ENUM).sort((a,b)=>b[0].length-a[0].length);
const sub=(f,s,tab)=>{for(const[a,b]of tab){if(!s.includes(a))throw Error(`${f} に見つからない: ${a.slice(0,80)}`);s=s.replaceAll(a,()=>b)}for(const[a,b]of enums){s=s.replaceAll(`'${a}'`,()=>`'${b}'`).replaceAll(`>${a}<`,()=>`>${b}<`).replaceAll(`"${a}"`,()=>`"${b}"`)}return s};
const L=live(D),by=new Map(D.E.map(x=>[x.id,x])),ORIG={en0:L.filter(l=>/英訳|英語版/.test(l.ja+l.note)||(l.sec==='eng'&&!/英語/.test(J[l.j].lang))).map(l=>l.id)};
const NM=Object.fromEntries(Object.values(J).map(j=>[j.ja,j.en])),V=events(),evT=new Map(V.map(v=>[v.ev,v.target]));
const name=s=>NM[s]??no('国名',s),recTitle=(c,s)=>{const t=evT.get(c),l=by.get(t)||D.E.find(x=>x.src===t&&x.ja===s)||D.E.find(x=>x.ja===s);return title(l?.j,s,l)};
const enE=D.E.map(l=>({...l,ja:title(l.j,l.ja,l),orig:l.orig||(l.j==='jp'?l.ja:''),note:note(l.j,l.note),field:l.field&&en(l.field),role:l.role&&en(l.role),off:en(l.off),fee:en(l.fee),lang:lang(l.lang)}));
const enJ=Object.fromEntries(Object.entries(J).sort((a,b)=>a[1].en.localeCompare(b[1].en,'en')).map(([k,j])=>[k,{...j,ja:k==='us'?'United States (federal)':j.en,yomi:j.en,alias:[...j.alias,j.ja],region:j.region&&en(j.region),sys:pick({...R.sys,...W},j.sys,'法体系'),lang:lang(j.lang),intro:pick(R.intro,j.intro,'紹介'),src:j.src?.map(([n,u])=>[pick({...R.src,...W},n,'根拠'),u]),warn:j.warn?.map(x=>pick(R.warn,x,'注意点')),words:[]}]));
put('data/sources.jsonl',jl(D.S.map(x=>({...x,status:en(x.status)}))));put('data/entries.jsonl',jl(enE));put('data/openness.jsonl',jl(D.O.map(o=>({...o,item:en(o.item),note:note(o.j,o.note)}))));put('data/jurisdictions.json',JSON.stringify(enJ));
const map=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,en(v)]));
put('data/site.json',JSON.stringify({...G,base:G.base+'en/',google:[],bing:[],analytics:SAMPLE?'':G.analytics,sections:map(G.sections),fields:G.fields.map(en),cols:G.cols.map(en),regions:G.regions.map(en),state_regions:G.state_regions.map(en),states:G.states.map(s=>({...s,ja:J[s.j].en,note:pick(R.state_note,s.note,'州の注'),c:s.c.map(([t,i])=>[pick(R.state_cell,t,'州の欄'),i])}))}));
for(const f of fs.readdirSync(ROOT+'history/events'))put('history/events/'+f,jl(fs.readFileSync(ROOT+'history/events/'+f,'utf8').split('\n').filter(Boolean).map(x=>{const v=JSON.parse(x);return{...v,reason:v.class==='確認'?'':REASON[v.reason]??no('変更の理由',v.reason)}})));
for(const f of fs.readdirSync(ROOT+'reports').filter(f=>/^\d{4}-\d\d_.*\.md$/.test(f)))put('reports/'+f,report(read('reports/'+f),recTitle,name));
put('methodology/method.md',read('tools/en/method.md'));put('tools/about.html',read('tools/en/about.html'));put('tools/md.mjs',read('tools/md.mjs').replace('aria-label="表"','aria-label="Table"').replace("r.join('')}</p>","r.join(' ')}</p>"));put('tools/lib.mjs',sub('lib.mjs',read('tools/lib.mjs'),LIB));
let B=sub('build.mjs',read('tools/build.mjs'),BUILD).replace('const D=load()',()=>`const SITE=${JSON.stringify(G.base)},CLS=${JSON.stringify(CLASS)},EN0=new Set(${JSON.stringify(ORIG.en0)});const D=load()`);
const JAU="${SITE}${f==='index'?'':f+'.html'}",once=(a,b)=>{if(!B.includes(a))throw Error('見つからない: '+a);B=B.replace(a,()=>b)};
once(`<a class="lang" lang="en" hreflang="en" href="en/\${f==='index'?'':f+'.html'}">English</a>`,`<a class="lang" lang="ja" hreflang="ja" href="${JAU}">日本語</a>`);
once('<link rel="canonical" href="${url(f)}">\n<link rel="alternate" hreflang="ja" href="${url(f)}"><link rel="alternate" hreflang="en" href="${enU(f)}">',SAMPLE?'<meta name="robots" content="noindex">':`<link rel="canonical" href="\${url(f)}">\n<link rel="alternate" hreflang="en" href="\${url(f)}"><link rel="alternate" hreflang="ja" href="${JAU}">`);
put('tools/build.mjs',B);console.log(execFileSync('node',[TMP+'/tools/build.mjs'],{encoding:'utf8'}).trim());
// 書き出しと部品
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT+'/globe',{recursive:true});
const js=s=>{for(const[a,b]of JS)s=s.replaceAll(a,()=>b);return s},go=s=>SAMPLE?s.replace(/location\.href=(\S+?)\+'\.html'/g,"sampleGo($1+'.html')").replace(/location\.hash\.startsWith\('#\?'\)\?location\.hash\.slice\(2\):location\.search/g,'sampleQ()').replace(/history\.replaceState\(null,'',/g,"sampleKeep("):s;
for(const f of fs.readdirSync(TMP))if(/\.(html|json|csv|xml)$/.test(f)){let s=fs.readFileSync(`${TMP}/${f}`,'utf8');if(f.endsWith('.html')&&SAMPLE)s=s.replace(/<script type="application\/ld\+json">.*?<\/script>\n?/,'').replace(/<meta property="og:.*?>/g,'').replace(/<script>\{const M=.*?<\/script>/s,'').replace('</head>','<link rel="stylesheet" href="sample.css"></head>').replace('<body ',`<body data-page="${f.slice(0,-5)}" `).replace(/(<\/footer>\n)/,'$1<script src="sample.js"></script>');if(f!=='sitemap.xml')fs.writeFileSync(`${OUT}/${f}`,s)}
for(const f of['style.css','norm.js','globe/globe.css','globe/globe.js','globe/globe-lib.js','globe/globe-map-coarse.json','globe/globe-map-fine.json','globe/globe-map-sub.json'])fs.copyFileSync(ROOT+f,`${OUT}/${f}`);
if(!SAMPLE)fs.copyFileSync(ROOT+'measure.js',OUT+'/measure.js');
fs.writeFileSync(OUT+'/app.js',go(js(read('app.js'))));fs.writeFileSync(OUT+'/globe/globe-ui.js',go(js(read('globe/globe-ui.js'))));
for(const[f,t]of[['search.js',SEARCH],['compare.js',COMPARE],['openness.js',OPENNESS]])fs.writeFileSync(`${OUT}/${f}`,go(sub(f,read(f),t)));
if(SAMPLE)for(const f of['sample.css','sample.js'])fs.copyFileSync(ROOT+'tools/en/'+f,`${OUT}/${f}`);else fs.appendFileSync(OUT+'/style.css',read('tools/en/en.css'));
// 訳漏れを探す。原語の欄、現地語の属性の付いた所は除く
const left=new Map;for(const f of fs.readdirSync(OUT).filter(f=>f.endsWith('.html'))){const h=fs.readFileSync(`${OUT}/${f}`,'utf8').replace(/<script[\s\S]*?<\/script>/g,'').replace(/<(\w+)[^>]*(?:class="(?:o|nat)"| lang="(?!en)[^"]*")[^>]*>[^<]*<\/\1>/g,'');for(const m of h.matchAll(/>([^<]*[ぁ-んァ-ヶ一-龥][^<]*)<|"([^"<>]*[ぁ-んァ-ヶ][^"<>]*)"/g)){const s=(m[1]??m[2]).trim();left.set(s,(left.get(s)||new Set).add(f))}}
for(const f of['app.js','search.js','compare.js','openness.js','globe/globe-ui.js'])for(const m of fs.readFileSync(`${OUT}/${f}`,'utf8').replace(/^\s*\/\/.*$/gm,'').matchAll(/[^'"`<>]*[ぁ-んァ-ヶ一-龥][^'"`<>]*/g))left.set(m[0],new Set([f]));
fs.writeFileSync('/tmp/missing.txt','# 対訳表にない\n'+[...miss].map(([s,k])=>k+'\t'+s).join('\n')+'\n# 画面に残る日本語\n'+[...left].map(([s,f])=>[...f].slice(0,3).join(',')+(f.size>3?` ほか${f.size-3}`:'')+'\t'+s).join('\n'));
fs.rmSync(TMP,{recursive:true});console.log('対訳表にない語',miss.size,'画面に残る日本語',left.size,'→ /tmp/missing.txt');
