/* BOAZ Académie – espace de questions & entraide (réservé aux inscrits).
   Données : tables Supabase "questions" et "signalements" (voir outils/supabase/forum.sql).
   Tout le texte des élèves est affiché avec textContent (jamais en HTML). */
(function(){
 'use strict';
 var C=window.ACADEMIE_CFG||{};
 var box=document.getElementById('fq-box');
 if(!(C.url&&C.key)||!box)return;
 var SK='boaz_academie_session',LG=window.BOAZ_LANG||'fr';
 var $=function(i){return document.getElementById(i)};
 var PH={q:{fr:'Écris ta question…',en:'Write your question…',zh:'写下你的问题…'},r:{fr:'Écris ta réponse…',en:'Write your answer…',zh:'写下你的回答…'}};
 var cur='general',me=null,isMod=false,started=false,ready=false;

 /* ---------- lien WhatsApp (facultatif, renseigné dans config.js) ---------- */
 (function(){var u=C.whatsapp||'',p=$('fq-wa');
  if(!p||!/^https:\/\/(chat\.whatsapp\.com|whatsapp\.com|wa\.me)\//.test(u))return;
  var canal=/whatsapp\.com\/channel\//.test(u);
  $('fq-wat').textContent=canal?'Pour recevoir les nouveautés de la BOAZ Académie :':'Pour discuter en direct avec les autres élèves :';
  var a=$('fq-wal');a.href=u;a.textContent=canal?'Suivre la chaîne WhatsApp':'Rejoindre le groupe WhatsApp';
  p.hidden=false;})();

 /* ---------- session (créée par la page de connexion) ---------- */
 function ld(){try{return JSON.parse(localStorage.getItem(SK)||'null')}catch(e){return null}}
 function token(){
  var s=ld();if(!s)return Promise.reject(new Error('nosession'));
  if(s.exp>Date.now())return Promise.resolve(s.at);
  if(!s.rt)return Promise.reject(new Error('nosession'));
  return fetch(C.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'Content-Type':'application/json',apikey:C.key},body:JSON.stringify({refresh_token:s.rt})})
   .then(function(r){if(!r.ok)throw new Error('nosession');return r.json()})
   .then(function(j){var n={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000-60000,nom:s.nom||''};
    try{localStorage.setItem(SK,JSON.stringify(n))}catch(e){}return n.at;});}
 function uidOf(t){try{var p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(atob(p)).sub}catch(e){return null}}
 function rest(path,method,body,extra){
  return token().then(function(t){
   var h={apikey:C.key,Authorization:'Bearer '+t,'Content-Type':'application/json'};
   if(extra)for(var k in extra)h[k]=extra[k];
   return fetch(C.url+'/rest/v1/'+path,{method:method||'GET',headers:h,body:body?JSON.stringify(body):undefined}).then(function(r){
    return r.text().then(function(tx){var j=null;try{j=tx?JSON.parse(tx):null}catch(e){}
     if(!r.ok){var e=new Error((j&&(j.message||j.msg))||String(r.status));e.status=r.status;e.code=j&&j.code;throw e;}
     return j;});});});}
 function notReady(e){return e&&(e.status===404||e.code==='PGRST205'||e.code==='42P01');}

 /* ---------- petits outils d'affichage ---------- */
 function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
 function say(t,ok){var m=$('fq-msg');m.className='msg'+(ok?' ok':'');m.textContent=t||'';}
 function fail(e){
  if(/trop_de_messages/.test(e.message||''))return say("Trop de messages en peu de temps. Réessaie plus tard.");
  if(e.message==='nosession')return say("Ta connexion a expiré. Recharge la page et connecte-toi.");
  say("Une erreur est survenue. Vérifie ta connexion et réessaie.");}
 function when(s){try{return new Date(s).toLocaleDateString(LG==='zh'?'zh-CN':LG,{day:'numeric',month:'short'})}catch(e){return''}}

 /* ---------- liste des fiches ---------- */
 function fillSelect(){
  var sel=$('fq-sel');sel.textContent='';
  var o=mk('option',null,'Questions générales');o.value='general';sel.appendChild(o);
  try{SERIES[0].episodes.forEach(function(e){
   if(!/^N°/.test(e.n)||!e.t||!FICHES[e.n])return;
   var k=FICHES[e.n].split('_')[0],op=mk('option',null,e.n+' — '+e.t);op.value=k;sel.appendChild(op);});}catch(e){}
  sel.value=cur;}

 /* ---------- un message ---------- */
 function msg(r,top){
  var w=mk('div',r.hidden?'hid':'');
  var hd=mk('div','hd');hd.appendChild(mk('b',null,r.author||'Élève'));
  if(r.staff)hd.appendChild(mk('span','badge','Équipe BOAZ'));
  hd.appendChild(mk('span',null,when(r.created_at)));
  if(r.hidden)hd.appendChild(mk('span',null,'Message masqué (signalé)'));
  w.appendChild(hd);w.appendChild(mk('div','bd',r.body));
  var ac=mk('div','ac');
  if(top){var rb=mk('button','lnk','Répondre');rb.type='button';rb.onclick=function(){var f=w.parentNode.querySelector('.rf');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('textarea').focus();};ac.appendChild(rb);}
  if(r.user_id!==me){var sb=mk('button','lnk','Signaler');sb.type='button';sb.onclick=function(){signal(r.id,sb);};ac.appendChild(sb);}
  if(isMod&&r.hidden){var qb=mk('button','lnk','Rétablir');qb.type='button';qb.onclick=function(){restore(r.id);};ac.appendChild(qb);}
  if(r.user_id===me||isMod){var db=mk('button','lnk','Supprimer');db.type='button';db.onclick=function(){remove(r.id);};ac.appendChild(db);}
  w.appendChild(ac);return w;}

 function replyForm(q){
  var f=mk('div','rf');f.hidden=true;
  var t=mk('textarea');t.maxLength=800;t.placeholder=PH.r[LG]||PH.r.fr;f.appendChild(t);
  var row=mk('div','ac');
  var go=mk('button','btn w','Publier');go.type='button';
  var no=mk('button','lnk','Annuler');no.type='button';no.onclick=function(){f.hidden=true;};
  go.onclick=function(){send(t.value,q.id,go,function(){t.value='';});};
  row.appendChild(go);row.appendChild(no);f.appendChild(row);return f;}

 function render(rows){
  var list=$('fq-list');list.textContent='';
  var tops=[],by={};
  rows.forEach(function(r){if(r.parent_id)(by[r.parent_id]=by[r.parent_id]||[]).push(r);else tops.push(r);});
  tops.reverse();
  if(!tops.length){list.appendChild(mk('p','small','Aucune question pour le moment. Sois le premier à en poser une !'));return;}
  tops.forEach(function(q){
   var c=mk('div','fq');c.appendChild(msg(q,true));
   (by[q.id]||[]).forEach(function(r){var rr=mk('div','rp');rr.appendChild(msg(r,false));c.appendChild(rr);});
   c.appendChild(replyForm(q));list.appendChild(c);});}

 /* ---------- actions ---------- */
 function load(){
  if(!ready)return Promise.resolve();
  return rest('questions?select=id,parent_id,user_id,author,body,staff,hidden,created_at&fiche=eq.'+encodeURIComponent(cur)+'&order=created_at.asc&limit=300')
   .then(render).catch(fail);}
 function send(text,parent,btn,done){
  text=(text||'').trim();
  if(text.length<3){say("Écris au moins quelques mots.");return;}
  say('');btn.disabled=true;
  rest('questions','POST',{fiche:cur,body:text,parent_id:parent||null},{Prefer:'return=minimal'})
   .then(function(){if(done)done();say('Message publié.',true);return load();})
   .catch(fail).then(function(){btn.disabled=false;});}
 function signal(id,b){
  b.disabled=true;
  rest('signalements','POST',{question_id:id},{Prefer:'return=minimal'})
   .then(function(){b.textContent='Message signalé. Merci.';})
   .catch(function(e){if(e.status===409){b.textContent='Message signalé. Merci.';}else{b.disabled=false;fail(e);}});}
 function remove(id){
  if(!window.confirm('Supprimer ce message ?'))return;
  rest('questions?id=eq.'+id,'DELETE').then(load).catch(fail);}
 function restore(id){rest('questions?id=eq.'+id,'PATCH',{hidden:false}).then(load).catch(fail);}

 /* ---------- démarrage (quand l'élève est connecté) ---------- */
 function off(id){['fq-nolog','fq-off'].forEach(function(x){$(x).hidden=(x!==id)});box.hidden=true;}
 function start(){
  if(started)return;started=true;
  if(!ld()){off('fq-nolog');return;}
  token().then(function(t){me=uidOf(t);return rest('moderateurs?select=user_id');})
   .then(function(r){isMod=!!(r&&r.length);ready=true;})
   .catch(function(e){if(e.message==='nosession'){off('fq-nolog');throw e;}if(notReady(e)){ready=false;off('fq-off');throw e;}ready=true;})
   .then(function(){if(!ready)return;$('fq-nolog').hidden=true;$('fq-off').hidden=true;box.hidden=false;fillSelect();return load();})
   .catch(function(){});}

 $('fq-txt').placeholder=PH.q[LG]||PH.q.fr;
 $('fq-sel').onchange=function(){cur=this.value;say('');load();};
 $('fq-go').onclick=function(){send($('fq-txt').value,null,$('fq-go'),function(){$('fq-txt').value='';});};

 window.BOAZ_FORUM={ask:function(k){
  cur=k||'general';start();
  var go=function(){var s=$('fq-sel');if(s)s.value=cur;load();$('forum').scrollIntoView({behavior:'smooth'});$('fq-txt').focus({preventScroll:true});};
  if(ready)go();else setTimeout(go,700);}};

 var c=$('contenu');
 if(!c.hidden)start();
 else new MutationObserver(function(){if(!c.hidden)start();}).observe(c,{attributes:true,attributeFilter:['hidden']});
})();
