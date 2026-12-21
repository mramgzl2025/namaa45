/* ---- v14: شريط «أضيفي نماء لشاشة جوالك» (يظهر على الجوال فقط) ---- */
(function(){
var KEY="namaa_a2hs_off";
function off(){try{return localStorage.getItem(KEY)==="1"||sessionStorage.getItem(KEY)==="1";}catch(e){return false;}}
var ua=navigator.userAgent||"";
var ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var android=/Android/i.test(ua);
var standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
if(!(ios||android)||standalone||off())return;
var st=document.createElement("style");
st.textContent=".a2hs{position:fixed;inset-inline:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9999;max-width:460px;margin-inline:auto;background:#151B3D;color:#fff;border:2px solid #D9A441;border-radius:20px;padding:14px 16px 12px;box-shadow:0 14px 34px rgba(10,14,40,.45);font-family:\"Tajawal\",Tahoma,sans-serif;direction:rtl}"+
".a2hs h3{margin:0 0 4px;font-family:\"El Messiri\",\"Tajawal\",sans-serif;font-size:19px;color:#FFF1C4;display:flex;align-items:center;gap:8px}"+
".a2hs h3 img{width:34px;height:34px;border-radius:9px}"+
".a2hs p{margin:0 0 8px;font-size:14.5px;color:#E3E6F5}"+
".a2hs ol{margin:0 0 10px;padding-inline-start:22px;font-size:15px;font-weight:700;line-height:1.9}"+
".a2hs ol b{color:#F3C76E}"+
".a2hs .ic{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:6px;background:rgba(255,255,255,.14);vertical-align:-6px;margin-inline:3px}"+
".a2hs .ic svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"+
".a2hs .bt{display:flex;gap:8px;justify-content:flex-end}"+
".a2hs button{border:0;border-radius:12px;padding:8px 14px;font:inherit;font-weight:800;font-size:14px;cursor:pointer}"+
".a2hs .ok{background:linear-gradient(120deg,#F7DFA4,#D9A441);color:#3E2A00}"+
".a2hs .no{background:rgba(255,255,255,.12);color:#fff}";
document.head.appendChild(st);
var share='<span class="ic"><svg viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/></svg></span>';
var dots='<span class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/></svg></span>';
var steps=ios
 ?'<li>افتحي نماء من متصفح <b>سفاري</b>.</li><li>اضغطي زر المشاركة '+share+' أسفل الشاشة.</li><li>اختاري <b>«إضافة إلى الشاشة الرئيسية»</b> ثم <b>«إضافة»</b>.</li>'
 :'<li>افتحي نماء من متصفح <b>كروم</b>.</li><li>اضغطي النقاط الثلاث '+dots+' أعلى الشاشة.</li><li>اختاري <b>«إضافة إلى الشاشة الرئيسية»</b> ثم <b>«إضافة»</b>.</li>';
function show(){if(off()||document.querySelector(".a2hs"))return;
 var b=document.createElement("div");b.className="a2hs";b.setAttribute("role","dialog");b.setAttribute("aria-label","إضافة نماء إلى شاشة الجوال");
 b.innerHTML='<h3><img src="icon-192.png" alt="">أضيفي نماء لشاشة جوالك 📱</h3><p>تفتحين ملفك بضغطة واحدة من أيقونة على جوالك، بدون البحث عن الرابط.</p><ol>'+steps+'</ol><div class="bt"><button type="button" class="no" data-a="never">لا، شكرًا</button><button type="button" class="ok" data-a="later">حسنًا، فهمت</button></div>';
 b.addEventListener("click",function(e){var t=e.target.closest("[data-a]");if(!t)return;try{if(t.dataset.a==="never")localStorage.setItem(KEY,"1");else sessionStorage.setItem(KEY,"1");}catch(x){}b.remove();});
 document.body.appendChild(b);}
setTimeout(show,5000);
})();
