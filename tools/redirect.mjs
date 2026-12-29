// 引っ越しのあと、前の住所に置く転送ページを作る。前の住所の全ページを、新しい住所の同じ名前のページへ送る。
// 使い方: node tools/redirect.mjs 新しいサイトのアドレス 出力先のフォルダ   （前の住所の組み立て済みのフォルダで動かす）
// GitHub Pages では本来の転送（301）を返せないため、待ち時間0の meta refresh を使う。Google はこれを恒久的な転送として扱う。
import fs from 'node:fs';import path from 'node:path';import{site,p,ROOT}from'./lib.mjs';
const [to,out]=process.argv.slice(2),G=site(),e=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
if(!/^https?:\/\/[^/]+\/(.*\/)?$/.test(to||'')||!out)throw Error('新しいサイトのアドレス（末尾は/）と、出力先を渡す');
if(to===G.base)throw Error('前と同じ住所になっている');
if(fs.existsSync(out)&&fs.readdirSync(out).length)throw Error('出力先が空でない: '+out);
fs.mkdirSync(out,{recursive:true});
const tags=[...G.google.map(x=>`<meta name="google-site-verification" content="${x}">\n`),...G.bing.map(x=>`<meta name="msvalidate.01" content="${x}">\n`)].join('');
const page=(title,url,head,script)=>`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
${script}${head}<style>body{font:16px/1.8 sans-serif;margin:15vh auto;max-width:36em;padding:0 20px;color:#14202b}a{color:#1f4e79}</style>
</head><body><h1>「世界の法律」は移転した</h1><p>新しいページ：<a id="a" href="${url}">${url}</a></p></body></html>
`;
// 検索の条件や、ページの中の位置（?と#の後ろ）も引き継ぐ。plaintext は、下の meta refresh が条件なしの転送を始めるのを防ぐため
const keep=u=>`<script>if(location.search||location.hash){location.replace(${JSON.stringify(u)}+location.search+location.hash);document.write('<plaintext style="display:none">')}</script>\n`;
const pages=fs.readdirSync(ROOT).filter(f=>f.endsWith('.html'));
for(const f of pages){const u=to+(f==='index.html'?'':f),t=(/<title>([\s\S]*?)<\/title>/.exec(fs.readFileSync(p(f),'utf8'))||[,'世界の法律'])[1];
 fs.writeFileSync(path.join(out,f),page(t,e(u),`<link rel="canonical" href="${e(u)}">\n<meta http-equiv="refresh" content="0;url=${e(u)}">\n${f==='index.html'?tags:''}`,keep(u)))}
// 一覧表などのファイルと、昔のアドレスは、同じ名前の新しいアドレスへ送る
const old=new URL(G.base).pathname;
fs.writeFileSync(path.join(out,'404.html'),page('世界の法律',e(to),'',`<script>{const o=${JSON.stringify(old)},x=location.pathname;location.replace(${JSON.stringify(to)}+(x.startsWith(o)?x.slice(o.length):'')+location.search+location.hash)}</script>\n`));
fs.copyFileSync(p('sitemap.xml'),path.join(out,'sitemap.xml'));fs.writeFileSync(path.join(out,'.nojekyll'),'');
fs.writeFileSync(path.join(out,'README.md'),`# 世界の法律（移転済み）\n\n新しいサイト：${to}\n\nここには、前のアドレスから新しいアドレスへの転送ページだけを置く。移転までの記録は、このリポジトリの履歴と、新しいリポジトリの両方に残る。\n`);
console.log(`転送ページ ${pages.length}件 → ${out}`);
