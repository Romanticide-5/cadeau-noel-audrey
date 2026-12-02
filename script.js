const q = [
{
q: "Quand nous sommes nous rencontrés ?",
a: ["31/12/2025"]
},
{
q: "De quel type de cuisine du monde était notre premier restaurant ?",
a: ["italien", "italienne"]
},
{
q: "Quand nous sommes nous mit ensemble ?",
a: ["09/08/2026"]
},
{
q: "Quel est le petit surnom que je te donne ?",
a: ["mon petit homard", "ma petite souris"]
},
{
q: "De quel personnage proviennent mes boucles d'oreilles ?",
a: ["tanjiro"]
}
];
const home=document.getElementById('home'),quiz=document.getElementById('quiz'),loading=document.getElementById('loading'),chapter1=document.getElementById('chapter1'),chapter2=document.getElementById('chapter2');const question=document.getElementById('question'),answer=document.getElementById('answer'),bar=document.getElementById('bar');let idx=parseInt(localStorage.getItem('progress')||'0');document.getElementById('startBtn').onclick=()=>{home.classList.add('hidden');quiz.classList.remove('hidden');showQ();};function norm(s){return s.toLowerCase().trim()}function showQ(){question.textContent=q[idx].q;bar.style.width=((idx/q.length)*100)+'%'}document.getElementById('nextBtn').onclick=()=>{if(!q[idx].a.includes(norm(answer.value))){alert('Presque ❤️');return;}idx++;localStorage.setItem('progress',idx);if(idx<q.length){answer.value='';showQ()}else{quiz.classList.add('hidden');loading.classList.remove('hidden');setTimeout(()=>{loading.classList.add('hidden');chapter1.classList.remove('hidden');startCountdown()},3500)}};function copyGift(id){navigator.clipboard.writeText(document.getElementById(id).innerText);alert('Code copié ❤️')}function startCountdown(){const target=new Date('2026-12-27T14:00:00Z');function tick(){const d=target-new Date();if(d<=0){chapter2.classList.remove('hidden');document.getElementById('countdown').innerHTML='✅ Chapitre 2 débloqué';return;}const s=Math.floor(d/1000);document.getElementById('countdown').innerHTML=`${Math.floor(s/86400)}j ${Math.floor((s%86400)/3600)}h ${Math.floor((s%3600)/60)}m ${s%60}s`; } tick(); setInterval(tick,1000);}if(idx>=q.length){home.classList.add('hidden');chapter1.classList.remove('hidden');startCountdown();}function snow(){const c=document.getElementById('snow'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;let f=[...Array(150)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*3+1}));setInterval(()=>{x.clearRect(0,0,c.width,c.height);x.fillStyle='white';f.forEach(a=>{a.y+=1;if(a.y>c.height)a.y=0;x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill();});},33)}snow();