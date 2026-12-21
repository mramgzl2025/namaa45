/* ---- v15: زر بحث كبير ونافذة البحث في الشواهد ---- */
(function(){
var N=window.N45;if(!N)return;
var st=document.createElement("style");
st.textContent=".sfab{position:fixed;inset-inline-start:16px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:900;width:64px;height:64px;border-radius:50%;border:3px solid #fff;background:linear-gradient(135deg,#F7DFA4,#D9A441 55%,#B9832A);color:#2A1C00;display:grid;place-items:center;cursor:pointer;box-shadow:0 10px 26px rgba(185,131,42,.45);transition:transform .15s}"+
".sfab:hover{transform:scale(1.07)}.sfab svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}.sfab[hidden]{display:none}"+
".sov{position:fixed;inset:0;z-index:1000;background:rgba(12,15,40,.62);display:flex;justify-content:center;align-items:flex-start;padding:5vh 14px;overflow-y:auto}"+
".sbox{width:min(720px,100%);background:var(--surface,#fff);color:var(--ink,#1B2245);border-radius:24px;border:2px solid #D9A441;box-shadow:0 24px 60px rgba(0,0,0,.35);padding:18px;display:flex;flex-direction:column;gap:12px}"+
".sbox .sh{display:flex;align-items:center;gap:10px}.sbox .sh b{flex:1;font-family:'El Messiri','Tajawal',sans-serif;font-size:21px}"+
".sbox .sx{border:0;width:40px;height:40px;border-radius:12px;background:var(--bg,#F5F6FB);font-size:20px;cursor:pointer;color:inherit}"+
".sbox .si{display:flex;align-items:center;gap:10px;border:2.5px solid #D9A441;border-radius:16px;padding:10px 14px;background:var(--bg,#F5F6FB)}"+
".sbox .si svg{width:26px;height:26px;fill:none;stroke:#B9832A;stroke-width:2.6;stroke-linecap:round;flex:none}"+
".sbox .si input{flex:1;min-width:0;border:0;background:none;outline:none;font:inherit;font-size:18px;font-weight:700;color:inherit}"+
".sbox .sg{font-weight:800;font-size:14px;color:var(--muted,#646B8C);margin-top:4px}"+
".sbox .sr{display:flex;flex-direction:column;gap:8px}"+
".sbox .so{display:flex;align-items:center;gap:12px;text-align:start;width:100%;border:1.5px solid var(--line,#E2E5F1);background:var(--surface,#fff);color:inherit;border-radius:14px;padding:10px 12px;font:inherit;cursor:pointer;border-inline-start:6px solid var(--c,#D9A441)}"+
".sbox .so:hover{background:var(--bg,#F5F6FB)}.sbox .so .ic{font-size:22px;flex:none}.sbox .so span{flex:1;min-width:0;display:flex;flex-direction:column}.sbox .so b{font-weight:800;line-height:1.5}.sbox .so small{color:var(--muted,#646B8C);font-weight:600}"+
".sbox .se{color:var(--muted,#646B8C);text-align:center;padding:12px;font-weight:700}";
document.head.appendChild(st);
var fab=document.createElement("button");fab.type="button";fab.className="sfab";fab.hidden=true;fab.setAttribute("aria-label","البحث في الشواهد");fab.title="ابحثي في الشواهد";
fab.innerHTML='<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';document.body.appendChild(fab);
var nrm=function(s){return String(s||"").replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase();};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});};
function logged(){return !!N.adminPin||Object.keys(N.tPins).length>0;}
function upd(){fab.hidden=true;var nb=document.getElementById("nb-srch");if(nb)nb.hidden=!logged();}
setInterval(upd,800);upd();
function myTeachers(){return N.adminPin?N.teachers:N.teachers.filter(function(t){return N.tPins[t.id];});}
function results(q){var t=nrm(q).trim();if(t.length<2)return null;var ws=t.split(/\s+/);var hit=function(h){h=nrm(h);return ws.every(function(w){return h.indexOf(w)>=0;});};
 var mine=new Set(myTeachers().map(function(x){return x.id;}));var dn={};N.D.forEach(function(d){dn[d.id]=d;});var tn={};N.teachers.forEach(function(x){tn[x.id]=x.name;});
 var its=N.items.filter(function(x){return mine.has(x.teacher_id)&&hit([x.title,x.descr,x.kind,x.term,x.cls,(dn[x.domain]||{}).name,(x.files||[]).map(function(f){return f.name||"";}).join(" ")].join(" "));}).slice(0,40);
 var ds=N.D.filter(function(d){return hit(d.name);});
 var ts=N.adminPin?N.teachers.filter(function(x){return hit(x.name);}).slice(0,15):[];
 return {its:its,ds:ds,ts:ts,dn:dn,tn:tn};}
function paint(q){var box=document.getElementById("s-res");if(!box)return;var r=results(q);
 if(!r){box.innerHTML='<p class="se">اكتبي كلمة من عنوان الشاهد أو وصفه أو اسم ملفه، مثل: الدافعية، دورة، اللاسعات</p>';return;}
 var h="";
 if(r.ts.length)h+='<div class="sg">المعلمات</div><div class="sr">'+r.ts.map(function(x){return '<button type="button" class="so" data-t="'+esc(x.id)+'"><span class="ic">👩‍🏫</span><span><b>'+esc(x.name)+'</b><small>فتح ملف المعلمة</small></span></button>';}).join("")+'</div>';
 if(r.ds.length)h+='<div class="sg">المجالات</div><div class="sr">'+r.ds.map(function(d){return '<button type="button" class="so" style="--c:'+esc(d.c||"#D9A441")+'" data-d="'+esc(d.id)+'"><span class="ic">📂</span><span><b>'+esc(d.name)+'</b><small>فتح المجال</small></span></button>';}).join("")+'</div>';
 if(r.its.length)h+='<div class="sg">الشواهد</div><div class="sr">'+r.its.map(function(x){var d=r.dn[x.domain]||{};return '<button type="button" class="so" style="--c:'+esc(d.c||"#D9A441")+'" data-i="'+esc(x.id)+'"><span class="ic">📄</span><span><b>'+esc(x.title||"شاهد")+'</b><small>'+esc((d.name||"")+(N.adminPin?" · "+(r.tn[x.teacher_id]||""):""))+'</small></span></button>';}).join("")+'</div>';
 box.innerHTML=h||'<p class="se">لا توجد نتائج بهذه الكلمة، جرّبي كلمة أخرى</p>';}
function close(){var o=document.querySelector(".sov");if(o)o.remove();document.body.style.overflow="";upd();}
function open(){if(document.querySelector(".sov"))return;var o=document.createElement("div");o.className="sov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","البحث في الشواهد");
 o.innerHTML='<div class="sbox"><div class="sh"><b>🔍 ابحثي في الشواهد</b><button type="button" class="sx" aria-label="إغلاق">✕</button></div><label class="si"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input type="search" id="s-in" autocomplete="off" placeholder="اكتبي كلمة للبحث…" aria-label="كلمة البحث"></label><div id="s-res"></div></div>';
 document.body.appendChild(o);document.body.style.overflow="hidden";upd();var inp=o.querySelector("#s-in");inp.addEventListener("input",function(){paint(inp.value);});paint("");setTimeout(function(){inp.focus();},50);
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest(".sx")){close();return;}var b=e.target.closest(".so");if(!b)return;
  if(b.dataset.t){close();N.openTeacher(b.dataset.t);return;}
  if(b.dataset.i){var it=N.items.find(function(x){return x.id==b.dataset.i;});if(!it)return;close();N.setT(it.teacher_id);N.openDomain(it.domain);return;}
  if(b.dataset.d){var my=myTeachers();var tid=N.curT||(my.length===1?my[0].id:null);if(!tid){paint(inp.value);var p=document.getElementById("s-res");p.insertAdjacentHTML("afterbegin",'<p class="se">افتحي ملف المعلمة أولًا ثم ابحثي عن المجال</p>');return;}close();N.setT(tid);N.openDomain(b.dataset.d);}});}
document.addEventListener("keydown",function(e){if(e.key==="Escape")close();});
fab.addEventListener("click",open);
var sb2=document.createElement("style");sb2.textContent=".tsrch{display:flex;align-items:center;gap:14px;width:100%;margin-top:14px;padding:12px 16px;border-radius:20px;border:2.5px solid #D9A441;background:var(--surface,#fff);color:var(--muted,#646B8C);font:inherit;font-size:17px;font-weight:700;cursor:pointer;text-align:start;box-shadow:0 6px 18px rgba(217,164,65,.18);transition:transform .15s,box-shadow .15s}.tsrch:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(217,164,65,.3)}.tsrch .tsi{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;background:linear-gradient(135deg,#F7DFA4,#D9A441 55%,#B9832A);color:#2A1C00}.tsrch .tsi svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}.tsrch b{display:block;color:var(--ink,#1B2245);font-family:'El Messiri','Tajawal',sans-serif;font-size:19px}.tsrch small{font-size:14px;font-weight:600}";document.head.appendChild(sb2);
var anchor=document.getElementById("t-export")||document.getElementById("who");if(anchor&&!document.getElementById("t-search")){var tb=document.createElement("button");tb.type="button";tb.className="tsrch";tb.id="t-search";tb.innerHTML='<span class="tsi"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></span><span><b>ابحثي في شواهدي</b><small>اكتبي كلمة من عنوان الشاهد أو وصفه أو اسم ملفه</small></span>';if(anchor.id==="t-export")anchor.parentNode.insertBefore(tb,anchor);else anchor.insertAdjacentElement("afterend",tb);tb.addEventListener("click",open);}
/* v16: زر البحث في الشريط السفلي بجانب رجوع وخروج بدل الزر العائم */
(function(){var nav=document.querySelector("#sbar .snav");if(!nav||document.getElementById("nb-srch"))return;
var c=document.createElement("style");c.textContent=".nb-srch{background:linear-gradient(135deg,#F7DFA4,#D9A441 55%,#B9832A)!important;border-color:#F7DFA4!important;color:#2A1C00!important}.nb-srch .ni{background:rgba(255,255,255,.45)!important}.nb-srch .ni svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round}";document.head.appendChild(c);
var b=document.createElement("button");b.type="button";b.className="nb nb-srch";b.id="nb-srch";b.hidden=!logged();b.innerHTML='<span class="ni"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></span><b>بحث</b>';
var out=document.getElementById("logout");if(out&&out.parentNode===nav)nav.insertBefore(b,out);else nav.appendChild(b);b.addEventListener("click",open);})();
})();
