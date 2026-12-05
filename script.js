const $ = (id) => document.getElementById(id);
const pages = ["page1","page2","page3"];
function showPage(n){pages.forEach((id,i)=>$(id).classList.toggle("active",i===n-1));}
const pass = $("passcode"), lock = $("lockWrap"), feedback = $("feedback");
function unlock(){
  if(pass.value.trim() !== "032310"){
    feedback.textContent = "Hmm, kodenya belum tepat. Coba ingat lagi ya, sayang ♡";
    feedback.classList.add("error"); pass.classList.remove("shake");
    void pass.offsetWidth; pass.classList.add("shake"); return;
  }
  feedback.textContent = "Gembok hati terbuka! ♡"; feedback.classList.remove("error");
  lock.querySelector(".heart-lock").classList.add("open");
  setTimeout(()=>{showPage(2);},850);
}
$("unlockBtn").addEventListener("click",unlock);
pass.addEventListener("keydown",e=>{if(e.key==="Enter")unlock();});
$("paperBtn").addEventListener("click",()=>{
  $("letter").classList.add("open");
  $("nextBtn").classList.add("show");
  $("paperBtn").classList.add("opened");
  $("paperBtn").querySelector("small").textContent="terbuka ♡";
});
$("nextBtn").addEventListener("click",()=>showPage(3));

const sweetWords = ["cantik","baik","manis","lembut","cerdas","hangat","gemas","tulus","ceria","istimewa","menawan","perhatian","sabar","kuat","indah","imut","hebat","nyaman","sempurna","berharga","menenangkan","penuhwarna","anggun","luar biasa","kesayangan","favorit","bersinar","meneduhkan","menggemaskan","unik","jujur","penyayang","romantis","berani","ceria","memesona","baik hati","berkilau","rumah","bahagia","istimewa","menguatkan","menyebalkan","lucu","manja","dewasa","pintar","elegan","menakjubkan","selalu"];
const planet = $("lovePlanet");
const emojis = ["💗","💖","💕","💘","💝","💞","❤️","🩷","💓","💟"];
// Fibonacci-sphere layout: hundreds of tiny hearts form a rounded planet.
const count = 190, golden = Math.PI*(3-Math.sqrt(5));
for(let i=0;i<count;i++){
  const y=1-(i/(count-1))*2;
  const radius=Math.sqrt(1-y*y);
  const theta=golden*i;
  const x=Math.cos(theta)*radius, z=Math.sin(theta)*radius;
  const px=50+x*47, py=50+z*47;
  const btn=document.createElement("button");
  btn.className="heart-chip"; btn.type="button";
  btn.textContent=emojis[i%emojis.length];
  btn.style.left=px+"%"; btn.style.top=py+"%";
  btn.style.transform=`translate(-50%,-50%) scale(${0.72+((z+1)/2)*.48})`;
  btn.style.zIndex=String(Math.round((z+1)*10));
  btn.style.animationDelay=(i%9)*-.3+"s";
  btn.setAttribute("aria-label","Hati "+(i+1));
  btn.addEventListener("click",()=>{
    const word=sweetWords[i%sweetWords.length];
    const pop=$("wordPop"); pop.textContent=word; pop.classList.add("show");
    clearTimeout(window.wordTimer); window.wordTimer=setTimeout(()=>pop.classList.remove("show"),1250);
  });
  planet.appendChild(btn);
}
const audio=$("bgMusic"), musicToggle=$("musicToggle");
musicToggle.addEventListener("click",async()=>{
  if(audio.paused){
    try{await audio.play();musicToggle.innerHTML="♫ <span>Musik menyala</span>";}
    catch(e){showToast("Tambahkan file lagu ke folder assets terlebih dahulu ya.");}
  }else{audio.pause();musicToggle.innerHTML="♫ <span>Putar lagu</span>";}
});
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
