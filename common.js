const B = window.SHOWROOM;
const KEY = "showroom.cars.v2";
function loadCars(){ try{const s=localStorage.getItem(KEY); if(s) return JSON.parse(s);}catch(e){} return JSON.parse(JSON.stringify(window.SEED_CARS)); }
function saveCars(c){ try{localStorage.setItem(KEY,JSON.stringify(c));}catch(e){alert("المساحة امتلأت. صغّر الصور.");} }
function resetCars(){ localStorage.removeItem(KEY); }
const nf = new Intl.NumberFormat("ar-EG");
const df = new Intl.DateTimeFormat("ar-EG",{day:"numeric",month:"long",year:"numeric"});
function dateAr(iso){ if(!iso) return ""; const d=new Date(String(iso)+"T00:00:00"); return isNaN(d) ? String(iso) : df.format(d); }
const fmt = n => nf.format(n);
function waLink(car){
  const pp = car && !car.priceOnRequest ? ` (${fmt(car.price)} جنيه)` : "";
  const t = car ? `السلام عليكم، مهتم بـ ${car.make} ${car.model} ${car.year}${pp} المعروضة عندكم.` : `السلام عليكم، عايز أستفسر عن السيارات المتاحة.`;
  return `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(t)}`;
}
function logoHTML(){
  return B.logoImage ? `<img class="logo-img" src="${B.logoImage}" alt="${B.name}">` : `<span class="logo-mark">${B.logoLetter||"م"}</span>`;
}
function branchText(){ return (B.branches||[]).join(" · "); }
function applyBrand(){
  document.title = document.title.replace("{name}", B.name);
  document.querySelectorAll("[data-brand-logo]").forEach(e=>e.innerHTML=logoHTML());
  document.querySelectorAll("[data-brand-name]").forEach(e=>e.textContent=B.name);
  document.querySelectorAll("[data-brand-alt]").forEach(e=>{if(B.nameAlt)e.textContent=B.nameAlt;else e.remove()});
  document.querySelectorAll("[data-fb]").forEach(e=>{if(B.facebook)e.href=B.facebook;else e.remove()});
  document.querySelectorAll("[data-updated]").forEach(e=>{ if(B.updatedAt){e.textContent="آخر تحديث: "+dateAr(B.updatedAt)} else {e.remove()} });
  document.querySelectorAll("[data-branches]").forEach(e=>e.textContent=branchText());
  document.querySelectorAll("[data-branches-label]").forEach(e=>e.textContent="فروعنا: "+branchText());
  document.querySelectorAll("[data-branch-count]").forEach(e=>e.textContent=nf.format((B.branches||[]).length));
  document.querySelectorAll("[data-brand-tagline]").forEach(e=>e.textContent=B.tagline);
  document.querySelectorAll("[data-brand-city]").forEach(e=>e.textContent=B.city);
  document.querySelectorAll("[data-brand-address]").forEach(e=>e.textContent=B.address);
  document.querySelectorAll("[data-brand-hours]").forEach(e=>e.textContent=B.hours);
  document.querySelectorAll("[data-wa]").forEach(e=>e.href=waLink());
  if(B.demo){const d=document.createElement("div");d.className="demo-bar";d.textContent="نسخة تجريبية: السيارات والأسعار وهمية";document.body.prepend(d);}
}
