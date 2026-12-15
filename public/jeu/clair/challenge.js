const Challenge=(()=>{
 const banks={
  mammiferes:{title:'Mammifères',words:['ÂNE','CHAT','CHIEN','LION','RAT','RENNE','LOUTRE','TAUPE','OURS','LOUP','TIGRE','ZÈBRE','CHEVAL','VACHE','COCHON','LAPIN','SINGE','DAUPHIN','BALEINE','GIRAFE']},
  oiseaux:{title:'Oiseaux',words:['AIGLE','CANARD','CYGNE','MERLE','MÉSANGE','MOINEAU','PIGEON','POULE','CORBEAU','HIBOU','CHOUETTE','AUTRUCHE','PINGOUIN','PERROQUET','TOUCAN','FAUCON','HIRONDELLE','ROUGE-GORGE']},
  fruits:{title:'Fruits',words:['POMME','POIRE','BANANE','KIWI','ORANGE','CITRON','FRAISE','FRAMBOISE','CERISE','PÊCHE','ABRICOT','PRUNE','RAISIN','MELON','PASTÈQUE','ANANAS','MANGUE','FIGUE','DATTE','GROSEILLE']}
 };
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[\s’'\-]/g,'');
 function match(theme,word){const n=norm(word),bank=banks[theme];if(!bank)return null;return bank.words.find(w=>norm(w)===n||(!/[SX]$/.test(norm(w))&&norm(w)+'S'===n)||(w==='CHEVAL'&&n==='CHEVAUX')||(w==='HIBOU'&&n==='HIBOUX')||(w==='CORBEAU'&&n==='CORBEAUX')||(w==='MOINEAU'&&n==='MOINEAUX'))||null;}
 function score(words,errors){return Math.max(0,words.reduce((a,w)=>a+10+norm(w).length,0)-errors*3);}
 function cryptogram(difficulty,mistakes,hints){return Math.max(10,({easy:100,normal:150,hard:200}[difficulty]||150)-8*mistakes-20*hints);}
 return {banks,norm,match,score,cryptogram};
})();
if(typeof module!=='undefined')module.exports=Challenge;
export default Challenge;
