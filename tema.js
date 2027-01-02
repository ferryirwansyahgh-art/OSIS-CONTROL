(() => {
const $=s=>document.querySelector(s), app=$("#app"), isi=$("#isi");
const P={"Pengumuman":"M4 10v4h4l8 5V5l-8 5zM19 9v6","Kas OSIS":"M3 7h18v12H3zM3 10h18M16 15h2","Anggota":"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-7 12-7 12 0M17 10a3 3 0 0 0 0-6M17 14c3 0 4 2 4 5","Saran":"M4 5h16v11H9l-5 4z","Rekap":"M5 20V10M12 20V4M19 20v-7","Izin":"M6 3h9l4 4v14H6zM9 12h7M9 16h5","Program":"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z","Foto":"M4 7h4l2-3h4l2 3h4v13H4zM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"};
const NAMA={"Catat cicilan kas":["Cicilan kas","Kas OSIS"],"Lihat profil anggota dan rekap":["Profil anggota","Anggota"],"Kas OSIS":["Kas OSIS","Kas OSIS"],"Kelola pengumuman":["Pengumuman","Pengumuman"],"Semua pengumuman":["Pengumuman","Pengumuman"],"Rekap kehadiran":["Rekap hadir","Rekap"],"Persetujuan anggota":["Persetujuan","Anggota"],"Riwayat aktivitas":["Riwayat","Rekap"],"Atur pengurus":["Atur pengurus","Anggota"],"Usulkan pengganti":["Usulkan","Anggota"],"Kelola data":["Kelola data","Program"],"Foto profil":["Foto profil","Foto"],"Ganti sandi":["Ganti sandi","Izin"],"Kotak saran":["Kotak saran","Saran"]};
const css=`@import url("https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&display=swap");
html body{background:#0A1330!important;isolation:isolate}
body::before,body::after{content:"";position:fixed;z-index:-1;width:150vmax;height:150vmax;border-radius:50%;pointer-events:none}
body::before{left:-75vmax;top:-60vmax;background:radial-gradient(closest-side,#27418A,#27418A77 50%,transparent);animation:a1 20s ease-in-out infinite alternate}
body::after{right:-80vmax;bottom:-70vmax;background:radial-gradient(closest-side,#1D4E89,#1D4E8955 50%,transparent);animation:a2 26s ease-in-out infinite alternate}
@keyframes a1{to{transform:translate(28vmax,30vmax)}}@keyframes a2{to{transform:translate(-30vmax,-28vmax)}}
#app>.atasbar,#app>.kepala,#app>footer{display:none!important}
#app.tanam #isi>:not(.rekapku){display:none!important}
#hal{padding-top:16px}
.hd{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#F3E3BC;margin-bottom:12px}
.hd div{display:flex;align-items:center;gap:8px}.hd .logo{width:46px}.hd b{font:800 13px/1.35 Unbounded,system-ui}
.hd .nm{font-size:12px;text-align:right;display:block;line-height:1.35}.hd small,.hr small{display:block;font-weight:400;opacity:.8;font-size:10px}
.hd .pp{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #C9A24B;background:#F3E3BC}
.hr{padding:16px;border-radius:20px;border:1px solid #C9A24B88;background:#ffffff14;color:#F3E3BC;margin-bottom:12px}
.bx{background:#FBF8F1;color:#14213D;border-radius:18px;margin-bottom:12px}
.hr .bx{margin:12px 0 0;padding:12px;text-align:center;font-size:12px}.bx em{font-style:normal;font-weight:700;color:#8C6A1F}.bx h2{font-size:17px;margin:4px 0}
.st{display:flex;gap:8px}.st .bx{flex:1;text-align:center;padding:9px 4px;font-size:10.5px}.st b{display:block;font-size:20px;color:#8C6A1F}
.gr{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 4px;padding:14px 6px}.gr h4{grid-column:1/-1;padding-left:8px;font-size:13px}
html .gr button{all:unset;text-align:center;font-size:10.5px;line-height:1.3;cursor:pointer}
.gr i{display:flex;width:46px;height:46px;margin:0 auto 6px;border-radius:50%;background:#14213D;border:1px solid #C9A24B;align-items:center;justify-content:center}
.gr svg{width:22px;height:22px;fill:none;stroke:#E8CB85;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
html .keluarBaru{width:100%;background:#FBF8F1;color:#B4234A;border-radius:30px;margin:0 0 12px}
.pw{text-align:center;color:#F3E3BC;border:1px solid #C9A24B;border-radius:16px;padding:12px;font-size:11px;line-height:1.8}.pw b{display:block;font-size:15px;color:#E8CB85}
.kartu,#form{background:#FBF8F1!important;color:#14213D}#isi h3{color:#F3E3BC}.kartu h3{color:#14213D!important}#isi>p.info,#isi>div>p.info,#isi .cek{color:#D9DEEF!important}
html nav{left:0;right:0;bottom:0;border-radius:0;background:#FBF8F1!important;border:0;border-top:1px solid #C9A24B;padding:0 2px}
html nav button{flex:1;margin:0;padding:20px 0;font-size:11px;border-radius:0;color:#6B7490}html nav button::before,html nav [data-h="program"]{display:none}
html nav button.aktif{background:none;color:#8C6A1F;font-weight:800}html nav [data-h="absensi"]{margin-right:76px}
html body #qr{position:fixed;z-index:20;left:50%;bottom:22px;width:68px;height:68px;margin:0 0 0 -34px;padding:15px;border-radius:50%;border:4px solid #FBF8F1;background:linear-gradient(135deg,#E8CB85,#B8903A)}
#ql{position:fixed;z-index:20;left:0;right:0;bottom:4px;text-align:center;font-size:10px;font-weight:800;color:#8C6A1F;pointer-events:none}`;
document.head.append(Object.assign(document.createElement("style"),{textContent:css}));
const hal=Object.assign(document.createElement("div"),{id:"hal"});isi.before(hal);
const nav=h=>$(`nav [data-h="${h}"]`);
let asli=false,data={},cari,lalu="";
const svg=k=>`<svg viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`;
function lewat(h,teks){
  clearInterval(cari);nav(h).click();asli=true;let n=0;
  cari=setInterval(()=>{const b=[...isi.querySelectorAll("button")].find(x=>x.textContent===teks);
    if(b){clearInterval(cari);b.click();gambar()}else if(++n>25)clearInterval(cari)},200);
}
function grup(judul,daftar){
  const g=document.createElement("div");g.className="bx gr";g.innerHTML=`<h4>${judul}</h4>`;
  daftar.forEach(([n,k,f])=>{const b=document.createElement("button");b.type="button";b.innerHTML=`<i>${svg(k)}</i>${n}`;b.onclick=f;g.append(b)});
  return g;
}
const dari=b=>[...NAMA[b.textContent],()=>{asli=true;gambar();b.click()}];
function gambar(){
  if(app.hidden)return;
  const h=$("nav button.aktif")?.dataset.h, tombol=[...isi.querySelectorAll(":scope > button")].filter(b=>NAMA[b.textContent]);
  const kartu=[...isi.querySelectorAll(":scope > .kartu")].find(k=>k.querySelector("h3")?.textContent.startsWith("Agenda terdekat"));
  if(kartu){
    const p=kartu.querySelectorAll("p"), [t,j]=(p[0]?.textContent||"").split(" • ");
    data.nama=kartu.querySelector("h3").textContent.replace(/^Agenda terdekat:?\s*/,"")||"Belum ada";
    data.tgl=j?new Date(t+"T00:00").toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short",year:"numeric"})+(j!=="00:00"?" • "+j:""):"";
    data.tempat=p[1]?.textContent||"";
    data.angka=[...isi.querySelectorAll(":scope > .angka .kartu")].map(k=>`<div class="bx"><b>${k.querySelector("b").textContent}</b>${k.querySelector("p").textContent}</div>`).join("");
  }
  const beranda=h==="beranda"&&!asli, profil=h==="profil"&&!asli;
  app.classList.toggle("tanam",beranda||profil);
  const foto=$(".kepala .avatar")?.src, logo="data:image/png;base64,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";
  const tanda=[h,asli,foto,$("#halo").textContent,tombol.map(b=>b.textContent),JSON.stringify(data)].join("|");
  if(tanda===lalu)return;lalu=tanda;
  hal.innerHTML=`<div class="hd"><div><img class="logo" src="${logo}" alt=""><b>MOBVA<br>SMART</b></div><div><span class="nm"></span>${foto?`<img class="pp" src="${foto}" alt="">`:""}</div></div>`;
  const nm=hal.querySelector(".nm");nm.textContent=$("#halo").textContent.replace(/^Halo, |!$/g,"");
  nm.append(Object.assign(document.createElement("small"),{textContent:$("#peran").textContent}));
  if(beranda){
    hal.insertAdjacentHTML("beforeend",`<div class="hr"><b>Mobva Smart</b><small>Multifungsi Operasional Berbasis Visi Aplikasi</small><div class="bx"><em>Agenda Terdekat</em><h2></h2><span></span></div></div><div class="st">${data.angka||""}</div>`);
    hal.querySelector(".hr h2").textContent=data.nama||"Memuat…";
    hal.querySelector(".hr span").textContent=[data.tgl,data.tempat].filter(Boolean).join(" · ");
    const m=tombol.map(dari);m.push(["Kotak saran","Saran",()=>lewat("profil","Kotak saran")]);
    hal.append(grup("Menu utama",m));
  }else if(h==="absensi"&&!asli){
    hal.append(grup("Menu absensi",[["Absen / Izin","Izin",()=>isi.scrollIntoView({behavior:"smooth"})],["Rekap saya","Rekap",()=>lewat("beranda","Rekap saya")],["Rekap hadir","Rekap",()=>lewat("profil","Rekap kehadiran")]]));
  }else if(h==="agenda"&&!asli){
    hal.append(grup("Menu agenda",[["Program","Program",()=>nav("program").click()]]));
  }else if(profil){
    const akun=["Foto profil","Ganti sandi","Kotak saran"];
    const urus=tombol.filter(b=>!akun.includes(b.textContent));
    if(urus.length)hal.append(grup("Pengurus",urus.map(dari)));
    hal.append(grup("Akun",tombol.filter(b=>akun.includes(b.textContent)).map(dari)));
    const k=Object.assign(document.createElement("button"),{type:"button",className:"keluarBaru",textContent:"Keluar"});
    k.onclick=()=>[...isi.querySelectorAll("button")].find(b=>b.textContent==="Keluar")?.click();
    hal.append(k);
    hal.insertAdjacentHTML("beforeend",'<div class="pw">Developer Mobva Utama Group<br>Proudly powered by Managed<b>Ferry Irwansyah</b>(Pendiri MOBVA) · © 2027</div>');
  }
}
const q=Object.assign(document.createElement("button"),{id:"qr",type:"button",ariaLabel:"Absen QR"});
q.innerHTML='<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#0A1330" stroke-width="2"><path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M7 7h4v4H7zM13 7h4v4h-4zM7 13h4v4H7zM13 13h4v4h-4z"/></svg>';
q.onclick=()=>{clearInterval(cari);nav("absensi").click();asli=false;gambar();let n=0;
  cari=setInterval(()=>{const b=[...isi.querySelectorAll("button")].find(x=>x.textContent==="Pindai QR");
    if(b){clearInterval(cari);b.click()}else if(++n>20){clearInterval(cari);alert("Belum ada kegiatan hari ini yang perlu diabsen.")}},300)};
app.append(q,Object.assign(document.createElement("div"),{id:"ql",textContent:"Absen QR"}));
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{clearInterval(cari);asli=false;lalu="";gambar()}));
addEventListener("popstate",()=>{asli=false;lalu="";setTimeout(gambar)});
new MutationObserver(gambar).observe(isi,{childList:true,subtree:true});
new MutationObserver(gambar).observe(app,{attributes:true,attributeFilter:["hidden"]});
new MutationObserver(gambar).observe($(".kepala"),{childList:true});
gambar();
})();

// ===== NOIR GOLD (hanya tampilan) =====
document.head.append(Object.assign(document.createElement("style"),{textContent:`
:root{--bg:#0E0E10;--sf:#1A1A1D;--tx:#F4EFE6;--au:#C9A24B;--rd:#8A8478;--gr:#2C2C31;color-scheme:dark}
html body{background:var(--bg)!important;color:var(--tx)}body::before,body::after{display:none!important}
html body,html button,html input,html select,html textarea{font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif}
html .hd,html .hr,html .gr h4,html #isi h3,html #gerbang,html #gerbang h2{color:var(--tx)}
html .hd .pp,html .avatar{border-color:var(--au);background:var(--sf)}
html .bx,html .kartu,html #form,html #ingatkan>*,html .pw{background:var(--sf)!important;color:var(--tx)!important;border:1px solid var(--gr)!important;box-shadow:0 4px 14px #0004!important;backdrop-filter:none}
html #ingatkan{background:var(--sf);color:var(--tx);border:1px solid var(--au)}
html .hr{background:var(--sf);border:1px solid var(--gr);border-top:2px solid var(--au)}html .hr .bx{background:var(--bg)!important}
html .bx em,html .st b,html .angka b,html .pw b,html .wadah footer b{color:var(--au)!important}
html .gr i{background:var(--bg);border-color:var(--gr)}html .gr svg{stroke:var(--au)}
html .hd small,html .hr small,html .st .bx,html .kartu h3~.info,html .kartu .info,html #isi>p.info,html #isi>div>p.info,html #isi .cek,html #gerbang .sub{color:var(--rd)!important}
html .kartu h3{color:var(--tx)!important}
html input,html select,html textarea{background:var(--bg)!important;color:var(--tx)!important;border:1px solid var(--gr)!important}
html input:focus,html select:focus,html textarea:focus{border-color:var(--au)!important;outline:none}
html button,html #isi button.warna{background:var(--au)!important;color:var(--bg)!important;border:1px solid var(--au)!important;box-shadow:none!important;transition:filter .2s,transform .2s}
html button:hover{filter:brightness(1.1)}
html button.teks,html #sambut button.teks{background:var(--sf)!important;color:var(--tx)!important;border-color:var(--gr)!important}
html .gr button{background:none!important;color:var(--tx)!important;border:0!important}
html .keluarBaru{background:var(--sf)!important;color:#E58A8A!important;border-color:var(--gr)!important}
html #form #lihat,html #form #lupa{background:none!important;color:var(--au)!important;border:0!important}
html .lencana{background:var(--bg);color:var(--au);border:1px solid var(--gr)}
html nav{background:var(--bg)!important;border:0!important;border-top:1px solid var(--gr)!important;backdrop-filter:none}
html nav button,html nav button.aktif{background:none!important;border:0!important;color:var(--rd)!important}html nav button.aktif{color:var(--au)!important}
html body #qr{background:var(--au)!important;border:4px solid var(--bg)!important}#qr svg{stroke:var(--bg)}html #ql{color:var(--au)}
html .wadah footer,html #sambut small{background:var(--sf)!important;color:var(--tx)!important;border:1px solid var(--gr)!important;box-shadow:none!important}
html #sambut,html #intro,html #sapa4{background:var(--bg)}html #sambut .tengah{background:var(--sf);border-color:var(--gr)}
html #sapa4 stop{stop-color:var(--au)}html #sapa4 svg,html #intro .m{filter:none}html #sapa4 path{stroke:var(--au)}
html #sapa4 p b,html #intro b,html #intro .ajak,html #sapa4 .ajak{color:var(--au)!important;text-shadow:none}
@media(min-width:700px){html nav{max-width:440px;margin:auto}}
`}));
