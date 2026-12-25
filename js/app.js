/* 挹芬結果：貴格會史互動學習。ES5，無外部相依。資料在 data-*.js */
(function(){
'use strict';
var Q=window.QK, KEY='yfjg1', $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
var view=$('#view'), CN=['','一','二','三','四','五','六','七','八','九','十'];
function cn(n){return n<11?CN[n]:n<20?'十'+CN[n-10]:CN[Math.floor(n/10)]+'十'+(n%10?CN[n%10]:'');}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
/* ---------- 資料整理 ---------- */
var CH={}, ORDER=[], BKS=Q.books.map(function(b){return b.id;}).join(''), SHOW=[2,0,1,3].map(function(i){return Q.books[i];}),HAS=SHOW.filter(function(b){return !b.noorig;});
function bkOf(id){return Q.books[BKS.indexOf(id)];}
Q.books.forEach(function(b){b.ch.forEach(function(c,i){c.n=i+1;c.id=b.id+(i+1);c.b=b;CH[c.id]=c;ORDER.push(c.id);});});
var PID={};Q.people.forEach(function(p){PID[p.id]=p;p.ch=[];});
ORDER.forEach(function(id){(CH[id].w||[]).forEach(function(w){if(PID[w])PID[w].ch.push(id);});});
function chName(c){return '第'+cn(c.n)+(c.b.course?'課　':'章　')+c.t;}
function bT(b){return b.course?'十二課　':'《'+b.t+'》';}
function pLb(c){return c.p?'（'+(c.b.noorig?'書中':'原書')+'第 '+c.p[0]+'–'+c.p[1]+' 頁）':'';}
var BOOKN=ORDER.filter(function(i){return !CH[i].b.course;}).length;
/* ---------- 紀錄 ---------- */
var S={done:{},ans:{},wrong:{},notes:{},hl:{},mk:{},card:{},sp:{},last:'',set:{}};
function fix(o){var k;for(k in S)if(!o[k])o[k]=S[k];return o;}
try{var raw=localStorage.getItem(KEY);if(raw)S=fix(JSON.parse(raw));}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function doneN(b){return b.ch.filter(function(c){return S.done[c.id];}).length;}
function applySet(){var d=document.documentElement;d.style.setProperty('--fs',(S.set.fs||17)+'px');d.style.fontSize=((S.set.fs||17)/17*16)+'px';if(S.set.theme)d.setAttribute('data-theme',S.set.theme);else if(d.getAttribute('data-own')!=null||S.set.themeWas){d.removeAttribute('data-theme');}}
applySet();
/* ---------- 小工具 ---------- */
var tt;function toast(t){var e=$('.toast');if(e)e.parentNode.removeChild(e);e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;(dlg.open?dlg:document.body).appendChild(e);clearTimeout(tt);tt=setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},2600);}
function shuffle(a,seed){a=a.slice();var i,j,t,s=seed||0;function r(){if(!seed)return Math.random();s=(s*9301+49297)%233280;return s/233280;}for(i=a.length-1;i>0;i--){j=Math.floor(r()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}return a;}
function hash(s){var h=7,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%100003;return h+1;}
function copy(t){function old(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}document.body.removeChild(a);toast(ok?'已複製，可以貼到 LINE 群組':'這個瀏覽器不能自動複製，請長按文字選取');}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast('已複製，可以貼到 LINE 群組');},old);else old();}
var dlg=$('#dlg');function openDlg(h){dlg.className='';dlg.innerHTML=h+'<div class="row" style="margin-top:18px"><button class="btn line" data-act="close">關閉</button></div>';if(dlg.showModal){if(!dlg.open)dlg.showModal();}else dlg.setAttribute('open','');dlg.scrollTop=0;}
function closeDlg(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');}
dlg.addEventListener('click',function(e){if(e.target===dlg)closeDlg();});
/* ---------- 圖：花與葡萄 ---------- */
function f1(n){return n.toFixed(1);}
function flower(x,y,r,on,k){var s='',i,a,col=[['#f5a81c','#ffd36b'],['#ef7fa6','#ffc1d5'],['#f07f1f','#ffbe5c']][k%3];
 if(!on)return '<g><path d="M'+f1(x-r*.42)+' '+f1(y+r*.35)+'Q'+f1(x-r*.5)+' '+f1(y-r*.5)+' '+f1(x)+' '+f1(y-r*.75)+'Q'+f1(x+r*.5)+' '+f1(y-r*.5)+' '+f1(x+r*.42)+' '+f1(y+r*.35)+'Q'+f1(x)+' '+f1(y+r*.72)+' '+f1(x-r*.42)+' '+f1(y+r*.35)+'Z" fill="#6f9a52" stroke="#a9cf86" stroke-width="1.6"/><path d="M'+f1(x)+' '+f1(y-r*.7)+'V'+f1(y+r*.45)+'" stroke="#4d7338" stroke-width="1.6"/></g>';
 [[14,1,col[0],.2],[12,.74,col[1],.17]].forEach(function(l){for(i=0;i<l[0];i++){a=i/l[0]*6.2832+l[1];s+='<path transform="translate('+f1(x)+' '+f1(y)+') rotate('+f1(a*57.3)+')" d="M0 0Q'+f1(r*l[1]*l[3])+' '+f1(-r*l[1]*.55)+' 0 '+f1(-r*l[1])+'Q'+f1(-r*l[1]*l[3])+' '+f1(-r*l[1]*.55)+' 0 0Z" fill="'+l[2]+'" stroke="#3a2057" stroke-opacity=".28" stroke-width=".7"/>';}});
 return '<g>'+s+'<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r*.32)+'" fill="#8a4b00"/><circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r*.2)+'" fill="#f5a81c"/></g>';}
function grape(x,y,r,on){return '<g><circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+r+'" fill="'+(on?'#8452c4':'#6f9a52')+'" stroke="'+(on?'#c9a4f5':'#a9cf86')+'" stroke-width="1.6"/><ellipse cx="'+f1(x-r*.34)+'" cy="'+f1(y-r*.38)+'" rx="'+f1(r*.26)+'" ry="'+f1(r*.16)+'" transform="rotate(-38 '+f1(x-r*.34)+' '+f1(y-r*.38)+')" fill="#fff" opacity="'+(on?.75:.4)+'"/></g>';}
function link(c,g,on){return on?'<a href="#'+c.b.id+'-'+c.n+'" aria-label="'+esc(chName(c))+(S.done[c.id]?'，已完成':'')+'"><title>'+esc(chName(c))+'</title>'+g+'</a>':g;}
function lamp(x,y,r,on){return '<g transform="translate('+f1(x)+' '+f1(y)+') scale('+(r/22).toFixed(3)+')">'+(on?'<circle r="22" cy="-3" fill="#ffd36b" opacity=".2"/><circle r="15" cy="-5" fill="#ffd36b" opacity=".32"/><path d="M0-20C7-12 8-6 6-1C5 3 2 5 0 5S-5 3-6-1C-8-6-7-12 0-20Z" fill="#f5a81c"/><path d="M0-10C3-6 4-3 3 0C2 3 1 4 0 4S-2 3-3 0C-4-3-3-6 0-10Z" fill="#fff3c9"/>':'<path d="M0 5V-2" stroke="#8d7bab" stroke-width="2.4" stroke-linecap="round"/>')+'<path d="M-15 6H11L19 3C18 13 12 19 1 19S-15 14-15 6Z" fill="'+(on?'#c98a2b':'#6a5290')+'" stroke="'+(on?'#ffe0a0':'#a99ac4')+'" stroke-width="1.5" stroke-linejoin="round"/></g>';}
function leaf(x,y,r,on){var k,a,t='';for(k=0;k<6;k++){a=k*1.047;t+='<circle cx="'+f1(x+Math.cos(a)*r*.52)+'" cy="'+f1(y+Math.sin(a)*r*.46)+'" r="'+f1(r*.5)+'"/>';}return '<g><g fill="'+(on?'#5fb563':'#6d6390')+'">'+t+'<circle cx="'+x+'" cy="'+y+'" r="'+f1(r*.6)+'"/></g>'+(on?[[-.4,-.2],[.35,-.35],[.1,.3],[.55,.25],[-.5,.4]].map(function(p){return '<circle cx="'+f1(x+p[0]*r)+'" cy="'+f1(y+p[1]*r)+'" r="'+f1(r*.13)+'" fill="#ffe08a"/>';}).join(''):'')+'</g>';}
var LEAF='M0 0C-12-8-34-6-44 8C-36 10-34 16-38 26C-26 22-20 28-20 40C-10 32 0 34 8 44C10 32 18 26 30 28C24 18 28 10 36 4C22-8 10-6 0 0Z';
function art(b,links){var s='',i=0,rows,y,cs=b.ch;
 if(b.id==='g'){rows=[7,6,6,5,3,2];y=106;
  s='<path d="M10 34C80 6 120 54 190 26S290 30 312 16" fill="none" stroke="#a8743c" stroke-width="8" stroke-linecap="round"/><path d="M160 34C158 60 162 70 160 96" stroke="#7fa650" stroke-width="6" fill="none"/><path d="M226 30c26 10 34 34 18 44s-28-10-12-18 36 6 38 26" fill="none" stroke="#7fa650" stroke-width="2.6"/><g fill="#5f9440" stroke="#a9cf86" stroke-width="1.5"><path transform="translate(112 34) scale(1.35)" d="'+LEAF+'"/><path transform="translate(196 22) rotate(-42) scale(-1.05 1.05)" d="'+LEAF+'"/></g>';
  rows.forEach(function(n,ri){for(var k=0;k<n;k++){var c=cs[i++];s+=link(c,grape(160+(k-(n-1)/2)*38,y+(k%2?4:0),21.5,S.done[c.id]),links);}y+=36;});
 }else if(b.id==='l'){rows=[4,5,6,6,5,4];y=42;
  s='<path d="M160 292V318M112 330Q160 300 208 330Z" fill="#8d6a2f" stroke="#c98a2b" stroke-width="7" stroke-linejoin="round"/><path d="M160 300V30" stroke="#8d6a2f" stroke-width="5"/>';
  rows.forEach(function(n){var w=(n-1)/2*50;s+='<path d="M'+f1(160-w)+' '+(y+18)+'Q160 '+(y+40)+' '+f1(160+w)+' '+(y+18)+'" fill="none" stroke="#8d6a2f" stroke-width="3.500"/>';for(var k=0;k<n;k++){var c=cs[i++];s+=link(c,lamp(160+(k-(n-1)/2)*50,y+(1-Math.pow(n>1?(k-(n-1)/2)/((n-1)/2):0,2))*8,20,S.done[c.id]),links);}y+=48;});
 }else if(b.id==='c'){var pt=[[70,292],[128,284],[186,272],[236,250],[196,226],[140,214],[104,190],[146,168],[196,154],[178,122],[136,100],[160,64]],all=doneN(b)===cs.length;
  s=(all?'<g fill="#ffd36b"><circle cx="160" cy="34" r="46" opacity=".22"/><circle cx="160" cy="34" r="28" opacity=".5"/></g>':'')+'<path d="M-60 250Q20 176 78 214Q150 150 230 190Q290 160 380 232V360H-60Z" fill="#2f6d74"/><path d="M-60 352Q26 262 66 200Q104 60 160 42Q214 62 250 176Q288 262 380 330V360H-60Z" fill="#4f8a5b"/><path d="M-60 352Q26 262 66 200Q104 60 160 42Q142 92 116 150Q86 226 92 272Q70 320 10 360H-60Z" fill="#69a86f"/><path d="M'+pt.map(function(p){return p.join(' ');}).join('L')+'" fill="none" stroke="#f3dfae" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>';
  pt.forEach(function(p){var c=cs[i++],on=S.done[c.id];s+=link(c,'<g><circle cx="'+p[0]+'" cy="'+p[1]+'" r="16" fill="'+(on?'#f5a81c':'#fff8e6')+'" stroke="'+(on?'#fff3c9':'#8a6a2c')+'" stroke-width="2.4"/><text x="'+p[0]+'" y="'+(p[1]+5.5)+'" text-anchor="middle" font-size="16" font-weight="700" fill="#3b2500">'+c.n+'</text></g>',links);});
 }else if(b.id==='t'){s='<path d="M60 322Q160 300 260 322Z" fill="#8a5a2b"/><path d="M152 318C156 250 148 214 160 150C166 214 162 250 170 318ZM158 236C130 214 104 204 84 176M162 216C190 200 218 190 236 160M158 190C140 160 132 140 122 104M162 186C176 156 190 140 202 98" fill="#a8743c" stroke="#a8743c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  [[78,174],[118,100],[160,48],[206,96],[244,158],[130,156],[192,158]].forEach(function(p){var c=cs[i++];s+=link(c,leaf(p[0],p[1],34,S.done[c.id]),links);});
 }else{rows=[4,5,6,5,3];y=52;var pos=[],st='';
  rows.forEach(function(n){for(var k=0;k<n;k++)pos.push([160+(k-(n-1)/2)*49,y+Math.abs(k-(n-1)/2)*7]);y+=44;});
  pos.forEach(function(p){st+='<path d="M'+f1(p[0])+' '+f1(p[1])+'Q'+f1(160+(p[0]-160)*.45)+' 236 '+f1(160+(p[0]-160)*.1)+' 268L'+f1(160-(p[0]-160)*.28)+' 330" fill="none" stroke="#5f9440" stroke-width="3"/>';});
  s=st;pos.forEach(function(p){var c=cs[i];s+=link(c,flower(p[0],p[1],29,S.done[c.id],i),links);i++;});
  s+='<path d="M134 262h52l-4 18h-44z" fill="#ef7fa6"/><path d="M160 271c-30-22-46 6-4 2M160 271c30-22 46 6 4 2" fill="none" stroke="#ffc1d5" stroke-width="4"/>';}
 return '<svg viewBox="0 -14 320 350" role="'+(links?'group':'img')+'" aria-label="'+esc(b.t)+'：'+doneN(b)+'／'+cs.length+(b.course?' 課':' 章')+'已完成">'+s+'</svg>';}
function mini(b,on){return '<svg viewBox="0 0 60 60" aria-hidden="true">'+(b.id==='g'?grape(30,30,22,on):b.id==='l'?lamp(30,32,26,on):b.id==='t'?leaf(30,30,26,on):b.id==='c'?'<circle cx="30" cy="30" r="25" fill="'+(on?'#f5a81c':'none')+'" stroke="'+(on?'#c47c00':'#8f7fae')+'" stroke-width="3"/>'+(on?'<path d="M18 31l9 9 16-19" fill="none" stroke="#3b2500" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>':''):flower(30,30,28,on,0))+'</svg>';}
var RIDGE='<svg class="ridge" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64V44L70 38 120 46 190 26 240 31 300 14 352 22 410 8 470 24 520 20 590 38 660 30 720 40 800 22 850 27 930 12 990 25 1060 18 1120 34 1200 26V64Z" fill="#1597a5"/><path d="M0 64V52L70 46 120 54 190 34 240 40 300 23 352 31 410 17 470 33 520 29 590 47 660 39 720 49 800 31 850 36 930 21 990 34 1060 27 1120 43 1200 35V64Z" fill="#f5a81c"/><path d="M0 64V56L70 50 120 58 190 38 240 44 300 27 352 35 410 21 470 37 520 33 590 51 660 43 720 53 800 35 850 40 930 25 990 38 1060 31 1120 47 1200 39V64Z" fill="var(--bg)"/></svg>';
/* ---------- 首頁 ---------- */
function nextCh(){var i,id;if(!S.last)return null;if(S.last&&CH[S.last]&&!S.done[S.last])return CH[S.last];var st=S.last?ORDER.indexOf(S.last):-1;for(i=1;i<=ORDER.length;i++){id=ORDER[(st+i)%ORDER.length];if(!S.done[id])return CH[id];}return null;}
function nextLes(){return Q.books[4].ch.filter(function(c){return !S.done[c.id];})[0]||null;}
function dayN(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000);}
function vHome(){var C=Q.books[4],l=nextLes(),n=nextCh(),p=Q.people[dayN()*7%Q.people.length],k=doneN(C),vs=CH[ORDER[dayN()*5%ORDER.length]];if(n&&n.b.course)n=null;
 return '<div class="hero home"><img class="cover" src="cover.webp" width="1080" height="1080" alt="台灣貴格會《挹芬結果》封面：四本書、打開的聖經，和一條通往十字架的十二課山路"><div class="wrap"><h1 class="sr"><span class="nb">四本書，十二課，</span><span class="nb">認識貴格會</span></h1><p>三百多年的信仰和故事，整理成十二課。每課約十分鐘，學習跟隨耶穌，把信仰活在每天的日子裡。</p>'
 +(l?'<div class="next"><div><small>'+(k?'十二課已完成 '+k+' 課，接著是':'從這裡開始')+'</small><h2>'+esc(chName(l))+'</h2><p>'+esc(l.one)+'</p></div><a class="btn" href="#c-'+l.n+'">'+(k?'繼續':'開始')+'</a></div>':'<div class="next"><div><h2>十二課都完成了</h2><p>邀請一位朋友，再一起走一遍；也可以到書房，慢慢讀四本書。</p></div><a class="btn" href="#lib">到書房</a></div>')+'<p class="hl"><a href="#about">三分鐘認識貴格會</a>'+(n?'<a href="#'+n.b.id+'-'+n.n+'">接著讀《'+esc(n.b.t)+'》'+esc(chName(n))+'</a>':'')+'</p></div>'+RIDGE+'</div>'
 +'<div class="wrap">'+mHome()+'<section class="b"><h2>十二課</h2><p>一座山，十二站。走完一站，就亮一盞。</p><div class="trail"><div class="tart">'+art(C,true)+'</div>'+lesList()+'</div></section>'
 +'<section class="b"><h2>書房</h2><p>想知道得更多，就到書裡找。每一課都會告訴你該讀哪一章。</p><ul class="shelf">'+SHOW.map(shelfRow).join('')+'</ul></section>'
 +'<section class="b sph"><h2>'+esc(Q.spirit.h)+'</h2><p>不只認識先輩的故事，也在今天的生活中活出基督，成為得勝的人。</p><ul>'+Q.spirit.items.map(function(x,i){return '<li><a href="#spirit" data-act="spgo" data-i="'+i+'"><b>'+esc(x.n)+'</b><span>'+esc(x.t)+'</span></a></li>';}).join('')+'</ul><div class="row"><a class="btn" href="#spirit">讀貴格會精神</a><a class="btn line" href="#spirit" data-act="spday">今天的操練</a></div></section>'
 +'<section class="b"><h2>一起學，換個方式學</h2><div class="doors">'+[['group','小組查考','每週進度、討論題和帶領提示，可以貼到群組'],['practice','練習','測驗、排時序、認人物、詞卡'],['time','大事年表','從宗教改革走到今天的台灣貴格會'],['map','地圖','英格蘭、長江下游、台灣，看福音的腳蹤'],['people','人物','認識 '+Q.people.length+' 位擺上一生的人']].map(function(x){return '<a href="#'+x[0]+'"><b>'+x[1]+'</b>'+x[2]+'</a>';}).join('')+'</div></section>'
 +'<section class="b"><div class="map"><div><h2>今天認識一位前輩</h2><div class="ppl">'+pBtn(p)+'</div><p style="margin-top:12px">'+esc(p.x)+'</p></div><div><h2>今天的經文</h2><blockquote class="verse">'+esc(vs.v[1])+'<cite>'+esc(vs.v[0])+'（和合本）</cite>'+VB+'</blockquote></div></div></section></div>';}
var ROLE={l:'明白我們信什麼、怎樣生活',q:'看英國和美國三百年怎樣走過來',g:'看福音怎樣來到中國和台灣',t:'看今天的教會怎樣走進社會'};
function shelfRow(b){return '<li><a href="#'+b.id+'"><span class="sa">'+art(b)+'</span><span><b>'+esc(b.t)+'</b>'+esc(ROLE[b.id])+'<small>'+doneN(b)+'／'+b.ch.length+' 章'+(b.noorig?'　導讀':'　導讀與原書全文')+'</small></span></a></li>';}
function lesList(){var part='';return '<div class="lcol"><ul class="chs">'+Q.books[4].ch.map(function(c){var h='';if(c.part&&c.part!==part){part=c.part;h='</ul><h3 class="part">'+esc(part)+'</h3><ul class="chs">';}return h+'<li><a href="#c-'+c.n+'"><i>'+c.n+'</i><span><b>'+esc(c.t)+'</b><small>'+esc(c.one)+'</small></span>'+mini(c.b,S.done[c.id])+'</a></li>';}).join('')+'</ul></div>';}
function vCourse(){var C=Q.books[4],l=nextLes();return '<div class="chtop"><div class="read"><h1>十二課</h1><p class="lead">'+esc(C.intro)+'</p>'+(l?'<a class="btn gold" style="color:#2b1700;margin-top:14px" href="#c-'+l.n+'">'+(doneN(C)?'繼續：':'開始：')+esc(chName(l))+'</a>':'')+'</div>'+RIDGE+'</div><div class="wrap"><section class="b"><div class="trail"><div class="tart">'+art(C,true)+'</div>'+lesList()+'</div></section></div>';}
function vLib(){return '<div class="wrap"><section class="b"><h1>書房</h1><p style="margin:10px 0 4px">四本書各有用處。不知道先讀哪一本，就先讀《內在的基督之光》<a href="#l-4">第四章</a>。</p><ul class="shelf full">'+SHOW.map(shelfRow).join('')+'</ul><button class="btn line" data-act="search">搜尋課程、導讀和原書</button></section></div>';}
function vAbout(){return '<div class="chtop"><div class="read"><h1>三分鐘認識貴格會</h1><p class="lead">第一次聽到貴格會嗎？這裡用簡單的話，回答大家最常問的問題。</p></div>'+RIDGE+'</div><article class="read spx abt"><div class="row" style="margin:0 0 18px"><button class="btn line" data-act="speak">朗讀這一頁</button></div>'+Q.faq.map(function(g,k){return '<div class="para"><h3>'+esc(g[0])+'</h3><p tabindex="0" data-kb>'+sents(g[1],k)+'</p>'+(g[2]?srcs(g[2]):'')+'</div>';}).join('')+'<div class="next" style="margin:26px 0"><div><h2>想知道更多？</h2><p>從第一課開始，每課大約十分鐘。</p></div><a class="btn" href="#c-1">第一課</a></div></article>';}
/* ---------- 書 ---------- */
function vBook(b){var part='';return '<div class="hero"><div class="wrap" style="padding-bottom:78px"><nav class="seg" style="margin-bottom:16px">'+SHOW.map(function(x){return '<a href="#'+x.id+'"'+(x===b?' aria-current="true"':'')+' style="'+(x===b?'':'background:#ffffff1c;color:#fff')+'">'+esc(x.t)+'</a>';}).join('')+'</nav><div class="bookhead"><div><h1>'+esc(b.t)+'</h1><p style="margin-bottom:8px">'+esc(b.sub)+(b.en?'　<span lang="en">'+esc(b.en)+'</span>':'')+'</p><p style="margin:0">'+esc(b.intro)+'</p><p style="margin:12px 0 0;font-size:.88rem">'+esc(b.by)+'</p>'+(b.noorig?'<p style="margin:12px 0 0;font-size:.88rem">這本書的著作權屬於作者與出版社，這裡只有導讀。想讀全文，請購買原書。</p>':'<a class="btn gold" style="margin-top:16px;color:#2b1700" href="#'+b.id+'o'+(-OB[b.id].o)+'">從頭讀原書</a>')+'</div>'+art(b,true)+'</div></div>'+RIDGE+'</div><div class="wrap"><ul class="chs">'
 +b.ch.map(function(c){var h='';if(c.part&&c.part!==part){part=c.part;h='</ul><h2 class="part">'+esc(part)+'</h2><ul class="chs">';}return h+'<li><a href="#'+b.id+'-'+c.n+'"><i>'+c.n+'</i><span><b>'+esc(c.t)+'</b><small>'+(c.y?esc(c.y)+'　':'')+esc(c.lead)+'</small></span>'+mini(b,S.done[c.id])+'</a></li>';}).join('')+'</ul></div>';}
/* ---------- 一章 ---------- */
function sents(t,base){return oSent(t).map(function(s){return '<span data-s="'+base+'">'+esc(s)+'</span>';}).join('');}
function yrRow(d){return '<li><b>'+esc(d[0])+'</b><span>'+esc(d[1])+'</span></li>';}
function qHtml(qid,rnd){var k=qid.split('-'),z=CH[k[0]].z[+k[1]],o=shuffle([0,1,2,3].slice(0,z[1].length),rnd?0:hash(qid)),was=rnd?null:S.ans[qid];
 return '<fieldset class="q" data-q="'+qid+'"><legend>'+esc(z[0])+'</legend>'+o.map(function(i){var c='opt';if(was!=null){if(i===0)c+=was===0?' ok':' ok shown';else if(i===was)c+=' no';}return '<button type="button" class="'+c+'" data-act="ans" data-i="'+i+'"'+(was!=null?' disabled':'')+'>'+esc(z[1][i])+'</button>';}).join('')+'<div class="x" aria-live="polite">'+(was!=null?expl(z,CH[k[0]].b.id):'')+'</div></fieldset>';}
function expl(z,b){return '<p class="exp">'+esc(z[2])+'</p>'+(z[3]?srcLine(b,z[3]):'');}
function noteBox(id,label){return '<div class="fld"><label class="f" for="n-'+id+'">'+esc(label)+'</label><textarea id="n-'+id+'" data-note="'+id+'" placeholder="寫下來，只存在你這台裝置">'+esc(S.notes[id]||'')+'</textarea></div>';}
function gHtml(c){var b=c.b;return c.g.map(function(g,k){return '<div class="para'+(g[3]?' story':'')+'"><h3>'+esc(g[0])+'</h3><p tabindex="0" data-kb>'+sents(g[1],k)+'</p>'+(b.course?srcs(g[2]):srcLine(b.id,g[2]))+'</div>';}).join('');}
function vLes(c){S.last=c.id;save();var B=c.b.ch,pv=B[c.n-2],nx=B[c.n];
 return '<div class="chtop"><div class="read"><a href="#c">十二課　'+c.n+'／12</a><h1 style="margin-top:6px">'+esc(c.t)+'</h1><p class="lead one">'+esc(c.one)+'</p></div>'+RIDGE+'</div>'
 +'<nav class="steps" aria-label="本課內容"><div class="read">'+[['s1','讀一讀'],['s3','想一想'],['s4','做一做']].map(function(s,k){return '<button data-act="go" data-to="'+s[0]+'"'+(k?'':' class="on"')+'>'+s[1]+'</button>';}).join('')+'<a href="#c-'+c.n+'m">記憶</a><a href="#c-'+c.n+'a">自評</a><button data-act="go" data-to="s2">多知道一點</button></div></nav>'
 +'<article class="read les"><section id="s1"><p class="ask">'+esc(c.ask)+'</p><div class="row" style="margin:16px 0 22px"><button class="btn line" data-act="speak">朗讀這一課</button><small>點一句就畫線，再點一次可寫領受、做美圖</small></div>'+gHtml(c)+'</section>'
 +'<section id="s3"><h2>想一想</h2>'+c.z.map(function(z,k){return qHtml(c.id+'-'+k);}).join('')+'<div class="row"><button class="btn line" data-act="requiz">清除作答，重做一次</button></div></section>'
 +'<section id="s4"><h2>做一做</h2><blockquote class="verse" style="margin-bottom:22px">'+esc(c.v[1])+'<cite>'+esc(c.v[0])+'（和合本）</cite>'+VB+'</blockquote><div class="do"><h3>這週一小步</h3><p>'+esc(c.act)+'</p></div>'+spBox(c)+noteBox(c.id+'-r','自己想：'+c.r[0])+noteBox(c.id+'-g','小組談：'+c.r[1])+'</section>'+mTeaser(c)
 +'<div class="finish" id="fin">'+finHtml(c)+'</div>'
 +'<section id="s2"><h2>多知道一點</h2>'+c.k.map(function(k){return '<details class="term"><summary>'+esc(k[0])+'</summary><p>'+esc(k[1])+'</p></details>';}).join('')+relBox(c,'想讀得更深，到書房讀這幾章')+'</section>'
 +'<nav class="pn">'+(pv?'<a href="#c-'+pv.n+'"><small>上一課</small><br>'+esc(pv.t)+'</a>':'<span></span>')+(nx?'<a href="#c-'+nx.n+'" style="text-align:right"><small>下一課</small><br>'+esc(nx.t)+'</a>':'')+'</nav></article>';}
function relBox(c,t){return c.x?'<h3 style="margin-top:22px">'+t+'</h3><ul class="splk rel">'+c.x.map(function(x){x=CH[x.replace('-','')];return '<li><a href="#'+x.b.id+'-'+x.n+'">《'+esc(x.b.t)+'》'+esc(chName(x))+'</a></li>';}).join('')+'</ul>':'';}
function spBox(c){return Q.sp[c.id]?'<div class="spc"><b>活出貴格會精神：'+esc(Q.spirit.items[Q.sp[c.id][0]].n)+'</b><p>'+esc(Q.sp[c.id][1])+'</p><a href="#spirit" data-act="spgo" data-i="'+Q.sp[c.id][0]+'">'+esc(Q.spirit.items[Q.sp[c.id][0]].t)+'</a></div>':'';}
var LES={};Q.books[4].ch.forEach(function(c){c.x.forEach(function(x){x=x.replace('-','');(LES[x]=LES[x]||[]).push(c);});});
function vCh(c){if(c.b.course)return vLes(c);S.last=c.id;save();var b=c.b,pv=b.ch[c.n-2],nx=b.ch[c.n];
 return '<div class="chtop"><div class="read"><a href="#'+b.id+'">《'+esc(b.t)+'》</a><h1 style="margin-top:6px">'+esc(chName(c))+'</h1><small>'+(c.y?esc(c.y)+'　':'')+(b.noorig?'書中第 ':'對應原書第 ')+c.p[0]+'–'+c.p[1]+' 頁</small><p class="lead">'+esc(c.lead)+'</p>'+(b.noorig?'':'<a class="btn gold" style="color:#2b1700;margin-top:14px" href="#'+b.id+'o'+c.p[0]+'">讀本章原書全文</a>')+'</div>'+RIDGE+'</div>'
 +'<nav class="steps" aria-label="本章內容"><div class="read">'+[['s1','導讀'],['s2','年代人物'],['s3','測一測'],['s4','活出來']].map(function(s,k){return '<button data-act="go" data-to="'+s[0]+'"'+(k?'':' class="on"')+'>'+s[1]+'</button>';}).join('')+'</div></nav>'
 +'<article class="read"><section id="s1"><p class="ask">'+esc(c.ask)+'</p><div class="row" style="margin:16px 0 22px"><button class="btn line" data-act="speak">朗讀本章</button><small>點一句就畫線，再點一次可寫領受、做美圖</small></div>'
 +gHtml(c)+'</section>'
 +'<section id="s2"><h2>年代與人物</h2>'+(c.d&&c.d.length?'<ul class="yrs" style="margin-bottom:20px">'+c.d.map(yrRow).join('')+'</ul>':'')+(c.w&&c.w.length?'<div class="who">'+c.w.map(function(w){return PID[w]?'<button data-act="person" data-id="'+w+'">'+esc(PID[w].n)+'</button>':'';}).join('')+'</div>':'')
 +relBox(c,'其他書也談到')+(LES[c.id]?'<h3 style="margin-top:22px">十二課裡也談到</h3><ul class="splk rel">'+LES[c.id].map(function(x){return '<li><a href="#c-'+x.n+'">'+esc(chName(x))+'</a></li>';}).join('')+'</ul>':'')
 +(c.k||[]).map(function(k){return '<details class="term"><summary>'+esc(k[0])+'</summary><p>'+esc(k[1])+'</p></details>';}).join('')+'</section>'
 +'<section id="s3"><h2>測一測</h2>'+c.z.map(function(z,k){return qHtml(c.id+'-'+k);}).join('')+'<div class="row"><button class="btn line" data-act="requiz">清除作答，重做一次</button></div></section>'
 +'<section id="s4"><h2>活出來</h2><blockquote class="verse" style="margin-bottom:22px">'+esc(c.v[1])+'<cite>'+esc(c.v[0])+'（和合本）</cite>'+VB+'</blockquote>'+(Q.sp[c.id]?'<div class="spc"><b>活出貴格會精神：'+esc(Q.spirit.items[Q.sp[c.id][0]].n)+'</b><p>'+esc(Q.sp[c.id][1])+'</p><a href="#spirit" data-act="spgo" data-i="'+Q.sp[c.id][0]+'">'+esc(Q.spirit.items[Q.sp[c.id][0]].t)+'</a></div>':'')+noteBox(c.id+'-r','安靜想一想：'+c.r[0])+noteBox(c.id+'-g','小組一起談：'+c.r[1])
 +'<div class="do"><h3>這週一小步</h3><p>'+esc(c.act)+'</p></div></section>'
 +'<div class="finish" id="fin">'+finHtml(c)+'</div>'
 +'<nav class="pn">'+(pv?'<a href="#'+pv.b.id+'-'+pv.n+'"><small>上一章</small><br>'+esc(pv.t)+'</a>':'<span></span>')+(nx?'<a href="#'+nx.b.id+'-'+nx.n+'" style="text-align:right"><small>下一章</small><br>'+esc(nx.t)+'</a>':'')+'</nav></article>';}
function finHtml(c,pop){var d=S.done[c.id];return '<div'+(pop?' class="pop"':'')+'>'+mini(c.b,d)+'</div>'+(d?'<p style="text-align:center;margin:8px 0">'+(c.b.id==='g'?'這顆葡萄熟了':c.b.id==='l'?'這盞燈亮了':c.b.id==='t'?'這片枝葉長出來了':c.b.course?'這一站走完了':'這朵花開了')+'，'+(c.b.course?'十二課':bT(c.b))+'已完成 '+doneN(c.b)+'／'+c.b.ch.length+(c.b.course?' 課':' 章')+'。</p>'+(c.b.course&&c.b.ch[c.n]?'<a class="btn gold" style="color:#2b1700" href="#c-'+(c.n+1)+'">下一課：'+esc(c.b.ch[c.n].t)+'</a> ':'')+'<button class="btn line" data-act="undone">改回未完成</button>':'<p style="text-align:center;margin:8px 0">讀完'+(c.b.course?'這一課':'這一章')+'了嗎？</p><button class="btn gold" data-act="done">完成'+(c.b.course?'這一課':'這一章')+'</button>');}
/* ---------- 朗讀 ----------
   順序：真人語音（Azure，經共用 Worker）→ Claude 頁面內的語音 → 手機內建語音。
   以段落為單位播放，段內逐句標亮。送去語音的文字先經 pron321Prep，畫面文字不變。 */
var TTS='https://azure-tts.spch321.workers.dev',VOX=[['zh-CN-Xiaochen:DragonHDLatestNeural','曉辰（女聲）'],['zh-TW-YunJheNeural','雲哲（男聲，臺灣國語）'],['zh-CN-Yunfan:DragonHDLatestNeural','雲帆（男聲）']];
var IN_CLAUDE=!!window.claude||/claude/.test(location.hostname),SP={on:false,i:0,j:0,list:[],tok:0,down:0},syn=window.speechSynthesis,AU=null,CT=null,PF={};
var SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
if(window.claude&&window.claude.use)window.claude.use('tts').then(function(t){CT=t;if(!t)return;
 t.onLine(function(e){if(SP.on&&SP.eng==='claude'&&e.id){var k=e.id.split('-');SP.i=+k[0];SP.j=+k[1];mark();}});
 t.onState(function(e){if(!SP.on||SP.eng!=='claude'||SP.sw)return;if(e.state==='speaking')SP.started=true;if(e.state==='idle'){if(e.reason==='completed'){if(SP.nx&&SP.list[SP.nx[0]]){SP.i=SP.nx[0];SP.j=SP.nx[1];viaClaude();}else finish();}else if(e.reason!=='replaced'){spk(false);if(e.reason==='not_granted')toast('這個頁面的朗讀已被關閉，可在頁面的權限選單重新開啟');else if(e.reason==='rate_limited')toast('朗讀用量暫時到上限，請稍後再試');}}});
},function(){});
/* 給 bgm321.js 看朗讀狀態：語音真的出聲後 started 才成立，音樂才開始 */
window.spk=SP;SP.started=false;
function rateN(){var r=S.set.rate;return r===.85||r===1.2?r:1;}
function vox(){var v=S.set.vox;return VOX.some(function(x){return x[0]===v;})?v:VOX[0][0];}
/* 本 App 導讀裡、共用引擎照顧不到的詞，先在這裡處理 */
var PRE=[[/差(?=耶穌|他的兒子|祂的兒子)/g,'拆'],[/種福音/g,'眾福音'],[/差傳/g,'拆船'],[/(^|[^誤落偏])差(?=會|聯會)/g,'$1拆'],[/([受奉出信苦被神])差(?!點|勁|別|異|距|不多)/g,'$1拆'],[/差(?=出去|到中國|來|下聖靈|了僕人|人出去|獨生|事(?!實))/g,'拆'],[/長江/g,'常江'],[/(堅定|平靜|誠懇|沉痛|次序|迫切)地(?=[說談讀把])/g,'$1的'],[/自養、自傳/g,'自養、自船'],[/站長/g,'站掌'],[/重開/g,'蟲開'],[/重劃/g,'蟲劃'],[/重逢/g,'蟲逢'],[/重申/g,'蟲申'],[/重印/g,'蟲印'],[/重返/g,'蟲返']];
/* 括號：英文、純數字年代、經文出處、註解不朗讀；中文補充照唸；句首的（一）（1）是編號，保留 */
var BKA='創|出|利|民|申|書|士|得|撒上|撒下|撒母耳記?[上下]|王上|王下|代上|代下|拉|尼|斯|伯|詩|箴|傳|歌|賽|耶|哀|結|但|何|珥|摩|俄|拿|彌|鴻|哈|番|該|亞|瑪|太|可|路|約|徒|羅|林前|林後|加|弗|腓|西|帖前|帖後|提前|提後|多|門|來|雅|彼前|彼後|約[一二三壹貳參]|猶|啟',
 NOTE=new RegExp('^[一二三四五六七八九十廿卅「」\\s]+$|著$|年出版|[：:]\\s*\\d|註|譯者|譯按|編者|按：|^[原合編]?[譯著]$|原著|譯文|譯本|參[考見看閱照]|^參?第?[〇○零一二三四五六七八九十百\\d、至到–-]+[章節頁]|[詳請]見|見(附錄|第|本書|前|後|上|下|同)|附錄|出處|引自|同上|同前|頁[）\\d]?$|第[\\d一二三四五六七八九十百]+頁|[章篇][^章篇]{0,8}節|[一二三四五六七八九十廿卅百\\d]\\s*[：:]\\s*\\d|^('+BKA+')\\s*[一二三四五六七八九十廿卅百\\d]+[\\d\\s:：,，、–~～-]*(上|下)?([、；;]|$)');
function inPar(x){var c=(x.match(/[\u3400-\u9fff]/g)||[]).length;if(!c||NOTE.test(x.trim()))return '';
 if(/[A-Za-z]{2}/.test(x)){x=x.replace(/[A-Za-z][A-Za-z .,&'’-]*/g,' ').trim();if(c<3)return '';}
 return '\u0003'+x+'\u0003';}
function plain(t){var o=t,n=0;t=t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,'').replace(/(^|[。；：，、！？」\s])\s*[（(]\s*([一二三四五六七八九十]{1,3}|\d{1,2})\s*[)）]/g,'$1\u0001$2\u0002');
 do{o=t;t=t.replace(/[（(〔\[［]([^（(〔\[［)）〕\]］]*)[)）〕\]］]/g,function(m,x){return inPar(x);});}while(o!==t&&++n<6);
 return t.replace(/[（(][A-Za-z .,&'’-]*$/,'').replace(/\u0001/g,'').replace(/\u0002/g,'，').replace(/([。！？；：，、「『]|^)\u0003/g,'$1').replace(/\u0003/g,'，').replace(/[，、；：]+(?=[。，、；：！？])/g,'').replace(/^[，、；：。]+/,'');}
function mute(t){return !/[\u3400-\u9fffA-Za-z0-9]/.test(plain(t));}
function prep(t,v){t=plain(t);PRE.forEach(function(r){t=t.replace(r[0],r[1]);});try{return window.pron321Prep?window.pron321Prep(t,'tw',v):t;}catch(e){return t;}}
function clearNow(){$$('.now').forEach(function(x){x.className='';});}
function mark(){var g=SP.list[SP.i];if(!g)return;var el=g.els[SP.j];clearNow();if(!el)return;el.className='now';var pg=$('#ogo');if(pg&&document.activeElement!==pg){var pn=0;$$('#ob [id^=op]').some(function(x){if(!el.contains(x)&&x.compareDocumentPosition(el)&2)return true;if(!el.contains(x)||x===el.firstChild||pn===0)pn=+x.id.slice(2);return false;});if(pn>0)pg.value=pn;}var r=el.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight-150)window.scrollTo({top:window.pageYOffset+r.top-innerHeight*.35,behavior:'smooth'});
 $('#spkt').textContent=(SP.eng==='cloud'?'真人語音':'朗讀中')+'　第 '+(SP.i+1)+'／'+SP.list.length+' 段';}
function setPause(p){SP.paused=p;$('[data-act=sp-pause]').textContent=p?'▶ 繼續':'❚❚ 暫停';state();}
function state(){var m=navigator.mediaSession;if(m)try{m.playbackState=!SP.on?'none':SP.paused?'paused':'playing';}catch(e){}if(window.BGM321&&BGM321.sync)BGM321.sync();}
function hush(){SP.tok++;if(AU){AU.onended=AU.ontimeupdate=AU.onerror=null;AU.pause();}if(syn)syn.cancel();}
function segs(root,at){var l=[];$$('.para',root).forEach(function(p){var g=null,n=0,dp=0;$$('[data-s]',p).forEach(function(x){var k=x.textContent.length;if(!g||(n+k>220&&(dp<1||n>600))||x===at){g={els:[]};l.push(g);n=0;dp=0;}g.els.push(x);n+=k;dp+=(x.textContent.match(/[（(]/g)||[]).length-(x.textContent.match(/[)）]/g)||[]).length;if(dp<0)dp=0;});});return l;}
function spk(on,at){var was=SP.eng;hush();clearNow();if(!on){SP.on=SP.started=false;SP.carry='';SP.eng='';if(was==='claude'&&CT)CT.stop().then(null,function(){});$('#spk').hidden=true;state();return;}
 SP.list=segs(view,at);SP.i=SP.j=0;if(at)SP.list.some(function(g,i){SP.i=i;return g.els[0]===at;});else if($('#ob'))SP.list.some(function(g,i){SP.i=i;return g.els[g.els.length-1].getBoundingClientRect().bottom>170;});SP.on=true;SP.started=false;if(window.BGM321)BGM321.prime();SP.told=false;SP.down=0;$('#spk').hidden=false;$('#spkt').textContent='準備朗讀…';
 if(!IN_CLAUDE){aud();SP.paused=false;SP.held='';SP.tries=0;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}quiet();media();}go();}
function aud(){if(AU)return AU;AU=new Audio();AU.preload='auto';AU.addEventListener('pause',function(){var u=AU.src,t=SP.tok;if(!document.hidden||AU.ended||!SP.on||SP.paused||SP.eng!=='cloud')return;setTimeout(function(){if(SP.on&&!SP.paused&&t===SP.tok&&AU.src===u&&AU.paused&&!AU.ended){var q=AU.play();if(q&&q.then)q.then(null,function(){});}},400);});return AU;}
/* 回到畫面：停住了就接回，並捲到正在唸的那一句 */
function wake(){if(!SP.on||SP.paused||SP.carry||SP.eng!=='cloud')return;if(SP.wait)cloud();else if(AU.ended&&AU.onended)AU.onended();else if(AU.paused){var q=AU.play();if(q&&q.then)q.then(null,function(){});}mark();}
document.addEventListener('visibilitychange',function(){if(!document.hidden)wake();});window.addEventListener('online',function(){if(SP.on&&SP.wait&&!SP.paused)cloud();});
/* 讀完一章自動接下一章：導讀接導讀，原文接原文 */
function autoOn(){return S.set.auto!==0;}
function nextOf(){var c=curCh(),x;if(c){x=c.b.ch[c.n];if(!x&&!c.b.course){x=SHOW[SHOW.indexOf(c.b)+1];x=x&&x.ch[0];}return x?{h:x.b.id+'-'+x.n,c:x,t:chName(x)}:null;}if($('#ob')&&OR){x=secs(OR.b)[OR.k+1];return x?{h:OR.b+'o'+x.a,o:{b:OR.b,sec:x,p:x.a,e:x.a},t:x.t}:null;}return null;}
/* 最後一段播放時，先備好下一章的文字和第一段聲音，換章才不會停頓 */
function peek(){var n=autoOn()&&nextOf();if(!n||(SP.pre&&SP.pre.h===n.h&&PU[SP.pre.k]))return;function f(h){var d=document.createElement('div');d.innerHTML=h.replace(/<img /g,'<i ');var l=segs(d).filter(function(x){return !mute(segText(x));});if(l[0])getAudio(l[0]).then(function(u){for(var k in PU)if(PU[k]===u)SP.pre={h:n.h,k:k};},function(){});}if(n.c)f(gHtml(n.c));else loadO(n.o.b,n.o.sec.a,n.o.sec.z,function(){f(oTxt(n.o));},function(){});}
function carryOn(){if(!SP.carry)return;SP.carry='';if(!SP.on)return;SP.list=segs(view);SP.i=SP.j=0;if(!IN_CLAUDE)media();go();}
function finish(){var n=autoOn()&&nextOf();if(n){if(SP.eng==='cloud'){detach();var u=SP.pre&&SP.pre.h===n.h&&PU[SP.pre.k];if(u){SP.held=u;var q=playU(u);if(q&&q.then)q.then(null,function(){});}else quiet();}else hush();clearNow();SP.list=[];SP.carry=n.h;BKF=0;OSH='';$('#spkt').textContent='接著讀　'+n.t;try{history.replaceState(null,'','#'+n.h);}catch(e){location.hash=n.h;}render();if(n.c)carryOn();return;}
 spk(false);toast($('#ob')?'本章原文讀完了':$('.spx')?'這一頁讀完了':'本章導讀讀完了');}
function go(){if(!SP.on)return;if(!SP.list[SP.i]){finish();return;}setPause(false);if(!IN_CLAUDE&&(document.hidden||Date.now()>=SP.down))cloud();else if(IN_CLAUDE&&CT)viaClaude();else native();}
/* 真人語音 */
function segText(g){return g.els.map(function(e){return e.textContent;}).join('');}
function hkey(s){var a=2166136261,b=5381,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=(b*33+c)|0;}return (a>>>0).toString(36)+(b>>>0).toString(36)+s.length.toString(36);}
var PU={},PO=[];
function readyU(g){var v=vox();return PU[location.origin+'/__tts/yifen-'+hkey(v+'|'+prep(segText(g),v))]||'';}
function getAudio(g){var v=vox(),t=prep(segText(g),v),url=location.origin+'/__tts/yifen-'+hkey(v+'|'+t);
 if(PF[url])return PF[url];
 function net(n){var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort();},20000);
  return fetch(TTS,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({voice:v,rate:'+0%',sil:140,silc:140,sile:260,text:t}),signal:ac?ac.signal:undefined}).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.arrayBuffer();}).then(function(b){clearTimeout(tm);if(b.byteLength<128)throw new Error('empty');
   if(window.caches)caches.open('tts-yifen').then(function(c){return c.put(url,new Response(b.slice(0),{headers:{'Content-Type':'audio/mpeg'}}));}).then(null,function(){});return b;},function(e){clearTimeout(tm);if(n>0)return net(n-1);throw e;});}
 var hit=window.caches?caches.open('tts-yifen').then(function(c){return c.match(url);}).then(function(r){return r?r.arrayBuffer():null;}).then(null,function(){return null;}):Promise.resolve(null);
 PF[url]=hit.then(function(b){return b||net(1);}).then(function(b){var u=PU[url]=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));PO.push(url);if(PO.length>30){var o=PO.shift();if(AU&&AU.src===PU[o])PO.push(o);else{URL.revokeObjectURL(PU[o]);delete PU[o];delete PF[o];}}return u;});
 PF[url].then(null,function(){delete PF[url];});return PF[url];}
/* 背景播放（鎖屏、切到別的 App）的三個原則：
   一、聲音不留空檔：下一段、下一章的第一段都先備好，一段唸完當下就接上；還沒備好就先播無聲檔撐住。
   二、在背景時不改用手機內建語音（鎖屏會沒有聲音），改為等一下再試。
   三、被電話等中斷，回到畫面時自動接回原處。 */
function detach(){SP.tok++;SP.wait=0;if(AU)AU.onended=AU.ontimeupdate=AU.onerror=null;if(syn)syn.cancel();}
var KEEP='';function keepUrl(){if(!KEEP){var n=8000,b=new DataView(new ArrayBuffer(44+n)),w=function(o,t){for(var i=0;i<4;i++)b.setUint8(o+i,t.charCodeAt(i));};w(0,'RIFF');b.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,8000,true);b.setUint16(32,1,true);b.setUint16(34,8,true);w(36,'data');b.setUint32(40,n,true);for(var i=0;i<n;i++)b.setUint8(44+i,128);KEEP=URL.createObjectURL(new Blob([b.buffer],{type:'audio/wav'}));}return KEEP;}
function quiet(){if(!AU||SP.paused)return;if(AU.src!==keepUrl()){AU.loop=true;AU.src=keepUrl();}var q=AU.play();if(q&&q.then)q.then(null,function(){});}
function playU(u){AU.loop=false;AU.src=u;AU.defaultPlaybackRate=AU.playbackRate=rateN();AU.preservesPitch=true;return SP.paused?null:AU.play();}
function cloud(){detach();while(SP.list[SP.i]&&mute(segText(SP.list[SP.i])))SP.i++;if(!SP.list[SP.i]){finish();return;}var tok=SP.tok,g=SP.list[SP.i];SP.eng='cloud';SP.j=0;mark();if(!SP.started)$('#spkt').textContent='真人語音準備中…';
 var w=g.els.map(function(e){var t=plain(e.textContent);return t.length+(t.match(/[，、：；]/g)||[]).length*.65+(t.match(/[。！？]/g)||[]).length*1.2;}),sum=w.reduce(function(a,b){return a+b;},0);
 function fail(){if(tok!==SP.tok||!SP.on)return;if(document.hidden&&(SP.tries=(SP.tries||0)+1)<40){quiet();SP.wait=1;setTimeout(function(){if(tok===SP.tok&&SP.on&&!SP.paused)cloud();},3000);return;}
  SP.down=Date.now()+20000;if(!SP.told){SP.told=true;toast('真人語音暫時連不上，先用手機內建語音，稍後自動切回');}native();}
 function next(){if(tok!==SP.tok)return;SP.i++;SP.j=0;go();}
 function start(u){if(tok!==SP.tok||!SP.on)return;var held=SP.held===u&&AU.src===u,q=held?null:playU(u);SP.held='';SP.tries=0;mark();
  AU.ontimeupdate=function(){if(tok!==SP.tok||!AU.duration)return;var x=AU.currentTime/AU.duration*sum,k=0;while(k<w.length-1&&x>w[k]){x-=w[k];k++;}if(k!==SP.j){SP.j=k;mark();}};
  AU.onended=next;AU.onerror=fail;if(held&&AU.ended){next();return;}
  function ok(){if(tok===SP.tok){SP.started=true;if(window.BGM321&&BGM321.sync)BGM321.sync();}}
  if(q&&q.then)q.then(ok,function(e){if(e&&e.name!=='AbortError')fail();});else if(held)ok();
  /* 往後備好兩段；快到章尾就備好下一章 */
  var a=SP.list[SP.i+1],b=SP.list[SP.i+2];if(a)getAudio(a).then(function(){if(b&&tok===SP.tok)getAudio(b).then(null,function(){});},function(){});if(!b)peek();}
 var u=readyU(g);if(u){start(u);return;}
 quiet();getAudio(g).then(start,fail);}
/* Claude 頁面內 */
function viaClaude(){hush();SP.eng='claude';SP.sw=true;var L=[],a,b,n=0,x;SP.nx=null;for(a=SP.i;a<SP.list.length&&!SP.nx;a++)for(b=a===SP.i?SP.j:0;b<SP.list[a].els.length;b++){x=prep(SP.list[a].els[b].textContent,'zh-TW');if(!x.trim())continue;if(L.length&&(L.length>=90||n+x.length>1800)){SP.nx=[a,b];break;}n+=x.length;L.push({id:a+'-'+b,text:x,language:'zh-TW',gapBeforeMs:b||a===SP.i?0:350});}
 var tok=SP.tok;CT.speak(L,{rate:rateN()}).then(null,function(e){if(tok!==SP.tok||!SP.on||e.code==='stopped')return;if(e.code==='unavailable'||e.code==='upstream_error'){CT=null;native();}else if(e.code==='not_granted'){spk(false);toast('這個頁面的朗讀已被關閉，可在頁面的權限選單重新開啟');}else{spk(false);toast('現在無法朗讀，請稍後再按一次');}});setTimeout(function(){SP.sw=false;},0);}
/* 手機內建 */
function nvoice(){var v=syn.getVoices().filter(function(x){return /^zh/i.test(x.lang);}),t=v.filter(function(x){return /TW|Hant/i.test(x.lang);});return t[0]||v[0]||null;}
function native(){hush();if(!syn||!window.SpeechSynthesisUtterance){spk(false);toast('目前無法朗讀，請檢查網路後再試');return;}SP.eng='native';say();}
function say(){var tok=SP.tok,g=SP.list[SP.i],el=g&&g.els[SP.j];if(!el){SP.i++;SP.j=0;go();return;}if(mute(el.textContent)){SP.j++;say();return;}mark();
 var u=new SpeechSynthesisUtterance(prep(el.textContent,'zh-TW')),v=nvoice();u.lang='zh-TW';if(v)u.voice=v;u.rate=rateN();
 u.onstart=function(){if(tok===SP.tok)SP.started=true;};u.onend=function(){if(SP.on&&tok===SP.tok){SP.j++;say();}};u.onerror=function(ev){if(tok===SP.tok&&SP.on&&ev.error!=='canceled'&&ev.error!=='interrupted'){spk(false);toast('這台裝置目前無法朗讀，請檢查網路後再試');}};SP.u=u;setTimeout(function(){if(tok===SP.tok&&SP.on)syn.speak(u);},60);}
function jump(d){if(!SP.on||SP.carry)return;SP.i=Math.max(0,SP.i+d);SP.j=0;go();}
function pauseT(){if(!SP.on||SP.carry)return;var p=!SP.paused;if(SP.eng==='cloud'){setPause(p);if(p)AU.pause();else if(SP.wait||AU.src===KEEP)cloud();else AU.play().then(null,function(){});}else if(SP.eng==='claude'){setPause(p);CT[p?'pause':'resume']().then(null,function(){});}else if(p){hush();setPause(true);}else{setPause(false);say();}}
function media(){var m=navigator.mediaSession;if(!m||!window.MediaMetadata)return;var c=curCh(),og=$('#ob')&&OR;m.metadata=new MediaMetadata({title:c?chName(c):og?og.sec.t:'朗讀',artist:c?'《'+c.b.t+'》導讀':og?'原書本文':'',album:'挹芬結果',artwork:[{src:'icon2-512.png',sizes:'512x512',type:'image/png'}]});
 [['play',function(){if(SP.paused)pauseT();else wake();}],['pause',function(){if(!SP.paused)pauseT();}],['stop',function(){spk(false);}],['previoustrack',function(){jump(-1);}],['nexttrack',function(){jump(1);}]].forEach(function(x){try{m.setActionHandler(x[0],x[1]);}catch(e){}});}
var TRY=0;function tryVox(){var v=vox(),n=++TRY,a=aud();if(SP.on)spk(false);a.loop=false;a.src=SILENT;var q=a.play();if(q&&q.then)q.then(null,function(){});toast('試聽中…');getAudio({els:[{textContent:'弟兄姊妹平安。凡事都能歸榮耀給神，願福音的果子常存。'}]}).then(function(u){if(n!==TRY)return;a.loop=false;a.src=u;a.playbackRate=rateN();return a.play();}).then(null,function(){toast('真人語音暫時連不上，請檢查網路');});}
/* ---------- 會友通行碼 ----------
   只有 GitHub 版有 js/lock.js。原書文字與影像以 AES-GCM 加密，通行碼解開內容金鑰後才讀得到。 */
var LOCK=window.YFLOCK||null,CK=null,CKP=null,IMG={},ioE;
function b64(s){var r=atob(s),a=new Uint8Array(r.length),i;for(i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
function impK(raw){return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']).then(function(k){CK=k;return k;});}
function dec(buf){return crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(buf,0,12)},CK,new Uint8Array(buf,12));}
function getDec(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.arrayBuffer();}).then(dec);}
if(LOCK&&window.crypto&&crypto.subtle){try{var kr=localStorage.getItem(KEY+'-key');if(kr)CKP=impK(b64(kr)).then(null,function(){});}catch(e){}}
/* 有金鑰就執行 f；沒有就在 el 顯示通行碼欄位 */
function unlocked(el,f){if(!LOCK||CK){f();return;}if(CKP){CKP.then(function(){CKP=null;unlocked(el,f);});return;}
 el.innerHTML='<form class="gate"><h2>請輸入會友通行碼</h2><p>原書全文供貴格會弟兄姊妹閱讀。輸入一次，這台裝置以後就不用再輸入。</p><label class="f" for="gk">通行碼</label><input type="text" id="gk" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="gerr" role="alert"></p><button class="btn">打開原書</button><p class="sm">沒有通行碼，請向您的教會牧者或聯會詢問。導讀、測驗與小組查考不需要通行碼。</p></form>';
 var fm=$('form',el),er=$('.gerr',el),bt=$('.btn',el);
 fm.addEventListener('submit',function(e){e.preventDefault();var c=$('#gk').value;if(c.normalize)c=c.normalize('NFKC');c=c.replace(/\s/g,'').toLowerCase();if(!c){er.textContent='請先輸入通行碼。';return;}
  if(!window.crypto||!crypto.subtle){er.textContent='這個瀏覽器不能解開原書，請改用 Safari 或 Chrome 開啟。';return;}
  bt.disabled=true;er.textContent='正在確認…';
  crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveKey']).then(function(m){return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(LOCK.salt),iterations:LOCK.it,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['decrypt']);})
  .then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(LOCK.iv)},k,b64(LOCK.key));}).then(function(raw){try{localStorage.setItem(KEY+'-key',btoa(String.fromCharCode.apply(null,new Uint8Array(raw))));}catch(e){}return impK(raw);})
  .then(function(){f();},function(){bt.disabled=false;er.textContent='通行碼不對，請再確認一次。';});});}
function showE(m){var n=m.getAttribute('data-enc');m.removeAttribute('data-enc');if(!IMG[n])IMG[n]=getDec('bk/'+n+'.enc').then(function(b){return URL.createObjectURL(new Blob([b],{type:'image/webp'}));});IMG[n].then(function(u){m.src=u;},function(){delete IMG[n];m.setAttribute('data-enc',n);m.alt='這一頁沒有載入成功，請檢查網路後重新開啟';});}
function imgs(){if(!LOCK)return;if(!window.IntersectionObserver){$$('img[data-enc]').forEach(showE);return;}if(ioE)ioE.disconnect();ioE=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ioE.unobserve(e.target);if(e.target.getAttribute('data-enc'))showE(e.target);}});},{rootMargin:'700px 0px'});$$('img[data-enc]').forEach(function(m){ioE.observe(m);});}
/* ---------- 原書本文 ----------
   文字在 js/bk/（每 40 頁一檔，用到才載入），影像在 bk/（每 8 頁一張）。頁碼 p 是原書頁碼，前頁為負數。 */
var OB={q:{o:14,n:423},g:{o:18,n:574},l:{o:28,n:441},t:{o:0,n:377}},OP={q:{},g:{},l:{},t:{}},LD={};
window.QKB=function(b,d){for(var k in d)OP[b][k]=d[k];};
function loadO(b,p1,p2,cb,er){var i,l=[],n,bad=false;for(i=Math.floor((p1+OB[b].o)/40);i<=Math.floor((p2+OB[b].o)/40);i++)l.push(b+('0'+i).slice(-2));n=l.length;
 function one(ok){if(!ok)bad=true;if(--n===0){if(bad)er();else cb();}}
 l.forEach(function(f){if(LD[f]===1){setTimeout(function(){one(true);},0);return;}if(LOCK){getDec('bk/t-'+f+'.enc').then(function(x){window.QKB(b,JSON.parse(new TextDecoder().decode(x)));LD[f]=1;}).then(function(){one(true);},function(){one(false);});return;}var s=document.createElement('script');s.src='js/bk/'+f+'.js';s.onload=function(){LD[f]=1;one(true);};s.onerror=function(){s.parentNode.removeChild(s);one(false);};document.head.appendChild(s);});}
/* 一本書切成幾段：前頁、各章 */
function secs(b){var B=Q.books.filter(function(x){return x.id===b;})[0],l=[{t:'封面、目錄與序',a:-OB[b].o,z:B.ch[0].p[0]-1}];B.ch.forEach(function(c){l.push({t:chName(c),a:c.p[0],z:c.p[1],c:c});});if(B.tail)l.push(B.tail);return l;}
function secOf(b,p){var l=secs(b),i,r=0;for(i=0;i<l.length;i++)if(p>=l[i].a)r=i;return r;}
function pLab(p){return p>0?'第 '+p+' 頁':'前頁 '+(p<0?-p:'');}
/* 「61–64」「101–102、111–113」都變成可以點的原文連結 */
function src(b,s){return String(s).split('、').map(function(r){var m=r.split('–');return '<a class="src" href="#'+b+'o'+m[0]+(m[1]?'-'+m[1]:'')+'">'+esc(r)+' 頁</a>';}).join(' ');}
function srcs(l){return '<div class="srcl"><span>出處</span>'+l.map(function(x){var b=bkOf(x[0]);return '<span class="sb">《'+esc(b.t)+'》'+(b.noorig?'第 '+esc(x[1])+' 頁':src(x[0],x[1]))+'</span>';}).join('')+'</div>';}
function srcLine(b,s){return '<div class="srcl"><span>原書出處</span>'+src(b,s)+'</div>';}
function crop(b,p){var i=p+OB[b].o,k=Math.floor(i/8),q=i%8;return '<div class="cropw"><button class="crop" data-act="zoom" aria-label="原書'+pLab(p)+'影像，點一下放大"><img alt="" '+(LOCK?'data-enc="'+b+('0'+k).slice(-2)+'"':'loading="lazy" src="bk/'+b+('0'+k).slice(-2)+'.webp"')+' style="left:-'+(q%4)*100+'%;top:-'+(q>3?100:0)+'%"></button></div>';}
function fig(b,p,x){return '<figure class="im"'+(x?'':' id="op'+p+'"')+'><figcaption>'+pLab(p)+'</figcaption>'+crop(b,p)+'</figure>';}
var OR=null;
function vOrig(b,p,e){var s=secs(b),k=secOf(b,p),x=s[k],B=Q.books.filter(function(y){return y.id===b;})[0];OR={b:b,p:p,e:e||p,sec:x,k:k};
 var im=S.set.om==='img',back=x.c?'#'+b+'-'+x.c.n:'#'+b;
 function lk(y,w,al){return y?'<a href="#'+b+'o'+y.a+'"'+al+'><small>'+w+'</small><br>'+esc(y.t)+'</a>':'<span></span>';}
 return '<div class="chtop ot"><div class="read"><a href="'+back+'" data-act="oback">← 回到導讀</a><h1 style="margin-top:6px">'+esc(x.t)+'</h1><small>《'+esc(B.t)+'》原書本文　第 '+(x.a>0?x.a:'前頁')+'–'+x.z+' 頁</small></div>'+RIDGE+'</div>'
 +'<div class="obar"><div class="read"><div class="seg"><button data-act="omode" data-v="txt" aria-pressed="'+!im+'">文字</button><button data-act="omode" data-v="img" aria-pressed="'+im+'">影像</button></div>'+(im?'':'<button class="btn line" data-act="speak">朗讀</button>')+'<label>第 <input type="number" inputmode="numeric" id="ogo" min="1" max="'+(OB[b].n-OB[b].o-1)+'" value="'+(p>0?p:'')+'" aria-label="原書頁碼"> 頁</label></div></div>'
 +'<article class="read orig" id="ob"><p>正在翻開原書…</p></article><nav class="pn read">'+lk(s[k-1],'上一章原文','')+lk(s[k+1],'下一章原文',' style="text-align:right"')+'</nav>';}
function fillO(){var o=OR;unlocked($('#ob'),function(){if(OR===o)fillO2(o);});}
function fillO2(o){loadO(o.b,o.sec.a,o.sec.z,function(){if(OR!==o||!$('#ob'))return;$('#ob').innerHTML=S.set.om==='img'?oImg(o):oTxt(o);imgs();toP(o.p);paintM();carryOn();},function(){if(OR!==o||!$('#ob'))return;if(SP.carry)spk(false);$('#ob').innerHTML='<p>原書內容沒有載入成功，請檢查網路。</p><button class="btn" data-act="oretry">再試一次</button>';});}
function toP(p){var e=$('#op'+p),g=0;if(!e||p===OR.sec.a){window.scrollTo(0,0);return;}function f(){if(!$('.obar')||!e.parentNode)return;window.scrollTo(0,window.pageYOffset+e.getBoundingClientRect().top-$('.obar').offsetHeight-$('#top').offsetHeight-14);}f();setTimeout(f,80);}
function oImg(o){var h='<p class="sm">點一下頁面可以放大，再點一下縮回。'+(o.b==='l'||o.b==='t'?'':'原書直排，由右往左讀。')+'</p>',p;for(p=o.sec.a;p<=o.sec.z;p++)h+=OP[o.b][p]===-1?'<p class="blank" id="op'+p+'">'+pLab(p)+'（空白頁）</p>':fig(o.b,p);return h;}
function oTxt(o){var h='',pa=null,figs='',fn=[],p,n=0,first=true;
 function flush(){if(pa){var t='',mk={},on=false;pa.forEach(function(s){mk[t.length]=s[0];t+=s[1];if(o.show&&s[0]>=o.p&&s[0]<=o.e)on=true;});
  var pos=0,out='';oSent(t).forEach(function(s){var a='',i,cut=0;for(i=0;i<s.length;i++)if(mk[pos+i]!=null&&pa.mk[pos+i]){a+=esc(s.slice(cut,i))+pmk(mk[pos+i]);cut=i;}a+=esc(s.slice(cut));out+='<span data-s="'+n+'">'+a+'</span>';pos+=s.length;});
  h+='<div class="para'+(on?' on':'')+'"><p>'+out+'</p></div>';n++;pa=null;}h+=figs;figs='';if(fn.length){h+='<details class="fnt"><summary>註 '+fn[0][0]+(fn.length>1?'–'+fn[fn.length-1][0]:'')+'</summary>'+fn.map(function(x){return '<p>'+x[0]+'　'+esc(x[1])+'</p>';}).join('')+'</details>';fn=[];}}
 function pmk(q){return '<button class="pno" id="op'+q+'" data-act="oimg" data-p="'+q+'" data-l="'+(q>0?q:'前'+(-q))+'" aria-label="原書'+pLab(q)+'，看原頁影像"></button>';}
 for(p=o.sec.a;p<=o.sec.z;p++){var d=OP[o.b][p];if(d===undefined||d===-1)continue;if(d===0){figs+=fig(o.b,p);continue;}
  d.forEach(function(x,i){var c=x.charAt(0);
   if(x==='!'){figs+=fig(o.b,p,1);return;}
   if(c==='*'){var ft=x.slice(1).split('　');fn.push([ft.shift(),ft.join('　')]);return;}
   if(c==='#'){flush();h+='<h2 class="oh">'+(i===0?pmk(p):'')+esc(x.slice(1))+'</h2>';return;}
   var t=c==='+'?x.slice(1):x;if(c==='+'&&pa){if(i===0)pa.mk[pa.len]=1;pa.push([p,t]);pa.len+=t.length;}
   else{flush();pa=[[p,t]];pa.len=t.length;pa.mk={};if(i===0)pa.mk[0]=1;}});}
 flush();
 return (o.show?'<p class="srcn">'+(o.e>o.p?'第 '+o.p+'–'+o.e+' 頁':'第 '+o.p+' 頁')+'是這段導讀的出處，左邊有金線標示。</p>':'')+h+'<p class="sm oend">'+(o.b==='t'?'文字取自作者提供的排版檔，書末表格與照片請看影像。':'文字由原書掃描辨識，標點或少數字可能有出入。')+'點內文中的頁碼，就能看那一頁的原書影像。</p>';}
/* 頁碼框跟著捲動 */
var OGT=0;window.addEventListener('scroll',function(){if(OGT)return;OGT=setTimeout(function(){OGT=0;var g=$('#ogo');if(!g||document.activeElement===g||(SP.on&&!SP.paused))return;var n=0;$$('#ob [id^=op]').some(function(x){if(x.getBoundingClientRect().top>innerHeight*.35)return true;n=+x.id.slice(2);return false;});if(n>0)g.value=n;},150);},{passive:true});
function oSent(t){return (t.match(/[^。！？；]*(?:[。！？；]+[」』）]*|$)/g)||[]).filter(Boolean);}
function oSearch(){var k=($('#sq').value||'').trim(),r=$('#sr');if(!k){r.innerHTML='<p style="margin-top:14px">先輸入要找的字，再按「搜尋原書全文」。</p>';return;}if(LOCK&&!CK){unlocked(r,oSearch);return;}r.innerHTML='<p style="margin-top:14px">正在翻找四本原書…</p>';var left=HAS.length,bad=false;
 function done(){if(--left)return;if(bad){r.innerHTML='<p style="margin-top:14px">原書內容沒有載入成功，請檢查網路後再試。</p>';return;}
  var o='',n=0;HAS.forEach(function(B){var b=B.id,T=B.t;Object.keys(OP[b]).map(Number).sort(function(x,y){return x-y;}).forEach(function(p){var d=OP[b][p];if(!d||!d.join)return;var t=d.map(function(x){return x.replace(/^[#+!*]/,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,'');}).join('　'),i=t.indexOf(k);if(i<0)return;n++;if(n>80)return;var a=Math.max(0,i-18);o+='<div class="note"><a data-act="close" href="#'+b+'o'+p+'">《'+esc(T)+'》原書'+pLab(p)+'</a><p>'+(a?'…':'')+esc(t.slice(a,i))+'<mark>'+esc(k)+'</mark>'+esc(t.slice(i+k.length,i+k.length+34))+'…</p></div>';});});
  r.innerHTML=n?'<p style="margin-top:14px">原書中有 '+n+' 頁提到「'+esc(k)+'」'+(n>80?'，先列出前 80 頁':'')+'。</p>'+o:'<p style="margin-top:14px">原書中找不到「'+esc(k)+'」。譯名可能不同，試試少打幾個字。</p>';}
 HAS.map(function(b){return b.id;}).forEach(function(b){loadO(b,-OB[b].o,OB[b].n-1-OB[b].o,done,function(){bad=true;done();});});}
/* ---------- 探索 ---------- */
var EX={tb:'all',pb:'all',mi:0,pin:null};
function exNav(a){return '<nav class="seg">'+[['time','年表'],['map','地圖'],['people','人物'],['practice','練習'],['group','小組']].map(function(x){return '<a href="#'+x[0]+'"'+(x[0]===a?' aria-current="true"':'')+'>'+x[1]+'</a>';}).join('')+'</nav>';}
function segB(cur,arr,act){return '<div class="seg">'+arr.map(function(x){return '<button data-act="'+act+'" data-v="'+x[0]+'" aria-pressed="'+(String(cur)===String(x[0]))+'">'+esc(x[1])+'</button>';}).join('')+'</div>';}
var BK=[['all','全部']].concat(SHOW.map(function(b){return [b.id,b.t];}));
var EV=[];ORDER.forEach(function(id){(CH[id].d||[]).forEach(function(d){var y=parseInt((String(d[0]).match(/\d{4}/)||[0])[0],10);var m=(String(d[0]).match(/年(\d+)月/)||[0,0])[1];EV.push({y:y,m:+m,l:d[0],t:d[1],c:CH[id]});});});Q.world.forEach(function(w){EV.push({y:w[0],m:13,l:String(w[0]),t:w[1]});});
EV.sort(function(a,b){return a.y-b.y||a.m-b.m;});
var ERA=[[0,'貴格會以前'],[1624,'興起與受苦'],[1700,'靜默、分裂與更新'],[1885,'福音進入中國'],[1937,'戰火中的教會'],[1952,'台灣貴格會'],[1977,'聯會成立以後']];
function vTime(){var ei=-1,h='';EV.forEach(function(e){if(EX.tb!=='all'&&e.c&&e.c.b.id!==EX.tb)return;while(ei+1<ERA.length&&e.y>=ERA[ei+1][0]){ei++;if(ei+1>=ERA.length||e.y<ERA[ei+1][0])h+='<li style="display:block" class="era"><h3 style="font-size:1.4rem;padding-left:4.6em">'+ERA[ei][1]+'</h3></li>';}
 h+='<li class="'+(e.c?e.c.b.id:'w')+'"><b>'+esc(e.l)+'</b><span>'+esc(e.t)+(e.c?'　<a href="#'+e.c.b.id+'-'+e.c.n+'">讀這章</a>':'')+'</span></li>';});
 return '<div class="wrap"><section class="b">'+exNav('time')+'<h1>大事年表</h1><p style="margin:10px 0 14px">藍綠點出自《內在的基督之光》，金點出自《清遠挹芬》，紫點出自《果實永存》，綠點出自《喬治福克斯在台灣》，小灰點是當時的世界大事（編者補充，不在原書）。</p>'+segB(EX.tb,BK,'tb')+'<ul class="tl">'+h+'</ul></section></div>';}
function vMap(){var m=Q.maps[EX.mi];return '<div class="wrap"><section class="b">'+exNav('map')+'<h1>福音的腳蹤</h1><p style="margin:10px 0 14px">'+esc(m.d)+'</p>'+segB(EX.mi,Q.maps.map(function(x,i){return [i,x.t];}),'mp')+'<div class="map"><svg viewBox="0 0 '+m.w+' '+m.h+'" role="group" aria-label="'+esc(m.t)+'地圖"><path class="land" d="'+m.land+'"/>'+(m.riv?'<path class="riv" d="'+m.riv+'"/>':'')
 +m.pts.map(function(p,i){return '<g class="pin'+(EX.pin===i?' on':'')+'" data-act="pin" data-i="'+i+'" role="button" tabindex="0" aria-label="'+esc(p.n)+'"><circle cx="'+p.x+'" cy="'+p.y+'" r="'+(EX.pin===i?9:7)+'"/><text x="'+(p.x+(p.a==='e'?-11:11))+'" y="'+(p.y+(p.dy||5))+'"'+(p.a==='e'?' text-anchor="end"':'')+'>'+esc(p.n)+'</text></g>';}).join('')+'</svg><ul class="plist">'
 +m.pts.map(function(p,i){var c=CH[p.c];return '<li><button data-act="pin" data-i="'+i+'"'+(EX.pin===i?' class="on"':'')+'><b>'+esc(p.n)+'</b><br>'+esc(p.t)+'</button>'+(EX.pin===i&&c?'<a style="display:inline-block;padding:8px 6px 12px" href="#'+c.b.id+'-'+c.n+'">讀《'+esc(c.b.t)+'》'+esc(chName(c))+'</a>':'')+'</li>';}).join('')+'</ul></div>'+(m.list?'<h2 style="margin:30px 0 8px">1988 年的三十間堂會</h2><p>找找看，你的教會在不在裡面？</p>'+srcLine('g','553')+'<div class="who">'+m.list.map(function(x){return '<span class="chip">'+esc(x)+'</span>';}).join('')+'</div>':'')+'<p class="sm" style="margin-top:12px">位置為示意，海岸線取自 Natural Earth 公有領域圖資。</p></section></div>';}
function pBtn(p){return '<button data-act="person" data-id="'+p.id+'"><span class="av '+p.b+'" aria-hidden="true">'+esc(p.n.charAt(0))+'</span><span><b>'+esc(p.n)+'</b><small>'+esc(p.r)+'</small></span></button>';}
function pList(){var k=(EX.pq||'').trim().toLowerCase();var l=Q.people.filter(function(p){return (EX.pb==='all'||p.b===EX.pb)&&(!k||(p.n+p.e+p.r+p.x).toLowerCase().indexOf(k)>=0);});return l.length?l.map(pBtn).join(''):'<p>找不到「'+esc(EX.pq)+'」。試試姓氏，或英文名字的一部分。</p>';}
function vPeople(){return '<div class="wrap"><section class="b">'+exNav('people')+'<h1>人物</h1><div style="margin:14px 0 12px"><label class="sr" for="pq">搜尋人物</label><input type="search" id="pq" placeholder="搜尋姓名、英文名或事蹟" value="'+esc(EX.pq||'')+'"></div>'+segB(EX.pb,BK,'pb')+'<div class="ppl" id="ppl">'+pList()+'</div></section></div>';}
function person(id){var p=PID[id];if(!p)return;openDlg('<div class="row"><span class="av '+p.b+'" aria-hidden="true">'+esc(p.n.charAt(0))+'</span><div><h2>'+esc(p.n)+'</h2><small>'+(p.e?'<span lang="en">'+esc(p.e)+'</span>　':'')+esc(p.y||'')+'</small></div></div><p style="margin:14px 0">'+esc(p.x)+'</p>'+(p.ch.length?'<h3>相關章節</h3><ul class="chs">'+p.ch.map(function(c){c=CH[c];return '<li><a href="#'+c.b.id+'-'+c.n+'" data-act="close"><i>'+c.n+'</i><span><small>《'+esc(c.b.t)+'》</small><b>'+esc(c.t)+'</b></span></a></li>';}).join('')+'</ul>':''));}
/* ---------- 練習 ---------- */
var P={m:'',b:'c'};
function pool(){return ORDER.filter(function(id){return P.b==='all'||CH[id].b.id===P.b;});}
function vPrac(){var w=Object.keys(S.wrong).length;if(P.m)return '<div class="wrap" style="max-width:796px"><section class="b" id="prac"></section></div>';
 return '<div class="wrap"><section class="b">'+exNav('practice')+'<h1>練習</h1><p style="margin:10px 0 14px">選範圍，再選一種練法。</p>'+segB(P.b,[['all','全部'],['c','十二課']].concat(BK.slice(1)),'pbk')+'<div class="doors">'+[['quiz','綜合測驗','隨機十題，做完看解釋'],['order','排時序','把五件事按先後排好'],['who','認人物','看事蹟，猜是哪一位'],['card','詞卡','翻面複習重要名詞，不熟的會先出現']].map(function(x){return '<a href="#practice" data-act="play" data-m="'+x[0]+'"><b>'+x[1]+'</b>'+x[2]+'</a>';}).join('')+(w?'<a href="#practice" data-act="play" data-m="wrong"><b>錯題再練</b>還有 '+w+' 題，答對就會移除</a>':'')+'</div></section></div>';}
function play(m){P.m=m;P.i=0;P.ok=0;var l;
 if(m==='quiz'){l=[];pool().forEach(function(id){CH[id].z.forEach(function(z,k){l.push(id+'-'+k);});});P.l=shuffle(l).slice(0,10);}
 if(m==='wrong')P.l=shuffle(Object.keys(S.wrong).filter(function(k){var a=k.split('-');return CH[a[0]]&&CH[a[0]].z[+a[1]];})).slice(0,10);
 if(m==='who')P.l=shuffle(Q.people.filter(function(p){return P.b==='all'||P.b==='c'||P.b==='t'||p.b===P.b;})).slice(0,8);
 if(m==='card'){l=[];pool().forEach(function(id){(CH[id].k||[]).forEach(function(k,i){l.push([id+':'+i,k,CH[id]]);});});P.l=shuffle(l).sort(function(a,b){return (S.card[a[0]]||0)-(S.card[b[0]]||0);}).slice(0,12);P.back=false;}
 if(m==='order'){P.l=[1,2,3];newOrder();}
 render();window.scrollTo(0,0);}
function newOrder(){var u={},l=shuffle(EV.filter(function(e){return e.c&&e.y&&(P.b==='all'||P.b==='c'||P.b==='t'||e.c.b.id===P.b);})).filter(function(e){if(u[e.y])return false;u[e.y]=1;return true;}).slice(0,5);var s=l.slice().sort(function(a,b){return a.y-b.y;}),g=0;while(g++<9&&l.every(function(e,i){return e===s[i];}))l=shuffle(l);P.o=l;P.chk=false;}
function head(t){return '<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>'+t+'</h2><button class="btn line" data-act="quit">結束</button></div><div class="bar" style="margin-bottom:22px"><i style="width:'+Math.round(P.i/P.l.length*100)+'%"></i></div>';}
function drawP(){var e=$('#prac');if(!e)return;var T={quiz:'綜合測驗',wrong:'錯題再練',who:'認人物',card:'詞卡',order:'排時序'}[P.m];
 if(P.i>=P.l.length){e.innerHTML='<div style="text-align:center"><h2>'+T+'完成</h2><p class="big" style="text-align:center;margin:14px 0">'+P.ok+'／'+P.l.length+'</p><p style="text-align:center">'+(P.ok===P.l.length?'全部正確。把其中一個故事講給身邊的人聽吧。':'答錯的題目已收進「錯題再練」，過幾天再來一次會記得更牢。').replace(P.m==='card'||P.m==='who'||P.m==='order'?'答錯的題目已收進「錯題再練」，過幾天再來一次會記得更牢。':'\u0000','再練一次會記得更牢。')+'</p><div class="row" style="justify-content:center"><button class="btn" data-act="play" data-m="'+P.m+'">再練一次</button><button class="btn line" data-act="quit">換一種練法</button></div></div>';return;}
 var nb='<button class="btn" id="nx" data-act="pnext" hidden>'+(P.i===P.l.length-1?'看結果':'下一題')+'</button>';
 if(P.m==='quiz'||P.m==='wrong'){var c=CH[P.l[P.i].split('-')[0]];e.innerHTML=head(T)+'<small>第 '+(P.i+1)+' 題　《'+esc(c.b.t)+'》'+esc(chName(c))+'</small>'+qHtml(P.l[P.i],true)+nb;}
 else if(P.m==='who'){var p=P.l[P.i],o=shuffle([p].concat(shuffle(Q.people.filter(function(x){return x!==p&&x.b===p.b;})).slice(0,3))),re=new RegExp(p.n.split('·').concat([p.n]).filter(function(s){return s.length>1;}).join('|'),'g');e.innerHTML=head(T)+'<fieldset class="q" data-who="'+p.id+'"><legend style="font-weight:400">'+esc(p.x.replace(re,'○○'))+'</legend>'+o.map(function(x){return '<button type="button" class="opt" data-act="who" data-id="'+x.id+'">'+esc(x.n)+'</button>';}).join('')+'</fieldset>'+nb;}
 else if(P.m==='card'){var k=P.l[P.i];e.innerHTML=head(T)+'<button class="flip'+(P.back?' back':'')+'" data-act="flip">'+(P.back?'<span><b>'+esc(k[1][0])+'</b><br>'+esc(k[1][1])+'<br><small>《'+esc(k[2].b.t)+'》'+esc(chName(k[2]))+'</small></span>':esc(k[1][0])+'<small style="color:#d5c6ea;font-family:var(--sans);font-weight:400">先在心裡說出意思，再點一下翻面</small>')+'</button>'+(P.back?'<div class="row" style="margin-top:16px;justify-content:center"><button class="btn line" data-act="card" data-v="0">還不熟</button><button class="btn" data-act="card" data-v="1">記得</button></div>':'');}
 else {var s=P.o.slice().sort(function(a,b){return a.y-b.y;}),all=true;var li=P.o.map(function(v,i){var ok=v===s[i];if(!ok)all=false;return '<li class="'+(P.chk?(ok?'ok':'no'):'')+'"><span>'+(P.chk?'<b class="kai">'+esc(v.l)+'</b>　':'')+esc(v.t)+'</span>'+(P.chk?'':'<span class="mv"><button data-act="mv" data-i="'+i+'" data-d="-1" aria-label="往上移"'+(i?'':' disabled')+'>▲</button><button data-act="mv" data-i="'+i+'" data-d="1" aria-label="往下移"'+(i<4?'':' disabled')+'>▼</button></span>')+'</li>';}).join('');P.all=all;e.innerHTML=head(T)+'<p>最早的放最上面。</p><ol class="ord">'+li+'</ol>'+(P.chk?'<p>'+(all?'完全正確。':'正確順序：'+s.map(function(v){return v.l;}).join('、')+'。')+'</p><button class="btn" data-act="pnext">'+(P.i===P.l.length-1?'看結果':'下一組')+'</button>':'<button class="btn" data-act="chk">核對答案</button>');}}
/* ---------- 貴格會精神 ---------- */
var SPN=0;function spP(t){return '<div class="para"><p>'+sents(t,'sp'+(SPN++))+'</p></div>';}
function dayK(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function spToday(){var k=S.sp[dayK()]||[],n=0,i,d;for(i=0;i<7;i++){d=new Date();d.setDate(d.getDate()-i);if((S.sp[dayK(d)]||[]).length)n++;}
 return '<ul class="spck">'+Q.spirit.ck.map(function(t,j){var on=k.indexOf(j)>=0;return '<li><button data-act="spck" data-i="'+j+'" aria-pressed="'+on+'"><i aria-hidden="true">'+(on?'✓':'')+'</i>'+esc(t)+'</button></li>';}).join('')+'</ul><p class="sm">'+(n?'最近七天，有 '+n+' 天做了回顧。':'今天就從一件事開始。')+'沒有做到的，不必自責，向主承認，明天再來。</p>';}
function vSpirit(){var P0=Q.spirit;SPN=0;return '<div class="chtop"><div class="read"><h1>'+esc(P0.h)+'</h1><p class="lead">'+esc(P0.lead)+'</p></div>'+RIDGE+'</div><article class="read spx"><section><blockquote class="verse">'+esc(P0.v[1])+'<cite>'+esc(P0.v[0])+'（和合本）</cite></blockquote><div class="row" style="margin-top:20px"><button class="btn line" data-act="speak">朗讀這一頁</button><a class="btn line" href="#spirit" data-act="go" data-to="sp-day">今天的操練</a></div></section>'
 +P0.parts.map(function(p){return '<section class="spart"><h2>'+esc(p.t)+'</h2><p>'+esc(p.d)+'</p></section>'+p.i.map(function(i){var x=P0.items[i],c=CH[x.w[1]+x.w[2]];return '<section class="spi" id="sp-'+i+'"><h3>'+esc(x.t)+'</h3><blockquote class="verse">'+esc(x.v[1])+'<cite>'+esc(x.v[0])+'（和合本）</cite>'+VB+'</blockquote>'+x.p.map(spP).join('')+'<div class="spw"><b>先輩的見證</b>'+spP(x.w[0])+'<a href="#'+c.b.id+'-'+c.n+'">讀《'+esc(c.b.t)+'》'+esc(chName(c))+'</a></div><dl><dt>問問自己</dt><dd>'+esc(x.q)+'</dd><dt>今天這樣做</dt><dd>'+esc(x.a)+'</dd></dl><details class="term"><summary>還有哪些章節談到「'+esc(x.n)+'」</summary><ul class="splk">'+ORDER.filter(function(id){return Q.sp[id][0]===i;}).map(function(id){var k=CH[id];return '<li><a href="#'+k.b.id+'-'+k.n+'">'+esc(bT(k.b)+chName(k))+'</a></li>';}).join('')+'</ul></details></section>';}).join('');}).join('')
 +'<section class="spart tw6"><h2>台灣貴格會的六項精神</h2><p>2007 年 8 月，台灣貴格會年議會通過，總題是「對內建造，對外宣教」。</p><ol>'+Q.tw6.map(function(x){return '<li><b>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small><a href="#c-'+x[2]+'">'+esc(chName(CH['c'+x[2]]))+'</a></li>';}).join('')+'</ol><p class="sm">出自《喬治福克斯在台灣》第 80–81 頁。書中有兩處經文出處應是排印錯誤，這裡改為詩篇 11:7 和馬太福音 28:19–20。</p></section><section class="spart"><h2>'+esc(P0.end[0])+'</h2>'+spP(P0.end[1])+'<blockquote class="verse">'+esc(P0.ev[1])+'<cite>'+esc(P0.ev[0])+'（和合本）</cite></blockquote></section><section id="sp-day"><h2>今天的操練</h2><p>睡前安靜一分鐘，回想今天。做到的，感謝主。</p><div id="spday">'+spToday()+'</div></section><section><h2>一起禱告</h2>'+spP(P0.pray)+'<p><a class="btn" href="#group" data-act="spgrp">小組查考六週</a></p><p class="sm">這一頁是為今天的會友整理的，不是原書內文。先輩的見證出自這幾本書，點章名可以讀到導讀和原書出處。</p></section></article>';}
/* ---------- 小組 ---------- */
var G={p:0};
function wkText(w,i){var t='【'+Q.plans[G.p].t+'】第 '+(i+1)+' 週　'+w[0]+'\n';w[1].forEach(function(id){var c=CH[id];t+='\n■'+bT(c.b)+chName(c)+pLb(c)+'\n'+(c.one?'重點：'+c.one+'\n':'')+'先想：'+c.ask+'\n討論：'+c.r[1]+'\n';});var c0=CH[w[1][0]],sx=Q.plans[G.p].sp?Q.spirit.items[i]:null;t+='\n經文：'+(sx?sx.v[1]+'（'+sx.v[0]:c0.v[1]+'（'+c0.v[0])+'）\n這週一小步：'+(sx?sx.a:c0.act);return t;}
function vGroup(){var p=Q.plans[G.p];return '<div class="wrap"><section class="b">'+exNav('group')+'<h1>小組查考</h1><p style="margin:10px 0 14px">每次約 75 分鐘：開場 10 分、導讀 20 分、討論 30 分、禱告 15 分。</p>'+segB(G.p,Q.plans.map(function(x,i){return [i,x.t];}),'pl')+'<p>'+esc(p.d)+'</p>'+p.w.map(function(w,i){return '<details class="week"'+(i?'':' open')+'><summary>第 '+(i+1)+' 週　'+esc(w[0])+'</summary><div class="in"><ul style="padding-left:1.1em;margin:0 0 12px">'+w[1].map(function(id){var c=CH[id];return '<li><a href="#'+c.b.id+'-'+c.n+'">'+esc(bT(c.b)+chName(c))+'</a><br>'+esc(c.r[1])+'</li>';}).join('')+'</ul>'+(p.sp?'<p>'+esc(Q.spirit.items[i].v[1])+'（'+esc(Q.spirit.items[i].v[0])+'）</p><p><b>一起想　</b>'+esc(Q.spirit.items[i].q)+'</p>':'')+'<p><b>帶領提示　</b>'+esc(w[2])+'</p><button class="btn line" data-act="wk" data-i="'+i+'">複製本週通知</button></div></details>';}).join('')+'</section></div>';}
/* ---------- 我的 ---------- */
function vMe(){var C=Q.books[4],tot=BOOKN,dn=ORDER.filter(function(i){return S.done[i]&&!CH[i].b.course;}).length,cd=doneN(C),an=Object.keys(S.ans),ok=an.filter(function(k){return S.ans[k]===0;}).length,notes=[],hs=Object.keys(S.mk).sort(function(a,b){return S.mk[b].ts-S.mk[a].ts;}),nn=hs.filter(function(k){return S.mk[k].n;}).length;
 ORDER.forEach(function(id){var c=CH[id];['r','g'].forEach(function(x){var t=S.notes[id+'-'+x];if(t&&t.trim())notes.push([c,c.r[x==='r'?0:1],t]);});});
 return '<div class="wrap"><section class="b"><h1>我的學習</h1><div class="map" style="margin-top:16px"><div><p class="big" style="margin:0">十二課 '+cd+'／12</p><div class="bar" style="margin:10px 0"><i style="width:'+(cd/12*100)+'%"></i></div><p style="margin:0">四本書導讀 '+dn+'／'+tot+' 章</p><div class="bar" style="margin:10px 0"><i style="width:'+(dn/tot*100)+'%"></i></div><p>章末測驗答對 '+ok+'／'+an.length+' 題，筆記 '+notes.length+' 則，畫線 '+hs.length+' 處，領受 '+nn+' 則。</p></div><div><h3>完讀紀念卡</h3><p>'+(dn||cd?'填上名字，做一張目前進度的紀念卡，可以分享給小組。':'讀完第一課，就可以做紀念卡。')+'</p><div class="row"><label class="sr" for="nm">姓名</label><input type="text" id="nm" placeholder="你的名字" value="'+esc(S.set.name||'')+'" style="flex:1 1 160px;width:auto"><button class="btn gold" data-act="cert"'+(dn||cd?'':' disabled')+'>製作</button></div></div></div></section>'
 +'<section class="b"><h2>筆記</h2>'+(notes.length?notes.map(function(n){return '<div class="note"><a href="#'+n[0].b.id+'-'+n[0].n+'">'+esc(bT(n[0].b)+n[0].t)+'</a><br><small>'+esc(n[1])+'</small><p>'+esc(n[2])+'</p></div>';}).join('')+'<div class="row" style="margin-top:14px"><button class="btn line" data-act="cpnotes">複製全部筆記</button></div>':'<p>還沒有筆記。每一課、每一章都有兩個問題，寫下的內容會收在這裡。</p>')+'</section>'
 +meMem()+'<section class="b"><h2>畫線與領受</h2>'+(hs.length?hs.map(mkRow).join('')+'<div class="row" style="margin-top:14px"><button class="btn line" data-act="mkall">複製全部畫線與領受</button></div>':'<p>還沒有畫線。讀導讀、原書或貴格會精神時，點一句就會畫線；再點一次可以換顏色、寫領受、做成美圖。</p>')+(window.GXS&&!IN_CLAUDE?'<p style="margin-top:14px"><a class="btn line" href="#works">我的錄音與影片作品</a></p>':'')+'</section>'
 +'<section class="b"><h2>換手機、備份</h2><p>紀錄只存在這台裝置的瀏覽器裡。換裝置時，先複製備份碼，再到新裝置貼上還原。</p><div class="row" style="margin-bottom:12px"><button class="btn line" data-act="bk">複製備份碼</button></div><label class="f" for="rs">貼上備份碼還原</label><input type="text" id="rs" autocomplete="off"><div class="row" style="margin-top:10px"><button class="btn line" data-act="rs">還原</button><button class="btn line" data-act="wipe">清除所有紀錄</button></div></section></div>';}
function cert(){var n=($('#nm').value||'').trim();S.set.name=n;save();var W=1200,H=800,cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d'),k='"LXGW WenKai TC","BiauKai","KaiTi",serif',tot=ORDER.filter(function(i){return S.done[i]&&!CH[i].b.course;}).length,d=new Date(),CB=[Q.books[4]].concat(SHOW);
 function go(){x.fillStyle='#3a2057';x.fillRect(0,0,W,H);x.fillStyle='#f5a81c';x.beginPath();x.moveTo(0,H);[[0,690],[150,650],[260,680],[420,610],[560,660],[700,630],[860,690],[1010,620],[1200,670],[1200,H]].forEach(function(p){x.lineTo(p[0],p[1]);});x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(0,H);[[0,704],[150,664],[260,694],[420,624],[560,674],[700,644],[860,704],[1010,634],[1200,684],[1200,H]].forEach(function(p){x.lineTo(p[0],p[1]);});x.fill();
  var im=[],c=0;function txt(){x.textAlign='center';x.fillStyle='#fff';x.font='700 74px '+k;x.fillText('挹芬結果',W/2,130);x.font='700 60px '+k;x.fillStyle='#ffd36b';x.fillText(n||'主內弟兄姊妹',W/2,262);x.font='400 34px '+k;x.fillStyle='#fff';x.fillText('十二課 '+doneN(Q.books[4])+'／12　　四本書 '+tot+'／'+BOOKN+' 章',W/2,362);CB.forEach(function(b,i){x.font='700 23px '+k;x.fillText(b.t,128+i*236,425);x.font='700 20px '+k;x.fillText(doneN(b)+'／'+b.ch.length,128+i*236,452);});x.fillStyle='#3a2057';x.font='400 28px '+k;x.fillText('「並且分派你們去結果子，叫你們的果子常存」　約翰福音 15:16',W/2,752);x.font='400 24px '+k;x.fillStyle='#5a4a78';x.fillText(d.getFullYear()+' 年 '+(d.getMonth()+1)+' 月 '+d.getDate()+' 日',W/2,790);
   var u=cv.toDataURL('image/png');openDlg('<h2>完讀紀念卡</h2><img src="'+u+'" alt="完讀紀念卡" style="width:100%;margin:12px 0;border-radius:6px"><p class="sm">手機可以長按圖片儲存。</p><button class="btn gold" data-act="dl">下載圖片</button>');P.cert=cv;}
  CB.forEach(function(b,i){var g=new Image(),s=art(b).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="170" height="186" ');g.onload=function(){x.drawImage(g,43+i*236,460);if(++c===CB.length)txt();};g.onerror=function(){if(++c===CB.length)txt();};g.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);});}
 if(document.fonts&&document.fonts.load)document.fonts.load('700 40px "LXGW WenKai TC"','挹芬結果清遠果實永存'+n).then(go,go);else go();}
function dl(){var name='挹芬結果-紀念卡.png';P.cert.toBlob(function(b){function plain(){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);}
 if(window.claude&&window.claude.use)window.claude.use('downloads').then(function(d){if(d)d.save({filename:name,data:b}).then(null,function(){toast('沒有下載，也可以長按圖片儲存');});else toast('請長按圖片儲存');});else plain();});}
/* ---------- 說明、設定、搜尋 ---------- */
function vHelp(){return '<div class="read"><section class="b"><h1>使用說明</h1>'+Q.help.map(function(h){return '<h2 style="margin:24px 0 8px">'+esc(h[0])+'</h2>'+h[1].map(function(p){return '<p>'+esc(p)+'</p>';}).join('');}).join('')+'</section></div>';}
function settings(){var s=S.set;openDlg('<h2 style="margin-bottom:16px">顯示與朗讀</h2><div class="set"><div><b>字級</b>'+segB(s.fs||17,[[17,'標準'],[20,'大'],[23,'特大'],[27,'最大']],'fs')+'</div><div><b>背景</b>'+segB(s.theme||'',[['','跟隨手機'],['light','淺色'],['dark','深色']],'theme')+'</div><div><b>朗讀速度</b>'+segB(rateN(),[[.85,'慢'],[1,'標準'],[1.2,'快']],'rate')+'</div>'+'<div><b>讀完一章</b>'+segB(autoOn()?1:0,[[1,'自動讀下一章'],[0,'停下來']],'auto')+'</div>'+(IN_CLAUDE?'':'<div><b>真人語音</b>'+segB(vox(),VOX,'vox')+'<small>選了就會試聽一句。第一次朗讀需要網路，聽過的段落會存在手機裡。</small></div>')+'<div><b>朗讀背景音樂</b><br><button class="btn line" data-act="bgm">選曲、音量與開關</button></div>'+(SWOK?'<div><b>版本 '+esc(window.YFVER||'')+'</b><br><div class="row"><button class="btn line" data-act="upchk">檢查更新</button><button class="btn line" data-act="upforce">強制更新</button></div><small>有新版本會自動更新。畫面不對時才需要按「強制更新」，進度和筆記都會保留。</small></div>':'')+'<a href="#help" data-act="close">使用說明與版權</a></div>');}
function search(){openDlg('<h2 style="margin-bottom:12px">搜尋</h2><label class="sr" for="sq">搜尋全部內容</label><input type="search" id="sq" placeholder="例如：六合、儉樸、棣慕華"><button class="btn line" style="margin-top:10px" data-act="osearch">搜尋原書全文</button><div id="sr"></div>');setTimeout(function(){var e=$('#sq');if(e)e.focus();},60);}
function doSearch(k){k=k.trim();var o='',n=0;if(!k)return '';ORDER.forEach(function(id){var c=CH[id],all=[c.t,c.lead].concat(c.g.map(function(g){return g[0]+'：'+g[1];}),(c.k||[]).map(function(x){return x[0]+'：'+x[1];}),(c.d||[]).map(function(x){return x[0]+'　'+x[1];}),c.b.t==='x'?[]:[]),hit=all.filter(function(t){return t.indexOf(k)>=0;})[0];if(hit&&n<40){n++;var i=hit.indexOf(k),a=Math.max(0,i-18);o+='<div class="note"><a data-act="close" href="#'+c.b.id+'-'+c.n+'">'+esc(bT(c.b)+chName(c))+'</a><p>'+(a?'…':'')+esc(hit.slice(a,i))+'<mark>'+esc(k)+'</mark>'+esc(hit.slice(i+k.length,i+k.length+34))+'…</p></div>';}});
 Q.people.forEach(function(p){if((p.n+p.e+p.x).toLowerCase().indexOf(k.toLowerCase())>=0&&n<60){n++;o+='<div class="ppl">'+pBtn(p)+'</div>';}});return o||'<p style="margin-top:14px">找不到「'+esc(k)+'」。人名可以只打姓，或改用英文。</p>';}
/* ---------- 路由 ---------- */
var cur='';
function render(){var h=(location.hash||'#home').slice(1),m=h.match(/^([qgltc])-(\d+)$/),mo=h.match(/^([qglt])o(-?\d+)(?:-(\d+))?$/),tab='home',t='',sub;
 if(mo&&(+mo[2]<-OB[mo[1]].o||+mo[2]>=OB[mo[1]].n-OB[mo[1]].o))mo=null;
 if(SP.on&&SP.carry!==h)spk(false);
 if(m&&CH[m[1]+m[2]]){var c=CH[m[1]+m[2]];view.innerHTML=vCh(c);tab=c.b.course?'c':'lib';t=chName(c);spy();}
 else if(sub=subC()){view.innerHTML=/a$/.test(h)?vAs(sub):vMem(sub);tab='c';t=sub.t;recPaint();}
 else if(mo){view.innerHTML=vOrig(mo[1],+mo[2],+mo[3]||+mo[2]);OR.show=OSH===h;tab='lib';t=OR.sec.t+' 原文';fillO();}
 else if(h==='c'){view.innerHTML=vCourse();tab='c';t='十二課';}
 else if(h==='lib'){view.innerHTML=vLib();tab='lib';t='書房';}
 else if(h==='about'){view.innerHTML=vAbout();t='三分鐘認識貴格會';}
 else if(h.length===1&&BKS.indexOf(h)>=0){var b=bkOf(h);view.innerHTML=vBook(b);tab='lib';t=b.t;}
 else if(h==='time'){view.innerHTML=vTime();tab='time';t='大事年表';}
 else if(h==='map'){view.innerHTML=vMap();tab='time';t='地圖';}
 else if(h==='people'){view.innerHTML=vPeople();tab='time';t='人物';}
 else if(h==='practice'){view.innerHTML=vPrac();drawP();tab='time';t='練習';}
 else if(h==='group'){view.innerHTML=vGroup();tab='time';t='小組查考';}
 else if(h==='me'){view.innerHTML=vMe();tab='me';t='我的學習';}
 else if(h==='spirit'){view.innerHTML=vSpirit();t='貴格會精神';}
 else if(h==='works'&&window.GXS){view.innerHTML='<div class="read gxroot gxpage">'+GXS.works()+'<p><a class="btn line" href="#me">回到我的學習</a></p></div>';GXS.after('me/works');tab='me';t='我的作品';}
 else if(h==='help'){view.innerHTML=vHelp();t='使用說明';}
 else {h='home';view.innerHTML=vHome();}
 $$('#tabs a').forEach(function(a){if(a.getAttribute('data-t')===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(window.parent===window)document.title=(t?t+'｜':'')+'挹芬結果';
 if(h!==cur){if(!mo||!/^[qglt]o/.test(cur)||h.charAt(0)!==cur.charAt(0))window.scrollTo(0,0);if(YP[h]!=null&&/^[qglt]o/.test(cur)){window.scrollTo(0,YP[h]);var yy=YP[h];setTimeout(function(){window.scrollTo(0,yy);},60);}delete YP[h];cur=h;}if(h==='spirit'){spJump();if(DAY){DAY=0;setTimeout(function(){var y=$('#sp-day');if(y)window.scrollTo(0,window.pageYOffset+y.getBoundingClientRect().top-76);},60);}}if(!mo)paintM();}
var DAY=0,YP={},OSH='',SPT=0;function spJump(){var e=SPT&&$('#sp-'+(SPT-1));SPT=0;if(e){var f=function(){window.scrollTo(0,window.pageYOffset+e.getBoundingClientRect().top-76);};f();setTimeout(f,80);}}
var io;function spy(){if(io)io.disconnect();if(!window.IntersectionObserver)return;io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.target.id)$$('.steps button').forEach(function(b){b.className=b.getAttribute('data-to')===e.target.id?'on':'';});});},{rootMargin:'-30% 0px -62% 0px'});$$('article section').forEach(function(s){io.observe(s);});}
window.addEventListener('hashchange',function(){if(SP.on&&(location.hash||'#home').slice(1)===cur)return;if(location.hash!=='#practice')P.m='';render();});
/* ---------- 事件 ---------- */
function curCh(){var m=location.hash.match(/^#([qgltc])-(\d+)$/);return m?CH[m[1]+m[2]]:null;}
function keepY(){var y=window.pageYOffset;render();window.scrollTo(0,y);}
var A={
 spgo:function(e,el){SPT=+el.getAttribute('data-i')+1;if(location.hash==='#spirit')spJump();},
 spck:function(e,el){var k=dayK(),l=S.sp[k]||(S.sp[k]=[]),i=+el.getAttribute('data-i'),p=l.indexOf(i);if(p<0)l.push(i);else l.splice(p,1);if(!l.length)delete S.sp[k];save();$('#spday').innerHTML=spToday();var b=$('#spday [data-i="'+i+'"]');if(b)b.focus();},
 spday:function(){DAY=1;},
 spgrp:function(){G.p=Q.plans.length-1;},
 omode:function(e,el){var y=topP();S.set.om=el.getAttribute('data-v');save();if(SP.on)spk(false);OR.p=y;var sh=OR.show,a=OR.p,z=OR.e;view.innerHTML=vOrig(OR.b,y,z);OR.show=sh;fillO();},
 oimg:function(e,el){OR.p=+el.getAttribute('data-p');openDlg('<h2 style="margin-bottom:12px">原書'+pLab(OR.p)+'</h2>'+crop(OR.b,OR.p)+'<p class="sm">點一下可以放大。</p>');imgs();},
 zoom:function(e,el){var w=el.parentNode,b=w.className.indexOf('big')<0;w.className='cropw'+(b?' big':'');if(b)w.scrollLeft=/^#[lt]/.test(location.hash)?0:w.scrollWidth;},
 oretry:function(){$('#ob').innerHTML='<p>正在翻開原書…</p>';fillO();},osearch:oSearch,
 oback:function(e){if(BKF){e.preventDefault();BKF=0;history.back();}},
 close:function(e,el){closeDlg();},
 go:function(e,el){var t=$('#'+el.getAttribute('data-to'));if(t)t.scrollIntoView({behavior:'smooth'});},
 settings:settings,search:search,
 fs:function(e,el){S.set.fs=+el.getAttribute('data-v');save();applySet();settings();},
 theme:function(e,el){S.set.theme=el.getAttribute('data-v');S.set.themeWas=1;save();applySet();settings();},
 auto:function(e,el){S.set.auto=+el.getAttribute('data-v');save();settings();},
 rate:function(e,el){S.set.rate=+el.getAttribute('data-v');save();if(AU)AU.defaultPlaybackRate=AU.playbackRate=rateN();if(CT&&CT.setRate)CT.setRate(rateN());settings();},
 ans:function(e,el){var f=el.closest('.q'),qid=f.getAttribute('data-q'),i=+el.getAttribute('data-i'),k=qid.split('-'),z=CH[k[0]].z[+k[1]];$$('.opt',f).forEach(function(b){b.disabled=true;var j=+b.getAttribute('data-i');if(j===0)b.className+=i===0?' ok':' ok shown';else if(j===i)b.className+=' no';});$('.x',f).innerHTML=expl(z,CH[k[0]].b.id);if(i===0)delete S.wrong[qid];else S.wrong[qid]=1;if(P.m&&$('#prac')){if(i===0)P.ok++;$('#nx').hidden=false;}else S.ans[qid]=i;save();},
 requiz:function(){var c=curCh();c.z.forEach(function(z,k){delete S.ans[c.id+'-'+k];});save();keepY();},
 done:function(){var c=curCh();S.done[c.id]=Date.now();save();$('#fin').innerHTML=finHtml(c,true);var w=c.z.filter(function(z,k){return S.ans[c.id+'-'+k]==null;}).length;if(w)toast('已完成。還有 '+w+' 題測驗可以做做看');},
 undone:function(){var c=curCh();delete S.done[c.id];save();$('#fin').innerHTML=finHtml(c);},
 person:function(e,el){person(el.getAttribute('data-id'));},
 speak:function(){if($('.gate')){toast('請先輸入會友通行碼');return;}spk(!SP.on);},'sp-stop':function(){spk(false);},'sp-prev':function(){jump(-1);},'sp-next':function(){jump(1);},
 'sp-pause':pauseT,bgm:function(){var d=$('dialog[open]');if(d)d.close();BGM321.open();},vox:function(e,el){S.set.vox=el.getAttribute('data-v');save();settings();tryVox();},
 tb:function(e,el){EX.tb=el.getAttribute('data-v');keepY();},pb:function(e,el){EX.pb=el.getAttribute('data-v');keepY();},mp:function(e,el){EX.mi=+el.getAttribute('data-v');EX.pin=null;keepY();},pin:function(e,el){var i=+el.getAttribute('data-i');EX.pin=EX.pin===i?null:i;keepY();if(el.tagName!=='BUTTON'&&EX.pin!=null&&innerWidth<761){var b=$('.plist .on');if(b)b.scrollIntoView({block:'center',behavior:'smooth'});}},
 pbk:function(e,el){P.b=el.getAttribute('data-v');keepY();},play:function(e,el){e.preventDefault();play(el.getAttribute('data-m'));},quit:function(){P.m='';render();window.scrollTo(0,0);},pnext:function(){if(P.m==='order'&&P.i<P.l.length-1)newOrder();P.i++;P.back=false;drawP();window.scrollTo(0,0);},
 who:function(e,el){var id=$('[data-who]').getAttribute('data-who'),me=el.getAttribute('data-id');$$('.opt').forEach(function(b){b.disabled=true;var j=b.getAttribute('data-id');if(j===id)b.className+=me===id?' ok':' ok shown';else if(j===me)b.className+=' no';});if(me===id)P.ok++;$('#nx').hidden=false;},
 flip:function(){P.back=!P.back;drawP();},card:function(e,el){var k=P.l[P.i][0],v=+el.getAttribute('data-v');S.card[k]=v?(S.card[k]||0)+1:0;if(v)P.ok++;save();P.i++;P.back=false;drawP();},
 mv:function(e,el){var i=+el.getAttribute('data-i'),j=i+ +el.getAttribute('data-d'),t=P.o[i];P.o[i]=P.o[j];P.o[j]=t;drawP();var b=$('[data-act=mv][data-i="'+j+'"][data-d="'+el.getAttribute('data-d')+'"]');if(b&&!b.disabled)b.focus();},chk:function(){P.chk=true;drawP();if(P.all)P.ok++;},
 pl:function(e,el){G.p=+el.getAttribute('data-v');keepY();},wk:function(e,el){var i=+el.getAttribute('data-i');copy(wkText(Q.plans[G.p].w[i],i));},
 cert:cert,dl:dl,cpnotes:function(){copy($$('.note').filter(function(n){return $('small',n);}).map(function(n){return $('a',n).textContent+'\n'+$('small',n).textContent+'\n'+$('p',n).textContent;}).join('\n\n'));},
 bk:function(){copy('YF1'+btoa(unescape(encodeURIComponent(JSON.stringify(S)))));},
 rs:function(){var v=$('#rs').value.trim();try{if(v.slice(0,3)!=='YF1')throw 0;var o=JSON.parse(decodeURIComponent(escape(atob(v.slice(3)))));if(typeof o!=='object'||!o)throw 0;S=fix(o);oldHl();save();applySet();render();toast('已還原');}catch(e){toast('備份碼不完整，請重新複製整段（開頭是 YF1）');}},
 wipe:function(){openDlg('<h2>清除所有紀錄？</h2><p style="margin:12px 0">進度、作答、筆記和畫線都會刪掉，無法復原。建議先複製備份碼。</p><button class="btn" data-act="wipe2" style="background:#a5243d">清除</button>');},
 wipe2:function(){var set=S.set;recDb('readwrite',function(s){s.clear();}).then(null,function(){});REC.urls={};S={done:{},ans:{},wrong:{},notes:{},hl:{},mk:{},card:{},sp:{},last:'',set:set};save();closeDlg();render();toast('已清除');}
};
/* ---------- 記在心裡、自我評量（十二課） ----------
   做法照腓立比書講義的試作版：每課一頁記憶練習、一頁自評；首頁「今日複習」隔 1、3、7、21、60 天回想。
   資料只在這台裝置：S.mem（卡片）、S.as（自評），錄音在 IndexedDB。 */
var MIV=[1,3,7,21,60],MMAX=12,MQ=[],MI2=0,MST={ok:0,all:0},MAG={},LS=Q.books[4].ch,RECMAX=180,ASMIN=20,REC={on:false,k:'',n:0,urls:{}},RL={see:'我的看見',rec:'我的領受',act:'我的行動'};
function mR(){var r=S.mem||(S.mem={});r.cards=r.cards||{};r.ch=r.ch||{};r.streak=r.streak||{d:'',n:0};return r;}
function mC(n){var r=mR();return r.ch[n]||(r.ch[n]={rec:'',when:'',act:'',on:false});}
function p2(x){return ('0'+x).slice(-2);}
function mDay(o){var d=new Date();d.setDate(d.getDate()+(o||0));return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function mDiff(a,b){function u(s){s=s.split('-');return Date.UTC(+s[0],s[1]-1,+s[2]);}return Math.round((u(a)-u(b))/864e5);}
function when(d){return d<=1?'明天':d+' 天後';}
function vsH(c){return esc(c.v[1])+'<span class="mref">'+esc(c.v[0])+'</span>';}
function gap(w){return '<span class="mgap">'+new Array(Math.min(6,Math.max(2,w.length))+1).join('＿')+'</span>';}
function czH(c,open){var t=esc(c.v[1]),i=c.v[0].lastIndexOf(' ');c.m.cz.forEach(function(w){t=t.replace(w,open?'<b class="mhit">'+w+'</b>':gap(w));});return t+'<span class="mref">'+esc(c.v[0].slice(0,i))+' '+(open?'<b class="mhit">'+esc(c.v[0].slice(i+1))+'</b>':'<span class="mgap">＿:＿</span>')+'</span>';}
function kH(c,x){return '<b class="mkey">'+x[0]+'</b>　'+esc(x[1])+'<small>（'+esc(c.g[x[2]][0])+'）</small>';}
function qv(c){return '「'+c.v[1].replace(/「/g,'『').replace(/」/g,'』')+'」';}
function mIds(n){return ['v','r','k','w','q0','q1','q2'].map(function(x){return n+'.'+x;});}
function mCard(id){var p=id.split('.'),c=LS[p[0]-1],k=p[1],L;if(!c)return null;L='第'+cn(c.n)+'課「'+c.t+'」';
 if(k==='v')return {c:c,tag:'金句',q:L+'的金句怎麼說？連出處一起背出來。',hint:czH(c,false),a:'<p class="mverse">'+vsH(c)+'</p>'};
 if(k==='r')return {c:c,tag:'出處',q:qv(c)+'這句話在聖經哪一卷、第幾章第幾節？',a:'<p class="mverse">'+esc(c.v[0])+'</p>'};
 if(k==='k')return {c:c,tag:'三字訣',q:L+'的三個字是哪三個？各代表什麼？',a:c.m.k.map(function(x){return '<p>'+kH(c,x)+'</p>';}).join('')};
 if(k==='w')return {c:c,tag:'經文回想',q:c.m.ask,a:'<p class="mverse">'+vsH(c)+'</p>'};
 var z=c.z[+k.slice(1)];return z?{c:c,mc:1,tag:'回想題',q:z[0],o:z[1],a:'<p>'+esc(z[2])+'</p>'}:null;}
function mDue(){var t=mDay(),c=mR().cards;return Object.keys(c).filter(function(i){return c[i].due<=t&&mCard(i);});}
function mNext(){var c=mR().cards,d='';Object.keys(c).forEach(function(i){if(!d||c[i].due<d)d=c[i].due;});return d;}
function mSk(){var s=mR().streak;return s.n&&s.d&&mDiff(mDay(),s.d)<=1?s.n:0;}
function mGrade(id,g){var c=mR().cards[id];if(!c)return;c.n=(c.n||0)+1;if(g===2){c.due=mDay(MIV[Math.min(c.lv,4)]);c.lv=Math.min(c.lv+1,5);}else{if(!g)c.lv=0;c.due=mDay(1);}save();}
function mBox(q,a){return '<div class="mq"><p><b>'+q+'</b></p><button class="btn line" data-act="mshow">想好了，看答案</button><div class="mans mtap" data-act="mhide" hidden>'+a+'</div></div>';}
function subTop(c,sub,on){var s='c-'+c.n;return '<div class="chtop"><div class="read"><a href="#'+s+'">第'+cn(c.n)+'課　'+esc(c.t)+'</a><h1 style="margin-top:6px">'+sub+'</h1></div>'+RIDGE+'</div><nav class="steps"><div class="read"><a href="#'+s+'">課文</a><a href="#'+s+'m"'+(on==='m'?' class="on" aria-current="page"':'')+'>記憶</a><a href="#'+s+'a"'+(on==='a'?' class="on" aria-current="page"':'')+'>自評</a></div></nav>';}
function vMem(c){var n=c.n,st=mC(n),m=c.m;
 return subTop(c,'記在心裡','m')+'<article class="read mem"><p class="mlead">讀過容易忘。花三分鐘，把這一課存在心裡。</p>'
 +'<section><h2>一句帶走</h2><p class="mverse mtap" data-act="mhide">'+vsH(c)+'</p><p class="sm">點一下，金句和出處一起遮住，試著背出來；再點一下恢復。</p><p>遮住幾個字和章節，先在心裡補上，再看答案：</p><p class="mverse mtap" id="mcz" data-act="mcz" data-o="0">'+czH(c,false)+'</p><div class="row"><button class="btn line" id="mczb" data-act="mcz">看答案</button><button class="btn line" data-act="msay">聽金句</button></div></section>'
 +'<section><h2>三字訣</h2><p class="mkeys">'+m.k.map(function(x){return x[0];}).join('、')+'</p><p>先想每個字代表什麼，再點開。</p>'+m.k.map(function(x){return '<div class="mq"><button class="btn line" data-act="mshow">「'+x[0]+'」是什麼？</button><div class="mans mtap" data-act="mhide" hidden>'+kH(c,x)+'</div></div>';}).join('')+'</section>'
 +'<section><h2>一幅畫面</h2><p class="mpic">'+esc(m.pic)+'</p><p class="sm">閉上眼睛，把這幅畫面在心裡看一遍。</p></section>'
 +'<section><h2>闔上回想</h2><p>不翻課文，先說出來，再看答案。想不起來也沒關係。看過答案，點一下可以再遮住。</p>'+mBox('1　'+esc(m.ask),vsH(c))+mBox('2　用自己的話說：這一課最重要的一件事是什麼？',esc(c.one))+mBox('3　這一課要我這週做什麼？',esc(c.act))+'</section>'
 +'<section><h2>對我說話</h2><label class="f" for="mrec">這一課，神對我說了什麼？寫一句就好。</label><textarea id="mrec" data-mf="rec" placeholder="這一課，我最大的領受是……">'+esc(st.rec)+'</textarea></section>'
 +'<section><h2>今天就做</h2><p>講好時間和地方，就容易做到。</p><label class="f" for="mwhen">今天</label><input type="text" id="mwhen" data-mf="when" placeholder="例如：晚飯後、開會前" value="'+esc(st.when)+'"><label class="f" for="mact" style="margin-top:12px">的時候，我要</label><input type="text" id="mact" data-mf="act" placeholder="例如：向太太說一句感謝" value="'+esc(st.act)+'"></section>'
 +'<section><h2>講給一個人</h2><p>把金句、三個字和你的領受，傳給一位朋友或你的小組。講過一次，自己記得最牢。</p><button class="btn line" data-act="mshare">分享這一課</button></section>'
 +'<section class="mgo"><h2>隔幾天再想一次</h2><div id="mon">'+monH(n)+'</div><p class="sm" style="margin-top:12px">今晚睡前三十秒，把金句在心裡過一遍。</p></section>'
 +'<div class="row" style="margin:6px 0 22px"><a class="btn" href="#c-'+n+'a">做這一課的自評</a><a class="btn line" href="#c-'+n+'">回到課文</a></div>'
 +'<details class="term"><summary>為什麼這樣記得住？七個要訣</summary>'+Q.memTips.map(function(t){return '<p><b>'+t[0]+'</b><br>'+t[1]+'</p>';}).join('')+'<p>方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details></article>';}
function monH(n){return mC(n).on?'<p>這一課已加入複習。到期的卡片會出現在首頁的「今日複習」。</p><a class="btn line" href="#home">回首頁</a>':'<p>加入以後，明天、第 3 天、第 7 天、第 21 天和兩個月後，各回想一次，每次約三分鐘。</p><button class="btn gold" data-act="mon">加入每日複習</button>';}
function mShareT(c){var st=mC(c.n),t='【貴格會十二課　第'+cn(c.n)+'課　'+c.t+'】\n'+qv(c)+'（'+c.v[0]+'）\n三個字：'+c.m.k.map(function(x){return x[0]+'—'+x[1];}).join('；')+'\n';if(st.rec.trim())t+='我的領受：'+st.rec.trim()+'\n';if(st.when.trim()||st.act.trim())t+='今天就做：'+(st.when.trim()||'＿＿')+'的時候，我要'+(st.act.trim()||'＿＿')+'。\n';return t+location.href.split('#')[0]+'#c-'+c.n;}
function send(t,ok){if(navigator.share&&!IN_CLAUDE){navigator.share({text:t}).then(ok||function(){},function(e){if(!e||e.name!=='AbortError'){copy(t);if(ok)ok();}});}else{copy(t);if(ok)ok();}}
function mTeaser(c){return '<section class="mtease"><h2>先別走，記在心裡</h2><p class="mverse mtap" data-act="mhide">'+vsH(c)+'</p><p class="sm">點金句可以遮住，背背看。</p><p>這一課的三個字：<b class="mkey">'+c.m.k.map(function(x){return x[0];}).join('、')+'</b></p><div class="row"><a class="btn" href="#c-'+c.n+'m">做記憶練習</a><a class="btn line" href="#c-'+c.n+'a">做自評</a></div></section>';}
function mHome(){var r=mR(),tot=Object.keys(r.cards).length,due=mDue().length,sk=mSk(),nx=mNext(),s=sk?'已連續 '+sk+' 天。':'';
 if(!tot){if(!doneN(Q.books[4]))return '';var c=LS.filter(function(x){return S.done[x.id];}).pop();return '<section class="b mhome"><h2>今日複習</h2><p>讀過容易忘。做一次記憶練習，再加入複習，真理就一步步存在心裡。</p><a class="btn line" href="#c-'+c.n+'m">第'+cn(c.n)+'課的記憶練習</a></section>';}
 return '<section class="b mhome"><h2>今日複習</h2>'+(due?'<p>今天有 '+Math.min(due,MMAX)+' 張卡片到期，約三分鐘。'+s+'</p><button class="btn" data-act="mopen">開始複習</button>':'<p style="margin:0">'+(r.streak.d===mDay()?'今天的複習做完了。':'今天沒有到期的卡片。')+s+(nx?'下一次：'+when(mDiff(nx,mDay()))+'。':'')+'</p>')+'</section>';}
/* 複習畫面 */
function mOpen(){var q=shuffle(mDue());if(!q.length){toast('今天沒有到期的卡片');return;}if(SP.on)spk(false);MQ=q.slice(0,MMAX);MI2=0;MST={ok:0,all:0};MAG={};var o=$('#mov');if(!o){o=document.createElement('div');o.id='mov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','今日複習');document.body.appendChild(o);}document.documentElement.style.overflow='hidden';mDraw();o.tabIndex=-1;o.focus();}
function mClose(){var o=$('#mov');if(o)o.parentNode.removeChild(o);document.documentElement.style.overflow='';render();}
function mTop(t){return '<div class="mtop"><b>'+t+'</b><button class="btn line" data-act="mclose">關閉</button></div>';}
function mDraw(){var o=$('#mov');if(!o)return;if(MI2>=MQ.length){mFin();return;}var c=mCard(MQ[MI2]),h=mTop('今日複習　'+(MI2+1)+'／'+MQ.length)+'<div class="read mem"><p class="sm" style="margin:18px 0 4px">第'+cn(c.c.n)+'課　'+c.tag+'</p><p class="mques">'+esc(c.q)+'</p>';
 if(c.mc)h+=shuffle([0,1,2,3]).map(function(j){return '<button class="opt" data-act="mpick" data-i="'+j+'">'+esc(c.o[j])+'</button>';}).join('')+'<div id="mra"></div>';
 else h+=(c.hint?'<p class="mverse">'+c.hint+'</p>':'')+'<p>先在心裡或開口回答，再看答案。</p><button class="btn mwide" data-act="mrev">看答案</button><div id="mra" hidden>'+c.a+'<p><b>你記得多少？</b></p><div class="mgr"><button class="btn line" data-act="mans" data-g="0">忘了</button><button class="btn line" data-act="mans" data-g="1">模糊</button><button class="btn" data-act="mans" data-g="2">記得</button></div></div>';
 o.innerHTML=h+'</div>';o.scrollTop=0;}
function mFin(){var r=mR(),t=mDay();if(r.streak.d!==t){r.streak.n=r.streak.d&&mDiff(t,r.streak.d)===1?r.streak.n+1:1;r.streak.d=t;save();}var nx=mNext(),l=mDue().length;$('#mov').innerHTML=mTop('今日複習')+'<div class="read mem"><p class="mques" style="margin-top:40px">今天的複習做完了</p><p>'+MST.all+' 張裡記得 '+MST.ok+' 張。'+(r.streak.n>1?'已連續 '+r.streak.n+' 天。':'')+(l?'還有 '+l+' 張到期，可以明天再做。':nx?'下一次：'+when(mDiff(nx,t))+'。':'')+'</p><p class="mverse" style="margin:26px 0">我將你的話藏在心裡，免得我得罪你。<span class="mref">詩篇 119:11</span></p><button class="btn mwide" data-act="mclose">完成</button></div>';}
/* 自評：四題測驗、三段作業（可錄音）、分享 */
function asR(){var r=S.as||(S.as={});r.meta=r.meta||{cls:'',name:S.set.name||''};r.ch=r.ch||{};return r;}
function asT(n){var r=asR();return r.ch[n]||(r.ch[n]={ans:{},quiz:null,hw:{},rec:{},done:''});}
function asQ(c){var o=[c.v[0]];[3,5,8,1,2].forEach(function(d){var v=LS[(c.n-1+d)%12].v[0];if(o.length<4&&o.indexOf(v)<0)o.push(v);});return c.m.s.concat([[qv(c)+'出自哪裡？',o,-1]]);}
function asLen(t){return String(t||'').replace(/\s/g,'').length;}
function dur(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+p2(s%60);}
function asHint(c,k){return k==='see'?'讀完「'+c.t+'」，我看見什麼，是以前沒有注意到的？':k==='rec'?'這一課，神對我說了什麼？':'接下來七天，我要做哪一件事？可以參考：'+c.act;}
function asOK(st,k){return asLen(st.hw[k])>=ASMIN||!!st.rec[k];}
function asCnt(st,k){var n=asLen(st.hw[k]),r=st.rec[k];return r?'已錄音 '+dur(r.dur):n+'／'+ASMIN+' 字'+(n>=ASMIN?'，可以了':'');}
function vAs(c){return subTop(c,'自我評量','a')+'<article class="read mem" id="as" data-n="'+c.n+'">'+asIn(c)+'</article>';}
function asIn(c){var n=c.n,st=asT(n),m=asR().meta,q=asQ(c),dn=!!st.quiz,mc=mC(n),rd=dn&&st.done,nr=Object.keys(st.rec).length;
 if(!st.done){if(!st.hw.rec&&mc.rec.trim())st.hw.rec=mc.rec.trim();if(!st.hw.act&&mc.act.trim())st.hw.act=(mc.when.trim()?mc.when.trim()+'的時候，':'')+'我要'+mc.act.trim();}
 return '<p class="mlead">評量是一面鏡子，不是一把尺。焦點在耶穌，不在分數。紀錄只在你的手機裡，按「分享」才會送出。</p>'
 +'<section><h2>測驗'+(dn?'　'+st.quiz.score+'／'+q.length:'')+'</h2><p>'+(dn?'綠色是正確答案。':'先不翻課文，四題都選好再交卷。')+'</p>'+q.map(function(z,i){return '<fieldset class="q"><legend>'+(i+1)+'　'+esc(z[0])+'</legend>'+shuffle([0,1,2,3],hash('as'+n+'-'+i)).map(function(j){var s=st.ans[i]===j,k='opt';if(dn){if(j===0)k+=s?' ok':' ok shown';else if(s)k+=' no';}else if(s)k+=' sel';return '<button class="'+k+'" data-act="aspick" data-q="'+i+'" data-i="'+j+'"'+(dn?' disabled':' aria-pressed="'+s+'"')+'>'+esc(z[1][j])+'</button>';}).join('')+(dn?'<p class="exp">'+(z[2]<0?esc(c.v[0])+'（和合本）':'請看課文「'+esc(c.g[z[2]][0])+'」。')+'</p>':'')+'</fieldset>';}).join('')+(dn?'<button class="btn line" data-act="asretry">重做測驗</button>':'<button class="btn" data-act="asquiz">交卷</button>')+'</section>'
 +'<section><h2>看見、領受、行動</h2><p>重在真實，不在漂亮。每段寫滿 '+ASMIN+' 字，或用說的錄一段音，都可以。</p>'+['see','rec','act'].map(function(k){return '<div class="fld"><label class="f" for="as-'+k+'">'+RL[k]+'<small id="ac-'+k+'" style="font-weight:400">　'+asCnt(st,k)+'</small></label><p class="sm" style="margin:0 0 6px">'+esc(asHint(c,k))+'</p><textarea id="as-'+k+'" data-as="'+k+'"'+(st.done?' readonly':'')+'>'+esc(st.hw[k]||'')+'</textarea>'+recRow(n,st,k)+'</div>';}).join('')+(st.done?'<p>作業已完成（'+esc(st.done)+'）。</p><button class="btn line" data-act="asopen">修改作業</button>':'<button class="btn" data-act="ashw">完成作業</button>')+'</section>'
 +'<section><h2>分享給小組</h2><p>可以傳給小組，或帶領你的人。會帶出測驗分數和三段作業，也請為彼此禱告。</p><div class="asm"><div><label class="f" for="as-cls">教會或小組</label><input type="text" id="as-cls" data-am="cls" value="'+esc(m.cls)+'"></div><div><label class="f" for="as-name">姓名</label><input type="text" id="as-name" data-am="name" value="'+esc(m.name)+'"></div></div><div class="row" style="margin-top:14px"><button class="btn" data-act="asshare"'+(rd?'':' disabled')+'>分享自評</button>'+(nr?'<button class="btn line" data-act="asrec"'+(rd?'':' disabled')+'>分享錄音（'+nr+' 段）</button>':'')+'</div>'+(rd?(nr?'<p class="sm" style="margin-top:8px">錄音要另外傳一次：先分享自評，再分享錄音。</p>':''):'<p class="sm" style="margin-top:8px">先交卷並完成作業，就可以分享。</p>')+'</section>'
 +'<nav class="pn"><a href="#c-'+n+'m"><small>這一課</small><br>記在心裡</a>'+(LS[n]?'<a href="#c-'+(n+1)+'" style="text-align:right"><small>下一課</small><br>'+esc(LS[n].t)+'</a>':'')+'</nav>';}
function asC(){return LS[$('#as').getAttribute('data-n')-1];}
function asDraw(){var a=$('#as');if(!a)return;var y=window.pageYOffset;a.innerHTML=asIn(asC());recPaint();window.scrollTo(0,y);}
function asRep(c){var st=asT(c.n),m=asR().meta,L=['【貴格會十二課　第'+cn(c.n)+'課　'+c.t+'｜自我評量】'];if(m.cls.trim()||m.name.trim())L.push([m.cls.trim(),m.name.trim()].filter(Boolean).join('　'));L.push('測驗：'+st.quiz.score+'／4','');['see','rec','act'].forEach(function(k){var t=(st.hw[k]||'').trim(),r=st.rec[k];L.push(RL[k]+'：\n'+t+(r?(t?'\n':'')+'（用錄音回答，'+dur(r.dur)+'；音檔另外傳）':''));});return L.join('\n');}
/* 錄音 */
function recDb(m,f){return new Promise(function(ok,no){try{var r=indexedDB.open('yf-assess-rec',1);r.onupgradeneeded=function(){r.result.createObjectStore('rec');};r.onerror=function(){no(r.error);};r.onsuccess=function(){var tx=r.result.transaction('rec',m),q=f(tx.objectStore('rec'));tx.oncomplete=function(){ok(q&&q.result);r.result.close();};tx.onerror=tx.onabort=function(){no(tx.error);r.result.close();};};}catch(e){no(e);}});}
function recRow(n,st,k){var r=st.rec[k];if(REC.on&&REC.k===k&&REC.n===n)return '<div class="recb on"><i></i><b>錄音中</b><span id="rect">0:00</span><button class="btn" data-act="recstop">停止</button></div>';
 if(r)return '<div class="recb"><audio controls preload="metadata" data-rs="'+n+'.'+k+'"></audio>'+(st.done?'':'<button class="btn line" data-act="rec" data-k="'+k+'">重錄</button><button class="btn line" data-act="recdel" data-k="'+k+'">刪除</button>')+'</div>';
 return st.done?'':'<div class="recb"><button class="btn line" data-act="rec" data-k="'+k+'">用說的（錄音）</button><small>最長 3 分鐘</small></div>';}
function recPaint(){$$('#as audio[data-rs]').forEach(function(a){var k=a.getAttribute('data-rs');if(REC.urls[k]){a.src=REC.urls[k];return;}recDb('readonly',function(s){return s.get(k);}).then(function(v){if(v&&v.blob){REC.urls[k]=URL.createObjectURL(v.blob);a.src=REC.urls[k];}else a.outerHTML='<small>這台裝置找不到音檔，請重錄。</small>';},function(){});});}
function recMime(){var u=navigator.userAgent,ap=/iPad|iPhone|iPod/.test(u)||(/Safari/.test(u)&&!/Chrome|Chromium|Android|Edg/.test(u)),l=ap?['audio/mp4','audio/webm;codecs=opus','audio/webm']:['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'];return l.filter(function(m){try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}})[0]||'';}
function recGo(k){if(REC.on||REC.w){toast('已經在錄音了');return;}if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){toast('這個瀏覽器不能錄音，請用 Safari 或 Chrome 開啟');return;}if(SP.on)spk(false);var n=asC().n;REC.w=1;
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){REC.w=0;if(!$('#as')||asC().n!==n){s.getTracks().forEach(function(t){t.stop();});return;}var m=recMime(),mr;try{mr=m?new MediaRecorder(s,{mimeType:m}):new MediaRecorder(s);}catch(e){s.getTracks().forEach(function(t){t.stop();});toast('這支手機不能錄音');return;}
  REC.on=true;REC.k=k;REC.n=n;REC.mr=mr;REC.s=s;REC.c=[];REC.t0=Date.now();mr.ondataavailable=function(e){if(e.data&&e.data.size)REC.c.push(e.data);};mr.onstop=recEnd;mr.start(1000);asDraw();
  REC.t=setInterval(function(){var x=(Date.now()-REC.t0)/1000,e=$('#rect');if(e)e.textContent=dur(x)+'／'+dur(RECMAX);if(x>=RECMAX)recStop();},400);},function(){REC.w=0;toast('沒有麥克風權限，請到手機設定允許麥克風');});}
function recStop(){if(REC.on&&REC.mr)try{if(REC.mr.state!=='inactive')REC.mr.stop();}catch(e){recEnd();}}
function recEnd(){if(!REC.on)return;clearInterval(REC.t);var d=(Date.now()-REC.t0)/1000,k=REC.k,n=REC.n,ty=REC.mr.mimeType||'audio/mp4',b=new Blob(REC.c,{type:ty}),key=n+'.'+k;REC.on=false;REC.s.getTracks().forEach(function(t){t.stop();});REC.mr=null;REC.c=[];
 if(d<1||!b.size){toast('錄音太短，請再錄一次');asDraw();return;}
 recDb('readwrite',function(s){return s.put({blob:b,type:ty},key);}).then(function(){if(REC.urls[key])URL.revokeObjectURL(REC.urls[key]);delete REC.urls[key];asT(n).rec[k]={dur:Math.round(d),at:mDay(),type:ty};save();asDraw();toast('已錄好，可以聽一遍');},function(){toast('手機空間不足，錄音沒有存下來');asDraw();});}
function recShare(){var c=asC(),st=asT(c.n),nm=asR().meta.name.trim(),ks=Object.keys(st.rec);Promise.all(ks.map(function(k){return recDb('readonly',function(s){return s.get(c.n+'.'+k);});})).then(function(vs){var fs=[];vs.forEach(function(v,i){if(!v||!v.blob)return;var e=/mp4|aac|m4a/.test(v.type)?'m4a':/ogg/.test(v.type)?'ogg':'webm';fs.push(new File([v.blob],('貴格會十二課第'+cn(c.n)+'課_'+RL[ks[i]]+(nm?'_'+nm:'')).replace(/[\\\/:*?"<>|\s]+/g,'')+'.'+e,{type:v.type.split(';')[0]}));});if(!fs.length){toast('找不到錄音，請重錄');return;}
 function dn(){fs.forEach(function(f){var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();document.body.removeChild(a);});toast('已下載錄音檔，請傳到小組');}
 if(navigator.canShare&&navigator.canShare({files:fs}))navigator.share({files:fs}).then(function(){},function(e){if(!e||e.name!=='AbortError')dn();});else dn();},function(){toast('讀不到錄音，請重錄');});}
function subC(){var m=location.hash.match(/^#c-(\d+)[ma]$/);return m?LS[m[1]-1]:null;}
var MA={
 mshow:function(e,el){el.nextElementSibling.hidden=false;el.hidden=true;},
 mhide:function(e,el){el.classList.toggle('hid');},
 mcz:function(){var c=subC(),x=$('#mcz'),b=$('#mczb');if(x.getAttribute('data-o')==='1'){x.setAttribute('data-o','2');x.classList.add('hid');b.textContent='看答案';}else{x.setAttribute('data-o','1');x.classList.remove('hid');x.innerHTML=czH(c,true);b.textContent='再全部遮起來';}},
 msay:function(){var c=subC();say1(c.v[1]+'。'+c.v[0]);},
 mshare:function(){send(mShareT(subC()));},
 mon:function(){var n=subC().n,r=mR();mC(n).on=true;mIds(n).forEach(function(i){if(!r.cards[i])r.cards[i]={lv:0,due:mDay(1),n:0};});save();$('#mon').innerHTML=monH(n);toast('已加入複習，明天開始');},
 mopen:mOpen,mclose:mClose,mrev:function(e,el){$('#mra').hidden=false;el.hidden=true;},
 mpick:function(e,el){var j=+el.getAttribute('data-i'),c=mCard(MQ[MI2]);$$('#mov .opt').forEach(function(b){var k=+b.getAttribute('data-i');b.disabled=true;if(!k)b.className+=j?' ok shown':' ok';else if(k===j)b.className+=' no';});$('#mra').innerHTML=c.a+'<button class="btn mwide" data-act="mans" data-g="'+(j?0:2)+'">下一張</button>';},
 mans:function(e,el){var g=+el.getAttribute('data-g'),id=MQ[MI2];if(!MAG[id]){MAG[id]=1;mGrade(id,g);MST.all++;if(g===2)MST.ok++;if(!g)MQ.push(id);}MI2++;mDraw();},
 aspick:function(e,el){var st=asT(asC().n);st.ans[el.getAttribute('data-q')]=+el.getAttribute('data-i');save();$$('.opt',el.parentNode).forEach(function(b){var s=b===el;b.className='opt'+(s?' sel':'');b.setAttribute('aria-pressed',s);});},
 asquiz:function(){var st=asT(asC().n),i,s=0;for(i=0;i<4;i++){if(st.ans[i]==null){toast('還有題目沒有作答');return;}if(st.ans[i]===0)s++;}st.quiz={score:s,at:mDay()};save();asDraw();toast('已交卷：'+s+'／4');},
 asretry:function(){var st=asT(asC().n);st.ans={};st.quiz=null;save();asDraw();$('#as section').scrollIntoView();},
 ashw:function(){var st=asT(asC().n);if(REC.on){toast('請先按「停止」結束錄音');return;}if(['see','rec','act'].some(function(k){return !asOK(st,k);})){toast('每段請寫滿 '+ASMIN+' 字，或錄一段音。草稿已經存好');return;}st.done=mDay();save();asDraw();toast('作業已完成，感謝主');},
 asopen:function(){asT(asC().n).done='';save();asDraw();},
 asshare:function(){send(asRep(asC()));},asrec:recShare,
 rec:function(e,el){recGo(el.getAttribute('data-k'));},recstop:recStop,
 recdel:function(e,el){if(!el.__s){el.__s=1;el.textContent='再按一次刪除';setTimeout(function(){el.__s=0;el.textContent='刪除';},3000);return;}var n=asC().n,k=el.getAttribute('data-k'),key=n+'.'+k;recDb('readwrite',function(s){s['delete'](key);}).then(null,function(){});delete asT(n).rec[k];if(REC.urls[key])URL.revokeObjectURL(REC.urls[key]);delete REC.urls[key];save();asDraw();}
};
document.addEventListener('input',function(e){var t=e.target,k;if((k=t.getAttribute('data-mf'))){mC(subC().n)[k]=t.value;save();}else if((k=t.getAttribute('data-as'))){var st=asT(asC().n);st.hw[k]=t.value;save();$('#ac-'+k).textContent='　'+asCnt(st,k);}else if((k=t.getAttribute('data-am'))){asR().meta[k]=t.value;save();}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#mov'))mClose();});
function say1(t){var n=++TRY,a=aud();if(SP.on)spk(false);function nat(){if(n!==TRY||!syn)return;try{syn.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';u.rate=rateN();syn.speak(u);}catch(e){}}if(IN_CLAUDE){nat();return;}a.loop=false;a.src=SILENT;var q=a.play();if(q&&q.then)q.then(null,function(){});getAudio({els:[{textContent:t}]}).then(function(u){if(n!==TRY||SP.on)return;a.loop=false;a.src=u;a.playbackRate=rateN();return a.play();}).then(null,nat);}
function meMem(){var r=S.mem&&S.mem.ch||{},q=S.as&&S.as.ch||{},l=LS.map(function(c){var m=r[c.n]||{},a=q[c.n]||{},x=[];if(m.on)x.push('已加入複習');if(a.quiz)x.push('自評 '+a.quiz.score+'／4');if(a.done)x.push('作業完成');return x.length||m.rec?'<div class="note"><a href="#c-'+c.n+(m.on||m.rec?'m':'a')+'">'+esc(chName(c))+'</a><br><small>'+(x.join('，')||'寫了領受')+'</small>'+(m.rec?'<p>'+esc(m.rec)+'</p>':'')+'</div>':'';}).join('');return '<section class="b"><h2>記憶與自評</h2>'+(l||'<p>還沒有紀錄。每一課都有「記憶」和「自評」，做過的會收在這裡。</p>')+'</section>';}
window.addEventListener('hashchange',function(){var o=$('#mov');if(o){o.parentNode.removeChild(o);document.documentElement.style.overflow='';}if(REC.on&&location.hash!=='#c-'+REC.n+'a')recStop();});
Object.keys(MA).forEach(function(k){A[k]=MA[k];});
var BKF=0;
function topP(){var r=OR.p;$$('[id^=op]').some(function(x){if(x.getBoundingClientRect().top>innerHeight*.5)return true;r=+x.id.slice(2);return false;});return r;}
document.addEventListener('change',function(e){if(e.target.id==='ogo'){var v=Math.round(+e.target.value),m=OB[OR.b].n-OB[OR.b].o-1;if(!v||v<1||v>m){toast('請輸入 1 到 '+m+' 之間的頁碼');return;}var to='#'+OR.b+'o'+v;if(location.hash===to)toP(v);else location.hash=to;}});
document.addEventListener('click',function(e){var sa=e.target.closest&&e.target.closest('a[href*="o"]'),sm=sa&&sa.getAttribute('href').match(/^#([qglt]o-?\d+(-\d+)?)$/);if(sm){var fr=(location.hash||'#home').slice(1);if(!/^[qglt]o/.test(fr)){YP[fr]=window.pageYOffset;BKF=1;}else BKF=0;OSH=sa.className==='src'?sm[1]:'';}var el=e.target.closest?e.target.closest('[data-act]'):null;if(el){var f=A[el.getAttribute('data-act')];if(f)f(e,el);return;}var u=e.target.closest&&e.target.closest('#view .para [data-s]');if(u&&!String(window.getSelection?getSelection():''))tapM(u);});
document.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var t=e.target;if(t.hasAttribute&&t.hasAttribute('data-kb')){e.preventDefault();tapM($('[data-mk]',t)||$('[data-s]',t));}else if(t.getAttribute&&t.getAttribute('data-act')==='pin'&&t.tagName!=='BUTTON'){e.preventDefault();A.pin(e,t);}});
document.addEventListener('input',function(e){var t=e.target,n=t.getAttribute('data-note');if(n){S.notes[n]=t.value;save();}else if(t.id==='mkn'){if(S.mk[MK]){S.mk[MK].n=t.value;save();}}else if(t.id==='pq'){EX.pq=t.value;$('#ppl').innerHTML=pList();}else if(t.id==='sq')$('#sr').innerHTML=doSearch(t.value);else if(t.id==='nm'){S.set.name=t.value;save();}});
/* ---------- 畫線、領受、美圖 ----------
   一次畫一句。S.mk['頁-段.句']={c:色,sp:幾句,n:領受,t:文字,f:第一句,ref:出處,h:網址,ts:時間}。
   上色只用 data-mk 屬性，不碰朗讀用的 class。內文若改版、句子換了位置，就用第一句的文字找回來。 */
var MCOL=[['gold','金'],['green','綠'],['blue','藍'],['pink','粉紅'],['purple','紫'],['maroon','酒紅'],['brown','咖啡'],['charcoal','灰']],MK='',MU=[],MI=[],MJ='',VB='<button class="vcard" data-act="vcard">做成美圖</button>';
function mPg(){var c=curCh();return c?c.id:$('#ob')&&OR?OR.b+'o'+OR.sec.a:$('.abt')?'ab':$('.spx')?'sp':'';}
function oldHl(){Object.keys(S.hl).forEach(function(k){var a=k.split('-'),c=CH[a[0]],g=c&&c.g[+a[1]],l;if(g&&!S.mk[k+'.0']){l=oSent(g[1]);S.mk[k+'.0']={c:'gold',sp:l.length,n:'',t:g[1],f:l[0],ref:'《'+c.b.t+'》第'+cn(c.n)+'章導讀',h:c.b.id+'-'+c.n,ts:Date.now()};}});S.hl={};}
function paintM(){var pg=mPg(),n={},was=$$('.para .mkn',view);was.forEach(function(x){x.parentNode.removeChild(x);});MU=[];MI=[];if(!pg)return;
 $$('.para [data-s]',view).forEach(function(e){var s=e.getAttribute('data-s');n[s]=n[s]||0;MU.push({e:e,k:pg+'-'+s+'.'+n[s]++});e.removeAttribute('data-mk');});
 Object.keys(S.mk).filter(function(k){return k.indexOf(pg+'-')===0;}).sort(function(a,b){return S.mk[a].ts-S.mk[b].ts;}).forEach(function(k){var m=S.mk[k],i,at=-1,d,p,b;
  for(i=0;i<MU.length;i++)if(MU[i].k===k){at=i;break;}
  if(at<0||MU[at].e.textContent!==m.f)for(i=0;i<MU.length;i++)if(MU[i].e.textContent===m.f){at=i;break;}
  if(at<0||MU[at].e.textContent!==m.f)return;
  for(d=0;d<m.sp&&at+d<MU.length;d++){MU[at+d].e.setAttribute('data-mk',m.c);MI[at+d]=k;}
  if(m.n&&m.n.trim()){p=MU[at].e.closest('.para');b=document.createElement('button');b.className='mkn';b.setAttribute('data-act','mknote');b.setAttribute('data-k',k);b.setAttribute('data-mk',m.c);b.textContent=m.n;p.appendChild(b);}
  if(MJ===k){MJ='';var el=MU[at].e,f=function(){window.scrollTo(0,window.pageYOffset+el.getBoundingClientRect().top-innerHeight*.35);};setTimeout(f,30);setTimeout(f,140);}
 });}
function mAt(k){for(var i=0;i<MI.length;i++)if(MI[i]===k)return i;return -1;}
function mRef(e){var c=curCh(),b,x,n=0;if(c)return c.b.course?'貴格會十二課　第'+cn(c.n)+'課':'《'+c.b.t+'》第'+cn(c.n)+'章導讀';
 if($('#ob')&&OR){n=OR.sec.a;$$('#ob [id^=op]').some(function(y){if(e.compareDocumentPosition(y)&2||e.firstChild===y)n=+y.id.slice(2);else return true;return false;});b=Q.books.filter(function(y){return y.id===OR.b;})[0];return '《'+b.t+'》原書'+pLab(n);}
 if($('.abt'))return '三分鐘認識貴格會';x=e.closest('.spi');return '貴格會精神'+(x?'　'+$('h3',x).textContent:'');}
function mTxt(i,n){return MU.slice(i,i+n).map(function(u){return u.e.textContent;}).join('');}
function tapM(e){var i=-1,j,m;for(j=0;j<MU.length;j++)if(MU[j].e===e){i=j;break;}if(i<0)return;
 if(MI[i]){sheet(MI[i]);return;}
 m={c:S.set.mc||'gold',sp:1,n:'',t:e.textContent,f:e.textContent,ref:mRef(e),h:(location.hash||'#').slice(1),ts:Date.now()};if(/^[qglt]o/.test(m.h)){j=m.ref.match(/(前頁|第) (\d+)/);if(j)m.h=OR.b+'o'+(j[1]==='第'?'':'-')+j[2];}
 S.mk[MU[i].k]=m;save();paintM();if(!S.set.mt){S.set.mt=1;save();toast('畫好了。再點一次這句，可以寫領受、做成美圖');}}
function sheet(k){var m=S.mk[k];if(!m)return;MK=k;
 openDlg('<h2>畫線與領受</h2><blockquote class="mkq" id="mkq">'+esc(m.t)+'</blockquote><div class="mkr"><b>顏色</b><div class="mkc">'+MCOL.map(function(c){return '<button data-act="mkc" data-v="'+c[0]+'" aria-pressed="'+(c[0]===m.c)+'" aria-label="'+c[1]+'色"></button>';}).join('')+'</div></div><div class="mkr"><b>範圍</b><div class="seg"><button data-act="mksp" data-v="-1" aria-label="少一句">－</button><span id="mks" aria-live="polite">'+m.sp+' 句</span><button data-act="mksp" data-v="1" aria-label="多一句">＋</button><button data-act="mksp" data-v="p">整段</button></div></div><label class="f" for="mkn">寫領受</label><textarea id="mkn" placeholder="神藉著這句話對我說什麼？">'+esc(m.n)+'</textarea><div class="mkb"><button class="btn" data-act="mkok">儲存</button><button class="btn gold" data-act="mkcard">做成美圖</button><button class="btn line" data-act="mkrd">從這句朗讀</button><button class="btn line" data-act="mkcp">複製</button><button class="btn line" data-act="mksh">分享</button><button class="btn line del" data-act="mkdel">刪除畫線</button></div>');dlg.className='mks';}
function mFull(m){return '「'+m.t+'」\n——'+m.ref+(m.n&&m.n.trim()?'\n\n我的領受：'+m.n.trim():'');}
function mkRow(k){var m=S.mk[k];return '<div class="note"><a href="#'+esc(m.h)+'" data-act="mkgo" data-k="'+k+'">'+esc(m.ref)+'</a><p><span data-mk="'+m.c+'">'+esc(m.t)+'</span></p>'+(m.n&&m.n.trim()?'<p class="mkn" data-mk="'+m.c+'">'+esc(m.n)+'</p>':'')+'<div class="row"><button class="btn line" data-act="mkcard" data-k="'+k+'">做成美圖</button><button class="btn line" data-act="mkcp" data-k="'+k+'">複製</button><button class="btn line del" data-act="mkdel" data-k="'+k+'">刪除</button></div></div>';}
function studio(t,ref,n){if(!window.GXS){toast('這個瀏覽器不能製作美圖，請更新系統或改用 Chrome');return;}if(dlg.open)closeDlg();GXS.open({text:t,ref:ref,note:n||'',plain:false});}
function elK(el){return el.getAttribute('data-k')||MK;}
A.mkc=function(e,el){var v=el.getAttribute('data-v');S.mk[MK].c=S.set.mc=v;save();paintM();$$('.mkc button').forEach(function(b){b.setAttribute('aria-pressed',b===el);});};
A.mksp=function(e,el){var v=el.getAttribute('data-v'),m=S.mk[MK],i=mAt(MK),n=m.sp,p;if(i<0)return;if(v==='p'){p=MU[i].e.closest('.para');while(i>0&&p.contains(MU[i-1].e))i--;n=1;while(MU[i+n]&&p.contains(MU[i+n].e))n++;var nk=MU[i].k;if(nk!==MK){if(S.mk[nk]&&S.mk[nk].n&&S.mk[nk].n!==m.n)m.n=S.mk[nk].n+(m.n?'\n'+m.n:'');delete S.mk[MK];S.mk[nk]=m;MK=nk;m.f=MU[i].e.textContent;$('#mkn').value=m.n;}}else n=Math.max(1,Math.min(n+ +v,MU.length-i));
 m.sp=n;m.t=mTxt(i,n);m.ts=Date.now();save();paintM();$('#mkq').textContent=m.t;$('#mks').textContent=n+' 句';};
A.mkok=function(){closeDlg();toast('已儲存，收在「我的」');};
A.mknote=function(e,el){sheet(el.getAttribute('data-k'));};
A.mkcard=function(e,el){var m=S.mk[elK(el)];studio(m.t,m.ref,m.n);};
A.mkrd=function(){var i=mAt(MK);closeDlg();if(i>=0){if(SP.on)spk(false);spk(true,MU[i].e);}};
A.mkcp=function(e,el){copy(mFull(S.mk[elK(el)]));};
A.mksh=function(){var t=mFull(S.mk[MK]);if(navigator.share)navigator.share({text:t}).then(null,function(x){if(!x||x.name!=='AbortError')copy(t);});else copy(t);};
A.mkdel=function(e,el){var k=elK(el);if(S.mk[k].n&&S.mk[k].n.trim()&&!el.getAttribute('data-ok')){el.setAttribute('data-ok',1);el.textContent='連領受一起刪除？再按一次';return;}delete S.mk[k];save();if(dlg.open)closeDlg();if(location.hash==='#me')keepY();else paintM();};
A.mkgo=function(e,el){MJ=el.getAttribute('data-k');};
A.mkall=function(){copy(Object.keys(S.mk).sort(function(a,b){return S.mk[a].ts-S.mk[b].ts;}).map(function(k){return mFull(S.mk[k]);}).join('\n\n'));};
A.vcard=function(e,el){var b=el.closest('blockquote');studio(b.firstChild.nodeValue,$('cite',b).textContent.replace('（和合本）',''));};
dlg.addEventListener('close',function(){if(dlg.className==='mks'){dlg.className='';paintM();}});
window.YFGX=window.YFGX||{};YFGX.toast=toast;YFGX.stop=function(){if(SP.on)spk(false);};
window.addEventListener('hashchange',function(){if(window.GXS&&GXS.isOpen()&&!GXS.recording())GXS.close();});
oldHl();save();
render();
/* ---------- 自動更新 ----------
   開啟、回到畫面、每 30 分鐘各查一次。空閒就自動換新並回到原位；朗讀、測驗、打字或開著視窗時先提示，忙完再換。 */
var UP={reg:null,ready:false,man:false},SWOK='serviceWorker' in navigator&&window.top===window.self&&/github\.io$|localhost/.test(location.hostname);
function upBusy(){var a=document.activeElement;return SP.on||REC.on||!!$('#mov')||!!P.m||dlg.open||!!(window.GXS&&(GXS.isOpen()||GXS.recording()))||!!$('#bgm-card')&&$('#bgm-card').offsetHeight>0||!!(a&&/INPUT|TEXTAREA/.test(a.tagName));}
function upGo(){try{sessionStorage.setItem(KEY+'-pos',JSON.stringify({h:location.hash,y:window.pageYOffset}));}catch(e){}UP.ready=false;location.reload();}
function upTry(){if(!UP.ready)return;if(!upBusy()){upGo();return;}var b=$('#upbar');if(!b){b=document.createElement('div');b.id='upbar';b.setAttribute('role','status');b.innerHTML='<span>有新版本，忙完會自動更新</span><button data-act="upnow">現在更新</button>';document.body.appendChild(b);}setTimeout(upTry,4000);}
function upCheck(){if(UP.reg&&navigator.onLine!==false)UP.reg.update().then(null,function(){});}
if(SWOK){(function(){var had=!!navigator.serviceWorker.controller,sw=navigator.serviceWorker;
 sw.register('sw.js',{updateViaCache:'none'}).then(function(r){UP.reg=r;setInterval(upCheck,1800000);document.addEventListener('visibilitychange',function(){if(!document.hidden)upCheck();});},function(){});
 sw.addEventListener('controllerchange',function(){if(!had){had=true;return;}UP.ready=true;if(UP.man)upGo();else upTry();});})();
 try{var ps=JSON.parse(sessionStorage.getItem(KEY+'-pos')||'null');sessionStorage.removeItem(KEY+'-pos');if(ps){toast('已更新到新版本');if(ps.h===location.hash&&ps.y)[60,500,1300].forEach(function(t){setTimeout(function(){if(Math.abs(window.pageYOffset-ps.y)>4&&!SP.on)window.scrollTo(0,ps.y);},t);});}}catch(e){}}
A.upnow=upGo;
A.upchk=function(){if(!UP.reg||navigator.onLine===false){toast('目前沒有網路，請連線後再檢查');return;}toast('正在檢查…');UP.man=true;UP.reg.update().then(function(r){r=r||UP.reg;if(r.installing||r.waiting||UP.ready)toast('發現新版本，正在更新…');else{UP.man=false;toast('已經是最新版本');}},function(){UP.man=false;toast('暫時查不到，請稍後再試');});};
A.upforce=function(){toast('正在重新下載…');fetch('index.html',{cache:'reload'}).then(function(r){if(!r.ok)throw 0;return caches.keys();}).then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('yifen-')===0;}).map(function(x){return caches.delete(x);}));}).then(function(){return UP.reg?UP.reg.unregister():null;}).then(upGo,function(){toast('目前連不上網路，請稍後再試');});};
})();
