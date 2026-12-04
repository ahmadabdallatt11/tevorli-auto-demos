const rawFleet={
 corolla:['تويوتا كورولا','Toyota Corolla','LE',2024,'2.0 L','CVT',5,3,'p',29,200,200,.12],
 sportage:['كيا سبورتاج','Kia Sportage','S',2025,'2.0 L','6AT',5,3,'p',50,300,200,.18],
 yaris:['تويوتا يارس','Toyota Yaris','G',2015,'1.5 L','4AT',5,1,'p',24,150,180,.10],
 elantra:['هيونداي إلنترا','Hyundai Elantra','Limited',2021,'2.0 L','IVT',5,2,'p',31,200,200,.12],
 tucson:['هيونداي توسان','Hyundai Tucson','Plug-in Hybrid',2025,'1.6 L Turbo','6AT',5,3,'ph',48,300,200,.18],
 rav4:['تويوتا راف فور','Toyota RAV4','Prime XSE',2024,'2.5 L','eCVT',5,3,'ph',55,350,200,.18],
 camry:['تويوتا كامري','Toyota Camry','Ascent',2018,'2.5 L','6AT',5,3,'p',45,250,200,.15],
 bmw3:['بي إم دبليو الفئة الثالثة','BMW 3 Series','318d SE',2019,'2.0 L Turbo','8AT',5,2,'d',85,450,180,.25],
 prado:['تويوتا لاند كروزر برادو','Land Cruiser Prado','TX',2024,'2.4 L Turbo','8AT',7,2,'p',95,500,180,.30]
};
const specs=Object.fromEntries(Object.entries(rawFleet).map(([id,[ar,en,trim,year,engine,gear,seats,bags,fuel,rate,deposit,km,extra]])=>[id,{id,ar,en,trim,year,engine,gear,seats,bags,fuel,rate,deposit,km,extra}]));
