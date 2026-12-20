# Phase 4 — Product content review

## Content currently represented on the website

| Content | Current website treatment | Status |
| --- | --- | --- |
| Product dashboard | Original supplied Brain Challenge dashboard screenshot in the hero | Included |
| Eye-tracking heatmap | Supplied MP4 demonstration with a session-level explanation | Included |
| EEG assessment | Original HTML sample report; identifying participant/study fields anonymized | Included as a sample |
| Combined EEG + eye-tracking | Original supplied report samples; copy explicitly avoids claiming synchronized capture | Included as samples |
| Platform inputs | Supported single-channel EEG setup and webcam gaze capture with calibration | Described at current known level |
| Session outputs | Visual trajectories, heatmaps, playback, CSV export and analytical reports | Described without adding unsupported specifications |

## Phase 4 safety/content change

The public EEG assessment sample previously contained a direct link to a raw EEG export on an external server. That link has been removed. The public sample now states that raw EEG exports and participant source files are not included.

The report explorer now describes the files as original, session-specific sample reports. Its existing disclaimer clarifies that sample values are not population benchmarks, clinical measurements or evidence of purchase intent.

## Claims intentionally not added

- No claim that EEG and eye-tracking capture are synchronized.
- No exact EEG hardware model, sampling rate, calibration accuracy, AOI/fixation specification or device compatibility list.
- No diagnostic, hiring suitability, personality inference or clinical efficacy claim.
- No pricing, recurring software revenue, customer count or sales figure.
- No named customer case study or customer outcome without written approval.
- No claim that sample-session metrics predict purchasing behavior or generalize to a population.

## Items requiring product-team confirmation before public launch

1. Exact supported EEG device model(s), connection requirements and any known limitations.
2. Webcam requirements, calibration procedure and environmental constraints.
3. Whether EEG and gaze are recorded independently or synchronized; if synchronized, the verified mechanism and conditions.
4. Definitions, units, interpretation limits and validation status for every displayed metric (including attention, meditation, valence, arousal, focus and calmness).
5. What the AI-assisted report actually generates, which inputs it uses, and what human review is expected.
6. Whether the supplied dashboard screenshot, heatmap video and every report segment are approved for public marketing use, including participant consent and data-processing permissions.
7. Whether the Mehrsam Pharmaceutical Development packaging study (two designs, 13 participants) may be named and described publicly, and which results, visuals and quotations are approved.

## Combined report privacy audit — still pending

The two combined HTML reports load their content from segmented files under `public/report-parts/`. The current report wrapper does not expose a raw EEG download link, but every segment still needs a complete privacy and permission review before unrestricted public launch. Removing files from the current branch also does not remove previously committed material from Git history.

## Release recommendation

The website can present the currently included assets as illustrative, session-specific product samples. Do not treat Phase 4 as final content approval until the product team confirms the technical items above and the complete report-segment/privacy audit is finished.
