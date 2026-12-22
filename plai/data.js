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
      shortSub: 'Upper A',
      fullDay: 'วันที่ 1',
      dayTag: 'DAY 1',
      title: 'UPPER A + CARDIO',
      isRest: false,
      setsSummary: '12 Working Sets',
      duration: 'เวท ~50 นาที • Cardio 35–40 นาที',
      focus: 'หลัง • อก • ไหล่ • กระชับท้องแขน (ดัมเบลเบา 1–3 kg ล้วน)',
      warmup: 'Dynamic Mobility 5 นาที + หมุนหัวไหล่และแขนเบาๆ',
      cardio: 'Zone 2 หลังเวท: เดินชันต่ำ 4–6% (ความเร็ว 4.2–4.8) หรือ Elliptical 35–40 นาที (~190–220 kcal) ระดับ Talk Test',
      tip: 'ใช้น้ำหนักเบา 1–3 kg เน้นคุมฟอร์มช้าๆ ให้โดนกล้ามเนื้อ ไม่ต้องฝืนเครื่องหนักครับ',
      exercises: [
        {
          id: 'p1-1',
          name: 'Chest-Supported Dumbbell Row (ดัมเบล 1–2 kg/ข้าง)',
          muscle: 'หลังส่วนบน & บุคลิกหลังตรง',
          sets: 3,
          reps: '10–12',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/chest-supported-db-row.jpg',
          subs: [
            { name: 'Lat Pulldown (แผ่นเบาสุด)', img: 'images/lat-pulldown.jpg' },
            { name: 'One-Arm DB Row', img: 'images/one-arm-db-row.jpg' }
          ]
        },
        {
          id: 'p1-2',
          name: 'One-Arm Dumbbell Row (ดัมเบล 2–3 kg)',
          muscle: 'หลังปีก & แก้สมดุลซ้าย–ขวา',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/one-arm-db-row.jpg',
          subs: [
            { name: 'Seated Cable Row (เบาสุด)', img: 'images/cable-row.jpg' },
            { name: 'Chest-Supported Row Machine', img: 'images/seated-row.jpg' }
          ]
        },
        {
          id: 'p1-3',
          name: 'Incline Dumbbell Press (ดัมเบล 1–2 kg/ข้าง)',
          muscle: 'อกส่วนบน & กระชับอก',
          sets: 2,
          reps: '10–12',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/incline-db-press.jpg',
          subs: [
            { name: 'Incline DB Fly (1–2 kg)', img: 'images/db-chest-fly.jpg' },
            { name: 'Chest Press Machine', img: 'images/chest-press.jpg' }
          ]
        },
        {
          id: 'p1-4',
          name: 'Dumbbell Lateral Raise (ดัมเบล 1 kg/ข้าง)',
          muscle: 'ไหล่ด้านข้าง (แต่งทรงไหล่)',
          sets: 2,
          reps: '12–15',
          restSec: 75,
          restLabel: '60–90 วิ',
          rir: 'RIR 1–2',
          img: 'images/db-lateral-raise.jpg',
          subs: [
            { name: 'Cable Lateral Raise', img: 'images/cable-lateral-raise.jpg' },
            { name: 'Lateral Raise Machine', img: 'images/lateral-raise.jpg' }
          ]
        },
        {
          id: 'p1-5',
          name: 'Dumbbell Triceps Kickback (ดัมเบล 1–2 kg)',
          muscle: 'กระชับท้องแขน (ลดท้องแขนย้วย)',
          sets: 2,
          reps: '12–15/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/db-tricep-kickback.jpg',
          subs: [
            { name: 'Overhead DB Extension (2–3 kg)', img: 'images/db-overhead-tricep.jpg' },
            { name: 'Rope Cable Pushdown', img: 'images/tricep-pushdown.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day2',
      shortLabel: 'วันที่ 2',
      shortSub: 'Lower A',
      fullDay: 'วันที่ 2',
      dayTag: 'DAY 2',
      title: 'LOWER A',
      isRest: false,
      setsSummary: '13 Working Sets',
      duration: 'เวท ~50 นาที • งด Cardio',
      focus: 'ต้นขาด้านหน้า • ด้านใน • ยกกระชับก้น (ลดผิวเปลือกส้ม)',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Goblet Squat ตัวเปล่า 2 เซตเบา',
      cardio: 'งดคาดิโอหลังวันเล่นขา (หรือเดินช้า 10 นาทีเก็บก้าว) เพื่อให้ขาและก้นฟื้นตัว 100%',
      noCardio: true,
      tip: 'ดันส้นเท้าใน Goblet Squat และ Reverse Lunge • โฟกัสความกระชับต้นขาด้านใน',
      exercises: [
        {
          id: 'p2-1',
          name: 'Goblet Squat (ตัวเปล่า หรือดัมเบล 2–4 kg)',
          muscle: 'หน้าขา & ก้น',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/goblet-squat.jpg',
          subs: [
            { name: 'Leg Press Machine', img: 'images/leg-press.jpg' },
            { name: 'Smith Machine Squat', img: 'images/smith-squat.jpg' }
          ]
        },
        {
          id: 'p2-2',
          name: 'Reverse Lunge (ตัวเปล่า จับราวพยุงได้)',
          muscle: 'ก้น & ขา (แก้ผิวเปลือกส้ม)',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/walking-lunges.jpg',
          subs: [
            { name: 'Bulgarian Split Squat', img: 'images/split-squat.jpg' },
            { name: 'Step-Up ขึ้นกล่อง', img: 'images/step-up.jpg' }
          ]
        },
        {
          id: 'p2-3',
          name: 'Floor Glute Bridge March (ตัวเปล่าบนเสื่อ)',
          muscle: 'ต้นขาด้านหลัง & ก้น',
          sets: 3,
          reps: '12–15',
          restSec: 75,
          restLabel: '60–90 วิ',
          rir: 'RIR 1–2',
          img: 'images/glute-bridge.jpg',
          subs: [
            { name: 'Seated Leg Curl (แผ่นเบาสุด)', img: 'images/leg-curl.jpg' },
            { name: 'Lying Leg Curl', img: 'images/lying-leg-curl.jpg' }
          ]
        },
        {
          id: 'p2-4',
          name: 'Hip Adduction Machine (แผ่นเบาสุด หรือ Sumo Squat)',
          muscle: 'ต้นขาด้านในกระชับ',
          sets: 2,
          reps: '15–20',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/hip-adduction.jpg',
          subs: [
            { name: 'Sumo Squat ตัวเปล่า', img: 'images/goblet-squat.jpg' },
            { name: 'Cable Adduction', img: 'images/hip-adduction.jpg' }
          ]
        },
        {
          id: 'p2-5',
          name: 'Step-Up ขึ้นกล่องเตี้ย (ตัวเปล่า จับราวพยุงได้)',
          muscle: 'หน้าขา & ก้น (กระชับผิวตึง)',
          sets: 2,
          reps: '10–12/ข้าง',
          restSec: 75,
          restLabel: '60–90 วิ',
          rir: 'RIR 1–2',
          img: 'images/step-up.jpg',
          subs: [
            { name: 'Leg Extension (แผ่นเบาสุด)', img: 'images/leg-extension.jpg' },
            { name: 'Goblet Squat ตัวเปล่า', img: 'images/goblet-squat.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day3',
      shortLabel: 'วันที่ 3',
      shortSub: 'Glutes',
      fullDay: 'วันที่ 3',
      dayTag: 'DAY 3',
      title: 'GLUTES & CORE + MAIN CARDIO',
      isRest: false,
      setsSummary: '11 Working Sets เบาข้อต่อ',
      duration: 'เวท ~40 นาที • Cardio 45–50 นาที',
      focus: 'ปั้นก้นเฉพาะจุด (แรงกระแทกต่ำ) • หน้าท้องชั้นลึก • คาดิโอหลัก',
      warmup: 'Dynamic Mobility 5 นาที + วอร์มข้อต่อและแกนกลาง',
      cardio: 'Main Cardio Zone 2: เดินชันบนลู่วิ่ง (ชัน 6–10%, เร็ว 4.2–4.8) หรือ StairMaster / Elliptical 45–50 นาที (~250–280 kcal) ระดับ Talk Test • พรุ่งนี้พักเต็มวัน',
      tip: 'วันนี้แรงกระแทกข้อต่อต่ำ • เน้นคาดิโอต่อเนื่องเพื่อดึงไขมันช่องท้องระดับ 11 ออกมาใช้',
      exercises: [
        {
          id: 'p3-1',
          name: 'Mini-Band Side Walk (เดินกางขาสลับซ้าย–ขวา)',
          muscle: 'ข้างสะโพก & ก้นส่วนบน',
          sets: 3,
          reps: '15–20 ก้าว/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/mini-band-walk.jpg',
          subs: [
            { name: 'Hip Abduction Machine (เบาสุด)', img: 'images/hip-abduction.jpg' },
            { name: 'Donkey Kick บนเสื่อ', img: 'images/donkey-kick.jpg' }
          ]
        },
        {
          id: 'p3-2',
          name: 'Donkey Kick บนเสื่อ (ตัวเปล่า)',
          muscle: 'ยกกระชับก้น (Gluteus Maximus)',
          sets: 3,
          reps: '12–15/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/donkey-kick.jpg',
          subs: [
            { name: 'Cable Glute Kickback', img: 'images/glute-kickback.jpg' },
            { name: 'Floor Glute Bridge', img: 'images/glute-bridge.jpg' }
          ]
        },
        {
          id: 'p3-3',
          name: 'Dead Bug (หรือ Plank 45–60 วิ)',
          muscle: 'หน้าท้องชั้นลึก (ช่วยให้พุงแบนราบ)',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/dead-bug.jpg',
          subs: [
            { name: 'Pallof Press', img: 'images/plank.jpg' },
            { name: 'Bird-Dog', img: 'images/plank.jpg' }
          ]
        },
        {
          id: 'p3-4',
          name: 'Reverse Crunch บนเบาะ',
          muscle: 'หน้าท้องส่วนล่าง (ลดพุงล่าง)',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/dead-bug.jpg',
          subs: [
            { name: 'Captain’s Chair Knee Raise', img: 'images/knee-raise.jpg' },
            { name: 'Cable Crunch', img: 'images/ab-crunch.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day4',
      shortLabel: 'วันที่ 4',
      shortSub: 'Upper B',
      fullDay: 'วันที่ 4',
      dayTag: 'DAY 4',
      title: 'UPPER B + CARDIO',
      isRest: false,
      setsSummary: '12 Working Sets',
      duration: 'เวท ~50 นาที • Cardio 35–40 นาที',
      focus: 'หลังส่วนบน • อก • ไหล่หลัง • แก้สมดุลแขนซ้าย–ขวา',
      warmup: 'Dynamic Mobility 5 นาที + วอร์มท่าแรก 1–2 เซตเบา',
      cardio: 'Zone 2 หลังเวท: Elliptical หรือ Stationary Bike 35–40 นาที (~190–220 kcal) ระดับ Talk Test (เก็บแรงขาไว้เล่น Lower B พรุ่งนี้)',
      tip: 'โฟกัสการดึงศอกให้ลึกในท่าหลัง • คุมจังหวะแขนขวาและซ้ายให้เท่ากัน (เริ่มจากแขนขวาที่อ่อนกว่าก่อน)',
      exercises: [
        {
          id: 'p4-1',
          name: 'One-Arm Dumbbell Row (ดัมเบล 2–3 kg • เริ่มแขนขวา)',
          muscle: 'แก้สมดุลซ้าย–ขวา & หลังปีก',
          sets: 3,
          reps: '10–12/ข้าง',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/one-arm-db-row.jpg',
          subs: [
            { name: 'Single-Arm Cable Pulldown', img: 'images/lat-pulldown.jpg' },
            { name: 'Lat Pulldown (แผ่นเบาสุด)', img: 'images/lat-pulldown.jpg' }
          ]
        },
        {
          id: 'p4-2',
          name: 'Chest-Supported Dumbbell Row (ดัมเบล 1–2 kg/ข้าง)',
          muscle: 'หลังส่วนบน & แก้หลังค่อม',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/chest-supported-db-row.jpg',
          subs: [
            { name: 'Wide Seated Cable Row (เบาสุด)', img: 'images/cable-row.jpg' },
            { name: 'Chest-Supported Row Machine', img: 'images/seated-row.jpg' }
          ]
        },
        {
          id: 'p4-3',
          name: 'Incline Dumbbell Fly (ดัมเบล 1–2 kg/ข้าง)',
          muscle: 'กระชับทรวงอก & ข้างรักแร้',
          sets: 2,
          reps: '12–15',
          restSec: 75,
          restLabel: '60–90 วิ',
          rir: 'RIR 1–2',
          img: 'images/db-chest-fly.jpg',
          subs: [
            { name: 'Pec Deck Fly', img: 'images/pec-deck.jpg' },
            { name: 'Cable Chest Fly', img: 'images/cable-fly.jpg' }
          ]
        },
        {
          id: 'p4-4',
          name: 'Dumbbell Rear Delt Fly (ดัมเบล 1 kg/ข้าง)',
          muscle: 'เปิดไหล่ & แก้ไหล่ห่อ',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/rear-delt.jpg',
          subs: [
            { name: 'Rope Face Pull (แผ่นเบาสุด)', img: 'images/face-pull.jpg' },
            { name: 'Reverse Pec Deck', img: 'images/rear-delt.jpg' }
          ]
        },
        {
          id: 'p4-5',
          name: 'Alternating Dumbbell Hammer Curl (ดัมเบล 1–2 kg)',
          muscle: 'ต้นแขนด้านหน้า (กระชับแขน/สมดุลซ้าย–ขวา)',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/db-hammer-curl.jpg',
          subs: [
            { name: 'Cable Biceps Curl (เบาสุด)', img: 'images/bicep-curl.jpg' },
            { name: 'Preacher Curl Machine', img: 'images/bicep-curl.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day5',
      shortLabel: 'วันที่ 5',
      shortSub: 'Lower B',
      fullDay: 'วันที่ 5',
      dayTag: 'DAY 5',
      title: 'LOWER B',
      isRest: false,
      setsSummary: '13 Working Sets',
      duration: 'เวท ~50 นาที • งด Cardio',
      focus: 'ปั้นก้นหนัก • ต้นขาด้านหลัง • หน้าท้อง',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Floor Glute Bridge ตัวเปล่า 2 เซตเบา',
      cardio: 'งดคาดิโอ เพื่อให้ก้นและขาฟื้นตัวเต็มที่ก่อนพักวันจันทร์',
      noCardio: true,
      tip: 'เกร็งก้นค้าง 1 วินาทีที่จุดสูงสุดของ Glute Bridge • พับสะโพกไปหลัง (Hip Hinge) ในท่า RDL',
      exercises: [
        {
          id: 'p5-1',
          name: 'Floor Glute Bridge (ตัวเปล่า หรือดัมเบล 3–5 kg)',
          muscle: 'ท่าปั้นก้นหลัก (Glutes)',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/glute-bridge.jpg',
          subs: [
            { name: 'Hip Thrust Machine', img: 'images/hip-thrust.jpg' },
            { name: 'Smith Hip Thrust', img: 'images/hip-thrust.jpg' }
          ]
        },
        {
          id: 'p5-2',
          name: 'Dumbbell RDL (ดัมเบล 2–4 kg/ข้าง)',
          muscle: 'ต้นขาด้านหลัง & ยกก้น',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/rdl.jpg',
          subs: [
            { name: 'Cable Pull-Through', img: 'images/back-extension.jpg' },
            { name: 'Kettlebell RDL', img: 'images/rdl.jpg' }
          ]
        },
        {
          id: 'p5-3',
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
            { name: 'Glute Bridge Hold', img: 'images/hip-thrust.jpg' }
          ]
        },
        {
          id: 'p5-4',
          name: 'Step-Up ขึ้นกล่อง (โน้มตัวหน้า)',
          muscle: 'ก้นด้านล่าง & ขาเรียว',
          sets: 2,
          reps: '10–12/ข้าง',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/step-up.jpg',
          subs: [
            { name: 'Reverse Lunge', img: 'images/split-squat.jpg' },
            { name: 'Hack Squat Machine', img: 'images/hack-squat.jpg' }
          ]
        },
        {
          id: 'p5-5',
          name: 'Plank (เกร็งหน้าท้อง 30–45 วิ)',
          muscle: 'หน้าท้อง & แกนกลางกระชับ',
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
    }
  ],

  weeklyVolume: [
    { group: 'ก้น (Glutes)', detail: '9 เซตตรง (Glute Bridge 3, Abduction 3, Donkey Kick 3) + แรงกระตุ้นหลักจาก RDL, Back Ext, Reverse Lunge, Step-Up, Goblet Squat' },
    { group: 'ต้นขา (Quads / Ham / Add)', detail: 'Quads 8–10 เซต • Hamstrings 9 เซต • Adductors 2 เซตตรง' },
    { group: 'หลัง / อก / ไหล่ / แขน', detail: 'หลัง 12 เซต • อก 4 เซต • ไหล่ 4 เซต • แขน 4 เซตตรง' },
    { group: 'หน้าท้อง (Core)', detail: '7 เซต (เน้นกล้ามเนื้อชั้นลึกให้พุงแบน)' }
  ],

  cardioSummary: {
    totalMinutes: '115–130 นาที / สัปดาห์',
    totalExerciseBurn: '~1,400–1,650 kcal / สัปดาห์',
    cardioBurnTotal: '~650–750 kcal / สัปดาห์',
    weightBurnTotal: '~750–900 kcal / สัปดาห์ (~150–180 kcal/ครั้ง รวม EPOC)',
    dailyWalkBurn: '~100–120 kcal / วัน (~700–840 kcal/สัปดาห์ จาก ~3,000 ก้าว)',
    schedule: [
      { id: 'c-day1', day: 'วันที่ 1 (หลัง Upper A)', duration: '35–40 นาที', burn: '~190–220 kcal', mode: 'เดินชันต่ำ 4–6% (เร็ว 4.2–4.8) หรือ Elliptical' },
      { id: 'c-day3', day: 'วันที่ 3 (Main Cardio)', duration: '45–50 นาที', burn: '~250–280 kcal', mode: 'เดินชัน 6–10% (เร็ว 4.2–4.8) หรือ StairMaster / Elliptical' },
      { id: 'c-day4', day: 'วันที่ 4 (หลัง Upper B)', duration: '35–40 นาที', burn: '~190–220 kcal', mode: 'Elliptical หรือ Stationary Bike (เก็บแรงขาไว้ Lower B)' }
    ],
    restWalks: [
      { id: 'w-mon', day: 'วันจันทร์ (วันพัก)', goal: 'เดินเล่นหลังมื้อเย็น 20–25 นาที (~2,500 ก้าว)' },
      { id: 'w-fri', day: 'วันศุกร์ (วันพัก)', goal: 'เดินเล่นหลังมื้อเย็น 20–25 นาที (~2,500 ก้าว)' }
    ],
    benefit: 'คาดิโอ Low-Impact ระดับ Zone 2 (Talk Test) ช่วยดึงไขมันช่องท้องระดับ 11 ออกมาใช้เป็นพลังงานหลัก และกระตุ้นระบบไหลเวียนเลือด/น้ำเหลืองที่ต้นขาเพื่อช่วยลดผิวเปลือกส้มโดยไม่ทำลายกล้ามเนื้อ'
  },

  nutrition: {
    bmr: '1,149 kcal',
    tdee: '~1,650 kcal',
    targetKcal: '1,350–1,400',
    kcalNum: 1375,
    proteinNum: 100,
    carbsNum: 140,
    fatNum: 45,
    deficitNote: 'ติดลบอ่อนๆ ~250–300 kcal/วัน (~1,750–2,100 kcal/สัปดาห์) → เป้าลดไขมัน ~0.3–0.4 kg/สัปดาห์ • ห้ามกินต่ำกว่า BMR (1,149 kcal) / อย่าอดต่ำกว่า 1,200 kcal',
    macros: [
      { label: 'โปรตีน (Protein)', val: '95–100 g', sub: '~400 kcal (28%) • ~2.7 g/kg FFM ดึงผิวตึงและคุมหิว' },
      { label: 'ไขมันดี (Fat)', val: '45 g', sub: '~400 kcal (29%) • ห้ามต่ำกว่า 40g เพื่อฮอร์โมนและรอบเดือน' },
      { label: 'คาร์บ (Carbs)', val: '135–145 g', sub: '~560 kcal (43%) • เน้นมื้อเช้าและรอบเวลาซ้อม' }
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
    'Goblet Squat (ตัวเปล่า หรือดัมเบล 2–4 kg)',
    'Floor Glute Bridge (ตัวเปล่า หรือดัมเบล 3–5 kg)',
    'Dumbbell RDL (ดัมเบล 2–4 kg/ข้าง)',
    'One-Arm Dumbbell Row (ดัมเบล 2–3 kg)',
    'Hip Abduction Machine (โน้มตัวหน้าเล็กน้อย)'
  ]
};
