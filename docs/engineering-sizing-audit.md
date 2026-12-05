# Engineering sizing audit

Audit scope: service calculators, Engineering Lab inputs/results, SVG preview and procedural lab scene. The homepage hero is a separate illustrative animation, not a sizing output; its fixed demonstration plant must not be used for selection or quantities.

## Formula inventory and status

| Result            | Implemented equation and units                                                                 | Status and limits                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Footprint         | L × W, m²                                                                                      | Rectangular dimensions supplied by user                                                                                             |
| Floor area        | L × W × floors, m²                                                                             | Floors must be whole numbers; ignores voids and net/gross area differences                                                          |
| Building volume   | L × W × total exterior H, m³                                                                   | Corrected: previously multiplied by floors again; excludes slab/wall deductions                                                     |
| Service HVAC      | [1.5 A ΔT + 0.33 V ΔT + 120 N + G LW]/1000, kW; A=2(LW+LH+WH), G=15 office or 35 workshop W/m² | Preliminary steady sensible heat-gain estimate; all coefficients retained                                                           |
| TR conversion     | cooling kW / 3.517                                                                             | Rounded conversion retained; TR is thermal power, not mass or electrical power                                                      |
| Service cold room | 1.15 × [(0.25 A ΔT + 0.33 × 0.5 V ΔT)/1000 + m cp (Tin−Tstore)/(hours×3600)], kW               | Chilled produce only; cp=3.7 fruit or 3.9 vegetables kJ/kg·K; generic values retained, not commodity-specific verification          |
| Lab cooling       | round(floor area × industry factor + occupants × 0.12 + process item count × 1.5), TR          | Legacy empirical equation retained explicitly. Factors and allowances lack a verified provenance; they cannot establish design load |
| Lab airflow       | lab TR × 400, CFM                                                                              | Benchmark only; cannot establish ventilation or sensible supply airflow                                                             |
| PV count          | max of two uniform orientations, floor[(usable span + gap)/(module span + gap)] on both axes   | Flat, unobstructed rectangular geometric fit; 20 mm gap, entered setback (lab 0.5 m). No mixed orientation optimization             |
| PV DC rating      | count × rated module W / 1000, kWp DC                                                          | 550 W at 2.28 × 1.13 m or 400 W at 1.72 × 1.13 m; generic entered specifications, not verified manufacturer products                |
| Water TES volume  | π d² h / 4, m³ internal cylinder                                                               | Requires entered internal diameter and height; excludes insulation and freeboard                                                    |
| Water TES energy  | 1000 V × 4.186 × ΔT / 3600, kWh thermal                                                        | Approximate water density kg/m³ and cp kJ/kg·K; all volume assumed usable; requires entered usable ΔT                               |

Industry coefficients retained in TR/m²: manufacturing .045, cold storage .075, food processing .060, clean room .080, warehouse .032, office .040, healthcare .065, industrial solar .025. The last preset is particularly unsuitable as a cooling design method; industry selection is a benchmark only. No coefficient is newly represented as a published engineering standard.

The 0.33 coefficient approximates air volumetric heat capacity divided by 3600 for ACH-based sensible gains. Service HVAC assumes one ACH, cold storage 0.5 ACH. Both treat all six enclosure surfaces as exposed to the same outdoor temperature, including the floor; neither models ground temperature, glazing, solar, moisture, schedules or thermal lag. The 120 W/person is a fixed retained allowance; sensible/latent split is not validated. The cold formula omits respiration, packaging, door humidity loads, fans, defrost, people and plant operating hours; 15% is an assumption, not a validated safety factor. Incoming mass is a batch input, never a calculated room capacity.

## Corrections and data flow

Validated inputs → typed numeric result → formatted UI and shared geometry adapter. Blank, nonfinite, out-of-range and fractional count inputs invalidate results; the scene is removed while errors are present. Invalid TES inputs suppress only TES capacity/geometry with an explicit warning. Inactive TES values are ignored and retained for re-enabling.

The lab no longer clamps or substitutes defaults during editing. Initial values still establish a valid initial configuration. React owns result text, eliminating stale server defaults and independent DOM result calculations. Service enquiries include assumptions and warnings.

PV output and geometry use one fitter and one panel-position adapter. The lab's roof-area multiplier and six decorative modules were replaced by the actual calculated count. Individual module sizes and gaps are preserved; instancing handles large arrays. The SVG preview now draws the same module rectangles and actual gaps rather than subdividing one filled polygon. The fit provides geometry only, not yield, inverter, cable, structural or electrical design.

The lab geometry uses metres and one uniform scale for the complete envelope/tank extent, preserving aspect ratios. It no longer clamps height separately or logarithmically scales cold-room mass. Tank position is outside the building with 1 m conceptual separation, not a code clearance. Floors follow total height / floors. Exploded-view offset is a presentation transform; it is not a changed building dimension. Camera fitting uses the complete rendered model bounds, including the exploded roof and external tank; fitting does not alter dimensional ratios.

Unsupported process/HVAC boxes, two fixed TES tanks and logarithmic cold-storage block were removed. Process item count is an entered heat allowance, not HVAC unit count. There are no calculated zone boundaries, indoor/outdoor unit quantities, equipment nameplate capacities or verified HVAC connections. No pipe is drawn without a supported circuit. Water TES integration for VRF or industrial refrigeration explicitly requires an engineered interface; a tank shown beside a building does not assert compatibility.

## Remaining engineering inputs

HVAC selection needs design location/weather, envelope layers and U-values, glazing/solar orientation, indoor temperature and humidity, ventilation/exhaust, equipment heat gains, operating schedules, zone loads/diversity, coil conditions and manufacturer performance data. Calculate supply flow from sensible heat balance with actual supply/room temperature difference and air properties; separately check latent loads and minimum ventilation. Never infer equal capacity allocation across arbitrary units.

Cold-room capacity needs commodity, packing/stacking density, aisles, air circulation, insulated internal space and handling plan. Refrigeration selection also needs all omitted heat gains and operating duty. The lab's requested MT value cannot establish geometric volume or refrigeration capacity.

TES needs actual water temperatures/property ranges, usable fraction, stratification, heat losses, charge/discharge duration and power, hydraulic design, controls and structural footprint. Water assumptions do not apply to ice, PCM or glycol; only approximate sensible energy is calculated. Roof access/fire setbacks and PV structural/electrical design need local site review. No regulatory compliance or construction-ready claim is made.

## References reviewed

- [ASHRAE nonresidential load principles](https://handbook.ashrae.org/Handbooks/F25/SI/F25_Ch18/F25_Ch18_si.aspx): distinguishes room/system load and includes envelope, solar, internal, ventilation and latent loads. The current calculators do not implement its full heat-balance or RTS methods.
- [ASHRAE/ACCA Standard 183 scope](https://tpc.ashrae.org/Functions?cmtKey=ad90e53c-cbc6-46d2-95d1-a63e373601cf): peak nonresidential load requirements; no conformance claim is supported.
- [DOE air-conditioner diagnostics](https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_air_cond_diagnostics.pdf): typical comfort airflow ranges depend on climate, sensible heat ratio and equipment; 400 CFM/TR is not universally applicable.
- [FAO cold stores](https://www.fao.org/4/v3630e/v3630e08.htm): project-specific heat loads, insulation and traffic conditions are essential. Commodity tonnage alone cannot size refrigeration.
- [NREL SAM PV sizing](https://sam.nrel.gov/images/web_page_files/sam-help-2020-11-29r1.pdf): DC rating and detailed module/inverter configuration are distinct from generation estimates.
- [DOE/NREL sensible storage volume equation](https://www.energy.gov/sites/prod/files/2019/11/f68/DOE%20sCO2%20Workshop%2C%20Ty%20Neises%2C%20NREL.pdf): V=E/(ρ cp ΔT). Application here is approximate water storage, not the source presentation's plant design.
- [NIST water density](https://www.nist.gov/system/files/documents/2017/05/09/NISTIR_7383_2013-04-24_2015-01-14.pdf): density varies with temperature; 1000 kg/m³ is an explicit approximation.

## Verification

`tests/engineering.test.mjs` covers independent thermal balances, exterior-height volume, invalid inputs, retained coefficient behavior, zero/missing/disabled TES, panel count, roof bounds, module gaps, uniform geometry and tank/envelope separation. `tests/sizing.test.mjs` retains original service examples and enquiry encoding. Run Node's test runner, TypeScript, lint and Next production export. Browser review remains necessary for visual presentation; numeric geometry tests establish bounds and correspondence rather than mechanical design suitability.

Implementation verification: all 12 engineering/service tests passed. The full suite returned 18 passes and 3 existing failures in header, marquee and FAQ source contracts. The homepage scene contract was updated for the shared result interface and quote/whitespace-independent imports. TypeScript and production static export passed; lint returned 0 errors and 12 existing font/image warnings. The Impeccable detector reported no findings. Mobile capture was reviewed at 390 × 844; the mobile scene displayed the fallback, so the capture does not establish live WebGL rendering or manufacturer suitability. The design-taste gate returned `GATE: OFF (no build active)`.

## Solar-focused facility viewer

The homepage lab now uses independent solar validation and `generateSolarFacilityLayout`. Legacy HVAC/TES calculations remain available in the engineering utilities; they are not used to create solar geometry. Defaults remain 40 ? 25 ? 8 m, one floor, 0.5 m roof clearance and 550 W modules: 330 modules, 181.5 kWp DC. Module choice also supports 400 W at 1.72 ? 1.13 m. Results, module instances and SVG fallback share the same fitter.

The procedural scene adds segmented walls, glazing, a loading door, slabs, columns, sample office/service/work rooms, desks and at most six 1.7 m scale figures. Rooms and overhead ducts/pipes are deterministic illustrative context. Duct routes pass above sample partitions and below slabs. Context is omitted below 2.4 m per floor. Construction dimensions, room names, service routes, inverter cabinet and cable route are conceptual and do not establish structural, HVAC or electrical compliance. Physical module rows must not be treated as electrical strings.

Exterior, interior, cutaway, exploded, blueprint and isometric views share calculated data. Roof/PV/rail motion and camera movement use interruptible GSAP transitions with immediate reduced-motion targets. Exploded offsets are presentation transforms. The native dialog shares configuration, selections and layers; only one lab canvas is active, with a saved camera snapshot on presentation changes. WebGL failure uses a counted SVG roof plan and retry action.

Seven additional solar tests cover validation, default reconciliation, empty layouts, module bounds/gaps across both specifications and extreme roofs, deterministic floors/rooms, omitted low-height context, people clearance, duct clearance and symbolic inverter separation. The complete numerical suite now has 19 passing tests. The full suite has 25 passes with the same 3 existing header/marquee/FAQ source-contract failures.

Solar viewer acceptance checks: the production export builds successfully and the new solar modules pass lint without warnings. `node scripts/check-solar-viewer.mjs` verifies the production export using an isolated headless Chrome profile, a temporary local static server and CPU WebGL. Both 1440 px and 390 px runs passed live rendering, all six views, layer switches, module/floor changes, a single expanded canvas, Escape closing, focus restoration, reset, physical-row inspection, invalid-input suppression, context-loss fallback/retry and horizontal-overflow checks. Desktop and mobile model captures were visually reviewed. The script saves captures in its reported temporary profile folder; it closes its own browser and static server. It can also run selected widths using SOLAR_QA_WIDTHS and reduced motion using SOLAR_QA_REDUCED=1.

Room labels use generated Three.js sprite textures instead of HTML portals. This avoids DOM overlay cleanup conflicts when an interior scene moves into or out of the native dialog. Label textures are disposed with their scene. Expanded view keeps the close header visible and allows its controls and summary to scroll within the dialog on small screens. Native and explicit Escape handling restore focus to the embedded expand button.

Final browser verification passed at 1440 ? 900, 1024 ? 768, 768 ? 1024 and 390 ? 844, with an additional reduced-motion run at 390 ? 844. Expanded interior views no longer produce DOM cleanup exceptions. Room labels use camera-aware sprite sizing to remain legible without modifying physical model dimensions.
