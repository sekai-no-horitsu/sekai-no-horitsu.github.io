// 非公開の見本だけの部品。見本の枠ではアドレスの「?」以下と検索窓の送信が使えないので、条件を控えて渡す
{const K='enQ',put=q=>{try{sessionStorage[K]=q}catch{}},p=document.createElement('div');
window.sampleGo=u=>{const m=/^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(u);put(m[2]||'');location.href=(m[1]==='./'||!m[1]?'index.html':m[1])+(m[3]||'')};
window.sampleQ=()=>{try{const q=sessionStorage[K]||'';delete sessionStorage[K];return q.replace(/^\?/,'')}catch{return''}};
window.sampleKeep=()=>{};
document.addEventListener('click',v=>{const a=v.target.closest('a[href]');if(!a||a.download)return;const u=a.getAttribute('href');if(/^(https?:|#)/.test(u))return;v.preventDefault();sampleGo(u)});
document.addEventListener('submit',v=>{const f=v.target;if(!/search\.html$/.test(f.getAttribute('action')||'')||v.defaultPrevented)return;v.preventDefault();sampleGo('search.html?'+new URLSearchParams(new FormData(f)))});
p.className='pv';p.lang='ja';p.innerHTML='<div class="w"><b>英語版の見本（非公開）</b><span>全ページを英語にしたもの。公開サイトには載せていない。</span></div>';document.body.prepend(p)}
