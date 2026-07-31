# Effective Temperature Console

A browser tool that resolves dry-bulb temperature, relative humidity and air speed into a single **effective temperature (ET)** for broiler houses, and compares it against the Ross 308 target for the flock's age.

Built from the `effective_temperature_final` workbook. No build step, no dependencies, no backend.

**Every file sits at the repository root — there are no subfolders.** That is deliberate: folder structure is the one thing that reliably breaks on upload, so this layout removes the risk.

---

## Upload to GitHub

1. Open your repository → **Add file → Upload files**.
2. Select **all** the files below and drop them in. They must land at the root, next to each other.
3. Commit.
4. **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main`, Folder: `/ (root)`.
5. Wait about a minute, then open `https://<username>.github.io/<repo>/`.

If a repository already has a broken copy, delete the old files first so nothing stale is left behind.

### If the page appears as plain black text with no styling

That means `index.html` loaded but the CSS and JS did not. Open one of them directly in the browser, for example `https://<username>.github.io/<repo>/app.css`. A 404 confirms the file is missing or its name differs. Check for:

- a file left inside a folder instead of at the root
- a capital letter — `App.css` and `app.css` are different files on GitHub Pages
- a `.js` file that was skipped during upload

`standalone.html` is the fallback: it contains the CSS and JavaScript inside the single file, so it cannot break this way. Rename it to `index.html`, upload it alone, and the site works.

### Windows hides `.nojekyll` and `.gitignore`

Both start with a dot, so File Explorer will not show them unless hidden files are turned on. The site works without them; `.nojekyll` only tells GitHub Pages to serve the files untouched.

---

## Files

```
index.html               markup and page structure
app.css                  all styling
data.js                  Ross target table, heat-stress zone thresholds
physics.js               wet bulb, dew point, ET and target ET
i18n.js                  English and Arabic strings
charts.js                SVG line chart renderer
app.js                   state, rendering, event wiring
icon.svg                 favicon and app icon
manifest.webmanifest     installable-app metadata
sw.js                    offline cache (activates over https only)
standalone.html          the whole tool in one file — fallback
.nojekyll                serve files untouched
.gitignore
```

Scripts are plain `<script>` tags in dependency order, not ES modules — that keeps `file://` working, so `index.html` also opens correctly straight from a laptop or USB stick.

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

## Editing later

Change a value in `data.js` or a coefficient default in `app.js`, commit, and Pages redeploys on its own. If you have opened the site on a phone before, bump `CACHE = 'et-console-v1'` in `sw.js` at the same time — otherwise the cached copy keeps serving the old version.

---

## Sources

- Bjerg B., Rong L., Zhang G. (2017). *Effective Temperature for Poultry and Pigs in Hot Climate.* IntechOpen. DOI 10.5772/intechopen.72821
- Stull R. (2011). Wet-bulb temperature from relative humidity and air temperature. *Journal of Applied Meteorology and Climatology* 50(11): 2267–2269
- Aviagen Ross Tech Note — *Broiler Management in Hot Weather*; Dr Malcolm Mitchell, Scottish Agricultural College
- Alduchov O., Eskridge R. (1996). Magnus-form dew point coefficients (17.625 / 243.04)

Dr Mohamed Aboudeif
