// PLAI'S BODY RECOMP HUB — Complete Baseline, 5-Day Plan, Cardio Burn, Nutrition & Protocols

const PLAI_DATA = {
  profile: {
    name: 'ปลาย (Plai)',
    gender: 'หญิง',
    age: 27,
    heightCm: 167,
    lifestyle: [
      'เดินในชีวิตประจำวันค่อนข้างน้อย เฉลี่ย ~3,000 ก้าว/วัน',
      'เข้ายิม 5 วัน/สัปดาห์ (วันตรงกับแฟน: อังคาร, พุธ, พฤหัสบดี, เสาร์, อาทิตย์ / พักจันทร์, ศุกร์)',
      'เป้าหมายการนอน 7–8 ชม./คืน • ดื่มน้ำ 2.0–2.5 ลิตร/วัน'
    ]
  },

  inbody: {
    date: '20 ธันวาคม 2026 • 15:24 น.',
    id: '12883',
    score: 64,
    curveType: 'Skinny-Fat → เริ่มดีขึ้นชัด (กล้าม +0.8 kg • ไขมัน -0.8 kg • กระดูกเข้าเกณฑ์ปกติ)',
    weight: { val: 58.4, range: '51.0–69.0 kg' },
    smm: { val: 19.8, range: 'เพิ่มขึ้น +0.8 kg (~86%)' },
    bfm: { val: 21.0, range: 'ลดลง -0.8 kg (ปกติ 12.0–19.2 kg)' },
    pbf: { val: 36.0, range: 'ลดลง -1.6% (ปกติหญิง 18–28%)' },
    bmi: { val: 20.9, range: 'ปกติ (Obesity 97%)' },
    ffm: { val: 37.4, range: 'เพิ่ม +1.4 kg (ปกติ 41.6–50.8 kg)' },
    bmr: { val: 1178, range: 'เพิ่ม +29 kcal (ปกติ 1,244–1,438 kcal)' },
    visceralFat: { val: 11, range: 'เกินเกณฑ์ปลอดภัย (< 10)' },
    whr: { val: 0.90, range: 'ลดจาก 0.91 (ปกติ 0.75–0.85)' },
    specialCare: [
      { label: 'น้ำในร่างกาย', val: '27.4 L', sub: 'เพิ่ม +1.0 L จาก 26.4 L (เป้า 30.5+ L)' },
      { label: 'โปรตีนในร่างกาย', val: '7.1 kg', sub: 'ขยับขึ้นจาก 7.0 kg (เกณฑ์ 8.2–10.0 kg)' },
      { label: 'แร่ธาตุ / กระดูก', val: '2.85 kg', sub: 'เข้าเกณฑ์ปกติแล้ว! (2.83–3.45 kg • เดิม 2.63)' },
      { label: 'ดัชนีกล้ามเนื้อ (SMI)', val: '5.4 kg/m²', sub: 'ขยับขึ้นจาก 5.3 kg/m²' }
    ],
    ignoreNote: 'บนใบ InBody ระบุน้ำหนักเป้าหมาย 60.0 kg (+กล้ามเนื้อ 8.8 kg) และพลังงานแนะนำ 2,388 kcal — ให้มองข้ามตัวเลข 2,388 kcal นี้ไป เพราะเครื่องคำนวณเผื่อการเพิ่มกล้ามเนื้อระดับนักกีฬา หากปลายกินถึง 2,388 kcal ด้วย BMR จริง 1,178 kcal จะทำให้ไขมันพุ่งขึ้นอย่างรวดเร็ว',
    segmentalLean: [
      { part: 'แขนซ้าย', kg: '1.67 kg', pct: 78.5, note: '+0.08 kg จากสัปดาห์แรก' },
      { part: 'แขนขวา', kg: '1.55 kg', pct: 72.8, note: '+0.06 kg • เริ่มเล่นจากข้างขวาก่อน' },
      { part: 'ลำตัว', kg: '16.4 kg', pct: 84.5, note: '+0.3 kg จากสัปดาห์แรก' },
      { part: 'ขาซ้าย', kg: '5.92 kg', pct: 87.6, note: '+0.06 kg ผิวเริ่มตึงขึ้น' },
      { part: 'ขาขวา', kg: '5.94 kg', pct: 88.0, note: '+0.05 kg ผิวเริ่มตึงขึ้น' }
    ],
    segmentalFat: [
      { part: 'ลำตัว (Trunk Fat)', kg: '10.3 kg', pct: 183.2, highlight: true, note: 'ลดลง -0.3 kg จาก 10.6 kg' },
      { part: 'ขาซ้าย', kg: '3.3 kg', pct: 127.9, note: 'ลดจาก 3.4 kg → ช่วยลดผิวเปลือกส้ม' },
      { part: 'ขาขวา', kg: '3.3 kg', pct: 127.7, note: 'ลดจาก 3.4 kg → ช่วยลดผิวเปลือกส้ม' },
      { part: 'แขนซ้าย', kg: '1.5 kg', pct: 151.1 },
      { part: 'แขนขวา', kg: '1.6 kg', pct: 156.4 }
    ],
    celluliteExplain: 'สาเหตุผิวเปลือกส้ม (Cellulite): กล้ามเนื้อขาใต้ผิวบางขณะที่มีไขมันสะสม ชั้นไขมันจึงดันผิวเป็นคลื่น สัปดาห์แรกกล้ามขาขยับขึ้นและไขมันขาลดลงข้างละ -0.1 kg แล้ว ทำต่อเนื่องผิวจะยิ่งเรียบตึงขึ้น'
  },

  inbodyHistory: [
    {
      id: 'ib-2026-12-13',
      date: '13 ธ.ค. 2026',
      tag: 'Baseline (เริ่มต้น)',
      score: 62,
      weight: 57.8,
      smm: 19.0,
      bfm: 21.8,
      pbf: 37.6,
      trunkFat: 10.6,
      visceral: 11,
      whr: 0.91,
      bmr: 1149,
      water: 26.4,
      minerals: 2.63,
      builtIn: true
    },
    {
      id: 'ib-2026-12-20',
      date: '20 ธ.ค. 2026',
      tag: 'สัปดาห์ที่ 1',
      score: 64,
      weight: 58.4,
      smm: 19.8,
      bfm: 21.0,
      pbf: 36.0,
      trunkFat: 10.3,
      visceral: 11,
      whr: 0.90,
      bmr: 1178,
      water: 27.4,
      minerals: 2.85,
      builtIn: true
    }
  ],

  roadmap: {
    whyNot48: [
      '48 kg น้อยเกินไปสำหรับส่วนสูง 167 ซม. (BMI 17.2 = ผอมต่ำกว่าเกณฑ์) หากรีดลงไปถึง 48 kg มักเสียกล้ามเนื้อและมวลกระดูกที่ต่ำอยู่แล้ว ทำให้เหลือไขมัน ~28% พุงล่างและผิวเปลือกส้มยังไม่หาย แถมระบบเผาผลาญพังและโยโย่ง่าย',
      'กล้ามเนื้อแน่นกว่าไขมัน ~15–18%: น้ำหนัก 51.5–53 kg ที่มีไขมัน ~23–24% จะดูตัวเล็ก เอวคอด ขาเรียว และผิวเรียบตึงกว่าคนหนัก 48 kg ที่มีไขมัน 28–30% อย่างชัดเจน'
    ],
    phases: [
      {
        phase: 'เฟส 1 • เดือนที่ 1–6 (เป้าหมายหลักแรก)',
        weight: '53–54 kg',
        fat: 'ลดไขมัน ~6–7 kg',
        muscle: 'เพิ่มกล้ามเนื้อ ~2–2.5 kg',
        pbf: 'PBF จาก 37.6% → ต่ำกว่า 30%',
        result: 'พุงยุบ ขาเรียว ผิวเริ่มตึงขึ้นชัดเจน'
      },
      {
        phase: 'เฟส 2 • เดือนที่ 7–12 (จุดสวยที่สุดตามเป้าหมาย)',
        weight: '51.5–53 kg (BMI 18.5–19.0)',
        fat: 'ลดไขมันสะสมรวม ~9–10 kg',
        muscle: 'เพิ่มกล้ามเนื้อรวม ~3–4 kg',
        pbf: 'PBF ~23–24%',
        result: 'เอวคอด ขาเรียบเนียนไร้ผิวเปลือกส้ม ก้นกลมกระชับ สุขภาพดี'
      }
    ]
  },

  days: [
    {
      id: 'day1',
      shortLabel: 'วันที่ 1',
      shortSub: 'Bike+Core',
      fullDay: 'วันที่ 1',
      dayTag: 'DAY 1 • FAT-BURN',
      title: 'WALK + BIKE CARDIO & CORE',
      isRest: false,
      setsSummary: '8 Working Sets (เบาๆ)',
      duration: 'Core ~12 นาที • เดินชัน 15 + ปั่น 35 นาที',
      focus: 'ลดน้ำหนักจริงใน 2 เดือน • เดินชันเปิดเครื่อง 15 น. ต่อปั่นจักรยาน 35 น.',
      warmup: 'หมุนข้อต่อสะโพกและเข่า 3 นาที ก่อนเริ่มท่าท้องบนเสื่อ',
      cardio: 'Combo 50 นาที (~300 kcal จริง): เดินชัน 15 นาที (ชัน 6–8% • เร็ว 4.0–4.3 • ~95 kcal) → ต่อปั่นจักรยาน 35 นาที (Level 5–7 • 75–85 RPM • ~205 kcal จริง)',
      tip: 'เดินชันแค่ 15 นาทีเพื่อดึงหัวใจเข้าโซนเผาไขมันไวๆ แล้วค่อยย้ายมานั่งปั่นจักรยานต่ออีก 35 นาที จะเหนื่อยน้อยกว่าแต่เผาจริง ~300 kcal เต็มๆ ครับ',
      exercises: [
        {
          id: 'pf1-1',
          name: 'Dead Bug (เกร็งพุงล่างติดพื้น)',
          muscle: 'หน้าท้องชั้นลึก (พุงแบนราบ)',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/dead-bug.jpg',
          subs: [
            { name: 'Plank บนเสื่อ', img: 'images/plank.jpg' },
            { name: 'Abdominal Crunch Machine', img: 'images/ab-crunch.jpg' }
          ]
        },
        {
          id: 'pf1-2',
          name: 'Reverse Crunch บนเบาะ (ม้วนสะโพกขึ้น)',
          muscle: 'หน้าท้องส่วนล่าง (ลดพุงล่าง)',
          sets: 3,
          reps: '12–15',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/knee-raise.jpg',
          subs: [
            { name: 'Dead Bug', img: 'images/dead-bug.jpg' },
            { name: 'Abdominal Crunch Machine', img: 'images/ab-crunch.jpg' }
          ]
        },
        {
          id: 'pf1-3',
          name: 'Plank (เกร็งหน้าท้องเอวคอด)',
          muscle: 'แกนกลางลำตัว & เอวคอด',
          sets: 2,
          reps: '30–45 วิ',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/plank.jpg',
          subs: [
            { name: 'Dead Bug', img: 'images/dead-bug.jpg' },
            { name: 'Captain’s Chair Knee Raise', img: 'images/knee-raise.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day2',
      shortLabel: 'วันที่ 2',
      shortSub: 'Lower A',
      fullDay: 'วันที่ 2',
      dayTag: 'DAY 2 • LEG DAY A',
      title: 'LOWER A + COMBO CARDIO',
      isRest: false,
      setsSummary: '12 Working Sets',
      duration: 'เวทขา ~35 นาที • เดินชัน 10 + ปั่น 20 นาที',
      focus: 'ขาเรียว • ต้นขาด้านใน • แก้ผิวเปลือกส้ม + เดินชัน 10 น. ต่อปั่น 20 น.',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Leg Press เบาๆ 1–2 เซต',
      cardio: 'Combo 30 นาที (~165 kcal จริง): เดินชันเบาๆ 10 นาที (ชัน 5–6% • เร็ว 4.0–4.2 • ~60 kcal) → ต่อปั่นจักรยาน 20 นาที (Level 4–5 • 70–80 RPM • ~105 kcal จริง)',
      tip: 'กล้ามขาเป็นกล้ามมัดใหญ่สุด ช่วยดันระบบเผาผลาญ (BMR) และทำให้ผิวเปลือกส้มที่ขาเรียบตึงขึ้นโดยไม่ทำให้ขาใหญ่ครับ',
      exercises: [
        {
          id: 'pf2-1',
          name: 'Leg Press Machine (วางเท้ากลาง–สูง)',
          muscle: 'หน้าขา & ก้น',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/leg-press.jpg',
          subs: [
            { name: 'Goblet Squat (ตัวเปล่า/DB เบา)', img: 'images/goblet-squat.jpg' },
            { name: 'Smith Machine Squat', img: 'images/smith-squat.jpg' }
          ]
        },
        {
          id: 'pf2-2',
          name: 'Seated Leg Curl Machine (แผ่นเบา–กลาง)',
          muscle: 'ต้นขาด้านหลัง (แก้ผิวเปลือกส้ม)',
          sets: 3,
          reps: '10–12',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/leg-curl.jpg',
          subs: [
            { name: 'Floor Glute Bridge', img: 'images/glute-bridge.jpg' },
            { name: 'Lying Leg Curl', img: 'images/lying-leg-curl.jpg' }
          ]
        },
        {
          id: 'pf2-3',
          name: 'Hip Adduction Machine (หนีบขาใน)',
          muscle: 'ต้นขาด้านในกระชับ',
          sets: 3,
          reps: '15–20',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/hip-adduction.jpg',
          subs: [
            { name: 'Sumo Goblet Squat', img: 'images/goblet-squat.jpg' },
            { name: 'Step-Up ขึ้นกล่อง', img: 'images/step-up.jpg' }
          ]
        },
        {
          id: 'pf2-4',
          name: 'Leg Extension Machine (แผ่นเบา–กลาง)',
          muscle: 'หน้าขา (ผิวเรียบตึง)',
          sets: 3,
          reps: '12–15',
          restSec: 75,
          restLabel: '60–90 วิ',
          rir: 'RIR 1–2',
          img: 'images/leg-extension.jpg',
          subs: [
            { name: 'Step-Up ขึ้นกล่องเตี้ย', img: 'images/step-up.jpg' },
            { name: 'Walking Lunges (ตัวเปล่า)', img: 'images/walking-lunges.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day3',
      shortLabel: 'วันที่ 3',
      shortSub: 'Bike+Glute',
      fullDay: 'วันที่ 3',
      dayTag: 'DAY 3 • MAIN FAT-BURN',
      title: 'GLUTES + MAIN COMBO CARDIO',
      isRest: false,
      setsSummary: '8 Working Sets (เบาข้อต่อ)',
      duration: 'ปั้นก้น ~12 นาที • เดินชัน 15 + ปั่น 35 นาที',
      focus: 'ปั้นก้นกระชับไม่กระทบเข่า • คาดิโอเดินชัน + ปั่นจักรยานหลัก (พรุ่งนี้พัก)',
      warmup: 'Dynamic Mobility 5 นาที + เดินวอร์มเบาๆ',
      cardio: 'Main Combo 50 นาที (~310 kcal จริง): เดินชัน 15 นาที (ชัน 6–8% • เร็ว 4.0–4.4 • ~100 kcal) → ต่อปั่นจักรยาน 35 นาที (Level 5–7 • 75–85 RPM • ~210 kcal จริง)',
      tip: 'พรุ่งนี้วันพักเต็มวัน จัด Combo 50 นาที (เดินชัน 15 + ปั่น 35) เพื่อดึงไขมันช่องท้องระดับ 11 ออกมาใช้เต็มที่ครับ',
      exercises: [
        {
          id: 'pf3-1',
          name: 'Hip Abduction Machine (กางขา โน้มตัวหน้า)',
          muscle: 'ข้างสะโพก & ก้นส่วนบน',
          sets: 3,
          reps: '15–20',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/hip-abduction.jpg',
          subs: [
            { name: 'Mini-Band Side Walk', img: 'images/mini-band-walk.jpg' },
            { name: 'Donkey Kick บนเสื่อ', img: 'images/donkey-kick.jpg' }
          ]
        },
        {
          id: 'pf3-2',
          name: 'Cable Glute Kickback (หรือ Donkey Kick บนเสื่อ)',
          muscle: 'ยกกระชับก้น (Gluteus Maximus)',
          sets: 3,
          reps: '12–15/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/glute-kickback.jpg',
          subs: [
            { name: 'Donkey Kick บนเสื่อ', img: 'images/donkey-kick.jpg' },
            { name: 'Floor Glute Bridge', img: 'images/glute-bridge.jpg' }
          ]
        },
        {
          id: 'pf3-3',
          name: 'Abdominal Crunch Machine (ม้วนหลัง)',
          muscle: 'หน้าท้องส่วนบน–กลาง',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/ab-crunch.jpg',
          subs: [
            { name: 'Dead Bug', img: 'images/dead-bug.jpg' },
            { name: 'Plank', img: 'images/plank.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day4',
      shortLabel: 'วันที่ 4',
      shortSub: 'Bike+Core',
      fullDay: 'วันที่ 4',
      dayTag: 'DAY 4 • FAT-BURN',
      title: 'WALK + BIKE CARDIO & CORE',
      isRest: false,
      setsSummary: '7 Working Sets (เบาๆ)',
      duration: 'Core ~12 นาที • เดินชัน 15 + ปั่น 35 นาที',
      focus: 'เน้นเดินชัน 15 น. ต่อปั่นจักรยาน 35 น. เผาไขมันเต็มๆ + ท่าพุงแบนเบาๆ',
      warmup: 'หมุนไหล่และยืดเหยียด 3 นาที ก่อนเริ่มท่าบนเสื่อ',
      cardio: 'Combo 50 นาที (~300 kcal จริง): เดินชัน 15 นาที (ชัน 6–8% • เร็ว 4.0–4.3 • ~95 kcal) → ต่อปั่นจักรยาน 35 นาที (Level 5–7 • 75–85 RPM • ~205 kcal จริง)',
      tip: 'ห้ามเอามือโหนราวลู่วิ่งตอนเดินชัน 15 นาที จากนั้นย้ายมานั่งปั่นจักรยานอีก 35 นาที ดูซีรีส์หรือฟังเพลงไปด้วยเพลินๆ ครับ',
      exercises: [
        {
          id: 'pf4-1',
          name: 'Chest-Supported Dumbbell Row (ดัมเบล 1–2 kg เบาๆ)',
          note: 'แค่ดึงเปิดหลังกันไหล่ห่อ ไม่หนักแขน (ถ้าเหนื่อยข้ามไปทำท่าท้องและปั่นจักรยานเลยได้)',
          muscle: 'เปิดหลังแก้หลังค่อม (ไม่เน้นแขนใหญ่)',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 2–3',
          img: 'images/chest-supported-db-row.jpg',
          subs: [
            { name: 'One-Arm DB Row (1–2 kg)', img: 'images/one-arm-db-row.jpg' },
            { name: 'Rope Face Pull (แผ่นเบาสุด)', img: 'images/face-pull.jpg' }
          ]
        },
        {
          id: 'pf4-2',
          name: 'Dead Bug (เกร็งหน้าท้องชั้นลึก)',
          muscle: 'หน้าท้องชั้นลึก (พุงล่างแบนราบ)',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/dead-bug.jpg',
          subs: [
            { name: 'Captain’s Chair Knee Raise', img: 'images/knee-raise.jpg' },
            { name: 'Abdominal Crunch Machine', img: 'images/ab-crunch.jpg' }
          ]
        },
        {
          id: 'pf4-3',
          name: 'Plank (เกร็งแกนกลาง)',
          muscle: 'หน้าท้อง & เอวคอดกระชับ',
          sets: 2,
          reps: '30–45 วิ',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/plank.jpg',
          subs: [
            { name: 'Dead Bug', img: 'images/dead-bug.jpg' },
            { name: 'Abdominal Crunch Machine', img: 'images/ab-crunch.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day5',
      shortLabel: 'วันที่ 5',
      shortSub: 'Lower B',
      fullDay: 'วันที่ 5',
      dayTag: 'DAY 5 • LEG DAY B',
      title: 'LOWER B + COMBO FINISH',
      isRest: false,
      setsSummary: '12 Working Sets',
      duration: 'เวทก้น/ขา ~35 นาที • เดินชัน 10 + ปั่น 20 นาที',
      focus: 'ปั้นก้นกลมกระชับ • ต้นขาด้านหลังเรียบตึง + เดินชัน 10 น. ต่อปั่น 20 น.',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Glute Bridge ตัวเปล่า 2 เซตเบา',
      cardio: 'Combo 30 นาที (~175 kcal จริง): เดินชัน 10 นาที (ชัน 5–6% • เร็ว 4.0–4.2 • ~60 kcal) → ต่อปั่นจักรยาน 20 นาที (Level 4–6 • 75–80 RPM • ~115 kcal จริง • พรุ่งนี้พัก!)',
      tip: 'เกร็งก้นค้าง 1 วินาทีที่จุดสูงสุดของ Hip Thrust • พับสะโพกไปหลังในท่า RDL เพื่อให้ก้นและขาหลังตึงสวย',
      exercises: [
        {
          id: 'pf5-1',
          name: 'Hip Thrust Machine (หรือ Floor Glute Bridge)',
          muscle: 'ท่าปั้นก้นหลัก (Glutes)',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/hip-thrust.jpg',
          subs: [
            { name: 'Floor Glute Bridge (ตัวเปล่า/DB)', img: 'images/glute-bridge.jpg' },
            { name: 'Donkey Kick บนเสื่อ', img: 'images/donkey-kick.jpg' }
          ]
        },
        {
          id: 'pf5-2',
          name: 'Dumbbell RDL (ดัมเบล 2–4 kg/ข้าง)',
          muscle: 'ต้นขาด้านหลัง & ยกก้น',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/rdl.jpg',
          subs: [
            { name: 'Seated Leg Curl Machine', img: 'images/leg-curl.jpg' },
            { name: '45° Back Extension', img: 'images/back-extension.jpg' }
          ]
        },
        {
          id: 'pf5-3',
          name: '45° Back Extension (งอหลังบนนิดหน่อย เน้นก้น)',
          muscle: 'แฮมสตริง & ก้นส่วนล่าง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/back-extension.jpg',
          subs: [
            { name: 'Lying Leg Curl', img: 'images/lying-leg-curl.jpg' },
            { name: 'Floor Glute Bridge', img: 'images/glute-bridge.jpg' }
          ]
        },
        {
          id: 'pf5-4',
          name: 'Step-Up ขึ้นกล่อง (หรือ Reverse Lunge ตัวเปล่า)',
          muscle: 'ก้นด้านล่าง & ขาเรียว',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/step-up.jpg',
          subs: [
            { name: 'Walking Lunges (ตัวเปล่า)', img: 'images/walking-lunges.jpg' },
            { name: 'Goblet Squat (ตัวเปล่า)', img: 'images/goblet-squat.jpg' }
          ]
        }
      ]
    }
  ],

  weeklyVolume: [
    { group: 'เดินชัน + ปั่นจักรยาน (5 วัน)', detail: 'รวม 210 นาที/สัปดาห์ (เดินชัน 65 น. + ปั่น 145 น.) • เผาจริง ~1,250 kcal' },
    { group: 'ก้น (Glutes)', detail: '9 เซตตรง (Hip Thrust 3, Abduction 3, Kickback 3) + RDL, Back Ext, Step-Up, Leg Press' },
    { group: 'ต้นขา (Quads / Ham / Add)', detail: 'Quads 9 เซต • Hamstrings 9 เซต • Adductors 3 เซต (เน้นแก้ผิวเปลือกส้ม)' },
    { group: 'หน้าท้อง & บุคลิก (Core)', detail: 'Core 15 เซต (พุงล่างแบนราบ) • หลังเปิดไหล่เบาๆ 2 เซต (ตัด Upper หนักออก)' }
  ],

  cardioSummary: {
    totalMinutes: '210 นาที / สัปดาห์ (เดินชัน 65 น. + ปั่น 145 น.)',
    totalExerciseBurn: '~1,800–1,900 kcal / สัปดาห์',
    cardioBurnTotal: '~1,250 kcal / สัปดาห์ (แคลจริงหักเลขหลอกแล้ว)',
    weightBurnTotal: '~550–650 kcal / สัปดาห์ (เวทขา/ก้น/ท้อง)',
    dailyWalkBurn: '~100–120 kcal / วัน + เดินวันพัก ~250 kcal/สัปดาห์',
    schedule: [
      { id: 'c-day1', day: 'วันที่ 1 (Walk+Bike & Core)', duration: '50 นาที', burn: 'จริง ~300 kcal', mode: 'เดินชัน 15 น. (ชัน 6–8% • เร็ว 4.0–4.3) → ปั่นจักรยาน 35 น. (Lv 5–7 • 75–85 RPM)' },
      { id: 'c-day2', day: 'วันที่ 2 (หลัง Lower A)', duration: '30 นาที', burn: 'จริง ~165 kcal', mode: 'เดินชัน 10 น. (ชัน 5–6% • เร็ว 4.0–4.2) → ปั่นจักรยาน 20 น. (Lv 4–5 • 70–80 RPM)' },
      { id: 'c-day3', day: 'วันที่ 3 (Glutes + Main Combo)', duration: '50 นาที', burn: 'จริง ~310 kcal', mode: 'เดินชัน 15 น. (ชัน 6–8% • เร็ว 4.0–4.4) → ปั่นจักรยาน 35 น. (Lv 5–7 • 75–85 RPM)' },
      { id: 'c-day4', day: 'วันที่ 4 (Walk+Bike & Core)', duration: '50 นาที', burn: 'จริง ~300 kcal', mode: 'เดินชัน 15 น. (ชัน 6–8% • เร็ว 4.0–4.3) → ปั่นจักรยาน 35 น. (Lv 5–7 • 75–85 RPM)' },
      { id: 'c-day5', day: 'วันที่ 5 (หลัง Lower B)', duration: '30 นาที', burn: 'จริง ~175 kcal', mode: 'เดินชัน 10 น. (ชัน 5–6% • เร็ว 4.0–4.2) → ปั่นจักรยาน 20 น. (Lv 4–6 • 75–80 RPM)' }
    ],
    restWalks: [
      { id: 'w-mon', day: 'วันจันทร์ (วันพัก)', goal: 'เดินเล่นหลังมื้อเย็น 25–30 นาที (~3,000 ก้าว • ~125 kcal)' },
      { id: 'w-fri', day: 'วันศุกร์ (วันพัก)', goal: 'เดินเล่นหลังมื้อเย็น 25–30 นาที (~3,000 ก้าว • ~125 kcal)' }
    ],
    benefit: 'สูตรลดจริงใน 2 เดือน (-3.0 ถึง -3.5 kg): ใช้เดินชัน 10–15 นาทีแรก (ห้ามจับราว) เพื่อดึงหัวใจเข้าโซนเผาไขมันทันที แล้วต่อปั่นจักรยาน Level 5–7 (หักเลขแคลหน้าจอจักรยานออก 30%) จะเผาจริง ~1,250 kcal/สัปดาห์ คู่คุมอาหาร 1,400–1,450 kcal (โปรตีน 95–100g) ลดพุงและขาเรียวเห็นผลชัดใน 8 สัปดาห์!'
  },

  nutrition: {
    bmr: '1,178 kcal',
    tdee: '~1,850 kcal',
    targetKcal: '1,400–1,450',
    kcalNum: 1425,
    proteinNum: 100,
    carbsNum: 155,
    fatNum: 45,
    deficitNote: 'ติดลบกำลังดี ~400–450 kcal/วัน (~2,800–3,150 kcal/สัปดาห์) → เป้าลดไขมันจริง ~3.0–3.5 kg ใน 2 เดือน • ห้ามกินต่ำกว่า BMR (1,178 kcal) / อย่าอดต่ำกว่า 1,300 kcal',
    macros: [
      { label: 'โปรตีน (Protein)', val: '95–100 g', sub: '~400 kcal (28%) • ~2.7 g/kg FFM ดึงผิวตึงและคุมหิว' },
      { label: 'ไขมันดี (Fat)', val: '45 g', sub: '~400 kcal (28%) • ห้ามต่ำกว่า 40g เพื่อฮอร์โมนและรอบเดือน' },
      { label: 'คาร์บ (Carbs)', val: '150–160 g', sub: '~620 kcal (44%) • เติมแรงเดินชันและปั่นจักรยาน เน้นมื้อเช้าและรอบเวลาซ้อม' }
    ],
    meals: [
      { title: 'มื้อเช้า', protein: '~25g', desc: 'ซอยโปรตีน (Soy Isolate) 1 สกู๊ป (~25g โปรตีน) + ขนมปังโฮลวีต 1 แผ่น หรือกล้วยหอม 1 ลูก' },
      { title: 'มื้อเที่ยง', protein: '~30g', desc: 'ข้าวสวย 1 ทัพพี + อกไก่ / ปลา / สันในหมู 100–120g (~25g) + ไข่ต้ม 1 ฟอง + ผัก' },
      { title: 'มื้อบ่าย / หลังเวท', protein: '~25g', desc: 'ซอยโปรตีน 1 สกู๊ป (~25g) หรือสลับเป็นไข่ต้มเซเว่น 2 ฟอง / นมโปรตีนสูงสูตร 0% น้ำตาล' },
      { title: 'มื้อเย็น', protein: '~25g', desc: 'ข้าวสวย 1 ทัพพี + เนื้อสัตว์ลีน / ปลา 100–120g (~25g) + ผักนึ่งหรือผัดน้ำมันน้อย' }
    ],
    coupleTip: 'ทริกทานอาหารคู่กับแฟน (แดน): สั่งหรือทำเมนูเดียวกันได้เลย แค่ตักข้าว ~1 ทัพพีและเนื้อสัตว์ลีน ~100–120g',
    healthCare: [
      { title: 'น้ำดื่ม 2.0–2.5 ลิตร/วัน', detail: 'น้ำในร่างกายเดิมต่ำกว่าเกณฑ์ (26.4 L) การดื่มน้ำพอช่วยลดอาการบวมน้ำใต้ผิวและเพิ่มความยืดหยุ่นของผิว' },
      { title: 'แคลเซียม & วิตามินดี', detail: 'แร่ธาตุ/กระดูกเดิมต่ำ (2.63 kg) แนะนำเสริมโยเกิร์ตไขมันต่ำ นมถั่วเหลืองเสริมแคลเซียม หรือปลาเล็กปลาน้อย คู่กับการเวทเพื่อกระตุ้นมวลกระดูก' },
      { title: 'การพักผ่อน 7–8 ชม./คืน', detail: 'ช่วยควบคุมฮอร์โมนความหิวและการฟื้นตัวของกล้ามเนื้อ' }
    ]
  },

  foodPresets: [
    { id: 'pf-soy1', name: 'ซอยโปรตีน 1 สกู๊ป', kcal: 110, p: 25, c: 2, f: 1, fav: true },
    { id: 'pf-rice1', name: 'ข้าวสวย 1 ทัพพี', kcal: 130, p: 2.5, c: 28, f: 0.3, fav: true },
    { id: 'pf-lean100', name: 'อกไก่ / ปลา / สันใน 100g', kcal: 165, p: 24, c: 0, f: 4, fav: true },
    { id: 'pf-egg1', name: 'ไข่ต้ม 1 ฟอง', kcal: 75, p: 6, c: 0.6, f: 5, fav: true },
    { id: 'pf-suki', name: 'สุกี้น้ำไก่ / ทะเล', kcal: 330, p: 26, c: 38, f: 7, fav: true },
    { id: 'pf-bread1', name: 'ขนมปังโฮลวีต 1 แผ่น', kcal: 80, p: 3, c: 14, f: 1.2, fav: false },
    { id: 'pf-banana', name: 'กล้วยหอม 1 ลูก', kcal: 105, p: 1.3, c: 27, f: 0.4, fav: false },
    { id: 'pf-yogurt', name: 'โยเกิร์ตไขมันต่ำ 1 ถ้วย', kcal: 100, p: 7, c: 12, f: 2, fav: false },
    { id: 'pf-milk', name: 'นมโปรตีนสูง 0% น้ำตาล', kcal: 140, p: 25, c: 6, f: 1, fav: false },
    { id: 'pf-salad', name: 'สลัดอกไก่ / ทูน่าน้ำสลัดใส', kcal: 280, p: 26, c: 18, f: 9, fav: false }
  ],

  keyLifts: [
    'Leg Press Machine (วางเท้ากลาง–สูง)',
    'Hip Thrust Machine (หรือ Floor Glute Bridge)',
    'Dumbbell RDL (ดัมเบล 2–4 kg/ข้าง)',
    'Seated Leg Curl Machine (แผ่นเบา–กลาง)',
    'Hip Abduction Machine (กางขา โน้มตัวหน้า)'
  ]
};
