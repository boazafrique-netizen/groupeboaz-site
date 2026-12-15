/* BOAZ i18n : sélecteur FR / EN / 中文 — traduit le texte du site à l'affichage.
   Le dictionnaire (français → en / zh) est dans outils/i18n/dict.json ; lancer outils/i18n/build.py après l'avoir complété. */
(function(){
 var D=/*DICT*/{};
 var L='fr';
 try{var q=new URLSearchParams(location.search).get('lang');
  if(q&&/^(fr|en|zh)$/.test(q))localStorage.setItem('boaz-lang',q);
  L=localStorage.getItem('boaz-lang')||'fr';}catch(e){}
 if(!/^(fr|en|zh)$/.test(L))L='fr';
 var de=document.documentElement;
 window.BOAZ_LANG=L;
 /* ---------- traduction d'une chaîne ---------- */
 function ex(s,k){var e=D[s];return e?e[k]:null}
 function tr(s){
  if(L==='fr')return s;
  var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),lead=m[1],core=m[2].replace(/\s+/g,' '),tail=m[3];
  if(!core)return s;
  var out=one(core);
  return out===core?s:lead+out+tail;
 }
 function one(c){
  var r=ex(c,L);if(r)return r;
  var m;
  if((m=c.match(/^Bienvenue, (.+) 👋$/)))return (ex('Bienvenue, {n} 👋',L)||c).replace('{n}',m[1]);
  if((m=c.match(/^N° (\d+)$/)))return L==='en'?'No. '+m[1]:'第'+m[1]+'期';
  if((m=c.match(/^Série (\d+)$/)))return L==='en'?'Series '+m[1]:'第'+m[1]+'系列';
  if((m=c.match(/^FASO INDUSTRIE N° (\d+)$/)))return 'FASO INDUSTRIE '+(L==='en'?'No. '+m[1]:'第'+m[1]+'期');
  /* « Série 1 — N° 11 · La carte verte » : on traduit morceau par morceau */
  var parts=c.split(/( — | · )/);
  if(parts.length>1){var ch=false;
   for(var i=0;i<parts.length;i+=2){var t=one(parts[i]);if(t!==parts[i]){parts[i]=t;ch=true}}
   if(ch)return parts.join('');}
  return c;
 }
 /* ---------- application au document ---------- */
 var seen=new WeakMap();
 function txt(n){
  var v=n.nodeValue,r=seen.get(n);
  if(r&&r===v)return;
  if(!/[A-Za-zÀ-ÿ]/.test(v))return;
  var o=tr(v);
  if(o!==v){n.nodeValue=o;seen.set(n,o)}
 }
 var ATTR=['alt','title','aria-label','placeholder'];
 function el(e){
  if(e.nodeType!==1)return;
  var tag=e.tagName;
  if(tag==='SCRIPT'||tag==='STYLE'||tag==='NOSCRIPT'||tag==='TEXTAREA')return;
  for(var i=0;i<ATTR.length;i++){var v=e.getAttribute(ATTR[i]);if(v){var o=tr(v);if(o!==v)e.setAttribute(ATTR[i],o)}}
  if(tag==='INPUT'&&/^(submit|button)$/.test(e.type)&&e.value){var o2=tr(e.value);if(o2!==e.value)e.value=o2}
  if(tag==='OPTION'&&!e.hasAttribute('value')&&!e.__v){e.__v=1;e.setAttribute('value',e.textContent.trim())}
  for(var c=e.firstChild;c;c=c.nextSibling){if(c.nodeType===3)txt(c);else if(c.nodeType===1)el(c)}
 }
 function meta(){
  document.title=tr(document.title);
  var ms=document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]');
  for(var i=0;i<ms.length;i++){var v=ms[i].getAttribute('content');if(v){var o=tr(v);if(o!==v)ms[i].setAttribute('content',o)}}
 }
 /* ---------- sélecteur de langue ---------- */
 function ui(){
  if(document.getElementById('boaz-lang-ui'))return;
  var d=document.createElement('div');d.id='boaz-lang-ui';d.setAttribute('role','group');d.setAttribute('aria-label','Langue / Language / 语言');
  [['fr','FR'],['en','EN'],['zh','中文']].forEach(function(p){
   var b=document.createElement('button');b.type='button';b.textContent=p[1];b.setAttribute('aria-pressed',p[0]===L?'true':'false');
   b.onclick=function(){try{localStorage.setItem('boaz-lang',p[0])}catch(e){}location.reload();};
   d.appendChild(b);});
  document.body.appendChild(d);
 }
 var css=document.createElement('style');
 css.textContent='#boaz-lang-ui{position:fixed;top:10px;right:10px;z-index:9999;display:flex;gap:4px;padding:4px;border-radius:22px;background:rgba(0,0,0,.78);border:1px solid rgba(224,178,58,.55);backdrop-filter:blur(6px)}'
  +'#boaz-lang-ui button{min-width:38px;height:30px;padding:0 9px;border-radius:16px;border:0;background:transparent;color:#F2F0EB;font:600 12px Inter,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer}'
  +'#boaz-lang-ui button[aria-pressed=true]{background:#E0B23A;color:#000}'
  +(L==='zh'?'html[lang^=zh] body,html[lang^=zh] body *{font-family:"PingFang SC","Noto Sans SC","Microsoft YaHei","Hiragino Sans GB",Inter,system-ui,sans-serif!important;letter-spacing:.02em!important}':'')
  +(L!=='fr'?'html.i18n-wait body{visibility:hidden}':'');
 document.head.appendChild(css);
 if(L!=='fr'){de.classList.add('i18n-wait');de.setAttribute('lang',L==='zh'?'zh-CN':'en');}
 function start(){
  if(L!=='fr'){
   meta();el(document.body);
   new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){var m=ms[i];
     if(m.type==='characterData')txt(m.target);
     else if(m.type==='attributes'){}
     else for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===3)txt(n);else el(n)}}
   }).observe(document.body,{childList:true,subtree:true,characterData:true});
   de.classList.remove('i18n-wait');
  }
  ui();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 setTimeout(function(){de.classList.remove('i18n-wait')},2500);
 window.BOAZ_T=function(s){return tr(s)};
})();
