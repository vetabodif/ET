:root{
  --paper:#E9EDEC; --panel:#FFFFFF; --panel-2:#F4F7F6;
  --ink:#10201E; --ink-2:#4A5C59; --ink-3:#7C8D8A;
  --rule:#C6D0CE; --rule-2:#DDE4E3;
  --petrol:#0F3B3F; --petrol-2:#17565B;
  --cold:#3E8FA8; --ok:#2E8B62; --watch:#C9A227; --stress:#D9752B; --danger:#B7332B;
  --disp:'Archivo','Helvetica Neue',Arial,sans-serif;
  --body:'IBM Plex Sans','Segoe UI',system-ui,sans-serif;
  --mono:'IBM Plex Mono','SF Mono',Consolas,monospace;
  --r:3px;
}
html[dir="rtl"] body{font-family:'IBM Plex Sans Arabic',var(--body);}
html[dir="rtl"] .mono{font-family:var(--mono);}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  background:var(--paper); color:var(--ink); font-family:var(--body);
  font-size:15px; line-height:1.5; -webkit-font-smoothing:antialiased;
}
.mono{font-family:var(--mono); font-variant-numeric:tabular-nums; font-feature-settings:"tnum" 1}
.ltr,.wfrow .lab em,.wfrow .num,.rcell .v,.eqcell,.bandticks span,.cool2 .v,.wfscale span{direction:ltr;unicode-bidi:isolate}
html[dir="rtl"] .rcell .v,html[dir="rtl"] .wfrow .num,html[dir="rtl"] .cool2 .v{text-align:right}
html[dir="rtl"] .eqcell{text-align:left}
.wrap{max-width:1240px;margin:0 auto;padding:0 20px 80px}

/* ---------- masthead ---------- */
.mast{border-bottom:1px solid var(--rule);background:var(--petrol);color:#DDE9E7}
.mast-in{max-width:1240px;margin:0 auto;padding:22px 20px 20px;display:flex;gap:24px;align-items:flex-end;flex-wrap:wrap}
.mast h1{
  font-family:var(--disp);font-weight:800;font-size:clamp(26px,4.4vw,44px);
  letter-spacing:-.025em;line-height:.98;margin:6px 0 0;color:#FFF;text-transform:uppercase;
}
.eyebrow{
  font-family:var(--mono);font-size:10.5px;letter-spacing:.19em;text-transform:uppercase;
  color:#7FB3AE;font-weight:500;
}
.mast p.sub{margin:8px 0 0;color:#A9C6C2;font-size:14px;max-width:52ch}
.mast-tools{margin-inline-start:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.tbtn{
  font-family:var(--mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;
  background:transparent;color:#9FC4C0;border:1px solid #2C6266;padding:7px 12px;border-radius:var(--r);
  cursor:pointer;transition:.15s
}
.tbtn:hover{background:#17565B;color:#fff;border-color:#3C8085}
.tbtn[aria-pressed="true"]{background:#DDE9E7;color:var(--petrol);border-color:#DDE9E7;font-weight:600}
.tbtn:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--stress);outline-offset:2px}

/* ---------- section furniture ---------- */
.sec{margin-top:34px}
.sec-head{display:flex;align-items:baseline;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:7px;margin-bottom:16px;flex-wrap:wrap}
.sec-head h2{font-family:var(--disp);font-weight:700;font-size:17px;letter-spacing:-.01em;margin:0;text-transform:uppercase}
.sec-head .tag{font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3);margin-inline-start:auto}
.card{background:var(--panel);border:1px solid var(--rule);border-radius:var(--r)}
.pad{padding:16px 18px}

/* ---------- console grid ---------- */
.console{display:grid;grid-template-columns:330px minmax(0,1fr);gap:18px;align-items:start}
@media(max-width:900px){.console{grid-template-columns:1fr}}

/* ---------- controls ---------- */
.ctrl{padding:14px 16px;border-bottom:1px solid var(--rule-2)}
.ctrl:last-child{border-bottom:0}
.ctrl-top{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.ctrl label{font-size:12.5px;font-weight:600;color:var(--ink-2);letter-spacing:.01em}
.ctrl .unit{font-family:var(--mono);font-size:10px;color:var(--ink-3);letter-spacing:.1em;text-transform:uppercase}
.numbox{display:flex;align-items:center;gap:0;border:1px solid var(--rule);border-radius:var(--r);overflow:hidden;background:var(--panel-2)}
.numbox input{
  width:66px;border:0;background:transparent;padding:5px 7px;text-align:end;
  font-family:var(--mono);font-size:15px;font-weight:600;color:var(--petrol);
}
.numbox input::-webkit-outer-spin-button,.numbox input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.numbox input[type=number]{-moz-appearance:textfield}
input[type=range]{width:100%;margin:9px 0 2px;accent-color:var(--petrol);height:20px}
.hint{font-size:11.5px;color:var(--ink-3);margin-top:2px}
.grp-title{
  font-family:var(--mono);font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:#fff;
  background:var(--petrol);padding:7px 16px;
}
details.coef>summary{
  font-family:var(--mono);font-size:10.5px;letter-spacing:.13em;text-transform:uppercase;
  padding:10px 16px;cursor:pointer;color:var(--ink-2);background:var(--panel-2);border-top:1px solid var(--rule-2)
}
details.coef>summary:hover{color:var(--petrol)}
.mini{display:grid;grid-template-columns:1fr 84px;gap:8px;align-items:center;padding:6px 16px;font-size:12.5px}
.mini input{width:100%;border:1px solid var(--rule);border-radius:var(--r);padding:4px 6px;text-align:end;font-family:var(--mono);font-size:13px;background:var(--panel-2)}
.switchrow{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--rule-2)}
.switchrow label{font-size:12.5px;font-weight:600;color:var(--ink-2);cursor:pointer}
input[type=checkbox]{accent-color:var(--petrol);width:16px;height:16px;cursor:pointer}

/* ---------- readout ---------- */
.readout{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--rule);border:1px solid var(--rule);border-radius:var(--r) var(--r) 0 0;overflow:hidden}
@media(max-width:620px){.readout{grid-template-columns:1fr 1fr}}
.rcell{background:var(--panel);padding:14px 16px}
.rcell .k{font-family:var(--mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)}
.rcell .v{font-family:var(--mono);font-size:clamp(28px,4.5vw,38px);font-weight:600;line-height:1.05;margin-top:5px;letter-spacing:-.02em}
.rcell .v small{font-size:.42em;font-weight:500;color:var(--ink-3);letter-spacing:0}
.rcell.hero{background:var(--petrol)}
.rcell.hero .k{color:#7FB3AE}
.rcell.hero .v{color:#fff}
.rcell.hero .v small{color:#8FBAB6}

/* ---------- zone band ---------- */
.band-wrap{background:var(--panel);border:1px solid var(--rule);border-top:0;border-radius:0 0 var(--r) var(--r);padding:16px 18px 12px}
.statusline{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.pill{
  font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:600;
  padding:5px 11px;border-radius:100px;color:#fff
}
.statustext{font-size:13.5px;color:var(--ink-2);flex:1;min-width:200px}
.band{position:relative;height:26px;display:flex;border-radius:2px;overflow:hidden}
.band i{flex:1;display:block}
.band .z0{background:var(--cold)}.band .z1{background:var(--ok)}.band .z2{background:var(--watch)}
.band .z3{background:var(--stress)}.band .z4{background:var(--danger)}
.needle{position:absolute;top:-6px;bottom:-6px;width:2px;background:var(--ink);transition:left .28s cubic-bezier(.4,0,.2,1)}
.needle::after{
  content:'';position:absolute;top:-5px;left:50%;transform:translateX(-50%);
  border-inline-start:5px solid transparent;border-inline-end:5px solid transparent;border-top:6px solid var(--ink)
}
.bandticks{display:flex;margin-top:6px}
.bandticks span{flex:1;text-align:center;font-family:var(--mono);font-size:9.5px;letter-spacing:.07em;color:var(--ink-3);text-transform:uppercase;line-height:1.25}
@media(max-width:640px){.bandticks span{font-size:8px;letter-spacing:.02em;padding:0 2px}}

/* ---------- waterfall ---------- */
.wf{display:flex;flex-direction:column;gap:9px;margin-top:4px}
.wfrow{display:grid;grid-template-columns:170px minmax(0,1fr) 72px;gap:12px;align-items:center;font-size:12.5px}
@media(max-width:620px){.wfrow{grid-template-columns:120px minmax(0,1fr) 62px;gap:8px;font-size:11.5px}}
.wfrow .lab{color:var(--ink-2);line-height:1.25}
.wfrow .lab em{display:block;font-family:var(--mono);font-size:10px;color:var(--ink-3);font-style:normal;letter-spacing:.04em}
.wfbar{height:22px;background:var(--panel-2);border:1px solid var(--rule-2);position:relative;border-radius:2px}
.wfbar i{position:absolute;top:0;bottom:0;display:block;transition:.3s cubic-bezier(.4,0,.2,1)}
.wfrow .num{font-family:var(--mono);font-size:13.5px;font-weight:600;text-align:end}
.wftotal{border-top:1.5px solid var(--ink);padding-top:9px;margin-top:3px}
.wfscale{display:flex;justify-content:space-between;font-family:var(--mono);font-size:9.5px;color:var(--ink-3);margin-top:4px;padding-inline-start:182px}
@media(max-width:620px){.wfscale{padding-inline-start:128px}}
.targetmark{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--petrol);z-index:3}
.targetmark::before{content:attr(data-l);position:absolute;top:-15px;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:9px;letter-spacing:.08em;color:var(--petrol);white-space:nowrap}

/* ---------- generic tables ---------- */
table{width:100%;border-collapse:collapse;font-size:13px}
th{
  font-family:var(--mono);font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--ink-3);
  text-align:end;padding:9px 8px;border-bottom:1.5px solid var(--ink);font-weight:500;white-space:nowrap
}
th:first-child,td:first-child{text-align:start}
td{padding:8px;border-bottom:1px solid var(--rule-2);text-align:end;font-family:var(--mono);font-variant-numeric:tabular-nums}
td:first-child{font-family:var(--body);font-weight:500}
tbody tr:hover{background:var(--panel-2)}
.tscroll{overflow-x:auto;-webkit-overflow-scrolling:touch}

/* ---------- house scan ---------- */
.scan input{
  width:100%;border:1px solid transparent;background:transparent;padding:4px 5px;text-align:end;
  font-family:var(--mono);font-size:13px;border-radius:2px;color:var(--ink)
}
.scan input:hover{border-color:var(--rule)}
.scan input:focus{border-color:var(--petrol);background:#fff;outline:none}
.scan input.name{text-align:start;font-family:var(--body);font-weight:500}
.scan td{padding:3px 6px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:6px;vertical-align:1px}
.xbtn{border:0;background:transparent;color:var(--ink-3);cursor:pointer;font-size:16px;line-height:1;padding:3px 6px;border-radius:2px}
.xbtn:hover{color:var(--danger);background:#F6E4E2}
.bar{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.btn{
  font-family:var(--mono);font-size:11px;letter-spacing:.09em;text-transform:uppercase;font-weight:500;
  background:var(--petrol);color:#fff;border:1px solid var(--petrol);padding:8px 14px;border-radius:var(--r);cursor:pointer;transition:.15s
}
.btn:hover{background:var(--petrol-2);border-color:var(--petrol-2)}
.btn.ghost{background:transparent;color:var(--petrol)}
.btn.ghost:hover{background:var(--panel-2);color:var(--petrol)}

/* ---------- action list ---------- */
.acts{display:grid;gap:10px}
.act{display:grid;grid-template-columns:26px minmax(0,1fr);gap:12px;padding:12px 14px;background:var(--panel-2);border-inline-start:3px solid var(--rule);border-radius:0 var(--r) var(--r) 0}
.act .ico{font-family:var(--mono);font-size:11px;font-weight:600;color:var(--ink-3);padding-top:1px}
.act h4{margin:0 0 3px;font-size:13.5px;font-weight:600}
.act p{margin:0;font-size:12.5px;color:var(--ink-2);line-height:1.45}
.act b.num{font-family:var(--mono);font-weight:600;color:var(--petrol)}

/* ---------- charts ---------- */
.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}
.chart h3{font-family:var(--disp);font-size:12.5px;font-weight:600;margin:0 0 2px;text-transform:uppercase;letter-spacing:.03em}
.chart .cap{font-size:11.5px;color:var(--ink-3);margin:0 0 10px}
svg{display:block;width:100%;height:auto}
.gl{stroke:var(--rule-2);stroke-width:1}
.ax{stroke:var(--ink-2);stroke-width:1}
.axt{font-family:var(--mono);font-size:9px;fill:var(--ink-3)}
.axl{font-family:var(--mono);font-size:8.5px;fill:var(--ink-3);letter-spacing:.1em;text-transform:uppercase}

/* ---------- cooling ---------- */
.cool2{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:1px;background:var(--rule)}
.cool2 div{background:var(--panel);padding:13px 15px}
.cool2 .k{font-family:var(--mono);font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink-3)}
.cool2 .v{font-family:var(--mono);font-size:24px;font-weight:600;margin-top:4px}
.arrowcell{display:flex;align-items:center;justify-content:center;font-size:22px;color:var(--ink-3)}
.warn{background:#FBF2E0;border:1px solid #E3CD8E;border-radius:var(--r);padding:11px 14px;font-size:12.5px;color:#6B5310;margin-top:12px}

/* ---------- ref heat ---------- */
.heat td{color:#fff;font-weight:500;border-bottom:1px solid rgba(255,255,255,.35)}
.heat td:first-child{color:var(--ink);background:var(--panel)!important;font-family:var(--mono)}
.heat tr.hl td:first-child{background:var(--petrol)!important;color:#fff!important;font-weight:700}
.heat tr.hl td{box-shadow:inset 0 2px 0 var(--petrol),inset 0 -2px 0 var(--petrol)}

/* ---------- footer ---------- */
.src{margin-top:38px;padding-top:16px;border-top:1px solid var(--rule);font-size:11.5px;color:var(--ink-3);line-height:1.7}
.src b{color:var(--ink-2);font-weight:600}
.src a{color:var(--petrol-2)}

@media print{
  .mast{background:#fff;color:#000;border-bottom:2px solid #000}
  .mast h1,.mast .eyebrow,.mast p.sub{color:#000}
  .mast-tools,.bar,.noprint{display:none!important}
  body{background:#fff;font-size:11px}
  .rcell.hero{background:#fff}.rcell.hero .k,.rcell.hero .v{color:#000}
  .sec{page-break-inside:avoid}
  .card{border-color:#999}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
