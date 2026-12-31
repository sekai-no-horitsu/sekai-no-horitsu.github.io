// 検索などの条件（?の後ろ）は、アドレスの#の後ろへ移す。#より後ろは解析に送られないので、検索した語がGoogleに渡らない。
if(/\/(search|openness|compare)(\.html)?$/.test(location.pathname)&&location.search){const a=new URLSearchParams,b=new URLSearchParams;for(const[k,v]of new URLSearchParams(location.search))(k.startsWith('utm_')?a:b).append(k,v);if(String(b))history.replaceState(null,'',location.pathname+(String(a)?'?'+a:'')+'#?'+b)}
// アクセス解析（Google アナリティクス）。測定IDは data/site.json の analytics で決まる。公開中の住所でだけ動く。
{const{id,host}=document.currentScript.dataset;if(location.hostname===host){
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
const no={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};// 広告のための保存と利用は、どの地域でもしない
gtag('consent','default',{...no,analytics_storage:'granted'});
// 欧州経済領域（海外領域を含む）、イギリス、スイスでは、Cookieを使わない
gtag('consent','default',{...no,analytics_storage:'denied',region:'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO AX GF GP MF MQ RE YT GB CH'.split(' ')});
gtag('set','ads_data_redaction',true);gtag('js',new Date());
gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(s)}}
