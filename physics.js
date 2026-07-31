/* Minimal SVG line chart renderer (no dependencies)
   Effective Temperature Console — Bjerg et al. (2017) x Ross 308
*/

/* ===================== CHARTS ===================== */
function lineChart(el,opts){
  const W=560,H=260,m={t:16,r:14,b:34,l:44};
  const xs=v=>m.l+(v-opts.x0)/(opts.x1-opts.x0)*(W-m.l-m.r);
  const ys=v=>H-m.b-(v-opts.y0)/(opts.y1-opts.y0)*(H-m.t-m.b);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.aria||''}">`;
  for(let i=0;i<=4;i++){
    const y=m.t+i*(H-m.t-m.b)/4, val=opts.y1-i*(opts.y1-opts.y0)/4;
    s+=`<line class="gl" x1="${m.l}" y1="${y}" x2="${W-m.r}" y2="${y}"/>`;
    s+=`<text class="axt" x="${m.l-6}" y="${y+3}" text-anchor="end">${val.toFixed(0)}</text>`;
  }
  for(let i=0;i<=4;i++){
    const x=m.l+i*(W-m.l-m.r)/4, val=opts.x0+i*(opts.x1-opts.x0)/4;
    s+=`<text class="axt" x="${x}" y="${H-m.b+15}" text-anchor="middle">${opts.xf?opts.xf(val):val.toFixed(1)}</text>`;
  }
  (opts.zones||[]).forEach(z=>{
    const y1=ys(Math.min(z.hi,opts.y1)),y2=ys(Math.max(z.lo,opts.y0));
    if(y2>y1) s+=`<rect x="${m.l}" y="${y1}" width="${W-m.l-m.r}" height="${y2-y1}" fill="${z.c}" opacity=".10"/>`;
  });
  s+=`<line class="ax" x1="${m.l}" y1="${H-m.b}" x2="${W-m.r}" y2="${H-m.b}"/>`;
  s+=`<line class="ax" x1="${m.l}" y1="${m.t}" x2="${m.l}" y2="${H-m.b}"/>`;
  (opts.series||[]).forEach(se=>{
    const d=se.pts.map((p,i)=>(i?'L':'M')+xs(p[0]).toFixed(1)+' '+ys(clamp(p[1],opts.y0,opts.y1)).toFixed(1)).join(' ');
    s+=`<path d="${d}" fill="none" stroke="${se.c}" stroke-width="${se.w||2}" stroke-dasharray="${se.dash||''}" stroke-linejoin="round"/>`;
  });
  (opts.marks||[]).forEach(mk=>{
    s+=`<circle cx="${xs(mk.x)}" cy="${ys(clamp(mk.y,opts.y0,opts.y1))}" r="4.5" fill="${mk.c}" stroke="#fff" stroke-width="1.6"/>`;
    if(mk.l)s+=`<text class="axt" x="${xs(mk.x)+8}" y="${ys(clamp(mk.y,opts.y0,opts.y1))-7}" fill="${mk.c}" font-weight="600">${mk.l}</text>`;
  });
  s+=`<text class="axl" x="${W-m.r}" y="${H-4}" text-anchor="end">${opts.xl||''}</text>`;
  s+=`<text class="axl" x="${m.l}" y="${m.t-5}">${opts.yl||'ET °C'}</text>`;
  s+='</svg>';
  el.innerHTML=s;
}

function renderCharts(A,G,k){
  const zb=[{lo:-99,hi:G.et,c:'#3E8FA8'},{lo:G.et,hi:G.et+2,c:'#C9A227'},
            {lo:G.et+2,hi:G.et+4,c:'#D9752B'},{lo:G.et+4,hi:99,c:'#B7332B'}];
  // ET vs v
  const pv=[];for(let v=0;v<=4.001;v+=0.05)pv.push([v,etOf(S.tdb,S.rh,v,k).et]);
  const yv=pv.map(p=>p[1]).concat([G.et]);
  lineChart($('ch_v'),{x0:0,x1:4,y0:Math.floor(Math.min(...yv)-1),y1:Math.ceil(Math.max(...yv)+1),
    xl:LANG==='ar'?'م/ث':'m/s',zones:zb,
    series:[{pts:pv,c:'#0F3B3F'},{pts:[[0,G.et],[4,G.et]],c:'#2E8B62',w:1.5,dash:'5 4'}],
    marks:[{x:S.v,y:A.et,c:ZC[zoneOf(A.et-G.et).cls],l:f1(A.et)}],xf:v=>v.toFixed(1)});
  // ET vs RH
  const pr=[];for(let r=10;r<=100.001;r+=2)pr.push([r,etOf(S.tdb,r,S.v,k).et]);
  const yr=pr.map(p=>p[1]).concat([G.et]);
  lineChart($('ch_rh'),{x0:10,x1:100,y0:Math.floor(Math.min(...yr)-1),y1:Math.ceil(Math.max(...yr)+1),
    xl:'RH %',zones:zb,
    series:[{pts:pr,c:'#0F3B3F'},{pts:[[10,G.et],[100,G.et]],c:'#2E8B62',w:1.5,dash:'5 4'}],
    marks:[{x:S.rh,y:A.et,c:ZC[zoneOf(A.et-G.et).cls],l:f1(A.et)}],xf:v=>v.toFixed(0)});
  // ET vs age
  const pa=[],pt=[];
  for(let a=0;a<=42;a++){pa.push([a,A.et]);pt.push([a,targetET(a,k,S.interp).et]);}
  const ya=[A.et].concat(pt.map(p=>p[1]));
  lineChart($('ch_age'),{x0:0,x1:42,y0:Math.floor(Math.min(...ya)-1),y1:Math.ceil(Math.max(...ya)+1),
    xl:LANG==='ar'?'يوم':'days',
    series:[{pts:pt,c:'#2E8B62',w:2},{pts:pa,c:'#0F3B3F',w:1.5,dash:'5 4'}],
    marks:[{x:S.age,y:A.et,c:ZC[zoneOf(A.et-G.et).cls],l:f1(A.et)},{x:S.age,y:G.et,c:'#2E8B62',l:f1(G.et)}],
    xf:v=>v.toFixed(0)});
}
