"use strict";
const Viaggio = (() => {
 const elenco = [
  [2002,"tibet","La montagna del saggio","neve","pino",210,["michela"]],
  [2101,"anima","Il lago dell’Anima","acqua","corallo",190,["lucia","alice"],["ninfea","ninfea","ninfea","ninfea","ninfea","ninfea"],"campanella","Abbina le ninfee ai suoni delle sei pozze."],
  [2102,"mente","La macchina della Mente","citta","lampione",145,["fabrizio","lello"],["rot4","rot5","rot6","rot7","rot8","rot9"],"ruota","I perni mostrano il numero di denti degli ingranaggi."],
  [2103,"spirito","Il canyon dello Spirito","sabbia","palma",12,["pia","nicolas"],["tamburo","tamburo","tamburo","tamburo","tamburo","tamburo"],"lanterna","Metti i tamburi dal suono più grave al più acuto."],
  [2104,"unione","L’unione delle sfere","neve","pino",280,[],null,null,"Spingi tutte e tre le sfere senza lasciarle fermare."],
  [2105,"yucatan","Il labirinto dello Yucatán","prato","albero",140,["jay","gio"],["sole","goccia","serpe","luna","stella","germoglio"],"colonna","Confronta le incisioni delle pietre con la ruota di pietra."],
  [2001,"egitto","Le sale sotto la Sfinge","sabbia","palma",40,["gp","stefania"],["vaso","statua","ankh","occhio","piramide","scarabeo"],"obelisco","Osserva le sagome. Porta ogni oggetto alla sua ombra."],
  [2107,"atlantico","L’Atlantico sommerso","acqua","corallo",175,["tequila","michela","lucia","alice","fabrizio","lello","pia","nicolas","jay","gio","gp","stefania"],["conchiglia","conchiglia","conchiglia","colonna","colonna","colonna"],"gemma","Ordina le conchiglie e le colonne dalla più piccola alla più grande."]
 ];
 const palette=["#6adaff","#7bffb5","#ff9c81"], nFreq=[262,330,392,440,523,659];
 const sigilli=["☀","◈","∿","☾","✧","❧"];
 const dati=CURA.viaggio ||= {aperti:0,cap:{},cura:[80,80,80],tempo:Date.now(),prologo:false};
 const musica=new Audio("media/musica.mp3");musica.loop=true;musica.volume=.22;
 const stanza=$("vDialog"), testo=$("vContenuto");
 const arrangiamento=[4,1,5,0,3,2], nicchie=Array.from({length:6},(_,i)=>({x:1930+i*151,y:742}));
 let index=0,d=null,p=null,presa=null,bersagli=[],punti=[],camera=null,finale=null,dialogAudio=null;
 const id=()=>elenco[index][1];
 const col=()=>id()==="anima"?"#87e2ff":id()==="mente"?"#71ffad":id()==="spirito"?"#ffad82":id()==="egitto"?"#ffcf83":"#a8ffe1";
 const toglie=()=>{if(stanza.open)stanza.close()};
 function aggiornaTempo(){
  const ora=Date.now(), ore=Math.max(0,ora-dati.tempo)/3600000;
  dati.cura=dati.cura.map(x=>Math.max(14,x-ore*1.35));dati.tempo=ora;
 }
 function mem(){aggiornaTempo();salvaCura()}
 function cambiaCura(i,n){aggiornaTempo();dati.cura[i]=stringi(dati.cura[i]+n,14,100);salvaCura();conta()}
 function nuovoCap(){return {posa:Array(6).fill(-1),chiavi:[0,0,0],scoperta:false,tana:0,concluso:false,energia:7,disturbo:0}}
 function inizio(){const i=elenco.findIndex(v=>v[1]===Q.get("posto"));return i>=0?elenco[i][0]:elenco.some(v=>v[0]===CURA.m)?CURA.m:TIBET}
 function entra(){
  $("bRic").hidden=true;$("bRic").style.display="none";
  if(!Q.has("posto")&&!dati.prologo){
   dati.prologo=true;mem();film(()=>arrivo());
  }else arrivo();
  SU.trillo();
 }
 function ambiente(m){
  const v=elenco.find(a=>a[0]===m);
  if(!v||m===TIBET||m===EGITTO)return null;
  const [numero,tema,nome,tipo,alb,tinta]=v;
  const suolo={neve:[173,184,211],citta:[49,88,66],sabbia:[164,76,45],prato:[37,95,58],acqua:[13,61,83]}[tipo];
  return {nome,tema,tinta,gira:tinta-120,tipo,alb,ks:.8,suolo,pesi:{albero:.77,fiore:.43,fungo:.3,cristallo:.6,blob:.23,giochi:.37,lago:tipo==="acqua"?1:0,casa:0,quadro:0,madre:0,fata:.75,uccello:1}};
 }
 function arte(n,w,h,disegna){
  if(AIMG[n])return;
  const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");disegna(g,w,h);
  const im=new Image();im.src=c.toDataURL();AIMG[n]=im;
 }
 function pietra(n,seg,k,hue){
  arte(n,136,135,(g,w,h)=>{
   const r=51, cx=w/2,cy=h/2, f=g.createRadialGradient(cx-12,cy-17,5,cx,cy,57);
   f.addColorStop(0,"hsl("+hue+" 60% 75%)");f.addColorStop(.68,"hsl("+hue+" 50% 46%)");f.addColorStop(1,"#112e3b");
   g.beginPath();
   for(let i=0;i<k*4;i++){
    const a=TAU*i/(k*4),d=k<8&&[1,2].includes(i%4)?r+11:r;
    g.lineTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d);
   }
   g.closePath();g.strokeStyle="#c7ffe6";g.lineWidth=2;g.fillStyle=f;g.fill();g.stroke();
   g.beginPath();g.arc(cx,cy,30,0,TAU);g.strokeStyle="#d8ffde77";g.stroke();
   g.fillStyle="#e8ffed";g.font="bold 44px system-ui";g.textAlign="center";g.textBaseline="middle";g.fillText(seg,cx,cy+1);
  });
 }
 function creativi(){
  for(let i=0;i<6;i++)pietra("rot"+(i+4),String(i+4),i+4,141);
  ["sole","goccia","serpe","luna","stella","germoglio"].forEach((n,i)=>pietra(n,sigilli[i],9,35+i*6));
  arte("conchiglia",130,96,(g,w,h)=>{
   const f=g.createLinearGradient(0,5,0,h);f.addColorStop(0,"#ffcfeb");f.addColorStop(.5,"#a395f6");f.addColorStop(1,"#7852a5");
   g.beginPath();g.moveTo(65,89);
   for(let i=0;i<9;i++){
    const a=Math.PI+(i+.5)*Math.PI/9,x=65+Math.cos(a)*54,y=82+Math.sin(a)*72;
    const b=Math.PI+(i+1)*Math.PI/9;g.quadraticCurveTo(x,y-9,65+Math.cos(b)*54,82+Math.sin(b)*65);
   }
   g.closePath();g.fillStyle=f;g.fill();g.strokeStyle="#ffefe2";g.lineWidth=2;g.stroke();
   for(let i=1;i<9;i++){g.beginPath();g.moveTo(65,83);g.lineTo(65+Math.cos(Math.PI+i*Math.PI/9)*48,82+Math.sin(Math.PI+i*Math.PI/9)*59);g.strokeStyle="#fce2ff99";g.stroke()}
  });
  arte("tavoletta",124,169,(g,w,h)=>{
   const punti=[[62,7],[105,32],[114,113],[61,160],[11,115],[21,35]];
   const f=g.createLinearGradient(0,0,w,h);f.addColorStop(0,"#dcffe9");f.addColorStop(.31,"#38ff94");f.addColorStop(1,"#006f65");
   g.beginPath();punti.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle=f;g.fill();g.lineWidth=3;g.strokeStyle="#c1fff4";g.stroke();
   punti.forEach(([x,y])=>{g.beginPath();g.moveTo(62,80);g.lineTo(x,y);g.strokeStyle="#e6ffec70";g.stroke()});
   g.font="36px system-ui";g.fillStyle="#f5fff4";g.textAlign="center";g.fillText("✧",62,93);
  });
 }
 function sporco(){return d && d.posa.some((v,i)=>v!==i)}
 function aggiungi(file,x,h,opt={}){const a=abi(file,x,opt.z||1,h,opt);ABI.push(a);return a}
 function tema(){
  const scene={
   anima:[["oasi",340,.5,280],["barca",3100,.74,230],["fenicottero",880,1,160],["ninfea",3750,1,105],["oasi",6400,.52,350],["barca",6900,.72,260]],
   mente:[["ruota",900,.62,380],["obelisco",2900,.63,440],["ruota",5050,.69,560],["stupa",6860,.61,380],["ruota",6600,1,190]],
   spirito:[["tamburo",800,.74,240],["obelisco",2700,.58,380],["colonna",5260,.6,350],["colonna",6400,.74,420],["falco",1200,1,155]],
   unione:[["monastero",1150,.53,500],["stupa",3320,.68,300],["monastero",6700,.48,470],["monaco",5150,1,245]],
   yucatan:[["tempio",940,.54,510],["cobra",1100,1,115],["colonna",2970,.68,300],["tempio",5030,.5,520],["tempio",6950,.66,350],["falco",1600,1,135]],
   atlantico:[["tempio",1050,.57,420],["colonna",3650,.7,335],["coccodrillo",1220,1,155],["barca",2670,.54,270],["tempio",5980,.5,555],["barca",7330,.59,350]]
  };
  (scene[id()]||[]).forEach(([n,x,z,h])=>aggiungi(n,x,h,{z,balla:["ruota","barca","tamburo"].includes(n)?1:0,vivo:1,...(n==="falco"?{vola:120,y:340}:{})}));
 }
 function scalaPezzo(i){
  if(id()==="spirito")return 160-i*17;
  if(id()==="atlantico")return i<3?61+i*24:60+(i-3)*34;
  if(id()==="egitto")return [126,120,87,64,114,83][i];
  return 100;
 }
 function contenitoreChiave(i,x,y){
  const q=COSE.filter(a=>a.oro)[i];if(!q)return;
  Object.assign(q,{viaggio:i,x,y,cielo:0,preso:d.chiavi[i]===1?0:-99,t0:T});
 }
 function checkpoint(){
  if(!d||index!==0||fattoQui()||!TIB.on||TIB.tunnel||dito.abi)return;
  const chiavi=COSE.filter(a=>a.oro).map(a=>[a.x,a.y,a.preso===0?1:a.preso>0?2:0]);
  const pos=ABI.filter(a=>a.mob&&a.slot>=0).map(a=>[a.mob,a.c,a.slot]);
  const v={chiavi,pos,flag:TIB.flagOk,cio:TIB.cioOk,via:TIB.via,catena:TIB.catena,giro:TIB.giro,
   sfere:TIB.giro>=3?[0,1,2].filter(i=>TIB.sfere>0&&!ABI.some(a=>a.sf===i)):[]};
  if(JSON.stringify(d.check)!==JSON.stringify(v)){d.check=v;mem()}
 }
 function sistemaChiavi(){
  if(!d||index===4)return;
  if(index===0){
   const v=d.check;if(!v||fattoQui())return;
   Object.assign(TIB,{flagOk:v.flag,cioOk:v.cio,catena:v.catena,giro:v.giro,via:v.via,sfere:v.sfere.length});
   NCHIAVI=v.chiavi.filter(q=>q[2]===2).length;
   const oro=COSE.filter(a=>a.oro);
   v.chiavi.forEach(([x,y,st],i)=>{if(oro[i])Object.assign(oro[i],{x,y,preso:st===1?0:-99,cielo:0})});
   if(v.flag&&!v.chiavi[0]?.[2])tibChiave(0,2400,600);
   if(v.cio&&!v.chiavi[1]?.[2])tibChiave(1,T_SC[4].x,532);
   for(const [mob,c,slot] of v.pos){const a=ABI.find(a=>a.mob===mob&&a.c===c);if(a)tibPosa(a,slot)}
   if(v.via){const a=ABI.find(a=>a.n==="sasso");if(a)a.x=a.x0=2900}
   if(!v.catena){
    const a=tibMon();if(a)a.x=a.x0=6030;
    if(v.giro<3)TIB.fase="riprendi";
    else [7180,7320,7460].forEach((x,i)=>{if(!v.sfere.includes(i))aggiungi("luce",x,100,{luce:1,sf:i,y:GY-50})});
   }
   return;
  }
  contenitoreChiave(0,2685,616);contenitoreChiave(1,3695,733);contenitoreChiave(2,4220,681);
 }
 function costruisci(){
  index=elenco.findIndex(a=>a[0]===mondo);if(index<0){d=null;return}
  d=dati.cap[id()] ||= nuovoCap();p=null;presa=null;camera=null;finale=null;bersagli=[];punti=[];
  if(index===0){if(fattoQui())dati.aperti=Math.max(dati.aperti,1);return}
  creativi();
  if(index!==6)tema();
  OGG=OGG.filter(a=>a.t!=="pers"&&!(a.t==="portale"&&a.s<1));
  [690,1125,4300,4750,6150,6630,7070,7390,7650,8000,8310,8520].forEach((x,i)=>{
   const n=elenco[index][6][i];if(n&&PERS[n])OGG.push(nuovo("pers",x,TERRA+22,.91,1,0,0,n));
  });
  if(index===6){
   ABI=ABI.filter(a=>!(a.z===1&&a.x>1540&&a.x<2790&&["vaso","sarcofago","cobra","mummia"].includes(a.n)));
   aggiungi("mummia",3140,170,{vivo:1});
  }
  if(index===1&&dati.ritorno)aggiungi("luce",990,130,{luce:1,viaggioPremio:"ricarica",y:754});
  if(index===4||d.concluso){COSE.forEach(a=>{if(a.oro)a.preso=-99});return}
  elenco[index][7].forEach((file,i)=>{
   const casa=1810+arrangiamento[i]*175,y=898;
   const a=aggiungi(file,casa,scalaPezzo(i),{viaggioPezzo:i,casa,base:y,y,slot:d.posa[i]});
   if(a.slot>=0){a.x=nicchie[a.slot].x;a.y=nicchie[a.slot].y}
  });
  const esca=[1,3].includes(index)?"irrequieto":"gentile";
  aggiungi(esca,3210,193,{vivo:1,viaggioEsca:true});
  aggiungi(index===6?"sarcofago":"porta_oro",3380,203,{viaggioEsca:true});
  aggiungi(elenco[index][8],3680,138,{viaggioTana:true});
  if(!d.scoperta)aggiungi("sasso",4200,93,{viaggioPista:true});
  aggiungi("lanterna",1515,117,{viaggioAiuto:true});
  if(index!==6)aggiungi(index===1?"campana":index===5?"tempio":index===7?"ruota":index===3?"tamburo":"ruota",5520,239,{viaggioProva:true,balla:1});
  NCHIAVI=d.chiavi.filter(v=>v===2).length;
  if(d.risolto)ricompensa();
 }
 function attivo(){return !!d}
 function arrivo(){
  if(!d)return false;
  if($("inizio").style.display!=="none"||$("film").classList.contains("su"))return true;
  if(cam<=310)cam=index===0?740:index===6?1040:700;
  if(index===0&&!fattoQui()){
   if(!d.arrivato){d.arrivato=true;mem();racconta([["monaco","Il vento ha sparpagliato le mie cose. Le bandierine vanno sulla corda, le ciotole sul muretto. Cammina verso destra e tocca quello che incontri."]])}
   else di("Segui la corda del vento e il muretto delle ciotole.",3400);
  }else di(elenco[index][2]+" · "+(d.concluso?"La porta in fondo è aperta.":index===4?"Ritrova il saggio davanti alle tre sfere.":elenco[index][9]),5400);
  conta();return true;
 }
 function porte(){
  if(!d)return;
  OGG.filter(o=>o.t==="portale").forEach(o=>{
   if(o.s<1){o.dest=mondo;o.st.on=0;return}
   o.dest=elenco[Math.min(index+1,7)][0];
   o.st.on=(index===0?fattoQui():d.concluso)?1:0;
  });
 }
 function portale(o){
  if(!d)return false;
  if(o.s<1||!o.st.on){SU.vetro(2);di("La porta aspetta che questo luogo risuoni.",3400);return true}
  if(index===7){mostraFinale();return true}
  return false;
 }
 function sblocco(){dati.aperti=Math.max(dati.aperti,Math.min(index+1,7));mem();porte();conta()}
 function reset(){
  if(index!==4&&d&&!d.concluso)dati.cap[id()]=index===0?{...nuovoCap(),arrivato:true}:nuovoCap();
  mem();
 }
 function chiave(it){
  if(index===0){checkpoint();return}
  if(it.viaggio!==undefined){d.chiavi[it.viaggio]=2;mem();di(NCHIAVI===3?"Le tre chiavi sono in risonanza. Cerca la prova più avanti.":"Chiave d’oro · "+NCHIAVI+"/3",3900)}
 }
 function libera(i){
  if(d.chiavi[i])return;
  d.chiavi[i]=1;
  const q=COSE.find(a=>a.viaggio===i);if(q){q.preso=0;q.t0=T;const [x,y]=tp(q.x,q.y-35);scintille(x,y,36,49,6,1,1)}
  mem();SU.campana(8);
 }
 function conta(){
  if(!d)return false;
  const t=$("conta");
  t.textContent=(index+1)+"/8  ·  "+(index!==4?"🗝 "+NCHIAVI+"/3":"✦")+"  ·  ◆ "+elenco.slice(5).filter(v=>dati.cap[v[1]]?.concluso).length+"/3";
  t.setAttribute("aria-label",elenco[index][2]+", "+NCHIAVI+" chiavi");
  const box=$("vCura");box.replaceChildren();
  ["Anima","Mente","Spirito"].forEach((nome,i)=>{
   const a=document.createElement("label"),b=document.createElement("meter");
   Object.assign(b,{min:0,max:100,value:dati.cura[i]});a.style.setProperty("--vcol",palette[i]);b.setAttribute("aria-label",nome);
   a.append(nome,b);box.append(a);
  });return true;
 }
 function indizio(a){
  const mess=index===0?tibSugg():index===4?elenco[index][9]:
   sporco()?elenco[index][9]:!d.chiavi[1]?"La chiave è nascosta nell’oggetto che vibra, oltre la porta dorata. Bussa tre volte.":
   !d.chiavi[2]?"C’è una chiave sotto il sasso, appena prima della prova.":
   NCHIAVI<3?"Raccogli i bagliori d’oro emersi vicino alle nicchie, all’oggetto e al sasso.":"Segui il sentiero fino alla prova.";
  if(a)fumetto(a,mess);else di(mess,5600);
  if(index===0&&d&&!TIB.flagOk)TIB.olo=T+9;
  if(index&&!d.concluso){d.guida=true;punti.push({t:T,x:1540});mem()}
 }
 function tocca(o){
  if(!d||index===0)return;
  if(o.t==="pers"&&elenco[index][6].includes(o.nome)){
   d.guida=true;mem();setTimeout(()=>{if(OGG.includes(o))indizio(o)},100);
  }
  if(["fiore","cristallo","fata"].includes(o.t)&&T-(o.vNutrito||-99)>6){
   o.vNutrito=T;cambiaCura(index<=3?index-1:Math.floor((o.h||0)/120)%3,2);
  }
 }
 function fiato(x,y,c=49){
  scintille(x,y,32,c,5,1.3,1);segno("stelle",x,y,1.19,c);SU.campana(4);vib([10,22,18]);
 }
 function priorita(a){return a.viaggioTana||a.viaggioPista||a.viaggioEsca||a.viaggioProva||a.viaggioPremio||a.viaggioAiuto||a.viaggioDisordine?1:0}
 function toccaAbi(a,x,y){
  if(!d)return false;
  if(a.viaggioPremio){guadagna(a,x,y);return true}
  if(index===0)return false;
  if(a.viaggioAiuto){indizio(a);return true}
  if(a.viaggioEsca){
   if(d.concluso)return true;
   if(a.n==="porta_oro"||a.n==="sarcofago"){EGI.porta_oro();return true}
   fumetto(a,"Di qua si fa prima… vieni, guarda.");fiato(x,y);return true;
  }
  if(a.viaggioTana){
   d.tana++;if(d.tana>=3)libera(1);mem();
   fumetto(a,d.chiavi[1]?"Dentro c’era una chiave!":"TOC…");fiato(x,y);return true;
  }
  if(a.viaggioPista){
   if(!d.guida){fumetto(a,"Un riflesso… chiedi a chi incontri.");return true}
   d.scoperta=true;a.x-=104;libera(2);mem();fiato(x,y);return true;
  }
  if(a.viaggioDisordine){
   a.colpi=(a.colpi||0)+1;
   if(a.colpi===3){ABI=ABI.filter(o=>o!==a);d.disturbo=2;mem();fiato(x,y)}
   else fumetto(a,"GRRR!");return true;
  }
  if(a.viaggioProva||index===6&&a.n==="sfinge"||index===4&&a.n==="monaco"){
   apriProva(a.x);return true;
  }
  if(index===6&&["mummia","gatto","faraone"].includes(a.n)){indizio(a);return true}
  return false;
 }
 function suonoPezzo(i){
  const f=index===1?nFreq[i]:index===3?110*Math.pow(1.24,i):330+i*57;
  nota(f,.58,index===3?.16:.11,index===3?"triangle":"sine");return f;
 }
 function sotto(){
  if(!d||index===0||index===4||d.concluso)return;
  X.save();X.globalCompositeOperation="source-over";X.textAlign="center";X.textBaseline="middle";X.font="bold "+Math.max(14*D,31*tk())+"px system-ui";
  nicchie.forEach((v,i)=>{
   const [x,y]=tp(v.x,v.y-33),s=tk(),ok=d.posa[i]===i;
   if(x<-100*D||x>W+100*D)return;
   X.globalAlpha=.76;X.strokeStyle=ok?"#91ffc1":col();X.fillStyle=index===6?"#171434b8":"#1c274899";X.shadowColor=col();X.shadowBlur=6*D;
   X.lineWidth=1.6*D;X.beginPath();X.roundRect(x-57*s,y-65*s,114*s,121*s,10*s);X.fill();X.stroke();X.shadowBlur=0;
   const num=index===2?i+4:index===5?sigilli[i]:index===3?["⬤","◉","●","•","·","⋅"][i]:index===7?["◌","◍","◎","▏","▎","▌"][i]:"◌";
   X.fillStyle=col();X.globalAlpha=ok?.32:.79;
   if(index===6){
    const im=abiImg(elenco[index][7][i]);if(im){const h=72*s,w=h*im.naturalWidth/im.naturalHeight;X.filter="brightness(.42)";X.drawImage(im,x-w/2,y-h/2,w,h);X.filter="none"}
   }else X.fillText(num,x,y);
   if(index===1&&p?.sentita===i){X.strokeStyle="#fff";X.strokeRect(x-57*s,y-65*s,114*s,121*s)}
  });
  X.restore();
 }
 function prendi(x,y){
  if(!d||!index||d.concluso||!sporco()||p)return false;
  const a=ABI.filter(a=>a.viaggioPezzo!==undefined).find(a=>{
   const b=a.bx;return b&&T-a.bt<.3&&x>b[0]-7*D&&x<b[0]+b[2]+7*D&&y>b[1]-7*D&&y<b[1]+b[3]+7*D;
  });
  if(!a)return false;
  presa={a,x,y,x0:a.x,y0:a.y,t:performance.now(),vx:0,vy:0,mosso:0};a.voloPezzo=null;a.preso=true;
  const i=ABI.indexOf(a);ABI.splice(i,1);ABI.push(a);suonoPezzo(a.viaggioPezzo);return true;
 }
 function muovi(x,y){
  if(!presa)return false;
  const q=presa,now=performance.now(),dt=Math.max(8,now-q.t)/1000,dx=x-q.x,dy=y-q.y;
  q.mosso+=Math.hypot(dx,dy);q.x=x;q.y=y;q.t=now;
  const a=q.a,nx=mondoX(x),ny=mondoY(y)+a.alt*.5;
  q.vx=q.vx*.48+.52*(nx-a.x)/dt;q.vy=q.vy*.48+.52*(ny-a.y)/dt;
  a.x=nx;a.y=ny;a.rr=stringi(dx*.015,-.36,.36);
  if(Math.random()<.3)scintille(x,y,1,170,1,.6,1);
  return true;
 }
 function posiziona(a,i){
  const j=a.viaggioPezzo;a.slot=i;d.posa[j]=i;a.rr=0;a.voloPezzo=null;
  if(i>=0){a.x=nicchie[i].x;a.y=nicchie[i].y}
  else {a.x=a.casa;a.y=a.base}
 }
 function lascia(e){
  if(!presa)return false;
  const q=presa,a=q.a;presa=null;a.preso=false;
  if(e?.type==="pointercancel"||q.mosso<10*D){a.x=q.x0;a.y=q.y0;a.rr=0;suonoPezzo(a.viaggioPezzo);if(index===2)di((a.viaggioPezzo+4)+" denti.",1300);return true}
  const i=nicchie.findIndex(s=>Math.abs(a.x-s.x)<77&&Math.abs(a.y-s.y)<120);
  if(i>=0){
   const b=ABI.find(b=>b!==a&&b.viaggioPezzo!==undefined&&b.slot===i);
   if(b)posiziona(b,a.slot);
   posiziona(a,i);
   suonoPezzo(a.viaggioPezzo);fiato(q.x,q.y,170);
   if(!sporco()){libera(0);di("Il luogo risuona. Prendi la chiave sopra le nicchie.",4900)}
   else if(d.posa.every(v=>v>=0)){
    ABI.filter(b=>b.viaggioPezzo!==undefined&&b.slot!==b.viaggioPezzo).forEach(b=>posiziona(b,-1));
    di("Gli oggetti fuori posto sono tornati indietro.",4300);
   }else if(!d.disturbo&&d.posa.filter(v=>v>=0).length>=3){
    d.disturbo=1;aggiungi("irrequieto",2800,195,{vivo:1,viaggioDisordine:true,inizio:T});di("L’irrequieto sta arrivando. Fermalo con tre tocchi.",4400);
   }
  }else{
   a.slot=-1;d.posa[a.viaggioPezzo]=-1;
   const freschezza=performance.now()-q.t<130;
   a.voloPezzo={vx:freschezza?stringi(q.vx,-1900,1900):0,vy:freschezza?stringi(q.vy,-1200,700):0};
   segno("linee",q.x,q.y,1.15,170);soffio(.34,.09,970,.7);
  }
  mem();return true;
 }
 const labMap=[
  ["#######","#.....#","#.###.#","#.#...#","#.#.###","#.....#","#######"],
  ["#######","#.....#","#####.#","#.....#","#.###.#","#.....#","#######"],
  ["#######","#.....#","#.###.#","#...#.#","###.#.#","#.....#","#######"],
  ["#######","#.....#","#.###.#","#.#...#","#.#.###","#.....#","#######"]
 ];
 const sequenza=[2,4,3,1,5,0];
 const rota=[0,3,1],spec=[[242,137],[242,222],[125,222],[125,306]],riflessi=[0,1,1,0];
 function apriProva(x){
  if(d.concluso){di("Il luogo è in risonanza. Usa la porta luminosa in fondo.",3900);return}
  if(d.risolto){di("La tavoletta o la sfera risuona sopra il sentiero.",3900);return}
  if(index!==4&&(sporco()||NCHIAVI<3)){di(sporco()?"La prova si apre quando sono in ordine le nicchie.":"Servono tre chiavi d’oro. Ne hai "+NCHIAVI+".",4800);return}
  if(p){di(p.istruzioni,4800);return}
  p={x,round:0,passo:0,pos:36,leva:0,sfere:[0,0,0],angoli:[0,0,0],allineate:0,prossimo:-1,
   rot:[...(d.anelli||[3,0,4])],mir:[1,0,2,3],istruzioni:[
    "", "Tocca la campanella. Poi ripeti sulla tastiera delle ninfee.", "Gira ogni anello finché coincide con il suo sigillo. Puoi ricaricarti al lago.",
    "Avvia il ponte e batti quando l’onda arriva sul segno.", "Spingi le tre sfere. Tienile in movimento insieme.",
    "Avanza tra le foglie. Ogni sigillo sposta i muri del labirinto.", "Tocca gli specchi e segui il raggio fino al cristallo.",
    "Isola dal mare, apri lo scarico, poi apri il passaggio interno."
   ][index]};
  camera=x;di(p.istruzioni,4800);SU.portale();
 }
 function tap(x,y){
  if(!d)return false;
  if(p){
   const b=bersagli.find(q=>Math.abs(x-q.x)<q.w&&Math.abs(y-q.y)<q.h);
   if(b){if(!p.completata)b.vai();return true}
  }
  if(index===1&&!d.concluso){
   const i=nicchie.findIndex(s=>{const [a,b]=tp(s.x,s.y-33);return Math.hypot(x-a,y-b)<49*tk()});
   if(i>=0){suonoPezzo(i);scintille(x,y,15,200,3,.8,1);return true}
  }
  return false;
 }
 function effettoTesto(t,x,y,size,c){
  X.font="bold "+size+"px system-ui";X.textAlign="center";X.textBaseline="middle";
  X.strokeStyle="#091326";X.lineWidth=size*.085;X.strokeText(t,x,y);X.fillStyle=c;X.fillText(t,x,y);
 }
 function bersaglio(l,x,y,r,vai,attivo=false){
  X.beginPath();X.arc(x,y,r,0,TAU);X.fillStyle=attivo?"#6cad80":"#163454";X.strokeStyle=attivo?"#fff0bf":col();X.lineWidth=2;X.fill();X.stroke();
  effettoTesto(l,x,y,r*.76,attivo?"#fff6b8":"#effaff");area(x,y,r,r,vai);
 }
 function area(x,y,w,h,vai){
  bersagli.push({x:p.ox+x*p.k,y:p.oy+y*p.k,w:w*p.k,h:h*p.k,vai});
 }
 function suona(){
  if(!p||p.ascolta>T)return;
  p.inizio=T;p.ascolta=T+sequenza.length*.49;p.passo=0;
  sequenza.forEach((v,i)=>nota(nFreq[v],.42,.12,"sine",i*.49));
  if(!suonoSu)di("Leggi le ninfee illuminate, poi ripeti.",3600);
 }
 function nfl(i){
  if(T<p.ascolta)return;
  suonoPezzo(i);
  if(sequenza[p.passo]===i){p.passo++;if(p.passo===sequenza.length){risolta();return}}
  else {p.passo=0;di("La melodia si è sciolta. Ascoltala ancora.",3500)}
 }
 function gira(i){
  if(!d.energia){di("L’energia è finita. Tocca il simbolo del lago sotto gli anelli per tornare a ricaricarti.",4400);return}
  p.rot[i]=(p.rot[i]+1)%5;d.anelli=p.rot;d.energia--;mem();nota(430+i*111,.37,.11,"triangle");
  if(p.rot.every((a,k)=>a===rota[k]))risolta();
 }
 function ricarica(){
  dati.ritorno=true;mem();passa(elenco[1][0]);
  di("Sfiora la luce che emerge dal lago, vicino a Lucia.",5700);
 }
 function passoLab(i){
  const k=p.pos;if(![1,-1,7,-7].includes(i-k)||labMap[p.round].join("")[i]!=="." ){SU.bop(0);return}
  p.pos=i;SU.bop(i%6);
  if(p.pos===[12,10,40,8][p.round]){
   if(p.round===3){risolta();return}
   p.round++;SU.portale();di("Il labirinto ha cambiato forma!",2400);
  }
 }
 function batti(){
  if(!p.inizioBattito){p.inizioBattito=T;return}
  const t=(T-p.inizioBattito)/.84,k=Math.floor(t);
  if(k===p.ultimoBattito)return;
  if(Math.abs(t-k-.5)<=.22){p.ultimoBattito=k;nota(115,.44,.17,"triangle");p.passo++;if(p.passo===5)risolta()}
  else{p.passo=0;SU.bop(1);di("Il ponte oscilla. Riprendi il ritmo.",2600)}
 }
 function valvola(i){
  if(i!==[0,1,2][p.leva]){p.leva=0;SU.bop(0);di("La corrente riempie la sala.",2700);return}
  nota([160,300,680][i],.47,.15);
  p.leva++;
  if(p.leva===3){p.round++;p.leva=0;if(p.round===3)risolta()}
 }
 function disegnaProva(dt){
  bersagli=[];
  const a=tp(p.x,560),k=Math.min(Math.max(.45,tk()),W/555,H/510);
  p.ox=a[0]-250*k;p.oy=a[1]-190*k;p.k=k;
  X.save();X.globalCompositeOperation="source-over";X.globalAlpha=1;
  X.translate(p.ox,p.oy);X.scale(k,k);
  X.fillStyle="#10213aeb";X.strokeStyle=col();X.shadowColor=col();X.shadowBlur=15;
  X.lineWidth=2.2;X.beginPath();X.roundRect(0,0,500,370,23);X.fill();X.stroke();X.shadowBlur=0;
  const tit=["","Le ninfee in risonanza","La porta degli anelli","Il ponte del ritmo","L’arcobaleno","Il labirinto mobile","Gli specchi del pozzo","Le chiuse dell’Atlantico"];
  effettoTesto(tit[index],250,37,29,col());
  if(index===1){
   effettoTesto(p.passo+" / 6 note",250,87,20,"#fff");
   bersaglio("♫",250,144,34,suona);
   const illum=p.ascolta>T?sequenza[Math.floor((T-p.inizio)/.49)]:-1;
   nFreq.forEach((_,i)=>bersaglio("✿",69+i*72,249,29,()=>nfl(i),i===illum));
   effettoTesto("ASCOLTA E RIPETI",250,320,18,col());
  }
  if(index===2){
   const g=["✦","☾","◆","✿","✶"];
   effettoTesto(d.energia+" / 7 scintille",250,82,20,"#fff");
   p.rot.forEach((a,i)=>{const x=107+i*143;bersaglio(g[a],x,183,49,()=>gira(i),a===rota[i]);effettoTesto(g[rota[i]],x,250,27,col())});
   bersaglio("≈",250,307,28,ricarica);effettoTesto("Lago",310,307,16,col());
  }
  if(index===3){
   const t=p.inizioBattito?(T-p.inizioBattito)/.84:0,j=Math.floor(t);
   if(p.inizioBattito&&t-j>=.5&&p.prossimo!==j){p.prossimo=j;nota(187,.19,.09,"triangle")}
   if(p.passo&&p.ultimoBattito!==undefined&&j>p.ultimoBattito+1)p.passo=0;
   effettoTesto(p.passo+" / 5 assi",250,87,20,"#fff");
   X.strokeStyle="#ffab74";X.lineWidth=5;X.beginPath();X.moveTo(52,151);X.lineTo(448,151);X.stroke();
   X.fillStyle="#ffedb85e";X.fillRect(162,122,176,58);
   X.beginPath();X.arc(52+(t-j)*396,151,12,0,TAU);X.fillStyle="#fffdd5";X.fill();
   bersaglio(p.inizioBattito?"BUM":"▶",250,259,59,batti);effettoTesto(p.inizioBattito?"BATTI NELLA ZONA DI LUCE":"AVVIA IL PONTE",250,337,17,col());
  }
  if(index===4){
   p.sfere.forEach((v,i)=>{
    const x=112+i*138;p.sfere[i]=Math.max(0,v-dt*.42);p.angoli[i]+=v*dt;
    const ang=p.angoli[i],cx=x+Math.sin(ang)*13*v,cy=180+Math.cos(ang)*10*v;
    const luce=X.createRadialGradient(cx-9,cy-12,3,cx,cy,45);luce.addColorStop(0,"#fff");luce.addColorStop(.4,palette[i]);luce.addColorStop(1,"#16405c");
    X.beginPath();X.arc(cx,cy,41,0,TAU);X.fillStyle=luce;X.fill();
    area(x,180,61,64,()=>{p.sfere[i]=2.4;nota(393+i*125,.49,.11)});
   });
   p.allineate=p.sfere.every(v=>v>.28)?p.allineate+dt:0;
   X.fillStyle="#4a5480";X.fillRect(67,290,366,9);X.fillStyle="#adffd5";X.fillRect(67,290,366*Math.min(1,p.allineate/3),9);
   if(p.allineate>=3)risolta();
  }
  if(index===5){
   const m=labMap[p.round].join(""),q=[12,10,40,8][p.round];
   effettoTesto(p.round+" / 3 sigilli",250,69,17,"#fff");
   Array.from(m).forEach((v,i)=>{
    const x=126+(i%7)*41,y=89+Math.floor(i/7)*38;X.fillStyle=v==="#"?"#245949":"#123348";
    X.beginPath();X.roundRect(x-18,y-13,37,34,4);X.fill();
    if(v==="#"){
     X.strokeStyle="#85d99540";X.beginPath();X.moveTo(x-15,y+9);X.lineTo(x+14,y-6);X.stroke();return
    }
    if(i===p.pos||i===q)effettoTesto(i===p.pos?"●":"✦",x,y+3,24,i===p.pos?"#ffdfa1":"#95ffcd");
    area(x,y+3,20,19,()=>passoLab(i));
   });
  }
  if(index===6){
   X.strokeStyle="#4a5066";X.lineWidth=25;X.lineJoin="round";X.beginPath();X.moveTo(28,137);spec.forEach(v=>X.lineTo(...v));X.lineTo(450,306);X.stroke();
   X.shadowColor="#f8df83";X.shadowBlur=14;X.strokeStyle="#fff0a0";X.lineWidth=3.5;X.beginPath();X.moveTo(28,137);
   let k=0;
   for(;k<4;k++){
    const [x,y]=spec[k];X.lineTo(x,y);
    if(p.mir[k]!==riflessi[k]){const a=p.mir[k]*Math.PI/2+k*.73;X.lineTo(x+42*Math.cos(a),y+42*Math.sin(a));break}
   }
   if(k===4)X.lineTo(450,306);X.stroke();X.shadowBlur=0;
   effettoTesto("◆",450,306,42,k===4?"#faffd9":"#6effba");
   spec.forEach(([x,y],i)=>{
    const a=[Math.PI/4,-Math.PI/4,Math.PI/2,0][p.mir[i]],dx=21*Math.cos(a),dy=21*Math.sin(a);
    X.strokeStyle=i<=k?"#fff7db":"#b9d1de";X.lineWidth=6;X.beginPath();X.moveTo(x-dx,y-dy);X.lineTo(x+dx,y+dy);X.stroke();
    X.beginPath();X.arc(x,y,30,0,TAU);X.lineWidth=1;X.strokeStyle="#ffd6937a";X.stroke();
    area(x,y,40,37,()=>{p.mir[i]=(p.mir[i]+1)%4;nota(470+i*146,.38,.12);if(p.mir.every((v,k)=>v===riflessi[k]))risolta()});
   });
   effettoTesto(k+" / 4 riflessi",343,96,19,"#fff");
  }
  if(index===7){
   effettoTesto("Camera "+Math.min(p.round+1,3)+" / 3",250,80,20,"#fff");
   const livello=[.99,.98,.08][p.leva];
   X.fillStyle="#29446a";X.fillRect(63,104,374,102);
   X.fillStyle="#46c8e377";X.fillRect(63,206-102*livello,374,102*livello);
   X.strokeStyle="#b6ffff";X.beginPath();
   for(let x=63;x<438;x+=4)X.lineTo(x,206-102*livello+Math.sin(x*.08+T*4)*3);
   X.stroke();
   [[0,1,2],[2,0,1],[1,2,0]][Math.min(p.round,2)].forEach((i,j)=>{
    const x=105+j*145;bersaglio(["≈","↓","⇥"][i],x,272,35,()=>valvola(i),p.leva>i);effettoTesto(["Mare","Scarico","Passaggio"][i],x,333,17,col());
   });
  }
  X.restore();
 }
 function risolta(){
  if(p.completata)return;
  p.completata=T;d.risolto=true;d.premioX=p.x;mem();tibFesta();
 }
 function liberaPremio(){
  p=null;bersagli=[];ricompensa();
  di(index>=5?"La tavoletta è emersa. Toccala per farla risuonare.":"Tocca la luce che hai risvegliato.",4800);
 }
 function ricompensa(){
  const x=d.premioX||5520;
  aggiungi(index>=5?"tavoletta":"luce",x,145,{luce:1,viaggioPremio:true,y:687});
 }
 function guadagna(a,x,y){
  ABI=ABI.filter(v=>v!==a);fiato(x,y,145);
  if(a.viaggioPremio==="ricarica"){
   dati.ritorno=false;dati.cap.mente.energia=7;mem();passa(2102);cam=5520;
   di("Le scintille sono tornate. Tocca la ruota per riaprire gli anelli.",3900);return
  }
  d.concluso=true;ST.luci.push(mondo);sblocco();tibFesta();
  if(index===7){mostraFinale();return}
  if(index<=3)cambiaCura(index-1,15);di(index>=5?"La tavoletta è tornata al suo posto. Segui la porta luminosa.":"La porta luminosa, in fondo a destra, si è aperta.",4800);
 }
 function disegna(dt){
  if(!d||TIB.tunnel)return;
  if(index===0){if(Math.floor(T*2)!==Math.floor((T-dt)*2))checkpoint();return}
  if(camera!==null){cam+=(camera-cam)*Math.min(1,dt*7);camV=0;if(Math.abs(camera-cam)<1)camera=null}
  if(presa&&dito.giu){const edge=W*.16,q=presa,vel=q.x<edge?(q.x/edge-1)*790:q.x>W-edge?(q.x-W+edge)/edge*790:0;
   if(vel){cam=stringi(cam+dt*vel,145,LUNGO-145);camV=0;q.a.x=mondoX(q.x)}
  }
  ABI.forEach(a=>{
   if(a.viaggioPezzo!==undefined){
    const l=a.voloPezzo;
    if(l){
     l.vy+=1550*dt;a.x=stringi(a.x+l.vx*dt,300,4000);a.y+=l.vy*dt;a.rr=(a.rr||0)+l.vx*.003*dt;
     if(a.y>=a.base&&l.vy>0){a.y=a.base;l.vy*=-.44;l.vx*=.66;a.t0=T;nota(162,.17,.08);if(Math.abs(l.vy)<99){a.voloPezzo=null;a.rr=0}}
    }else if(!a.preso&&a.slot<0&&(index===7||index===1)){
     const verso=index===7?48:19;a.x=a.casa+Math.sin(T*1.5+a.f)*verso;
     a.y=a.base+Math.sin(T*2+a.f)*5;
    }
   }
   if(a.viaggioDisordine){
    if(T-a.inizio<4)a.x=2800-(T-a.inizio)*140;
    else if(d.disturbo===1){
     d.disturbo=2;
     const v=ABI.find(q=>q.viaggioPezzo!==undefined&&q.slot>=0);
     if(v&&sporco()){d.posa[v.viaggioPezzo]=-1;v.slot=-1;v.voloPezzo={vx:-330,vy:-650};di("L’irrequieto ha fatto cadere un oggetto!",3600)}
     mem();
    }
   }
  });
  if(p){disegnaProva(dt);if(p.completata&&T-p.completata>.8)liberaPremio()}
 }
 function dialogo(titolo){
  testo.replaceChildren();const h=document.createElement("h2");h.textContent=titolo;testo.append(h);if(!stanza.open)stanza.showModal();return testo;
 }
 function btn(t,vai){const a=document.createElement("button");a.className="b";a.textContent=t;a.onclick=vai;return a}
 function mostraFinale(){finale={t:T};musica.pause();mem();di("Le tre piramidi risuonano insieme.",4400)}
 function coda(){
  if(!finale)return;
  const f=T-finale.t,cx=W*.5,cy=H*.37;
  X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=Math.min(.91,f*.57);X.fillStyle="#080b28";X.fillRect(0,0,W,H);X.globalAlpha=1;
  const col=["#8ed9ff","#79ffd4","#ff9cce"];
  for(let i=0;i<3;i++){
   const x=W*(.24+i*.26),y=H*(.78+(i%2)*.07),h=Math.min(W*.139,H*.27),im=abiImg("piramide");
   X.globalAlpha=Math.max(0,1-(f-5)*.49);if(im)X.drawImage(im,x-h/2,y-h,h,h);
   X.strokeStyle=col[i];X.shadowColor=col[i];X.shadowBlur=22*D;X.lineWidth=(3+Math.min(f,4))*D;
   X.beginPath();X.moveTo(x,y-h);X.lineTo(cx,cy);X.stroke();
  }
  X.globalAlpha=1;X.shadowBlur=0;
  const r=Math.min(W,H)*(.11+Math.max(0,f-5)*.075);
  for(let i=0;i<140;i++){
   const an=i*2.399963+f*(.92+i%6*.09),g=(.15+i%13/15)*r*(.8+Math.sin(f*2+i)*.15);
   X.fillStyle=col[i%3];X.globalAlpha=.5+.4*Math.sin(f*5+i)*.5;X.beginPath();X.arc(cx+Math.cos(an)*g,cy+Math.sin(an)*g*.65,(1+i%3)*D,0,TAU);X.fill();
  }
  X.globalAlpha=1;effettoTesto(f<5?"Le tre piramidi risuonano":"Una nuova fluttuazione",cx,H*.92,Math.min(W*.047,31*D),"#e0fffc");X.restore();
  if(f>8){finale=null;frase(0)}
 }
 const suggerimentiFinali=[
 "Nel caso in cui ti svegliassi e trovassi la tua anima separata dalla sorgente e manifestata in forma materiale, non farti prendere dal panico. La tua condizione è solo temporanea.",
 "Questa simulazione in 3D è progettata per spezzare la monotonia dell’eternità, offrendoti un’esperienza totalmente immersiva come identità egoica distinta. Il tuo corpo fungerà da avatar fisico mentre navighi in una realtà densa e drammatica.",
 "Ci saranno molte distrazioni che ti faranno dimenticare la tua vera natura insondabile e origine. Sperimenterai una gamma di emozioni, dalla gioia alla solitudine fino alla disperazione.",
 "Ma ricorda, indipendentemente dalle prove e dai traumi che incontrerai, la tua anima rimane perfettamente al sicuro. A volte potresti sentirti perso o spaventato. Questo è del tutto normale.",
 "Se dovessi mai avere bisogno di una guida, rallenta semplicemente la tua mente frenetica e porta la tua consapevolezza nel luogo silenzioso dentro di te.",
 "Su questo pianeta, nulla è permanente. Persone e cose verranno e andranno. Ti innamorerai o forse no, formerai legami sentimentali solo per perdere tutto ciò che hai di più caro. Quindi, non aggrapparti a nulla troppo strettamente, nemmeno a te stesso.",
 "Sì, certo, vivi intensamente con passione ma con la piena consapevolezza di poter lasciare tutto in un istante senza rimpianto né dolore. E quando è il momento di lasciare andare, lascia andare con grazia. Perché nulla è posseduto, solo preso in prestito.",
 "Ah, un’ultima cosa. Se questo è un sogno… chi lo sta sognando? Ma questa è un’altra storia."
];
 function frase(i){
  dialogAudio?.pause();dialogAudio=null;
  dialogo(i===8?"Chi lo sta sognando?":"Il risveglio");
  const im=document.createElement("img");im.alt="";im.src="media/k"+Math.min(i+1,8)+".webp";testo.append(im);
  if(i===8){testo.append(btn("Torna alla mappa",mappa));return}
  const t=document.createElement("p");t.textContent=suggerimentiFinali[i];testo.append(t);
  const a=new Audio("media/voce/v"+(i+1)+".mp3");a.controls=true;a.setAttribute("aria-label","Voce del finale");testo.append(a);dialogAudio=a;
  testo.append(btn("Continua",()=>frase(i+1)));a.onended=()=>{if(stanza.open&&dialogAudio===a)frase(i+1)};
  if(suonoSu)a.play().catch(()=>{});
 }
 function mappa(){
  dialogAudio?.pause();dialogAudio=null;dialogo("Mappa del sogno");
  const gr=document.createElement("div");gr.className="vMondi";
  elenco.forEach(([cod,_,nome],i)=>{
   const a=btn(nome,()=>{togli();if(cod!==mondo)passa(cod);else arrivo()});
   a.disabled=i>dati.aperti&&cod!==mondo;gr.append(a);
  });
  testo.append(gr,btn("▷ Prologo",()=>{togli();musica.pause();film(()=>{if($("vMusica").getAttribute("aria-pressed")==="true")musica.play().catch(()=>{})})}));
  if(dati.cap.atlantico?.concluso)testo.append(btn("Rivedi il finale",()=>{togli();mostraFinale()}));
 }
 $("vMappa").onclick=mappa;$("vGuida").onclick=()=>indizio();
 $("vChiudi").onclick=toglie;stanza.addEventListener("close",()=>{if(!stanza.open){dialogAudio?.pause();dialogAudio=null}});
 $("vMusica").onclick=()=>{const a=$("vMusica"),on=a.getAttribute("aria-pressed")!=="true";a.setAttribute("aria-pressed",on);if(on)musica.play().catch(()=>{});else musica.pause()};
 window.addEventListener("keydown",e=>{
  if(!p||TIB.tunnel||stanza.open||index!==5)return;
  const dx={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
  if(dx){delete tasti[e.key];e.preventDefault();passoLab(p.pos+dx)}
 });
 setInterval(()=>{if(d){mem();conta()}},30000);
 return {inizio,entra,ambiente,costruisci,sistemaChiavi,arrivo,porte,portale,sblocco,checkpoint,reset,conta,attivo,chiave,tocca,priorita,toccaAbi,prendi,muovi,lascia,tap,sotto,disegna,coda};
})();
