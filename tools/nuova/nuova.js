/* =====================================================================
   NUOVA VERSIONE (prova): tutti i livelli in un pannello, giorni sulla barra del tempo,
   sezione "Città" con le previsioni per le zone di Messina.
   ===================================================================== */
let MODE='mare';
/* --- pannello unico dei livelli --- */
(function(){const lay=$('lay');if(!lay)return;
 const grp=t=>{const d=document.createElement('div');d.className='lt';d.textContent=t;lay.appendChild(d)};
 grp('Mare');['bw','br','bo'].forEach(id=>{const b=$(id);if(b)lay.appendChild(b)});
 const ov=[['Limpidezza acqua',torb,'background:linear-gradient(90deg,#b08c3e,#36aabe,#1432a0)'],['Fondali',fondali,'background:linear-gradient(90deg,#9cd3e6,#1e6ed7,#142a70)'],['Refoli',refoli,'background:#ff8a5c'],['Divieti e aree protette',divieti,'background:#c0262d']];
 ov.forEach(([n,ly,css])=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<i style="${css}"></i>${n}`;
  b.onclick=()=>{if(map.hasLayer(ly))map.removeLayer(ly);else{map.addLayer(ly);map.fire('overlayadd',{layer:ly,name:n})}};
  const sync=()=>b.classList.toggle('on',map.hasLayer(ly));map.on('layeradd layerremove',e=>{if(e.layer===ly)setTimeout(sync)});sync();lay.appendChild(b)});
 grp('Meteo');const bp=$('bpp'),br2=$('bpr');
 if(bp){bp.innerHTML='<i style="background:linear-gradient(90deg,#78b4fa,#1e50d2,#9620aa)"></i>Pioggia prevista';lay.appendChild(bp)}
 if(br2){br2.innerHTML='<i style="background:#8a98a0"></i>Radar · nuvole · fulmini';lay.appendChild(br2)}
})();
/* --- giorni sulla barra del tempo --- */
(function(){const T=$('tdays');if(!T)return;
 const mk=()=>{const d0=dayStartOf(Date.now());T.innerHTML=[0,1,2,3].map(d=>`<button type="button" data-d="${d}">${d?dayShort(d0+d*864e5+12*3600e3).split(' ').slice(0,2).join(' '):'Oggi'}</button>`).join('');
  T.querySelectorAll('button').forEach(b=>b.onclick=()=>{const d=+b.dataset.d,now=Date.now();if(!d){setHour(0);return}
   const t=dayStartOf(now)+d*864e5+(now-dayStartOf(now));setHour(Math.min(+$('tsl').max,Math.max(0,Math.round((t-H0T())/(STEPM*60e3)))))})};
 const upd=()=>{const k=Math.round((dayStartOf(SELT)-dayStartOf(Date.now()))/864e5);T.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.d===k))};
 mk();upd();new MutationObserver(upd).observe($('tlab'),{childList:true,characterData:true,subtree:true});setInterval(()=>{mk();upd()},30*60e3)})();

/* --- CITTÀ: zone di Messina ---
   Ore e prossimi 2 giorni: ICON-2I (2 km); vento sulla costa corretto con 5 anni di misure del porto di Messina.
   Giorni successivi: ECMWF. Probabilità di pioggia: 91 scenari ICON-EU ed ECMWF, zona per zona. */
const ZC=[
 {id:'centro',n:'Centro e porto',s:'livello del mare',lat:38.193,lon:15.556,mos:true},
 {id:'nord',n:'Zona nord',s:'Ganzirri · Torre Faro',lat:38.262,lon:15.628,mos:true},
 {id:'sud',n:'Zona sud',s:'Contesse · Galati · Giampilieri',lat:38.110,lon:15.505,mos:true},
 {id:'colli',n:'Colline e villaggi',s:'Camaro · Castanea · Gesso',lat:38.245,lon:15.505,mos:false},
 {id:'crin',n:'Crinale dei Peloritani',s:'Dinnammare e strada di crinale',lat:38.148,lon:15.478,mos:false}];
let CITY=null,CSEL='centro',cityLoading=null;const cityMk=L.layerGroup();
const wIco=(c,lab)=>{c=c??0;const a=`role="img" aria-label="${lab||WC(c)}"`,cl='<path d="M7 17a4 4 0 1 1 1-7.9A5 5 0 0 1 18 11a3 3 0 0 1 0 6z" fill="#e8eef1" stroke="#6b7f88" stroke-width="1.6"/>';
 if(c<=1)return`<svg viewBox="0 0 24 24" ${a}><circle cx="12" cy="12" r="5" fill="#f5b301"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="#f5b301" stroke-width="1.8" stroke-linecap="round"/></svg>`;
 if(c===2)return`<svg viewBox="0 0 24 24" ${a}><circle cx="8" cy="8" r="4" fill="#f5b301"/>${cl}</svg>`;
 if(c===3)return`<svg viewBox="0 0 24 24" ${a}>${cl}</svg>`;
 if(c<=48)return`<svg viewBox="0 0 24 24" ${a}><path d="M4 9h16M3 13h18M5 17h14" stroke="#8a9aa0" stroke-width="2" stroke-linecap="round"/></svg>`;
 if(c>=95)return`<svg viewBox="0 0 24 24" ${a}><path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 18 9a3 3 0 0 1 0 6z" fill="#cfd8dc" stroke="#55656c" stroke-width="1.6"/><path d="M12.5 14l-2.5 4h3l-2 4" stroke="#e0a106" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 if((c>=71&&c<=77)||c===85||c===86)return`<svg viewBox="0 0 24 24" ${a}>${cl.replace('17a','15a').replace('11a','9a').replace('17z','15z')}<path d="M9 19h.01M13 21h.01M16 19h.01" stroke="#6b9ac4" stroke-width="2.6" stroke-linecap="round"/></svg>`;
 return`<svg viewBox="0 0 24 24" ${a}><path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 18 9a3 3 0 0 1 0 6z" fill="#dde6ea" stroke="#55656c" stroke-width="1.6"/><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3" stroke="#2f6fd6" stroke-width="1.8" stroke-linecap="round"/></svg>`};
async function cityEns(la,lo){try{let c=null;try{c=JSON.parse(localStorage.getItem('citta_ens_v1')||'null')}catch(e){}if(c&&Date.now()-c.t<3600e3&&c.r&&c.r.length===ZC.length)return c.r;
 const j=await getJSON(`https://ensemble-api.open-meteo.com/v1/ensemble?latitude=${la}&longitude=${lo}&hourly=precipitation&models=icon_eu,ecmwf_ifs025&forecast_days=7&timezone=UTC`);
 const r=arr(j).map(z=>{const h=z.hourly,T=h.time.map(s=>Date.parse(s+'Z')),ks=Object.keys(h).filter(k=>k.startsWith('precipitation'));
  const win=(a,b,thr)=>{const idx=[];T.forEach((t,i)=>{if(t>=a&&t<b)idx.push(i)});if(!idx.length)return null;const S={eu:[0,0],ec:[0,0]};
   ks.forEach(k=>{const v=idx.map(i=>h[k][i]).filter(x=>x!=null);if(v.length<idx.length*.8)return;const s=v.reduce((x,y)=>x+y,0),o=S[/icon/.test(k)?'eu':'ec'];o[0]++;if(s>=thr)o[1]++});
   const we=a-Date.now()<48*3600e3?.75:.5,e=S.eu[0]?S.eu[1]/S.eu[0]:null,c2=S.ec[0]?S.ec[1]/S.ec[0]:null;return e==null?c2:c2==null?e:we*e+(1-we)*c2};
  const t0=Math.floor(Date.now()/3600e3)*3600e3,H=[];for(let k=0;k<48;k++){const a=t0+k*3600e3;H.push({a,p:win(a-3600e3,a+2*3600e3,.5)})}
  const d0=dayStartOf(Date.now()),D=[];for(let k=0;k<7;k++){const a=d0+k*864e5;D.push({a,p:win(Math.max(a,t0),a+864e5,1)})}
  return{H,D}});
 try{localStorage.setItem('citta_ens_v1',JSON.stringify({t:Date.now(),r}))}catch(e){}return r}catch(e){return null}}
async function loadCity(){
 const la=ZC.map(z=>z.lat).join(','),lo=ZC.map(z=>z.lon).join(',');
 const hv='temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m';
 const hb=`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&hourly=${hv}&wind_speed_unit=kn&forecast_days=3&timezone=UTC`;
 const hP=getJSON(hb+'&models=italia_meteo_arpae_icon_2i').then(x=>({x,m:'i2'})).catch(()=>getJSON(hb).then(x=>({x,m:null})));
 const dv='weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant';
 const db=`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&daily=${dv}&wind_speed_unit=kn&forecast_days=7&timezone=Europe%2FRome`;
 const dP=getJSON(db+'&models=ecmwf_ifs').catch(()=>getJSON(db)).catch(()=>null);
 const [h,d,e]=await Promise.all([hP,dP,cityEns(la,lo)]);
 const H=arr(h.x).map((z,i)=>{const o=z.hourly;return o.time.map((s,k)=>{const ms=Date.parse(s+'Z');let ws=o.wind_speed_10m[k],wd=o.wind_direction_10m[k],wg=o.wind_gusts_10m[k],mos=false;
   if(ZC[i].mos&&h.m==='i2'&&ws!=null&&wd!=null){const c=mosWind({lat:38.19},ws,wd,ms,'i2');if(wg!=null&&ws>0)wg=Math.round(wg*Math.max(1,c/ws));ws=c;mos=true}
   return{ms,ta:o.temperature_2m[k],tp:o.apparent_temperature[k],pr:o.precipitation[k],wc:o.weather_code[k],ws,wd,wg,mos}}).filter(r=>r.ta!=null)});
 const D=d?arr(d).map(z=>{const o=z.daily;return o.time.map((t,k)=>({a:dayStartOf(Date.parse(t+'T12:00:00Z')),wc:o.weather_code[k],tx:o.temperature_2m_max[k],tn:o.temperature_2m_min[k],ps:o.precipitation_sum[k],wx:o.wind_speed_10m_max[k],gx:o.wind_gusts_10m_max[k],wd:o.wind_direction_10m_dominant[k]})).filter(x=>x.tx!=null)}):null;
 CITY={H,D,E:e,m:h.m,t:Date.now()};cityMkUpd();return CITY}
const dayWc=hh=>{const s=hh.map(r=>r.wc??0).sort((a,b)=>b-a);return s[Math.min(2,s.length-1)]};
function cityDays(i){const out=[],d0=dayStartOf(Date.now()),H=CITY.H[i]||[],D=CITY.D?CITY.D[i]:[],E=CITY.E?CITY.E[i]:null;
 for(let k=0;k<7;k++){const a=d0+k*864e5,hh=H.filter(r=>r.ms>=a&&r.ms<a+864e5);let o=null;
  if(hh.length>=20){const ws=hh.map(r=>r.ws??0),mx=Math.max(...ws);o={a,tx:Math.max(...hh.map(r=>r.ta)),tn:Math.min(...hh.map(r=>r.ta)),ps:hh.filter(r=>r.ms>=Date.now()-1800e3).reduce((s,r)=>s+(r.pr||0),0),wx:mx,gx:Math.max(...hh.map(r=>r.wg??0)),wd:hh[ws.indexOf(mx)].wd,wc:dayWc(hh.filter(r=>{const x=+new Date(r.ms).toLocaleString('en-GB',{hour:'2-digit',hour12:false,timeZone:'Europe/Rome'})%24;return x>=7&&x<=21})),src:'i2'}}
  else{const x=D&&D.find(q=>q.a===a);if(x)o={...x,src:'ec'}}
  if(!o)continue;const e=E&&E.D?E.D.find(q=>q.a===a):null;o.p=e?e.p:null;out.push(o)}return out}
const pcs=v=>v==null?'–':Math.round(v*100/5)*5+'%';
const ensAt=(i,ms)=>{const E=CITY.E&&CITY.E[i];if(!E)return null;let b=null;for(const w of E.H)if(Math.abs(w.a-ms)<1800e3)b=w;return b?b.p:null};
const quando=ms=>`${dn(ms)||'oggi '}alle ${hm(ms)}`;
function cityRiassunto(){const now=Date.now(),end=now+12*3600e3,Hc=(CITY.H[0]||[]).filter(r=>r.ms>=now-1800e3&&r.ms<=end),out=[];if(!Hc.length)return'';
 const r0=Hc[0];out.push(WC(r0.wc)+' adesso');
 const P=Hc.map(r=>({ms:r.ms,p:ensAt(0,r.ms)})).filter(x=>x.p!=null),wet=P.filter(x=>x.p>=.4),pm=P.length?Math.max(...P.map(x=>x.p)):0;
 if(wet.length)out.push(`<b>pioggia probabile dalle ${hm(wet[0].ms)}${wet.length>1?` alle ${hm(wet[wet.length-1].ms+3600e3)}`:''}</b> (fino al ${pcs(pm)})`);
 else if(pm>=.2)out.push(`qualche possibilità di pioggia (fino al ${pcs(pm)})`);else out.push('niente pioggia prevista nelle prossime 12 ore');
 const Hn=(CITY.H[1]||[]).filter(r=>r.ms>=now-1800e3&&r.ms<=end),mx=[...Hc,...Hn].reduce((b,r)=>r.ws!=null&&(!b||r.ws>b.ws)?r:b,null);
 if(mx)out.push(mx.ws<6?'vento debole':`vento di ${VENTI[oct(mx.wd)]} fino a ${f(mx.ws)} nodi ${quando(mx.ms)}${mx.ws>=25?': possibili disagi per traghetti e aliscafi':''}`);
 const s=out.join(', ');return s.charAt(0).toUpperCase()+s.slice(1)+'.'}
function cityAvvisi(){const now=Date.now(),end=now+48*3600e3,out=[],H=CITY.H,w=S=>(S||[]).filter(r=>r.ms>=now-1800e3&&r.ms<=end);
 const st=[...w(H[1]),...w(H[0])],mx=st.reduce((b,r)=>r.ws!=null&&(!b||r.ws>b.ws)?r:b,null),gx=Math.max(0,...st.map(r=>r.wg??0));
 if(mx&&(mx.ws>=25||(gx>=40&&mx.ws>=18)))out.push({c:'o',t:'Traghetti e aliscafi',x:`vento fino a ${f(mx.ws)} kn da ${VENTI[oct(mx.wd)]} ${quando(mx.ms)}, raffiche ${f(gx)} kn: possibili ritardi o corse sospese`});
 const mare=(nomi,lit)=>{let b=null;SPOTS.filter(p=>nomi.some(n=>p.n.includes(n))).forEach(p=>{const s=data.get(key(p));if(s)s.forEach(r=>{if(r.ms>=now-1800e3&&r.ms<=end&&r.hs!=null&&(!b||r.hs>b.hs))b=r})});
  if(b&&b.hs>=1.25)out.push({c:b.hs>=2?'r':'o',t:`Mareggiata · ${lit}`,x:`onda fino a ${f(b.hs,1).replace('.',',')} m${b.hd!=null?` da ${VENTI[oct(b.hd)]}`:''} ${quando(b.ms)}: attenzione sul lungomare e ai porticcioli`})};
 mare(['Tremestieri','Scaletta'],'litorale sud');mare(['Mortelle','Torre Faro'],'litorale nord');
 let pmax=null;H.forEach((S,i)=>w(S).forEach(r=>{if(r.pr!=null&&(!pmax||r.pr>pmax.r.pr))pmax={r,i}}));
 const G=allerteGiorni(),alv=G?Math.max(0,...[G.oggi,G.domani].filter(Boolean).flatMap(g=>g.zone.map(z=>z.liv))):0;
 if((pmax&&pmax.r.pr>=8)||alv>=1)out.push({c:alv>=2?'r':'b',t:'Pioggia forte e torrenti',x:`${pmax&&pmax.r.pr>=8?`fino a ${f(pmax.r.pr)} mm in un'ora (${ZC[pmax.i].n.toLowerCase()}) ${quando(pmax.r.ms)}. `:''}${alv?ALIV[alv].replace(/^a/,'A')+' della Protezione Civile. ':''}Evita torrenti, sottopassi e zone franose`});
 const days=ZC.map((z,i)=>cityDays(i).slice(0,2));
 const c0=days[0],tx=Math.max(...c0.map(d=>d.tx)),tp=Math.max(...w(H[0]).map(r=>r.tp??-99));
 if(tx>=33||tp>=36)out.push({c:'o',t:'Caldo',x:`fino a ${f(tx)} °C in città${tp>=36?`, percepiti ${f(tp)} °C`:''}`});
 const tc=days[4].length?Math.min(...days[4].map(d=>d.tn)):99,tcol=days[3].length?Math.min(...days[3].map(d=>d.tn)):99;
 if(tc<=1)out.push({c:'b',t:'Ghiaccio possibile',x:`minime fino a ${f(tc)} °C sul crinale: strade di montagna scivolose`});
 else if(tcol<=4)out.push({c:'b',t:'Freddo in collina',x:`minime fino a ${f(tcol)} °C nei villaggi collinari`});
 const fog=w(H[4]).find(r=>r.wc===45||r.wc===48);if(fog)out.push({c:'b',t:'Nebbia sul crinale',x:`${quando(fog.ms)}: visibilità ridotta sulle strade dei Peloritani`});
 const gc=Math.max(0,...w(H[4]).map(r=>r.wg??0));if(gc>=45)out.push({c:'o',t:'Raffiche in montagna',x:`fino a ${f(gc)} kn sul crinale`});
 if(!out.length)out.push({c:'g',t:'Nessun disagio previsto',x:'nelle prossime 48 ore per traghetti, mare, pioggia e temperature'});
 return out}
function cityMkUpd(){cityMk.clearLayers();if(!CITY)return;const now=Date.now();ZC.forEach((z,i)=>{const r=CITY.H[i]&&rowAt(CITY.H[i],now);if(!r)return;
 const m=L.marker([z.lat,z.lon],{icon:L.divIcon({className:'locw',html:`<span class="cmk${z.id===CSEL?' on':''}">${esc(z.n.split(' ')[0]==='Zona'?z.n:z.n.split(' ')[0])} <b>${f(r.ta)}°</b></span>`,iconSize:[0,0]}),zIndexOffset:900,keyboard:false});
 m.on('click',()=>{CSEL=z.id;cityMkUpd();cityShow()});cityMk.addLayer(m)})}
function cityShow(){
 if(!CITY){$('body').innerHTML=`<div id="nv">${$('nvT').innerHTML}</div><p class="sub" style="margin-top:12px">Carico le previsioni delle zone di Messina…</p>`;
  if(!cityLoading)cityLoading=loadCity().catch(e=>{cityLoading=null;if(MODE==='citta')$('body').insertAdjacentHTML('beforeend',`<div class="err">Previsioni della città non disponibili ora (${esc(e.message)}).</div>`);throw e});
  cityLoading.then(()=>{if(MODE==='citta')cityShow()}).catch(()=>{});return}
 const now=Date.now(),zi=Math.max(0,ZC.findIndex(z=>z.id===CSEL)),Z=ZC[zi],r0=rowAt(CITY.H[0],now),d0=cityDays(0)[0];
 const oggi=new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/Rome'});
 let h=`<div id="nv">${$('nvT').innerHTML}</div><div style="height:8px"></div><div id="avvisiLive">${avvisiHTML()}</div>`;
 h+=`<div class="ch"><div class="l">Oggi a Messina · ${oggi}</div><div class="r1"><div class="t">${f(r0.ta)}°</div><div class="mm">${d0?`min ${f(d0.tn)}° · max ${f(d0.tx)}°<br>`:''}percepita ${f(r0.tp)}°</div>${wIco(r0.wc)}</div><p>${cityRiassunto()}</p></div>`;
 h+=`<h3>Zone della città <span class="sub" style="font-weight:500">· adesso · tocca per i dettagli</span></h3><div class="zl">`;
 ZC.forEach((z,i)=>{const r=rowAt(CITY.H[i],now),dd=cityDays(i)[0],forte=(r.ws??0)>=20||(r.wg??0)>=30;
  h+=`<button type="button" class="zc${z.id===CSEL?' on':''}" data-z="${z.id}" aria-pressed="${z.id===CSEL}"><span><span class="n">${z.n}</span><span class="s">${z.s}</span></span>
  <span class="c"><b>${f(r.ta)}°</b><small>perc. ${f(r.tp)}°</small></span><span class="c w${forte?' f':''}"><b>${f(r.ws)} kn</b><small>${(r.wg??0)>=22?`raffiche ${f(r.wg)}`:VENTI[oct(r.wd)]}</small></span><span class="c p"><b>${pcs(dd&&dd.p)}</b><small>pioggia oggi</small></span></button>`});
 h+=`</div>`;
 const HH=CITY.H[zi].filter(r=>r.ms>=Math.floor(now/3600e3)*3600e3&&r.ms<now+26*3600e3);
 h+=`<h3>Prossime ore · ${Z.n}</h3><div class="hs">${HH.map((r,k)=>{const p=ensAt(zi,r.ms),nd=k&&dayStartOf(r.ms)!==dayStartOf(HH[k-1].ms);
  return `<div class="hc${nd?' nd':''}">${nd?`<span style="font-weight:700;color:var(--sea)">${dayShort(r.ms).split(' ')[0]}</span> `:''}${k?hm(r.ms).slice(0,2):'ora'}${wIco(r.wc)}<b>${f(r.ta)}°</b><span class="${p!=null&&p>=.1?'p':'p0'}">${pcs(p)}</span><br>${f(r.ws)} kn<br><span style="font-size:11px">${PUNTI[oct(r.wd)]}</span></div>`}).join('')}</div>`;
 const DD=cityDays(zi);
 h+=`<h3>Prossimi giorni · ${Z.n}</h3><div class="dl">${DD.map(d=>`<div class="dr"><b>${dayShort(d.a+12*3600e3).split(' ').slice(0,2).join(' ')}</b>${wIco(d.wc)}<span>${f(d.tn)}° / <b>${f(d.tx)}°</b></span><span class="p">${pcs(d.p)}${d.ps>=1?`<br><small style="font-weight:500">${f(d.ps)} mm</small>`:''}</span><span class="w">${VENTI[oct(d.wd)]} ${f(d.wx)}${d.gx>=25?` · raff. ${f(d.gx)}`:''} kn</span></div>`).join('')}</div>`;
 h+=`<h3>Avvisi per Messina <span class="sub" style="font-weight:500">· prossime 48 ore</span></h3><div class="av">${cityAvvisi().map(a=>`<div class="${a.c}"><b>${a.t}</b>${a.x}</div>`).join('')}</div>`;
 const ms=mnwList(),IS=ispraList(),o=ossTxt(),mis=[...IS.map(x=>`porto di ${x.name}${x.wtxt?` <b>${x.wtxt}</b>`:''}${x.tw!=null?`, acqua <b>${String(x.tw.toFixed(1)).replace('.',',')} °C</b>`:''} (${x.hm})`),...ms.map(x=>`${x.name} <b>${x.txt}</b> (${x.t})`),...(o?[`Reggio aeroporto <b>${o.txt}</b> (${o.t})`]:[])];
 if(mis.length)h+=`<h3>Misurato adesso</h3><div class="mis" style="font-size:13px">${mis.join('<br>')}</div>`;
 h+=`<p class="note">Ore e prossimi 2 giorni: modello italiano ICON-2I (2 km)${CITY.m==='i2'?'; vento sulla costa corretto con 5 anni di misure del porto di Messina':''}. Giorni successivi: ECMWF. Probabilità di pioggia: 91 scenari ICON-EU ed ECMWF, zona per zona (almeno 0,5 mm in 3 ore; per il giorno almeno 1 mm). Allerte: Protezione Civile. Onde: Copernicus Marine. Fonte dati: Open-Meteo.</p>`;
 $('body').innerHTML=h;
 $('body').querySelectorAll('.zc').forEach(b=>b.onclick=()=>{CSEL=b.dataset.z;cityMkUpd();cityShow();const z=ZC.find(x=>x.id===CSEL);if(z&&!map.getBounds().contains([z.lat,z.lon]))map.panTo([z.lat,z.lon])})}
function setMode(m){MODE=m;document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===m)));
 if(m==='citta'){sel=null;cityMk.addTo(map);if(innerWidth<900)setSheet('');map.flyToBounds([[38.10,15.46],[38.28,15.66]],{duration:.8});cityShow()}
 else{map.removeLayer(cityMk);showList()}}
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{if(MODE!==b.dataset.m)setMode(b.dataset.m)});
map.on('click',()=>{if(MODE==='citta'){MODE='mare';map.removeLayer(cityMk);document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m==='mare')))}});
setInterval(()=>{if(document.hidden)return;loadCity().then(()=>{if(MODE==='citta'&&!sel)cityShow()}).catch(()=>{})},30*60e3);
if(/citta/.test(location.hash))setTimeout(()=>setMode('citta'),400);
window.dbgCity=()=>CITY;
/* --- radar: fermo sull'ultima immagine; l'ultima ora si guarda solo premendo il pulsante nella legenda --- */
radT2=-1;let radPlay=null;
function radToggle(){if(radPlay){clearInterval(radPlay);radPlay=null;if(RADF.length){RADF.forEach((o,k)=>o.tl.setOpacity(k===RADF.length-1?.75:0));radI=RADF.length-1;if(RADAR)RADAR.ms=RADF[radI].ms}legPUpd();return}
 radPlay=setInterval(()=>{if(!map.hasLayer(radarL)||!RADF.length)return;RADF[radI].tl.setOpacity(0);radI=(radI+1)%RADF.length;RADF[radI].tl.setOpacity(.75);if(RADAR)RADAR.ms=RADF[radI].ms;legPUpd()},800);legPUpd()}
window.radToggle=radToggle;window.radPlaying=()=>!!radPlay;
map.on('layerremove',e=>{if(e.layer===radarL&&radPlay)radToggle()});
new MutationObserver(()=>legPUpd()).observe($('tlab'),{childList:true,characterData:true,subtree:true});
/* --- legende chiudibili: la × le nasconde finché non riaccendi il livello --- */
[['leg',[torb]],['legP',[pioggiaL,radarL]]].forEach(([id,lys])=>{const el=$(id);if(!el)return;const b=document.createElement('button');b.type='button';b.className='xcl';b.setAttribute('aria-label','Chiudi la legenda');b.textContent='×';
 b.onclick=()=>el.classList.add('chiusa');el.appendChild(b);map.on('layeradd',e=>{if(lys.includes(e.layer))el.classList.remove('chiusa')})});
