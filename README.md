# Effective Temperature Console

A browser tool that resolves dry-bulb temperature, relative humidity and air speed into a single **effective temperature (ET)** for broiler houses, and compares it against the Ross 308 target for the flock's age.

Built from the `effective_temperature_final` workbook. No build step, no dependencies, no backend — static files only.

---

## Deploy on GitHub Pages

1. Create a new repository (public, no README — this repo has one).
2. Upload every file and folder here, keeping the structure intact.
3. **Settings → Pages → Build and deployment**
   - Source: `Deploy from a branch`
   - Branch: `main`, folder: `/ (root)`
4. Save. The site appears at `https://<username>.github.io/<repo>/` within a minute or two.

From the command line instead:

```bash
git init
git add .
git commit -m "Effective temperature console"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

### Other hosts

Drag the folder onto [Netlify Drop](https://app.netlify.com/drop) or run `npx vercel` — both serve it as-is. It also opens correctly straight from disk by double-clicking `index.html`; only the offline cache needs a real server.

---

## Files

```
index.html                 markup and page structure
manifest.webmanifest       installable-app metadata
sw.js                      offline cache (activates over https only)
.nojekyll                  tells Pages to serve the files untouched
assets/icon.svg            favicon and app icon
assets/css/app.css         all styling
assets/js/data.js          Ross target table, heat-stress zone thresholds
assets/js/physics.js       wet bulb, dew point, ET and target ET
assets/js/i18n.js          English and Arabic strings
assets/js/charts.js        SVG line chart renderer
assets/js/app.js           state, rendering, event wiring
```

Scripts are plain `<script>` tags in dependency order, not ES modules — that keeps `file://` working for offline field use.

---

## The model

**Wet bulb** — Stull (2011), arctangent in radians:

```
T_wb = T·atan[0.151977·√(RH + 8.313659)] + atan(T + RH) − atan(RH − 1.676331)
       + 0.00391838·RH^1.5·atan(0.023101·RH) − 4.686035
```

**Effective temperature** — Bjerg et al. (2017):

```
THI = a·T_db + (1 − a)·T_wb
ET  = THI + 0.042·T_db + 0.70 − c·(d − T_db)·(v^e − 0.2^e)
```

| Coefficient | Flock | Single bird | Meaning |
|---|---|---|---|
| `a` | 0.75 | 0.75 | dry-bulb weight in THI |
| `c` | 0.15 | 0.31 | air effect coefficient |
| `d` | 41 °C | 41 °C | air speed stops cooling at this dry bulb |
| `e` | 1 | 0.5 | air velocity exponent |

**Target ET** is evaluated once per age at the Ross dry bulb for RH 40% and v = 0.2 m/s. It is a fixed reference, so it does not move when house humidity or fan speed changes.

**Evaporative pad**, intermittent:

```
duty  = ON / (ON + OFF)
ΔT    = duty · efficiency · (T_db − T_wb)
```

Dry bulb falls by ΔT at constant dew point; RH after the pad is recovered from the Magnus relation, then ET is recalculated from the new pair.

### Heat-stress zones, by deviation from target

| Deviation | Zone |
|---|---|
| below −3 °C | cooler than target |
| −3 to 0 °C | optimal |
| 0 to +2 °C | slightly warm |
| +2 to +4 °C | heat stress |
| above +4 °C | danger |

---

## Known limits

- The Ross table ends at day 27. Beyond that the day-27 reference is reused, and the age field is flagged so you can see it happening.
- Interpolation between the three-day table rows is available but off by default, so output matches the workbook exactly.
- The pad calculation assumes air reaches the birds in the state it leaves the pad. In a 105 m house that overstates the effect at the far end — read the cooling gain as a best case.
- Above the `d` threshold (41 °C), extra air movement stops helping. The tool says so rather than quoting an air speed you cannot reach.

---

## Sources

- Bjerg B., Rong L., Zhang G. (2017). *Effective Temperature for Poultry and Pigs in Hot Climate.* IntechOpen. DOI 10.5772/intechopen.72821
- Stull R. (2011). Wet-bulb temperature from relative humidity and air temperature. *Journal of Applied Meteorology and Climatology* 50(11): 2267–2269
- Aviagen Ross Tech Note — *Broiler Management in Hot Weather*; Dr Malcolm Mitchell, Scottish Agricultural College
- Alduchov O., Eskridge R. (1996). Magnus-form dew point coefficients (17.625 / 243.04)

Dr Mohamed Aboudeif
