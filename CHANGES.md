# Staff and student app update — 28 November 2026

Added a dedicated cafeteria staff workspace at `staff.html`, preserving DARfood branding and all 136 menu items. Staff can save drafts, review/publish illustrative recipe records, control availability, generate simulated box-run QR results and export/import their workspace. The student app uses published staff records on the same browser and keeps profiles private. Box operation links now lead to the staff station.

Data is local to the browser. This update does not add authentication, a shared server, real hardware readings or real cafeteria recipe verification. Export/import is required to transfer staff records to another device. Browser checks and 62 automated checks passed; see README and STAFF_DEMO_GUIDE for details.

---

# DARfood review checklist

1. Review the DARfood logo in the app and on both pages of `docs/DARfood_A3_SolidWorks_Updated_Logo.pdf`.
2. Browse all 11 menu categories. Compare names and DH prices with the two source menu photos under How it works.
3. Check English, French and Arabic labels. VH is retained as printed because the abbreviation is unclear.
4. Open dish details: menu prices are present; assumed ingredients and common allergen tags now demonstrate profile matching. A persistent ribbon marks them as hypothetical; actual kitchen recipes, cross-contact and nutrition remain unverified.
5. Try a profile, category/search combination, box run, generated QR and direct result URL.
6. Confirm photo choices: genuine representative/category photos, not the cafeteria's exact plates. Photos and licenses are in PHOTO_CREDITS.md.

The updated source is in `dist/`. Use that folder as the website root. Older individual app files uploaded outside `dist/` in GitHub are redundant copies of the previous version.

## Ingredient demonstration update

All 136 records now have assumed common recipes for profile matching. Test a milk profile with Pâtes crémeuses au poulet, wheat/gluten with Couscous végétarien, or tree nuts with Pastilla au poulet. Confirm that each result is labelled as a demo, not a verified cafeteria declaration. The code exposes the data basis and leaves actual kitchen declarations null. 28 automated checks passed.

## Box-to-phone correction

- Box screen demo is the main workflow: select a dish, confirm placement, generate simulated readings and one QR for that run.
- Scan box results opens that run's values and timestamp, including on a separate phone without a profile. A new run leaves old QR results unchanged.
- Air temperature, RH and raw gas signal are explicitly simulated. Freshness is **Not assessed**. No sensors identify food, ingredients or allergens.
- Recipe/profile matching remains separate and explicitly assumed.
- Static QR PNGs removed; QR SVGs are generated locally per run using the included MIT library. The source package is now below GitHub's 100-file browser upload limit.
- 40 automated checks passed, plus independent QR decoding and browser workflow checks.
- Updated pitch scripts and judge answers describe this corrected workflow.
