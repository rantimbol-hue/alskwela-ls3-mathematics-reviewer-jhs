# JHS ALS A&E Reviewer LS 3 - Mathematics

Bank 1.1.0 adds the approved Set D (LS3-JHS-121 through LS3-JHS-160). Its 40 items cover all 36 competencies with 10 illustrations and 30 text stimuli. Sets A–C and saved trials are preserved. The offline installer checks Set D before activation.

Bank 1.0.3 updates LS3-JHS-040, LS3-JHS-027, LS3-JHS-009, LS3-JHS-054, LS3-JHS-105, LS3-JHS-077, LS3-JHS-109. New attempts use the approved curriculum alignment. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

## Illustrated reviewer v4.2.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Mathematics reviewer v4.2.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Check for updates** on the home screen to check manually. If **Reload reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

## Publish after approval

Use the existing alskwela-ls3-mathematics-reviewer-jhs repository on main. Keep the Pages path, manifest and bank folder intact. Run python tools/validate_bank.py and test an offline trial before release.

## Identity
- Installed name: JHS ALS A&E Reviewer LS 3 - Mathematics
- Short Home Screen name: JHS A&E LS3 Math
- Independent scope, storage keys, service-worker cache; does not interfere with JHS LS1 or LS2.

## Review behavior
- 160 original questions across 36 curriculum competencies in 4 fixed sets of 40.
- Fixed sets: each 20 Number/Algebra + 10 Geometry + 10 Data/Probability; 12 Easy + 20 Moderate + 8 Challenging.
- Random 40: one base question from every competency plus 4 enrichment questions, maintaining domain/difficulty coverage.
- Feedback is professional Taglish and includes worked computation.
- After completion, generate a downloadable local PDF or use Print/Save as PDF. **Print/Save as PDF preserves mathematical symbols more faithfully; the lightweight downloaded PDF converts math symbols to ASCII equivalents**.
- All responses saved on the learner device; teachers receive them only after learners export/send the PDF.

## Quality and limitations
- This is an independent practice bank, **not an official BEA examination or verified forecast of 2027 questions**.
- Provisional difficulty labels. Review each mathematical expression, option, calculation and context before actual learner rollout, then pilot and do item analysis.
- Graphs and diagrams use bank/stimulus-figures.js in practice, review, print and study PDFs. The original situations provide the text fallback.
- File URL / standalone HTML is a backup, not a PWA install; publish over HTTPS for service-worker caching.
- App updates: change version in `sw.js` and `index.html` together to refresh cached content.
