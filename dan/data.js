// DAN'S BODY RECOMP HUB — Complete Baseline, 5-Day Machine/Cable Plan, Nutrition & Protocols

const HUB_DATA = {
  profile: {
    name: 'แดน (Dan)',
    gender: 'ชาย',
    age: 27,
    heightCm: 180,
    baselineChestIn: 40,
    baselineWaistIn: 34,
    baselineRatio: 1.18,
    lifestyle: [
      'ทำงานนั่งหน้าคอมพิวเตอร์ • เดินเฉลี่ย ~5,000 ก้าว/วัน',
      'นอนเฉลี่ย 7 ชม./คืน • กินวันละ 3 มื้อ + กาแฟ 2 แก้ว/วัน (+ ซอยโปรตีนช่วงออกกำลังกาย)',
      'ฟิตเนส (เน้น Machine & Cable 100%) • ฝึก 5 วัน/สัปดาห์ (อ., พ., พฤ., ส., อา. / พัก จ., ศ.) • ไม่มีอาการบาดเจ็บ'
    ]
  },

  inbody: {
    date: '20 ธันวาคม 2026 • 15:22 น.',
    id: '12884',
    score: 71,
    curveType: 'C-Curve → กำลังขยับเข้าสมดุล (กล้ามขึ้น +1.1 kg • ไขมันลง -1.0 kg)',
    weight: { val: 78.3, unit: 'kg', range: '60.6–82.0', pct: 110, status: 'normal' },
    smm: { val: 33.7, unit: 'kg', range: '31.7–38.7', pct: 98, status: 'normal' },
    bfm: { val: 18.6, unit: 'kg', range: '8.6–17.1', pct: 144, status: 'high' },
    pbf: { val: 23.8, unit: '%', range: '10–20%', status: 'high' },
    bmi: { val: 24.2, unit: 'kg/m²', range: '18.5–24.9', status: 'normal' },
    obesityDegree: { val: 110, unit: '%', range: '90–110%', status: 'normal' },
    ffm: { val: 59.7, unit: 'kg', range: '54.5–66.6', status: 'normal' },
    bmr: { val: 1659, unit: 'kcal', range: '1,664–1,951', status: 'low-normal' },
    water: { val: 43.8, unit: 'L', range: '40.0–49.0' },
    protein: { val: 11.8, unit: 'kg', range: '10.7–13.1' },
    minerals: { val: 4.11, unit: 'kg', range: '3.71–4.53' },
    smi: { val: 8.0, unit: 'kg/m²', range: '≥ 7.0' },
    visceralFat: { val: 8, unit: 'เกรด', range: 'ปลอดภัย < 10 (เป้า < 6)', status: 'warn' },
    whr: { val: 0.96, unit: '', range: '0.80–0.90', status: 'high' },
    inbodyAdvice: {
      targetWeight: '71.3 kg (-7.0 kg)',
      fatControl: '-7.9 kg',
      muscleControl: '+0.9 kg',
      recKcal: '2,866 kcal'
    },
    segmentalLean: [
      { part: 'แขนซ้าย', kg: '3.46 kg', pct: 99.4, note: '+0.12 kg จากวันแรก' },
      { part: 'แขนขวา', kg: '3.43 kg', pct: 98.4, note: '+0.07 kg สมดุลดีมาก' },
      { part: 'ลำตัว', kg: '27.4 kg', pct: 98.5, note: '+0.5 kg แตะเกือบ 100%' },
      { part: 'ขาซ้าย', kg: '9.38 kg', pct: 97.0, note: '+0.11 kg ช่วยดัน BMR' },
      { part: 'ขาขวา', kg: '9.51 kg', pct: 98.3, note: '+0.16 kg สมดุลดีมาก' }
    ],
    segmentalFat: [
      { part: 'ลำตัว (Trunk Fat)', kg: '10.2 kg', pct: 225.4, highlight: true, note: 'ลดลง -0.5 kg จาก 10.7 kg' },
      { part: 'แขนซ้าย', kg: '1.0 kg', pct: 162.7 },
      { part: 'แขนขวา', kg: '1.1 kg', pct: 164.5 },
      { part: 'ขาซ้าย', kg: '2.6 kg', pct: 139.0 },
      { part: 'ขาขวา', kg: '2.6 kg', pct: 140.6 }
    ]
  },

  inbodyHistory: [
    {
      id: 'ib-2026-12-13',
      date: '13 ธ.ค. 2026',
      tag: 'Baseline (เริ่มต้น)',
      score: 68,
      weight: 77.4,
      smm: 32.6,
      bfm: 19.6,
      pbf: 25.4,
      trunkFat: 10.7,
      visceral: 8,
      whr: 0.98,
      bmr: 1617,
      water: 42.4,
      minerals: 4.00,
      builtIn: true
    },
    {
      id: 'ib-2026-12-20',
      date: '20 ธ.ค. 2026',
      tag: 'สัปดาห์ที่ 1',
      score: 71,
      weight: 78.3,
      smm: 33.7,
      bfm: 18.6,
      pbf: 23.8,
      trunkFat: 10.2,
      visceral: 8,
      whr: 0.96,
      bmr: 1659,
      water: 43.8,
      minerals: 4.11,
      builtIn: true
    }
  ],

  roadmap: {
    buildGoal: 'Natural Muscular / Athletic Build (Body Recomposition)',
    priorities: [
      '1. แขนใหญ่คม (Biceps / Triceps / Forearms)',
      '2. ไหล่กว้างกลม (Side & Rear Delts)',
      '3. อกบนเต็ม (Upper Chest)',
      '4. หลัง V-Taper (Lats & Upper Back)',
      '5. ลดพุง (Trunk Fat 10.7 kg & Visceral Fat เกรด 8)',
      '6. ขาและก้นสมดุล (ช่วยดัน BMR)'
    ],
    targets: [
      { label: 'น้ำหนักเป้าหมาย', value: '73–75 kg', sub: 'สลับไขมันเป็นกล้าม ไม่ลดจนซูบ' },
      { label: 'ลดไขมันสะสม', value: '-6 ถึง -8 kg', sub: 'รีด Trunk & Visceral Fat' },
      { label: 'เพิ่มมวลกล้ามเนื้อ', value: '+2.5 ถึง +3 kg', sub: 'ดัน SMM สูงกว่า 35 kg' },
      { label: 'รอบเอวระดับสะดือ', value: '30–31"', sub: 'ลดจาก 34" (-3 ถึง -4 นิ้ว)' },
      { label: 'Chest-to-Waist Ratio', value: '~1.30', sub: 'เพิ่มจาก 1.18 (อก 40"+)' }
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
      setsSummary: '18 Working Sets',
      duration: 'เวท ~65 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'อก • หลัง • ไหล่',
      warmup: 'Dynamic Mobility 5 นาที + Warm-up Sets ท่าแรก (50%×8, 75%×4, 90%×1–2)',
      cardioA: 'Zone 2 หลังเวท: ปั่นจักรยาน (Stationary Bike) หรือเดินชันต่ำ 3–5% เวลา 30 นาที ระดับ Talk Test (แผน Option A)',
      cardioB: 'Zone 2 หลังเวท: ปั่นจักรยาน (Stationary Bike) หรือเดินชันต่ำ 3–5% เวลา 20–25 นาที ระดับ Talk Test (แผน Option B)',
      tip: 'คุมจังหวะผ่อนลง 2–3 วินาที • ดัน/ดึงมั่นคง 1 วินาที • พักให้ถึงเวลาเพื่อรักษาน้ำหนักยก',
      exercises: [
        {
          id: 'd1-1',
          name: 'Incline Smith Machine Press (เบาะ 30°)',
          muscle: 'อกส่วนบน',
          sets: 3,
          reps: '8–10',
          restSec: 165,
          restLabel: '2.5–3 นาที',
          rir: 'RIR 1–2',
          img: 'images/incline-press.jpg',
          subs: [
            { name: 'Incline Press Machine', img: 'images/incline-press.jpg' },
            { name: 'Incline DB Press', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'd1-2',
          name: 'Wide-Grip Lat Pulldown',
          muscle: 'หลังกว้าง (Lats)',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/lat-pulldown.jpg',
          subs: [
            { name: 'Assisted Pull-up', img: 'images/assisted-pullup.jpg' },
            { name: 'High Row Machine', img: 'images/cable-row.jpg' }
          ]
        },
        {
          id: 'd1-3',
          name: 'Flat Chest Press Machine',
          muscle: 'อกส่วนกลาง',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/chest-press.jpg',
          subs: [
            { name: 'Flat Smith Press', img: 'images/incline-press.jpg' },
            { name: 'Flat DB Press', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'd1-4',
          name: 'Chest-Supported Row Machine (จับกว้าง/คว่ำมือ)',
          muscle: 'หลังส่วนบน',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/seated-row.jpg',
          subs: [
            { name: 'Wide Cable Row', img: 'images/cable-row.jpg' },
            { name: 'Lats Row Machine (จับแคบ)', img: 'images/lats-row-machine.jpg' }
          ]
        },
        {
          id: 'd1-5',
          name: 'Single-Arm Cable Lateral Raise',
          muscle: 'ไหล่ด้านข้าง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/cable-lateral-raise.jpg',
          subs: [
            { name: 'Lateral Raise Machine', img: 'images/lateral-raise.jpg' },
            { name: 'DB Lateral Raise', img: 'images/db-lateral-raise.jpg' }
          ]
        },
        {
          id: 'd1-6',
          name: 'Reverse Pec Deck Machine',
          muscle: 'ไหล่ด้านหลัง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/rear-delt.jpg',
          subs: [
            { name: 'Rear Delt Cable Fly', img: 'images/face-pull.jpg' },
            { name: 'Rope Face Pull', img: 'images/face-pull.jpg' }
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
      setsSummary: '17 Working Sets',
      duration: 'เวท ~65 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'ต้นขาด้านหน้า • ก้น • น่อง • ท้อง',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Leg Curl 2 เซตเบา',
      cardioA: 'งดคาดิโอหลังวันเล่นขา เพื่อให้กล้ามเนื้อขาฟื้นตัวเต็มที่',
      cardioB: 'งดคาดิโอหลังวันเล่นขา เพื่อให้กล้ามเนื้อขาฟื้นตัวเต็มที่',
      noCardio: true,
      tip: 'ดันส้นเท้าใน Leg Press • คุมจังหวะลง 2–3 วินาที • ม้วนหลังตอน Crunch',
      exercises: [
        {
          id: 'd2-1',
          name: 'Seated Leg Curl Machine',
          note: 'วอร์ม 2 เซตเบา แล้วเล่นเซตจริง',
          muscle: 'ต้นขาด้านหลัง',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/leg-curl.jpg',
          subs: [
            { name: 'Lying Leg Curl', img: 'images/lying-leg-curl.jpg' },
            { name: 'Single-Leg Curl', img: 'images/leg-curl.jpg' }
          ]
        },
        {
          id: 'd2-2',
          name: 'Leg Press Machine (วางเท้าต่ำ–กลาง)',
          muscle: 'ต้นขาด้านหน้า (Quads)',
          sets: 3,
          reps: '8–12',
          restSec: 180,
          restLabel: '3 นาที',
          rir: 'RIR 1–2',
          img: 'images/leg-press.jpg',
          subs: [
            { name: 'Pendulum Squat', img: 'images/hack-squat.jpg' },
            { name: 'Smith Squat', img: 'images/smith-squat.jpg' }
          ]
        },
        {
          id: 'd2-3',
          name: 'Leg Extension Machine',
          muscle: 'หน้าขา (Rectus Femoris)',
          sets: 3,
          reps: '12–15',
          restSec: 105,
          restLabel: '90 วิ–2 นาที',
          rir: 'RIR 1–2',
          img: 'images/leg-extension.jpg',
          subs: [
            { name: 'Smith Split Squat', img: 'images/split-squat.jpg' },
            { name: 'Sissy Squat', img: 'images/hack-squat.jpg' }
          ]
        },
        {
          id: 'd2-4',
          name: 'Hip Thrust Machine',
          muscle: 'ก้น (Glutes)',
          sets: 2,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/hip-thrust.jpg',
          subs: [
            { name: 'Smith Hip Thrust', img: 'images/hip-thrust.jpg' },
            { name: 'Cable Pull-Through', img: 'images/back-extension.jpg' }
          ]
        },
        {
          id: 'd2-5',
          name: 'Standing Calf Raise Machine (เข่าตรง)',
          muscle: 'น่อง',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/calf-raise.jpg',
          subs: [
            { name: 'Smith Calf Raise', img: 'images/calf-raise.jpg' },
            { name: 'Leg Press Calf Press', img: 'images/leg-press.jpg' }
          ]
        },
        {
          id: 'd2-6',
          name: 'Abdominal Crunch Machine (ม้วนหลัง)',
          muscle: 'หน้าท้อง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/ab-crunch.jpg',
          subs: [
            { name: 'Rope Cable Crunch', img: 'images/knee-raise.jpg' },
            { name: 'Decline Crunch', img: 'images/dead-bug.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day3',
      shortLabel: 'วันที่ 3',
      shortSub: 'Arms',
      fullDay: 'วันที่ 3',
      dayTag: 'DAY 3',
      title: 'ARMS & SHOULDERS + MAIN CARDIO',
      isRest: false,
      setsSummary: '22 Working Sets',
      duration: 'เวท ~68 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'เน้นแขนใหญ่ • ไหล่กว้าง • แขนท่อนล่าง',
      warmup: 'Dynamic Mobility 5 นาที + วอร์มข้อศอก–ข้อมือ',
      cardioA: 'Cardio Zone 2 (คาดิโอหลัก): เดินชันบนลู่วิ่ง หรือปั่นจักรยาน 30 นาที ระดับ Talk Test (พรุ่งนี้พักเต็มวัน)',
      cardioB: 'Cardio Zone 2 (คาดิโอหลัก): เดินชันบนลู่วิ่ง หรือปั่นจักรยาน 25–30 นาที ระดับ Talk Test (พรุ่งนี้พักเต็มวัน)',
      tip: 'ล็อกข้อศอกนิ่งในท่าแขน • ไม่กระชากน้ำหนัก • คุมจังหวะลง 2–3 วินาที',
      exercises: [
        {
          id: 'd3-sp',
          name: 'Shoulder Press Machine',
          muscle: 'ไหล่หน้า & ไหล่กลาง',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/shoulder-press-machine.jpg',
          subs: [
            { name: 'Smith Shoulder Press', img: 'images/incline-press.jpg' },
            { name: 'Seated DB Shoulder Press', img: 'images/db-lateral-raise.jpg' }
          ]
        },
        {
          id: 'd3-1',
          name: 'Overhead Cable Triceps Extension',
          muscle: 'หลังแขน (Long Head)',
          sets: 3,
          reps: '10–15',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/tricep-overhead.jpg',
          subs: [
            { name: 'Seated DB Overhead', img: 'images/db-overhead-tricep.jpg' },
            { name: 'EZ-Bar Skullcrusher', img: 'images/tricep-dip.jpg' }
          ]
        },
        {
          id: 'd3-2',
          name: 'Preacher Curl Machine',
          muscle: 'หน้าแขน (Short Head)',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/bicep-curl.jpg',
          subs: [
            { name: 'EZ-Bar Preacher', img: 'images/bicep-curl.jpg' },
            { name: 'Cable Biceps Curl', img: 'images/hammer-curl.jpg' }
          ]
        },
        {
          id: 'd3-3',
          name: 'Cable Triceps Pushdown (V-Bar / บาร์ตรง)',
          muscle: 'หลังแขน (Lateral/Medial)',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/tricep-pushdown.jpg',
          subs: [
            { name: 'Dual-Rope Pushdown', img: 'images/tricep-pushdown.jpg' },
            { name: 'Dip Machine', img: 'images/tricep-dip.jpg' }
          ]
        },
        {
          id: 'd3-4',
          name: 'Rope Cable Hammer Curl',
          muscle: 'Brachialis & Forearm',
          sets: 3,
          reps: '10–12',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/hammer-curl.jpg',
          subs: [
            { name: 'DB Hammer Curl', img: 'images/db-hammer-curl.jpg' },
            { name: 'Preacher Hammer Curl', img: 'images/preacher-hammer-curl.jpg' }
          ]
        },
        {
          id: 'd3-5',
          name: 'Lateral Raise Machine',
          muscle: 'ไหล่ด้านข้าง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/lateral-raise.jpg',
          subs: [
            { name: 'Cable Lateral Raise', img: 'images/cable-lateral-raise.jpg' },
            { name: 'DB Lateral Raise', img: 'images/db-lateral-raise.jpg' }
          ]
        },
        {
          id: 'd3-6',
          name: 'Smith Machine Shrug',
          note: 'ยักไหล่ขึ้นตรงๆ ไม่หมุนไหล่ ค้างบน 1 วิ (ใช้ Straps ได้)',
          muscle: 'บ่าบน (Upper Traps)',
          sets: 2,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/smith-shrug.jpg',
          subs: [
            { name: 'Dumbbell Shrug', img: 'images/smith-shrug.jpg' },
            { name: 'Cable Shrug', img: 'images/smith-shrug.jpg' }
          ]
        },
        {
          id: 'd3-7',
          name: 'Cable Wrist Curl',
          muscle: 'แขนท่อนล่าง (Flexors)',
          sets: 2,
          reps: '15–20',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/wrist-curl.jpg',
          subs: [
            { name: 'DB Wrist Curl', img: 'images/wrist-curl.jpg' },
            { name: 'Barbell Wrist Curl', img: 'images/wrist-curl.jpg' }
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
      title: 'UPPER B + ARMS TOP-UP + CARDIO',
      isRest: false,
      setsSummary: '21 Working Sets',
      duration: 'เวท ~70 นาที',
      defaultRir: 'RIR 1–2 (แขน RIR 2)',
      focus: 'อกส่วนบน • หลัง • ไหล่ • แขน Top-up',
      warmup: 'Dynamic Mobility 5 นาที + Warm-up Sets ท่าแรก',
      cardioA: 'Zone 2 หลังเวท: Elliptical หรือ Stationary Bike 30 นาที ระดับ Talk Test (แผน Option A • เก็บแรงขาไว้พรุ่งนี้)',
      cardioB: 'Zone 2 หลังเวท: Elliptical หรือ Stationary Bike 20–25 นาที ระดับ Talk Test (แผน Option B • เก็บแรงขาไว้พรุ่งนี้)',
      tip: 'ใช้ Straps ในท่าดึงหลัง • ท่าแขนวันนี้คุม RIR 2 เพื่อไม่ให้ล้าเกินไป',
      exercises: [
        {
          id: 'd4-1',
          name: 'Incline Chest Press Machine (Plate/Pin-Loaded)',
          muscle: 'อกส่วนบน',
          sets: 3,
          reps: '8–10',
          restSec: 165,
          restLabel: '2.5–3 นาที',
          rir: 'RIR 1–2',
          img: 'images/incline-press.jpg',
          subs: [
            { name: 'Incline Smith Press', img: 'images/incline-press.jpg' },
            { name: 'Incline DB Press', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'd4-2',
          name: 'Neutral-Grip Lat Pulldown',
          note: 'ใช้ Straps ได้',
          muscle: 'หลังกว้าง',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/lat-pulldown.jpg',
          subs: [
            { name: 'Lats Row Machine (จับแคบ)', img: 'images/lats-row-machine.jpg' },
            { name: 'Single-Arm Pulldown', img: 'images/lat-pulldown.jpg' }
          ]
        },
        {
          id: 'd4-3',
          name: 'Chest Fly Machine (Pec Deck)',
          muscle: 'อกส่วนกลาง & อกใน',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/pec-deck.jpg',
          subs: [
            { name: 'Low-to-High Cable Fly', img: 'images/cable-fly.jpg' },
            { name: 'Incline DB Fly', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'd4-4',
          name: 'Wide-Grip Seated Cable Row',
          note: 'ใช้ Straps ได้',
          muscle: 'หลังส่วนบน',
          sets: 3,
          reps: '10–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/cable-row.jpg',
          subs: [
            { name: 'High Row Machine', img: 'images/seated-row.jpg' },
            { name: 'Chest-Supported Row', img: 'images/seated-row.jpg' }
          ]
        },
        {
          id: 'd4-5',
          name: 'Single-Arm Cable Lateral Raise',
          muscle: 'ไหล่ด้านข้าง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/cable-lateral-raise.jpg',
          subs: [
            { name: 'Lateral Raise Machine', img: 'images/lateral-raise.jpg' },
            { name: 'DB Lateral Raise', img: 'images/db-lateral-raise.jpg' }
          ]
        },
        {
          id: 'd4-6',
          name: 'Single-Arm Cross-Body Cable Triceps Ext.',
          muscle: 'หลังแขน (ถนอมศอก)',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 2',
          img: 'images/tricep-pushdown.jpg',
          subs: [
            { name: 'Single-Arm Pushdown', img: 'images/tricep-pushdown.jpg' },
            { name: 'Dip Machine', img: 'images/tricep-dip.jpg' }
          ]
        },
        {
          id: 'd4-7',
          name: 'Behind-the-Back Cable Curl (Bayesian Curl)',
          muscle: 'หน้าแขน (ยืดสุด)',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 2',
          img: 'images/bayesian-curl.jpg',
          subs: [
            { name: 'Incline DB Curl (45°)', img: 'images/hammer-curl.jpg' },
            { name: 'Biceps Curl Machine', img: 'images/bicep-curl.jpg' }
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
      setsSummary: '14 Working Sets',
      duration: 'เวท ~60 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'ต้นขาด้านหลัง • หน้าขา • น่อง • ท้องล่าง',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Leg Curl 1–2 เซตเบา',
      cardioA: 'งดคาดิโอหลังวันเล่นขา (พรุ่งนี้พักเต็มวัน)',
      cardioB: 'งดคาดิโอหลังวันเล่นขา (พรุ่งนี้พักเต็มวัน)',
      noCardio: true,
      tip: 'ใช้ Straps ใน RDL • ดันสะโพกไปหลัง (Hip Hinge) • ม้วนเชิงกรานตอนยกขา',
      exercises: [
        {
          id: 'd5-1',
          name: 'Lying Leg Curl Machine',
          note: 'วอร์ม 1–2 เซตเบา แล้วเล่นเซตจริง',
          muscle: 'ต้นขาด้านหลัง',
          sets: 2,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/lying-leg-curl.jpg',
          subs: [
            { name: 'Seated Leg Curl', img: 'images/leg-curl.jpg' },
            { name: 'Standing Leg Curl', img: 'images/leg-curl.jpg' }
          ]
        },
        {
          id: 'd5-2',
          name: 'Hack Squat Machine',
          muscle: 'ต้นขาด้านหน้า & ก้น',
          sets: 3,
          reps: '8–10',
          restSec: 180,
          restLabel: '3 นาที',
          rir: 'RIR 1–2',
          img: 'images/hack-squat.jpg',
          subs: [
            { name: 'Pendulum Squat', img: 'images/hack-squat.jpg' },
            { name: 'Smith Machine Squat', img: 'images/smith-squat.jpg' }
          ]
        },
        {
          id: 'd5-3',
          name: 'Smith Machine RDL',
          note: 'ใช้ Straps ได้',
          muscle: 'หลังขา & ก้น',
          sets: 3,
          reps: '8–10',
          restSec: 180,
          restLabel: '3 นาที',
          rir: 'RIR 1–2',
          img: 'images/rdl.jpg',
          subs: [
            { name: 'DB RDL', img: 'images/rdl.jpg' },
            { name: '45° Back Extension', img: 'images/back-extension.jpg' }
          ]
        },
        {
          id: 'd5-4',
          name: 'Calf Press on Leg Press Machine (เข่าตรง)',
          muscle: 'น่อง',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/leg-press.jpg',
          subs: [
            { name: 'Standing Calf Raise', img: 'images/calf-raise.jpg' },
            { name: 'Smith Calf Raise', img: 'images/calf-raise.jpg' }
          ]
        },
        {
          id: 'd5-5',
          name: 'Captain’s Chair Knee / Leg Raise (ม้วนเชิงกราน)',
          muscle: 'หน้าท้องล่าง & Core',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/knee-raise.jpg',
          subs: [
            { name: 'Hanging Leg Raise', img: 'images/hanging-leg-raise.jpg' },
            { name: 'Reverse Crunch', img: 'images/ab-crunch.jpg' }
          ]
        }
      ]
    }
  ],

  weeklyVolume: [
    { group: 'อก (Chest)', detail: '12 เซต (อกบน 6 / กลาง & Pec Deck 6)' },
    { group: 'หลัง (Back)', detail: '12 เซต (Lats 6 / Upper Back 6)' },
    { group: 'ไหล่หน้า & ข้าง (Delts)', detail: 'Shoulder Press 3 เซต • ไหล่ข้าง 9 เซต (3 วัน)' },
    { group: 'ไหล่หลัง & บ่าบน (Rear/Traps)', detail: 'ไหล่หลัง 3 เซต (+Wide Row 6) • บ่าบน 2 เซต' },
    { group: 'หลังแขน (Triceps)', detail: '9 เซตตรง (6+3)' },
    { group: 'หน้าแขน (Biceps/Brachialis)', detail: '9 เซตตรง (6+3)' },
    { group: 'แขนท่อนล่าง (Forearms)', detail: '2 เซตตรง (+Hammer 3 เซต)' },
    { group: 'หน้าขา (Quads)', detail: '9 เซต' },
    { group: 'หลังขา (Hamstrings)', detail: '8 เซต (Curl 5 / RDL 3)' },
    { group: 'ก้น (Glutes)', detail: '2 เซตตรง (+9 เซตร่วม)' },
    { group: 'น่อง / ท้อง', detail: 'น่อง 6 เซต • ท้อง 6 เซต' }
  ],

  nutrition: {
    bmr: '1,617 kcal',
    tdeeBase: '~2,300–2,350 kcal',
    tdeeOptionA: '~2,420 kcal',
    proteinSweetSpot: '150g / วัน (ช่วงยืดหยุ่น 140–155g • ~2.5–2.6 g/kg FFM)',
    options: {
      A: {
        id: 'A',
        badge: 'แนะนำ • กินสบาย & เผาผลาญไขมันช่องท้องดีสุด',
        title: 'Option A — 2,100 kcal',
        calories: '2,100',
        kcalNum: 2100,
        proteinNum: 150,
        carbsNum: 240,
        fatNum: 60,
        protein: '150g',
        proteinPct: '29% (600 kcal)',
        fat: '60g',
        fatPct: '26% (540 kcal)',
        carbs: '240g',
        carbsPct: '45% (960 kcal)',
        activity: 'คาดิโอ Zone 2: 30 นาที × 3 วัน (90 นาที/สัปดาห์) + ขยับก้าวเดินเฉลี่ย 7,000–7,500 ก้าว/วัน'
      },
      B: {
        id: 'B',
        badge: 'เดิน 5,000 ก้าว & คาดิโอ 65–80 นาทีเท่าเดิม',
        title: 'Option B — 1,950–2,000 kcal',
        calories: '1,950–2,000',
        kcalNum: 1975,
        proteinNum: 148,
        carbsNum: 210,
        fatNum: 58,
        protein: '145–150g',
        proteinPct: '~30%',
        fat: '55–60g',
        fatPct: '~27%',
        carbs: '205–215g',
        carbsPct: '~43%',
        activity: 'เดินเฉลี่ย 5,000 ก้าว/วัน + คาดิโอ Zone 2 รวม 65–80 นาที/สัปดาห์ (อ. 20–25 น. / พฤ. 25–30 น. / ส. 20–25 น.)'
      }
    },
    meals: [
      {
        title: 'มื้อเช้า',
        time: '07:30–08:30',
        kcal: '~350 kcal',
        protein: '~32g',
        desc: 'ซอยโปรตีน (Soy Isolate) 1.5 สกู๊ป (~30g โปรตีน) + ขนมปังโฮลวีต 2 แผ่น หรือกล้วยหอม 1 ลูก + กาแฟดำ/อเมริกาโน่ไม่หวาน (แก้วที่ 1)'
      },
      {
        title: 'มื้อเที่ยง',
        time: '12:00–13:00',
        kcal: '~650 kcal',
        protein: '~42g',
        desc: 'ข้าวสวย 2 ทัพพี + เนื้อสัตว์ไม่ติดมัน 150g (อกไก่/สันในหมู) + ไข่ต้ม 1 ฟอง + ผัก + กาแฟดำ/อเมริกาโน่ไม่หวาน (แก้วที่ 2 — ดื่มไม่เกิน 14:00 น.)'
      },
      {
        title: 'หลังเวท / บ่าย',
        time: '16:00–17:30',
        kcal: '~350 kcal',
        protein: '~32g',
        desc: 'ซอยโปรตีน 1.5 สกู๊ป (~30g โปรตีน) + ข้าวโอ๊ต 30g หรือขนมปังโฮลวีต 1–2 แผ่น (วันพักใช้เป็นมื้อรองท้องช่วงบ่ายแทนขนมหวาน)'
      },
      {
        title: 'มื้อเย็น',
        time: '19:30–20:30',
        kcal: '~750 kcal',
        protein: '~44g',
        desc: 'ข้าวสวย 1.5–2 ทัพพี + ปลากะพง/แซลมอน/อกไก่/สันในหมู 150–180g + ไข่ต้ม 1 ฟอง + ผักผัดน้ำมันน้อย'
      }
    ],
    coffeeWaterNote: 'กาแฟดำ ~0 kcal (ถ้าใส่นม/หวาน หักโควตาออก 180–300 kcal/แก้ว) • ดื่มน้ำเปล่า 2.5–3 ลิตร/วัน • นอน 7–7.5 ชม./คืน',
    proteinSources: [
      { food: 'อกไก่ / สันในหมู / เนื้อวัวไม่ติดมัน (100g)', protein: '~22–24g' },
      { food: 'ปลากะพง / แซลมอน / ทูน่าในน้ำแร่ (100g)', protein: '~22–26g' },
      { food: 'ไข่ไก่ทั้งฟอง (1 ฟอง) / ไข่ขาว (1 ฟอง)', protein: '~6g / ~4g' },
      { food: 'ซอยโปรตีนไอโซเลต (1 สกู๊ป สูตรน้ำตาลต่ำ)', protein: '~25–27g' }
    ],
    supplements: [
      { name: 'Soy Protein Isolate', detail: '2–3 สกู๊ป/วัน ช่วยให้โปรตีนถึงเป้า 150g สะดวกและคุ้มค่า' },
      { name: 'Creatine Monohydrate', detail: '5g/วัน (กินได้ทุกวันเวลาไหนก็ได้) เพิ่มแรงยกและเติมน้ำเข้ากล้ามเนื้อ' },
      { name: 'Caffeine (กาแฟดำ)', detail: '1 แก้วก่อนซ้อม 30 นาที กระตุ้นพละกำลังและโฟกัส (ไม่เกิน 14:00 น.)' },
      { name: 'Omega-3 & Multivitamin', detail: 'ทานพร้อมอาหาร ช่วยฟื้นฟูกล้ามเนื้อและลดการอักเสบ' },
      { name: 'Lifting Straps (สายรัดข้อมือ)', detail: 'แนะนำสำหรับท่าดึงหลังวันเสาร์ (Neutral-Grip Pulldown, Wide Seated Row) และ Smith Machine RDL วันอาทิตย์' }
    ]
  },

  foodPresets: [
    { id: 'f-soy15', name: 'ซอยโปรตีน 1.5 สกู๊ป', kcal: 150, p: 30, c: 3, f: 2, fav: true },
    { id: 'f-soy1', name: 'ซอยโปรตีน 1 สกู๊ป', kcal: 110, p: 25, c: 2, f: 1, fav: false },
    { id: 'f-rice1', name: 'ข้าวสวย 1 ทัพพี', kcal: 130, p: 2.5, c: 28, f: 0.3, fav: true },
    { id: 'f-rice2', name: 'ข้าวสวย 2 ทัพพี', kcal: 260, p: 5, c: 56, f: 0.6, fav: false },
    { id: 'f-chicken150', name: 'อกไก่ / สันในหมู 150g', kcal: 240, p: 36, c: 0, f: 6, fav: true },
    { id: 'f-kaprao', name: 'ข้าวกะเพราอกไก่ไม่มัน + ไข่ดาว', kcal: 560, p: 40, c: 62, f: 15, fav: true },
    { id: 'f-egg1', name: 'ไข่ต้ม 1 ฟอง', kcal: 75, p: 6, c: 0.6, f: 5, fav: true },
    { id: 'f-bread2', name: 'ขนมปังโฮลวีต 2 แผ่น', kcal: 160, p: 6, c: 28, f: 2.5, fav: false },
    { id: 'f-banana', name: 'กล้วยหอม 1 ลูก', kcal: 105, p: 1.3, c: 27, f: 0.4, fav: false },
    { id: 'f-fish150', name: 'ปลากะพง / แซลมอน 150g', kcal: 260, p: 33, c: 0, f: 13, fav: false },
    { id: 'f-egg-chicken', name: 'ข้าวไข่ข้นอกไก่ 100g', kcal: 580, p: 40, c: 49, f: 22, fav: false },
    { id: 'f-suki-chicken', name: 'ข้าวอกไก่ผัดไข่ซอสสุกี้', kcal: 575, p: 35, c: 60, f: 20, fav: false },
    { id: 'f-latte', name: 'กาแฟใส่นม / ลาเต้เย็น', kcal: 190, p: 6, c: 24, f: 7, fav: false },
    { id: 'f-donut', name: 'โดนัทน้ำตาล 1 ชิ้น', kcal: 230, p: 3.5, c: 30, f: 11, fav: false }
  ],

  keyLifts: [
    'Incline Smith Machine Press (เบาะ 30°)',
    'Wide-Grip Lat Pulldown',
    'Shoulder Press Machine',
    'Preacher Curl Machine',
    'Leg Press Machine (วางเท้าต่ำ–กลาง)',
    'Hack Squat Machine',
    'Smith Machine RDL'
  ]
};
