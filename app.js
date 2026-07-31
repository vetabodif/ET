/* State, rendering and event wiring
   Effective Temperature Console — Bjerg et al. (2017) x Ross 308
*/

/* ===================== STATE ===================== */
const $=id=>document.getElementById(id);
const S={age:7,tdb:34,rh:60,v:1.8,on:true,ontime:4,offtime:90,eff:0.7,
         a:0.75,c:0.15,d:41,e:1,interp:false};
let ROWS=[
 {n:'H-12',age:7,tdb:36.5,rh:68,v:1.8},
 {n:'H-18',age:14,tdb:37,rh:72,v:1.5},
 {n:'H-30',age:21,tdb:35.5,rh:65,v:2.0},
 {n:'H-42',age:28,tdb:38,rh:75,v:1.2},
 {n:'H-51',age:10,tdb:34,rh:60,v:2.5},
 {n:'H-63',age:35,tdb:39,rh:70,v:1.0}
];

/* ===================== RENDER ===================== */
function K(){return {a:S.a,c:S.c,d:S.d,e:S.e};}

function render(){
  const k=K();
  const A=etOf(S.tdb,S.rh,S.v,k);
  const G=targetET(S.age,k,S.interp);
  const dev=A.et-G.et;
  const z=zoneOf(dev);

  $('o_et').innerHTML=f1(A.et)+'<small>°C</small>';
  $('o_target').innerHTML=f1(G.et)+'<small>°C</small>';
  $('o_dev').innerHTML=(dev>0?'+':'')+f1(dev)+'<small>°C</small>';
  $('o_dev').style.color=ZC[z.cls];
  $('o_pill').textContent=t(z.key); $('o_pill').style.background=ZC[z.cls];
  $('o_status').textContent=t('msg'+ZONES.indexOf(z));

  // needle: map -6..+6 across the band
  $('needle').style.left=(clamp((dev+6)/12,0,1)*100)+'%';

  // age hint
  const maxAge=ROSS.age[ROSS.age.length-1];
  $('ageHint').textContent = S.age>maxAge
    ? (LANG==='ar'?`العمر خارج جدول Ross (ينتهي عند ${maxAge} يوم) — يُستخدم مرجع اليوم ${maxAge}`
                  :`Past the Ross table (ends at day ${maxAge}) — day ${maxAge} reference used`)
    : (LANG==='ar'?`مرجع Ross: ${f1(G.Tr)} °م جافة عند رطوبة 40%`:`Ross reference: ${f1(G.Tr)} °C dry bulb at RH 40%`);

  renderWF(A,G,k);
  renderSteps(A,G,k);
  renderActions(A,G,dev,k);
  renderCooling(A,G,k);
  renderCharts(A,G,k);
  renderScan();
  renderRef();
}

function renderWF(A,G,k){
  const p1=k.a*S.tdb, p2=(1-k.a)*A.Twb, p3=0.042*S.tdb+0.70, p4=-A.dv;
  const scale=Math.max(45,Math.ceil((A.et02+Math.abs(Math.min(0,p4)))/5)*5);
  $('wfmax').textContent=scale+' °C';
  const seg=(off,val,col)=>{
    const l=Math.max(0,Math.min(off,off+val)), w=Math.abs(val);
    return `<i style="left:${l/scale*100}%;width:${w/scale*100}%;background:${col}"></i>`;
  };
  const row=(lab,eq,bar,num,cls)=>
   `<div class="wfrow ${cls||''}"><div class="lab">${lab}<em>${eq}</em></div>
    <div class="wfbar">${bar}</div><div class="num">${num}</div></div>`;
  let html='';
  html+=row(t('wf_db'),`a·T_db = ${f2(k.a)}×${f1(S.tdb)}`,seg(0,p1,'#17565B'),f1(p1));
  html+=row(t('wf_wb'),`(1−a)·T_wb = ${f2(1-k.a)}×${f1(A.Twb)}`,seg(p1,p2,'#3E8FA8'),f1(p2));
  html+=row(t('wf_off'),'0.042·T_db + 0.70',seg(p1+p2,p3,'#8FA8A2'),f1(p3));
  html+=row(t('wf_air'),`−c·(d−T_db)·(v^e − 0.2^e)`,seg(A.et02,p4,p4<0?'#C9A227':'#B7332B'),(p4>0?'+':'')+f1(p4));
  const tw=A.et/scale*100, tg=G.et/scale*100;
  html+=row(`<b>${t('wf_tot')}</b>`,'',
    `<i style="left:0;width:${clamp(tw,0,100)}%;background:${ZC[zoneOf(A.et-G.et).cls]}"></i>
     <span class="targetmark" style="left:${clamp(tg,0,100)}%" data-l="${LANG==='ar'?'الهدف':'target'} ${f1(G.et)}"></span>`,
    `<b>${f1(A.et)}</b>`,'wftotal');
  $('wf').innerHTML=html;
}

function renderSteps(A,G,k){
  const r=(a,b,c)=>`<tr><td>${a}</td><td><b>${b}</b></td><td class="eqcell" style="font-size:11px;color:var(--ink-3);text-align:end">${c}</td></tr>`;
  $('stepsBody').innerHTML=
    r(t('st_twb'),f2(A.Twb)+' °C','Stull 2011')+
    r(t('st_thi'),f2(A.THI)+' °C','a·T_db + (1−a)·T_wb')+
    r(t('st_et02'),f2(A.et02)+' °C','THI + 0.042·T_db + 0.70')+
    r(t('st_dv'),(A.dv>=0?'−':'+')+f2(Math.abs(A.dv))+' °C','c·(d−T_db)·(v^e − 0.2^e)')+
    r(t('st_tr'),f2(G.Tr)+' °C','Ross '+(S.interp?'interpolated':'step')+' lookup')+
    r(t('st_tgt'),f2(G.et)+' °C','ET(T_Ross, 40%, 0.2 m/s)');
}

/* --- inverse solvers --- */
function vForTarget(target,k){
  // ET(v) = et02 - c(d-Tdb)(v^e - 0.2^e)  → solve for v
  const A=etOf(S.tdb,S.rh,0.2,k);
  const denom=k.c*(k.d-S.tdb);
  if(denom<=0) return null;
  const need=(A.et02-target)/denom + Math.pow(0.2,k.e);
  if(need<=0) return null;
  return Math.pow(need,1/k.e);
}
function tdbForTarget(target,k){
  let lo=5,hi=S.tdb;
  if(etOf(lo,S.rh,S.v,k).et>target) return null;
  for(let i=0;i<60;i++){const m=(lo+hi)/2; (etOf(m,S.rh,S.v,k).et>target)?hi=m:lo=m;}
  return (lo+hi)/2;
}
function coolOutcome(duty,eff,k){
  const Twb=twb(S.tdb,S.rh);
  const dT=duty*eff*(S.tdb-Twb);
  const Tout=S.tdb-dT;
  const Td=tdew(S.tdb,S.rh);
  const RHout=clamp(rhFromDew(Tout,Td),1,100);
  const E=etOf(Tout,RHout,S.v,k);
  return {dT,Tout,RHout,Td,et:E.et,Twb2:E.Twb};
}
function dutyForTarget(target,eff,k){
  let lo=0,hi=1;
  if(coolOutcome(1,eff,k).et>target) return null;
  for(let i=0;i<50;i++){const m=(lo+hi)/2; (coolOutcome(m,eff,k).et>target)?lo=m:hi=m;}
  return (lo+hi)/2;
}

function renderActions(A,G,dev,k){
  const out=[];
  const push=(n,h,p)=>out.push(`<div class="act" style="border-inline-start-color:${n}"><div class="ico">${out.length+1}</div><div><h4>${h}</h4><p>${p}</p></div></div>`);
  const N=x=>`<b class="num">${x}</b>`;

  if(dev<-3){
    push(ZC.cold,t('a_warm'),LANG==='ar'
      ?`الحرارة الفعّالة أقل من الهدف بـ ${N(f1(Math.abs(dev))+' °م')}. لبلوغ الهدف تحتاج حرارة جافة حوالي ${N(f1(G.Tr)+' °م')} عند الرطوبة الحالية، أو خفض سرعة الهواء إلى ${N(f1(clamp(vForTarget(G.et,k)||0.2,0.1,4))+' م/ث')}.`
      :`ET sits ${N(f1(Math.abs(dev))+' °C')} under target. Reaching it means about ${N(f1(G.Tr)+' °C')} dry bulb at the current humidity, or dropping air speed to ${N(f1(clamp(vForTarget(G.et,k)||0.2,0.1,4))+' m/s')}. Confirm with bird spread before you move anything.`);
  } else if(dev<0){
    push(ZC.ok,t('a_hold'),LANG==='ar'
      ?`الانحراف ${N(f1(dev)+' °م')} داخل النطاق المثالي. أعد القياس كل ساعتين خلال ذروة الحرارة، وعند نقاط مختلفة على طول العنبر لا عند الحساس فقط.`
      :`Deviation of ${N(f1(dev)+' °C')} is inside the window. Re-check every two hours through the hot part of the day, and at several points down the house — not just at the sensor.`);
  } else {
    const vNeed=vForTarget(G.et,k);
    if(vNeed===null){
      push(ZC.danger,t('a_nofix'),LANG==='ar'
        ?`الحرارة الجافة ${N(f1(S.tdb)+' °م')} بلغت أو تجاوزت حد تأثير الهواء ${N(f1(k.d)+' °م')}. عند هذا الحد تفقد المراوح قدرتها على التبريد ويصبح خفض الحرارة الجافة نفسها هو الحل الوحيد.`
        :`Dry bulb ${N(f1(S.tdb)+' °C')} has reached the air-effect threshold ${N(f1(k.d)+' °C')}. Above it, moving more air stops removing heat from the bird — only lowering dry bulb helps.`);
    } else if(vNeed<=3.5){
      push(ZC.watch,t('a_air'),LANG==='ar'
        ?`ارفع سرعة الهواء من ${N(f1(S.v)+' م/ث')} إلى ${N(f1(vNeed)+' م/ث')} لتصل إلى الهدف — بزيادة ${N('+'+f1(vNeed-S.v)+' م/ث')}. هذا هو أرخص إجراء وأسرعه أثراً.`
        :`Take air speed from ${N(f1(S.v)+' m/s')} to ${N(f1(vNeed)+' m/s')} and the deviation closes — an increase of ${N('+'+f1(vNeed-S.v)+' m/s')}. Cheapest and fastest lever you have.`);
    } else {
      push(ZC.stress,t('a_airmax'),LANG==='ar'
        ?`إغلاق الانحراف بالهواء وحده يتطلب ${N(f1(vNeed)+' م/ث')}، وهو فوق ما تحققه الأنظمة النفقية عملياً (2.5–3.5 م/ث). ارفع السرعة إلى أقصى المتاح واجمعها مع التبريد التبخيري.`
        :`Closing this on air alone needs ${N(f1(vNeed)+' m/s')}, above what tunnel systems realistically deliver (2.5–3.5 m/s). Go to maximum velocity and combine it with pad cooling.`);
    }
    const tNeed=tdbForTarget(G.et,k);
    if(tNeed!==null){
      push(ZC.stress,t('a_temp'),LANG==='ar'
        ?`عند سرعة الهواء الحالية، الحرارة الجافة التي تحقق الهدف هي ${N(f1(tNeed)+' °م')} — أي خفض ${N(f1(S.tdb-tNeed)+' °م')} من ${f1(S.tdb)} °م.`
        :`At the current air speed, target is met at ${N(f1(tNeed)+' °C')} dry bulb — a drop of ${N(f1(S.tdb-tNeed)+' °C')} from ${f1(S.tdb)} °C.`);
    }
    if(S.on){
      const dNeed=dutyForTarget(G.et,S.eff,k);
      const duty=S.ontime/Math.max(1,S.ontime+S.offtime);
      if(dNeed!==null){
        const off=Math.max(0,Math.round(S.ontime/dNeed-S.ontime));
        push(ZC.watch,t('a_duty'),LANG==='ar'
          ?`نسبة التشغيل الحالية ${N((duty*100).toFixed(1)+'%')}. لبلوغ الهدف تحتاج ${N((dNeed*100).toFixed(1)+'%')} — أي ${N(S.ontime+' ث تشغيل / '+off+' ث إيقاف')} بنفس كفاءة الخلايا ${(S.eff*100).toFixed(0)}%.`
          :`Duty cycle is ${N((duty*100).toFixed(1)+'%')} now. Target needs ${N((dNeed*100).toFixed(1)+'%')} — roughly ${N(S.ontime+' s on / '+off+' s off')} at the same ${(S.eff*100).toFixed(0)}% pad efficiency.`);
      } else {
        push(ZC.danger,t('a_duty'),LANG==='ar'
          ?`حتى التشغيل المستمر للخلايا بكفاءة ${N((S.eff*100).toFixed(0)+'%')} لا يبلغ الهدف عند ${N(f1(S.rh)+'%')} رطوبة. الرطوبة نفسها هي القيد.`
          :`Even continuous pad operation at ${N((S.eff*100).toFixed(0)+'%')} efficiency will not reach target at ${N(f1(S.rh)+'%')} RH. Humidity is the binding constraint here, not pad capacity.`);
      }
    }
  }
  $('acts').innerHTML=out.join('');
}

function renderCooling(A,G,k){
  const duty=S.on?S.ontime/Math.max(1,S.ontime+S.offtime):0;
  const C=coolOutcome(duty,S.eff,k);
  const gain=A.et-C.et;
  const devAfter=C.et-G.et;
  $('dutyHint').textContent=(LANG==='ar'?'نسبة التشغيل ':'Duty cycle ')+(duty*100).toFixed(1)+'%';
  const cell=(k2,v,col)=>`<div><div class="k">${k2}</div><div class="v" ${col?`style="color:${col}"`:''}>${v}</div></div>`;
  $('coolCells').innerHTML=
    cell(t('cool_duty'),(duty*100).toFixed(1)+'<small style="font-size:.5em">%</small>')+
    cell(t('cool_dt'),'−'+f1(C.dT)+'<small style="font-size:.5em">°C</small>')+
    cell(t('cool_rh'),f1(C.RHout)+'<small style="font-size:.5em">%</small>')+
    cell(t('cool_before'),f1(A.et)+'<small style="font-size:.5em">°C</small>',ZC[zoneOf(A.et-G.et).cls])+
    cell(t('cool_after'),f1(C.et)+'<small style="font-size:.5em">°C</small>',ZC[zoneOf(devAfter).cls])+
    cell(t('cool_gain'),(gain>=0?'−':'+')+f1(Math.abs(gain))+'<small style="font-size:.5em">°C</small>');
  let w='';
  if(C.RHout>80) w=LANG==='ar'
    ?`الرطوبة بعد الخلايا تصل إلى ${f1(C.RHout)}% — فوق 80% يفقد التبريد التبخيري أثره بوضوح ويبدأ الطائر في فقد قدرته على التخلص من الحرارة باللهاث. راجع نسبة التشغيل.`
    :`Post-pad RH reaches ${f1(C.RHout)}%. Above 80% the evaporative effect falls away sharply and the bird loses its own evaporative route through panting. Reconsider the duty cycle.`;
  else if(!S.on) w=LANG==='ar'?'التبريد متوقف — الأرقام أعلاه تعرض الحالة بدون تبريد.':'Cooling is off — the figures above show the house without pads running.';
  $('coolWarn').innerHTML=w?`<div class="warn">${w}</div>`:'';
}

/* ===================== HOUSE SCAN ===================== */
function rowCalc(r){
  const k=K();
  const A=etOf(r.tdb,r.rh,r.v,k), G=targetET(r.age,k,S.interp);
  return {...A,tgt:G.et,dev:A.et-G.et};
}
function renderScan(){
  let html='';
  ROWS.forEach((r,i)=>{
    const c=rowCalc(r), z=zoneOf(c.dev);
    const inp=(f,st,mn,mx)=>`<input type="number" data-i="${i}" data-f="${f}" value="${r[f]}" step="${st}" min="${mn}" max="${mx}">`;
    html+=`<tr>
      <td><input class="name" data-i="${i}" data-f="n" value="${r.n}"></td>
      <td${r.age>27?' title="past Ross table — day 27 reference" style="color:'+ZC.watch+'"':''}>${inp('age',1,0,60)}</td><td>${inp('tdb',0.1,10,48)}</td>
      <td>${inp('rh',1,5,100)}</td><td>${inp('v',0.1,0,5)}</td>
      <td style="color:var(--ink-3)">${f1(c.Twb)}</td>
      <td><b>${f1(c.et)}</b></td><td style="color:var(--ink-3)">${f1(c.tgt)}</td>
      <td style="color:${ZC[z.cls]};font-weight:600">${c.dev>0?'+':''}${f1(c.dev)}</td>
      <td style="text-align:start;font-family:var(--body);font-size:12px"><span class="dot" style="background:${ZC[z.cls]}"></span>${t(z.key)}</td>
      <td class="noprint"><button class="xbtn" data-del="${i}" aria-label="remove">×</button></td>
    </tr>`;
  });
  $('scanBody').innerHTML=html;
  renderScanSummary();
}
function renderScanSummary(){
  if(ROWS.length){
    const calc=ROWS.map(r=>({r,c:rowCalc(r)}));
    const worst=calc.reduce((a,b)=>b.c.dev>a.c.dev?b:a);
    const okN=calc.filter(x=>x.c.dev<2).length;
    const badN=calc.length-okN;
    const z=zoneOf(worst.c.dev);
    $('scanSummary').innerHTML=
      `<div style="display:flex;gap:20px;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--rule-2)">
        <div><div class="k mono" style="font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink-3)">${t('worst')}</div>
        <div class="mono" style="font-size:20px;font-weight:600;color:${ZC[z.cls]}">${worst.r.n} · ${worst.c.dev>0?'+':''}${f1(worst.c.dev)} °C</div></div>
        <div><div class="k mono" style="font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink-3)">${t('ok_n')}</div>
        <div class="mono" style="font-size:20px;font-weight:600;color:${ZC.ok}">${okN}</div></div>
        <div><div class="k mono" style="font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink-3)">${t('warn_n')}</div>
        <div class="mono" style="font-size:20px;font-weight:600;color:${badN?ZC.stress:'var(--ink-3)'}">${badN}</div></div>
      </div>`;
  } else $('scanSummary').innerHTML='';
}

/* ===================== REFERENCE ===================== */
function heatColor(v){
  // 18 °C → cool, 36 °C → hot, on the thermal ramp
  const stops=[[18,'#3E8FA8'],[24,'#2E8B62'],[28,'#C9A227'],[32,'#D9752B'],[36,'#B7332B']];
  if(v<=stops[0][0])return stops[0][1];
  if(v>=stops[4][0])return stops[4][1];
  for(let i=0;i<4;i++){
    if(v<=stops[i+1][0]){
      const t2=(v-stops[i][0])/(stops[i+1][0]-stops[i][0]);
      const c1=stops[i][1].match(/\w\w/g).map(h=>parseInt(h,16));
      const c2=stops[i+1][1].match(/\w\w/g).map(h=>parseInt(h,16));
      return '#'+c1.map((c,j)=>Math.round(c+(c2[j]-c)*t2).toString(16).padStart(2,'0')).join('');
    }
  }
  return stops[4][1];
}
function renderRef(){
  const k=K();
  const cur=ROSS.age.reduce((a,b)=>(S.age>=b?b:a),0);
  let html='';
  ROSS.age.forEach((a,i)=>{
    const cols=[ROSS.rh40[i],ROSS.rh50[i],ROSS.rh60[i],ROSS.rh70[i],ROSS.rh80[i]];
    const tgt=k.a*ROSS.rh40[i]+(1-k.a)*twb(ROSS.rh40[i],40)+0.042*ROSS.rh40[i]+0.70;
    html+=`<tr class="${a===cur?'hl':''}"><td>${a===0?(LANG==='ar'?'يوم واحد (0)':'Day one (0)'):a}</td>`;
    cols.forEach(v=>{html+=`<td style="background:${heatColor(v)}">${f1(v)}</td>`;});
    html+=`<td style="background:var(--panel);color:var(--petrol);font-weight:600">${f1(tgt)}</td>
           <td style="background:var(--panel);color:var(--ink-3)">↓${f1(cols[0]-cols[4])} °C</td></tr>`;
  });
  $('refBody').innerHTML=html;
}

/* ===================== WIRING ===================== */
function bindPair(numId,rngId,key,dec){
  const n=$(numId),r=$(rngId);
  const set=v=>{S[key]=dec?parseFloat(v):parseInt(v,10);
    if(isNaN(S[key]))S[key]=parseFloat(n.min)||0;
    n.value=S[key];r.value=S[key];render();};
  n.addEventListener('input',e=>{const v=parseFloat(e.target.value); if(!isNaN(v)){S[key]=v;r.value=v;render();}});
  n.addEventListener('change',e=>set(clamp(parseFloat(e.target.value)||0,parseFloat(n.min),parseFloat(n.max))));
  r.addEventListener('input',e=>{S[key]=parseFloat(e.target.value);n.value=S[key];render();});
}
bindPair('i_age','r_age','age',false);
bindPair('i_tdb','r_tdb','tdb',true);
bindPair('i_rh','r_rh','rh',true);
bindPair('i_v','r_v','v',true);

[['c_ontime','ontime'],['c_offtime','offtime'],['c_eff','eff'],
 ['k_a','a'],['k_c','c'],['k_d','d'],['k_e','e']].forEach(([id,key])=>{
  $(id).addEventListener('input',e=>{const v=parseFloat(e.target.value);if(!isNaN(v)){S[key]=v;render();}});
});
$('c_on').addEventListener('change',e=>{S.on=e.target.checked;$('coolFields').style.opacity=S.on?1:.45;render();});
$('k_interp').addEventListener('change',e=>{S.interp=e.target.checked;render();});
$('resetBtn').addEventListener('click',()=>{
  Object.assign(S,{age:7,tdb:34,rh:60,v:1.8,on:true,ontime:4,offtime:90,eff:0.7,a:0.75,c:0.15,d:41,e:1,interp:false});
  ['i_age','r_age'].forEach(i=>$(i).value=S.age);['i_tdb','r_tdb'].forEach(i=>$(i).value=S.tdb);
  ['i_rh','r_rh'].forEach(i=>$(i).value=S.rh);['i_v','r_v'].forEach(i=>$(i).value=S.v);
  $('c_ontime').value=4;$('c_offtime').value=90;$('c_eff').value=0.7;
  $('k_a').value=.75;$('k_c').value=.15;$('k_d').value=41;$('k_e').value=1;
  $('c_on').checked=true;$('k_interp').checked=false;$('coolFields').style.opacity=1;render();
});

$('scanBody').addEventListener('input',e=>{
  const el=e.target; if(!el.dataset.f)return;
  const i=+el.dataset.i,f=el.dataset.f;
  ROWS[i][f]= f==='n'? el.value : (parseFloat(el.value)||0);
  if(f!=='n'){ // update only computed cells to keep focus
    const c=rowCalc(ROWS[i]),z=zoneOf(c.dev),tds=el.closest('tr').children;
    tds[5].textContent=f1(c.Twb); tds[6].innerHTML='<b>'+f1(c.et)+'</b>'; tds[7].textContent=f1(c.tgt);
    tds[8].textContent=(c.dev>0?'+':'')+f1(c.dev); tds[8].style.color=ZC[z.cls];
    tds[9].innerHTML=`<span class="dot" style="background:${ZC[z.cls]}"></span>${t(z.key)}`;
    renderScanSummary();
  }
});

$('scanBody').addEventListener('click',e=>{
  const b=e.target.closest('[data-del]'); if(!b)return;
  ROWS.splice(+b.dataset.del,1); renderScan();
});
$('addRow').addEventListener('click',()=>{ROWS.push({n:'H-'+(ROWS.length+1),age:S.age,tdb:S.tdb,rh:S.rh,v:S.v});renderScan();});
$('useCurrent').addEventListener('click',()=>{ROWS.push({n:(LANG==='ar'?'قراءة ':'Reading ')+(ROWS.length+1),age:S.age,tdb:S.tdb,rh:S.rh,v:S.v});renderScan();});
$('sortDev').addEventListener('click',()=>{ROWS.sort((a,b)=>rowCalc(b).dev-rowCalc(a).dev);renderScan();});
$('expCsv').addEventListener('click',()=>{
  const head=['House','Age_days','T_db_C','RH_pct','v_ms','T_wb_C','ET_C','Target_ET_C','Deviation_C','Status'];
  const lines=[head.join(',')].concat(ROWS.map(r=>{const c=rowCalc(r);
    return [r.n,r.age,r.tdb,r.rh,r.v,f2(c.Twb),f2(c.et),f2(c.tgt),f2(c.dev),T.en[zoneOf(c.dev).key]].join(',');}));
  const blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='house-scan-'+new Date().toISOString().slice(0,10)+'.csv';a.click();URL.revokeObjectURL(a.href);
});
$('printBtn').addEventListener('click',()=>window.print());
$('langBtn').addEventListener('click',()=>{
  LANG=LANG==='en'?'ar':'en';
  const html=document.documentElement;
  html.lang=LANG; html.dir=LANG==='ar'?'rtl':'ltr';
  $('langBtn').textContent=LANG==='en'?'العربية':'English';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k2=el.dataset.i18n; el.innerHTML=LANG==='ar'?(AR[k2]||EN[k2]):EN[k2];
  });
  render();
});
render();
