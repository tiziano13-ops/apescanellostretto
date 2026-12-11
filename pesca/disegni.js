/* APescanelloStretto – disegni dei pesci (metodo 1): ogni specie è ricostruita dalle sue misure anatomiche
   (profilo, occhio, pinne con il numero vero di spine e raggi, coda proporzionata), poi disegnata con il dettaglio
   di testa, pinne, squame e livrea. Cefalopodi disegnati a parte. Carica dopo pesca/pesci.js. */
(function(){const PS=window.PESCI;if(!PS)return;
/* Dati anatomici: unità = lunghezza standard (muso -> base della coda = 1), y negativa = in alto.
   top: profilo dorsale dal muso alla base della coda; bot: profilo ventrale dalla base della coda al mento.
   D/A: pinne dorsali/anali {a,b inizio-fine, s spine, r raggi molli, h:[spina1, spina max, ultima spina, primo raggio, ultimo raggio], pk indice spina più alta}
   coda: {t:'f' forcuta,'l' lunata,'r' arrotondata,'t' tronca,'p' a punta, su, giu, inc} */
const S0={D:[{a:.31,b:.84,s:12,r:13,h:[.08,.13,.085,.085,.03],pk:3}],A:[{a:.6,b:.84,s:3,r:13,h:[.04,.08,.07,.075,.025]}],coda:{t:'f',su:[1.27,-.25],giu:[1.27,.25],inc:[1.13,0]}};
const mir=(top,k=1)=>top.slice().reverse().map(([u,v])=>[u,-v*k]);
const sc=(pts,k)=>pts.map(([u,v])=>[u,v*k]);
const SAR_T=[[0,.03],[.02,-.05],[.06,-.125],[.12,-.19],[.2,-.245],[.33,-.272],[.5,-.258],[.68,-.2],[.82,-.12],[.92,-.07],[1,-.065]];
const SAR_B=[[1,.06],[.92,.06],[.83,.1],[.7,.16],[.6,.2],[.45,.235],[.33,.228],[.22,.19],[.12,.13],[.05,.075],[.012,.05]];
const PAL_T=[[0,.02],[.04,-.02],[.1,-.06],[.2,-.095],[.32,-.11],[.45,-.112],[.6,-.1],[.74,-.075],[.86,-.045],[.94,-.03],[1,-.025]];
const PAL_B=[[1,.025],[.94,.03],[.86,.045],[.74,.075],[.6,.1],[.45,.11],[.32,.105],[.2,.085],[.1,.055],[.04,.035],[.01,.025]];
const SP={
sarago:{top:SAR_T,bot:SAR_B,eye:[.12,-.085,.045],bocca:{t:'spessa',e:[.07,.035]},pett:[[.27,.06],[.56,.11]],ventr:[[.33,.225],[.42,.33]],op:.24,sq:5,
 liv:{bande:{n:9,da:.16,a:.86,w:.03,alt:.35,c:'#2f3a41'},sella:{x:.935,giu:.01},bordoCoda:'#1d2328'}},
pizzuto:{top:[[0,.04],[.03,-.02],[.07,-.08],[.12,-.15],[.2,-.23],[.32,-.27],[.48,-.265],[.66,-.21],[.82,-.12],[.92,-.07],[1,-.06]],bot:[[1,.06],[.92,.06],[.83,.1],[.7,.165],[.58,.21],[.45,.24],[.32,.235],[.2,.19],[.1,.12],[.04,.07],[.01,.05]],
 eye:[.15,-.1,.042],bocca:{t:'piccola',e:[.05,.05]},pett:[[.28,.06],[.57,.12]],ventr:[[.33,.23],[.42,.34]],op:.26,sq:5,liv:{bande:{n:7,da:.2,a:.86,w:.05,c:'#2c363d'},sella:{x:.935,giu:.01}}},
fasciato:{top:sc(SAR_T,.94),bot:sc(SAR_B,.94),eye:[.12,-.08,.044],bocca:{t:'piccola',e:[.06,.032]},pett:[[.27,.055],[.55,.1]],ventr:[[.33,.21],[.42,.31]],op:.24,sq:5,
 liv:{fasce:[{x:.2,w:.07},{x:.94,w:.08}],righe:{n:8,c:'#8e9387',w:.7}}},
sparaglione:{top:sc(SAR_T,1.06),bot:sc(SAR_B,1.06),eye:[.12,-.09,.05],bocca:{t:'piccola',e:[.06,.035]},pett:[[.27,.06],[.55,.12]],ventr:[[.33,.24],[.41,.34]],op:.24,sq:5,
 liv:{anello:.935,ventraliGialle:'#e2c34a'},D:[{a:.31,b:.84,s:11,r:12,h:[.08,.12,.08,.08,.03],pk:3}],A:[{a:.6,b:.84,s:3,r:11,h:[.04,.08,.07,.075,.025]}]},
orata:{top:[[0,.04],[.015,-.04],[.04,-.115],[.09,-.185],[.17,-.228],[.3,-.24],[.48,-.225],[.66,-.17],[.82,-.1],[.92,-.062],[1,-.058]],bot:[[1,.055],[.92,.055],[.83,.09],[.7,.14],[.58,.175],[.45,.195],[.32,.19],[.2,.16],[.1,.115],[.04,.075],[.01,.055]],
 eye:[.14,-.075,.038],bocca:{t:'spessa',e:[.075,.05]},pett:[[.28,.06],[.62,.1]],ventr:[[.32,.19],[.4,.28]],op:.25,sq:5,coda:{t:'f',su:[1.28,-.24],giu:[1.28,.24],inc:[1.13,0]},
 liv:{fronteOrata:'#e8b730',macchieOp:[{x:.262,y:-.125,r:.026}],righe:{n:9,c:'#8f9ba3',w:.55},bordoCoda:'#2a3035',guanciaOro:true},D:[{a:.3,b:.84,s:11,r:13,h:[.07,.11,.08,.08,.03],pk:3}],A:[{a:.6,b:.83,s:3,r:12,h:[.04,.075,.065,.07,.025]}]},
dentice:{top:[[0,.04],[.015,-.03],[.05,-.1],[.1,-.16],[.18,-.195],[.3,-.205],[.48,-.19],[.66,-.14],[.82,-.085],[.92,-.055],[1,-.05]],bot:[[1,.05],[.92,.05],[.83,.075],[.7,.115],[.56,.145],[.42,.16],[.3,.155],[.18,.13],[.09,.1],[.035,.07],[.008,.05]],
 eye:[.14,-.075,.03],bocca:{t:'canini',e:[.09,.04]},pett:[[.27,.06],[.55,.09]],ventr:[[.32,.155],[.4,.24]],op:.25,sq:5,coda:{t:'f',su:[1.25,-.21],giu:[1.25,.21],inc:[1.12,0]},
 liv:{puntini:{n:26,c:'#4f7fb5',r:.007,zona:'dorso'}},D:[{a:.3,b:.85,s:11,r:11,h:[.06,.1,.07,.075,.03],pk:3}],A:[{a:.6,b:.82,s:3,r:8,h:[.035,.065,.06,.07,.03]}]},
pagro:{top:[[0,.04],[.015,-.04],[.045,-.12],[.1,-.18],[.18,-.215],[.3,-.228],[.48,-.215],[.66,-.16],[.82,-.095],[.92,-.06],[1,-.055]],bot:[[1,.052],[.92,.052],[.83,.085],[.7,.13],[.56,.165],[.42,.18],[.3,.175],[.18,.15],[.09,.11],[.035,.075],[.008,.052]],
 eye:[.13,-.08,.035],bocca:{t:'spessa',e:[.08,.04]},pett:[[.27,.06],[.6,.1]],ventr:[[.32,.175],[.4,.26]],op:.25,sq:5,coda:{t:'f',su:[1.26,-.23],giu:[1.26,.23],inc:[1.12,0]},
 liv:{puntini:{n:34,c:'#6aa2d8',r:.006,zona:'tutto'},puntaCoda:'#f6f1ea'},D:[{a:.3,b:.85,s:12,r:10,h:[.05,.1,.07,.07,.03],pk:3}],A:[{a:.6,b:.82,s:3,r:8,h:[.035,.065,.06,.07,.03]}]},
fragolino:{top:[[0,.03],[.025,-.03],[.06,-.08],[.12,-.13],[.2,-.165],[.33,-.18],[.5,-.172],[.68,-.13],[.83,-.08],[.92,-.052],[1,-.048]],bot:[[1,.048],[.92,.048],[.83,.07],[.7,.105],[.56,.135],[.42,.15],[.3,.145],[.18,.12],[.09,.09],[.03,.06],[.006,.042]],
 eye:[.12,-.055,.04],bocca:{t:'piccola',e:[.06,.04]},pett:[[.26,.05],[.55,.08]],ventr:[[.32,.145],[.4,.22]],op:.24,sq:4.6,coda:{t:'f',su:[1.24,-.2],giu:[1.24,.2],inc:[1.12,0]},
 liv:{puntini:{n:22,c:'#7db0e0',r:.006,zona:'dorso'}},D:[{a:.3,b:.85,s:12,r:10,h:[.04,.08,.06,.065,.025],pk:3}],A:[{a:.6,b:.82,s:3,r:8,h:[.03,.06,.055,.06,.025]}]},
occhiata:{top:[[0,.02],[.02,-.04],[.07,-.1],[.14,-.142],[.25,-.172],[.38,-.182],[.55,-.165],[.72,-.12],[.84,-.072],[.93,-.05],[1,-.048]],bot:[[1,.045],[.93,.046],[.85,.066],[.74,.1],[.62,.132],[.48,.156],[.35,.156],[.24,.14],[.13,.1],[.05,.056],[.012,.034]],
 eye:[.115,-.045,.058],bocca:{t:'sottile',e:[.06,.03]},pett:[[.26,.045],[.5,.075]],ventr:[[.34,.15],[.42,.23]],op:.25,sq:4.6,coda:{t:'f',su:[1.32,-.25],giu:[1.32,.25],inc:[1.1,0]},
 liv:{righe:{n:7,c:'#7d8992',w:.8},sella:{x:.945,giu:.05,bordo:true}},D:[{a:.35,b:.83,s:11,r:14,h:[.05,.075,.057,.06,.025],pk:3}],A:[{a:.62,b:.84,s:3,r:13,h:[.03,.06,.055,.06,.02]}]},
salpa:{col:['#5f7383','#aebcc6','#e6ebee','#b7a774'],top:[[0,.035],[.02,-.025],[.06,-.075],[.13,-.118],[.24,-.146],[.38,-.156],[.55,-.148],[.72,-.11],[.84,-.068],[.93,-.048],[1,-.046]],bot:[[1,.045],[.93,.046],[.85,.065],[.74,.1],[.62,.128],[.48,.145],[.35,.142],[.23,.125],[.12,.095],[.05,.062],[.012,.045]],
 eye:[.11,-.04,.04],bocca:{t:'piccola',e:[.04,.04]},pett:[[.26,.045],[.48,.07]],ventr:[[.34,.14],[.42,.21]],op:.23,sq:4.4,coda:{t:'f',su:[1.24,-.2],giu:[1.24,.2],inc:[1.13,0]},
 liv:{righe:{n:10,c:'#f0c22c',w:2.1},macchiaPett:true,occhioGiallo:true},D:[{a:.33,b:.85,s:11,r:15,h:[.04,.07,.05,.055,.025],pk:3}],A:[{a:.62,b:.84,s:3,r:14,h:[.03,.055,.05,.055,.02]}]},
mormora:{top:[[0,.06],[.04,0],[.09,-.07],[.15,-.13],[.24,-.17],[.36,-.185],[.52,-.175],[.7,-.13],[.84,-.075],[.93,-.05],[1,-.046]],bot:[[1,.046],[.93,.047],[.84,.07],[.72,.11],[.58,.145],[.44,.165],[.3,.16],[.18,.135],[.1,.105],[.04,.08],[.01,.068]],
 eye:[.17,-.06,.034],bocca:{t:'giu',e:[.05,.08]},pett:[[.3,.06],[.58,.1]],ventr:[[.36,.16],[.44,.24]],op:.28,sq:4.6,coda:{t:'f',su:[1.25,-.2],giu:[1.25,.2],inc:[1.13,0]},
 liv:{bande:{n:14,da:.18,a:.9,w:.012,c:'#4a5156'}},D:[{a:.33,b:.85,s:11,r:12,h:[.05,.085,.06,.065,.025],pk:3}],A:[{a:.62,b:.84,s:3,r:11,h:[.03,.06,.055,.06,.02]}]},
tanuta:{top:[[0,.03],[.02,-.05],[.06,-.11],[.13,-.17],[.23,-.21],[.36,-.225],[.52,-.215],[.69,-.16],[.83,-.095],[.92,-.06],[1,-.055]],bot:[[1,.055],[.92,.056],[.83,.09],[.7,.14],[.58,.175],[.44,.195],[.31,.19],[.2,.16],[.1,.115],[.04,.07],[.01,.045]],
 eye:[.11,-.07,.038],bocca:{t:'piccola',e:[.05,.03]},pett:[[.26,.05],[.54,.09]],ventr:[[.32,.19],[.4,.28]],op:.24,sq:5,
 liv:{righe:{n:9,c:'#c8b062',w:.8}},D:[{a:.3,b:.85,s:11,r:12,h:[.05,.09,.065,.07,.03],pk:3}],A:[{a:.6,b:.83,s:3,r:9,h:[.035,.065,.06,.065,.025]}]},
spigola:{top:[[0,.02],[.04,-.02],[.1,-.06],[.18,-.1],[.28,-.125],[.4,-.135],[.55,-.13],[.7,-.105],[.83,-.072],[.92,-.055],[1,-.052]],bot:[[1,.052],[.92,.054],[.83,.068],[.7,.09],[.56,.11],[.42,.118],[.3,.115],[.2,.1],[.11,.075],[.04,.045],[.01,.03]],
 eye:[.1,-.035,.026],bocca:{t:'grande',e:[.11,.03]},pett:[[.27,.04],[.45,.06]],ventr:[[.32,.112],[.4,.17]],op:.27,sq:4.2,coda:{t:'f',su:[1.22,-.16],giu:[1.22,.16],inc:[1.14,0]},
 liv:{macchieOp:[{x:.255,y:-.04,r:.02}]},D:[{a:.3,b:.45,s:9,r:0,h:[.05,.1,.045,0,0],pk:3},{a:.53,b:.75,s:1,r:12,h:[.04,.04,.04,.075,.025],pk:0}],A:[{a:.6,b:.77,s:3,r:11,h:[.03,.05,.05,.06,.025]}]},
cefalo:{top:[[0,.02],[.015,-.03],[.05,-.06],[.12,-.085],[.24,-.105],[.38,-.115],[.54,-.11],[.7,-.09],[.84,-.065],[.93,-.055],[1,-.053]],bot:[[1,.053],[.93,.054],[.84,.065],[.7,.085],[.55,.105],[.4,.112],[.28,.108],[.17,.092],[.08,.065],[.03,.045],[.005,.03]],
 eye:[.08,-.025,.024],bocca:{t:'sottile',e:[.04,.03]},pett:[[.24,-.02],[.4,-.03]],ventr:[[.38,.11],[.45,.16]],op:.22,sq:5,coda:{t:'f',su:[1.22,-.16],giu:[1.22,.16],inc:[1.12,0]},
 liv:{righe:{n:7,c:'#57646b',w:.9}},D:[{a:.38,b:.46,s:4,r:0,h:[.06,.075,.05,0,0],pk:1},{a:.6,b:.72,s:1,r:8,h:[.04,.04,.04,.07,.03],pk:0}],A:[{a:.58,b:.73,s:3,r:8,h:[.03,.05,.05,.065,.025]}]},
leccia:{top:[[0,.03],[.03,-.02],[.08,-.07],[.16,-.12],[.27,-.155],[.4,-.168],[.56,-.155],[.72,-.115],[.85,-.06],[.93,-.035],[1,-.03]],bot:[[1,.03],[.93,.035],[.85,.06],[.72,.115],[.56,.155],[.4,.165],[.27,.15],[.16,.115],[.08,.075],[.03,.05],[.008,.035]],
 eye:[.1,-.04,.03],bocca:{t:'grande',e:[.1,.035]},pett:[[.25,.04],[.4,.06]],ventr:[[.3,.14],[.37,.2]],op:.24,sq:0,coda:{t:'f',su:[1.3,-.24],giu:[1.3,.24],inc:[1.08,0]},
 liv:{lineaOnda:true,codaPunte:'#2c3335'},D:[{a:.3,b:.38,s:7,r:0,h:[.025,.03,.02,0,0],pk:2},{a:.42,b:.82,s:1,r:20,h:[.03,.03,.03,.14,.03],pk:0}],A:[{a:.5,b:.82,s:3,r:18,h:[.02,.03,.03,.12,.025]}]},
serra:{top:[[0,.03],[.03,-.02],[.08,-.06],[.15,-.1],[.25,-.125],[.38,-.135],[.54,-.128],[.7,-.1],[.84,-.07],[.93,-.058],[1,-.055]],bot:[[1,.055],[.93,.058],[.84,.07],[.7,.1],[.55,.122],[.4,.128],[.27,.122],[.16,.1],[.08,.075],[.03,.05],[.005,.035]],
 eye:[.11,-.045,.028],bocca:{t:'grande',e:[.13,.035]},pett:[[.26,.04],[.42,.06]],ventr:[[.32,.125],[.39,.18]],op:.27,sq:4,coda:{t:'f',su:[1.25,-.2],giu:[1.25,.2],inc:[1.12,0]},
 liv:{macchieOp:[{x:.285,y:.035,r:.018}]},D:[{a:.32,b:.42,s:8,r:0,h:[.03,.05,.03,0,0],pk:2},{a:.45,b:.82,s:1,r:24,h:[.03,.03,.03,.075,.025],pk:0}],A:[{a:.52,b:.82,s:2,r:24,h:[.02,.03,.03,.07,.025]}]},
ricciola:{top:[[0,.03],[.03,-.02],[.08,-.065],[.16,-.105],[.27,-.135],[.4,-.145],[.56,-.135],[.72,-.1],[.85,-.055],[.93,-.035],[1,-.03]],bot:[[1,.03],[.93,.035],[.85,.055],[.72,.095],[.56,.13],[.4,.142],[.27,.13],[.16,.1],[.08,.068],[.03,.045],[.008,.032]],
 eye:[.1,-.04,.028],bocca:{t:'grande',e:[.1,.035]},pett:[[.26,.04],[.42,.06]],ventr:[[.3,.13],[.37,.19]],op:.25,sq:3.6,coda:{t:'f',su:[1.3,-.22],giu:[1.3,.22],inc:[1.09,0]},
 liv:{striscia:{c:'#d9b84a',w:.03},obliquaOcchio:'#3a3f36'},D:[{a:.3,b:.38,s:7,r:0,h:[.02,.03,.02,0,0],pk:2},{a:.42,b:.86,s:1,r:32,h:[.03,.03,.03,.09,.025],pk:0}],A:[{a:.56,b:.83,s:3,r:19,h:[.02,.03,.03,.07,.025]}]},
palamita:{top:PAL_T,bot:PAL_B,eye:[.1,-.03,.022],bocca:{t:'grande',e:[.11,.02]},pett:[[.25,.02],[.4,.03]],ventr:[[.3,.105],[.35,.14]],op:.24,sq:0,coda:{t:'l',su:[1.27,-.22],giu:[1.27,.22],inc:[1.07,0]},
 liv:{obliqueAvanti:{n:8,c:'#1d3347'},dorsoScuroT:'#24405a'},pinnule:{n:7,c:null},D:[{a:.3,b:.58,s:21,r:0,h:[.05,.055,.015,0,0],pk:0},{a:.6,b:.68,s:0,r:14,h:[0,0,0,.055,.02],pk:0}],A:[{a:.64,b:.7,s:0,r:14,h:[0,0,0,.05,.02]}]},
alletterato:{top:sc(PAL_T,1.25),bot:sc(PAL_B,1.25),eye:[.1,-.035,.024],bocca:{t:'grande',e:[.09,.025]},pett:[[.25,.02],[.38,.02]],ventr:[[.3,.13],[.34,.17]],op:.24,sq:0,coda:{t:'l',su:[1.27,-.25],giu:[1.27,.25],inc:[1.07,0]},
 liv:{vermiculati:{da:.42,c:'#16293a'},macchiePett:true,dorsoScuroT:'#24405a'},pinnule:{n:8,c:null},D:[{a:.3,b:.52,s:14,r:0,h:[.11,.11,.015,0,0],pk:0},{a:.55,b:.64,s:0,r:12,h:[0,0,0,.06,.02],pk:0}],A:[{a:.6,b:.68,s:0,r:13,h:[0,0,0,.055,.02]}]},
tonno:{col:['#121c36','#6f8199','#e8ecf0','#1a2742'],top:[[0,.025],[.04,-.035],[.1,-.088],[.2,-.132],[.32,-.152],[.45,-.154],[.6,-.136],[.74,-.1],[.86,-.055],[.94,-.025],[1,-.017]],bot:[[1,.017],[.94,.025],[.86,.05],[.74,.095],[.6,.13],[.45,.146],[.32,.142],[.2,.116],[.1,.076],[.04,.042],[.01,.03]],
 eye:[.1,-.035,.02],bocca:{t:'grande',e:[.085,.03]},pett:[[.25,.02],[.4,.04]],ventr:[[.3,.14],[.34,.18]],op:.23,sq:0,coda:{t:'l',su:[1.29,-.31],giu:[1.29,.31],inc:[1.06,0]},
 liv:{dorsoScuroT:'#0f1a33',puntiniVentre:true,carena:true},pinnule:{n:9,c:'#e8c447'},D:[{a:.3,b:.48,s:14,r:0,h:[.07,.075,.015,0,0],pk:0},{a:.52,b:.62,s:0,r:14,h:[0,0,0,.115,.025],pk:0}],A:[{a:.58,b:.68,s:0,r:13,h:[0,0,0,.105,.025]}]},
sgombro:{top:sc(PAL_T,.86),bot:sc(PAL_B,.86),eye:[.1,-.025,.024],bocca:{t:'grande',e:[.09,.02]},pett:[[.25,.015],[.36,.02]],ventr:[[.3,.09],[.34,.12]],op:.24,sq:0,coda:{t:'f',su:[1.22,-.15],giu:[1.22,.15],inc:[1.1,0]},
 liv:{ondeDorso:{da:.12,c:'#13323b'}},pinnule:{n:5,c:null},D:[{a:.32,b:.46,s:11,r:0,h:[.05,.055,.015,0,0],pk:1},{a:.58,b:.66,s:0,r:12,h:[0,0,0,.045,.02],pk:0}],A:[{a:.6,b:.67,s:0,r:12,h:[0,0,0,.04,.02]}]},
suro:{top:[[0,.03],[.03,-.02],[.08,-.06],[.16,-.1],[.27,-.12],[.4,-.125],[.55,-.115],[.7,-.088],[.84,-.055],[.93,-.04],[1,-.035]],bot:[[1,.035],[.93,.04],[.84,.055],[.7,.088],[.55,.115],[.4,.125],[.27,.12],[.16,.1],[.08,.065],[.03,.045],[.008,.032]],
 eye:[.09,-.03,.038],bocca:{t:'grande',e:[.09,.03]},pett:[[.25,.03],[.48,.04]],ventr:[[.3,.12],[.36,.18]],op:.24,sq:4,coda:{t:'f',su:[1.25,-.18],giu:[1.25,.18],inc:[1.09,0]},
 liv:{scudetti:true,macchieOp:[{x:.245,y:-.06,r:.015}]},D:[{a:.3,b:.42,s:8,r:0,h:[.05,.075,.03,0,0],pk:2},{a:.45,b:.88,s:1,r:30,h:[.03,.03,.03,.05,.02],pk:0}],A:[{a:.5,b:.88,s:3,r:27,h:[.02,.03,.03,.045,.02]}]},
triglia:{top:[[0,.06],[.01,0],[.03,-.06],[.07,-.11],[.14,-.135],[.25,-.14],[.4,-.135],[.58,-.11],[.75,-.08],[.88,-.06],[1,-.055]],bot:[[1,.055],[.88,.06],[.75,.075],[.6,.095],[.45,.11],[.3,.115],[.18,.11],[.1,.1],[.05,.09],[.02,.08],[.005,.07]],
 eye:[.1,-.065,.03],bocca:{t:'giu',e:[.04,.08]},pett:[[.25,.04],[.45,.06]],ventr:[[.3,.115],[.38,.17]],op:.22,sq:6,coda:{t:'f',su:[1.2,-.15],giu:[1.2,.15],inc:[1.12,0]},
 liv:{righe:{n:3,c:'#e3b84a',w:1.6},barbigli:true,dorsaleRighe:true},D:[{a:.27,b:.4,s:8,r:0,h:[.08,.1,.04,0,0],pk:1},{a:.52,b:.66,s:1,r:8,h:[.03,.03,.03,.07,.03],pk:0}],A:[{a:.57,b:.69,s:2,r:6,h:[.02,.03,.03,.06,.025]}]},
scorfano:{top:[[0,.05],[.03,-.045],[.08,-.13],[.15,-.175],[.25,-.192],[.36,-.192],[.5,-.172],[.66,-.132],[.8,-.098],[.91,-.08],[1,-.075]],bot:[[1,.075],[.91,.08],[.8,.1],[.66,.125],[.52,.145],[.38,.158],[.26,.158],[.16,.14],[.08,.118],[.03,.09],[.005,.07]],
 eye:[.15,-.115,.045],bocca:{t:'grande',e:[.15,.055]},pett:[[.3,.0],[.56,.16]],pettFan:true,ventr:[[.33,.155],[.42,.25]],op:.34,sq:0,coda:{t:'r',su:[1.22,-.16],giu:[1.22,.16],inc:[1.22,0]},
 liv:{chiazze:{n:16,c:'#7a2a22'},chiazzeChiare:{n:10,c:'#f1c9b6'},spineTesta:true,lembi:true,macchiaDorsale:true,spinePreop:true},D:[{a:.3,b:.82,s:12,r:9,h:[.08,.155,.06,.11,.04],pk:3}],A:[{a:.62,b:.8,s:3,r:5,h:[.05,.09,.08,.1,.04]}]},
cernia:{top:[[0,.03],[.03,-.04],[.08,-.1],[.15,-.145],[.25,-.17],[.38,-.178],[.54,-.168],[.7,-.135],[.83,-.1],[.92,-.08],[1,-.075]],bot:[[1,.075],[.92,.08],[.83,.1],[.7,.13],[.55,.152],[.4,.16],[.27,.155],[.16,.135],[.08,.105],[.025,.07],[-.012,.045]],
 eye:[.13,-.075,.03],bocca:{t:'cernia',e:[.15,.05]},pett:[[.3,.03],[.5,.08]],ventr:[[.32,.155],[.4,.23]],op:.3,sq:3.8,coda:{t:'r',su:[1.2,-.15],giu:[1.2,.15],inc:[1.2,0]},
 liv:{chiazze:{n:12,c:'#d8c4a5'},bordoPinne:'#e8dcc4'},D:[{a:.3,b:.86,s:11,r:15,h:[.05,.07,.06,.08,.04],pk:3}],A:[{a:.62,b:.82,s:3,r:8,h:[.03,.06,.06,.09,.04]}]},
lampuga:{top:[[0,.04],[0,-.04],[.02,-.1],[.06,-.13],[.12,-.14],[.25,-.135],[.42,-.12],[.6,-.095],[.78,-.06],[.9,-.035],[1,-.025]],bot:[[1,.025],[.9,.032],[.78,.05],[.6,.075],[.42,.095],[.25,.11],[.14,.11],[.07,.1],[.03,.08],[.008,.06],[0,.05]],
 eye:[.07,-.02,.025],bocca:{t:'grande',e:[.06,.04]},pett:[[.2,.03],[.36,.05]],ventr:[[.22,.11],[.3,.17]],op:.18,sq:0,coda:{t:'f',su:[1.28,-.22],giu:[1.28,.22],inc:[1.08,0]},
 liv:{puntini:{n:26,c:'#1f4f6b',r:.006,zona:'tutto'},ventreOro:true},D:[{a:.06,b:.95,s:0,r:58,h:[0,0,0,.07,.035],pk:0}],A:[{a:.48,b:.95,s:0,r:28,h:[0,0,0,.05,.025]}]},
tracina:{top:[[0,-.01],[.02,-.05],[.06,-.08],[.12,-.095],[.22,-.1],[.36,-.098],[.52,-.09],[.68,-.075],[.82,-.06],[.92,-.05],[1,-.045]],bot:[[1,.045],[.92,.05],[.82,.06],[.68,.075],[.52,.085],[.36,.09],[.22,.088],[.12,.075],[.06,.055],[.02,.03],[.003,.01]],
 eye:[.09,-.075,.022],bocca:{t:'obliqua',e:[.06,.02]},pett:[[.2,.03],[.36,.05]],ventr:[[.18,.08],[.24,.13]],op:.2,sq:3.6,coda:{t:'t',su:[1.15,-.09],giu:[1.15,.09],inc:[1.15,0]},
 liv:{oblique:{n:11,c:'#3f5f8f',fianco:true},spinaOpercolo:true},D:[{a:.16,b:.26,s:6,r:0,h:[.06,.07,.04,0,0],pk:1,nero:true},{a:.3,b:.95,s:0,r:30,h:[0,0,0,.05,.04],pk:0}],A:[{a:.32,b:.95,s:2,r:30,h:[.02,.02,.02,.05,.04]}]},
murena:{top:[[0,.008],[.01,-.016],[.04,-.03],[.1,-.042],[.3,-.046],[.5,-.045],[.7,-.04],[.85,-.03],[.95,-.015],[1,0]],bot:[[.95,.015],[.85,.03],[.7,.04],[.5,.045],[.3,.046],[.1,.04],[.04,.03],[.01,.02]],
 eye:[.035,-.017,.008],bocca:{t:'murena',e:[.07,.006]},pett:null,ventr:null,op:0,sq:0,coda:{t:'p'},
 liv:{puntini:{n:110,c:'#e2c26a',r:.005,zona:'tutto'}},D:[{a:.11,b:1,s:0,r:90,h:[0,0,0,.018,.01],pk:0,pinna:'lungo'}],A:[{a:.48,b:1,s:0,r:50,h:[0,0,0,.014,.01],pinna:'lungo'}]},
grongo:{top:[[0,.004],[.01,-.016],[.04,-.028],[.1,-.036],[.3,-.04],[.5,-.038],[.7,-.033],[.85,-.024],[.95,-.012],[1,0]],bot:[[.95,.012],[.85,.024],[.7,.033],[.5,.038],[.3,.04],[.1,.035],[.04,.026],[.01,.016]],
 eye:[.035,-.012,.009],bocca:{t:'murena',e:[.05,.006]},pett:[[.12,.005],[.17,.0]],ventr:null,op:.1,sq:0,coda:{t:'p'},
 liv:{lineaLat:true,bordoNero:true},D:[{a:.2,b:1,s:0,r:90,h:[0,0,0,.016,.01],pk:0,pinna:'lungo'}],A:[{a:.4,b:1,s:0,r:60,h:[0,0,0,.013,.01],pinna:'lungo'}]},
aguglia:{top:[[-.2,.002],[-.1,-.003],[0,-.008],[.05,-.022],[.15,-.034],[.3,-.038],[.5,-.038],[.68,-.034],[.82,-.026],[.92,-.02],[1,-.017]],bot:[[1,.017],[.92,.02],[.82,.026],[.68,.034],[.5,.038],[.3,.037],[.15,.03],[.05,.018],[0,.006],[-.1,.003]],
 eye:[.04,-.012,.012],bocca:{t:'becco',e:[.0,0]},pett:[[.1,.0],[.16,.005]],ventr:[[.55,.035],[.6,.05]],op:.09,sq:0,coda:{t:'f',su:[1.12,-.07],giu:[1.12,.07],inc:[1.06,0]},
 liv:{dorsoVerde:true,lineaLat:true},D:[{a:.78,b:.92,s:0,r:18,h:[0,0,0,.03,.018],pk:0}],A:[{a:.76,b:.9,s:0,r:20,h:[0,0,0,.03,.018]}]},
spada:{top:[[-.3,0],[-.15,-.006],[0,-.012],[.04,-.04],[.12,-.085],[.25,-.105],[.42,-.1],[.6,-.08],[.78,-.05],[.92,-.032],[1,-.025]],bot:[[1,.025],[.92,.032],[.78,.055],[.6,.085],[.42,.1],[.25,.1],[.12,.07],[.05,.03],[0,.012],[-.15,.006]],
 eye:[.05,-.032,.028],bocca:{t:'spada',e:[0,0]},pett:[[.12,.06],[.3,.13]],ventr:null,op:.12,sq:0,coda:{t:'l',su:[1.3,-.3],giu:[1.3,.3],inc:[1.06,0]},
 liv:{dorsoScuro:true},D:[{a:.16,b:.28,s:0,r:40,h:[0,0,0,.2,.03],pk:0,falce:true},{a:.94,b:.97,s:0,r:4,h:[0,0,0,.035,.02],pk:0}],A:[{a:.66,b:.74,s:0,r:14,h:[0,0,0,.08,.02]}]},
pappagallo:{top:[[0,.04],[.02,-.03],[.06,-.1],[.13,-.155],[.24,-.18],[.38,-.185],[.54,-.175],[.7,-.14],[.84,-.095],[.93,-.08],[1,-.075]],bot:[[1,.075],[.93,.08],[.84,.1],[.7,.13],[.56,.155],[.42,.17],[.3,.165],[.19,.145],[.1,.11],[.04,.075],[.01,.06]],
 eye:[.12,-.065,.03],bocca:{t:'pappagallo',e:[.05,.045]},pett:[[.27,.04],[.46,.07]],ventr:[[.33,.165],[.41,.24]],op:.25,sq:8,coda:{t:'t',su:[1.15,-.14],giu:[1.15,.14],inc:[1.15,0]},
 liv:{macchiaFianco:true,sellaGialla:true},D:[{a:.3,b:.86,s:9,r:10,h:[.045,.06,.055,.06,.05],pk:2}],A:[{a:.62,b:.85,s:2,r:9,h:[.04,.05,.05,.06,.05]}]},
boga:{top:[[0,.02],[.03,-.02],[.08,-.055],[.16,-.085],[.27,-.105],[.4,-.112],[.55,-.105],[.7,-.08],[.84,-.05],[.93,-.035],[1,-.032]],bot:[[1,.032],[.93,.035],[.84,.05],[.7,.075],[.55,.098],[.4,.105],[.27,.1],[.16,.085],[.08,.06],[.03,.04],[.008,.028]],
 eye:[.1,-.03,.038],bocca:{t:'piccola',e:[.04,.025]},pett:[[.25,.03],[.44,.04]],ventr:[[.3,.1],[.37,.15]],op:.23,sq:4,coda:{t:'f',su:[1.24,-.17],giu:[1.24,.17],inc:[1.1,0]},
 liv:{righe:{n:4,c:'#e9c84a',w:1.5},macchiaPett:true},D:[{a:.3,b:.82,s:14,r:14,h:[.035,.055,.04,.045,.02],pk:3}],A:[{a:.6,b:.84,s:3,r:15,h:[.025,.04,.035,.045,.02]}]},
pettine:{top:[[0,.05],[.004,-.03],[.018,-.11],[.06,-.165],[.14,-.18],[.28,-.18],[.45,-.17],[.62,-.15],[.78,-.12],[.9,-.1],[1,-.095]],bot:[[1,.095],[.9,.1],[.78,.115],[.62,.13],[.46,.14],[.3,.14],[.18,.13],[.1,.115],[.05,.095],[.02,.075],[.003,.06]],
 eye:[.095,-.105,.028],bocca:{t:'piccola',e:[.04,.07]},pett:[[.22,.03],[.4,.05]],ventr:[[.24,.13],[.31,.2]],op:.2,sq:5.5,coda:{t:'t',su:[1.15,-.13],giu:[1.15,.13],inc:[1.15,0]},
 liv:{righeTesta:'#5f8fd0',ventreChiaro:true},D:[{a:.15,b:.9,s:9,r:12,h:[.05,.05,.045,.05,.05],pk:0}],A:[{a:.45,b:.9,s:3,r:12,h:[.035,.045,.045,.05,.05]}]},
castagnola:{top:[[0,.03],[.02,-.05],[.07,-.12],[.14,-.17],[.24,-.2],[.37,-.208],[.52,-.195],[.68,-.15],[.82,-.09],[.92,-.055],[1,-.05]],bot:[[1,.05],[.92,.055],[.83,.09],[.7,.135],[.56,.17],[.42,.185],[.3,.18],[.19,.15],[.1,.11],[.04,.07],[.01,.045]],
 eye:[.12,-.065,.045],bocca:{t:'piccola',e:[.04,.03]},pett:[[.26,.03],[.47,.06]],ventr:[[.3,.18],[.36,.28]],op:.24,sq:6.5,coda:{t:'f',su:[1.34,-.26],giu:[1.34,.26],inc:[1.08,0]},
 liv:{squameChiare:true},D:[{a:.28,b:.82,s:14,r:11,h:[.05,.08,.06,.09,.04],pk:3}],A:[{a:.58,b:.82,s:2,r:11,h:[.04,.06,.06,.09,.04]}]},
lucertola:{top:[[0,.0],[.02,-.03],[.06,-.05],[.12,-.065],[.22,-.075],[.36,-.08],[.52,-.075],[.68,-.062],[.82,-.05],[.92,-.042],[1,-.04]],bot:[[1,.04],[.92,.042],[.82,.05],[.68,.06],[.52,.07],[.36,.075],[.22,.075],[.12,.07],[.06,.055],[.02,.035],[.003,.02]],
 eye:[.08,-.042,.022],bocca:{t:'lucertola',e:[.15,.02]},pett:[[.2,.012],[.33,.0]],ventr:[[.3,.073],[.44,.13]],op:.2,sq:4.5,adiposa:.83,coda:{t:'f',su:[1.2,-.13],giu:[1.2,.13],inc:[1.1,0]},
 liv:{selle:{n:5,c:'#5a4c3a'},righeAzz:'#7aa7c8'},D:[{a:.36,b:.5,s:0,r:12,h:[0,0,0,.09,.035],pk:0}],A:[{a:.72,b:.84,s:0,r:10,h:[0,0,0,.04,.02]}]},
tombarello:{top:sc(PAL_T,1.1),bot:sc(PAL_B,1.1),eye:[.1,-.03,.024],bocca:{t:'grande',e:[.09,.02]},pett:[[.25,.02],[.36,.025]],ventr:[[.3,.115],[.34,.15]],op:.24,sq:0,coda:{t:'l',su:[1.27,-.24],giu:[1.27,.24],inc:[1.07,0]},
 liv:{barreTomb:{da:.42,c:'#152838'},corsaletto:true,dorsoScuroT:'#21384d'},pinnule:{n:8,c:null},D:[{a:.3,b:.4,s:10,r:0,h:[.08,.085,.02,0,0],pk:0},{a:.63,b:.7,s:0,r:11,h:[0,0,0,.05,.02],pk:0}],A:[{a:.64,b:.71,s:0,r:13,h:[0,0,0,.045,.02]}]},
imperiale:{top:[[-.18,0],[-.08,-.005],[0,-.012],[.05,-.04],[.14,-.075],[.28,-.088],[.45,-.085],[.62,-.07],[.8,-.045],[.93,-.028],[1,-.022]],bot:[[1,.022],[.93,.028],[.8,.045],[.62,.07],[.45,.085],[.28,.088],[.14,.072],[.05,.035],[0,.012],[-.08,.005]],
 eye:[.045,-.03,.024],bocca:{t:'spada',e:[0,0]},pett:[[.12,.05],[.26,.09]],ventr:[[.2,.08],[.42,.2]],ventrFilo:true,op:.1,sq:0,coda:{t:'l',su:[1.28,-.24],giu:[1.28,.24],inc:[1.06,0]},
 liv:{dorsoScuroT:'#1a2e4c',carena:true},D:[{a:.1,b:.82,s:0,r:44,h:[0,0,0,.11,.025],pk:0,falceLunga:true},{a:.92,b:.95,s:0,r:4,h:[0,0,0,.03,.02],pk:0}],A:[{a:.66,b:.74,s:0,r:12,h:[0,0,0,.065,.02]}]},
carango:{top:[[0,.03],[.03,-.03],[.08,-.08],[.16,-.12],[.27,-.145],[.4,-.15],[.56,-.135],[.72,-.095],[.85,-.05],[.93,-.028],[1,-.024]],bot:[[1,.024],[.93,.028],[.85,.05],[.72,.09],[.56,.125],[.4,.14],[.27,.13],[.16,.105],[.08,.07],[.03,.045],[.008,.032]],
 eye:[.1,-.04,.034],bocca:{t:'grande',e:[.1,.03]},pett:[[.25,.03],[.5,.06]],ventr:[[.3,.13],[.37,.19]],op:.25,sq:3.6,coda:{t:'f',su:[1.3,-.22],giu:[1.3,.22],inc:[1.08,0]},
 liv:{scudettiDritti:true,macchieOp:[{x:.258,y:-.07,r:.016}],dorsoScuroT:'#33524a'},D:[{a:.3,b:.39,s:8,r:0,h:[.03,.05,.03,0,0],pk:2},{a:.42,b:.86,s:1,r:24,h:[.03,.03,.03,.1,.025],pk:0}],A:[{a:.52,b:.84,s:3,r:20,h:[.02,.03,.03,.085,.025]}]},
};
for(const k in SP){const s=SP[k];if(!s.D)s.D=S0.D;if(!s.A)s.A=S0.A;if(!s.coda)s.coda=S0.coda}
/* coda riproporzionata: lunghezza = frazione della lunghezza standard, apertura = fattore × altezza del corpo, forcella = profondità dell'incavo */
const CODA={sarago:{},pizzuto:{},fasciato:{},sparaglione:{},orata:{sf:1.05},dentice:{sf:1.05},pagro:{sf:1.05},fragolino:{sf:1.1},occhiata:{sf:1.15,fork:.68,len:.25},salpa:{sf:1.1},mormora:{sf:1.05},tanuta:{},
 spigola:{sf:1.05,fork:.38,len:.2},cefalo:{sf:1.1,fork:.45,len:.2},leccia:{sf:1.15,fork:.72,len:.26},serra:{sf:1.15,fork:.55,len:.22},ricciola:{sf:1.2,fork:.68,len:.25},
 palamita:{sf:1.45,len:.22},alletterato:{sf:1.4,len:.22},tonno:{sf:1.45,len:.22},tombarello:{sf:1.45,len:.22},sgombro:{sf:1.25,fork:.62,len:.21},suro:{sf:1.25,fork:.66,len:.22},
 triglia:{sf:1.05,fork:.5,len:.2},scorfano:{sf:.85,len:.17},cernia:{sf:.85,len:.17},lampuga:{sf:1.3,fork:.68,len:.26},tracina:{sf:.9,len:.13},aguglia:{sf:2.2,fork:.45,len:.1},
 spada:{sf:1.75,len:.24},imperiale:{sf:1.7,len:.22},pappagallo:{sf:.9,len:.16},boga:{sf:1.2,fork:.6,len:.21},pettine:{sf:.85,len:.15},castagnola:{sf:1.05,fork:.7,len:.24},
 lucertola:{sf:1.4,fork:.55,len:.18},carango:{sf:1.2,fork:.7,len:.24}};
for(const k in SP){const sp=SP[k],c=sp.coda;if(!c||c.t==='p'||!CODA[k])continue;const o=CODA[k];
 const tops=sp.top.filter(p=>p[0]>=.25&&p[0]<=.65).map(p=>p[1]),bots=sp.bot.filter(p=>p[0]>=.25&&p[0]<=.65).map(p=>p[1]),D=Math.max(...bots)-Math.min(...tops);
 const tipo=c.t,sf=o.sf||(tipo==='l'?1.4:tipo==='f'?1:.8),len=o.len||(tipo==='f'?.23:tipo==='l'?.22:.16),fork=o.fork??(tipo==='l'?.78:.55),half=sf*D/2;
 if(tipo==='f'||tipo==='l'){c.su=[1+len,-half];c.giu=[1+len,half];c.inc=[1+len*(1-fork),0]}else{c.su=[1+len,-half];c.giu=[1+len,half];c.inc=[1+len,0]}}



const fx=v=>(+v).toFixed(1);
function cr(pts,closed){let d=`M${fx(pts[0][0])},${fx(pts[0][1])}`;const n=pts.length;
 for(let i=0;i<(closed?n:n-1);i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];const a=closed||i>0?p0:p1,b=closed||i<n-2?p3:p2;
  const c1=[p1[0]+(p2[0]-a[0])/6,p1[1]+(p2[1]-a[1])/6],c2=[p2[0]-(b[0]-p1[0])/6,p2[1]-(b[1]-p1[1])/6];d+=` C${fx(c1[0])},${fx(c1[1])} ${fx(c2[0])},${fx(c2[1])} ${fx(p2[0])},${fx(p2[1])}`}return d+(closed?'Z':'')}
const interp=(arr,x)=>{for(let i=1;i<arr.length;i++){const a=arr[i-1],b=arr[i];if((a[0]-x)*(b[0]-x)<=0&&a[0]!==b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return x<arr[0][0]?arr[0][1]:arr[arr.length-1][1]};
function finH(F,i){const tot=F.s+F.r,[s0,sp,se,r0,re]=F.h,pk=F.pk||0;if(i<F.s){if(i<=pk)return s0+(sp-s0)*(pk?i/pk:1);return sp+(se-sp)*(i-pk)/Math.max(1,F.s-1-pk)}const j=i-F.s,t=F.r>1?j/(F.r-1):0;return r0+(re-r0)*Math.pow(t,1.3)}
/* livrea: stessi segni per i due metodi, in unità di lunghezza standard */
function livrea(sp,f,X,Y,SL,yt,yb,W,H){const L=sp.liv||{},o=[];let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const band=(x,w,c,op)=>o.push(`<path d="M${X(x-w/2)},0 C${X(x-w/2-.008)},${Y(-.05)} ${X(x-w/2-.008)},${Y(.05)} ${X(x-w/2)},${H} L${X(x+w/2)},${H} C${X(x+w/2-.008)},${Y(.05)} ${X(x+w/2-.008)},${Y(-.05)} ${X(x+w/2)},0Z" fill="${c}" opacity="${op}"/>`);
 if(L.bande){const b=L.bande;for(let i=0;i<b.n;i++){const u=b.da+(b.a-b.da)*i/(b.n-1);band(u,b.w,b.c,b.alt&&i%2?b.alt:.78)}}
 if(L.fasce)L.fasce.forEach(q=>band(q.x,q.w,'#15191b',1));
 if(L.righe){const r=L.righe;for(let i=1;i<=r.n;i++){const t=-1+2*i/(r.n+1);o.push(`<path d="M${X(.15)},${Y(t*(yb(.4)-yt(.4))/2*.95+(yt(.4)+yb(.4))/2)} Q${X(.6)},${Y(t*(yb(.6)-yt(.6))/2*.95+(yt(.6)+yb(.6))/2-.008)} ${X(1)},${Y(t*(yb(.99)-yt(.99))/2*.9)}" stroke="${r.c}" stroke-width="${r.w*SL/380*1.6}" fill="none"/>`)}}
 if(L.sella){const s=L.sella;o.push(`<path d="M${X(s.x-.03)},0 L${X(s.x+.03)},0 L${X(s.x+.03)},${Y(s.giu)} Q${X(s.x)},${Y(s.giu+.02)} ${X(s.x-.03)},${Y(s.giu)}Z" fill="#111"/>`);if(s.bordo){o.push(`<rect x="${X(s.x-.046)}" y="0" width="${.013*SL}" height="${Y(s.giu)}" fill="#fff"/><rect x="${X(s.x+.033)}" y="0" width="${.013*SL}" height="${Y(s.giu)}" fill="#fff"/>`)}}
 if(L.anello)o.push(`<rect x="${X(L.anello-.018)}" y="0" width="${.036*SL}" height="${H}" fill="#111"/>`);
 if(L.fronte)o.push(`<path d="M${X(.06)},${Y(yt(.06)+.045)} Q${X(.1)},${Y(yt(.1)+.012)} ${X(.165)},${Y(yt(.165)+.035)}" stroke="${L.fronte}" stroke-width="${.016*SL}" fill="none" stroke-linecap="round"/>`);
 (L.macchieOp||[]).forEach(m=>o.push(`<ellipse cx="${X(m.x)}" cy="${Y(m.y)}" rx="${m.r*SL}" ry="${m.r*SL*1.2}" fill="#1c2226"/>`));
 if(L.macchiaPett)o.push(`<ellipse cx="${X(sp.pett[0][0])}" cy="${Y(sp.pett[0][1])}" rx="${.012*SL}" ry="${.016*SL}" fill="#15191b"/>`);
 if(L.puntini){const p=L.puntini;for(let i=0;i<p.n;i++){const u=.1+R()*.85,t=yt(u),b=yb(u),v=p.zona==='dorso'?t+(b-t)*(R()*.35):t+(b-t)*R();o.push(`<circle cx="${X(u)}" cy="${Y(v)}" r="${p.r*SL}" fill="${p.c}"/>`)}}
 if(L.striscia)o.push(`<path d="M${X(.08)},${Y(-.03)} Q${X(.5)},${Y(-.055)} ${X(1)},${Y(-.004)}" stroke="${L.striscia.c}" stroke-width="${L.striscia.w*SL}" fill="none" opacity=".9"/>`);
 if(L.obliquaOcchio)o.push(`<path d="M${X(.03)},${Y(.0)} L${X(.16)},${Y(yt(.16))}" stroke="${L.obliquaOcchio}" stroke-width="${.012*SL}" opacity=".7"/>`);
 if(L.oblique){const q=L.oblique;for(let i=0;i<q.n;i++){const u=.25+i*(.6/q.n);o.push(q.fianco?`<path d="M${X(u)},${Y(yb(u)*.7)} L${X(u+.06)},${Y(yt(u)*.5)}" stroke="${q.c}" stroke-width="${.006*SL}" opacity=".85"/>`:`<path d="M${X(u)},${Y(yt(u))} L${X(u+.07)},${Y(yt(u)*.15)}" stroke="${q.c}" stroke-width="${.007*SL}"/>`)}}
 if(L.ondeDorso){for(let i=0;i<10;i++){const u=L.ondeDorso.da+(.95-L.ondeDorso.da)*i/10,t=yt(u);o.push(`<path d="M${X(u)},${Y(t)} q${.012*SL},${-t*SL*.25} 0,${-t*SL*.5} t0,${-t*SL*.35}" stroke="${L.ondeDorso.c}" stroke-width="${.005*SL}" fill="none"/>`)}}
 if(L.macchiePett)for(let i=0;i<4;i++)o.push(`<circle cx="${X(.3+R()*.08)}" cy="${Y(.02+R()*.05)}" r="${.008*SL}" fill="#1b2e40"/>`);
 if(L.chiazze){const c=L.chiazze;for(let i=0;i<c.n;i++){const u=.12+R()*.82,t=yt(u),b=yb(u),v=t+(b-t)*(.1+R()*.8);o.push(`<ellipse cx="${X(u)}" cy="${Y(v)}" rx="${(.012+R()*.02)*SL}" ry="${(.008+R()*.015)*SL}" fill="${c.c}" opacity=".7" transform="rotate(${R()*60-30} ${X(u)} ${Y(v)})"/>`)}}
 if(L.scudetti)o.push(`<path d="M${X(.26)},${Y(-.06)} Q${X(.45)},${Y(-.07)} ${X(.55)},${Y(-.01)} L${X(1)},${Y(0)}" stroke="#55666e" stroke-width="${.012*SL}" stroke-dasharray="${.008*SL} ${.004*SL}" fill="none"/>`);
 if(L.lineaOnda)o.push(`<path d="M${X(.22)},${Y(-.09)} Q${X(.34)},${Y(-.14)} ${X(.46)},${Y(-.03)} T${X(1)},${Y(0)}" stroke="#2f3739" stroke-width="${.006*SL}" fill="none"/>`);
 if(L.lineaLat)o.push(`<path d="M${X(.1)},${Y(yt(.1)*.4)} L${X(.98)},${Y(yt(.98)*.3)}" stroke="#2c3438" stroke-width="${.003*SL}" stroke-dasharray="${.006*SL} ${.004*SL}" fill="none"/>`);
 if(L.dorsoVerde)o.push(`<rect x="0" y="0" width="${W}" height="${Y(-.012)}" fill="#2f6b5c" opacity=".55"/>`);
 if(L.dorsoScuro)o.push(`<rect x="0" y="0" width="${W}" height="${Y(.0)}" fill="#26252d" opacity=".5"/>`);
 if(L.ventreOro)o.push(`<rect x="0" y="${Y(.03)}" width="${W}" height="${H}" fill="#e8d86a" opacity=".55"/>`);
 if(L.dorsoScuroT)o.push(`<path d="M0,0 H${W} V${Y(-.012)} C${X(.7)},${Y(-.03)} ${X(.3)},${Y(-.025)} 0,${Y(-.01)}Z" fill="${L.dorsoScuroT}" opacity=".75"/>`);
 if(L.obliqueAvanti){const q=L.obliqueAvanti;for(let i=0;i<q.n;i++){const u=.32+i*(.6/q.n);o.push(`<path d="M${X(u+.045)},${Y(yt(u+.045)-.01)} L${X(u-.035)},${Y(yt(u)*.05+.012)}" stroke="${q.c}" stroke-width="${.0075*SL}" stroke-linecap="round"/>`)}}
 if(L.vermiculati){const q=L.vermiculati;for(let i=0;i<9;i++){const u=q.da+i*.058,t=yt(u);o.push(`<path d="M${X(u)},${Y(t-.01)} q${fx(.02*SL)},${fx(.02*SL)} ${fx(-.004*SL)},${fx(.035*SL)} t${fx(.01*SL)},${fx(.03*SL)} t${fx(-.012*SL)},${fx(.025*SL)}" stroke="${q.c}" stroke-width="${.0055*SL}" fill="none" stroke-linecap="round"/>`);if(i%2)o.push(`<path d="M${X(u+.025)},${Y(t+.01)} q${fx(.012*SL)},${fx(.015*SL)} ${fx(-.003*SL)},${fx(.028*SL)}" stroke="${q.c}" stroke-width="${.005*SL}" fill="none"/>`)}}
 if(L.puntiniVentre){for(let i=0;i<16;i++){const u=.22+i*.045;for(let j=0;j<4;j++)o.push(`<circle cx="${X(u+(j%2)*.01)}" cy="${Y(.03+j*.022)}" r="${.0045*SL}" fill="#fff" opacity=".55"/>`);o.push(`<path d="M${X(u+.022)},${Y(.025)} L${X(u+.024)},${Y(.11)}" stroke="#fff" stroke-width="${.003*SL}" opacity=".4"/>`)}}
 if(L.chiazzeChiare){const c=L.chiazzeChiare;for(let i=0;i<c.n;i++){const u=.12+R()*.8,t=yt(u),b=yb(u),v=t+(b-t)*(.15+R()*.7);o.push(`<ellipse cx="${X(u)}" cy="${Y(v)}" rx="${(.008+R()*.012)*SL}" ry="${(.006+R()*.01)*SL}" fill="${c.c}" opacity=".6"/>`)}}
 if(L.fronteOrata){o.push(`<path d="M${X(.075)},${Y(yt(.075)+.035)} Q${X(.12)},${Y(yt(.12)+.01)} ${X(.19)},${Y(yt(.19)+.05)} L${X(.185)},${Y(yt(.185)+.068)} Q${X(.13)},${Y(yt(.13)+.04)} ${X(.08)},${Y(yt(.08)+.06)}Z" fill="${L.fronteOrata}"/>`)}
 if(L.guanciaOro)o.push(`<ellipse cx="${X(.17)}" cy="${Y(.03)}" rx="${.035*SL}" ry="${.025*SL}" fill="#e8b730" opacity=".22"/>`);
 if(L.macchiaFianco)o.push(`<path d="M${X(.24)},${Y(yt(.24)-.01)} C${X(.34)},${Y(yt(.34)-.01)} ${X(.42)},${Y(yt(.42)-.01)} ${X(.46)},${Y(yt(.46))} C${X(.44)},${Y(.02)} ${X(.34)},${Y(.05)} ${X(.26)},${Y(.03)}Z" fill="#4a4a4f" opacity=".8"/>`);
 if(L.sellaGialla)o.push(`<path d="M${X(.84)},0 L${X(.95)},0 L${X(.95)},${Y(.02)} Q${X(.9)},${Y(.035)} ${X(.84)},${Y(.02)}Z" fill="#f2c94c"/>`);
 if(L.righeTesta)for(let i=0;i<7;i++){const u=.03+i*.03;o.push(`<path d="M${X(u)},${Y(yt(u)+.02)} L${X(u+.01)},${Y(yb(u)-.02)}" stroke="${L.righeTesta}" stroke-width="${.004*SL}" opacity=".8"/>`)}
 if(L.ventreChiaro)o.push(`<rect x="0" y="${Y(.06)}" width="${W}" height="${H}" fill="#fbe9df" opacity=".5"/>`);
 if(L.squameChiare){for(let i=0;i<70;i++){const u=.16+R()*.78,t=yt(u),b=yb(u),v=t+(b-t)*(.08+R()*.84);o.push(`<path d="M${X(u)},${Y(v)} q${fx(.006*SL)},${fx(-.008*SL)} ${fx(.013*SL)},0" stroke="#9c8c78" stroke-width=".7" fill="none" opacity=".7"/>`)}}
 if(L.selle){const q=L.selle;for(let i=0;i<q.n;i++){const u=.2+i*.16;o.push(`<path d="M${X(u)},0 L${X(u+.06)},0 L${X(u+.055)},${Y(.01)} Q${X(u+.03)},${Y(.03)} ${X(u+.005)},${Y(.01)}Z" fill="${q.c}" opacity=".75"/>`)}}
 if(L.righeAzz)for(let i=0;i<2;i++)o.push(`<path d="M${X(.2)},${Y(.012+i*.022)} L${X(1)},${Y(.008+i*.012)}" stroke="${L.righeAzz}" stroke-width="${.004*SL}" opacity=".7"/>`);
 if(L.barreTomb){for(let i=0;i<10;i++){const u=L.barreTomb.da+i*.055,t=yt(u);o.push(`<path d="M${X(u)},${Y(t)} q${fx(.03*SL)},${fx(.015*SL)} ${fx(.012*SL)},${fx(.04*SL)} t${fx(.02*SL)},${fx(.03*SL)}" stroke="${L.barreTomb.c}" stroke-width="${.006*SL}" fill="none"/>`)}}
 if(L.corsaletto)o.push(`<path d="M${X(.22)},${Y(-.06)} Q${X(.4)},${Y(-.06)} ${X(.5)},${Y(-.03)} Q${X(.42)},${Y(.03)} ${X(.24)},${Y(.05)}Z" fill="#fff" opacity=".18"/><path d="M${X(.22)},${Y(-.06)} Q${X(.4)},${Y(-.06)} ${X(.5)},${Y(-.03)} Q${X(.42)},${Y(.03)} ${X(.24)},${Y(.05)}" fill="none" stroke="#2a4458" stroke-width=".5" opacity=".6"/>`);
 if(L.scudettiDritti)o.push(`<path d="M${X(.25)},${Y(-.09)} Q${X(.42)},${Y(-.11)} ${X(.56)},${Y(-.01)}" stroke="#3b4d47" stroke-width="${.003*SL}" fill="none"/><path d="M${X(.56)},${Y(-.01)} L${X(1)},${Y(0)}" stroke="#4a5a52" stroke-width="${.012*SL}" stroke-dasharray="${.008*SL} ${.004*SL}" fill="none"/>`);
 return o.join('')}
/* ========== METODO 2: punti anatomici, disegno da tavola tecnica ========== */
function m2(id){const sp=SP[id],f=PS.find(x=>x.id===id),[cd,cf,cv,cp]=sp.col||f.col,W=300,H=150,SL=id==='spada'?160:id==='imperiale'?175:id==='aguglia'?170:id==='murena'||id==='grongo'?250:185,ox=id==='spada'?W*.03+.3*SL:id==='imperiale'?W*.03+.18*SL:id==='aguglia'?W*.04+.2*SL:W*.06,oy=H*.5,X=u=>fx(ox+u*SL),Y=v=>fx(oy+v*SL),P=p=>[ox+p[0]*SL,oy+p[1]*SL];
 const yt=u=>interp(sp.top,u),ybA=[...sp.bot].reverse(),yb=u=>interp(ybA,u),k='m2'+id;
 const pts=id==='murena'||id==='grongo'?[...sp.top,...sp.bot]:[...sp.top,...sp.bot];const body=cr(pts.map(P),true);
 let fins='',rays='';
 for(const F of [...sp.D.map(x=>({...x,top:1})),...sp.A]){const tot=F.s+F.r,dir=F.top?-1:1,tips=[];let r='';
  for(let i=0;i<tot;i++){const u=F.a+(F.b-F.a)*(tot>1?i/(tot-1):0),base=F.top?yt(u)+.006:yb(u)-.006,h=F.pinna==='lungo'?F.h[3]:finH(F,i)*(F.falce?(1-Math.pow(i/tot,.5)*.85):1);tips.push([u+.006,base+dir*h]);r+=`<line x1="${X(u)}" y1="${Y(base)}" x2="${X(u+.006)}" y2="${Y(base+dir*h)}" stroke-width="${i<F.s?.9:.45}"/>`}
  const b0=F.top?yt(F.a)+.015:yb(F.a)-.015,b1=F.top?yt(F.b)+.015:yb(F.b)-.015;const d=cr([[F.a,b0],...tips,[F.b+.005,b1]].map(P),false)+'Z';
  fins+=`<path d="${d}" fill="${F.nero?'#1a1a1a':cp}" fill-opacity="${F.nero?.95:.7}"/>`;rays+=r}
 const C=sp.coda;let coda='',craggi='';
 if(C.t==='f'||C.t==='l'){const cp2=C.t==='l'?[[.99,yt(.99)],[1.03,-.04],[C.su[0]-.08,C.su[1]+.05],C.su,[C.su[0]-.08,C.su[1]+.09],[C.inc[0]+.015,-.03],C.inc,[C.inc[0]+.015,.03],[C.giu[0]-.08,C.giu[1]-.09],C.giu,[C.giu[0]-.08,C.giu[1]-.05],[1.03,.04],[.99,yb(.99)]]
   :[[.99,yt(.99)],[1.06,yt(.99)*1.6],[C.su[0]-.06,C.su[1]+.02],C.su,[C.su[0]-.03,C.su[1]+.06],[C.inc[0]+.04,C.su[1]*.15],C.inc,[C.inc[0]+.04,C.giu[1]*.15],[C.giu[0]-.03,C.giu[1]-.06],C.giu,[C.giu[0]-.06,C.giu[1]-.02],[1.06,yb(.99)*1.6],[.99,yb(.99)]];
  coda=cr(cp2.map(P),true);for(let i=0;i<=16;i++){const t=i/16,yy=C.su[1]+(C.giu[1]-C.su[1])*t,xx=C.inc[0]+(C.su[0]-C.inc[0])*Math.abs(t-.5)*2;craggi+=`<line x1="${X(1)}" y1="${Y(yt(1)+(yb(1)-yt(1))*t)}" x2="${X(xx-.01)}" y2="${Y(yy*.95)}"/>`}}
 else if(C.t==='r'||C.t==='t'){const ext=C.su[0],hh=C.su[1];coda=C.t==='r'?`M${X(.99)},${Y(yt(.99))} C${X(1.02)},${Y(hh*.8)} ${X(ext-.06)},${Y(hh*1.05)} ${X(ext-.02)},${Y(hh*.72)} Q${X(ext+.025)},${Y(0)} ${X(ext-.02)},${Y(-hh*.72)} C${X(ext-.06)},${Y(-hh*1.05)} ${X(1.02)},${Y(-hh*.8)} ${X(.99)},${Y(yb(.99))}Z`:`M${X(.99)},${Y(yt(.99))} L${X(ext)},${Y(hh)} Q${X(ext+.01)},${Y(0)} ${X(ext)},${Y(-hh)} L${X(.99)},${Y(yb(.99))}Z`;for(let i=0;i<=12;i++){const t=i/12,q=Math.abs(t-.5)*2;craggi+=`<line x1="${X(1)}" y1="${Y(yt(1)+(yb(1)-yt(1))*t)}" x2="${X(C.t==='r'?ext-.025-.045*q*q:ext-.01)}" y2="${Y((hh-2*hh*t)*(C.t==='r'?.9:1))}"/>`}}
 let pett='';if(sp.pett){const[pb,pt]=sp.pett;pett=cr([pb,[pb[0]+(pt[0]-pb[0])*.3,pb[1]-.02],[pt[0]-.03,pt[1]-.012],pt,[pt[0]-.05,pt[1]+.012],[pb[0]+.03,pb[1]+.02]].map(P),true)}
 let ventr='';if(sp.ventr){const[vb,vt]=sp.ventr;ventr=cr([vb,[vt[0]-.02,vt[1]-.02],vt,[vb[0]+.05,vb[1]+.01]].map(P),true)}
 const[ex,ey,er]=sp.eye,eye=`<circle cx="${X(ex)}" cy="${Y(ey)}" r="${fx(er*SL)}" fill="#d9cfa8" stroke="#2a2a2a" stroke-width=".7"/><circle cx="${X(ex+.003)}" cy="${Y(ey)}" r="${fx(er*SL*.6)}" fill="#0c0c0c"/><circle cx="${X(ex+er*.3)}" cy="${Y(ey-er*.3)}" r="${fx(er*SL*.2)}" fill="#fff"/>`;
 const op=sp.op?`<path d="M${X(sp.op-.01)},${Y(yt(sp.op-.01)+.02)} Q${X(sp.op+.03)},${Y((yt(sp.op)+yb(sp.op))/2)} ${X(sp.op-.005)},${Y(yb(sp.op)-.02)}" stroke="#2c3a42" stroke-width=".9" fill="none"/>`:'';
 const bc=sp.bocca,mo=bc.t==='becco'||bc.t==='spada'?'':`<path d="M${X(0)},${Y(sp.top[0][1]+.003)} Q${X(bc.e[0]*.6)},${Y(bc.e[1]+.01)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#2a2a2a" stroke-width="1" fill="none"/>`;
 const liv=livrea(sp,f,X,Y,SL,yt,yb,W,H);
 let extra='';if(sp.pinnule){const n=sp.pinnule.n;for(let i=0;i<n;i++){const u=.72+i*(.26/n);extra+=`<path d="M${X(u)},${Y(yt(u)+.004)} l${fx(.008*SL)},${fx(-.025*SL)} l${fx(.008*SL)},${fx(.025*SL)}Z M${X(u)},${Y(yb(u)-.004)} l${fx(.008*SL)},${fx(.025*SL)} l${fx(.008*SL)},${fx(-.025*SL)}Z" fill="${sp.pinnule.c||cp}" stroke="#2c3a42" stroke-width=".4"/>`}}
 if(sp.liv.barbigli)extra+=`<path d="M${X(.02)},${Y(.08)} q${fx(.02*SL)},${fx(.05*SL)} ${fx(-.01*SL)},${fx(.08*SL)} M${X(.035)},${Y(.085)} q${fx(.02*SL)},${fx(.05*SL)} 0,${fx(.08*SL)}" stroke="#d8c68e" stroke-width="1.2" fill="none"/>`;
 return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cd}"/><stop offset=".5" stop-color="${cf}"/><stop offset="1" stop-color="${cv}"/></linearGradient>
 <pattern id="${k}s" width="${sp.sq||4}" height="${(sp.sq||4)*.8}" patternUnits="userSpaceOnUse"><path d="M0,${(sp.sq||4)*.8} Q${(sp.sq||4)/2},0 ${sp.sq||4},${(sp.sq||4)*.8}" fill="none" stroke="#2c3a42" stroke-width=".35" opacity="${sp.sq?.4:0}"/></pattern><clipPath id="${k}c"><path d="${body}"/></clipPath></defs>
 <g stroke="#2c3a42" stroke-width=".5">${fins}${coda?`<path d="${coda}" fill="${cp}" fill-opacity=".75"/>`:''}</g><g stroke="#2c3a42" opacity=".75">${rays}</g><g stroke="#2c3a42" stroke-width=".4" opacity=".55">${craggi}</g>
 <path d="${body}" fill="url(#${k}g)"/><g clip-path="url(#${k}c)">${liv}<rect width="${W}" height="${H}" fill="url(#${k}s)"/></g><path d="${body}" fill="none" stroke="#2c3a42" stroke-width=".9"/>${op}
 ${ventr?`<path d="${ventr}" fill="${sp.liv.ventraliGialle||cp}" stroke="#2c3a42" stroke-width=".5"/>`:''}${pett?`<path d="${pett}" fill="${cp}" fill-opacity=".85" stroke="#2c3a42" stroke-width=".5"/>`:''}${extra}${eye}${mo}</svg>`}

/* occhi per specie: i iride, i2 bordo/parte scura, p pupilla (frazione del raggio), sup iride scura in alto, rad striature, pal palpebra adiposa, anello */
const OCCHI={sarago:{i:'#d3d7da',i2:'#7f888e',p:.52,sup:1},pizzuto:{i:'#cdd2d5',i2:'#78828a',p:.52,sup:1},fasciato:{i:'#dad8c6',i2:'#86836b',p:.52,sup:1},sparaglione:{i:'#e6cf72',i2:'#9a8436',p:.52},
 orata:{i:'#dccb8c',i2:'#9b8a52',p:.55,anello:'#e8b730'},dentice:{i:'#c3ccd8',i2:'#5f7088',p:.6},pagro:{i:'#eab08c',i2:'#b0604a',p:.56},fragolino:{i:'#edc3b6',i2:'#b97f73',p:.6},
 occhiata:{i:'#e0e3e5',i2:'#8f989e',p:.66,sup:1},salpa:{i:'#f5cf45',i2:'#c38f12',p:.48,rad:1},mormora:{i:'#d6dadc',i2:'#8a9297',p:.55},tanuta:{i:'#9a9a90',i2:'#4f4f48',p:.6},
 spigola:{i:'#dde1e3',i2:'#959ea3',p:.56},cefalo:{i:'#d4c487',i2:'#8a7a40',p:.55,pal:1},leccia:{i:'#e0e3e4',i2:'#8f989c',p:.6},serra:{i:'#ead785',i2:'#a08936',p:.55},
 ricciola:{i:'#c49b48',i2:'#5e4a20',p:.6,sup:1},palamita:{i:'#4a5b6c',i2:'#1c2630',p:.72},alletterato:{i:'#4a5b6c',i2:'#1c2630',p:.72},tonno:{i:'#3a4858',i2:'#161d26',p:.74},
 tombarello:{i:'#4a5b6c',i2:'#1c2630',p:.72},spada:{i:'#4a5a70',i2:'#1e2633',p:.76},imperiale:{i:'#4a5a70',i2:'#1e2633',p:.74},aguglia:{i:'#c6e0d3',i2:'#5f907b',p:.58},
 lampuga:{i:'#5a6a4a',i2:'#262f1f',p:.66},sgombro:{i:'#46565e',i2:'#1e272c',p:.7,pal:1},suro:{i:'#d3d9dd',i2:'#76838b',p:.62,pal:1},carango:{i:'#d2b25a',i2:'#6e5822',p:.6,pal:1},
 boga:{i:'#e0e3d8',i2:'#8f9784',p:.6,sup:1},triglia:{i:'#efad5c',i2:'#b05a26',p:.52},scorfano:{i:'#ea8a55',i2:'#9c3a22',p:.46,rad:1},cernia:{i:'#c49a58',i2:'#5e4422',p:.52,rad:1},
 murena:{i:'#e6eced',i2:'#9fb0b6',p:.5,anello:'#f6f9f9'},grongo:{i:'#d3d8db',i2:'#808a8f',p:.62},tracina:{i:'#aab872',i2:'#55612c',p:.52},pappagallo:{i:'#f3bb4a',i2:'#c04a2c',p:.48,anello:'#d33b2c'},
 pettine:{i:'#eeac86',i2:'#b25a44',p:.52},castagnola:{i:'#7a6a58',i2:'#33291f',p:.64},lucertola:{i:'#b4ac7a',i2:'#625c38',p:.52,rad:1}};
/* ========== METODO 1: disegno di dettaglio (contorno lisciato a mano, pinne con membrane, testa con labbra, narici, opercolo) ========== */
function m1(id){const sp=SP[id],f=PS.find(x=>x.id===id),[cd,cf,cv,cp]=sp.col||f.col,W=300,H=150,SL=id==='spada'?160:id==='aguglia'?170:id==='murena'||id==='grongo'?250:185,ox=id==='spada'?W*.03+.3*SL:id==='aguglia'?W*.04+.2*SL:W*.06,oy=H*.5,X=u=>fx(ox+u*SL),Y=v=>fx(oy+v*SL),P=p=>[ox+p[0]*SL,oy+p[1]*SL];
 const yt=u=>interp(sp.top,u),ybA=[...sp.bot].reverse(),yb=u=>interp(ybA,u),k='m1'+id;
 /* contorno: curve di Bézier con tangenti morbide e piccoli ritocchi (labbra, nuca, ventre) */
 const T=sp.top.map(p=>[...p]),B=sp.bot.map(p=>[...p]);
 const body=(()=>{const all=[...T,...B].map(P);let d=`M${fx(all[0][0])},${fx(all[0][1])}`;const n=all.length;for(let i=0;i<n;i++){const p0=all[(i-1+n)%n],p1=all[i],p2=all[(i+1)%n],p3=all[(i+2)%n],t=.22;
   const c1=[p1[0]+(p2[0]-p0[0])*t,p1[1]+(p2[1]-p0[1])*t],c2=[p2[0]-(p3[0]-p1[0])*t,p2[1]-(p3[1]-p1[1])*t];d+=` C${fx(c1[0])},${fx(c1[1])} ${fx(c2[0])},${fx(c2[1])} ${fx(p2[0])},${fx(p2[1])}`}return d+'Z'})();
 let fins='',rays='';
 for(const F of [...sp.D.map(x=>({...x,top:1})),...sp.A]){const tot=F.s+F.r,dir=F.top?-1:1,tips=[];let r='';
  for(let i=0;i<tot;i++){const u=F.a+(F.b-F.a)*(tot>1?i/(tot-1):0),base=F.top?yt(u)+.005:yb(u)-.005,h=F.pinna==='lungo'?F.h[3]:F.falceLunga?(i<5?F.h[3]*(1-i*.06):F.h[3]*.32*(1-.3*i/tot)):finH(F,i)*(F.falce?(1-Math.pow(i/tot,.5)*.85):1),tip=[u+.01,base+dir*h];tips.push({u,base,tip,spina:i<F.s});
   r+=`<path d="M${X(u)},${Y(base)} Q${X(u+.006)},${Y(base+dir*h*.5)} ${X(tip[0])},${Y(tip[1])}" stroke-width="${i<F.s?1.05:.5}"/>`;if(i>=F.s&&tot>4&&F.pinna!=='lungo')r+=`<path d="M${X(tip[0]-.003)},${Y(tip[1]-dir*h*.22)} l${fx(-.004*SL)},${fx(dir*.012*SL)} M${X(tip[0]-.003)},${Y(tip[1]-dir*h*.22)} l${fx(.005*SL)},${fx(dir*.008*SL)}" stroke-width=".35"/>`}
  let d=`M${X(F.a)},${Y(F.top?yt(F.a)+.016:yb(F.a)-.016)}`;tips.forEach((t,i)=>{if(!i){d+=` L${X(t.tip[0])},${Y(t.tip[1])}`;return}const p=tips[i-1],mu=(p.tip[0]+t.tip[0])/2,notch=t.spina?.62:.94,mb=(p.base+t.base)/2,mv=mb+((p.tip[1]-p.base)+(t.tip[1]-t.base))/2*notch;d+=` Q${X(mu)},${Y(mv)} ${X(t.tip[0])},${Y(t.tip[1])}`});
  d+=` L${X(F.b+.008)},${Y(F.top?yt(F.b)+.016:yb(F.b)-.016)}Z`;fins+=`<path d="${d}" fill="${F.nero?'#161616':`url(#${k}f)`}"/>`;rays+=r}
 if(sp.liv.macchiaDorsale){const F=sp.D[0],u0=F.a+(F.b-F.a)*6/(F.s+F.r-1),u1=F.a+(F.b-F.a)*9/(F.s+F.r-1);fins+=`<path d="M${X(u0)},${Y(yt(u0)-.01)} Q${X((u0+u1)/2)},${Y(yt((u0+u1)/2)-.1)} ${X(u1)},${Y(yt(u1)-.012)} Q${X((u0+u1)/2)},${Y(yt((u0+u1)/2)-.03)} ${X(u0)},${Y(yt(u0)-.01)}Z" fill="#1c0d0b" opacity=".85"/>`}
 const C=sp.coda;let coda='',craggi='',bordo='';
 if(C.t==='f'||C.t==='l'){const t0=[1,yt(1)],b0=[1,yb(1)],su=C.su,gi=C.giu,inc=C.inc,lun=C.t==='l';
  coda=`M${X(t0[0]-.01)},${Y(t0[1])} C${X(1.04)},${Y(t0[1]-.035)} ${X(su[0]-(lun?.13:.1))},${Y(su[1]+.005)} ${X(su[0])},${Y(su[1])} C${X(su[0]-(lun?.06:.04))},${Y(su[1]+(lun?.12:.14))} ${X(inc[0]+.01)},${Y(-.06)} ${X(inc[0])},${Y(0)} C${X(inc[0]+.01)},${Y(.06)} ${X(gi[0]-(lun?.06:.04))},${Y(gi[1]-(lun?.12:.14))} ${X(gi[0])},${Y(gi[1])} C${X(gi[0]-(lun?.13:.1))},${Y(gi[1]-.005)} ${X(1.04)},${Y(b0[1]+.035)} ${X(b0[0]-.01)},${Y(b0[1])}Z`;
  for(let i=0;i<=22;i++){const t=i/22,yy=su[1]+(gi[1]-su[1])*t,xx=inc[0]+(su[0]-inc[0])*Math.pow(Math.abs(t-.5)*2,.85);craggi+=`<path d="M${X(1)},${Y(t0[1]+(b0[1]-t0[1])*t)} Q${X((1+xx)/2)},${Y((t0[1]+(b0[1]-t0[1])*t+yy)/2)} ${X(xx-.008)},${Y(yy*.97)}"/>`}
  if(sp.liv.bordoCoda)bordo=`<path d="M${X(su[0])},${Y(su[1])} C${X(su[0]-.04)},${Y(su[1]+.14)} ${X(inc[0]+.01)},${Y(-.06)} ${X(inc[0])},${Y(0)} C${X(inc[0]+.01)},${Y(.06)} ${X(gi[0]-.04)},${Y(gi[1]-.14)} ${X(gi[0])},${Y(gi[1])}" stroke="${sp.liv.bordoCoda}" stroke-width="${.016*SL}" fill="none" opacity=".6"/>`;
  if(sp.liv.codaPunte)bordo=`<path d="M${X(su[0]-.05)},${Y(su[1]+.03)} L${X(su[0])},${Y(su[1])} L${X(su[0]-.02)},${Y(su[1]+.06)}Z M${X(gi[0]-.05)},${Y(gi[1]-.03)} L${X(gi[0])},${Y(gi[1])} L${X(gi[0]-.02)},${Y(gi[1]-.06)}Z" fill="${sp.liv.codaPunte}"/>`;
  if(sp.liv.puntaCoda)bordo=`<path d="M${X(su[0]-.05)},${Y(su[1]+.03)} L${X(su[0])},${Y(su[1])} L${X(su[0]-.02)},${Y(su[1]+.06)}Z M${X(gi[0]-.05)},${Y(gi[1]-.03)} L${X(gi[0])},${Y(gi[1])} L${X(gi[0]-.02)},${Y(gi[1]-.06)}Z" fill="${sp.liv.puntaCoda}"/>`}
 else if(C.t==='r'||C.t==='t'){const ext=C.su[0],hh=C.su[1];coda=C.t==='r'?`M${X(.99)},${Y(yt(.99))} C${X(1.02)},${Y(hh*.8)} ${X(ext-.06)},${Y(hh*1.05)} ${X(ext-.02)},${Y(hh*.72)} Q${X(ext+.025)},${Y(0)} ${X(ext-.02)},${Y(-hh*.72)} C${X(ext-.06)},${Y(-hh*1.05)} ${X(1.02)},${Y(-hh*.8)} ${X(.99)},${Y(yb(.99))}Z`:`M${X(.99)},${Y(yt(.99))} L${X(ext)},${Y(hh)} Q${X(ext+.012)},${Y(0)} ${X(ext)},${Y(-hh)} L${X(.99)},${Y(yb(.99))}Z`;
  for(let i=0;i<=14;i++){const t=i/14,q=Math.abs(t-.5)*2;craggi+=`<path d="M${X(1)},${Y(yt(1)+(yb(1)-yt(1))*t)} L${X(C.t==='r'?ext-.025-.045*q*q:ext-.008)},${Y((hh-2*hh*t)*(C.t==='r'?.9:1))}"/>`}if(sp.liv.bordoPinne)bordo=`<path d="${coda}" fill="none" stroke="${sp.liv.bordoPinne}" stroke-width="${.008*SL}"/>`}
 let pett='',prr='';if(sp.pett&&sp.pettFan){const[pb,pt]=sp.pett,pts=[];for(let i=0;i<=12;i++){const a=-1.15+i*.2,r=.25;pts.push([pb[0]+Math.cos(a)*r*.95,pb[1]+.03+Math.sin(a)*r*.62])}
  pett=`M${X(pb[0])},${Y(pb[1]-.02)} `+pts.map((p,i)=>i?` Q${X(p[0]-.006)},${Y(p[1]-.012)} ${X(p[0])},${Y(p[1])}`:`L${X(p[0])},${Y(p[1])}`).join('')+` L${X(pb[0])},${Y(pb[1]+.05)}Z`;pts.forEach(p=>prr+=`<path d="M${X(pb[0]+.005)},${Y(pb[1]+.015)} L${X(p[0]-.01)},${Y(p[1]-.004)}"/>`)}
 else if(sp.pett){const[pb,pt]=sp.pett;pett=cr([pb,[pb[0]+(pt[0]-pb[0])*.35,pb[1]-.025],[pt[0]-.03,pt[1]-.014],pt,[pt[0]-.06,pt[1]+.01],[pb[0]+.035,pb[1]+.022]].map(P),true);for(let i=0;i<8;i++){const t=i/7;prr+=`<path d="M${X(pb[0]+.006)},${Y(pb[1]-.012+t*.025)} Q${X((pb[0]+pt[0])/2)},${Y((pb[1]+pt[1])/2-.012+t*.02)} ${X(pt[0]-.015-t*(pt[0]-pb[0])*.35)},${Y(pt[1]-.005+t*.012)}"/>`}}
 let ventr='';if(sp.ventr&&sp.ventrFilo){const[vb,vt]=sp.ventr;ventr=`M${X(vb[0])},${Y(vb[1])} Q${X((vb[0]+vt[0])/2)},${Y(vt[1]-.02)} ${X(vt[0])},${Y(vt[1])} Q${X((vb[0]+vt[0])/2)},${Y(vt[1]-.035)} ${X(vb[0]+.015)},${Y(vb[1])}Z`}
 else if(sp.ventr){const[vb,vt]=sp.ventr;ventr=`M${X(vb[0])},${Y(vb[1])} Q${X(vt[0]-.04)},${Y(vt[1]-.03)} ${X(vt[0])},${Y(vt[1])} Q${X(vt[0]+.01)},${Y(vt[1]-.05)} ${X(vb[0]+.06)},${Y(vb[1]+.005)}Z`}
 const[ex,ey,er]=sp.eye,ER=er*SL;
 const O=OCCHI[id]||{i:'#d6c48a',i2:'#9a8a52',p:.6},pr=O.p*ER;
 let eye=`<radialGradient id="${k}ir" cx=".45" cy=".45" r=".6"><stop offset="0" stop-color="${O.i}"/><stop offset="1" stop-color="${O.i2||O.i}"/></radialGradient><clipPath id="${k}ic"><circle cx="${X(ex)}" cy="${Y(ey)}" r="${fx(ER)}"/></clipPath>
 <circle cx="${X(ex)}" cy="${Y(ey)}" r="${fx(ER*1.25)}" fill="${cd}" opacity=".3"/><circle cx="${X(ex)}" cy="${Y(ey)}" r="${fx(ER)}" fill="url(#${k}ir)"/><g clip-path="url(#${k}ic)">`;
 if(O.sup)eye+=`<ellipse cx="${X(ex)}" cy="${Y(ey-er*.85)}" rx="${fx(ER*1.1)}" ry="${fx(ER*.55)}" fill="#2e3438" opacity=".7"/>`;
 if(O.rad)for(let i=0;i<14;i++){const a=i/14*Math.PI*2;eye+=`<line x1="${fx(+X(ex)+Math.cos(a)*pr*1.05)}" y1="${fx(+Y(ey)+Math.sin(a)*pr*1.05)}" x2="${fx(+X(ex)+Math.cos(a)*ER*.95)}" y2="${fx(+Y(ey)+Math.sin(a)*ER*.95)}" stroke="${O.i2}" stroke-width="${fx(Math.max(.35,ER*.07))}" opacity=".8"/>`}
 eye+=`</g>${O.anello?`<circle cx="${X(ex)}" cy="${Y(ey)}" r="${fx(ER*.97)}" fill="none" stroke="${O.anello}" stroke-width="${fx(Math.max(.5,ER*.12))}"/>`:''}<circle cx="${X(ex)}" cy="${Y(ey)}" r="${fx(ER)}" fill="none" stroke="#2a2418" stroke-width=".7"/>
 <circle cx="${fx(+X(ex)+ER*.06)}" cy="${fx(+Y(ey)+ER*.03)}" r="${fx(pr)}" fill="#070707"/><ellipse cx="${fx(+X(ex)+ER*.3)}" cy="${fx(+Y(ey)-ER*.35)}" rx="${fx(ER*.2)}" ry="${fx(ER*.14)}" fill="#fff"/><circle cx="${fx(+X(ex)-ER*.25)}" cy="${fx(+Y(ey)+ER*.3)}" r="${fx(ER*.07)}" fill="#fff" opacity=".6"/>`;
 if(O.pal)eye+=`<path d="M${fx(+X(ex)-ER*1.35)},${Y(ey)} Q${fx(+X(ex)-ER*1.1)},${fx(+Y(ey)-ER*1.3)} ${fx(+X(ex)-ER*.35)},${fx(+Y(ey)-ER*1.15)} Q${fx(+X(ex)-ER*.6)},${Y(ey)} ${fx(+X(ex)-ER*.35)},${fx(+Y(ey)+ER*1.15)} Q${fx(+X(ex)-ER*1.1)},${fx(+Y(ey)+ER*1.3)} ${fx(+X(ex)-ER*1.35)},${Y(ey)}Z M${fx(+X(ex)+ER*1.35)},${Y(ey)} Q${fx(+X(ex)+ER*1.1)},${fx(+Y(ey)-ER*1.3)} ${fx(+X(ex)+ER*.4)},${fx(+Y(ey)-ER*1.15)} Q${fx(+X(ex)+ER*.65)},${Y(ey)} ${fx(+X(ex)+ER*.4)},${fx(+Y(ey)+ER*1.15)} Q${fx(+X(ex)+ER*1.1)},${fx(+Y(ey)+ER*1.3)} ${fx(+X(ex)+ER*1.35)},${Y(ey)}Z" fill="#dfeaf0" opacity=".45" stroke="#9fb3bd" stroke-width=".3"/>`;
 const nar=sp.op?`<ellipse cx="${X(ex-er-.025)}" cy="${Y(ey-er*.2)}" rx="${fx(.004*SL)}" ry="${fx(.0026*SL)}" fill="#222"/><ellipse cx="${X(ex-er-.012)}" cy="${Y(ey-er*.4)}" rx="${fx(.0035*SL)}" ry="${fx(.0022*SL)}" fill="#222"/>`:'';
 const bc=sp.bocca,s0=sp.top[0];let mo='';
 if(bc.t==='spessa')mo=`<path d="M${X(s0[0]+.002)},${Y(s0[1]-.006)} Q${X(bc.e[0]*.45)},${Y(bc.e[1]-.018)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1.2" fill="none"/><path d="M${X(s0[0]+.003)},${Y(s0[1]+.006)} Q${X(bc.e[0]*.5)},${Y(bc.e[1]+.014)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1" fill="none"/>`;
 else if(bc.t==='canini')mo=`<path d="M${X(s0[0])},${Y(s0[1])} Q${X(bc.e[0]*.5)},${Y(bc.e[1]+.012)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1.1" fill="none"/><path d="M${X(.015)},${Y(s0[1]-.002)} l${fx(.002*SL)},${fx(.014*SL)} l${fx(.004*SL)},${fx(-.012*SL)}Z" fill="#fff" stroke="#555" stroke-width=".3"/>`;
 else if(bc.t==='giu')mo=`<path d="M${X(s0[0]+.004)},${Y(s0[1]+.008)} Q${X(bc.e[0]*.6)},${Y(bc.e[1]-.005)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1" fill="none"/>`;
 else if(bc.t==='cernia')mo=`<path d="M${X(-.01)},${Y(.042)} Q${X(.06)},${Y(.07)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1.3" fill="none"/><path d="M${X(.0)},${Y(.03)} Q${X(.07)},${Y(.035)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width=".9" fill="none"/>`;
 else if(bc.t==='murena')mo=`<path d="M${X(s0[0])},${Y(s0[1])} L${X(bc.e[0])},${Y(bc.e[1])}" stroke="#222" stroke-width="1" fill="none"/>`;
 else if(bc.t==='becco'||bc.t==='spada')mo='';
 else if(bc.t==='pappagallo')mo=`<path d="M${X(-.006)},${Y(s0[1]-.012)} Q${X(.02)},${Y(s0[1]-.02)} ${X(.045)},${Y(s0[1]+.005)} Q${X(.02)},${Y(s0[1]+.03)} ${X(-.004)},${Y(s0[1]+.016)}Z" fill="#e9e2cf" stroke="#555" stroke-width=".6"/><path d="M${X(-.004)},${Y(s0[1]+.002)} L${X(.04)},${Y(s0[1]+.004)}" stroke="#555" stroke-width=".6"/>`;
 else if(bc.t==='lucertola'){mo=`<path d="M${X(0)},${Y(s0[1]+.004)} L${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1.1"/>`;for(let i=1;i<9;i++)mo+=`<path d="M${X(i*bc.e[0]/9)},${Y(s0[1]+.004+(bc.e[1]-s0[1])*i/9)} l${fx(.002*SL)},${fx(.01*SL)}" stroke="#fff" stroke-width=".8"/>`}
 else mo=`<path d="M${X(s0[0])},${Y(s0[1]+.002)} Q${X(bc.e[0]*.55)},${Y(bc.e[1]+.01)} ${X(bc.e[0])},${Y(bc.e[1])}" stroke="#333" stroke-width="1" fill="none"/>`;
 const op=sp.op?`<path d="M${X(sp.op-.012)},${Y(yt(sp.op)+.022)} Q${X(sp.op+.035)},${Y((yt(sp.op)+yb(sp.op))/2)} ${X(sp.op-.006)},${Y(yb(sp.op)-.018)}" stroke="#25313a" stroke-width="1.1" fill="none"/><path d="M${X(sp.op-.004)},${Y(yt(sp.op)+.03)} Q${X(sp.op+.04)},${Y((yt(sp.op)+yb(sp.op))/2)} ${X(sp.op)},${Y(yb(sp.op)-.026)}" stroke="#fff" stroke-width=".7" fill="none" opacity=".5"/><path d="M${X(sp.op-.06)},${Y(yt(sp.op-.06)*.4)} Q${X(sp.op-.04)},${Y(.02)} ${X(sp.op-.075)},${Y(yb(sp.op-.07)*.8)}" stroke="#25313a" stroke-width=".55" fill="none" opacity=".6"/>`:'';
 const lat=sp.sq||sp.liv.lineaLat?`<path d="M${X(sp.op+.02)},${Y(yt(sp.op+.02)*.55)} Q${X(.55)},${Y(yt(.5)*.72)} ${X(1)},${Y(yt(1)*.15)}" stroke="#2c3a42" stroke-width=".7" fill="none" opacity=".5" stroke-dasharray="2.4 1"/>`:'';
 const liv=livrea(sp,f,X,Y,SL,yt,yb,W,H);
 let extra='';if(sp.pinnule){const n=sp.pinnule.n;for(let i=0;i<n;i++){const u=.72+i*(.26/n);extra+=`<path d="M${X(u)},${Y(yt(u)+.004)} q${fx(.004*SL)},${fx(-.02*SL)} ${fx(.014*SL)},${fx(-.024*SL)} q${fx(-.002*SL)},${fx(.012*SL)} ${fx(.004*SL)},${fx(.024*SL)}Z M${X(u)},${Y(yb(u)-.004)} q${fx(.004*SL)},${fx(.02*SL)} ${fx(.014*SL)},${fx(.024*SL)} q${fx(-.002*SL)},${fx(-.012*SL)} ${fx(.004*SL)},${fx(-.024*SL)}Z" fill="${sp.pinnule.c||cp}" stroke="#2c3a42" stroke-width=".35"/>`}}
 if(sp.liv.barbigli)extra+=`<path d="M${X(.02)},${Y(.085)} q${fx(.03*SL)},${fx(.04*SL)} ${fx(-.005*SL)},${fx(.09*SL)} M${X(.035)},${Y(.09)} q${fx(.03*SL)},${fx(.04*SL)} ${fx(.005*SL)},${fx(.09*SL)}" stroke="#e2d29e" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
 if(sp.liv.spineTesta)for(let i=0;i<5;i++){const u=.06+i*.04;extra+=`<path d="M${X(u)},${Y(yt(u)+.004)} l${fx(.004*SL)},${fx(-.03*SL)} l${fx(.006*SL)},${fx(.03*SL)}" fill="${cd}" stroke="#4a1d18" stroke-width=".5"/>`}
 if(sp.liv.lembi)extra+=`<path d="M${X(ex)},${Y(ey-er)} q${fx(.004*SL)},${fx(-.03*SL)} ${fx(.012*SL)},${fx(-.02*SL)}" stroke="#7a2a22" stroke-width="1.6" fill="none"/><path d="M${X(.03)},${Y(.07)} q${fx(-.01*SL)},${fx(.02*SL)} 0,${fx(.03*SL)}" stroke="#7a2a22" stroke-width="1.4" fill="none"/>`;
 if(sp.adiposa)extra+=`<path d="M${X(sp.adiposa-.03)},${Y(yt(sp.adiposa-.03)+.004)} Q${X(sp.adiposa)},${Y(yt(sp.adiposa)-.035)} ${X(sp.adiposa+.03)},${Y(yt(sp.adiposa+.03)+.004)}Z" fill="${cp}" stroke="#2c3a42" stroke-width=".5"/>`;
 if(sp.liv.carena)extra+=`<path d="M${X(.93)},${Y(0)} Q${X(.965)},${Y(-.006)} ${X(.995)},${Y(0)} Q${X(.965)},${Y(.006)} ${X(.93)},${Y(0)}Z" fill="#2a3550" stroke="#121c36" stroke-width=".4"/>`;
 if(sp.liv.spinePreop)for(let i=0;i<4;i++){const v=-.02+i*.035;extra+=`<path d="M${X(sp.op-.065)},${Y(v)} l${fx(-.012*SL)},${fx(.006*SL)}" stroke="#4a1d18" stroke-width="1.2" stroke-linecap="round"/>`}
 if(sp.liv.lembi)for(let i=0;i<3;i++){const u=.03+i*.05;extra+=`<path d="M${X(u)},${Y(yb(u)-.003)} q${fx(-.008*SL)},${fx(.015*SL)} ${fx(.002*SL)},${fx(.028*SL)}" stroke="#8a3328" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}
 if(sp.liv.lembi)extra+=`<path d="M${X(sp.eye[0])},${Y(sp.eye[1]-sp.eye[2])} q${fx(.002*SL)},${fx(-.04*SL)} ${fx(.02*SL)},${fx(-.045*SL)} q${fx(-.008*SL)},${fx(.015*SL)} ${fx(-.006*SL)},${fx(.04*SL)}" fill="#a33f35" stroke="#5a1f18" stroke-width=".5"/>`;
 if(sp.liv.occhioGiallo)extra+='';
 if(sp.liv.spinaOpercolo)extra+=`<path d="M${X(sp.op)},${Y(-.03)} l${fx(.05*SL)},${fx(.006*SL)}" stroke="#222" stroke-width="1.3"/>`;
 const hi=`<path d="M${X(.12)},${Y(yb(.3)*.55)} Q${X(.5)},${Y(yb(.5)*.75)} ${X(.95)},${Y(yb(.95)*.3)}" stroke="#fff" stroke-width="${.02*SL}" opacity=".22" fill="none"/>`;
 const sq=sp.sq;return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cd}"/><stop offset=".45" stop-color="${cf}"/><stop offset=".82" stop-color="${cv}"/><stop offset="1" stop-color="${cf}"/></linearGradient>
 <linearGradient id="${k}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${cp}" stop-opacity=".95"/><stop offset="1" stop-color="${cp}" stop-opacity=".6"/></linearGradient>
 <pattern id="${k}s" width="${sq||4}" height="${(sq||4)*.8}" patternUnits="userSpaceOnUse"><path d="M0,${(sq||4)*.8} Q${(sq||4)/2},0 ${sq||4},${(sq||4)*.8}" fill="none" stroke="#25313a" stroke-width=".4" opacity="${sq?.42:0}"/><path d="M0,${(sq||4)*.8} Q${(sq||4)/2},${(sq||4)*.25} ${sq||4},${(sq||4)*.8}" fill="none" stroke="#fff" stroke-width=".35" opacity="${sq?.4:0}"/></pattern>
 <radialGradient id="${k}h" cx=".4" cy=".35" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <clipPath id="${k}c"><path d="${body}"/></clipPath><clipPath id="${k}q"><rect x="${X(sp.op+.02)}" y="0" width="${W}" height="${H}"/></clipPath><filter id="${k}b"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <ellipse cx="${X(.55)}" cy="${Y(yb(.45)+.06)}" rx="${fx(.5*SL)}" ry="3.5" fill="#000" opacity=".14" filter="url(#${k}b)"/>
 <g stroke="#2c3a42" stroke-width=".55">${fins}${coda?`<path d="${coda}" fill="url(#${k}f)"/>`:''}</g><g stroke="#2c3a42" fill="none" opacity=".8">${rays}</g><g stroke="#2c3a42" stroke-width=".45" fill="none" opacity=".6">${craggi}</g>${bordo}
 <path d="${body}" fill="url(#${k}g)"/><g clip-path="url(#${k}c)">${liv}<g clip-path="url(#${k}q)"><rect width="${W}" height="${H}" fill="url(#${k}s)"/></g><path d="${body}" fill="url(#${k}h)"/>${hi}</g>
 <path d="${body}" fill="none" stroke="#25313a" stroke-width="1"/>${lat}${op}
 ${ventr?`<path d="${ventr}" fill="${sp.liv.ventraliGialle||cp}" stroke="#2c3a42" stroke-width=".55"/>`:''}${pett?`<path d="${pett}" fill="url(#${k}f)" stroke="#2c3a42" stroke-width=".55"/><g stroke="#2c3a42" stroke-width=".35" fill="none" opacity=".6">${prr}</g>`:''}${extra}${eye}${nar}${mo}</svg>`}

/* ========== cefalopodi e pesce ascia ========== */
function speciale(id,met){const f=PS.find(x=>x.id===id),[a,b,c,d]=f.col,W=300,H=150,k='sp'+met+id,det=met===1;
 const grad=`<linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
 const sh=det?`<filter id="${k}b"><feGaussianBlur stdDeviation="3"/></filter>`:'';const ombra=(cx,cy,rx)=>det?`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="3.5" fill="#000" opacity=".14" filter="url(#${k}b)"/>`:'';
 const st=det?'#3a2a20':'#2c3a42';
 const braccio=(x0,y0,pts,w0,col,ventose)=>{/* braccio affusolato lungo una spezzata */const all=[[x0,y0],...pts];let L=[],R=[];for(let i=0;i<all.length;i++){const p=all[i],q=all[Math.min(i+1,all.length-1)],o=all[Math.max(i-1,0)],dx=q[0]-o[0],dy=q[1]-o[1],n=Math.hypot(dx,dy)||1,w=w0*(1-i/(all.length-1))+.4;L.push([p[0]-dy/n*w,p[1]+dx/n*w]);R.push([p[0]+dy/n*w,p[1]-dx/n*w])}
  let s=`<path d="${cr([...L,...R.reverse()],true)}" fill="${col}" stroke="${st}" stroke-width=".5"/>`;if(ventose&&det){for(let i=1;i<all.length-1;i++){const p=all[i];s+=`<circle cx="${fx(p[0]+(R[R.length-1-i][0]-p[0])*.55)}" cy="${fx(p[1]+(R[R.length-1-i][1]-p[1])*.55)}" r="${fx(Math.max(.6,w0*(1-i/(all.length-1))*.45))}" fill="#f2d8c4" stroke="${st}" stroke-width=".25"/>`}}return s};
 if(id==='polpo'){const mant=cr([[60,62],[66,38],[88,24],[116,24],[136,38],[142,58],[136,74],[118,82],[96,82],[74,78]],true);let arms='';
  const A=[[[150,78],[178,74],[204,84],[226,80],[246,86]],[[146,84],[170,96],[192,104],[214,100],[232,110]],[[140,88],[156,106],[170,122],[190,126],[206,136]],[[130,90],[138,110],[142,128],[156,140],[170,142]],[[118,90],[116,110],[104,126],[94,136],[82,138]],[[108,88],[94,100],[78,108],[60,108],[46,116]],[[100,86],[82,90],[62,88],[44,92],[30,88]],[[124,86],[148,94],[174,110],[198,118],[222,128]]];
  A.forEach((p,i)=>{arms+=braccio(p[0][0]-6,p[0][1]-4,p,6.5-i*.2,i%2?b:d,true)});
  const testa=cr([[118,70],[134,58],[152,62],[160,76],[150,90],[128,92],[114,84]],true);
  const verr=det?Array.from({length:22},(_,i)=>`<circle cx="${70+((i*37)%70)}" cy="${34+((i*23)%42)}" r="${1+(i%3)*.5}" fill="${a}" opacity=".5"/>`).join(''):'';
  return `<svg viewBox="0 0 ${W} ${H}"><defs>${grad}${sh}</defs>${ombra(150,146,110)}${arms}<path d="${mant}" fill="url(#${k}g)" stroke="${st}" stroke-width=".8"/>${verr}<path d="${testa}" fill="${b}" stroke="${st}" stroke-width=".8"/>
  <ellipse cx="142" cy="66" rx="7" ry="6" fill="#e8d6a0" stroke="${st}" stroke-width=".6"/><rect x="137" y="64.5" width="10" height="3" rx="1.5" fill="#111"/>${det?`<path d="M118,80 q-8,6 -14,4" stroke="${st}" stroke-width="1.4" fill="none"/><ellipse cx="92" cy="40" rx="18" ry="8" fill="#fff" opacity=".18"/>`:''}</svg>`}
 if(id==='totano'||id==='calamaro'){const tot=id==='totano';const mant=tot?cr([[30,60],[60,50],[110,46],[160,46],[190,50],[200,56],[200,74],[190,80],[160,84],[110,84],[60,80]],true):cr([[22,64],[60,54],[110,50],[160,50],[190,53],[200,58],[200,72],[190,77],[160,80],[110,80],[60,76]],true);
  const pinna=tot?cr([[28,65],[46,40],[70,52],[70,78],[46,90]],true):cr([[20,65],[56,44],[110,50],[112,80],[56,86]],true);
  const testa=cr([[198,56],[214,52],[226,58],[230,66],[226,74],[214,80],[198,76]],true);let arms='';
  for(let i=0;i<8;i++){const y=58+i*2.6;arms+=braccio(226,y,[[244,y+(i-4)*1.2],[262,y+(i-4)*2.4],[276,y+(i-4)*3.6]],2.6,i%2?d:b,true)}
  arms+=braccio(226,62,[[250,52],[272,44],[288,40],[296,42]],1.2,d,false)+braccio(226,70,[[250,80],[272,88],[288,92],[296,90]],1.2,d,false);
  const crom=det?Array.from({length:60},(_,i)=>`<circle cx="${40+((i*53)%160)}" cy="${52+((i*31)%30)}" r="${.8+(i%4)*.4}" fill="${a}" opacity=".55"/>`).join(''):Array.from({length:22},(_,i)=>`<circle cx="${50+i*7}" cy="${58+((i*7)%14)}" r="1.4" fill="${a}" opacity=".6"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}"><defs>${grad}${sh}<clipPath id="${k}c"><path d="${mant}"/></clipPath></defs>${ombra(150,104,120)}<path d="${pinna}" fill="${a}" fill-opacity="${tot?.9:.75}" stroke="${st}" stroke-width=".6"/>${arms}
  <path d="${mant}" fill="url(#${k}g)" stroke="${st}" stroke-width=".8"/><g clip-path="url(#${k}c)">${crom}${det?`<rect x="0" y="50" width="300" height="8" fill="#fff" opacity=".2"/>`:''}</g><path d="${testa}" fill="${b}" stroke="${st}" stroke-width=".7"/>
  <circle cx="214" cy="64" r="7" fill="#e8d6a0" stroke="${st}" stroke-width=".6"/><circle cx="215" cy="64" r="4.2" fill="#0c0c0c"/><circle cx="216.5" cy="62" r="1.3" fill="#fff"/></svg>`}
 if(id==='seppia'){/* vista dall'alto: mantello ovale con pinna a frangia, testa con occhi ai lati, braccia a cono */
  const man=cr([[30,75],[38,52],[62,38],[100,33],[140,33],[172,38],[192,50],[198,75],[192,100],[172,112],[140,117],[100,117],[62,112],[38,98]],true);
  const fr=cr([[22,75],[30,46],[60,28],[100,23],[140,23],[176,28],[198,42],[204,75],[198,108],[176,122],[140,127],[100,127],[60,122],[30,104]],true);
  const testa=cr([[192,58],[204,50],[220,54],[228,64],[230,75],[228,86],[220,96],[204,100],[192,92]],true);
  let br='';const B=[[-14,-4],[-9,-2],[-4,-1],[0,0],[4,1],[9,2],[14,4],[0,0]];for(let i=0;i<8;i++){const y=75+B[i][0]*.8;br+=braccio(226,y,[[240,y+B[i][0]*.35],[252,y+B[i][0]*.6],[262,75+B[i][0]*.7]],2.6,i%2?b:a,true)}
  br+=braccio(226,72,[[246,68],[262,66],[276,62],[284,64]],1.1,d,false)+braccio(226,78,[[246,82],[262,84],[276,88],[284,86]],1.1,d,false);
  let zeb='';for(let i=0;i<13;i++){const x=48+i*11;zeb+=`<path d="M${x},${42+(i%3)*2} q${-4+(i%2)*3},12 ${2},${16} q${-5},10 ${1},${17} q${5},9 ${-1},${17} q${-4},8 ${2},${12}" stroke="${d}" stroke-width="${det?3:2.6}" fill="none" stroke-linecap="round" opacity=".85"/>`}
  const sp=det?Array.from({length:26},(_,i)=>`<ellipse cx="${55+((i*41)%135)}" cy="${45+((i*29)%62)}" rx="${1.2+(i%3)*.5}" ry="${.9+(i%2)*.4}" fill="#f4ead8" opacity=".7"/>`).join(''):'';
  return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>${sh}<clipPath id="${k}c"><path d="${man}"/></clipPath></defs>${ombra(140,140,115)}
  <path d="${fr}" fill="${c}" fill-opacity=".85" stroke="${st}" stroke-width=".6"/>${det?Array.from({length:44},(_,i)=>{const t=i/44*Math.PI*2;return `<line x1="${fx(113+Math.cos(t)*86)}" y1="${fx(75+Math.sin(t)*44)}" x2="${fx(113+Math.cos(t)*95)}" y2="${fx(75+Math.sin(t)*51)}" stroke="${st}" stroke-width=".3" opacity=".5"/>`}).join(''):''}
  <path d="${man}" fill="none" stroke="#f6efe2" stroke-width="2.4" opacity=".9"/>${br}<path d="${man}" fill="url(#${k}g)" stroke="${st}" stroke-width=".8"/><g clip-path="url(#${k}c)">${zeb}${sp}${det?`<ellipse cx="110" cy="60" rx="70" ry="10" fill="#fff" opacity=".12"/>`:''}</g>
  <path d="${testa}" fill="${b}" stroke="${st}" stroke-width=".7"/>
  <ellipse cx="212" cy="55" rx="7" ry="5" fill="#e8d6a0" stroke="${st}" stroke-width=".6"/><path d="M207,56 q2.5,-3 5,0 q2.5,-3 5,0 q-5,3 -10,0Z" fill="#111"/>
  <ellipse cx="212" cy="95" rx="7" ry="5" fill="#e8d6a0" stroke="${st}" stroke-width=".6"/><path d="M207,94 q2.5,3 5,0 q2.5,3 5,0 q-5,-3 -10,0Z" fill="#111"/></svg>`}
 if(id==='ascia'){const corpo=cr([[100,40],[170,34],[196,58],[204,74],[196,80],[176,112],[112,114],[96,84]],true),coda=cr([[198,68],[230,50],[222,72],[230,94]],true);
  let fot='';for(let i=0;i<10;i++)fot+=`<ellipse cx="${118+i*6.5}" cy="${110-Math.abs(i-4.5)*.8}" rx="2.2" ry="1.6" fill="#8fd3ff" stroke="#2b6c99" stroke-width=".5"/>`;for(let i=0;i<5;i++)fot+=`<ellipse cx="${106+i*4}" cy="${88+i*3}" rx="1.8" ry="1.3" fill="#8fd3ff" stroke="#2b6c99" stroke-width=".5"/>`;
  return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6b78"/><stop offset=".35" stop-color="#dfe6ec"/><stop offset="1" stop-color="#b9c6d1"/></linearGradient>${sh}</defs>${ombra(160,132,70)}
  <path d="${coda}" fill="#9aa7b2" stroke="${st}" stroke-width=".6"/><path d="M150,36 L160,22 L170,35Z" fill="#9aa7b2" stroke="${st}" stroke-width=".5"/><path d="${corpo}" fill="url(#${k}g)" stroke="${st}" stroke-width=".8"/>
  ${det?`<path d="M104,46 L172,40" stroke="#fff" stroke-width="3" opacity=".5"/><path d="M112,60 L188,62" stroke="#fff" stroke-width="1.5" opacity=".4"/>`:''}${fot}
  <ellipse cx="116" cy="48" rx="9" ry="10" fill="#e8e2c8" stroke="${st}" stroke-width=".6"/><circle cx="116" cy="45" r="6" fill="#0c0c0c"/><circle cx="118" cy="42.5" r="1.8" fill="#fff"/><path d="M98,62 L110,70" stroke="${st}" stroke-width="1"/></svg>`}
 return ''}


const prima=window.disegnaPesce;
window.disegnaPesce=f=>{try{if(SP[f.id])return m1(f.id);const x=speciale(f.id,1);if(x)return x}catch(e){}return prima?prima(f):''};
})();
