"use strict";
const sections = [
  {id:"home",label:"Muka Depan",icon:"home",accent:"#148c6c",dark:"#07523f",light:"#d9f4ea",mid:"#82cfb3",bottom:"#a8e7dd",glow:"#f5fff7",shadow:"#165e52"},
  {id:"admin",label:"Pengurusan dan Pentadbiran",icon:"network",accent:"#2468be",dark:"#123e7f",light:"#d7eafa",mid:"#87b7e6",bottom:"#bad9ed",glow:"#f1f9ff",shadow:"#235d94"},
  {id:"curriculum",label:"Kurikulum",icon:"book",accent:"#8050bd",dark:"#4a237c",light:"#e9def8",mid:"#bfa4ed",bottom:"#ded3f6",glow:"#f8f1ff",shadow:"#6742a0"},
  {id:"affairs",label:"Hal Ehwal Murid",icon:"users",accent:"#0b9b9c",dark:"#075b60",light:"#d3f3f0",mid:"#77d2d1",bottom:"#b5e9e3",glow:"#f0fffc",shadow:"#167e83"},
  {id:"co",label:"Kokurikulum",icon:"trophy",accent:"#b98220",dark:"#74480a",light:"#faebcc",mid:"#edc878",bottom:"#f8dfc3",glow:"#fff8e8",shadow:"#9b782e"},
  {id:"afternoon",label:"PK Petang",icon:"clock",accent:"#ca6353",dark:"#8b332d",light:"#ffdfd7",mid:"#f3a49a",bottom:"#f9d6b9",glow:"#fff4ed",shadow:"#ac5b51"},
  {id:"other",label:"Lain-lain",icon:"grid",accent:"#54738c",dark:"#28465e",light:"#dfe8f1",mid:"#a4b8ce",bottom:"#c9d8e6",glow:"#f4f8fc",shadow:"#466786"}
];
const strokes={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 network:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="12" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v9M5 16.5v-4h14v4"/>',
 book:'<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1zM12 5v15"/>',
 users:'<path d="M16 20v-2c0-3-2-5-4-5s-4 2-4 5v2M3 20v-2c0-3 1.5-4.5 4-5M21 20v-2c0-3-1.5-4.5-4-5"/><circle cx="12" cy="7" r="3.2"/><circle cx="5.4" cy="9.2" r="2.3"/><circle cx="18.6" cy="9.2" r="2.3"/>',
 trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0V3zM7 5H3v3a5 5 0 0 0 5 5M17 5h4v3a5 5 0 0 1-5 5M12 15v5M8 21h8"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 3"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5M17 3v5M3 10h18"/>',
 pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.7"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 file:'<path d="M13 3H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10zM13 3v7h7"/><path d="m9 15 2-2a2 2 0 0 1 3 3l-1 1m2-3 1-1a2 2 0 0 1 3 3l-2 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 open:'<path d="M12 5H5v14h14v-7M13 5h6v6M19 5l-9 9"/>',
 edit:'<path d="m4 16 13-13 4 4L8 20l-5 1zM14 6l4 4"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 expand:'<path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5"/>',
 shrink:'<path d="M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5"/>',
 link:'<path d="M10 14l4-4M8 16l-1 1a4 4 0 1 1-6-6l4-4a4 4 0 0 1 6 0M16 8l1-1a4 4 0 1 1 6 6l-4 4a4 4 0 0 1-6 0"/>'
};
function icon(name, cls){const span=document.createElement("span"); if(cls)span.className=cls;span.setAttribute("aria-hidden","true");span.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(strokes[name]||strokes.grid)+'</svg>';return span.firstElementChild;}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function btn(cls,label,iconName,handler){const b=el("button",cls);b.type="button";if(iconName)b.append(icon(iconName));if(label)b.append(el("span","",label));if(handler)b.addEventListener("click",handler);return b;}
function anchor(cls,label,iconName,href,target){const a=el("a",cls);a.href=href;if(target){a.target=target;a.rel="noopener noreferrer";}if(iconName)a.append(icon(iconName));a.append(el("span","",label));return a;}
const $=id=>document.getElementById(id);
const tabs=$("tabs"),dots=$("dots"),activeCard=$("activeCard"),leftCard=$("leftCard"),rightCard=$("rightCard"),carousel=$("carousel");
let active=0,materials={},loadState="loading",manageMode=false,loading=false,lastLoad=0,toastTimer=null;
const assetFiles={"logo":{"filename":"logo.webp","cutout":true},"deva":{"filename":"deva.webp","cutout":true},"rohana":{"filename":"rohana.webp","cutout":true},"mazlina":{"filename":"mazlina.webp","cutout":true},"iam":{"filename":"iam.webp","cutout":true},"vasantha":{"filename":"vasantha.webp","cutout":true}};
const materialRows={admin:2,curriculum:3,affairs:4,co:5,afternoon:6,other:7};
const SHEET_ID="1N-oq_FsHlsYXcjdLlcQQtst5bgdw8Ifcn4Di7WNs01A",SHEET_GID="1512276732";
const SHEET_EDIT_URL="https://docs.google.com/spreadsheets/d/"+SHEET_ID+"/edit?gid="+SHEET_GID;
function applyTheme(section){document.body.dataset.theme=section.id;for(const key of ["accent","dark","light","mid","bottom","glow","shadow"])document.body.style.setProperty("--"+key,section[key]);document.body.style.setProperty("--text",section.dark);document.querySelector('meta[name="theme-color"]').content=section.light;}
function setSide(card,section){for(const key of ["accent","dark","mid"])card.style.setProperty("--side-"+key,section[key]);card.replaceChildren();const block=el("span","side-content");block.append(icon(section.icon),el("strong","",section.label));card.append(block);card.setAttribute("aria-label","Pergi ke "+section.label);}
function notify(message){const toast=$("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3600);}
function infoCard(iconName,label,value){const card=el("div","info-card"); card.append(icon(iconName));const text=el("div","info-text");text.append(el("span","label",label),el("strong","",value));card.append(text);return card;}
function assetImage(assetKey,alt,cls){const asset=assetFiles[assetKey];if(!asset)return null;const img=el("img",cls);img.src="./assets/"+encodeURIComponent(asset.filename);img.alt=alt;img.decoding="async";return img;}
function renderHome(){const wrap=el("div","home-content");const crest=assetImage("logo","Logo rasmi SMK Convent Klang","school-logo");if(crest)wrap.append(crest);else wrap.append(el("div","logo-placeholder","Logo sekolah"));wrap.append(el("p","school-name","SMK CONVENT KLANG"));const title=el("h1","home-title","MESYUARAT PERDANA GURU DAN AKP");title.append(el("span","","BIL 1/2027"));wrap.append(title);const photos=el("div","portraits");const people=[["deva","Deva Mary","outer"],["rohana","Rohana",""],["mazlina","Mazlina","central"],["iam","Iam Nurlin",""],["vasantha","Vasanthadevi","outer"]];let missing=0;for(const [key,name,style] of people){const person=el("div","person "+style);const photo=assetImage(key,name,"");if(photo){if(!assetFiles[key].cutout)person.classList.add("original");person.append(photo);}else{missing++;const ph=el("div","placeholder-person");ph.setAttribute("role","img");ph.setAttribute("aria-label","Ruang gambar pentadbir");person.append(ph);}photos.append(person);}wrap.append(photos);if(missing)wrap.append(el("p","asset-note","Gambar rasmi pentadbir belum dimasukkan."));const meta=el("div","meeting-info");meta.append(infoCard("calendar","Tarikh","30 Disember 2026"),infoCard("clock","Masa","7.30 pagi – 4.30 petang"),infoCard("pin","Tempat","Bilik Seminar SMK Convent Klang"));wrap.append(meta);return wrap;}
function renderSection(section){
 const wrap=el("div","section-content");
 const sym=el("div","section-symbol");sym.append(icon(section.icon));
 wrap.append(sym,el("h1","section-title",section.label),el("p","section-subtitle","Bahan Mesyuarat"));
 const area=el("div","material-area");const fileIcon=icon("file");fileIcon.classList.add("material-icon");area.append(fileIcon);
 const record=materials[section.id];const url=record?.url;
 if(loadState==="loading")area.append(el("p","","Memuatkan bahan mesyuarat…"));
 else if(record?.error)area.append(el("p","","Bahan mesyuarat tidak dapat dimuatkan."),btn("secondary-button","Cuba lagi",null,loadMaterials));
 else if(record?.invalid)area.append(el("p","","Pautan bahan belum sah."));
 else if(!url)area.append(el("p","","Belum ada pautan bahan mesyuarat"));
 const actions=el("div","material-actions");
 if(url&&loadState!=="loading")actions.append(anchor("open-material","Buka Bahan Mesyuarat","open",url,"_blank"));
 if(manageMode){
  actions.append(anchor(url?"secondary-button":"primary-button",url?"Ubah atau Padam Pautan":"Tambah Pautan Google Drive",url?"edit":"plus",SHEET_EDIT_URL+"&range=B"+materialRows[section.id],"_blank"));
 }
 if(actions.childElementCount)area.append(actions);
 if(manageMode)area.append(el("p","manage-note","Tampal atau kosongkan pautan di sel hijau Google Sheets. Perubahan disimpan secara automatik. Kembali ke laman ini atau tekan Muat semula untuk memuatkan pautan terkini."));
 wrap.append(area);return wrap;
}
function renderSession(){
 const container=$("sessionControl");container.replaceChildren();
 const panel=el("div","admin-panel");
 const control=btn("admin-link",manageMode?"Tutup pengurusan":"Urus bahan","lock",()=>{
   manageMode=!manageMode;renderSession();
   if(manageMode&&active===0)go(1);else render();
 });
 control.setAttribute("aria-pressed",String(manageMode));
 if(manageMode)panel.append(anchor("admin-link","Google Sheets","edit",SHEET_EDIT_URL,"_blank"),btn("admin-link","Muat semula",null,()=>loadMaterials()));
 panel.append(control);container.append(panel);
}
function render(opts={}){const section=sections[active];applyTheme(section);activeCard.setAttribute("aria-labelledby","tab-"+section.id);activeCard.replaceChildren(section.id==="home"?renderHome():renderSection(section));setSide(leftCard,sections[(active+sections.length-1)%sections.length]);setSide(rightCard,sections[(active+1)%sections.length]);Array.from(tabs.children).forEach((b,i)=>{b.setAttribute("aria-selected",String(i===active));b.tabIndex=i===active?0:-1;});Array.from(dots.children).forEach((b,i)=>{b.classList.toggle("active",i===active);b.setAttribute("aria-current",i===active?"true":"false");});if(opts.animate){activeCard.style.setProperty("--enter",(opts.direction>0?"18px":"-18px"));activeCard.classList.remove("enter");void activeCard.offsetWidth;activeCard.classList.add("enter");}if(opts.scrollTab){const current=tabs.children[active];if(current)current.scrollIntoView({behavior:"smooth",block:"nearest",inline:"nearest"});}}
function go(index){const newIndex=(index+sections.length)%sections.length;if(newIndex===active)return;const from=active;active=newIndex;const direction=(newIndex-from+sections.length)%sections.length<=Math.floor(sections.length/2)?1:-1;render({animate:true,direction,scrollTab:true});}
sections.forEach((section,i)=>{const b=btn("tab",null,section.icon,()=>go(i));b.dataset.section=section.id;b.id="tab-"+section.id;b.setAttribute("role","tab");b.setAttribute("aria-controls","activeCard");b.append(el("span","tab-name",section.label));for(const key of ["accent","dark","light","mid"])b.style.setProperty("--tab-"+key,section[key]);tabs.append(b);const dot=btn("dot",null,null,()=>go(i));dot.setAttribute("aria-label","Pilih "+section.label);dot.title=section.label;dots.append(dot);});
$("prev").append(icon("left"));$("next").append(icon("right"));$("prev").onclick=()=>go(active-1);$("next").onclick=()=>go(active+1);leftCard.onclick=()=>go(active-1);rightCard.onclick=()=>go(active+1);
document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==="ArrowLeft"){e.preventDefault();go(active-1);if(e.target.closest&&e.target.closest(".glass-tabs"))tabs.children[active].focus();}if(e.key==="ArrowRight"){e.preventDefault();go(active+1);if(e.target.closest&&e.target.closest(".glass-tabs"))tabs.children[active].focus();}});
let pointer=null;carousel.addEventListener("pointerdown",e=>{if(e.target.closest("button,a,input"))return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};});carousel.addEventListener("pointerup",e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.35)go(active+(dx<0?1:-1));});carousel.addEventListener("pointercancel",()=>pointer=null);
const fullscreen=$("fullscreen");function updateFullscreen(){fullscreen.replaceChildren(icon(document.fullscreenElement?"shrink":"expand"));fullscreen.setAttribute("aria-label",document.fullscreenElement?"Keluar skrin penuh":"Paparan skrin penuh");}if(!document.documentElement.requestFullscreen)fullscreen.hidden=true;else{updateFullscreen();fullscreen.addEventListener("click",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{notify("Paparan skrin penuh tidak tersedia pada peranti ini.");}});document.addEventListener("fullscreenchange",updateFullscreen);}
function checkedDriveUrl(input){try{const u=new URL(String(input).trim());return u.protocol==="https:"&&["drive.google.com","docs.google.com"].includes(u.hostname)&&!u.username&&!u.password&&u.pathname!=="/"&&(!u.port||u.port==="443")?u.href:null;}catch{return null;}}
function readMaterial(value){
 const clean=String(value??"").trim();
 if(!clean||clean.startsWith("#"))return {};
 const url=checkedDriveUrl(clean);
 return url?{url}:{invalid:true};
}
function readSheetRecords(response){
 if(response?.status!=="ok"||!Array.isArray(response?.table?.rows))throw new Error("Google Sheets tidak dapat dibaca.");
 const byLabel=new Map();
 for(const row of response.table.rows){
   const label=String(row.c?.[0]?.v??"").trim().toLowerCase();
   if(label)byLabel.set(label,byLabel.has(label)?{error:true}:readMaterial(row.c?.[1]?.v));
 }
 return Object.fromEntries(sections.filter(section=>section.id!=="home").map(section=>[section.id,byLabel.get(section.label.toLowerCase())??{error:true}]));
}
function requestSheet(){
 return new Promise((resolve,reject)=>{
   const callback="__meetingSheetResponse_"+Date.now();
   const script=document.createElement("script");
   const url=new URL("https://docs.google.com/spreadsheets/d/"+SHEET_ID+"/gviz/tq");
   url.searchParams.set("gid",SHEET_GID);
   url.searchParams.set("range","A1:B7");
   url.searchParams.set("headers","1");
   url.searchParams.set("tqx","out:json;responseHandler:"+callback);
   url.searchParams.set("_",String(Date.now()));
   let timer;
   const cleanup=()=>{clearTimeout(timer);script.remove();delete window[callback];};
   window[callback]=response=>{cleanup();resolve(response);};
   script.onerror=()=>{cleanup();reject(new Error("Google Sheets tidak dapat dicapai."));};
   script.async=true;script.referrerPolicy="no-referrer";script.src=url.href;
   timer=setTimeout(()=>{cleanup();reject(new Error("Masa menunggu Google Sheets tamat."));},12000);
   document.head.append(script);
 });
}
async function loadMaterials(){
 if(loading)return;loading=true;lastLoad=Date.now();loadState="loading";render();
 try{materials=readSheetRecords(await requestSheet());}
 catch{materials=Object.fromEntries(Object.keys(materialRows).map(id=>[id,{error:true}]));}
 finally{loadState="ready";loading=false;render();}
}
function refreshOnReturn(){if(document.visibilityState==="visible"&&Date.now()-lastLoad>3000)loadMaterials();}
document.addEventListener("visibilitychange",refreshOnReturn);
window.addEventListener("focus",refreshOnReturn);
render();renderSession();loadMaterials();
