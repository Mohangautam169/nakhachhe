// Menu data shared by all pages. item: string = included; [label,[options]] = customer chooses one
window.MENUS=[
 {id:'small',name:'Small Menu',from:23,courses:[['Menu',[
   'Papad',
   ['Rice',['Pulao','Plain Rice','Jeera Rice']],
   ['Dal',['Dal Fry','Rajma','Dal Makhani']],
   ['Curry',['Goat Curry','Chicken Curry','Butter Chicken']],
   ['Vegetable',['Cauli Tarkari','Matar Paneer','Palak Paneer']],
   ['Chutney / Achar',['Tomato Chutney','Mix Achar','Tomato Achar with Tofu','Tomato Achar with Masaura']]]]]},
 {id:'medium',name:'Medium Menu',from:26,note:'For 15+ guests',tiers:[[15,28],[20,27],[25,26]],courses:[
  ['Entree',[
   ['Furandana',['Plain','Spicy']],
   ['Achar',['Mix Achar','Piro Sandheko Aalu']],
   ['Sadheko',['Badam Sadheko','Masaura Sadheko']],
   ['Chicken',['Chicken Chilly','Chicken Chhoila']]]],
  ['Mains',[
   ['Rice',['Pulao','Plain Rice']],
   ['Dal / Vegetable',['Rajma','Dal Makhani','Cauli Aalu']],
   ['Curry',['Goat Curry','Chicken Curry']],
   ['Tomato Achar',['with Tofu','with Masaura']]]]]},
 {id:'large',name:'Large Menu',from:35,note:'For 15+ guests',tiers:[[15,37],[20,36],[25,35]],courses:[
  ['Entree',[
   ['Snack',['Furandana','Chiura','Puff Rice']],
   ['Achar',['Mix Achar','Grated Mula Achar','Piro Sandheko Aalu']],
   ['Sadheko',['Badam Sadheko','Masaura Sadheko']],
   'Prawn',
   ['Starter',['Samosa Chat','Pakauda','Aalu Chop','Veg. Spring Roll']],
   ['Special',['Chicken Chilly','Sausage Chilly','Pork Chilly','Paneer Chilly','Chips Chilly','Chicken Chhoila','Mushroom Chhoila','Bhutan Fry','Small Fried Fish','Fried Chicken','Chowmein','Fried Momo (5 pcs each)','Jibro Fry']]]],
  ['Mains',[
   'Papad',
   ['Rice',['Pulao','Plain Rice','Jeera Rice']],
   ['Dal',['Dal Fry','Rajma','Dal Makhani']],
   ['Curry',['Goat Curry','Chicken Curry','Butter Chicken']],
   ['Vegetable',['Cauli Tarkari','Matar Paneer','Palak Paneer']],
   ['Tomato Achar',['with Tofu','with Masaura']]]],
  ['Dessert',[
   ['Dessert',['Yoghurt with Lal-Mohan','Rasmalai (+$1 pp)','Chocolate Ice-cream','Strawberry Ice-cream','Vanilla Ice-cream']]]]]},
 {id:'newari',name:'Newari Menu',from:28,note:'For 15+ guests',courses:[
  ['Menu',['Baji (Chiura)','Bhatmas','Anda (Boiled Egg)','Bara','Mix Achar',
   ['Goat',['Choila','Dyakula (Skin-on Goat Stew)']],
   'Bodi','Piro Aalu','Aloo Tama']],
  ['Dessert',[
   ['Dessert',['Yoghurt with Lal-Mohan','Yoghurt with Rasbari','Yomari (+$4 pp)']]]]]},
 {id:'sitan',name:'Sitan Menu',from:21,courses:[['Menu',[
   ['Snack',['Chiura','Furandana']],
   'Badam Sadeko',
   ['Fry',['Bhutan Fry','Pangra Fry','Chicken Roast']],
   ['Chicken / Sausage',['Chicken Choila','Chicken Chilli','Sausage Chilli']],
   'Piro Sadeko Aalu']]]},
 {id:'puja',name:'Puja Set Menu',from:20,extras:'Extras available: Sel-roti (minimum 10 pieces) and small Puri (2 pieces). Add them in your event description.',courses:[['Menu',[
   ['Samosa / Puri',['Samosa (2 pcs per person)','Puri (2 pcs per person)']],
   ['Sweet',['Kheer','Sooji Halwa']],
   'Mix Achar',
   ['Chana / Kerau',['Chana','Aalu Kerau']],
   ['Vegetable',['Aalu Cauli','Matar Paneer']]]]]},
 {id:'custom',name:'Customised Menu',custom:true}
];
window.MENU_INFO={
 small:{tag:'Great value mains',blurb:['Rice, dal and a curry','Vegetable dish and achar','Papad']},
 medium:{tag:'Entrees + mains',blurb:['4 entrees: furandana, achar, sadheko, chicken','4 mains: rice, dal, curry, tomato achar','$28 pp, dropping to $26 pp for 25+ guests']},
 large:{tag:'Our full feast',blurb:['6 entrees incl. prawn and a special of your choice','6 mains with goat, chicken or butter chicken','Dessert included · $37 pp, dropping to $35 pp for 25+ guests']},
 newari:{tag:'Traditional Newari',blurb:['Baji, bara, bhatmas, anda, bodi','Choila or dyakula, piro aalu, aloo tama','Dessert included']},
 sitan:{tag:'Snacks for gatherings',blurb:['Chiura or furandana, badam sadeko','Bhutan fry, pangra fry or chicken roast','Choila or chilli, piro sadeko aalu']},
 puja:{tag:'For pujas and ceremonies',blurb:['Samosa or puri','Kheer or sooji halwa','Chana or aalu kerau, aalu cauli or matar paneer']},
 custom:{tag:'Your menu, your way',blurb:['Mix and match dishes','Special requests and dietary needs','Call us on 0426 545 009']}
};
