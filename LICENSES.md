# Licences

## Original work

The page, the synthesis, the cases, and the teaching notes were written for this simulator. Synthesized sounds are labelled SIMULATED. They are schematic teaching sounds, not recordings of patients, and they are not for diagnosis or treatment.

## Manikin recordings (reused)

**HLS-CMDS: Heart and Lung Sounds Dataset Recorded from a Clinical Manikin using Digital Stethoscope**

- Authors: Yasaman Torabi, Shahram Shirani, James P. Reilly
- Recorded with a 3M Littmann CORE digital stethoscope on a CAE Juno manikin
- Licence: Creative Commons Attribution 4.0 International (CC BY 4.0)
- Commercial use: allowed
- Attribution: required
- No endorsement by the authors, McMaster University, or the instrument makers is implied
- Dataset: https://zenodo.org/records/15376628
- Paper: https://doi.org/10.1109/IEEEDATA.2025.3566012

Changes made in this app: each used clip was cut from 15 seconds to 6 seconds (starting at 1 second), converted to mono MP3 at 22,050 Hz and 40 kbps, and peak-normalized by at most +18 dB. The adapted clips stay under CC BY 4.0.

| Id | Dataset label | File | Recorded at |
| --- | --- | --- | --- |
| normal | Normal | F_N_A.wav | Apex |
| s3 | S3 | F_S3_A.wav | Apex |
| s4 | S4 | M_S4_LUSB.wav | Left upper sternal border |
| msm | Mid Systolic Murmur | M_MSM_RUSB.wav | Right upper sternal border |
| lsm | Late Systolic Murmur | F_LSM_A.wav | Apex |
| ldm | Late Diastolic Murmur | F_LDM_A.wav | Apex |
| vesicular | Normal | F_N_LLA.wav | Left lower anterior |
| wheeze | Wheezing | M_W_RMA.wav | Right mid anterior |
| fine | Fine Crackles | F_FC_RLA.wav | Right lower anterior |
| coarse | Coarse Crackles | M_CC_RLA.wav | Right lower anterior |
| rhonchi | Rhonchi | M_R_LMA.wav | Left mid anterior |
| pleural | Pleural Rub | M_PR_RLA.wav | Right lower anterior |
| esm | Early Systolic Murmur | F_ESM_LLSB.wav | Left lower sternal border |
| af | Atrial Fibrillation | F_AF_A.wav | Apex |
| tachy | Tachycardia | F_T_A.wav | Apex |

Mid-systolic, late-systolic, and late-diastolic clips are offered next to aortic stenosis, mitral valve prolapse, and mitral stenosis. The screen says they are manikin murmur examples, not a labelled diagnosis of that lesion.

## Considered and not included

- **CirCor DigiScope (PhysioNet)** and the **PhysioNet/CinC 2016** set use the Open Data Commons Attribution Licence. Commercial use of the *database* is allowed. Section 2.4 does not license copyright in the individual recordings. Not embedded.
- **George B. Moody PhysioNet Challenge 2022** ships a CC BY 4.0 licence file, but the audio is the same paediatric CirCor recordings and the right to redistribute those files is not clear enough. Not embedded.
- **ICBHI 2017** is released for research. No commercial licence is stated. Not used.
- **Wikimedia** auscultation files by James Heilman, MD are CC BY-SA 3.0 and GFDL (commercial use allowed, share-alike on adaptations). The murmur file is a carotid bruit. Overlapping sounds were taken from the CC BY manikin set instead.
- A **Kaggle** repost of HLS-CMDS marked CC0 was not used. The authors’ record is CC BY 4.0.
- **University of Michigan** heart-sound library: no open licence for redistribution.
