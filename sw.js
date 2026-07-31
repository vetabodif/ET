<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Effective Temperature Console — Broiler Houses</title>
<meta name="description" content="Effective temperature for broiler houses: dry bulb, humidity and air speed resolved into one number and checked against Ross 308 age targets. Bjerg et al. (2017) model with Stull (2011) wet bulb.">
<meta name="theme-color" content="#0F3B3F">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon.svg">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/app.css">
</head>
<body>
<header class="mast">
  <div class="mast-in">
    <div>
      <div class="eyebrow" data-i18n="eyebrow">Bjerg et al. 2017 × Ross 308 targets × Stull 2011</div>
      <h1 data-i18n="title">Effective Temperature</h1>
      <p class="sub" data-i18n="sub">What the bird actually feels — dry bulb, humidity and air speed resolved into one number, checked against the Ross target for its age.</p>
    </div>
    <div class="mast-tools">
      <button class="tbtn" id="langBtn" type="button">العربية</button>
      <button class="tbtn" id="printBtn" type="button" data-i18n="print">Print report</button>
    </div>
  </div>
</header>

<div class="wrap">
  <!-- ============ CONSOLE ============ -->
  <section class="sec" id="s-console">
    <div class="sec-head">
      <h2 data-i18n="h_live">Live reading</h2>
      <span class="tag" data-i18n="t_live">Section A — single house</span>
    </div>
    <div class="console">
      <!-- inputs -->
      <div class="card" id="inputs">
        <div class="grp-title" data-i18n="g_measured">Measured in the house</div>
        <div class="ctrl">
          <div class="ctrl-top"><label for="i_age" data-i18n="l_age">Bird age</label>
            <span class="numbox"><input type="number" id="i_age" value="7" min="0" max="60" step="1"><span class="unit" style="padding-inline-end:8px" data-i18n="u_day">days</span></span></div>
          <input type="range" id="r_age" value="7" min="0" max="60" step="1" aria-label="Bird age">
          <div class="hint" id="ageHint"></div>
        </div>
        <div class="ctrl">
          <div class="ctrl-top"><label for="i_tdb" data-i18n="l_tdb">Dry-bulb temperature</label>
            <span class="numbox"><input type="number" id="i_tdb" value="34" min="10" max="48" step="0.1"><span class="unit" style="padding-inline-end:8px">°C</span></span></div>
          <input type="range" id="r_tdb" value="34" min="10" max="48" step="0.1" aria-label="Dry bulb temperature">
          <div class="hint" data-i18n="h_tdb">Controller or sensor at bird level</div>
        </div>
        <div class="ctrl">
          <div class="ctrl-top"><label for="i_rh" data-i18n="l_rh">Relative humidity</label>
            <span class="numbox"><input type="number" id="i_rh" value="60" min="5" max="100" step="1"><span class="unit" style="padding-inline-end:8px">%</span></span></div>
          <input type="range" id="r_rh" value="60" min="5" max="100" step="1" aria-label="Relative humidity">
          <div class="hint" data-i18n="h_rh">Same sensor, same moment</div>
        </div>
        <div class="ctrl">
          <div class="ctrl-top"><label for="i_v" data-i18n="l_v">Air speed on the bird</label>
            <span class="numbox"><input type="number" id="i_v" value="1.8" min="0" max="4" step="0.1"><span class="unit" style="padding-inline-end:8px">m/s</span></span></div>
          <input type="range" id="r_v" value="1.8" min="0" max="4" step="0.05" aria-label="Air velocity">
          <div class="hint" data-i18n="h_v">Anemometer 15–20 cm above litter</div>
        </div>

        <div class="grp-title" data-i18n="g_cool">Evaporative pad — intermittent</div>
        <div class="switchrow">
          <input type="checkbox" id="c_on" checked>
          <label for="c_on" data-i18n="l_coolon">Cooling running</label>
        </div>
        <div id="coolFields">
          <div class="mini"><span data-i18n="l_ontime">ON time (s)</span><input type="number" id="c_ontime" value="4" min="0" max="600" step="1"></div>
          <div class="mini"><span data-i18n="l_offtime">OFF time (s)</span><input type="number" id="c_offtime" value="90" min="0" max="1800" step="1"></div>
          <div class="mini"><span data-i18n="l_eff">Pad efficiency</span><input type="number" id="c_eff" value="0.7" min="0" max="1" step="0.01"></div>
          <div class="hint" style="padding:2px 16px 12px" id="dutyHint"></div>
        </div>

        <details class="coef">
          <summary data-i18n="g_coef">Model coefficients — Bjerg 2017</summary>
          <div style="padding-bottom:12px">
            <div class="mini"><span>a — <span data-i18n="l_a">dry-bulb weight in THI</span></span><input type="number" id="k_a" value="0.75" step="0.01"></div>
            <div class="mini"><span>c — <span data-i18n="l_c">air effect coefficient</span></span><input type="number" id="k_c" value="0.15" step="0.01"></div>
            <div class="mini"><span>d — <span data-i18n="l_d">air effect threshold (°C)</span></span><input type="number" id="k_d" value="41" step="0.5"></div>
            <div class="mini"><span>e — <span data-i18n="l_e">velocity exponent</span></span><input type="number" id="k_e" value="1" step="0.05"></div>
            <div class="hint" style="padding:6px 16px 0" data-i18n="h_coef">Flock values: c = 0.15, e = 1. Single bird: c = 0.31, e = 0.5.</div>
            <div class="switchrow" style="border-bottom:0;padding-top:12px">
              <input type="checkbox" id="k_interp">
              <label for="k_interp" data-i18n="l_interp">Interpolate Ross target between table ages</label>
            </div>
            <div class="hint" style="padding:0 16px" data-i18n="h_interp">Off = step lookup, identical to the workbook. On = straight line between the 3-day rows.</div>
            <div class="bar" style="padding:12px 16px 0"><button class="btn ghost" id="resetBtn" type="button" data-i18n="reset">Reset to defaults</button></div>
          </div>
        </details>
      </div>

      <!-- results -->
      <div>
        <div class="readout">
          <div class="rcell hero"><div class="k" data-i18n="k_et">Effective temperature</div><div class="v mono" id="o_et">—<small>°C</small></div></div>
          <div class="rcell"><div class="k" data-i18n="k_target">Ross target for this age</div><div class="v mono" id="o_target">—<small>°C</small></div></div>
          <div class="rcell"><div class="k" data-i18n="k_dev">Deviation</div><div class="v mono" id="o_dev">—<small>°C</small></div></div>
        </div>
        <div class="band-wrap">
          <div class="statusline">
            <span class="pill" id="o_pill">—</span>
            <span class="statustext" id="o_status"></span>
          </div>
          <div class="band" id="band">
            <i class="z0"></i><i class="z1"></i><i class="z2"></i><i class="z3"></i><i class="z4"></i>
            <span class="needle" id="needle" style="left:50%"></span>
          </div>
          <div class="bandticks">
            <span data-i18n="z0">Below −3 · cold</span><span data-i18n="z1">−3 to 0 · optimal</span>
            <span data-i18n="z2">0 to +2 · watch</span><span data-i18n="z3">+2 to +4 · stress</span><span data-i18n="z4">Above +4 · danger</span>
          </div>
        </div>

        <!-- waterfall -->
        <div class="card pad" style="margin-top:18px">
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:14px;flex-wrap:wrap">
            <h3 style="font-family:var(--disp);font-size:13px;margin:0;text-transform:uppercase;letter-spacing:.03em" data-i18n="h_wf">How the number is built</h3>
            <span class="mono ltr" style="font-size:10.5px;color:var(--ink-3);margin-inline-start:auto">ET = a·T<sub>db</sub> + (1−a)·T<sub>wb</sub> + 0.042·T<sub>db</sub> + 0.70 − c·(d−T<sub>db</sub>)·(v<sup>e</sup> − 0.2<sup>e</sup>)</span>
          </div>
          <div class="wf" id="wf"></div>
          <div class="wfscale"><span>0</span><span id="wfmax">45 °C</span></div>
        </div>

        <!-- derived -->
        <div class="card" style="margin-top:18px">
          <div class="tscroll"><table>
            <thead><tr><th data-i18n="th_step">Intermediate value</th><th data-i18n="th_res">Result</th><th data-i18n="th_eq">Equation</th></tr></thead>
            <tbody id="stepsBody"></tbody>
          </table></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ ACTIONS ============ -->
  <section class="sec" id="s-act">
    <div class="sec-head"><h2 data-i18n="h_act">What to change</h2><span class="tag" data-i18n="t_act">Section B — solved from the same model</span></div>
    <div class="acts" id="acts"></div>
  </section>

  <!-- ============ COOLING ============ -->
  <section class="sec" id="s-cool">
    <div class="sec-head"><h2 data-i18n="h_cool">Pad cooling — before and after</h2><span class="tag" data-i18n="t_cool">Section C — same moisture, lower dry bulb</span></div>
    <div class="card">
      <div class="cool2" id="coolCells"></div>
    </div>
    <div id="coolWarn"></div>
  </section>

  <!-- ============ CURVES ============ -->
  <section class="sec" id="s-curve">
    <div class="sec-head"><h2 data-i18n="h_curve">Response curves</h2><span class="tag" data-i18n="t_curve">Section D — one variable moved at a time</span></div>
    <div class="charts">
      <div class="card pad chart"><h3 data-i18n="c1">Air speed</h3><p class="cap" data-i18n="c1c">Everything else held at the current reading.</p><div id="ch_v"></div></div>
      <div class="card pad chart"><h3 data-i18n="c2">Humidity</h3><p class="cap" data-i18n="c2c">Dry bulb and air speed held constant.</p><div id="ch_rh"></div></div>
      <div class="card pad chart"><h3 data-i18n="c3">Age</h3><p class="cap" data-i18n="c3c">Target falls with age; your house conditions do not.</p><div id="ch_age"></div></div>
    </div>
  </section>

  <!-- ============ SCAN ============ -->
  <section class="sec" id="s-scan">
    <div class="sec-head"><h2 data-i18n="h_scan">House scan</h2><span class="tag" data-i18n="t_scan">Section E — walk the farm, fill the rows</span></div>
    <div class="card pad">
      <div class="tscroll"><table class="scan">
        <thead><tr>
          <th data-i18n="th_house">House</th><th data-i18n="th_age">Age</th><th>T<sub>db</sub></th><th>RH</th><th>v</th>
          <th>T<sub>wb</sub></th><th data-i18n="th_et">ET</th><th data-i18n="th_tgt">Target</th><th>Δ</th><th data-i18n="th_stat">Status</th><th></th>
        </tr></thead>
        <tbody id="scanBody"></tbody>
      </table></div>
      <div class="bar noprint">
        <button class="btn" id="addRow" type="button" data-i18n="b_add">Add house</button>
        <button class="btn ghost" id="useCurrent" type="button" data-i18n="b_use">Add current reading</button>
        <button class="btn ghost" id="sortDev" type="button" data-i18n="b_sort">Sort by deviation</button>
        <button class="btn ghost" id="expCsv" type="button" data-i18n="b_csv">Export CSV</button>
      </div>
      <div id="scanSummary" style="margin-top:16px"></div>
    </div>
  </section>

  <!-- ============ REFERENCE ============ -->
  <section class="sec" id="s-ref">
    <div class="sec-head"><h2 data-i18n="h_ref">Ross target table</h2><span class="tag" data-i18n="t_ref">Section F — dry-bulb targets by age and humidity</span></div>
    <div class="card pad">
      <div class="tscroll"><table class="heat">
        <thead><tr><th data-i18n="th_ageD">Age (days)</th><th>RH 40%</th><th>RH 50%</th><th>RH 60%</th><th>RH 70%</th><th>RH 80%</th><th data-i18n="th_optet">Target ET</th><th data-i18n="th_span">40→80% span</th></tr></thead>
        <tbody id="refBody"></tbody>
      </table></div>
      <p class="hint" style="margin-top:12px" data-i18n="refnote">Cell colour is the dry-bulb value itself, on the same thermal ramp as the zone band. The target ET column is evaluated at RH 40% and v = 0.2 m/s — it is the fixed reference the deviation is measured against, so it does not move when the house humidity or fans change.</p>
    </div>
  </section>

  <div class="src">
    <b>Model.</b> Bjerg B., Rong L., Zhang G. (2017). <i>Effective temperature for poultry and pigs in hot climate.</i> IntechOpen, DOI 10.5772/intechopen.72821.<br>
    <b>Wet bulb.</b> Stull R. (2011). Wet-bulb temperature from relative humidity and air temperature. <i>J. Applied Meteorology and Climatology</i> 50(11): 2267–2269.<br>
    <b>Targets.</b> Aviagen Ross Tech Note — Broiler Management in Hot Weather (en.aviagen.com); Dr Malcolm Mitchell, Scottish Agricultural College.<br>
    <b>Dew point.</b> Magnus–Tetens approximation (Alduchov &amp; Eskridge coefficients 17.625 / 243.04).<br>
    <span style="color:var(--ink-3)">Built from the <i>effective_temperature_final</i> workbook — Dr Mohamed Aboudeif.</span>
  </div>
</div>
<script src="assets/js/data.js"></script>
<script src="assets/js/physics.js"></script>
<script src="assets/js/i18n.js"></script>
<script src="assets/js/charts.js"></script>
<script src="assets/js/app.js"></script>
<script>
/* Offline support. Only registers over https or localhost, so opening
   index.html straight from disk still works normally. */
if('serviceWorker' in navigator && location.protocol==='https:'){
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
</script>
</body>
</html>
