const rent=true;
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
let ar=(params.get('lang')||sessionStorage.getItem('darbLang'))!=='en',onlySaved=false,current=null;
const t=(a,e)=>ar?a:e;
const cars=[
 ['corolla','تويوتا كورولا','Toyota Corolla','sedan',29,14900,'petrol'],
 ['sportage','كيا سبورتاج','Kia Sportage','suv',50,23500,'petrol'],
 ['elantra','هيونداي إلنترا','Hyundai Elantra','sedan',31,15800,'petrol'],
 ['tucson','هيونداي توسان','Hyundai Tucson','suv',48,22900,'petrol'],
 ['camry','تويوتا كامري','Toyota Camry','sedan',45,20900,'petrol'],
 ['bmw3','بي إم دبليو الفئة الثالثة','BMW 3 Series','sedan',85,28900,'petrol'],
 ['yaris','تويوتا يارس','Toyota Yaris','compact',24,10500,'petrol'],
 ['prado','تويوتا لاند كروزر برادو','Land Cruiser Prado','suv',95,0,'petrol'],
 ['rav4','تويوتا راف فور','Toyota RAV4','suv',55,24900,'petrol']
];
const stock=(rent?[0,1,6,2,3,8,4,5,7]:[5,7,4,1,2,0]).map(i=>cars[i]);
let favorites=[];try{favorites=JSON.parse(localStorage.getItem('fav')||'[]');if(!Array.isArray(favorites))favorites=[]}catch{}
const filters={model:'',type:'',budget:'',sort:'default'};
const name=c=>c[ar?1:2], price=c=>c[rent?4:5],num=n=>n.toLocaleString(ar?'ar-JO':'en-GB'),jd=n=>num(n)+' '+t('د.أ','JOD');
const type=k=>({sedan:t('سيدان','Sedan'),suv:t('رياضية متعددة الاستخدامات','SUV'),compact:t('مدمجة','Compact')})[k];
const rate=c=>jd(price(c))+(rent?t(' / يوم',' / day'):'');
function select(label,key,opts){return '<label>'+label+'<select id="'+key+'">'+opts.map(([v,l])=>'<option value="'+v+'" '+(String(filters[key])===String(v)?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'}
function paint(){
 document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
 $('language').textContent=ar?'English':'العربية';
 document.querySelector('.termsNav').textContent=t('دليل التأجير','Rental guide');document.querySelector('.termsNav').href='guide.html?lang='+(ar?'ar':'en');
 $('navinv').textContent=rent?t('أسطول درب','Our fleet'):t('سيارات المعرض','Collection');
 $('kicker').textContent=rent?t('درب لتأجير السيارات   /   الأردن','DARB CAR RENTAL   /   JORDAN'):t('أتيليه موتورز   /   عمّان','ATELIER MOTORS   /   AMMAN');
 $('headline').innerHTML=rent?t('وين ما ياخذك<br><em>الطريق.</em>','Wherever the<br><em>road takes you.</em>'):t('سيارة تستحق<br><em>نظرة ثانية.</em>','Worth a<br><em>second look.</em>');
 $('intro').textContent=rent?t('من شوارع عمّان لرمل الجنوب. اختار سيارتك واعرف تكلفة رحلتك قبل ما تطلع.','From Amman streets to the southern sands. Pick your car and price your trip before you go.'):t('تصفّح المجموعة على مهلك، احفظ السيارات اللي لفتت نظرك، واختار موعد المعاينة.','Explore the collection, shortlist your favourites and choose a time to see one up close.');
 $('discover').textContent=rent?t('اختار سيارة الرحلة','Find my rental'):t('اكتشف المجموعة','Explore the collection');
 $('guideTitle').textContent=t('قبل ما تستلم المفتاح','Before you pick up the keys');$('guideTitle').href='guide.html?lang='+(ar?'ar':'en');$('guideDesc').textContent=t('الأوراق المطلوبة، التأمين المسترد، سياسة الوقود والإلغاء.','Driver documents, refundable deposits, fuel and cancellations.');
 $('eyebrow').textContent=rent?t('على الطرق الأردنية','ON JORDANIAN ROADS'):t('اختيارات المعرض','THE SHOWROOM EDIT');
 $('title').textContent=rent?t('اختار رفيق الطريق','Pick your ride'):t('داخل المعرض','On the showroom floor');
 $('foot').textContent=t('تجربة عرض من TEVORLI • السيارات والأسعار توضيحية','Demo by TEVORLI • Illustrative stock and pricing');
 const all=t('الكل','All');
 $('filters').innerHTML=select(t('الموديل','Model'),'model',[['',t('كل الموديلات','All models')],...stock.map(c=>[c[0],name(c)])])+select(t('الهيكل','Body style'),'type',[['',all],...[...new Set(stock.map(c=>c[3]))].map(k=>[k,type(k)])])+select(rent?t('الميزانية اليومية','Daily budget'):t('ميزانية الشراء','Purchase budget'),'budget',[['',t('أي سعر','Any price')],...(rent?[30,45,55]:[15000,20000,25000]).map(n=>[n,t('حتى ','Up to ')+jd(n)])])+select(t('ترتيب العرض','Sort by'),'sort',[['default',t('اختياراتنا','Featured')],['low',t('الأقل سعرًا','Lowest price')],['high',t('الأعلى سعرًا','Highest price')]]);
 Object.keys(filters).forEach(k=>$(k).onchange=e=>{filters[k]=e.target.value;cards()});cards();
}
function cards(){const visible=stock.filter(c=>(!onlySaved||favorites.includes(c[0]))&&(!filters.model||filters.model===c[0])&&(!filters.type||filters.type===c[3])&&(!filters.budget||price(c)<=+filters.budget));if(filters.sort!=='default')visible.sort((a,b)=>(price(a)-price(b))*(filters.sort==='low'?1:-1));
 $('saved').textContent=(onlySaved?'♥ ':'♡ ')+t('المحفوظة','Saved')+' ('+num(favorites.length)+')';$('saved').setAttribute('aria-pressed',onlySaved);
 $('count').textContent=num(visible.length)+' '+t('سيارات','cars');
 $('grid').innerHTML=visible.map(c=>'<article class="card"><button class="photo" data-open="'+c[0]+'" aria-label="'+name(c)+'"><img loading="lazy" src="'+photo(c)+'" alt="'+name(c)+'"></button><button class="heart" data-save="'+c[0]+'" aria-pressed="'+favorites.includes(c[0])+'" aria-label="'+t('حفظ ','Save ')+name(c)+'">'+(favorites.includes(c[0])?'♥':'♡')+'</button><div class="body"><span class="meta">'+type(c[3])+' · '+num(specs[c[0]].seats)+' '+t('مقاعد','seats')+'</span><h3>'+name(c)+'</h3><div class="row"><b>'+rate(c)+'</b><button data-open="'+c[0]+'">'+(rent?t('المواصفات والأسعار','Details & rates'):t('عرض السيارة','View car'))+'</button></div></div></article>').join('')||'<div class="empty">'+t('ما في سيارات بتطابق اختيارك.','No cars match your selection.')+'<br><button class="clear" id="reset">'+t('عرض كل السيارات','Show all cars')+'</button></div>';
 if($('reset'))$('reset').onclick=()=>{Object.assign(filters,{model:'',type:'',budget:'',sort:'default'});onlySaved=false;paint()};
}
$('grid').onclick=e=>{const b=e.target.closest('button');if(!b){const card=e.target.closest('.card');if(card)card.querySelector('[data-open]').click();return}if(b.dataset.open)location.href=b.dataset.open+'.html?lang='+(ar?'ar':'en');if(b.dataset.save){const id=b.dataset.save;favorites=favorites.includes(id)?favorites.filter(k=>k!==id):[...favorites,id];try{localStorage.setItem('fav',JSON.stringify(favorites))}catch{}cards()}};
$('language').onclick=()=>{ar=!ar;sessionStorage.setItem('darbLang',ar?'ar':'en');const u=new URL(location.href);u.searchParams.set('lang',ar?'ar':'en');history.replaceState(null,'',u);paint()};
$('saved').onclick=()=>{onlySaved=!onlySaved;cards();$('collection').scrollIntoView()};
$('close').onclick=()=>$('detail').close();$('detail').onclick=e=>{if(e.target===$('detail'))$('detail').close()};
const photo=c=>(c[0]==='prado'?'hero':c[0])+'.jpg';
paint();
