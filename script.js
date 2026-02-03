const pages = document.querySelectorAll(".card");
const music = document.getElementById("bgMusic");
let name = localStorage.getItem("loverName") || "My Love";

/* MUSIC */
function playMusic(){
  if(music.paused){
    music.volume = 0.6;
    music.play().catch(()=>{});
    
    
  }
}

/* PAGE CONTROL */
function showPage(id){
  playMusic();
  pages.forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  flyingHearts();

  if(id === "page1"){
    document.getElementById("loveTitle").innerText = `❤️ I Love You, ${name}`;
  }
  if(id === "page2"){
    typeLove();
  }
  if(id === "page4"){
    confettiHearts();
  }
}

/* NAME */
function saveName(){
  const input = document.getElementById("loverName").value;
  name = input || "My Love";
  localStorage.setItem("loverName", name);
  showPage("page1");
}

/* TYPEWRITER */
const message = "Every heartbeat of mine whispers your name 💖";
let index = 0;

function typeLove(){
  index = 0;
  const el = document.getElementById("typeText");
  el.innerHTML = "";
  (function type(){
    if(index < message.length){
      el.innerHTML += message[index++];
      setTimeout(type, 60);
    }
  })();
}

/* REJECT RUN */
["rejectBtn","rejectBtn2"].forEach(id=>{
  const btn = document.getElementById(id);
  if(!btn) return;
  ["mouseenter","touchstart"].forEach(evt=>{
    btn.addEventListener(evt,()=>{
      btn.style.transform =
        `translate(${Math.random()*240-120}px,${Math.random()*240-120}px)`;
    });
  });
});

/* EFFECTS */
function flyingHearts(){
  for(let i=0;i<8;i++){
    const h = document.createElement("div");
    h.className = "fly-heart";
    h.innerText = "💖";
    h.style.left = Math.random()*100+"vw";
    h.style.bottom = "0";
    h.style.animation = "fly 4s ease forwards";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),4000);
  }
}

function confettiHearts(){
  for(let i=0;i<40;i++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.innerText = ["❤️","💗","💖","💕"][Math.floor(Math.random()*4)];
    c.style.left = Math.random()*100+"vw";
    c.style.top = "-20px";
    c.style.animation = "confettiFall 3s linear forwards";
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),3000);
  }
}

/* EMOJI RAIN */
const emojis = ["❤️","😍","💕","🥰","😘","🥳","🫀"];

function emojiRain(){
  for(let i = 0; i < 25; i++){
    const e = document.createElement("div");
    e.className = "emoji-float";
    e.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    e.style.left = Math.random() * 100 + "vw";
    e.style.fontSize = Math.random() * 16 + 18 + "px";
    e.style.animationDuration = Math.random() * 2 + 3 + "s";
    e.style.setProperty("--drift", `${Math.random()*200 - 100}px`);

    document.body.appendChild(e);

    setTimeout(() => e.remove(), 5000);
  }
}


/* PROPOSAL YES */
function yesForever(){
  confettiHearts();
  alert(`I love you forever, ${name} ❤️`);
}
