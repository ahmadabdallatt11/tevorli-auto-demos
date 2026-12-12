const $=s=>document.querySelector(s), modal=$('dialog'),view=$('#view')
const paths={download:'M12 3V15M7 10L12 15L17 10M4 16V21H20V16',heart:'M20 5Q16 1 12 6Q8 1 4 5Q-1 10 12 21Q25 10 20 5Z',bag:'M4 7H20L21 21H3ZM9 10V6A3 3 0 0 1 15 6V10',expand:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',reset:'M4 10A8 8 0 1 1 5 17M4 4V10H10',card:'M2 5H22V19H2ZM2 5L12 13L22 5',wrap:'M3 10H21V6H3ZM5 10V21H19V10M12 6V21M12 6C3 6 7 -3 12 6C17 -3 21 6 12 6',flower:'M12 6C16 -3 23 6 17 9C26 10 21 20 15 16C19 24 5 24 9 16C3 20 -2 10 7 9C1 6 8 -3 12 6ZM15 11A3 3 0 1 1 9 11A3 3 0 1 1 15 11',spin:'M5 8C-3 11 4 17 12 17C21 17 26 11 19 8M8 14L12 17L8 20M12 4V12'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(b=>b.innerHTML=icon(b.dataset.i))
const flowers=['جوري وردي','جوري أبيض','جوري أحمر','دوّار الشمس','قرنفل بنفسجي','توليب وردي','أقحوان أبيض','جوري خوخي','هدرانج أزرق','ليليوم وردي','أوركيد','داليا خمري'],prices=[2,2,2,3,1.5,2.5,1,2.5,4,3,4,2.5],forms=['دائرية','مروحية','متدرّجة'],wraps=['كلاسيكي','طبقات','مخروطي'],papers=['عاجي','وردي','لافندر','زيتي','كراميل','أسود','سماوي','توتي','نعناعي'],ribbons=['وردي','خمري','ذهبي','أخضر','أبيض','كحلي','ليلكي'],cards=['مستطيلة','مقوّسة','بيضاوية'],envelopes=['كلاسيكي','ختم شمعي','بدون ظرف'],tones=['#fffaf0','#f9d8dd','#ddd3eb','#c8d6c9'],colors=['#eee0d1','#ecaeba','#bfa9d6','#94a992','#bd8966','#383236','#a7c7ec','#973555','#a5d8c6'],silks=['#d68f94','#8c1939','#d3a258','#506f58','#fff7ee','#253a64','#946cab']
const base={q:[7,5,3,0,0,0],form:0,wrap:0,paper:0,ribbon:0,green:0,msg:'',card:0,tone:0,env:0,envColor:1}
const sets=[['همسة حب',base],['شمس الصباح',{...base,q:[0,6,0,5,0,0],paper:4,ribbon:2,form:1}],['سحر اللافندر',{...base,q:[4,4,0,0,7,0],wrap:1,paper:2,ribbon:4}],['وعد أحمر',{...base,q:[0,0,19,0,0,0],paper:5,ribbon:1,green:1}],['ورد السكّر',{...base,q:[5,0,0,0,0,8],paper:1,wrap:2}],['سلام',{...base,q:[0,13,0,0,0,0],paper:3,ribbon:3,form:2}]]
const affordable=[
 ['وردة إلك',[0,0,1,0,0,0],0,0,1],
 ['صباح الخير',[0,0,0,1,0,0],2,4,2],
 ['ثنائي الورد',[1,1,0,0,0,0],0,1,0],
 ['همس بنفسجي',[0,0,0,0,3,0],0,2,4],
 ['ثنائي التوليب',[0,0,0,0,0,2],2,0,0],
 ['ثلاث أمنيات',[1,1,1,0,0,0],0,0,0],
 ['غيمة بيضا',[0,3,0,0,0,0],2,3,3],
 ['لمسة فرح',[0,2,0,1,0,0],0,4,2],
 ['حُب صغير',[0,0,4,0,0,0],0,5,1],
 ['نسمة',[2,1,0,0,2,0],0,2,0],
 ['شروق',[0,2,0,2,0,0],0,0,2],
 ['سكّر نبات',[2,0,0,0,0,2],1,1,4],
 ['طيف',[0,3,0,0,4,0],0,2,4],
 ['غروب',[2,2,0,2,0,0],2,4,2],
 ['حكاية ورد',[3,3,2,0,0,0],0,1,1],
 ['فرحة تخرّج',[0,4,0,3,0,0],0,5,2]
]
sets.unshift(...affordable.map(([name,q,wrap,paper,ribbon])=>[name,{...base,q,wrap,paper,ribbon}]))
const expandRecipe=x=>({...base,seed:0,...x,q:flowers.map((_,i)=>x.q[i]||0)})
const additions=[
 ['نسيم البحر',{1:3,6:4,7:3,8:3},1,0,3],
 ['نجوم بيضا',{6:5},2,8,3],
 ['شمس المشمش',{7:2,6:2},0,4,2],
 ['صباح أزرق',{8:1,6:3},0,6,5],
 ['فراشة',{10:1,4:2},0,2,6],
 ['مخمل',{11:5,7:4,0:4},1,7,1],
 ['ورد وليليوم',{9:3,1:4,0:3},1,1,4],
 ['حفل الحديقة',{6:7,3:3,7:4},0,3,3],
 ['ليلة بنفسجية',{10:4,4:6,8:2},1,2,6],
 ['تاج الورد',{2:6,11:5,1:6},1,5,2],
 ['سحابة',{8:3,1:5,6:4},0,6,4],
 ['فرح',{9:2,5:3,6:5},2,1,0],
 ['ضو القمر',{10:3,1:5,6:4},0,3,4],
 ['قطاف',{11:2,6:2},0,7,1]
]
for(const [name,q,wrap,paper,ribbon] of additions)sets.push([name,{...base,q,wrap,paper,ribbon}])
sets.forEach(pair=>pair[1]=expandRecipe(pair[1]))
let d=structuredClone(sets[22][1]),tab=0,cart=[],saved=[],timer
try{saved=JSON.parse(localStorage.batla||'[]').map(expandRecipe)}catch{}
const total=x=>x.q.reduce((a,b)=>a+b,0),cost=x=>x.q.reduce((a,b,i)=>a+b*prices[i],0)+[3,5,4][x.wrap]+(x.msg.trim()?1:0),money=n=>n.toFixed(2)+' د.أ',esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),match=()=>saved.findIndex(x=>JSON.stringify(x)===JSON.stringify({...d,msg:''}))
function toast(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').className='show';timer=setTimeout(()=>$('#toast').className='',2300)}
function info(){
 if(window.recolor)recolor();
 $('#price').textContent=money(total(d)?cost(d):0);$('#count').innerHTML=icon('flower')+(total(d)===1?'وردة واحدة':total(d)===2?'وردتان':total(d)+(total(d)>=3&&total(d)<=10?' وردات':' وردة'))
 $('#bag').innerHTML=icon('bag')+'<b>'+cart.length+'</b>';$('#fav').classList.toggle('active',match()>=0);$('#add').innerHTML=icon('bag')+'أضف إلى السلة';draw()
}
function choices(key,title,labels,swatches){
return '<h3>'+title+(swatches?' · '+labels[d[key]]:'')+'</h3><div class="row">'+labels.map((l,i)=>`<button aria-label="${l}" title="${l}" aria-pressed="${d[key]==i}" class="${swatches?'swatch':'choice'} ${d[key]==i?'selected':''}" style="background-color:${swatches?.[i]||''}" onclick="pick('${key}',${i})">${swatches?'':l}</button>`).join('')+'</div>'}
function pick(k,i){record();d[k]=i;render()}
function amount(i,v){if(v>0&&total(d)>=35)return toast('الحد الأعلى 35 وردة');if(d.q[i]+v<0)return;record();d.q[i]+=v;render()}
function edit(x){openStudio();if(x){record();d=structuredClone(x);resetView()}modal.close();tab=0;render();$('#work').scrollTop=0}
function switchTab(i){tab=i;render();$('#work').scrollTop=0}
function render(){
 $('#tabs').innerHTML=['الورد','التغليف','البطاقة'].map((t,i)=>`<button class="${tab===i?'on':''}" onclick="switchTab(${i})">${icon(['flower','wrap','card'][i])}${t}</button>`).join('')
 $('#options').innerHTML=tab===0?'<div class="grid">'+flowers.map((l,i)=>`<div class="flower ${d.q[i]?'selected':''}"><button onclick="amount(${i},1)">${d.q[i]?'<span class="check">✓</span>':''}<img alt="" src="${i<6?i:'new'+(i-6)}.webp">${l}<small>${money(prices[i])}</small></button><div class="qty"><button aria-label="إنقاص ${l}" onclick="amount(${i},-1)" ${d.q[i]?'':'disabled'}>−</button>${d.q[i]}<button aria-label="إضافة ${l}" onclick="amount(${i},1)">+</button></div></div>`).join('')+'</div>'+choices('form','شكل الباقة',forms)+choices('green','الإضافات النباتية',['أوراق وجيبسوفيلا','أوراق فقط','بدون إضافات'])+'<p style="margin-top:14px">يشمل المجموع التغليف من 3 د.أ</p><button class="secondary" onclick="record();d.q.fill(0);render()">إزالة كل الورد</button>':
 tab===1?choices('wrap','شكل التغليف',wraps.map((x,i)=>x+' · '+[3,5,4][i]+' د.أ'))+choices('paper','لون الورق',papers,colors)+choices('ribbon','شريط الساتان',ribbons,silks)+choices('form','شكل الباقة',forms):
 `<label for="message">رسالة الإهداء · 1 د.أ عند كتابة رسالة</label><textarea id="message" rows="3" maxlength="140" placeholder="اكتب كلماتك هنا..." onfocus="record()" oninput="d.msg=this.value;note();info()">${esc(d.msg)}</textarea><small id="limit"></small><div id="note"></div>`+choices('card','شكل البطاقة',cards)+choices('tone','لون البطاقة',papers.slice(0,4),tones)+choices('env','شكل الظرف',envelopes)+(d.env!==2?choices('envColor','لون الظرف',papers,colors):'')
 if(tab===2)note();extraControls();info()
}
function note(){ $('#limit').textContent=d.msg.length+' / 140';$('#note').innerHTML=`<div class="card" style="background:${tones[d.tone]};border-radius:${['2px','100px 100px 5px 5px','50%'][d.card]};padding:${[26,40,49][d.card]}px">${esc(d.msg)||'من القلب، إليك'}</div>`+(d.env===2?'':`<svg viewBox="0 0 180 96" style="display:block;margin:auto;width:130px;height:70px;background:${colors[d.envColor]}"><path d="M0 96L90 30L180 96" fill="#fff3"/><path d="M0 0L90 60L180 0" fill="#0002"/>${d.env?'<circle cx="90" cy="57" r="13" fill="#842841" stroke="gold"/>':''}</svg>`)}
function show(title,body,items=[]){$('#content').innerHTML='<h2>'+title+'</h2>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0;$('#content').querySelectorAll('canvas').forEach((c,i)=>paint(c,items[i],0,1,0))}
const thumb='<canvas width="420" height="480"></canvas>'
function gallery(limit=Infinity){
 modal.close()
 $('#maxCost').value=Number.isFinite(limit)?limit:''
 $('#find').value='';$('#occasion').value='';$('#sort').value=''
 if(location.hash==='#bouquets')route()
 else location.hash='bouquets'
}
function persist(){try{localStorage.batla=JSON.stringify(saved)}catch{}}
function save(){if(!total(d))return toast('اختر وردة أولاً');let i=match();if(i<0)saved.push(structuredClone({...d,msg:''}));else saved.splice(i,1);persist();info();toast(i<0?'حفظنا التصميم بدون نص الرسالة':'أزلنا الباقة من المفضلة')}
function describe(x){return x.q.map((n,i)=>n?n+' '+flowers[i]:'').filter(Boolean).join('، ')+' · '+forms[x.form]+' · '+wraps[x.wrap]+' '+papers[x.paper]+' · شريط '+ribbons[x.ribbon]+' · '+['أوراق وجيبسوفيلا','أوراق','بدون إضافات'][x.green]+(x.msg.trim()?'<br>بطاقة '+cards[x.card]+' · '+papers[x.tone]+' · '+envelopes[x.env]+(x.env===2?'':' '+papers[x.envColor])+'<br>«'+esc(x.msg)+'»':'')}
function list(f){let a=f?saved:cart;show(f?'المفضلة':'سلة الورد',a.length?a.map((x,i)=>`<div class="item">${thumb}<div><b>${money(cost(x))}</b><small>${describe(x)}</small><div class="row"><button class="secondary" onclick="edit(${f?'saved':'cart'}[${i}])">${f?'استخدم التصميم':'نسخ للتعديل'}</button><button class="secondary" onclick="${f?'saved':'cart'}.splice(${i},1);persist();info();list(${f})">إزالة</button></div></div></div>`).join('')+(f?'':'<strong class="summary">المجموع '+money(sum())+'</strong><button class="primary" onclick="checkout()">إتمام الطلب</button>'):'<p>لا توجد باقات هنا بعد.</p><button class="secondary" onclick="gallery()">تصفّح الباقات الجاهزة</button>',a)}
const favorites=()=>list(true),basket=()=>list(false),sum=()=>cart.reduce((s,x)=>s+cost(x),0)
function add(){if(!total(d))return toast('اختر وردة أولاً');cart.push(structuredClone(d));info();basket()}
function checkout(){
let today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Amman'}).format(new Date())
show('إتمام الطلب',`<p>طلب تجريبي فقط. استخدم بيانات افتراضية، لن يتم إرسالها أو خصم أي مبلغ.</p><form id="order" autocomplete="off"><label>الاسم<input required pattern=".*\\S.*" maxlength="60"></label><label>رقم الهاتف<input type="tel" required pattern="[0-9]{9,15}" placeholder="0790000000"></label><label>طريقة الاستلام<select onchange="$('#address').hidden=!this.selectedIndex;$('#loc').required=!!this.selectedIndex;$('#due').textContent=money(sum()+3*this.selectedIndex)"><option>استلام من المحل · مجاناً</option><option>توصيل داخل عمّان · 3 د.أ</option></select></label><label hidden id="address">العنوان<input id="loc" pattern=".*\\S.*"></label><label>التاريخ<input type="date" required min="${today}" value="${today}"></label><strong id="due" class="summary">${money(sum())}</strong><button class="primary">تأكيد الطلب التجريبي</button></form>`)
 $('#order').onsubmit=e=>{e.preventDefault();show('اكتملت تجربة الطلب','<p>قيمة الطلب '+$('#due').textContent+' · لم يُرسل أي طلب للمحل.</p><br><button class="primary" onclick="edit()">العودة إلى المصمّم</button>');cart=[];info()}
}
