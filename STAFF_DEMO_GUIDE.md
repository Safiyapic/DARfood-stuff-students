# DARfood: staff and student demonstration

Open the staff and student apps on the same browser/device when demonstrating menu updates. Each app has a visible link to the other. Both support English, French and Arabic. The student app retains its existing accessibility controls.

## A two-minute demonstration

1. In the **Staff app**, open **Menu & recipes** and search `M70` (creamy chicken pasta).
2. Open **Edit**. Read the three ingredient lists and the separate ingredient-allergen and possible-cross-contact fields. The records start as assumptions, not verified kitchen data.
3. Change the demo price or recipe. Choose **Save draft**. The draft is saved; the student recipe remains the last published version or original assumed recipe. Availability updates when a draft is saved.
4. Reopen **Edit**, add reviewer initials, tick the demo review statement and choose **Review & publish demo**. The app will reject publication if the reviewer, acknowledgement or complete allergen list is missing.
5. Open the **Student app** and find that meal. The published demo edit appears on this device, with a staff-edit notice and the original prototype labels. An existing food profile uses the edited allergen/ingredient lists for its flags. A hidden dish is omitted from browsing; sold-out dishes remain visible with a label.
6. Return to the **Staff app → Box station**, choose the dish, confirm placement and generate a simulated run. Open the student result or scan the QR with a phone camera. The result carries its own run ID, timestamp and measurements.
7. Tell the judges: “This demonstrates the staff-to-student workflow. The readings are simulated, recipes are illustrative, and this prototype stores records in the browser. Cross-device sharing of edited recipes currently uses export/import.”

Use **Restore original demo** in the recipe editor to return a modified dish to the original assumed record and available status.

## Transfer to a second device

1. On the first device, open **Activity & transfer → Download staff export**.
2. Move the JSON file to the second device using your normal file-sharing method.
3. On the second device's staff app, choose that file. Review the number of records and replaced meal codes, then confirm **Import these records**.
4. Open the student app in that same browser on the second device. Imported published recipes and availability are used there.

Exports include staff recipe drafts, published records, availability, internal notes, local activity and up to 50 simulated runs. They do not include student profiles, names from student profiles or allergy selections. Reviewer initials and internal staff notes are included: use demo initials and avoid private notes in a public presentation file.

A result QR transfers readings and a dish ID. It does not transfer a staff recipe edit or a student profile. A new run does not change an old QR's measurements. The recipe shown beside an old run is the current local record, not a historical recipe snapshot. Shareable demo links are not hardware-authenticated.

## What to explain about the code

| File | Role |
| --- | --- |
| `dist/menu.js` | Original 136-item menu with assumed multilingual recipes and photos. |
| `dist/staff-store.js` | Validates staff data; stores drafts and published recipes separately; applies published records to the student menu; handles export/import and revision checks. |
| `dist/staff.js` | Staff dashboard, menu editor, review controls, station and transfer screens. |
| `dist/app.js` | Student menu, local profile, recipe flags and QR-linked result display. |
| `dist/logic.js` | Compares profile allergens and ingredient phrases with the selected recipe record. |
| `dist/box.js` | Generates simulated runs and validates/encodes QR result snapshots. |
| `test-staff.cjs` | Tests staff publication, student matching, transfer privacy, import validation and storage failures. |

Publishing in the staff editor means applying a record to this browser's student demo. It does not deploy code to the website or update other devices. Browser tabs refresh shared staff records, and revision checks block a stale editor from silently replacing newer records. Activity is a local demo history, not an authenticated audit trail.

## What still needs building for a real cafeteria pilot

- Authenticated staff access and server-authorized editing.
- A shared database for approved recipes, availability and device reports.
- Real chef-approved ingredient, product-label and cross-contact information with a controlled review process.
- Secured hardware ingestion, measurement validation and device authentication.

This deliverable is a responsive browser app with two entry points. It is not an Android APK or an iOS App Store package.
