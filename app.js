/* Auscultation simulator v7.1. Original synthesis. No network, no modules. */
(function () {
  "use strict";
  function clips() { return window.AUSC_CLIPS || {}; }
  const KEY = "lubdub-ausc-v2";

  const I18N = {
    en: {
      brand: "Auscultation Simulator",
      brandSub: "Heart and lung sounds · v7.1 · educational",
      loading: "Preparing the bedside…", close: "Close", keysH: "Keyboard",
      soundOn: "Sound on", soundOff: "Sound off", testSound: "Test sound",
      cantHear: "Can't hear?",
      cantHearBody: "Tap Test sound. Digital (Lub Dub) is the loud mode. Raise amplification, then volume. Headphones make the low sounds much clearer. On an iPhone, switch off silent mode. If an output device is unplugged, pick System output again.",
      stethMode: "Stethoscope", acoustic: "Acoustic", digital: "Digital (Lub Dub)",
      amp: "Amplification", presetWide: "Extended",
      notesEn: "English", notesAr: "Arabic", notesBoth: "Both", printNotes: "Print notes",
      whatH: "What it is", mechanismH: "Mechanism", flagsH: "Red flags", pearlH: "Clinical pearl", refH: "Reference",
      handgrip: "Handgrip",
      teachH: "Teaching note",
      simUnless: "SIMULATED unless you switch to a real clip.",
      phoneTip: "Headphones make the low sounds clearer. Digital is amplified, like a Lub Dub electronic stethoscope. Double-tap the chest piece to turn it over.",
      artefacts: "Artefacts", pressure: "Pressure", cough: "Cough",
      clothes: "Over clothing", clinic: "Clinic noise", talking: "Patient talking", cry: "Crying child",
      contactRub: "Chest-piece rub",
      digi: "Stethoscope mode", artOn: "Artefacts on",
      sealLight: "Light pressure: the seal is poor, so the sound is faint and hissy.",
      sealHard: "The bell is pressed hard, so the skin acts like a diaphragm and low sounds drop out.",
      clothesHint: "Listening through clothing muffles high sounds and adds rustle. Listen on skin.",
      breathNotMurmur: "This point is a lung field. A breath sound here is not the heart murmur.",
      backMiss: "The back has not been listened to yet.",
      axMiss: "The axilla has not been listened to yet.",
      posAS: "Aortic stenosis is checked at the base; regurgitation is often clearer leaning forward.",
      posMS: "Mitral stenosis is easiest at the apex, with the bell, in the left lateral position.",
      nextStep: "Next step",
      vitals: "Vitals",
      tabExamine: "Examine", tabLearn: "Learn", tabDrill: "Drills", tabQuiz: "Quiz",
      tabCase: "Cases", tabCompare: "Compare", tabProgress: "Progress", tabCredits: "Credits",
      front: "Front", side: "Side", back: "Back", patR: "Patient's right", patL: "Patient's left",
      labels: "Labels", placeHint: "Tap a point, or drag the chest piece onto it.",
      legHeart: "Heart", legLung: "Lung", legRad: "Radiation",
      heartFinding: "Heart finding", lungFinding: "Lung finding",
      play: "Play", pause: "Pause", diaphragm: "Diaphragm", bell: "Bell", slow: "Slow",
      sim: "Simulated", real: "Real clip", vol: "Volume", hr: "Heart rate", rr: "Breaths",
      manoeuvre: "Manoeuvre",
      rest: "Rest", inspire: "Inspire", expire: "Expire", hold: "Hold breath",
      valsalva: "Valsalva", squat: "Squat", stand: "Stand", leftlat: "Left lateral", lean: "Lean forward",
      pair: "Headphones / Lub Dub",
      pairHow: "Headphones are the clearest way to hear S3, S4, and a soft rumble. You can also pair a Lub Dub stethoscope as a Bluetooth headset, then pick it below if the browser lists it. On iPhone Safari, choose the headset in Control Center.",
      chooseOut: "Choose output", hpMode: "Headphone voicing", output: "Output",
      playSound: "Play sound", next: "Next", newQuiz: "New quiz",
      drillReady: "A 60-second round. Name the sound.",
      startDrill: "Start drill", reviewDue: "Review missed",
      compareH: "Compare two sounds",
      compareLead: "Hear one, then the other. The traces stay side by side.",
      playA: "Play A", playB: "Play B", alternate: "Alternate",
      yourClip: "Your stethoscope clip",
      yourClipLead: "Open a recording from a Lub Dub or any digital stethoscope. It is read on this device and is not uploaded.",
      playClip: "Play your clip",
      discB: "Educational simulation — not for clinical use.",
      disc: "Sounds tagged SIMULATED are synthesized in this browser. Manikin clips are CC BY 4.0 (see Credits). Cases are fictional. Nothing is uploaded. Progress stays in this browser only.",
      eduOnly: "Educational · not for clinical use",
      splashH: "Listen the way you would at the bedside",
      splashLead: "Put the chest piece on the torso. What you hear depends on the point, the bell or the diaphragm, and the manoeuvre.",
      splash1: "Heart points: aortic, pulmonic, Erb’s point, tricuspid, mitral, plus carotids and the axilla.",
      splash2: "Lung fields: anterior, lateral and posterior, upper, mid and lower.",
      splash3: "Learn, timed drills, a quiz with explanations, and fictional cases. Progress stays on this device.",
      splashNote: "Works with the network off. The first tap turns sound on. Headphones or a Lub Dub digital stethoscope are ideal.",
      start: "Start listening",
      orientFront: "You are facing the patient. The patient's right is on your left.",
      orientBack: "You are looking at the patient's back. The patient's right is on your right.",
      orientSide: "Lateral chest. Anterior is toward the left of the drawing, posterior toward the right.",
      systole: "Systole", diastole: "Diastole", insp: "Inspiration", exp: "Expiration",
      heldHeart: "Breath held · heart sounds continue",
      heldLung: "Breath held · silence",
      noSite: "Place the chest piece on a point to listen.",
      listening: "Listening at",
      placedElsewhere: "The chest piece is still on",
      waveHeart: "Phonocardiogram", waveLung: "Respiratory trace",
      slowNote: "Slow stretches the cycle and keeps the pitch. The rate you set does not change.",
      nowReal: "Manikin clip at its recorded tempo. The point you chose changes loudness only. Slow lowers the pitch a little.",
      needClip: "There is no real clip for this sound. The simulation is the reference.",
      defaultOut: "System output",
      sinkOk: "This browser can route sound when devices are listed.",
      sinkNo: "This browser cannot switch outputs. Use the system sound menu instead.",
      sinkFail: "Could not switch output. Sound stays on the current device.",
      clipReady: "Clip ready. It stays on this device.",
      clipBad: "Could not read that audio file.",
      nothingDue: "Nothing is due. Miss a sound in a drill and it comes back for review.",
      whichQ: "Which sound is this?",
      whereQ: "Where is this sound loudest?",
      question: "Question", score: "Score", streak: "Streak", time: "Time",
      drillGo: "Which sound is this?",
      drillDone: "Round over.",
      correctWord: "Correct",
      dayStreak: "Day streak", bestStreak: "Best streak",
      heard: "Sounds listened to", casesDone: "Cases completed", quizAcc: "Quiz accuracy",
      reset: "Clear progress on this device",
      resetAsk: "Clear the progress saved in this browser?",
      dueLabel: "Due for review",
      progressH: "Progress",
      localOnly: "Stored only in this browser (localStorage). Nothing is sent anywhere.",
      creditsH: "Credits and licences",
      backCases: "All cases",
      yourDx: "Your diagnosis",
      check: "This case",
      timing: "Timing", location: "Where", radiation: "Radiation", manoeuvres: "Manoeuvres", causes: "Causes",
      simLabel: "SIMULATED", realLabel: "MANIKIN · CC BY",
      listenClassic: "Playing at the usual point.",
      caseListLead: "Fictional patients. Examine them, then choose a diagnosis. You will be told why it is right or wrong.",
      notClinical: "Not for clinical use.",
      aiTag: "AI-generated illustration, not a real patient"
    },
    ar: {
      brand: "محاكي الإصغاء",
      brandSub: "أصوات القلب والرئة · الإصدار 7.1 · تعليمي",
      loading: "تجهيز السرير…", close: "إغلاق", keysH: "لوحة المفاتيح",
      soundOn: "الصوت يعمل", soundOff: "الصوت متوقف", testSound: "اختبر الصوت",
      cantHear: "لا تسمع؟",
      cantHearBody: "اضغط اختبر الصوت. الوضع الرقمي (Lub Dub) هو الأعلى. ارفع التضخيم ثم الصوت. السماعات توضح الأصوات المنخفضة. على الآيفون ألغِ وضع الصامت.",
      stethMode: "السماعة", acoustic: "صوتي", digital: "رقمي (Lub Dub)",
      amp: "التضخيم", presetWide: "مدى واسع",
      notesEn: "English", notesAr: "العربية", notesBoth: "معًا", printNotes: "طباعة الملاحظات",
      whatH: "ما هو", mechanismH: "الآلية", flagsH: "علامات الخطر", pearlH: "لؤلؤة سريرية", refH: "المرجع",
      handgrip: "قبضة اليد",
      teachH: "ملاحظة تعليمية",
      simUnless: "محاكاة، إلا إن اخترت التسجيل الحقيقي.",
      phoneTip: "السماعات توضح الأصوات المنخفضة. الوضع الرقمي مُضخَّم مثل سماعة Lub Dub الإلكترونية. المس قطعة الصدر مرتين لقلبها.",
      artefacts: "الشوائب", pressure: "الضغط", cough: "سعال",
      clothes: "فوق الملابس", clinic: "ضجيج العيادة", talking: "المريض يتكلم", cry: "طفل يبكي",
      contactRub: "احتكاك القطعة",
      digi: "وضع السماعة", artOn: "الشوائب مفعّلة",
      sealLight: "ضغط خفيف: العزل ضعيف، والصوت خافت وفيه هسهسة.",
      sealHard: "الجرس مضغوط بقوة، فيتصرف الجلد كغشاء وتختفي الأصوات المنخفضة.",
      clothesHint: "الإصغاء فوق الملابس يضعف الأصوات العالية ويضيف حفيفًا. اسمع على الجلد.",
      breathNotMurmur: "هذه ساحة رئة. صوت التنفس هنا ليس لغط القلب.",
      backMiss: "لم يُصغَ إلى الظهر بعد.",
      axMiss: "لم يُصغَ إلى الإبط بعد.",
      posAS: "تضيق الأبهر يُفحص عند القاعدة، والقلس أوضح غالبًا مع الميل للأمام.",
      posMS: "تضيق التاجي أسهل عند القمة، بالجرس، في الاضطجاع الأيسر.",
      nextStep: "الخطوة التالية",
      vitals: "العلامات الحيوية",
      tabExamine: "الفحص", tabLearn: "تعلّم", tabDrill: "تدريب", tabQuiz: "اختبار",
      tabCase: "حالات", tabCompare: "مقارنة", tabProgress: "التقدم", tabCredits: "المصادر",
      front: "أمام", side: "جانب", back: "خلف", patR: "يمين المريض", patL: "يسار المريض",
      labels: "الأسماء", placeHint: "المس النقطة، أو اسحب قطعة السماعة إليها.",
      legHeart: "القلب", legLung: "الرئة", legRad: "انتشار الصوت",
      heartFinding: "موجود قلبي", lungFinding: "موجود رئوي",
      play: "تشغيل", pause: "إيقاف", diaphragm: "الغشاء", bell: "الجرس", slow: "بطيء",
      sim: "محاكاة", real: "تسجيل حقيقي", vol: "الصوت", hr: "سرعة القلب", rr: "التنفس",
      manoeuvre: "مناورة",
      rest: "راحة", inspire: "شهيق", expire: "زفير", hold: "حبس النفس",
      valsalva: "فالسالفا", squat: "قرفصاء", stand: "وقوف", leftlat: "اضطجاع أيسر", lean: "ميل للأمام",
      pair: "سماعات / Lub Dub",
      pairHow: "السماعات أوضح طريق لسماع S3 و S4 والخرير الخافت. يمكن أيضاً قرن سماعة Lub Dub كسماعة بلوتوث ثم اختيارها هنا إن أظهرها المتصفح. في سفاري على آيفون اختر السماعة من مركز التحكم.",
      chooseOut: "اختيار المخرج", hpMode: "ضبط السماعات", output: "المخرج",
      playSound: "تشغيل الصوت", next: "التالي", newQuiz: "اختبار جديد",
      drillReady: "جولة ٦٠ ثانية. سمِّ الصوت.",
      startDrill: "ابدأ التدريب", reviewDue: "راجع الأخطاء",
      compareH: "قارن صوتين",
      compareLead: "اسمع واحدًا ثم الآخر. الرسمان يبقيان جنبًا إلى جنب.",
      playA: "تشغيل أ", playB: "تشغيل ب", alternate: "بالتناوب",
      yourClip: "تسجيلك من السماعة",
      yourClipLead: "افتح تسجيلًا من سماعة Lub Dub أو أي سماعة رقمية. يُقرأ على هذا الجهاز ولا يُرفع إلى أي شبكة.",
      playClip: "تشغيل تسجيلك",
      discB: "محاكاة تعليمية — ليست للاستخدام السريري.",
      disc: "الأصوات الموسومة SIMULATED تُصنَّع داخل هذا المتصفح. تسجيلات المانيكان برخصة CC BY 4.0 (انظر المصادر). الحالات خيالية. لا يُرفع شيء. التقدم يبقى في هذا المتصفح فقط.",
      eduOnly: "تعليمي · ليس للاستخدام السريري",
      splashH: "اسمع كما تفعل بجانب السرير",
      splashLead: "ضع قطعة السماعة على الجذع. ما تسمعه يعتمد على الموضع، والجرس أو الغشاء، والمناورة.",
      splash1: "نقاط القلب: aortic و pulmonic و Erb’s point و tricuspid و mitral، مع السباتيين والإبط.",
      splash2: "ساحات الرئة: أمامية وجانبية وخلفية، علوية ووسطى وسفلية.",
      splash3: "تعلّم، وتدريب موقوت، واختبار مع شرح، وحالات خيالية. التقدم يبقى على هذا الجهاز.",
      splashNote: "يعمل دون شبكة. أول لمسة تشغّل الصوت. السماعات أو سماعة Lub Dub الرقمية أنسب.",
      start: "ابدأ الاستماع",
      orientFront: "أنت تواجه المريض. يمين المريض على يسارك.",
      orientBack: "أنت تنظر إلى ظهر المريض. يمين المريض على يمينك.",
      orientSide: "صدر جانبي. الأمام نحو يسار الرسم، والخلف نحو يمينه.",
      systole: "انقباض", diastole: "انبساط", insp: "شهيق", exp: "زفير",
      heldHeart: "النفس محبوس · أصوات القلب مستمرة",
      heldLung: "النفس محبوس · صمت",
      noSite: "ضع قطعة السماعة على نقطة لتسمع.",
      listening: "تستمع عند",
      placedElsewhere: "قطعة السماعة ما زالت على",
      waveHeart: "مخطط أصوات القلب", waveLung: "مخطط التنفس",
      slowNote: "الوضع البطيء يطيل الدورة ويبقي الطبقة. الرقم الذي اخترته لا يتغير.",
      nowReal: "التسجيل الحقيقي بسرعته الأصلية. الموضع يغيّر الشدة فقط. البطء يخفض الطبقة قليلًا.",
      needClip: "لا يوجد تسجيل حقيقي لهذا الصوت. المحاكاة هي المرجع.",
      defaultOut: "مخرج الجهاز",
      sinkOk: "هذا المتصفح يستطيع تحويل المخرج إن ظهرت الأجهزة.",
      sinkNo: "هذا المتصفح لا يدعم اختيار المخرج. استخدم قائمة الصوت في النظام.",
      sinkFail: "تعذر تحويل المخرج. بقي الصوت على الجهاز الحالي.",
      clipReady: "التسجيل جاهز، ويبقى على هذا الجهاز.",
      clipBad: "تعذر قراءة ملف الصوت.",
      nothingDue: "لا أصوات مستحقة. أي خطأ في التدريب يعود لاحقًا للمراجعة.",
      whichQ: "ما هذا الصوت؟",
      whereQ: "أين يكون هذا الصوت أعلى؟",
      question: "سؤال", score: "النتيجة", streak: "سلسلة", time: "الوقت",
      drillGo: "ما هذا الصوت؟",
      drillDone: "انتهت الجولة.",
      correctWord: "صحيح",
      dayStreak: "سلسلة الأيام", bestStreak: "أفضل سلسلة",
      heard: "أصوات استُمعت", casesDone: "حالات أُنجزت", quizAcc: "دقة الاختبار",
      reset: "مسح التقدم على هذا الجهاز",
      resetAsk: "مسح التقدم المحفوظ في هذا المتصفح؟",
      dueLabel: "مستحق للمراجعة",
      progressH: "التقدم",
      localOnly: "محفوظ في هذا المتصفح فقط (localStorage). لا يُرسل شيء.",
      creditsH: "المصادر والحقوق",
      backCases: "كل الحالات",
      yourDx: "تشخيصك",
      check: "هذه الحالة",
      timing: "التوقيت", location: "الموضع", radiation: "الانتشار", manoeuvres: "المناورات", causes: "الأسباب",
      simLabel: "محاكاة", realLabel: "مانيكان · CC BY",
      listenClassic: "التشغيل عند الموضع المعتاد.",
      caseListLead: "مرضى خياليون. افحصهم ثم اختر التشخيص. ستظهر علة الصواب أو الخطأ.",
      notClinical: "ليس للاستخدام السريري.",
      aiTag: "رسم بالذكاء الاصطناعي، وليس مريضاً حقيقياً"
    }
  };

  const MANS = ["rest", "inspire", "expire", "hold", "valsalva", "squat", "stand", "handgrip", "leftlat", "lean"];

  const SITES = [
    { id: "aortic", view: "front", kind: "heart", side: "R", zone: "", x: 45, y: 33, label: "Ao", name: "Aortic" },
    { id: "pulmonic", view: "front", kind: "heart", side: "L", zone: "", x: 55, y: 33, label: "Pu", name: "Pulmonic" },
    { id: "erb", view: "front", kind: "heart", side: "L", zone: "", x: 56, y: 39, label: "Er", name: "Erb's point" },
    { id: "tricuspid", view: "front", kind: "heart", side: "L", zone: "", x: 53, y: 47, label: "Tr", name: "Tricuspid" },
    { id: "mitral", view: "front", kind: "heart", side: "L", zone: "", x: 63, y: 51, label: "Mi", name: "Mitral (apex)" },
    { id: "carotidR", view: "front", kind: "heart", side: "R", zone: "rad", x: 42, y: 18, label: "Ca", name: "Right carotid" },
    { id: "carotidL", view: "front", kind: "heart", side: "L", zone: "rad", x: 58, y: 18, label: "Ca", name: "Left carotid" },
    { id: "axilla", view: "front", kind: "heart", side: "L", zone: "rad", x: 86, y: 44, label: "Ax", name: "Left axilla" },
    { id: "infraclav", view: "front", kind: "heart", side: "L", zone: "rad", x: 61, y: 28, label: "IC", name: "Left infraclavicular" },
    { id: "trachea", view: "front", kind: "lung", side: "", zone: "upper", x: 50, y: 13, label: "Tk", name: "Trachea" },
    { id: "ant_ru", view: "front", kind: "lung", side: "R", zone: "upper", x: 34, y: 36, label: "RU", name: "Right upper anterior" },
    { id: "ant_lu", view: "front", kind: "lung", side: "L", zone: "upper", x: 67, y: 36, label: "LU", name: "Left upper anterior" },
    { id: "ant_rm", view: "front", kind: "lung", side: "R", zone: "mid", x: 30, y: 47, label: "RM", name: "Right mid anterior" },
    { id: "ant_lm", view: "front", kind: "lung", side: "L", zone: "mid", x: 71, y: 46, label: "LM", name: "Left mid anterior" },
    { id: "ant_rl", view: "front", kind: "lung", side: "R", zone: "lower", x: 36, y: 60, label: "RL", name: "Right lower anterior" },
    { id: "ant_ll", view: "front", kind: "lung", side: "L", zone: "lower", x: 65, y: 58, label: "LL", name: "Left lower anterior" },
    { id: "lat_ru", view: "front", kind: "lung", side: "R", zone: "upper", x: 14, y: 40, label: "RU", name: "Right lateral upper" },
    { id: "lat_rm", view: "front", kind: "lung", side: "R", zone: "mid", x: 12, y: 50, label: "RM", name: "Right lateral mid" },
    { id: "lat_rl", view: "front", kind: "lung", side: "R", zone: "lower", x: 16, y: 62, label: "RL", name: "Right lateral lower" },
    { id: "lat_lu", view: "front", kind: "lung", side: "L", zone: "upper", x: 88, y: 40, label: "LU", name: "Left lateral upper" },
    { id: "lat_lm", view: "front", kind: "lung", side: "L", zone: "mid", x: 90, y: 52, label: "LM", name: "Left lateral mid" },
    { id: "lat_ll", view: "front", kind: "lung", side: "L", zone: "lower", x: 86, y: 62, label: "LL", name: "Left lateral lower" },
    { id: "post_ru", view: "back", kind: "lung", side: "R", zone: "upper", x: 64, y: 40, label: "RU", name: "Right upper posterior" },
    { id: "post_lu", view: "back", kind: "lung", side: "L", zone: "upper", x: 36, y: 40, label: "LU", name: "Left upper posterior" },
    { id: "post_rm", view: "back", kind: "lung", side: "R", zone: "mid", x: 68, y: 52, label: "RM", name: "Right mid posterior" },
    { id: "post_lm", view: "back", kind: "lung", side: "L", zone: "mid", x: 32, y: 52, label: "LM", name: "Left mid posterior" },
    { id: "post_rl", view: "back", kind: "lung", side: "R", zone: "lower", x: 66, y: 66, label: "RL", name: "Right lower posterior" },
    { id: "post_ll", view: "back", kind: "lung", side: "L", zone: "lower", x: 34, y: 66, label: "LL", name: "Left lower posterior" }
  ];

  const MUR = {
    as: { aortic: 1, pulmonic: 0.55, erb: 0.4, tricuspid: 0.22, mitral: 0.16, carotidR: 0.92, carotidL: 0.58, axilla: 0.05 },
    ar: { aortic: 0.48, pulmonic: 0.5, erb: 1, tricuspid: 0.72, mitral: 0.25, carotidR: 0.08, carotidL: 0.08, axilla: 0.05 },
    mr: { aortic: 0.22, pulmonic: 0.28, erb: 0.42, tricuspid: 0.5, mitral: 1, carotidR: 0.05, carotidL: 0.05, axilla: 0.82 },
    ms: { aortic: 0.08, pulmonic: 0.1, erb: 0.28, tricuspid: 0.42, mitral: 1, carotidR: 0, carotidL: 0, axilla: 0.16 },
    mvp: { aortic: 0.12, pulmonic: 0.18, erb: 0.32, tricuspid: 0.4, mitral: 1, carotidR: 0, carotidL: 0, axilla: 0.5 },
    vsd: { aortic: 0.3, pulmonic: 0.52, erb: 0.86, tricuspid: 1, mitral: 0.4, carotidR: 0.08, carotidL: 0.08, axilla: 0.12 },
    rub: { aortic: 0.35, pulmonic: 0.5, erb: 1, tricuspid: 0.9, mitral: 0.32, carotidR: 0, carotidL: 0, axilla: 0.05 },
    tr: { tricuspid: 1, erb: 0.72, pulmonic: 0.4, mitral: 0.22, aortic: 0.1, axilla: 0.08, carotidR: 0, carotidL: 0, infraclav: 0.1 },
    ps: { pulmonic: 1, erb: 0.5, aortic: 0.22, tricuspid: 0.28, mitral: 0.12, carotidR: 0.08, carotidL: 0.15, axilla: 0.05, infraclav: 0.35 },
    hcm: { erb: 1, tricuspid: 0.82, mitral: 0.5, pulmonic: 0.45, aortic: 0.32, carotidR: 0.2, carotidL: 0.18, axilla: 0.12, infraclav: 0.2 },
    pda: { infraclav: 1, pulmonic: 0.82, erb: 0.4, aortic: 0.22, tricuspid: 0.18, mitral: 0.1, carotidR: 0, carotidL: 0.12, axilla: 0.08 },
    stills: { tricuspid: 1, erb: 0.55, pulmonic: 0.3, mitral: 0.28, aortic: 0.12, axilla: 0.08, carotidR: 0, carotidL: 0, infraclav: 0.15 },
    flow: { pulmonic: 1, aortic: 0.72, erb: 0.4, tricuspid: 0.22, mitral: 0.16, carotidR: 0.2, carotidL: 0.15, axilla: 0.05, infraclav: 0.35 }
  };

  function clipNote(exact, detail) {
    return "Real manikin clip (HLS-CMDS, CC BY 4.0): " + detail + ". Trimmed to 6 seconds, mono MP3, peak-normalized up to +18 dB. Not a patient recording. " +
      (exact ? "Loudness still follows the point you chose." : "This is not a labelled diagnosis of the simulated lesion. Loudness follows the point you chose.");
  }

  const SOUNDS = [
    { id: "normal", kind: "heart", name: "Normal S1/S2", best: "mitral", real: "normal",
      realNote: clipNote(true, "normal heart sounds at the apex (F_N_A.wav)"),
      timing: "S1 (lub) at the start of systole, S2 (dub) at the start of diastole. At a usual rate diastole is longer than systole.",
      where: "S1 is louder at the apex. S2 is louder at the aortic and pulmonic areas.",
      radiation: "Both sounds are heard widely, but they do not radiate like a murmur.",
      manoeuvres: "Inspiration splits S2 at the pulmonic area (A2 then P2). Expiration closes the split.",
      causes: "A normal valve exam. A split that stays wide in expiration is a different sound in this library (fixed split).",
      why: "Normal S1 and S2. S1 is mitral and tricuspid closure. S2 is aortic then pulmonic closure. No murmur between them.",
      short: "Normal lub-dub, no murmur.",
      whereAns: "s1apex",
      whereChoices: [
        { id: "s1apex", en: "S1 louder at the apex, S2 louder at the base" },
        { id: "onlyapex", en: "Only at the apex, nothing at the base" },
        { id: "neck", en: "Loudest over the carotids" },
        { id: "back", en: "Loudest over the lung bases" }
      ] },
    { id: "split", kind: "heart", name: "Physiologic split S2", best: "pulmonic",
      timing: "Two close sounds at the end of systole: A2 then P2.",
      where: "Pulmonic area, left 2nd intercostal space.",
      radiation: "The split is much less obvious at the aortic area.",
      manoeuvres: "Widens in inspiration, closes in expiration.",
      causes: "Normal when it moves with breathing. Compare with fixed split, which stays open in expiration.",
      why: "Physiologic splitting of S2. Inspiration delays pulmonic closure, so you hear A2 then P2 at the pulmonic area.",
      short: "Split S2 that widens with inspiration.",
      whereAns: "pulm",
      whereChoices: [
        { id: "pulm", en: "Pulmonic area, wider in inspiration" },
        { id: "apex", en: "Apex, with the bell" },
        { id: "aortic", en: "Aortic area only, no change with breathing" },
        { id: "axilla", en: "Left axilla" }
      ] },
    { id: "s3", kind: "heart", name: "S3 gallop", best: "mitral", real: "s3",
      realNote: clipNote(true, "third heart sound at the apex (F_S3_A.wav)"),
      timing: "Low thud in early diastole, about 0.12–0.16 s after S2. The cadence is ken-tuck-y.",
      where: "Apex, bell, patient in the left lateral position.",
      radiation: "Sometimes toward the lower left sternal border if the right ventricle is the cause.",
      manoeuvres: "Louder with more filling: left lateral, and often after a few beats of exercise (not simulated).",
      causes: "Can be normal in young people and in pregnancy. In older adults it suggests heart failure or volume overload.",
      why: "An S3 is a low-pitched early diastolic sound after S2, best with the bell at the apex in the left lateral position.",
      short: "S3, early diastolic, low, apex, bell.",
      whereAns: "apex",
      whereChoices: [
        { id: "apex", en: "Apex with the bell, left lateral" },
        { id: "aortic", en: "Aortic area with the diaphragm" },
        { id: "neck", en: "Over the trachea" },
        { id: "base", en: "Only at the lung bases" }
      ] },
    { id: "s4", kind: "heart", name: "S4 gallop", best: "mitral", real: "s4",
      realNote: clipNote(true, "fourth heart sound at the left upper sternal border (M_S4_LUSB.wav). S4 is usually louder at the apex; this clip was recorded higher on the sternum."),
      timing: "Low sound just before S1 (late diastole). The cadence is ten-nes-see.",
      where: "Apex, bell, left lateral.",
      radiation: "Stays near the apex, or the lower left sternal border if right-sided.",
      manoeuvres: "Left lateral and the bell bring it out. It fades when the atria are fibrillating, which is not simulated.",
      causes: "A stiff ventricle: hypertension, ischaemia, aortic stenosis, hypertrophic cardiomyopathy.",
      why: "An S4 is a low presystolic sound just before S1, from atrial contraction into a stiff ventricle. Bell, apex, left lateral.",
      short: "S4, just before S1, low, apex, bell.",
      whereAns: "apex",
      whereChoices: [
        { id: "apex", en: "Apex with the bell, just before S1" },
        { id: "erb", en: "Erb's point, all through diastole" },
        { id: "carotid", en: "Carotids" },
        { id: "exp", en: "Only in expiration over the trachea" }
      ] },
    { id: "as", kind: "heart", name: "Aortic stenosis", best: "aortic", real: "msm",
      realNote: clipNote(false, "mid-systolic murmur at the right upper sternal border (M_MSM_RUSB.wav)"),
      timing: "Crescendo-decrescendo (diamond) systolic ejection murmur. Severe stenosis softens S2.",
      where: "Right 2nd intercostal space (aortic area).",
      radiation: "Into both carotids, more to the right.",
      manoeuvres: "Softer during Valsalva strain and on standing. Louder with squatting.",
      causes: "Calcific degeneration, a bicuspid valve, rheumatic disease.",
      why: "Aortic stenosis is a harsh diamond-shaped systolic murmur, loudest at the aortic area and the carotids, often with a soft S2.",
      short: "Diamond systolic murmur, aortic area, carotids.",
      whereAns: "aortic",
      whereChoices: [
        { id: "aortic", en: "Aortic area and the carotids" },
        { id: "apex", en: "Apex and the axilla" },
        { id: "llsb", en: "Lower left sternal border" },
        { id: "erb", en: "Erb's point only, in diastole" }
      ] },
    { id: "ar", kind: "heart", name: "Aortic regurgitation", best: "erb",
      timing: "Blowing decrescendo murmur starting at S2 and running through diastole.",
      where: "Erb's point (left 3rd intercostal space), diaphragm.",
      radiation: "Down the left sternal border. Not into the axilla.",
      manoeuvres: "Louder leaning forward, breath held after expiration.",
      causes: "Bicuspid valve, endocarditis, aortic root dilation, rheumatic disease.",
      why: "Aortic regurgitation is a high-pitched diastolic blow from S2, loudest at Erb's point with the patient leaning forward.",
      short: "Diastolic blow, Erb's point, lean forward.",
      whereAns: "erb",
      whereChoices: [
        { id: "erb", en: "Erb's point, leaning forward, diaphragm" },
        { id: "apexbell", en: "Apex with the bell" },
        { id: "carotid", en: "Carotids in systole" },
        { id: "axilla", en: "Left axilla" }
      ] },
    { id: "mr", kind: "heart", name: "Mitral regurgitation", best: "mitral",
      timing: "Holosystolic plateau. It starts with S1 and goes up to S2.",
      where: "Apex, diaphragm.",
      radiation: "To the left axilla.",
      manoeuvres: "Left lateral makes the apex easier to hear. Valsalva strain and standing make most mitral regurgitation softer.",
      causes: "Prolapse, ischaemic papillary muscle dysfunction, rheumatic disease, endocarditis, ventricular dilation.",
      why: "Mitral regurgitation is a holosystolic blowing murmur, loudest at the apex, radiating to the axilla.",
      short: "Holosystolic, apex to axilla.",
      whereAns: "apex",
      whereChoices: [
        { id: "apex", en: "Apex, radiating to the axilla" },
        { id: "aortic", en: "Aortic area and carotids" },
        { id: "erb", en: "Erb's point in diastole" },
        { id: "neck", en: "Trachea in inspiration" }
      ] },
    { id: "ms", kind: "heart", name: "Mitral stenosis", best: "mitral", real: "ldm",
      realNote: clipNote(false, "late diastolic murmur at the apex (F_LDM_A.wav). A full mitral stenosis rumble also has an opening snap and a mid-diastolic component."),
      timing: "Opening snap after S2, then a low rumble in mid-diastole, with a presystolic accentuation in sinus rhythm.",
      where: "Apex, bell, left lateral.",
      radiation: "Little. It does not go to the carotids or the axilla the way a systolic murmur does.",
      manoeuvres: "Left lateral position and the bell. Exercise increases flow, not simulated beyond heart rate.",
      causes: "Almost always rheumatic.",
      why: "Mitral stenosis is a low diastolic rumble at the apex with the bell, often with an opening snap, best in the left lateral position.",
      short: "Diastolic rumble, apex, bell, opening snap.",
      whereAns: "apex",
      whereChoices: [
        { id: "apex", en: "Apex with the bell, left lateral" },
        { id: "erb", en: "Erb's point with the diaphragm" },
        { id: "aortic", en: "Aortic area in systole" },
        { id: "base", en: "Both lung bases" }
      ] },
    { id: "mvp", kind: "heart", name: "Mitral valve prolapse", best: "mitral", real: "lsm",
      realNote: clipNote(false, "late systolic murmur at the apex (F_LSM_A.wav). A click is not guaranteed in this clip."),
      timing: "Mid-systolic click, then a murmur that crescendos up to S2.",
      where: "Apex.",
      radiation: "Toward the axilla if the murmur is loud.",
      manoeuvres: "Standing and Valsalva move the click earlier and lengthen the murmur. Squatting delays the click.",
      causes: "Myxomatous valve. Sometimes with connective-tissue disease.",
      why: "Mitral valve prolapse gives a mid-systolic click and a late systolic murmur at the apex. Less blood in the heart (stand, Valsalva) makes the click earlier.",
      short: "Click then late systolic murmur at the apex.",
      whereAns: "apex",
      whereChoices: [
        { id: "apex", en: "Apex; click moves earlier on standing" },
        { id: "aortic", en: "Aortic area, diamond shaped" },
        { id: "llsb", en: "Lower left sternal border, harsh, all of systole" },
        { id: "neck", en: "Neck, inspiratory only" }
      ] },
    { id: "vsd", kind: "heart", name: "VSD", best: "tricuspid",
      timing: "Harsh holosystolic murmur.",
      where: "Left lower sternal border (tricuspid area).",
      radiation: "It stays along the left sternal border rather than the axilla.",
      manoeuvres: "Little change with respiration. Tricuspid regurgitation, a separate sound here, gets louder on inspiration.",
      causes: "Congenital ventricular septal defect. A new harsh murmur at the sternal border after infarction is the ischaemic VSD.",
      why: "A ventricular septal defect is a harsh holosystolic murmur loudest at the left lower sternal border.",
      short: "Harsh holosystolic murmur at the lower left sternal border.",
      whereAns: "llsb",
      whereChoices: [
        { id: "llsb", en: "Lower left sternal border" },
        { id: "apex", en: "Apex and axilla" },
        { id: "aortic", en: "Aortic area and carotids" },
        { id: "dias", en: "Diastole at Erb's point" }
      ] },
    { id: "rub", kind: "heart", name: "Pericardial rub", best: "erb",
      timing: "Scratchy, to-and-fro, in systole and diastole. Often two or three components.",
      where: "Left sternal border, diaphragm, patient sitting and leaning forward.",
      radiation: "Local. It does not radiate to the carotids.",
      manoeuvres: "It continues, and may be clearer, when the breath is held. A pleural rub stops.",
      causes: "Viral or idiopathic pericarditis, autoimmune disease, uraemia, after myocardial infarction or surgery.",
      why: "A pericardial rub is a scratch in systole and diastole at the left sternal border. It does not stop when the breath is held.",
      short: "Scratchy rub, left sternal border, persists on breath-hold.",
      whereAns: "lsb",
      whereChoices: [
        { id: "lsb", en: "Left sternal border, still there on breath-hold" },
        { id: "base", en: "Lung base, gone on breath-hold" },
        { id: "apex", en: "Apex to axilla, systole only" },
        { id: "neck", en: "Neck in inspiration" }
      ] },
    { id: "fixed", kind: "heart", name: "Fixed split S2", best: "pulmonic",
      timing: "A2 then P2, and the gap barely changes with breathing.",
      where: "Pulmonic area.",
      radiation: "Less obvious at the aortic area.",
      manoeuvres: "Inspiration and expiration leave the split about the same.",
      causes: "Classically an atrial septal defect. Also a conduction delay in some people.",
      why: "Fixed splitting stays open in expiration. Physiologic splitting closes when the patient breathes out.",
      short: "Split S2 that does not close on expiration.",
      whereAns: "pulm",
      whereChoices: [
        { id: "pulm", en: "Pulmonic area, same split in and out" },
        { id: "apex", en: "Apex only, with the bell" },
        { id: "carotid", en: "Carotids in systole" },
        { id: "base", en: "Lung bases" }
      ] },
    { id: "tr", kind: "heart", name: "Tricuspid regurgitation", best: "tricuspid",
      timing: "Holosystolic, similar shape to mitral regurgitation.",
      where: "Lower left sternal border.",
      radiation: "Little toward the axilla. It does not prefer the apex.",
      manoeuvres: "Louder on inspiration (more blood into the right heart). Softer on expiration.",
      causes: "Right-heart dilation, pulmonary hypertension, endocarditis, a device wire.",
      why: "Tricuspid regurgitation is holosystolic at the lower left sternal border and gets louder when the patient breathes in. Mitral regurgitation does not.",
      short: "Holosystolic at the sternal border, louder on inspiration.",
      whereAns: "llsb",
      whereChoices: [
        { id: "llsb", en: "Lower left sternal border, louder on inspiration" },
        { id: "apex", en: "Apex to the axilla, unchanged by inspiration" },
        { id: "aortic", en: "Aortic area, diamond shaped" },
        { id: "neck", en: "Neck in inspiration only" }
      ] },
    { id: "ps", kind: "heart", name: "Pulmonary stenosis", best: "pulmonic",
      timing: "Crescendo-decrescendo systolic ejection murmur. P2 is soft if the stenosis is severe.",
      where: "Pulmonic area, left 2nd intercostal space.",
      radiation: "Toward the left neck, not the carotids the way aortic stenosis does.",
      manoeuvres: "Louder on inspiration.",
      causes: "Congenital pulmonary stenosis. An ejection sound may be present; this model keeps the murmur.",
      why: "Pulmonary stenosis is a systolic ejection murmur loudest at the pulmonic area and louder on inspiration. Aortic stenosis is louder at the right upper sternal border and the carotids.",
      short: "Systolic ejection murmur at the pulmonic area.",
      whereAns: "pulm",
      whereChoices: [
        { id: "pulm", en: "Pulmonic area, louder on inspiration" },
        { id: "aortic", en: "Aortic area and both carotids" },
        { id: "apex", en: "Apex in diastole" },
        { id: "llsb", en: "Lower left sternal border, all of systole, harsh" }
      ] },
    { id: "hcm", kind: "heart", name: "Hypertrophic cardiomyopathy", best: "erb",
      timing: "Systolic ejection murmur, often with a jerky pulse in real life.",
      where: "Left sternal border, sometimes the apex.",
      radiation: "It does not radiate to the carotids as reliably as aortic stenosis.",
      manoeuvres: "Louder with Valsalva and standing (less blood in the heart). Softer with squatting. Aortic stenosis does the opposite.",
      causes: "Dynamic left-ventricular outflow obstruction from septal hypertrophy.",
      why: "The murmur of hypertrophic cardiomyopathy is systolic at the left sternal border and gets louder during Valsalva or on standing. Aortic stenosis gets softer with those manoeuvres.",
      short: "Systolic murmur that gets louder with Valsalva.",
      whereAns: "lsb",
      whereChoices: [
        { id: "lsb", en: "Left sternal border, louder with Valsalva" },
        { id: "aortic", en: "Aortic area, softer with Valsalva" },
        { id: "dias", en: "Diastole at the apex with the bell" },
        { id: "neck", en: "Trachea in inspiration" }
      ] },
    { id: "pda", kind: "heart", name: "Patent ductus arteriosus", best: "infraclav",
      timing: "Continuous, machinery, through systole and diastole.",
      where: "Left infraclavicular area and the pulmonic area.",
      radiation: "May be heard at the back in infants. Here it stays under the left clavicle.",
      manoeuvres: "It does not stop between S1 and S2 the way a to-and-fro rub can.",
      causes: "A ductus that stays open. In a premature infant this is a neonatal problem. This model is the continuous murmur.",
      why: "A patent ductus is a continuous murmur under the left clavicle, spilling from systole into diastole.",
      short: "Continuous machinery murmur under the left clavicle.",
      whereAns: "ic",
      whereChoices: [
        { id: "ic", en: "Left infraclavicular area, systole and diastole" },
        { id: "apex", en: "Apex, systole only" },
        { id: "erb", en: "Erb's point, diastole only" },
        { id: "base", en: "Both lung bases" }
      ] },
    { id: "stills", kind: "heart", name: "Still's murmur", best: "tricuspid", real: "esm",
      realNote: clipNote(false, "early systolic murmur at the left lower sternal border (F_ESM_LLSB.wav). A Still's murmur is vibratory; this clip is only the timing neighbour."),
      timing: "Musical, vibratory, mid-systolic. Short. S1 and S2 stay normal.",
      where: "Lower left sternal border, sometimes toward the apex.",
      radiation: "It does not fill the axilla or the carotids.",
      manoeuvres: "Louder when lying down and with fever or exercise (higher flow). Softer sitting up, which this model simplifies as a quieter murmur than a VSD.",
      causes: "Innocent childhood murmur from flow in a normal heart. No thrill in real life.",
      why: "Still's murmur is a musical mid-systolic buzz at the lower left sternal border. A VSD is harsher, louder, and holosystolic.",
      short: "Musical mid-systolic innocent murmur.",
      whereAns: "llsb",
      whereChoices: [
        { id: "llsb", en: "Lower left sternal border, musical, mid-systole" },
        { id: "holo", en: "Harsh and holosystolic at the same place" },
        { id: "aortic", en: "Aortic area and carotids" },
        { id: "neck", en: "Neck, inspiration only" }
      ] },
    { id: "flow", kind: "heart", name: "Flow murmur", best: "pulmonic",
      timing: "Soft crescendo-decrescendo systolic murmur. S2 is normal.",
      where: "Pulmonic area, sometimes the aortic area.",
      radiation: "It stays quiet in the carotids. It does not reach the axilla.",
      manoeuvres: "Common in pregnancy, anaemia, and fever, when flow is high.",
      causes: "Normal valves with a high stroke volume. Not a stenotic valve.",
      why: "A flow murmur is a soft systolic ejection sound at the base with a normal S2. Severe aortic stenosis is harsh, radiates to the carotids, and softens S2.",
      short: "Soft systolic flow murmur, normal S2.",
      whereAns: "base",
      whereChoices: [
        { id: "base", en: "Pulmonic or aortic area, soft, normal S2" },
        { id: "carotid", en: "Harsh, carotids, soft S2" },
        { id: "apex", en: "Apex, all of systole, to the axilla" },
        { id: "dias", en: "Diastole at Erb's point" }
      ] },
    { id: "af", kind: "heart", name: "Atrial fibrillation", best: "mitral", real: "af",
      realNote: clipNote(true, "atrial fibrillation at the apex (F_AF_A.wav)"),
      timing: "Irregularly irregular. No S4, because the atria are not contracting together.",
      where: "Anywhere you hear the heart. The apex is a fair place to time it.",
      radiation: "The rhythm, not a murmur, is the finding.",
      manoeuvres: "None change the irregularity.",
      causes: "Age, valve disease, heart failure, thyroid disease, alcohol. Feel the pulse as well. This page only plays the rhythm.",
      why: "Atrial fibrillation is an irregularly irregular rhythm without an S4. The manikin clip is the real recording. The simulated version jitters the cycle length.",
      short: "Irregularly irregular rhythm, no S4.",
      whereAns: "rhythm",
      whereChoices: [
        { id: "rhythm", en: "The rhythm is irregular at the usual points" },
        { id: "aortic", en: "Only the aortic area, in diastole" },
        { id: "neck", en: "Only the trachea" },
        { id: "bases", en: "Only the lung bases" }
      ] },
    { id: "vesicular", kind: "lung", name: "Vesicular breath sounds", best: "ant_rl", real: "vesicular",
      realNote: clipNote(true, "normal lung sounds, left lower anterior (F_N_LLA.wav)"),
      timing: "Inspiration longer and louder than expiration. No pause. Soft and low.",
      where: "Most of both lungs.",
      radiation: "Not a radiated sound.",
      manoeuvres: "Deeper inspiration makes them clearer. They vanish on breath-hold.",
      causes: "Normal lung under the stethoscope.",
      why: "Vesicular sounds are the normal soft breath sound: inspiration longer than expiration, no gap.",
      short: "Normal soft breath sounds, inspiration longer.",
      whereAns: "lungs",
      whereChoices: [
        { id: "lungs", en: "Over most of the lung fields" },
        { id: "trach", en: "Only over the trachea" },
        { id: "apex", en: "Only at the cardiac apex" },
        { id: "neckonly", en: "Only in the neck, inspiration" }
      ] },
    { id: "bronchovesicular", kind: "lung", name: "Bronchovesicular sounds", best: "ant_ru",
      timing: "Inspiration and expiration about equal in length and loudness. Intermediate pitch. Little or no pause between them.",
      where: "Normal over the main bronchi: the upper anterior chest beside the sternum, and between the scapulae.",
      radiation: "Not a radiated heart sound. Quieter at the bases than at the upper chest.",
      manoeuvres: "A deeper breath keeps the same 1:1 pattern. Silent on breath-hold.",
      causes: "Normal at the bronchi. If you hear this pattern at the bases, the lung there is denser than it should be.",
      why: "Bronchovesicular sounds sit between vesicular and bronchial: medium pitch, inspiration and expiration about equal, no long gap.",
      short: "Medium pitch, inspiration and expiration about equal.",
      whereAns: "upper",
      whereChoices: [
        { id: "upper", en: "Upper chest beside the sternum, and between the scapulae" },
        { id: "bases", en: "Only the lung bases, inspiration much longer" },
        { id: "trachonly", en: "Only the trachea, with a clear gap" },
        { id: "apex", en: "Cardiac apex in systole" }
      ] },
    { id: "bronchial", kind: "lung", name: "Bronchial breathing", best: "trachea",
      timing: "Inspiration and expiration about equal, with a clear gap. Louder and higher than vesicular sounds.",
      where: "Normal over the trachea. Over the lung it means the alveoli are solid or full.",
      radiation: "Heard where consolidation touches a large airway.",
      manoeuvres: "Unchanged in character by a deeper breath, and silent on breath-hold.",
      causes: "Pneumonia with consolidation. Sometimes dense fibrosis or compression above an effusion.",
      why: "Bronchial breathing is tubular, with equal inspiration and expiration and a gap. Over the lung it suggests consolidation.",
      short: "Tubular breathing, equal phases, gap. Consolidation if over lung.",
      whereAns: "trach",
      whereChoices: [
        { id: "trach", en: "Trachea normally; over consolidated lung" },
        { id: "bases", en: "Only the bases, late inspiration, discontinuous" },
        { id: "exp", en: "Diffuse, musical, expiration" },
        { id: "apex", en: "Cardiac apex in diastole" }
      ] },
    { id: "fine", kind: "lung", name: "Fine crackles", best: "post_rl", real: "fine",
      realNote: clipNote(true, "fine crackles, right lower anterior (F_FC_RLA.wav)"),
      timing: "Brief, high, late in inspiration. Like hair rolled near the ear.",
      where: "Usually the bases, both sides if the cause is oedema or fibrosis. One side if pneumonia.",
      radiation: "Local to the affected lung.",
      manoeuvres: "Heard on inspiration. Silent on breath-hold. They do not clear with cough the way secretions do.",
      causes: "Pulmonary oedema, interstitial fibrosis, early or atypical pneumonia.",
      why: "Fine crackles are short, high, late-inspiratory pops, typically at the bases.",
      short: "Fine late-inspiratory crackles at the bases.",
      whereAns: "bases",
      whereChoices: [
        { id: "bases", en: "Lung bases, late inspiration" },
        { id: "neck", en: "Neck, throughout inspiration" },
        { id: "exp", en: "Expiration, musical, both lungs" },
        { id: "apex", en: "Cardiac apex in systole" }
      ] },
    { id: "coarse", kind: "lung", name: "Coarse crackles", best: "ant_rl", real: "coarse",
      realNote: clipNote(true, "coarse crackles, right lower anterior (M_CC_RLA.wav)"),
      timing: "Louder, lower, slightly longer pops, earlier in inspiration than fine crackles.",
      where: "Affected lobes, often the bases.",
      radiation: "Local.",
      manoeuvres: "May shift or clear after a cough (cough is not simulated).",
      causes: "Secretions: bronchiectasis, chronic bronchitis, resolving pneumonia.",
      why: "Coarse crackles are lower and earlier in inspiration than fine crackles, and suggest fluid or secretions in larger airways.",
      short: "Coarse early crackles, lower and longer than fine ones.",
      whereAns: "lobes",
      whereChoices: [
        { id: "lobes", en: "Over the affected lobe, earlier in inspiration" },
        { id: "neck", en: "Neck only" },
        { id: "musical", en: "Musical and continuous in expiration" },
        { id: "hold", en: "Continues unchanged on breath-hold" }
      ] },
    { id: "wheeze", kind: "lung", name: "Wheeze", best: "ant_rm", real: "wheeze",
      realNote: clipNote(true, "wheezing, right mid anterior (M_W_RMA.wav)"),
      timing: "Continuous and musical, mostly expiration.",
      where: "Diffuse in asthma. A single wheeze in one place can be a local obstruction.",
      radiation: "Can be heard widely when bronchospasm is diffuse.",
      manoeuvres: "Forced expiration makes it louder. Silent on breath-hold.",
      causes: "Asthma, COPD, bronchiolitis. A fixed local wheeze needs a look for a foreign body or tumour.",
      why: "A wheeze is a continuous musical sound, usually expiratory, from narrowed small airways.",
      short: "Musical wheeze, mostly expiration.",
      whereAns: "exp",
      whereChoices: [
        { id: "exp", en: "Diffuse, louder in expiration" },
        { id: "inspneck", en: "Neck, inspiration only" },
        { id: "bases", en: "Bases, discontinuous, late inspiration" },
        { id: "lsb", en: "Left sternal border, both phases, breath held" }
      ] },
    { id: "rhonchi", kind: "lung", name: "Rhonchi", best: "ant_lm", real: "rhonchi",
      realNote: clipNote(true, "rhonchi, left mid anterior (M_R_LMA.wav)"),
      timing: "Continuous, low-pitched, snoring, mostly expiration.",
      where: "Over the large bronchi, often central chest.",
      radiation: "Local to the airway that holds the secretion.",
      manoeuvres: "May change after a cough. Silent on breath-hold.",
      causes: "Secretions in larger airways: bronchitis, COPD.",
      why: "Rhonchi are low continuous snoring sounds in expiration, from secretions in larger airways. A wheeze is higher and more musical.",
      short: "Low snoring rhonchi, mostly expiration.",
      whereAns: "low",
      whereChoices: [
        { id: "low", en: "Central chest, low-pitched, expiration" },
        { id: "high", en: "High musical wheeze only" },
        { id: "neck", en: "Inspiratory, over the neck" },
        { id: "apex", en: "Cardiac apex in diastole" }
      ] },
    { id: "stridor", kind: "lung", name: "Stridor", best: "trachea",
      timing: "High, monophonic, loudest in inspiration.",
      where: "Neck and upper chest, louder than at the bases.",
      radiation: "Heard without a stethoscope when it is severe. Here it is loudest at the trachea.",
      manoeuvres: "Inspiration makes it obvious. It is not a lung-base sound.",
      causes: "Upper-airway narrowing: croup, epiglottitis, anaphylaxis, inhaled foreign body, goitre, vocal-cord paralysis. In real life this can be an emergency. This page is not for that decision.",
      why: "Stridor is a high inspiratory sound from the upper airway, loudest at the neck, not a wheeze from the chest.",
      short: "Inspiratory stridor, loudest at the neck.",
      whereAns: "neck",
      whereChoices: [
        { id: "neck", en: "Neck and trachea, in inspiration" },
        { id: "bases", en: "Both bases, in expiration" },
        { id: "apex", en: "Cardiac apex" },
        { id: "axilla", en: "Axilla in systole" }
      ] },
    { id: "pleural", kind: "lung", name: "Pleural rub", best: "ant_rl", real: "pleural",
      realNote: clipNote(true, "pleural rub, right lower anterior (M_PR_RLA.wav)"),
      timing: "Creaking or leathery, in inspiration and expiration. Not musical.",
      where: "A small area of chest wall, often the lower lateral chest.",
      radiation: "Very local.",
      manoeuvres: "It stops when the breath is held. A pericardial rub does not.",
      causes: "Pleurisy from pneumonia, infarction, autoimmune disease, or a malignant deposit.",
      why: "A pleural rub is a local creak in both phases of breathing and disappears on breath-hold.",
      short: "Pleural creak, both phases, stops on breath-hold.",
      whereAns: "local",
      whereChoices: [
        { id: "local", en: "A local chest-wall spot; stops on breath-hold" },
        { id: "lsb", en: "Left sternal border; continues on breath-hold" },
        { id: "neck", en: "Neck in inspiration" },
        { id: "musical", en: "Musical and diffuse in expiration" }
      ] },
    { id: "diminished", kind: "lung", name: "Diminished breath sounds", best: "ant_ll",
      timing: "The same pattern as vesicular sounds, but very quiet.",
      where: "The side or region that is not moving air well.",
      radiation: "None.",
      manoeuvres: "A deep breath may still be faint. Compare with the other side.",
      causes: "COPD with hyperinflation, shallow breathing, obesity, a small effusion, or early pneumothorax.",
      why: "Diminished sounds are a quiet version of normal vesicular breathing. Compare both sides.",
      short: "Very quiet vesicular sounds.",
      whereAns: "quiet",
      whereChoices: [
        { id: "quiet", en: "The affected region, same pattern but faint" },
        { id: "loud", en: "Louder and tubular, with a gap" },
        { id: "musical", en: "Musical in expiration" },
        { id: "rub", en: "Scratchy in both phases" }
      ] },
    { id: "absent", kind: "lung", name: "Absent breath sounds", best: "ant_ll",
      timing: "No respiratory sound.",
      where: "One hemithorax or one lobe.",
      radiation: "None.",
      manoeuvres: "Still silent after a deep breath and on the other phase.",
      causes: "Pneumothorax, a large effusion, an obstructed bronchus, or a mainstem intubation that misses that lung.",
      why: "Absent breath sounds mean almost no air is reaching that chest wall: pneumothorax, a large effusion, or an obstructed bronchus.",
      short: "No breath sound on that side.",
      whereAns: "none",
      whereChoices: [
        { id: "none", en: "Silent over the affected hemithorax" },
        { id: "crack", en: "Late inspiratory pops" },
        { id: "tube", en: "Loud tubular breathing" },
        { id: "wheeze", en: "A diffuse wheeze" }
      ] }
  ];

  const CASES = [
    { id: "as", title: "Exertional syncope",
      vignette: "A 74-year-old man has exertional syncope and chest tightness. The carotid pulse rises slowly. The second heart sound is soft.",
      heart: "as", lung: "vesicular", hr: 66, rr: 16,
      dx: "as",
      options: [
        { id: "as", en: "Severe aortic stenosis" },
        { id: "mr", en: "Mitral regurgitation" },
        { id: "ms", en: "Mitral stenosis" },
        { id: "vsd", en: "Ventricular septal defect" }
      ],
      heard: function (visited) { return heardIds(visited, ["aortic", "carotidR", "carotidL"]); },
      right: "Severe aortic stenosis. The murmur is crescendo-decrescendo in systole, loudest at the aortic area and the carotids, and S2 is soft. Squatting makes it louder. Standing and Valsalva strain make it softer.",
      missed: "The loudest points were not listened to yet: the aortic area and the carotids.",
      wrong: {
        mr: "Mitral regurgitation is holosystolic and loudest at the apex, radiating to the axilla. It is not a diamond-shaped murmur at the aortic area.",
        ms: "Mitral stenosis is a diastolic rumble at the apex with the bell. It is not a systolic ejection murmur at the base.",
        vsd: "A ventricular septal defect is harsh and holosystolic at the left lower sternal border, not over the aortic area and the carotids."
      } },
    { id: "ms", title: "Rheumatic breathlessness",
      vignette: "A 34-year-old woman had rheumatic fever as a child. She is breathless on hills. The apex is tapping. There is no systolic murmur at the base.",
      heart: "ms", lung: "vesicular", hr: 84, rr: 18,
      dx: "ms",
      options: [
        { id: "ms", en: "Mitral stenosis" },
        { id: "ar", en: "Aortic regurgitation" },
        { id: "as", en: "Aortic stenosis" },
        { id: "mr", en: "Mitral regurgitation" }
      ],
      heard: function (visited) { return heardIds(visited, ["mitral"]); },
      right: "Mitral stenosis, in this story rheumatic. Use the bell at the apex in the left lateral position: an opening snap, then a low diastolic rumble with a presystolic accent.",
      missed: "Listen at the apex with the bell, ideally after choosing left lateral.",
      wrong: {
        ar: "Aortic regurgitation is a high-pitched diastolic blow at Erb's point with the diaphragm, not a low rumble at the apex.",
        as: "Aortic stenosis is systolic and loudest at the right upper sternal border and the carotids.",
        mr: "Mitral regurgitation fills systole. This lesion fills diastole."
      } },
    { id: "vsd", title: "Murmur at a school check",
      vignette: "A 6-year-old is referred for a loud murmur found at school. He is acyanotic, growing well, and not breathless at rest.",
      heart: "vsd", lung: "vesicular", hr: 100, rr: 22,
      dx: "vsd",
      options: [
        { id: "vsd", en: "Ventricular septal defect" },
        { id: "mr", en: "Mitral regurgitation" },
        { id: "as", en: "Aortic stenosis" },
        { id: "ar", en: "Aortic regurgitation" }
      ],
      heard: function (visited) { return heardIds(visited, ["tricuspid", "erb"]); },
      right: "A ventricular septal defect. The murmur is harsh and holosystolic, loudest at the left lower sternal border. A small defect can be loud.",
      missed: "Listen at the left lower sternal border (tricuspid area) and at Erb's point.",
      wrong: {
        mr: "Mitral regurgitation is also holosystolic, but it is loudest at the apex and radiates to the axilla. Here the maximum is the lower left sternal border.",
        as: "Aortic stenosis is diamond-shaped, not holosystolic, and is loudest at the aortic area.",
        ar: "Aortic regurgitation is diastolic, not a harsh systolic murmur."
      } },
    { id: "mr", title: "Breathless after infarction",
      vignette: "A 63-year-old man is on day 3 after an inferior myocardial infarction. He suddenly becomes breathless. Both lung bases have crackles. The blood pressure is 96/70.",
      heart: "mr", lung: "vesicular", hr: 112, rr: 24,
      lungMap: { "R:lower": "fine", "L:lower": "fine", default: "vesicular" },
      dx: "mr",
      options: [
        { id: "mr", en: "Acute mitral regurgitation" },
        { id: "vsd", en: "Post-infarct ventricular septal defect" },
        { id: "as", en: "Aortic stenosis" },
        { id: "rub", en: "Pericardial rub" }
      ],
      heard: function (visited) { return heardIds(visited, ["mitral", "axilla"]); },
      right: "Acute mitral regurgitation, here from papillary-muscle ischaemia. The murmur is holosystolic at the apex and radiates to the axilla. Crackles at both bases are the pulmonary oedema, not a separate lung diagnosis. A post-infarct VSD is also holosystolic but is loudest at the left sternal border.",
      missed: "Listen at the apex and the left axilla, and at the bases for the crackles.",
      wrong: {
        vsd: "A post-infarct VSD is the main differential and is holosystolic, but it is loudest at the left sternal border. This murmur is loudest at the apex and the axilla.",
        as: "Aortic stenosis does not appear suddenly on day 3 after infarction, and it is not holosystolic at the apex.",
        rub: "A pericardial rub is scratchy in systole and diastole. It does not radiate to the axilla and does not by itself flood both bases."
      } },
    { id: "pna", title: "Fever and pleuritic pain",
      vignette: "A 58-year-old woman has had fever, cough, and right-sided pain on deep breaths for three days. The left lung sounds ordinary.",
      heart: "normal", lung: "vesicular", hr: 104, rr: 24,
      lungMap: { "R:lower": "fine", "R:mid": "bronchial", "R:upper": "bronchial", default: "vesicular" },
      dx: "pna",
      options: [
        { id: "pna", en: "Right-sided pneumonia" },
        { id: "asthma", en: "Acute asthma" },
        { id: "ptx", en: "Right pneumothorax" },
        { id: "fib", en: "Pulmonary fibrosis" }
      ],
      heard: function (visited) {
        return [...visited].some(function (id) {
          const s = siteById(id);
          return s && s.kind === "lung" && s.side === "R" && (s.zone === "lower" || s.zone === "mid");
        });
      },
      right: "Right-sided pneumonia. Bronchial breathing over the consolidated lobe and fine crackles at the right base. The left side stays vesicular.",
      missed: "Listen to the right mid and lower chest, front or back, and compare with the left.",
      wrong: {
        asthma: "Asthma is a diffuse expiratory wheeze, not focal bronchial breathing and crackles on one side.",
        ptx: "Pneumothorax makes breath sounds quieter or absent on that side. Here the right chest is louder and abnormal, not silent.",
        fib: "Fibrosis gives fine crackles at both bases. This case is one-sided and has bronchial breathing, which fits consolidation."
      } },
    { id: "peri", title: "Pain better leaning forward",
      vignette: "A 24-year-old man has sharp chest pain a week after a viral illness. Sitting and leaning forward eases it. Lying flat makes it worse. The lungs are clear.",
      heart: "rub", lung: "vesicular", hr: 96, rr: 16,
      dx: "peri",
      options: [
        { id: "peri", en: "Acute pericarditis" },
        { id: "pleur", en: "Pleural rub" },
        { id: "mr", en: "Mitral regurgitation" },
        { id: "as", en: "Aortic stenosis" }
      ],
      heard: function (visited) { return heardIds(visited, ["erb", "tricuspid"]); },
      right: "Acute pericarditis. The rub is scratchy in systole and diastole at the left sternal border, and it continues when the breath is held. A pleural rub is tied to breathing and stops on breath-hold.",
      missed: "Listen at Erb's point and the lower left sternal border, then use Hold breath.",
      wrong: {
        pleur: "A pleural rub stops when the breath is held, and it is heard over a lung field. This sound continues on breath-hold at the left sternal border, so it is pericardial.",
        mr: "Mitral regurgitation is a smooth holosystolic blow at the apex, not a scratch in both systole and diastole.",
        as: "Aortic stenosis is a diamond-shaped systolic murmur at the aortic area, not a to-and-fro scratch."
      } },
    { id: "flow", title: "Murmur in pregnancy",
      vignette: "A 28-year-old woman at 32 weeks is well. A soft systolic murmur is new at this visit. She has no syncope, chest pain, or breathlessness at rest. The second heart sound is normal.",
      heart: "flow", lung: "vesicular", hr: 92, rr: 18,
      dx: "flow",
      options: [
        { id: "flow", en: "Normal flow murmur of pregnancy" },
        { id: "as", en: "Severe aortic stenosis" },
        { id: "vsd", en: "Ventricular septal defect" },
        { id: "pda", en: "Patent ductus arteriosus" }
      ],
      heard: function (visited) { return heardIds(visited, ["pulmonic", "aortic"]); },
      right: "A soft systolic murmur at the base with a normal second heart sound fits the high flow of pregnancy. It does not radiate harshly to the carotids.",
      missed: "Listen at the pulmonic and aortic areas and notice that S2 is intact.",
      wrong: {
        as: "Severe aortic stenosis is harsh, radiates to the carotids, and softens S2. This murmur is soft and S2 is normal.",
        vsd: "A VSD is harsh and holosystolic at the lower left sternal border.",
        pda: "A ductus is continuous, under the left clavicle, in systole and diastole."
      },
      planQ: "She feels well and the examination fits a flow murmur. What do you do?",
      planOk: "reassure",
      planOpts: [
        { id: "reassure", en: "Explain, and arrange routine antenatal follow-up" },
        { id: "urgent", en: "Same-day valve clinic for suspected severe stenosis" },
        { id: "abx", en: "Start antibiotics for endocarditis" }
      ],
      planRight: "A typical flow murmur in a well pregnant woman is followed in ordinary antenatal care. Send her sooner if the murmur is harsh, S2 is soft, or she has syncope or heart-failure symptoms.",
      planWrong: {
        urgent: "Same-day valve assessment fits severe stenosis or heart failure, which this examination does not show.",
        abx: "There is no fever and no new regurgitant lesion to suggest infection."
      },
      guide: "ESC pregnancy and cardiovascular disease guidance" },
    { id: "stills", title: "Musical murmur in a child",
      vignette: "A 5-year-old is brought after a soft buzzing murmur was heard during a febrile cold. He is now afebrile, pink, and growing along his curve. The murmur is musical and mid-systolic. There is no thrill.",
      heart: "stills", lung: "vesicular", hr: 96, rr: 22,
      dx: "stills",
      options: [
        { id: "stills", en: "Still's innocent murmur" },
        { id: "vsd", en: "Ventricular septal defect" },
        { id: "ps", en: "Pulmonary stenosis" },
        { id: "pda", en: "Patent ductus arteriosus" }
      ],
      heard: function (visited) { return heardIds(visited, ["tricuspid", "erb"]); },
      right: "Still's murmur is a vibratory mid-systolic sound at the lower left sternal border in a well child. A VSD would be harsh and would fill all of systole.",
      missed: "Listen at the lower left sternal border and compare the length of the murmur with a full holosystolic sound.",
      wrong: {
        vsd: "A VSD is harsh and holosystolic. This one is musical and stops before S2.",
        ps: "Pulmonary stenosis is an ejection murmur at the pulmonic area and is louder on inspiration.",
        pda: "A ductus continues through diastole under the left clavicle."
      },
      planQ: "The child is well and the murmur fits Still's. What is the next step?",
      planOk: "observe",
      planOpts: [
        { id: "observe", en: "Reassure the family. No echo if the story and examination stay typical" },
        { id: "urgent", en: "Emergency transfer for duct-dependent heart disease" },
        { id: "abx", en: "A month of antibiotics" }
      ],
      planRight: "A classic innocent murmur in a well child does not need an urgent echo. Refer if it is harsh, holosystolic, diastolic, or the child is failing to thrive or desaturating.",
      planWrong: {
        urgent: "Emergency neonatal pathways are for sick or blue infants, not this well child.",
        abx: "There is no evidence of infection now."
      },
      guide: "American Heart Association innocent-murmur guidance" },
    { id: "ie", title: "Fever and a new murmur",
      vignette: "A 46-year-old man who injects drugs has had fever for five days. There is a new holosystolic murmur at the apex radiating to the axilla. He has no clubbing on this single visit. Temperature is 38.9.",
      heart: "mr", lung: "vesicular", hr: 108, rr: 20,
      dx: "ie",
      options: [
        { id: "ie", en: "Possible infective endocarditis" },
        { id: "as", en: "Calcific aortic stenosis" },
        { id: "stills", en: "Innocent flow murmur" },
        { id: "rub", en: "Pericardial rub" }
      ],
      heard: function (visited) { return heardIds(visited, ["mitral", "axilla"]); },
      right: "Fever plus a new regurgitant murmur is endocarditis until proven otherwise. The apex-to-axilla holosystolic murmur fits mitral regurgitation.",
      missed: "Listen at the apex and the axilla so you know the murmur is mitral, not a sternal-border VSD.",
      wrong: {
        as: "Aortic stenosis is a chronic ejection murmur at the base, not a new holosystolic apex murmur with fever.",
        stills: "An innocent murmur is not new, not holosystolic, and not paired with days of fever.",
        rub: "A rub scratches in both systole and diastole and does not radiate to the axilla."
      },
      planQ: "Before anything else, what is the right first move?",
      planOk: "cultures",
      planOpts: [
        { id: "cultures", en: "Three sets of blood cultures, then start antibiotics, and arrange urgent echo" },
        { id: "oral", en: "Oral antibiotics and review in a week" },
        { id: "none", en: "No cultures. The murmur is enough to discharge" }
      ],
      planRight: "Take blood cultures before antibiotics when the patient is stable enough to wait those minutes, then treat, and get an urgent echocardiogram. This is a same-day hospital problem, not a routine clinic review.",
      planWrong: {
        oral: "Oral antibiotics and a delayed review miss the need for cultures and urgent imaging.",
        none: "Sending him home without cultures or imaging leaves a life-threatening infection untested."
      },
      guide: "AHA infective endocarditis guidance and the modified Duke framework" },
    { id: "chf", title: "Breathless with a gallop",
      vignette: "A 74-year-old man with hypertension sleeps on three pillows. His ankles are swollen. The apex has a low early-diastolic sound with the bell. Both bases have fine crackles.",
      heart: "s3", lung: "vesicular", hr: 98, rr: 24,
      lungMap: { "R:lower": "fine", "L:lower": "fine", default: "vesicular" },
      dx: "chf",
      options: [
        { id: "chf", en: "Decompensated heart failure" },
        { id: "asthma", en: "Acute asthma" },
        { id: "ptx", en: "Pneumothorax" },
        { id: "as", en: "Isolated aortic stenosis" }
      ],
      heard: function (visited) {
        const heart = heardIds(visited, ["mitral"]);
        const base = [...visited].some(function (id) {
          const s = siteById(id);
          return s && s.kind === "lung" && s.zone === "lower";
        });
        return heart && base;
      },
      right: "An S3 at the apex plus bilateral basal crackles, orthopnoea, and oedema is fluid overload from heart failure.",
      missed: "Use the bell at the apex in the left lateral position, then listen to both bases.",
      wrong: {
        asthma: "Asthma wheezes, mostly in expiration, and does not produce an S3.",
        ptx: "Pneumothorax silences one side. Both bases here are noisy.",
        as: "Aortic stenosis can cause heart failure later, but the finding in front of you is the gallop and the crackles."
      },
      planQ: "He is breathless at rest, with a gallop and wet bases. How urgent is this?",
      planOk: "same",
      planOpts: [
        { id: "same", en: "Same-day treatment for acute heart failure, and look for the cause" },
        { id: "week", en: "Routine echo in six weeks, no treatment today" },
        { id: "steroid", en: "High-dose inhaled steroid only" }
      ],
      planRight: "Resting breathlessness with congestion is treated the same day. An echo is part of finding the cause. It is not a routine wait.",
      planWrong: {
        week: "Waiting weeks leaves pulmonary oedema untreated.",
        steroid: "Inhaled steroid treats airway inflammation, not a wet left ventricle."
      },
      guide: "ESC and ACC/AHA heart failure guidance" },
    { id: "asthma", title: "Wheeze after a cold",
      vignette: "A 19-year-old with known asthma is speaking in short sentences after a viral illness. There is a diffuse expiratory wheeze. Oxygen saturation is 93% on air. Peak flow is much lower than her best.",
      heart: "normal", lung: "wheeze", hr: 118, rr: 28,
      dx: "asthma",
      options: [
        { id: "asthma", en: "Acute asthma exacerbation" },
        { id: "chf", en: "Heart failure" },
        { id: "croup", en: "Croup" },
        { id: "eff", en: "Pleural effusion" }
      ],
      heard: function (visited) { return [...visited].some(function (id) { const s = siteById(id); return s && s.kind === "lung"; }); },
      right: "A diffuse musical expiratory wheeze in someone with asthma, who is hypoxic and tiring, is an exacerbation.",
      missed: "Listen over the lung fields in expiration, not only at the heart.",
      wrong: {
        chf: "Heart failure gives crackles and often an S3, not a diffuse musical wheeze as the only chest finding.",
        croup: "Croup is an inspiratory stridor from the upper airway, usually in young children.",
        eff: "An effusion quiets the base. It does not make a widespread wheeze."
      },
      planQ: "Saturation is 93% and she cannot speak full sentences. First treatment?",
      planOk: "neb",
      planOpts: [
        { id: "neb", en: "High-flow oxygen as needed, repeated bronchodilator, and steroids. Escalate if she tires" },
        { id: "abx", en: "Antibiotics alone" },
        { id: "home", en: "Home with no bronchodilator because the wheeze is 'just a cold'" }
      ],
      planRight: "Treat the bronchospasm now with oxygen to target, repeated bronchodilator, and systemic steroid. This severity is not a routine appointment.",
      planWrong: {
        abx: "Antibiotics do not open constricted airways.",
        home: "Hypoxia and difficulty speaking are red flags against sending her home untreated."
      },
      guide: "GINA asthma strategy" },
    { id: "copd", title: "Smoker, worse for two days",
      vignette: "A 68-year-old man with a 40-pack-year history is more breathless and coughing yellow sputum. There is an expiratory wheeze and low-pitched rhonchi. Saturation is 90% on his usual air. He is still speaking sentences.",
      heart: "normal", lung: "rhonchi", hr: 104, rr: 24,
      dx: "copd",
      options: [
        { id: "copd", en: "COPD exacerbation" },
        { id: "ptx", en: "Primary pneumothorax" },
        { id: "stills", en: "Innocent murmur" },
        { id: "croup", en: "Croup" }
      ],
      heard: function (visited) { return [...visited].some(function (id) { const s = siteById(id); return s && s.kind === "lung" && s.zone !== "upper"; }); },
      right: "More sputum, wheeze, and rhonchi on a heavy smoking background is an exacerbation of COPD. Ask him to cough: secretions may shift.",
      missed: "Listen to the mid and lower chest, then use Cough and listen again.",
      wrong: {
        ptx: "Pneumothorax takes the breath sounds away on one side.",
        stills: "Still's murmur is a childhood heart sound, not this chest.",
        croup: "Croup is inspiratory stridor in a young child."
      },
      planQ: "He is speaking sentences but hypoxic. What fits first-line care?",
      planOk: "bronch",
      planOpts: [
        { id: "bronch", en: "Controlled oxygen, bronchodilators, and consider steroid and antibiotic for this exacerbation" },
        { id: "higho2", en: "High-flow oxygen at 15 L with no other treatment" },
        { id: "week", en: "Routine review next month" }
      ],
      planRight: "Give bronchodilators and a steroid course for the exacerbation, and oxygen targeted so he does not lose his drive. An antibiotic is reasonable when sputum has increased and turned purulent. Do not leave hypoxia for a month.",
      planWrong: {
        higho2: "Uncontrolled high-flow oxygen can be harmful in chronic retainers. Target the saturation.",
        week: "He is hypoxic today."
      },
      guide: "GOLD COPD guidance" },
    { id: "ptx", title: "Sudden pleuritic pain",
      vignette: "A tall 22-year-old man develops sudden left chest pain and breathlessness while at rest. The left chest is silent. The right side has normal vesicular sounds. The trachea is midline.",
      heart: "normal", lung: "vesicular", hr: 110, rr: 26,
      lungMap: { "L:upper": "absent", "L:mid": "absent", "L:lower": "absent", default: "vesicular" },
      dx: "ptx",
      options: [
        { id: "ptx", en: "Left pneumothorax" },
        { id: "pna", en: "Left pneumonia" },
        { id: "asthma", en: "Acute asthma" },
        { id: "eff", en: "Large pleural effusion" }
      ],
      heard: function (visited) {
        return [...visited].some(function (id) {
          const s = siteById(id);
          return s && s.side === "L" && s.kind === "lung";
        });
      },
      right: "Sudden pain and a silent left hemithorax, with a normal right side, is a pneumothorax until proven otherwise.",
      missed: "Compare the left lung fields with the right. Silence on one side is the clue.",
      wrong: {
        pna: "Pneumonia makes the side louder and abnormal (bronchial breathing, crackles), not silent.",
        asthma: "Asthma is a wheeze on both sides.",
        eff: "A large effusion also quiets a base, usually with a more gradual story. Image the chest either way. The sudden onset in a tall young man favours air, not fluid."
      },
      planQ: "He is breathless and the left chest is silent. Next step?",
      planOk: "urgent",
      planOpts: [
        { id: "urgent", en: "Urgent chest imaging and treatment. Do not wait for a routine clinic" },
        { id: "steroid", en: "A course of prednisolone and home" },
        { id: "echo", en: "Elective echo in a month" }
      ],
      planRight: "A breathless patient with a suspected pneumothorax needs urgent imaging and a decision about drainage. That is an emergency pathway.",
      planWrong: {
        steroid: "Steroid does not reinflate a lung.",
        echo: "The problem is pleural air, not a routine valve question."
      },
      guide: "BTS pleural disease guidance" },
    { id: "eff", title: "Stony quiet base",
      vignette: "A 70-year-old woman with a breast-cancer history has progressive breathlessness. The right base is very quiet. The right upper chest is vesicular. There is no fever.",
      heart: "normal", lung: "vesicular", hr: 90, rr: 20,
      lungMap: { "R:lower": "diminished", default: "vesicular" },
      dx: "eff",
      options: [
        { id: "eff", en: "Right pleural effusion" },
        { id: "ptx", en: "Right pneumothorax" },
        { id: "asthma", en: "Asthma" },
        { id: "croup", en: "Croup" }
      ],
      heard: function (visited) {
        const low = [...visited].some(function (id) { const s = siteById(id); return s && s.side === "R" && s.zone === "lower"; });
        const back = [...visited].some(function (id) { const s = siteById(id); return s && s.view === "back"; });
        return low && back;
      },
      right: "A quietly diminished right base, with a clear upper chest and a gradual story, fits pleural fluid. Always listen at the back, where bases are easiest.",
      missed: "Listen to the right base at the back as well as the front.",
      wrong: {
        ptx: "Pneumothorax is usually sudden and silences a whole side, not only the base in a gradual cancer story.",
        asthma: "Asthma wheezes. It does not muffle one base.",
        croup: "Croup is stridor at the neck."
      },
      planQ: "What is the right pace?",
      planOk: "image",
      planOpts: [
        { id: "image", en: "Image the chest soon and refer for a pleural pathway. Do not tap a base blindly in clinic" },
        { id: "tap", en: "Needle the base today with no imaging" },
        { id: "ignore", en: "Ignore it. Quiet bases are normal in older adults" }
      ],
      planRight: "Confirm fluid with imaging, then follow a pleural pathway for sampling if the cause is unknown. A cancer history makes this sooner rather than routine.",
      planWrong: {
        tap: "Draining without imaging risks stabbing the wrong place.",
        ignore: "A new quiet base with breathlessness is not a normal ageing change."
      },
      guide: "BTS pleural disease guidance" },
    { id: "croup", title: "Barking cough at night",
      vignette: "A 2-year-old has a barking cough and a harsh inspiratory sound loudest at the neck. He is interactive, drinking, and not drooling. Saturation is 97%. There is no chest-wall recession at rest.",
      heart: "normal", lung: "stridor", hr: 120, rr: 32,
      dx: "croup",
      options: [
        { id: "croup", en: "Croup" },
        { id: "asthma", en: "Asthma" },
        { id: "epig", en: "Epiglottitis" },
        { id: "vsd", en: "Ventricular septal defect" }
      ],
      heard: function (visited) { return heardIds(visited, ["trachea"]); },
      right: "Inspiratory stridor loudest at the trachea, with a bark and a child who is still well, is viral croup. Asthma would wheeze from the chest in expiration.",
      missed: "Listen at the neck and trachea, then compare with the lung bases.",
      wrong: {
        asthma: "Asthma is an expiratory chest wheeze, not a neck sound in inspiration.",
        epig: "Epiglottitis is a toxic, drooling child who must not be examined roughly. This child is drinking and playful.",
        vsd: "A VSD is a heart murmur, not a bark."
      },
      planQ: "He is well enough to drink and saturation is 97%. What do you give?",
      planOk: "dex",
      planOpts: [
        { id: "dex", en: "A single dose of dexamethasone and observe. Escalate if recession or drooling appears" },
        { id: "throat", en: "Force a tongue depressor to inspect the epiglottis" },
        { id: "abx", en: "Immediate intravenous antibiotics and no steroid" }
      ],
      planRight: "Mild croup is treated with a steroid dose and watched. Red flags are drooling, exhaustion, and falling saturation, which move the child to an emergency airway pathway.",
      planWrong: {
        throat: "Do not instrument the throat of a child who might have epiglottitis. This child is not that child, and the manoeuvre is still the wrong reflex.",
        abx: "Typical croup is viral. Steroid is the first-line drug, not immediate intravenous antibiotics."
      },
      guide: "AAP croup guidance" }
  ];

  const PLANS = {
    as: {
      planQ: "Exertional syncope and a severe-sounding aortic murmur. What next?",
      planOk: "echo",
      planOpts: [
        { id: "echo", en: "Urgent echocardiography and valve referral. Do not wait for a routine slot" },
        { id: "week", en: "Repeat the examination in a year" },
        { id: "abx", en: "Antibiotics for six weeks" }
      ],
      planRight: "Syncope with signs of severe aortic stenosis needs prompt echo and a valve opinion. Exertional syncope is a red flag, not a routine finding.",
      planWrong: {
        week: "A year is too long after syncope from a tight valve.",
        abx: "Antibiotics do not open a calcified valve."
      },
      guide: "ACC/AHA valvular heart disease guideline"
    },
    ms: {
      planQ: "Rheumatic mitral stenosis with breathlessness. What next?",
      planOk: "echo",
      planOpts: [
        { id: "echo", en: "Echocardiography and cardiology referral to grade the stenosis" },
        { id: "ignore", en: "No imaging. The rumble is enough to discharge" },
        { id: "steroid", en: "Inhaled steroid" }
      ],
      planRight: "Echo is how the valve area and the pressure are measured, and it guides referral for intervention.",
      planWrong: {
        ignore: "Symptoms plus mitral stenosis need imaging, not discharge.",
        steroid: "Steroid does not relieve mitral obstruction."
      },
      guide: "ACC/AHA valvular heart disease guideline"
    },
    vsd: {
      planQ: "A well child with a loud holosystolic murmur at the lower left sternal border. Next?",
      planOk: "echo",
      planOpts: [
        { id: "echo", en: "Paediatric cardiology echo to size the defect. Not an emergency tonight if he is pink and feeding" },
        { id: "icu", en: "Immediate intubation" },
        { id: "none", en: "Ignore all holosystolic murmurs in children" }
      ],
      planRight: "A suspected VSD in a well child is referred for echo. It is urgent if he is failing to thrive, breathless, or desaturating. It is not an ignore.",
      planWrong: {
        icu: "He is well. Intubation is not the first step.",
        none: "A harsh holosystolic murmur is not an innocent murmur."
      },
      guide: "American Heart Association paediatric murmur guidance"
    },
    mr: {
      planQ: "New severe-sounding mitral regurgitation and pulmonary oedema on day 3 after infarction. Pace?",
      planOk: "urgent",
      planOpts: [
        { id: "urgent", en: "Emergency cardiology. This can be a papillary-muscle rupture" },
        { id: "clinic", en: "Heart-failure clinic in a month" },
        { id: "steroid", en: "Steroid inhaler" }
      ],
      planRight: "Acute mitral regurgitation after infarction with oedema is an emergency, not a routine clinic visit.",
      planWrong: {
        clinic: "A month is too late for shock or oedema from a torn papillary muscle.",
        steroid: "An inhaler does not fix a valve."
      },
      guide: "ACC/AHA valvular heart disease guideline"
    },
    pna: {
      planQ: "Focal consolidation and fever. How do you pace treatment?",
      planOk: "treat",
      planOpts: [
        { id: "treat", en: "Treat community pneumonia now and judge severity for home versus hospital" },
        { id: "week", en: "Wait a week with no antibiotic" },
        { id: "echo", en: "Echo first, antibiotics never" }
      ],
      planRight: "Start antibiotics for pneumonia and use a severity judgement (confusion, urea, respiratory rate, blood pressure, age) to decide hospital. That judgement is the point of the pneumonia severity scores.",
      planWrong: {
        week: "Waiting a week with focal consolidation and fever is not safe.",
        echo: "The lung finding comes before a valve study."
      },
      guide: "NICE pneumonia guidance"
    },
    peri: {
      planQ: "Viral pericarditis, comfortable when leaning forward, lungs clear. First medicine?",
      planOk: "nsaid",
      planOpts: [
        { id: "nsaid", en: "Anti-inflammatory treatment, and urgent review if he becomes hypotensive or the neck veins rise" },
        { id: "thrombolysis", en: "Thrombolysis" },
        { id: "none", en: "No treatment and no safety net" }
      ],
      planRight: "Uncomplicated pericarditis is treated with an anti-inflammatory. Tamponade (falling pressure, rising neck veins, a quiet heart) is an emergency.",
      planWrong: {
        thrombolysis: "Thrombolysis treats coronary occlusion, not pericardial inflammation.",
        none: "He needs treatment and a warning about tamponade symptoms."
      },
      guide: "ESC pericardial disease guidance"
    }
  };

  function siteById(id) { return SITES.filter(function (s) { return s.id === id; })[0] || null; }
  function soundById(id) { return SOUNDS.filter(function (s) { return s.id === id; })[0] || null; }
  function heardIds(visited, ids) {
    for (let i = 0; i < ids.length; i++) if (visited.has(ids[i])) return true;
    return false;
  }
  function t(k) {
    const pack = I18N[state.lang] || I18N.en;
    return pack[k] || I18N.en[k] || k;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function esc(s) {
    return String(s).replace(/[&<>]/g, function (c) { return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"; });
  }
  function freshProg() {
    return { v: 1, heard: {}, quiz: { correct: 0, answered: 0 }, drills: { best: 0, played: 0 }, streakBest: 0, dayStreak: 0, lastDay: "", cases: {}, srs: {} };
  }
  function loadProg() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return freshProg();
      const p = JSON.parse(raw);
      if (!p || p.v !== 1) return freshProg();
      p.heard = p.heard || {}; p.quiz = p.quiz || { correct: 0, answered: 0 };
      p.drills = p.drills || { best: 0, played: 0 }; p.cases = p.cases || {}; p.srs = p.srs || {};
      return p;
    } catch (e) { return freshProg(); }
  }
  function saveProg() {
    try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {}
  }
  function touchDay() {
    const d = new Date().toISOString().slice(0, 10);
    if (prog.lastDay === d) return;
    const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    prog.dayStreak = prog.lastDay === y ? (prog.dayStreak || 0) + 1 : 1;
    prog.lastDay = d;
    saveProg();
  }

  const state = {
    lang: "en", noteLang: "en", mode: "examine", view: "front", latSide: "R", labels: true,
    site: null, heart: "normal", lung: "vesicular",
    hr: 72, rr: 16, vol: 1, piece: "diaphragm", slow: false, man: "rest",
    source: "sim", headphones: false, playing: false,
    pressure: 55, artefacts: true, clothes: false, clinic: false, talking: false, cry: false, contactRub: false,
    dragging: false, tourI: 0,
    steth: "digital", amp: 10, preset: "diaphragm", coughedAt: 0,
    caseId: null, caseAnswered: false, caseFb: null, planAnswered: false, planFb: null, visited: new Set(),
    quiz: null, drill: null, cmpA: "as", cmpB: "mr", alt: null,
    userBuf: null, userStart: 0
  };
  let prog = loadProg();

  function effectiveLung(site) {
    const c = currentCase();
    if (!c || !c.lungMap || !site) return state.lung;
    const k = (site.side || "") + ":" + (site.zone || "");
    return c.lungMap[k] || c.lungMap.default || state.lung;
  }
  function currentCase() {
    if (state.mode !== "case" || !state.caseId) return null;
    return CASES.filter(function (c) { return c.id === state.caseId; })[0] || null;
  }
  function activeSoundId() {
    const site = siteById(state.site);
    if (site && site.kind === "lung") return effectiveLung(site);
    return state.heart;
  }
  function audioKey(p) {
    return [p.channel, p.sound, p.site && p.site.id, Math.round(p.hr), Math.round(p.rr), p.slow ? 1 : 0, p.man, p.bell ? 1 : 0, p.source].join("|");
  }
  function collect() {
    const site = siteById(state.site) || SITES[0];
    const channel = siteById(state.site) && site.kind === "lung" ? "lung" : "heart";
    const sound = !siteById(state.site) ? state.heart : (channel === "lung" ? effectiveLung(site) : state.heart);
    const hardBell = state.piece === "bell" && state.pressure >= 68;
    const light = state.artefacts && state.pressure <= 22;
    let vol = state.vol * (light ? 0.45 : 1) * (state.artefacts && state.clothes ? 0.7 : 1);
    return {
      channel: channel, sound: sound, site: site,
      hr: state.hr, rr: state.rr, slow: state.slow, man: state.man,
      bell: state.piece === "bell" && !hardBell, vol: vol, source: state.source, headphones: state.headphones,
      artefacts: state.artefacts, clothes: state.clothes, clinic: state.clinic, talking: state.talking,
      cry: state.cry, steth: state.steth, amp: state.amp, preset: state.preset, pressure: state.pressure
    };
  }

  function heartGains(sound, site, man, bell) {
    const id = site.id;
    const s1b = { aortic: 0.4, pulmonic: 0.45, erb: 0.6, tricuspid: 0.85, mitral: 1, carotidR: 0.16, carotidL: 0.12, axilla: 0.25 }[id] || 0.05;
    const s2b = { aortic: 1, pulmonic: 1, erb: 0.8, tricuspid: 0.5, mitral: 0.4, carotidR: 0.42, carotidL: 0.3, axilla: 0.1 }[id] || 0.05;
    let s3 = { mitral: 1, tricuspid: 0.45, erb: 0.22, axilla: 0.12 }[id] || 0.06;
    let s4 = s3;
    let mur = (MUR[sound] && MUR[sound][id] != null) ? MUR[sound][id] : 0;
    let s1 = s1b, s2 = s2b;
    if (man === "leftlat" && id === "mitral") {
      s3 *= 1.5; s4 *= 1.5;
      if (sound === "ms" || sound === "mr" || sound === "s3" || sound === "s4") mur *= 1.45;
    }
    if (man === "lean" && sound === "ar" && (id === "erb" || id === "aortic")) mur *= 1.55;
    if (man === "valsalva" && (sound === "as" || sound === "mr" || sound === "ms" || sound === "ar" || sound === "flow")) mur *= 0.42;
    if (man === "stand" && (sound === "as" || sound === "mr" || sound === "flow")) mur *= 0.68;
    if (man === "squat" && (sound === "as" || sound === "mr" || sound === "ar")) mur *= 1.35;
    if (man === "handgrip" && (sound === "mr" || sound === "ar" || sound === "vsd")) mur *= 1.45;
    if (man === "handgrip" && (sound === "as" || sound === "flow" || sound === "ps" || sound === "mvp")) mur *= 0.55;
    if ((man === "valsalva" || man === "stand") && sound === "hcm") mur *= 1.75;
    if ((man === "squat" || man === "handgrip") && sound === "hcm") mur *= 0.42;
    if (man === "inspire" && (sound === "tr" || sound === "ps")) mur *= 1.5;
    if (man === "expire" && (sound === "tr" || sound === "ps")) mur *= 0.62;
    if (man === "expire" && sound === "ar") mur *= 1.3;
    if (sound === "as") s2 *= 0.32;
    if (sound === "mr") s1 *= 0.72;
    const low = bell ? 1.8 : 0.3;
    const high = bell ? 0.4 : 1;
    if (sound === "s3" || sound === "s4" || sound === "ms") {
      s3 *= low; s4 *= low;
      if (sound === "ms") mur *= low;
    }
    if (sound === "ar" || sound === "mr") mur *= high;
    if (sound === "as" || sound === "ps" || sound === "hcm" || sound === "flow") mur *= bell ? 0.72 : 1;
    if (sound === "rub" || sound === "pda") mur *= bell ? 0.55 : 1;
    if (sound === "stills") mur *= bell ? 0.8 : 1.15;
    return { s1: s1, s2: s2, s3: s3, s4: s4, mur: mur };
  }
  function lungAmp(sound, site, man, bell) {
    if (man === "hold") return 0;
    if (sound === "absent") return 0;
    let g = 0.85;
    const z = site.zone;
    if (site.id === "trachea") {
      if (sound === "stridor" || sound === "bronchial") g = 1;
      else if (sound === "vesicular" || sound === "diminished") g = 0.22;
      else g = 0.32;
    } else if (sound === "fine" || sound === "coarse") g = z === "lower" ? 1 : z === "mid" ? 0.48 : 0.16;
    else if (sound === "bronchovesicular") g = site.id === "trachea" ? 0.45 : (z === "upper" ? 1 : z === "mid" ? 0.55 : 0.22);
    else if (sound === "bronchial") g = z === "upper" ? 0.9 : z === "mid" ? 0.55 : 0.16;
    else if (sound === "stridor") g = z === "upper" ? 0.55 : 0.16;
    else if (sound === "vesicular" || sound === "diminished") g = z === "lower" ? 1 : z === "mid" ? 0.8 : 0.55;
    else if (sound === "pleural") g = z === "lower" ? 1 : 0.7;
    else g = 0.9;
    if (sound === "diminished") g *= 0.16;
    if (sound === "coarse" && state.coughedAt && (Date.now() - state.coughedAt) < 6000) g *= 0.2;
    if (man === "inspire" && (sound === "vesicular" || sound === "fine" || sound === "coarse" || sound === "stridor" || sound === "diminished")) g *= 1.22;
    if (man === "expire" && (sound === "wheeze" || sound === "rhonchi")) g *= 1.4;
    if (bell && (sound === "wheeze" || sound === "stridor" || sound === "fine" || sound === "bronchial")) g *= 0.42;
    if (bell && sound === "rhonchi") g *= 1.15;
    return g;
  }
  function cyclePlan(p) {
    const slow = p.slow ? 1.75 : 1;
    if (p.channel === "lung") return lungPlan(p, slow);
    return heartPlan(p, slow);
  }
  function heartPlan(p, slow) {
    let cycle = (60 / p.hr) * slow;
    const sys = Math.min(0.42 * slow, Math.max(0.22 * slow, 0.3 * Math.sqrt(72 / p.hr) * slow));
    const g = heartGains(p.sound, p.site, p.man, p.bell);
    const events = [];
    if (g.s1 > 0.02) events.push({ t: 0, dur: 0.09 * slow, kind: "thump", amp: 0.9 * g.s1, freq: 55, mark: "S1" });
    if (g.s2 > 0.02) events.push({ t: sys, dur: 0.07 * slow, kind: "thump", amp: 0.72 * g.s2, freq: 90, mark: "S2" });
    let split = 0;
    if (p.sound === "fixed") split = 0.05 * slow;
    else if (p.sound === "split") split = (p.man === "expire" ? 0.012 : p.man === "inspire" ? 0.055 : 0.034) * slow;
    else if (p.sound === "normal" && p.man === "inspire" && (p.site.id === "pulmonic" || p.site.id === "erb")) {
      split = (p.site.id === "pulmonic" ? 0.046 : 0.028) * slow;
    }
    if (p.sound === "af") cycle *= 0.72 + Math.random() * 0.7;
    if (split > 0.015) {
      const side = p.site.id === "pulmonic" ? 0.8 : p.site.id === "erb" ? 0.45 : 0.14;
      events.push({ t: sys + split, dur: 0.05 * slow, kind: "thump", amp: 0.7 * g.s2 * side, freq: 76, mark: "P2" });
    }
    if (p.sound === "s3") events.push({ t: sys + 0.14 * slow, dur: 0.08 * slow, kind: "thump", amp: 0.85 * g.s3, freq: 40, mark: "S3" });
    if (p.sound === "s4") events.push({ t: Math.max(0.02, cycle - 0.12 * slow), dur: 0.07 * slow, kind: "thump", amp: 0.8 * g.s4, freq: 36, mark: "S4" });
    const m = g.mur;
    if (p.sound === "as" && m > 0.02) events.push({ t: 0.05 * slow, dur: Math.max(0.08, sys - 0.07 * slow), kind: "noise", amp: 0.62 * m, freq: 280, q: 1.35, shape: "diamond" });
    if (p.sound === "ar" && m > 0.02) {
      const t0 = sys + 0.02 * slow;
      events.push({ t: t0, dur: Math.max(0.12, cycle - t0 - 0.03), kind: "noise", amp: 0.46 * m, freq: 900, q: 0.75, shape: "decresc" });
    }
    if (p.sound === "mr" && m > 0.02) events.push({ t: 0.03 * slow, dur: Math.max(0.1, sys - 0.04 * slow), kind: "noise", amp: 0.48 * m, freq: 640, q: 0.85, shape: "plateau" });
    if (p.sound === "vsd" && m > 0.02) events.push({ t: 0.02 * slow, dur: Math.max(0.1, sys - 0.02 * slow), kind: "noise", amp: 0.7 * m, freq: 220, q: 0.65, shape: "plateau" });
    if (p.sound === "ms" && m > 0.02) {
      const snap = sys + 0.08 * slow;
      events.push({ t: snap, dur: 0.028 * slow, kind: "thump", amp: 0.6 * Math.max(m, 0.2), freq: 190, mark: "OS" });
      events.push({ t: snap + 0.03 * slow, dur: Math.max(0.1, cycle * 0.42), kind: "noise", amp: 0.55 * m, freq: 85, q: 1.7, shape: "decresc" });
      events.push({ t: cycle * 0.8, dur: cycle * 0.18, kind: "noise", amp: 0.5 * m, freq: 95, q: 1.5, shape: "cresc" });
    }
    if (p.sound === "mvp" && m > 0.02) {
      let f = 0.62;
      if (p.man === "valsalva") f = 0.34;
      else if (p.man === "stand") f = 0.44;
      else if (p.man === "squat" || p.man === "handgrip") f = 0.8;
      const ct = sys * f;
      events.push({ t: ct, dur: 0.024 * slow, kind: "thump", amp: 0.75 * (p.site.id === "mitral" ? 1 : 0.45) * Math.max(0.35, m), freq: 250, mark: "C" });
      events.push({ t: ct + 0.02 * slow, dur: Math.max(0.04, sys - ct - 0.02), kind: "noise", amp: 0.45 * m, freq: 560, q: 1.15, shape: "cresc" });
    }
    if (p.sound === "rub" && m > 0.02) {
      [0.12 * sys, 0.62 * sys, sys + 0.1 * slow, cycle * 0.78].forEach(function (t, i) {
        events.push({ t: t, dur: 0.07 * slow, kind: "noise", amp: 0.55 * m, freq: 720, q: 0.45, shape: "decresc", mark: i === 0 ? "Rub" : "" });
      });
    }
    if ((p.sound === "tr") && m > 0.02) events.push({ t: 0.02 * slow, dur: Math.max(0.1, sys - 0.02 * slow), kind: "noise", amp: 0.5 * m, freq: 340, q: 0.7, shape: "plateau" });
    if ((p.sound === "ps" || p.sound === "hcm" || p.sound === "flow") && m > 0.02) {
      const amp = (p.sound === "flow" ? 0.2 : p.sound === "hcm" ? 0.58 : 0.6) * m;
      const freq = p.sound === "hcm" ? 240 : p.sound === "flow" ? 360 : 300;
      events.push({ t: 0.05 * slow, dur: Math.max(0.08, sys - 0.07 * slow), kind: "noise", amp: amp, freq: freq, q: 1.2, shape: "diamond" });
    }
    if (p.sound === "pda" && m > 0.02) {
      events.push({ t: 0.04 * slow, dur: Math.max(0.1, sys - 0.02 * slow), kind: "noise", amp: 0.42 * m, freq: 420, q: 1.35, shape: "cresc" });
      const tD = sys + 0.01 * slow;
      events.push({ t: tD, dur: Math.max(0.12, cycle - tD - 0.04), kind: "noise", amp: 0.5 * m, freq: 360, q: 1.2, shape: "decresc" });
    }
    if (p.sound === "stills" && m > 0.02) {
      events.push({ t: sys * 0.25, dur: sys * 0.5, kind: "tone", amp: 0.28 * m, freq: 160 });
      events.push({ t: sys * 0.25, dur: sys * 0.5, kind: "noise", amp: 0.18 * m, freq: 180, q: 2, shape: "diamond" });
    }
    if (p.sound === "ps") {
      events.forEach(function (ev) { if (ev.mark === "S2") ev.amp *= 0.45; });
    }
    return { kind: "heart", cycle: cycle, sys: sys, insp: 0, events: events, sound: p.sound };
  }
  function lungPlan(p, slow) {
    const cycle = (60 / p.rr) * slow;
    const frac = { vesicular: 0.4, diminished: 0.4, absent: 0.4, bronchovesicular: 0.48, bronchial: 0.46, wheeze: 0.28, rhonchi: 0.3, stridor: 0.62, fine: 0.44, coarse: 0.44, pleural: 0.48 }[p.sound] || 0.4;
    const insp = cycle * frac;
    const amp = lungAmp(p.sound, p.site, p.man, p.bell);
    const events = [];
    const gap = (p.sound === "bronchial" ? 0.1 : p.sound === "bronchovesicular" ? 0.02 : 0.035) * slow;
    const expStart = Math.min(cycle - 0.06, insp + gap);
    const expDur = Math.max(0.05, cycle - expStart - 0.02);
    if (amp < 0.012) return { kind: "lung", cycle: cycle, sys: insp, insp: insp, events: events, sound: p.sound };
    if (p.sound === "stridor") {
      events.push({ t: 0.03, dur: insp * 0.9, kind: "tone", amp: 0.1 * amp, freq: 940 });
      events.push({ t: 0.03, dur: insp * 0.9, kind: "tone", amp: 0.03 * amp, freq: 1880 });
    } else if (p.sound === "wheeze") {
      events.push({ t: expStart, dur: expDur, kind: "tone", amp: 0.09 * amp, freq: 440 });
      events.push({ t: expStart, dur: expDur, kind: "tone", amp: 0.05 * amp, freq: 660 });
      events.push({ t: expStart, dur: expDur * 0.7, kind: "tone", amp: 0.025 * amp, freq: 880 });
    } else if (p.sound === "rhonchi") {
      events.push({ t: expStart, dur: expDur, kind: "noise", amp: 0.16 * amp, freq: 130, q: 2.3, shape: "plateau" });
      events.push({ t: expStart, dur: expDur, kind: "tone", amp: 0.05 * amp, freq: 105 });
    } else if (p.sound === "fine" || p.sound === "coarse") {
      events.push({ t: 0.02, dur: insp * 0.92, kind: "noise", amp: 0.12 * amp, freq: 300, q: 0.55, shape: "plateau" });
      const n = p.sound === "fine" ? 12 : 6;
      for (let i = 0; i < n; i++) {
        const u = p.sound === "fine" ? 0.58 + 0.36 * (i / (n - 1)) : 0.06 + 0.5 * (i / (n - 1));
        events.push({
          t: Math.min(insp * 0.96, insp * u),
          dur: (p.sound === "fine" ? 0.012 : 0.034) * slow,
          kind: "noise", amp: (p.sound === "fine" ? 0.75 : 0.85) * amp,
          freq: p.sound === "fine" ? 1400 : 220, q: p.sound === "fine" ? 3.2 : 0.7, shape: "decresc"
        });
      }
      if (p.sound === "coarse") {
        events.push({ t: expStart + 0.04, dur: 0.04 * slow, kind: "noise", amp: 0.55 * amp, freq: 200, q: 0.7, shape: "decresc" });
        events.push({ t: expStart + expDur * 0.35, dur: 0.045 * slow, kind: "noise", amp: 0.4 * amp, freq: 180, q: 0.65, shape: "decresc" });
      }
    } else if (p.sound === "pleural") {
      for (let i = 0; i < 8; i++) events.push({ t: (i / 8) * cycle * 0.9, dur: 0.055 * slow, kind: "noise", amp: 0.6 * amp, freq: 460, q: 0.4, shape: "decresc" });
    } else {
      const bv = p.sound === "bronchovesicular";
      const br = p.sound === "bronchial";
      const freq = br ? 760 : bv ? 420 : 180;
      const q = br ? 1.1 : bv ? 1.05 : 1.2;
      const inspAmp = br ? 0.52 : bv ? 0.4 : 0.34;
      const expAmp = br ? 0.5 : bv ? 0.38 : 0.12;
      const expLen = (br || bv) ? expDur : Math.min(expDur, cycle * 0.18);
      events.push({ t: 0.02, dur: Math.max(0.06, insp - gap), kind: "noise", amp: inspAmp * amp, freq: freq, q: q, shape: "plateau" });
      events.push({ t: expStart, dur: expLen, kind: "noise", amp: expAmp * amp, freq: freq, q: q, shape: (br || bv) ? "plateau" : "decresc" });
    }
    return { kind: "lung", cycle: cycle, sys: insp, insp: insp, events: events, sound: p.sound };
  }

  function makeNoise(ctx) {
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let s = 123456789;
    for (let i = 0; i < len; i++) {
      s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
      d[i] = s / 0x7fffffff * 2 - 1;
    }
    return buf;
  }
  function schedule(ctx, dest, noiseBuf, t0, plan, bag) {
    plan.events.forEach(function (ev) {
      if (!ev.amp || ev.amp < 0.01) return;
      const t = t0 + ev.t;
      let node = null;
      if (ev.kind === "thump") node = playThump(ctx, dest, t, ev);
      else if (ev.kind === "tone") node = playTone(ctx, dest, t, ev);
      else node = playNoise(ctx, dest, noiseBuf, t, ev);
      if (bag && node) bag.push(node);
    });
  }
  function playThump(ctx, dest, t, ev) {
    const dur = Math.max(0.02, ev.dur);
    const mark = ev.mark || "";
    const snap = mark === "C" || mark === "OS";
    const gallop = mark === "S3" || mark === "S4";
    const o = ctx.createOscillator();
    o.type = "sine";
    const f0 = snap ? Math.max(140, ev.freq) : Math.max(30, ev.freq * (gallop ? 1.05 : 1.35));
    const f1 = Math.max(24, ev.freq * (snap ? 0.62 : 0.7));
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.0001, ev.amp), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
    if (mark === "S1" || mark === "S2" || mark === "P2") {
      const click = ctx.createOscillator();
      click.type = "sine";
      click.frequency.setValueAtTime(mark === "S1" ? 170 : 220, t);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(Math.max(0.0001, ev.amp * (mark === "P2" ? 0.07 : 0.14)), t);
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.011);
      click.connect(cg); cg.connect(dest);
      click.start(t); click.stop(t + 0.018);
    }
    return o;
  }
  function playTone(ctx, dest, t, ev) {
    const dur = Math.max(0.06, ev.dur);
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(ev.freq, t);
    const g = ctx.createGain();
    const atk = Math.min(0.08, dur * 0.22);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(ev.amp, t + atk);
    g.gain.linearRampToValueAtTime(ev.amp * 0.82, t + dur * 0.72);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
    return o;
  }
  function playNoise(ctx, dest, noiseBuf, t, ev) {
    const dur = Math.max(0.02, ev.dur);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = ev.freq || 400;
    bp.Q.value = ev.q || 0.8;
    const g = ctx.createGain();
    const N = 6;
    g.gain.setValueAtTime(0.0001, t);
    for (let i = 1; i <= N; i++) {
      const p = i / N;
      let a = 0.9;
      if (ev.shape === "diamond") a = Math.sin(Math.PI * p);
      else if (ev.shape === "decresc") a = Math.pow(1 - p, 1.3);
      else if (ev.shape === "cresc") a = Math.pow(p, 1.15);
      else if (p > 0.82) a = 0.9 * (1 - (p - 0.82) / 0.18);
      g.gain.linearRampToValueAtTime(Math.max(0.0001, a * ev.amp), t + p * dur);
    }
    src.connect(bp); bp.connect(g); g.connect(dest);
    src.start(t); src.stop(t + dur + 0.02);
    return src;
  }
  function ampAt(plan, t) {
    if (!plan || !plan.cycle) return 0;
    const tt = ((t % plan.cycle) + plan.cycle) % plan.cycle;
    let a = 0;
    plan.events.forEach(function (ev) {
      if (tt < ev.t || tt > ev.t + ev.dur) return;
      const p = (tt - ev.t) / Math.max(0.001, ev.dur);
      let e = 0.85;
      if (ev.kind === "thump") e = Math.sin(Math.PI * Math.min(1, p)) * Math.exp(-2.4 * p);
      else if (ev.shape === "diamond") e = Math.sin(Math.PI * p);
      else if (ev.shape === "decresc") e = Math.pow(1 - p, 1.15);
      else if (ev.shape === "cresc") e = Math.pow(p, 1.05);
      const tex = ev.kind === "noise" ? (0.62 + 0.38 * Math.sin(tt * 70 + (ev.freq || 1))) : 1;
      a += ev.amp * e * tex;
    });
    return Math.max(-1.3, Math.min(1.3, a));
  }

  const engine = {
    ctx: null, p: null, playing: false, nodes: [], cycles: [], next: 0, timer: 0,
    noise: null, soundBus: null, bellF: null, bodyF: null, master: null, analyser: null,
    realOn: false, realBuf: null, realStart: 0, el: null, stream: null, clips: {},
    ensure: function () {
      if (this.ctx) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      this.noise = makeNoise(this.ctx);
      this.soundBus = this.ctx.createGain();
      this.bellF = this.ctx.createBiquadFilter();
      this.bodyF = this.ctx.createBiquadFilter();
      this.master = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.pieceF = this.bellF;
      this.presetShelf = this.ctx.createBiquadFilter();
      this.presetLP = this.ctx.createBiquadFilter();
      this.presetLP.type = "lowpass";
      this.presetLP.frequency.value = 800;
      this.harmLP = this.ctx.createBiquadFilter();
      this.harmLP.type = "lowpass";
      this.harmLP.frequency.value = 170;
      this.harmWS = this.ctx.createWaveShaper();
      this.harmWS.curve = this.evenHarmonic();
      this.harmWS.oversample = "2x";
      this.harmBP = this.ctx.createBiquadFilter();
      this.harmBP.type = "bandpass";
      this.harmBP.frequency.value = 320;
      this.harmBP.Q.value = 0.7;
      this.harmMix = this.ctx.createGain();
      this.harmMix.gain.value = 0.22;
      this.preamp = this.ctx.createGain();
      this.preamp.gain.value = 1.7;
      this.amp = this.ctx.createGain();
      this.amp.gain.value = 10;
      this.comp = this.ctx.createDynamicsCompressor();
      this.comp.threshold.value = -14;
      this.comp.knee.value = 12;
      this.comp.ratio.value = 2;
      this.comp.attack.value = 0.008;
      this.comp.release.value = 0.2;
      this.clip = this.ctx.createWaveShaper();
      this.clip.curve = this.softCeiling();
      this.clip.oversample = "2x";
      this.soundBus.connect(this.pieceF);
      this.pieceF.connect(this.presetShelf);
      this.presetShelf.connect(this.presetLP);
      this.presetLP.connect(this.bodyF);
      this.presetLP.connect(this.harmLP);
      this.harmLP.connect(this.harmWS);
      this.harmWS.connect(this.harmBP);
      this.harmBP.connect(this.harmMix);
      this.bodyF.connect(this.preamp);
      this.harmMix.connect(this.preamp);
      this.preamp.connect(this.amp);
      this.amp.connect(this.comp);
      this.comp.connect(this.clip);
      this.touch = this.ctx.createGain();
      this.touch.gain.value = 0.35;
      this.clip.connect(this.touch);
      this.touch.connect(this.master);
      this.master.connect(this.analyser);
      this.master.gain.value = state.vol;
      this.bed();
      this.applyFilters();
      this.ensureOut();
    },
    ensureOut: function () {
      if (!this.ctx || this.el) return;
      this.stream = this.ctx.createMediaStreamDestination();
      this.analyser.connect(this.stream);
      this.el = document.createElement("audio");
      this.el.setAttribute("playsinline", "");
      this.el.setAttribute("webkit-playsinline", "true");
      this.el.preload = "auto";
      this.el.srcObject = this.stream.stream;
      this.el.volume = 1;
      document.body.appendChild(this.el);
    },
    evenHarmonic: function () {
      const n = 2048;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1)) * 2 - 1;
        curve[i] = Math.tanh(x * 2.4 + 0.55) - Math.tanh(0.55);
      }
      return curve;
    },
    softCeiling: function () {
      const n = 2049;
      const ceiling = Math.pow(10, -1 / 20);
      const curve = new Float32Array(n);
      const drive = 1.25;
      const norm = ceiling / Math.tanh(drive);
      for (let i = 0; i < n; i++) {
        const x = (i / (n - 1)) * 2 - 1;
        curve[i] = Math.tanh(x * drive) * norm;
      }
      return curve;
    },
    setAmp: function () {
      if (!this.amp || !this.ctx) return;
      const p = this.p || {};
      const digital = (p.steth || state.steth) !== "acoustic";
      const times = digital ? Math.max(1, Math.min(24, p.amp || state.amp || 10)) : 1.45;
      this.amp.gain.setTargetAtTime(times, this.ctx.currentTime, 0.05);
    },
    setTouch: function (amt) {
      if (!this.touch || !this.ctx) return;
      const v = Math.max(0, Math.min(1, amt));
      this.touch.gain.setTargetAtTime(0.08 + 0.92 * v, this.ctx.currentTime, 0.04);
    },
    arm: function () {
      this.ensure();
      if (!this.ctx) return;
      try {
        const resumed = this.ctx.resume();
        if (resumed && resumed.catch) resumed.catch(function () {});
      } catch (e) {}
      this.ensureOut();
      if (this.el) {
        const p = this.el.play();
        if (p && p.catch) p.catch(function () {});
      }
    },
    bed: function () {
      const g = function (freq, type) {
        const gain = this.ctx.createGain();
        gain.gain.value = 0;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noise;
        src.loop = true;
        const f = this.ctx.createBiquadFilter();
        f.type = type;
        f.frequency.value = freq;
        src.connect(f); f.connect(gain); gain.connect(this.soundBus);
        src.start();
        return gain;
      }.bind(this);
      this.clinicG = g(420, "lowpass");
      this.talkG = g(900, "bandpass");
      this.rustG = g(1800, "highpass");
      this.hissG = g(2500, "highpass");
      this.rubG = g(850, "bandpass");
      const og = this.ctx.createGain();
      og.gain.value = 0;
      const o = this.ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = 640;
      o.connect(og); og.connect(this.soundBus);
      o.start();
      this.cryG = og;
    },
    syncBed: function () {
      if (!this.clinicG || !this.p || !this.ctx) return;
      const on = !!this.p.artefacts;
      const now = this.ctx.currentTime;
      const set = function (node, v) { node.gain.setTargetAtTime(v, now, 0.05); };
      set(this.clinicG, on && this.p.clinic ? 0.05 : 0);
      set(this.talkG, on && this.p.talking ? 0.035 : 0);
      set(this.rustG, on && this.p.clothes ? 0.04 : 0);
      set(this.hissG, on && this.p.pressure <= 22 ? 0.045 : 0);
      set(this.cryG, on && this.p.cry ? 0.02 : 0);
    },
    setRub: function (amt) {
      if (!this.rubG || !this.ctx) return;
      const v = state.contactRub ? Math.max(0, Math.min(1, amt)) * 0.028 : 0;
      this.rubG.gain.setTargetAtTime(v, this.ctx.currentTime, 0.06);
    },
    knock: function () {
      if (!this.ctx || !this.noise || !state.artefacts) return;
      playNoise(this.ctx, this.soundBus, this.noise, this.ctx.currentTime + 0.02, { dur: 0.05, amp: 0.12, freq: 140, q: 0.5, shape: "decresc" });
    },
    applyFilters: function () {
      if (!this.pieceF || !this.ctx) return;
      const now = this.ctx.currentTime;
      const p = this.p || {};
      const bell = !!p.bell;
      const preset = p.preset || (bell ? "bell" : "diaphragm");
      const digital = (p.steth || state.steth) !== "acoustic";
      const want = bell ? "lowpass" : "highpass";
      if (this.pieceF.type !== want) this.pieceF.type = want;
      this.pieceF.frequency.setTargetAtTime(bell ? 220 : 80, now, 0.05);
      this.pieceF.Q.setTargetAtTime(bell ? 0.7 : 0.45, now, 0.05);
      let shelfType = "peaking", shelfFreq = 240, shelfGain = 0, shelfQ = 0.8, lp = 1600;
      if (digital && preset === "bell") { shelfType = "lowshelf"; shelfFreq = 130; shelfGain = 8; lp = 260; }
      else if (digital && preset === "wide") { shelfType = "peaking"; shelfFreq = 190; shelfGain = 5; shelfQ = 0.7; lp = 2400; }
      else if (digital) { shelfType = "peaking"; shelfFreq = 240; shelfGain = 6.5; shelfQ = 0.85; lp = 620; }
      if (this.presetShelf.type !== shelfType) this.presetShelf.type = shelfType;
      this.presetShelf.frequency.setTargetAtTime(shelfFreq, now, 0.05);
      this.presetShelf.gain.setTargetAtTime(shelfGain, now, 0.05);
      this.presetShelf.Q.setTargetAtTime(shelfQ, now, 0.05);
      if (this.presetLP.type !== "lowpass") this.presetLP.type = "lowpass";
      this.presetLP.frequency.setTargetAtTime(lp, now, 0.05);
      let top = p.headphones ? 12000 : 3600;
      if (digital && preset === "wide") top = Math.max(top, 5000);
      if (p.artefacts && p.clothes) top = Math.min(top, 1100);
      if (this.bodyF.type !== "lowpass") this.bodyF.type = "lowpass";
      this.bodyF.frequency.setTargetAtTime(top, now, 0.05);
      this.bodyF.Q.setTargetAtTime(0.4, now, 0.05);
      let harm = digital ? 0.24 : 0.1;
      if (digital && preset === "bell") harm = 0.12;
      if (digital && preset === "diaphragm") harm = 0.3;
      if (this.harmMix) this.harmMix.gain.setTargetAtTime(harm, now, 0.06);
      this.setAmp();
      this.syncBed();
    },
    stopNodes: function () {
      const t = this.ctx ? this.ctx.currentTime : 0;
      this.nodes.forEach(function (n) { try { n.stop(t); } catch (e) {} try { n.disconnect(); } catch (e2) {} });
      this.nodes = [];
      this.realOn = false;
      this.cycles = [];
    },
    setParams: function (p) {
      const key = audioKey(p);
      this.p = p;
      if (this.master && this.ctx) this.master.gain.setTargetAtTime(Math.max(0.0001, p.vol), this.ctx.currentTime, 0.04);
      this.setAmp();
      this.applyFilters();
      if (this.playing && key !== this.key) {
        this.key = key;
        this.restart();
      } else this.key = key;
    },
    start: function () {
      this.arm();
      if (!this.ctx) return;
      this.playing = true;
      state.playing = true;
      if (!this.p) this.p = collect();
      this.applyFilters();
      if (this.master) this.master.gain.setTargetAtTime(Math.max(0.0001, this.p.vol), this.ctx.currentTime, 0.04);
      this.setAmp();
      this.restart();
    },
    stop: function () {
      this.playing = false;
      state.playing = false;
      clearTimeout(this.timer);
      this.fadeGen = (this.fadeGen || 0) + 1;
      const gen = this.fadeGen;
      const self = this;
      if (this.soundBus && this.ctx && this.nodes.length) {
        const now = this.ctx.currentTime;
        this.soundBus.gain.cancelScheduledValues(now);
        this.soundBus.gain.setValueAtTime(this.soundBus.gain.value, now);
        this.soundBus.gain.linearRampToValueAtTime(0.0001, now + 0.05);
        setTimeout(function () {
          if (self.fadeGen !== gen) return;
          self.stopNodes();
          self.soundBus.gain.setValueAtTime(1, self.ctx.currentTime);
        }, 70);
      } else this.stopNodes();
    },
    restart: function () {
      if (!this.ctx) return;
      clearTimeout(this.timer);
      const self = this;
      const gen = (this.fadeGen = (this.fadeGen || 0) + 1);
      const bus = this.soundBus;
      const fadeDown = this.nodes.length ? 0.045 : 0;
      if (fadeDown && bus) {
        const now = this.ctx.currentTime;
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(bus.gain.value, now);
        bus.gain.linearRampToValueAtTime(0.0001, now + fadeDown);
      }
      setTimeout(function () {
        if (gen !== self.fadeGen || !self.ctx) return;
        self.stopNodes();
        if (bus) {
          bus.gain.cancelScheduledValues(self.ctx.currentTime);
          bus.gain.setValueAtTime(0.0001, self.ctx.currentTime);
        }
        if (!self.playing || !siteById(state.site)) {
          if (bus) bus.gain.setValueAtTime(1, self.ctx.currentTime);
          return;
        }
        const p = self.p || collect();
        self.p = p;
        self.key = audioKey(p);
        const rk = realKey(p.sound);
        if (p.source === "real" && rk) {
          self.playReal(rk);
          if (bus) bus.gain.linearRampToValueAtTime(1, self.ctx.currentTime + 0.06);
          return;
        }
        self.next = self.ctx.currentTime + 0.02;
        self.tick();
        if (bus) bus.gain.linearRampToValueAtTime(1, self.ctx.currentTime + 0.06);
      }, Math.round(fadeDown * 1000) + 16);
    },
    tick: function () {
      if (!this.playing || !this.ctx) return;
      if (this.realOn) return;
      const now = this.ctx.currentTime;
      if (this.next < now) this.next = now + 0.04;
      while (this.next < now + 0.28) {
        const plan = cyclePlan(this.p || collect());
        schedule(this.ctx, this.soundBus, this.noise, this.next, plan, this.nodes);
        this.cycles.push({ t0: this.next, cycle: plan.cycle, plan: plan });
        this.next += plan.cycle;
      }
      const self = this;
      this.cycles = this.cycles.filter(function (c) { return c.t0 + c.cycle > now - 0.3; });
      clearTimeout(this.timer);
      this.timer = setTimeout(function () { self.tick(); }, 60);
    },
    decode: function (id) {
      const self = this;
      if (this.clips[id]) return Promise.resolve(this.clips[id]);
      const c = clips()[id];
      if (!c) return Promise.reject(new Error("noclip"));
      const bin = atob(c.b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return this.ctx.decodeAudioData(bytes.buffer.slice(0)).then(function (buf) {
        self.clips[id] = buf;
        return buf;
      });
    },
    playReal: function (id) {
      const self = this;
      this.decode(id).then(function (buf) {
        if (!self.playing || !self.p || self.p.source !== "real") return;
        self.stopNodes();
        const src = self.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.playbackRate.value = self.p.slow ? 0.75 : 1;
        const g = self.ctx.createGain();
        const plan = cyclePlan(Object.assign({}, self.p, { source: "sim" }));
        let peak = 0;
        plan.events.forEach(function (e) { peak = Math.max(peak, e.amp || 0); });
        const amp = Math.max(0.2, Math.min(1.4, peak || 0.5));
        const now = self.ctx.currentTime;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(amp, now + 0.05);
        src.connect(g); g.connect(self.soundBus);
        src.start(now);
        self.nodes.push(src);
        self.realOn = true;
        self.realBuf = buf;
        self.realStart = self.ctx.currentTime;
      }).catch(function () {
        toast(t("clipBad"));
        state.source = "sim";
        syncSource();
        self.p = collect();
        self.restart();
      });
    },
    setSink: function (id) {
      const self = this;
      this.arm();
      if (!this.el || typeof this.el.setSinkId !== "function") {
        if (!id) return Promise.resolve();
        return Promise.reject(new Error("unsupported"));
      }
      return this.el.setSinkId(id || "").then(function () {
        return self.el.play();
      }).catch(function (err) {
        try { self.el.setSinkId(""); } catch (e) {}
        const sel = document.getElementById("sink");
        if (sel) sel.value = "";
        throw err;
      });
    }
  };

  function realKey(soundId) {
    const s = soundById(soundId);
    let id = s && s.real;
    if (soundId === "normal" && state.hr >= 120 && clips().tachy) id = "tachy";
    return id && clips()[id] ? id : null;
  }

  function $(id) { return document.getElementById(id); }
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("on"); }, 2400);
  }
  function applyI18n() {
    document.querySelectorAll("[data-i]").forEach(function (el) {
      const s = t(el.getAttribute("data-i"));
      if (s) el.textContent = s;
    });
    syncPlay();
    updateNow();
    updateOrient();
  }
  function setLang(l) {
    state.lang = l === "ar" ? "ar" : "en";
    document.documentElement.lang = state.lang === "ar" ? "ar" : "en";
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    if (!state.notePinned) state.noteLang = state.lang === "ar" ? "ar" : "en";
    $("bodywrap").setAttribute("dir", "ltr");
    $("btnLang").textContent = state.lang === "ar" ? "EN" : "ع";
    applyI18n();
    renderLearn();
    renderCase();
    renderProgress();
    renderCredits();
    if (state.quiz) renderQuiz();
    updateDueLine();
  }
  function syncPlay() {
    $("btnPlay").textContent = state.playing ? t("pause") : t("play");
    $("btnPlay").setAttribute("aria-pressed", state.playing ? "true" : "false");
  }
  function syncViewButtons() {
    $("viewSeg").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.view === state.view); });
    if ($("latSeg")) $("latSeg").hidden = true;
  }
  function syncSource() {
    $("srcSeg").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.src === state.source); });
    $("pieceSeg").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.piece === state.piece); });
    $("btnSlow").classList.toggle("on", state.slow);
    $("btnSlow").setAttribute("aria-pressed", state.slow ? "true" : "false");
    $("btnLabels").classList.toggle("on", state.labels);
    $("mans").querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.man === state.man); });
    const s = soundById(activeSoundId());
    const note = $("realNote");
    if (state.source === "real" && s && s.realNote && realKey(s.id)) note.textContent = s.realNote;
    else if (state.slow) note.textContent = t("slowNote");
    else note.textContent = "";
    const badge = $("simBadge");
    const real = state.source === "real" && realKey(activeSoundId());
    badge.textContent = real ? t("realLabel") : t("simLabel");
    badge.classList.toggle("real", !!real);
    $("waveTitle").textContent = (siteById(state.site) && siteById(state.site).kind === "lung") ? t("waveLung") : t("waveHeart");
    $("hr").value = state.hr; $("hrOut").textContent = String(state.hr);
    $("rr").value = state.rr; $("rrOut").textContent = String(state.rr);
    $("vol").value = Math.round(state.vol * 100); $("volOut").textContent = String(Math.round(state.vol * 100));
    $("heartSel").value = state.heart;
    $("lungSel").value = state.lung;
    $("hpMode").checked = state.headphones;
    if ($("artOn")) $("artOn").checked = state.artefacts;
    if ($("clothes")) $("clothes").checked = state.clothes;
    if ($("clinic")) $("clinic").checked = state.clinic;
    if ($("talking")) $("talking").checked = state.talking;
    if ($("cry")) $("cry").checked = state.cry;
    if ($("press")) { $("press").value = state.pressure; $("pressOut").textContent = String(state.pressure); }
    syncSteth();
  }
  function syncSteth() {
    const seg = $("stethSeg");
    if (seg) seg.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.steth === state.steth); });
    const pre = $("presetSeg");
    if (pre) {
      pre.hidden = state.steth !== "digital";
      pre.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.preset === state.preset); });
    }
    const row = $("ampRow");
    if (row) row.hidden = state.steth !== "digital";
    if ($("amp")) $("amp").value = String(state.amp);
    if ($("ampOut")) $("ampOut").textContent = state.amp + "×";
    const led = $("ampLed");
    if (led) {
      led.hidden = state.steth !== "digital";
      led.textContent = state.amp + "×";
    }
    const flip = $("pieceFlip");
    if (flip) flip.classList.toggle("bell", state.piece === "bell");
  }
  function setPiece(side) {
    const changed = state.piece !== side;
    state.piece = side;
    if (state.preset !== "wide") state.preset = side === "bell" ? "bell" : "diaphragm";
    syncSource();
    pushAudio();
    if (changed) stemClick();
  }
  function flipPiece() { setPiece(state.piece === "bell" ? "diaphragm" : "bell"); }
  function stemClick() {
    if (!engine.ctx || !engine.soundBus) return;
    const t = engine.ctx.currentTime + 0.012;
    const o = engine.ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(210, t);
    o.frequency.exponentialRampToValueAtTime(90, t + 0.02);
    const g = engine.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.012, t + 0.004);
    g.gain.linearRampToValueAtTime(0.0001, t + 0.02);
    o.connect(g); g.connect(engine.soundBus);
    o.start(t); o.stop(t + 0.03);
  }
  function updateOrient() {
    const key = state.view === "back" ? "orientBack" : state.view === "side" ? "orientSide" : "orientFront";
    $("orient").textContent = t(key);
  }
  function siteVisible(s) {
    if (s.view !== state.view) return false;
    if (state.view === "side" && s.side && s.side !== state.latSide) return false;
    return true;
  }
  function placementText() {
    const s = siteById(state.site);
    if (!s) return t("placeHint");
    if (!siteVisible(s)) return t("placedElsewhere") + " " + s.name + ".";
    return t("listening") + " " + s.name + ".";
  }
  function updateNow() {
    const site = siteById(state.site);
    const snd = soundById(activeSoundId());
    $("nowHear").textContent = !site ? t("noSite") : (t("listening") + " " + site.name + " · " + (snd ? snd.name : ""));
    $("placeHint").textContent = placementText();
    const coach = $("coach");
    if (coach) {
      let hint = "";
      if (state.artefacts && state.clothes) hint = t("clothesHint");
      else if (state.artefacts && state.piece === "bell" && state.pressure >= 68) hint = t("sealHard");
      else if (state.artefacts && state.pressure <= 22) hint = t("sealLight");
      else if (site && site.kind === "lung" && state.mode === "examine" && state.heart !== "normal") hint = t("breathNotMurmur");
      coach.textContent = hint;
      coach.hidden = !hint;
    }
    highlightLib();
  }
  function visibleSites() { return SITES.filter(siteVisible); }

  function pieceAnchor() {
    const s = siteById(state.site);
    if (s && siteVisible(s)) return { x: s.x, y: s.y, placed: true };
    return { x: 50, y: 93, placed: false };
  }
  function buildBody() {
    const img = $("patientImg");
    const box = $("hotspots");
    if (!img || !box) return;
    const back = state.view === "back";
    const src = back ? "patient-back.jpg" : "patient-front.jpg";
    if (img.getAttribute("src") !== src) img.src = src;
    img.alt = back ? "Posterior chest" : "Anterior chest";
    box.innerHTML = "";
    box.hidden = !state.labels;
    if (state.labels) {
      visibleSites().forEach(function (s) {
        const b = document.createElement("button");
        b.type = "button";
        const kind = s.zone === "rad" ? "rad" : s.kind === "lung" ? "lung" : "heart";
        b.className = "hot " + kind + (s.id === state.site ? " on" : "") + (state.visited.has(s.id) && state.caseId ? " visited" : "");
        b.style.left = s.x + "%";
        b.style.top = s.y + "%";
        b.dataset.site = s.id;
        b.title = s.name;
        b.setAttribute("aria-label", s.name);
        const lab = document.createElement("span");
        lab.textContent = s.label;
        b.appendChild(lab);
        box.appendChild(b);
      });
    }
    placePiece();
    sizePiece();
    syncViewButtons();
    updateOrient();
  }
  function sizePiece() {
    const piece = $("pieceWrap") || $("piece");
    if (!piece) return;
    // Chest span is the thorax at the nipple line inside the arms, as a fraction of the photograph.
    // The diaphragm head fills the cut-out. The bell is drawn at 3/4.4 of that head, on the same canvas.
    const span = state.view === "back" ? 0.72 : 0.78;
    piece.style.width = (span * (4.4 / 33.5) * 100).toFixed(2) + "%";
  }
  function placePiece() {
    const piece = $("pieceWrap") || $("piece");
    const path = $("tubePath");
    if (!piece) return;
    const a = pieceAnchor();
    piece.style.left = a.x + "%";
    piece.style.top = a.y + "%";
    piece.classList.toggle("placed", a.placed);
    if (path) {
      const y0 = Math.max(2, a.y - 7);
      const d = a.placed
        ? "M " + a.x + " " + y0 + " C " + Math.min(96, a.x + 22) + " " + Math.max(4, y0 - 14) + ", 100 10, 108 6"
        : "M " + a.x + " " + y0 + " C 78 88, 100 78, 108 70";
      path.setAttribute("d", d);
    }
  }

  let drag = null;
  function imgPoint(e) {
    const img = $("patientImg");
    if (!img) return { x: 50, y: 50 };
    const r = img.getBoundingClientRect();
    if (!r.width || !r.height) return { x: 50, y: 50 };
    return {
      x: (e.clientX - r.left) / r.width * 100,
      y: (e.clientY - r.top) / r.height * 100
    };
  }
  function nearest(x, y, max) {
    let best = null, bd = max;
    visibleSites().forEach(function (s) {
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < bd) { bd = d; best = s; }
    });
    return best;
  }
  function setSite(id, fromGesture) {
    const changed = state.site !== id;
    state.site = id;
    if (id && changed) {
      state.visited.add(id);
      const sid = activeSoundId();
      if (sid) { prog.heard[sid] = (prog.heard[sid] || 0) + 1; saveProg(); }
    }
    if (state.dragging) {
      const box = $("hotspots");
      if (box) box.querySelectorAll(".hot").forEach(function (b) { b.classList.toggle("on", b.dataset.site === id); });
    } else buildBody();
    syncSource();
    updateNow();
    engine.p = collect();
    if (fromGesture) engine.arm();
    if (!id) {
      engine.setTouch(0);
      if (state.playing) { engine.stop(); syncPlay(); }
      return;
    }
    engine.setTouch(1);
    if (!state.playing) {
      if (fromGesture) { engine.start(); syncPlay(); }
    } else if (changed) {
      engine.setParams(engine.p);
      syncPlay();
    }
  }

  function fillSelects() {
    const hs = $("heartSel"), ls = $("lungSel");
    hs.innerHTML = ""; ls.innerHTML = "";
    SOUNDS.forEach(function (s) {
      const o = document.createElement("option");
      o.value = s.id; o.textContent = s.name;
      (s.kind === "heart" ? hs : ls).appendChild(o);
    });
    const cmpA = $("cmpA"), cmpB = $("cmpB");
    cmpA.innerHTML = ""; cmpB.innerHTML = "";
    SOUNDS.forEach(function (s) {
      const a = document.createElement("option"); a.value = s.id; a.textContent = s.name;
      const b = document.createElement("option"); b.value = s.id; b.textContent = s.name;
      cmpA.appendChild(a); cmpB.appendChild(b);
    });
    cmpA.value = state.cmpA; cmpB.value = state.cmpB;
    const mans = $("mans");
    mans.innerHTML = "";
    MANS.forEach(function (m) {
      const b = document.createElement("button");
      b.type = "button"; b.dataset.man = m; b.setAttribute("data-i", m); b.textContent = t(m);
      mans.appendChild(b);
    });
    const lib = $("library");
    lib.innerHTML = "";
    SOUNDS.forEach(function (s) {
      const b = document.createElement("button");
      b.type = "button"; b.dataset.sound = s.id; b.textContent = s.name;
      lib.appendChild(b);
    });
    const sink = $("sink");
    sink.innerHTML = "";
    const d = document.createElement("option");
    d.value = ""; d.textContent = t("defaultOut");
    sink.appendChild(d);
  }
  function highlightLib() {
    const id = activeSoundId();
    document.querySelectorAll("#library button").forEach(function (b) {
      const on = b.dataset.sound === id;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      if (on && b.scrollIntoView) b.scrollIntoView({ inline: "center", block: "nearest" });
    });
  }
  function notesFor(id) {
    const all = window.AUSC_NOTES && window.AUSC_NOTES.sounds;
    return (all && all[id]) || null;
  }
  function ht(lang, key) {
    const pack = I18N[lang] || I18N.en;
    return pack[key] || I18N.en[key] || key;
  }
  function noteBlock(lang, s) {
    const pack = notesFor(s.id);
    const n = pack && pack[lang];
    const cls = lang === "ar" ? "note-col note-ar" : "note-col note-en";
    if (lang === "ar" && n) {
      return "<div class='" + cls + "' dir='rtl'><h3>" + esc(s.name) + "</h3><dl>" +
        "<dt>" + esc(ht("ar", "whatH")) + "</dt><dd>" + esc(n.what) + "</dd>" +
        "<dt>" + esc(ht("ar", "mechanismH")) + "</dt><dd>" + esc(n.mechanism) + "</dd>" +
        "<dt>" + esc(ht("ar", "timing")) + "</dt><dd>" + esc(n.timing) + "</dd>" +
        "<dt>" + esc(ht("ar", "location")) + "</dt><dd>" + esc(n.site) + "</dd>" +
        "<dt>" + esc(ht("ar", "diaphragm")) + " / " + esc(ht("ar", "bell")) + "</dt><dd>" + esc(n.piece) + "</dd>" +
        "<dt>" + esc(ht("ar", "manoeuvres")) + "</dt><dd>" + esc(n.moves) + "</dd>" +
        "<dt>" + esc(ht("ar", "causes")) + "</dt><dd>" + esc(n.causes) + "</dd>" +
        "<dt>" + esc(ht("ar", "flagsH")) + "</dt><dd>" + esc(n.flags) + "</dd>" +
        "<dt>" + esc(ht("ar", "pearlH")) + "</dt><dd>" + esc(n.pearl) + "</dd></dl>" +
        (pack.ref ? "<p class='ref'>" + esc(ht("ar", "refH")) + ": " + esc(pack.ref) + "</p>" : "") +
        "</div>";
    }
    const extra = pack && pack.en;
    return "<div class='" + cls + "' dir='ltr'><h3>" + esc(s.name) + "</h3><dl>" +
      "<dt>" + esc(ht("en", "timing")) + "</dt><dd>" + esc(s.timing) + "</dd>" +
      "<dt>" + esc(ht("en", "location")) + "</dt><dd>" + esc(s.where) + "</dd>" +
      "<dt>" + esc(ht("en", "radiation")) + "</dt><dd>" + esc(s.radiation) + "</dd>" +
      "<dt>" + esc(ht("en", "manoeuvres")) + "</dt><dd>" + esc(s.manoeuvres) + "</dd>" +
      "<dt>" + esc(ht("en", "causes")) + "</dt><dd>" + esc(s.causes) + "</dd>" +
      (extra && extra.flags ? "<dt>" + esc(ht("en", "flagsH")) + "</dt><dd>" + esc(extra.flags) + "</dd>" : "") +
      (extra && extra.pearl ? "<dt>" + esc(ht("en", "pearlH")) + "</dt><dd>" + esc(extra.pearl) + "</dd>" : "") +
      "</dl>" +
      (pack && pack.ref ? "<p class='ref'>" + esc(ht("en", "refH")) + ": " + esc(pack.ref) + "</p>" : "") +
      "<p class='muted'>" + esc(ht("en", "simUnless")) + "</p></div>";
  }
  function renderLearn() {
    const s = soundById(activeSoundId());
    const box = $("learnNote");
    if (!box) return;
    if (!s) { box.innerHTML = ""; return; }
    const mode = state.noteLang || (state.lang === "ar" ? "ar" : "en");
    const both = mode === "both";
    box.className = "note" + (both ? " note-both" : "");
    box.dir = mode === "ar" ? "rtl" : "ltr";
    let html = "";
    if (both && state.lang === "ar") html = noteBlock("ar", s) + noteBlock("en", s);
    else {
      if (mode !== "ar") html += noteBlock("en", s);
      if (mode !== "en") html += noteBlock("ar", s);
    }
    box.innerHTML = html;
    document.querySelectorAll("#noteLang button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.notes === mode);
    });
  }
  function cueSound(id, autoplay) {
    const s = soundById(id);
    if (!s) return;
    if (s.kind === "heart") state.heart = s.id; else state.lung = s.id;
    const site = siteById(s.best);
    state.view = site.view;
    if (site.view === "side") state.latSide = site.side || "R";
    state.source = "sim";
    state.site = site.id;
    state.visited.add(site.id);
    prog.heard[s.id] = (prog.heard[s.id] || 0) + 1;
    saveProg();
    buildBody();
    syncSource();
    updateNow();
    renderLearn();
    engine.p = collect();
    if (autoplay) { engine.start(); syncPlay(); }
    else if (state.playing) engine.setParams(collect());
  }

  function renderCase() {
    const box = $("caseBox");
    if (state.mode !== "case") return;
    if (!state.caseId) {
      let html = "<h2>" + esc(t("tabCase")) + "</h2><p class='muted'>" + esc(t("caseListLead")) + "</p><div class='case-list'>";
      CASES.forEach(function (c) {
        const done = prog.cases[c.id];
        const nt = window.AUSC_NOTES && window.AUSC_NOTES.cases && window.AUSC_NOTES.cases[c.id];
      const title = state.lang === "ar" && nt && nt.title ? nt.title : c.title;
      html += "<button type='button' class='ab case-card' data-case='" + c.id + "'><b>" + esc(title) + "</b>" +
          (done ? " · " + (done.ok ? t("correctWord") : "—") : "") + "</button>";
      });
      html += "</div>";
      box.innerHTML = html;
      return;
    }
    const c = currentCase();
    const plan = PLANS[c.id] || c;
    let html = "<button type='button' class='ab ghost' data-act='caselist'>" + esc(t("backCases")) + "</button>";
    const nt = window.AUSC_NOTES && window.AUSC_NOTES.cases && window.AUSC_NOTES.cases[c.id];
    const title = state.lang === "ar" && nt && nt.title ? nt.title : c.title;
    const vignette = state.lang === "ar" && nt && nt.vignette ? nt.vignette : c.vignette;
    html += "<h2>" + esc(title) + "</h2><p>" + esc(vignette) + "</p>";
    if (nt && nt.teach && state.lang === "ar") {
      html += "<aside class='teach' dir='rtl'><b>" + esc(t("teachH")) + "</b><p>" + esc(nt.teach) + "</p></aside>";
    }
    if (c.hr) {
      html += "<div class='vitals'><span>" + esc(t("hr")) + " " + c.hr + "</span><span>" + esc(t("rr")) + " " + c.rr + "</span>";
      if (c.spo2) html += "<span>SpO2 " + esc(c.spo2) + "</span>";
      if (c.temp) html += "<span>" + esc(c.temp) + "</span>";
      html += "</div>";
    }
    html += "<p class='muted'>" + esc(t("yourDx")) + "</p><div class='opts'>";
    c.options.forEach(function (o) {
      let cls = "opt";
      if (state.caseAnswered) {
        if (o.id === c.dx) cls += " right";
        else if (state.caseFb && state.caseFb.dx === o.id) cls += " wrong";
      }
      html += "<button type='button' class='" + cls + "' data-dx='" + o.id + "'>" + esc(o.en) + "</button>";
    });
    html += "</div>";
    if (state.caseFb) html += "<div class='fb" + (state.caseFb.ok ? "" : " bad") + "'>" + esc(state.caseFb.text) + "</div>";
    if (state.caseAnswered && plan.planOpts) {
      html += "<p class='muted'>" + esc(t("nextStep")) + "</p><p>" + esc(plan.planQ) + "</p><div class='opts'>";
      plan.planOpts.forEach(function (o) {
        let cls = "opt";
        if (state.planAnswered) {
          if (o.id === plan.planOk) cls += " right";
          else if (state.planFb && state.planFb.id === o.id) cls += " wrong";
        }
        html += "<button type='button' class='" + cls + "' data-plan='" + o.id + "'>" + esc(o.en) + "</button>";
      });
      html += "</div>";
      if (state.planFb) html += "<div class='fb" + (state.planFb.ok ? "" : " bad") + "'>" + esc(state.planFb.text) + "</div>";
    }
    box.innerHTML = html;
  }
  function openCase(id) {
    const c = CASES.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    state.caseId = id;
    state.caseAnswered = false;
    state.caseFb = null;
    state.planAnswered = false;
    state.planFb = null;
    state.visited = new Set();
    state.heart = c.heart;
    state.lung = c.lung;
    state.hr = c.hr;
    state.rr = c.rr;
    state.man = "rest";
    state.source = "sim";
    state.site = null;
    state.view = "front";
    buildBody();
    syncSource();
    updateNow();
    renderCase();
    engine.stop();
    syncPlay();
    engine.p = collect();
  }
  function answerCase(dx) {
    if (!state.caseId || state.caseAnswered) return;
    const c = currentCase();
    const ok = dx === c.dx;
    const listened = c.heard(state.visited);
    let text = ok ? c.right : (c.wrong[dx] || c.right);
    if (!listened) text += " " + c.missed;
    if (state.clothes) text += " " + t("clothesHint");
    const sawBack = [...state.visited].some(function (id) { const s = siteById(id); return s && s.view === "back"; });
    if ((c.id === "pna" || c.id === "eff" || c.id === "chf" || c.id === "ptx") && !sawBack) text += " " + t("backMiss");
    if ((c.id === "mr" || c.id === "ie") && !state.visited.has("axilla")) text += " " + t("axMiss");
    if (c.id === "ms" && state.man !== "leftlat") text += " " + t("posMS");
    if ((c.id === "as" || c.heart === "ar") && state.man !== "lean" && c.id === "as") text += " " + t("posAS");
    state.caseAnswered = true;
    state.caseFb = { ok: ok, text: text, dx: dx };
    prog.cases[c.id] = { ok: false, at: Date.now() };
    saveProg();
    renderCase();
  }
  function answerPlan(id) {
    if (!state.caseId || !state.caseAnswered || state.planAnswered) return;
    const c = currentCase();
    const plan = PLANS[c.id] || c;
    if (!plan.planOpts) return;
    const ok = id === plan.planOk;
    const text = (ok ? plan.planRight : ((plan.planWrong && plan.planWrong[id]) || plan.planRight)) + " Guidance named: " + plan.guide + ".";
    state.planAnswered = true;
    state.planFb = { ok: ok, id: id, text: text };
    const dxOk = state.caseFb && state.caseFb.ok;
    prog.cases[c.id] = { ok: !!(ok && dxOk), at: Date.now() };
    saveProg();
    renderCase();
  }

  function quizItems() {
    const items = [];
    SOUNDS.forEach(function (s) {
      const same = SOUNDS.filter(function (o) { return o.kind === s.kind && o.id !== s.id; });
      const ids = shuffle(same).slice(0, 3).map(function (o) { return o.id; });
      ids.push(s.id);
      items.push({ type: "id", sound: s.id, answer: s.id, choices: shuffle(ids) });
      items.push({ type: "where", sound: s.id, answer: s.whereAns, choices: shuffle(s.whereChoices.map(function (c) { return c.id; })) });
    });
    return items;
  }
  function choiceLabel(item, id) {
    if (item.type === "id") { const s = soundById(id); return s ? s.name : id; }
    const s = soundById(item.sound);
    const c = s.whereChoices.filter(function (x) { return x.id === id; })[0];
    return c ? c.en : id;
  }
  function explain(item, choice) {
    const s = soundById(item.sound);
    const ok = choice === item.answer;
    let text = s.why;
    if (!ok && item.type === "id") {
      const o = soundById(choice);
      if (o) text += " You chose " + o.name + ". " + o.why;
    } else if (!ok) text += " The best place in this simulator: " + s.where;
    return { ok: ok, text: text };
  }
  function startQuiz() {
    state.quiz = { items: shuffle(quizItems()).slice(0, 8), i: 0, correct: 0, locked: false, choice: null };
    renderQuiz();
  }
  function renderQuiz() {
    const q = state.quiz;
    if (!q) { $("qText").textContent = t("newQuiz"); $("qOpts").innerHTML = ""; $("qFb").hidden = true; return; }
    if (q.done) {
      $("qText").textContent = t("score") + " " + q.correct + " / " + q.items.length;
      $("qOpts").innerHTML = "";
      $("qFb").hidden = true;
      $("qNext").hidden = true;
      $("qCount").textContent = "";
      $("qScore").textContent = t("score") + " " + q.correct;
      return;
    }
    const item = q.items[q.i];
    if (!item) return;
    $("qCount").textContent = t("question") + " " + (q.i + 1) + " / " + q.items.length;
    $("qScore").textContent = t("score") + " " + q.correct;
    $("qText").textContent = item.type === "where" ? t("whereQ") : t("whichQ");
    $("qListen").textContent = t("listenClassic");
    const box = $("qOpts");
    box.innerHTML = "";
    item.choices.forEach(function (id) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.dataset.choice = id;
      b.textContent = choiceLabel(item, id);
      if (q.locked) {
        if (id === item.answer) b.classList.add("right");
        else if (id === q.choice) b.classList.add("wrong");
      }
      box.appendChild(b);
    });
    const fb = $("qFb");
    if (q.locked) {
      const ex = explain(item, q.choice);
      fb.hidden = false; fb.className = "fb" + (ex.ok ? "" : " bad"); fb.textContent = ex.text;
      $("qNext").hidden = q.i >= q.items.length - 1 ? false : false;
      $("qNext").textContent = q.i >= q.items.length - 1 ? t("score") : t("next");
    } else { fb.hidden = true; $("qNext").hidden = true; }
  }
  function playQuizSound() {
    if (!state.quiz || !state.quiz.items[state.quiz.i]) return;
    unlock();
    cueSound(state.quiz.items[state.quiz.i].sound, true);
  }

  let drillTimer = 0;
  function dueIds() {
    const now = Date.now();
    return Object.keys(prog.srs).filter(function (id) { return prog.srs[id] && prog.srs[id].due <= now; });
  }
  function updateDueLine() {
    const n = dueIds().length;
    const el = $("dDue");
    if (el) el.textContent = n ? (t("dueLabel") + ": " + n) : "";
  }
  function stopDrill() {
    clearInterval(drillTimer);
    if (state.drill) state.drill.running = false;
  }
  function startDrill(review) {
    unlock();
    const pool = review ? dueIds() : SOUNDS.map(function (s) { return s.id; });
    if (!pool.length) { toast(t("nothingDue")); return; }
    state.drill = { running: true, review: !!review, left: review ? 45 : 60, score: 0, tries: 0, streak: 0, lock: false, pool: pool };
    $("dEnd").hidden = true;
    nextDrillItem();
    clearInterval(drillTimer);
    drillTimer = setInterval(function () {
      if (!state.drill || !state.drill.running) return;
      state.drill.left -= 1;
      if (state.drill.left <= 0) finishDrill();
      else { $("dTime").textContent = t("time") + " " + state.drill.left; }
    }, 1000);
    $("dTime").textContent = t("time") + " " + state.drill.left;
  }
  function nextDrillItem() {
    const d = state.drill;
    if (!d || !d.running) return;
    const answer = d.pool[Math.floor(Math.random() * d.pool.length)];
    const s = soundById(answer);
    const same = SOUNDS.filter(function (o) { return o.kind === s.kind && o.id !== s.id; });
    const choices = shuffle(shuffle(same).slice(0, 3).map(function (o) { return o.id; }).concat([answer]));
    d.item = { sound: answer, choices: choices };
    d.lock = false;
    $("dText").textContent = t("drillGo");
    const box = $("dOpts");
    box.innerHTML = "";
    choices.forEach(function (id) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.dataset.dchoice = id;
      b.textContent = soundById(id).name;
      box.appendChild(b);
    });
    $("dScore").textContent = t("score") + " " + d.score + "/" + d.tries;
    $("dStreak").textContent = t("streak") + " " + d.streak;
    cueSound(answer, true);
  }
  function answerDrill(choice) {
    const d = state.drill;
    if (!d || !d.running || d.lock || !d.item) return;
    d.lock = true;
    d.tries += 1;
    const ok = choice === d.item.sound;
    const s = soundById(d.item.sound);
    document.querySelectorAll("#dOpts .opt").forEach(function (b) {
      if (b.dataset.dchoice === d.item.sound) b.classList.add("right");
      else if (b.dataset.dchoice === choice) b.classList.add("wrong");
    });
    if (ok) {
      d.score += 1; d.streak += 1;
      if (d.streak > prog.streakBest) prog.streakBest = d.streak;
      if (prog.srs[s.id] && prog.srs[s.id].interval === 0) {
        prog.srs[s.id].interval = 1;
        prog.srs[s.id].due = Date.now() + 86400000;
        prog.srs[s.id].ease = Math.min(2.8, (prog.srs[s.id].ease || 2.3) + 0.05);
      }
    } else {
      d.streak = 0;
      const prev = prog.srs[s.id] || { ease: 2.5, interval: 0, due: 0, lapses: 0 };
      prev.lapses = (prev.lapses || 0) + 1;
      prev.ease = Math.max(1.3, (prev.ease || 2.5) - 0.2);
      prev.interval = 0;
      prev.due = Date.now();
      prog.srs[s.id] = prev;
      toast(s.name + " — " + s.short);
    }
    if (d.streak > (prog.drills.best || 0)) prog.drills.best = d.streak;
    saveProg();
    updateDueLine();
    setTimeout(function () { if (state.drill && state.drill.running) nextDrillItem(); }, 700);
  }
  function finishDrill() {
    const d = state.drill;
    if (!d) return;
    d.running = false;
    clearInterval(drillTimer);
    engine.stop();
    syncPlay();
    prog.drills.played = (prog.drills.played || 0) + 1;
    saveProg();
    $("dEnd").hidden = false;
    $("dEnd").textContent = t("drillDone") + " " + d.score + " / " + d.tries + ". " + t("bestStreak") + " " + (prog.streakBest || 0);
    $("dOpts").innerHTML = "";
    updateDueLine();
  }

  function paramsFor(id) {
    const s = soundById(id);
    const site = siteById(s.best);
    return { channel: s.kind === "lung" ? "lung" : "heart", sound: s.id, site: site, hr: state.hr, rr: state.rr, slow: false, man: "rest", bell: state.piece === "bell", vol: state.vol, source: "sim", headphones: state.headphones };
  }
  function stopAlt() { clearInterval(state.alt); state.alt = null; }
  function playNamed(id) {
    unlock();
    cueSound(id, true);
  }

  function renderProgress() {
    if (state.mode !== "progress") return;
    const heardN = Object.keys(prog.heard).length;
    const caseN = Object.keys(prog.cases).filter(function (id) { return prog.cases[id] && prog.cases[id].ok; }).length;
    const acc = prog.quiz.answered ? Math.round(100 * prog.quiz.correct / prog.quiz.answered) : 0;
    const due = dueIds().length;
    const box = $("progBody");
    box.innerHTML = "<h2>" + esc(t("progressH")) + "</h2><p class='muted'>" + esc(t("localOnly")) + "</p>" +
      row(t("dayStreak"), String(prog.dayStreak || 0)) +
      row(t("bestStreak"), String(prog.streakBest || 0)) +
      row(t("heard"), heardN + " / " + SOUNDS.length) +
      bar(heardN / SOUNDS.length) +
      row(t("casesDone"), caseN + " / " + CASES.length) +
      bar(caseN / CASES.length) +
      row(t("quizAcc"), prog.quiz.answered ? (acc + "% (" + prog.quiz.correct + "/" + prog.quiz.answered + ")") : "—") +
      row(t("dueLabel"), String(due)) +
      "<div class='btnrow'><button type='button' class='ab warn' id='btnReset'>" + esc(t("reset")) + "</button></div>";
    const btn = $("btnReset");
    if (btn) btn.onclick = function () {
      if (!confirm(t("resetAsk"))) return;
      prog = freshProg();
      touchDay();
      saveProg();
      renderProgress();
      updateDueLine();
    };
  }
  function row(k, v) { return "<div class='prog-row'><b>" + esc(k) + "</b> · " + esc(v) + "</div>"; }
  function bar(f) { return "<div class='bar'><span style='width:" + Math.round(Math.max(0, Math.min(1, f)) * 100) + "%'></span></div>"; }

  function renderCredits() {
    if (state.mode !== "credits") return;
    if (!window.AUSC_CLIPS) {
      loadClips().then(function () { if (state.mode === "credits") renderCredits(); }).catch(function () {});
    }
    const rows = Object.keys(clips()).map(function (id) {
      const c = clips()[id];
      return "<tr><td>" + esc(c.label) + "</td><td>" + esc(c.file) + "</td><td>" + esc(c.loc) + "</td></tr>";
    }).join("");
    $("credBody").innerHTML =
      "<h2>" + esc(t("creditsH")) + "</h2>" +
      "<p><b>SIMULATED</b> heart and lung sounds are synthesized in this browser with the Web Audio API (oscillators, filtered noise, envelopes). They are teaching sketches, not recordings of patients, and they are not for diagnosis.</p>" +
      "<h3>Illustrations</h3><p>The anterior chest, the posterior chest, and the Lub Dub chest-piece are original AI-generated illustrations made for this simulator. They are not a real patient and not a photograph of a person. No third-party licence. The engraved mark is the Lub Dub / Lub Dup brand (lubdupksa.com).</p>" +
      "<h3>Manikin recordings reused</h3>" +
      "<p>Yasaman Torabi, Shahram Shirani, and James P. Reilly. HLS-CMDS: Heart and Lung Sounds Dataset Recorded from a Clinical Manikin using a Digital Stethoscope. A 3M Littmann CORE on a CAE Juno manikin. Licence: Creative Commons Attribution 4.0 International (CC BY 4.0). Commercial use is allowed. Attribution is required. No endorsement is implied.</p>" +
      "<p class='url'>https://zenodo.org/records/15376628</p>" +
      "<p class='url'>https://doi.org/10.1109/IEEEDATA.2025.3566012</p>" +
      "<p>Changes made here: each clip cut from 15 s to 6 s (starting at 1 s), converted to mono MP3 at 22,050 Hz and 40 kbps, and peak-normalized by at most +18 dB so quiet takes remain audible.</p>" +
      "<table><thead><tr><th>Label</th><th>File</th><th>Recorded at</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      "<h3>Not included, and why</h3>" +
      "<ul>" +
      "<li>PhysioNet CirCor DigiScope and the 2016 challenge are under the Open Data Commons Attribution licence. That licence allows commercial use of the database, but it does not license copyright in the individual recordings (section 2.4). They were not embedded.</li>" +
      "<li>The 2022 challenge bundle carries a CC BY 4.0 file, but the audio is the same paediatric CirCor recordings and the content-rights chain is not clear enough to ship. Not embedded.</li>" +
      "<li>ICBHI 2017 is released for research, with no stated commercial licence. Not used.</li>" +
      "<li>Wikimedia clips by James Heilman, MD (wheeze, crackles, a carotid bruit) are CC BY-SA 3.0 or GFDL. Commercial use is allowed, but share-alike applies to adaptations, and the bruit file is not a heart murmur. Clearer CC BY manikin clips cover the overlapping sounds, so these were left out.</li>" +
      "<li>University of Michigan heart-sound library: no open licence for redistribution.</li>" +
      "<li>A Kaggle copy of HLS-CMDS marked CC0 was not used. The authors’ own record is CC BY 4.0, and that is the licence followed here.</li>" +
      "</ul>" +
      "<h3>Lub Dub</h3>" +
      "<p>This page is meant to sit beside a Lub Dub digital stethoscope and ordinary headphones. Pair the stethoscope in the phone’s Bluetooth settings, then use Choose output where the browser allows it. Open one of your own clips in Compare. The file never leaves the device. Store: https://lubdupksa.com</p>" +
      "<h3>Teaching kinship</h3>" +
      "<p>The bedside layout — disclaimer, Learn, drills, quiz, fictional cases, progress on the device — follows the same teaching shape as the POCUS simulator used in this programme. The code and the sounds here are separate.</p>" +
      "<p class='url'>https://zeyad-halawani.github.io/pocus-simulator/</p>" +
      "<h3>Not in this version</h3>" +
      "<p>Fixed splitting, tricuspid regurgitation, pulmonary stenosis, hypertrophic cardiomyopathy, patent ductus, and a cough that clears coarse crackles. A cardiologist has not signed off the timbre. Teaching notes stay in English.</p>";
  }

  function fitCanvas(canvas) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = canvas.clientWidth || 320;
    const cssH = canvas.clientHeight || 140;
    const w = Math.floor(cssW * dpr), h = Math.floor(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const g = canvas.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g: g, w: cssW, h: cssH };
  }
  function drawWave(canvas, plan, phase, showHead) {
    if (!canvas || !plan) return;
    const box = fitCanvas(canvas);
    const g = box.g, w = box.w, h = box.h;
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(140,220,200,.25)"; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    const dur = plan.cycle * 2;
    g.strokeStyle = "#8cdcc8"; g.lineWidth = 2; g.beginPath();
    for (let x = 0; x <= w; x++) {
      const a = ampAt(plan, (x / w) * dur);
      const y = h / 2 - a * (h * 0.36);
      if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
    g.fillStyle = "#f4c977"; g.font = "12px sans-serif"; g.lineWidth = 1;
    plan.events.forEach(function (ev) {
      if (!ev.mark) return;
      for (let k = 0; k < 2; k++) {
        const x = ((ev.t + k * plan.cycle) / dur) * w;
        g.strokeStyle = "rgba(244,201,119,.85)";
        g.beginPath(); g.moveTo(x, 18); g.lineTo(x, h - 6); g.stroke();
        g.fillText(ev.mark, x + 3, 14);
      }
    });
    if (showHead) {
      const x = ((phase % plan.cycle) / dur) * w;
      g.strokeStyle = "#ff8e7e"; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
  }
  function drawBuffer(canvas, buf, phase) {
    if (!canvas || !buf) return;
    const box = fitCanvas(canvas);
    const g = box.g, w = box.w, h = box.h;
    const data = buf.getChannelData(0);
    g.clearRect(0, 0, w, h); g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#8cdcc8"; g.beginPath();
    const step = Math.max(1, Math.floor(data.length / w));
    for (let x = 0; x < w; x++) {
      let peak = 0;
      const i0 = Math.min(data.length - 1, Math.floor((x / w) * data.length));
      for (let i = i0; i < i0 + step && i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
      g.moveTo(x, h / 2 - peak * h * 0.45);
      g.lineTo(x, h / 2 + peak * h * 0.45);
    }
    g.stroke();
    if (phase != null && isFinite(phase)) {
      const x = (phase % 1) * w;
      g.strokeStyle = "#ff8e7e"; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
  }
  function updatePhase(plan, phase, head) {
    const bar = $("phasebar"), fill = $("phasefill"), lab = $("phaselabel");
    if (!plan) return;
    const p = engine.p || collect();
    let name, cls, frac;
    if (p.man === "hold" && p.channel === "lung") { name = t("heldLung"); cls = ""; frac = 0; }
    else if (p.man === "hold" && p.channel === "heart") { name = t("heldHeart"); cls = phase < plan.sys ? "" : "dia"; frac = head ? phase / plan.cycle : 0; }
    else if (plan.kind === "lung") { name = phase < plan.insp ? t("insp") : t("exp"); cls = phase < plan.insp ? "" : "exp"; frac = head ? phase / plan.cycle : 0; }
    else { name = phase < plan.sys ? t("systole") : t("diastole"); cls = phase < plan.sys ? "" : "dia"; frac = head ? phase / plan.cycle : 0; }
    bar.className = "phasebar " + cls;
    fill.style.width = Math.max(0, Math.min(1, frac)) * 100 + "%";
    lab.textContent = name;
  }
  function breathe() {
    const img = $("patientImg");
    if (!img) return;
    const period = 60 / Math.max(8, state.rr);
    const now = engine.ctx ? engine.ctx.currentTime : performance.now() / 1000;
    const ph = (now % period) / period;
    const rise = ph < 0.45 ? Math.sin((ph / 0.45) * Math.PI) : Math.sin(((1 - ph) / 0.55) * Math.PI) * 0.3;
    img.style.transform = "scaleY(" + (1 + 0.016 * rise).toFixed(4) + ")";
  }
  function loop(ts) {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    if (ts && loop.last && ts - loop.last < 32) return;
    loop.last = ts || 0;
    syncSoundLamp();
    breathe();
    if (!$("player").hidden) {
      const p = engine.p || collect();
      let plan = cyclePlan(p);
      let phase = 0, head = false;
      if (engine.realOn && engine.realBuf && engine.ctx) {
        const dur = engine.realBuf.duration || 1;
        const ph = ((engine.ctx.currentTime - engine.realStart) % dur) / dur;
        drawBuffer($("wave"), engine.realBuf, ph);
        phase = ph * (plan.cycle || 1);
      } else {
        if (engine.playing && engine.ctx && engine.cycles.length) {
          const now = engine.ctx.currentTime;
          const cyc = engine.cycles.filter(function (c) { return now >= c.t0 && now < c.t0 + c.cycle; })[0];
          if (cyc) { plan = cyc.plan; phase = now - cyc.t0; head = true; }
        }
        drawWave($("wave"), plan, phase, head);
      }
      updatePhase(plan, phase, head || engine.realOn);
    }
    if (state.mode === "compare") {
      drawWave($("cmpCvA"), cyclePlan(paramsFor(state.cmpA)), 0, false);
      drawWave($("cmpCvB"), cyclePlan(paramsFor(state.cmpB)), 0, false);
      if (state.userBuf) {
        let ph = null;
        if (engine.ctx && state.userStart && state.playing) ph = (engine.ctx.currentTime - state.userStart) / state.userBuf.duration;
        drawBuffer($("userCv"), state.userBuf, ph);
      }
    }
  }

  function setMode(m) {
    stopDrill();
    stopAlt();
    if (m !== "examine" && m !== "learn" && m !== "case") { engine.stop(); syncPlay(); }
    state.mode = m;
    document.querySelectorAll(".tab").forEach(function (b) {
      b.classList.toggle("on", b.dataset.mode === m);
      b.setAttribute("aria-selected", b.dataset.mode === m ? "true" : "false");
    });
    const playerOn = m === "examine" || m === "learn" || m === "case";
    $("player").hidden = !playerOn;
    $("freeBox").hidden = m !== "examine";
    $("learnBox").hidden = m !== "learn";
    $("caseBox").hidden = m !== "case";
    $("viewQuiz").hidden = m !== "quiz";
    $("viewDrill").hidden = m !== "drill";
    $("viewCompare").hidden = m !== "compare";
    $("viewProgress").hidden = m !== "progress";
    $("viewCredits").hidden = m !== "credits";
    if (m === "learn") renderLearn();
    if (m === "case") renderCase();
    if (m === "quiz" && !state.quiz) startQuiz();
    else if (m === "quiz") renderQuiz();
    if (m === "drill") updateDueLine();
    if (m === "progress") renderProgress();
    if (m === "credits") renderCredits();
    if (m === "compare") drawWave($("cmpCvA"), cyclePlan(paramsFor(state.cmpA)), 0, false);
    if (playerOn) pushAudio();
  }
  function unlock() { engine.arm(); }
  function playTest() {
    engine.arm();
    if (!engine.ctx) return;
    if (engine.soundBus) {
      const now = engine.ctx.currentTime;
      engine.soundBus.gain.cancelScheduledValues(now);
      engine.soundBus.gain.setValueAtTime(1, now);
    }
    engine.setTouch(1);
    const t0 = engine.ctx.currentTime + 0.03;
    for (let i = 0; i < 4; i++) playThump(engine.ctx, engine.soundBus, t0 + i * 0.26, { dur: 0.16, amp: 1.2, freq: 90, mark: "S1" });
  }
  function syncSoundLamp() {
    const lamp = $("soundLamp");
    if (!lamp) return;
    const running = !!(engine.ctx && engine.ctx.state === "running" && engine.el && !engine.el.paused);
    lamp.classList.toggle("on", running);
    lamp.textContent = running ? t("soundOn") : t("soundOff");
    if (!engine.analyser) return;
    const buf = new Uint8Array(engine.analyser.fftSize);
    engine.analyser.getByteTimeDomainData(buf);
    let peak = 0;
    for (let i = 0; i < buf.length; i += 8) peak = Math.max(peak, Math.abs(buf[i] - 128) / 128);
    syncSoundLamp.hold = Math.max(peak, (syncSoundLamp.hold || 0) * 0.92);
    const bar = $("meterBar");
    if (bar) bar.style.width = Math.min(100, Math.round(syncSoundLamp.hold * 140)) + "%";
  }
  let rateTimer = 0;
  function pushAudio() {
    engine.p = collect();
    if (state.playing) engine.setParams(engine.p);
    syncSource();
    updateNow();
    if (state.mode === "learn") renderLearn();
  }

  function bind() {
    document.querySelectorAll(".tab").forEach(function (b) {
      b.onclick = function () { setMode(b.dataset.mode); };
    });
    $("btnLang").onclick = function () { setLang(state.lang === "ar" ? "en" : "ar"); };
    $("splashLang").onclick = function () { setLang(state.lang === "ar" ? "en" : "ar"); };
    $("splashGo").onclick = function () {
      $("splash").hidden = true;
      engine.arm();
      playTest();
      maybeTour();
    };
    $("btnPlay").onclick = function () {
      engine.arm();
      if (!siteById(state.site)) { toast(t("noSite")); playTest(); return; }
      if (state.playing) engine.stop(); else engine.start();
      syncPlay();
    };
    $("btnTest").onclick = function () { playTest(); state.heardTest = true; syncSoundLamp(); };
    $("tourNext").onclick = function () {
      const pack = TOUR[state.lang] || TOUR.en;
      if (state.tourI >= pack.length - 1) endTour();
      else { state.tourI += 1; renderTour(); }
    };
    $("tourSkip").onclick = endTour;
    $("keysClose").onclick = function () { $("keysModal").hidden = true; };
    document.addEventListener("keydown", function (e) {
      if (e.target && e.target.closest && e.target.closest("input, textarea, select")) return;
      if (e.key === "Escape") { endTour(); $("keysModal").hidden = true; }
      if (e.key === "?" ) { openKeys(); return; }
      if ($("tour") && !$("tour").hidden) return;
      if (e.key === " ") { e.preventDefault(); $("btnPlay").click(); }
      if (e.key === "t" || e.key === "T") $("btnTest").click();
      if (e.key === "l" || e.key === "L") $("btnLabels").click();
      if (e.key === "f" || e.key === "F") { state.view = "front"; buildBody(); }
      if (e.key === "b" || e.key === "B") { state.view = "back"; buildBody(); }
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        state.vol = Math.max(0, Math.min(1, state.vol + (e.key === "ArrowUp" ? 0.05 : -0.05)));
        pushAudio();
      }
    });
    $("viewSeg").onclick = function (e) {
      const b = e.target.closest("[data-view]"); if (!b) return;
      state.view = b.dataset.view; buildBody(); updateNow();
    };
    if ($("latSeg")) $("latSeg").onclick = function (e) {
      const b = e.target.closest("[data-latside]"); if (!b) return;
      state.latSide = b.dataset.latside; buildBody(); updateNow();
    };
    $("btnLabels").onclick = function () { state.labels = !state.labels; buildBody(); syncSource(); };
    if ($("noteLang")) $("noteLang").onclick = function (e) {
      const b = e.target.closest("[data-notes]"); if (!b) return;
      state.noteLang = b.dataset.notes;
      state.notePinned = true;
      renderLearn();
    };
    if ($("btnPrint")) $("btnPrint").onclick = function () {
      document.body.classList.add("printing");
      renderLearn();
      window.print();
      setTimeout(function () { document.body.classList.remove("printing"); }, 400);
    };
    $("pieceSeg").onclick = function (e) {
      const b = e.target.closest("[data-piece]"); if (!b) return;
      setPiece(b.dataset.piece);
      buildBody();
    };
    $("stethSeg").onclick = function (e) {
      const b = e.target.closest("[data-steth]"); if (!b) return;
      state.steth = b.dataset.steth;
      syncSource();
      pushAudio();
    };
    $("presetSeg").onclick = function (e) {
      const b = e.target.closest("[data-preset]"); if (!b) return;
      state.preset = b.dataset.preset;
      if ((state.preset === "bell" || state.preset === "diaphragm") && state.piece !== state.preset) {
        state.piece = state.preset;
        stemClick();
        buildBody();
      }
      syncSource();
      pushAudio();
    };
    function setAmpUi(v) {
      state.amp = Math.max(1, Math.min(24, Math.round(v)));
      syncSource();
      engine.p = collect();
      if (engine.setAmp) engine.setAmp();
    }
    $("amp").oninput = function () { setAmpUi(+$("amp").value); };
    $("ampDown").onclick = function () { setAmpUi(state.amp - 1); };
    $("ampUp").onclick = function () { setAmpUi(state.amp + 1); };
    $("srcSeg").onclick = function (e) {
      const b = e.target.closest("[data-src]"); if (!b) return;
      if (b.dataset.src === "real") {
        loadClips().then(function () {
          if (!realKey(activeSoundId())) { toast(t("needClip")); return; }
          state.source = "real";
          pushAudio();
        }).catch(function () { toast(t("clipBad")); });
        return;
      }
      state.source = "sim";
      pushAudio();
    };
    $("btnSlow").onclick = function () { state.slow = !state.slow; pushAudio(); };
    $("mans").onclick = function (e) {
      const b = e.target.closest("[data-man]"); if (!b) return;
      state.man = b.dataset.man; pushAudio();
    };
    $("heartSel").onchange = function () { state.heart = $("heartSel").value; state.source = "sim"; pushAudio(); };
    $("lungSel").onchange = function () { state.lung = $("lungSel").value; state.source = "sim"; pushAudio(); };
    function onRate() {
      state.hr = +$("hr").value; state.rr = +$("rr").value; state.vol = +$("vol").value / 100;
      $("hrOut").textContent = String(state.hr); $("rrOut").textContent = String(state.rr); $("volOut").textContent = String(Math.round(state.vol * 100));
      engine.p = collect();
      if (engine.master && engine.ctx) engine.master.gain.setTargetAtTime(Math.max(0.0001, state.vol), engine.ctx.currentTime, 0.03);
      clearTimeout(rateTimer);
      rateTimer = setTimeout(function () { if (state.playing) engine.setParams(collect()); }, 140);
    }
    $("hr").oninput = onRate; $("rr").oninput = onRate; $("vol").oninput = onRate;
    $("library").onclick = function (e) {
      const b = e.target.closest("[data-sound]"); if (!b) return;
      unlock(); cueSound(b.dataset.sound, true);
    };
    $("caseBox").onclick = function (e) {
      const c = e.target.closest("[data-case]"); if (c) { openCase(c.dataset.case); return; }
      if (e.target.closest("[data-act='caselist']")) { state.caseId = null; state.caseFb = null; renderCase(); return; }
      const dx = e.target.closest("[data-dx]"); if (dx) answerCase(dx.dataset.dx);
      const plan = e.target.closest("[data-plan]"); if (plan) answerPlan(plan.dataset.plan);
    };
    $("artOn").onchange = function () { state.artefacts = $("artOn").checked; pushAudio(); };
    $("clothes").onchange = function () { state.clothes = $("clothes").checked; pushAudio(); };
    $("clinic").onchange = function () { state.clinic = $("clinic").checked; pushAudio(); };
    $("talking").onchange = function () { state.talking = $("talking").checked; pushAudio(); };
    $("cry").onchange = function () { state.cry = $("cry").checked; pushAudio(); };
    if ($("contactRub")) $("contactRub").onchange = function () {
      state.contactRub = $("contactRub").checked;
      if (!state.contactRub && engine.setRub) engine.setRub(0);
    };
    if ($("digi")) $("digi").onchange = function () { state.digi = $("digi").value; pushAudio(); };
    $("press").oninput = function () {
      state.pressure = +$("press").value;
      $("pressOut").textContent = String(state.pressure);
      pushAudio();
    };
    $("btnCough").onclick = function () {
      state.coughedAt = Date.now();
      if (state.artefacts && engine.ctx) engine.knock();
      pushAudio();
      setTimeout(function () { if (state.playing) pushAudio(); }, 6200);
    };
    const stage = $("bodywrap");
    stage.addEventListener("pointerdown", function (e) {
      engine.arm();
      const p = imgPoint(e);
      const a = pieceAnchor();
      const onPiece = Math.hypot(p.x - a.x, p.y - a.y) < 16;
      const hit = e.target.closest && e.target.closest("[data-site]");
      if (onPiece || hit || nearest(p.x, p.y, 8)) {
        drag = { id: e.pointerId, moved: 0, x0: p.x, y0: p.y };
        state.dragging = true;
        const piece = $("pieceWrap");
        if (piece) piece.classList.add("dragging");
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        if (hit) setSite(hit.dataset.site, true);
      }
    });
    let pendingMove = null;
    stage.addEventListener("pointermove", function (e) {
      if (!drag || drag.id !== e.pointerId) return;
      pendingMove = { x: e.clientX, y: e.clientY };
      if (drag.raf) return;
      drag.raf = requestAnimationFrame(function () {
        if (drag) drag.raf = 0;
        const ev = pendingMove;
        if (!ev || !drag) return;
        const p = imgPoint({ clientX: ev.x, clientY: ev.y });
        const x = Math.max(4, Math.min(96, p.x));
        const y = Math.max(4, Math.min(96, p.y));
        const travel = Math.hypot(x - drag.x0, y - drag.y0);
        drag.moved = travel;
        if (travel < 1.8) return;
        const piece = $("pieceWrap");
        if (piece) { piece.style.left = x + "%"; piece.style.top = y + "%"; }
        const near = nearest(x, y, 100);
        const dist = near ? Math.hypot(near.x - x, near.y - y) : 99;
        const contact = Math.max(0, Math.min(1, 1 - dist / 12));
        engine.setTouch(contact);
        if (near && contact > 0.42 && near.id !== state.site) setSite(near.id, true);
        const prev = drag.pos;
        drag.pos = { x: x, y: y };
        const vel = prev ? Math.min(1, Math.hypot(x - prev.x, y - prev.y) / 3.5) : 0;
        if (engine.setRub) engine.setRub(vel);
      });
    });
    stage.addEventListener("pointerup", function (e) {
      engine.arm();
      if (engine.setRub) engine.setRub(0);
      if (!drag || drag.id !== e.pointerId) { drag = null; state.dragging = false; return; }
      if (drag.raf) cancelAnimationFrame(drag.raf);
      const moved = drag.moved || 0;
      drag = null;
      state.dragging = false;
      const piece = $("pieceWrap");
      if (piece) piece.classList.remove("dragging");
      const nowTap = Date.now();
      if (moved < 6 && nowTap - (flipPiece.last || 0) < 450) {
        flipPiece.last = 0;
        flipPiece();
      } else if (moved < 6) flipPiece.last = nowTap;
      const p = imgPoint(e);
      const hit = nearest(p.x, p.y, 10);
      if (hit) { setSite(hit.id, true); engine.setTouch(1); }
      else setSite(null, true);
    });
    $("qPlay").onclick = function () { playQuizSound(); };
    $("qNext").onclick = function () {
      if (!state.quiz) return;
      if (!state.quiz.done) {
        state.quiz.i += 1; state.quiz.locked = false; state.quiz.choice = null;
        if (state.quiz.i >= state.quiz.items.length) {
          $("qText").textContent = t("score") + " " + state.quiz.correct + " / " + state.quiz.items.length;
          $("qOpts").innerHTML = ""; $("qFb").hidden = true; $("qNext").hidden = true;
          $("qCount").textContent = "";
          prog.quiz.correct += state.quiz.correct;
          prog.quiz.answered += state.quiz.items.length;
          saveProg();
          state.quiz.done = true;
          engine.stop(); syncPlay();
          return;
        }
      }
      renderQuiz();
      if (state.playing) playQuizSound();
    };
    $("qRestart").onclick = function () { engine.stop(); syncPlay(); startQuiz(); };
    $("qOpts").onclick = function (e) {
      const b = e.target.closest("[data-choice]");
      if (!b || !state.quiz || state.quiz.locked || state.quiz.done) return;
      const item = state.quiz.items[state.quiz.i];
      state.quiz.choice = b.dataset.choice;
      state.quiz.locked = true;
      const ex = explain(item, state.quiz.choice);
      if (ex.ok) state.quiz.correct += 1;
      renderQuiz();
    };
    $("dStart").onclick = function () { startDrill(false); };
    $("dReview").onclick = function () { startDrill(true); };
    $("dOpts").onclick = function (e) {
      const b = e.target.closest("[data-dchoice]"); if (!b) return;
      answerDrill(b.dataset.dchoice);
    };
    $("cmpA").onchange = function () { state.cmpA = $("cmpA").value; };
    $("cmpB").onchange = function () { state.cmpB = $("cmpB").value; };
    $("cmpPlayA").onclick = function () { stopAlt(); playNamed(state.cmpA); };
    $("cmpPlayB").onclick = function () { stopAlt(); playNamed(state.cmpB); };
    $("cmpAlt").onclick = function () {
      unlock(); stopAlt();
      let which = "A";
      playNamed(state.cmpA);
      state.alt = setInterval(function () {
        which = which === "A" ? "B" : "A";
        playNamed(which === "A" ? state.cmpA : state.cmpB);
      }, 3200);
    };
    $("userFile").onchange = function () {
      const file = $("userFile").files && $("userFile").files[0];
      if (!file) return;
      unlock();
      file.arrayBuffer().then(function (raw) {
        return engine.ctx.decodeAudioData(raw.slice(0));
      }).then(function (buf) {
        state.userBuf = buf;
        drawBuffer($("userCv"), buf, null);
        toast(t("clipReady"));
      }).catch(function () { toast(t("clipBad")); });
    };
    $("userPlay").onclick = function () {
      if (!state.userBuf) { toast(t("clipBad")); return; }
      unlock();
      engine.stop();
      const src = engine.ctx.createBufferSource();
      src.buffer = state.userBuf;
      src.connect(engine.soundBus);
      const when = engine.ctx.currentTime + 0.05;
      src.start(when);
      engine.nodes.push(src);
      state.userStart = when;
      state.playing = true;
      syncPlay();
      src.onended = function () { state.playing = false; syncPlay(); };
    };
    $("btnPickOut").onclick = function () {
      unlock();
      const md = navigator.mediaDevices;
      if (md && md.selectAudioOutput) {
        md.selectAudioOutput().then(function (dev) {
          return engine.setSink(dev.deviceId).then(function () { toast(dev.label || t("output")); });
        }).catch(function (err) {
          if (err && err.name === "NotAllowedError") return;
          loadOutputs().then(function () { toast(t("sinkFail")); });
        });
        return;
      }
      loadOutputs();
    };
    $("sink").onchange = function () {
      unlock();
      engine.setSink($("sink").value).catch(function () { toast(t("sinkFail")); });
    };
    $("hpMode").onchange = function () { state.headphones = $("hpMode").checked; pushAudio(); };
  }
  function loadOutputs() {
    const md = navigator.mediaDevices;
    const sel = $("sink");
    function note(ok) { $("sinkNote").textContent = ok ? t("sinkOk") : t("sinkNo"); }
    const can = (engine.ctx && engine.ctx.setSinkId) || (window.HTMLMediaElement && HTMLMediaElement.prototype.setSinkId) || (md && md.selectAudioOutput);
    note(!!can);
    if (!md || !md.enumerateDevices) return Promise.resolve();
    return md.enumerateDevices().then(function (list) {
      const cur = sel.value;
      sel.innerHTML = "";
      const d = document.createElement("option");
      d.value = ""; d.textContent = t("defaultOut"); sel.appendChild(d);
      list.filter(function (x) { return x.kind === "audiooutput"; }).forEach(function (dev, i) {
        const o = document.createElement("option");
        o.value = dev.deviceId;
        o.textContent = dev.label || (t("output") + " " + (i + 1));
        sel.appendChild(o);
      });
      sel.value = cur;
    }).catch(function () {});
  }

  function energy(data, rate, t0, t1) {
    const a = Math.max(0, Math.floor(t0 * rate));
    const b = Math.min(data.length, Math.floor(t1 * rate));
    let s = 0, n = 0, peak = 0;
    for (let i = a; i < b; i++) { const v = data[i]; s += v * v; n++; if (Math.abs(v) > peak) peak = Math.abs(v); }
    const rms = n ? Math.sqrt(s / n) : 0;
    return { rms: rms, peak: peak, pow: rms * rms * Math.max(0, t1 - t0) };
  }
  function P(sound, siteId, extra) {
    const s = soundById(sound);
    const site = siteById(siteId);
    return Object.assign({ channel: s.kind === "lung" ? "lung" : "heart", sound: sound, site: site, hr: 75, rr: 16, slow: false, man: "rest", bell: false, vol: 1, source: "sim" }, extra || {});
  }
  function renderOffline(p) {
    const plan0 = cyclePlan(p);
    const rate = 8000;
    const seconds = plan0.cycle * 2 + 0.12;
    const ctx = new OfflineAudioContext(1, Math.ceil(seconds * rate), rate);
    const noise = makeNoise(ctx);
    const bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(ctx.destination);
    schedule(ctx, bus, noise, 0.05, plan0, []);
    schedule(ctx, bus, noise, 0.05 + plan0.cycle, cyclePlan(p), []);
    return ctx.startRendering().then(function (buf) {
      return { data: buf.getChannelData(0), rate: rate, plan: plan0, base: 0.05 };
    });
  }
  function runSelfTest() {
    const lines = [];
    function ok(name, cond) { lines.push((cond ? "PASS " : "FAIL ") + name); }
    const bell = cyclePlan(P("ms", "mitral", { bell: true }));
    const dia = cyclePlan(P("ms", "mitral", { bell: false }));
    const amp = function (plan) {
      let m = 0; plan.events.forEach(function (e) { if (e.kind === "noise") m = Math.max(m, e.amp); }); return m;
    };
    ok("ms bell louder than diaphragm", amp(bell) > amp(dia) * 1.5);
    const mvpR = cyclePlan(P("mvp", "mitral"));
    const mvpV = cyclePlan(P("mvp", "mitral", { man: "valsalva" }));
    const clickT = function (plan) { const c = plan.events.filter(function (e) { return e.mark === "C"; })[0]; return c ? c.t : 9; };
    ok("valsalva moves MVP click earlier", clickT(mvpV) < clickT(mvpR) - 0.02);
    const splitIn = cyclePlan(P("normal", "pulmonic", { man: "inspire" }));
    const splitOut = cyclePlan(P("normal", "aortic", { man: "expire" }));
    ok("inspiration splits S2 at pulmonic", splitIn.events.some(function (e) { return e.mark === "P2"; }));
    ok("expiration at aortic has no P2", !splitOut.events.some(function (e) { return e.mark === "P2"; }));
    const fixedExp = cyclePlan(P("fixed", "pulmonic", { man: "expire" }));
    ok("fixed split stays on expiration", fixedExp.events.some(function (e) { return e.mark === "P2"; }));
    const hRest = heartGains("hcm", siteById("erb"), "rest", false).mur;
    const hVal = heartGains("hcm", siteById("erb"), "valsalva", false).mur;
    ok("HCM louder with Valsalva", hVal > hRest * 1.4);
    const hGrip = heartGains("hcm", siteById("erb"), "handgrip", false).mur;
    ok("HCM softer with handgrip", hGrip < hRest * 0.6);
    const asR = heartGains("as", siteById("aortic"), "rest", false).mur;
    ok("AS softer with handgrip", heartGains("as", siteById("aortic"), "handgrip", false).mur < asR);
    const mrR = heartGains("mr", siteById("mitral"), "rest", false).mur;
    ok("MR louder with handgrip", heartGains("mr", siteById("mitral"), "handgrip", false).mur > mrR);
    const trR = heartGains("tr", siteById("tricuspid"), "rest", false).mur;
    ok("TR louder on inspiration (Carvallo)", heartGains("tr", siteById("tricuspid"), "inspire", false).mur > trR);
    state.coughedAt = Date.now();
    const coughOn = lungAmp("coarse", siteById("ant_rl"), "rest", false);
    state.coughedAt = 0;
    const coughOff = lungAmp("coarse", siteById("ant_rl"), "rest", false);
    ok("cough quiets coarse crackles", coughOn < coughOff * 0.45);
    const asA = heartGains("as", siteById("aortic"), "rest", false).mur;
    const asC = heartGains("as", siteById("carotidR"), "rest", false).mur;
    const asX = heartGains("as", siteById("axilla"), "rest", false).mur;
    ok("AS loudest at the aortic area", asA >= asC && asA > heartGains("as", siteById("mitral"), "rest", false).mur);
    ok("AS radiates to the right carotid", asC > asX * 4);
    const mrM = heartGains("mr", siteById("mitral"), "rest", false).mur;
    const mrX = heartGains("mr", siteById("axilla"), "rest", false).mur;
    ok("MR loudest at the apex and radiates to the axilla", mrM >= mrX && mrX > heartGains("mr", siteById("aortic"), "rest", false).mur * 2);
    const wheeze = cyclePlan(P("wheeze", "ant_rm"));
    ok("wheeze events sit in expiration", wheeze.events.every(function (e) { return e.t >= wheeze.insp - 0.02; }));
    const stridor = cyclePlan(P("stridor", "trachea"));
    ok("stridor events sit in inspiration", stridor.events.every(function (e) { return e.t + e.dur <= stridor.insp + 0.05; }));
    const bv = cyclePlan(P("bronchovesicular", "ant_ru"));
    const bvIn = bv.events.filter(function (e) { return e.t < bv.insp; })[0];
    const bvEx = bv.events.filter(function (e) { return e.t >= bv.insp; })[0];
    ok("bronchovesicular inspiration and expiration are both present", !!(bvIn && bvEx && bvEx.amp > bvIn.amp * 0.7));
    const jobs = [
      ["as", "aortic", {}], ["ar", "erb", {}], ["mr", "mitral", {}], ["ms", "mitral", { bell: true }],
      ["normal", "mitral", {}], ["s3", "mitral", { bell: true }],
      ["vesicular", "ant_rl", {}], ["wheeze", "ant_rm", {}], ["stridor", "trachea", {}],
      ["fine", "post_rl", {}], ["absent", "ant_ll", {}], ["bronchial", "trachea", {}]
    ];
    const rendered = {};
    let chain = Promise.resolve();
    jobs.forEach(function (job) {
      chain = chain.then(function () { return renderOffline(P(job[0], job[1], job[2])); }).then(function (r) { rendered[job[0]] = r; });
    });
    chain.then(function () {
      function win(id, t0, t1) { const r = rendered[id]; return energy(r.data, r.rate, r.base + t0, r.base + t1); }
      const as = rendered.as, ar = rendered.ar, mr = rendered.mr, ms = rendered.ms, n = rendered.normal, s3 = rendered.s3;
      ok("AS systole louder than diastole", win("as", 0.02, as.plan.sys).pow > win("as", as.plan.sys + 0.05, as.plan.cycle - 0.03).pow * 1.3);
      ok("AR diastole louder than systole", win("ar", ar.plan.sys + 0.04, ar.plan.cycle - 0.04).pow > win("ar", 0.02, ar.plan.sys * 0.7).pow);
      ok("MR systole louder than diastole", win("mr", 0.04, mr.plan.sys).pow > win("mr", mr.plan.sys + 0.06, mr.plan.cycle - 0.04).pow * 1.2);
      ok("MS diastole louder than systole", win("ms", ms.plan.sys + 0.08, ms.plan.cycle * 0.75).pow > win("ms", 0.08, ms.plan.sys * 0.85).pow);
      const nMid = win("normal", 0.1, n.plan.sys - 0.03);
      const nS1 = win("normal", 0.0, 0.07);
      ok("normal mid-systole quieter than S1", nS1.rms > nMid.rms * 1.5);
      const s3w = win("s3", s3.plan.sys + 0.1, s3.plan.sys + 0.24);
      const nw = win("normal", n.plan.sys + 0.1, n.plan.sys + 0.24);
      ok("S3 adds early-diastolic energy", s3w.rms > nw.rms * 1.4);
      const ves = rendered.vesicular, wh = rendered.wheeze, st = rendered.stridor, fn = rendered.fine, ab = rendered.absent, br = rendered.bronchial;
      ok("vesicular inspiration louder than expiration", win("vesicular", 0.05, ves.plan.insp * 0.8).rms > win("vesicular", ves.plan.insp + 0.08, ves.plan.cycle - 0.04).rms);
      ok("wheeze expiration louder than inspiration", win("wheeze", wh.plan.insp + 0.05, wh.plan.cycle - 0.04).rms > win("wheeze", 0.05, wh.plan.insp * 0.8).rms);
      ok("stridor inspiration louder than expiration", win("stridor", 0.05, st.plan.insp * 0.85).rms > win("stridor", st.plan.insp + 0.05, st.plan.cycle - 0.04).rms * 1.4);
      const cFine = win("fine", fn.plan.insp * 0.5, fn.plan.insp);
      const cVes = win("vesicular", ves.plan.insp * 0.5, ves.plan.insp);
      ok("fine crackles more impulsive than vesicular", cVes.rms === 0 || (cFine.peak / Math.max(1e-6, cFine.rms)) > (cVes.peak / Math.max(1e-6, cVes.rms)) * 1.15);
      ok("absent breath sounds stay quiet", win("absent", 0, ab.plan.cycle).rms < 0.01);
      const brI = win("bronchial", 0.05, br.plan.insp * 0.7).rms;
      const brE = win("bronchial", br.plan.insp + 0.12, br.plan.cycle * 0.8).rms;
      ok("bronchial phases are both present", brI > 0.01 && brE > 0.01);
      const fails = lines.filter(function (l) { return l.indexOf("FAIL") === 0; });
      lines.push(fails.length ? ("FAILED " + fails.length) : "ALL PASS");
      const pre = $("selftest");
      pre.hidden = false;
      pre.textContent = lines.join("\n");
    }).catch(function (err) {
      const pre = $("selftest");
      pre.hidden = false;
      pre.textContent = "FAIL exception " + (err && err.message ? err.message : err);
    });
  }

  const TOUR = {
    en: [
      ["Place the chest piece", "Drag the Lub Dub piece onto the skin. Sound starts on contact and fades as you slide away from a point."],
      ["Landmarks", "Labels names the points. Hide them for an exam. Front and Back change the photograph."],
      ["If it is quiet", "Sound on means the browser is playing. Test sound checks the speakers. Can't hear? covers the phone silent switch."],
      ["Learn, then decide", "Learn explains timing. Drills and Quiz keep score. Cases add the next clinical step."]
    ],
    ar: [
      ["ضع قطعة السماعة", "اسحب قطعة Lub Dub على الجلد. يبدأ الصوت عند الملامسة ويخفت حين تبتعد عن النقطة."],
      ["المعالم", "الأسماء توضح النقاط. أخفها للامتحان. أمام وخلف يبدّلان الصورة."],
      ["إذا كان الصوت خافتاً", "الصوت يعمل يعني أن المتصفح يشغّل. اختبر الصوت يفحص السماعات."],
      ["تعلّم ثم قرر", "تعلّم يشرح التوقيت. التدريب والاختبار يحسبان النتيجة. الحالات تضيف الخطوة التالية."]
    ]
  };
  function renderTour() {
    const pack = TOUR[state.lang] || TOUR.en;
    const step = pack[state.tourI] || pack[0];
    $("tourCount").textContent = (state.tourI + 1) + " / " + pack.length;
    $("tourTitle").textContent = step[0];
    $("tourBody").textContent = step[1];
    $("tourNext").textContent = state.tourI === pack.length - 1 ? (state.lang === "ar" ? "ابدأ" : "Start") : (state.lang === "ar" ? "التالي" : "Next");
  }
  function maybeTour() {
    let seen = false;
    try { seen = localStorage.getItem("lubdub-tour-v4") === "1"; } catch (e) {}
    if (seen || new URLSearchParams(location.search).get("tour") === "0") return;
    state.tourI = 0;
    renderTour();
    $("tour").hidden = false;
  }
  function endTour() {
    try { localStorage.setItem("lubdub-tour-v4", "1"); } catch (e) {}
    $("tour").hidden = true;
  }
  function openKeys() {
    const rows = state.lang === "ar"
      ? [["مسافة", "تشغيل أو إيقاف"], ["T", "اختبر الصوت"], ["L", "الأسماء"], ["F / B", "أمام أو خلف"], ["?", "هذه القائمة"]]
      : [["Space", "Play or pause"], ["T", "Test sound"], ["L", "Landmarks"], ["F / B", "Front or back"], ["?", "This list"]];
    $("keysList").innerHTML = rows.map(function (r) { return "<kbd>" + r[0] + "</kbd><span>" + r[1] + "</span>"; }).join("");
    $("keysModal").hidden = false;
  }
  function loadClips() {
    if (window.AUSC_CLIPS) return Promise.resolve();
    if (loadClips.pending) return loadClips.pending;
    loadClips.pending = new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = "clips.js?v=7.1";
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("clips")); };
      document.body.appendChild(s);
    });
    return loadClips.pending;
  }
  function boot() {
    touchDay();
    fillSelects();
    bind();
    buildBody();
    applyI18n();
    syncSource();
    updateNow();
    engine.p = collect();
    const img = $("patientImg");
    const bootDone = function () { const b = $("booting"); if (b) b.hidden = true; };
    if (img && img.decode) img.decode().then(bootDone, bootDone);
    else bootDone();
    setTimeout(bootDone, 2000);
    const qs = new URLSearchParams(location.search);
    if (qs.get("start") === "1") $("splash").hidden = true;
    if (qs.get("lang") === "ar") setLang("ar");
    const shot = qs.get("shot");
    if (shot === "torso") { setMode("examine"); state.heart = "normal"; setSite("aortic"); }
    else if (shot === "wave") { setMode("examine"); state.heart = "as"; state.view = "front"; setSite("aortic"); }
    else if (shot === "quiz") { setMode("quiz"); }
    else if (shot === "ar") { setLang("ar"); setMode("examine"); state.heart = "mr"; setSite("mitral"); }
    else if (shot === "case") { setMode("case"); openCase("chf"); }
    else if (shot === "art") {
      setMode("examine");
      state.artefacts = true; state.clothes = true; state.pressure = 90; state.piece = "bell"; state.heart = "ms";
      setSite("mitral");
      const pane = $("artPane"); if (pane) pane.open = true;
      syncSource(); updateNow();
    }
    if (qs.get("selftest") === "1") runSelfTest();
    requestAnimationFrame(loop);
  }
  window.addEventListener("pagehide", function () {
    try { if (engine.el) engine.el.pause(); } catch (e) {}
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && state.playing) engine.arm();
  });
  window.addEventListener("pageshow", function () {
    if (state.playing) engine.arm();
  });
  window.addEventListener("resize", sizePiece);
  window.addEventListener("orientationchange", function () { setTimeout(sizePiece, 80); });
  if (new URLSearchParams(location.search).get("audit") === "1") {
    window.__ausc = {
      cyclePlan: cyclePlan, schedule: schedule, makeNoise: makeNoise, heartGains: heartGains,
      lungAmp: lungAmp, siteById: siteById, soundById: soundById, SOUNDS: SOUNDS, SITES: SITES,
      renderOffline: renderOffline, energy: energy, P: P, engine: engine, state: state,
      setSite: setSite, collect: collect
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
