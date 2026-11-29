(function(){
var app=document.getElementById('app');
document.documentElement.setAttribute('data-theme','dark');document.documentElement.setAttribute('data-v','a');document.documentElement.setAttribute('data-p','violet');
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
  var au=document.querySelector('#aud audio');var nm='aud-'+k+'-'+(i+1)+'.mp3',tryK=c.noaud?999:0;au.onerror=function(){tryK++;if(tryK>150){document.getElementById('aud').style.display='none';return}au.src=tryK+'-'+nm};document.getElementById('fin').onclick=function(){mark(k,i,!done(k,i));overall();lesson(k,i)};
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

/* learner features: flip cards, course quiz, notes, search, streak, certificate, videos */
(function(){
var app=document.getElementById('app');
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function LS(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function SS(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function cardsOf(k,i){var l=COURSES[k].lessons[i],d=document.createElement('div');d.innerHTML=l.html;var out=[];
  [].forEach.call(d.querySelectorAll('table tr'),function(tr){var td=tr.querySelectorAll('td');if(td.length<2)return;var a=td[0].textContent.trim(),b=[].slice.call(td,1).map(function(x){return x.textContent.trim()}).filter(Boolean).join(' · ');if(a.length>=2&&a.length<60&&b&&!/^[\d\s.]+$/.test(a)&&!/^[A-Z]$/.test(a))out.push({f:a,b:b,k:k,i:i})});
  if(l.quiz)out.push({f:l.quiz.q,b:l.quiz.o[l.quiz.a],k:k,i:i});return out}
function courseCards(k){var o=[];COURSES[k].lessons.forEach(function(l,i){o=o.concat(cardsOf(k,i))});return o}
function doneN(k){var s=LS('remoon-academy-v1',{}),n=0;(COURSES[k].lessons||[]).forEach(function(l,i){if(s[k]&&s[k][i])n++});return n}
function deck(el,cards,key){
  if(!cards.length){el.innerHTML='<p style="color:var(--mut)">مفيش بطاقات للدرس ده.</p>';return}
  var idx=0,know=LS('skl-know',{});
  function draw(){var c=cards[idx],kn=know[key+idx];
    el.innerHTML='<div class="fc" id="fc"><div class="fci"><div class="ff"><small>السؤال · اضغط للقلب</small><div>'+esc(c.f)+'</div></div><div class="fb"><small>الإجابة</small><div>'+esc(c.b)+'</div></div></div></div><div class="fn"><button class="btn alt" id="fp">→</button><span>'+ar(idx+1)+' / '+ar(cards.length)+(kn?' ✓':'')+'</span><button class="btn alt" id="fx">←</button></div><div class="fk"><button class="btn alt" id="fr">🔁 راجعها تاني</button><button class="btn ok" id="ff2">✓ عرفتها</button></div>';
    el.querySelector('#fc').onclick=function(){this.classList.toggle('flip')};
    el.querySelector('#fp').onclick=function(){idx=(idx-1+cards.length)%cards.length;draw()};
    el.querySelector('#fx').onclick=function(){idx=(idx+1)%cards.length;draw()};
    el.querySelector('#ff2').onclick=function(){know[key+idx]=1;SS('skl-know',know);idx=(idx+1)%cards.length;draw()};
    el.querySelector('#fr').onclick=function(){delete know[key+idx];SS('skl-know',know);idx=(idx+1)%cards.length;draw()}}
  draw()}
function ytEmbed(v){return '<div class="vid"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/'+esc(v.id)+'" title="'+esc(v.t||'فيديو')+'" allow="accelerometer;encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe><div class="vt">'+esc(v.t||'')+' <a href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener">افتح على يوتيوب</a></div></div>'}
function quizQs(k){var qs=[],cs=courseCards(k);
  COURSES[k].lessons.forEach(function(l,i){if(l.quiz)qs.push({q:l.quiz.q,o:l.quiz.o,a:l.quiz.a,i:i})});
  cs=cs.filter(function(c){return /[\u0600-\u06FF]/.test(c.b)&&c.b.length>5});var backs=cs.map(function(c){return c.b});
  cs.forEach(function(c){if(c.f===(COURSES[k].lessons[c.i].quiz||{}).q)return;var wr=shuf(backs.filter(function(b){return b!==c.b})).slice(0,2);if(wr.length<2)return;var o=shuf([c.b].concat(wr));qs.push({q:'إيه معنى أو استخدام: '+c.f+'؟',o:o,a:o.indexOf(c.b),i:c.i})});
  return shuf(qs).slice(0,12)}
function pageQuiz(k){var c=COURSES[k];if(!c)return;var qs=quizQs(k),n=0,score=0,wrong=[];
  function draw(){if(n>=qs.length){var p=Math.round(score/qs.length*100);app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › اختبار</div><div class="res"><div class="big">'+ar(p)+'٪</div><p>'+ar(score)+' من '+ar(qs.length)+' إجابات صح</p><p>'+(p>=80?'ممتاز! 🔥 مستواك عالي.':p>=50?'كويس! راجع الدروس اللي غلطت فيها.':'ولا يهمك، راجع البطاقات وجرب تاني.')+'</p>'+(wrong.length?'<h2>راجع:</h2>'+wrong.map(function(i){return '<a class="btn alt" href="#/lesson/'+k+'/'+i+'">الدرس '+ar(i+1)+'</a> '}).join(''):'')+'<p><button class="btn" id="again">اختبار جديد</button> <a class="btn alt" href="#/cards/'+k+'">🃏 البطاقات</a></p></div>';document.getElementById('again').onclick=function(){pageQuiz(k)};return}
    var q=qs[n];app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › اختبار الكورس</div><div class="bar"><i style="width:'+(n/qs.length*100)+'%"></i></div><div class="quiz big-q"><small>سؤال '+ar(n+1)+' من '+ar(qs.length)+'</small><b>'+esc(q.q)+'</b>'+q.o.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+esc(o)+'</button>'}).join('')+'<div id="qr"></div></div>';
    [].forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){var j=+b.dataset.j,ok=j===q.a;[].forEach.call(app.querySelectorAll('.opt'),function(x){x.disabled=true});b.classList.add(ok?'right':'wrong');if(!ok){app.querySelectorAll('.opt')[q.a].classList.add('right');wrong.indexOf(q.i)<0&&wrong.push(q.i)}else score++;document.getElementById('qr').innerHTML='<button class="btn" id="nx">'+(n+1<qs.length?'التالي ←':'شوف النتيجة')+'</button>';document.getElementById('nx').onclick=function(){n++;draw()}}})}
  draw()}
function pageCards(k){var c=COURSES[k];if(!c)return;app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › بطاقات المراجعة</div><h1 class="t">🃏 بطاقات '+c.title+'</h1><div id="dk"></div>';deck(document.getElementById('dk'),shuf(courseCards(k)),'c'+k)}
function pageCert(k){var c=COURSES[k];if(!c)return;var ok=doneN(k)===c.lessons.length;if(!ok){app.innerHTML='<div class="res"><p>خلّص كل دروس '+c.title+' الأول عشان تطلع الشهادة.</p><a class="btn" href="#/course/'+k+'">رجوع للكورس</a></div>';return}
  var nm=LS('skl-name','');app.innerHTML='<div class="crumb"><a href="#/course/'+k+'">'+c.title+'</a> › شهادة</div><p><input id="nm" class="inp" placeholder="اكتب اسمك" value="'+esc(nm)+'"> <button class="btn" id="pr">🖨 اطبع / احفظ PDF</button></p><div class="cert" id="ct"></div>';
  function r(){var v=document.getElementById('nm').value||'............';SS('skl-name',document.getElementById('nm').value);var d=new Date();document.getElementById('ct').innerHTML='<div class="cin"><small>Skill Lab</small><h2>شهادة إتمام</h2><p>تشهد المنصة بأن</p><h1>'+esc(v)+'</h1><p>أتمّ بنجاح كورس</p><h3>'+esc(c.title)+'</h3><p>'+ar(d.getDate())+'/'+ar(d.getMonth()+1)+'/'+ar(d.getFullYear())+'</p></div>'}
  document.getElementById('nm').oninput=r;r();document.getElementById('pr').onclick=function(){window.print()}}
function streak(){var days=LS('skl-days',[]),t=new Date().toISOString().slice(0,10);if(days.indexOf(t)<0){days.push(t);SS('skl-days',days)}var s=0,d=new Date();for(;;){var x=d.toISOString().slice(0,10);if(days.indexOf(x)>=0){s++;d.setDate(d.getDate()-1)}else break}return s}
function enhance(){var p=location.hash.replace(/^#\/?/,'').split('/');
  if(p[0]==='quiz')return pageQuiz(p[1]);if(p[0]==='cards')return pageCards(p[1]);if(p[0]==='cert')return pageCert(p[1]);
  if(p[0]==='lesson'){var k=p[1],i=+p[2],c=COURSES[k],l=c&&c.lessons[i],a=document.querySelector('.article');if(!l||!a)return;
    var h='';if(l.video)h+='<h2>🎬 فيديو الدرس</h2>'+ytEmbed({id:l.video,t:l.title});
    h+='<h2>🃏 بطاقات المراجعة</h2><div id="dk"></div><h2>📝 ملاحظاتك</h2><textarea class="note" id="nt" placeholder="اكتب ملاحظاتك هنا (بتتحفظ على جهازك)"></textarea>';
    var w=document.createElement('div');w.innerHTML=h;a.appendChild(w);
    deck(document.getElementById('dk'),cardsOf(k,i),k+'-'+i+'-');
    var nt=document.getElementById('nt');nt.value=LS('skl-note-'+k+'-'+i,'');nt.oninput=function(){SS('skl-note-'+k+'-'+i,nt.value)};
    [].forEach.call(a.querySelectorAll('pre.f'),function(pr){var b=document.createElement('button');b.className='cp';b.textContent='نسخ';b.onclick=function(){try{navigator.clipboard.writeText(pr.textContent);b.textContent='تم ✓'}catch(e){}};pr.style.position='relative';pr.appendChild(b)})}
  else if(p[0]==='course'){var k=p[1],c=COURSES[k];if(!c)return;var ls=app.querySelector('.lessons');if(!ls)return;var h='<div class="acts"><a class="btn alt" href="#/cards/'+k+'">🃏 بطاقات الكورس</a><a class="btn alt" href="#/quiz/'+k+'">📝 اختبار الكورس</a>'+(doneN(k)===c.lessons.length?'<a class="btn ok" href="#/cert/'+k+'">🏆 شهادتك</a>':'')+'</div>';
    if(c.videos&&c.videos.length)h+='<h2>🎬 فيديوهات الكورس</h2><div class="vgrid">'+c.videos.map(ytEmbed).join('')+'</div>';
    var w=document.createElement('div');w.innerHTML=h;ls.parentNode.insertBefore(w,ls)}
  else{var g=app.querySelector('.grid');if(!g)return;var s=streak(),w=document.createElement('div');w.innerHTML='<div class="srch"><input id="sq" class="inp" placeholder="🔍 دوّر على أي درس (مثلاً: VLOOKUP أو JOIN)"><div id="sr"></div></div><div class="strk">🔥 '+ar(s)+' '+(s>1?'أيام متتالية':'يوم')+' · كمّل كل يوم عشان تحافظ على السلسلة</div>';g.parentNode.insertBefore(w,g);
    document.getElementById('sq').oninput=function(){var q=this.value.trim().toLowerCase(),o=[];if(q.length>1)ORDER.forEach(function(k){COURSES[k].lessons.forEach(function(l,i){if((l.title+' '+l.sub+' '+l.html.replace(/<[^>]+>/g,' ')).toLowerCase().indexOf(q)>=0&&o.length<12)o.push('<a class="les" href="#/lesson/'+k+'/'+i+'"><span class="num">'+COURSES[k].icon.slice(0,3)+'</span><span><b>'+l.title+'</b><small>'+COURSES[k].title+'</small></span></a>')})});document.getElementById('sr').innerHTML=o.join('')||(q.length>1?'<p style="color:var(--mut)">مفيش نتيجة.</p>':'')}}}
window.addEventListener('hashchange',enhance);enhance();
})();
/* learner features 2: continue card, reading size */
(function(){
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function fs(){var s=g('skl-fs',100);document.documentElement.style.setProperty('--fs',s+'%')}
fs();
function run(){
  var p=location.hash.replace(/^#\/?/,'').split('/'),app=document.getElementById('app')||document.body;
  if(p[0]==='lesson'&&COURSES[p[1]]&&COURSES[p[1]].lessons[+p[2]]){
    try{localStorage.setItem('skl-last',JSON.stringify({k:p[1],i:+p[2]}))}catch(e){}
    var a=document.querySelector('.article');
    if(a&&!document.getElementById('fsb')){var b=document.createElement('div');b.id='fsb';b.className='fsb';b.innerHTML='<span>حجم الخط</span><button type="button" data-d="-10">أ-</button><button type="button" data-d="10">أ+</button>';a.parentNode.insertBefore(b,a);
      b.onclick=function(e){var d=+(e.target.getAttribute('data-d')||0);if(!d)return;var s=Math.max(80,Math.min(150,g('skl-fs',100)+d));localStorage.setItem('skl-fs',JSON.stringify(s));fs()}}
  }else if(!p[0]||p[0]==='home'){
    var l=g('skl-last',null),grid=document.querySelector('.grid');
    if(l&&COURSES[l.k]&&COURSES[l.k].lessons[l.i]&&grid&&!document.getElementById('cont')){
      var c=COURSES[l.k],ls=c.lessons[l.i],d=document.createElement('a');d.id='cont';d.className='cont';d.href='#/lesson/'+l.k+'/'+l.i;
      d.innerHTML='<small>كمّل من حيث وقفت</small><b>'+ls.title+'</b><span>'+c.title+'</span>';grid.parentNode.insertBefore(d,grid)}
  }
}
window.addEventListener('hashchange',function(){setTimeout(run,60)});setTimeout(run,120);
})();

/* learner features 3: challenge, XP, progress */
(function(){
var app=document.getElementById('app');
function g(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function doneN(k){var s=g('remoon-academy-v1',{}),n=0;COURSES[k].lessons.forEach(function(l,i){if(s[k]&&s[k][i])n++});return n}
function xp(){var n=0;ORDER.forEach(function(k){n+=doneN(k)*20});return n+g('skl-cxp',0)}
function lvl(x){return Math.floor(x/100)+1}
function pool(){var q=[];ORDER.forEach(function(k){COURSES[k].lessons.forEach(function(l,i){if(l.quiz)q.push({q:l.quiz.q,o:l.quiz.o,a:l.quiz.a,k:k,i:i})})});return q}
function challenge(){
  var qs=shuf(pool()).slice(0,6).map(function(x){var o=shuf(x.o.map(function(t,j){return {t:t,r:j===x.a}}));return {q:x.q,o:o,k:x.k,i:x.i}}),n=0,sc=0;
  function draw(){
    if(n>=qs.length){var add=sc*10;sv('skl-cxp',g('skl-cxp',0)+add);var best=Math.max(g('skl-best',0),sc);sv('skl-best',best);
      app.innerHTML='<div class="crumb"><a href="#/">الرئيسية</a> › التحدي</div><div class="res"><div class="big">'+ar(sc)+'/'+ar(qs.length)+'</div><p>كسبت '+ar(add)+' نقطة ⚡</p><p>أفضل نتيجة ليك: '+ar(best)+' من '+ar(qs.length)+'</p><p>'+(sc===qs.length?'ممتاز! نتيجة كاملة 🔥':sc>=4?'جامد! كمّل كده.':'جرب تاني وهتتحسن.')+'</p><p><button class="btn" id="ag">تحدي جديد</button> <a class="btn alt" href="#/progress">📊 تقدمك</a></p></div>';
      document.getElementById('ag').onclick=challenge;return}
    var q=qs[n];app.innerHTML='<div class="crumb"><a href="#/">الرئيسية</a> › ⚡ التحدي</div><div class="bar"><i style="width:'+(n/qs.length*100)+'%"></i></div><div class="quiz big-q"><small>سؤال '+ar(n+1)+' من '+ar(qs.length)+' · '+esc(COURSES[q.k].title)+'</small><b>'+esc(q.q)+'</b>'+q.o.map(function(o,j){return '<button class="opt" data-j="'+j+'">'+esc(o.t)+'</button>'}).join('')+'<div id="qr"></div></div>';
    [].forEach.call(app.querySelectorAll('.opt'),function(b){b.onclick=function(){var j=+b.dataset.j,ok=q.o[j].r;[].forEach.call(app.querySelectorAll('.opt'),function(x,m){x.disabled=true;if(q.o[m].r)x.classList.add('right')});if(ok)sc++;else b.classList.add('wrong');
      document.getElementById('qr').innerHTML=(ok?'<p class="ok">✔ صح!</p>':'<p class="no">✘ غلط. راجع <a href="#/lesson/'+q.k+'/'+q.i+'">الدرس '+ar(q.i+1)+'</a></p>')+'<button class="btn" id="nx">'+(n+1<qs.length?'التالي ←':'شوف النتيجة')+'</button>';document.getElementById('nx').onclick=function(){n++;draw()}}})}
  draw()}
function progress(){var x=xp(),l=lvl(x),h='<div class="crumb"><a href="#/">الرئيسية</a> › تقدمك</div><h1 class="t">📊 تقدمك</h1><div class="xpc"><div class="xr"><b>المستوى '+ar(l)+'</b><span>⚡ '+ar(x)+' نقطة</span></div><div class="bar"><i style="width:'+(x%100)+'%"></i></div><small>باقي '+ar(100-x%100)+' نقطة للمستوى الجاي</small></div>';
  ORDER.forEach(function(k){var c=COURSES[k],t=c.lessons.length;if(!t)return;var d=doneN(k),p=Math.round(d/t*100);h+='<a class="pr" href="#/course/'+k+'"><span>'+c.title+'</span><em>'+ar(d)+'/'+ar(t)+'</em><div class="bar"><i style="width:'+p+'%"></i></div></a>'});
  h+='<p><a class="btn" href="#/challenge">⚡ ابدأ تحدي</a></p>';app.innerHTML=h}
function home(){var grid=document.querySelector('.grid');if(!grid||document.getElementById('xpc'))return;var x=xp(),w=document.createElement('div');w.id='xpc';w.className='xpc';
  w.innerHTML='<div class="xr"><b>المستوى '+ar(lvl(x))+'</b><span>⚡ '+ar(x)+' نقطة</span></div><div class="bar"><i style="width:'+(x%100)+'%"></i></div><div class="acts"><a class="btn" href="#/challenge">⚡ تحدي سريع</a><a class="btn alt" href="#/progress">📊 تقدمك</a></div>';grid.parentNode.insertBefore(w,grid)}
function go(){var p=location.hash.replace(/^#\/?/,'').split('/');if(p[0]==='challenge')return challenge();if(p[0]==='progress')return progress();if(!p[0]||p[0]==='home')setTimeout(home,200)}
window.addEventListener('hashchange',function(){setTimeout(go,40)});setTimeout(go,250);
})();
