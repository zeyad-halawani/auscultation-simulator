# Auscultation Simulator v3

Offline heart and lung auscultation trainer for family medicine residents and medical students. Built for Dr. Zeyad Halawani (Saudi Board of Family Medicine, National Guard Hospital, Medina) and for use alongside [Lub Dub](https://lubdupksa.com) digital stethoscopes.

Educational simulation only. Not for clinical use.

## Run it with no network

1. Unzip the folder, or open this project folder.
2. Double-click `index.html`.
3. Tap **Start listening**. The first tap turns sound on.

No install, no build step, and no internet. Progress stays in this browser (`localStorage`). Nothing is uploaded.

It also works if you serve the folder yourself:

```bash
python3 -m http.server 8741
```

Then open `http://127.0.0.1:8741/`.

Use headphones or a Lub Dub stethoscope paired as a Bluetooth headset. On a computer, Chrome and Edge can pick the output device from **Headphones / Lub Dub**. On iPhone, choose the headset in Control Center. The page cannot switch outputs in Safari.

## What you can do

- **Examine.** Drag or tap the chest piece on the front, side, or back. Heart points: aortic, pulmonic, Erb’s point, tricuspid, mitral, carotids, axilla. Lung fields: anterior, lateral, and posterior, upper, mid, and lower.
- **Learn.** Timing, where it is loudest, radiation, manoeuvres, and causes. Notes stay in English. The buttons switch between English and Arabic (right to left).
- **Drills.** Sixty-second naming rounds, a streak, and review of sounds you missed.
- **Quiz.** Eight questions, with an explanation of the right answer and of the one you chose.
- **Cases.** Six fictional patients. Examine them, then pick a diagnosis and read why it is right or wrong.
- **Compare.** Two traces side by side, or open a clip from your own stethoscope. That file stays on the device.

Sounds tagged **SIMULATED** are synthesized in the browser. Where a licence-clear manikin recording exists, **Real clip** plays it. See `LICENSES.md` and the Credits screen.

Heart rate, respiratory rate, bell or diaphragm, pressure, and slow-down (same pitch, longer cycle) apply to the simulation. A hard-pressed bell behaves like a diaphragm. Manoeuvres change what you hear: inspiration, expiration, breath-hold, Valsalva, squat, stand, left lateral, and leaning forward. An artefacts switch adds clothing rustle, a poor seal, clinic noise, talking, a crying child, and tubing knock. Cough quiets coarse crackles for a few seconds.

v2 also includes fixed splitting, tricuspid regurgitation, pulmonary stenosis, hypertrophic cardiomyopathy, a patent ductus, Still’s murmur, a pregnancy flow murmur, and atrial fibrillation. Cases add vitals and a next-step decision. Feedback names the guideline and does not quote it.

## If you later host it

This copy is not published. To put it on GitHub Pages yourself, push this folder to a repository and set Pages to serve the branch root (`index.html` at the top). Do not add a build step. The relative `css/` and `js/` files are enough. Pages is optional. The file is meant to be opened from disk in a hospital with no internet.

## Browsers

Current Chrome, Edge, Firefox, and Safari. Sound uses the Web Audio API. Output-device selection uses `setSinkId` where the browser has it, and falls back to the system output menu where it does not.
