const $=s=>document.querySelector(s),stage=$("#stage");
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const TARGET=Date.parse("2027-01-01T00:00:00+05:00");
const LETTER=`Dear Mr. Hashim, ❤️
Maine ye sab apke liye kiya taake mujhe bhi acha lage aur apko bhi. Mujhe umeed hai ke abhi ye bohot acha hoga. Mera maqsad apko special feel karwana hai aur sath hi ye realize karwana hai ke hum dono ek dusre se ahista ahista door ja rahe hain. 🥺

Main wo jo pehle choti se choti baat apke sath share karti thi aur ap bhi karte thay, lekin ab aisa nahi hai. Maine time nikal ke socha hai ke aisa kyun hai. Apka to mujhe nahi pata, lekin main chahti hun mujhe pata chale, Hashim, ke ap mere se baat kyun nahi karte? Kaun hai jo apko rok raha hai? Kya aisi cheez apko tang kar rahi hai? Hashim, mujhe batao, ho sakta hai hum dono iska solution dhoond lein. ❤️‍🩹

Hashim, apki life mein meri kya importance hai, ye apko batana hoga aur is se ap nahi bhaag sakte. Meri life mein ap bohot ahmiyat ke hamil hain.  apko pata hai, main har time apka sochti hun, apko yaad karti hun. Sochti hu Shayad ab message aa jaye, lekin in 3 months mein maine check kiya ke apne mujhe khud se message nahi kiya. Iski wajah aaj mujhe janni hai. Hashim! 💭

Hashim, ap mujhe kyun time nahi de sakte? Apne busy schedule se thora sa time mujhe chahiye. Ap to kehte thay ke mere se baat karke apko sukoon milta hai, to kyun ab nahi chahiye apko sukoon? Main seriously apse baat karna chahti hun, time spend karna chahti hun, jaise hum pehle karte thay. Aur apne relation ko better banana chahti hun. Apko pata hai ye relation mere liye kitna important hai. Hum dono isme involve hain to iski mushkilein bhi hum dono ko face karni hain. Na  Ke sirf ek ko jitna main serious hun, main chahti hun ap bhi utna hi serious ho. Mujhe apni baatein share karni hain, apna time apko dena hai, lekin ap mere hath hi nahi aate. Pata hai mujhe apki purani baatein bohot yaad aati hain. Mere pas screenshots ha Ap to baat karte nahi, main unhi ko dekh ke apki baatein yaad karti hun. 🥀

Mujhe har time apki attention nahi chahiye, jaise maine pehle bhi bataya. Bas mujhe apke busy schedule se thora time apna karna hai, jisme hum dono ek dusre ki sunay, samjhein aur relax hon. Apke sath pehle se bhi zyada comfortable hona chahti hun. Bohot problems hain, Hashim, ignore nahi karna chahiye. Is se pehle kuch bura ho, iska solution dhoondhna chahiye. Umeed karti hun ap mere batoon pe nazar sani karo ge aur socho ge. Mera maqsad guilty feel karwana nahi hai, balke wo batana hai jo main kaafi time se batana chahti hun, lekin nahi bata pa rahi. Isliye apke sath comfortable ho ke zyada sari night talks karna chahti hun jaise hum pehle karte thay. ❤️`;
const clock=`<svg class="clock" viewBox="0 0 100 100" aria-label="Clock near midnight"><circle cx="50" cy="50" r="46"/><path d="M50 8v7M92 50h-7M50 92v-7M8 50h7"/><path class="h" d="M50 50V18"/><path d="M50 50L46 27"/></svg>`;
const N={gift:"Surprise! Your gift is one full evening of my attention. Snacks tum laao, baatein main laungi. 🎁",
a:"Tumhari ek choti si “kya kar rahi ho?” bhi mera mood acha kar sakti hai.",b:"Cute rule of 2027: good morning bhejna allowed hai. Bohot zyada allowed.",c:"Reply “hmm” se aage bhi hota hai, MR HASHIM. Try karke dekho 😄",d:"Jab din heavy ho, mujhe bata dena. Har baar solution nahi, kabhi sirf saath chahiye hota hai.",
rose:"Secret rose says: tum jaise ho, mujhe wahi Hashim chahiye. Perfect banne ki zaroorat nahi.",heart:"You found my heart. Isko pata hai ke tum iske liye bohot khaas ho. ❤️",star:"Star wish: may this year give us more honest talks, and fewer things left unsaid."};
const S=[
["Our First Page of 2027",clock+`<p>MR HASHIM, the clock is moving and a new page is waiting. I didn’t want to turn it quietly. I wanted to open it with you.</p><p class="pair">✦ ♥ ✦</p>`],
["For you, MR HASHIM",`<div class="glass"><p>I could have sent a simple “Happy New Year”. But you are not a copy-paste person to me.</p><p>So I made you a tiny world, where every corner is saying something I feel. Aram se dekhna. I hope somewhere in here, you smile.</p></div>`],
["Why you are special",`<p>Because your name can change the mood of my whole day.</p><p>Because with you, I want to share big news and also the most useless little things.</p><p>Tum mere liye special ho, sirf achay dinon mein nahi. Har din mein.</p><button class="icon" data-n="rose" aria-label="Secret rose">🌹</button><p>A rose is keeping a secret. Tap it.</p>`],
["Our cute little world",`<p>Choti choti baatein, saved for you. Tap a card.</p><div class="cards"><button data-n="a">💌 Sweet</button><button data-n="b">🎀 Cute</button><button data-n="c">😄 Funny</button><button data-n="d">🌙 From the heart</button></div>`],
["The HASHMI surprise",`<p>Attention please. Our hero is famous for looking very innocent while replying very late.</p><p>Mystery gift for one Mr. HASHMI. No refunds, no exchange.</p><button class="icon" data-n="gift" aria-label="Open mystery gift">🎁</button><p>Don’t worry, it won’t ask “kahan thay?” … abhi nahi.</p>`],
["Something from my heart",`<p>I want us to be two people who can say “I’m not okay” without being scared of the answer.</p><p>Let’s listen properly, ask instead of guessing, and notice each other’s effort.</p><p>And Hashim, you don’t have to carry everything alone. Jab bolna ho, main sunungi. Jab chup rehna ho, tab bhi saath hun.</p><button class="icon" data-n="heart" aria-label="Glowing heart">💗</button>`],
["Our wishes for 2027",`<div class="glass">Talking more clearly</div><div class="glass">Conversations that go beyond “aur sunao”</div><div class="glass">Understanding and supporting each other</div><div class="glass">Making ordinary days feel a little special</div><div class="glass">New happy memories, and growing together</div><p>No pressure to be perfect. Bas thori si koshish, dono taraf se.</p><button class="icon" data-n="star" aria-label="Secret star">⭐</button>`],
["Until 2027",`<div id="cd"></div>`],
["",`<div class="big">♥</div><p class="pair">✦✦</p><h1>Happy New Year, MR HASHIM ❤️</h1><p>Whatever this year brings, I hope it is kind to you. I hope you laugh a lot, rest when you are tired, and feel cared for.</p><p>Aur haan, meri wish simple hai: is saal hum ek dusre ko thora aur waqt dein.</p><p>— Urwa</p><button class="main" id="bonus">One more page, only for you</button>`]];
let cur=-1,timers=[];
const audio={};["opening","romantic","dreamy","celebration"].forEach(n=>{const a=audio[n]=new Audio(`assets/audio/${n}.mp3`);a.loop=true;a.preload="none";a.volume=0});
let track="opening",on=store.get("music")!=="off",started=false,vol=.45;
function music(n=track){track=n;if(!started)return;for(const[k,a]of Object.entries(audio)){const want=on&&k===n?vol:0;clearInterval(a.f);if(want&&a.paused)a.play().catch(()=>{});a.f=setInterval(()=>{const d=want-a.volume;if(Math.abs(d)<.05){a.volume=want;if(!want)a.pause();clearInterval(a.f)}else a.volume+=Math.sign(d)*.04},100)}$("#music").textContent=on?"❚❚ Music":"♫ Music"}
$("#music").onclick=()=>{on=started?!on:true;started=true;store.set("music",on?"on":"off");music()};
function render(html,cls){timers.forEach(clearTimeout);timers=[];document.body.classList.remove("fade");stage.innerHTML=`<section class="scene ${cls}">${html}</section>`;scrollTo(0,0);const w=$("#sweep");w.classList.remove("go");w.offsetWidth;w.classList.add("go")}
const later=(f,t)=>timers.push(setTimeout(f,t));
function go(i){if(i<0||i>8)return;cur=i;document.body.classList.remove("burgundy");store.set("scene",i);$("#nav").hidden=false;$("#prev").disabled=!i;$("#next").textContent=i<8?"Next":"Letter";
$("#stars").innerHTML=S.map((_,k)=>`<span class="${k<=i?"on":""}">★</span>`).join("");
render((S[i][0]?`<h2>${S[i][0]}</h2>`:"")+S[i][1],["","flip","rise"][i%3]+" s"+(i+1));
music(i<2?"opening":i<6?"romantic":i<7?"dreamy":"celebration");burst(i===8?90:18);tick();if($("#bonus"))$("#bonus").onclick=bonus}
function tick(){const ms=TARGET-Date.now(),s=Math.max(0,Math.ceil(ms/1000)),box=$("#cd");
if(s>0&&s<=10&&started){vol=.45+(10-s)*.05;if(cur!==7)return go(7);music("celebration");burst(12)}else if(vol>.45&&!s){burst(150);vol=.6;music()}
if(!box)return;
if(!s){if(box.dataset.v!=="done"){box.dataset.v="done";box.innerHTML=`<div class="huge">2027</div><p class="pair">♥ ✦ ♥</p><p>It’s here, Hashim! Happy New Year. Our first page is open. 🎉</p>`;burst(120)}}
else if(s<=10)box.innerHTML=`<div class="huge">${s}</div><p>Saath mein gino, MR HASHIM…</p>`;
else box.innerHTML=`<div class="count">${[[s/86400,"days"],[s/3600%24,"hours"],[s/60%60,"minutes"],[s%60,"seconds"]].map(([v,l])=>`<span><b>${Math.floor(v)}</b>${l}</span>`).join("")}</div><p>Pakistan time. Midnight tak yahin raho, I want to welcome it with you.</p>`}
setInterval(tick,1000);
function bonus(){cur=9;store.set("scene",9);document.body.classList.add("fade");later(()=>{document.body.classList.add("burgundy");$("#stars").innerHTML="";$("#nav").hidden=false;$("#prev").disabled=false;$("#next").textContent="Replay";music("romantic");
render(`<div class="huge" id="n">5</div><p>Saans lo. This one is straight from me.</p>`,"");
[4,3,2,1].forEach((n,k)=>later(()=>{$("#n").textContent=n;burst(20)},1000*(k+1)));
later(()=>{render(`<div class="env"></div><p>Sealed for Hashim</p>`,"rise");burst(70);later(()=>$(".env").classList.add("opened"),900);later(letter,2600)},5000)},1400)}
function letter(){render(`<h2>A LETTER FROM MY HEART</h2><div class="icon">💗</div><button id="all">Show full letter</button><div id="letter" class="glass"></div><p class="sign">Forever Yours, Urwa ❤️</p>`,"");
const box=$("#letter"),sp=LETTER.split(/(?<=[.?!] )/).map(t=>{const e=document.createElement("span");e.textContent=t;box.append(e);return e});
sp.forEach((e,i)=>later(()=>e.classList.add("on"),600+i*900));$("#all").onclick=()=>sp.forEach(e=>e.classList.add("on"))}
$("#prev").onclick=()=>go(cur===9?8:cur-1);
$("#next").onclick=()=>cur===9?go(0):cur===8?bonus():go(cur+1);
let tx,ty;addEventListener("touchstart",e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(cur<0||cur>8||!$("#note").hidden||Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.5)return;dx<0?(cur<8?go(cur+1):bonus()):go(cur-1)});
stage.addEventListener("click",e=>{const b=e.target.closest("[data-n]");if(!b)return;b.parentNode.classList.add("open");burst(50);later(()=>{$("#note p").textContent=N[b.dataset.n];$("#note").hidden=false},600)});
$("#note button").onclick=()=>$("#note").hidden=true;
const c=$("#sky"),x=c.getContext("2d"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;let P=[];
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener("resize",size);
const dot=(life,y,vy,ch)=>({x:Math.random()*c.width,y,vx:Math.random()-.5,vy,life,ch,s:8+Math.random()*12});
function burst(n){if(calm)return;for(let i=0;i<n;i++)P.push(dot(200,c.height*(.3+Math.random()*.7),-.5-Math.random()*2,["♥","✦","•","🌸"][i%4]))}
const bg=Array.from({length:45},()=>dot(1,Math.random()*innerHeight,0,"•"));
(function draw(t){x.clearRect(0,0,c.width,c.height);x.fillStyle="#f1dcae";bg.forEach((p,i)=>{x.globalAlpha=.25+.25*Math.sin((t||0)/900+i);x.font=p.s/1.5+"px serif";x.fillText("•",p.x,p.y)});x.fillStyle="#e8a89c";P=P.filter(p=>p.life-->0).slice(-260);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;x.globalAlpha=Math.min(1,p.life/80);x.font=p.s+"px serif";x.fillText(p.ch,p.x,p.y)});if(!calm)requestAnimationFrame(draw)})();
function intro(){render(clock+`<h1>Our First Page of 2027</h1><p>A little something from Urwa, for MR HASHIM</p><button class="env" aria-label="Tap the envelope"></button><p id="hint">Tap the envelope</p>`,"");
$(".env").onclick=()=>{$(".env").classList.add("opened");burst(40);$("#hint").innerHTML=`<button class="main" id="open">OPEN YOUR SURPRISE, MR HASHIM</button>`;
$("#open").onclick=()=>{started=true;music("opening");render(`<h1>Hey MR HASHIM, ready for a little surprise?</h1><p>I kept a little piece of midnight for you, and filled it with things my heart wanted to say.</p><button class="main" id="begin">Begin our story</button>`,"rise");$("#begin").onclick=()=>go(0)}}}
const saved=parseInt(store.get("scene"),10);
if(saved>=0&&saved<=9){render(`<h1>Welcome back, Hashim</h1><p>Your page is still here.</p><button class="main" id="cont">CONTINUE WATCHING</button><button class="main" id="again">START AGAIN</button>`,"");
$("#cont").onclick=()=>{started=true;saved===9?bonus():go(saved)};$("#again").onclick=()=>{store.set("scene","");intro()}}else intro();
