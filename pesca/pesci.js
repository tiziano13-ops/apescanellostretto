/* APescanelloStretto – schede dei pesci dello Stretto di Messina, con disegni stilizzati generati dal codice.
   Taglie minime: Reg. (CE) 1967/2006 all. III (riprese dal Reg. UE 2019/1241); pesce spada e tonno rosso: regole ICCAT.
   Nomi locali verificati da chi pesca nello Stretto (scheda di Tiziano, dicembre 2026). */
(function(){
const TEC={apnea:'Pesca in apnea',bolentino:'Bolentino',traina:'Traina costiera',spinning:'Spinning da riva',surf:'Surfcasting',scogli:'Pesca dagli scogli',totanara:'Totanara ed eging'};
const P=[
{id:'sarago',n:'Sarago maggiore',loc:'',sci:'Diplodus sargus',forma:'sparide',col:['#6f7d86','#c9d1d6','#eef2f4','#7c8790'],coda:'forcuta',
 pat:[{t:'bandeV',n:9,c:'#3d4850',w:.035,alt:.5,x0:.22,x1:.82},{t:'macchia',x:.93,y:-.1,r:.2,c:'#141a1e'}],
 tratti:['8–9 bande verticali sottili, scure e chiare alternate','macchia nera ad anello sul peduncolo della coda','muso corto, denti a scalpello'],
 hab:'scogliere e massi, anche in pochi metri d\'acqua con la schiuma',prof:'1–50 m',stag:'tutto l\'anno; meglio autunno e inverno',mesi:[10,11,12,1,2,3,4],tec:['apnea','scogli','surf','bolentino'],taglia:'23 cm',simile:['pizzuto','fasciato'],
 note:'Si avvicina a riva con il mare mosso: la schiuma sugli scogli è il suo momento.'},
{id:'pizzuto',n:'Sarago pizzuto',loc:'',sci:'Diplodus puntazzo',forma:'sparide',muso:'appuntito',col:['#6d7a82','#c3ccd1','#eef2f4','#7c8790'],coda:'forcuta',
 pat:[{t:'bandeV',n:6,c:'#3a454c',w:.06,x0:.2,x1:.8},{t:'macchia',x:.93,y:-.1,r:.2,c:'#141a1e'}],
 tratti:['muso a punta, allungato','6–7 bande scure larghe','macchia nera sul peduncolo'],
 hab:'scogli e praterie di posidonia',prof:'2–60 m',stag:'tutto l\'anno',mesi:[9,10,11,12,1,2],tec:['apnea','scogli','bolentino'],taglia:'18 cm',simile:['sarago'],note:''},
{id:'fasciato',n:'Sarago fasciato',loc:'',sci:'Diplodus vulgaris',forma:'sparide',col:['#7b7f72','#cfd1c6','#f1f2ec','#8a8c80'],coda:'forcuta',
 pat:[{t:'bandaV',x:.22,w:.07,c:'#15191b'},{t:'bandaV',x:.9,w:.08,c:'#15191b'},{t:'righeH',n:7,c:'#8d9086',w:.8}],
 tratti:['due fasce nere larghe: una dietro la testa, una sul peduncolo','sottili righe longitudinali dorate'],
 hab:'scogli e grotte',prof:'1–60 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['apnea','scogli','bolentino'],taglia:'18 cm',simile:['sarago','occhiata'],note:''},
{id:'sparaglione',n:'Sarago sparaglione',loc:'sparagghiuni',sci:'Diplodus annularis',forma:'sparide',piccolo:true,col:['#9a9668','#dcd8b0','#f4f2e0','#e2c34a'],coda:'forcuta',
 pat:[{t:'anello',x:.92,c:'#15191b'}],
 tratti:['piccolo, riflessi giallastri','anello nero completo sul peduncolo','pinne ventrali gialle'],
 hab:'posidonia e fondali misti vicino a riva',prof:'1–30 m',stag:'estate',mesi:[5,6,7,8,9],tec:['scogli','bolentino'],taglia:'12 cm',simile:['sarago'],note:''},
{id:'orata',n:'Orata',loc:'',sci:'Sparus aurata',forma:'sparide',col:['#5f6f7a','#c6cfd4','#f0f3f5','#7d8b93'],coda:'forcuta',
 pat:[{t:'fronte',c:'#e3b23c'},{t:'macchia',x:.2,y:-.3,r:.13,c:'#2a2f33'},{t:'righeH',n:6,c:'#9aa6ad',w:.6}],
 tratti:['fascia dorata tra gli occhi','macchia scura all\'inizio dell\'opercolo','profilo della testa molto curvo'],
 hab:'fondali sabbiosi e misti, foci, porti',prof:'1–30 m',stag:'autunno (va al largo a riprodursi in inverno)',mesi:[9,10,11,12],tec:['surf','spinning','bolentino'],taglia:'20 cm',simile:['sarago'],
 note:'Con il mare in scaduta dopo una mareggiata si avvicina alle spiagge.'},
{id:'dentice',n:'Dentice',loc:'',sci:'Dentex dentex',forma:'sparide',lungo:true,col:['#8c7a7e','#cdbfc0','#f1ecec','#9d8a8f'],coda:'forcuta',
 pat:[{t:'puntini',n:26,c:'#4f7fb5',r:1.1,zona:'dorso'}],
 tratti:['corpo grigio-rosato, puntini azzurri sul dorso (nei giovani)','grossi denti canini','testa robusta, occhio piccolo'],
 hab:'scogliere profonde, secche, cadute di roccia',prof:'15–150 m',stag:'primavera ed estate',mesi:[4,5,6,7,8,9],tec:['traina','bolentino','apnea'],taglia:'nessuna taglia minima UE',simile:['pagro'],
 note:'Predatore: nello Stretto si insidia a traina con il vivo sulle secche.'},
{id:'pagro',n:'Pagro',loc:'pauro',sci:'Pagrus pagrus',forma:'sparide',col:['#c76a63','#e8b2aa','#f7e6e2','#d17d74'],coda:'forcuta',
 pat:[{t:'puntini',n:30,c:'#6aa2d8',r:.9,zona:'tutto'},{t:'puntecoda',c:'#f4efe9'}],
 tratti:['rosa-rosso con puntini azzurri','estremità della coda bianche','profilo della testa ripido'],
 hab:'fondali rocciosi e misti',prof:'20–150 m',stag:'tutto l\'anno',mesi:[3,4,5,6,9,10,11],tec:['bolentino','traina'],taglia:'18 cm',simile:['fragolino','dentice'],note:''},
{id:'fragolino',n:'Pagello fragolino',loc:'luvaro',sci:'Pagellus erythrinus',forma:'sparide',lungo:true,col:['#d27c79','#eebcb7','#f8e9e6','#d88c88'],coda:'forcuta',
 pat:[{t:'puntini',n:22,c:'#7db0e0',r:.8,zona:'dorso'}],
 tratti:['rosa con puntini azzurri sul dorso','muso appuntito, occhio grande','coda senza punte bianche'],
 hab:'fondali sabbiosi e fangosi vicino agli scogli',prof:'20–200 m',stag:'primavera ed estate',mesi:[4,5,6,7,8],tec:['bolentino'],taglia:'15 cm',simile:['pagro'],note:''},
{id:'occhiata',n:'Occhiata',loc:'beata',sci:'Oblada melanura',forma:'sparide',lungo:true,occhio:1.5,col:['#76828a','#c7cfd4','#eef2f4','#7f8a92'],coda:'forcuta',
 pat:[{t:'bandaV',x:.9,w:.08,c:'#111',bordo:'#fff'},{t:'righeH',n:8,c:'#9aa5ab',w:.5}],
 tratti:['occhio molto grande','macchia nera sul peduncolo bordata di bianco','nuota a mezz\'acqua in branchi'],
 hab:'a mezz\'acqua sopra gli scogli',prof:'0–30 m',stag:'tutto l\'anno, meglio con il mare mosso',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['scogli','spinning','apnea'],taglia:'nessuna taglia minima UE',simile:['fasciato'],note:''},
{id:'salpa',n:'Salpa',loc:'sappa',sci:'Sarpa salpa',forma:'sparide',lungo:true,col:['#7f8378','#c7c9bd','#eceee6','#8b8e83'],coda:'forcuta',
 pat:[{t:'righeH',n:10,c:'#d8b23a',w:1.3},{t:'macchia',x:.27,y:.05,r:.09,c:'#1d2124'}],
 tratti:['10–11 righe dorate longitudinali','macchia nera alla base della pinna pettorale','erbivora, in branchi'],
 hab:'scogli e posidonia, in branco',prof:'0–20 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['scogli'],taglia:'nessuna taglia minima UE',simile:['tanuta'],note:'Va pulita subito: le carni prendono odore.'},
{id:'mormora',n:'Mormora',loc:'aiola',sci:'Lithognathus mormyrus',forma:'sparide',lungo:true,muso:'appuntito',col:['#8a8f93','#d4d8da','#f3f4f5','#9aa0a4'],coda:'forcuta',
 pat:[{t:'bandeV',n:14,c:'#4f565b',w:.018,x0:.15,x1:.88}],
 tratti:['14–15 bande verticali sottili e scure','muso appuntito, bocca in basso','vive sulla sabbia'],
 hab:'spiagge sabbiose, sotto la risacca',prof:'0–50 m',stag:'primavera-estate e autunno',mesi:[5,6,7,8,9,10],tec:['surf'],taglia:'20 cm',simile:['sarago'],note:'Preda classica del surfcasting notturno con l\'onda formata.'},
{id:'spigola',n:'Spigola',loc:'',sci:'Dicentrarchus labrax',forma:'fusiforme',duedorsali:true,col:['#56646d','#b8c2c8','#eef1f3','#73808a'],coda:'forcuta',
 pat:[{t:'macchia',x:.22,y:-.25,r:.1,c:'#2c3338'},{t:'linea',y:-.05,c:'#47525a',w:1}],
 tratti:['due pinne dorsali separate','macchia scura sull\'opercolo','corpo argento, dorso grigio'],
 hab:'foci, porti, scogliere con corrente e schiuma',prof:'0–30 m',stag:'autunno e inverno',mesi:[10,11,12,1,2,3],tec:['spinning','surf','apnea'],taglia:'25 cm',simile:['cefalo'],
 note:'Caccia all\'alba e al tramonto, meglio con acqua un po\' velata e corrente.'},
{id:'cefalo',n:'Cefalo (muggine)',loc:'',sci:'Mugil cephalus e affini',forma:'fusiforme',duedorsali:true,testa:'piatta',col:['#5f6d74','#bcc5ca','#eef1f2','#7d898f'],coda:'forcuta',
 pat:[{t:'righeH',n:7,c:'#59666d',w:.8}],
 tratti:['testa larga e piatta, bocca piccola','righe scure longitudinali','due dorsali ben distanti'],
 hab:'porti, foci, sottocosta, anche acque torbide',prof:'0–10 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['scogli','apnea'],taglia:'nessuna taglia minima UE',simile:['spigola'],note:''},
{id:'leccia',n:'Leccia amia',loc:'',sci:'Lichia amia',forma:'fusiforme',alto:1.25,col:['#5c6a6b','#c6cdcd','#f1f3f3','#3c4446'],coda:'forcuta',
 pat:[{t:'linea',y:0,c:'#3c4446',w:1.3,onda:1}],
 tratti:['linea laterale ondulata ben visibile','coda molto forcuta, punte scure','corpo alto e schiacciato'],
 hab:'sottocosta, foci, segue i branchi di cefali',prof:'0–50 m',stag:'fine estate e autunno',mesi:[8,9,10,11],tec:['spinning','traina','apnea'],taglia:'nessuna taglia minima UE',simile:['ricciola'],note:''},
{id:'serra',n:'Pesce serra',loc:'',sci:'Pomatomus saltatrix',forma:'fusiforme',col:['#3f6f78','#b7cdd0','#eef4f4','#4f7f88'],coda:'forcuta',
 pat:[{t:'macchia',x:.28,y:.1,r:.08,c:'#1d2b30'}],
 tratti:['dorso verde-azzurro','macchia nera alla base della pettorale','denti affilati: attenzione al terminale'],
 hab:'in branchi lungo la costa, caccia in superficie',prof:'0–40 m',stag:'estate e autunno',mesi:[7,8,9,10,11],tec:['spinning','traina'],taglia:'nessuna taglia minima UE',simile:['leccia'],note:''},
{id:'ricciola',n:'Ricciola',loc:'',sci:'Seriola dumerili',forma:'fusiforme',alto:1.1,col:['#5e6a5c','#c8ccbd','#f3f2ea','#b9a24a'],coda:'forcuta',
 pat:[{t:'striscia',y:-.02,c:'#d9b84a',w:.13},{t:'obliquaOcchio',c:'#3a3f36'}],
 tratti:['fascia gialla-ambra dall\'occhio alla coda','banda scura obliqua sopra l\'occhio','pinne gialle'],
 hab:'secche e relitti, in branchi di caccia',prof:'10–300 m',stag:'estate e autunno',mesi:[7,8,9,10,11],tec:['traina','apnea','bolentino'],taglia:'nessuna taglia minima UE',simile:['leccia'],note:'Nello Stretto si pesca a traina con il vivo sulle secche e vicino alle correnti.'},
{id:'palamita',n:'Palamita',loc:'palamito',sci:'Sarda sarda',forma:'tonno',col:['#2e4a63','#b9c6d0','#eef2f5','#2e4a63'],coda:'lunata',
 pat:[{t:'oblique',n:8,c:'#20364a'}],
 tratti:['righe scure oblique sul dorso','ventre argentato senza macchie','pinnule dietro dorsale e anale'],
 hab:'acque libere, caccia acciughe e sardine',prof:'0–100 m',stag:'autunno',mesi:[9,10,11,12],tec:['traina','spinning'],taglia:'nessuna taglia minima UE',simile:['alletterato'],note:''},
{id:'alletterato',n:'Tonnetto alletterato',loc:'',sci:'Euthynnus alletteratus',forma:'tonno',col:['#2b4760','#bccad4','#eef2f5','#2b4760'],coda:'lunata',
 pat:[{t:'ondeDorso',c:'#1b2e40',x0:.45},{t:'puntini',n:4,c:'#1b2e40',r:2.2,zona:'pettorale'}],
 tratti:['righe ondulate solo nella metà posteriore del dorso','alcune macchie nere sotto la pettorale'],
 hab:'acque libere, mangianze in superficie',prof:'0–100 m',stag:'fine estate e autunno',mesi:[8,9,10,11],tec:['traina','spinning'],taglia:'nessuna taglia minima UE',simile:['palamita'],note:''},
{id:'tonno',n:'Tonno rosso',loc:'',sci:'Thunnus thynnus',forma:'tonno',grande:true,col:['#1f3550','#9fb0be','#e9edf1','#1f3550'],coda:'lunata',
 pat:[{t:'pinnule',c:'#e2c04c'}],
 tratti:['dorso blu scuro, ventre argento','pinnule gialle dietro dorsale e anale','corpo massiccio a siluro'],
 hab:'mare aperto, passa nello Stretto nelle migrazioni',prof:'0–500 m',stag:'primavera ed estate (passo)',mesi:[5,6,7],tec:['traina'],taglia:'30 kg o 115 cm (ICCAT)',simile:['alletterato'],
 note:'Pesca sportiva solo con autorizzazione e nei periodi stabiliti ogni anno: controlla le regole in vigore.'},
{id:'spada',n:'Pesce spada',loc:'pisci spata',sci:'Xiphias gladius',forma:'spada',col:['#3b3a44','#a7a6ae','#e9e8ec','#3b3a44'],coda:'lunata',
 pat:[],
 tratti:['lungo rostro appiattito a spada','grande dorsale a mezzaluna','niente pinne ventrali'],
 hab:'mare aperto; in primavera-estate risale lo Stretto',prof:'0–600 m',stag:'maggio-luglio (passo nello Stretto)',mesi:[5,6,7],tec:[],taglia:'100 cm dalla mandibola alla forca (ICCAT)',simile:[],
 note:'Pesca sportiva solo con autorizzazione e nei periodi consentiti. Simbolo dello Stretto: la caccia tradizionale con la feluca e l\'antenna avvistatore si fa ancora tra Ganzirri, Scilla e Bagnara.'},
{id:'aguglia',n:'Aguglia',loc:'augghia',sci:'Belone belone',forma:'aguglia',col:['#2f6b5c','#b9d1c8','#eef5f2','#2f6b5c'],coda:'forcuta',
 pat:[{t:'linea',y:-.2,c:'#2f6b5c',w:1.2}],
 tratti:['corpo lunghissimo e sottile','becco con dentini','lische verdi'],
 hab:'in superficie, in branchi',prof:'0–10 m',stag:'primavera e autunno',mesi:[3,4,5,9,10,11],tec:['spinning','scogli'],taglia:'nessuna taglia minima UE',simile:[],note:''},
{id:'lampuga',n:'Lampuga',loc:'capuni',sci:'Coryphaena hippurus',forma:'lampuga',col:['#2a7c76','#9cc8a0','#e9e37a','#2a6c86'],coda:'forcuta',
 pat:[{t:'puntini',n:24,c:'#1f4f6b',r:1.2,zona:'tutto'}],
 tratti:['dorsale lunga dalla testa alla coda','testa alta e squadrata (nei maschi)','colori verde, oro e blu'],
 hab:'sotto gli oggetti galleggianti, al largo',prof:'0–50 m',stag:'fine estate e autunno',mesi:[8,9,10,11],tec:['traina'],taglia:'nessuna taglia minima UE',simile:[],note:''},
{id:'sgombro',n:'Sgombro',loc:'strummu',sci:'Scomber spp.',forma:'tonno',piccolo:true,col:['#2f6372','#c4d2d6','#f1f4f5','#2f6372'],coda:'forcuta',
 pat:[{t:'ondeDorso',c:'#13323b',x0:.1}],
 tratti:['righe scure ondulate sul dorso verde-azzurro','pinnule dietro dorsale e anale'],
 hab:'acque libere, in branchi',prof:'0–200 m',stag:'primavera ed estate',mesi:[4,5,6,7,8],tec:['bolentino','spinning','traina'],taglia:'18 cm',simile:['suro'],note:''},
{id:'suro',n:'Suro (sugarello)',loc:'sauru',sci:'Trachurus spp.',forma:'fusiforme',col:['#4f6f7d','#c3ced4','#eff2f4','#4f6f7d'],coda:'forcuta',
 pat:[{t:'scudetti',c:'#596a72'},{t:'macchia',x:.24,y:-.3,r:.08,c:'#1f2a30'}],
 tratti:['linea laterale coperta di scudetti ossei','macchia nera sull\'opercolo','occhio grande'],
 hab:'in branchi a mezz\'acqua',prof:'5–200 m',stag:'tutto l\'anno',mesi:[4,5,6,7,8,9,10],tec:['bolentino','spinning'],taglia:'15 cm',simile:['sgombro'],note:''},
{id:'triglia',n:'Triglia di scoglio',loc:'trigghia',sci:'Mullus surmuletus',forma:'triglia',col:['#c55b4f','#e9aa9e','#f8e8e2','#e0b84c'],coda:'forcuta',
 pat:[{t:'righeH',n:3,c:'#e3b84a',w:1.4},{t:'barbigli'}],
 tratti:['due barbigli sotto il mento','prima dorsale con righe scure','profilo della testa ripido'],
 hab:'fondali misti e sabbia vicino agli scogli',prof:'5–100 m',stag:'estate e autunno',mesi:[6,7,8,9,10],tec:['bolentino'],taglia:'11 cm',simile:[],note:''},
{id:'scorfano',n:'Scorfano rosso',loc:'scoffunu',sci:'Scorpaena scrofa',forma:'scorfano',col:['#b5473b','#da8a75','#f1d3c6','#a33f35'],coda:'arrotondata',
 pat:[{t:'chiazze',n:9,c:'#7a2a22'}],
 tratti:['testa grossa con spine e lembi di pelle','colori rossi mimetici','spine velenose: maneggiare con cura'],
 hab:'tane e scogli, fermo sul fondo',prof:'10–200 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino','apnea'],taglia:'nessuna taglia minima UE',simile:[],note:'La puntura fa molto male: immergere in acqua calda (non bollente) e farsi vedere.'},
{id:'cernia',n:'Cernia bruna',loc:'',sci:'Epinephelus marginatus',forma:'scorfano',bocca:1.4,col:['#6b4f3a','#a88466','#d9c2a3','#5e4532'],coda:'arrotondata',
 pat:[{t:'chiazze',n:10,c:'#d8c4a5'}],
 tratti:['bruna con chiazze chiare irregolari','bocca molto grande, mandibola sporgente','coda arrotondata, bordi chiari'],
 hab:'tane nelle scogliere e nei relitti',prof:'5–200 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino','apnea'],taglia:'45 cm',simile:['scorfano'],
 note:'Cresce lentamente: lasciala crescere anche sopra la taglia minima.'},
{id:'murena',n:'Murena',loc:'murina',sci:'Muraena helena',forma:'serpente',col:['#4a3a2a','#5a4632','#6b5640','#4a3a2a'],coda:'nessuna',
 pat:[{t:'puntini',n:60,c:'#e2c26a',r:1.6,zona:'tutto'}],
 tratti:['corpo a serpente, senza pinne pettorali','bruna con macchie gialle','morso pericoloso'],
 hab:'tane negli scogli',prof:'1–80 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino'],taglia:'nessuna taglia minima UE',simile:['grongo'],note:''},
{id:'grongo',n:'Grongo',loc:'',sci:'Conger conger',forma:'serpente',pettorali:true,col:['#4d575c','#7c878c','#c9cfd2','#3e464a'],coda:'nessuna',
 pat:[{t:'linea',y:-.1,c:'#2f363a',w:1}],
 tratti:['corpo a serpente grigio','pinne pettorali presenti','bordo scuro sulle pinne'],
 hab:'tane, relitti, porti',prof:'0–500 m',stag:'tutto l\'anno, di notte',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino'],taglia:'nessuna taglia minima UE',simile:['murena'],note:''},
{id:'tanuta',n:'Tanuta',loc:'scantero',sci:'Spondyliosoma cantharus',forma:'sparide',col:['#5a6066','#a9aeb2','#dfe2e4','#4b5156'],coda:'forcuta',
 pat:[{t:'righeH',n:9,c:'#c8b062',w:.7}],
 tratti:['grigio scuro con sottili righe dorate','bocca piccola, muso corto'],
 hab:'scogli e posidonia',prof:'5–50 m',stag:'primavera ed estate',mesi:[4,5,6,7,8],tec:['bolentino','scogli'],taglia:'nessuna taglia minima UE',simile:['salpa'],note:''},
{id:'tracina',n:'Tracina drago',loc:'',sci:'Trachinus draco',forma:'fusiforme',lungo:true,col:['#8a8065','#cdc3a6','#efe9d8','#2a2a2a'],coda:'tronca',
 pat:[{t:'oblique',n:9,c:'#3f5f8f',zona:'fianco'},{t:'macchia',x:.3,y:-.85,r:.12,c:'#111'}],
 tratti:['righe oblique azzurre e gialle','prima dorsale nera con spine velenose','occhi in alto, vive sepolta nella sabbia'],
 hab:'sabbia, anche sotto riva',prof:'1–100 m',stag:'estate',mesi:[6,7,8,9],tec:['surf','bolentino'],taglia:'nessuna taglia minima UE',simile:[],note:'La puntura è dolorosissima: acqua calda (non bollente) e pronto soccorso se serve.'},
{id:'pappagallo',n:'Pesce pappagallo',loc:'',sci:'Sparisoma cretense',forma:'sparide',col:['#a82a26','#d4574a','#f0a896','#b83a30'],coda:'tronca',pat:[],
 tratti:['denti saldati a becco, come un pappagallo','femmina rosso vivo con macchia grigio scura sul fianco dietro la testa e sella gialla sul peduncolo','maschio grigio ardesia, squame grandi'],
 hab:'scogli e massi coperti di alghe',prof:'2–50 m',stag:'tutto l\'anno, più visibile d\'estate',mesi:[5,6,7,8,9,10],tec:['apnea','scogli','bolentino'],taglia:'nessuna taglia minima UE',simile:[],
 note:'Specie di acque calde, sempre più presente nello Stretto. È erbivoro: bruca le alghe sugli scogli.'},
{id:'boga',n:'Boga',loc:'opa',sci:'Boops boops',forma:'fusiforme',col:['#6f7d5e','#c9cfb6','#f1f2e8','#b9b38a'],coda:'forcuta',pat:[],
 tratti:['occhio grande, bocca piccola','3–5 sottili righe dorate lungo il fianco','piccola macchia nera alla base della pettorale'],
 hab:'in branchi a mezz\'acqua sopra scogli e posidonia',prof:'0–350 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino','scogli','spinning'],taglia:'nessuna taglia minima UE',simile:['suro'],
 note:'Ottima esca viva per dentici, ricciole e serra.'},
{id:'pettine',n:'Pesce pettine',loc:'pettini surici',sci:'Xyrichtys novacula',forma:'sparide',col:['#d0805f','#eeb196','#f8ddd0','#df9a78'],coda:'tronca',pat:[],
 tratti:['fronte quasi verticale, tagliente come una lama','corpo alto e schiacciato, rosa-arancio','sottili righe azzurre verticali sulla testa','se disturbato si tuffa nella sabbia'],
 hab:'fondali di sabbia pulita',prof:'1–80 m',stag:'fine estate e autunno',mesi:[8,9,10,11],tec:['bolentino'],taglia:'nessuna taglia minima UE',simile:[],
 note:'Pesca tradizionale a bolentino sui fondali sabbiosi a fine estate.'},
{id:'castagnola',n:'Castagnola',loc:'monacedda',sci:'Chromis chromis',forma:'sparide',col:['#2c2722','#463c33','#62564a','#352e28'],coda:'forcuta',pat:[],
 tratti:['piccola (10–15 cm), coda molto forcuta','adulti bruno scuro, squame con bordo chiaro','giovani blu elettrico'],
 hab:'in grandi branchi a mezz\'acqua sopra gli scogli',prof:'2–40 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['scogli'],taglia:'nessuna taglia minima UE',simile:[],
 note:'Il pesce che si vede di più facendo snorkeling sugli scogli dello Stretto.'},
{id:'lucertola',n:'Pesce lucertola',loc:'scalmo',sci:'Synodus saurus',forma:'fusiforme',col:['#6d6a5c','#b8b098','#ece6d6','#9a9380'],coda:'forcuta',pat:[],
 tratti:['corpo cilindrico, testa da lucertola','bocca larghissima piena di denti aghiformi','piccola pinna adiposa dietro la dorsale','sta immobile appoggiato sul fondo'],
 hab:'sabbia e fondali misti, anche sotto riva',prof:'1–400 m',stag:'tutto l\'anno',mesi:[4,5,6,7,8,9,10],tec:['bolentino','surf'],taglia:'nessuna taglia minima UE',simile:[],
 note:'Predatore da agguato: aspetta fermo e scatta sui pesciolini.'},
{id:'tombarello',n:'Tombarello',loc:'',sci:'Auxis rochei',forma:'tonno',col:['#21384d','#8fa1b0','#eef2f5','#21384d'],coda:'lunata',pat:[],
 tratti:['grande spazio vuoto tra prima e seconda dorsale','barre scure ondulate solo dietro la prima dorsale','corsaletto di squame sul petto, resto del corpo nudo'],
 hab:'acque libere, in branchi vicino alla costa',prof:'0–50 m',stag:'estate e autunno',mesi:[7,8,9,10,11],tec:['traina','spinning'],taglia:'nessuna taglia minima UE',simile:['alletterato','palamita'],note:''},
{id:'imperiale',n:'Aguglia imperiale',loc:'',sci:'Tetrapturus belone',forma:'spada',col:['#1f3657','#6f88a6','#e7ecf1','#2a4568'],coda:'lunata',pat:[],
 tratti:['rostro corto e tondo (non piatto come nel pesce spada)','prima dorsale alta davanti e poi bassa fino quasi alla coda','pinne ventrali lunghe e sottili'],
 hab:'mare aperto',prof:'0–200 m',stag:'estate',mesi:[6,7,8,9],tec:['traina'],taglia:'regole ICCAT: rilascio consigliato',simile:['spada'],
 note:'Pesce d\'altura del Mediterraneo, raro: a volte incontrato a traina tra Stretto e Tirreno.'},
{id:'carango',n:'Carango del Mediterraneo',loc:'',sci:'Caranx crysos',forma:'fusiforme',col:['#3d5b52','#a8b5a8','#e8e4c8','#7d8a7a'],coda:'forcuta',pat:[],
 tratti:['linea laterale curva davanti e dritta dietro, con scudetti ossei','macchia scura sul bordo dell\'opercolo','dorso verde oliva o blu-verde, ventre argento-dorato'],
 hab:'sottocosta, spesso vicino a strutture e porti',prof:'0–100 m',stag:'estate e autunno',mesi:[7,8,9,10,11],tec:['traina','spinning'],taglia:'nessuna taglia minima UE',simile:['suro','ricciola'],note:''},
{id:'balestra',n:'Pesce balestra',loc:'',sci:'Balistes capriscus',forma:'sparide',col:['#6b7062','#9ea38e','#cfd1bf','#7d8270'],coda:'tronca',pat:[],
 tratti:['corpo alto a losanga, pelle dura come cuoio','prima dorsale con una grossa spina che si blocca dritta (il "grilletto")','occhio alto e arretrato, bocca piccola con denti robusti'],
 hab:'scogli, relitti e strutture, anche sotto riva',prof:'0–100 m',stag:'estate e autunno',mesi:[6,7,8,9,10],tec:['bolentino','scogli','apnea'],taglia:'nessuna taglia minima UE',simile:[],note:'Rosicchia le esche: servono ami piccoli e robusti.'},
{id:'barracuda',n:'Barracuda',loc:'',sci:'Sphyraena sphyraena',forma:'fusiforme',col:['#3e4f55','#aeb9bc','#eef1f1','#6d7a7e'],coda:'forcuta',pat:[],
 tratti:['corpo lungo e cilindrico, muso appuntito','mandibola sporgente con denti a pugnale','due dorsali molto distanziate, bande scure sul dorso'],
 hab:'acque libere vicino alla costa, in branchi',prof:'0–100 m',stag:'fine estate e autunno',mesi:[8,9,10,11],tec:['traina','spinning'],taglia:'nessuna taglia minima UE',simile:['aguglia'],note:'Nello Stretto è sempre più frequente, spesso di notte vicino alle luci.'},
{id:'mennola',n:'Mennola',loc:'',sci:'Spicara maena',forma:'fusiforme',col:['#5e6f7d','#b8c3cb','#eef1f4','#8d9aa4'],coda:'forcuta',pat:[],
 tratti:['grande macchia scura rettangolare sul fianco, sopra la pettorale','bocca piccola che si allunga in avanti','in primavera i maschi hanno righe blu'],
 hab:'in branchi sopra fondali misti e posidonia',prof:'10–130 m',stag:'tutto l\'anno, meglio in inverno',mesi:[11,12,1,2,3,4],tec:['bolentino','scogli'],taglia:'nessuna taglia minima UE',simile:['boga'],note:''},
{id:'pavone',n:'Tordo pavone',loc:'',sci:'Symphodus tinca',forma:'fusiforme',col:['#5d7a4a','#c8c66a','#f1e9b8','#c06b4a'],coda:'tronca',pat:[],
 tratti:['muso appuntito con labbra carnose','maschi coloratissimi: verde-giallo con righe e punti rosso-blu','dorsale lunga e continua, coda tronca'],
 hab:'scogli e posidonia',prof:'1–50 m',stag:'tutto l\'anno',mesi:[4,5,6,7,8,9,10],tec:['scogli','apnea'],taglia:'nessuna taglia minima UE',simile:['marvizzo','donzella'],note:''},
{id:'marvizzo',n:'Tordo marvizzo',loc:'',sci:'Labrus merula',forma:'fusiforme',col:['#2e3d35','#4f6352','#6f8270','#2c4a5e'],coda:'arrotondata',pat:[],
 tratti:['corpo robusto bruno-verdastro, squame con un punto chiaro','labbra spesse, denti a canino','bordo blu sulle pinne'],
 hab:'scogli e posidonia, vicino alle tane',prof:'1–50 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,10,11,12],tec:['scogli','apnea','bolentino'],taglia:'nessuna taglia minima UE',simile:['pavone'],note:''},
{id:'donzella',n:'Donzella pavonina',loc:'',sci:'Thalassoma pavo',forma:'fusiforme',col:['#2f7f6a','#4fb08a','#9ad7b0','#2e6fa0'],coda:'lunata',pat:[],
 tratti:['verde brillante con fasce rosse e blu sulla testa','i maschi hanno una banda blu verticale dietro la pettorale','coda a mezzaluna nei maschi'],
 hab:'scogli poco profondi e soleggiati',prof:'1–30 m',stag:'estate',mesi:[5,6,7,8,9,10],tec:['scogli'],taglia:'nessuna taglia minima UE',simile:['donzellac','pavone'],note:'Specie di acque calde, sempre più comune nello Stretto.'},
{id:'donzellac',n:'Donzella',loc:'',sci:'Coris julis',forma:'fusiforme',col:['#3f6a5a','#7a8f6a','#f3eee2','#e8742a'],coda:'tronca',pat:[],
 tratti:['corpo lungo e sottile, muso appuntito','maschi: banda arancione a zig-zag sul fianco e macchia nera dietro la pettorale','femmine e giovani bruno-olivastri con ventre bianco e una linea chiara sul fianco'],
 hab:'scogli e praterie di posidonia, spesso in gruppo',prof:'1–60 m',stag:'tutto l\'anno',mesi:[4,5,6,7,8,9,10],tec:['scogli','bolentino'],taglia:'nessuna taglia minima UE',simile:['donzella','pavone'],note:'Molto comune: si avvicina subito all\'esca. Di notte si infila sotto la sabbia.'},
{id:'lecciastella',n:'Leccia stella',loc:'',sci:'Trachinotus ovatus',forma:'fusiforme',col:['#5e6b70','#c7cfd2','#f1f3f3','#8a969b'],coda:'forcuta',pat:[],
 tratti:['corpo alto e argentato, testa tonda','3–5 macchie scure lungo il fianco','dorsale e anale a falce, coda molto forcuta con punte scure'],
 hab:'in branchi sotto la risacca delle spiagge',prof:'0–50 m',stag:'estate e autunno',mesi:[7,8,9,10,11],tec:['spinning','surf','scogli'],taglia:'nessuna taglia minima UE',simile:['leccia'],note:''},
{id:'sanpietro',n:'Pesce San Pietro',loc:'',sci:'Zeus faber',forma:'sparide',col:['#7a7a68','#b7b29a','#ddd7c0','#6f6c5c'],coda:'arrotondata',pat:[],
 tratti:['corpo altissimo e schiacciato','grande macchia nera cerchiata di giallo al centro del fianco','spine dorsali lunghe con filamenti, bocca grande che si allunga'],
 hab:'fondali misti e fangosi, vicino a secche',prof:'50–400 m',stag:'inverno e primavera',mesi:[11,12,1,2,3,4],tec:['bolentino'],taglia:'nessuna taglia minima UE',simile:[],note:''},
{id:'civetta',n:'Pesce civetta',loc:'',sci:'Dactylopterus volitans',forma:'fusiforme',col:['#7a6248','#b39a78','#e3d4b8','#3f6fa8'],coda:'tronca',pat:[],
 tratti:['pettorali enormi come ali, con macchie blu','testa squadrata e corazzata con una lunga spina sulla nuca','"cammina" sul fondo con le pinne ventrali'],
 hab:'sabbia e fondali misti',prof:'1–100 m',stag:'estate e autunno',mesi:[6,7,8,9,10],tec:['bolentino'],taglia:'nessuna taglia minima UE',simile:[],note:''},
{id:'scorfanonero',n:'Scorfano nero',loc:'',sci:'Scorpaena porcus',forma:'scorfano',col:['#5a4636','#8c745c','#c9b89c','#5a4636'],coda:'arrotondata',pat:[],
 tratti:['bruno scuro chiazzato, più piccolo dello scorfano rosso','lunghi lembi di pelle sopra gli occhi, niente lembi sotto il mento','2–3 bande scure sulla coda; spine velenose'],
 hab:'scogli e posidonia poco profondi',prof:'0–40 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['scogli','bolentino','apnea'],taglia:'nessuna taglia minima UE',simile:['scorfano'],note:'La puntura fa molto male: acqua calda (non bollente) e farsi vedere.'},
{id:'sardina',n:'Sardina',loc:'',sci:'Sardina pilchardus',forma:'fusiforme',col:['#2f5d70','#b8c6cc','#eef2f3','#8a9aa2'],coda:'forcuta',pat:[],
 tratti:['dorso blu-verde e fianchi argento','fila di macchiette scure sul fianco alto','una sola dorsale a metà corpo, ventre a carena'],
 hab:'in grandi branchi in acque libere',prof:'10–100 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino'],taglia:'11 cm',simile:['boga','alaccia'],note:'Esca preziosa per dentici, ricciole e tonni.'},
{id:'alaccia',n:'Alaccia',loc:'',sci:'Sardinella aurita',forma:'fusiforme',col:['#3a6a62','#c8cfc4','#f1f2ea','#a9b0a0'],coda:'forcuta',pat:[],
 tratti:['simile alla sardina ma più grande e allungata','linea gialla-dorata lungo il fianco','macchia scura sul bordo dell\'opercolo, senza la fila di macchiette della sardina'],
 hab:'in branchi in acque libere, anche vicino costa in estate',prof:'10–150 m',stag:'estate e autunno',mesi:[6,7,8,9,10,11],tec:['bolentino','traina'],taglia:'nessuna taglia minima UE',simile:['sardina'],note:'Specie di acque calde. Ottima esca viva per i grandi predatori.'},
{id:'perchia',n:'Perchia',loc:'',sci:'Serranus cabrilla',forma:'fusiforme',col:['#8a5a44','#c99a7a','#f0dcc8','#b07a5a'],coda:'tronca',pat:[],
 tratti:['7–9 bande verticali bruno-rossastre','2–3 strisce longitudinali giallo-arancio sul fianco','bocca grande, dorsale continua'],
 hab:'scogli e posidonia',prof:'5–500 m',stag:'tutto l\'anno',mesi:[1,2,3,4,5,6,7,8,9,10,11,12],tec:['bolentino','scogli'],taglia:'nessuna taglia minima UE',simile:['cernia'],note:''},
{id:'polpo',n:'Polpo',loc:'pruppu',sci:'Octopus vulgaris',forma:'polpo',col:['#a0673f','#c88a5e','#e6c1a0','#8a5532'],pat:[],
 tratti:['8 braccia con due file di ventose','cambia colore e consistenza della pelle','vive in tane con gusci e sassi davanti'],
 hab:'scogli e fondali misti',prof:'0–100 m',stag:'tutto l\'anno; meglio autunno e inverno',mesi:[10,11,12,1,2,3,4],tec:['apnea','scogli','bolentino'],taglia:'nessuna taglia minima UE',simile:[],note:''},
{id:'totano',n:'Totano',loc:'totanu',sci:'Todarodes sagittatus',forma:'totano',col:['#b2443a','#d77566','#f0c9bd','#b2443a'],pat:[],
 tratti:['pinne corte a rombo in fondo al mantello','mantello robusto, rosso-violaceo','di notte sale verso la superficie'],
 hab:'mare aperto, sale di notte',prof:'50–800 m (di notte vicino alla superficie)',stag:'autunno e inverno',mesi:[10,11,12,1,2,3],tec:['totanara'],taglia:'nessuna taglia minima UE',simile:['calamaro'],
 note:'Nello Stretto la totanara notturna è una tradizione: le correnti portano i totani vicino alla costa.'},
{id:'calamaro',n:'Calamaro',loc:'calamaru',sci:'Loligo vulgaris',forma:'calamaro',col:['#c98a7a','#e2b6a7','#f6e3da','#b3685a'],pat:[],
 tratti:['pinne lunghe a rombo su metà del mantello','mantello slanciato e trasparente','due tentacoli lunghi'],
 hab:'sottocosta su sabbia e posidonia',prof:'0–200 m',stag:'autunno e inverno',mesi:[10,11,12,1,2],tec:['totanara'],taglia:'nessuna taglia minima UE',simile:['totano'],note:'Si pesca a eging al tramonto e di notte, anche da riva.'},
{id:'seppia',n:'Seppia',loc:'siccia',sci:'Sepia officinalis',forma:'seppia',col:['#7c6a58','#b5a08a','#e6dccf','#5f5042'],pat:[],
 tratti:['corpo largo con pinna che gira tutto intorno','disegno a zebra sul dorso','osso interno (l\'"osso di seppia")'],
 hab:'sabbia e posidonia',prof:'0–100 m',stag:'primavera (si avvicina a riva per deporre)',mesi:[2,3,4,5],tec:['totanara','bolentino'],taglia:'nessuna taglia minima UE',simile:[],note:''}
];
/* --------- disegno --------- */
let uid=0;
function rnd(seed){let s=0;for(const c of seed)s=(s*31+c.charCodeAt(0))>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const SH={"sarago":{"r":0.48,"fh":1.0,"mx":0.36,"ped":0.2,"cod":0.24},"pizzuto":{"r":0.5,"fh":0.35,"mx":0.42,"muso":0.07,"ped":0.2,"cod":0.24},"fasciato":{"r":0.45,"fh":0.95,"mx":0.36,"ped":0.2,"cod":0.24},"sparaglione":{"r":0.52,"fh":1.1,"mx":0.36,"ped":0.2,"cod":0.24,"scala":0.82},"orata":{"r":0.42,"fh":1.3,"mx":0.33,"ped":0.17,"cod":0.26},"dentice":{"r":0.36,"fh":1.35,"mx":0.3,"ped":0.17,"cod":0.26,"occ":0.85},"pagro":{"r":0.4,"fh":1.25,"mx":0.32,"ped":0.17,"cod":0.26},"fragolino":{"r":0.33,"fh":0.75,"mx":0.38,"muso":0.03,"ped":0.18,"cod":0.25},"occhiata":{"r":0.32,"fh":0.7,"mx":0.4,"ped":0.18,"cod":0.3,"occ":1.55,"forca":0.62},"salpa":{"r":0.3,"fh":0.6,"mx":0.42,"ped":0.2,"cod":0.24},"mormora":{"r":0.35,"fh":0.4,"mx":0.42,"muso":0.07,"ped":0.18,"cod":0.25,"boccaGiu":1},"tanuta":{"r":0.42,"fh":0.8,"mx":0.4,"ped":0.2,"cod":0.24},"spigola":{"r":0.24,"fh":0.45,"mx":0.42,"muso":0.03,"ped":0.3,"cod":0.22},"cefalo":{"r":0.22,"fh":0.28,"mx":0.45,"ped":0.32,"cod":0.22,"testaPiatta":1},"leccia":{"r":0.33,"fh":0.55,"mx":0.42,"ped":0.14,"cod":0.3,"forca":0.7},"serra":{"r":0.26,"fh":0.55,"mx":0.42,"ped":0.24,"cod":0.24},"ricciola":{"r":0.29,"fh":0.6,"mx":0.38,"ped":0.16,"cod":0.28,"forca":0.65},"palamita":{"r":0.22,"fh":0.55,"mx":0.4,"ped":0.1,"cod":0.28},"alletterato":{"r":0.27,"fh":0.6,"mx":0.38,"ped":0.09,"cod":0.28},"tonno":{"r":0.29,"fh":0.6,"mx":0.38,"ped":0.08,"cod":0.3},"sgombro":{"r":0.19,"fh":0.5,"mx":0.42,"ped":0.12,"cod":0.24},"suro":{"r":0.24,"fh":0.55,"mx":0.4,"ped":0.15,"cod":0.26,"occ":1.3},"triglia":{"r":0.26,"fh":1.45,"mx":0.3,"ped":0.25,"cod":0.22},"scorfano":{"r":0.34,"fh":0.85,"mx":0.32,"ped":0.3,"cod":0.2,"testaGrande":1},"cernia":{"r":0.33,"fh":0.6,"mx":0.4,"ped":0.32,"cod":0.2,"occ":0.85},"lampuga":{"r":0.26,"fh":1.7,"mx":0.12,"ped":0.12,"cod":0.26},"tracina":{"r":0.19,"fh":0.4,"mx":0.45,"ped":0.3,"cod":0.18}};
function cub(a,b,c,d,t){const u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]}
function draw(f){
 if(!SH[f.id])return drawOld(f).replace('viewBox="0 0 220 110"','viewBox="0 -5 220 120"');
 uid++;const ST=f._stile||'',id='pz'+uid,R=rnd(f.id),S=SH[f.id],cy=60;let[cd,cf,cv,cp]=f.col;
 const mix=(a,b,t)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 if(ST==='tavola'){cd=mix(cd,'#7a5a32',.35);cf=mix(cf,'#c9a978',.35);cv=mix(cv,'#efe0c2',.4);cp=mix(cp,'#8a6a40',.35)}
 if(ST==='linea'){cd=cf=cv=cp='#ffffff'}
 const TRT=['macchia','fronte','bandaV','bandaV','anello','striscia','obliquaOcchio','puntecoda','barbigli'];
 const PAT=ST==='linea'?f.pat.map(p=>({...p,c:['macchia','fronte','bandaV','anello','striscia','obliquaOcchio'].includes(p.t)?'#e8603c':'#3a3a3a'})):f.pat;
 const r=S.r,cod=S.cod||.24;let L=Math.min(150,64/r);if(S.scala)L*=S.scala;const T=L*cod,ms=S.muso||0,x0=(220-L-T*.85)/2+L*ms*.5,x1=x0+L,H=r*L/2,Hp=H*(S.ped||.2);
 const nose=[x0,cy+H*(.06+ms*1.5)],top=[x0+L*S.mx,cy-H],pedT=[x1,cy-Hp],pedB=[x1,cy+Hp],bel=[x0+L*Math.max(.32,S.mx+.02),cy+H*(S.testaGrande?.85:.92)],chin=[x0+L*(.05+ms*.6),cy+H*.42];
 const fh=S.fh,segs=[
  [nose,[x0+L*(.01+ms*1.4),cy-H*fh*.55],[top[0]-L*(.16+ms),cy-H*(fh>1?1.04:1)],top],
  [top,[top[0]+L*.22,cy-H],[x1-L*.18,cy-Hp*1.6],pedT],
  [pedB,[x1-L*.18,cy+Hp*1.6],[bel[0]+L*.22,bel[1]],bel],
  [bel,[bel[0]-L*.2,bel[1]],[chin[0]+L*.06,cy+H*.72],chin]];
 const smp=sg=>{const o=[];for(let i=0;i<=40;i++)o.push(cub(sg[0],sg[1],sg[2],sg[3],i/40));return o};
 const TOP=[...smp(segs[0]),...smp(segs[1])],BOT=[...smp(segs[2]),...smp(segs[3])];
 const interp=(Pt,x)=>{for(let i=1;i<Pt.length;i++){const a=Pt[i-1],c=Pt[i];if((a[0]-x)*(c[0]-x)<=0&&a[0]!==c[0])return a[1]+(c[1]-a[1])*(x-a[0])/(c[0]-a[0])}return Pt[0][1]};
 const yt=x=>interp(TOP,x),yb=x=>interp(BOT,x),gx=u=>x0+L*u,P=p=>p.map(v=>v.toFixed(1)).join(',');
 const body=`M${P(nose)} C${P(segs[0][1])} ${P(segs[0][2])} ${P(top)} C${P(segs[1][1])} ${P(segs[1][2])} ${P(pedT)} L${P(pedB)} C${P(segs[2][1])} ${P(segs[2][2])} ${P(bel)} C${P(segs[3][1])} ${P(segs[3][2])} ${P(chin)} Q${x0-1},${cy+H*.3} ${P(nose)} Z`;
 const c=f.coda,Ht=Math.max(H*.95,Hp*3.2)+(c==='lunata'?H*.35:0),fo=S.forca||.5;let tail='';
 if(c==='forcuta')tail=`M${x1-3},${cy-Hp} Q${x1+T*.4},${cy-Ht*.55} ${x1+T},${cy-Ht} Q${x1+T*.75},${cy-Ht*.35} ${x1+T*(1-fo*.55)},${cy} Q${x1+T*.75},${cy+Ht*.35} ${x1+T},${cy+Ht} Q${x1+T*.4},${cy+Ht*.55} ${x1-3},${cy+Hp} Z`;
 else if(c==='lunata')tail=`M${x1-3},${cy-Hp} Q${x1+T*.3},${cy-Ht*.5} ${x1+T},${cy-Ht} Q${x1+T*.4},${cy} ${x1+T},${cy+Ht} Q${x1+T*.3},${cy+Ht*.5} ${x1-3},${cy+Hp} Z`;
 else if(c==='tronca')tail=`M${x1-3},${cy-Hp} L${x1+T*.8},${cy-Ht*.75} Q${x1+T*.9},${cy} ${x1+T*.8},${cy+Ht*.75} L${x1-3},${cy+Hp} Z`;
 else tail=`M${x1-3},${cy-Hp} C${x1+T*1.15},${cy-Ht*.9} ${x1+T*1.15},${cy+Ht*.9} ${x1-3},${cy+Hp} Z`;
 const fc=cp,H2=Math.min(H,24);
 const dors=(a,b,h,spine,ret)=>{const pts=[];const N=spine?Math.max(4,Math.round((b-a)*40)):6;for(let i=0;i<=N;i++){const u=a+(b-a)*i/N,x=gx(u),k=spine?(i%2?.72:1):1,prof=ret?(1-.45*i/N):(.55+.45*Math.sin(Math.PI*i/N));pts.push([x+1.5,yt(x)-h*k*prof])}
  return `M${gx(a)},${yt(gx(a))+4} L${pts.map(P).join(' L')} L${gx(b)},${yt(gx(b))+4} Z`};
 const anal=(a,b,h)=>{const pts=[];for(let i=0;i<=6;i++){const u=a+(b-a)*i/6,x=gx(u);pts.push([x+2,yb(x)+h*(.45+.55*Math.sin(Math.PI*i/6))])}return `M${gx(a)},${yb(gx(a))-4} L${pts.map(P).join(' L')} L${gx(b)},${yb(gx(b))-4} Z`};
 let fins='';
 if(['palamita','alletterato','tonno','sgombro'].includes(f.id)){fins=`<path d="${dors(.3,.47,H2*.55,true,true)}" fill="${fc}"/><path d="${dors(.53,.64,H2*.6,false)}" fill="${fc}"/><path d="${anal(.56,.67,H2*.55)}" fill="${fc}"/>`;
  const pc=(f.pat.find(p=>p.t==='pinnule')||{}).c||fc;for(let i=0;i<6;i++){const x=gx(.7+i*.048);fins+=`<path d="M${x},${yt(x)+1} l3,-5 l3,5Z M${x},${yb(x)-1} l3,5 l3,-5Z" fill="${pc}"/>`}}
 else if(['spigola','cefalo','suro','triglia'].includes(f.id))fins=`<path d="${dors(.3,.47,H2*(f.id==='cefalo'?.55:.7),true,true)}" fill="${fc}"/><path d="${dors(.56,.76,H2*.5,false)}" fill="${fc}"/><path d="${anal(.58,.76,H2*.45)}" fill="${fc}"/>`;
 else if(f.id==='lampuga')fins=`<path d="${dors(.06,.92,H2*.42,false)}" fill="${fc}"/><path d="${anal(.5,.92,H2*.35)}" fill="${fc}"/>`;
 else if(['leccia','ricciola','serra'].includes(f.id))fins=`<path d="${dors(.3,.4,H2*.35,true,true)}" fill="${fc}"/><path d="${dors(.44,.82,H2*.5,false,true)}" fill="${fc}"/><path d="${anal(.52,.82,H2*.42)}" fill="${fc}"/>`;
 else if(f.id==='tracina')fins=`<path d="${dors(.22,.34,H2*.7,true,true)}" fill="#151515"/><path d="${dors(.38,.92,H2*.45,false)}" fill="${fc}"/><path d="${anal(.36,.92,H2*.4)}" fill="${fc}"/>`;
 else{const sc=f.forma==='scorfano'?.85:.45;fins=`<path d="${dors(.27,.6,H2*sc,true,true)}" fill="${fc}"/><path d="${dors(.58,.86,H2*sc*.85,false)}" fill="${fc}"/><path d="${anal(.6,.84,H2*.45)}" fill="${fc}"/>`}
 fins+=`<path d="M${gx(.3)},${yb(gx(.3))-3} L${gx(.36)},${yb(gx(.36))+H2*.5} L${gx(.4)},${yb(gx(.4))-3} Z" fill="${fc}"/>`;
 let pat='';
 for(const p of PAT){
  if(p.t==='bandeV'){for(let i=0;i<p.n;i++){const u=p.x0+(p.x1-p.x0)*i/(p.n-1);pat+=`<rect x="${gx(u)-L*p.w/2}" y="0" width="${L*p.w}" height="120" fill="${p.c}" opacity="${p.alt&&i%2?p.alt:.85}"/>`}}
  if(p.t==='bandaV')pat+=`<rect x="${gx(p.x)-L*p.w/2}" y="0" width="${L*p.w}" height="120" fill="${p.c}"/>${p.bordo?`<rect x="${gx(p.x)-L*p.w/2-2.5}" y="0" width="2" height="120" fill="${p.bordo}"/><rect x="${gx(p.x)+L*p.w/2+.5}" y="0" width="2" height="120" fill="${p.bordo}"/>`:''}`;
  if(p.t==='anello')pat+=`<rect x="${gx(p.x)-4}" y="0" width="8" height="120" fill="${p.c}"/>`;
  if(p.t==='righeH'){for(let i=1;i<=p.n;i++){const k=-1+2*i/(p.n+1);pat+=`<path d="M${gx(.08)},${cy+k*H*.8} Q${gx(.5)},${cy+k*H*.95-H*.08} ${x1},${cy+k*Hp}" stroke="${p.c}" stroke-width="${p.w}" fill="none"/>`}}
  if(p.t==='macchia')pat+=`<ellipse cx="${gx(p.x)}" cy="${cy+p.y*H}" rx="${p.r*Math.min(H,26)}" ry="${p.r*Math.min(H,26)*1.1}" fill="${p.c}"/>`;
  if(p.t==='fronte')pat+=`<path d="M${gx(.05)},${yt(gx(.05))+H*.33} Q${gx(.1)},${yt(gx(.1))+H*.12} ${gx(.16)},${yt(gx(.16))+H*.3}" stroke="${p.c}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  if(p.t==='puntini'){for(let i=0;i<p.n;i++){let u=.12+R()*.78,v=p.zona==='dorso'?-.85+R()*.6:p.zona==='pettorale'?.15+R()*.4:-.85+R()*1.6;if(p.zona==='pettorale')u=.24+R()*.12;pat+=`<circle cx="${gx(u)}" cy="${cy+v*H}" r="${p.r}" fill="${p.c}"/>`}}
  if(p.t==='linea')pat+=p.onda?`<path d="M${gx(.18)},${cy-H*.4} Q${gx(.32)},${cy-H*.75} ${gx(.48)},${cy-H*.15} T${x1},${cy}" stroke="${p.c}" stroke-width="${p.w}" fill="none"/>`:`<path d="M${gx(.2)},${cy+p.y*H-H*.3} Q${gx(.5)},${cy+p.y*H-H*.4} ${x1},${cy}" stroke="${p.c}" stroke-width="${p.w}" fill="none"/>`;
  if(p.t==='striscia')pat+=`<path d="M${gx(.1)},${cy-H*.28} Q${gx(.5)},${cy-H*.4} ${x1},${cy-Hp*.2}" stroke="${p.c}" stroke-width="${H*p.w*2}" fill="none" opacity=".9"/>`;
  if(p.t==='obliquaOcchio')pat+=`<path d="M${gx(.03)},${cy+H*.05} L${gx(.17)},${cy-H*.95}" stroke="${p.c}" stroke-width="4" opacity=".75"/>`;
  if(p.t==='oblique'){for(let i=0;i<p.n;i++){const u=.25+i*.07;pat+=p.zona==='fianco'?`<path d="M${gx(u)},${cy+H*.6} L${gx(u+.07)},${cy-H*.6}" stroke="${p.c}" stroke-width="1.8" opacity=".8"/>`:`<path d="M${gx(u)},${cy-H} L${gx(u+.08)},${cy-H*.2}" stroke="${p.c}" stroke-width="2.2"/>`}}
  if(p.t==='ondeDorso'){for(let i=0;i<9;i++){const u=p.x0+(1-p.x0)*.85*i/9;pat+=`<path d="M${gx(u)},${cy-H} q4,${H*.25} 0,${H*.5} t0,${H*.35}" stroke="${p.c}" stroke-width="1.8" fill="none"/>`}}
  if(p.t==='chiazze'){for(let i=0;i<p.n;i++){const u=.15+R()*.75,v=-.7+R()*1.3;pat+=`<ellipse cx="${gx(u)}" cy="${cy+v*H}" rx="${3+R()*5}" ry="${2+R()*4}" fill="${p.c}" opacity=".75"/>`}}
  if(p.t==='scudetti')pat+=`<path d="M${gx(.25)},${cy-H*.3} Q${gx(.45)},${cy-H*.35} ${gx(.55)},${cy} L${x1},${cy}" stroke="${p.c}" stroke-width="3.5" stroke-dasharray="2 1.5" fill="none"/>`;
 }
 const occ=S.occ||1,ex=x0+L*(.1+ms*.9+(S.testaGrande?.04:0)),ey=f.id==='tracina'?yt(x0+L*.12)+4:cy-H*(S.testaPiatta?.25:.38),er=Math.min(6.5,(2.4+Math.min(H,26)*.11))*occ;
 let head=`<path d="M${gx(.22+ms)},${cy-H*.55} Q${gx(.27+ms)},${cy} ${gx(.21+ms)},${cy+H*.55}" stroke="${cd}" stroke-width="1.1" fill="none" opacity=".55"/>`;
 head+=`<circle cx="${ex}" cy="${ey}" r="${er}" fill="#f4f1e6" stroke="#2a2a2a" stroke-width=".6"/><circle cx="${ex+er*.15}" cy="${ey}" r="${er*.55}" fill="#111"/><circle cx="${ex+er*.35}" cy="${ey-er*.3}" r="${er*.18}" fill="#fff"/>`;
 const mb=f.bocca||1;head+=S.boccaGiu?`<path d="M${x0+2},${nose[1]+3} q${L*.03},${H*.08} ${L*.06},${H*.02}" stroke="#2a2a2a" stroke-width="1" fill="none"/>`:`<path d="M${x0+1},${nose[1]} q${L*.04*mb},${H*.07*mb} ${L*.08*mb},${H*.01}" stroke="#2a2a2a" stroke-width="1.1" fill="none"/>`;
 const h2=H2;head+=`<path d="M${gx(.25+ms)},${cy+H*.1} q${h2*.9},${-h2*.2} ${h2*1.5},${h2*.2} q${-h2*.6},${h2*.25} ${-h2*1.5},${-h2*.05}Z" fill="${cp}" opacity=".9"/>`;
 let extra='';
 if(f.pat.some(p=>p.t==='barbigli'))extra+=`<path d="M${x0+5},${cy+H*.5} q2,10 -4,14 M${x0+9},${cy+H*.55} q2,10 -2,14" stroke="#e9d9b0" stroke-width="1.6" fill="none"/>`;
 if(f.pat.some(p=>p.t==='puntecoda'))extra+=`<path d="M${x1+T*.8},${cy-Ht*.9} L${x1+T},${cy-Ht} L${x1+T*.92},${cy-Ht*.75} Z M${x1+T*.8},${cy+Ht*.9} L${x1+T},${cy+Ht} L${x1+T*.92},${cy+Ht*.75} Z" fill="#f6f1ea"/>`;
 if(S.testaGrande)for(let i=0;i<4;i++){const x=gx(.06+i*.05);extra+=`<path d="M${x},${yt(x)+1} l1.5,-6 l2,6" stroke="${cd}" stroke-width="1.1" fill="none"/>`}
 if(f._geo)return{body,tail,fins,pat,head,extra,L,H,x0,x1,cy,cd,cf,cv,cp,T,Ht,Hp,yt,yb,gx,ex,ey,er,id};
 const sw=ST==='icona'?1.7:ST==='linea'?1.2:0;const G=x=>sw?`<g stroke="#1f2a30" stroke-width="${sw}" stroke-linejoin="round">${x}</g>`:x;
 const grad=ST==='icona'?`<stop offset="0" stop-color="${cd}"/><stop offset=".47" stop-color="${cd}"/><stop offset=".48" stop-color="${cf}"/><stop offset="1" stop-color="${cv}"/>`:`<stop offset="0" stop-color="${cd}"/><stop offset=".5" stop-color="${cf}"/><stop offset="1" stop-color="${cv}"/>`;
 const scal=ST==='tavola'?`<pattern id="${id}s" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0,5 Q3,0 6,5" fill="none" stroke="#5a4020" stroke-width=".5" opacity=".55"/></pattern>`:'';
 let callout='';if(ST==='linea'){let n=0;f.pat.forEach(p=>{let px=null,py=null;if(p.t==='macchia'){px=gx(p.x);py=cy+p.y*H}else if(p.t==='fronte'){px=gx(.1);py=yt(gx(.1))+H*.15}else if(p.t==='bandaV'||p.t==='anello'){px=gx(p.x);py=cy-H*.2}else if(p.t==='striscia'){px=gx(.5);py=cy-H*.35}else if(p.t==='bandeV'){px=gx((p.x0+p.x1)/2);py=cy+H*.3}
  if(px==null)return;n++;const tx=px+(n%2?14:-14),ty=py<cy?6:114;callout+=`<path d="M${px},${py} L${tx},${ty+(ty<cy?4:-4)}" stroke="#e8603c" stroke-width=".8"/><circle cx="${tx}" cy="${ty}" r="5.5" fill="#e8603c"/><text x="${tx}" y="${ty+2.6}" font-size="7.5" font-family="sans-serif" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`})}
 const bg=ST==='tavola'?`<rect x="1" y="1" width="218" height="118" rx="4" fill="#f3ead6" stroke="#c9b48c"/><text x="110" y="114" font-size="8" font-family="Georgia,serif" font-style="italic" fill="#6b5333" text-anchor="middle">${f.sci}</text>`:'';
 return `<svg viewBox="0 0 220 120" role="img" aria-label="Disegno: ${f.n}"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1">${grad}</linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath>${scal}</defs>
 ${bg}${G(fins+`<path d="${tail}" fill="${cp}"/>`)}<path d="${body}" fill="url(#${id}g)"/><g clip-path="url(#${id}c)">${pat}${scal?`<rect x="0" y="0" width="220" height="120" fill="url(#${id}s)"/>`:''}</g>${head}${extra}<path d="${body}" fill="none" stroke="#1f2a30" stroke-width="${sw||.7}" opacity="${sw?1:.5}"/>${callout}</svg>`}
function drawOld(f){uid++;const id='pz'+uid,[cd,cf,cv,cp]=f.col,R=rnd(f.id),cy=55;
 if(f.forma==='polpo')return polpo(f);if(f.forma==='totano'||f.forma==='calamaro')return calamaro(f);if(f.forma==='seppia')return seppia(f);if(f.forma==='ascia')return ascia(f);
 let x0=22,x1=170,H=19,hk=.6,pk=.26,bk=.95,T=30;
 const fm=f.forma;
 if(fm==='sparide'){H=f.lungo?26:33;hk=f.muso==='appuntito'?.6:1.15;pk=.17}
 if(fm==='fusiforme'){H=18*(f.alto||1);hk=f.testa==='piatta'?.45:.6}
 if(fm==='tonno'){H=f.grande?26:20;hk=.6;pk=.1;T=32}
 if(fm==='lampuga'){H=20;hk=1.3;pk=.15}
 if(fm==='triglia'){H=17;hk=1.1;pk=.25}
 if(fm==='scorfano'){H=24;hk=.9;pk=.32;x1=165}
 if(fm==='aguglia'){H=7;x0=48;hk=.5;pk=.45;T=16}
 if(fm==='spada'){H=17;x0=72;hk=.75;pk=.1;T=32}
 if(fm==='serpente'){H=9;x0=14;x1=206;hk=.7;pk=.5}
 if(f.piccolo)H*=.85;
 const L=x1-x0,yt=x=>{const u=Math.max(0,Math.min(1,(x-x0)/L));return cy-H*Math.pow(Math.sin(Math.PI*Math.min(1,u*1.08+.02)),.75)*(1-.7*Math.max(0,u-.8)/.2*(1-pk))},
  yb=x=>{const u=Math.max(0,Math.min(1,(x-x0)/L));return cy+H*.92*Math.pow(Math.sin(Math.PI*Math.min(1,u*1.08+.02)),.8)*(1-.7*Math.max(0,u-.8)/.2*(1-pk))};
 const body=fm==='serpente'
  ?`M${x0},${cy-2} C${x0+8},${cy-H} ${x0+30},${cy-H} ${x0+50},${cy-H} L${x1-20},${cy-H*.8} C${x1-4},${cy-H*.6} ${x1},${cy} ${x1},${cy} C${x1},${cy} ${x1-4},${cy+H*.6} ${x1-20},${cy+H*.8} L${x0+50},${cy+H} C${x0+25},${cy+H} ${x0+8},${cy+H*.8} ${x0},${cy+2} Z`
  :`M${x0},${cy} C${x0+L*.06},${cy-H*hk} ${x0+L*.42},${cy-H*1.1} ${x1},${cy-H*pk} L${x1},${cy+H*pk} C${x0+L*.5},${cy+H*bk*1.05} ${x0+L*.1},${cy+H*.85} ${x0},${cy+H*.12} Z`;
 const Hp=H*pk,Ht=fm==='tonno'||fm==='spada'?H*1.25+6:H*.85+5;let tail='';
 const c=f.coda;if(c==='forcuta')tail=`M${x1-2},${cy-Hp} L${x1+T},${cy-Ht} L${x1+T*.5},${cy} L${x1+T},${cy+Ht} L${x1-2},${cy+Hp} Z`;
 else if(c==='lunata')tail=`M${x1-2},${cy-Hp} Q${x1+T*.35},${cy-Ht*.55} ${x1+T},${cy-Ht} Q${x1+T*.45},${cy} ${x1+T},${cy+Ht} Q${x1+T*.35},${cy+Ht*.55} ${x1-2},${cy+Hp} Z`;
 else if(c==='tronca')tail=`M${x1-2},${cy-Hp} L${x1+T*.75},${cy-Ht*.8} L${x1+T*.8},${cy+Ht*.8} L${x1-2},${cy+Hp} Z`;
 else if(c==='arrotondata')tail=`M${x1-2},${cy-Hp} C${x1+T*1.1},${cy-Ht} ${x1+T*1.1},${cy+Ht} ${x1-2},${cy+Hp} Z`;
 /* pinne */
 const fin=(a,b,h,top,sp)=>{const pts=[];const N=sp?10:4;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=top?yt(x):yb(x),hh=h*(sp?(i%2?0.75:1):1)*(top?(1-.35*i/N):(.4+.6*i/N));pts.push(`${x+(top?3:2)},${top?y-hh:y+hh}`)}
  return `M${a},${top?yt(a)+4:yb(a)-4} L${pts.join(' L')} L${b},${top?yt(b)+4:yb(b)-4} Z`};
 let fins='';const fc=cp;
 if(fm==='serpente'){fins=`<path d="M${x0+40},${cy-H+1} C${x0+80},${cy-H-6} ${x1-30},${cy-H-5} ${x1},${cy} C${x1-30},${cy+H+5} ${x0+90},${cy+H+5} ${x0+70},${cy+H-1}" fill="${fc}" opacity=".85"/>`}
 else if(fm==='spada')fins=`<path d="M${x0+L*.18},${yt(x0+L*.18)+3} Q${x0+L*.2},${cy-H-26} ${x0+L*.32},${cy-H-24} Q${x0+L*.3},${cy-H-6} ${x0+L*.38},${yt(x0+L*.38)+3} Z" fill="${fc}"/>`;
 else if(fm==='lampuga')fins=`<path d="${fin(x0+L*.12,x1-6,11,true,false)}" fill="${fc}"/>`;
 else if(fm==='tonno')fins=`<path d="${fin(x0+L*.3,x0+L*.45,9,true,true)}" fill="${fc}"/><path d="M${x0+L*.5},${yt(x0+L*.5)+3} L${x0+L*.55},${yt(x0+L*.55)-13} L${x0+L*.62},${yt(x0+L*.62)+3} Z" fill="${fc}"/><path d="M${x0+L*.55},${yb(x0+L*.55)-3} L${x0+L*.6},${yb(x0+L*.6)+11} L${x0+L*.66},${yb(x0+L*.66)-3} Z" fill="${fc}"/>`;
 else if(f.duedorsali)fins=`<path d="${fin(x0+L*.3,x0+L*.47,H*.55,true,true)}" fill="${fc}"/><path d="${fin(x0+L*.55,x0+L*.75,H*.42,true,false)}" fill="${fc}"/><path d="${fin(x0+L*.6,x0+L*.76,H*.35,false,false)}" fill="${fc}"/>`;
 else if(fm!=='aguglia')fins=`<path d="${fin(x0+L*.28,x0+L*.78,H*(fm==='scorfano'?.55:.45),true,true)}" fill="${fc}"/><path d="${fin(x0+L*.6,x0+L*.8,H*.35,false,false)}" fill="${fc}"/>`;
 else fins=`<path d="${fin(x0+L*.68,x0+L*.8,6,true,false)}" fill="${fc}"/><path d="${fin(x0+L*.66,x0+L*.8,6,false,false)}" fill="${fc}"/>`;
 if(fm!=='serpente'&&fm!=='spada')fins+=`<path d="M${x0+L*.3},${yb(x0+L*.3)-2} L${x0+L*.34},${yb(x0+L*.34)+H*.35} L${x0+L*.4},${yb(x0+L*.4)-2} Z" fill="${fc}"/>`;
 if(fm==='tonno'){for(let i=0;i<5;i++){const x=x0+L*(.72+i*.055);fins+=`<path d="M${x},${yt(x)+1} l3,-4 l3,4Z M${x},${yb(x)-1} l3,4 l3,-4Z" fill="${(f.pat.find(p=>p.t==='pinnule')||{}).c||fc}"/>`}}
 /* motivi */
 let pat='';const gx=u=>x0+L*u;
 for(const p of f.pat){
  if(p.t==='bandeV'){for(let i=0;i<p.n;i++){const u=p.x0+(p.x1-p.x0)*i/(p.n-1);pat+=`<rect x="${gx(u)-L*p.w/2}" y="0" width="${L*p.w}" height="110" fill="${p.c}" opacity="${p.alt&&i%2?p.alt:.85}"/>`}}
  if(p.t==='bandaV')pat+=`<rect x="${gx(p.x)-L*p.w/2}" y="0" width="${L*p.w}" height="110" fill="${p.c}"/>${p.bordo?`<rect x="${gx(p.x)-L*p.w/2-2.5}" y="0" width="2" height="110" fill="${p.bordo}"/><rect x="${gx(p.x)+L*p.w/2+.5}" y="0" width="2" height="110" fill="${p.bordo}"/>`:''}`;
  if(p.t==='anello')pat+=`<rect x="${gx(p.x)-5}" y="0" width="10" height="110" fill="${p.c}"/>`;
  if(p.t==='righeH'){for(let i=1;i<=p.n;i++){const y=cy-H+2*H*i/(p.n+1);pat+=`<path d="M${x0},${y} Q${x0+L*.5},${y-H*.08} ${x1},${cy+(y-cy)*pk}" stroke="${p.c}" stroke-width="${p.w}" fill="none"/>`}}
  if(p.t==='macchia')pat+=`<ellipse cx="${gx(p.x)}" cy="${cy+p.y*H}" rx="${p.r*H}" ry="${p.r*H*1.1}" fill="${p.c}"/>`;
  if(p.t==='fronte')pat+=`<path d="M${x0+L*.06},${cy-H*.42} Q${x0+L*.11},${cy-H*.62} ${x0+L*.17},${cy-H*.5}" stroke="${p.c}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  if(p.t==='puntini'){for(let i=0;i<p.n;i++){let u=.12+R()*.78,v=p.zona==='dorso'?-.85+R()*.6:p.zona==='pettorale'?.15+R()*.4:-.85+R()*1.6;if(p.zona==='pettorale')u=.24+R()*.12;pat+=`<circle cx="${gx(u)}" cy="${cy+v*H}" r="${p.r}" fill="${p.c}"/>`}}
  if(p.t==='puntecoda')pat+='';
  if(p.t==='linea')pat+=p.onda?`<path d="M${gx(.2)},${cy+p.y*H-3} Q${gx(.35)},${cy-H*.55} ${gx(.5)},${cy-H*.1} T${x1},${cy}" stroke="${p.c}" stroke-width="${p.w}" fill="none"/>`:`<path d="M${gx(.22)},${cy+p.y*H-H*.25} Q${gx(.5)},${cy+p.y*H-H*.35} ${x1},${cy}" stroke="${p.c}" stroke-width="${p.w}" fill="none"/>`;
  if(p.t==='striscia')pat+=`<path d="M${gx(.13)},${cy-H*.25} Q${gx(.5)},${cy-H*.35} ${x1},${cy-Hp*.2}" stroke="${p.c}" stroke-width="${H*p.w*2}" fill="none" opacity=".9"/>`;
  if(p.t==='obliquaOcchio')pat+=`<path d="M${gx(.04)},${cy-H*.05} L${gx(.18)},${cy-H*.95}" stroke="${p.c}" stroke-width="4" opacity=".75"/>`;
  if(p.t==='oblique'){for(let i=0;i<p.n;i++){const u=.25+i*.07;pat+=p.zona==='fianco'?`<path d="M${gx(u)},${cy+H*.6} L${gx(u+.07)},${cy-H*.6}" stroke="${p.c}" stroke-width="1.8" opacity=".8"/>`:`<path d="M${gx(u)},${cy-H} L${gx(u+.08)},${cy-H*.2}" stroke="${p.c}" stroke-width="2.2"/>`}}
  if(p.t==='ondeDorso'){for(let i=0;i<9;i++){const u=p.x0+(1-p.x0)*.85*i/9;pat+=`<path d="M${gx(u)},${cy-H} q4,${H*.25} 0,${H*.5} t0,${H*.35}" stroke="${p.c}" stroke-width="1.8" fill="none"/>`}}
  if(p.t==='chiazze'){for(let i=0;i<p.n;i++){const u=.15+R()*.75,v=-.7+R()*1.3;pat+=`<ellipse cx="${gx(u)}" cy="${cy+v*H}" rx="${3+R()*5}" ry="${2+R()*4}" fill="${p.c}" opacity=".75"/>`}}
  if(p.t==='scudetti')pat+=`<path d="M${gx(.25)},${cy-H*.3} Q${gx(.45)},${cy-H*.35} ${gx(.55)},${cy} L${x1},${cy}" stroke="${p.c}" stroke-width="3.5" stroke-dasharray="2 1.5" fill="none"/>`;
 }
 /* testa, occhio, bocca, branchie, pettorale */
 const ex=x0+L*(fm==='serpente'?.06:fm==='aguglia'?.08:fm==='spada'?.08:.13),ey=cy-H*(fm==='tracina'?.45:.28),er=(fm==='scorfano'?3.4:fm==='aguglia'?2.4:2.3+H*.1)*(f.occhio||1);
 let head=`<path d="M${x0+L*.21},${cy-H*.6} Q${x0+L*.25},${cy} ${x0+L*.2},${cy+H*.6}" stroke="${cd}" stroke-width="1.1" fill="none" opacity=".55"/>`;
 head+=`<circle cx="${ex}" cy="${ey}" r="${er}" fill="#f4f1e6" stroke="#2a2a2a" stroke-width=".6"/><circle cx="${ex+er*.15}" cy="${ey}" r="${er*.55}" fill="#111"/><circle cx="${ex+er*.35}" cy="${ey-er*.3}" r="${er*.18}" fill="#fff"/>`;
 head+=`<path d="M${x0+1},${cy+H*.1} q${L*.04*(f.bocca||1)},${H*.06} ${L*.07*(f.bocca||1)},0" stroke="#2a2a2a" stroke-width="1" fill="none"/>`;
 if(fm!=='serpente'||f.pettorali)head+=`<path d="M${x0+L*.25},${cy+H*.12} q${H*.6},${-H*.15} ${H*.95},${H*.15} q${-H*.4},${H*.2} ${-H*.95},${-H*.05}Z" fill="${cp}" opacity=".9"/>`;
 let extra='';
 if(fm==='spada')extra+=`<path d="M${x0+2},${cy-2} L${4},${cy+1} L${x0+2},${cy+4} Z" fill="${cd}"/>`;
 if(fm==='aguglia')extra+=`<path d="M${x0+2},${cy-1.5} L${8},${cy} L${x0+2},${cy+2.5} Z" fill="${cd}"/>`;
 if(f.pat.some(p=>p.t==='barbigli'))extra+=`<path d="M${x0+6},${cy+H*.35} q2,10 -4,14 M${x0+10},${cy+H*.4} q2,10 -2,14" stroke="#e9d9b0" stroke-width="1.6" fill="none"/>`;
 if(f.pat.some(p=>p.t==='puntecoda')&&tail)extra+=`<path d="M${x1+T*.82},${cy-Ht*.95} L${x1+T},${cy-Ht} L${x1+T*.9},${cy-Ht*.78} Z M${x1+T*.82},${cy+Ht*.95} L${x1+T},${cy+Ht} L${x1+T*.9},${cy+Ht*.78} Z" fill="#f6f1ea"/>`;
 if(fm==='scorfano')for(let i=0;i<4;i++)extra+=`<path d="M${x0+L*(.05+i*.05)},${cy-H*(.75+i*.05)} l1,-5 l2,5" stroke="${cd}" stroke-width="1" fill="none"/>`;
 return `<svg viewBox="0 0 220 110" role="img" aria-label="Disegno: ${f.n}"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cd}"/><stop offset=".5" stop-color="${cf}"/><stop offset="1" stop-color="${cv}"/></linearGradient><clipPath id="${id}c"><path d="${body}"/></clipPath></defs>
 ${fins}${tail?`<path d="${tail}" fill="${cp}"/>`:''}<path d="${body}" fill="url(#${id}g)"/><g clip-path="url(#${id}c)">${pat}</g>${head}${extra}<path d="${body}" fill="none" stroke="#1f2a30" stroke-width=".7" opacity=".5"/></svg>`}
function polpo(f){const[a,b,c,d]=f.col;let arms='';for(let i=0;i<8;i++){const x=70+i*12,s=i%2?1:-1;arms+=`<path d="M${x},62 C${x+s*8},80 ${x-s*14},92 ${x+s*6},${100+(i%3)*2} q${s*6},3 ${s*2},-4" stroke="${d}" stroke-width="${7-i*.3}" fill="none" stroke-linecap="round"/>`}
 return `<svg viewBox="0 -5 220 120" role="img" aria-label="Disegno: ${f.n}">${arms}<ellipse cx="110" cy="35" rx="34" ry="28" fill="${b}"/><ellipse cx="110" cy="58" rx="44" ry="12" fill="${a}"/><circle cx="96" cy="52" r="4" fill="#f4f1e6"/><rect x="93" y="51" width="6" height="2" fill="#111"/><circle cx="124" cy="52" r="4" fill="#f4f1e6"/><rect x="121" y="51" width="6" height="2" fill="#111"/><ellipse cx="104" cy="28" rx="10" ry="6" fill="${c}" opacity=".35"/></svg>`}
function calamaro(f){const[a,b,c,d]=f.col,tot=f.forma==='totano';const fin=tot?`<path d="M30,55 L52,30 L64,55 L52,80 Z" fill="${a}"/>`:`<path d="M24,55 L70,34 L108,50 L108,60 L70,76 Z" fill="${a}" opacity=".85"/>`;
 let arms='';for(let i=0;i<8;i++){const y=48+i*2;arms+=`<path d="M160,${y} Q182,${y+(i-4)*1.5} 196,${y+(i-4)*3}" stroke="${d}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
 arms+=`<path d="M160,52 Q195,40 214,46" stroke="${d}" stroke-width="1.6" fill="none"/><path d="M160,58 Q195,70 214,64" stroke="${d}" stroke-width="1.6" fill="none"/>`;
 return `<svg viewBox="0 -5 220 120" role="img" aria-label="Disegno: ${f.n}">${fin}${arms}<path d="M36,55 C60,${tot?38:42} 120,40 150,44 L162,46 L162,64 L150,66 C120,70 60,${tot?72:68} 36,55 Z" fill="${b}"/>${Array.from({length:22},(_,i)=>`<circle cx="${50+i*5}" cy="${50+((i*7)%9)}" r="1.4" fill="${a}" opacity=".7"/>`).join('')}<circle cx="156" cy="53" r="4.5" fill="#f4f1e6"/><circle cx="157" cy="53" r="2.4" fill="#111"/></svg>`}
function seppia(f){const[a,b,c,d]=f.col;let z='';for(let i=0;i<9;i++)z+=`<path d="M${60+i*10},38 q4,8 0,16" stroke="${d}" stroke-width="2.4" fill="none"/>`;
 let arms='';for(let i=0;i<8;i++)arms+=`<path d="M160,${50+i*1.6} Q174,${50+(i-4)*2.5} 184,${52+(i-4)*4}" stroke="${a}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 return `<svg viewBox="0 -5 220 120" role="img" aria-label="Disegno: ${f.n}">${arms}<ellipse cx="102" cy="55" rx="66" ry="30" fill="${c}"/><ellipse cx="102" cy="55" rx="60" ry="24" fill="${b}"/>${z}<circle cx="150" cy="50" r="5" fill="#f4f1e6"/><path d="M147,51 q3,3 6,0" stroke="#111" stroke-width="2" fill="none"/></svg>`}
function ascia(f){const[a,b,c]=f.col;let ph='';for(let i=0;i<10;i++)ph+=`<circle cx="${80+i*7}" cy="${86-Math.abs(i-4)*1.2}" r="2" fill="#8fd3ff" stroke="#2b6c99" stroke-width=".6"/>`;
 return `<svg viewBox="0 -5 220 120" role="img" aria-label="Disegno: ${f.n}"><path d="M150,50 L178,36 L172,52 L178,68 L150,58 Z" fill="${a}"/><path d="M70,26 L120,20 L152,48 L150,60 L130,92 L78,92 L66,60 Z" fill="${b}" stroke="#4a5a66" stroke-width=".8"/><path d="M70,26 L120,20 L118,34 L72,40 Z" fill="${a}"/>${ph}<circle cx="82" cy="36" r="7" fill="#f4f1e6" stroke="#333" stroke-width=".6"/><circle cx="82" cy="34" r="4" fill="#111"/><path d="M66,52 l8,4" stroke="#333" stroke-width="1"/></svg>`}
window.PESCI=P;window.PESCI_TEC=TEC;window.disegnaPesce=draw;
})();

/* schede: descrizione, misure (valori indicativi da FishBase/FAO) e varianti di colore */
(function(){const X={
sarago:{info:'Sparide di scoglio, onnivoro: bruca alghe e mangia ricci, crostacei e molluschi. Vive in gruppi vicino a scogliere e frangenti, più attivo con il mare mosso.',dim:'di solito 20–30 cm; fino a circa 45 cm e 2 kg'},
pizzuto:{info:'Il più grande dei saraghi. Ama le acque mosse e ossigenate delle punte rocciose; si nutre anche di alghe e spugne.',dim:'di solito 25–35 cm; fino a circa 60 cm e 2,5 kg'},
fasciato:{info:'Sarago comunissimo, spesso in branchi misti con altri saraghi e occhiate, da pochi metri fino a oltre 100 m.',dim:'di solito 15–25 cm; fino a circa 45 cm e 1,3 kg'},
sparaglione:{info:'Il più piccolo dei saraghi: frequenta posidonia e fondali misti vicino a riva, spesso in gruppetti.',dim:'di solito 10–15 cm; fino a circa 24 cm e 0,3 kg'},
orata:{info:'Frequenta fondi sabbiosi, praterie e lagune; con denti robusti rompe gusci di cozze, granchi e paguri. Nasce maschio e diventa femmina con l\'età.',dim:'di solito 25–40 cm; fino a circa 70 cm e 17 kg'},
dentice:{info:'Grande predatore di scogliera e secche, caccia pesci e cefalopodi; i grossi esemplari stanno spesso tra 20 e 80 m.',dim:'di solito 30–60 cm; fino a circa 1 m e 15 kg'},
pagro:{info:'Sparide di fondali rocciosi e detritici, di solito più profondo del dentice; si nutre di crostacei, molluschi e pesci.',dim:'di solito 30–45 cm; fino a circa 90 cm e 8 kg'},
fragolino:{info:'Sparide rosato di fondali sabbiosi e fangosi vicino agli scogli; nasce femmina e diventa maschio con l\'età.',dim:'di solito 15–25 cm; fino a circa 60 cm e 3 kg'},
occhiata:{info:'Vive in branchi a mezz\'acqua sopra gli scogli; molto sospettosa, si avvicina quando il mare è un po\' mosso.',dim:'di solito 20–25 cm; fino a circa 35 cm e 0,7 kg'},
salpa:{info:'Erbivora: bruca alghe e posidonia in grandi branchi vicino a riva. Le grosse salpe in estate possono avere un sapore forte.',dim:'di solito 20–30 cm; fino a circa 50 cm e 1,5 kg'},
mormora:{info:'Sparide dei fondi sabbiosi: scava con il muso nella sabbia in cerca di vermi e piccoli molluschi, spesso nella risacca.',dim:'di solito 20–30 cm; fino a circa 55 cm e 1,5 kg'},
spigola:{info:'Predatore costiero che ama le acque agitate, le foci e i porti; caccia soprattutto all\'alba, al tramonto e con mare formato.',dim:'di solito 30–60 cm; fino a circa 1 m e 12 kg'},
cefalo:{info:'Si nutre filtrando fango e alghe; molto comune nei porti, alle foci e lungo le coste. Diverse specie simili tra loro.',dim:'di solito 30–50 cm; fino a circa 1 m e 8 kg'},
leccia:{info:'Grande predatore pelagico costiero, caccia cefali, occhiate e altri pesci vicino a riva, soprattutto in estate e autunno.',dim:'di solito 50 cm–1 m; fino a circa 2 m e 50 kg'},
serra:{info:'Predatore voracissimo dai denti taglienti, caccia in branco; nello Stretto arriva soprattutto tra fine estate e autunno.',dim:'di solito 30–60 cm; fino a circa 1,3 m e 14 kg'},
ricciola:{info:'Grande predatore delle secche e dei relitti, nuota in branchi; i giovani seguono gli oggetti alla deriva.',dim:'di solito 50 cm–1 m; fino a circa 1,9 m e 80 kg',vbase:'Adulto',vnota:'Grigio-argento con una banda gialla lungo il fianco e una banda scura obliqua sull\'occhio.',var:[{n:'Giovane',col:['#8a7a3a','#d8c070','#f3ead0','#c9a84a'],liv:{bande:{n:5,da:.22,a:.86,w:.05,c:'#4a3f20'}},nota:'Fino a 20–30 cm è dorata con 5–6 bande scure verticali.'}]},
palamita:{info:'Tonnetto pelagico che caccia in branchi alici e sardine; passa nello Stretto soprattutto in autunno.',dim:'di solito 40–60 cm; fino a circa 90 cm e 11 kg'},
alletterato:{info:'Tonnetto veloce e combattivo, caccia in branco in superficie (le "mangianze"), soprattutto da fine estate.',dim:'di solito 50–80 cm; fino a circa 1,2 m e 16 kg'},
tonno:{info:'Grande migratore oceanico; nello Stretto passa in primavera ed estate. La pesca sportiva è regolata da ICCAT e serve un\'autorizzazione.',dim:'di solito 1–2 m; oltre 3 m e 600 kg'},
spada:{info:'Predatore pelagico che caccia di notte in profondità e risale in superficie di giorno; lo Stretto è uno dei luoghi storici della sua pesca.',dim:'di solito 1–2 m; oltre 4 m e 600 kg (nel Mediterraneo di rado oltre 200 kg)'},
aguglia:{info:'Pesce sottile di superficie dal becco lungo; le sue spine sono verdi, è normale. Caccia piccoli pesci a galla.',dim:'di solito 30–60 cm; fino a circa 95 cm e 1,3 kg'},
lampuga:{info:'Pelagico di acque calde, si raduna sotto gli oggetti galleggianti; i maschi adulti hanno la fronte alta e squadrata.',dim:'di solito 50 cm–1 m; fino a circa 2 m e 40 kg'},
sgombro:{info:'Pesce azzurro in grandi branchi, spesso vicino a riva in estate; nello Stretto soprattutto lanzardo (Scomber colias).',dim:'di solito 20–30 cm; fino a circa 50 cm e 1,5 kg'},
suro:{info:'Pesce azzurro in branchi, comune nei porti e sulle secche; la linea laterale ha una fila di scudetti ossei.',dim:'di solito 20–30 cm; fino a circa 60 cm e 2 kg'},
triglia:{info:'Fruga nella sabbia vicino agli scogli con i due barbigli sotto il mento; spesso seguita da saraghi e donzelle.',dim:'di solito 15–25 cm; fino a circa 40 cm e 1 kg'},
scorfano:{info:'Predatore mimetico che aspetta immobile tra gli scogli. Le spine della dorsale sono velenose: punture molto dolorose.',dim:'di solito 20–35 cm; fino a circa 50 cm e 3 kg'},
cernia:{info:'Vive in tana tra gli scogli ed è molto longeva; nasce femmina e diventa maschio. Protetta da regole speciali in molte aree.',dim:'di solito 40–80 cm; fino a circa 1,5 m e 60 kg'},
murena:{info:'Vive in tana tra le rocce ed esce di notte a caccia di pesci e polpi; morso pericoloso per i denti e il rischio di infezione.',dim:'di solito 60 cm–1 m; fino a circa 1,5 m e 15 kg'},
grongo:{info:'Anguilliforme notturno senza squame, vive in tane e relitti anche profondi; ha pelle liscia e grigia.',dim:'di solito 1–1,5 m; fino a circa 3 m e 100 kg'},
tanuta:{info:'Sparide scuro di scogli e posidonia; in primavera il maschio scava un nido nella sabbia e lo sorveglia.',dim:'di solito 20–30 cm; fino a circa 60 cm e 1,8 kg'},
tracina:{info:'Sta infossata nella sabbia con solo gli occhi fuori. Le spine della prima dorsale e dell\'opercolo sono velenose: attenzione anche camminando in acqua bassa.',dim:'di solito 20–30 cm; fino a circa 50 cm e 1,8 kg'},
pappagallo:{info:'Unico pesce pappagallo del Mediterraneo: bruca alghe dagli scogli con il "becco" di denti saldati. Ama le acque calde e sta aumentando nei nostri mari.',dim:'di solito 20–35 cm; fino a circa 50 cm e 1,6 kg',vbase:'Femmina',vnota:'Rossa vivo, con una grande chiazza scura sul capo e una macchia gialla sul peduncolo della coda.',var:[{n:'Maschio',col:['#5f5458','#8a7c80','#c9bfc0','#6f6266'],liv:{puntini:{n:26,c:'#e8e2e2',r:.006,zona:'tutto'}},nota:'Bruno-grigiastro, ventre più chiaro, file di puntini chiari sui fianchi.'}]},
boga:{info:'Pesce di branco molto comune, a mezz\'acqua sopra scogli e praterie; si nutre di plancton.',dim:'di solito 15–25 cm; fino a circa 40 cm e 0,5 kg'},
pettine:{info:'Vive sui fondi di sabbia e, se disturbato, si tuffa e si nasconde sotto la sabbia. Nasce femmina e diventa maschio.',dim:'di solito 12–20 cm; fino a circa 38 cm e 0,5 kg',vbase:'Femmina',vnota:'Rosata con una macchia chiara sul ventre.',var:[{n:'Maschio',col:['#7f8f86','#a9b8ae','#dfe6df','#8a9a90'],liv:{righeTesta:'#3f7fd0',righe:{n:3,c:'#6f9fd8',w:1.2}},nota:'Verde-grigio con fini righe azzurre sulla testa e sui fianchi, senza la macchia chiara della femmina.'}]},
castagnola:{info:'Pesciolino di branco onnipresente sopra gli scogli; il maschio sorveglia le uova sul fondo in estate.',dim:'di solito 8–12 cm; fino a circa 20 cm',vbase:'Adulto',vnota:'Bruno scuro con riflessi, coda forcuta.',var:[{n:'Giovane',col:['#1f4fd8','#2f6ff0','#4f8ff8','#2a5fe0'],liv:{},nota:'Nei primi mesi è di un blu elettrico brillante.'}]},
lucertola:{info:'Predatore da agguato che sta sulla sabbia vicino agli scogli e scatta sulle prede; ha la bocca piena di dentini.',dim:'di solito 20–30 cm; fino a circa 40 cm'},
tombarello:{info:'Il più piccolo dei tonnetti, in grandi branchi in superficie; passa vicino costa in estate e autunno.',dim:'di solito 25–35 cm; fino a circa 50 cm e 1,5 kg'},
imperiale:{info:'Pesce con il rostro, parente dei marlin, raro e pregiato: si consiglia il rilascio. Caccia aguglie e pesci di superficie.',dim:'di solito 1,5–2 m; fino a circa 2,4 m e 70 kg'},
carango:{info:'Carangide di acque calde, sempre più frequente; caccia in branchi vicino alle secche e ai porti.',dim:'di solito 30–45 cm; fino a circa 70 cm e 5 kg'},
balestra:{info:'Ha la prima spina dorsale che si blocca in piedi come una sicura; mangia ricci e molluschi con denti robusti.',dim:'di solito 25–40 cm; fino a circa 60 cm e 6 kg'},
barracuda:{info:'Predatore allungato che caccia in branchi a mezz\'acqua, spesso al crepuscolo; nello Stretto arriva soprattutto in autunno.',dim:'di solito 40–60 cm; raramente oltre 1 m'},
mennola:{info:'Pesce di branco dei fondali misti; in primavera il maschio diventa più scuro con macchie azzurre e difende il nido.',dim:'di solito 12–18 cm; fino a circa 25 cm'},
pavone:{info:'Il tordo più comune: sta tra scogli e posidonia e mangia piccoli crostacei e molluschi.',dim:'di solito 15–25 cm; fino a circa 40 cm',vbase:'Maschio',vnota:'Verde-giallo con righe e puntini rossi e blu.',var:[{n:'Femmina',col:['#6b6a4a','#a39f72','#e9e2bf','#8a835a'],liv:{puntini:{n:14,c:'#4a4a30',r:.005,zona:'tutto'}},nota:'Più spenta, bruno-verdastra, senza i colori vivaci del maschio.'}]},
marvizzo:{info:'Tordo grosso e robusto, scuro, di scogliera e posidonia; territoriale, sta vicino alla tana.',dim:'di solito 25–35 cm; fino a circa 45 cm e 1,5 kg'},
donzella:{info:'Pesce di acque calde, molto vivace, sempre in movimento tra gli scogli bassi; in aumento nello Stretto.',dim:'di solito 10–15 cm; fino a circa 25 cm'},
donzellac:{info:'Comunissima tra scogli e posidonia, si avvicina subito all\'esca; nasce femmina e i più grandi diventano maschi coloratissimi. Di notte dorme sotto la sabbia.',dim:'di solito 10–18 cm; fino a circa 25 cm',vbase:'Maschio',vnota:'Banda arancione a zig-zag sul fianco e macchia nera dietro la pettorale.',var:[{n:'Femmina e giovane',col:['#6a5a42','#9a8460','#f2ece0','#a08a5a'],liv:{lineaOro:'#f3e3b0',ventreChiaro:true},nota:'Bruno-olivastra con ventre bianco e una linea chiara lungo il fianco, senza la banda arancione.'}]},
lecciastella:{info:'Carangide di superficie che caccia in branchi lungo le spiagge e le scogliere, soprattutto in estate.',dim:'di solito 25–40 cm; fino a circa 70 cm e 3 kg'},
sanpietro:{info:'Corpo alto e sottilissimo: si avvicina di fronte alle prede quasi invisibile. La macchia nera sul fianco lo rende inconfondibile.',dim:'di solito 30–40 cm; fino a circa 90 cm e 8 kg'},
civetta:{info:'Cammina sul fondo con i raggi liberi delle pettorali; quando si spaventa apre le pinne come ali colorate.',dim:'di solito 20–35 cm; fino a circa 50 cm e 1,8 kg'},
scorfanonero:{info:'Piccolo scorfano scuro molto comune vicino a riva, anche in pochi centimetri d\'acqua. Spine velenose.',dim:'di solito 15–20 cm; fino a circa 37 cm e 0,8 kg'},
sardina:{info:'Pesce azzurro in grandi banchi, alla base della catena alimentare: preda di tonni, ricciole e dentici.',dim:'di solito 12–18 cm; fino a circa 27 cm'},
alaccia:{info:'Simile alla sardina ma più grande, di acque calde; in estate e autunno si avvicina alla costa in grandi branchi.',dim:'di solito 20–25 cm; fino a circa 40 cm'},
perchia:{info:'Piccolo serranide di scogli e secche, vorace, abbocca facilmente; ha sia uova che sperma (ermafrodita contemporaneo).',dim:'di solito 15–25 cm; fino a circa 40 cm e 0,6 kg'},
polpo:{info:'Molto intelligente, vive in tana tra gli scogli e cambia colore in un attimo; vive di solito 1–2 anni.',dim:'di solito 0,5–2 kg; fino a circa 1,3 m (con i tentacoli) e 10 kg'},
totano:{info:'Cefalopode di profondità che risale di notte verso la superficie per cacciare: si pesca con le luci e le totanare.',dim:'mantello di solito 25–40 cm; fino a circa 75 cm'},
calamaro:{info:'Vive in branchi e si avvicina alla costa di notte, soprattutto in inverno e primavera; attirato dalla luce.',dim:'mantello di solito 15–30 cm; fino a circa 60 cm e 2 kg'},
seppia:{info:'Sta sui fondi sabbiosi e nelle praterie; in primavera si avvicina a riva per deporre le uova.',dim:'mantello di solito 15–25 cm; fino a circa 45 cm e 4 kg'}
};
 (window.PESCI||[]).forEach(p=>{Object.assign(p,X[p.id]||{});if(/^nessuna taglia minima UE$/.test(p.taglia))p.taglia='nessuna taglia minima di legge'})})();

/* esche (naturali e artificiali) e altre varianti di colore */
(function(){const E={
sarago:{e:['cannolicchio','bibi (arenicola)','gamberetto','granchio','cozza'],a:[]},
pizzuto:{e:['cozza','gamberetto','granchio','bibi','riccio aperto'],a:[]},
fasciato:{e:['bibi','gamberetto','cozza','cannolicchio'],a:[]},
sparaglione:{e:['bibi','gamberetto','pastella','bigattino'],a:[]},
orata:{e:['granchio','cozza','cannolicchio','bibi','gamberetto'],a:[]},
dentice:{e:['calamaro o seppia vivi','boga o zerro vivi','totano'],a:['jig verticale','minnow in traina']},
pagro:{e:['gamberone','calamaro','seppia','cozza'],a:['inchiku','slow jig']},
fragolino:{e:['gamberetto','bibi','strisce di calamaro'],a:['piccoli jig']},
occhiata:{e:['pane','pastella','gamberetto','bigattino'],a:[]},
salpa:{e:['alga verde (lattuga di mare)','pane','pastella'],a:[]},
mormora:{e:['bibi','americano (arenicola)','cannolicchio'],a:[]},
spigola:{e:['gamberetto vivo','americano','cefalino vivo'],a:['minnow','stickbait','gomme (shad)','popper']},
cefalo:{e:['pane','pastella','mollica','bigattino'],a:[]},
leccia:{e:['cefalo vivo','occhiata viva','aguglia viva'],a:['stickbait','popper']},
serra:{e:['cefalino vivo','sarda'],a:['minnow','ondulante','stickbait (con cavetto d\'acciaio)']},
ricciola:{e:['calamaro vivo','sgombro o suro vivi'],a:['jig verticale','stickbait','minnow in traina']},
palamita:{e:['sarda','alice'],a:['metal jig','ondulante','piumetta in traina']},
alletterato:{e:['sarda'],a:['metal jig','stickbait','piume in traina']},
tonno:{e:['sgombro o sarda vivi','calamaro'],a:['popper','stickbait','kona in traina']},
spada:{e:['calamaro','totano','sgombro (deriva notturna)'],a:[]},
aguglia:{e:['strisce di sarda','strisce di calamaro'],a:['piccolo ondulante','bombarda con piumetta']},
lampuga:{e:['sarda','calamaro'],a:['kona e minnow in traina','popper vicino agli oggetti galleggianti']},
sgombro:{e:['strisce di pesce','sarda'],a:['sabiki (piumette)','piccolo metal jig']},
suro:{e:['strisce di pesce','gamberetto'],a:['sabiki (piumette)']},
triglia:{e:['bibi','americano','gamberetto','cozza'],a:[]},
scorfano:{e:['gamberetto','calamaro','sarda','pesciolino'],a:['gommine a fondo']},
cernia:{e:['polpo','calamaro','pesce vivo (boga, zerro)'],a:['jig e inchiku a fondo']},
murena:{e:['sarda','calamaro','polpo'],a:[]},
grongo:{e:['sarda','calamaro','totano'],a:[]},
tanuta:{e:['bibi','gamberetto','cozza'],a:[]},
tracina:{e:['bibi','gamberetto'],a:[]},
pappagallo:{e:['alga','granchietto','gamberetto'],a:[]},
boga:{e:['bigattino','pastella','gamberetto'],a:['sabiki (piumette)']},
pettine:{e:['bibi','gamberetto','cozza'],a:[]},
castagnola:{e:['bigattino','pastella','gamberetto'],a:[]},
lucertola:{e:['pesciolino','strisce di pesce'],a:['gommine piccole']},
tombarello:{e:['sarda'],a:['piumette','metal jig']},
imperiale:{e:['aguglia'],a:['kona in traina']},
carango:{e:['pesciolino vivo','gamberetto'],a:['metal jig','piccolo popper']},
balestra:{e:['granchio','cozza','gamberetto','riccio'],a:[]},
barracuda:{e:['pesciolino vivo'],a:['minnow in traina lenta','gomme di notte']},
mennola:{e:['bigattino','gamberetto','pastella'],a:['sabiki (piumette)']},
pavone:{e:['bibi','gamberetto','granchietto'],a:[]},
marvizzo:{e:['granchio','gamberetto','cozza'],a:[]},
donzella:{e:['bibi','gamberetto'],a:[]},
donzellac:{e:['bibi','gamberetto','pezzetti di calamaro'],a:[]},
lecciastella:{e:['gamberetto','pesciolino'],a:['piccolo minnow','piccolo metal jig']},
sanpietro:{e:['pesciolino vivo (boga, zerro)','calamaretto'],a:[]},
civetta:{e:['gamberetto','bibi'],a:[]},
scorfanonero:{e:['gamberetto','sarda','calamaro'],a:[]},
sardina:{e:[],a:['sabiki (piumette)']},
alaccia:{e:[],a:['sabiki (piumette)']},
perchia:{e:['gamberetto','calamaro','sarda'],a:['gommine piccole']},
polpo:{e:['granchio o pesce sulla polpara'],a:['polpara','egi (totanara) a fondo']},
totano:{e:[],a:['totanara (egi) di notte con le luci']},
calamaro:{e:['pesciolino vivo'],a:['totanara (egi)']},
seppia:{e:['seppia femmina come richiamo'],a:['egi (totanara)','polpara']}
},V={
lampuga:{vbase:'Femmina',vnota:'Fronte arrotondata, verde-azzurra e oro con puntini scuri.',var:[{n:'Maschio adulto',top:[[0,.045],[-.012,-.07],[-.008,-.16],[.012,-.205],[.06,-.215],[.16,-.19],[.32,-.15],[.5,-.115],[.7,-.075],[.86,-.04],[1,-.025]],nota:'Fronte alta e quasi verticale, a "testa quadrata".'}]},
mennola:{vbase:'Femmina e fuori stagione',vnota:'Grigio-argento con una macchia scura rettangolare sul fianco.',var:[{n:'Maschio in amore',col:['#2f3f5a','#56688a','#a6b4cc','#3a4a6a'],liv:{macchiaRett:{x:.29,w:.11,y0:-.085,y1:.0},puntini:{n:24,c:'#8fd0ff',r:.006,zona:'tutto'}},nota:'In primavera diventa scuro e bluastro con puntini azzurri e difende il nido sul fondo.'}]},
cernia:{vbase:'Adulta',vnota:'Bruna con chiazze chiare irregolari, più uniformi con l\'età.',var:[{n:'Giovane',col:['#5a3f2a','#8a6a4a','#e6d6b8','#4a3524'],liv:{chiazze:{n:34,c:'#f6eed8'},bordoPinne:'#f1e6cc'},nota:'Chiazze chiare molto nette e contrastate, pinne con il bordo chiaro.'}]},
donzella:{vbase:'Adulta',vnota:'Verde-azzurra con una fascia blu dietro la testa e righe sul capo.',var:[{n:'Giovane',col:['#3f8a5a','#7cc08a','#cbe8c2','#4a9a6a'],liv:{bande:{n:4,da:.3,a:.8,w:.025,c:'#6fb0e0'},macchiaRett:{x:.5,w:.05,y0:-.125,y1:-.085}},nota:'Verde chiaro con sottili bande azzurre e una macchietta scura alla base della dorsale.'}]},
tanuta:{vbase:'Femmina e fuori stagione',vnota:'Grigio-argento con sottili linee dorate sui fianchi.',var:[{n:'Maschio in amore',col:['#24282e','#3a4048','#6a7078','#2a2f35'],liv:{fasceCol:[{x:.42,w:.05,c:'#9fb8c8'}]},nota:'In primavera diventa quasi nero con una fascia verticale grigio-azzurra; scava e sorveglia il nido nella sabbia.'}]}
};
 (window.PESCI||[]).forEach(p=>{if(E[p.id])p.esca=E[p.id];if(V[p.id])Object.assign(p,V[p.id])})})();
