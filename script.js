// Butterflies
const container = document.getElementById('butterflies');
for (let i=0;i<12;i++){ let b=document.createElement('div');
  b.className='butterfly';
  b.style.left=Math.random()*window.innerWidth+'px';
  b.style.top=(Math.random()*window.innerHeight+200)+'px';
  b.style.animationDuration=(8+Math.random()*8)+'s';
  container.appendChild(b);
}

// Particles
const canvas=document.getElementById('particles');
const ctx=canvas.getContext('2d');
canvas.width=window.innerWidth; canvas.height=window.innerHeight;
let particles=[];
for(let i=0;i<50;i++){ particles.push({
  x:Math.random()*canvas.width, y:Math.random()*canvas.height,
  r:Math.random()*2+1, dx:(Math.random()-0.5)*0.3, dy:(Math.random()-0.5)*0.3
});}
function draw(){ ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='rgba(255,255,255,0.6)';
  particles.forEach(p=>{ ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    p.x+=p.dx; p.y+=p.dy;
    if(p.x<0||p.x>canvas.width) p.dx*=-1;
    if(p.y<0||p.y>canvas.height) p.dy*=-1;
  });
  requestAnimationFrame(draw);
}
draw();

// Preloader
window.addEventListener('load',()=>{
  setTimeout(()=>{ document.getElementById('preloader').style.display='none'; },1500);
});
// Footer year
document.getElementById('year').textContent=new Date().getFullYear();
