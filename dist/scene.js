const imgs=Array.from({length:18},(_,i)=>{let im=new Image();im.src=(i>=12?'new'+(i-12):i<6?i:i<9?i:i===9?'paper':'wrap'+(i-10))+'.webp';return im})
let angle=0,zoom=1,tilt=0,ready=false,frame,drag,spinning=false
const cache=new Map()
function fabric(x){
 let key=x.wrap*100+x.paper*10+x.ribbon;if(cache.has(key))return cache.get(key)
 let c=document.createElement('canvas');c.width=c.height=900;let g=c.getContext('2d',{willReadFrequently:true});g.drawImage(imgs[9+x.wrap],0,0,900,900)
 let data=g.getImageData(0,0,900,900),p=data.data
 for(let i=0;i<p.length;i+=4){
 if(!p[i+3]||p[i+1]>p[i])continue
 let ribbon=p[i]-p[i+1]>(x.wrap?23:29)&&p[i+2]>=p[i+1]-(x.wrap?14:6)&&i/3600>448
 if(!(ribbon?x.ribbon:x.paper))continue
 let col=(ribbon?silks[x.ribbon]:colors[x.paper]).slice(1),v=(p[i]*.3+p[i+1]*.6+p[i+2]*.1)/(ribbon?164:220)
 for(let j=0;j<3;j++)p[i+j]=parseInt(col.slice(j*2,j*2+2),16)*v+Math.max(0,v-1)*(ribbon?180:110)
 }
 g.putImageData(data,0,0);if(cache.size>7)cache.clear();cache.set(key,c);return c
}
const shaded=new Map()
function bloom(id,shade){
 if(!shade)return imgs[id]
 const key=id*10+shade
 if(shaded.has(key))return shaded.get(key)
 const c=document.createElement('canvas');c.width=c.height=418
 const ctx=c.getContext('2d');ctx.drawImage(imgs[id],0,0,418,418)
 ctx.globalCompositeOperation='source-atop'
 let light=ctx.createLinearGradient(90,0,330,415)
 light.addColorStop(0,'rgba(255,236,210,.045)')
 light.addColorStop(1,'rgba(57,12,17,'+(.065*shade)+')')
 ctx.fillStyle=light;ctx.fillRect(0,0,418,418)
 shaded.set(key,c);return c
}
function paint(c,x,a,z,t){
 if(!ready)return
 let g=c.getContext('2d'),w=c.width,h=c.height,k=Math.min(w/705,h/825)*z
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.translate(w/2,h/2);g.scale(k,k);g.translate(0,c===view&&innerWidth>800?-436:-400)
 let n=total(x);if(!n){g.font='26px a';g.textAlign='center';g.fillStyle='#8a274b';g.fillText('اختر الورد لتبدأ',0,400);return}
 let wrap=fabric(x),s=Math.min(1,.27+Math.sqrt(n)*.205),wide=x.form===1?1.17:1,rad=174*s,sz=Math.min(183,610/Math.sqrt(n)),pitch=.59+t
 function sprite(im,X,Y,W,H,rot=0){g.save();g.translate(X,Y);g.rotate(rot);g.drawImage(im,-W/2,-H/2,W,H);g.restore()}
 let rw=[490,575,707][x.wrap]*s,ry=[285,180,282][x.wrap]+(n<4?15:0)-20*t
 let rh=[460,562,463][x.wrap],profile=Math.hypot(wide*Math.cos(a),Math.sin(a))
 rw*=profile
 function paper(){sprite(wrap,0,ry+rh/2,rw*(.98+.02*Math.cos(a*4)),rh,Math.sin(a*2)*.024)}
 paper()
 let items=[],q=x.q.flatMap((m,i)=>Array.from({length:m},()=>i<6?i:i+6))
 for(let i=n-1;i>0;i--){let j=Math.floor((Math.sin(i*151+1+(x.seed||0)*39)+1)*.499*i);[q[i],q[j]]=[q[j],q[i]]}
 function point(theta,r,y,id,size,offset=0){
 let X=Math.cos(theta)*r*wide,Z=Math.sin(theta)*r,Y=y+(x.form===2?X*.24:0)
 let u=X*Math.cos(a)-Z*Math.sin(a),v=X*Math.sin(a)+Z*Math.cos(a),depth=v*Math.cos(pitch)-Y*Math.sin(pitch),scale=1350/(1350-depth)
 items.push({id,X:u*scale,Y:244+(n===1?46:n===2?18:0)+(Y*Math.cos(pitch)+v*Math.sin(pitch))*scale,D:depth+offset,size:size*scale,rot:u*.0032+Math.cos(theta*7)*.44,side:u/265,front:v/220})
 }
 // The crown rises in the centre. Small arrangements use a ring around the tie.
 let leafCount=Math.min(20,5+n),leafR=n===1?52:rad*1.07
 if(x.green<2)for(let i=0;i<leafCount;i++)point(i*6.283/leafCount,leafR,2+Math.cos(i*7)*23,i%3?6:8,(154+32*Math.cos(i*4))*Math.sqrt(s),-320)
 if(!x.green)for(let i=0;i<leafCount;i++)point(i*6.283/leafCount+.35,leafR*1.03,6+Math.sin(i*4)*16,7,(105+23*Math.sin(i))*Math.sqrt(s),-280)
 q.forEach((id,i)=>{
  let small=n>1&&n<=5,r=small?(n===2?.67:.83):Math.sqrt(i/Math.max(n-1,1))
  let theta=(small?i*2*Math.PI/n-.14:i*2.39996)+(x.seed||0)*.71
  point(theta,rad*r,68*r*r-76+(n<6?26:0)+7*Math.sin(i*9),id,sz*(id===3?1.09:id===14?1.26:id===12?.79:id===15?1.14:1)*(1+.045*Math.sin(7*i)))
 })
 if(!x.green&&n>2)for(let i=0;i<Math.min(n,9);i++)point(i*2.4+.4,rad*1.04,12,7,79*s,18)
 // Curved stems end behind the upper paper edge.
 g.save();g.beginPath();g.rect(-400,0,800,ry+(x.wrap===1?141:25));g.clip()
 for(let o of items)if(o.id<6||o.id>=12){g.beginPath();g.moveTo(o.X,o.Y);g.quadraticCurveTo(o.X*.76,326,0,513);g.lineWidth=6;g.strokeStyle='#526738';g.stroke()}
 g.restore()
 items.sort((l,r)=>l.D-r.D)
 for(let o of items){
 let {X,Y,size,id,rot}=o
 if(id>=6&&id<12)rot=Math.atan2(X,425-Y)
 g.shadowColor='#39122442';g.shadowBlur=Math.min(10,k*7);g.shadowOffsetY=4*k
 if(id<6||id>=12){
   // Project outward-facing flower heads and shade the back of the arrangement.
   g.save();g.translate(X,Y);g.rotate(rot)
   g.transform(1-.21*o.side**2,.095*o.side,0,1-.18*Math.max(0,-o.front),0,0)
   let shade=Math.min(4,Math.max(0,Math.round(1.4-2.9*o.front+.65*o.side)))
   sprite(bloom(id,shade),0,0,size,size)
   g.restore()
 }else sprite(imgs[id],X,Y,size,size,rot)
 }
 g.shadowColor='transparent'
 if(x.msg.trim()){
 g.save();g.translate(Math.cos(a)*83,443+Math.sin(a)*14);g.rotate(.19*Math.cos(a));g.shadowColor='#0003';g.shadowBlur=7
 g.fillStyle=x.env===2?tones[x.tone]:colors[x.envColor];g.fillRect(-65,-38,130,76);g.shadowBlur=0
 if(x.env!==2){g.fillStyle='#0002';g.beginPath();g.moveTo(-65,-38);g.lineTo(0,13);g.lineTo(65,-38);g.fill()}
 g.fillStyle='#8a274b';g.textAlign='center';g.font='24px n';g.fillText(x.env===2?x.msg.slice(0,12):x.env?'✿':'♡',0,13,115);g.restore()
 }
}
function downloadDesign(){
 if(!ready||!total(d))return toast('اختر باقة أولاً')
 const c=document.createElement('canvas');c.width=1080;c.height=1230
 paint(c,d,angle,1,tilt)
 let g=c.getContext('2d');g.resetTransform();g.globalCompositeOperation='destination-over'
 const light=g.createRadialGradient(520,435,110,520,510,890)
 light.addColorStop(0,'#fffbf5');light.addColorStop(1,'#f4dadd')
 g.fillStyle=light;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over'
 g.textAlign='center';g.fillStyle='#842745';g.font='bold 40px n';g.fillText('بَتْلة',990,85)
 g.font='32px a';g.fillText($('#count').textContent+'   ·   '+money(cost(d)),540,1192)
 const link=document.createElement('a');link.download='Batla.png';link.href=c.toDataURL();link.click()
}
function draw(){if(!ready||!view.width)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>paint(view,d,angle,zoom,tilt))}
function resize(){let r=view.getBoundingClientRect(),p=Math.min(devicePixelRatio||1,2);view.width=r.width*p;view.height=r.height*p;draw()}
new ResizeObserver(resize).observe(view)
function expand(){$('aside').classList.toggle('big');$('.tools button:last-child').innerHTML=$('aside').classList.contains('big')?'×':icon('expand')}
function scaleBy(v){zoom=Math.max(.65,Math.min(1.65,zoom+v));draw()}
function resetView(){angle=tilt=0;zoom=1;stop();draw()}
function stop(){spinning=false;$('#spin').innerHTML=icon('spin')+'<span>اسحب للتدوير</span> <bdi>360°</bdi>'}
function turn(){if(spinning)return stop();spinning=true;$('#spin').textContent='إيقاف الدوران';let start=performance.now(),o=angle;function tick(now){if(!spinning)return;let f=Math.min((now-start)/6500,1);angle=o+f*2*Math.PI;draw();if(f===1)stop();else requestAnimationFrame(tick)}requestAnimationFrame(tick)}
view.onpointerdown=e=>{stop();view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,tilt]}
view.onpointermove=e=>{if(!drag)return;angle=drag[2]-(e.clientX-drag[0])*.012;tilt=Math.min(.35,Math.max(-.22,drag[3]+(e.clientY-drag[1])*.004));draw()}
view.onlostpointercapture=()=>drag=null
view.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=e.key==='ArrowLeft'?.2:-.2;draw()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('aside.big'))expand()})
stop();render()
Promise.all(imgs.map(im=>im.decode())).then(()=>{ready=true;resize();paintPicks();if(location.hash==='#bouquets')catalog()})
