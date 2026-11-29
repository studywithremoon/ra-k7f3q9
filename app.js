(function(){
var app=document.getElementById('app');
var TK='remoon-academy-theme';
function setTheme(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem(TK,t)}catch(e){}var b=document.getElementById('tg');if(b)b.textContent=t==='light'?'🌙 داكن':'☀️ فاتح'}
var tb=document.createElement('button');tb.className='tg';tb.id='tg';document.querySelector('.top').appendChild(tb);
tb.onclick=function(){setTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light')};
var st='dark';try{st=localStorage.getItem(TK)||'dark'}catch(e){}setTheme(st);
var VK='skl-variant',VN={a:'🎨 أورورا',b:'🎨 زجاجي',c:'🎨 نيون'};
function setVar(v){document.documentElement.setAttribute('data-v',v);try{localStorage.setItem(VK,v)}catch(e){}var b=document.getElementById('vg');if(b)b.textContent=VN[v]}
var vb=document.createElement('button');vb.className='tg';vb.id='vg';document.querySelector('.top').appendChild(vb);
vb.onclick=function(){var c=document.documentElement.getAttribute('data-v')||'a';setVar(c==='a'?'b':c==='b'?'c':'a')};
var sv='a';try{sv=localStorage.getItem(VK)||'a'}catch(e){}var qm=location.search.match(/v=([abc])/);if(qm)sv=qm[1];setVar(sv);
var PK='skl-pal',PL=[['violet','بنفسجي','#7c3aed','#ec4899'],['ocean','أزرق وسماوي','#0369a1','#22d3ee'],['sunset','غروب','#ea580c','#fb7185'],['rose','وردي','#db2777','#e879f9'],['emerald','أخضر زمردي','#059669','#2dd4bf'],['gold','ذهبي','#ca8a04','#fbbf24'],['indigo','نيلي','#4338ca','#a78bfa'],['ruby','ياقوتي','#be123c','#fb7185']];
function setPal(p){document.documentElement.setAttribute('data-p',p);try{localStorage.setItem(PK,p)}catch(e){}[].forEach.call(document.querySelectorAll('.pk button'),function(b){b.className=b.getAttribute('data-p')===p?'sel':''})}
var pk=document.createElement('div');pk.className='pk';pk.id='pk';pk.innerHTML='<small>اختار لونك</small>'+PL.map(function(x){return '<button data-p="'+x[0]+'" title="'+x[1]+'" style="background:linear-gradient(135deg,'+x[2]+','+x[3]+')"></button>'}).join('');document.body.appendChild(pk);
pk.onclick=function(e){var p=e.target.getAttribute&&e.target.getAttribute('data-p');if(p)setPal(p)};
var pb=document.createElement('button');pb.className='tg';pb.textContent='🌈 لون';document.querySelector('.top').appendChild(pb);pb.onclick=function(e){e.stopPropagation();pk.classList.toggle('on')};
document.addEventListener('click',function(e){if(!pk.contains(e.target))pk.classList.remove('on')});
var sp='violet';try{sp=localStorage.getItem(PK)||'violet'}catch(e){}var qp=location.search.match(/p=([a-z]+)/);if(qp)sp=qp[1];setPal(sp);
var KEY='remoon-academy-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function done(c,i){var s=load();return !!(s[c]&&s[c][i])}
function mark(c,i,v){var s=load();s[c]=s[c]||{};s[c][i]=v;save(s)}
function count(c){var n=0,L=COURSES[c].lessons;for(var i=0;i<L.length;i++)if(done(c,i))n++;return n}
function pct(c){var L=COURSES[c].lessons.length;return L?Math.round(count(c)/L*100):0}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function overall(){var el=document.getElementById('overall');var c=COURSES.excel;el.textContent='تقدمك في Excel: '+ar(pct('excel'))+'٪'}
function home(){
  var h='<section class="hero"><h1>تعلّم مهارات الداتا والشغل الحر من الصفر</h1><p>كورسات بالعربي المبسّط، شرح خطوة بخطوة، تمارين وملفات تتحمّل، وتقدمك بيتحفظ على جهازك.</p></section>';
  var e=COURSES.excel,p=pct('excel'),n=count('excel');
  h+='<div class="welcome"><div><b>أهلاً بيك 👋</b><div style="color:#b9c6f2">'+(n?'كمّل من حيث وقفت في كورس Excel':'ابدأ بأول كورس: Excel من الصفر')+'</div></div><a class="btn" href="#/course/excel">'+(n?'كمّل التعلم':'ابدأ الآن')+'</a></div>';
  h+='<div class="grid">';
  ORDER.forEach(function(k){var c=COURSES[k];var live=c.lessons.length>0;
    h+='<a class="card'+(live?'':' soon')+'" '+(live?'href="#/course/'+k+'"':'href="javascript:void 0"')+'><div class="cover" style="background:'+c.grad+'">'+c.icon+'</div><div class="cbody">'+(live?'':'<span class="tag">قريبًا</span>')+'<h3>'+c.title+'</h3><p>'+c.desc+'</p>';
    if(live){var pp=pct(k);h+='<div class="meta"><span>📘 '+ar(c.lessons.length)+' دروس</span><span>⏱ '+c.time+'</span></div><div class="bar"><i style="width:'+pp+'%"></i></div><div class="pct"><span>نسبة الإنجاز</span><span>'+ar(pp)+'٪</span></div><span class="btn">عرض الكورس</span>'}
    h+='</div></a>'});
  h+='</div>';
  app.innerHTML=h}
function course(k){var c=COURSES[k];if(!c)return home();
  var h='<div class="crumb"><a href="#/">الرئيسية</a> › '+c.title+'</div><h1 class="t">'+c.title+'</h1><p style="color:var(--mut);margin:0">'+c.desc+'</p>';
  var pp=pct(k);
  h+='<div class="pct" style="margin-top:14px"><span>'+ar(count(k))+' من '+ar(c.lessons.length)+' دروس</span><span>'+ar(pp)+'٪</span></div><div class="bar"><i style="width:'+pp+'%"></i></div>';
  if(c.file)h+='<p><a class="btn alt" href="'+c.file+'" download>⬇ تحميل ملف التمارين (Excel)</a></p>';
  h+='<div class="lessons">';
  c.lessons.forEach(function(l,i){h+='<a class="les'+(done(k,i)?' done':'')+'" href="#/lesson/'+k+'/'+i+'"><span class="num">'+(done(k,i)?'✓':ar(i+1))+'</span><span><b>'+l.title+'</b><small>'+l.sub+'</small></span></a>'});
  h+='</div>';app.innerHTML=h}
function lesson(k,i){var c=COURSES[k];i=+i;var l=c&&c.lessons[i];if(!l)return home();
  var h='<div class="crumb"><a href="#/">الرئيسية</a> › <a href="#/course/'+k+'">'+c.title+'</a> › الدرس '+ar(i+1)+'</div><div class="lhead" style="--g:'+c.grad+'"><span class="lic">'+c.icon+'</span><div><small>الدرس '+ar(i+1)+' من '+ar(c.lessons.length)+'</small><h1 class="t">'+l.title+'</h1></div></div><div class="aud" id="aud"><div>🎧 اسمع الشرح</div><audio controls preload="metadata" src="aud-'+k+'-'+(i+1)+'.mp3"></audio></div><div class="article">'+l.html;
  if(l.quiz){h+='<h2>اختبر نفسك</h2><div class="quiz" id="quiz"><b>'+l.quiz.q+'</b>';l.quiz.o.forEach(function(o,j){h+='<button class="opt" data-j="'+j+'">'+o+'</button>'});h+='<div id="qres"></div></div>'}
  h+='</div><div class="nav">';
  h+=(i>0?'<a class="btn alt" href="#/lesson/'+k+'/'+(i-1)+'">→ الدرس السابق</a>':'<span></span>');
  h+='<button class="btn ok" id="fin">'+(done(k,i)?'✓ تم الإنجاز (اضغط للإلغاء)':'تم، خلّصت الدرس')+'</button>';
  h+=(i<c.lessons.length-1?'<a class="btn" href="#/lesson/'+k+'/'+(i+1)+'">الدرس التالي ←</a>':'<a class="btn" href="#/course/'+k+'">رجوع للكورس</a>');
  h+='</div>';app.innerHTML=h;
  var au=document.querySelector('#aud audio');var nm='aud-'+k+'-'+(i+1)+'.mp3',tryK=0;au.onerror=function(){tryK++;if(tryK>150){document.getElementById('aud').style.display='none';return}au.src=tryK+'-'+nm};document.getElementById('fin').onclick=function(){mark(k,i,!done(k,i));overall();lesson(k,i)};
  var q=document.getElementById('quiz');
  if(q)q.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j,ok=j===l.quiz.a;q.querySelectorAll('.opt').forEach(function(x){x.classList.remove('right','wrong')});b.classList.add(ok?'right':'wrong');document.getElementById('qres').innerHTML=ok?'<p>✅ إجابة صح! '+(l.quiz.e||'')+'</p>':'<p>🤔 قرّب، جرّب تاني.</p>'}})}
function route(){var p=location.hash.replace(/^#\/?/,'').split('/');overall();window.scrollTo(0,0);
  if(p[0]==='course')course(p[1]);else if(p[0]==='lesson')lesson(p[1],p[2]);else home()}
window.addEventListener('hashchange',route);route();
})();

/* real visitor counter (GoatCounter) */
(function(){
var GC='https://skilllab-k7f3.goatcounter.com';
function hit(){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:location.pathname+location.hash.replace(/^#/,'')||'/'})}catch(e){}}
var tries=0;(function w(){if(window.goatcounter&&window.goatcounter.count){hit()}else if(tries++<40)setTimeout(w,250)})();
window.addEventListener('hashchange',hit);
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function show(){fetch(GC+'/counter/TOTAL.json').then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.count)return;var n=String(j.count).replace(/[^0-9]/g,'');if(!n)return;document.getElementById('vcn').textContent=ar(Number(n).toLocaleString('en-US'));document.getElementById('vc').hidden=false}).catch(function(){})}
setTimeout(show,1500);setInterval(show,60000);
})();
