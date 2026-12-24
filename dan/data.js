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
    buildGoal: 'Captain America Blueprint • 5-Day PPLPP Body Recomposition',
    priorities: [
      '1. อกบนเต็มเป็นแผ่น & ร่องอกชัด (Upper & Inner Chest — 14 เซต)',
      '2. ไหล่กว้างกลมครบ 3 มิติ (ไหล่หน้า/Press 6 • ไหล่ข้าง 7 • ไหล่หลัง 3)',
      '3. แขนคมเห็นรอยตัดไหล่–แขนชัด (Triceps 11 • Biceps/Brachialis 12 • Forearms 2)',
      '4. หลัง V-Taper ดึงไหล่ผายรับเอวคอด (Lats 9 • Upper Back 6 = 15 เซต)',
      '5. ลดพุง & ปั้นร่องท้อง 6-Pack (Trunk Fat & Core — 6 เซตแยก 2 วัน)',
      '6. ขาสมดุลแข็งแรงแบบนักกีฬา (Legs — 15 เซต ช่วยดัน BMR)'
    ],
    targets: [
      { label: 'น้ำหนักเป้าหมาย', value: '73–75 kg', sub: 'สลับไขมันเป็นกล้าม ไม่ลดจนซูบ' },
      { label: 'ลดไขมันสะสม', value: '-6 ถึง -8 kg', sub: 'รีด Trunk & Visceral Fat' },
      { label: 'เพิ่มมวลกล้ามเนื้อ', value: '+2.5 ถึง +3 kg', sub: 'ดัน SMM แตะ 36+ kg' },
      { label: 'รอบเอวระดับสะดือ', value: '30–31"', sub: 'ลดจาก 34" (-3 ถึง -4 นิ้ว)' },
      { label: 'Chest-to-Waist Ratio', value: '~1.30', sub: 'อกผายเอวสอบทรง V-Taper' }
    ]
  },

  days: [
    {
      id: 'day1',
      shortLabel: 'วันที่ 1',
      shortSub: 'Push A',
      fullDay: 'วันที่ 1',
      dayTag: 'DAY 1 • PUSH A',
      title: 'PUSH A + CARDIO',
      isRest: false,
      setsSummary: '19 Working Sets',
      duration: 'เวท ~65 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'อกแผ่นหนา • ไหล่หน้า & ไหล่ข้าง • หลังแขน',
      warmup: 'Dynamic Mobility 5 นาที + Warm-up Sets ท่าอกท่าแรก (50%×8, 75%×4, 90%×1–2)',
      cardioA: 'Zone 2 หลังเวท: ปั่นจักรยาน (Stationary Bike) หรือเดินชันต่ำ 3–5% เวลา 30 นาที ระดับ Talk Test (แผน Option A)',
      cardioB: 'Zone 2 หลังเวท: ปั่นจักรยาน (Stationary Bike) หรือเดินชันต่ำ 3–5% เวลา 20–25 นาที ระดับ Talk Test (แผน Option B)',
      tip: 'เชิดอกค้างไว้ตลอดเซต อย่าให้อกยุบตอนดันสุด • บีบอกค้าง 1–2 วิในท่า Pec Deck',
      exercises: [
        {
          id: 'pa-1',
          name: 'Incline Smith Machine Press (เบาะ 30°)',
          note: 'เชิดอกค้างไว้ ไม่ต้องดันจนไหล่ห่อหลุดเบาะ',
          muscle: 'อกส่วนบน',
          sets: 3,
          reps: '8–10',
          restSec: 165,
          restLabel: '2.5–3 นาที',
          rir: 'RIR 1–2',
          img: 'images/incline-smith-press.jpg',
          subs: [
            { name: 'Incline Chest Press Machine', img: 'images/incline-press.jpg' },
            { name: 'Incline DB Press', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'pa-2',
          name: 'Flat Chest Press Machine',
          note: 'ปรับเบาะให้ด้ามจับอยู่ระดับราวนม/กลางอก',
          muscle: 'อกส่วนกลาง (ความหนาแผ่นอก)',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/chest-press.jpg',
          subs: [
            { name: 'Flat Smith Press', img: 'images/incline-smith-press.jpg' },
            { name: 'Flat DB Press', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'pa-3',
          name: 'Chest Fly Machine (Pec Deck)',
          note: 'หุบสุดเกร็งบีบอกค้าง 1–2 วิ ผ่อนยืดช้าๆ 3 วิ',
          muscle: 'ร่องอก & เก็บอกเต็มมัด',
          sets: 2,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/pec-deck.jpg',
          subs: [
            { name: 'Low-to-High Cable Fly', img: 'images/cable-fly.jpg' },
            { name: 'Incline DB Fly', img: 'images/incline-db-fly.jpg' }
          ]
        },
        {
          id: 'pa-4',
          name: 'Shoulder Press Machine',
          muscle: 'ไหล่หน้า & ไหล่กลาง',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/shoulder-press-machine.jpg',
          subs: [
            { name: 'Seated DB Shoulder Press', img: 'images/shoulder-press.jpg' },
            { name: 'Smith Shoulder Press', img: 'images/incline-smith-press.jpg' }
          ]
        },
        {
          id: 'pa-5',
          name: 'Single-Arm Cable Lateral Raise',
          muscle: 'ไหล่ด้านข้าง (ไหล่ผาย 3D)',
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
          id: 'pa-6',
          name: 'Overhead Cable Triceps Extension',
          muscle: 'หลังแขน (Long Head เพิ่มความหนา)',
          sets: 3,
          reps: '10–15',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/tricep-overhead.jpg',
          subs: [
            { name: 'Seated DB Overhead', img: 'images/db-overhead-tricep.jpg' },
            { name: 'Dip Machine', img: 'images/tricep-dip.jpg' }
          ]
        },
        {
          id: 'pa-7',
          name: 'Cable Triceps Pushdown (V-Bar / บาร์ตรง)',
          muscle: 'หลังแขน (Lateral/Medial คมชัด)',
          sets: 2,
          reps: '10–12',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/tricep-pushdown.jpg',
          subs: [
            { name: 'Single-Arm Cross-Body Cable Ext.', img: 'images/cross-body-tricep.jpg' },
            { name: 'Dip Machine', img: 'images/tricep-dip.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day2',
      shortLabel: 'วันที่ 2',
      shortSub: 'Pull A',
      fullDay: 'วันที่ 2',
      dayTag: 'DAY 2 • PULL A',
      title: 'PULL A',
      isRest: false,
      setsSummary: '18 Working Sets',
      duration: 'เวท ~60 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'หลังกว้าง V-Taper • ไหล่หลัง (Pec Deck) • หน้าแขน • ท้องล่าง',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Lat Pulldown 2 เซตเบา',
      cardioA: 'งดคาดิโอ เพื่อถนอมแรงขาสด 100% สำหรับวันเล่นขาพรุ่งนี้',
      cardioB: 'งดคาดิโอ เพื่อถนอมแรงขาสด 100% สำหรับวันเล่นขาพรุ่งนี้',
      noCardio: true,
      tip: 'นำด้วยข้อศอกตอนดึงหลัง • ล็อกข้อศอกนิ่งในท่าแขน • ม้วนเชิงกรานตอนยกขา',
      exercises: [
        {
          id: 'pla-1',
          name: 'Wide-Grip Lat Pulldown',
          muscle: 'ปีกหลังส่วนบน (กรอบ V-Taper)',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/lat-pulldown.jpg',
          subs: [
            { name: 'Neutral-Grip Lat Pulldown', img: 'images/neutral-lat-pulldown.jpg' },
            { name: 'Assisted Pull-up', img: 'images/assisted-pullup.jpg' }
          ]
        },
        {
          id: 'pla-2',
          name: 'Chest-Supported Row Machine (จับกว้าง/คว่ำมือ)',
          note: 'ดึงสะบักเปิดไหล่ให้ผายกว้าง ช่วยกระตุ้นไหล่หลังไปในตัว',
          muscle: 'หลังส่วนบน & ไหล่หลัง',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/seated-row.jpg',
          subs: [
            { name: 'Wide-Grip Seated Cable Row', img: 'images/cable-row.jpg' },
            { name: 'One-Arm DB Row', img: 'images/one-arm-db-row.jpg' }
          ]
        },
        {
          id: 'pla-3',
          name: 'Reverse Pec Deck Machine',
          note: 'ใช้เครื่อง Pec Deck เก็บไหล่หลัง 3 เซตจบครบสัปดาห์ ไม่ต้องเล่น Face Pull',
          muscle: 'ไหล่ด้านหลัง (ไหล่กลม 3 มิติ)',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/rear-delt.jpg',
          subs: [
            { name: 'Wide-Grip Seated Cable Row', img: 'images/cable-row.jpg' },
            { name: 'Rope Face Pull', img: 'images/face-pull.jpg' }
          ]
        },
        {
          id: 'pla-4',
          name: 'Preacher Curl Machine',
          muscle: 'หน้าแขน (Short Head ลูกกล้ามชัด)',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/bicep-curl.jpg',
          subs: [
            { name: 'Behind-the-Back Cable Curl', img: 'images/bayesian-curl.jpg' },
            { name: 'Rope Cable Hammer Curl', img: 'images/hammer-curl.jpg' }
          ]
        },
        {
          id: 'pla-5',
          name: 'Rope Cable Hammer Curl',
          muscle: 'Brachialis & แขนท่อนล่าง',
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
          id: 'pla-6',
          name: 'Captain’s Chair Knee / Leg Raise (ม้วนเชิงกราน)',
          muscle: 'หน้าท้องล่าง & V-Cut',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/knee-raise.jpg',
          subs: [
            { name: 'Hanging Leg Raise', img: 'images/hanging-leg-raise.jpg' },
            { name: 'Abdominal Crunch Machine', img: 'images/ab-crunch.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day3',
      shortLabel: 'วันที่ 3',
      shortSub: 'Legs',
      fullDay: 'วันที่ 3',
      dayTag: 'DAY 3 • LEGS & CORE',
      title: 'LEGS & CORE',
      isRest: false,
      setsSummary: '18 Working Sets',
      duration: 'เวท ~65 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'หน้าขา • หลังขา • ก้น • น่อง • หน้าท้อง Six-Pack',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Leg Curl 2 เซตเบา',
      cardioA: 'งดคาดิโอหลังวันเล่นขา เพื่อให้ขาฟื้นตัว 100% ในวันพักพรุ่งนี้',
      cardioB: 'งดคาดิโอหลังวันเล่นขา เพื่อให้ขาฟื้นตัว 100% ในวันพักพรุ่งนี้',
      noCardio: true,
      tip: 'ดันส้นเท้าใน Leg Press • พับสะโพกไปหลังใน RDL • ม้วนหลังตอน Crunch',
      exercises: [
        {
          id: 'leg-1',
          name: 'Seated Leg Curl Machine',
          note: 'วอร์ม 2 เซตเบา แล้วเล่นเซตจริง ช่วยอุ่นข้อเข่าก่อนพับขาหนัก',
          muscle: 'ต้นขาด้านหลัง (Hamstrings)',
          sets: 3,
          reps: '10–12',
          restSec: 120,
          restLabel: '2 นาที',
          rir: 'RIR 1–2',
          img: 'images/leg-curl.jpg',
          subs: [
            { name: 'Lying Leg Curl', img: 'images/lying-leg-curl.jpg' },
            { name: '45° Back Extension', img: 'images/back-extension.jpg' }
          ]
        },
        {
          id: 'leg-2',
          name: 'Leg Press Machine (วางเท้าต่ำ–กลาง)',
          muscle: 'ต้นขาด้านหน้า & ก้น',
          sets: 3,
          reps: '8–12',
          restSec: 180,
          restLabel: '3 นาที',
          rir: 'RIR 1–2',
          img: 'images/leg-press.jpg',
          subs: [
            { name: 'Hack Squat Machine', img: 'images/hack-squat.jpg' },
            { name: 'Smith Machine Squat', img: 'images/smith-squat.jpg' }
          ]
        },
        {
          id: 'leg-3',
          name: 'Smith Machine RDL',
          note: 'ใช้ Straps ได้ • พับสะโพกไปหลัง (Hip Hinge)',
          muscle: 'หลังขา & ก้น',
          sets: 3,
          reps: '8–10',
          restSec: 180,
          restLabel: '3 นาที',
          rir: 'RIR 1–2',
          img: 'images/rdl.jpg',
          subs: [
            { name: 'Hip Thrust Machine', img: 'images/hip-thrust.jpg' },
            { name: '45° Back Extension', img: 'images/back-extension.jpg' }
          ]
        },
        {
          id: 'leg-4',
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
            { name: 'Hack Squat Machine', img: 'images/hack-squat.jpg' }
          ]
        },
        {
          id: 'leg-5',
          name: 'Standing Calf Raise Machine (เข่าตรง)',
          muscle: 'น่อง',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/calf-raise.jpg',
          subs: [
            { name: 'Leg Press Calf Press', img: 'images/leg-press.jpg' },
            { name: 'Smith Squat Calf Raise', img: 'images/smith-squat.jpg' }
          ]
        },
        {
          id: 'leg-6',
          name: 'Abdominal Crunch Machine (ม้วนหลัง)',
          muscle: 'หน้าท้องบน–กลาง (ก้อน Six-Pack)',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/ab-crunch.jpg',
          subs: [
            { name: 'Captain’s Chair Leg Raise', img: 'images/knee-raise.jpg' },
            { name: 'Decline Crunch', img: 'images/dead-bug.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day4',
      shortLabel: 'วันที่ 4',
      shortSub: 'Push B',
      fullDay: 'วันที่ 4',
      dayTag: 'DAY 4 • PUSH B',
      title: 'PUSH B + CARDIO',
      isRest: false,
      setsSummary: '19 Working Sets',
      duration: 'เวท ~65 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'อกบน & ขอบอกใน • หัวไหล่หน้า–ข้าง 3D • หลังแขน',
      warmup: 'Dynamic Mobility 5 นาที + Warm-up Sets ท่า Incline Press',
      cardioA: 'Zone 2 หลังเวท: เดินชันบนลู่วิ่ง หรือ Elliptical 30 นาที ระดับ Talk Test (แผน Option A)',
      cardioB: 'Zone 2 หลังเวท: เดินชันบนลู่วิ่ง หรือ Elliptical 25 นาที ระดับ Talk Test (แผน Option B)',
      tip: 'เน้นเสยอกบนใน Low-to-High Fly • กางศอกนำข้อมือในท่าไหล่ข้างเพื่อตัดทรงไหล่กลม',
      exercises: [
        {
          id: 'pb-1',
          name: 'Incline Chest Press Machine (Plate/Pin-Loaded)',
          note: 'เชิดอกค้างตลอดเซต ปั้นอกบนให้เต็มถึงไหปลาร้าแบบกัปตัน',
          muscle: 'อกส่วนบน',
          sets: 3,
          reps: '8–10',
          restSec: 165,
          restLabel: '2.5–3 นาที',
          rir: 'RIR 1–2',
          img: 'images/incline-press.jpg',
          subs: [
            { name: 'Incline Smith Machine Press', img: 'images/incline-smith-press.jpg' },
            { name: 'Incline DB Press', img: 'images/incline-db-press.jpg' }
          ]
        },
        {
          id: 'pb-2',
          name: 'Shoulder Press Machine',
          note: 'เล่นต้นคาบตอนแรงสด ปั้นไหล่หน้าและไหล่กลางให้กลมเต็ม',
          muscle: 'ไหล่หน้า & ไหล่กลาง',
          sets: 3,
          reps: '8–12',
          restSec: 135,
          restLabel: '2–2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/shoulder-press-machine.jpg',
          subs: [
            { name: 'Seated DB Shoulder Press', img: 'images/shoulder-press.jpg' },
            { name: 'Smith Shoulder Press', img: 'images/incline-smith-press.jpg' }
          ]
        },
        {
          id: 'pb-3',
          name: 'Low-to-High Cable Fly',
          note: 'เสยเคเบิลจากล่างขึ้นระดับอกบน บีบค้าง 1 วิ (หรือสลับใช้ Pec Deck ได้)',
          muscle: 'อกส่วนบน & ร่องอกใน',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/cable-fly.jpg',
          subs: [
            { name: 'Chest Fly Machine (Pec Deck)', img: 'images/pec-deck.jpg' },
            { name: 'Incline DB Fly', img: 'images/incline-db-fly.jpg' }
          ]
        },
        {
          id: 'pb-4',
          name: 'Lateral Raise Machine',
          muscle: 'ไหล่ด้านข้าง (หัวไหล่กลมตัดต้นแขน)',
          sets: 4,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/lateral-raise.jpg',
          subs: [
            { name: 'Single-Arm Cable Lateral Raise', img: 'images/cable-lateral-raise.jpg' },
            { name: 'DB Lateral Raise', img: 'images/db-lateral-raise.jpg' }
          ]
        },
        {
          id: 'pb-5',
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
            { name: 'Dip Machine', img: 'images/tricep-dip.jpg' }
          ]
        },
        {
          id: 'pb-6',
          name: 'Single-Arm Cross-Body Cable Triceps Ext.',
          muscle: 'หลังแขนด้านข้าง (ถนอมศอก)',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/cross-body-tricep.jpg',
          subs: [
            { name: 'Cable Triceps Pushdown', img: 'images/tricep-pushdown.jpg' },
            { name: 'Dip Machine', img: 'images/tricep-dip.jpg' }
          ]
        }
      ]
    },
    {
      id: 'day5',
      shortLabel: 'วันที่ 5',
      shortSub: 'Pull B',
      fullDay: 'วันที่ 5',
      dayTag: 'DAY 5 • PULL B',
      title: 'PULL B + CARDIO',
      isRest: false,
      setsSummary: '17 Working Sets',
      duration: 'เวท ~60 นาที',
      defaultRir: 'RIR 1–2',
      focus: 'ปีกหลัง V-Taper • หลังบนดึงไหล่ผาย • หน้าแขนยืดสุด & ท่อนแขน',
      warmup: 'Dynamic Mobility 5 นาที + วอร์ม Pulldown 2 เซตเบา',
      cardioA: 'Zone 2 หลังเวท: เดินชันบนลู่วิ่ง หรือปั่นจักรยาน 30 นาที ระดับ Talk Test (พรุ่งนี้พักเต็มวัน)',
      cardioB: 'Zone 2 หลังเวท: เดินชันบนลู่วิ่ง หรือปั่นจักรยาน 25–30 นาที ระดับ Talk Test (พรุ่งนี้พักเต็มวัน)',
      tip: 'ใช้ Straps ในท่าดึงหลัง • โฟกัสช่วงยืดสุดใน Bayesian Curl เพื่อปั้นยอดกล้ามแขน',
      exercises: [
        {
          id: 'plb-1',
          name: 'Neutral-Grip Lat Pulldown',
          note: 'ใช้ Straps ได้ • ดึงศอกแนบลำตัวเน้นปีกกว้าง',
          muscle: 'ปีกหลัง (Lats V-Taper)',
          sets: 3,
          reps: '8–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/neutral-lat-pulldown.jpg',
          subs: [
            { name: 'Wide-Grip Lat Pulldown', img: 'images/lat-pulldown.jpg' },
            { name: 'Assisted Pull-up', img: 'images/assisted-pullup.jpg' }
          ]
        },
        {
          id: 'plb-2',
          name: 'Lats Row Machine (ดึงศอกแนบลำตัว)',
          note: 'เครื่อง Lats Row ในยิมแดน • ดึงศอกลงแนบเอวเน้นปีกล่างให้เอวดูสอบ',
          muscle: 'ปีกหลังส่วนล่าง (Lower Lats)',
          sets: 3,
          reps: '8–12',
          restSec: 135,
          restLabel: '2–2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/lats-row-machine.jpg',
          subs: [
            { name: 'One-Arm DB Row', img: 'images/one-arm-db-row.jpg' },
            { name: 'Chest-Supported Row', img: 'images/seated-row.jpg' }
          ]
        },
        {
          id: 'plb-3',
          name: 'Wide-Grip Seated Cable Row',
          note: 'ใช้ Straps ได้ • กางศอก 45–60° บีบสะบัก เก็บหลังบนและไหล่หลังไปในตัว',
          muscle: 'หลังส่วนบน & ไหล่หลัง',
          sets: 3,
          reps: '10–12',
          restSec: 150,
          restLabel: '2.5 นาที',
          rir: 'RIR 1–2',
          img: 'images/cable-row.jpg',
          subs: [
            { name: 'Chest-Supported Row', img: 'images/seated-row.jpg' },
            { name: 'Reverse Pec Deck Machine', img: 'images/rear-delt.jpg' }
          ]
        },
        {
          id: 'plb-4',
          name: 'Behind-the-Back Cable Curl (Bayesian Curl)',
          muscle: 'หน้าแขน (Long Head ยืดสุด)',
          sets: 3,
          reps: '10–15',
          restSec: 105,
          restLabel: '90 วิ–2 นาที',
          rir: 'RIR 1–2',
          img: 'images/bayesian-curl.jpg',
          subs: [
            { name: 'Preacher Curl Machine', img: 'images/bicep-curl.jpg' },
            { name: 'Rope Cable Hammer Curl', img: 'images/hammer-curl.jpg' }
          ]
        },
        {
          id: 'plb-5',
          name: 'Preacher Hammer Curl',
          note: 'ล็อกศอกกับเบาะ เน้น Brachialis ดันทรงแขนให้หนาตลอดเวลา',
          muscle: 'Brachialis ล็อกศอก',
          sets: 3,
          reps: '10–12',
          restSec: 90,
          restLabel: '90 วิ',
          rir: 'RIR 1–2',
          img: 'images/preacher-hammer-curl.jpg',
          subs: [
            { name: 'DB Hammer Curl', img: 'images/db-hammer-curl.jpg' },
            { name: 'Rope Cable Hammer Curl', img: 'images/hammer-curl.jpg' }
          ]
        },
        {
          id: 'plb-6',
          name: 'Cable Wrist Curl',
          muscle: 'แขนท่อนล่าง (Forearms)',
          sets: 2,
          reps: '15–20',
          restSec: 60,
          restLabel: '60 วิ',
          rir: 'RIR 1–2',
          img: 'images/wrist-curl.jpg',
          subs: [
            { name: 'DB Hammer Curl', img: 'images/db-hammer-curl.jpg' },
            { name: 'Rope Cable Hammer Curl', img: 'images/hammer-curl.jpg' }
          ]
        }
      ]
    }
  ],

  weeklyVolume: [
    { group: 'อก (Chest)', detail: '14 เซต (อกบน/เสยเคเบิล 9 • อกกลาง/Pec Deck 5)' },
    { group: 'ไหล่ครบ 3 มิติ (Delts)', detail: '16 เซต (ไหล่หน้า Press 6 • ไหล่ข้าง 7 • ไหล่หลัง Pec Deck 3)' },
    { group: 'หลังแขน (Triceps)', detail: '11 เซตตรง (Push A 5 • Push B 6)' },
    { group: 'หน้าแขน (Biceps/Brachialis)', detail: '12 เซตตรง (Pull A 6 • Pull B 6)' },
    { group: 'แขนท่อนล่าง (Forearms)', detail: '2 เซตตรง (+Hammer Curl 6 เซต)' },
    { group: 'หลัง V-Taper (Back)', detail: '15 เซต (Lats ปีก 9 • Upper Back ดึงไหล่ผาย 6)' },
    { group: 'ขา & น่อง (Legs)', detail: '15 เซต (Quads 6 • Hamstrings/Glutes 6 • น่อง 3)' },
    { group: 'หน้าท้อง (Core 6-Pack)', detail: '6 เซต (ท้องล่าง 3 วัน Pull A • ท้องบน 3 วัน Legs)' }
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
        activity: 'เดินเฉลี่ย 5,000 ก้าว/วัน + คาดิโอ Zone 2 รวม 70–80 นาที/สัปดาห์ (วันที่ 1 Push A • วันที่ 4 Push B • วันที่ 5 Pull B)'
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
      { name: 'Lifting Straps (สายรัดข้อมือ)', detail: 'แนะนำสำหรับท่าดึงหลังในวัน Pull (Lat Pulldown, Seated Cable Row) และ Smith Machine RDL ในวัน Legs' }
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
    'Incline Chest Press Machine (Plate/Pin-Loaded)',
    'Wide-Grip Lat Pulldown',
    'Shoulder Press Machine',
    'Preacher Curl Machine',
    'Leg Press Machine (วางเท้าต่ำ–กลาง)',
    'Smith Machine RDL'
  ]
};
