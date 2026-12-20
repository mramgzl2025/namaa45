/* ---- v13: تصدير ملف إنجاز المعلمة (PDF) ونسخة كاملة من ملفاتها (ZIP) ---- */
(function(){
const st=document.createElement("style");st.textContent=`.xp{display:flex;flex-wrap:wrap;gap:12px;align-items:center;background:var(--surface);border:2px solid var(--gold);border-radius:20px;padding:14px 18px;margin-top:14px;box-shadow:0 6px 18px rgba(217,164,65,.15)}.xp-t{flex:1;min-width:220px;display:flex;flex-direction:column;gap:2px}.xp-t b{font-family:var(--f-display);font-size:19px}.xp-t span{color:var(--muted);font-size:14px}.xp-b{display:flex;gap:10px;flex-wrap:wrap}.xp .msg{flex-basis:100%;margin:0}.xp .msg:empty{display:none}.xp button[disabled]{opacity:.6;cursor:wait}`;document.head.appendChild(st);
const w=document.getElementById("who");if(w&&!document.getElementById("t-export")){w.insertAdjacentHTML("afterend",`<div class="xp" id="t-export"><div class="xp-t"><b>📥 نسخة من شواهدي</b><span>نزّلي ملف إنجازك مرتبًا، أو نسخة كاملة من ملفاتك لتحتفظي بها عندك.</span></div><div class="xp-b"><button type="button" class="btn btn-gold" id="xp-pdf"><svg><use href="#i-down"/></svg>ملف إنجازي PDF</button><button type="button" class="btn btn-primary" id="xp-zip"><svg><use href="#i-down"/></svg>نسخة من ملفاتي</button></div><p class="msg" id="xp-msg" role="status"></p></div>`);}
})();
(function(){
const N=window.N45;if(!N)return;const {tItems,SECTIONS,D,fileUrl,fmtDate,fullT,gDate,cleanDescr,ar,$}=N;
const XS={};function xLoad(src){if(!XS[src])XS[src]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>{delete XS[src];no(new Error("load"));};document.head.appendChild(s);});return XS[src];}
const PDFLIB="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js",JSZIPS="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
const SCHOOL="الثانوية الخامسة والأربعون";
const xUrl=f=>f.kind==="link"?(f.url||""):(f.path?fileUrl(f.path):(f.url||""));
const isImg=f=>(f.kind==="image"||f.kind==="barcode"||/^image\//.test(f.type||""))&&f.path;
const isPdf=f=>f.path&&(f.type==="application/pdf"||/\.pdf(\?|$)/i.test(f.path));
const clean=s=>String(s||"").replace(/[\\/:*?"<>|\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,70)||"ملف";
const dlBlob=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);};
function xMsg(t,err){const m=$("#xp-msg");if(!m)return;m.className="msg"+(err?" err":"");m.textContent=t||"";}
function xBusy(on){document.querySelectorAll("#t-export button").forEach(b=>b.disabled=on);}
function orderedItems(tid){const its=tItems(tid);const out=[];SECTIONS.forEach(s=>D.filter(d=>d.sec===s.id).forEach(d=>{const L=its.filter(x=>x.domain===d.id).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));if(L.length)out.push({s,d,L});}));
  const known=new Set(D.map(d=>d.id));const rest=its.filter(x=>!known.has(x.domain));if(rest.length)out.push({s:{n:"",name:"أخرى",c:"#6B6F8A"},d:{id:"_",name:"شواهد أخرى",c:"#6B6F8A"},L:rest});return out;}
async function getBytes(u){const r=await fetch(u);if(!r.ok)throw new Error("fetch");return new Uint8Array(await r.arrayBuffer());}
function imgFromBytes(bytes,type){return new Promise((ok,no)=>{const u=URL.createObjectURL(new Blob([bytes],{type:type||"image/jpeg"}));const i=new Image();i.onload=()=>{ok(i);setTimeout(()=>URL.revokeObjectURL(u),2000);};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("img"));};i.src=u;});}

/* ---------- PDF ---------- */
async function exportPdf(){
  const t=N.teachers.find(x=>x.id===N.curT);if(!t)return;xBusy(true);xMsg("جارٍ تجهيز ملف الإنجاز… قد يستغرق دقيقة أو أكثر، لا تغلقي الصفحة.");
  try{
    await xLoad(PDFLIB);try{await document.fonts.load('700 30px "Tajawal"');await document.fonts.load('700 40px "El Messiri"');}catch(e){}
    const {PDFDocument,PDFName,PDFString}=window.PDFLib;const doc=await PDFDocument.create();
    const PW=595.28,PH=841.89,W=1240,H=1754,M=100,BOT=H-130,K=PW/W,F='"Tajawal",Tahoma,sans-serif',FD='"El Messiri","Tajawal",Tahoma,sans-serif';
    const navy="#151B3D",gold="#D9A441",ink="#1E2350";
    let c,x,y,links=[],accent=navy,pageNo=0;
    const flush=async()=>{if(!c)return;const jpg=await new Promise(r=>c.toBlob(r,"image/jpeg",.85));const im=await doc.embedJpg(new Uint8Array(await jpg.arrayBuffer()));const p=doc.addPage([PW,PH]);p.drawImage(im,{x:0,y:0,width:PW,height:PH});
      if(links.length){const arr=links.map(l=>doc.context.register(doc.context.obj({Type:"Annot",Subtype:"Link",Rect:[l.x*K,PH-(l.y+l.h)*K,(l.x+l.w)*K,PH-l.y*K],Border:[0,0,0],A:{Type:"Action",S:"URI",URI:PDFString.of(l.u)}})));p.node.set(PDFName.of("Annots"),doc.context.obj(arr));}
      c=null;links=[];};
    const np=async(foot)=>{await flush();pageNo++;c=document.createElement("canvas");c.width=W;c.height=H;x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);x.strokeStyle=accent;x.lineWidth=5;x.strokeRect(36,36,W-72,H-72);x.strokeStyle=gold;x.lineWidth=2;x.strokeRect(48,48,W-96,H-96);
      if(foot!==false){x.direction="rtl";x.textAlign="center";x.font='700 22px '+F;x.fillStyle="#5A5F80";x.fillText("ملف إنجاز المعلمة "+t.name+" · "+SCHOOL+" · ملتقى نماء المهني",W/2,H-74);}y=M;};
    const wrap=(s,font,mw)=>{x.font=font;const out=[];String(s||"").split("\n").forEach(par=>{const ws=par.split(/\s+/).filter(Boolean);let cur="";ws.forEach(w=>{const tt=cur?cur+" "+w:w;if(x.measureText(tt).width>mw&&cur){out.push(cur);cur=w;}else cur=tt;});if(cur)out.push(cur);});return out;};
    const txt=async(s,size,wt,color,ind,font)=>{ind=ind||0;const lh=Math.round(size*1.75),f=wt+" "+size+"px "+(font||F);for(const l of wrap(s,f,W-2*M-ind)){if(y+lh>BOT)await np();x.font=f;x.fillStyle=color;x.direction="rtl";x.textAlign="right";x.fillText(l,W-M-ind,y+size*1.15);y+=lh;}};
    const band=async(s,size,col)=>{const f="800 "+size+"px "+FD;const ls=wrap(s,f,W-2*M-60);const hh=ls.length*size*1.55+34;if(y+hh+80>BOT)await np();x.fillStyle=col;x.beginPath();if(x.roundRect)x.roundRect(M,y,W-2*M,hh,22);else x.rect(M,y,W-2*M,hh);x.fill();x.fillStyle="#fff";x.font=f;x.direction="rtl";x.textAlign="right";ls.forEach((l,k)=>x.fillText(l,W-M-30,y+18+size*1.12+k*size*1.55));y+=hh+22;};
    const lnk=async(label,u)=>{if(y+86>BOT)await np();x.direction="rtl";x.textAlign="right";x.font="800 24px "+F;x.fillStyle=accent;x.fillText("◂ "+(label||"رابط"),W-M-20,y+28);x.direction="ltr";x.textAlign="right";x.font="500 19px Tahoma,sans-serif";x.fillStyle="#1D4ED8";let s=u;while(x.measureText(s).width>W-2*M-40&&s.length>20)s=s.slice(0,-4);if(s!==u)s+="…";x.fillText(s,W-M-20,y+62);links.push({x:M,y,w:W-2*M,h:78,u});y+=86;};
    const pic=async(im,cap)=>{let avail=BOT-y-(cap?54:10);if(avail<560){await np();avail=BOT-y-(cap?54:10);}if(cap)await txt(cap,22,"700","#3A3F66");const s=Math.min((W-2*M)/im.naturalWidth,avail/im.naturalHeight,1.8);const w=im.naturalWidth*s,h=im.naturalHeight*s,px=(W-w)/2;x.drawImage(im,px,y,w,h);x.strokeStyle="#D8DBEA";x.lineWidth=2;x.strokeRect(px,y,w,h);y+=h+26;};
    const groups=orderedItems(t.id);
    /* cover */
    accent=navy;await np(false);x.fillStyle=navy;x.fillRect(48,48,W-96,640);x.fillStyle=gold;x.fillRect(48,688,W-96,8);
    x.direction="rtl";x.textAlign="center";x.fillStyle=gold;x.font='700 34px '+F;x.fillText("ملتقى نماء المهني · "+SCHOOL,W/2,190);
    x.fillStyle="#FFF4D6";x.font='700 104px '+FD;x.fillText("ملف إنجاز المعلمة",W/2,380);
    x.fillStyle="#fff";x.font='800 62px '+FD;wrap(t.name,'800 62px '+FD,W-260).forEach((l,k)=>x.fillText(l,W/2,520+k*84));
    x.fillStyle=ink;x.font='700 30px '+F;x.fillText("تاريخ التصدير: "+gDate(Date.now()),W/2,790);
    y=860;x.font='800 40px '+FD;x.fillStyle=navy;x.fillText("فهرس المجالات",W/2,y+40);y+=90;
    let lastS=null;for(const g of groups){if(y+60>BOT)await np();if(g.s!==lastS){x.textAlign="right";x.font='800 30px '+FD;x.fillStyle=g.s.c||navy;x.fillText((g.s.n?g.s.n+". ":"")+g.s.name,W-M,y+32);y+=54;lastS=g.s;}
      x.textAlign="right";x.font='700 26px '+F;x.fillStyle=ink;x.fillText("◂ "+g.d.name,W-M-40,y+28);y+=46;}
    if(!groups.length){x.textAlign="center";x.font='700 28px '+F;x.fillStyle="#5A5F80";x.fillText("لا توجد شواهد مرفوعة بعد",W/2,y+30);}
    /* items */
    let done=0;const total=groups.reduce((n,g)=>n+g.L.length,0);
    for(const g of groups){accent=g.d.c||navy;
      for(const it of g.L){done++;xMsg("جارٍ تجهيز الشاهد "+ar(done)+" من "+ar(total)+"…");
        await np();await band(it.title||"بدون عنوان",34,accent);
        await txt((g.s.n?g.s.n+". ":"")+g.s.name+" · "+g.d.name+(it.kind?" · "+it.kind:""),23,"800",accent);
        const meta=[it.term,it.date?fmtDate(it.date):"",it.cls].filter(Boolean).join(" · ");if(meta)await txt(meta,22,"700","#3A3F66");
        if(it.createdAt)await txt("أُضيف في: "+fullT(it.createdAt),20,"700","#5A5F80");y+=6;
        const ds=cleanDescr(it);if(ds){await txt(ds,24,"600",ink);y+=8;}
        const pdfs=[];
        for(const f of (it.files||[])){const u=xUrl(f);const lbl=f.kind==="link"?"رابط":(f.name||"ملف");
          if(isImg(f)){try{const b=await getBytes(u);await pic(await imgFromBytes(b,f.type),"");}catch(e){if(u)await lnk(lbl,u);}if(f.kind==="barcode"&&f.url)await lnk("رابط الباركود",f.url);}
          else if(isPdf(f)){pdfs.push(f);await lnk(lbl+" (صفحاته في الصفحات التالية)",u);}
          else if(u)await lnk(lbl,u);}
        for(const f of pdfs){try{const b=await getBytes(xUrl(f));const src=await PDFDocument.load(b,{ignoreEncryption:true});await flush();const idx=src.getPageIndices().slice(0,80);const cp=await doc.copyPages(src,idx);cp.forEach(p=>doc.addPage(p));}catch(e){console.warn("pdf",e);}}
      }}
    await flush();
    const out=await doc.save();dlBlob(new Blob([out],{type:"application/pdf"}),"ملف-إنجاز-"+clean(t.name).replace(/\s+/g,"-")+".pdf");
    xMsg("تم تنزيل ملف الإنجاز ✓ احفظيه في مكان آمن (مثل Google Drive).");
  }catch(e){console.error(e);xMsg("تعذّر تجهيز ملف الإنجاز. تأكدي من الاتصال بالإنترنت وأعيدي المحاولة.",true);}finally{xBusy(false);}
}

/* ---------- ZIP ---------- */
async function exportZip(){
  const t=N.teachers.find(x=>x.id===N.curT);if(!t)return;xBusy(true);xMsg("جارٍ تجميع ملفاتك… لا تغلقي الصفحة.");
  try{await xLoad(JSZIPS);const zip=new window.JSZip();const root=zip.folder("شواهد "+clean(t.name));
    const groups=orderedItems(t.id);const lines=["فهرس شواهد المعلمة: "+t.name,SCHOOL+" · ملتقى نماء المهني","تاريخ التنزيل: "+gDate(Date.now()),""];
    let done=0,fails=0;const total=groups.reduce((n,g)=>n+g.L.reduce((m,it)=>m+(it.files||[]).length,0),0);
    for(const g of groups){const fo=root.folder(clean((g.s.n?g.s.n+"-":"")+g.d.name));lines.push("■ "+(g.s.name||"")+" — "+g.d.name);
      let k=0;for(const it of g.L){k++;const base=k+"- "+clean(it.title).slice(0,45);lines.push("  "+k+". "+(it.title||"")+(it.kind?" ("+it.kind+")":"")+(it.createdAt?" — أُضيف "+fullT(it.createdAt):""));
        const ds=cleanDescr(it);if(ds)lines.push("     "+ds.replace(/\n/g," "));
        let j=0;for(const f of (it.files||[])){j++;const u=xUrl(f);
          if(f.kind==="link"||!f.path){if(u)lines.push("     رابط: "+u);continue;}
          done++;xMsg("جارٍ تنزيل الملف "+ar(done)+" من "+ar(total)+"…");
          const ext=((f.name||f.path).match(/\.[A-Za-z0-9]{1,5}$/)||[""])[0]||(/^image\//.test(f.type||"")?".jpg":"");
          try{const b=await getBytes(u);fo.file(base+(it.files.length>1?" ("+j+")":"")+(f.name?" - "+clean(f.name.replace(/\.[A-Za-z0-9]{1,5}$/,"")).slice(0,35):"")+ext,b);lines.push("     ملف: "+(f.name||"مرفق"));}
          catch(e){fails++;lines.push("     ملف (تعذّر تنزيله، افتحيه من الرابط): "+u);}
          if(f.kind==="barcode"&&f.url)lines.push("     رابط الباركود: "+f.url);}
      }lines.push("");}
    root.file("فهرس الشواهد.txt","\ufeff"+lines.join("\r\n"));
    xMsg("جارٍ ضغط الملفات…");const blob=await zip.generateAsync({type:"blob"});
    dlBlob(blob,"شواهد-"+clean(t.name).replace(/\s+/g,"-")+".zip");
    xMsg(fails?"تم التنزيل ✓ لكن "+ar(fails)+" ملف لم يُنزَّل، وتجدين رابطه في «فهرس الشواهد».":"تم تنزيل نسخة ملفاتك ✓ احفظيها في مكان آمن (مثل Google Drive).");
  }catch(e){console.error(e);xMsg("تعذّر تجهيز النسخة. تأكدي من الاتصال بالإنترنت وأعيدي المحاولة.",true);}finally{xBusy(false);}
}
$("#xp-pdf").onclick=exportPdf;$("#xp-zip").onclick=exportZip;
})();
