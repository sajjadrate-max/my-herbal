// ===== بانجھ پن — میاں بیوی کا کھاتہ (مرحلہ وار ٹیسٹ اور تشخیص) =====
// ریکارڈ صرف اسی فون میں (IndexedDB) — مریضوں کے نام اور رپورٹیں کبھی ویب سائٹ/GitHub پر نہیں جاتیں۔
// بیک اپ: "📤 بیک اپ" سے فائل بنتی ہے، "📥" سے واپس لگتی ہے۔ رپورٹ کی تصویر صرف پڑھنے کے لیے AI کو جاتی ہے (محفوظ نہیں ہوتی)۔
(function(){
  // ---------- ٹیسٹوں کی مرحلہ وار فہرست ----------
  // [id, انگریزی نام, اردو نام, یہ ٹیسٹ کیوں / نارمل حد]
  const TESTS = {
    m: [
      { st:'مرحلہ 1 — بنیادی ٹیسٹ (Basic)', items:[
        ['semen','Semen Analysis','مادہ منویہ کا ٹیسٹ','مرد کا سب سے پہلا اور اہم ٹیسٹ — سپرم کی تعداد، حرکت اور بناوٹ دیکھی جاتی ہے۔ 2 سے 5 دن پرہیز کے بعد۔ نارمل (WHO): مقدار 1.4ml+، تعداد 16 ملین/ml+، پروگریسو حرکت 30٪+، کل حرکت 42٪+، بناوٹ 4٪+، pH 7.2+۔ ⚠ سپرم کم ہوں تو ٹیسٹوسٹیرون کی گولی/ٹیکہ ہرگز نہیں — سپرم اور کم ہو جاتے ہیں'],
        ['urine_m','Urine Complete Examination','پیشاب کا ٹیسٹ (کچھ لیب Urine Complete Examination یا Urine D/R بھی لکھتی ہیں)','پہلے یہی ٹیسٹ؛ پس سیلز زیادہ آئیں تو Urine C/S لازمی — پیشاب کی نالی کا انفیکشن، پس سیلز یا شوگر — یہ سپرم کو نقصان دیتے ہیں'],
        ['ucs_m','Urine C/S (Culture & Sensitivity)','پیشاب کا کلچر — صرف اگر Urine Complete Examination خراب آئے','Urine Complete Examination میں پس سیلز زیادہ ہوں تو لازمی — کون سا جراثیم ہے اور کون سی اینٹی بائیوٹک اثر کرے گی'],
        ['cbc_m','CBC','خون کا مکمل ٹیسٹ','خون کی کمی یا جسم میں انفیکشن تو نہیں'],
        ['sugar_m','HbA1c / Blood Sugar','شوگر کا ٹیسٹ','شوگر سے کمزوری، انزال کی خرابی اور سپرم کمزور ہوتے ہیں'],
      ]},
      { st:'مرحلہ 2 — ہارمون (اگر سیمن خراب ہو)', items:[
        ['semen2','Repeat Semen Analysis (2nd time)','وہی سیمن ٹیسٹ دوسری بار — صرف اگر پہلا خراب آیا','پہلی رپورٹ خراب ہو تو 2–3 ماہ بعد تصدیق — ایک سپرم کو بن کر تیار ہونے میں تقریباً 3 ماہ لگتے ہیں، اس لیے علاج یا بیماری کا اثر رپورٹ میں 3 ماہ بعد نظر آتا ہے'],
        ['fsh_m','FSH','سپرم بنانے والا ہارمون','زیادہ ہو تو خصیہ کمزور ہے؛ کم ہو تو دماغی غدود (پچوٹری) سے حکم نہیں آ رہا'],
        ['lh_m','LH','ٹیسٹوسٹیرون بنانے کا حکم دینے والا ہارمون','FSH کے ساتھ دیکھا جاتا ہے کہ خرابی خصیے میں ہے یا دماغی غدود میں — خاص طور پر جب ٹیسٹوسٹیرون کم ہو'],
        ['testo','Total Testosterone','مردانہ ہارمون (صبح 8–10 بجے)','کم ہو تو کمزوری، خواہش کی کمی اور سپرم کم۔ نارمل تقریباً 300–1000 ng/dl۔ ⚠ کم ہو تب بھی بانجھ مرد کو ٹیسٹوسٹیرون خود نہ دیں — سپرم بننا رک جاتا ہے؛ ماہر hCG یا Clomiphene دیتا ہے'],
        ['prl_m','Prolactin','پرولیکٹن ہارمون (یہ مرد میں بھی ہوتا ہے)','جب ٹیسٹوسٹیرون کم ہو یا خواہش کم ہو — زیادہ ہو تو کمزوری اور سپرم کی کمی'],
        ['tsh_m','TSH','تھائیرائیڈ کا ٹیسٹ','مردوں میں معمول کا ٹیسٹ نہیں — صرف تھائیرائیڈ کی علامات (تھکن، وزن کی تبدیلی، گردن میں سوجن) ہوں تو']
      ]},
      { st:'مرحلہ 3 — وجہ کی تلاش', items:[
        ['us_scrotal','Scrotal Ultrasound / Doppler','خصیوں کا الٹراساؤنڈ / ڈوپلر','ویریکوسیل (خصیے کی رگوں کا پھولنا) — سپرم کی کمی کی عام وجہ؛ خصیے کا سائز اور رکاوٹ'],
        ['semen_cs','Semen Culture & Sensitivity','سیمن کلچر','سیمن میں پس سیلز زیادہ ہوں تو انفیکشن کا جراثیم معلوم کرنا'],
        ['peu','Post-Ejaculatory Urine','انزال کے بعد پیشاب کا ٹیسٹ','سیمن کی مقدار بہت کم ہو تو دیکھا جاتا ہے کہ مادہ پیچھے مثانے میں تو نہیں جا رہا'],
        ['sti_m','Chlamydia & Gonorrhea PCR (CTNG)','کلیمیڈیا، سوزاک، ٹرائیکوموناس کا ٹیسٹ (پیشاب سے) — صرف اگر بیوی میں مثبت آئے یا علامت ہو','بیوی کا ٹیسٹ منفی ہو اور مرد کو کوئی شکایت نہ ہو تو لازمی نہیں · بیوی میں مثبت ہو تو شوہر کا علاج ویسے بھی ساتھ کریں (ٹیسٹ ہو یا نہ ہو) · مرد میں جلن، عضو سے پانی/پیپ، یا سیمن/پیشاب میں پس سیلز زیادہ ہوں تو کروائیں'],
        ['asa','Anti-Sperm Antibodies (MAR test)','سپرم کے خلاف اینٹی باڈیز','سپرم آپس میں چپکے ہوں (agglutination) تو']
      ]},
      { st:'مرحلہ 4 — ماہر کے ٹیسٹ', items:[
        ['dfi','Sperm DNA Fragmentation (DFI)','سپرم کے DNA کی ٹوٹ پھوٹ','رپورٹ نارمل ہو پھر بھی حمل نہ ہو، یا بار بار حمل ضائع ہو'],
        ['karyo_m','Karyotype','کروموسوم کا ٹیسٹ','سپرم بالکل نہ ہوں (Azoospermia) یا 5 ملین/ml سے کم ہوں'],
        ['ymicro','Y-Chromosome Microdeletion','Y کروموسوم کا ٹیسٹ','Azoospermia یا سپرم 1 ملین/ml سے کم ہوں — سپرم بننے کا جینیاتی مسئلہ'],
        ['viral_m','HBsAg, Anti-HCV, HIV','ہیپاٹائٹس بی، سی اور HIV','IUI / IVF / ICSI سے پہلے لازمی']
      ]}
    ],
    f: [
      { st:'مرحلہ 1 — بنیادی ٹیسٹ (Basic)', items:[
        ['tvs','Pelvic / Transvaginal Ultrasound (TVS)','بچہ دانی اور بیضہ دانی کا الٹراساؤنڈ','رسولی (Fibroid)، سسٹ، PCOS، بچہ دانی کی بناوٹ، اور انڈوں کی تعداد (AFC)'],
        ['d2','Day 2–3 FSH, LH, Estradiol (E2)','ماہواری کے 2–3 دن کے ہارمون','انڈے بنانے والے ہارمون۔ FSH 10 سے کم بہتر؛ LH، FSH سے دگنا ہو تو PCOS کا شبہ'],
        ['amh','AMH (Anti-Müllerian Hormone)','انڈوں کا ذخیرہ','بیضہ دانی میں کتنے انڈے باقی ہیں۔ تقریباً 1–3.5 ng/ml نارمل؛ کم = ذخیرہ کم، بہت زیادہ = PCOS'],
        ['tsh_f','TSH','تھائیرائیڈ کا ٹیسٹ','تھائیرائیڈ کی خرابی سے انڈا نہیں بنتا اور حمل ضائع ہو سکتا ہے۔ حمل کے لیے 2.5 سے کم بہتر'],
        ['prl_f','Prolactin','پرولیکٹن ہارمون','زیادہ ہو تو انڈا نہیں بنتا اور ماہواری بے قاعدہ ہو جاتی ہے'],
        ['cbc_f','CBC / Hemoglobin','خون کا مکمل ٹیسٹ','خون کی کمی — حمل سے پہلے پوری ہونی چاہیے'],
        ['sugar_f','HbA1c / Blood Sugar','شوگر کا ٹیسٹ','شوگر اور انسولین کی مزاحمت PCOS کے ساتھ عام ہے'],
        ['urine_f','Urine Complete Examination','پیشاب کا ٹیسٹ (کچھ لیب Urine Complete Examination یا Urine D/R بھی لکھتی ہیں)','پہلے یہی ٹیسٹ؛ پس سیلز زیادہ آئیں تو Urine C/S لازمی — پیشاب کی نالی کا انفیکشن (پس سیلز) — حمل سے پہلے ختم ہونا ضروری'],
        ['ucs_f','Urine C/S (Culture & Sensitivity)','پیشاب کا کلچر — صرف اگر Urine Complete Examination خراب آئے','Urine Complete Examination میں پس سیلز زیادہ ہوں تو لازمی — کون سا جراثیم ہے اور کون سی اینٹی بائیوٹک اثر کرے گی'],
        ['prog21','Day-21 Progesterone (Mid-luteal)','انڈا بننے کی تصدیق کا ٹیسٹ','صرف باقاعدہ ماہواری میں — ماہواری آنے سے 7 دن پہلے (28 دن کے سائیکل میں 21واں دن)؛ بے قاعدہ ہو تو اس کی جگہ فولیکل ٹریکنگ۔ 10 ng/ml سے زیادہ = انڈا بنا اور پھٹا (Ovulation)؛ کم = انڈا نہیں بن رہا']
      ]},
      { st:'مرحلہ 2 — نالیاں اور انفیکشن (ضروری — چاہے پہلا مرحلہ ٹھیک ہو)', always:true, items:[
        ['chlamydia','Chlamydia & Gonorrhea PCR (CTNG)','کلیمیڈیا، سوزاک، ٹرائیکوموناس کا ٹیسٹ (پیشاب سے)','کلیمیڈیا، سوزاک اور ٹرائیکوموناس — جنسی انفیکشن جو اکثر بغیر علامت ہوتے ہیں اور نالیاں بند کرتے ہیں؛ Urine Complete Examination سے نہیں پکڑے جاتے · ایک میں بھی مثبت ہو تو میاں بیوی دونوں کا علاج ساتھ · HSG سے پہلے لازمی'],
        ['hvs','High Vaginal Swab (HVS)','ویجائنل سواب — صرف اگر لیکوریا، بدبو، خارش یا جلن ہو','الگ ٹیسٹ: یہ فنگس اور بدبو والا انفیکشن (Bacterial Vaginosis) پکڑتا ہے جو PCR نہیں پکڑتا · کوئی شکایت نہ ہو تو ضرورت نہیں · HSG سے پہلے انفیکشن ختم ہونا ضروری — لیکوریا، بدبو، سوزش کا جراثیم معلوم کرنا'],
        ['hsg','HSG (Hysterosalpingography)','نالیوں کا ٹیسٹ (ماہواری کے دن 7–10)','فیلوپین نالیاں کھلی ہیں یا بند، اور بچہ دانی کے اندر کی بناوٹ'],
        ['rubella','Rubella IgG','روبیلا کا ٹیسٹ','حمل سے پہلے حفاظت — منفی ہو تو ٹیکہ لگوانا']
      ]},
      { st:'مرحلہ 3 — اگر انڈا نہ بنے / PCOS', items:[
        ['follicle','Follicular Tracking','انڈے کی نشوونما کا الٹراساؤنڈ','ماہواری کے 10ویں دن سے — انڈا 18–24mm بن کر پھٹتا ہے یا نہیں'],
        ['androgen','Testosterone / DHEA-S','مردانہ ہارمون (عورت میں)','چہرے پر بال، دانے، بے قاعدہ ماہواری — PCOS کی تصدیق'],
        ['vitd','Vitamin D','وٹامن ڈی','کمی سے انڈے کی کوالٹی اور حمل ٹھہرنے پر اثر']
      ]},
      { st:'مرحلہ 4 — ماہر کے ٹیسٹ', items:[
        ['sis','Saline Sonography / 3D Ultrasound','بچہ دانی کا خاص الٹراساؤنڈ','بچہ دانی کے اندر پولیپ، پردہ (Septum) یا چپکاؤ'],
        ['hysteroscopy','Hysteroscopy','بچہ دانی کے اندر کیمرے سے معائنہ','اندر کی رکاوٹ دیکھنا اور اسی وقت ٹھیک کرنا'],
        ['laparoscopy','Laparoscopy','پیٹ میں کیمرے سے معائنہ','اینڈومیٹریوسس، نالیوں کی رکاوٹ اور چپکاؤ'],
        ['viral_f','HBsAg, Anti-HCV, HIV','ہیپاٹائٹس بی، سی اور HIV','IUI / IVF / ICSI اور حمل سے پہلے لازمی']
      ]}
    ]
  };
  const SIDE = { m:'👨 مرد (شوہر)', f:'👩 عورت (بیوی)' };
  const ALL = {}; ['m','f'].forEach(s=> TESTS[s].forEach((g, gi)=> g.items.forEach(([id, en, ur, why])=> ALL[id] = { id, en, ur, why, name: en + ' (' + ur + ')', side:s, stage:gi })));
  const esc = s=> String(s == null ? '' : s).replace(/[&<>"']/g, c=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // ---------- خرابی ← عام طور پر دی جانے والی دوائیں (معروف بین الاقوامی کمپنیاں؛ خوراک نہیں — صرف ڈاکٹر کے نسخے سے) ----------
  // ہر دوا: [اصل دوا (نمک/Generic)، [[برانڈ (بازار میں نام)، کمپنی، ملک], ...]]
  const MEDS = [
    { re:/پرولیکٹن|prolactin/i, items:[['Cabergoline',[['Caburli','Macter','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'first','ہفتے میں 1–2 بار؛ عام طور پر کئی ماہ — 4 ہفتے بعد پرولیکٹن دوبارہ چیک؛ حمل ٹھہرتے ہی ڈاکٹر سے پوچھ کر بند'],['Bromocriptine',[['Brotin','Shaigan','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'alt','روزانہ؛ عام طور پر کئی ماہ — 4 ہفتے بعد پرولیکٹن دوبارہ چیک']], note:'پرولیکٹن بہت زیادہ ہو تو دماغی غدود کا MRI بھی کروائیں' },
    { re:/انڈا نہ|انڈا نہیں|اوویولیشن|ovulation|PCOS|پی سی او/i, items:[['Letrozole',[['Femara','Novartis Pakistan','پاکستان میں عام ملتی ہے']],'first','ہر ماہ صرف 5 دن (ماہواری کے دن 3 سے 7)؛ زیادہ سے زیادہ 3–6 ماہ، ہر ماہ فولیکل ٹریکنگ کے ساتھ'],['Clomiphene Citrate',[['Clomid','Pacific Pharma','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'alt','ہر ماہ صرف 5 دن (ماہواری کے دن 2 سے 6)؛ زندگی میں کل زیادہ سے زیادہ 6 ماہ'],['Metformin',[['Glucophage','Martin Dow / Merck Pakistan','پاکستان میں عام ملتی ہے']],'add','روزانہ، لگاتار 3–6 ماہ — پھر شوگر/انسولین دیکھ کر']], note:'Glucophage ہر عورت کو نہیں — صرف اگر PCOS کے ساتھ انسولین مزاحمت ہو: وزن زیادہ، پیٹ پر چربی، گردن پر کالی جلد، یا HbA1c 5.7٪ سے زیادہ / OGTT خراب۔ انڈا بننے کی دوا کے ساتھ فولیکل ٹریکنگ ضروری' },
    { re:/پروجیسٹرون|progesterone|لیوٹیل/i, items:[['Dydrogesterone',[['Duphaston','Abbott Pakistan','پاکستان میں عام ملتی ہے']],'first','ہر ماہ تقریباً 10 دن (ماہواری کے دن 15 سے 25) — یا ڈاکٹر کے مطابق'],['Micronized Progesterone',[['Utrogestan','AGP / Galaxy','پاکستان میں عام ملتی ہے']],'alt','ہر ماہ تقریباً 10–14 دن (انڈا پھٹنے کے بعد) — یا ڈاکٹر کے مطابق']], note:'' },
    { re:/تھائیرائیڈ کم|ہائپو تھائیرائیڈ|hypothyroid|TSH زیادہ/i, items:[['Levothyroxine',[['Thyroxine','GSK Pakistan','پاکستان میں عام ملتی ہے'],['Euthyrox','Martin Dow / Merck Pakistan','پاکستان میں عام ملتی ہے']],'first','روزانہ، لمبے عرصے تک — 6–8 ہفتے بعد TSH دوبارہ']], note:'' },
    { re:/تھائیرائیڈ زیادہ|ہائپر تھائیرائیڈ|hyperthyroid/i, items:[['Carbimazole',[['Neo-Mercazole','Ray Pharma','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'first','کئی ماہ — ہر 4–6 ہفتے ٹیسٹ، ماہر کی نگرانی میں']], note:'' },
    { re:/پیشاب.*(انفیکشن|پس)|پس سیلز|UTI|urine/i, items:[['Co-amoxiclav',[['Augmentin','GSK Pakistan','پاکستان میں عام ملتی ہے']],'first','عام طور پر 5–7 دن (کورس پورا کریں)'],['Ciprofloxacin',[['Novidat','Sami Pharma','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'alt','عام طور پر 3–7 دن — حمل کی کوشش کے مہینے میں نہ دیں']], note:'پہلے Urine C/S (کلچر) کروائیں — اینٹی بائیوٹک اسی رپورٹ کے مطابق' },
    { re:/کلیمیڈیا|chlamydia/i, items:[['Doxycycline',[['Vibramycin','Pfizer Pakistan','پاکستان میں عام ملتی ہے']],'first','7 دن — میاں بیوی دونوں ساتھ'],['Azithromycin',[['Azomax','Novartis Pakistan','پاکستان میں عام ملتی ہے']],'alt','صرف ایک دن (ایک ہی بار) — حمل میں یہی']], note:'میاں بیوی دونوں کا علاج ساتھ · ختم ہونے کے 7 دن بعد تک ہمبستری نہیں · 3 ماہ بعد دوبارہ ٹیسٹ · حمل میں Vibramycin نہیں' },
    { re:/سوزاک|gonorr/i, items:[['Ceftriaxone',[['Rocephin','Roche Pakistan','پاکستان میں عام ملتی ہے']],'first','صرف ایک بار (ٹیکہ)']], note:'میاں بیوی دونوں کا علاج ساتھ · کلیمیڈیا کا ٹیسٹ نہ ہوا ہو یا مثبت ہو تو ساتھ Vibramycin 7 دن · ٹیکہ کلینک میں' },
    { re:/فنگس|کینڈیڈا|candida|خمیری/i, items:[['Fluconazole',[['Diflucan','Pfizer Pakistan','پاکستان میں عام ملتی ہے']],'first','صرف ایک بار'],['Clotrimazole',[['Canesten','Bayer Pakistan','پاکستان میں عام ملتی ہے']],'alt','1–6 دن — حمل میں یہی']], note:'شوہر کا علاج صرف اگر اسے خارش/لالی ہو · حمل میں Diflucan نہیں' },
    { re:/ویجائنل|لیکوریا|بیکٹیریل ویجائنوسس|ٹرائیکو/i, items:[['Metronidazole',[['Flagyl','Sanofi Pakistan','پاکستان میں عام ملتی ہے']],'first','7 دن — دوران علاج شوہر بھی ساتھ'],['Clotrimazole',[['Canesten','Bayer Pakistan','پاکستان میں عام ملتی ہے']],'fungal','اندرونی گولی/کریم 3–6 دن']], note:'Canesten فنگس کے لیے۔ میاں بیوی دونوں کا علاج ساتھ' },
    { re:/سیمن.*(انفیکشن|پس)|لیوکو/i, items:[['Doxycycline',[['Vibramycin','Pfizer Pakistan','پاکستان میں عام ملتی ہے']],'first','عام طور پر 2–4 ہفتے (سیمن کلچر کے مطابق)']], note:'سیمن کلچر کے مطابق' },
    { re:/سپرم.*(کمی|کم)|اولیگو|oligo|استھینو|حرکت کم|بناوٹ|ٹیراٹو/i, items:[['L-Carnitine + Acetyl-L-Carnitine',[['YTiG-Mi','CCL','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'first','روزانہ کم از کم 3 ماہ (بہتر 6 ماہ) — سپرم 3 ماہ میں تیار ہوتے ہیں'],['Clomiphene Citrate',[['Clomid','Pacific Pharma','پاکستانی کمپنی — پاکستان میں عام ملتی ہے']],'add','3–6 ماہ — صرف ماہر کی نگرانی میں']], note:'Clomid صرف ماہر کے مشورے سے۔ ⚠ ٹیسٹوسٹیرون کی گولی/ٹیکہ ہرگز نہیں — اس سے سپرم اور کم ہو جاتے ہیں' },
    { re:/ٹیسٹوسٹیرون کم|low testosterone|ہائپو گونیڈ/i, items:[['hCG (injection)',[['Pregnyl','Organon','پاکستان میں عام ملتی ہے']],'first','کئی ماہ — صرف ماہر کی نگرانی میں']], note:'⚠ بانجھ پن میں ٹیسٹوسٹیرون خود نہ دیں — سپرم بننا رک جاتا ہے' },
    { re:/شوگر|ذیابیطس|diabet/i, items:[['Metformin',[['Glucophage','Martin Dow / Merck Pakistan','پاکستان میں عام ملتی ہے']],'first','روزانہ، لمبے عرصے تک — ڈاکٹر کے مطابق']], note:'' },
    { re:/خون کی کمی|ہیموگلوبن|anemi/i, items:[['Iron + Folic Acid',[['Fefol','GSK Pakistan','پاکستان میں عام ملتی ہے'],['Ferrograd-Folic','Abbott Pakistan','پاکستان میں عام ملتی ہے']],'first','روزانہ تقریباً 3 ماہ — 4 ہفتے بعد Hb دوبارہ']], note:'' },
    { re:/وٹامن ڈی|vitamin d/i, items:[['Cholecalciferol (Vitamin D3)',[],'first','8–12 ہفتے — پھر 3 ماہ بعد دوبارہ ٹیسٹ']], note:'' }
  ];
  // جہاں دوا سے فائدہ نہیں — صرف مشورہ
  const ADVICE = [
    { re:/ازو سپرمیا|azoospermia|سپرم صفر|سپرم نہیں/i, t:'ماہرِ امراضِ مردانہ (Urologist / Andrologist) سے رجوع — وجہ کے مطابق ہارمون، سرجری یا TESA' },
    { re:/ویریکوسیل|varicocele/i, t:'سرجری (Varicocelectomy) — یورولوجسٹ سے رجوع' },
    { re:/AMH کم|ذخیرہ کم|FSH زیادہ/i, t:'دوا سے انڈوں کا ذخیرہ نہیں بڑھتا — جلد ماہرِ بانجھ پن (IVF) سے رجوع' },
    { re:/نالیاں بند|نالی بند|tubal|HSG خراب/i, t:'لیپرو / ہسٹرو اسکوپی یا IVF — ماہر سے رجوع' }
  ];
  // عام معیاری طریقۂ استعمال (پیکٹ/معیاری رہنما اصول کے مطابق) — اصل خوراک ڈاکٹر مریض دیکھ کر طے کرے
  // استعمال کا طریقہ — ایک نظر میں: [گولی/طاقت، ایک وقت میں کتنی، دن میں کتنی بار / کب، کھانا، کتنے دن، دوبارہ ٹیسٹ/نوٹ]
  const HOW = {
    'Caburli':        ['0.5mg گولی', 'آدھی گولی', 'ہفتے میں 2 بار (پیر، جمعرات) — رات', 'کھانے کے بعد', 'کئی ماہ', '4 ہفتے بعد Prolactin · حمل ٹھہرتے ہی ڈاکٹر سے پوچھ کر بند'],
    'Brotin':        ['2.5mg گولی', 'پہلا ہفتہ آدھی، پھر ایک', 'پہلا ہفتہ رات ایک بار، پھر دن میں 2 بار', 'کھانے کے ساتھ', 'کئی ماہ', '4 ہفتے بعد Prolactin'],
    'Femara':          ['2.5mg گولی', 'ایک گولی', 'دن میں ایک بار', 'پہلے یا بعد', 'ہر ماہ صرف 5 دن (ماہواری کے دن 3 سے 7)', 'زیادہ سے زیادہ 3–6 ماہ · ہر ماہ فولیکل ٹریکنگ'],
    'Clomid':          ['50mg گولی', 'ایک گولی', 'دن میں ایک بار', 'پہلے یا بعد', 'ہر ماہ صرف 5 دن (ماہواری کے دن 2 سے 6)', 'زندگی میں کل زیادہ سے زیادہ 6 ماہ'],
    'Glucophage':      ['500mg گولی', 'ایک گولی', 'پہلا ہفتہ رات ایک بار، پھر دن میں 2 بار (ناشتہ، رات)', 'کھانے کے ساتھ — خالی پیٹ نہیں', '3–6 ماہ', '3 ماہ بعد شوگر/HbA1c'],
    'Duphaston':       ['10mg گولی', 'ایک گولی', 'دن میں 2 بار (صبح، رات)', 'پہلے یا بعد', 'ماہواری کے دن 15 سے 25 (10 دن)', 'ڈاکٹر کے مطابق ہر ماہ'],
    'Utrogestan':      ['200mg کیپسول', 'ایک کیپسول', 'دن میں ایک بار — رات سوتے وقت', '—', 'انڈا پھٹنے کے بعد 10–14 دن', ''],
    'Thyroxine':        ['گولی (25/50/100mcg)', 'ایک گولی', 'دن میں ایک بار — صبح', 'نہار منہ، ناشتے سے 30–60 منٹ پہلے', 'لمبے عرصے تک', '6–8 ہفتے بعد TSH · مقدار ڈاکٹر طے کرے'],
    'Euthyrox':        ['گولی (25/50/100mcg)', 'ایک گولی', 'دن میں ایک بار — صبح', 'نہار منہ، ناشتے سے 30–60 منٹ پہلے', 'لمبے عرصے تک', '6–8 ہفتے بعد TSH · مقدار ڈاکٹر طے کرے'],
    'Neo-Mercazole':   ['گولی', 'ماہر کے مطابق', 'ماہر کے مطابق', '—', 'کئی ماہ', 'ہر 4–6 ہفتے ٹیسٹ'],
    'Augmentin':       ['625mg گولی', 'ایک گولی', 'دن میں 3 بار (ہر 8 گھنٹے)', 'کھانے کے شروع میں', '5–7 دن', 'کورس پورا کریں'],
    'Novidat':        ['500mg گولی', 'ایک گولی', 'دن میں 2 بار (ہر 12 گھنٹے)', 'دودھ/کیلشیم کے ساتھ نہیں', '3–7 دن', 'حمل کی کوشش والے ماہ نہیں'],
    'Flagyl':          ['400mg / 500mg گولی', 'ایک گولی (مرد ٹرائیکو: 4 گولیاں ایک ساتھ)', 'دن میں 2–3 بار (مرد ٹرائیکو: صرف ایک بار)', 'کھانے کے بعد', '7 دن', 'نشہ/شراب ہرگز نہیں · شوہر بھی ساتھ'],
    'Canesten':        ['500mg اندرونی گولی / کریم', 'ایک', 'رات سوتے وقت', '—', 'گولی: ایک بار · کریم: 6 راتیں', 'حمل میں یہی'],
    'Vibramycin':      ['100mg کیپسول', 'ایک کیپسول', 'دن میں 2 بار (صبح، رات)', 'کھانے کے بعد، پورا گلاس پانی — لیٹنے سے پہلے نہیں', 'کلیمیڈیا: 7 دن · سیمن: 2–4 ہفتے', 'حمل میں نہیں'],
    'Azomax':       ['500mg گولی', '2 گولیاں ایک ساتھ (1 گرام)', 'صرف ایک بار', 'پہلے یا بعد', 'ایک دن', 'حمل میں یہی'],
    'Rocephin':        ['500mg ٹیکہ', 'ایک ٹیکہ (کولہے میں)', 'صرف ایک بار', '—', 'ایک دن', 'کلینک/ڈاکٹر لگائے'],
    'Diflucan':        ['150mg کیپسول', 'ایک کیپسول', 'صرف ایک بار', 'پہلے یا بعد', 'ایک دن', 'حمل میں نہیں'],
    'YTiG-Mi':    ['ساشے', 'ایک ساشے (پانی/جوس میں)', 'دن میں 1–2 بار (پیکٹ/ڈاکٹر کے مطابق)', 'کھانے کے ساتھ', 'کم از کم 3 ماہ (بہتر 6)', '3 ماہ بعد Semen Analysis'],
    'Pregnyl':         ['ٹیکہ', 'ماہر کے مطابق', 'ماہر کے مطابق', '—', 'کئی ماہ', 'صرف ماہر کی نگرانی میں'],
    'Fefol':           ['کیپسول', 'ایک کیپسول', 'دن میں ایک بار', 'کھانے سے پہلے — چائے کے ساتھ نہیں', 'تقریباً 3 ماہ', '4 ہفتے بعد Hb'],
    'Ferrograd-Folic': ['گولی', 'ایک گولی', 'دن میں ایک بار — ناشتے سے پہلے', 'چائے کے ساتھ نہیں', 'تقریباً 3 ماہ', '4 ہفتے بعد Hb']
  };
  const DOSEMG = {"Caburli": "0.25mg (آدھی گولی)", "Brotin": "پہلا ہفتہ 1.25mg، پھر 2.5mg", "Femara": "2.5mg", "Clomid": "50mg", "Glucophage": "500mg", "Duphaston": "10mg", "Utrogestan": "200mg", "Thyroxine": "25–100mcg (TSH کے مطابق)", "Euthyrox": "25–100mcg (TSH کے مطابق)", "Neo-Mercazole": "ماہر کے مطابق", "Augmentin": "625mg", "Novidat": "500mg", "Flagyl": "عورت 500mg · مرد (ٹرائیکو) 2000mg ایک بار", "Canesten": "500mg (اندرونی گولی)", "Vibramycin": "100mg", "Azomax": "1000mg (1 گرام)", "Rocephin": "500mg", "Diflucan": "150mg", "YTiG-Mi": "ایک ساشے", "Pregnyl": "ماہر کے مطابق", "Fefol": "ایک کیپسول", "Ferrograd-Folic": "ایک گولی"};
  const HOWG = { 'Cholecalciferol (Vitamin D3)': ['50,000 IU کیپسول/ساشے (ایک بار میں 50,000 IU)', 'ایک', 'ہفتے میں ایک بار', 'کھانے کے ساتھ', '8 ہفتے، پھر مہینے میں ایک', '3 ماہ بعد Vitamin D'] };
  const howTable = (h, mg)=> `<table class="bj-howt">
      <tr><th>💊 گولی (پیکٹ پر)</th><td>${esc(h[0])}</td></tr>
      ${mg ? `<tr class="bj-mg"><th>⚖ ایک بار میں کتنے mg</th><td><b>${esc(mg)}</b></td></tr>` : ''}
      <tr><th>🔢 کتنی گولی</th><td>${esc(h[1])}</td></tr>
      <tr><th>🕐 کب / کتنی بار</th><td><b>${esc(h[2])}</b></td></tr>
      <tr><th>🍽 کھانا</th><td>${esc(h[3])}</td></tr>
      <tr><th>📅 کتنے دن</th><td><b>${esc(h[4])}</b></td></tr>
      ${h[5] ? `<tr><th>📌 نوٹ</th><td>${esc(h[5])}</td></tr>` : ''}</table>`;
  function treatHtml(list){
    // ایک دوا کا خانہ: صرف برانڈ، کمپنی اور دن (اصل نمک کا نام نہیں)
    // پاکستان میں آسانی سے ملنے والے برانڈ (وہی دوا، وہی طاقت) — اوپر والا برانڈ نہ ملے تو یہ لیں
    const PKB = {
      'Cabergoline': 'Cabergo (Cell Labs)، Dostinex (Pfizer — مہنگی، کم ملتی ہے)',
      'Bromocriptine': 'Bromicon (Helicon)',
      'Letrozole': 'Lezra (Excel Healthcare)، Letocor (High-Q)',
      'Clomiphene Citrate': 'Clocit (ICI Pakistan)',
      'Dydrogesterone': 'Dufogen (Martin Dow)',
      'Micronized Progesterone': 'Progesvin (Searle)، Microgest (Renata)',
      'Carbimazole': 'Carbizole (Pharmedic)',
      'L-Carnitine + Acetyl-L-Carnitine': 'Spore-X (Getz Pharma)، Proxeed Plus (اٹلی — بہت مہنگی)',
      'hCG (injection)': 'Presage، Pubergen'
    };
    // ہر برانڈ صاف خانوں میں: دوا کا نام / کمپنی / کہاں ملتی ہے
    const brandCard = (b, co, cn)=> `<table class="bj-bt"><tr><th>💊 دوا کا نام</th><td><b class="bj-brand" dir="ltr">${esc(b)}</b></td></tr>
        ${co ? `<tr><th>🏭 کمپنی</th><td><b class="bj-co" dir="ltr">${esc(co)}</b>${/پاکستانی کمپنی/.test(cn || '') ? ' <small>(پاکستانی کمپنی)</small>' : ''}</td></tr>` : ''}
        ${cn ? `<tr><th>🛒 ملتی ہے؟</th><td>${esc(String(cn).replace(/^پاکستانی کمپنی\s*—\s*/, ''))}</td></tr>` : ''}</table>`;
    const pkAlts = g=> (PKB[g] || '').split(/\s*،\s*(?![^()]*\))/).filter(Boolean).map(x=>{
      const m = x.match(/^(.+?)\s*\(([^)—]+?)(?:\s*—\s*([^)]*))?\)\s*$/);
      return m ? [m[1], m[2], m[3] || ''] : [x, '', ''];
    });
    const medBox = ([g, brands, role, days], tag)=> `<div class="bj-med">${tag || ''}
        ${brands.length ? brands.map(([b, co, cn])=> brandCard(b, co, cn)).join('') : brandCard(g, '', '')}
        ${PKB[g] ? `<div class="bj-altp"><div class="bj-altt">🔁 اوپر والی نہ ملے تو یہی دوا ان ناموں سے بھی ملتی ہے:</div><table class="bj-bt alt"><tr><th>دوا کا نام</th><th>کمپنی</th></tr>${pkAlts(g).map(([b, co, n])=> `<tr><td><b dir="ltr">${esc(b)}</b>${n ? `<div class="bj-an">${esc(n)}</div>` : ''}</td><td dir="ltr">${esc(co || '—')}</td></tr>`).join('')}</table></div>` : ''}
        ${(HOW[(brands[0] || [])[0]] || HOWG[g]) ? howTable(HOW[(brands[0] || [])[0]] || HOWG[g], DOSEMG[(brands[0] || [])[0]]) : (days ? `<div class="bj-days">⏱ <span class="bj-lb">کتنے دن:</span> ${esc(days)}</div>` : '')}
      </div>`;
    return `<ol class="bj-tl">${list.map(x=>{
      const ms = MEDS.filter(m=> m.re.test(x)), ad = ADVICE.filter(a=> a.re.test(x));
      const meds = ms.map(m=>{
        const main = m.items.filter(i=> i[2] !== 'alt'), alts = m.items.filter(i=> i[2] === 'alt');
        const tag = r=> r === 'add' ? '<span class="bj-role add">➕ ساتھ میں — ہر مریض کو نہیں، صرف نیچے لکھی حالت میں</span>' : r === 'fungal' ? '<span class="bj-role add">➕ صرف فنگس (سفید دہی جیسا پانی) ہو تو</span>' : '';
        const altBox = alts.length ? `<details class="bj-tdet bj-alt"><summary>اگر یہ دوا نہ ملے یا راس نہ آئے — متبادل دیکھیں (${alts.length})</summary>${alts.map(i=> medBox(i, '')).join('')}<div class="bj-hint" style="padding:0 8px 6px;">متبادل پہلی دوا کی جگہ — دونوں ساتھ نہیں</div></details>` : '';
        // متبادل کی تکون پہلی پسند والی دوا کے فوراً نیچے
        let used = false;
        return main.map(i=>{ let h = medBox(i, tag(i[2])); if(!used && i[2] === 'first'){ h += altBox; used = true; } return h; }).join('') + (used ? '' : altBox)
          + (m.note ? `<div class="bj-mnote">${esc(m.note)}</div>` : '');
      }).join('');
      const adv = ad.map(a=> `<div class="bj-mnote">👨‍⚕️ ${esc(a.t)}</div>`).join('');
      return `<li><b>${esc(x)}</b>${meds || adv ? `<div class="bj-meds">${meds}${adv}</div>` : ''}</li>`;
    }).join('')}</ol>
    <div class="bj-rx">⚠ یہ دوائیں عام طور پر ڈاکٹر دیتے ہیں — صرف مستند ڈاکٹر کے نسخے سے۔ طریقہ اور دن عام معیاری مقدار ہیں — اصل خوراک اور مدت ڈاکٹر مریض کا وزن، رپورٹ اور ردِعمل دیکھ کر طے کرے۔ حمل ٹھہرنے کا شبہ ہو تو کوئی دوا ڈاکٹر سے پوچھے بغیر جاری نہ رکھیں۔</div>`;
  }

  // ---------- ہر ٹیسٹ کی تفصیل: کس چیز سے، کب، کہاں، تیاری ----------
  const LAB = 'کسی بھی معتبر (کمپیوٹرائزڈ) لیبارٹری سے';
  const INFO = {
    semen:     ['🧪 مادہ منویہ (سیمن) — لیب کے صاف ڈبے میں ہاتھ سے نکال کر', '2 سے 5 دن پرہیز کے بعد؛ نمونہ 1 گھنٹے کے اندر لیب پہنچے (بہتر لیب ہی میں دیں)', LAB + ' — Andrology / Semen lab', 'پرہیز کے دن پورے کریں؛ کنڈوم یا تیل/کریم استعمال نہ کریں؛ بخار کے بعد 3 ماہ رک کر'],
    urine_m:   ['🧪 پیشاب', 'صبح کا پہلا پیشاب بہترین، مگر لازمی نہیں — دن کا کوئی بھی تازہ پیشاب چل جاتا ہے', LAB, 'پہلے جگہ پانی سے دھو لیں · شروع کا تھوڑا پیشاب نیچے گرا دیں، درمیان والا صاف ڈبے میں (Midstream) · نمونہ 1 گھنٹے کے اندر لیب پہنچے'],
    cbc_m:     ['🩸 خون (بازو کی رگ سے) — اس میں شوگر شامل نہیں، شوگر الگ ٹیسٹ ہے', 'کسی بھی وقت — شوگر کے ساتھ ایک ہی سوئی/نمونے سے', LAB, 'کوئی خاص تیاری نہیں'],
    sugar_m:   ['🩸 صرف خون — شوگر کے لیے پیشاب کا ٹیسٹ ضروری نہیں', 'HbA1c کسی بھی وقت؛ Fasting Sugar کے لیے صبح خالی پیٹ', LAB, 'Fasting کے لیے 8–10 گھنٹے کچھ نہ کھائیں (پانی ٹھیک)'],
    semen2:    ['🧪 مادہ منویہ (سیمن)', 'پہلی رپورٹ کے 2–3 ماہ بعد', LAB, 'پہلی بار جیسی تیاری — 2 سے 5 دن پرہیز'],
    fsh_m:     ['🩸 خون', 'صبح 8 سے 10 بجے کے درمیان بہتر', LAB, 'کوئی خاص تیاری نہیں'],
    lh_m:      ['🩸 خون', 'صبح 8 سے 10 بجے (FSH کے ساتھ ایک ہی نمونے میں)', LAB, 'کوئی خاص تیاری نہیں'],
    testo:     ['🩸 خون', 'صبح 8 سے 10 بجے لازمی (دن میں کم آتا ہے)؛ کم آئے تو دوبارہ', LAB, 'رات کی نیند پوری ہو؛ صبح خالی پیٹ بہتر'],
    prl_m:     ['🩸 خون', 'صبح، جاگنے کے 2–3 گھنٹے بعد', LAB, 'ٹیسٹ سے پہلے آرام سے 15–20 منٹ بیٹھیں؛ رات کو جنسی عمل نہ کریں'],
    tsh_m:     ['🩸 خون', 'کسی بھی وقت (صبح بہتر)', LAB, 'تھائیرائیڈ کی گولی ٹیسٹ کے بعد لیں'],
    us_scrotal:['📡 الٹراساؤنڈ (ڈوپلر) — خصیوں پر', 'کسی بھی دن', 'ریڈیالوجی / الٹراساؤنڈ سینٹر سے (Color Doppler والا)', 'کوئی خاص تیاری نہیں؛ کھڑے ہو کر بھی دیکھا جاتا ہے (ویریکوسیل)'],
    semen_cs:  ['🧪 مادہ منویہ (سیمن) کلچر', 'سیمن میں پس سیلز زیادہ ہوں تو', LAB + ' — رپورٹ 3–5 دن میں', 'اینٹی بائیوٹک شروع کرنے سے پہلے نمونہ دیں'],
    peu:       ['🧪 انزال کے فوراً بعد کا پیشاب', 'سیمن کی مقدار بہت کم ہو تو', LAB, 'پہلے پیشاب کر کے مثانہ خالی کریں، پھر انزال، پھر فوراً پیشاب کا نمونہ'],
    asa:       ['🧪 مادہ منویہ (MAR test) یا خون', 'سیمن میں سپرم آپس میں چپکے ہوں تو', 'بڑی لیبارٹری / IVF سینٹر سے', 'سیمن والی تیاری'],
    dfi:       ['🧪 مادہ منویہ (سیمن)', 'ماہر کے کہنے پر', 'IVF سینٹر / بڑی Andrology لیب سے', '2 سے 5 دن پرہیز'],
    karyo_m:   ['🩸 خون', 'کسی بھی وقت', 'بڑی لیبارٹری (Genetics) سے — رپورٹ 2–3 ہفتے', 'کوئی خاص تیاری نہیں'],
    ymicro:    ['🩸 خون', 'کسی بھی وقت', 'بڑی لیبارٹری (Genetics / PCR) سے', 'کوئی خاص تیاری نہیں'],
    viral_m:   ['🩸 خون', 'IUI / IVF سے پہلے', LAB, 'کوئی خاص تیاری نہیں'],
    tvs:       ['📡 الٹراساؤنڈ — اندرونی (Transvaginal) یا پیٹ پر', 'ماہواری کے دن 2 سے 5 (انڈوں کی تعداد AFC کے لیے)', 'لیڈی گائناکالوجسٹ / الٹراساؤنڈ سینٹر سے', 'اندرونی کے لیے مثانہ خالی؛ پیٹ والے کے لیے مثانہ بھرا ہوا (پانی پی کر)'],
    d2:        ['🩸 خون', 'ماہواری شروع ہونے کے دوسرے یا تیسرے دن لازمی', LAB, 'صبح بہتر؛ ہارمون کی گولیاں چل رہی ہوں تو ڈاکٹر کو بتائیں'],
    amh:       ['🩸 خون', 'ماہواری کے کسی بھی دن', LAB, 'کوئی خاص تیاری نہیں'],
    tsh_f:     ['🩸 خون', 'کسی بھی وقت (صبح بہتر)', LAB, 'تھائیرائیڈ کی گولی ٹیسٹ کے بعد لیں'],
    prl_f:     ['🩸 خون', 'صبح، جاگنے کے 2–3 گھنٹے بعد؛ ماہواری کے شروع کے دنوں میں بہتر', LAB, 'ٹیسٹ سے پہلے 15–20 منٹ آرام سے بیٹھیں؛ چھاتی کو نہ دبائیں'],
    cbc_f:     ['🩸 خون — اس میں شوگر شامل نہیں، شوگر الگ ٹیسٹ ہے', 'کسی بھی وقت — شوگر کے ساتھ ایک ہی سوئی/نمونے سے', LAB, 'کوئی خاص تیاری نہیں'],
    sugar_f:   ['🩸 صرف خون — شوگر کے لیے پیشاب کا ٹیسٹ ضروری نہیں', 'HbA1c کسی بھی وقت؛ Fasting Sugar صبح خالی پیٹ · PCOS کا شک ہو تو بہترین: 2 گھنٹے والا OGTT (75g گلوکوز پی کر)', LAB, 'Fasting / OGTT کے لیے 8–10 گھنٹے کچھ نہ کھائیں (پانی ٹھیک)'],
    ucs_m:     ['🧪 پیشاب — جراثیم سے پاک (Sterile) ڈبے میں', 'صرف اگر Urine Complete Examination خراب آئے · اینٹی بائیوٹک شروع کرنے سے پہلے · رپورٹ 2–3 دن میں', LAB, 'لیب سے Sterile ڈبہ لیں · صفائی کے بعد درمیان والا پیشاب · ڈبے کے اندر ہاتھ نہ لگائیں · 1 گھنٹے میں لیب'],
    ucs_f:     ['🧪 پیشاب — جراثیم سے پاک (Sterile) ڈبے میں', 'صرف اگر Urine Complete Examination خراب آئے · اینٹی بائیوٹک شروع کرنے سے پہلے · رپورٹ 2–3 دن میں', LAB, 'لیب سے Sterile ڈبہ لیں · صفائی کے بعد درمیان والا پیشاب · ڈبے کے اندر ہاتھ نہ لگائیں · 1 گھنٹے میں لیب'],
    urine_f:   ['🧪 پیشاب', 'صبح کا پہلا پیشاب بہترین، مگر لازمی نہیں — دن کا کوئی بھی تازہ پیشاب چل جاتا ہے · ماہواری کے دنوں میں نہیں', LAB, 'پہلے آگے سے پیچھے کی طرف پانی سے صاف کریں (لیکوریا ملنے سے پس سیلز غلط زیادہ آ جاتے ہیں) · شروع کا تھوڑا پیشاب نیچے گرا دیں، درمیان والا صاف ڈبے میں · نمونہ 1 گھنٹے کے اندر لیب پہنچے'],
    prog21:    ['🩸 خون', 'ماہواری آنے سے 7 دن پہلے (28 دن کے سائیکل میں 21واں دن)', LAB, 'سائیکل لمبا ہو تو دن ڈاکٹر سے پوچھیں'],
    hvs:       ['🧫 ویجائنا سے روئی (Swab) کا نمونہ', 'ماہواری کے دنوں کے علاوہ', 'لیڈی ڈاکٹر نمونہ لے کر لیب بھیجے', '2 دن پہلے سے اندرونی دوا/دھلائی نہ کریں؛ اینٹی بائیوٹک سے پہلے'],
    chlamydia: ['🧪 پیشاب — شروع والا (First-void)، Urine Complete Examination والا درمیانی نہیں', 'صبح کا پہلا پیشاب، یا 2 گھنٹے روک کر · اینٹی بائیوٹک سے پہلے · رپورٹ 2–4 دن', 'صرف بڑی لیب میں ہوتا ہے: Chughtai Lab (ٹیسٹ کا نام CTNG)، IDC اسلام آباد، شوکت خانم، آغا خان — چھوٹی لیب میں نہیں۔ لیب والے کو کہیں: «Chlamydia اور Gonorrhea کا PCR، پیشاب سے»۔ ⚠ Chlamydia IgG / IgM (خون والا) ٹیسٹ نہ کروائیں — وہ پرانا انفیکشن بھی مثبت دکھاتا ہے۔ ٹرائیکوموناس عورت میں HVS (wet mount) سے اور مرد میں Urine Complete Examination سے بھی دیکھا جاتا ہے', 'صفائی نہ کریں · شروع کا پہلا 20–30 ml ڈبے میں، باقی ٹوائلٹ میں · 1–2 گھنٹے میں لیب · عورت: ماہواری میں نہیں؛ شکایت ہو تو ویجائنل سواب زیادہ درست'],
    sti_m:     ['🧪 پیشاب — شروع والا (First-void)، Urine Complete Examination والا درمیانی نہیں', 'صبح کا پہلا پیشاب، یا 2 گھنٹے روک کر · اینٹی بائیوٹک سے پہلے · رپورٹ 2–4 دن', 'صرف بڑی لیب میں ہوتا ہے: Chughtai Lab (ٹیسٹ کا نام CTNG)، IDC اسلام آباد، شوکت خانم، آغا خان — چھوٹی لیب میں نہیں۔ لیب والے کو کہیں: «Chlamydia اور Gonorrhea کا PCR، پیشاب سے»۔ ⚠ Chlamydia IgG / IgM (خون والا) ٹیسٹ نہ کروائیں — وہ پرانا انفیکشن بھی مثبت دکھاتا ہے۔ ٹرائیکوموناس عورت میں HVS (wet mount) سے اور مرد میں Urine Complete Examination سے بھی دیکھا جاتا ہے', 'صفائی نہ کریں · شروع کا پہلا 20–30 ml ڈبے میں، باقی ٹوائلٹ میں · 1–2 گھنٹے میں لیب · عورت: ماہواری میں نہیں؛ شکایت ہو تو ویجائنل سواب زیادہ درست'],
    hsg:       ['☢ ایکسرے (رنگ ڈال کر) — نالیوں کا', 'ماہواری ختم ہونے کے بعد دن 7 سے 10 (حمل کے امکان سے پہلے)', 'ریڈیالوجی سینٹر — لیڈی ڈاکٹر کے ساتھ', 'اس مہینے ماہواری کے بعد سے ہمبستری نہ کریں؛ ڈاکٹر کے کہنے پر درد کی گولی پہلے'],
    rubella:   ['🩸 خون', 'کسی بھی وقت (حمل سے پہلے)', LAB, 'کوئی خاص تیاری نہیں'],
    follicle:  ['📡 الٹراساؤنڈ (اندرونی بہتر) — کئی بار', 'ماہواری کے دن 9–10 سے شروع، ہر 2–3 دن بعد، انڈا پھٹنے تک', 'لیڈی گائناکالوجسٹ / الٹراساؤنڈ سینٹر', 'مثانہ خالی'],
    androgen:  ['🩸 خون', 'ماہواری کے دن 2 سے 5، صبح', LAB, 'کوئی خاص تیاری نہیں'],
    vitd:      ['🩸 خون', 'کسی بھی وقت', LAB, 'کوئی خاص تیاری نہیں'],
    sis:       ['📡 الٹراساؤنڈ (بچہ دانی میں نمکین پانی ڈال کر) / 3D', 'ماہواری ختم ہونے کے بعد دن 6 سے 10', 'لیڈی گائناکالوجسٹ / بڑا الٹراساؤنڈ سینٹر', 'ہمبستری سے پرہیز (اس مہینے)'],
    hysteroscopy:['🔭 بچہ دانی کے اندر کیمرا (چھوٹا آپریشن)', 'ماہواری ختم ہونے کے بعد دن 6 سے 10', 'گائناکالوجسٹ — ہسپتال میں', 'ڈاکٹر کے مطابق خالی پیٹ؛ بے ہوشی دی جا سکتی ہے'],
    laparoscopy: ['🔭 پیٹ میں کیمرا (آپریشن، بے ہوشی میں)', 'ماہواری کے بعد، ڈاکٹر کی تاریخ پر', 'گائناکالوجسٹ — ہسپتال میں', 'خالی پیٹ؛ ایک دن ہسپتال'],
    viral_f:   ['🩸 خون', 'IUI / IVF اور حمل سے پہلے', LAB, 'کوئی خاص تیاری نہیں']
  };
  // ---------- نارمل حد (بالغ؛ لیب کے طریقے سے تھوڑا فرق ہو سکتا ہے — رپورٹ پر لکھی حد کو ترجیح) ----------
  const SEMEN_N = 'مقدار 1.4 ml یا زیادہ · تعداد 16 ملین/ml یا زیادہ · کل سپرم 39 ملین+ · کل حرکت 42٪+ · آگے بڑھنے والی حرکت 30٪+ · صحیح بناوٹ 4٪+ · زندہ 54٪+ · pH 7.2+ · پس سیلز 1 ملین/ml سے کم (WHO 2021)';
  const NORMAL = {
    semen: SEMEN_N, semen2: SEMEN_N,
    ucs_m: 'No growth (کوئی جراثیم نہیں) — جراثیم اُگے تو S (Sensitive) والی اینٹی بائیوٹک',
    ucs_f: 'No growth (کوئی جراثیم نہیں) — جراثیم اُگے تو S (Sensitive) والی اینٹی بائیوٹک',
    urine_m: 'پس سیلز 0–5 /HPF · سرخ خلیے 0–2 /HPF · شوگر Nil · البیومن Nil',
    urine_f: 'پس سیلز 0–5 /HPF · سرخ خلیے 0–2 /HPF · شوگر Nil · البیومن Nil',
    cbc_m: 'Hb 13–17 g/dl · WBC 4,000–11,000 · Platelets 1.5–4 لاکھ',
    cbc_f: 'Hb 12–15.5 g/dl · WBC 4,000–11,000 · Platelets 1.5–4 لاکھ',
    sugar_m: 'HbA1c 5.7٪ سے کم (5.7–6.4 = شوگر کی ابتدا، 6.5+ = شوگر) · Fasting 70–99 mg/dl',
    sugar_f: 'HbA1c 5.7٪ سے کم (5.7–6.4 = شوگر کی ابتدا، 6.5+ = شوگر) · Fasting 70–99 mg/dl',
    fsh_m: '1.5–12.4 mIU/ml (زیادہ ہو تو خصیے کی کمزوری)',
    lh_m: '1.7–8.6 mIU/ml',
    testo: '300–1000 ng/dl (یعنی 3–10 ng/ml) · 300 سے کم = کم',
    prl_m: 'تقریباً 4–15 ng/ml (20 سے زیادہ = زیادہ)',
    tsh_m: '0.4–4.0 µIU/ml',
    us_scrotal: 'خصیے کا حجم تقریباً 15–25 ml · رگیں 3 mm سے کم (زیادہ ہوں تو ویریکوسیل)',
    semen_cs: 'No growth (کوئی جراثیم نہیں)',
    peu: 'پیشاب میں سپرم نہ ہوں یا بہت کم',
    asa: 'MAR test میں 50٪ سے کم سپرم چپکے ہوں',
    dfi: '30٪ سے کم (15٪ سے کم بہترین)',
    karyo_m: '46,XY (نارمل)',
    ymicro: 'کوئی Deletion نہیں',
    viral_m: 'سب Negative / Non-reactive',
    tvs: 'بچہ دانی میں رسولی/پولیپ نہیں · ہر بیضہ دانی میں 5–10 چھوٹے انڈے (AFC) · سسٹ نہیں (ایک بیضہ دانی میں 12+ ہوں تو PCOS کا شبہ)',
    d2: 'FSH 3–10 mIU/ml (10 سے کم بہتر) · LH 2–10 mIU/ml (LH، FSH سے دگنا نہ ہو) · E2 25–75 pg/ml (80 سے کم)',
    amh: '1.0–3.5 ng/ml (1 سے کم = ذخیرہ کم · 4 سے زیادہ = PCOS کا شبہ)',
    tsh_f: '0.4–4.0 µIU/ml — حمل کی کوشش میں 2.5 سے کم بہتر',
    prl_f: 'تقریباً 5–25 ng/ml (25 سے زیادہ = زیادہ)',
    prog21: '10 ng/ml سے زیادہ = انڈا بنا (3–10 = کمزور / شک · 3 سے کم = انڈا نہیں بنا)',
    hvs: 'No pathogenic growth (کوئی بیماری والا جراثیم نہیں)',
    chlamydia: 'Not detected / Negative',
    sti_m: 'Not detected / Negative',
    hsg: 'دونوں نالیاں کھلی (رنگ پیٹ میں آزادانہ جائے — Free spill) · بچہ دانی کی بناوٹ نارمل',
    rubella: 'IgG 10 IU/ml یا زیادہ = حفاظت موجود (کم ہو تو ٹیکہ)',
    follicle: 'ایک بڑا انڈا 18–24 mm تک بن کر پھٹ جائے · بچہ دانی کی تہہ (Endometrium) 7–8 mm یا زیادہ',
    androgen: 'Testosterone (عورت) تقریباً 15–70 ng/dl (0.15–0.7 ng/ml) · DHEA-S عمر کے مطابق تقریباً 35–430 µg/dl',
    vitd: '30–100 ng/ml (20–29 = ناکافی · 20 سے کم = کمی)',
    sis: 'بچہ دانی کے اندر کوئی پولیپ، رسولی یا پردہ نہیں',
    hysteroscopy: 'بچہ دانی اندر سے نارمل، نالیوں کے منہ کھلے',
    laparoscopy: 'اینڈومیٹریوسس یا چپکاؤ نہیں · دونوں نالیاں کھلی',
    viral_f: 'سب Negative / Non-reactive'
  };
  // ---------- لیبارٹری کو بتانے / پرچی پر لکھوانے والا نام ----------
  const LABNAME = {
    semen:'Semen Analysis', semen2:'Semen Analysis', urine_m:'Urine Complete Examination', urine_f:'Urine Complete Examination', ucs_m:'Urine Culture (Urine C/S)', ucs_f:'Urine Culture (Urine C/S)',
    cbc_m:'CBC', cbc_f:'CBC', sugar_m:'HbA1c + Blood Sugar Fasting', sugar_f:'HbA1c + Blood Sugar Fasting',
    fsh_m:'FSH', lh_m:'LH', testo:'Testosterone', prl_m:'Prolactin', tsh_m:'TSH',
    us_scrotal:'Ultrasound Scrotum (Doppler)', semen_cs:'Semen Culture (Semen C/S)', peu:'Post-Ejaculatory Urine', asa:'Anti-Sperm Antibodies (MAR Test)',
    dfi:'Sperm DNA Fragmentation', karyo_m:'Karyotyping (Chromosome Analysis)', ymicro:'Y-Chromosome Microdeletion', viral_m:'HBsAg, Anti-HCV, HIV',
    tvs:'Ultrasound Pelvis (TVS)', d2:'FSH, LH, Estradiol — Day 2', amh:'AMH', tsh_f:'TSH', prl_f:'Prolactin',
    prog21:'Progesterone (Day 21)', hvs:'HVS Culture (High Vaginal Swab)', chlamydia:'Chlamydia + Gonorrhea PCR (Urine)', sti_m:'Chlamydia + Gonorrhea PCR (Urine)',
    hsg:'HSG', rubella:'Rubella IgG', follicle:'Follicle Scan (Follicular Tracking)', androgen:'Testosterone + DHEA-S',
    vitd:'Vitamin D', sis:'Saline Infusion Sonography', hysteroscopy:'Diagnostic Hysteroscopy', laparoscopy:'Diagnostic Laparoscopy', viral_f:'HBsAg, Anti-HCV, HIV'
  };
  // رپورٹ خراب آئے تو اگلا لازمی ٹیسٹ
  const FOLLOW = {
    urine_m: ['Urine Culture (Urine C/S)', 'پس سیلز 5 سے زیادہ /HPF · Bacteria (جراثیم) نظر آئیں · Nitrite مثبت · Leukocyte Esterase مثبت · سرخ خلیے زیادہ · یا جلن/بار بار پیشاب کی شکایت'],
    urine_f: ['Urine Culture (Urine C/S)', 'پس سیلز 5 سے زیادہ /HPF · Bacteria (جراثیم) نظر آئیں · Nitrite مثبت · Leukocyte Esterase مثبت · سرخ خلیے زیادہ · یا جلن/بار بار پیشاب کی شکایت'],
    semen:   ['Semen Culture (Semen C/S)', 'سیمن میں پس سیلز (WBC) 1 ملین/ml سے زیادہ · یا Bacteria نظر آئیں · ساتھ 2–3 ماہ بعد دوبارہ Semen Analysis'],
  };
  const followLine = id=> FOLLOW[id] ? `<div class="bj-fol"><div class="bj-labh">⚠ اگر یہ رپورٹ خراب آئے تو یہ ٹیسٹ لازمی:</div><div class="bj-lab" dir="ltr">${esc(FOLLOW[id][0])}</div></div>` : '';
  const followWhy = id=> FOLLOW[id] ? `<div class="bj-hint" style="color:#b03a37;">⚠ خراب کا مطلب: ${esc(FOLLOW[id][1])}</div>` : '';
  const moreBox = (inner, label)=> `<details class="bj-tdet bj-more" onclick="event.stopPropagation()"><summary>${label || 'تفصیل، کیوں اور بٹن دیکھیں'}</summary><div class="bj-okin">${inner}</div></details>`;
  const labLine = id=> LABNAME[id] ? `<div class="bj-labh">🧾 لیب نام</div><div class="bj-lab" dir="ltr">${esc(LABNAME[id])}</div>` : '';
  function infoHtml(id){
    const x = INFO[id]; if(!x) return '';
    return `<details class="bj-tdet bj-idet" onclick="event.stopPropagation()"><summary>ℹ ٹیسٹ کی تفصیل — کس چیز سے، کب، کہاں، نارمل حد</summary>
      <div class="bj-irow"><b>کس چیز سے:</b> ${esc(x[0])}</div>
      <div class="bj-irow"><b>کب کروائیں:</b> ${esc(x[1])}</div>
      <div class="bj-irow"><b>کہاں سے:</b> ${esc(x[2])}</div>
      <div class="bj-irow"><b>تیاری:</b> ${esc(x[3])}</div>
      ${NORMAL[id] ? `<div class="bj-irow bj-norm"><b>✅ نارمل حد:</b> ${esc(NORMAL[id])}<div class="bj-hint">لیب کے طریقے سے تھوڑا فرق ہو سکتا ہے — رپورٹ پر لکھی حد (Reference range) کو ترجیح دیں</div></div>` : ''}</details>`;
  }

  // ---------- فون میں محفوظ (IndexedDB) ----------
  let dbp = null;
  function db(){
    if(dbp) return dbp;
    // براؤزر جگہ کم ہونے پر خود ریکارڈ نہ مٹائے — مستقل محفوظ رکھنے کی درخواست
    try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){}
    dbp = new Promise((ok, no)=>{
      const r = indexedDB.open('banjhDB', 1);
      r.onupgradeneeded = ()=> r.result.createObjectStore('cases', { keyPath:'id' });
      r.onsuccess = ()=> ok(r.result); r.onerror = ()=> no(r.error);
    });
    return dbp;
  }
  // دوسری کاپی (تصویروں کے بغیر) — اگر فون کا اصل ریکارڈ خالی ملے تو خود واپس
  const MIR = 'banjhMirror';
  let mirT = null;
  function mirrorSoon(){ clearTimeout(mirT); mirT = setTimeout(async ()=>{ try{ const cs = await all0(); localStorage.setItem(MIR, JSON.stringify(cs.map(c=> Object.assign({}, c, { log: (c.log || []).map(e=> Object.assign({}, e, { imgs: [], img: undefined })) })))); }catch(e){} }, 1500); }
  let mirChecked = false;
  async function all(){
    const cs = await all0();
    if(!mirChecked){ mirChecked = true;
      try{ const m = JSON.parse(localStorage.getItem(MIR) || '[]'); const miss = m.filter(c=> c && c.id && !cs.some(x=> x.id === c.id));
        if(miss.length && !cs.length){ const d = await db(); await new Promise(ok=>{ const t = d.transaction('cases', 'readwrite'); miss.forEach(c=> t.objectStore('cases').put(c)); t.oncomplete = ok; t.onerror = ok; }); return all0(); } }catch(e){}
    }
    return cs;
  }
  async function all0(){ const d = await db(); return new Promise((ok, no)=>{ const q = d.transaction('cases').objectStore('cases').getAll(); q.onsuccess = ()=> ok(q.result || []); q.onerror = ()=> no(q.error); }); }
  async function put(c){ c.updated = Date.now(); setTimeout(()=>{ cloudSoon(); mirrorSoon(); }, 0); const d = await db(); return new Promise((ok, no)=>{ const t = d.transaction('cases', 'readwrite'); t.objectStore('cases').put(c); t.oncomplete = ()=> ok(); t.onerror = ()=> no(t.error); }); }
  async function del(id){ setTimeout(()=>{ mirrorSoon(); cloudSoon(); }, 300); const d = await db(); return new Promise((ok, no)=>{ const t = d.transaction('cases', 'readwrite'); t.objectStore('cases').delete(id); t.oncomplete = ()=> ok(); t.onerror = ()=> no(t.error); }); }
  async function get(id){ return (await all()).find(c=> c.id === id); }

  let CUR = null, TAB = 'm';
  const root = ()=> document.getElementById('banjhRoot');
  const fmtD = t=> new Date(t).toLocaleDateString('en-GB');


  // ---------- ☁️ خودکار بیک اپ: ہر تبدیلی کے بعد PIN سے خفیہ کر کے ویب سائٹ کے ریکارڈ میں ----------
  // PIN صرف اسی فون میں؛ سرور / GitHub پر صرف بند (خفیہ) ڈبہ — PIN کے بغیر کوئی نہیں پڑھ سکتا
  const BK_PIN = 'banjhPin', BK_AT = 'banjhBkAt', BK_ERR = 'banjhBkErr';
  const enc = new TextEncoder(), b64 = u8=>{ let s = ''; for(let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s); };
  const unb64 = t=> Uint8Array.from(atob(t), ch=> ch.charCodeAt(0));
  async function bkId(pin){ const h = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode('myherbal-banjh-id|' + pin))); return [...h].slice(0, 16).map(x=> x.toString(16).padStart(2, '0')).join(''); }
  async function bkKey(pin){
    const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name:'PBKDF2', salt: enc.encode('myherbal-banjh-salt'), iterations: 150000, hash:'SHA-256' }, base, { name:'AES-GCM', length:256 }, false, ['encrypt', 'decrypt']);
  }
  let cloudT = null, cloudBusy = false;
  function cloudSoon(){ if(!localStorage.getItem(BK_PIN)) return; clearTimeout(cloudT); cloudT = setTimeout(()=> cloudSave(false), 4000); }
  async function cloudSave(loud){
    const pin = localStorage.getItem(BK_PIN); if(!pin || cloudBusy) return;
    if(!navigator.onLine){ localStorage.setItem(BK_ERR, 'انٹرنیٹ آنے پر بیک اپ ہو گا'); paintCloud(); return; }
    cloudBusy = true;
    try{
      let cases = await all();
      let json = JSON.stringify({ v:1, at: Date.now(), cases });
      // تصویریں بہت بڑی ہوں تو بیک اپ میں صرف ریکارڈ (تصویریں فون میں رہتی ہیں)
      if(json.length > 2800000) json = JSON.stringify({ v:1, at: Date.now(), noImgs: true, cases: cases.map(c=> Object.assign({}, c, { log: (c.log || []).map(e=> Object.assign({}, e, { imgs: [], img: undefined })) })) });
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-GCM', iv }, await bkKey(pin), enc.encode(json)));
      const r = await fetch('/api/notify-disease?banjh=1', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ action:'backup', key: (typeof HERBAL_OWNER_KEY !== 'undefined' ? HERBAL_OWNER_KEY : ''), id: await bkId(pin), iv: b64(iv), data: b64(ct) }) });
      const d = await r.json().catch(()=> ({}));
      if(!r.ok || !d.ok) throw new Error(d.error || ('سرور ' + r.status));
      localStorage.setItem(BK_AT, Date.now()); localStorage.removeItem(BK_ERR);
      if(loud) alert('✅ بیک اپ ہو گیا');
    }catch(e){ localStorage.setItem(BK_ERR, e.message || String(e)); if(loud) alert('⚠ بیک اپ نہیں ہوا: ' + (e.message || e)); }
    cloudBusy = false; paintCloud();
  }
  function paintCloud(){
    const el = document.getElementById('bjCloudSt'); if(!el) return;
    const pin = localStorage.getItem(BK_PIN), at = +localStorage.getItem(BK_AT) || 0, er = localStorage.getItem(BK_ERR);
    el.innerHTML = !pin ? '<span style="color:#e0524f; font-weight:700;">⚠ ابھی بند ہے — نیچے اپنا PIN لکھ کر چالو کریں</span>' : (er ? `<span style="color:#e0524f;">⚠ ${esc(er)}</span>` : (at ? `✅ چالو — آخری بیک اپ: ${new Date(at).toLocaleString('en-GB')}` : '⏳ چالو — پہلا بیک اپ ہو رہا ہے'));
  }
  window.banjhCloudOn = async ()=>{
    const v = (document.getElementById('bjPin').value || '').trim();
    if(v.length < 6){ alert('PIN کم از کم 6 حروف/ہندسے کا رکھیں (اور اسے کہیں لکھ کر محفوظ رکھیں)'); return; }
    localStorage.setItem(BK_PIN, v); localStorage.removeItem(BK_ERR); paintCloud();
    alert('PIN یاد رکھیں: ' + v + '\nنئے فون پر یہی PIN لکھ کر سارے کھاتے واپس آئیں گے۔ PIN بھول گئے تو بیک اپ نہیں کھلے گا۔');
    await cloudSave(true); list();
  };
  window.banjhCloudNow = ()=> cloudSave(true);
  window.banjhCloudRestore = async ()=>{
    const v = (document.getElementById('bjPin').value || localStorage.getItem(BK_PIN) || '').trim();
    if(!v){ alert('پہلے وہی PIN لکھیں جو بیک اپ بناتے وقت رکھا تھا'); return; }
    try{
      const id = await bkId(v);
      const r = await fetch('https://raw.githubusercontent.com/sajjadrate-max/my-herbal/main/backups/banjh-' + id + '.json?t=' + Date.now(), { cache:'no-store' });
      if(!r.ok) throw new Error(r.status === 404 ? 'اس PIN کا کوئی بیک اپ نہیں ملا (یا ابھی چند منٹ پہلے بنا ہو تو تھوڑی دیر بعد)' : ('ڈاؤن لوڈ نہیں ہوا ' + r.status));
      const f = await r.json();
      const pt = await crypto.subtle.decrypt({ name:'AES-GCM', iv: unb64(f.iv) }, await bkKey(v), unb64(f.data)).catch(()=>{ throw new Error('PIN غلط ہے'); });
      const d = JSON.parse(new TextDecoder().decode(pt));
      const have = await all(); let n = 0;
      for(const c of (d.cases || [])){ const h = have.find(x=> x.id === c.id); if(!h || (c.updated || 0) > (h.updated || 0)){ const dd = await db(); await new Promise(ok=>{ const t = dd.transaction('cases', 'readwrite'); t.objectStore('cases').put(c); t.oncomplete = ok; t.onerror = ok; }); n++; } }
      if(!localStorage.getItem(BK_PIN)) localStorage.setItem(BK_PIN, v);
      alert('✅ ' + n + ' کھاتے واپس آ گئے' + (d.noImgs ? ' (رپورٹوں کی تصویریں بیک اپ میں نہیں تھیں)' : ''));
      list();
    }catch(e){ alert('⚠ ' + (e.message || e)); }
  };
  // ---------- کیسوں کی فہرست ----------
  async function list(){
    CUR = null; if(localStorage.getItem(BK_PIN) && localStorage.getItem(BK_ERR)) cloudSoon();
    const el = root(); if(!el) return;
    let cases = [];
    try{ cases = (await all()).sort((a, b)=> (b.updated || 0) - (a.updated || 0)); }catch(e){ el.innerHTML = '<p style="color:#e0524f; text-align:center;">⚠ اس فون میں ریکارڈ محفوظ کرنے کی اجازت نہیں (پرائیویٹ موڈ؟)</p>'; return; }
    el.innerHTML = `<div class="bj-new">
        <input id="bjHus" class="search" placeholder="👨 شوہر کا نام">
        <input id="bjWife" class="search" placeholder="👩 بیوی کا نام">
        <button type="button" class="btn" onclick="banjhCreate()">➕ نیا کھاتہ بنائیں</button>
      </div>
      ${cases.length ? `<input id="bjFind" class="search" type="search" placeholder="🔍 نام سے کھاتہ تلاش کریں..." oninput="banjhFind()" style="display:block; width:100%; box-sizing:border-box; margin:10px 0;">` : ''}
      <div id="bjList">${cases.map(c=> card(c)).join('') || '<p style="text-align:center; color:var(--muted);">ابھی کوئی کھاتہ نہیں — اوپر میاں بیوی کے نام لکھ کر بنائیں۔</p>'}</div>
      <div class="bj-backup">
        <button type="button" class="btn secondary" onclick="banjhExport()">📤 بیک اپ فائل بنائیں</button>
        <label class="btn secondary" style="cursor:pointer;">📥 بیک اپ واپس لگائیں<input type="file" accept=".json,application/json" hidden onchange="banjhImport(this)"></label>
      </div>
      <p class="bj-note">🔒 یہ ریکارڈ صرف اسی فون میں محفوظ ہے، ویب سائٹ پر نہیں جاتا۔ فون بدلنے یا ایپ صاف کرنے سے پہلے "بیک اپ فائل" ضرور بنا لیں۔</p>`;
    paintCloud();
  }
  function counts(c, s){
    const t = (c[s] && c[s].tests) || {}; let ok = 0, bad = 0;
    Object.keys(t).forEach(k=>{ if(t[k].status === 'ok') ok++; else if(t[k].status === 'bad') bad++; });
    return { ok, bad };
  }
  function card(c){
    const m = counts(c, 'm'), f = counts(c, 'f');
    return `<div class="bj-case" data-q="${esc((c.husband + ' ' + c.wife).toLowerCase())}" onclick="banjhOpen('${c.id}')">
      <button type="button" class="bj-dots" aria-label="مزید" onclick="event.stopPropagation(); banjhMenu(this, '${c.id}')">⋮</button>
      <div class="bj-case-names">👨 ${esc(c.husband)} <span style="color:var(--muted);">&</span> 👩 ${esc(c.wife)}</div>
      <div class="bj-case-meta">مرد: <b class="ok">✓ ${m.ok}</b> <b class="bad">✗ ${m.bad}</b>${m.ok + m.bad ? ' (' + Math.round(m.ok * 100 / (m.ok + m.bad)) + '٪ صحیح)' : ''} · عورت: <b class="ok">✓ ${f.ok}</b> <b class="bad">✗ ${f.bad}</b>${f.ok + f.bad ? ' (' + Math.round(f.ok * 100 / (f.ok + f.bad)) + '٪ صحیح)' : ''} · ${fmtD(c.created)} سے</div>
    </div>`;
  }
  window.banjhFind = ()=>{
    const q = (document.getElementById('bjFind').value || '').trim().toLowerCase();
    document.querySelectorAll('#bjList .bj-case').forEach(x=> x.style.display = !q || x.dataset.q.includes(q) ? '' : 'none');
  };
  window.banjhCreate = async ()=>{
    const h = document.getElementById('bjHus').value.trim(), w = document.getElementById('bjWife').value.trim();
    if(!h || !w){ alert('شوہر اور بیوی دونوں کے نام لکھیں'); return; }
    const c = { id: 'c' + Date.now().toString(36), husband:h, wife:w, created:Date.now(), m:{ tests:{} }, f:{ tests:{} }, log:[] };
    await put(c);
    banjhOpen(c.id);
  };

  // ---------- ایک کھاتہ ----------
  // رپورٹ میں فہرست سے باہر کے نام سے آیا ٹیسٹ ← فہرست کا ٹیسٹ (مثلاً "Urine Pus Cells" ← Urine Complete Examination)
  // ہر ٹیسٹ کے لیے رپورٹ پر چھپنے والے نام — انہی سے پکا کہ نتیجہ صحیح خانے میں جائے
  const IDRE = {
    semen:/semen|seminal|sperm/i, semen2:/semen|seminal|sperm/i, semen_cs:/semen.*(culture|c\s*\/\s*s)|seminal.*culture/i,
    urine_m:/urine|urinalysis|پیشاب/i, urine_f:/urine|urinalysis|پیشاب/i, ucs_m:/urine.*(culture|c\s*\/\s*s)/i, ucs_f:/urine.*(culture|c\s*\/\s*s)/i,
    cbc_m:/\bcbc\b|blood\s*count|h(a)?emoglobin|\bhb\b|haemogram|hemogram/i, cbc_f:/\bcbc\b|blood\s*count|h(a)?emoglobin|\bhb\b|haemogram|hemogram/i,
    sugar_m:/hba1c|a1c|glucose|blood\s*sugar|\bfbs\b|\brbs\b|ogtt|fasting|random\s*sugar/i, sugar_f:/hba1c|a1c|glucose|blood\s*sugar|\bfbs\b|\brbs\b|ogtt|fasting|random\s*sugar/i,
    fsh_m:/\bfsh\b|follicle\s*stim/i, lh_m:/\blh\b|luteini/i, testo:/testosterone/i, prl_m:/prolactin|\bprl\b/i, prl_f:/prolactin|\bprl\b/i,
    tsh_m:/\btsh\b|thyroid/i, tsh_f:/\btsh\b|thyroid/i, us_scrotal:/scrot|testi|doppler|varico/i, peu:/post.?ejac/i,
    asa:/anti.?sperm|\bmar\b|antibod/i, dfi:/dna\s*frag|\bdfi\b/i, karyo_m:/karyo|chromosom/i, ymicro:/micro.?deletion|\bazf\b|y.?chrom/i,
    viral_m:/hbs|hcv|hiv|hepatitis/i, viral_f:/hbs|hcv|hiv|hepatitis/i,
    tvs:/ultra|sono|\btvs\b|pelvi|uterus|ovar|\bafc\b|scan|endometri/i, d2:/\bfsh\b|\blh\b|estradiol|oestradiol|\be2\b/i,
    amh:/\bamh\b|m(u|ü)llerian/i, prog21:/progesterone/i, hvs:/\bhvs\b|vaginal|swab|endocerv/i,
    chlamydia:/chlamyd|gonorr|ctng|trichom|\bct\b|\bng\b/i, sti_m:/chlamyd|gonorr|ctng|trichom|\bct\b|\bng\b/i,
    hsg:/\bhsg\b|hystero.?salp|tub(e|al)/i, rubella:/rubella/i, follicle:/follic|tracking|ovulation\s*scan/i,
    androgen:/testosterone|dhea/i, vitd:/vitamin\s*d|25.?oh|calcifer/i, sis:/saline|\bsis\b|sono.?hyst/i, hysteroscopy:/hysteroscop/i, laparoscopy:/laparoscop/i
  };
  const fitsT = (id, printed)=> !IDRE[id] || (IDRE[id].test(printed) && !(/^(urine_m|urine_f|semen|semen2)$/.test(id) && /culture|c\s*\/\s*s/i.test(printed)));
  const KEYMAP = { m:[[/urine\s*(c\/s|culture)|urine.*culture|پیشاب.*کلچر/i,'ucs_m'],[/urine|پیشاب/i,'urine_m'],[/\bcbc\b|h(a)?emoglobin|\bhb\b|خون کا مکمل/i,'cbc_m'],[/hba1c|blood sugar|glucose|\bbsr\b|\bfbs\b|خون کی شوگر/i,'sugar_m'],[/prolactin|پرولیکٹن/i,'prl_m'],[/\btsh\b|thyroid stimulating/i,'tsh_m'],[/testosterone|ٹیسٹوسٹیرون/i,'testo'],[/\bfsh\b|follicle stimulating/i,'fsh_m'],[/\blh\b|luteini/i,'lh_m'],[/chlamydia|gonorr|trichomonas|ct\/ng|کلیمیڈیا|سوزاک|ٹرائیکو/i,'sti_m'],[/semen|سیمن|sperm|سپرم/i,'semen'],[/hbsag|hcv|hiv|hepatitis|ہیپاٹائٹس/i,'viral_m']],
                   f:[[/urine\s*(c\/s|culture)|urine.*culture|پیشاب.*کلچر/i,'ucs_f'],[/urine|پیشاب/i,'urine_f'],[/\bcbc\b|h(a)?emoglobin|\bhb\b|خون کا مکمل/i,'cbc_f'],[/hba1c|blood sugar|glucose|\bbsr\b|\bfbs\b|خون کی شوگر/i,'sugar_f'],[/prolactin|پرولیکٹن/i,'prl_f'],[/\btsh\b|thyroid stimulating/i,'tsh_f'],[/\bamh\b|m[uü]ll?erian|انڈوں کا ذخیرہ/i,'amh'],[/progesterone|پروجیسٹرون/i,'prog21'],[/vitamin\s*d|25.?oh|وٹامن ڈی/i,'vitd'],[/rubella|روبیلا/i,'rubella'],[/\bhsg\b|hysterosalping/i,'hsg'],[/vaginal swab|\bhvs\b/i,'hvs'],[/testosterone|dhea|ٹیسٹوسٹیرون/i,'androgen'],[/\bfsh\b|\blh\b|estradiol|\be2\b|follicle stimulating|luteini/i,'d2'],[/ultrasound|\btvs\b|الٹراساؤنڈ|sonograph/i,'tvs'],[/hbsag|hcv|hiv|hepatitis|ہیپاٹائٹس/i,'viral_f'],[/chlamydia|gonorr|trichomonas|ct\/ng|کلیمیڈیا|سوزاک|ٹرائیکو/i,'chlamydia']] };
  function keyFor(s, name){ const k = (KEYMAP[s] || []).find(([re])=> re.test(name)); return k && ALL[k[1]] ? k[1] : ''; }
  // پرانے ریکارڈ سے: جو ٹیسٹ رپورٹ میں آ چکے مگر فہرست میں نشان نہیں لگا، ان پر ✓/✗ لگائیں
  function migrate(c){
    let changed = false;
    ['m','f'].forEach(s=>{
      const t = c[s].tests, ex = c[s].extra || {};
      Object.keys(ex).forEach(k=>{ const id = keyFor(s, k); if(id && !(t[id] && t[id].status) && ex[k].status){ t[id] = Object.assign({}, ex[k]); delete ex[k]; changed = true; } });
      (c.log || []).filter(e=> e.side === s).forEach(e=>{
        const p = logParse(e);
        [['ok', p.ok], ['bad', p.bad]].forEach(([st, arr])=> arr.forEach(line=>{
          const id = keyFor(s, line); if(!id || (t[id] && t[id].status)) return;
          const cl = (c[s].cleared || {})[id]; if(cl && (e.t || 0) <= cl) return; // صارف نے ڈیلیٹ کیا — دوبارہ خود نہ لگے
          const m = line.match(/^[^:]*:\s*(.*?)(?:\s+—\s+(.*))?$/);
          t[id] = { status: st, value: m ? m[1] : '', note: m && m[2] ? m[2] : '', date: e.t }; changed = true;
        }));
      });
    });
    // ایک ہی رپورٹ بار بار بھیجی گئی ہو تو دہرائی ہوئی تصویریں ریکارڈ سے ہٹا دیں
    const seenI = new Set();
    (c.log || []).forEach(e=>{
      if(e.img){ if(seenI.has(e.img)){ delete e.img; changed = true; } else seenI.add(e.img); }
      if(Array.isArray(e.imgs)){ const b = e.imgs.length; e.imgs = e.imgs.filter(u=> !seenI.has(u) && seenI.add(u)); if(e.imgs.length !== b) changed = true; }
    });
    return changed;
  }
  window.banjhOpen = async (id, fromPop)=>{
    const c = await get(id); if(!c) return list();
    if(!fromPop){ try{ history.pushState({ hp:'banjh', sub:'bj', id }, '', location.pathname + location.search); }catch(e){} }
    if(migrate(c)) await put(c);
    CUR = c;
    render();
    window.scrollTo({ top: root().getBoundingClientRect().top + window.scrollY - 70 });
  };
  // اگلا ٹیسٹ: AI نے جو کہا وہ، ورنہ پہلے مرحلے کا جو ٹیسٹ ابھی نہیں ہوا
  // "دوبارہ سیمن" صرف تب دکھے جب پہلا سیمن خراب آیا ہو (ٹھیک ہو تو دوبارہ کی ضرورت نہیں)
  const DEP = { semen2:'semen', ucs_m:'urine_m', ucs_f:'urine_f' };
  function hiddenT(t, id){
    if(id === 'sti_m'){ if(t[id] && t[id].status) return false; const f = (CUR && CUR.f && CUR.f.tests) || {}; const bad = k=> t[k] && t[k].status === 'bad';
      return !((f.chlamydia && f.chlamydia.status === 'bad') || bad('semen') || bad('urine_m') || bad('semen_cs')); }
    const d = DEP[id]; return !!d && !(t[id] && t[id].status) && !(t[d] && t[d].status === 'bad'); }
  function nextFor(c, s){
    const t = c[s].tests, sug = (c[s].next || []).filter(id=> ALL[id] && !(t[id] && t[id].status));
    if(sug.length) return sug;
    for(const g of TESTS[s]){
      const pend = g.items.filter(([id])=> !(t[id] && t[id].status) && !hiddenT(t, id));
      if(pend.length){
        // مرحلہ 2 سے آگے: صرف تب جب پچھلے مرحلے میں کچھ خراب ہو
        const gi = TESTS[s].indexOf(g);
        if(gi > 0 && !g.always && !Object.keys(t).some(k=> t[k].status === 'bad')) return [];
        return pend.map(([id])=> id);
      }
    }
    return [];
  }
  function sideHtml(c, s){
    const t = c[s].tests, ex = c[s].extra || {}, nxt = new Set(nextFor(c, s));
    const order = TESTS[s].map(g=> g.items.map(([id])=> id)).flat();
    // ہو چکے ٹیسٹ: فہرست والے + رپورٹ میں آئے فہرست سے باہر والے
    const done = order.filter(id=> t[id] && t[id].status).map(id=> ({ key:id, en:ALL[id].en, ur:ALL[id].ur, r:t[id], tap:`banjhTest('${s}','${id}')` }))
      .concat(Object.keys(ex).filter(k=> ex[k].status).map(k=> ({ key:k, en:k, ur:'', r:ex[k], tap:`banjhExtra('${s}',${JSON.stringify(k).replace(/"/g, '&quot;')})` })));
    const okD = done.filter(d=> d.r.status === 'ok'), badD = done.filter(d=> d.r.status === 'bad');
    const row = (d, i)=>{
      const ok = d.r.status === 'ok';
      const head = ALL[d.key] ? labLine(d.key) + (d.r.status === 'bad' ? followLine(d.key) : '') : '';
      const detail = `${d.r.status === 'bad' ? followWhy(d.key) : ''}
        ${d.r.value ? `<div class="bj-val">${esc(d.r.value)}</div>` : ''}${d.r.note ? `<div class="bj-tn">${esc(d.r.note)}</div>` : ''}<div class="bj-hint">📅 ${fmtD(d.r.date || Date.now())}</div>${ALL[d.key] ? reportsHtml(c, s, d.key) + infoHtml(d.key) : ''}<button type="button" class="bj-undo" onclick="event.stopPropagation(); banjhDelResult('${s}',${JSON.stringify(d.key).replace(/"/g, '&quot;')})">🗑 نتیجہ ڈیلیٹ کریں</button>`;
      return `<div class="bj-done ${d.r.status}" onclick="${d.tap}"><span class="bj-big ${d.r.status}">${ok ? '✓' : '✗'}</span><span class="bj-no ${d.r.status}">${i + 1}</span><span class="bj-pill ${d.r.status}">${ok ? '✓ صحیح' : '✗ خراب'}</span>
        <div class="bj-tb">${d.r.manual ? `<div><span class="bj-man">✋ آپ نے خود ٹک کیا</span>${ALL[d.key] ? ` <button type="button" class="bj-undo" onclick="event.stopPropagation(); banjhUndo('${s}','${d.key}')">↩ ٹک واپس لیں</button>` : ''}</div>` : ''}<b class="bj-en" dir="ltr">${esc(d.en)}</b>${d.ur ? ` <span class="bj-ur">— ${esc(d.ur)}</span>` : ''}${ALL[d.key] ? ` <label class="bj-tup bj-tup-h" onclick="event.stopPropagation()">📷 رپورٹ بھیجیں<input type="file" accept="image/*" multiple hidden onchange="banjhReport('${s}', this, '${d.key}')"></label>` : ''}
        ${ok ? `<details class="bj-tdet bj-okdet" onclick="event.stopPropagation()"><summary>تفصیل دیکھیں — ویلیو، رپورٹ، لیب نام</summary><div class="bj-okin">${head}${detail}</div></details>` : head + moreBox(detail, 'ویلیو، رپورٹ اور تفصیل دیکھیں')}</div></div>`;
    };
    // علاج صرف ابھی خراب ٹیسٹوں کا — جو ٹیسٹ صحیح ہو گیا اس کی بیماری/دوا نہیں
    const DIS = {
      prl_f:'پرولیکٹن زیادہ', prl_m:'پرولیکٹن زیادہ',
      prog21:'انڈا نہیں بن رہا یا کمزور (پروجیسٹرون کم)',
      tsh_f:'TSH زیادہ (تھائیرائیڈ کم)', tsh_m:'TSH زیادہ (تھائیرائیڈ کم)',
      urine_f:'پیشاب کا انفیکشن (پس سیلز)', urine_m:'پیشاب کا انفیکشن (پس سیلز)', ucs_f:'پیشاب کا انفیکشن (پس سیلز)', ucs_m:'پیشاب کا انفیکشن (پس سیلز)',
      semen:'سپرم کم / کمزور', semen2:'سپرم کم / کمزور', semen_cs:'سیمن میں انفیکشن (پس)',
      sugar_f:'شوگر', sugar_m:'شوگر', cbc_f:'خون کی کمی', cbc_m:'خون کی کمی', vitd:'وٹامن ڈی کی کمی',
      testo:'ٹیسٹوسٹیرون کم', androgen:'PCOS — مردانہ ہارمون زیادہ (انڈا نہ بننا)',
      hvs:'ویجائنل انفیکشن / لیکوریا', amh:'AMH کم (انڈوں کا ذخیرہ کم)', hsg:'نالیاں بند (HSG خراب)'
    };
    const tsh = d=> /^tsh/.test(d.key) && /کم|low|<\s*0\.[0-3]/i.test(d.r.value || '') && !/زیادہ|high/i.test(d.r.value || '') ? 'تھائیرائیڈ زیادہ (TSH کم)' : null;
    const sti = d=> /^(chlamydia|sti_m)$/.test(d.key) ? (/gonorr|سوزاک|NG\s*(det|pos)/i.test((d.r.value || '') + (d.r.note || '')) ? (/chlamyd|کلیمیڈیا|CT\s*(det|pos)/i.test((d.r.value || '') + (d.r.note || '')) ? 'کلیمیڈیا اور سوزاک' : 'سوزاک') : 'کلیمیڈیا') : null;
    let treat = [...new Set(badD.map(d=> tsh(d) || sti(d) || DIS[d.key] || d.r.note || (d.en + ' خراب')).filter(Boolean))];
    const pendN = order.filter(id=> !(t[id] && t[id].status) && !hiddenT(t, id)).length;
    let pno = 0;
    // مرحلہ وار فہرست میں سب ٹیسٹ اپنی جگہ پر: ہو چکے والے سبز ✓ / سرخ ✗ کے ساتھ، باقی سرمئی نمبر کے ساتھ
    const stages = TESTS[s].map((g, gi)=>{
      const doneN = g.items.filter(([id])=> t[id] && t[id].status).length;
      const rows = g.items.filter(([id])=> !(t[id] && t[id].status) && !hiddenT(t, id)).map(([id, en, ur, hint])=>{
        pno++;
        const r = t[id] || {}, st = r.status;
        const icon = `<span class="bj-no ${st || 'pd'}${!st && nxt.has(id) ? ' nx' : ''}">${pno}</span>`;
        const pill = st ? `<span class="bj-pill ${st}">${st === 'ok' ? '✓ صحیح ہے — دوبارہ ٹیسٹ کی ضرورت نہیں' : '✗ خراب — علاج کے بعد دوبارہ ٹیسٹ'}</span> ` : '';
        const big = st ? `<span class="bj-big ${st}">${st === 'ok' ? '✓' : '✗'}</span>` : '';
        const uId = s === 'm' ? 'urine_m' : 'urine_f';
        const sugarNote = (id === 'sugar_m' || id === 'sugar_f') && !st && t[uId] && t[uId].status
          ? `<div class="bj-info">ℹ پیشاب کی رپورٹ میں "Sugar: Nil" ہو تو اچھی بات ہے — مگر یہ <b>پیشاب</b> کی شوگر ہے۔ پیشاب میں شوگر تب آتی ہے جب خون کی شوگر بہت زیادہ (تقریباً 180 سے اوپر) ہو، اس لیے PCOS اور انسولین مزاحمت جیسی ہلکی خرابی اس سے پتا نہیں چلتی۔ خون کا HbA1c / شوگر ٹیسٹ الگ ضروری ہے۔</div>` : '';
        return `<div class="bj-test${st ? ' ' + st : ''}${!st && nxt.has(id) ? ' nx' : ''}" onclick="banjhTest('${s}','${id}')">${big}${icon}<div class="bj-tb">${pill}${gi === 0 ? '<span class="bj-basic">⭐ BASIC</span> ' : ''}<b class="bj-en" dir="ltr">${esc(en)}</b> <label class="bj-tup bj-tup-h" onclick="event.stopPropagation()">📷 رپورٹ بھیجیں<input type="file" accept="image/*" multiple hidden onchange="banjhReport('${s}', this, '${id}')"></label><div class="bj-ur">${esc(ur)}</div>${labLine(id)}${followLine(id)}
          ${moreBox(`${followWhy(id)}${hint ? `<div class="bj-hint">❓ کیوں: ${esc(hint)}</div>` : ''}${sugarNote}${infoHtml(id)}
          <button type="button" class="bj-mok" onclick="event.stopPropagation(); banjhOk('${s}','${id}')">✓ رپورٹ صحیح تھی — خود سبز ٹک کریں</button>`)}</div></div>`;
      }).join('');
      if(doneN === g.items.filter(([id])=> !hiddenT(t, id)).length) return `<div class="bj-stage"><div class="bj-st done">${gi === 0 ? '⭐ ' : ''}${esc(g.st)} — ✓ سب ٹیسٹ ہو گئے (اوپر)</div></div>`;
      return `<div class="bj-stage"><div class="bj-st">${gi === 0 ? '⭐ ' : ''}${esc(g.st)}${doneN ? ` <small>(${doneN} ہو گئے — اوپر)</small>` : ''}</div>${rows}</div>`;
    }).join('');
    const who = s === 'm' ? c.husband : c.wife;
    const nextList = [...nxt].map(id=> `<li>${ALL[id].stage === 0 ? '⭐ ' : ''}<b class="bj-en" dir="ltr">${esc(ALL[id].en)}</b> — ${esc(ALL[id].ur)}</li>`).join('');
    return `<div class="bj-side bj-${s}">
      <h3>${SIDE[s]} — ${esc(who)}</h3>
      ${s === 'm' ? `<details class="bj-tdet bj-wdet"><summary>⚠ اہم: ٹیسٹوسٹیرون / سٹیرائیڈ نہیں — سپرم کمزور ہوں تو کون سی دوا</summary><div class="bj-warn" style="margin:0 8px 8px;">⚠ اہم: بانجھ پن (سپرم کی کمی) میں ٹیسٹوسٹیرون کی گولی، ٹیکہ، جیل یا باڈی بلڈنگ کے سٹیرائیڈ ہرگز نہ دیں — اس سے دماغ سپرم بنانے کا حکم (FSH/LH) بند کر دیتا ہے اور سپرم کم یا بالکل ختم ہو جاتے ہیں۔ دوا بند کرنے کے بعد سپرم واپس آنے میں 6–12 ماہ یا زیادہ لگ سکتے ہیں، کبھی پوری طرح واپس نہیں آتے۔ مریض سے ضرور پوچھیں کہ کہیں جم/طاقت کے ٹیکے تو نہیں لے رہا۔</div><div class="bj-alt-tx">
        <div class="bj-bh" style="color:#1f7a4d;">✅ ٹیسٹوسٹیرون کی جگہ — سپرم کمزور، بہت کم یا نہ ہوں تو کیا دیں (وجہ کے مطابق)</div>
        <div class="bj-card"><div class="bj-ct"><span class="bj-cn2">1</span> سپرم کمزور یا کم — ہارمون نارمل</div><div class="bj-cr"><span class="bj-ck">💊 دوا:</span> <b dir="ltr">YTiG-Mi</b> ساشے — CCL (پاکستان، عام ملتی ہے)</div><div class="bj-cr" style="color:#1e7a46;">🔁 نہ ملے تو: <b dir="ltr">Spore-X</b> (Getz Pharma)</div><div class="bj-cr"><span class="bj-ck">🕐 طریقہ:</span> ایک ساشے، دن میں 2 بار (صبح، شام)، پانی میں</div><div class="bj-cr"><span class="bj-ck">📅 کتنے دن:</span> کم از کم 3 ماہ</div><div class="bj-cr"><span class="bj-ck">➕ ساتھ میں:</span> <b dir="ltr">CoQ10 200mg</b> · <b dir="ltr">Vitamin E 400 IU</b> · <b dir="ltr">Zinc 25mg</b> — روزانہ ایک ایک</div><div class="bj-cr"><span class="bj-ck">🚫 پرہیز:</span> گرمی، تنگ کپڑے، سگریٹ/نسوار، موٹاپا</div><div class="bj-cr"><span class="bj-ck">📌 نوٹ:</span> ڈوپلر میں ویریکوسیل ہو تو اس کا علاج الگ</div></div><div class="bj-card"><div class="bj-ct"><span class="bj-cn2">2</span> سپرم کم + Testosterone / FSH / LH بھی کم</div><div class="bj-cr"><span class="bj-ck">💉 دوا:</span> <b dir="ltr">Pregnyl</b> (hCG) ٹیکہ — Organon</div><div class="bj-cr"><span class="bj-ck">➕ ضرورت ہو تو:</span> <b dir="ltr">Gonal-f</b> (FSH) ٹیکہ — Merck</div><div class="bj-cr"><span class="bj-ck">↔ یا گولی:</span> <b dir="ltr">Clomid</b> — Pacific Pharma (پاکستان)، یا <b dir="ltr">Clocit</b> — ICI Pakistan</div><div class="bj-cr"><span class="bj-ck">📅 کتنے دن:</span> 3–6 ماہ</div><div class="bj-cr"><span class="bj-ck">⚠ شرط:</span> صرف ماہر کی نگرانی میں — مقدار ماہر طے کرے</div></div><div class="bj-card"><div class="bj-ct"><span class="bj-cn2">3</span> Testosterone کم + Estradiol زیادہ (موٹاپا)</div><div class="bj-cr"><span class="bj-ck">💊 دوا:</span> <b dir="ltr">Arimidex</b> (Anastrozole) — AstraZeneca</div><div class="bj-cr"><span class="bj-ck">⚠ شرط:</span> صرف ماہر کی نگرانی میں</div><div class="bj-cr"><span class="bj-ck">➕ ساتھ:</span> وزن کم کرنا سب سے اہم</div></div><div class="bj-card"><div class="bj-ct"><span class="bj-cn2">4</span> سپرم بالکل نہیں (Azoospermia)</div><div class="bj-cr"><span class="bj-ck">❗ اہم:</span> کوئی گولی سیدھا ٹھیک نہیں کرتی</div><div class="bj-cr"><span class="bj-ck">🔍 پہلے ٹیسٹ:</span> FSH · ڈوپلر · Karyotype · Y-Microdeletion</div><div class="bj-cr"><span class="bj-ck">✅ FSH/LH کم:</span> <b dir="ltr">Pregnyl + Gonal-f</b> سے سپرم واپس آ سکتے ہیں</div><div class="bj-cr"><span class="bj-ck">🔧 نالی بند:</span> سرجری</div><div class="bj-cr"><span class="bj-ck">🏥 ورنہ:</span> ماہرِ بانجھ پن — <b dir="ltr">Micro-TESE + ICSI</b> (خصیے سے سپرم نکال کر)</div></div>
        <div class="bj-rx" style="margin:4px 0 0;">⚠ یہ دوائیں صرف یورولوجسٹ / ماہرِ بانجھ پن کے نسخے سے — ٹیکے اور Clomid/Arimidex کی مقدار ماہر خون کے ٹیسٹ دیکھ کر طے کرتا ہے · 3 ماہ بعد Semen Analysis دوبارہ</div></details>` : ''}
      ${(()=>{ const dn = okD.length + badD.length, tot = dn + pendN, po = dn ? Math.round(okD.length * 100 / dn) : 0, pb = dn ? 100 - po : 0, pd = tot ? Math.round(dn * 100 / tot) : 0;
        return `<div class="bj-pct">
          <div class="bj-cnt"><span class="ok">✓ صحیح: ${okD.length} (${po}٪)</span><span class="bad">✗ خراب: ${badD.length} (${pb}٪)</span><span class="pd">⏳ باقی: ${pendN}</span></div>
          ${dn ? `<div class="bj-bar" style="background:linear-gradient(to left, #1f9d55 0 ${po}%, #e0524f ${po}% 100%);"></div>
          <div class="bj-hint">جو ${dn} ٹیسٹ ہو چکے ان میں سے <b style="color:#1f9d55;">${po}٪ صحیح</b> اور <b style="color:#e0524f;">${pb}٪ خراب</b> · کل ${tot} میں سے ${dn} ٹیسٹ ہو گئے (${pd}٪ مکمل)</div>` : '<div class="bj-hint">ابھی کوئی ٹیسٹ نہیں ہوا</div>'}
        </div>`; })()}
      <div class="bj-box ok"><div class="bj-bh">✅ صحیح ٹیسٹ (${okD.length}) — دوبارہ کروانے کی ضرورت نہیں</div>
        ${okD.length ? okD.map(row).join('') : '<div class="bj-hint">ابھی کوئی ٹیسٹ صحیح نہیں آیا — نارمل رپورٹ بھیجیں تو یہاں سبز ✓ کے ساتھ آ جائے گا۔</div>'}
      </div>
      ${badD.length ? `<div class="bj-box bad"><div class="bj-bh">❌ خراب ٹیسٹ (${badD.length}) — پہلے ان کا علاج مکمل کریں، پھر یہی ٹیسٹ دوبارہ کروائیں</div>
        ${badD.map(row).join('')}
        ${treat.length ? `<details class="bj-tdet"><summary>🩺 ان بیماریوں کا علاج اور دوائیں دیکھیں (${treat.length})</summary>${treatHtml(treat)}</details>` : ''}
        <div class="bj-hint">علاج کے بعد یہی ٹیسٹ دوبارہ کروا کر رپورٹ بھیجیں — ٹھیک آئے تو سبز ✓ لگ جائے گا</div></div>` : ''}
      <label class="btn bj-up">📷 ${s === 'm' ? 'مرد' : 'عورت'} کی رپورٹ کی تصویر بھیجیں<input type="file" accept="image/*" multiple hidden onchange="banjhReport('${s}', this)"></label>
      <div id="bjStatus_${s}" class="bj-status"></div>
      <div class="bj-bh" style="margin-top:12px; color:var(--gold);">⏳ باقی ٹیسٹ (${pendN}) — جو ابھی نہیں ہوئے، مرحلہ وار</div>
      ${stages}
    </div>`;
  }
  // فہرست سے باہر والا ٹیسٹ (رپورٹ سے آیا): نتیجہ بدلیں یا ہٹائیں
  // پوری اسکرین پر رپورٹ: پورا صفحہ، ٹیپ سے بڑا/چھوٹا، دو انگلیوں سے زوم
  window.banjhView = (src)=>{
    const o = document.createElement('div'); o.className = 'bj-view';
    o.innerHTML = `<div class="bj-vbar"><button type="button" data-z="-">➖</button><button type="button" data-z="+">➕</button><button type="button" data-z="x">✖ بند کریں</button></div><div class="bj-vbody"><img alt="رپورٹ"></div>`;
    const img = o.querySelector('img'); img.src = src;
    let z = 1; const set = ()=>{ img.style.width = (100 * z) + '%'; };
    o.querySelector('.bj-vbar').addEventListener('click', e=>{ const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.z === 'x'){ o.remove(); return; } z = Math.max(1, Math.min(5, z + (b.dataset.z === '+' ? .5 : -.5))); set(); });
    img.addEventListener('click', ()=>{ z = z > 1 ? 1 : 2.5; set(); });
    document.body.appendChild(o); set();
  };
  window.banjhExtra = async (s, k)=>{
    const c = CUR, ex = (c[s].extra = c[s].extra || {}), r = ex[k] || {};
    const a = prompt(k + '\n\n1 = ✓ ٹھیک\n2 = ✗ خراب\n0 = ہٹا دیں', r.status === 'ok' ? '1' : '2');
    if(a === null) return;
    const m = a.trim().match(/^([012])/); if(!m) return;
    if(m[1] === '0') delete ex[k]; else ex[k] = Object.assign({}, r, { status: m[1] === '1' ? 'ok' : 'bad', date: Date.now() });
    c.log.push({ t:Date.now(), side:s, text: k + ': ' + (m[1] === '0' ? 'ہٹا دیا' : m[1] === '1' ? '✓ ٹھیک' : '✗ خراب') + ' (خود لکھا)' });
    await put(c); render();
  };
  // ریکارڈ: ہر رپورٹ ایک خانے میں — تصویریں اوپر، پھر ✅ ٹھیک / ❌ خراب + علاج / 👉 اگلے ٹیسٹ
  function logEntries(c){
    const out = []; let pend = [];
    (c.log || []).forEach(e=>{
      if(/^\(رپورٹ کا صفحہ \d+\)$/.test(e.text || '')){ if(e.img) pend.push(e.img); return; }
      const g = Object.assign({}, e);
      g.imgs = (e.imgs || []).slice();
      if(e.img) g.imgs.push(e.img);
      if(pend.length){ g.imgs = pend.concat(g.imgs); pend = []; }
      out.push(g);
    });
    if(pend.length) out.push({ t: Date.now(), side: '', imgs: pend, text: '' });
    return out.reverse();
  }
  // کسی ٹیسٹ کی بھیجی گئی رپورٹیں (تصویریں): نئی رپورٹ میں نشان (rep) سے، پرانی میں رپورٹ کی سطروں سے پہچان کر
  function reportsFor(c, s, id){
    const r = (c[s].tests[id] || {});
    const seen = new Set();
    let list = logEntries(c).map(e=> Object.assign({}, e, { imgs: (e.imgs || []).filter(u=> !seen.has(u) && seen.add(u)) })).filter(e=> e.side === s && e.imgs && e.imgs.length && (e.t === r.rep || (()=>{ const p = logParse(e); return p.ok.concat(p.bad).some(l=> keyFor(s, l) === id); })()));
    // نئی (صاف) کاپی موجود ہو تو پرانی دھندلی کاپیاں نہ دکھائیں — ایک ہی رپورٹ ایک بار
    if(list.some(e=> e.hashes)) list = list.filter(e=> e.hashes);
    return list.filter(e=> e.imgs.length);
  }
  function reportsHtml(c, s, id){
    const list = reportsFor(c, s, id); if(!list.length) return '';
    const n = list.reduce((a, e)=> a + e.imgs.length, 0);
    return `<details class="bj-tdet bj-rdet" onclick="event.stopPropagation()"><summary>📄 بھیجی گئی رپورٹ دیکھیں (${n})</summary>
      ${list.map(e=> `<div class="bj-rd">📅 ${new Date(e.t).toLocaleString('en-GB')} <button type="button" class="bj-undo" onclick="event.stopPropagation(); banjhDelRep('${s}', ${+e.t})">🗑 یہ رپورٹ ڈیلیٹ کریں</button></div><div class="bj-imgs">${e.imgs.map(u=> `<img src="${u}" alt="رپورٹ" class="bj-thumb" onclick="event.stopPropagation(); banjhView(this.src)">`).join('')}</div>`).join('')}
      <div class="bj-hint" style="padding:0 10px 8px;">تصویر پر ٹیپ کریں — پورا صفحہ کھل جائے گا</div></details>`;
  }
  function logParse(e){
    if(e.ok || e.bad) return e;
    const r = { summary: [], ok: [], bad: [], treat: [], next: [] };
    String(e.text || '').split('\n').forEach(l=>{
      l = l.trim(); if(!l) return;
      let m;
      if((m = l.match(/^[✓✔]\s*(.*)$/))) r.ok.push(m[1]);
      else if((m = l.match(/^[✗✖]\s*(.*)$/))) r.bad.push(m[1]);
      else if((m = l.match(/^•\s*(.*)$/))) (/زیادہ|کم|انفیکشن|خراب|غیر نارمل|abnormal|high|low/i.test(m[1]) ? r.bad : r.ok).push(m[1]);
      else if((m = l.match(/^🩺\s*علاج کریں\s*:\s*(.*)$/))) r.treat = m[1].split(/\s*،\s*/).filter(Boolean);
      else if((m = l.match(/^👉\s*اگلا ٹیسٹ\s*:\s*(.*)$/))) r.next = m[1].split(/\s*،\s*/).filter(Boolean);
      else r.summary.push(l);
    });
    r.summary = r.summary.join('\n');
    return r;
  }
  function logHtml(c){
    const list = logEntries(c);
    return `<h3 style="color:var(--gold); margin:18px 0 6px; text-align:center;">📒 مکمل ریکارڈ (${list.length})</h3>`
      + (list.map(e=>{
        const p = logParse(e), isRep = p.ok.length || p.bad.length || p.treat.length || p.next.length;
        const li = a=> `<ol>${a.map(x=> `<li>${esc(x)}</li>`).join('')}</ol>`;
        return `<div class="bj-log bj-${e.side}"><div class="bj-log-h">${e.side === 'm' ? '👨 مرد' : e.side === 'f' ? '👩 عورت' : '📝'} · ${new Date(e.t).toLocaleString('en-GB')}${e.imgs.length ? ' · 📷 ' + e.imgs.length + ' صفحے' : ''}</div>
          ${e.imgs.length ? `<div class="bj-imgs">${e.imgs.map(u=> `<img src="${u}" alt="رپورٹ" class="bj-thumb" onclick="this.classList.toggle('big')">`).join('')}</div>` : ''}
          ${isRep ? `${p.summary ? `<div class="bj-lsum">${esc(p.summary)}</div>` : ''}
            ${p.ok.length ? `<div class="bj-box ok"><div class="bj-bh">✅ یہ ٹیسٹ ہو گئے اور ٹھیک ہیں — دوبارہ کروانے کی ضرورت نہیں</div>${li(p.ok)}</div>` : ''}
            ${p.bad.length ? `<div class="bj-box bad"><div class="bj-bh">❌ یہ ٹیسٹ خراب ہیں</div>${li(p.bad)}
              ${p.treat.length ? `<details class="bj-tdet"><summary>🩺 ان بیماریوں کا علاج اور دوائیں دیکھیں (${p.treat.length})</summary>${treatHtml(p.treat)}</details>` : ''}
              <div class="bj-hint" style="font-weight:700;">علاج مکمل ہونے کے بعد یہی ٹیسٹ دوبارہ کروا کر رپورٹ دکھائیں</div></div>` : ''}
            ${p.next.length ? `<div class="bj-next"><div class="bj-bh">👉 آگے یہ ٹیسٹ کروائیں:</div>${li(p.next)}</div>` : ''}`
          : `<div style="white-space:pre-wrap;">${esc(e.text || '')}</div>`}
        </div>`;
      }).join('') || '<p style="text-align:center; color:var(--muted);">ابھی کوئی رپورٹ نہیں</p>');
  }
  function render(){
    const c = CUR, el = root(); if(!c || !el) return;
    el.innerHTML = `<div style="text-align:center; margin-bottom:8px;"><button type="button" class="btn" onclick="banjhList()">⬅ تمام کھاتے</button></div>
      <div class="bj-head">👨 ${esc(c.husband)} <span style="color:var(--muted);">&</span> 👩 ${esc(c.wife)}<div class="bj-case-meta">کھاتہ: ${fmtD(c.created)} · آخری تبدیلی: ${fmtD(c.updated || c.created)}</div></div>
      <div class="bj-tabs"><button type="button" class="${TAB === 'm' ? 'on' : ''}" onclick="banjhTab('m')">👨 مرد</button><button type="button" class="${TAB === 'f' ? 'on' : ''}" onclick="banjhTab('f')">👩 عورت</button></div>
      <div class="bj-cols tab-${TAB}">${sideHtml(c, 'm')}${sideHtml(c, 'f')}</div>
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:14px 0;">
        <button type="button" class="btn secondary" onclick="banjhNote()">📝 نوٹ لکھیں</button>
        <button type="button" class="btn secondary" onclick="banjhRename()">✏ نام درست کریں</button>
        <button type="button" class="btn secondary" style="color:#e0524f; border-color:#e0524f;" onclick="banjhDelete()">🗑 کھاتہ ڈیلیٹ</button>
      </div>`;
  }
  // "تمام کھاتے" بٹن: فون کے واپسی بٹن جیسا (تاریخ میں ایک قدم پیچھے)
  window.banjhList = ()=>{ try{ if(history.state && history.state.sub === 'bj'){ history.back(); return; } }catch(e){} list(); };
  window.banjhOnPop = st=>{ if(st && st.sub === 'bj' && st.id){ if(!CUR || CUR.id !== st.id) banjhOpen(st.id, true); } else if(CUR) list(); };
  window.banjhTab = s=>{ TAB = s; render(); };

  // ٹیسٹ پر ٹیپ: خود سے نتیجہ لکھیں
  window.banjhTest = async (s, id)=>{
    const c = CUR, r = c[s].tests[id] || {};
    const a = prompt(ALL[id].name + '\n\nنتیجہ لکھیں:\n1 = ✔ ٹھیک\n2 = ✖ خراب\n0 = ابھی نہیں ہوا (صاف کریں)\n\n(نمبر کے بعد چاہیں تو ویلیو/نوٹ بھی لکھیں، مثلاً: 2 سپرم 8 ملین)', r.status ? (r.status === 'ok' ? '1 ' : '2 ') + (r.value || '') : '');
    if(a === null) return;
    const m = a.trim().match(/^([012])\s*(.*)$/);
    if(!m){ alert('پہلے 1، 2 یا 0 لکھیں'); return; }
    if(m[1] === '0') delete c[s].tests[id];
    else c[s].tests[id] = { status: m[1] === '1' ? 'ok' : 'bad', value: m[2] || r.value || '', note: r.note || '', date: Date.now(), manual: true };
    c[s].next = (c[s].next || []).filter(x=> x !== id);
    c.log.push({ t:Date.now(), side:s, text: ALL[id].name + ': ' + (m[1] === '0' ? 'صاف کیا' : (m[1] === '1' ? '✔ ٹھیک' : '✖ خراب') + (m[2] ? ' — ' + m[2] : '')) + ' (خود لکھا)' });
    await put(c); render();
  };
  // رپورٹ نہیں بھیجی مگر صحیح تھی: خود سبز ٹک (نشان کے ساتھ کہ ہاتھ سے لگایا)
  window.banjhOk = async (s, id)=>{
    const v = prompt(ALL[id].en + ' — رپورٹ صحیح تھی\n\nویلیو لکھیں (اختیاری، مثلاً 2.4 ng/ml) — خالی چھوڑ کر OK بھی دبا سکتے ہیں:', '');
    if(v === null) return;
    const c = CUR;
    c[s].tests[id] = { status:'ok', value: v.trim(), note:'نارمل (رپورٹ کے مطابق — خود لکھا)', date: Date.now(), manual: true };
    c[s].next = (c[s].next || []).filter(x=> x !== id);
    c.log.push({ t:Date.now(), side:s, text: ALL[id].name + ': ✓ صحیح' + (v.trim() ? ' — ' + v.trim() : '') + ' (خود ٹک کیا)' });
    await put(c); render();
  };
  // غلطی سے لگا ٹک واپس: ٹیسٹ دوبارہ "باقی" میں
  // بھیجی گئی رپورٹ ڈیلیٹ: رپورٹ اور اسی سے لگے سب ✓/✗ ہٹ جائیں — ٹیسٹ دوبارہ "باقی" میں، علاج خود بدل جائے
  window.banjhDelRep = async (s, t)=>{
    const c = CUR; if(!c) return;
    const hit = Object.keys(c[s].tests || {}).filter(k=> c[s].tests[k] && c[s].tests[k].rep === t);
    const names = hit.map(k=> ALL[k] ? ALL[k].en : k);
    if(!confirm('یہ رپورٹ ڈیلیٹ کریں؟' + (names.length ? '\n\nاس رپورٹ سے لگے یہ نتیجے بھی ہٹ جائیں گے:\n• ' + names.join('\n• ') : ''))) return;
    hit.forEach(k=>{ delete c[s].tests[k]; (c[s].cleared = c[s].cleared || {})[k] = Date.now(); });
    const ex = c[s].extra || {}; Object.keys(ex).forEach(k=>{ if(ex[k] && ex[k].rep === t) delete ex[k]; });
    c.log = (c.log || []).filter(e=> !(e.side === s && +e.t === +t));
    if(c[s].treat) c[s].treat = [];
    await put(c); render();
  };
  // کسی ٹیسٹ کا نتیجہ (✓ یا ✗) ہٹائیں — ٹیسٹ دوبارہ "باقی ٹیسٹ" میں
  window.banjhDelResult = async (s, id)=>{
    const c = CUR; if(!c) return;
    // فہرست سے باہر والا ٹیسٹ (جیسے ESR) — رپورٹ میں آیا تھا
    if(!c[s].tests[id] && c[s].extra && c[s].extra[id]){
      if(!confirm(id + '\n\nاس ٹیسٹ کا نتیجہ ڈیلیٹ کریں؟')) return;
      delete c[s].extra[id]; (c[s].clearedX = c[s].clearedX || {})[id] = Date.now(); await put(c); render(); return;
    }
    if(!c[s].tests[id]) return;
    if(!confirm((ALL[id] ? ALL[id].en : id) + '\n\nاس ٹیسٹ کا نتیجہ ڈیلیٹ کریں؟ ٹیسٹ دوبارہ "باقی ٹیسٹ" میں چلا جائے گا۔')) return;
    delete c[s].tests[id]; (c[s].cleared = c[s].cleared || {})[id] = Date.now(); await put(c); render();
  };
  window.banjhUndo = async (s, id)=>{
    if(!confirm(ALL[id].en + '\n\nیہ ٹک واپس لے لیں؟ ٹیسٹ دوبارہ "باقی ٹیسٹ" میں چلا جائے گا۔')) return;
    const c = CUR; delete c[s].tests[id]; (c[s].cleared = c[s].cleared || {})[id] = Date.now();
    c.log.push({ t:Date.now(), side:s, text: ALL[id].name + ': ٹک واپس لیا (خود)' });
    await put(c); render();
  };
  window.banjhNote = async ()=>{
    const n = prompt('نوٹ لکھیں (مثلاً کون سا علاج شروع کیا):'); if(!n || !n.trim()) return;
    CUR.log.push({ t:Date.now(), side:'', text:'📝 ' + n.trim() }); await put(CUR); render();
  };
  window.banjhRename = async ()=>{
    const h = prompt('شوہر کا نام:', CUR.husband); if(h === null) return;
    const w = prompt('بیوی کا نام:', CUR.wife); if(w === null) return;
    if(h.trim()) CUR.husband = h.trim(); if(w.trim()) CUR.wife = w.trim();
    await put(CUR); render();
  };
  // ⋮ مینیو: کھولیں / نام درست / ڈیلیٹ
  window.banjhMenu = (btn, id)=>{
    const old = document.querySelector('.bj-menu'); if(old){ const same = old.previousElementSibling === btn; old.remove(); if(same) return; }
    const m = document.createElement('div'); m.className = 'bj-menu';
    [['📂 کھاتہ کھولیں', ()=> banjhOpen(id)], ['✏ نام درست کریں', ()=> banjhRenameId(id)], ['🗑 ڈیلیٹ کریں', ()=> banjhDeleteId(id), 1]].forEach(([t, fn, red])=>{
      const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if(red) b.style.color = '#e0524f';
      b.onclick = e=>{ e.stopPropagation(); m.remove(); fn(); }; m.appendChild(b);
    });
    btn.after(m);
  };
  document.addEventListener('click', ()=>{ const m = document.querySelector('.bj-menu'); if(m) m.remove(); });
  window.banjhRenameId = async (id)=>{
    const c = await get(id); if(!c) return;
    const h = prompt('شوہر کا نام:', c.husband); if(h === null) return;
    const w = prompt('بیوی کا نام:', c.wife); if(w === null) return;
    if(h.trim()) c.husband = h.trim(); if(w.trim()) c.wife = w.trim();
    await put(c); list();
  };
  window.banjhDeleteId = async (id)=>{
    const c = await get(id); if(!c) return;
    if(!confirm('"' + c.husband + ' & ' + c.wife + '" کا پورا کھاتہ (سب ٹیسٹ اور رپورٹیں) ہمیشہ کے لیے ڈیلیٹ کر دیں؟')) return;
    await del(id); list();
  };
  window.banjhDelete = async ()=>{
    if(!confirm('"' + CUR.husband + ' & ' + CUR.wife + '" کا پورا کھاتہ ہمیشہ کے لیے ڈیلیٹ کر دیں؟')) return;
    await del(CUR.id); list();
  };

  // ---------- رپورٹ کی تصویر → AI ----------
  function shrink(file, max, q){
    return new Promise((ok, no)=>{
      const img = new Image(), u = URL.createObjectURL(file);
      img.onload = ()=>{ const k = Math.min(1, max / Math.max(img.width, img.height)); const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(u); ok(cv.toDataURL('image/jpeg', q)); };
      img.onerror = ()=>{ URL.revokeObjectURL(u); no(new Error('تصویر نہیں کھلی')); };
      img.src = u;
    });
  }
  window.banjhReport = async (s, input, target)=>{
    const files = Array.from(input.files || []).slice(0, 3); input.value = '';
    if(!files.length) return;
    const c = CUR, st = document.getElementById('bjStatus_' + s);
    const say = (t, col)=>{ const e = document.getElementById('bjStatus_' + s); if(e){ e.style.color = col || 'var(--muted)'; e.textContent = t; } };
    if(!navigator.onLine){ say('No internet 🛜 — رپورٹ پڑھنے کے لیے انٹرنیٹ آن کریں (باقی سب آف لائن چلتا ہے)', '#e0524f'); return; }
    say('⏳ رپورٹ پڑھی جا رہی ہے... (آدھا منٹ لگ سکتا ہے)');
    let images, thumbs;
    let hashes = [];
    try{
      images = await Promise.all(files.map(f=> shrink(f, 1600, .82)));
      // محفوظ کاپی: تقریباً اصل جیسی صاف (2400px تک) تاکہ پورا صفحہ ویسا ہی کھلے جیسا بھیجا
      thumbs = await Promise.all(files.map(f=> shrink(f, 2400, .9)));
      hashes = await Promise.all(files.map(async f=> { try{ const h = await crypto.subtle.digest('SHA-256', await f.arrayBuffer()); return Array.from(new Uint8Array(h)).slice(0, 12).map(b=> b.toString(16).padStart(2, '0')).join(''); }catch(e){ return ''; } }));
    }
    catch(e){ say('⚠ ' + e.message, '#e0524f'); return; }
    const tests = TESTS[s].map((g, gi)=> g.items.map(([id, en, ur, hint])=> ({ id, name: en + ' — ' + ur, stage: gi + 1, hint }))).flat();
    const done = Object.keys(c[s].tests).map(id=> ({ id, name: ALL[id] ? ALL[id].name : id, status: c[s].tests[id].status, value: c[s].tests[id].value }));
    let d = null;
    try{
      const r = await fetch('/api/notify-disease?banjh=1', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ side: s, images, tests, done, target: target || '' }) });
      d = await r.json().catch(()=> ({}));
      if(!r.ok || d.error){ say('⚠ ' + (d.error || ('خرابی ' + r.status)), '#e0524f'); return; }
    }catch(e){ say('No internet 🛜 — انٹرنیٹ آن کر کے دوبارہ کوشش کریں', '#e0524f'); return; }
    const lines = [], okL = [], badL = [], repT = Date.now();
    // رپورٹ پر چھپا نام اسی ٹیسٹ کا ہے؟ نہیں تو صحیح ٹیسٹ میں، ورنہ "دوسرے" میں — غلط جگہ کبھی نہیں
    const moved = [];
    d.other = d.other || [];
    d.results = (d.results || []).filter(x=>{
      const pr = String(x.printed || '').trim();
      // پرانا نتیجہ ہی دہرایا گیا (اس رپورٹ میں نہیں چھپا) — نظر انداز
      const old0 = c[s].tests[x.id];
      if(old0 && old0.status && old0.status === x.status && String(old0.value || '').trim() === String(x.value || '').trim() && (!pr || !fitsT(x.id, pr))) return false;
      if(!pr || !ALL[x.id] || fitsT(x.id, pr)) return true;
      const ok2 = Object.keys(ALL).find(k=> ALL[k].side === s && fitsT(k, pr) && IDRE[k]);
      if(ok2){ moved.push(pr + ' → ' + ALL[ok2].en); x.id = ok2; return true; }
      d.other.push({ name: pr, value: x.value, status: x.status, note: x.note }); return false;
    });
    (d.results || []).forEach(x=>{
      if(!ALL[x.id] || ALL[x.id].side !== s) return;
      if(x.status !== 'ok' && x.status !== 'bad') return;
      c[s].tests[x.id] = { status: x.status, value: x.value || '', note: x.note || '', date: Date.now(), rep: repT };
      const ln = ALL[x.id].name + (x.value ? ': ' + x.value : '') + (x.note ? ' — ' + x.note : '');
      lines.push((x.status === 'ok' ? '✓ ' : '✗ ') + ln); (x.status === 'ok' ? okL : badL).push(ln);
    });
    c[s].extra = c[s].extra || {};
    (d.other || []).forEach(x=>{
      if(x.status !== 'ok' && x.status !== 'bad'){ const tx = (x.note || '') + ' ' + (x.value || ''); x.status = /زیادہ|کم|high|low|abnormal|خراب|انفیکشن/i.test(tx) ? 'bad' : /نارمل|normal|ٹھیک|within|صحیح/i.test(tx) ? 'ok' : ''; }
      if(x.status === 'ok' || x.status === 'bad'){
        const id = keyFor(s, x.name), rec = { status: x.status, value: x.value || '', note: x.note || '', date: Date.now(), rep: repT };
        if(id) c[s].tests[id] = rec; else c[s].extra[x.name] = rec;
      }
      const ln = x.name + (x.value ? ': ' + x.value : '') + (x.note ? ' — ' + x.note : '');
      lines.push((x.status === 'ok' ? '✓ ' : x.status === 'bad' ? '✗ ' : '• ') + ln);
      if(x.status === 'ok') okL.push(ln); else if(x.status === 'bad') badL.push(ln);
    });
    // خانے سے بھیجی رپورٹ: AI نے اس ٹیسٹ کا الگ نتیجہ نہ دیا ہو تو پوری رپورٹ کا فیصلہ اسی ٹیسٹ پر
    const tgtMiss = target && ALL[target] && !(d.results || []).some(x=> x.id === target);
    if(tgtMiss && false){
      const all = (d.results || []).concat(d.other || []).filter(x=> x.status === 'ok' || x.status === 'bad');
      if(all.length){
        const bad = all.filter(x=> x.status === 'bad');
        c[s].tests[target] = { status: bad.length ? 'bad' : 'ok', value: all.map(x=> (x.name || (ALL[x.id] ? ALL[x.id].en : x.id)) + ' ' + (x.value || '') + (x.status === 'ok' ? ' ✓' : ' ✗')).join('، '), note: bad.map(x=> x.note).filter(Boolean).join('، ') || 'نارمل', date: Date.now(), rep: repT };
        (d.other || []).forEach(o=>{ if(c[s].extra) delete c[s].extra[o.name]; });
        okL.length = 0; badL.length = 0; (bad.length ? badL : okL).push(ALL[target].name + ': ' + c[s].tests[target].value);
      }
    }
    if(Array.isArray(d.treat)) c[s].treat = d.treat;
    c[s].next = (d.next || []).filter(id=> ALL[id] && ALL[id].side === s);
    const text = (d.summary ? d.summary + '\n' : '') + lines.join('\n')
      + (c[s].treat.length ? '\n🩺 علاج کریں: ' + c[s].treat.join('، ') : '')
      + (c[s].next.length ? '\n👉 اگلا ٹیسٹ: ' + c[s].next.map(id=> ALL[id].name).join('، ') : '');
    // وہی رپورٹ دوبارہ بھیجی ہو تو تصویر دوبارہ محفوظ نہ کریں (پرانی والی ہی کافی)
    const seenH = new Set((c.log || []).flatMap(e=> e.hashes || []));
    const keep = thumbs.map((u, i)=> !(hashes[i] && seenH.has(hashes[i])));
    thumbs = thumbs.filter((u, i)=> keep[i]); hashes = hashes.filter((h, i)=> keep[i]);
    if(!thumbs.length){
      // ساری تصویریں پہلے کی ہیں: پرانی رپورٹ کو ہی اس ٹیسٹ سے جوڑ دیں
      const old = (c.log || []).find(e=> (e.hashes || []).some(h=> seenH.has(h)) && e.side === s);
      if(old) Object.keys(c[s].tests).forEach(k=>{ if(c[s].tests[k].rep === repT) c[s].tests[k].rep = old.t; });
    }
    c.log.push({ t: repT, side: s, imgs: thumbs, hashes, text, summary: d.summary || '', ok: okL, bad: badL, treat: c[s].treat.slice(), next: c[s].next.map(id=> ALL[id].name) });
    await put(c);
    render();
    if(tgtMiss && lines.length){ say('ℹ یہ رپورٹ "' + ALL[target].en + '" کی نہیں لگتی — رپورٹ پر جو ٹیسٹ چھپے تھے، نتیجہ انہی کے خانوں میں لگا دیا', '#c9821b'); return; }
    say(lines.length ? '✅ رپورٹ پڑھ لی — نتیجہ اوپر لگ گیا' : '⚠ اس تصویر میں فہرست کا کوئی ٹیسٹ صاف نہیں پڑھا جا سکا — صاف تصویر بھیجیں یا ٹیسٹ پر ٹیپ کر کے خود لکھیں', lines.length ? 'var(--leaf)' : '#c9821b');
  };

  // ---------- بیک اپ ----------
  window.banjhExport = async ()=>{
    const cases = await all();
    const blob = new Blob([JSON.stringify({ app:'banjh', v:1, at:Date.now(), cases })], { type:'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'banjh-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  };
  window.banjhImport = async (input)=>{
    const f = input.files && input.files[0]; input.value = ''; if(!f) return;
    try{
      const j = JSON.parse(await f.text());
      if(!j || j.app !== 'banjh' || !Array.isArray(j.cases)) throw new Error('یہ بیک اپ فائل نہیں');
      const have = new Map((await all()).map(c=> [c.id, c]));
      let n = 0;
      for(const c of j.cases){ if(!c || !c.id) continue; const o = have.get(c.id); if(!o || (c.updated || 0) >= (o.updated || 0)){ const u = c.updated; await put(c); c.updated = u; n++; } }
      alert('✅ ' + n + ' کھاتے واپس لگ گئے'); list();
    }catch(e){ alert('⚠ ' + e.message); }
  };

  // ---------- انداز ----------
  const css = document.createElement('style');
  css.textContent = `
  .bj-new{display:grid; grid-template-columns:1fr 1fr; gap:8px;}
  .bj-new .btn{grid-column:1 / -1;}
  .bj-new input{width:100%; box-sizing:border-box;}
  .bj-case{border:1px solid var(--border); border-right:5px solid var(--gold); border-radius:12px; padding:10px 12px; margin:8px 0; background:var(--card); cursor:pointer;}
  .bj-case{position:relative;}
  .bj-dots{position:absolute; top:6px; left:6px; width:32px; height:32px; border:none; background:transparent; color:var(--gold); font-size:1.5rem; line-height:1; border-radius:50%; cursor:pointer;}
  .bj-dots:hover{background:var(--border);}
  .bj-menu{position:absolute; top:40px; left:6px; z-index:20; background:var(--card); border:1px solid var(--border); border-radius:10px; box-shadow:0 6px 18px rgba(0,0,0,.18); display:flex; flex-direction:column; min-width:170px; overflow:hidden;}
  .bj-menu button{background:none; border:none; border-bottom:1px solid var(--border); padding:10px 14px; text-align:right; font-family:inherit; font-size:.92rem; color:var(--text); cursor:pointer;}
  .bj-menu button:last-child{border-bottom:none;}
  .bj-case-names{padding-left:40px; font-weight:700; color:var(--gold); font-size:1.05rem;}
  .bj-case-meta{font-size:.78rem; color:var(--muted); margin-top:2px;}
  .bj-case-meta .ok, .bj-ic.ok{color:#1f9d55;} .bj-case-meta .bad, .bj-ic.bad{color:#e0524f;}
  .bj-backup{display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:14px;}
  .bj-note{font-size:.78rem; color:var(--muted); text-align:center; margin-top:8px;}
  .bj-head{text-align:center; font-weight:700; color:var(--gold); font-size:1.15rem;}
  .bj-tabs{display:none; gap:6px; margin:10px 0;}
  .bj-tabs button{flex:1; padding:8px; border-radius:20px; border:1px solid var(--gold); background:var(--card); color:var(--gold); font-family:inherit; font-size:1rem;}
  .bj-tabs button.on{background:var(--gold); color:#fff;}
  .bj-cols{display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:10px;}
  @media (max-width:760px){ .bj-tabs{display:flex;} .bj-cols{grid-template-columns:1fr;} .bj-cols.tab-m .bj-f, .bj-cols.tab-f .bj-m{display:none;} }
  .bj-side{border:1px solid var(--border); border-radius:12px; padding:8px; background:var(--card);}
  .bj-side h3{color:var(--gold); text-align:center; margin:2px 0 8px; font-size:1.05rem;}
  .bj-m{border-top:4px solid #2b6cb0;} .bj-f{border-top:4px solid #c05680;}
  .bj-next{background:rgba(201,130,27,.12); border:1px solid #c9821b; border-radius:10px; padding:6px 10px; font-size:.88rem; margin-bottom:6px;}
  .bj-next.done{background:rgba(31,157,85,.1); border-color:#1f9d55; color:#1f9d55;}
  .bj-bt{width:100%; border-collapse:collapse; margin:4px 0; font-size:.88rem; background:#fff;} .bj-bt th, .bj-bt td{border:1px solid #d7e3f4; padding:4px 8px; text-align:right;} .bj-bt th{background:#eef4fc; color:#2a5ea8; white-space:nowrap; width:1%;} .bj-bt .bj-brand{font-size:1.05rem;}
  .bj-bt.alt th{width:auto; text-align:center;} .bj-bt.alt td{text-align:center;} .bj-an{font-size:.75rem; color:#b03a37;}
  .bj-gen{font-size:.8rem; color:var(--muted); margin:2px 0 4px;} .bj-altp{background:#e8f6ee; border-radius:8px; padding:4px 6px; margin:6px 0;} .bj-altt{color:#1e7a46; font-weight:700; font-size:.85rem; margin-bottom:2px;}
  .bj-cloud{border:1px solid #64b5f6; background:rgba(100,181,246,.08); border-radius:10px; padding:8px 10px; margin:10px 0; font-size:.88rem;}
  .bj-treat{background:rgba(224,82,79,.08); border:1px solid #e0524f; border-radius:10px; padding:6px 10px; font-size:.88rem; margin-bottom:6px;}
  .bj-treat ul{margin:4px 18px 0 0; padding:0;}
  .bj-up{display:block; text-align:center; margin:8px 0; cursor:pointer;}
  .bj-status{font-size:.85rem; text-align:center; min-height:1em;}
  .bj-st{background:var(--gold); color:#fff; border-radius:8px; padding:3px 10px; font-size:.82rem; margin:10px 0 4px;}
  .bj-test{display:flex; gap:8px; align-items:flex-start; padding:7px 6px; border-bottom:1px dashed var(--border); cursor:pointer; font-size:.88rem;}
  .bj-test.ok{background:rgba(31,157,85,.08);} .bj-test.bad{background:rgba(224,82,79,.08);} .bj-test.nx{background:rgba(201,130,27,.1);}
  .bj-en{font-family:Poppins, Arial, sans-serif; font-size:.95rem; display:inline-block; direction:ltr; unicode-bidi:isolate;}
  .bj-sum{border:2px solid var(--gold); border-radius:10px; padding:6px 8px; margin-bottom:8px; background:var(--card);}
  .bj-cnt{display:flex; gap:6px; flex-wrap:wrap; margin:4px 0;}
  .bj-cnt span{border-radius:12px; padding:1px 10px; font-weight:700; font-size:.85rem; color:#fff;}
  .bj-cnt .ok{background:#1f9d55;} .bj-cnt .bad{background:#e0524f;} .bj-cnt .pd{background:#8a8a8a;}
  .bj-chips{display:flex; flex-wrap:wrap; gap:4px;}
  .bj-chip{font-family:Poppins, Arial, sans-serif; direction:ltr; font-size:.75rem; border-radius:10px; padding:1px 8px; border:1px solid;}
  .bj-chip.ok{color:#1f9d55; border-color:#1f9d55; background:rgba(31,157,85,.08);} .bj-chip.bad{color:#e0524f; border-color:#e0524f; background:rgba(224,82,79,.07);}
  .bj-box.all{background:rgba(31,157,85,.05); border:2px solid #1f9d55;}
  .bj-box.all > .bj-bh{color:#1f9d55;}
  .bj-no{flex:0 0 24px; height:24px; line-height:24px; border-radius:50%; text-align:center; color:#fff; font-weight:700; font-size:.8rem; font-family:Poppins, Arial, sans-serif; margin-top:2px;}
  .bj-no.ok{background:#1f9d55;} .bj-no.bad{background:#e0524f;} .bj-no.pd{background:#8a8a8a;} .bj-no.pd.nx{background:#c9821b;}
  .bj-sub{font-weight:700; font-size:.85rem; margin:8px 0 2px; padding:2px 8px; border-radius:8px; color:#fff;}
  .bj-sub.ok{background:#1f9d55;} .bj-sub.bad{background:#e0524f;}
  .bj-tl{margin:4px 22px 0 0; padding:0;} .bj-tl > li{margin:6px 0;}
  .bj-meds{background:var(--card); border:1px dashed var(--border); border-radius:8px; padding:4px 8px; margin-top:3px;}
  .bj-med{font-size:.82rem; line-height:1.9; padding:4px 0; border-bottom:1px dotted var(--border);}
  .bj-role{display:inline-block; font-size:.72rem; font-weight:700; border-radius:10px; padding:0 8px; color:#fff; margin-bottom:2px;}
  .bj-role.first{background:#1f9d55;} .bj-role.alt{background:#8a8a8a;} .bj-role.add{background:#2b6cb0;}
  .bj-one{font-size:.8rem; font-weight:700; color:#c9821b; margin-bottom:4px;}
  .bj-days{margin-right:22px; font-size:.8rem; color:#1f6f3f; font-weight:700;}
  .bj-warn{background:#fdecea; border:2px solid #e0524f; color:#b03a37; border-radius:10px; padding:6px 10px; font-size:.82rem; font-weight:700; line-height:1.9; margin-bottom:8px;}
  .bj-tdet{margin-top:8px; border:1px solid #e0524f; border-radius:10px; background:var(--card);}
  .bj-tdet > summary{cursor:pointer; padding:8px 10px; font-weight:700; color:var(--text); font-size:.92rem; list-style:none;}
  .bj-tdet > summary::-webkit-details-marker{display:none;}
  .bj-tdet > summary::before{content:'◀'; display:inline-block; margin-left:8px; color:#e0524f; transition:transform .2s;}
  .bj-tdet[open] > summary::before{transform:rotate(-90deg);}
  .bj-tdet[open] > summary{border-bottom:1px dashed var(--border);}
  .bj-tdet > .bj-tl, .bj-tdet > .bj-rx{margin-left:8px; margin-right:8px;} .bj-tdet > .bj-rx{padding-bottom:8px;}
  .bj-test, .bj-done{position:relative; padding-left:48px !important;}
  .bj-big{position:absolute; left:6px; top:50%; transform:translateY(-50%); font-size:2.4rem; font-weight:900; line-height:1; font-family:Arial, sans-serif;}
  .bj-big.ok{color:#1f9d55;} .bj-big.bad{color:#e0524f;}
  .bj-pill{white-space:normal !important;}
  .bj-info{background:#e8f1fb; border:1px solid #2b6cb0; color:#1e4e8c; border-radius:8px; padding:4px 8px; font-size:.78rem; line-height:1.8; margin-top:4px;}
  .bj-tup-h{margin:2px 4px 0; vertical-align:middle; background:var(--gold) !important; color:#fff !important;}
  .bj-tup{display:inline-block; margin-top:6px; border:1px solid var(--gold); color:var(--gold); background:var(--card); border-radius:14px; padding:2px 12px; font-size:.78rem; cursor:pointer;}
  .bj-idet{border-color:var(--gold) !important;} .bj-idet > summary{font-size:.82rem !important; color:var(--gold) !important; padding:5px 8px !important;}
  .bj-idet > summary::before{color:var(--gold) !important;}
  .bj-irow{font-size:.8rem; line-height:1.9; padding:2px 10px;} .bj-irow:last-child{padding-bottom:8px;} .bj-irow b{color:var(--gold-soft);}
  .bj-rdet{border-color:#2b6cb0 !important;} .bj-rdet > summary{font-size:.82rem !important; color:#2b6cb0 !important; padding:5px 8px !important;} .bj-rdet > summary::before{color:#2b6cb0 !important;}
  .bj-rd{font-size:.75rem; color:var(--muted); padding:4px 10px 0;} .bj-rdet .bj-imgs{padding:0 8px;}
  .bj-pct{border:1px solid var(--border); border-radius:10px; padding:6px 8px; margin-bottom:8px; background:var(--card);}
  .bj-bar{display:flex; height:12px; border-radius:6px; overflow:hidden; background:#ddd; margin:6px 0 2px;} .bj-bar span{display:block; height:100%; flex:none;} .bj-bar .ok{background:#1f9d55;} .bj-bar .bad{background:#e0524f;}
  .bj-norm{background:rgba(31,157,85,.07); border-top:1px dashed #1f9d55; margin-top:4px; padding-top:4px !important;} .bj-norm b{color:#1f9d55 !important;}
  .bj-view{position:fixed; inset:0; z-index:9999; background:#111; display:flex; flex-direction:column;}
  .bj-vbar{display:flex; gap:8px; justify-content:center; padding:8px; background:#222;} .bj-vbar button{background:#333; color:#fff; border:1px solid #555; border-radius:16px; padding:6px 14px; font-family:inherit; font-size:.95rem;}
  .bj-vbody{flex:1; overflow:auto; -webkit-overflow-scrolling:touch; touch-action:pan-x pan-y pinch-zoom;} .bj-vbody img{display:block; width:100%; height:auto; margin:0 auto; touch-action:pinch-zoom;}
  .bj-labh{font-size:.72rem; color:#7a4a00; margin-top:4px;} .bj-lab{display:inline-block; font-family:Poppins, Arial, sans-serif; font-weight:700; font-size:.85rem; background:#fff8e6; border:1px dashed #c9821b; border-radius:8px; padding:2px 10px; margin:2px 0 4px; color:#7a4a00;}
  .bj-mok{display:block; margin-top:6px; background:#e9f7ef; color:#1f7a4d; border:1px solid #1f9d55; border-radius:14px; padding:3px 12px; font-family:inherit; font-size:.8rem; cursor:pointer;}
  .bj-man{display:inline-block; margin-right:4px; background:#fff3c4; color:#7a4a00; border:1px solid #c9821b; border-radius:10px; padding:0 8px; font-size:.72rem; font-weight:700;}
  .bj-undo{background:#fff; color:#e0524f; border:1px solid #e0524f; border-radius:10px; padding:0 8px; font-family:inherit; font-size:.72rem; cursor:pointer; margin-right:4px;}
  .bj-alt{border-color:#8a8a8a !important; margin:6px 0;} .bj-alt > summary{font-size:.82rem !important; color:#555 !important; padding:5px 8px !important;} .bj-alt > summary::before{color:#8a8a8a !important;} .bj-alt .bj-med{padding:4px 8px;}
  .bj-how{margin-right:22px; font-size:.82rem; color:#1e4e8c; line-height:1.9;}
  .bj-okdet{border-color:#1f9d55 !important; margin-top:4px;} .bj-okdet > summary{font-size:.8rem !important; color:#1f7a4d !important; padding:4px 8px !important;} .bj-okdet > summary::before{color:#1f9d55 !important;} .bj-okin{padding:0 8px 8px;}
  .bj-fol{border:1px dashed #e0524f; border-radius:8px; padding:4px 8px; margin:4px 0; background:rgba(224,82,79,.05);} .bj-fol .bj-labh{color:#b03a37;}
  .bj-more{border-color:var(--gold) !important; margin-top:4px;} .bj-more > summary{font-size:.8rem !important; color:var(--gold) !important; padding:4px 8px !important;}
  .bj-wdet{border-color:#e0524f !important; margin-bottom:8px;} .bj-wdet > summary{color:#b03a37 !important; font-size:.85rem !important; padding:6px 8px !important;} .bj-wdet > summary::before{color:#e0524f !important;}
  .bj-howt{width:100%; border-collapse:collapse; margin:4px 0; font-size:.82rem; background:#f7fbff;}
  .bj-howt th{width:34%; text-align:right; color:#1e4e8c; font-weight:700; padding:3px 6px; border:1px solid #d6e4f5; white-space:nowrap; background:#eaf2fc;}
  .bj-howt td{padding:3px 6px; border:1px solid #d6e4f5; line-height:1.8;}
  .bj-howt tr.bj-mg td{background:#fff3c4; color:#7a4a00; font-size:.9rem;} .bj-howt tr.bj-mg th{background:#ffe9a8; color:#7a4a00;}
  .bj-alt-tx{margin:0 8px 8px; padding:6px 8px; border:1px solid #1f9d55; border-radius:10px; background:#f3fbf6;}
  .bj-stack tr, .bj-stack th, .bj-stack td{display:block; width:auto !important; white-space:normal !important;} .bj-stack th{border-bottom:none;}
  .bj-card{border:1px solid #1f9d55; border-radius:10px; background:#fff; margin:6px 0; overflow:hidden;}
  .bj-ct{background:#1f9d55; color:#fff; font-weight:700; font-size:.86rem; padding:4px 10px;} .bj-cn2{display:inline-block; background:#fff; color:#1f9d55; border-radius:50%; width:20px; height:20px; line-height:20px; text-align:center; font-size:.78rem; margin-left:4px;}
  .bj-cr{padding:3px 10px; font-size:.82rem; line-height:1.9; border-top:1px dashed #d6ece0;} .bj-ck{display:inline-block; min-width:92px; color:#1f7a4d; font-weight:700;}
  .bj-mrow{margin-right:22px;} .bj-lb{color:var(--muted); font-size:.75rem;}
  .bj-brand{color:#2b6cb0; font-family:Poppins, Arial, sans-serif; font-size:.85rem;} .bj-co{color:#7b3fa0; font-family:Poppins, Arial, sans-serif; font-size:.82rem;} .bj-cn{font-size:.75rem; color:var(--muted);}
  .bj-mnote{font-size:.75rem; color:#b03a37;}
  .bj-rx{font-size:.74rem; color:#b03a37; margin-top:6px; font-weight:700;}
  .bj-box{border-radius:10px; padding:6px 8px; margin-bottom:8px;}
  .bj-box.ok{background:rgba(31,157,85,.08); border:2px solid #1f9d55;}
  .bj-box.bad{background:rgba(224,82,79,.07); border:2px solid #e0524f;}
  .bj-bh{font-weight:700; font-size:.92rem; margin-bottom:4px;}
  .bj-box.ok .bj-bh{color:#1f9d55;} .bj-box.bad .bj-bh{color:#e0524f;}
  .bj-done{display:flex; gap:8px; align-items:flex-start; padding:6px 2px; border-top:1px dashed var(--border); cursor:pointer; font-size:.86rem;}
  .bj-pill{flex:0 0 auto; color:#fff; font-weight:700; font-size:.8rem; border-radius:12px; padding:1px 9px; margin-top:2px; white-space:nowrap;}
  .bj-pill.ok{background:#1f9d55;} .bj-pill.bad{background:#e0524f;}
  .bj-done.ok .bj-tn{color:#1f9d55;}
  .bj-treat ol, .bj-next ol{margin:4px 22px 0 0; padding:0;}
  .bj-st.done{background:#1f9d55;}
  .bj-basic{display:inline-block; background:#c9821b; color:#fff; font-size:.7rem; font-weight:700; border-radius:10px; padding:0 7px; margin-left:4px; direction:ltr;}
  .bj-ur{color:var(--gold); font-size:.85rem;}
  .bj-next ol{margin:4px 22px 0 0; padding:0;} .bj-next li{margin:2px 0;}
  .bj-ic{flex:0 0 22px; text-align:center; font-weight:700; font-size:1.05rem; color:var(--muted);}
  .bj-tb{flex:1;} .bj-val{color:var(--text); font-size:.82rem;} .bj-tn{color:#b03a37; font-size:.8rem;} .bj-hint{color:var(--muted); font-size:.75rem;}
  .bj-test.ok .bj-tn{color:#1f9d55;}
  .bj-log{border:1px solid var(--border); border-radius:10px; padding:8px; margin:6px 0; background:var(--card); font-size:.86rem; line-height:1.9;}
  .bj-log.bj-m{border-right:4px solid #2b6cb0;} .bj-log.bj-f{border-right:4px solid #c05680;}
  .bj-log-h{color:var(--muted); font-size:.75rem;}
  .bj-imgs{display:flex; flex-wrap:wrap; gap:6px; margin:6px 0;}
  .bj-thumb{width:84px; height:110px; object-fit:cover; border-radius:6px; border:1px solid var(--border); cursor:zoom-in;}
  .bj-thumb.big{width:100%; height:auto; object-fit:contain;}
  .bj-lsum{white-space:pre-wrap; margin:4px 0 6px;}
  .bj-log .bj-box ol, .bj-log .bj-next ol{margin:2px 22px 0 0; padding:0;}
  `;
  document.head.appendChild(css);

  window.banjhInit = ()=>{ if(!CUR) list(); };
})();
