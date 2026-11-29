# DARfood — AUI Hackathon Prototype

DARfood combines the team's SolidWorks-designed meal station with a browser application demonstrating food placement, a measurement run, and a QR-linked report, with menu information and individual food profiles.

[Open the live app](https://smartfood-box-aui-demo.aitsoussik.chatgpt.site/)

[View the A3 SolidWorks design and process](docs/DARfood_A3_SolidWorks_Updated_Logo.pdf)

## Staff and student apps — 28 November update

- **Student app:** `dist/index.html` — menu, local food profiles, dietary flags and box results.
- **Staff app:** `dist/staff.html` — dashboard, multilingual recipe drafts, review/publish, availability, simulated box station, recent runs, activity and export/import.
- Both run under the existing public DARfood site, with a visible link to switch apps. The student app now opens the menu and sends box operations to the staff station.
- Student and staff share **this browser's device-local data only**. There is no server, staff authentication, account database or automatic cross-device synchronization. Anyone using the browser can open its demo staff workspace.
- Staff can mark dishes available, sold out, or hidden. Hidden dishes disappear from browsing, while old result links can still display their records.
- Recipe drafts do not change the published student recipe. Review/publish requires reviewer initials and an explicit acknowledgement. This is a demo workflow, not identity verification or cafeteria certification. Every recipe retains `assumed_demo`, `kitchenVerified: false`, and missing actual kitchen declarations.
- Editing a draft's availability applies availability immediately when saved. Prices and recipe details apply to the student view only after review/publish. Staff notes remain outside student records.
- Per-run QR links transfer only simulated measurements. Another phone needs an exported/imported workspace to reproduce staff recipe edits. Student profiles remain local and never enter exports or QR payloads.
- Staff workspace transfers validate the file before a visible review/confirmation. Matching dish IDs are replaced; other device records remain. Imports reject unknown menu/allergen IDs and non-demo hardware claims.
- The staff station retains the latest 50 simulated runs; the student view retains its recent five display. No sensors are connected and freshness stays unassessed.

Read `STAFF_DEMO_GUIDE.md` for the presentation flow and code map. `dist/staff-store.js` owns the shared workspace schema, validation, publication state and transfers; `dist/staff.js` and `dist/staff.css` implement the staff interface.

Run all checks with:

```sh
node test-logic.cjs
node test-box.cjs
node test-staff.cjs
```

**62 automated checks pass**: the previous 40 plus 22 staff workflow, matching integration, storage conflict, export privacy, import and retention checks. Browser QA verified saving a draft, required publishing fields, student recipe/price updates, hidden menu entries, staff-generated result links, recipe restore, and Arabic RTL. Responsive styles are implemented; a physical mobile device was not tested.

The older pitch/design PDFs under `docs/` describe the earlier prototype and were not rewritten by this app update.

---

## Earlier prototype details

- Approved faceless pink/orange/plum DARfood logo throughout the app and as a presentation decal in both A3 PDF views.
- 136 dishes and drinks in 11 categories, transcribed from the two cafeteria menu photographs supplied by the team.
- Original French names, English and Arabic translations, and the printed DH price strings. Unusual leading zeros and three-decimal prices are retained for verification rather than silently rounded.
- 26 real, locally packaged representative food photographs. These are stock/category photographs, not photographs of the cafeteria's exact portions. Individual credits are linked on dish pages and listed in `PHOTO_CREDITS.md` and `dist/assets/photo-credits.json`.
- Category browsing, accent-insensitive search and incremental loading. The box demo generates one QR for each measurement run, rather than static QR images for every dish.
- Local food profiles, larger text, contrast controls, Arabic RTL and read-aloud where available.

## Assumed recipe demonstration

The user requested common ingredient and allergen assumptions to demonstrate the prototype's matching purpose. All 136 current menu records therefore have an explicitly labelled `assumed_demo` recipe, with English/French/Arabic ingredients and canonical allergen IDs derived from those hypothetical ingredients.

For example, the assumed creamy chicken pasta includes wheat pasta, dairy cream, cheese, chicken and garlic; a milk profile produces a matching flag. The four-cheese pizza demo includes milk and wheat, and the chicken-pastilla demo includes wheat, egg, almond and butter. These are illustrative recipe choices, not facts supplied or verified by the cafeteria.

A persistent prototype ribbon and per-dish notices explain the data basis. Cards say demo match or no match in the demo recipe. They never certify that the actual dish is suitable. `verifiedIngredients` and `verifiedAllergens` remain null, `kitchenVerified` is false, actual cross-contact remains unknown, halal certification is not inferred, and nutrition remains absent. The next pilot must replace assumptions with kitchen-reviewed records.

`demo-recipes.json` records all assumptions and the ingredient-to-allergen mapping. `menu-transcription.json` preserves the photo-derived names and prices separately. The five older fictional records remain isolated algorithm-test fixtures and are not the current menu.

Food photographs are real representative/category images, not the cafeteria's exact servings and never evidence of ingredients. This is a prototype for demonstrating the software workflow, not a food-safety service or medical recommendation.

## Run locally

No npm install or build is required. From this folder:

```sh
python -m http.server 8080 --directory dist
```

Then open `http://localhost:8080`. Opening `dist/index.html` directly also supports profile and menu browsing. Camera access requires a compatible browser and a secure origin (HTTPS, or localhost where supported).

## Data and matching algorithm

`dist/logic.js` exposes the independently testable `assessMeal()` function. Current public menu inputs are explicitly assumed recipe records, and the returned assessment exposes `assumed`, `basis` and `kitchenVerified` fields:

1. Compare selected profile allergen IDs with the IDs assigned to the assumed recipe ingredients. Real verified records can use the same comparison after review.
2. Keep declared `mayContain` matches separate from ingredient matches.
3. Compare custom ingredient phrases with the declared ingredient list after Unicode/accent normalization. Matching uses literal whole phrases; it is not a medical ontology.
4. Check vegetarian/vegan declarations only when supplied. Show missing halal information rather than infer certification.
5. Keep incomplete records explicitly unknown, including when matching lists are empty. Unknown cross-contact information remains visible.

The UI flags records; it does not rank medical severity or establish food safety.

## Box-to-phone workflow

1. Open **Box screen demo**. Select the dish (operator input; the sensors do not identify food).
2. Confirm food placement and click **Generate simulated readings & QR**.
3. The browser creates one timestamped demo run with chamber-air temperature, relative humidity and an uncalibrated raw gas signal. **Freshness: Not assessed** is always shown.
4. Scan the generated QR with another phone, or copy/open its result link. It opens the same snapshot and timestamp without needing a profile or access to the first device's storage.
5. Optionally add a local profile to compare it with the separately stored assumed recipe.

The compact `?reading=` URL encodes only the simulated run ID, selected dish ID, timestamp and readings. No profile/name/allergy data is included. It is a shareable snapshot, not a live stream or authenticated hardware report: values can be edited by someone who changes the payload. Validation checks shape/ranges/source; it does not prove authenticity. A real device needs secured ingestion, durable readings, device authentication, and public report links with stale-data handling.

A new run creates a new QR and does not alter older result URLs. The last five runs are saved on the generating browser. An ID alone resolves only there; other phones need the complete QR/link. Older `?meal=Mxx` links still open recipe records, but are not box measurements. Static per-dish QR PNGs have been removed.

Use the hosted app or a local HTTP server. Direct `file://` opening is not the cross-phone demo workflow. Normal phone-camera scanning can open the result URL; the in-app scanner additionally depends on browser support and permission.

## Hardware status

**Implemented:** browser application, local profiles, current menu catalog, per-run QR generation, cross-device snapshot display and SolidWorks CAD design.

**Simulated:** chamber-air readings shown in the app. No live Arduino is connected.

**Proposed:** DHT22 for chamber-air temperature/humidity, MQ135 for a raw gas signal, Arduino Wi-Fi transport, and panel -> compatible solar charger -> protected battery -> regulated supply. Sensors do not identify meal allergens, calories, pathogens or freshness. Power sizing, runtime, electrical connections, moisture isolation and physical testing require validation.

The PDF decal update is a presentation edit only. The team's native SolidWorks parts/assembly must have their decal changed separately in SolidWorks.

## Files

- `dist/index.html`: entry point and metadata.
- `dist/menu.js`: current menu catalog with translations, source references and photo credits.
- `dist/app.js`: box/result interface, local profiles, menu search/categories, camera and accessibility.
- `dist/box.js`: simulated run generation, schema validation and snapshot-link encoding.
- `dist/vendor/`: locally packaged MIT QR generator and license.
- `dist/logic.js`: deterministic matching and isolated fictional test fixtures.
- `dist/styles.css`: responsive DARfood interface.
- `dist/assets/`: logo, locally packaged photos, original menu boards.
- `demo-recipes.json`: assumed prototype recipes, multilingual ingredients and allergen associations; not cafeteria declarations.
- `menu-transcription.json`: names/prices/source notes from the supplied photographs, including unresolved details such as the abbreviation VH.
- `test-logic.cjs`: 28 algorithm and menu-integrity checks.
- `test-box.cjs`: 12 run/snapshot/validation/privacy checks.
- `PHOTO_CREDITS.md`: real photo sources, credits and licenses.
- `docs/`: A3 design/process PDF with the updated DARfood decal.

## Validation

Run:

```sh
node test-logic.cjs
node test-box.cjs
```

40 automated checks passed: 28 for matching/data provenance and 12 for generated runs, encoding/decoding, cross-device snapshots, input validation and exclusion of personal data. A generated SVG QR was independently decoded to the exact result URL. Browser checks covered generation, report opening with and without a local profile, invalid-input rejection and pasted-result routing. These verify software behavior, not real sensor accuracy or food safety. The A3 PDF geometry remains unchanged from the earlier presentation update.

## Privacy and AI use

Profiles stay in this browser/device's local storage. There is no account database or application backend, and the app sends no profile data to an application server. Each friend uses their own local profile. Browser speech/camera behavior depends on the user's browser and permissions.

AI assisted with implementation, translations, logo creation and the presentation decal concept. Food photographs are real, not AI generated. Team members should review the translated names, printed prices, source credits and code before their hackathon submission, and describe the software/hardware status honestly.
