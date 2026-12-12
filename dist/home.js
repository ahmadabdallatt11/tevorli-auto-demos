const moods=[
 ['اختياراتنا',[28,22,27,29]],['حتى 10 د.أ',[0,23,25,26]],['للحُب',[19,27,8,5]],['للتهنئة',[17,15,31,30]],['للشكر',[34,9,24,21]]
]
const backgrounds=['#f5cad5','#f6e2bd','#e0d4f4','#efc6c2','#c8e4d5','#f5d3bc']
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
let currentSet=0,rotation
function home(){
 if(location.hash)location.hash=''
 else route()
}
function openStudio(){
 if(location.hash!=='#studio')location.hash='studio'
 route()
}
function route(){
 const studio=location.hash==='#studio'
 const browsing=location.hash==='#bouquets'
 document.body.classList.toggle('home',!studio&&!browsing)
 document.body.classList.toggle('browsing',browsing)
 if(browsing)catalog()
 document.title=browsing?'بتلة | باقات جاهزة':studio?'بتلة | صمّم باقتك':'بتلة | خلّي الورد يحكي عنّك'
 document.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('on',i===(browsing?2:Number(studio)));if(i===(browsing?2:Number(studio)))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 if(modal.open)modal.close()
 if(!studio){stop();if($('aside.big'))expand()}
 window.scrollTo(0,0)
 if(studio){resize();recolor()}
}
window.addEventListener('hashchange',route)
function recolor(){
 const flowerTone=['#f5bac9','#e7ded2','#efa2aa','#ffdb83','#d3b5ee','#ffbdac','#fae8ad','#ffb07e','#98bfea','#ffa9d1','#c786e5','#c57792']
 const accents=['#a62150','#805438','#a01938','#965216','#723897','#ae3828','#806217','#ac4817','#295385','#a23568','#653382','#751439']
 const sum=total(d)||1
 const mixture=[1,3,5].map(i=>Math.round(d.q.reduce((v,q,j)=>v+q*parseInt(flowerTone[j].slice(i,i+2),16),0)/sum))
 const color=total(d)?'rgb('+mixture.join(',')+')':'#efd6df'
 const studio=$('#studio')
 studio.style.setProperty('--wine',accents[d.q.indexOf(Math.max(...d.q))])
 studio.style.setProperty('--tint',color)
 studio.style.setProperty('--paper',colors[d.paper])
}
function paintPicks(){
 if(ready)paint($("#sample"),sets[30][1],0,1,0)
 if(!ready)return
 document.querySelectorAll('#featured canvas').forEach(c=>paint(c,sets[+c.dataset.set][1],0,1,0))
}
function filterPicks(which){
 cancelAnimationFrame(rotation)
 currentSet=which
 $('#filters').innerHTML=moods.map(([label],i)=>`<button aria-pressed="${which===i}" onclick="filterPicks(${i})">${label}</button>`).join('')
 $('#featured').innerHTML=moods[which][1].map((idx,i)=>{
 const [name,x]=sets[idx]
 const hue=[0,1,2,4][i]
 return `<button class="pick" onclick="edit(sets[${idx}][1])" style="--tone:${backgrounds[hue]};--delay:${i*55}ms">
 <div><canvas width="480" height="510" data-set="${idx}"></canvas><span>خصّص الباقة</span></div>
 <div class="caption"><b>${name}</b><small>${money(cost(x))}</small></div></button>`
 }).join('')
 paintPicks()
 $('#featured').querySelectorAll('.pick').forEach(b=>{
 const canvas=b.querySelector('canvas'),x=sets[+canvas.dataset.set][1]
 b.onpointerenter=e=>{
 if(e.pointerType!=='mouse'||reduceMotion.matches||!ready)return
 let start=performance.now()
 function animate(now){
 const t=Math.min(1,(now-start)/1100)
 paint(canvas,x,.65*Math.sin(t*Math.PI),1,0)
 if(t<1)rotation=requestAnimationFrame(animate)
 }
 rotation=requestAnimationFrame(animate)
 }
 b.onpointerleave=()=>{cancelAnimationFrame(rotation);paint(canvas,x,0,1,0)}
 })
}
filterPicks(0)
route()
