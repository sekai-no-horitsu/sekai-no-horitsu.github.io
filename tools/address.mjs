// サイトの住所を変える。書き換えるのは data/site.json と README.md だけで、ほかは組み立てのときに site.json から入る。
// 使い方: node tools/address.mjs サイトのアドレス リポジトリのアドレス
//   例: node tools/address.mjs https://組織名.github.io/ https://github.com/組織名/組織名.github.io
// 続けて verify.mjs、build.mjs を動かす。検索サイトの確認用タグは、site.json の google と bing に足す（前のものも消さない）。
import fs from 'node:fs';import{site,p}from'./lib.mjs';
const [base,repo]=process.argv.slice(2),G=site();
if(!/^https?:\/\/[^/]+\/(.*\/)?$/.test(base||'')||!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(repo||''))throw Error('サイトのアドレス（末尾は/）と、リポジトリのアドレス（末尾に/なし）を渡す');
for(const f of ['data/site.json','README.md']){let s=fs.readFileSync(p(f),'utf8');s=s.replaceAll(G.base,base).replaceAll(G.repo,repo);fs.writeFileSync(p(f),s)}
const left=['app.js','search.js','compare.js','openness.js','README.md','tools/about.html','tools/build.mjs','tools/monthly.mjs','data/site.json'].filter(f=>{const s=fs.readFileSync(p(f),'utf8');return s.includes(G.base)||s.includes(G.repo)});
if(left.length&&base!==G.base)throw Error('前のアドレスが残っている: '+left.join('、'));
console.log(`${G.base} → ${base}`);
