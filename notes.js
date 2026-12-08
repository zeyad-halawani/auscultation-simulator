/* Teaching notes, v7. English medical terms stay in parentheses. No network. */
window.AUSC_NOTES = {
  sounds: {
    normal: {
      ref: "Bates, Ch. heart; Constant, normal S1 and S2.",
      en: { flags: "A new murmur, a gallop, or a split that stays wide in expiration is not this sound.", pearl: "S1 is louder at the apex and S2 is louder at the base." },
      ar: {
        what: "صوتا القلب الطبيعيان: S1 (lub) ثم S2 (dub)، من دون لغط بينهما.",
        mechanism: "S1 إغلاق الصمام التاجي (mitral) وثلاثي الشرف (tricuspid). S2 إغلاق الأبهري (aortic) ثم الرئوي (pulmonic).",
        timing: "S1 مع بدء الانقباض (systole). S2 مع بدء الانبساط (diastole). الانبساط أطول في المعدل المعتاد.",
        site: "S1 أعلى عند القمة (apex). S2 أعلى عند القاعدة (aortic و pulmonic).",
        piece: "الغشاء (diaphragm) يكفي. الجرس (bell) لا يضيف لغطًا هنا.",
        moves: "الشهيق (inspiration) يوسّع انقسام S2 عند pulmonic. الزفير (expiration) يغلقه.",
        causes: "فحص طبيعي. ليس مرض صمام.",
        flags: "لغط جديد، أو gallop، أو انقسام يبقى واسعًا في الزفير: ليس هذا الصوت. حوّل لتخطيط صدى (echo) إن وجدت.",
        pearl: "S1 أعلى عند القمة، و S2 أعلى عند القاعدة."
      }
    },
    split: {
      ref: "Bates, splitting of S2; Constant, physiologic splitting.",
      en: { flags: "A split that does not close on expiration is fixed or paradoxical, not physiologic.", pearl: "Listen only at the pulmonic area, in and out." },
      ar: {
        what: "انقسام فيزيولوجي لـ S2: A2 ثم P2.",
        mechanism: "الشهيق يزيد عودة الدم للقلب الأيمن فيتأخر إغلاق الرئوي (pulmonic).",
        timing: "صوتان متقاربان في نهاية الانقباض. يتسع في الشهيق ويغلق في الزفير.",
        site: "المنطقة الرئوية (pulmonic)، المسافة الوربية الثانية اليسرى. أوضح من المنطقة الأبهرية.",
        piece: "الغشاء (diaphragm).",
        moves: "Inspiration يوسّعه. Expiration يغلقه. إن بقي واسعًا في الزفير فهو fixed split وليس هذا.",
        causes: "طبيعي عند الشباب. ليس عيب حاجز أذيني (ASD) إن أغلق في الزفير.",
        flags: "انقسام ثابت، أو زرقة، أو نفخة مستمرة: echo. لا تطمئن على انقسام لا يُغلق.",
        pearl: "اسمعه فقط عند pulmonic، في الشهيق ثم الزفير."
      }
    },
    fixed: {
      ref: "Bates; Constant, fixed splitting and ASD.",
      en: { flags: "Fixed splitting in an adult is a reason for echocardiography, most often an atrial septal defect.", pearl: "If it is still split when they breathe out, it is not physiologic." },
      ar: {
        what: "انقسام ثابت لـ S2 (fixed splitting)، لا يتغير مع التنفس.",
        mechanism: "الأذينان متصلان، غالبًا بعيب حاجز أذيني (ASD)، فتتساوى عودة الدم مع الشهيق والزفير.",
        timing: "A2 ثم P2 بفاصل ثابت في الشهيق والزفير.",
        site: "Pulmonic area.",
        piece: "الغشاء (diaphragm).",
        moves: "لا يضيق في Expiration. هذا ما يفرقه عن physiologic split.",
        causes: "ASD هو الأشيع. أحيانًا فشل بطين أيمن شديد.",
        flags: "حوّل لـ echo. لا تنتظر أعراضًا إن كان الانقسام ثابتًا وواضحًا.",
        pearl: "إن بقي منقسمًا وهو يزفر، فليس فيزيولوجيًا."
      }
    },
    s3: {
      ref: "Bates, gallops; Constant, third heart sound.",
      en: { flags: "In a patient over about 40, an S3 is heart failure until proven otherwise.", pearl: "Bell, apex, left lateral. It is early diastole, not a split S2." },
      ar: {
        what: "صوت ثالث (S3 gallop)، منخفض، بعد S2 بقليل.",
        mechanism: "امتلاء سريع لبطين متوسع أو فاشل في أول الانبساط.",
        timing: "مبكر في diastole، نحو 120–180 مس بعد S2. ليس انقسام S2.",
        site: "القمة (apex). أوضح في الاضطجاع الأيسر (left lateral).",
        piece: "الجرس (bell) بضغط خفيف. الغشاء يضعفه.",
        moves: "Left lateral يقوّيه. حبس النفس لا يلغيه (ليس صوت رئة).",
        causes: "عند الشاب قد يكون طبيعيًا أو حملًا. بعد الأربعين: فشل قلب، أو قلس تاجي (MR) شديد، أو تمدد بطين.",
        flags: "ضيق نفس، أو وذمة، أو S3 بعد الأربعين: فشل قلب حتى يثبت العكس. echo وقياس الببتيد إن لزم.",
        pearl: "الجرس على القمة في الاضطجاع الأيسر. هو أول الانبساط، لا انقسام S2."
      }
    },
    s4: {
      ref: "Bates; Constant, fourth heart sound.",
      en: { flags: "There is no S4 in atrial fibrillation, because the atria are not contracting together.", pearl: "A low sound just before S1. Bell, apex, left lateral." },
      ar: {
        what: "صوت رابع (S4)، منخفض، قبل S1 مباشرة.",
        mechanism: "انقباض الأذين يدفع الدم إلى بطين متصلب.",
        timing: "آخر diastole، قبل S1. يغيب في الرجفان الأذيني (atrial fibrillation).",
        site: "Apex، left lateral.",
        piece: "الجرس (bell).",
        moves: "Left lateral يقوّيه. لا يوجد في AF.",
        causes: "تضخم بطين أيسر، ارتفاع ضغط، تضيق أبهري (AS)، نقص تروية.",
        flags: "S4 مع ألم صدر أو هبوط ضغط: لا تخرجه من العيادة بتشخيص عضلي فقط.",
        pearl: "صوت منخفض قبل S1 مباشرة. الجرس، القمة، الاضطجاع الأيسر."
      }
    },
    as: {
      ref: "Bates; Constant, aortic stenosis; ACC/AHA valvular guideline (named only).",
      en: { flags: "Exertional syncope, chest pain, or breathlessness with this murmur needs urgent echo. A late-peaking murmur and a soft single S2 suggest severe stenosis.", pearl: "Harsh diamond at the aortic area, into the carotids. Handgrip and Valsalva make it softer, unlike MR and HOCM." },
      ar: {
        what: "تضيق الصمام الأبهري (aortic stenosis): لغط انقباضي خشن ماسي الشكل (crescendo-decrescendo).",
        mechanism: "دم يُقذف عبر صمام أبهري ضيق إلى الأبهر.",
        timing: "منتصف systole. كلما تأخرت الذروة وهدأ S2 زاد احتمال الشدة.",
        site: "المنطقة الأبهرية (right upper sternal border) وينتشر إلى السباتيين (carotids)، لا إلى الإبط.",
        piece: "الغشاء (diaphragm).",
        moves: "Valsalva والوقوف (standing) وقبضة اليد (handgrip) تخففه. القرفصاء (squatting) قد يقوّيه. هذا عكس HOCM في فالسالفا، وعكس MR في handgrip.",
        causes: "تكلس عند المسن، صمام ثنائي الشرف (bicuspid) عند الأصغر، نادرًا رثوي.",
        flags: "إغماء جهدي، أو ذبحة، أو ضيق نفس مع هذا اللغط: echo عاجل وإحالة صمام. لا متابعة سنوية بعد إغماء.",
        pearl: "خشن وماسي عند الأبهر وإلى السباتي. Handgrip و Valsalva يخففانه."
      }
    },
    ar: {
      ref: "Bates; Constant, aortic regurgitation.",
      en: { flags: "A wide pulse pressure and a long murmur suggest severe regurgitation. Handgrip makes it louder.", pearl: "Diaphragm, Erb's point, patient leaning forward in expiration." },
      ar: {
        what: "قلس أبهري (aortic regurgitation): نفخة انبساطية عالية تتلاشى (decrescendo).",
        mechanism: "رجوع الدم من الأبهر إلى البطين الأيسر في الانبساط.",
        timing: "تبدأ مع S2 وتخفت خلال diastole.",
        site: "نقطة إرب (Erb's point)، الحافة اليسرى للقص. الميل للأمام (leaning forward) في الزفير.",
        piece: "الغشاء (diaphragm). الجرس يضعفها.",
        moves: "Lean forward و handgrip يقوّيانها. Valsalva يخففها. الجرس يجعلها أهدأ من الغشاء.",
        causes: "جذر أبهري، صمام ثنائي الشرف، التهاب شغاف، رثوي.",
        flags: "ضغط نبض واسع، أو نفخة طويلة، أو هبوط قلب: echo عاجل. لا تطمئن لأن الانقباض «نظيف».",
        pearl: "الغشاء على Erb's point والمريض مائل للأمام في الزفير."
      }
    },
    mr: {
      ref: "Bates; Constant, mitral regurgitation.",
      en: { flags: "A new holosystolic murmur after infarction, with pulmonary oedema, can be a ruptured papillary muscle. Handgrip makes chronic MR louder.", pearl: "Holosystolic at the apex, to the axilla. It does not get louder on inspiration." },
      ar: {
        what: "قلس تاجي (mitral regurgitation): لغط انقباضي شامل (holosystolic) نافخ.",
        mechanism: "رجوع الدم من البطين الأيسر إلى الأذين في كل الانقباض.",
        timing: "من S1 إلى S2، بشدة شبه ثابتة (plateau).",
        site: "القمة (apex) وينتشر إلى الإبط (axilla)، لا إلى السباتي.",
        piece: "الغشاء (diaphragm).",
        moves: "Handgrip والقرفصاء يقوّيانه. Valsalva يخففه. الشهيق لا يقوّيه (عكس TR، علامة Carvallo).",
        causes: "تدلي (MVP)، نقص تروية، اعتلال عضلة، رثوي، التهاب شغاف.",
        flags: "لغط شامل جديد بعد احتشاء مع وذمة رئة: طارئ، قد يكون تمزق عضلة حليمية. لا عيادة بعد شهر.",
        pearl: "شامل عند القمة وإلى الإبط. الشهيق لا يرفعه."
      }
    },
    ms: {
      ref: "Bates; Constant, mitral stenosis.",
      en: { flags: "Breathlessness plus this rumble needs echo. An opening snap that is close to S2 suggests tighter stenosis.", pearl: "Bell, apex, left lateral. A loud S1 and an opening snap, then a rumble." },
      ar: {
        what: "تضيق تاجي (mitral stenosis): خرير انبساطي منخفض، غالبًا مع طقة انفتاح (opening snap).",
        mechanism: "دم الأذين يعبر صمامًا تاجيًا ضيقًا في الانبساط.",
        timing: "Opening snap بعد S2 بنحو 40–120 مس، ثم خرير يتلاشى، مع اشتداد قبل الانقباض إن كان النظم جيبيًا.",
        site: "Apex، left lateral decubitus.",
        piece: "الجرس (bell) بضغط خفيف. الغشاء يضيّعه.",
        moves: "Left lateral يقوّيه. لا S4 لأن الامتلاء ليس عبر بطين متصلب فقط، والنظم قد يكون AF.",
        causes: "الحمى الرثوية هي السبب الكلاسيكي في الرعاية الأولية.",
        flags: "ضيق نفس مع هذا الخرير: echo وإحالة. طقة قريبة من S2 تعني تضيقًا أشد.",
        pearl: "الجرس على القمة في الاضطجاع الأيسر. S1 عالٍ ثم opening snap ثم خرير."
      }
    },
    mvp: {
      ref: "Bates; Constant, mitral valve prolapse.",
      en: { flags: "Standing and Valsalva move the click earlier and lengthen the murmur. Handgrip and squatting do the opposite.", pearl: "Mid-systolic click, then a late murmur at the apex." },
      ar: {
        what: "تدلي الصمام التاجي (mitral valve prolapse): طقة منتصف الانقباض ثم لغط انقباضي متأخر.",
        mechanism: "شريحة التاجي تنقلب إلى الأذين حين يصغر البطين.",
        timing: "الطقة بعد منتصف systole، واللغط يكبر نحو S2 (crescendo).",
        site: "Apex.",
        piece: "الغشاء (diaphragm).",
        moves: "الوقوف و Valsalva يبكّران الطقة ويطولان اللغط. القرفصاء و handgrip يؤخران الطقة ويقصّران اللغط.",
        causes: "تنكس شرائحي. أحيانًا نسيج ضام.",
        flags: "لغط متأخر عالٍ مع أعراض، أو قصة موت مفاجئ في العائلة: echo. الطقة وحدها في شاب بلا أعراض غالبًا حميدة.",
        pearl: "طقة منتصف الانقباض ثم لغط متأخر عند القمة."
      }
    },
    vsd: {
      ref: "Bates; Constant, ventricular septal defect.",
      en: { flags: "A harsh holosystolic murmur at the lower left sternal border in a child is not an innocent murmur.", pearl: "It does not radiate to the carotids the way aortic stenosis does." },
      ar: {
        what: "عيب الحاجز البطيني (VSD): لغط انقباضي شامل خشن.",
        mechanism: "جريان من البطين الأيسر إلى الأيمن طوال الانقباض.",
        timing: "Holosystolic، غالبًا plateau.",
        site: "الحافة السفلية اليسرى للقص (lower left sternal border).",
        piece: "الغشاء (diaphragm).",
        moves: "Handgrip قد يقوّيه. ليس ماسيًا عند السباتي مثل AS.",
        causes: "خلقي. عند البالغ بعد احتشاء قد يكون تمزق حاجز.",
        flags: "طفل لا يرضع أو يزرّق: إحالة عاجلة. طفل وردي يرضع جيدًا: echo غير طارئ لكنه ليس لغطًا بريئًا.",
        pearl: "لا ينتشر إلى السباتي كما يفعل aortic stenosis."
      }
    },
    rub: {
      ref: "Bates; Constant, pericardial friction rub.",
      en: { flags: "A rub continues when the breath is held. A pleural rub stops. Falling pressure with rising neck veins is tamponade, not a clinic problem.", pearl: "Scratchy, systolic and diastolic, left sternal border, sitting and leaning forward." },
      ar: {
        what: "احتكاك تأموري (pericardial rub): صوت خشن في الانقباض والانبساط.",
        mechanism: "سطحا التأمور الملتهبان يحتكان.",
        timing: "قد يُسمع في systole و diastole، وأحيانًا ثلاثة مكونات.",
        site: "الحافة اليسرى للقص، والمريض جالس مائل للأمام.",
        piece: "الغشاء (diaphragm) بضغط أثبت.",
        moves: "يستمر مع حبس النفس (breath-hold). احتكاك الجنب (pleural rub) يختفي.",
        causes: "التهاب تأمور فيروسي، بعد احتشاء، يوريميا، ورم.",
        flags: "هبوط ضغط مع ارتفاع أوردة العنق وقلب هادئ: اندحاس (tamponade)، طارئ. ليس موعد عيادة.",
        pearl: "خشن، انقباض وانبساط، حافة القص اليسرى، جالس مائل للأمام، ويبقى والنفس محبوس."
      }
    },
    tr: {
      ref: "Bates; Constant, tricuspid regurgitation and Carvallo's sign.",
      en: { flags: "Carvallo's sign: the murmur gets louder on inspiration. Mitral regurgitation does not.", pearl: "Holosystolic at the lower left sternal border, louder when they breathe in." },
      ar: {
        what: "قلس ثلاثي الشرف (tricuspid regurgitation): لغط انقباضي شامل.",
        mechanism: "رجوع الدم إلى الأذين الأيمن. الشهيق يزيد الامتلاء الأيمن فيقوى اللغط (Carvallo's sign).",
        timing: "Holosystolic.",
        site: "Lower left sternal border. لا ينتشر إلى الإبط مثل MR.",
        piece: "الغشاء (diaphragm).",
        moves: "Inspiration يقوّيه. Expiration يخففه. Handgrip لا يرفعه كما يرفع MR.",
        causes: "ارتفاع ضغط الشريان الرئوي، توسع بطين أيمن، التهاب شغاف عند متعاطي الوريد، خلقي.",
        flags: "احتقان كبد وأوردة عنق نابضة مع هذا اللغط: لا تعالجه كمشكلة رئة فقط. echo.",
        pearl: "شامل عند أسفل القص الأيسر، وأعلى في الشهيق."
      }
    },
    ps: {
      ref: "Bates; Constant, pulmonary stenosis.",
      en: { flags: "A loud pulmonic ejection murmur with a soft P2 in a child needs paediatric cardiology, not reassurance.", pearl: "Crescendo-decrescendo at the pulmonic area, louder on inspiration. Aortic stenosis is at the right base and the carotids." },
      ar: {
        what: "تضيق رئوي (pulmonary stenosis): لغط قذف انقباضي ماسي.",
        mechanism: "قذف عبر صمام رئوي ضيق. الشهيق يزيد الجريان الأيمن.",
        timing: "Crescendo-decrescendo في systole. P2 قد يكون خافتًا.",
        site: "Pulmonic area. لا يملأ السباتيين مثل AS.",
        piece: "الغشاء (diaphragm).",
        moves: "Inspiration يقوّيه. هذا يفرقه عن AS.",
        causes: "خلقي غالبًا.",
        flags: "لغط عالٍ عند الرئوي مع P2 خافت عند طفل: قلب أطفال، لا طمأنة.",
        pearl: "ماسي عند pulmonic وأعلى في الشهيق. AS عند القاعدة اليمنى والسباتي."
      }
    },
    hcm: {
      ref: "Bates; Constant, hypertrophic cardiomyopathy manoeuvres.",
      en: { flags: "The murmur gets louder with Valsalva and standing, and softer with squatting and handgrip. Aortic stenosis does the opposite with Valsalva.", pearl: "Systolic, left sternal border. Manoeuvres matter more than the site alone." },
      ar: {
        what: "اعتلال عضلة ضخامي (hypertrophic cardiomyopathy, HOCM): لغط قذف انقباضي.",
        mechanism: "تضيق مخرج البطين الأيسر ديناميكي. تصغير البطين يزيد الانسداد.",
        timing: "Systolic، crescendo-decrescendo، غالبًا عند الحافة اليسرى للقص.",
        site: "Left sternal border، وقد يُسمع عند القمة. السباتي أهدأ من AS الشديد.",
        piece: "الغشاء (diaphragm).",
        moves: "Valsalva والوقوف يقوّيانه. القرفصاء و handgrip يخففانه. AS يخف في Valsalva.",
        causes: "وراثي غالبًا. اسأل عن موت مفاجئ في العائلة.",
        flags: "إغماء جهدي أو موت مفاجئ عائلي مع هذا السلوك في المناورات: إحالة قلب عاجلة. لا رياضة تنافسية حتى التقييم.",
        pearl: "انقباضي عند حافة القص اليسرى. المناورة أهم من الموضع وحده."
      }
    },
    pda: {
      ref: "Bates; Constant, patent ductus arteriosus.",
      en: { flags: "A continuous murmur under the left clavicle is not a venous hum and not aortic stenosis.", pearl: "It runs through systole into diastole, loudest in the left infraclavicular area." },
      ar: {
        what: "القناة الشريانية السالكة (patent ductus arteriosus): لغط مستمر (continuous).",
        mechanism: "جريان من الأبهر إلى الشريان الرئوي في الانقباض والانبساط.",
        timing: "يعلو قرب S2 ثم يخفت في diastole (machinery).",
        site: "تحت الترقوة اليسرى (left infraclavicular) والمنطقة الرئوية.",
        piece: "الغشاء (diaphragm).",
        moves: "لا يختفي في حبس النفس. ليس لغطًا انقباضيًا فقط.",
        causes: "خلقي، أشيع عند الخدج.",
        flags: "رضيع يزرّق أو لا يرضع: طارئ. لغط مستمر تحت الترقوة عند طفل: echo، وليس طمأنة بأنه وريدي.",
        pearl: "يمتد من الانقباض إلى الانبساط، والأعلى تحت الترقوة اليسرى."
      }
    },
    stills: {
      ref: "Bates, innocent murmurs; AHA paediatric murmur guidance (named only).",
      en: { flags: "Refer if it is harsh, holosystolic, diastolic, or the child is unwell. A typical Still's murmur in a well child does not need an emergency echo.", pearl: "Musical, mid-systolic, lower left sternal border. A VSD is harsh and fills all of systole." },
      ar: {
        what: "لغط ستيل (Still's murmur): لغط بريء موسيقي في منتصف الانقباض.",
        mechanism: "اهتزاز طبيعي مع جريان عالٍ في طفل سليم، لا تضيق صمام.",
        timing: "Mid-systolic، قصير، vibratory. ليس holosystolic.",
        site: "Lower left sternal border، أحيانًا نحو القمة.",
        piece: "الغشاء (diaphragm). يخف إن جلس الطفل.",
        moves: "يخف بالجلوس. VSD يبقى خشنًا ويملأ الانقباض.",
        causes: "طبيعي عند طفل سليم بين 3 و 7 سنوات تقريبًا.",
        flags: "خشن، أو شامل، أو انبساطي، أو طفل مريض أو لا ينمو: إحالة. النموذجي في طفل سليم لا يحتاج echo طارئًا.",
        pearl: "موسيقي، منتصف الانقباض، أسفل القص الأيسر. VSD خشن ويملأ الانقباض كله."
      }
    },
    flow: {
      ref: "Bates, innocent and flow murmurs.",
      en: { flags: "If S2 is soft or the murmur is harsh in the carotids, it is not a flow murmur.", pearl: "Soft crescendo-decrescendo at the base, normal S2, quiet in the carotids." },
      ar: {
        what: "لغط جريان (flow murmur): لغط انقباضي ناعم ماسي مع S2 طبيعي.",
        mechanism: "حجم ضربة عالٍ عبر صمام سليم، لا تضيق.",
        timing: "Systolic، crescendo-decrescendo، أهدأ من AS.",
        site: "Pulmonic أو aortic. السباتي هادئ. لا يصل الإبط.",
        piece: "الغشاء (diaphragm).",
        moves: "Valsalva و handgrip يخففانه. S2 يبقى طبيعيًا.",
        causes: "حمل، فقر دم، حمى، درق، شباب.",
        flags: "S2 خافت، أو خشونة في السباتي، أو أعراض جهد: عامله كـ AS حتى echo. لا تطمئن الحامل على لغط خشن.",
        pearl: "ناعم وماسي عند القاعدة، S2 طبيعي، والسباتي هادئ."
      }
    },
    af: {
      ref: "Bates, irregular rhythm.",
      en: { flags: "No S4, because the atria do not contract together. Feel the pulse as well. This page only plays the rhythm.", pearl: "Irregularly irregular. The finding is the rhythm, not a murmur." },
      ar: {
        what: "رجفان أذيني (atrial fibrillation): نظم غير منتظم بغير انتظام.",
        mechanism: "لا انقباض أذيني موحد، لذلك لا S4.",
        timing: "المسافة بين الضربات تتغير. ليس لغطًا.",
        site: "أي موضع تسمع فيه القلب. القمة مناسبة لتوقيته.",
        piece: "الغشاء أو الجرس. الجرس إن كنت تبحث عن MS المرافق.",
        moves: "لا مناورة تُنتظم النظم.",
        causes: "عمر، صمام، فشل قلب، درق، كحول.",
        flags: "نبض غير منتظم مع ضيق نفس أو ألم صدر أو علامات سكتة: لا تكتفِ بالسماع. تخطيط قلب وتقييم تخثر.",
        pearl: "غير منتظم بغير انتظام. الموجود هو النظم لا اللغط."
      }
    },
    vesicular: {
      ref: "Bates, lungs.",
      en: { flags: "Bronchial breathing over the lung, or a silent side, is not vesicular.", pearl: "Soft, low, inspiration longer than expiration, no gap." },
      ar: {
        what: "صوت حويصلي (vesicular): صوت التنفس الطبيعي.",
        mechanism: "هواء في الأسناخ والطرق الصغيرة. ناعم ومنخفض.",
        timing: "الشهيق أطول وأعلى من الزفير. لا توقف واضح بينهما.",
        site: "معظم ساحات الرئة، أوضح في القواعد.",
        piece: "الغشاء (diaphragm).",
        moves: "شهيق أعمق يوضحه. حبس النفس يصمته.",
        causes: "رئة طبيعية تحت السماعة.",
        flags: "تنفس أنبوبي فوق الرئة، أو جهة صامتة، أو فرقعة: ليس هذا الصوت.",
        pearl: "ناعم ومنخفض، الشهيق أطول من الزفير، بلا فاصل."
      }
    },
    bronchovesicular: {
      ref: "Bates, bronchovesicular sounds.",
      en: { flags: "Heard at the bases, this pattern means the lung there is denser than it should be.", pearl: "Inspiration and expiration about equal, medium pitch, upper chest and between the scapulae." },
      ar: {
        what: "صوت قصبي حويصلي (bronchovesicular): بين الحويصلي والقصبي.",
        mechanism: "يُسمع طبيعيًا فوق القصبات الرئيسية فقط.",
        timing: "الشهيق والزفير متقاربان طولًا وشدة. طبقة متوسطة. فاصل قصير أو معدوم.",
        site: "أعلى الصدر بجانب القص، وبين لوحي الكتف.",
        piece: "الغشاء (diaphragm).",
        moves: "نفس أعمق يبقي النسبة 1:1. الصمت في حبس النفس.",
        causes: "طبيعي في موضعه. عند القواعد يعني كثافة زائدة.",
        flags: "هذا النمط عند القاعدة: ابحث عن تكثف أو تليف، لا تسجله طبيعيًا.",
        pearl: "شهيق وزفير متساويان، طبقة متوسطة، أعلى الصدر وبين الكتفين."
      }
    },
    bronchial: {
      ref: "Bates, bronchial breathing.",
      en: { flags: "Over the lung it means consolidation until you prove otherwise. It is normal only over the trachea.", pearl: "Equal inspiration and expiration, a gap, louder and higher than vesicular sounds." },
      ar: {
        what: "تنفس قصبي (bronchial breathing): أنبوبي، عالٍ، مع فاصل.",
        mechanism: "صوت القصبة يمر عبر رئة صلبة أو ممتلئة.",
        timing: "الشهيق والزفير متقاربان، وبينهما gap. أعلى من الحويصلي.",
        site: "طبيعي فوق القصبة (trachea) فقط. فوق الرئة يعني تكثفًا.",
        piece: "الغشاء (diaphragm).",
        moves: "لا تغيّر طبيعته عمقُ النفس. يصمت في حبس النفس.",
        causes: "ذات الرئة المتكثفة. أحيانًا تليف كثيف أو انضغاط فوق انصباب.",
        flags: "فوق الرئة مع حمى: ذات رئة حتى يثبت العكس. ابدأ العلاج وقرّر المستشفى بحسب الشدة.",
        pearl: "شهيق وزفير متساويان مع فاصل، وأعلى من الصوت الحويصلي."
      }
    },
    fine: {
      ref: "Bates, crackles.",
      en: { flags: "They do not clear with cough the way secretions do. New bilateral fine crackles and breathlessness are pulmonary oedema until proven otherwise.", pearl: "Late inspiration, high, short, at the bases. Bell is a poor way to hear them." },
      ar: {
        what: "فرقعات ناعمة (fine crackles): طقطقات قصيرة عالية في آخر الشهيق.",
        mechanism: "انفتاح مفاجئ للأسناخ المغلقة.",
        timing: "Late inspiratory. مثل شعر يُفرك قرب الأذن.",
        site: "القواعد غالبًا. جهة واحدة في ذات الرئة، والجهتان في الوذمة أو التليف.",
        piece: "الغشاء (diaphragm). الجرس يضعفها.",
        moves: "تُسمع في الشهيق. لا تزول بالسعال كما تزول الإفرازات. تصمت في حبس النفس.",
        causes: "وذمة رئة، تليف خلالي، ذات رئة مبكرة.",
        flags: "فرقعات ناعمة جديدة في الجهتين مع ضيق نفس: وذمة رئة حتى يثبت العكس.",
        pearl: "آخر الشهيق، عالية وقصيرة، عند القواعد."
      }
    },
    coarse: {
      ref: "Bates, coarse crackles.",
      en: { flags: "If they shift or quieten after a cough, think secretions in larger airways, not fibrosis.", pearl: "Lower and earlier than fine crackles, and some fall in expiration." },
      ar: {
        what: "فرقعات خشنة (coarse crackles): طقطقات أخفض وأطول وأبكر من الناعمة.",
        mechanism: "سائل أو إفراز في طرق هوائية أوسع.",
        timing: "أبكر في الشهيق من fine crackles، وبعضها في الزفير.",
        site: "الفص المصاب، غالبًا القواعد.",
        piece: "الغشاء (diaphragm).",
        moves: "السعال قد ينقلها أو يهدئها لثوانٍ. تصمت في حبس النفس.",
        causes: "التهاب قصبات، توسع قصبات، ذات رئة في طور الزوال.",
        flags: "إن زالت بعد سعال فهي إفراز لا تليف. الفرقعة الناعمة لا تزول هكذا.",
        pearl: "أخفض وأبكر من الناعمة، وبعضها في الزفير."
      }
    },
    wheeze: {
      ref: "Bates; GINA (named only).",
      en: { flags: "A single fixed wheeze in one place can be a local obstruction, not asthma. Silent chest in a breathless patient is failure, not a clear chest.", pearl: "Musical and continuous, mostly expiration." },
      ar: {
        what: "أزيز (wheeze): صوت موسيقي مستمر، أغلبه في الزفير.",
        mechanism: "طرق هوائية صغيرة ضيقة تهتز.",
        timing: "Continuous، polyphonic غالبًا، expiration. ليس فرقعة.",
        site: "منتشر في الربو. أزيز واحد ثابت في موضع واحد قد يكون انسدادًا موضعيًا.",
        piece: "الغشاء (diaphragm).",
        moves: "الزفير القسري يقوّيه. يصمت في حبس النفس. ليس صوت رقبة في الشهيق (ذلك stridor).",
        causes: "ربو، داء رئوي انسدادي مزمن، التهاب قصيبات. جسم أجنبي أو ورم إن كان موضعيًا وثابتًا.",
        flags: "صدر صامت مع ضيق نفس شديد: فشل تنفسي لا «صدر نظيف». أزيز ثابت في جهة واحدة: لا تشخّص ربوًا وحدها.",
        pearl: "موسيقي ومستمر، ومعظمه في الزفير."
      }
    },
    rhonchi: {
      ref: "Bates, rhonchi.",
      en: { flags: "They may change after a cough. A high musical wheeze is a different sound.", pearl: "Low, snoring, mostly expiration, over the large bronchi." },
      ar: {
        what: "غطيط (rhonchi): صوت مستمر منخفض كالشخير، أغلبه في الزفير.",
        mechanism: "إفراز في القصبات الكبيرة.",
        timing: "Continuous، منخفض، expiration.",
        site: "وسط الصدر فوق القصبات الكبيرة.",
        piece: "الغشاء، والجرس قد يبرزه لأنه منخفض.",
        moves: "قد يتغير بعد السعال. يصمت في حبس النفس.",
        causes: "التهاب قصبات، COPD.",
        flags: "لا تسمِّ الأزيز العالي rhonchi. العالي الموسيقي هو wheeze.",
        pearl: "منخفض وشخيري، أغلبه زفير، فوق القصبات الكبيرة."
      }
    },
    stridor: {
      ref: "Bates, stridor.",
      en: { flags: "Inspiratory noise loudest at the neck can be an airway emergency. Do not instrument the throat of a toxic, drooling child.", pearl: "High, monophonic, inspiration, trachea and neck, not the bases." },
      ar: {
        what: "صرير (stridor): صوت عالٍ أحادي النغمة، أعلاه في الشهيق.",
        mechanism: "تضيق خارج الصدر في الحنجرة أو القصبة.",
        timing: "Inspiration. قد يكون ثنائي الطور إن اشتد، لكن أعلاه في الشهيق.",
        site: "الرقبة والقصبة، لا قواعد الرئة.",
        piece: "قد يُسمع بلا سماعة. الغشاء إن استعملت واحدة.",
        moves: "الشهيق يوضحه. ليس أزيز زفير من الصدر.",
        causes: "خناق، جسم أجنبي، وذمة تحسسية، شلل حبل صوتي.",
        flags: "طفل يسيل لعابه وسام: لا تفحص الحلق بضاغط لسان. صرير مع إرهاق أو نقص إشباع: طريق هوائي طارئ.",
        pearl: "عالٍ، أحادي، شهيق، رقبة وقصبة، لا القواعد."
      }
    },
    pleural: {
      ref: "Bates, pleural rub.",
      en: { flags: "It stops on breath-hold. A pericardial rub does not. A new rub with pleuritic pain needs a diagnosis, not analgesia alone.", pearl: "A local creak in inspiration and expiration." },
      ar: {
        what: "احتكاك جنب (pleural rub): صوت جلدي موضعي في الشهيق والزفير.",
        mechanism: "سطحا الجنب الملتهبان يحتكان.",
        timing: "الشهيق والزفير. ليس موسيقيًا.",
        site: "بقعة صغيرة من جدار الصدر، غالبًا الجانب السفلي.",
        piece: "الغشاء (diaphragm) بثبات.",
        moves: "يختفي في breath-hold. pericardial rub يبقى.",
        causes: "ذات رئة، احتشاء رئة، التهاب مناعي، ورم.",
        flags: "ألم جنبي مع احتكاك جديد: تشخيص، لا مسكّن وحده. إن استمر والنفس محبوس فهو تأمور لا جنب.",
        pearl: "صرير موضعي في الشهيق والزفير، ويزول بحبس النفس."
      }
    },
    diminished: {
      ref: "Bates.",
      en: { flags: "Compare the two sides. A very quiet side can be an early pneumothorax or a small effusion.", pearl: "Same vesicular pattern, much quieter. It is not bronchial breathing." },
      ar: {
        what: "أصوات تنفس ضعيفة (diminished): النمط الحويصلي نفسه بشدة أقل.",
        mechanism: "هواء أقل يصل جدار الصدر، أو جدار أثخن.",
        timing: "شهيق أطول من الزفير، لكنه خافت.",
        site: "الجهة أو المنطقة التي لا تتهوى جيدًا. قارن بالجهة الأخرى.",
        piece: "الغشاء (diaphragm).",
        moves: "نفس عميق قد يبقى خافتًا.",
        causes: "COPD مفرط الانتفاخ، سمنة، نفس سطحي، انصباب صغير، استرواح مبكر.",
        flags: "جهة أهدأ فجأة مع ألم جنبي: فكر في استرواح أو انصباب، لا في «نفس سطحي» فقط.",
        pearl: "النمط الحويصلي نفسه لكنه أهدأ بكثير. ليس تنفسًا قصبيًا."
      }
    },
    absent: {
      ref: "Bates, absent breath sounds.",
      en: { flags: "A silent hemithorax is pneumothorax, a large effusion, or an obstructed bronchus until proven otherwise.", pearl: "No respiratory sound, even after a deep breath." },
      ar: {
        what: "غياب أصوات التنفس (absent breath sounds).",
        mechanism: "لا هواء يصل جدار الصدر، أو سائل كثيف يفصل الرئة عنه.",
        timing: "صمت في الشهيق والزفير.",
        site: "نصف صدر أو فص. قارن بالجهة الأخرى وباستماع الظهر.",
        piece: "الغشاء. الصمت ليس عيب سماعة إن سمعْت الجهة الأخرى.",
        moves: "يبقى صامتًا بعد نفس عميق.",
        causes: "استرواح صدر، انصباب كبير، انسداد قصبة، أو أنبوب حنجري في القصبة الخطأ.",
        flags: "نصف صدر صامت: استرواح أو انصباب كبير أو قصبة مسدودة حتى يثبت العكس. لا تصرف المريض.",
        pearl: "لا صوت تنفس، حتى بعد شهيق عميق."
      }
    }
  },
  cases: {
    as: {
      title: "إغماء مع الجهد (exertional syncope)",
      vignette: "رجل عمره 74 سنة يُغمى عليه مع الجهد ويحس ضيقًا في الصدر. نبض السباتي يرتفع ببطء، و S2 خافت.",
      teach: "لغط خشن عند الأبهر مع S2 خافت وإغماء جهدي هو تضيق أبهري شديد حتى يثبت echo العكس. الإحالة عاجلة لا سنوية."
    },
    ms: {
      title: "ضيق نفس رثوي",
      vignette: "امرأة تعرف حمى رثوية في الصغر، وتضيق نفسها عند الجهد. عند القمة بالجرس في الاضطجاع الأيسر: S1 عالٍ وخرير انبساطي.",
      teach: "الخرير الانبساطي المنخفض عند القمة بالجرس هو mitral stenosis حتى يقيس echo مساحة الصمام. لا تخرجها بلا تصوير."
    },
    vsd: {
      title: "لغط في فحص مدرسة",
      vignette: "طفل يرضع ويلعب ولونه وردي. لغط خشن يملأ الانقباض عند أسفل القص الأيسر.",
      teach: "اللغط الشامل الخشن ليس Still's murmur. Echo عند قلب الأطفال. الطارئ إن فشل النمو أو ضاق النفس أو نقص الإشباع."
    },
    mr: {
      title: "ضيق نفس بعد احتشاء",
      vignette: "اليوم الثالث بعد احتشاء: لغط انقباضي شامل جديد عند القمة إلى الإبط، ووذمة رئة.",
      teach: "قلس تاجي حاد بعد احتشاء قد يكون تمزق عضلة حليمية. هذا طارئ قلبي لا عيادة فشل قلب بعد شهر."
    },
    pna: {
      title: "حمى وألم جنبي",
      vignette: "حمى وسعال وألم يزداد مع الشهيق. فوق القاعدة اليمنى: تنفس قصبي وفرقعات.",
      teach: "تنفس قصبي فوق الرئة مع حمى هو تكثف. ابدأ علاج ذات الرئة وقرّر المستشفى بشدة الحالة. اسمع الظهر أيضًا."
    },
    peri: {
      title: "ألم يخف بالميل للأمام",
      vignette: "ألم صدر يخف بالجلوس والميل للأمام. احتكاك عند حافة القص اليسرى يبقى والنفس محبوس. الرئتان نظيفتان.",
      teach: "احتكاك يبقى مع حبس النفس هو تأمور لا جنب. راقب الاندحاس: هبوط ضغط وارتفاع أوردة العنق."
    },
    flow: {
      title: "لغط في الحمل",
      vignette: "حامل في الثلث الثاني، بلا أعراض قلبية. لغط انقباضي ناعم عند الرئوي و S2 طبيعي والسباتي هادئ.",
      teach: "لغط الجريان ناعم و S2 طبيعي. إن خشن اللغط أو خفت S2 فهذا ليس جريان حمل: echo في الوقت نفسه لا بعد الولادة."
    },
    stills: {
      title: "لغط موسيقي عند طفل",
      vignette: "طفل سليم عمره 5 سنوات. لغط موسيقي قصير في منتصف الانقباض عند أسفل القص الأيسر، يخف بالجلوس.",
      teach: "Still's murmur موسيقي وقصير والطفل سليم. الخشن أو الشامل أو الانبساطي يُحال. النموذجي لا يحتاج echo طارئًا."
    },
    ie: {
      title: "حمى ولغط جديد",
      vignette: "حمى لأسبوعين ولغط انقباضي جديد عند القمة لم يكن في فحصه السابق.",
      teach: "لغط جديد مع حمى هو التهاب شغاف حتى تُستبعد الزراعات والصدى. ثلاث زراعات ثم مضاد حيوي. لا مضاد فموي ومراجعة بعد أسبوع."
    },
    chf: {
      title: "ضيق نفس مع gallop",
      vignette: "ضيق نفس عند الاستلقاء. S3 عند القمة بالجرس، وفرقعات ناعمة عند القاعدتين.",
      teach: "S3 بعد الأربعين مع فرقعات ناعمة في الجهتين هو فشل قلب ووذمة رئة حتى يثبت العكس. اسمع الظهر."
    },
    asthma: {
      title: "أزيز بعد زكام",
      vignette: "شاب يضيق نفسه بعد زكام. أزيز موسيقي منتشر أعلاه في الزفير. الرقبة بلا صرير.",
      teach: "الأزيز الزفيري من الصدر ربو أو مرض انسدادي. الصرير الشهيقي من الرقبة طريق هوائي علوي. الصدر الصامت مع الإجهاد فشل لا تحسن."
    },
    copd: {
      title: "مدخن ساء منذ يومين",
      vignette: "مدخن طويل. أصوات تنفس خافتة وأزيز وغطيط. سعال ينقل الغطيط.",
      teach: "الخفوت المنتشر مع أزيز عند مدخن يناسب COPD. الغطيط قد يزول بالسعال. قارن الجهتين كي لا يفوتك استرواح."
    },
    ptx: {
      title: "ألم جنبي مفاجئ",
      vignette: "ألم مفاجئ في جهة واحدة ونقص أصوات التنفس في تلك الجهة مع فرط رنين.",
      teach: "جهة صامتة فجأة استرواح حتى يثبت العكس. لا تصرفها كألم عضلي. إن هبط الضغط فهو استرواح ضاغط."
    },
    eff: {
      title: "قاعدة صامتة كالحجر",
      vignette: "ضيق نفس تدريجي. القاعدة خافتة جدًا والأصوات فوقها أنبوبيّة أحيانًا. لا حمى.",
      teach: "الخفوت الشديد عند القاعدة مع صوت أنبوبي فوقه يناسب انصبابًا. اسمع الظهر. السبب قد يكون فشل قلب أو ورمًا أو ذات رئة."
    },
    croup: {
      title: "سعال نباحي ليلًا",
      vignette: "طفل يلعب ويشرب. سعال نباحي وصرير شهيقي عند القصبة. القواعد بلا أزيز.",
      teach: "صرير شهيقي عند الرقبة مع سعال نباحي وطفل يشرب هو خناق لا ربو. لا تفحص الحلق بعنف. الستيرويد للمعتدل، والطوارئ إن سال اللعاب أو تعب."
    }
  }
};
