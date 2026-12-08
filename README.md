# Auscultation Simulator v7.1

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

Heart rate, respiratory rate, bell or diaphragm, pressure, and slow-down (same pitch, longer cycle) apply to the simulation. A hard-pressed bell behaves like a diaphragm. Manoeuvres change what you hear: inspiration, expiration, breath-hold, Valsalva, squat, stand, left lateral, and leaning forward. An artefacts switch adds clothing rustle, a poor seal, clinic noise, talking, and a crying child. Chest-piece rub is a separate, quiet option and is off unless you turn it on. Cough quiets coarse crackles for a few seconds. The rose-gold diaphragm is scaled to the chest in the photograph (about 4.4 cm on a 33.5 cm chest). Turn it over to the bell (about 3 cm) with the Bell button or a double-tap. Digital (Lub Dub) is the loud default, with amplification from 1× to 24×. Acoustic is the quieter realistic mode. Headphones make the low sounds clearer. Learn can show the teaching note in English, Arabic, or both, and Handgrip is one of the manoeuvres. Real clip plays the CC BY manikin recordings where one exists.

v2 also includes fixed splitting, tricuspid regurgitation, pulmonary stenosis, hypertrophic cardiomyopathy, a patent ductus, Still’s murmur, a pregnancy flow murmur, and atrial fibrillation. Cases add vitals and a next-step decision. Feedback names the guideline and does not quote it.

## If you later host it

This copy is not published. Every file sits in the folder root (`index.html`, `app.js`, `app.css`, `clips.js`, and the images) so a GitHub Pages upload from the website can take the folder as-is. No build step. Pages is optional. The page is meant to be opened from disk.

## Browsers

Current Chrome, Edge, Firefox, and Safari. Sound uses the Web Audio API. Output-device selection uses `setSinkId` where the browser has it, and falls back to the system output menu where it does not.
