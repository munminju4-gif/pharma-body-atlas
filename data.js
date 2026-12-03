// 약물학 인체 작용 아틀라스 — 체계적 약물 분류 데이터베이스 (16개 계통 · 1카드 1기전 원칙)

window.PHARMA_ORGANS = [
  {
    id: 'brain',
    name: '뇌 & 중추신경계',
    enName: 'Brain & CNS',
    color: '#6366f1',
    softBg: '#eef2ff',
    summary: '수면·불안, 경련(뇌전증), 파킨슨병, 우울·조현병, 마취·중추진통, 시상하부·뇌하수체 호르몬',
    anchor: { x: 200, y: 62 },
    zoomOrigin: '50% 10%'
  },
  {
    id: 'eye',
    name: '눈 (안과)',
    enName: 'Eye / Ocular',
    color: '#0ea5e9',
    softBg: '#e0f2fe',
    summary: '녹내장 안압 저하(프로스타노이드·α2 효능·콜린 효능·CA 억제) 및 동공 확장(산동)',
    anchor: { x: 222, y: 80 },
    zoomOrigin: '54% 13%'
  },
  {
    id: 'thyroid',
    name: '갑상샘',
    enName: 'Thyroid Gland',
    color: '#a855f7',
    softBg: '#faf5ff',
    summary: '갑상샘 기능항진증(합성 억제·수술 전처리·방사성요오드) 및 저하증(호르몬 보충)',
    anchor: { x: 200, y: 124 },
    zoomOrigin: '50% 21%'
  },
  {
    id: 'lungs',
    name: '폐 & 기관지',
    enName: 'Lungs & Bronchi',
    color: '#06b6d4',
    softBg: '#ecfeff',
    summary: '천식·COPD(기관지 확장 & 기도 항염증), 진해(기침 억제), 폐결핵, 폐동맥 고혈압',
    anchor: { x: 242, y: 196 },
    zoomOrigin: '58% 33%'
  },
  {
    id: 'heart',
    name: '심장',
    enName: 'Heart',
    color: '#ef4444',
    softBg: '#fef2f2',
    summary: '협심증(관상동맥·전부하 조절), 심부전(수축력 강화), 심부정맥(Class 1~4 · 아데노신)',
    anchor: { x: 194, y: 206 },
    zoomOrigin: '48% 34%'
  },
  {
    id: 'vessels',
    name: '혈관 & 혈액',
    enName: 'Vessels & Blood',
    color: '#e11d48',
    softBg: '#fff1f2',
    summary: '항고혈압(RAAS·혈관확장), 항응고·혈전용해·항혈소판·지혈, 빈혈 및 조혈성장인자',
    anchor: { x: 120, y: 222 },
    zoomOrigin: '32% 38%'
  },
  {
    id: 'liver',
    name: '간 & 대사',
    enName: 'Liver & Metabolism',
    color: '#b45309',
    softBg: '#fffbeb',
    summary: '이상지질혈증(LDL·TG·HDL 조절), 간 포도당 생성 억제, 알코올 대사, 항간염 바이러스',
    anchor: { x: 168, y: 266 },
    zoomOrigin: '42% 45%'
  },
  {
    id: 'stomach',
    name: '위장관',
    enName: 'GI Tract',
    color: '#f59e0b',
    softBg: '#fefce8',
    summary: '위산 억제(제산·H2·PPI·점막보호), 운동 촉진, 변비(완하약), 설사·IBS, 항구토',
    anchor: { x: 222, y: 288 },
    zoomOrigin: '54% 49%'
  },
  {
    id: 'pancreas',
    name: '췌장 (혈당 조절)',
    enName: 'Pancreas',
    color: '#eab308',
    softBg: '#fefce8',
    summary: '인슐린 제제(초속효~지속형), 인슐린 분비촉진, 인크레틴(GLP-1·DPP-4), 당 흡수 억제',
    anchor: { x: 212, y: 312 },
    zoomOrigin: '53% 53%'
  },
  {
    id: 'adrenal',
    name: '부신',
    enName: 'Adrenal Gland',
    color: '#d97706',
    softBg: '#fff7ed',
    summary: '글루코코르티코이드, 미네랄코르티코이드, 쿠싱증후군 스테로이드 합성 억제약',
    anchor: { x: 164, y: 306 },
    zoomOrigin: '41% 52%'
  },
  {
    id: 'kidney',
    name: '신장 & 방광',
    enName: 'Kidney & Bladder',
    color: '#10b981',
    softBg: '#ecfdf5',
    summary: '이뇨약 7대 계열(CA·SGLT2·고리·티아지드·K보존·삼투성·ADH 길항) 및 과민성 방광',
    anchor: { x: 236, y: 334 },
    zoomOrigin: '59% 56%'
  },
  {
    id: 'reproductive',
    name: '생식기관 & 전립선',
    enName: 'Reproductive & Prostate',
    color: '#ec4899',
    softBg: '#fdf2f8',
    summary: '여성호르몬·SERMs·아로마타제 억제, 자궁 수축·산과약, 전립선비대증·항안드로겐',
    anchor: { x: 200, y: 398 },
    zoomOrigin: '50% 66%'
  },
  {
    id: 'bones',
    name: '뼈 & 관절',
    enName: 'Bones & Joints',
    color: '#64748b',
    softBg: '#f1f5f9',
    summary: '골다공증(골흡수 억제·골형성 촉진), 통풍(요산 강하·급성 발작), NSAIDs, 류마티스 DMARDs',
    anchor: { x: 244, y: 495 },
    zoomOrigin: '60% 80%'
  },
  {
    id: 'muscle',
    name: '골격근 & 말초신경',
    enName: 'Muscle & Peripheral Nerves',
    color: '#f97316',
    softBg: '#fff7ed',
    summary: '신경근차단약, 직접·중추 근이완약, 중증근무력증, 국소마취약, 자율신경 전달·해독',
    anchor: { x: 150, y: 482 },
    zoomOrigin: '38% 78%'
  },
  {
    id: 'systemic',
    name: '전신 감염 & 알레르기',
    enName: 'Infection & Allergy',
    color: '#14b8a6',
    softBg: '#f0fdfa',
    summary: '항균약(세포벽·30S/50S·핵산·엽산), 항진균약, 항바이러스약(헤르페스·독감·HIV), 알레르기',
    anchor: { x: 334, y: 150 },
    zoomOrigin: '75% 28%'
  },
  {
    id: 'immune',
    name: '항암 & 면역약리',
    enName: 'Oncology & Immunology',
    color: '#8b5cf6',
    softBg: '#f5f3ff',
    summary: '세포독성 항암제, 분자 표적항암제, 장기이식 면역억제제, 치료용 단일클론항체·인터페론',
    anchor: { x: 66, y: 150 },
    zoomOrigin: '22% 28%'
  }
];

window.PHARMA_DRUGS = [
  // ======================== 1. 뇌 & 중추신경계 ========================
  {
    id: 'benzodiazepines',
    name: 'Diazepam, Lorazepam, Midazolam, Alprazolam',
    korName: '벤조다이아제핀계',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['불안장애', '불면증', '경련 · 알코올 금단 발작', '정맥 진정(Midazolam)'],
    mechanism: 'GABA-A 수용체에 결합해 염소(Cl⁻) 통로 개방 빈도를 높여 중추신경계를 억제합니다.',
    warning: '졸림·의존성·태반 통과 주의. 과량투여 시 해독제는 Flumazenil 정맥투여.'
  },
  {
    id: 'flumazenil',
    name: 'Flumazenil',
    korName: '플루마제닐 (벤조다이아제핀 해독제)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['벤조다이아제핀 과량투여 해독'],
    mechanism: 'GABA-A 수용체의 벤조다이아제핀 결합 부위를 경쟁적으로 차단합니다.',
    warning: '바르비투르산계(Phenobarbital 등) 과량투여에는 효과가 없습니다.'
  },
  {
    id: 'barbiturates',
    name: 'Phenobarbital, Thiopental (~barbital)',
    korName: '바르비투르산계',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['전신마취 유도(Thiopental)', '난치성 경련(Phenobarbital)'],
    mechanism: 'GABA-A 수용체의 염소(Cl⁻) 통로 개방 시간을 연장해 강력한 중추 억제를 일으킵니다.',
    warning: '고용량에서 치명적 호흡억제 위험이 크며, Flumazenil로 해독되지 않습니다.'
  },
  {
    id: 'z-drugs',
    name: 'Zolpidem, Zaleplon, Eszopiclone',
    korName: '비벤조다이아제핀 수면약 (Z-drugs)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['단기 불면증'],
    mechanism: 'GABA-A 수용체의 특정 아형에 선택적으로 결합해 항불안·근이완보다 수면 유도에 집중합니다.',
    warning: '수면 중 이상행동 및 장기 복용 시 의존성 주의.'
  },
  {
    id: 'orexin-antagonists',
    name: 'Suvorexant, Almorexant',
    korName: '오렉신(Orexin) 수용체 길항약',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['불면증 (수면 개시 및 유지)'],
    mechanism: '시상하부에서 각성을 유지하는 Orexin A/B 수용체를 차단해 각성 신호를 끕니다.',
    warning: '참고: Orexin 신경세포 소실로 생기는 발작적 졸음 질환이 기면병(Narcolepsy)입니다.'
  },
  {
    id: 'melatonin-agonists',
    name: 'Ramelteon, Tasimelteon',
    korName: '멜라토닌 수용체 효능약',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['입면 장애 불면증', '일주기 리듬 수면장애'],
    mechanism: '시신경 교차위핵(SCN)의 MT1·MT2 멜라토닌 수용체를 활성화해 생체 시계를 조절합니다.',
    warning: 'CYP1A2 억제약인 Fluvoxamine 병용 시 Ramelteon 혈중농도가 50배 이상 급증합니다.'
  },
  {
    id: 'buspirone',
    name: 'Buspirone',
    korName: '부스피론 (5-HT1A 항불안약)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['범불안장애'],
    mechanism: '중추 5-HT1A 세로토닌 수용체 부분 효능약으로 작용해 진정·의존성 없이 불안을 완화합니다.',
    warning: '벤조다이아제핀과 달리 효과가 서서히 나타나며 급성 발작·경련에는 쓰지 않습니다.'
  },
  {
    id: 'alcohol-relapse',
    name: 'Naltrexone, Acamprosate',
    korName: '알코올 중독 재발 방지약',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['알코올 의존증 재발 방지'],
    mechanism: 'Naltrexone은 오피오이드 수용체 길항으로 음주 쾌감을 줄이고, Acamprosate는 NMDA 길항·GABA 조절로 갈망을 낮춥니다.',
    warning: '간 효소 ALDH를 억제해 불쾌감을 주는 Disulfiram과는 기전이 다릅니다.'
  },
  {
    id: 'seizure-sodium',
    name: 'Carbamazepine, Oxcarbazepine, Phenytoin, Lacosamide',
    korName: '소듐통로 차단 항경련약',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (뇌전증)',
    treats: ['국소(부분발현) 발작'],
    mechanism: '뇌 신경세포의 전압작동 소듐(Na⁺) 통로를 차단해 비정상적인 반복 흥분을 막습니다.',
    warning: 'Phenytoin·Carbamazepine은 간 효소 유도로 병용 약물 효과를 떨어뜨릴 수 있습니다.'
  },
  {
    id: 'seizure-broad',
    name: 'Valproate, Lamotrigine, Levetiracetam, Topiramate',
    korName: '광범위 항경련약',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (뇌전증)',
    treats: ['전신발현 발작', '양극성장애 · 조증(Valproate)', '레녹스-가스토 증후군'],
    mechanism: 'Na⁺/Ca²⁺ 통로 억제와 GABA 증강 등 다중 기전으로 국소·전신 발작을 폭넓게 조절합니다.',
    warning: 'Valproate는 간독성·기형 유발 위험으로 임신부 주의가 필요합니다.'
  },
  {
    id: 'seizure-absence',
    name: 'Ethosuximide, Trimethadione',
    korName: '전신소발작 치료약 (T형 Ca²⁺ 차단)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (뇌전증)',
    treats: ['전신소발작 (결신발작)'],
    mechanism: '시상(thalamus) 신경세포의 T-형 칼슘(Ca²⁺) 통로를 선택적으로 차단합니다.',
    warning: '결신발작에 특화되어 있으며 강직간대발작에는 효과가 없습니다.'
  },
  {
    id: 'seizure-special',
    name: 'Vigabatrin / Cannabidiol, Stiripentol / Gabapentin, Pregabalin',
    korName: '특수 뇌전증 증후군 치료약',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (뇌전증)',
    treats: ['영아연축(Vigabatrin)', '드라베증후군(Cannabidiol)', '국소발작·신경통(Gabapentin, Pregabalin)'],
    mechanism: 'Vigabatrin은 GABA 분해를 억제하고, Gabapentin·Pregabalin은 시냅스 전 칼슘통로(α2δ)에 결합합니다.',
    warning: '영아연축 → Vigabatrin, 드라베증후군 → Cannabidiol/Stiripentol로 기억하세요.'
  },
  {
    id: 'levodopa-carbidopa',
    name: 'Levodopa + Carbidopa (Sinemet)',
    korName: '레보도파 · 카르비도파 복합제',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['파킨슨병 (가장 강력한 1차 치료)'],
    mechanism: 'Carbidopa가 BBB를 통과하지 않고 말초 탈탄산효소를 억제해 Levodopa의 뇌 내 전달량을 높입니다.',
    warning: '장기 투여 시 약효 소진(wearing-off) 및 이상운동증이 나타날 수 있습니다.'
  },
  {
    id: 'parkinson-dopamine-agonists',
    name: 'Pramipexole, Ropinirole, Apomorphine',
    korName: '도파민 수용체 효능약',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['파킨슨병', '하지불안증후군'],
    mechanism: '뇌 선조체의 도파민(D2/D3) 수용체를 직접 자극해 도파민 부족을 보완합니다.',
    warning: '졸림 발작, 기립성 저혈압, 충동조절장애 주의.'
  },
  {
    id: 'parkinson-mao-comt',
    name: 'Selegiline, Rasagiline (MAO-B) / Entacapone, Tolcapone (COMT)',
    korName: '도파민 분해 억제약 (MAO-B · COMT)',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['파킨슨병 (Levodopa 효과 연장)'],
    mechanism: 'MAO-B 또는 COMT 효소를 억제해 도파민과 Levodopa의 대사·소실을 늦춥니다.',
    warning: 'Selegiline은 티라민(치즈·소시지) 과량 섭취 시 악성고혈압 주의! Tolcapone은 간부전 위험으로 간질환 금기.'
  },
  {
    id: 'rivastigmine',
    name: 'Rivastigmine',
    korName: '리바스티그민 (중추 AChE 억제)',
    organ: 'brain',
    quizGroup: 'cholinergic',
    category: '파킨슨병 · 치매',
    treats: ['알츠하이머 치매', '파킨슨병 치매'],
    mechanism: '뇌 내 아세틸콜린 분해효소(AChE)를 억제해 인지 기능과 관련된 콜린성 전달을 높입니다.',
    warning: '오심·구토·서맥 등 콜린성 부작용 모니터링.'
  },
  {
    id: 'antipsychotics-1st',
    name: 'Chlorpromazine, Haloperidol, Fluphenazine',
    korName: '1세대(정형) 항정신병약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병 · 항우울',
    treats: ['조현병 (양성 증상)', '급성 정신병적 흥분'],
    mechanism: '중추 도파민 D2 수용체를 강하게 차단해 환각·망상을 억제합니다.',
    warning: '추체외로 증상(파킨슨증·근긴장이상) 및 고프로락틴혈증 발생 빈도가 높습니다.'
  },
  {
    id: 'antipsychotics-2nd',
    name: 'Olanzapine, Clozapine, Risperidone, Quetiapine, Aripiprazole',
    korName: '2세대(비정형) 항정신병약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병 · 항우울',
    treats: ['조현병 (양성 · 음성 증상)', '양극성장애'],
    mechanism: '세로토닌 5-HT2A와 도파민 D2 수용체를 함께 조절해 추체외로 부작용을 줄였습니다.',
    warning: '체중 증가·고혈당 등 대사 부작용 주의 (Clozapine은 무과립구증 모니터링 필수).'
  },
  {
    id: 'lithium',
    name: 'Lithium',
    korName: '리튬 (기분안정제)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병 · 항우울',
    treats: ['양극성장애', '급성 조증'],
    mechanism: '뇌 내 세포 신호전달(이노시톨 경로 등)을 안정화해 조증과 기분 기복을 억제합니다.',
    warning: '치료역이 매우 좁아 혈중농도 모니터링 필수! 신장에서 ADH 길항(요붕증) 유발 가능.'
  },
  {
    id: 'ssri-snri',
    name: 'Fluoxetine, Sertraline, Escitalopram (SSRI) / Duloxetine, Venlafaxine (SNRI)',
    korName: 'SSRI & SNRI 항우울약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병 · 항우울',
    treats: ['우울장애 (1차 치료)', '불안장애 · 강박장애'],
    mechanism: '시냅스 틈새에서 세로토닌(SSRI) 또는 세로토닌+노르에피네프린(SNRI)의 재흡수를 차단합니다.',
    warning: '성기능장애·위장장애 주의 (Fluoxetine은 체중 감소 경향). MAOI 병용 시 세로토닌 증후군 금기.'
  },
  {
    id: 'tca-atypical-antidepressant',
    name: 'Clomipramine, Amitriptyline (TCA) / Bupropion / Trazodone / Esketamine',
    korName: 'TCA · 비정형 · NMDA 항우울약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병 · 항우울',
    treats: ['우울증', '치료저항성 우울증(Esketamine)', '금연 보조(Bupropion)'],
    mechanism: 'TCA는 NE/5-HT 재흡수 억제, Trazodone·Nefazodone은 5-HT2 차단, Esketamine은 NMDA 수용체 차단으로 작용합니다.',
    warning: 'TCA는 항콜린 부작용(구갈·변비) 및 과량 시 심장독성 주의.'
  },
  {
    id: 'opioids-strong',
    name: 'Morphine, Methadone, Fentanyl',
    korName: '강한 오피오이드 진통약',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['중증 급성 · 암성 통증', '헤로인 중독 유지(Methadone)'],
    mechanism: '중추신경계 μ(뮤) 오피오이드 수용체를 강하게 활성화해 통증 신호 전달과 지각을 차단합니다.',
    warning: '호흡억제·변비·의존성 주의! 급성 과량투여 시 Naloxone으로 즉시 해독.'
  },
  {
    id: 'naloxone',
    name: 'Naloxone',
    korName: '날록손 (오피오이드 해독제)',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['급성 오피오이드 과량투여', '마약진통제 호흡억제 회복'],
    mechanism: '오피오이드 수용체에 경쟁적으로 결합해 마약성 진통제의 호흡억제를 수 분 내 역전시킵니다.',
    warning: '작용시간이 짧아 장시간 오피오이드 중독 시 반복 투여가 필요할 수 있습니다.'
  },
  {
    id: 'tramadol',
    name: 'Tramadol, Tapentadol',
    korName: '중추 합성 진통약 (트라마돌)',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['중등도 통증'],
    mechanism: 'μ-오피오이드 수용체에 약하게 결합하면서 세로토닌·노르에피네프린 재흡수를 함께 억제합니다.',
    warning: '강한 오피오이드보다 호흡억제와 중독 위험은 낮지만 경련 역치 저하·어지럼증 주의.'
  },
  {
    id: 'general-anesthetics',
    name: 'Sevoflurane, Desflurane, N₂O (흡입) / Propofol, Ketamine, Etomidate (정맥)',
    korName: '전신마취약 (흡입 · 정맥)',
    organ: 'brain',
    quizGroup: 'anesthetic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['수술 전신마취 유도 및 유지'],
    mechanism: '주로 GABA-A 억제 신호를 증강하거나(Propofol·흡입제), NMDA 흥분 수용체를 차단(Ketamine)해 의식과 통증을 소실시킵니다.',
    warning: '흡입마취약(Halothane 등)은 드물게 악성고열증 유발 → 응급 치료제는 Dantrolene.'
  },
  {
    id: 'triptans',
    name: 'Sumatriptan (~triptan)',
    korName: '트립탄계 (5-HT1B/1D 효능약)',
    organ: 'brain',
    quizGroup: 'autacoid',
    category: '마취 · 중추진통 · 편두통',
    treats: ['급성 편두통 발작'],
    mechanism: '뇌혈관의 5-HT1B/1D 수용체를 자극해 확장된 뇌혈관을 수축시키고 염증성 신경펩티드 유리를 억제합니다.',
    warning: '관상동맥 질환·조절되지 않는 고혈압 환자에서는 혈관 수축 위험으로 금기.'
  },
  {
    id: 'cns-stimulants',
    name: 'Amphetamine, Methylphenidate, Modafinil, Atomoxetine',
    korName: '중추 각성제 (간접 교감신경흥분약)',
    organ: 'brain',
    quizGroup: 'adrenergic',
    category: '자율신경 중추조절',
    treats: ['ADHD', '기면병'],
    mechanism: '도파민·노르에피네프린의 유리를 촉진하거나 재흡수를 차단해 집중력과 각성을 높입니다.',
    warning: '불면·식욕저하·혈압 상승 및 의존성 주의.'
  },
  {
    id: 'central-alpha2',
    name: 'Clonidine, Methyldopa, Dexmedetomidine',
    korName: '중추 α2 수용체 효능약',
    organ: 'brain',
    quizGroup: 'antihypertensive',
    category: '자율신경 중추조절',
    treats: ['고혈압', '임신성 고혈압(Methyldopa)', '중환자 진정(Dexmedetomidine)'],
    mechanism: '뇌간 시냅스 전 α2 수용체를 자극해 말초로 가는 교감신경 유출을 줄입니다.',
    warning: 'Clonidine 갑작스러운 중단 시 반동성 고혈압 주의.'
  },
  {
    id: 'pituitary-gh',
    name: 'Mecasermin (IGF-1) / Octreotide, Pegvisomant (GH 길항)',
    korName: '성장호르몬(GH) 조절약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 호르몬',
    treats: ['성장호르몬 결핍(Mecasermin)', '말단비대증(Octreotide, Pegvisomant)'],
    mechanism: 'Mecasermin은 IGF-1 효능, Octreotide는 소마토스타틴 유도체(GH·인슐린 분비억제), Pegvisomant는 GH 수용체 길항약입니다.',
    warning: 'Mecasermin: 저혈당(투여 전 고탄수 식사). Octreotide: 담석·지방변증·B12 결핍. Pegvisomant: GH 농도 상승·샘종 주의.'
  },
  {
    id: 'pituitary-prolactin-gnrh',
    name: 'Bromocriptine, Cabergoline / Leuprolide (~relin), Ganirelix (~relix)',
    korName: '프로락틴 억제 & GnRH 조절약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 호르몬',
    treats: ['고프로락틴혈증(Bromocriptine, Cabergoline)', '호르몬 의존성 암·조발사춘기(~relin, ~relix)'],
    mechanism: '도파민 D2 효능약은 뇌하수체 전엽 프로락틴 분비를 억제합니다. ~relin은 GnRH 유도체, ~relix는 GnRH 수용체 길항약입니다.',
    warning: '고프로락틴혈증(무월경·유즙과다·불임)의 1차 치료는 도파민 효능약입니다.'
  },
  {
    id: 'posterior-pituitary',
    name: 'Desmopressin (V2 효능) / 옥시토신 (길항: Atosiban)',
    korName: '뇌하수체 후엽 호르몬 약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 호르몬',
    treats: ['중추성 요붕증·야뇨증·A형 혈우병(Desmopressin)', '분만 촉진·산후출혈(옥시토신)'],
    mechanism: 'Desmopressin은 바소프레신 V2 수용체를 활성화해 수분 재흡수와 응고인자 방출을 돕고, 옥시토신은 자궁 평활근을 수축시킵니다.',
    warning: 'Desmopressin 과량 시 수분 중독(저나트륨혈증·경련) 주의.'
  },
  {
    id: 'neurotoxins',
    name: 'TTX(복어독), Apamin(꿀벌독), α-Bungarotoxin(바다뱀독), Picrotoxin, Strychnine',
    korName: '이온통로 · 수용체 천연 신경독소',
    organ: 'brain',
    quizGroup: 'toxin',
    category: '신경약리 기초 (천연독소)',
    treats: ['이온통로 · 수용체 약리학 표준 독소'],
    mechanism: 'Na⁺통로(TTX·BTX), K⁺통로(Apamin·전갈독), Ca²⁺통로(Conotoxin), nAChR(α-Bungarotoxin), GABA-A(Picrotoxin), Glycine(Strychnine)을 특이적으로 차단합니다.',
    warning: '시험 단골: 각 독소와 표적 이온통로·수용체 1:1 매칭!'
  },

  // ======================== 2. 눈 (안과) ========================
  {
    id: 'latanoprost',
    name: 'Latanoprost, Bimatoprost, Travoprost',
    korName: '프로스타노이드 점안약 (PGF2α)',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 치료약',
    treats: ['개방각 녹내장 (1차 점안 치료)', '속눈썹 감소증(Bimatoprost)'],
    mechanism: '포도막공막 경로를 통한 방수 배출을 촉진해 안압을 효과적으로 낮춥니다.',
    warning: '홍채 색소 침착 및 속눈썹 길어짐 부작용 가능.'
  },
  {
    id: 'brimonidine',
    name: 'Brimonidine, Apraclonidine',
    korName: '안과용 α2 수용체 효능약',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 치료약',
    treats: ['녹내장 안압 저하'],
    mechanism: '눈에 국소 점안 시 α2 수용체를 활성화해 방수 생성을 억제하고 배출을 돕습니다.',
    warning: '안과 국소 점안용 α2 효능약입니다.'
  },
  {
    id: 'pilocarpine',
    name: 'Pilocarpine',
    korName: '필로카르핀 (콜린 효능약)',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 · 분비 촉진',
    treats: ['녹내장 (방수 배출 촉진)', '쇼그렌증후군 구강건조증'],
    mechanism: '무스카린 수용체를 직접 자극해 동공을 축소(축동)시켜 방수 유출을 열고 침샘 분비를 촉진합니다.',
    warning: '야간 시력 저하·조절 경련 및 땀·침 분비 증가 가능.'
  },
  {
    id: 'tropicamide',
    name: 'Tropicamide',
    korName: '트로피카마이드 (산동제)',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '안저 검사 (항무스카린)',
    treats: ['안저 검사용 동공 확장 (산동)'],
    mechanism: '3급 아민 합성 항무스카린약으로 홍채 괄약근을 이완시켜 동공을 확장합니다.',
    warning: '폐쇄각 녹내장 환자에서는 급성 안압 상승 위험으로 금기.'
  },

  // ======================== 3. 갑상샘 ========================
  {
    id: 'methimazole',
    name: 'Methimazole, Carbimazole',
    korName: '메티마졸 (항갑상샘 1차약)',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 항진증 치료약',
    treats: ['갑상샘 기능항진증', '그레이브스병'],
    mechanism: '갑상샘에서 요오드의 유기화 과정을 억제해 갑상샘 호르몬 합성을 차단합니다.',
    warning: '드물지만 치명적인 무과립구증(인후통·발열 시 즉시 중단) 및 담즙정체 황달 주의! 1일 1회 복용으로 순응도가 높습니다.'
  },
  {
    id: 'ptu',
    name: 'Propylthiouracil (PTU)',
    korName: '프로필티오우라실 (PTU)',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 항진증 치료약',
    treats: ['임신 초기 갑상샘 항진증', '갑상샘 위기 급성 치료'],
    mechanism: '① 요오드 유기화를 억제하고 ② 말초에서 T4가 활성형 T3로 전환되는 것을 차단해 호르몬 활성을 빠르게 낮춥니다.',
    warning: '임신 초기(1삼분기) 항갑상샘 치료가 필요할 때는 Methimazole보다 PTU를 우선 사용합니다. 간독성 모니터링 필수.'
  },
  {
    id: 'iodide-radioiodine',
    name: 'Lugol soln, Potassium iodide / 방사성 요오드 (¹³¹I)',
    korName: '요오드화물 & 방사성 요오드',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 항진증 (수술전처리 · 근치)',
    treats: ['갑상샘 절제 수술 전처리(Lugol/KI)', '갑상샘 항진증 근치(¹³¹I)'],
    mechanism: '고농도 요오드화물은 호르몬 분비와 갑상샘 혈관 분포를 줄이고, 방사성 요오드(¹³¹I)는 방사선으로 갑상샘 실질조직을 파괴합니다.',
    warning: '방사성 요오드(¹³¹I)는 임신·수유기 절대 금기! 갑상샘 위기 빈맥 조절에는 Propranolol 병용.'
  },
  {
    id: 'levothyroxine',
    name: 'Levothyroxine (T4), Liothyronine (T3)',
    korName: '갑상샘 호르몬 보충약',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 저하증 치료약',
    treats: ['갑상샘 기능저하증', '하시모토 갑상샘염'],
    mechanism: '세포 핵수용체를 활성화해 대사 유전자 발현과 단백질 합성을 정상화합니다.',
    warning: '심장질환 환자 주의! 과량 투여 시 빈맥·불면·불안·체중감소 등 항진증 증상 발생.'
  },

  // ======================== 4. 폐 & 기관지 ========================
  {
    id: 'saba-asthma',
    name: 'Albuterol, Terbutaline',
    korName: '속효성 β2 효능약 (SABA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD (기관지 확장)',
    treats: ['급성 천식 발작 (1차 응급 완화)', 'COPD 급성 악화'],
    mechanism: '기관지 평활근 β2 수용체를 선택적으로 자극해 cAMP를 높여 수 분 내 기도를 확장합니다.',
    warning: 'Terbutaline은 작용시간이 길어 반복 피하주사 시 축적효과 주의. 빈맥·손떨림 가능.'
  },
  {
    id: 'laba-asthma',
    name: 'Salmeterol, Formoterol, Vilanterol',
    korName: '지속성 β2 효능약 (LABA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD (기관지 확장)',
    treats: ['천식 야간·지속 증상 예방', 'COPD 유지 치료'],
    mechanism: '작용 발현은 느리지만 12시간 이상 기관지 확장을 유지하며 흡입 스테로이드(ICS) 효과를 강화합니다.',
    warning: '천식에서는 단독 사용을 피하고 반드시 흡입 스테로이드(ICS)와 병용합니다.'
  },
  {
    id: 'lama-asthma',
    name: 'Ipratropium, Tiotropium, Aclidinium, Umeclidinium',
    korName: '항무스카린 흡입약 (SAMA · LAMA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD (기관지 확장)',
    treats: ['COPD 1차 유지 치료', '중증 천식 보조'],
    mechanism: '4급 아민 무스카린 차단약으로 부교감신경에 의한 기관지 수축과 점액 분비를 차단합니다.',
    warning: '4급 아민 구조로 전신·중추 흡수가 적어 구강건조 외 부작용이 적습니다.'
  },
  {
    id: 'theophylline-roflumilast',
    name: 'Theophylline, Roflumilast',
    korName: '메틸잔틴 & PDE-4 억제약',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD (기관지 확장)',
    treats: ['만성 천식 · 중증 COPD 보조 치료'],
    mechanism: 'PDE 효소를 억제해 기관지 세포 내 cAMP 분해를 막아 기도 이완과 항염증 효과를 냅니다.',
    warning: 'Theophylline은 치료역이 좁아 혈중농도 상승 시 부정맥·경련 독성 주의.'
  },
  {
    id: 'asthma-ics',
    name: 'Fluticasone, Budesonide, Beclometasone (ICS)',
    korName: '흡입 코르티코스테로이드 (ICS)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 항염증 치료',
    treats: ['지속성 천식 1차 유지 치료'],
    mechanism: '기도 점막에서 염증 유전자 발현을 억제해 기도 과민성과 염증을 근본적으로 줄입니다.',
    warning: '입인두 칸디다증·목쉼(발성장애) 예방을 위해 흡입 후 반드시 물로 입안을 헹궈야 합니다.'
  },
  {
    id: 'asthma-leukotriene',
    name: 'Montelukast, Zafirlukast (LTD4 차단) / Zileuton (5-LOX 억제)',
    korName: '류코트리엔 경로 억제약',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 항염증 치료',
    treats: ['경증 천식 경구 유지', '아스피린 유발 천식 · 알레르기 비염'],
    mechanism: 'Zileuton은 5-lipoxygenase를 억제하고, Montelukast는 LTD4 수용체를 차단해 기도 수축·부종을 막습니다.',
    warning: '경구 복용이 간편하지만 급성 천식 발작 응급약으로는 쓰지 않습니다.'
  },
  {
    id: 'asthma-biologics',
    name: 'Omalizumab (항-IgE) / Mepolizumab (IL-5) / Dupilumab (IL-4α)',
    korName: '중증 천식 표적 단일클론항체',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 항염증 치료',
    treats: ['난치성 중증 알레르기성 · 호산구성 천식'],
    mechanism: 'Omalizumab은 IgE, Mepolizumab·Benralizumab은 IL-5 경로, Dupilumab은 IL-4α 수용체를 정밀 차단합니다.',
    warning: '비만세포 안정제 Cromolyn과 함께 천식 악화 빈도를 줄이는 예방 약물입니다.'
  },
  {
    id: 'antitussives',
    name: 'Dextromethorphan, Codeine',
    korName: '진해약 (기침 억제)',
    organ: 'lungs',
    quizGroup: 'opioid-analgesic',
    category: '진해 · 호흡기 증상',
    treats: ['마른 기침 억제'],
    mechanism: '연수의 기침 중추를 억제합니다. Dextromethorphan은 마약성 진통·의존성 없이 기침만 선택적으로 줄입니다.',
    warning: '가래가 많은 습성 기침에서는 객담 배출을 방해할 수 있어 주의.'
  },
  {
    id: 'tb-first-line',
    name: 'Isoniazid, Rifampin, Pyrazinamide, Ethambutol (RIPE)',
    korName: '제1차 항결핵제 (RIPE 4제)',
    organ: 'lungs',
    quizGroup: 'tb-antifungal-antiviral',
    category: '결핵 치료약',
    treats: ['활동성 폐결핵 표준 병용요법'],
    mechanism: 'Isoniazid(mycolic acid 억제), Rifampin(RNA 중합효소 억제), Ethambutol(arabinoglycan 차단)으로 결핵균을 사멸합니다.',
    warning: 'Isoniazid: 말초신경염(Pyridoxine 비타민 B6 병용!). Rifampin: 적색요·간효소 유도. Pyrazinamide: 간독성·고요산혈증. Ethambutol: 시신경염!'
  },
  {
    id: 'pgi2-pah',
    name: 'Epoprostenol (PGI₂), Iloprost, Treprostinil, Selexipag',
    korName: '프로스타사이클린 제제 (폐고혈압)',
    organ: 'lungs',
    quizGroup: 'autacoid',
    category: '폐혈관 질환',
    treats: ['폐동맥 고혈압'],
    mechanism: '폐혈관 평활근을 강력하게 확장하고 혈소판 응집을 억제해 폐동맥 압력을 낮춥니다.',
    warning: '홍조, 두통, 저혈압, 설사 부작용 주의.'
  },

  // ======================== 5. 심장 ========================
  {
    id: 'nitrates-angina',
    name: 'Nitroglycerin, Isosorbide dinitrate, Isosorbide mononitrate',
    korName: '질산염 제제 (협심증 1차 완화)',
    organ: 'heart',
    quizGroup: 'angina',
    category: '협심증 치료약',
    treats: ['급성 협심증 발작 완화', '협심증 예방'],
    mechanism: '혈관 평활근에서 산화질소(NO)를 유리해 정맥을 확장(전부하↓)시켜 심장 산소 요구량을 즉각 낮춥니다.',
    warning: 'PDE-5 억제제(발기부전약) 병용 시 치명적 저혈압 금기! 연속 투여 시 내성 방지를 위해 휴약기 필요.'
  },
  {
    id: 'ranolazine-ivabradine',
    name: 'Ranolazine, Ivabradine',
    korName: '협심증 · 심박수 조절 신약',
    organ: 'heart',
    quizGroup: 'angina',
    category: '협심증 치료약',
    treats: ['만성 안정형 협심증', '심부전 심박수 조절(Ivabradine)'],
    mechanism: 'Ranolazine은 후기 Na⁺ 유입을 줄여 심근 산소 효율을 높이고, Ivabradine은 동방결절(If 통로) 심박수만 선택적으로 낮춥니다.',
    warning: '혈압을 크게 떨어뜨리지 않아 저혈압 환자에서도 활용 가능합니다.'
  },
  {
    id: 'beta-blockers',
    name: 'Metoprolol, Atenolol, Esmolol, Nebivolol (β1) / Propranolol (비선택)',
    korName: '베타 수용체 차단약 (~olol · Class 2)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '협심증 · 부정맥 · 고혈압',
    treats: ['협심증', '심부정맥 (Class 2)', '고혈압', '갑상샘 위기 빈맥(Propranolol)'],
    mechanism: '심장 β1 수용체를 차단해 심박수·수축력·방실전도를 낮추고 심근 산소 소비를 줄입니다.',
    warning: '비선택적 차단약(Propranolol)은 천식·COPD 환자에서 기관지 수축 위험! 서맥·갑작스러운 중단 주의.'
  },
  {
    id: 'digoxin-ouabain',
    name: 'Digoxin, Ouabain',
    korName: '강심배당체 (디곡신)',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약',
    treats: ['만성 심부전 (수축력 강화)', '심방세동 심박수 조절'],
    mechanism: '심근 세포막의 Na⁺/K⁺-ATPase를 억제해 세포 내 칼슘을 높여 심장 수축력을 강화합니다.',
    warning: '치료역이 좁아 저칼륨혈증이나 Verapamil 병용 시 부정맥 독성 위험 급증!'
  },
  {
    id: 'dobutamine-milrinone',
    name: 'Dobutamine (β1 효능) / Milrinone, Amrinone (PDE-3 억제)',
    korName: '급성 심부전 강심제 (정맥용)',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약',
    treats: ['급성 비대상성 심부전', '심인성 쇼크'],
    mechanism: '심근 세포 내 cAMP를 높여(β1 자극 또는 PDE-3 분해 억제) 심장 수축력을 즉각 끌어올립니다.',
    warning: '단기 응급 정맥투여용이며 부정맥 유발 가능성을 모니터링해야 합니다.'
  },
  {
    id: 'sacubitril-arni',
    name: 'Sacubitril + Valsartan (ARNI)',
    korName: '사쿠비트릴 복합제 (심부전 표준)',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약',
    treats: ['만성 수축기 심부전 (사망률 감소)'],
    mechanism: '네프릴리신(Neprilysin)을 억제해 유익한 나트륨이뇨펩티드(BNP) 분해를 막고 ARB로 혈관 수축을 차단합니다.',
    warning: 'ACE 억제약(~pril)과 동시 복용 시 치명적 혈관부종 위험으로 절대 병용 금기!'
  },
  {
    id: 'antiarrhythmic-class1',
    name: '1A (Procainamide, Quinidine) / 1B (Lidocaine, Mexiletine) / 1C (Flecainide)',
    korName: '심부정맥 Class 1 (소듐통로 차단)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['심실 · 심방 부정맥', '급성 심실빈맥(Lidocaine IV)'],
    mechanism: '심근의 전압작동 소듐(Na⁺) 통로를 차단해 비정상적 흥분 전도 속도를 늦춥니다.',
    warning: 'Lidocaine(1B)은 심장독성이 비교적 낮으며 정맥주사로 사용합니다. 구조적 심질환에서 1C(Flecainide) 주의.'
  },
  {
    id: 'antiarrhythmic-class3',
    name: 'Amiodarone, Sotalol, Dronedarone, Ibutilide',
    korName: '심부정맥 Class 3 (포타슘통로 차단)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['중증 심방세동 · 심실부정맥'],
    mechanism: '심근 포타슘(K⁺) 통로를 차단해 재분극과 활동전위 불응기를 연장합니다. Sotalol은 Class 2+3 복합 작용.',
    warning: 'Amiodarone은 요오드 함량이 높아 갑상샘 항진·저하 둘 다 유발하며, Warfarin 출혈 위험을 크게 높입니다!'
  },
  {
    id: 'antiarrhythmic-class4',
    name: 'Verapamil, Diltiazem (Class 4) / Adenosine',
    korName: '비-DHP 칼슘통로차단약 & 아데노신',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['상심실성 빈맥(SVT)', '심박수 조절 · 협심증 · 고혈압'],
    mechanism: '심장 방실결절(AV node)의 칼슘 유입을 막거나(Verapamil·Diltiazem) 초단시간 전도를 차단(Adenosine)해 빈맥을 멈춥니다.',
    warning: 'Verapamil은 Digoxin 혈중농도를 높이며, 베타차단약과 병용 시 심한 서맥·방실차단 주의.'
  },

  // ======================== 6. 혈관 & 혈액 ========================
  {
    id: 'ace-inhibitors',
    name: 'Enalapril, Captopril, Lisinopril, Ramipril (~pril)',
    korName: 'ACE 억제약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압 · 혈관확장',
    treats: ['고혈압 (1차약)', '심부전', '당뇨병성 신증 보호'],
    mechanism: '안지오텐신 전환효소(ACE)를 억제해 혈관 수축물질(Ang II) 생성과 브라디키닌 분해를 막습니다.',
    warning: '브라디키닌 축적으로 천명 동반 마른기침·혈관부종 유발! 임신부 금기·고칼륨혈증 주의.'
  },
  {
    id: 'arbs',
    name: 'Losartan, Valsartan, Irbesartan (~sartan)',
    korName: '안지오텐신 수용체 차단약 (ARB)',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압 · 혈관확장',
    treats: ['고혈압 (ACEi 마른기침 대체)', '심부전', '당뇨병성 신증'],
    mechanism: '혈관의 안지오텐신 II(AT1) 수용체를 직접 차단해 혈관을 이완시킵니다.',
    warning: '브라디키닌에 영향이 없어 마른기침이 거의 없습니다. 단, 임신부 금기·고칼륨혈증은 ACEi와 동일.'
  },
  {
    id: 'renin-inhibitor',
    name: 'Aliskiren',
    korName: '레닌(Renin) 직접 억제약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압 · 혈관확장',
    treats: ['본태성 고혈압'],
    mechanism: 'RAAS 경로의 가장 첫 단계인 Renin 효소를 직접 차단해 안지오텐신 생성을 막습니다.',
    warning: 'ACEi/ARB와 병용 금지(고칼륨혈증·신손상 위험). 임신부 금기.'
  },
  {
    id: 'dhp-ccb',
    name: 'Amlodipine, Nifedipine, Nicardipine, Felodipine (~dipine)',
    korName: 'DHP계 칼슘통로차단약 (혈관 선택)',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압 · 혈관확장',
    treats: ['고혈압 (1차약)', '변이형 · 안정형 협심증'],
    mechanism: '심장보다 말초 동맥 평활근의 칼슘통로를 선택적으로 차단해 혈관 저항을 낮춥니다.',
    warning: '발목 부종, 안면 홍조, 반사성 빈맥 주의.'
  },
  {
    id: 'direct-vasodilators',
    name: 'Hydralazine, Minoxidil (경구) / Sodium Nitroprusside, Fenoldopam (주사)',
    korName: '직접 혈관확장약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압 · 혈관확장',
    treats: ['난치성 고혈압', '고혈압 응급(Nitroprusside)', '탈모(Minoxidil 국소)'],
    mechanism: '동맥 평활근을 직접 이완시킵니다(Nitroprusside는 동·정맥 동시 확장). Minoxidil 국소 외용제는 모발 성장을 자극합니다.',
    warning: 'Nitroprusside·Diazoxide·Fenoldopam은 반드시 주사제로만 사용! 반사성 빈맥·체액저류 주의.'
  },
  {
    id: 'nonselective-alpha-blockers',
    name: 'Phenoxybenzamine (비가역), Phentolamine (가역)',
    korName: '비선택적 α 수용체 차단약',
    organ: 'vessels',
    quizGroup: 'adrenergic',
    category: '항고혈압 · 혈관확장',
    treats: ['갈색세포종(Pheochromocytoma) 고혈압'],
    mechanism: '혈관의 α1·α2 수용체를 차단해 과도한 카테콜아민에 의한 혈관 수축을 막습니다.',
    warning: '기립성 저혈압과 반사성 빈맥 주의.'
  },
  {
    id: 'heparin',
    name: 'Heparin, Enoxaparin (LMWH), Fondaparinux',
    korName: '헤파린 (간접 트롬빈 억제약)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 항혈소판',
    treats: ['급성 심부정맥혈전증 · 폐색전증', '응급 항응고'],
    mechanism: '안티트롬빈 3(AT-III) 활성을 극대화해 트롬빈과 응고인자 Xa를 간접적으로 불활성화합니다.',
    warning: '헤파린 유도 혈소판감소증(HIT) 주의! 출혈 시 해독제는 Protamine sulfate.'
  },
  {
    id: 'warfarin',
    name: 'Warfarin',
    korName: '와파린 (비타민 K 길항 항응고약)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 항혈소판',
    treats: ['기계 심장판막 혈전 예방', '장기 경구 항응고'],
    mechanism: '비타민 K epoxide reductase를 억제해 간에서 비타민 K 의존성 응고인자(II, VII, IX, X) 합성을 막습니다.',
    warning: 'Amiodarone 병용 시 출혈 위험 급증! 해독제는 비타민 K1(Phytonadione). 임신부 금기.'
  },
  {
    id: 'doac',
    name: 'Dabigatran (직접 트롬빈) / Rivaroxaban, Apixaban, Edoxaban (직접 Xa)',
    korName: '경구 직접 항응고약 (DOAC)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 항혈소판',
    treats: ['비판막성 심방세동 뇌졸중 예방', '정맥혈전색전증'],
    mechanism: 'AT-III를 거치지 않고 트롬빈 또는 응고인자 Xa를 직접 차단하는 경구 항응고제입니다.',
    warning: '와파린보다 약물·음식 상호작용이 적고 정기 INR 검사가 불필요하지만 신기능 확인 필요.'
  },
  {
    id: 'fibrinolytics',
    name: 'Alteplase (tPA), Tenecteplase, Streptokinase, Urokinase',
    korName: '섬유소 용해약 (혈전용해제)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 항혈소판',
    treats: ['초급성 뇌경색', '급성 심근경색 · 대량 폐색전증'],
    mechanism: '플라스미노겐을 플라스민으로 활성화해 이미 혈관을 막고 있는 피브린(Fibrin) 혈전을 녹입니다.',
    warning: '뇌출혈 등 중증 출혈 위험이 높아 발병 시간(골든타임)과 금기 확인 필수! (반대 작용 지혈약: Tranexamic acid)'
  },
  {
    id: 'antiplatelets-cox-p2y12',
    name: 'Aspirin (COX) / Clopidogrel, Prasugrel, Ticagrelor (P2Y12)',
    korName: '경구 항혈소판약',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 항혈소판',
    treats: ['심근경색 · 허혈성 뇌졸중 예방', '관상동맥 스텐트 혈전 방지'],
    mechanism: 'Aspirin은 COX를 비가역 아세틸화해 TXA2를 억제하고, Clopidogrel 계열은 혈소판 ADP P2Y12 수용체를 차단합니다.',
    warning: '위장관 출혈 주의. 관상동맥 스텐트 후 이중항혈소판요법(DAPT)으로 병용합니다.'
  },
  {
    id: 'antiplatelets-gpiibiiia',
    name: 'Abciximab, Eptifibatide, Tirofiban',
    korName: '혈소판 GP IIb/IIIa 수용체 차단약',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 항혈소판',
    treats: ['급성 관상동맥증후군 · 관상동맥 중재시술(PCI)'],
    mechanism: '혈소판 응집의 최종 공통 경로인 GP IIb/IIIa 수용체와 피브리노겐 결합을 차단합니다.',
    warning: '강력한 정맥용 항혈소판제로 출혈 및 혈소판감소증 모니터링 필요.'
  },
  {
    id: 'anemia-growth-factors',
    name: '철분 · 비타민 B12 · 엽산 / Epoetin (EPO) / Filgrastim (G-CSF) / Eltrombopag',
    korName: '빈혈 치료약 & 조혈성장인자',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '빈혈 · 조혈',
    treats: ['철결핍·거대적혈모구 빈혈', '만성신부전 빈혈(EPO)', '호중구감소증(G-CSF)', '혈소판감소증(Eltrombopag)'],
    mechanism: '부족한 조혈 원료를 보충하거나 골수의 적혈구(EPO)·백혈구(G-CSF)·혈소판(TPO 수용체) 생성을 촉진합니다.',
    warning: 'EPO 과도한 헤모글로빈 상승 시 고혈압·혈전 위험 주의.'
  },

  // ======================== 7. 간 & 대사 ========================
  {
    id: 'statins',
    name: 'Atorvastatin, Rosuvastatin, Simvastatin, Pitavastatin (~statin)',
    korName: '스타틴계 (HMG-CoA 억제 · LDL↓)',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증 (1차 치료)', '심혈관질환 예방'],
    mechanism: '간의 HMG-CoA reductase를 억제해 콜레스테롤 합성을 줄이고, 간 표면 LDL 수용체를 늘려 혈중 LDL을 제거합니다.',
    warning: '근육통·횡문근융해증 및 간효소(AST/ALT) 상승 모니터링.'
  },
  {
    id: 'ezetimibe-resins',
    name: 'Ezetimibe (NPC1L1 차단) / Cholestyramine (담즙산 수지)',
    korName: '콜레스테롤 · 담즙산 흡수 억제약',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증 (스타틴 병용 · 대체)'],
    mechanism: 'Ezetimibe는 소장 NPC1L1 수송체를 막아 콜레스테롤 흡수를 억제하고, Cholestyramine은 담즙산 재흡수를 방해해 간의 콜레스테롤 소모를 늘립니다.',
    warning: '스타틴과 병용 시 부작용 부담이 적으면서 LDL 강하 효과가 뛰어납니다.'
  },
  {
    id: 'fibrates-niacin',
    name: 'Fenofibrate, Gemfibrozil (TG↓) / Niacin (HDL↑)',
    korName: '피브레이트계 & 니아신',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고중성지방(TG)혈증 · 췌장염 예방(Fibrate)', '저HDL 혈증(Niacin)'],
    mechanism: 'Fibrate계는 PPAR-α를 활성화해 VLDL·중성지방(TG)을 강하게 낮추고 HDL을 높입니다.',
    warning: 'Gemfibrozil + 스타틴 병용 시 근육병증 위험 증가. Niacin은 피부 홍조 부작용 주의.'
  },
  {
    id: 'pcsk9-inhibitors',
    name: 'Evolocumab, Alirocumab (항체) / Inclisiran (siRNA)',
    korName: 'PCSK9 억제약 (차세대 LDL 강하)',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['가족성 고콜레스테롤혈증', '초고위험군 LDL 강하'],
    mechanism: '간 LDL 수용체를 분해하는 PCSK9 단백질을 차단(또는 합성 억제)해 혈중 LDL을 50~60% 추가 감소시킵니다.',
    warning: '피하주사 제제로 스타틴 불내성 또는 목표 LDL 미달성 환자에 사용합니다.'
  },
  {
    id: 'metformin',
    name: 'Metformin',
    korName: '메트포르민 (간 포도당 생성 억제)',
    organ: 'liver',
    quizGroup: 'diabetes',
    category: '당뇨 대사 조절',
    treats: ['제2형 당뇨병 (1차 선택약)'],
    mechanism: '간의 AMPK를 활성화해 간에서의 포도당 신생(생성)을 억제하고 말초 인슐린 감수성을 개선합니다.',
    warning: '단독 사용 시 저혈당과 체중 증가가 거의 없음. 중증 신부전에서는 유산산증 위험으로 금기.'
  },
  {
    id: 'disulfiram',
    name: 'Disulfiram',
    korName: '디설피람 (ALDH 억제)',
    organ: 'liver',
    quizGroup: 'cns-sedative',
    category: '알코올 대사',
    treats: ['알코올 중독 금주 유지 (혐오 요법)'],
    mechanism: '간의 알데하이드 탈수소효소(ALDH)를 억제해 음주 시 독성 아세트알데하이드를 축적시킵니다.',
    warning: '복용 중 소량이라도 음주하면 심한 홍조·두통·구토·저혈압 반응이 나타납니다.'
  },
  {
    id: 'acetaminophen',
    name: 'Acetaminophen (타이레놀)',
    korName: '아세트아미노펜 (해열 · 진통)',
    organ: 'liver',
    quizGroup: 'opioid-analgesic',
    category: '해열 · 진통 (간 대사)',
    treats: ['발열 완화', '경·중등도 통증', '소아 · 아스피린 알레르기 대체'],
    mechanism: '중추 COX를 약하게 억제해 해열·진통 효과는 우수하지만 말초 소염(항염증) 작용은 거의 없습니다.',
    warning: '과량 복용 시 간에서 독성 대사체(NAPQI)가 축적되어 급성 간부전 유발! 해독제는 N-acetylcysteine(NAC).'
  },
  {
    id: 'anti-hepatitis',
    name: 'Entecavir, Tenofovir (B형) / Sofosbuvir (C형)',
    korName: '항간염 바이러스 약물',
    organ: 'liver',
    quizGroup: 'tb-antifungal-antiviral',
    category: '간염 바이러스 치료',
    treats: ['만성 B형 간염(Entecavir, Tenofovir)', 'C형 간염 완치(Sofosbuvir)'],
    mechanism: '간염 바이러스의 역전사효소(HBV) 또는 RNA 중합효소(HCV)를 차단해 간 내 바이러스 복제를 억제합니다.',
    warning: 'B형 간염 약물은 임의 중단 시 간염 급성 악화(flare) 주의.'
  },

  // ======================== 8. 위장관 ========================
  {
    id: 'antacids',
    name: 'Mg-hydroxide, Al-hydroxide, Calcium carbonate',
    korName: '제산약 (위산 직접 중화)',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위산 억제 · 점막보호',
    treats: ['일시적 속쓰림', '위산 과다'],
    mechanism: '분비된 위산(HCl)을 화학적으로 직접 중화해 위 내 pH를 빠르게 높입니다.',
    warning: 'Mg 제산제는 설사, Al 제산제는 변비 부작용! 항생제(퀴놀론·테트라사이클린·아지스로마이신) 흡수를 방해하므로 시간 간격 필요.'
  },
  {
    id: 'h2-blockers',
    name: 'Famotidine, Cimetidine, Nizatidine',
    korName: 'H2 수용체 길항약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위산 억제 · 점막보호',
    treats: ['위식도 역류질환', '소화성 궤양', '속쓰림'],
    mechanism: '위 벽세포의 히스타민 H2 수용체를 차단해 위산 분비를 억제합니다.',
    warning: 'Cimetidine은 간 CYP450 효소를 강력히 억제해 병용 약물(와파린 등) 농도를 높이므로 주의!'
  },
  {
    id: 'ppi',
    name: 'Omeprazole, Esomeprazole, Lansoprazole, Pantoprazole',
    korName: '양성자펌프 억제약 (PPI)',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위산 억제 · 점막보호',
    treats: ['위 · 십이지장 궤양', '역류성 식도염', 'H. pylori 제균 병용'],
    mechanism: '위산 분비의 최종 관문인 벽세포 H⁺/K⁺-ATPase(양성자펌프)를 비가역적으로 차단해 가장 강력하게 위산을 억제합니다.',
    warning: '식전 공복 복용 시 효과 극대화. 장기 사용 시 저마그네슘혈증·골절·감염 주의.'
  },
  {
    id: 'mucosal-protectants',
    name: 'Sucralfate, 애엽연조엑스(스티렌), Misoprostol, Bismuth',
    korName: '위점막 보호약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위산 억제 · 점막보호',
    treats: ['위염 · 소화성 궤양 점막 보호', 'NSAIDs 궤양 예방(Misoprostol)'],
    mechanism: '궤양 부위에 보호막을 형성(Sucralfate)하거나 점액·중탄산염 분비를 촉진(Misoprostol·스티렌)합니다.',
    warning: 'Misoprostol(PGE1 유사체)은 자궁 수축 유발로 임신부 절대 금기!'
  },
  {
    id: 'prokinetics',
    name: 'Metoclopramide, Domperidone (D2 길항) / Prucalopride (5-HT4)',
    korName: '위장관 운동 촉진약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '장운동 · 변비 · 설사',
    treats: ['위배출 지연 · 구역(Metoclopramide, Domperidone)', '만성 변비(Prucalopride)'],
    mechanism: '도파민 D2 수용체를 차단하거나(Metoclopramide) 5-HT4 수용체를 자극해 위장관 연동운동을 촉진합니다.',
    warning: 'Metoclopramide는 뇌 혈액장벽을 통과해 추체외로 증상(근긴장이상) 유발 가능.'
  },
  {
    id: 'laxatives',
    name: 'Psyllium(팽창) / Docusate(연화) / Mg-OH(삼투) / Bisacodyl(자극) / Lubiprostone(염소)',
    korName: '완하약 (변비 치료제)',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '장운동 · 변비 · 설사',
    treats: ['만성 변비', '변비형 과민대장증후군(Lubiprostone)'],
    mechanism: '대변 부피·수분을 늘리거나(팽창·삼투·염소분비) 대장 신경을 직접 자극(Bisacodyl)해 배변을 유도합니다.',
    warning: '자극성 완하약(Bisacodyl 등)은 장기 남용 시 장 무력증·의존성 주의.'
  },
  {
    id: 'antidiarrheals-ibs',
    name: 'Loperamide, Diphenoxylate (지사약) / Alosetron (설사형 IBS)',
    korName: '지사약 & 설사형 IBS 치료약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '장운동 · 변비 · 설사',
    treats: ['급 · 만성 설사(Loperamide)', '중증 설사형 여성 IBS(Alosetron)'],
    mechanism: 'Loperamide는 장관 오피오이드 수용체로 연동운동을 늦추고(중추 진통 X), Alosetron은 5-HT3 차단으로 장 경련·설사를 줄입니다.',
    warning: '세균성·혈변 동반 감염성 설사에서는 독소 배출을 막으므로 지사약 사용 금기.'
  },
  {
    id: 'antiemetics',
    name: 'Ondansetron, Palonosetron (5-HT3) / Aprepitant, Netupitant (NK1)',
    korName: '항암 · 수술 항구토약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '항구토 · 멀미',
    treats: ['항암화학요법 급성·지연성 구토', '수술 후 구역 · 구토'],
    mechanism: '구토 중추와 장의 세로토닌 5-HT3 수용체(Ondansetron) 또는 중추 NK1 수용체(Aprepitant)를 차단합니다.',
    warning: '항암 구토 예방 시 5-HT3 길항약 + NK1 길항약 + 덱사메타손을 병용합니다. (멀미약은 H1 차단 Meclizine 또는 Scopolamine)'
  },

  // ======================== 9. 췌장 (당뇨) ========================
  {
    id: 'insulins',
    name: '초속효성(Lispro, Aspart) / 속효성(Regular) / 중간형(NPH) / 지속형(Glargine, Detemir)',
    korName: '인슐린 제제 (작용시간별)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '인슐린 제제',
    treats: ['제1형 당뇨병 (필수)', '인슐린 필요 제2형 당뇨병'],
    mechanism: '인슐린 수용체에 결합해 근육·지방으로 포도당 흡수를 직접 촉진합니다. 초속효성(Aspart·Lispro)이 식후 혈당을 가장 빨리 낮춥니다.',
    warning: '가장 중요한 부작용은 저혈당! 지속형(Glargine·Detemir)은 피크 없이 하루 기저 혈당을 유지합니다.'
  },
  {
    id: 'sulfonylureas',
    name: 'Glimepiride, Glipizide, Tolbutamide / Repaglinide',
    korName: '인슐린 분비촉진약 (설포닐유레아)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 당뇨약',
    treats: ['제2형 당뇨병'],
    mechanism: '췌장 β세포의 ATP-의존성 K⁺ 통로를 닫아 세포 탈분극과 인슐린 분비를 직접 촉진합니다.',
    warning: '혈당과 무관하게 인슐린을 분비시키므로 저혈당과 체중 증가 주의! 신기능 저하 환자 주의.'
  },
  {
    id: 'glp1-agonists',
    name: 'Liraglutide (삭센다, 1일 1회) / Semaglutide (위고비, 주 1회)',
    korName: 'GLP-1 수용체 효능약',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '인크레틴 · 비만',
    treats: ['제2형 당뇨병', '비만 체중 감량'],
    mechanism: 'GLP-1 수용체를 자극해 혈당이 높을 때만 인슐린 분비를 촉진하고, 위배출 지연과 중추 식욕 억제를 유도합니다.',
    warning: 'Liraglutide 주사제는 1일 1회, Semaglutide 주사제 기준 주 1회 투여. 오심·구토 등 위장관 부작용 주의.'
  },
  {
    id: 'dpp4-inhibitors',
    name: 'Sitagliptin, Linagliptin, Saxagliptin (~gliptin)',
    korName: 'DPP-4 억제약',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '인크레틴 · 비만',
    treats: ['제2형 당뇨병'],
    mechanism: '체내 GLP-1을 분해하는 DPP-4 효소를 억제해 인크레틴의 생리적 작용 시간을 늘립니다.',
    warning: '경구 복용이 편하고 저혈당·체중 증가 위험이 매우 낮습니다.'
  },
  {
    id: 'tzd-acarbose',
    name: 'Pioglitazone (TZD) / Acarbose, Voglibose (α-glucosidase 억제)',
    korName: '인슐린 감수성 개선 & 당 흡수 억제약',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 당뇨약',
    treats: ['제2형 당뇨병 (식후 혈당 · 인슐린 저항성)'],
    mechanism: 'Pioglitazone은 PPAR-γ 활성으로 인슐린 감수성을 높이고, Acarbose는 소장 α-glucosidase를 억제해 탄수화물 흡수를 늦춥니다.',
    warning: 'Acarbose는 신장 배설되므로 신부전 환자 금기! Pioglitazone은 체액저류로 심부전 악화 주의.'
  },

  // ======================== 10. 부신 ========================
  {
    id: 'glucocorticoids',
    name: 'Hydrocortisone, Prednisone, Dexamethasone',
    korName: '글루코코르티코이드',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal-repro',
    category: '부신피질 호르몬',
    treats: ['애디슨병 (부신부전 보충)', '중증 염증 · 자가면역질환'],
    mechanism: '핵 내 수용체에 결합해 강력한 항염증·면역억제 및 혈당 유지 작용을 나타냅니다.',
    warning: '부족 시 애디슨병, 과다·장기 투여 시 쿠싱증후군·골다공증·고혈당·감염 위험 증가! 갑작스러운 중단 금기.'
  },
  {
    id: 'mineralocorticoids',
    name: 'Fludrocortisone, 알도스테론',
    korName: '미네랄코르티코이드',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal-repro',
    category: '부신피질 호르몬',
    treats: ['부신부전 전해질·혈압 유지', '기립성 저혈압'],
    mechanism: '신장 집합관에서 나트륨(Na⁺)·수분 재흡수를 높이고 칼륨(K⁺) 배설을 촉진합니다.',
    warning: '과다 시 고혈압·부종·저칼륨혈증(길항약: Spironolactone, Eplerenone).'
  },
  {
    id: 'adrenal-inhibitors',
    name: 'Metyrapone, Ketoconazole, Etomidate, Mitotane',
    korName: '부신 스테로이드 합성 억제약',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal-repro',
    category: '쿠싱증후군 치료약',
    treats: ['쿠싱증후군 (코르티솔 과다 억제)', '부신피질암(Mitotane)'],
    mechanism: 'Metyrapone(11β-hydroxylase 선택 억제) 등 부신 피질의 스테로이드 합성 효소를 차단합니다.',
    warning: '과도한 억제 시 급성 부신부전(저코르티솔혈증) 모니터링 필요.'
  },

  // ======================== 11. 신장 & 방광 ========================
  {
    id: 'ca-inhibitors',
    name: 'Acetazolamide, Dorzolamide (~zolamide)',
    korName: '탄산탈수효소(CA) 억제약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (신장)',
    treats: ['녹내장', '고산병 예방', '대사성 알칼리증'],
    mechanism: '근위세뇨관의 탄산탈수효소(CA)를 억제해 중탄산염(HCO₃⁻)과 나트륨·수분 배설을 촉진합니다.',
    warning: '중탄산염 소실로 대사성 산증 주의.'
  },
  {
    id: 'sglt2-inhibitors',
    name: 'Dapagliflozin, Empagliflozin, Canagliflozin (~gliflozin)',
    korName: 'SGLT2 억제약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 · 당뇨 · 심부전',
    treats: ['제2형 당뇨병', '심부전', '만성신장병 진행 억제'],
    mechanism: '근위세뇨관에서 포도당 재흡수의 90%를 담당하는 SGLT2 수송체를 차단해 당과 수분을 소변으로 배출합니다.',
    warning: '요로·생식기 진균 감염 및 탈수·정상혈당 케톤산증 주의.'
  },
  {
    id: 'loop-diuretics',
    name: 'Furosemide, Torsemide, Bumetanide / Ethacrynic acid',
    korName: '고리이뇨약 (NKCC2 억제)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (신장)',
    treats: ['급성 폐부종', '심한 심부전 · 신부전 부종'],
    mechanism: '헨레고리 굵은 상행각의 NKCC2 수송체를 강력히 차단해 가장 강력한 이뇨 효과를 냅니다.',
    warning: '저칼륨혈증·이독성 주의! 설폰아마이드 알레르기(피부발진) 시 비설폰아마이드계 Ethacrynic acid로 대체합니다.'
  },
  {
    id: 'thiazides',
    name: 'Hydrochlorothiazide (HCTZ), Chlorthalidone, Indapamide',
    korName: '티아지드계 이뇨약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (신장)',
    treats: ['본태성 고혈압 (1차 이뇨제)', '경증 부종', '칼슘 신결석 예방'],
    mechanism: '원위세뇨관의 Na⁺/Cl⁻ 공동수송체를 억제해 나트륨 배설을 늘리고 혈압을 낮춥니다.',
    warning: '저칼륨혈증, 고요산혈증(통풍 악화), 고혈당 주의 → 고혈압에는 저용량 사용.'
  },
  {
    id: 'k-sparing-diuretics',
    name: 'Spironolactone, Eplerenone / Amiloride, Triamterene',
    korName: '칼륨보존 이뇨약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (신장)',
    treats: ['원발성 알도스테론증', '심부전 (사망률 감소)', '저칼륨혈증 예방'],
    mechanism: 'Spironolactone·Eplerenone은 알도스테론 수용체를 길항하고, Amiloride·Triamterene은 집합관 ENaC 통로를 차단합니다.',
    warning: '고칼륨혈증 주의! Spironolactone은 항안드로겐 작용으로 여성형 유방 부작용 가능(Eplerenone은 적음).'
  },
  {
    id: 'mannitol',
    name: 'Mannitol',
    korName: '만니톨 (삼투성 이뇨약)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (신장)',
    treats: ['뇌압 상승 응급 완화', '급성 녹내장 안압 저하'],
    mechanism: '혈관과 신세뇨관 내 삼투압을 높여 조직의 수분을 혈관·소변으로 끌어내 배출합니다.',
    warning: '일시적 혈액량 증가로 심부전·폐부종 환자에서는 금기.'
  },
  {
    id: 'adh-antagonists-bladder',
    name: 'Tolvaptan, Conivaptan (ADH 길항) / Mirabegron (방광 β3 효능)',
    korName: '바소프레신 길항약 & 과민성방광약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '수분 조절 · 방광',
    treats: ['저나트륨혈증 · SIADH(Tolvaptan, Conivaptan)', '과민성 방광(Mirabegron)'],
    mechanism: 'Tolvaptan(V2 선택)·Conivaptan(V1a/V2)은 전해질 소실 없이 자유수분만 배설하고, Mirabegron은 방광 β3 수용체로 배뇨근을 이완합니다.',
    warning: 'Tolvaptan은 간독성 및 급격한 나트륨 교정 주의.'
  },

  // ======================== 12. 생식기관 & 전립선 ========================
  {
    id: 'alpha1-blockers',
    name: 'Tamsulosin, Prazosin, Doxazosin, Terazosin (~zosin)',
    korName: 'α1 선택적 차단약',
    organ: 'reproductive',
    quizGroup: 'adrenergic',
    category: '전립선 · 항안드로겐',
    treats: ['양성전립선비대증 (배뇨 개선)', '고혈압'],
    mechanism: '전립선·방광경부 평활근과 혈관의 α1 수용체를 선택적으로 차단해 소변 흐름을 개선합니다.',
    warning: '첫 투여 기립성 저혈압 주의 (Tamsulosin은 전립선 α1A 선택성이 높아 혈압 저하가 적음).'
  },
  {
    id: 'anti-androgens',
    name: 'Finasteride, Dutasteride (5α-환원효소) / Bicalutamide, Enzalutamide (수용체)',
    korName: '항안드로겐 약물',
    organ: 'reproductive',
    quizGroup: 'endo-adrenal-repro',
    category: '전립선 · 항안드로겐',
    treats: ['양성전립선비대증·남성형 탈모(Finasteride)', '전립선암(Bicalutamide, Enzalutamide)'],
    mechanism: 'Finasteride·Dutasteride는 5α-reductase를 억제해 DHT 생성을 줄이고, Bicalutamide·Enzalutamide는 안드로겐 수용체를 차단합니다.',
    warning: 'Finasteride·Dutasteride는 남성 태아 기형 위험으로 임신부 접촉 절대 금기!'
  },
  {
    id: 'estrogen-progestin',
    name: 'Estradiol, Ethinyl estradiol / Progesterone',
    korName: '여성호르몬 (에스트로겐 · 프로게스틴)',
    organ: 'reproductive',
    quizGroup: 'endo-adrenal-repro',
    category: '여성호르몬 · 유방암',
    treats: ['폐경기 호르몬 대체', '경구 피임', '무월경 · 임신 유지'],
    mechanism: '에스트로겐·프로게스테론 수용체에 작용해 자궁내막과 배란 주기를 조절합니다.',
    warning: '정맥혈전색전증(DVT/PE) 위험 및 흡연·35세 이상 여성 주의.'
  },
  {
    id: 'serms-aromatase',
    name: 'Raloxifene, Tamoxifen (SERMs) / Anastrozole, Letrozole (아로마타제 억제)',
    korName: 'SERMs & 아로마타제 억제약',
    organ: 'reproductive',
    quizGroup: 'endo-adrenal-repro',
    category: '여성호르몬 · 유방암',
    treats: ['폐경 후 골다공증·유방암 예방(Raloxifene)', '호르몬 양성 유방암(Tamoxifen, Anastrozole)'],
    mechanism: 'SERMs는 조직별로 에스트로겐 효능/길항을 선택 조절하며, Anastrozole·Letrozole은 말초 에스트로겐 합성(aromatase)을 차단합니다.',
    warning: 'Raloxifene은 자궁내막암 위험을 높이지 않으나 혈전 주의. 아로마타제 억제약은 골밀도 감소 주의.'
  },
  {
    id: 'uterine-prostaglandins',
    name: 'Mifepristone / Dinoprostone (PGE2) / Carboprost (PGF2α) / Ergonovine / Danazol',
    korName: '자궁 수축 · 산과 · 자궁내막증 약물',
    organ: 'reproductive',
    quizGroup: 'autacoid',
    category: '산과 · 자궁 평활근',
    treats: ['조기유산(Mifepristone+Misoprostol)', '분만 촉진(Dinoprostone)', '산후출혈(Ergonovine, Carboprost)', '자궁내막증(Danazol)'],
    mechanism: 'Mifepristone은 프로게스테론 수용체를 길항하고, Dinoprostone·Carboprost·Ergonovine은 자궁 평활근을 강하게 수축시킵니다.',
    warning: 'Carboprost는 기관지 수축(천식 주의)·설사 유발. Alprostadil(PGE1)은 발기부전 2차약·신생아 동맥관 개존 유지에 사용.'
  },

  // ======================== 13. 뼈 & 관절 ========================
  {
    id: 'bisphosphonates',
    name: 'Alendronate, Risedronate, Zoledronate (~dronate)',
    korName: '비스포스포네이트 (골다공증 1차)',
    organ: 'bones',
    quizGroup: 'bone',
    category: '골다공증 · 무기질',
    treats: ['골다공증 (골밀도 증가 · 골절 예방)', '악성 고칼슘혈증'],
    mechanism: '뼈 표면에 결합해 파골세포의 세포자멸사(apoptosis)를 유도하여 골흡수를 강력히 억제합니다.',
    warning: '식도 궤양·위자극이 심하므로 아침 공복에 충분한 물과 복용 후 최소 30분간 절대 눕지 말 것!'
  },
  {
    id: 'denosumab-teriparatide',
    name: 'Denosumab (RANKL 항체) / Teriparatide (PTH) / Calcitriol / Cinacalcet',
    korName: '표적 골다공증 & 칼슘 대사약',
    organ: 'bones',
    quizGroup: 'bone',
    category: '골다공증 · 무기질',
    treats: ['중증 골다공증(Denosumab, Teriparatide)', '부갑상샘항진증(Cinacalcet)'],
    mechanism: 'Denosumab은 RANKL을 차단해 파골세포 생성을 막고, Teriparatide는 골형성을 촉진합니다. Calcitriol은 주로 신장에서 활성형으로 생성되는 비타민 D로 칼슘 흡수를 돕습니다.',
    warning: 'Denosumab은 저칼슘혈증 주의! Cinacalcet은 부갑상샘 칼슘수용체를 자극해 PTH 분비를 낮춥니다.'
  },
  {
    id: 'nsaids',
    name: 'Ibuprofen, Naproxen, Ketorolac (비선택) / Celecoxib (COX-2 선택)',
    korName: 'NSAIDs (소염 · 진통 · 해열)',
    organ: 'bones',
    quizGroup: 'opioid-analgesic',
    category: '관절염 · 염증 · 통풍',
    treats: ['골관절염 · 근골격계 염증', '급성 통증 · 발열'],
    mechanism: 'COX 효소를 억제해 염증·통증 매개체인 프로스타글란딘(PG) 합성을 줄입니다. Celecoxib은 COX-2 선택 억제로 위장장애가 덜합니다.',
    warning: '위궤양·신독성 주의! Aspirin은 소아 인플루엔자 시 라이증후군 위험 금기. Ketorolac은 고령·저체중 환자 용량 ½ 감량.'
  },
  {
    id: 'dmards',
    name: 'Methotrexate (비생물학 1차) / Adalimumab, Etanercept, Infliximab (TNF-α) / Tocilizumab (IL-6)',
    korName: 'DMARDs (류마티스 관절염)',
    organ: 'bones',
    quizGroup: 'gout-dmard',
    category: '관절염 · 염증 · 통풍',
    treats: ['류마티스 관절염', '건선관절염 · 강직척추염'],
    mechanism: 'Methotrexate는 DHFR 억제로 과도한 면역세포 증식을 막고, 생물학적 DMARDs는 TNF-α·IL-6·IL-17A 등 염증 사이토카인을 차단합니다.',
    warning: 'TNF-α 차단약 투여 전 잠복 결핵 검사 필수! Methotrexate는 간독성·골수억제 모니터링.'
  },
  {
    id: 'gout-chronic',
    name: 'Allopurinol, Febuxostat (생성억제) / Probenecid (배설촉진) / Pegloticase',
    korName: '만성 통풍 · 요산 강하약',
    organ: 'bones',
    quizGroup: 'gout-dmard',
    category: '관절염 · 염증 · 통풍',
    treats: ['만성 통풍 (요산 수치 정상화)', '고요산혈증'],
    mechanism: 'Allopurinol·Febuxostat는 Xanthine oxidase를 억제해 요산 생성을 막고, Probenecid는 신장 요산 배설을 촉진합니다. Pegloticase는 요산을 알란토인으로 변환합니다.',
    warning: '급성 통풍 발작을 즉각 멈추는 약이 아니라 장기 예방용입니다.'
  },
  {
    id: 'colchicine',
    name: 'Colchicine',
    korName: '콜히친 (급성 통풍 1차약)',
    organ: 'bones',
    quizGroup: 'gout-dmard',
    category: '관절염 · 염증 · 통풍',
    treats: ['급성 통풍 발작'],
    mechanism: '백혈구의 튜불린 중합(미세소관 형성)을 억제해 요산 결정 부위로의 염증세포 이동을 차단합니다.',
    warning: '설사·복통 등 위장관 부작용이 흔합니다. (급성 통풍 NSAIDs 사용 시 Aspirin은 요산 배설 방해로 제외)'
  },

  // ======================== 14. 골격근 & 말초신경 ========================
  {
    id: 'nmj-blockers',
    name: 'Rocuronium, Vecuronium, Cis-atracurium (비탈분극) / Succinylcholine (탈분극)',
    korName: '신경근차단약 (수술용 근이완)',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '골격근 이완약',
    treats: ['전신마취 기관삽관', '수술 중 골격근 이완'],
    mechanism: '신경근접합부의 니코틴성 수용체(Nm)를 차단합니다. 비탈분극성은 Neostigmine으로 역전 가능하며, Succinylcholine은 지속 탈분극으로 마비를 유도합니다.',
    warning: 'Succinylcholine은 고칼륨혈증 및 악성고열증 유발 위험 주의!'
  },
  {
    id: 'dantrolene-botulinum',
    name: 'Dantrolene / 보툴리늄 독소 (Botulinum toxin)',
    korName: '직접작용 근이완약',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '골격근 이완약',
    treats: ['악성고열증 응급 치료(Dantrolene)', '국소 근육 경직·연축(보툴리늄)'],
    mechanism: 'Dantrolene은 골격근 근소포체의 칼슘 유리를 직접 막고, 보툴리늄 독소는 신경말단 아세틸콜린(ACh) 유리를 차단합니다.',
    warning: '전신마취 중 발생하는 악성고열증의 유일한 특이 해독제가 Dantrolene입니다.'
  },
  {
    id: 'central-muscle-relaxants',
    name: 'Baclofen (GABA-B), Tizanidine (α2), Cyclobenzaprine',
    korName: '중추성 근이완약',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '골격근 이완약',
    treats: ['척수손상 · 다발성경화증 경직', '급성 근골격계 연축'],
    mechanism: '척수 및 뇌간의 억제성 경로를 강화해 골격근으로 가는 과도한 운동신경 반사를 줄입니다.',
    warning: '진정·어지럼증·근력 저하 주의.'
  },
  {
    id: 'che-inhibitors-mg',
    name: 'Edrophonium (단시간 5~15분) / Pyridostigmine, Neostigmine (중간시간)',
    korName: '가역적 ChE 억제약 (중증근무력증)',
    organ: 'muscle',
    quizGroup: 'cholinergic',
    category: '자율신경 · 신경근접합부',
    treats: ['중증근무력증 진단(Edrophonium)', '중증근무력증 유지 치료(Pyridostigmine, Neostigmine)'],
    mechanism: '아세틸콜린 분해효소(AChE)를 가역적으로 억제해 신경근접합부의 아세틸콜린 농도를 높여 근력을 회복합니다.',
    warning: '과량 시 콜린성 위기(침·땀 과다, 서맥, 근력 약화) 주의.'
  },
  {
    id: 'cholinergic-antidotes',
    name: 'Atropine (무스카린 차단) + 2-PAM (Pralidoxime) / Bethanechol',
    korName: '항무스카린 & 유기인 해독제',
    organ: 'muscle',
    quizGroup: 'cholinergic',
    category: '자율신경 · 신경근접합부',
    treats: ['유기인 농약 중독 해독(Atropine + Pralidoxime)', '방광·장 무력증(Bethanechol)'],
    mechanism: 'Atropine은 무스카린 수용체를 차단하고, 2-PAM(Pralidoxime)은 유기인산염에 결합된 AChE 효소를 재활성화합니다. Bethanechol은 AChE 저항성 직접 무스카린 효능약입니다.',
    warning: '유기인산염(Malathion·Parathion·Sarin) 중독 시 Atropine + Pralidoxime 병용이 핵심!'
  },
  {
    id: 'local-anesthetics',
    name: 'Procaine, Tetracaine (에스테르) / Lidocaine, Bupivacaine, Ropivacaine (아미드)',
    korName: '국소마취약 (에스테르 · 아미드)',
    organ: 'muscle',
    quizGroup: 'anesthetic',
    category: '말초신경 차단',
    treats: ['국소 시술 · 치과 · 척추 마취'],
    mechanism: '말초 감각신경의 전압작동 소듐(Na⁺) 통로를 차단해 통증 자극의 전도를 일시적으로 막습니다.',
    warning: '혈관 내 오주입 시 중추 경련 및 심장 부정맥(특히 Bupivacaine) 주의.'
  },

  // ======================== 15. 전신 감염 & 알레르기 ========================
  {
    id: 'antihistamines-h1',
    name: '1세대(Diphenhydramine, Chlorpheniramine) / 2세대(Cetirizine, Fexofenadine, Loratadine)',
    korName: 'H1 항히스타민약 (알레르기약)',
    organ: 'systemic',
    quizGroup: 'autacoid',
    category: '알레르기',
    treats: ['알레르기 비염', '두드러기 · 가려움증'],
    mechanism: '히스타민 H1 수용체를 차단해 혈관 투과성 증가와 가려움·재채기를 억제합니다.',
    warning: '1세대(베나드릴 등)는 강한 졸림·항콜린 부작용! 2세대 Fexofenadine(알레그라)은 중추 영향이 없어 운전·기계 조작 가능.'
  },
  {
    id: 'beta-lactams',
    name: 'Penicillin, Amoxicillin, Oxacillin / Cephalosporin(1~4세대) / Imipenem+Cilastatin / Aztreonam',
    korName: '베타락탐 항균약 (세포벽 합성 억제)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (세포벽)',
    treats: ['광범위 세균 감염증'],
    mechanism: 'Transpeptidase에 결합해 세균 세포벽 합성을 차단합니다. Clavulanic acid는 내성 효소(β-lactamase)를, Cilastatin은 신장 분해효소를 억제합니다.',
    warning: 'Aztreonam은 페니실린 과민성 환자에서도 교차 알레르기 없이 사용 가능합니다.'
  },
  {
    id: 'vancomycin-daptomycin',
    name: 'Vancomycin, Daptomycin',
    korName: '반코마이신 & 답토마이신 (MRSA)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (세포벽)',
    treats: ['MRSA 중증 감염', 'C. difficile 위막성 결장염(Vancomycin 경구)'],
    mechanism: 'Vancomycin은 세포벽 D-Ala-D-Ala 말단에 결합해 합성을 차단하며, Daptomycin은 세균 세포막을 탈분극시킵니다.',
    warning: 'Vancomycin 급속 정맥주입 시 "Red man" 증후군(홍조) 및 신독성 주의!'
  },
  {
    id: 'protein-30s-tetra',
    name: 'Tetracycline, Doxycycline, Minocycline',
    korName: '테트라사이클린계 (30S 억제)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (단백질 합성)',
    treats: ['비정형 폐렴 · 리케차 · 여드름 · 성매개감염'],
    mechanism: '세균 리보솜 30S 소단위에 결합해 아미노산 tRNA 결합을 막아 단백질 합성을 억제합니다.',
    warning: '뼈 침착·성장지연 및 치아 영구 착색을 유발하므로 임신부·8세 미만 소아 금기! 광과민증 주의.'
  },
  {
    id: 'protein-30s-ag',
    name: 'Gentamicin, Streptomycin, Tobramycin, Amikacin',
    korName: '아미노글리코사이드계 (30S 비가역)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (단백질 합성)',
    treats: ['중증 그람음성 호기성 세균 감염', '결핵성 뇌막염(Streptomycin)'],
    mechanism: '세균 리보솜 30S 소단위에 비가역적으로 결합해 강력한 살균 작용을 나타냅니다.',
    warning: '신독성 및 청각·전정 이독성 주의!'
  },
  {
    id: 'protein-50s-macrolide',
    name: 'Erythromycin, Clarithromycin, Azithromycin (Macrolides)',
    korName: '마크로라이드계 (50S 억제)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (단백질 합성)',
    treats: ['지역사회 폐렴 · 비정형 세균 감염', '페니실린 알레르기 대체'],
    mechanism: '세균 리보솜 50S 소단위에 결합해 펩티드 사슬 연장을 방해합니다.',
    warning: 'Azithromycin은 QT 간격 연장(Torsades de pointes 부정맥) 주의! Erythromycin은 위장운동 자극.'
  },
  {
    id: 'protein-50s-other',
    name: 'Clindamycin / Chloramphenicol / Linezolid',
    korName: '기타 50S 단백질 합성억제 항균약',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (단백질 합성)',
    treats: ['혐기성 세균 감염(Clindamycin)', '내성 그람양성균 VRE/MRSA(Linezolid)'],
    mechanism: '세균 리보솜 50S 소단위에 결합해 단백질 합성을 차단합니다.',
    warning: 'Clindamycin: C. difficile 설사·위막성 결장염 주의! Chloramphenicol: 신생아 회색아기증후군(Gray baby) 및 재생불량성 빈혈!'
  },
  {
    id: 'fluoroquinolones',
    name: 'Ciprofloxacin, Levofloxacin, Moxifloxacin',
    korName: '플루오로퀴놀론계 (DNA gyrase 억제)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (핵산 · 엽산)',
    treats: ['요로감염 · 장티푸스', '탄저병 예방·치료 1차약(Ciprofloxacin)'],
    mechanism: '세균의 DNA gyrase(topoisomerase II)와 topoisomerase IV를 억제해 DNA 복제를 차단합니다.',
    warning: '성장기 연골 손상(소아·임신부 주의), 건염·아킬레스건 파열, 광과민증 주의!'
  },
  {
    id: 'tmp-smx',
    name: 'Sulfamethoxazole + Trimethoprim (TMP-SMX)',
    korName: '항엽산 병용 항균약 (TMP-SMX)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (핵산 · 엽산)',
    treats: ['요로감염', '주폐포자충 폐렴(PCP)'],
    mechanism: 'Sulfonamides가 dihydropteroate synthase를, Trimethoprim이 dihydrofolate reductase(DHFR)를 연속 차단해 세균 엽산 합성을 막습니다.',
    warning: '스티븐스-존슨 증후군(SJS), G6PD 결핍자 용혈성 빈혈, 고칼륨혈증 주의.'
  },
  {
    id: 'antifungals',
    name: 'Amphotericin B / Fluconazole, Voriconazole (Azoles) / Flucytosine / Terbinafine',
    korName: '항진균약 (곰팡이 감염)',
    organ: 'systemic',
    quizGroup: 'tb-antifungal-antiviral',
    category: '항진균 · 항바이러스',
    treats: ['중증 전신 진균감염(Amphotericin B)', '칸디다·아스페르길루스(Azoles)', '조갑백선·피부사상균(Terbinafine)'],
    mechanism: 'Amphotericin B는 진균 세포막 Ergosterol에 구멍을 내고, Azoles는 Ergosterol 합성을 저해하며, Flucytosine은 진균 DNA/RNA를 억제합니다.',
    warning: 'Amphotericin B는 신장독성이 가장 큰 제한점! Flucytosine은 골수억제 주의.'
  },
  {
    id: 'antivirals-general',
    name: 'Acyclovir (헤르페스) / Ganciclovir (CMV) / Oseltamivir (독감) / Primaquine (말라리아)',
    korName: '항바이러스 · 항말라리아약',
    organ: 'systemic',
    quizGroup: 'tb-antifungal-antiviral',
    category: '항진균 · 항바이러스',
    treats: ['단순·대상포진(Acyclovir)', '거대세포바이러스(Ganciclovir)', '인플루엔자 독감(Oseltamivir)', '말라리아(Primaquine)'],
    mechanism: '바이러스 DNA 중합효소를 차단하거나(Acyclovir·Ganciclovir) 뉴라미니다아제를 억제해 바이러스 방출을 막습니다(Oseltamivir).',
    warning: 'Ganciclovir는 골수억제 주의. Oseltamivir는 증상 발현 48시간 이내 투여 시 효과적.'
  },
  {
    id: 'antiretrovirals-hiv',
    name: 'Abacavir, Tenofovir (NRTI) / Efavirenz (NNRTI) / Ritonavir (PI) / Maraviroc (진입억제)',
    korName: '항레트로바이러스약 (HIV)',
    organ: 'systemic',
    quizGroup: 'tb-antifungal-antiviral',
    category: '항진균 · 항바이러스',
    treats: ['HIV 감염 (다제 병용요법)'],
    mechanism: 'HIV 역전사효소(NRTI·NNRTI), 단백분해효소(PI), 또는 숙주 세포 진입 단계(Maraviroc·Enfuvirtide)를 동시에 차단해 내성을 막습니다.',
    warning: 'Abacavir 투여 전 HLA-B*5701 과민반응 유전자 검사 필수.'
  },

  // ======================== 16. 항암 & 면역약리 ========================
  {
    id: 'chemo-alkylating',
    name: 'Cyclophosphamide, Busulfan / Cisplatin, Carboplatin, Oxaliplatin (백금)',
    korName: '알킬화제 & 백금유도체 항암제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '세포독성 항암제',
    treats: ['고형암 · 혈액암 광범위 항암'],
    mechanism: '암세포 DNA 가닥에 공유결합(교차결합)을 만들어 DNA 복제와 세포분열을 차단합니다.',
    warning: '골수억제·심한 구토 주의! Cisplatin은 신독성·이독성, Cyclophosphamide는 출혈성 방광염 주의.'
  },
  {
    id: 'chemo-antimetabolite',
    name: 'Methotrexate, 5-Fluorouracil (5-FU), 6-Mercaptopurine, Gemcitabine',
    korName: '항대사 항암제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '세포독성 항암제',
    treats: ['대장암 · 유방암 · 췌장암 · 백혈병'],
    mechanism: '엽산·퓨린·피리미딘과 유사한 구조로 S기 암세포의 DNA/RNA 합성을 방해합니다.',
    warning: '구강 점막염, 설사, 골수억제 모니터링.'
  },
  {
    id: 'chemo-mitotic-topo',
    name: 'Vincristine (Vinca) / Paclitaxel (Taxane) / Etoposide, Irinotecan / Doxorubicin, Bleomycin',
    korName: '미세소관 · 토포이소머라제 · 항암항생제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '세포독성 항암제',
    treats: ['유방암 · 폐암 · 림프종 · 난소암'],
    mechanism: 'Vinca·Taxane은 M기 미세소관을 방해하고, Etoposide·Irinotecan은 토포이소머라제를, Doxorubicin·Bleomycin은 DNA를 직접 절단합니다.',
    warning: '대표 장기독성: Doxorubicin(심장독성), Bleomycin(폐섬유화), Vincristine(말초신경병증)!'
  },
  {
    id: 'chemo-targeted',
    name: 'Imatinib (TKI) / Trastuzumab (HER2) / Bevacizumab (VEGF) / Bortezomib (프로테아좀)',
    korName: '분자 표적 항암치료제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '표적 항암제',
    treats: ['만성골수성백혈병(Imatinib)', 'HER2 유방암(Trastuzumab)', '혈관신생 억제(Bevacizumab)', '다발골수종(Bortezomib)'],
    mechanism: '암세포 특이 신호전달 효소(Tyrosine kinase), 성장인자 수용체(HER2·EGFR), 혈관생성(VEGF), 또는 프로테아좀을 정밀 차단합니다.',
    warning: 'Trastuzumab은 심장기능 저하, Bevacizumab은 고혈압·출혈·상처치유 지연 주의.'
  },
  {
    id: 'immunosuppressants',
    name: 'Cyclosporine, Tacrolimus (칼시뉴린) / Sirolimus (mTOR) / Mycophenolate mofetil',
    korName: '장기이식 면역억제제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '면역억제 · 면역조절',
    treats: ['장기이식 거부반응 예방', '중증 자가면역질환'],
    mechanism: 'Cyclosporine·Tacrolimus는 Calcineurin을 억제해 IL-2 생성을 막고, Sirolimus는 IL-2 신호(mTOR)를, Mycophenolate는 림프구 퓨린 합성을 차단합니다.',
    warning: 'Cyclosporine·Tacrolimus는 신독성 주의! Sirolimus는 고중성지방혈증·간독성·골수억제 주의.'
  },
  {
    id: 'immunomodulators',
    name: 'IGIV / Rh₀GAM / Interferon-β-1b (다발성경화증) / Interferon-γ-1b (만성육아종증)',
    korName: '면역글로불린 & 인터페론 제제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '면역억제 · 면역조절',
    treats: ['Rh 혈액형 부적합 예방(Rh₀GAM)', '다발성 경화증(IFN-β-1b)', '만성 육아종증(IFN-γ-1b)'],
    mechanism: '특이 항체(IGIV·Rh₀GAM·Daclizumab·Muromonab-CD3) 또는 사이토카인(IFN)으로 면역 반응을 정밀 조절합니다.',
    warning: '인터페론 투여 시 독감 유사 증상(발열·근육통) 주의.'
  }
];
