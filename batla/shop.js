const historyStack=[]
function record(){
 historyStack.push(structuredClone(d))
 if(historyStack.length>40)historyStack.shift()
}
function undo(){
 if(!historyStack.length)return
 d=historyStack.pop()
 render()
}
function reshuffle(){
 if(total(d)<2)return toast('أضف وردتين على الأقل لتغيير التوزيع')
 record();d.seed=(d.seed||0)+1;render()
 if(!reduceMotion.matches)view.animate([{opacity:.7,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:350})
}
const greetings=[
 ['حب','كل وردة بتحكي قديش بحبّك.'],
 ['تهنئة','فرحتك اليوم فرحتنا كلنا. ألف مبروك!'],
 ['شكر','شكراً لأنك دايماً بتخلّي أيامي أحلى.'],
 ['عيد ميلاد','كل سنة وإنت بخير، وعقبال عمر مليان فرح وورد.']
]
function greeting(i){record();d.msg=greetings[i][1];render()}
function extraControls(){
 $('#extras').innerHTML=tab===2?'<div class="extras">'+greetings.map(([l],i)=>`<button onclick="greeting(${i})">${l}</button>`).join('')+'</div>':`<div class="extras">
 <button onclick="reshuffle()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h4c4 0 6 12 10 12h4m-4-4 4 4-4 4M3 18h4q2 0 4-4m2-5q2-3 4-3h4m-4-4 4 4-4 4"/></svg>غيّر التوزيع</button>
 <button onclick="undo()" ${historyStack.length?'':'disabled'}>${icon('reset')}تراجع</button>
 <button onclick="costDetail()">تفاصيل السعر</button></div>`
}
function costDetail(){
 let rows=d.q.map((n,i)=>n?[flowers[i]+' × '+n,n*prices[i]]:null).filter(Boolean)
 if(total(d))rows.push(['تغليف '+wraps[d.wrap],[3,5,4][d.wrap]])
 if(total(d)&&d.msg.trim())rows.push(['بطاقة الإهداء',1])
 show('تفاصيل السعر',rows.map(([l,v])=>`<div class="resultBar"><span>${l}</span><b>${money(v)}</b></div>`).join('')+'<strong>المجموع '+money(total(d)?cost(d):0)+'</strong><p>الاستلام مجاناً، والتوصيل داخل عمّان 3 د.أ للطلب.</p>')
}
const occasions={
 'حب':[0,2,4,5,8,14,16,19,20,27,28,31,33,35],
 'تهنئة':[1,3,7,10,12,13,15,17,18,22,24,25,29,30,32],
 'شكر':[2,3,6,7,9,10,17,21,22,23,24,26,29,32,34],
 'عيد ميلاد':[1,4,5,9,10,11,13,16,18,20,22,26,27,28,30,33,35]
}
const clean=s=>s.trim().replace(/[\u064b-\u0652]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه')
let observer
function catalog(){
 const search=clean($('#find').value),limit=Number($('#maxCost').value)||Infinity,event=$('#occasion').value,order=Number($('#sort').value)
 const ids=[...new Set([22,25,28,27,23,24,26,...sets.keys()])]
 const results=ids.filter(i=>{
  const [label,x]=sets[i]
  return (!event||occasions[event].includes(i))&&cost(x)<=limit&&clean([label,...flowers.filter((_,k)=>x.q[k])].join(' ')).includes(search)
 })
 if(order)results.sort((i,j)=>order*(cost(sets[i][1])-cost(sets[j][1])))
 $('#matches').textContent=results.length?results.length+' باقة · الأسعار تشمل التغليف':'ما لقينا باقة بهالمواصفات. جرّب تغيير البحث أو الميزانية.'
 $('#results').innerHTML=results.map((i,j)=>{
  const [name,x]=sets[i]
  const tone=['#d8e9de','#dce7fb','#f9dbdf','#f6ded4','#fff0d2','#efdbef'][j%6]
  return `<article class="product" style="--tone:${tone}">
   <button class="productPhoto" onclick="edit(sets[${i}][1])" aria-label="تخصيص ${name}"><canvas width="460" height="504" data-product="${i}"></canvas></button>
   <div class="caption"><b>${name}</b><small>${money(cost(x))}</small></div>
   <p>${flowers.filter((_,k)=>x.q[k]).join('، ')}</p>
   <div class="buy"><button onclick="edit(sets[${i}][1])">خصّص الباقة</button><button aria-label="أضف ${name} إلى السلة" onclick="quickAdd(${i})">${icon('bag')}<span>أضف للسلة</span></button></div>
  </article>`
 }).join('')
 if(observer)observer.disconnect()
 if(!ready)return
 observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){paint(target,sets[+target.dataset.product][1],0,1,0);observer.unobserve(target)}
 }),{rootMargin:'350px'})
 document.querySelectorAll('[data-product]').forEach(c=>observer.observe(c))
}
function quickAdd(i){
 cart.push(structuredClone(sets[i][1]));info()
 toast('أضفنا «'+sets[i][0]+'» للسلة')
}
function slide(i){
 $('.hero').classList.toggle('fresh',!!i)
 document.querySelectorAll('#slides button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('.pitch h1').innerHTML=i?'هديّة على<br><em>ذوقك إنت</em>':'خلّي الورد<br><em>يحكي عنّك</em>'
 $('.pitch p').textContent=i?'اخلط الهدرانج الأزرق مع الجوري الخوخي والأقحوان. جرّب باقة نسيم البحر وعدّلها على ذوقك.':'في بَتْلة، بننسّق باقتك بإيدينا وعلى ذوقك، من أوّل وردة لآخر كلمة على بطاقة الإهداء.'
 $('.calls button').onclick=()=>i?edit(sets[22][1]):edit()
}
