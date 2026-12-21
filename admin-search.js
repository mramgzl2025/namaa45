/* ---- v1: مستكشف ملفات المعلمات — للوكيلة والمديرة داخل لوحة المتابعة ---- */
(function(){
var N=window.N45;if(!N)return;
var body=document.getElementById("adm-body");if(!body||document.getElementById("asx"))return;
var st=document.createElement("style");
st.textContent=
".asx{position:relative;border-radius:26px;margin-bottom:16px;background:var(--surface,#fff);border:1.5px solid var(--line,#E2E5F1);box-shadow:var(--shadow,0 10px 30px rgba(27,34,69,.08));overflow:hidden}"+
".asx[hidden]{display:none}"+
".asx-top{position:relative;padding:20px 22px 64px;background:linear-gradient(135deg,#151B3D 0%,#2B2F7A 60%,#3D2E7E 100%);color:#F4F1E8;overflow:hidden}"+
".asx-top:before{content:'';position:absolute;inset-inline-end:-60px;top:-70px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(247,223,164,.28),transparent 70%)}"+
".asx-top:after{content:'';position:absolute;inset-inline-start:30%;bottom:-90px;width:260px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(217,164,65,.18),transparent 70%)}"+
".asx-h{position:relative;display:flex;align-items:center;gap:12px;flex-wrap:wrap}"+
".asx-h .ai{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(135deg,#F7DFA4,#D9A441 60%,#B9832A);color:#2A1C00;flex:none}"+
".asx-h .ai svg,.asx-in svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}"+
".asx-h h3{margin:0;font-family:var(--f-display,'El Messiri',sans-serif);font-size:clamp(19px,2.6vw,24px);color:#fff}"+
".asx-h p{margin:2px 0 0;color:#C9CCEA;font-size:14px}"+
".asx-h .ad{flex:1;min-width:200px}"+
".asx-h .ab{font-size:12.5px;font-weight:800;color:#F7DFA4;border:1px solid rgba(247,223,164,.45);border-radius:999px;padding:5px 12px;background:rgba(247,223,164,.08)}"+
".asx-in{position:relative;z-index:1;margin:-40px 18px 0;display:flex;align-items:center;gap:10px;background:var(--surface,#fff);border:2px solid #D9A441;border-radius:18px;padding:6px 8px 6px 14px;box-shadow:0 14px 34px rgba(21,27,61,.22)}"+
".asx-in>svg{color:#B9832A;flex:none;margin-inline-start:4px}"+
".asx-in input{flex:1;min-width:0;border:0;outline:none;background:none;font:inherit;font-size:17px;font-weight:700;color:var(--ink,#1B2245);padding:10px 0}"+
".asx-in input::placeholder{color:var(--muted,#8A90AE);font-weight:600}"+
".asx-in .ac{border:0;background:var(--bg,#F5F6FB);color:var(--muted,#646B8C);width:34px;height:34px;border-radius:10px;cursor:pointer;font-size:15px;flex:none}"+
".asx-in .ac[hidden]{display:none}"+
".asx-b{padding:14px 18px 18px}"+
".asx-lb{font-size:13px;font-weight:800;color:var(--muted,#646B8C);margin:6px 2px 8px}"+
".asx-tc{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:thin}"+
".asx-tc button{flex:none;display:flex;align-items:center;gap:7px;border:1.5px solid var(--line,#E2E5F1);background:var(--surface,#fff);color:var(--ink,#1B2245);border-radius:999px;padding:5px 12px 5px 6px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap;transition:all .15s}"+
".asx-tc button:hover{border-color:#D9A441}"+
".asx-tc button i{font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:800;color:#fff;background:var(--c,#3D4DB8)}"+
".asx-tc button small{font-weight:700;color:var(--muted,#646B8C);font-size:12px}"+
".asx-tc button[aria-pressed=true]{background:linear-gradient(135deg,#1B2245,#2B2F7A);color:#fff;border-color:#2B2F7A;box-shadow:0 6px 16px rgba(43,47,122,.3)}"+
".asx-tc button[aria-pressed=true] small{color:#F7DFA4}"+
".asx-sc{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 4px}"+
".asx-sc button{border:0;background:var(--bg,#F5F6FB);color:var(--muted,#646B8C);border-radius:12px;padding:7px 14px;font:inherit;font-size:14px;font-weight:800;cursor:pointer}"+
".asx-sc button[aria-pressed=true]{background:#FBF1DB;color:#8A5E14;box-shadow:inset 0 0 0 1.5px #D9A441}"+
".asx-r{margin-top:10px}"+
".asx-g{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;color:var(--ink,#1B2245);margin:14px 2px 8px}"+
".asx-g span{font-size:12px;color:#8A5E14;background:#FBF1DB;border-radius:999px;padding:2px 9px}"+
".asx-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}"+
".asx-o{display:flex;align-items:flex-start;gap:10px;text-align:start;width:100%;border:1.5px solid var(--line,#E2E5F1);border-inline-start:5px solid var(--c,#D9A441);background:var(--surface,#fff);color:var(--ink,#1B2245);border-radius:14px;padding:10px 12px;font:inherit;cursor:pointer;transition:transform .12s,box-shadow .12s}"+
".asx-o:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(27,34,69,.1)}"+
".asx-o .e{font-size:17px;line-height:1.4;flex:none}"+
".asx-o .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}"+
".asx-o b{font-weight:800;font-size:15px;line-height:1.5;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}"+
".asx-o small{color:var(--muted,#646B8C);font-weight:600;font-size:12.5px}"+
".asx-o mark{background:#FBE7B5;color:inherit;border-radius:4px;padding:0 2px}"+
".asx-o .go{font-size:12px;font-weight:800;color:#8A5E14;flex:none;align-self:center}"+
".asx-p{display:flex;flex-wrap:wrap;align-items:center;gap:14px;border-radius:18px;padding:14px 16px;background:linear-gradient(135deg,#FBF6EA,#F5F6FB);border:1.5px solid #EAD9AE}"+
".asx-p .av{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:20px;font-weight:800;color:#fff;background:var(--c,#3D4DB8);box-shadow:0 0 0 3px #fff,0 0 0 5px #D9A441;flex:none}"+
".asx-p .pn{flex:1;min-width:170px}.asx-p .pn b{font-family:var(--f-display,'El Messiri',sans-serif);font-size:20px;color:#1B2245}.asx-p .pn small{display:block;color:#646B8C;font-weight:700}"+
".asx-p .st{display:flex;gap:8px}.asx-p .st div{min-width:70px;text-align:center;background:#fff;border-radius:12px;padding:6px 10px;border:1px solid #EFE3C4}.asx-p .st b{display:block;font-size:19px;color:#1B2245}.asx-p .st span{font-size:12px;color:#646B8C;font-weight:700}"+
".asx-p .op{border:0;border-radius:12px;padding:10px 16px;font:inherit;font-weight:800;cursor:pointer;color:#2A1C00;background:linear-gradient(135deg,#F7DFA4,#D9A441 60%,#B9832A)}"+
".asx-dm{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}"+
".asx-dm button{display:flex;align-items:center;gap:6px;border:1.5px solid var(--line,#E2E5F1);background:var(--surface,#fff);color:var(--ink,#1B2245);border-radius:12px;padding:6px 11px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}"+
".asx-dm button:before{content:'';width:9px;height:9px;border-radius:50%;background:var(--c,#D9A441)}"+
".asx-dm button em{font-style:normal;font-size:12px;color:var(--muted,#646B8C);font-weight:800}"+
".asx-e{text-align:center;color:var(--muted,#646B8C);font-weight:700;padding:16px 10px;border:1.5px dashed var(--line,#E2E5F1);border-radius:14px;margin-top:10px}"+
".asx-more{display:block;margin:10px auto 0;border:1.5px solid #D9A441;background:none;color:#8A5E14;border-radius:12px;padding:7px 18px;font:inherit;font-weight:800;cursor:pointer}";
document.head.appendChild(st);

var ICO='<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
var box=document.createElement("section");box.className="asx";box.id="asx";box.hidden=true;
box.innerHTML='<div class="asx-top"><div class="asx-h"><span class="ai">'+ICO+'</span><div class="ad"><h3>مستكشف ملفات المعلمات</h3><p>ابحثي عن معلمة، أو عن شاهد أو ملف عندها، في ثوانٍ</p></div><span class="ab">🔒 للإدارة فقط</span></div></div>'+
 '<label class="asx-in">'+ICO+'<input type="search" id="asx-q" autocomplete="off" placeholder="اكتبي اسم معلمة أو كلمة من الشاهد أو اسم الملف…" aria-label="البحث في ملفات المعلمات"><button type="button" class="ac" id="asx-x" hidden aria-label="مسح">✕</button></label>'+
 '<div class="asx-b"><div class="asx-lb">ابحثي عند:</div><div class="asx-tc" id="asx-tc"></div>'+
 '<div class="asx-sc" id="asx-sc"><button type="button" data-sc="all" aria-pressed="true">الكل</button><button type="button" data-sc="t">المعلمات</button><button type="button" data-sc="i">الشواهد</button><button type="button" data-sc="f">الملفات المرفقة</button></div>'+
 '<div class="asx-r" id="asx-r"></div></div>';
body.insertBefore(box,body.firstChild);

var PAL=["#3D4DB8","#2E9D6A","#C0457A","#E07A3F","#1F87B8","#7B2D5E","#8A5E14","#5B2C7E"];
var nrm=function(s){return String(s||"").replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase();};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});};
var ar=function(n){try{return N.ar(n);}catch(e){return String(n);}};
function colOf(id){var h=0;id=String(id);for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))|0;return PAL[Math.abs(h)%PAL.length];}
function ini(n){var p=String(n||"").replace(/^(أ\.|ا\.)\s*/,"").trim().split(/\s+/);return (p[0]||"").charAt(0)+(p[1]?" "+p[1].charAt(0):"");}
function hl(text,ws){var s=esc(text);if(!ws.length)return s;
 /* تمييز الكلمات المطابقة مع تجاهل الهمزات والتشكيل */
 var raw=String(text||""),n=nrm(raw);if(n.length!==raw.length)return s;var marks=[];
 ws.forEach(function(w){var i=n.indexOf(w);while(w&&i>=0){marks.push([i,i+w.length]);i=n.indexOf(w,i+w.length);}});
 if(!marks.length)return s;marks.sort(function(a,b){return a[0]-b[0];});var out="",p=0;
 marks.forEach(function(m){if(m[0]<p)return;out+=esc(raw.slice(p,m[0]))+"<mark>"+esc(raw.slice(m[0],m[1]))+"</mark>";p=m[1];});return out+esc(raw.slice(p));}
var sel=null,scope="all",lim=24;
function dmap(){var m={};N.D.forEach(function(d){m[d.id]=d;});return m;}
function dt(x){try{return x.createdAt?N.gDate(x.createdAt):"";}catch(e){return "";}}

function chips(){var tc=document.getElementById("asx-tc");var cnt={};N.items.forEach(function(x){cnt[x.teacher_id]=(cnt[x.teacher_id]||0)+1;});
 var ts=N.teachers.slice().sort(function(a,b){return (cnt[b.id]||0)-(cnt[a.id]||0);});
 var h='<button type="button" data-st="" aria-pressed="'+(!sel)+'"><i style="--c:#D9A441;color:#2A1C00">✦</i>كل المعلمات <small>'+ar(N.teachers.length)+'</small></button>';
 h+=ts.map(function(t){return '<button type="button" data-st="'+esc(t.id)+'" aria-pressed="'+(sel===t.id)+'"><i style="--c:'+colOf(t.id)+'">'+esc(ini(t.name))+'</i>'+esc(t.name)+' <small>'+ar(cnt[t.id]||0)+'</small></button>';}).join("");
 if(tc.innerHTML!==h)tc.innerHTML=h;}

function itemCard(x,ws,dm,tn){var d=dm[x.domain]||{};var nf=(x.files||[]).length;
 return '<button type="button" class="asx-o" style="--c:'+esc(d.c||"#D9A441")+'" data-item="'+esc(x.id)+'"><span class="e">📄</span><span class="t"><b>'+hl(x.title||"شاهد",ws)+'</b><small>'+(sel?"":esc(tn[x.teacher_id]||"")+" · ")+esc(d.name||"")+(dt(x)?" · "+esc(dt(x)):"")+(nf?" · 📎 "+ar(nf):"")+'</small></span><span class="go">عرض</span></button>';}

function paint(){var r=document.getElementById("asx-r");if(!r)return;var q=document.getElementById("asx-q").value;
 document.getElementById("asx-x").hidden=!q;chips();
 document.querySelectorAll("#asx-sc [data-sc]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.sc===scope);});
 var t=nrm(q).trim(),ws=t?t.split(/\s+/):[];var dm=dmap();var tn={};N.teachers.forEach(function(x){tn[x.id]=x.name;});
 var pool=sel?N.items.filter(function(x){return x.teacher_id===sel;}):N.items;
 var h="";
 if(sel){var T=N.teachers.find(function(x){return x.id===sel;})||{};var L=pool;var nf=L.reduce(function(n,x){return n+((x.files||[]).length);},0);
  var byD={};L.forEach(function(x){byD[x.domain]=(byD[x.domain]||0)+1;});var dIds=Object.keys(byD);
  h+='<div class="asx-p"><span class="av" style="--c:'+colOf(sel)+'">'+esc(ini(T.name))+'</span><div class="pn"><b>'+esc(T.name||"")+'</b><small>ملف المعلمة'+(ws.length?" — نتائج البحث داخل ملفها":"")+'</small></div>'+
   '<div class="st"><div><b>'+ar(L.length)+'</b><span>شاهد</span></div><div><b>'+ar(nf)+'</b><span>مرفق</span></div><div><b>'+ar(dIds.length)+'</b><span>مجال</span></div></div>'+
   '<button type="button" class="op" data-t="'+esc(sel)+'">فتح ملفها كاملًا ←</button></div>';
  if(!ws.length){
   h+=dIds.length?'<div class="asx-dm">'+N.D.filter(function(d){return byD[d.id];}).map(function(d){return '<button type="button" style="--c:'+esc(d.c||"#D9A441")+'" data-sd="'+esc(d.id)+'">'+esc(d.name)+' <em>'+ar(byD[d.id])+'</em></button>';}).join("")+'</div>':'';
   var rec=L.slice().sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0);});
   h+=rec.length?'<div class="asx-g">🕒 آخر ما أضافته <span>'+ar(rec.length)+'</span></div><div class="asx-gr">'+rec.slice(0,lim).map(function(x){return itemCard(x,ws,dm,tn);}).join("")+'</div>'+(rec.length>lim?'<button type="button" class="asx-more" data-more>عرض المزيد</button>':''):'<p class="asx-e">لم تُضف هذه المعلمة شواهد بعد</p>';
   r.innerHTML=h;return;}
 } else if(!ws.length){r.innerHTML='<p class="asx-e">✨ اختاري معلمة من الأسماء بالأعلى لتري ملفها، أو اكتبي كلمة للبحث عند كل المعلمات</p>';return;}
 var hit=function(s){s=nrm(s);return ws.every(function(w){return s.indexOf(w)>=0;});};
 var any=0;
 if(!sel&&(scope==="all"||scope==="t")){var ts=N.teachers.filter(function(x){return hit(x.name);});if(ts.length){any=1;var cnt={};N.items.forEach(function(x){cnt[x.teacher_id]=(cnt[x.teacher_id]||0)+1;});
  h+='<div class="asx-g">👩‍🏫 المعلمات <span>'+ar(ts.length)+'</span></div><div class="asx-gr">'+ts.slice(0,lim).map(function(x){return '<button type="button" class="asx-o" style="--c:'+colOf(x.id)+'" data-st="'+esc(x.id)+'"><span class="e">👩‍🏫</span><span class="t"><b>'+hl(x.name,ws)+'</b><small>'+ar(cnt[x.id]||0)+' شاهد · اضغطي لعرض ملفها هنا</small></span><span class="go">اختيار</span></button>';}).join("")+'</div>';}}
 if(scope==="all"||scope==="i"){var its=pool.filter(function(x){var d=dm[x.domain]||{};return hit([x.title,x.descr,x.kind,x.term,x.cls,d.name,scope==="i"?"":(x.files||[]).map(function(f){return f.name||"";}).join(" ")].join(" "));}).sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0);});
  if(its.length){any=1;h+='<div class="asx-g">📄 الشواهد <span>'+ar(its.length)+'</span></div><div class="asx-gr">'+its.slice(0,lim).map(function(x){return itemCard(x,ws,dm,tn);}).join("")+'</div>'+(its.length>lim?'<button type="button" class="asx-more" data-more>عرض المزيد</button>':'');}}
 if(scope==="f"){var fs=[];pool.forEach(function(x){(x.files||[]).forEach(function(f){if(hit(f.name||""))fs.push([f,x]);});});
  if(fs.length){any=1;h+='<div class="asx-g">📎 الملفات المرفقة <span>'+ar(fs.length)+'</span></div><div class="asx-gr">'+fs.slice(0,lim).map(function(p){var f=p[0],x=p[1],d=dm[x.domain]||{};var nm=f.name||"ملف";var ext=(nm.split(".").pop()||"").toLowerCase();var e=/pdf/.test(ext)?"📕":/png|jpe?g|webp|gif|heic/.test(ext)?"🖼️":/docx?|txt/.test(ext)?"📘":/xlsx?|csv/.test(ext)?"📗":/pptx?/.test(ext)?"📙":/mp4|mov/.test(ext)?"🎬":"📎";
   return '<button type="button" class="asx-o" style="--c:'+esc(d.c||"#D9A441")+'" data-item="'+esc(x.id)+'"><span class="e">'+e+'</span><span class="t"><b>'+hl(nm,ws)+'</b><small>'+esc(x.title||"")+(sel?"":" · "+esc(tn[x.teacher_id]||""))+'</small></span><span class="go">فتح</span></button>';}).join("")+'</div>'+(fs.length>lim?'<button type="button" class="asx-more" data-more>عرض المزيد</button>':'');}}
 if(!any)h+='<p class="asx-e">لا توجد نتائج بهذه الكلمة'+(sel?" في ملف هذه المعلمة":"")+'، جرّبي كلمة أخرى</p>';
 r.innerHTML=h;}

var qi=document.getElementById("asx-q");
qi.addEventListener("input",function(){lim=24;paint();});
document.getElementById("asx-x").addEventListener("click",function(e){e.preventDefault();qi.value="";lim=24;paint();qi.focus();});
box.addEventListener("click",function(e){
 var c=e.target.closest("[data-st]");if(c){e.preventDefault();var id=c.dataset.st||null;sel=(id&&sel===id&&c.closest("#asx-tc"))?null:id;lim=24;if(c.classList.contains("asx-o"))qi.value="";paint();
  if(sel){var on=box.querySelector('#asx-tc [aria-pressed="true"]');if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});}return;}
 var s=e.target.closest("[data-sc]");if(s){scope=s.dataset.sc;lim=24;paint();return;}
 var dd=e.target.closest("[data-sd]");if(dd&&sel){N.setT(sel);N.openDomain(dd.dataset.sd);return;}
 if(e.target.closest("[data-more]")){lim+=24;paint();return;}});
var sig="";
function tick(){var on=!!N.adminPin;box.hidden=!on;if(!on){sel=null;return;}
 var s=N.items.length+"|"+N.teachers.length;if(s!==sig){sig=s;if(sel&&!N.teachers.some(function(t){return t.id===sel;}))sel=null;paint();}}
setInterval(tick,900);tick();
})();
