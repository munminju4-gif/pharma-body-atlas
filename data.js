// 약물학 인체 작용 아틀라스 — 통합 표준 약물학 데이터베이스
// 원칙: 1카드 = 1단일 기전 계열 · 중복 없는 계통별 하위 분류 · 임상 필수 약물 완비

window.PHARMA_ORGANS = [
  {
    id: 'brain',
    name: '뇌 & 중추신경계',
    enName: 'Brain & CNS',
    color: '#6366f1',
    softBg: '#eef2ff',
    summary: '수면·불안, 뇌전증, 파킨슨·치매, 조현병·우울증, 전신마취·중추진통·편두통, 시상하부·뇌하수체',
    anchor: { x: 200, y: 62 },
    zoomOrigin: '50% 10%'
  },
  {
    id: 'eye',
    name: '눈 (안과)',
    enName: 'Eye / Ocular',
    color: '#0ea5e9',
    softBg: '#e0f2fe',
    summary: '녹내장 안압 하강 점안제(방수 배출 촉진 · 방수 생성 억제) 및 안저검사용 산동제',
    anchor: { x: 222, y: 80 },
    zoomOrigin: '54% 13%'
  },
  {
    id: 'thyroid',
    name: '갑상샘',
    enName: 'Thyroid Gland',
    color: '#a855f7',
    softBg: '#faf5ff',
    summary: '갑상샘 기능항진증(합성 억제 · 수술 전처리 · 방사성 파괴) 및 기능저하증 호르몬 보충',
    anchor: { x: 200, y: 124 },
    zoomOrigin: '50% 21%'
  },
  {
    id: 'lungs',
    name: '폐 & 기관지',
    enName: 'Lungs & Bronchi',
    color: '#06b6d4',
    softBg: '#ecfeff',
    summary: '천식·COPD(기관지 확장 · 기도 항염증 · 표적항체), 진해·거담제, 1·2차 항결핵제, 폐고혈압',
    anchor: { x: 242, y: 196 },
    zoomOrigin: '58% 33%'
  },
  {
    id: 'heart',
    name: '심장',
    enName: 'Heart',
    color: '#ef4444',
    softBg: '#fef2f2',
    summary: '협심증, 베타차단제, 만성·급성 심부전, 심부정맥(Class 1A/1B/1C · 2 · 3 · 4 · 아데노신)',
    anchor: { x: 194, y: 206 },
    zoomOrigin: '48% 34%'
  },
  {
    id: 'vessels',
    name: '혈관 & 혈액',
    enName: 'Vessels & Blood',
    color: '#e11d48',
    softBg: '#fff1f2',
    summary: '승압·쇼크, 항고혈압(RAAS·CCB·혈관확장), 항응고·혈전용해·지혈·항혈소판, 빈혈·조혈인자',
    anchor: { x: 120, y: 222 },
    zoomOrigin: '32% 38%'
  },
  {
    id: 'liver',
    name: '간 & 대사',
    enName: 'Liver & Metabolism',
    color: '#b45309',
    softBg: '#fffbeb',
    summary: '이상지질혈증(스타틴·에제티미브·피브레이트·PCSK9), 간 당생성 억제, 알코올 대사, B·C형 간염',
    anchor: { x: 168, y: 266 },
    zoomOrigin: '42% 45%'
  },
  {
    id: 'stomach',
    name: '위장관',
    enName: 'GI Tract',
    color: '#f59e0b',
    softBg: '#fefce8',
    summary: '위산억제(PPI·P-CAB·H2·제산·점막보호), 위장관운동·완하·지사, 염증성장질환(IBD), 항구토',
    anchor: { x: 222, y: 288 },
    zoomOrigin: '54% 49%'
  },
  {
    id: 'pancreas',
    name: '췌장 (혈당 조절)',
    enName: 'Pancreas',
    color: '#eab308',
    softBg: '#fefce8',
    summary: '식사·기저 인슐린, 인슐린 분비촉진제, 인크레틴(GLP-1 · GIP/GLP-1 · DPP-4), TZD, 당흡수 억제',
    anchor: { x: 212, y: 312 },
    zoomOrigin: '53% 53%'
  },
  {
    id: 'adrenal',
    name: '부신',
    enName: 'Adrenal Gland',
    color: '#d97706',
    softBg: '#fff7ed',
    summary: '글루코코르티코이드(항염증·부신부전), 미네랄코르티코이드, 쿠싱증후군 스테로이드 합성 억제',
    anchor: { x: 164, y: 306 },
    zoomOrigin: '41% 52%'
  },
  {
    id: 'kidney',
    name: '신장 & 방광',
    enName: 'Kidney & Bladder',
    color: '#10b981',
    softBg: '#ecfdf5',
    summary: '세뇨관 부위별 이뇨약(고리·티아지드·알도스테론길항·ENaC·SGLT2·CA·삼투·ADH길항) 및 과민성 방광',
    anchor: { x: 236, y: 334 },
    zoomOrigin: '59% 56%'
  },
  {
    id: 'reproductive',
    name: '생식기관 & 전립선',
    enName: 'Reproductive & Prostate',
    color: '#ec4899',
    softBg: '#fdf2f8',
    summary: '전립선비대증·전립선암·발기부전(PDE-5), 피임·호르몬대체·SERMs·아로마타제억제, 분만·조산 조절',
    anchor: { x: 200, y: 398 },
    zoomOrigin: '50% 66%'
  },
  {
    id: 'bones',
    name: '뼈 & 관절',
    enName: 'Bones & Joints',
    color: '#64748b',
    softBg: '#f1f5f9',
    summary: '골다공증(골흡수억제 · 골형성촉진), 칼슘·부갑상샘, NSAIDs·COX-2, 류마티스 DMARDs, 만성·급성 통풍',
    anchor: { x: 244, y: 495 },
    zoomOrigin: '60% 80%'
  },
  {
    id: 'muscle',
    name: '골격근 & 말초신경',
    enName: 'Muscle & Peripheral Nerves',
    color: '#f97316',
    softBg: '#fff7ed',
    summary: '수술용 신경근차단·역전제, 악성고열증·보툴리늄·중추근이완, 중증근무력증, 유기인 해독, 국소마취',
    anchor: { x: 150, y: 482 },
    zoomOrigin: '38% 78%'
  },
  {
    id: 'systemic',
    name: '전신 감염 & 알레르기',
    enName: 'Infection & Allergy',
    color: '#14b8a6',
    softBg: '#f0fdfa',
    summary: '1·2세대 항히스타민, 계열별 항생제, 항진균제, 항바이러스제(헤르페스·독감·코로나·HIV), 항원충·구충제',
    anchor: { x: 334, y: 150 },
    zoomOrigin: '75% 28%'
  },
  {
    id: 'immune',
    name: '항암 & 면역약리',
    enName: 'Oncology & Immunology',
    color: '#8b5cf6',
    softBg: '#f5f3ff',
    summary: '세포독성 항암제, 표적항암제(TKI·단클론항체), 면역관문억제제(PD-1/CTLA-4), 이식면역억제제',
    anchor: { x: 66, y: 150 },
    zoomOrigin: '22% 28%'
  }
];

window.PHARMA_DRUGS = [
  // ======================== 1. 뇌 & 중추신경계 ========================
  // [진정 · 수면 · 항불안]
  {
    id: 'benzodiazepines',
    name: 'Diazepam, Lorazepam, Midazolam, Alprazolam, Clonazepam',
    korName: '벤조다이아제핀계',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['불안장애 · 공황장애', '뇌전증 중첩증 · 알코올 금단 경련', '수면내시경 · 마취 전 진정(Midazolam)'],
    mechanism: 'GABA-A 수용체에 결합해 염소(Cl⁻) 통로 개방 빈도를 높여 중추신경계를 억제합니다.',
    warning: '졸림·낙상·의존성 주의. 과량투여 시 호흡억제 해독제는 Flumazenil 정맥투여입니다.'
  },
  {
    id: 'flumazenil',
    name: 'Flumazenil',
    korName: '플루마제닐 (벤조다이아제핀 해독제)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['벤조다이아제핀 과량투여 역전', '진정 시술 후 의식 회복'],
    mechanism: 'GABA-A 수용체의 벤조다이아제핀 결합 부위를 경쟁적으로 차단하는 정맥 해독제입니다.',
    warning: '바르비투르산계(Phenobarbital)나 오피오이드 과량투여에는 효과가 없으며, 만성 복용자에게는 금단 경련을 유발할 수 있습니다.'
  },
  {
    id: 'barbiturates',
    name: 'Phenobarbital, Thiopental, Pentobarbital',
    korName: '바르비투르산계',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['난치성 뇌전증 · 신생아 경련(Phenobarbital)', '전신마취 유도 · 뇌압 강하(Thiopental)'],
    mechanism: 'GABA-A 수용체의 염소(Cl⁻) 통로 개방 지속 시간을 연장해 강력한 중추 억제를 유도합니다.',
    warning: '고용량에서 연수 호흡중추를 직접 억제해 치명적이며, Flumazenil로 해독되지 않고 강력한 CYP 효소 유도를 일으킵니다.'
  },
  {
    id: 'z-drugs',
    name: 'Zolpidem, Eszopiclone, Zaleplon',
    korName: '비벤조다이아제핀 수면제 (Z-drugs)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['단기 불면증 (수면 유도)'],
    mechanism: 'GABA-A 수용체의 α1 아형에 선택적으로 결합해 항경련·근이완 작용 없이 수면만 빠르게 유도합니다.',
    warning: '몽유병·수면 중 이상행동 및 의존성 주의. 과량 시 Flumazenil로 역전 가능합니다.'
  },
  {
    id: 'orexin-antagonists',
    name: 'Suvorexant, Lemborexant, Daridorexant',
    korName: '오렉신(Orexin) 수용체 길항 수면제',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['입면 및 수면 유지 장애 불면증'],
    mechanism: '시상하부에서 각성을 유지하는 Orexin A/B 수용체(OX1R·OX2R)를 차단해 각성 스위치를 끕니다.',
    warning: '기면병(Narcolepsy — Orexin 세포 소실 질환) 환자에게는 절대 금기입니다.'
  },
  {
    id: 'melatonin-agonists',
    name: 'Ramelteon, Tasimelteon, 서방형 Melatonin',
    korName: '멜라토닌 수용체 효능 수면제',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['입면 장애 불면증', '시차 · 일주기 리듬 수면장애'],
    mechanism: '시신경 교차위핵(SCN)의 MT1·MT2 수용체를 활성화해 생체 일주기 수면 리듬을 정상화합니다.',
    warning: '의존성·금단 증상이 거의 없으나, CYP1A2 억제제(Fluvoxamine) 병용 시 Ramelteon 농도가 50배 이상 급증합니다.'
  },
  {
    id: 'buspirone',
    name: 'Buspirone, Tandospirone',
    korName: '세로토닌 5-HT1A 항불안제',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정 · 수면 · 항불안',
    treats: ['범불안장애 (GAD)'],
    mechanism: '뇌 5-HT1A 수용체 부분 효능약으로 작용해 졸림·근이완·의존성 없이 만성 불안을 조절합니다.',
    warning: '약효 발현까지 1~2주 이상 걸리므로 급성 공황발작 응급 완화용으로는 적합하지 않습니다.'
  },

  // [항경련약 (뇌전증)]
  {
    id: 'seizure-sodium',
    name: 'Carbamazepine, Oxcarbazepine, Phenytoin, Lacosamide',
    korName: '소듐통로 차단 항경련제 (국소발작)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련제 (뇌전증)',
    treats: ['국소(부분발현) 발작 1차 치료', '삼차신경통(Carbamazepine)'],
    mechanism: '전압작동 소듐(Na⁺) 통로의 불활성화 상태를 안정화해 신경세포의 고빈도 반복 발화를 차단합니다.',
    warning: 'Phenytoin(잇몸 비대·안구진탕)·Carbamazepine(SJS 피부반응·무과립구증·강력한 CYP 유도) 주의.'
  },
  {
    id: 'seizure-broad',
    name: 'Valproate, Lamotrigine, Levetiracetam, Topiramate, Zonisamide',
    korName: '광범위 항경련제',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련제 (뇌전증)',
    treats: ['전신 강직간대발작 · 근간대발작', '양극성장애 조증 · 편두통 예방(Valproate, Topiramate)'],
    mechanism: 'Na⁺/Ca²⁺ 통로 억제, GABA 농도 증가(Valproate), 시냅스 소포 SV2A 결합(Levetiracetam) 등으로 국소·전신 발작을 모두 억제합니다.',
    warning: 'Valproate는 신경관 결손 기형 위험으로 가임기·임신부 금기! Lamotrigine은 서서히 증량하지 않으면 스티븐스-존슨 증후군 위험.'
  },
  {
    id: 'seizure-absence',
    name: 'Ethosuximide',
    korName: '전신소발작 특화제 (에토숙시미드)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련제 (뇌전증)',
    treats: ['소아 전신소발작 (결신발작, Absence seizure) 1차약'],
    mechanism: '시상(thalamus) 신경세포의 저역치 T-형 칼슘(Ca²⁺) 통로를 선택적으로 차단합니다.',
    warning: '결신발작에만 특화되어 있으며 전신 강직간대발작은 막지 못합니다.'
  },
  {
    id: 'gabapentinoids',
    name: 'Gabapentin, Pregabalin',
    korName: '가바펜티노이드 (신경병증 통증 · 보조 항경련)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련제 (뇌전증)',
    treats: ['당뇨병성 · 대상포진 후 신경병증 통증', '섬유근육통', '국소발작 부가요법'],
    mechanism: 'GABA 수용체가 아닌 시냅스 전 전압작동 칼슘통로(α2δ 소단위)에 결합해 흥분성 신경전달물질 유리를 줄입니다.',
    warning: '어지럼증·졸림·말초부종 주의 및 신기능에 따른 용량 조절이 필요합니다.'
  },
  {
    id: 'seizure-syndromes',
    name: 'Vigabatrin (영아연축) · Cannabidiol, Stiripentol (드라베) · Perampanel (AMPA 차단)',
    korName: '희귀 · 난치 뇌전증 증후군 치료제',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련제 (뇌전증)',
    treats: ['영아연축(Vigabatrin)', '드라베 · 레녹스-가스토 증후군(Cannabidiol)', '난치성 발작(Perampanel)'],
    mechanism: 'GABA 전이효소 비가역 억제(Vigabatrin) 또는 흥분성 AMPA 글루타메이트 수용체 차단(Perampanel)으로 난치 발작을 조절합니다.',
    warning: 'Vigabatrin은 비가역적 시야 협착 부작용이 있어 정기 시야 검사가 필수입니다.'
  },

  // [파킨슨병 · 치매]
  {
    id: 'levodopa-carbidopa',
    name: 'Levodopa + Carbidopa (Sinemet), Benserazide 복합제',
    korName: '레보도파 복합제 (파킨슨 표준)',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['파킨슨병 운동 증상(서동 · 경직 · 진전) 가장 강력한 개선'],
    mechanism: 'Carbidopa가 BBB 밖 말초에서 탈탄산효소를 억제해 Levodopa가 중추로 들어가 도파민으로 전환되도록 돕습니다.',
    warning: '말초 오심·부정맥을 줄여주나, 장기 복용 시 약효 소진(wearing-off)과 이상운동증(dyskinesia)이 발생합니다.'
  },
  {
    id: 'parkinson-dopamine-agonists',
    name: 'Pramipexole, Ropinirole, Rotigotine, Apomorphine',
    korName: '비맥각계 도파민 수용체 효능약',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['초기 파킨슨병', '하지불안증후군(Pramipexole, Ropinirole)'],
    mechanism: '선조체의 도파민 D2/D3 수용체를 직접 자극해 도파민 신경 소실을 보완합니다.',
    warning: '주간 돌발 수면, 환각, 기립성 저혈압, 도박·과소비 등 충동조절장애 주의.'
  },
  {
    id: 'parkinson-maob',
    name: 'Selegiline, Rasagiline, Safinamide',
    korName: 'MAO-B 선택적 억제약',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['초기 파킨슨병 단독 · 레보도파 보조요법'],
    mechanism: '뇌에서 도파민을 선택적으로 분해하는 MAO-B 효소를 억제해 시냅스 도파민 농도를 유지합니다.',
    warning: '고용량에서 비선택적 억제 시 티라민 함유 음식(숙성 치즈·와인·소시지)과 악성고혈압(치즈 반응) 주의!'
  },
  {
    id: 'parkinson-comt',
    name: 'Entacapone, Opicapone, Tolcapone',
    korName: 'COMT 억제약',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['레보도파 복용 중 약효 소진(wearing-off) 완화'],
    mechanism: '말초에서 Levodopa를 3-O-methyldopa로 무효화하는 COMT 효소를 차단해 Levodopa 반감기를 늘립니다.',
    warning: '단독으로는 파킨슨 효과가 없으며, Tolcapone은 중증 간부전 위험으로 간질환 환자 금기입니다.'
  },
  {
    id: 'parkinson-anticholinergics',
    name: 'Benztropine, Trihexyphenidyl, Biperiden',
    korName: '중추 항콜린 파킨슨약',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['파킨슨병 떨림(진전) 완화', '항정신병약 유발 추체외로 증상(급성 근긴장이상)'],
    mechanism: '선조체에서 상대적으로 과활성화된 무스카린 콜린 수용체를 차단해 도파민-아세틸콜린 균형을 맞춥니다.',
    warning: '고령자에서 인지저하·섬망·요폐·변비·녹내장 악화를 유발하므로 노인 환자는 피합니다.'
  },
  {
    id: 'dementia-achei',
    name: 'Donepezil, Rivastigmine, Galantamine',
    korName: '알츠하이머 AChE 억제제',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['경증~중증 알츠하이머 치매', '파킨슨병 치매(Rivastigmine)'],
    mechanism: '중추신경계 아세틸콜린 분해효소(AChE)를 가역적으로 억제해 대뇌 피질·해마의 콜린성 기억 회로를 보강합니다.',
    warning: '오심·설사·식욕부진 및 미주신경 자극에 의한 서맥·실신 주의.'
  },
  {
    id: 'memantine',
    name: 'Memantine',
    korName: '메만틴 (알츠하이머 NMDA 길항제)',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨병 · 치매',
    treats: ['중등도~중증 알츠하이머 치매 (단독 또는 Donepezil 병용)'],
    mechanism: '과도하게 열린 NMDA 글루타메이트 수용체를 비경쟁적으로 차단해 칼슘 과유입에 의한 신경세포 흥분독성을 막습니다.',
    warning: '어지럼증·두통·혼란 가능하며 중증 신장애 시 감량합니다.'
  },

  // [조현병 · 양극성장애 · 우울증]
  {
    id: 'antipsychotics-1st',
    name: 'Haloperidol, Chlorpromazine, Fluphenazine',
    korName: '1세대(정형) 항정신병약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['조현병 양성 증상(환각 · 망상)', '급성 섬망 · 초조 흥분'],
    mechanism: '중뇌변연계의 도파민 D2 수용체를 강하게 차단해 양성 정신병 증상을 억제합니다.',
    warning: '흑질선조체·결절누두 경로까지 차단해 추체외로 증상(EPS)·지발성 이상운동증·고프로락틴혈증 위험이 큽니다.'
  },
  {
    id: 'antipsychotics-2nd',
    name: 'Risperidone, Olanzapine, Quetiapine, Clozapine, Aripiprazole',
    korName: '2세대(비정형) 항정신병약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['조현병 1차 치료 (양성 · 음성 증상)', '양극성장애 · 우울증 부가요법'],
    mechanism: '세로토닌 5-HT2A 차단과 도파민 D2 차단(Aripiprazole은 D2 부분효능)을 병행해 추체외로 부작용을 낮췄습니다.',
    warning: '체중 증가·당뇨·고지혈증 대사증후군 주의! 치료저항성 조현병 약물 Clozapine은 무과립구증 때문에 정기 백혈구 검사가 필수입니다.'
  },
  {
    id: 'lithium',
    name: 'Lithium carbonate',
    korName: '리튬 (양극성장애 기분안정제)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['양극성장애 유지 및 급성 조증 1차 치료', '자살 위험 감소'],
    mechanism: '이노시톨 모노포스파타제 및 GSK-3 억제를 통해 신경세포 내 과도한 2차 전령 신호를 안정화합니다.',
    warning: '치료역이 매우 좁음! 부작용: 손떨림, 갑상샘저하증, 신원성 요붕증(ADH 길항), 이뇨제(티아지드)·NSAIDs 병용 시 리튬 독성 급증.'
  },
  {
    id: 'ssri',
    name: 'Escitalopram, Fluoxetine, Sertraline, Paroxetine, Fluvoxamine',
    korName: '선택적 세로토닌 재흡수 억제제 (SSRI)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['주요우울장애 1차약', '불안 · 공황 · 강박 · 외상후스트레스장애', '폭식증(Fluoxetine)'],
    mechanism: '시냅스 전 세로토닌 수송체(SERT)만 선택적으로 차단해 세로토닌 신경전달을 증강합니다.',
    warning: '성기능장애·초기 위장장애·불면 가능. MAO 억제제와 병용 시 치명적인 세로토닌 증후군(고열·근강직) 발생 금기!'
  },
  {
    id: 'snri',
    name: 'Duloxetine, Venlafaxine, Desvenlafaxine, Milnacipran',
    korName: '세로토닌 · 노르에피네프린 재흡수 억제제 (SNRI)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['우울장애 · 범불안장애', '당뇨병성 신경병증 통증 · 섬유근육통(Duloxetine, Milnacipran)'],
    mechanism: '세로토닌(5-HT)과 노르에피네프린(NE) 재흡수를 동시에 억제해 우울감과 만성 하행성 통증을 함께 조절합니다.',
    warning: '노르에피네프린 증가로 인한 혈압 상승·발한·빈맥 및 갑작스러운 중단 증후군 주의.'
  },
  {
    id: 'tca',
    name: 'Amitriptyline, Nortriptyline, Imipramine, Clomipramine',
    korName: '삼환계 항우울제 (TCA)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['난치성 우울증 · 강박장애(Clomipramine)', '만성 신경병증 통증 · 편두통 예방(Amitriptyline)'],
    mechanism: '5-HT·NE 재흡수를 차단하나 H1·무스카린·α1 수용체까지 비선택적으로 차단합니다.',
    warning: '구갈·변비·요폐(항콜린), 졸림(H1), 기립성 저혈압(α1)이 흔하며, 과량 복용 시 심실부정맥(QRS 연장 → 중탄산나트륨 투여) 위험!'
  },
  {
    id: 'atypical-antidepressants',
    name: 'Bupropion (NDRI) · Mirtazapine (α2 길항) · Trazodone, Vortioxetine',
    korName: '비정형 항우울제 (부프로피온 · 미르타자핀 등)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['우울증 (성기능장애 회피)', '금연 보조(Bupropion)', '식욕부진·불면 동반 우울증(Mirtazapine)'],
    mechanism: 'Bupropion은 도파민·NE 재흡수 억제, Mirtazapine은 α2 차단으로 NE/5-HT 방출 증가, Trazodone은 5-HT2A 차단을 유도합니다.',
    warning: 'Bupropion은 성기능장애·체중증가가 없으나 발작 역치를 낮추므로 뇌전증·거식증·폭식증 환자 금기!'
  },
  {
    id: 'esketamine-maoi',
    name: 'Esketamine (비강분무 NMDA 차단) · Phenelzine, Tranylcypromine (MAOI)',
    korName: '치료저항성 우울증 특화제 (에스케타민 · MAOI)',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '조현병 · 기분장애 · 우울증',
    treats: ['치료저항성 주요우울장애 · 급성 자살사고(Esketamine)', '비정형 우울증(MAOI)'],
    mechanism: 'Esketamine은 NMDA 수용체 차단으로 시냅스 가소성을 수 시간 내 회복시키고, MAOI는 모노아민 분해효소를 비가역 억제합니다.',
    warning: 'Esketamine은 해리 증상·일시적 혈압 상승 모니터링 필요. MAOI는 티라민 식이 제한 및 SSRI 병용 절대 금기.'
  },

  // [마취 · 중추진통 · 편두통 · 중독]
  {
    id: 'inhalation-anesthetics',
    name: 'Sevoflurane, Desflurane, Isoflurane, Nitrous oxide (N₂O)',
    korName: '흡입 전신마취약',
    organ: 'brain',
    quizGroup: 'anesthetic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['수술 중 전신마취 유지', '소아 마스크 마취 유도(Sevoflurane)'],
    mechanism: '폐포를 통해 혈액·뇌로 확산되어 GABA-A·Glycine 억제 수용체를 증강하고 의식과 반사를 소실시킵니다.',
    warning: '유전적 소인이 있는 환자에서 할로탄·세보플루란 등 휘발성 마취제는 악성고열증(치료: Dantrolene)을 유발할 수 있습니다.'
  },
  {
    id: 'iv-anesthetics',
    name: 'Propofol, Etomidate, Ketamine, Remimazolam',
    korName: '정맥 전신마취약',
    organ: 'brain',
    quizGroup: 'anesthetic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['빠른 전신마취 유도', '중환자실 · 내시경 진정(Propofol)'],
    mechanism: 'Propofol·Etomidate는 GABA-A 수용체를 활성화하고, Ketamine은 NMDA 수용체를 차단해 해리성 마취와 진통을 유도합니다.',
    warning: 'Propofol은 저혈압·호흡억제 주의, Etomidate는 혈역학적으로 안정적이나 부신 코르티솔 합성을 억제합니다.'
  },
  {
    id: 'opioids-strong',
    name: 'Morphine, Fentanyl, Remifentanil, Oxycodone, Hydromorphone, Methadone',
    korName: '강한 오피오이드 마약성 진통약',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['중증 수술 후 통증 · 암성 통증', '오피오이드 의존 유지치료(Methadone)'],
    mechanism: '중추·척수의 μ(뮤) 오피오이드 수용체에 결합해 K⁺ 유출 증가 및 Ca²⁺ 유입 감소로 통증 전달을 강력히 차단합니다.',
    warning: '3대 징후(혼수·호흡억제·바늘구멍 축동) 주의! 변비에는 내성이 생기지 않으며, 급성 과량 시 Naloxone으로 해독합니다.'
  },
  {
    id: 'opioids-moderate-mixed',
    name: 'Tramadol, Tapentadol (복합 기전) · Buprenorphine, Nalbuphine (부분효능·혼합)',
    korName: '중등도 · 부분효능 오피오이드 진통약',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['중등도 급·만성 통증(Tramadol)', '통증 및 오피오이드 중독 치료(Buprenorphine)'],
    mechanism: 'Tramadol은 약한 μ 효능 + 5-HT/NE 재흡수 억제 이중 작용을 하며, Buprenorphine은 μ 부분효능약으로 호흡억제 천장효과가 있습니다.',
    warning: 'Tramadol은 경련 역치를 낮추고 SSRI 병용 시 세로토닌 증후군 주의.'
  },
  {
    id: 'naloxone',
    name: 'Naloxone',
    korName: '날록손 (급성 오피오이드 해독제)',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '마취 · 중추진통 · 편두통',
    treats: ['급성 마약성 진통제 · 헤로인·펜타닐 과량 호흡억제 응급 역전'],
    mechanism: '중추 μ·κ·δ 오피오이드 수용체를 경쟁적으로 차단해 1~2분 내 호흡과 의식을 회복시킵니다.',
    warning: '반감기가 짧아(30~90분) 펜타닐·메타돈 중독에서는 약효 소실 후 재차 호흡억제가 올 수 있어 반복 투여·관찰이 필수입니다.'
  },
  {
    id: 'triptans',
    name: 'Sumatriptan, Zolmitriptan, Rizatriptan, Naratriptan (~triptan)',
    korName: '트립탄계 (급성 편두통 특이 치료제)',
    organ: 'brain',
    quizGroup: 'migraine',
    category: '마취 · 중추진통 · 편두통',
    treats: ['중등도~중증 급성 편두통 발작', '군발두통(Sumatriptan)'],
    mechanism: '뇌혈관과 삼차신경 말단의 5-HT1B/1D 수용체를 자극해 확장된 뇌혈관을 수축시키고 CGRP 분비를 억제합니다.',
    warning: '관상동맥 수축 위험이 있어 협심증·심근경색 병력자 및 조절되지 않는 고혈압 환자에서는 금기입니다.'
  },
  {
    id: 'cgrp-migraine',
    name: 'Galcanezumab, Fremanezumab, Erenumab (항체) · Rimegepant, Atogepant (경구)',
    korName: 'CGRP 표적 편두통 예방 · 치료제',
    organ: 'brain',
    quizGroup: 'migraine',
    category: '마취 · 중추진통 · 편두통',
    treats: ['만성 · 삽화성 편두통 예방', '심혈관 위험 환자의 급성 편두통(~gepant)'],
    mechanism: '편두통 통증 유발의 핵심 신경펩티드인 CGRP 또는 그 수용체를 직접 차단합니다.',
    warning: '트립탄과 달리 직접적인 혈관 수축 작용이 없어 심혈관 부담이 적습니다.'
  },
  {
    id: 'cns-stimulants',
    name: 'Methylphenidate, Amphetamine (중추각성) · Atomoxetine (비각성) · Modafinil',
    korName: 'ADHD · 기면병 각성 치료제',
    organ: 'brain',
    quizGroup: 'adrenergic',
    category: '각성 · 중독 조절',
    treats: ['주의력결핍 과잉행동장애(ADHD)', '기면병 주간 과다졸림(Modafinil)'],
    mechanism: '전두엽 시냅스의 도파민·노르에피네프린 재흡수를 억제(Methylphenidate, Atomoxetine)하거나 유리를 촉진합니다.',
    warning: '식욕저하·성장 지연·불면·빈맥 모니터링. Atomoxetine은 비향정신성 선택적 NE 재흡수 억제제입니다.'
  },
  {
    id: 'alcohol-craving',
    name: 'Naltrexone (오피오이드 길항) · Acamprosate (NMDA/GABA 조절)',
    korName: '알코올 의존증 갈망 억제약',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '각성 · 중독 조절',
    treats: ['알코올 사용장애 금주 유지 및 재발 감소'],
    mechanism: '뇌 보상회로의 오피오이드 쾌감을 차단(Naltrexone)하거나 금주 후 글루타메이트 과흥분을 안정화(Acamprosate)합니다.',
    warning: 'Naltrexone은 간독성 확인이 필요하며, 신장 배설되는 Acamprosate는 간질환 환자에게도 안전합니다.'
  },

  // [시상하부 · 뇌하수체 · 신경독소]
  {
    id: 'gh-igf1',
    name: 'Somatropin (재조합 GH), Mecasermin (재조합 IGF-1)',
    korName: '성장호르몬 & IGF-1 보충제',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 · 신경독소',
    treats: ['소아 저신장 · 성장호르몬 결핍증', 'GH 수용체 결손 저신장(Mecasermin)'],
    mechanism: '성장호르몬 수용체 또는 IGF-1 수용체를 활성화해 연골·뼈 성장과 단백질 동화작용을 촉진합니다.',
    warning: 'Mecasermin은 인슐린 유사 작용으로 저혈당을 유발하므로 투여 전후 탄수화물 섭취가 필요합니다.'
  },
  {
    id: 'acromegaly-somatostatin',
    name: 'Octreotide, Lanreotide (소마토스타틴 유도체) · Pegvisomant (GH 수용체 길항)',
    korName: '말단비대증 · 분비억제 치료제',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 · 신경독소',
    treats: ['말단비대증 (GH 과잉)', '신경내분비종양 · 식도정맥류 출혈(Octreotide)'],
    mechanism: 'Octreotide는 GH·인슐린·위장관 호르몬 분비를 억제하고, Pegvisomant는 말초 GH 수용체를 직접 차단합니다.',
    warning: 'Octreotide는 담낭 수축 저하로 담석·지방변증·비타민 B12 결핍 주의. Pegvisomant는 뇌하수체 샘종 크기 추적 필요.'
  },
  {
    id: 'prolactin-inhibitors',
    name: 'Cabergoline, Bromocriptine, Quinagolide',
    korName: '고프로락틴혈증 도파민 효능약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 · 신경독소',
    treats: ['프로락틴 분비 뇌하수체 선종 (무월경 · 유즙누출 · 불임 1차 치료)'],
    mechanism: '뇌하수체 전엽의 도파민 D2 수용체를 자극해 프로락틴 분비와 종양 크기를 강력하게 줄입니다.',
    warning: 'Cabergoline이 반감기가 길고(주 1~2회) 내약성이 가장 우수합니다. 오심·기립성 저혈압 주의.'
  },
  {
    id: 'gnrh-modulators',
    name: 'Leuprolide, Goserelin, Triptorelin (~relin) · Cetrorelix, Degarelix (~relix)',
    korName: 'GnRH 유도체 & 수용체 길항약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 · 신경독소',
    treats: ['중추성 성조숙증 · 자궁내막증 · 전립선암 · 유방암', '시험관시술 조기배란 억제(~relix)'],
    mechanism: '~relin을 지속 투여하면 뇌하수체 GnRH 수용체가 탈감작되어 성호르몬이 억제되고, ~relix는 초기 급증(flare) 없이 즉시 차단합니다.',
    warning: '~relin 투여 첫 1~2주에는 일시적 호르몬 급증(flare) 현상이 나타날 수 있습니다.'
  },
  {
    id: 'desmopressin',
    name: 'Desmopressin (DDAVP)',
    korName: '데스모프레신 (항이뇨호르몬 V2 효능약)',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부 · 뇌하수체 · 신경독소',
    treats: ['중추성 요붕증', '소아 일차성 야뇨증', '경증 A형 혈우병 · 폰빌레브란트병 지혈'],
    mechanism: '신장 집합관 바소프레신 V2 수용체를 선택 자극해 수분 재흡수를 늘리고, 혈관내피에서 vWF·제8응고인자 방출을 촉진합니다.',
    warning: '취침 전 과도한 수분 섭취와 병용 시 수분 중독(저나트륨혈증·두통·경련) 위험!'
  },
  {
    id: 'neurotoxins',
    name: 'TTX(복어독), Apamin(꿀벌독), Conotoxin, α-Bungarotoxin, Picrotoxin, Strychnine',
    korName: '이온통로 · 수용체 표준 천연 신경독소',
    organ: 'brain',
    quizGroup: 'toxin',
    category: '시상하부 · 뇌하수체 · 신경독소',
    treats: ['신경생리학 · 약리학 표적 규명 표준 물질'],
    mechanism: '전압작동 Na⁺(TTX 차단·BTX 개방), K⁺(Apamin), Ca²⁺(Conotoxin) 통로 및 nAChR(α-Bungarotoxin), GABA-A(Picrotoxin), 척수 Glycine(Strychnine) 수용체를 특이 차단합니다.',
    warning: '시험 핵심: TTX=Na⁺ 차단(마비), Strychnine=Glycine 차단(강직 경련), Picrotoxin=GABA-A 차단!'
  },

  // ======================== 2. 눈 (안과) ========================
  {
    id: 'eye-prostaglandins',
    name: 'Latanoprost, Bimatoprost, Travoprost, Tafluprost',
    korName: '프로스타글란딘 F2α 점안제 (녹내장 1차)',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 (방수 배출 촉진)',
    treats: ['개방각 녹내장 · 고안압증 1차 치료', '속눈썹 빈모증(Bimatoprost)'],
    mechanism: '포도막공막 경로를 이완시켜 눈 속 방수 유출을 강력하게 증가시켜 안압을 낮춥니다.',
    warning: '1일 1회 저녁 점안. 홍채 갈색 색소 침착, 속눈썹 길어짐, 눈 주위 지방 위축 부작용 가능.'
  },
  {
    id: 'eye-pilocarpine',
    name: 'Pilocarpine',
    korName: '필로카르핀 (축동 · 분비촉진 콜린효능약)',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 (방수 배출 촉진)',
    treats: ['급성 폐쇄각 녹내장', '쇼그렌증후군 · 방사선 치료 후 구강건조증(경구)'],
    mechanism: '무스카린 M3 수용체를 직접 자극해 홍채 괄약근·모양체근을 수축시켜 섬유주 방수 배출로를 엽니다.',
    warning: '축동으로 인한 야간 시력 저하·근시성 조절 경련 및 전신 발한·타액 증가 가능.'
  },
  {
    id: 'eye-alpha2',
    name: 'Brimonidine, Apraclonidine',
    korName: '안과용 α2 수용체 효능 점안제',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 (방수 생성 억제)',
    treats: ['개방각 녹내장 · 레이저 시술 후 안압 상승 예방'],
    mechanism: '섬모체 상피의 α2 수용체를 자극해 방수 생성을 억제하고 포도막공막 배출도 일부 증가시킵니다.',
    warning: '알레르기 결막염이 흔하며, 영유아에서는 중추 침투로 무호흡·기면을 유발할 수 있어 2세 미만 금기입니다.'
  },
  {
    id: 'eye-beta-cai',
    name: 'Timolol, Betaxolol (β 차단) · Dorzolamide, Brinzolamide (국소 CA 억제)',
    korName: '베타차단 & 탄산탈수효소 억제 점안제',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '녹내장 (방수 생성 억제)',
    treats: ['개방각 녹내장 (단독 또는 복합 점안제)'],
    mechanism: '섬모체의 β 수용체 또는 탄산탈수효소(CA)를 차단해 방수 생성 자체를 줄여 안압을 낮춥니다.',
    warning: 'Timolol 점안액도 비루관으로 전신 흡수되어 천식 악화·서맥을 일으킬 수 있으므로 천식 환자 주의(β1 선택 Betaxolol이 더 안전).'
  },
  {
    id: 'eye-mydriatics',
    name: 'Tropicamide, Cyclopentolate, Atropine 점안액',
    korName: '항무스카린 산동 · 조절마비 점안제',
    organ: 'eye',
    quizGroup: 'eye-glaucoma',
    category: '안저검사 · 산동제',
    treats: ['망막 · 안저 검사용 동공 확장(Tropicamide)', '소아 굴절검사 · 포도막염 유착 방지'],
    mechanism: '홍채 괄약근과 모양체근의 무스카린 수용체를 차단해 산동(동공 확장)과 조절마비를 유도합니다.',
    warning: '전방각이 좁은 환자에서는 방수 배출로를 막아 급성 폐쇄각 녹내장 발작을 유발할 수 있으므로 금기!'
  },

  // ======================== 3. 갑상샘 ========================
  {
    id: 'methimazole',
    name: 'Methimazole, Carbimazole',
    korName: '메티마졸 (항갑상샘 표준 1차약)',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 기능항진증',
    treats: ['그레이브스병 · 갑상샘 기능항진증 1차 약물치료'],
    mechanism: '갑상샘 과산화효소(TPO)를 억제해 요오드 유기화와 호르몬(T3/T4) 합성을 차단합니다.',
    warning: '1일 1회 복용. 드물게 치명적인 무과립구증(갑작스러운 발열·인후통 시 즉시 중단 및 백혈구 검사!)과 담즙정체 황달 주의.'
  },
  {
    id: 'ptu',
    name: 'Propylthiouracil (PTU)',
    korName: '프로필티오우라실 (임신 초기 · 갑상샘 위기)',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 기능항진증',
    treats: ['임신 초기(1삼분기) 갑상샘 항진증', '갑상샘 위기(Thyroid storm) 응급 치료'],
    mechanism: 'TPO 합성 억제에 더해, 말초 조직에서 T4가 활성형 T3로 전환(5\'-탈요오드효소)되는 것까지 차단합니다.',
    warning: '임신 1삼분기에는 기형 위험이 적은 PTU를 우선 사용하나, 중증 간부전 위험이 있어 일반 환자 1차약으로는 Methimazole을 씁니다.'
  },
  {
    id: 'lugol-iodide',
    name: 'Lugol 용액, 포화 요오드화칼륨 (SSKI)',
    korName: '고농도 무기 요오드화물',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 기능항진증',
    treats: ['갑상샘 절제술 전처리', '갑상샘 위기 급성 호르몬 방출 차단'],
    mechanism: '고농도 요오드 투여 시 일시적으로 호르몬 합성과 분비를 급격히 멈추고(Wolff-Chaikoff 효과) 갑상샘 크기·혈류를 줄입니다.',
    warning: '갑상샘 위기에서는 요오드가 새 호르몬 원료로 쓰이지 않도록 항갑상샘제(PTU) 투여 1시간 뒤에 투여합니다.'
  },
  {
    id: 'radioactive-iodine',
    name: '방사성 요오드 (¹³¹I)',
    korName: '방사성 요오드 치료제',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 기능항진증',
    treats: ['재발성 그레이브스병 근치', '분화 갑상샘암 수술 후 잔여조직 제거'],
    mechanism: '갑상샘 여포세포에 선택적으로 섭취된 뒤 베타(β) 방사선을 방출해 과기능 조직을 비수술적으로 파괴합니다.',
    warning: '태아·영아 갑상샘을 영구 파괴하므로 임신부·수유부에서는 절대 금기입니다! 치료 후 영구 갑상샘저하증이 흔합니다.'
  },
  {
    id: 'levothyroxine',
    name: 'Levothyroxine (T4), Liothyronine (T3)',
    korName: '갑상샘 호르몬 보충제 (레보티록신)',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 기능저하증',
    treats: ['갑상샘 기능저하증 · 하시모토 갑상샘염', '점액수종 혼수', '갑상샘암 수술 후 TSH 억제'],
    mechanism: '체내에서 T3로 전환되어 핵 내 갑상샘 호르몬 수용체를 활성화하고 기초대사율을 정상화합니다.',
    warning: '아침 공복 단독 복용(철분·칼슘·제산제가 흡수 방해). 과량 시 심방세동·협심증 악화·골다공증 위험.'
  },

  // ======================== 4. 폐 & 기관지 ========================
  {
    id: 'saba-asthma',
    name: 'Albuterol (Salbutamol), Terbutaline',
    korName: '속효성 β2 효능약 (SABA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD 기관지확장',
    treats: ['급성 천식 발작 · 기관지경련 응급 완화', '운동 유발성 기관지수축 예방'],
    mechanism: '기관지 평활근 β2 수용체를 선택 자극해 cAMP를 높여 3~5분 내 기도를 이완시킵니다.',
    warning: '손떨림·빈맥·저칼륨혈증 가능. 천식에서 항염증제(ICS) 없이 SABA만 과다 사용하면 사망 위험이 증가합니다.'
  },
  {
    id: 'laba-asthma',
    name: 'Salmeterol, Formoterol, Vilanterol, Indacaterol',
    korName: '지속성 β2 효능약 (LABA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD 기관지확장',
    treats: ['천식 유지 치료 (ICS+LABA 복합흡입기)', 'COPD 장기 기관지 확장'],
    mechanism: '친유성 측쇄로 β2 수용체에 오래 머물며 12~24시간 지속적인 기관지 확장을 유지합니다(Formoterol은 발현도 빠름).',
    warning: '천식 환자에게 ICS 없이 LABA 단독 투여는 천식 관련 중증 악화 위험으로 금기입니다.'
  },
  {
    id: 'lama-asthma',
    name: 'Tiotropium, Umeclidinium, Aclidinium (LAMA) · Ipratropium (SAMA)',
    korName: '흡입 항무스카린 기관지확장제 (LAMA · SAMA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD 기관지확장',
    treats: ['COPD 핵심 유지 치료', '중증 천식 추가 유지 · 급성 발작 병용(Ipratropium)'],
    mechanism: '기도 평활근의 M3 무스카린 수용체를 차단해 미주신경(부교감)에 의한 기관지 수축과 점액 분비를 막습니다.',
    warning: '4급 암모늄 구조라 혈액뇌장벽(BBB)을 통과하지 않아 전신 항콜린 부작용이 거의 없습니다(구강건조·배뇨곤란 주의).'
  },
  {
    id: 'theophylline-pde4',
    name: 'Theophylline, Aminophylline (메틸잔틴) · Roflumilast (PDE-4 억제)',
    korName: '메틸잔틴 & PDE-4 억제제',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 · COPD 기관지확장',
    treats: ['만성 기관지염 동반 중증 COPD 악화 감소(Roflumilast)', '천식 · COPD 보조(Theophylline)'],
    mechanism: '세포 내 PDE 효소를 억제해 cAMP를 증가시키고, Theophylline은 아데노신 수용체도 길항해 기관지를 이완합니다.',
    warning: 'Theophylline은 치료역이 좁아 혈중농도 상승 시 오심·빈맥·경련 위험! Roflumilast는 설사·체중감소 주의.'
  },
  {
    id: 'asthma-ics',
    name: 'Budesonide, Fluticasone, Beclometasone, Ciclesonide',
    korName: '흡입 코르티코스테로이드 (ICS)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 기도 항염증',
    treats: ['모든 단계 지속성 천식의 가장 근본적인 1차 항염증 유지 치료'],
    mechanism: '기도 점막에서 호산구 침윤과 염증성 사이토카인 전사를 억제하고 β2 수용체 감수성을 회복시킵니다.',
    warning: '구강 칸디다증(아구창)과 쉰 목소리(발성장애) 예방을 위해 흡입 직후 반드시 물로 가글 후 뱉어야 합니다!'
  },
  {
    id: 'asthma-leukotriene',
    name: 'Montelukast, Pranlukast, Zafirlukast (LTD4 길항) · Zileuton (5-LOX 억제)',
    korName: '류코트리엔 조절제',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 기도 항염증',
    treats: ['알레르기 비염 동반 천식', '아스피린 악화 호흡기질환(AERD)', '소아 경증 천식 경구 유지'],
    mechanism: '시스테인일 류코트리엔 수용체(CysLT1)를 차단하거나 합성을 막아 기도 부종·점액 분비·기관지 수축을 억제합니다.',
    warning: 'Montelukast 복용 중 드물게 수면장애·악몽·우울 등 신경정신과적 부작용 여부를 확인합니다.'
  },
  {
    id: 'asthma-biologics',
    name: 'Omalizumab (IgE) · Mepolizumab, Reslizumab (IL-5) · Benralizumab (IL-5R) · Dupilumab (IL-4Rα)',
    korName: '중증 천식 생물학적 표적항체',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 기도 항염증',
    treats: ['고용량 흡입제로 조절되지 않는 중증 알레르기성 · 호산구성 천식'],
    mechanism: '알레르기 IgE 항체 또는 제2형 호산구 염증 사이토카인(IL-5, IL-4/IL-13) 경로를 표적 중화합니다.',
    warning: '경구 스테로이드 의존도를 낮추고 중증 악화 빈도를 크게 줄입니다.'
  },
  {
    id: 'antitussives',
    name: 'Dextromethorphan, Codeine, Dihydrocodeine, Levodropropizine',
    korName: '진해제 (기침 억제약)',
    organ: 'lungs',
    quizGroup: 'cough-mucus',
    category: '진해 · 거담 · 결핵 · 폐고혈압',
    treats: ['감기 · 기관지염의 괴로운 마른 기침 억제'],
    mechanism: '연수 기침 중추의 역치를 높이거나(Dextromethorphan, Codeine) 말초 기도 감각신경을 진정(Levodropropizine)시킵니다.',
    warning: 'Dextromethorphan은 오피오이드 이성질체이나 마약성 진통·중독이 거의 없습니다(고용량 SSRI 병용 시 세로토닌 증후군 주의).'
  },
  {
    id: 'mucolytics',
    name: 'Acetylcysteine (NAC), Ambroxol, Bromhexine, Erdosteine',
    korName: '거담제 · 점액용해제',
    organ: 'lungs',
    quizGroup: 'cough-mucus',
    category: '진해 · 거담 · 결핵 · 폐고혈압',
    treats: ['끈끈한 객담(가래) 배출 촉진', '아세트아미노펜 급성 간독성 해독(NAC)'],
    mechanism: 'NAC는 점액 당단백질의 이황화 결합(-S-S-)을 끊어 가래 점도를 낮추고, 간에서는 글루타치온을 보충해 NAPQI를 해독합니다.',
    warning: '기관지경련 유발 가능성 및 위점막 자극 주의.'
  },
  {
    id: 'tb-first-line',
    name: 'Isoniazid (INH), Rifampin (RFP), Pyrazinamide (PZA), Ethambutol (EMB)',
    korName: '제1차 표준 항결핵제 (HREZ 4제)',
    organ: 'lungs',
    quizGroup: 'tb-drugs',
    category: '진해 · 거담 · 결핵 · 폐고혈압',
    treats: ['감수성 폐결핵 · 폐외결핵 표준 단기 병용요법'],
    mechanism: 'Mycolic acid 세포벽 억제(INH), 세균 RNA 중합효소 억제(Rifampin), Arabinogalactan 억제(Ethambutol)로 결핵균을 박멸합니다.',
    warning: '대표 독성 매칭 필수: INH(말초신경염 → 비타민 B6 Pyridoxine 예방), Rifampin(오렌지색 소변·강력 CYP 유도), PZA(간독성·통풍 고요산혈증), EMB(시신경염·적녹색약)!'
  },
  {
    id: 'tb-second-line',
    name: 'Bedaquiline, Linezolid, Levofloxacin, Cycloserine, Ethionamide, Amikacin',
    korName: '제2차 · 다제내성 결핵(MDR-TB) 치료제',
    organ: 'lungs',
    quizGroup: 'tb-drugs',
    category: '진해 · 거담 · 결핵 · 폐고혈압',
    treats: ['이소니아지드 · 리팜핀 동시 내성 다제내성 결핵'],
    mechanism: '결핵균 ATP 합성효소 억제(Bedaquiline), D-알라닌 세포벽 차단(Cycloserine) 등 대체 표적으로 내성균을 억제합니다.',
    warning: 'Cycloserine은 우울·정신병·경련 등 중추신경 독성이 강해 고용량 Pyridoxine을 병용합니다.'
  },
  {
    id: 'pah-vasodilators',
    name: 'Epoprostenol, Treprostinil, Selexipag (PGI₂) · Bosentan, Macitentan (ET 길항)',
    korName: '폐동맥 고혈압 표적 혈관확장제',
    organ: 'lungs',
    quizGroup: 'pah-ed',
    category: '진해 · 거담 · 결핵 · 폐고혈압',
    treats: ['폐동맥 고혈압 (우심실 부하 감소 · 운동능력 개선)'],
    mechanism: '프로스타사이클린(PGI₂) 경로를 활성화하거나 혈관 수축물질 엔도텔린(ET-1) 수용체를 차단해 폐동맥을 확장합니다.',
    warning: '엔도텔린 길항제(Bosentan 등)는 간독성과 심각한 기형 유발성으로 임신부 절대 금기입니다.'
  },

  // ======================== 5. 심장 ========================
  {
    id: 'nitrates-angina',
    name: 'Nitroglycerin (설하정·주사), Isosorbide dinitrate, Isosorbide mononitrate',
    korName: '유기 질산염 (협심증 1차 완화제)',
    organ: 'heart',
    quizGroup: 'angina',
    category: '협심증 · 베타차단제',
    treats: ['급성 협심증 흉통 즉각 완화(설하정)', '협심증 발작 예방 · 급성 심부전 폐울혈 완화'],
    mechanism: '혈관 평활근 내에서 NO(산화질소)를 유리해 cGMP를 높여 정맥을 우선 확장(심장 전부하↓)하고 관상동맥 경련을 풉니다.',
    warning: '발기부전약(Sildenafil 등 PDE-5 억제제)과 병용 시 생명을 위협하는 중증 저혈압이 발생하므로 절대 금기! 두통·내성(휴약기 필요) 주의.'
  },
  {
    id: 'ranolazine-ivabradine',
    name: 'Ranolazine (후기 Na⁺ 억제) · Ivabradine (동방결절 If 억제) · Nicorandil',
    korName: '협심증 · 심박수 조절 특수 약물',
    organ: 'heart',
    quizGroup: 'angina',
    category: '협심증 · 베타차단제',
    treats: ['기존 약물에 불충분한 만성 안정형 협심증', '동율동 수축기 심부전 심박수 감소(Ivabradine)'],
    mechanism: '혈압·수축력을 떨어뜨리지 않고 허혈 심근의 칼슘 과부하를 줄이거나(Ranolazine), 동방결절 박동수만 선택 감소(Ivabradine)시킵니다.',
    warning: 'Ivabradine은 빛 번짐(안구 광시증)과 서맥 주의.'
  },
  {
    id: 'beta1-selective',
    name: 'Bisoprolol, Metoprolol, Atenolol, Nebivolol, Betaxolol, Esmolol',
    korName: '심장 선택성 β1 차단약',
    organ: 'heart',
    quizGroup: 'beta-blocker',
    category: '협심증 · 베타차단제',
    treats: ['협심증 · 심근경색 후 생존율 개선', '만성 심부전(Bisoprolol, Metoprolol, Nebivolol)', '빈맥성 부정맥(Class 2) · 고혈압'],
    mechanism: '심장의 β1 수용체를 선택적으로 차단해 심박수·심근 수축력·레닌 분비를 낮춥니다(Nebivolol은 NO 혈관확장도 동반).',
    warning: '비선택성 제제보다 기관지 수축 위험이 적으나 고용량에서는 선택성이 약해집니다. 갑작스러운 복용 중단 시 반동성 협심증 주의!'
  },
  {
    id: 'beta-nonselective',
    name: 'Propranolol, Nadolol, Pindolol',
    korName: '비선택성 β1 · β2 차단약',
    organ: 'heart',
    quizGroup: 'beta-blocker',
    category: '협심증 · 베타차단제',
    treats: ['고혈압 · 부정맥', '갑상샘 위기 빈맥(T4→T3 전환도 억제)', '간경변 식도정맥류 출혈 예방 · 본태성 진전 · 편두통 · 무대공포 불안'],
    mechanism: '심장 β1과 기관지·말초혈관·간 β2 수용체를 모두 차단합니다.',
    warning: '기관지 β2 차단으로 천식·중증 COPD 환자에서 치명적 기관지경련 금기! 당뇨 환자에서 저혈당 빈맥 징후를 가릴 수 있습니다.'
  },
  {
    id: 'alpha-beta-blockers',
    name: 'Carvedilol, Labetalol',
    korName: 'α1 + β 복합 수용체 차단약',
    organ: 'heart',
    quizGroup: 'beta-blocker',
    category: '협심증 · 베타차단제',
    treats: ['만성 수축기 심부전 표준 치료(Carvedilol)', '임신성 고혈압 · 고혈압 응급(Labetalol)'],
    mechanism: '심장 β1·β2 차단으로 심장 부담을 줄이면서 말초 혈관 α1 차단으로 후부하(혈관 저항)까지 동시에 낮춥니다.',
    warning: '급성 비대상성(폐부종 악화기) 심부전에서는 상태 안정화 후 저용량부터 서서히 증량해야 합니다.'
  },
  {
    id: 'sacubitril-valsartan',
    name: 'Sacubitril + Valsartan (엔트레스토)',
    korName: '심부전 ARNI 복합제',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약',
    treats: ['박출률 감소 만성 심부전(HFrEF) 1차 표준 치료 (입원 · 사망률 감소)'],
    mechanism: 'Neprilysin 억제로 심장 보호 나트륨이뇨펩티드(BNP/ANP)를 늘리고(Sacubitril), AT1 차단으로 RAAS 수축을 막습니다(Valsartan).',
    warning: '브라디키닌 중첩에 의한 중증 혈관부종을 막기 위해 ACE 억제제 중단 후 최소 36시간 휴약 뒤 시작해야 합니다!'
  },
  {
    id: 'digoxin',
    name: 'Digoxin',
    korName: '디곡신 (강심배당체)',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약',
    treats: ['심방세동 동반 심부전 심박수 조절', '증상 지속 수축기 심부전 입원율 감소'],
    mechanism: '심근 Na⁺/K⁺-ATPase를 억제해 세포 내 Ca²⁺을 증가시켜 수축력을 높이고, 미주신경 활성으로 방실전도를 늦춥니다.',
    warning: '사망률 감소 효과는 없으며 치료역이 매우 좁습니다! 저칼륨혈증·신부전·Verapamil·Amiodarone 병용 시 독성(황시증·부정맥) 급증.'
  },
  {
    id: 'acute-inotropes',
    name: 'Dobutamine (β1 효능) · Milrinone (PDE-3 억제) · Levosimendan (Ca²⁺ 감작)',
    korName: '급성 심부전 정맥 강심제',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약',
    treats: ['심인성 쇼크 · 저심박출 급성 비대상성 심부전 단기 구조요법'],
    mechanism: 'β1 수용체 자극(Dobutamine) 또는 PDE-3 억제(Milrinone)로 심근 cAMP와 수축력을 급속히 끌어올립니다.',
    warning: '심근 산소 소모와 부정맥을 늘리므로 단기 입원 정맥주사로만 사용합니다(Milrinone은 혈관확장에 의한 저혈압 주의).'
  },
  {
    id: 'antiarrhythmic-1a-1c',
    name: 'Quinidine, Procainamide, Disopyramide (1A) · Flecainide, Propafenone (1C)',
    korName: '심부정맥 Class 1A · 1C 소듐통로 차단약',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['구조적 심질환이 없는 발작성 심방세동 리듬 전환(Flecainide, Propafenone)'],
    mechanism: '심근의 빠른 소듐(Na⁺) 통로를 중등도(1A, QT도 연장) 또는 강력하게(1C) 차단해 전도 속도를 늦춥니다.',
    warning: '심근경색 병력이나 구조적 심질환 환자에게 Class 1C(Flecainide) 투여 시 치명적 최부정맥 사망 위험으로 금기!'
  },
  {
    id: 'antiarrhythmic-1b',
    name: 'Lidocaine (정맥), Mexiletine (경구)',
    korName: '심부정맥 Class 1B 소듐통로 차단약',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['급성 심근허혈 · 심근경색 동반 심실빈맥 · 심실세동'],
    mechanism: '허혈·탈분극된 심실 조직의 불활성화 Na⁺ 통로에 빠르게 결합·분리되어 비정상 심실 자동능을 억제합니다.',
    warning: '심방 부정맥에는 효과가 없으며, 과량 시 어지럼증·감각이상·경련 등 중추신경 독성이 먼저 나타납니다.'
  },
  {
    id: 'antiarrhythmic-class3',
    name: 'Amiodarone, Dronedarone, Sotalol, Ibutilide',
    korName: '심부정맥 Class 3 포타슘통로 차단약',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['생명을 위협하는 심실부정맥 · 심폐소생술(Amiodarone)', '심방세동 리듬 유지'],
    mechanism: '심근 포타슘(K⁺) 유출 통로를 차단해 재분극을 늦추고 유효 불응기를 연장합니다(Sotalol은 β차단 겸비).',
    warning: 'Amiodarone 4대 장기 독성: 폐섬유화, 갑상샘 항진·저하(다량 요오드 함유), 간독성, 각막 침착 + Warfarin·Digoxin 농도 급상승!'
  },
  {
    id: 'antiarrhythmic-class4',
    name: 'Verapamil, Diltiazem',
    korName: '비-DHP 칼슘통로차단약 (Class 4 · 심장 작용)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['심방세동 · 심방조동 심박수 조절', '발작성 상심실성 빈맥(PSVT)', '변이형 · 안정형 협심증 · 고혈압'],
    mechanism: '심장 동방결절과 방실결절(AV node)의 L-형 Ca²⁺ 통로를 차단해 전도 속도와 심근 수축력을 낮춥니다.',
    warning: '수축기 심부전 악화·방실차단 주의! Verapamil은 변비 부작용이 흔하고 Digoxin 배설을 억제합니다.'
  },
  {
    id: 'adenosine',
    name: 'Adenosine',
    korName: '아데노신 (PSVT 초단시간 응급 정맥주사)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약',
    treats: ['발작성 상심실성 빈맥(PSVT) 응급 동율동 전환 1차약'],
    mechanism: '방실결절 A1 수용체를 자극해 K⁺ 통로를 열어 세포를 과분극시킴으로써 방실전도를 수 초간 일시 차단합니다.',
    warning: '반감기가 10초 미만이라 중심정맥 가까운 혈관으로 급속 정맥주사! 일시적 가슴 답답함·홍조 및 천식 환자 기관지경련 주의.'
  },

  // ======================== 6. 혈관 & 혈액 ========================
  {
    id: 'catecholamine-pressors',
    name: 'Epinephrine, Norepinephrine, Dopamine, Phenylephrine, Midodrine',
    korName: '교감신경 승압 · 소생제 (카테콜아민)',
    organ: 'vessels',
    quizGroup: 'adrenergic',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['아나필락시스 쇼크 · 심정지 1차약(Epinephrine)', '패혈성 쇼크 1차 승압제(Norepinephrine)', '기립성 저혈압(Midodrine)'],
    mechanism: '혈관 α1 수용체 수축으로 혈압을 올리고, Epinephrine은 심장 β1 자극과 기관지 β2 확장·비만세포 안정화를 동시에 일으킵니다.',
    warning: '말초 정맥 일탈 시 조직 괴사 위험(해독: Phentolamine 국소 주사). 아나필락시스에는 Epinephrine 대퇴부 근육주사가 생명 구조 1순위!'
  },
  {
    id: 'central-alpha2',
    name: 'Clonidine, Methyldopa',
    korName: '중추성 α2 효능 항고혈압약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['임신성 고혈압(Methyldopa)', '저항성 고혈압 · 오피오이드 금단 증상 완화(Clonidine)'],
    mechanism: '뇌간 혈관운동중추의 시냅스 전 α2 수용체를 자극해 말초 혈관·심장으로 나가는 교감신경 긴장도를 낮춥니다.',
    warning: 'Clonidine 급작 중단 시 심한 반동성 고혈압 위기 주의! Methyldopa는 간독성·쿰스 양성 용혈빈혈 가능.'
  },
  {
    id: 'ace-inhibitors',
    name: 'Enalapril, Ramipril, Perindopril, Lisinopril, Captopril (~pril)',
    korName: 'ACE 억제약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['고혈압 1차약', '만성 심부전 · 심근경색 후 리모델링 억제', '단백뇨 · 당뇨병성 만성신장병 보호'],
    mechanism: '안지오텐신 전환효소(ACE)를 차단해 Angiotensin II 생성을 막고 혈관확장 물질 브라디키닌 분해를 억제합니다.',
    warning: '브라디키닌 축적에 의한 마른기침(10~20%) 및 혈관부종 주의! 태아 신장 손상 기형으로 임신부 금기·고칼륨혈증·양측 신동맥협착 금기.'
  },
  {
    id: 'arbs',
    name: 'Losartan, Valsartan, Candesartan, Telmisartan, Olmesartan (~sartan)',
    korName: '안지오텐신 수용체 차단약 (ARB)',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['고혈압 1차약 (특히 ACEi 마른기침 발생 시 대체)', '심부전 · 당뇨병성 신증 보호'],
    mechanism: '혈관과 부신의 안지오텐신 II AT1 수용체를 선택적으로 차단해 혈관 수축과 알도스테론 분비를 막습니다.',
    warning: '브라디키닌 분해를 막지 않아 마른기침이 거의 없습니다(Losartan은 요산 배설 촉진 효과도 보유). 임신부 금기·고칼륨혈증 주의.'
  },
  {
    id: 'renin-inhibitor',
    name: 'Aliskiren',
    korName: '레닌(Renin) 직접 억제약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['본태성 고혈압'],
    mechanism: '신장에서 분비되는 Renin 효소 자체를 직접 억제해 Angiotensinogen이 Angiotensin I으로 전환되는 첫 단계를 차단합니다.',
    warning: '당뇨·신장애 환자에서 ACEi 또는 ARB와의 이중 RAAS 차단은 고칼륨혈증·급성신손상 위험으로 금기입니다.'
  },
  {
    id: 'dhp-ccb',
    name: 'Amlodipine, Nifedipine, Nicardipine, Felodipine, Cilnidipine (~dipine)',
    korName: '혈관 선택성 DHP 칼슘통로차단약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['고혈압 1차 치료제', '관상동맥 경련(이형) · 안정형 협심증', '고혈압 응급 정맥주사(Nicardipine)'],
    mechanism: '동맥 혈관 평활근의 L-형 Ca²⁺ 통로를 선택 차단해 말초 혈관 저항을 강력하게 낮춥니다.',
    warning: '세동맥 확장에 의한 발목 부종(정맥 확장 작용이 있는 ACEi/ARB 병용 시 완화), 안면 홍조, 두통, 잇몸 증식 주의.'
  },
  {
    id: 'direct-vasodilators',
    name: 'Hydralazine, Minoxidil (경구) · Sodium Nitroprusside (응급 정맥)',
    korName: '직접 혈관확장약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['중증 불응성 고혈압', '임신 중증 고혈압(Hydralazine)', '초응급 고혈압 위기(Nitroprusside)', '남성·여성 탈모 외용제(Minoxidil)'],
    mechanism: '혈관 평활근을 직접 이완시킵니다(Hydralazine·Minoxidil은 세동맥 선택, Nitroprusside는 NO 방출로 동·정맥 동시 확장).',
    warning: '심한 반사성 빈맥·수분 저류를 유발하므로 베타차단제·이뇨제와 병용! Hydralazine(약물유발 루푸스), Minoxidil(다모증·심낭삼출), Nitroprusside(시안화물 독성) 주의.'
  },
  {
    id: 'pheo-alpha-blockers',
    name: 'Phenoxybenzamine (비가역), Phentolamine (가역), Doxazosin',
    korName: '갈색세포종 α 수용체 차단약',
    organ: 'vessels',
    quizGroup: 'adrenergic',
    category: '승압 · 항고혈압 · 혈관확장',
    treats: ['부신 갈색세포종(Pheochromocytoma) 수술 전 고혈압 위기 조절'],
    mechanism: '과다 분비된 카테콜아민이 혈관 α 수용체를 수축시키는 것을 비가역적(Phenoxybenzamine) 또는 가역적으로 차단합니다.',
    warning: '갈색세포종에서는 반드시 α 차단을 먼저 충분히 한 뒤에 β 차단제를 투여해야 합니다(β만 먼저 막으면 극심한 고혈압 위기 발생!).'
  },
  {
    id: 'heparin-lmwh',
    name: 'Unfractionated Heparin (UFH), Enoxaparin, Dalteparin, Fondaparinux',
    korName: '헤파린 & 저분자량 헤파린',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['급성 폐색전증 · 심부정맥혈전증(DVT)', '급성 관상동맥증후군 · 투석 · 임신 중 항응고'],
    mechanism: '혈중 안티트롬빈 III(AT-III)에 결합해 트롬빈(IIa)과 Xa 인자 불활성화 속도를 1,000배 높입니다(LMWH·Fondaparinux는 Xa 선택성↑).',
    warning: '태반을 통과하지 않아 임신부 사용 가능! 면역성 헤파린 유도 혈소판감소증(HIT, 혈전 동반) 주의. 출혈 시 해독제는 Protamine sulfate.'
  },
  {
    id: 'warfarin',
    name: 'Warfarin',
    korName: '와파린 (비타민 K 길항 경구 항응고약)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['기계 인공심장판막 치환 환자 (필수)', '류마티스 승모판 협착 동반 심방세동'],
    mechanism: '간에서 비타민 K epoxide reductase(VKORC1)를 억제해 응고인자 II, VII, IX, X 및 단백질 C·S의 활성화를 차단합니다.',
    warning: 'PT/INR 모니터링 필수! 초기 피부괴사 예방을 위해 헤파린과 겹쳐 시작하며, 푸른잎 채소(효과↓)·Amiodarone/항생제(출혈↑) 상호작용이 많고 임신부 기형 금기입니다.'
  },
  {
    id: 'doac-xa',
    name: 'Rivaroxaban, Apixaban, Edoxaban',
    korName: '경구 직접 Xa 인자 억제약 (DOAC)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['비판막성 심방세동 뇌졸중 예방 1차약', '심부정맥혈전증 · 폐색전증 치료 및 예방'],
    mechanism: '안티트롬빈을 거치지 않고 활성 응고인자 Xa의 활성 부위를 경구 투여로 직접·가역적으로 차단합니다.',
    warning: '와파린 대비 뇌출혈 위험과 식이 상호작용이 적고 INR 검사가 불필요하나, 신기능에 따른 용량 감량 기준 준수가 중요합니다(역전제: Andexanet alfa).'
  },
  {
    id: 'direct-thrombin-inhibitors',
    name: 'Dabigatran (경구 DOAC) · Argatroban, Bivalirudin (정맥)',
    korName: '직접 트롬빈(IIa) 억제약',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['비판막성 심방세동 · 정맥혈전증(Dabigatran)', '헤파린 유도 혈소판감소증(HIT) 환자의 대체 항응고(Argatroban)'],
    mechanism: '유리 트롬빈과 혈전 결합 트롬빈(IIa)을 직접 차단해 피브리노겐이 피브린으로 바뀌는 것을 막습니다.',
    warning: 'Dabigatran은 소화불량 부작용이 흔하고 중증 신부전 금기이며, 응급 출혈 시 특이 단클론항체 역전제 Idarucizumab이 있습니다.'
  },
  {
    id: 'fibrinolytics',
    name: 'Alteplase (rt-PA), Tenecteplase, Urokinase',
    korName: '혈전용해제 (섬유소 용해약)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['발병 4.5시간 이내 초급성 허혈성 뇌경색', '혈역학적 불안정 대량 폐색전증 · 급성 ST상승 심근경색'],
    mechanism: '플라스미노겐을 플라스민으로 전환해 이미 형성되어 혈관을 막고 있는 피브린 혈전 그물을 직접 분해합니다.',
    warning: '뇌출혈 병력·최근 대수술·활동성 출혈 환자에서는 치명적 출혈 위험으로 절대 금기입니다!'
  },
  {
    id: 'hemostatics',
    name: 'Tranexamic acid (항섬유소용해) · Vitamin K1 (Phytonadione) · Emicizumab',
    korName: '지혈약 · 출혈장애 치료제',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['외상 · 수술 · 월경과다 출혈 지혈(Tranexamic acid)', '와파린 과량 역전 · 신생아 출혈 예방(Vit K1)', 'A형 혈우병 예방(Emicizumab)'],
    mechanism: 'Tranexamic acid는 플라스미노겐 활성화를 막아 혈전이 녹는 것을 억제하고, Vitamin K1은 간 응고인자 합성을 복구합니다.',
    warning: '혈전용해제(tPA)와 Tranexamic acid는 정확히 정반대 기전입니다!'
  },
  {
    id: 'aspirin-antiplatelet',
    name: '저용량 Aspirin (75~100mg)',
    korName: '아스피린 (COX-1 비가역 항혈소판제)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['심근경색 · 허혈성 뇌졸중 · 협심증 동맥혈전 이차예방'],
    mechanism: '혈소판 COX-1 효소를 비가역적으로 아세틸화해 혈소판 수명(7~10일) 내내 혈소판 응집 촉진제 TXA2 생성을 차단합니다.',
    warning: '위장관 궤양·출혈 및 아스피린 유발 천식 주의. 소아 바이러스 감염 시 라이증후군 위험 금기.'
  },
  {
    id: 'p2y12-inhibitors',
    name: 'Clopidogrel, Prasugrel, Ticagrelor, Cangrelor',
    korName: '혈소판 ADP P2Y12 수용체 차단약',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['급성 관상동맥증후군 · 관상동맥 스텐트 삽입 후 이중항혈소판요법(DAPT)', '뇌경색 이차예방'],
    mechanism: '혈소판 표면 P2Y12 수용체를 비가역적(Clopidogrel, Prasugrel) 또는 가역적(Ticagrelor)으로 차단해 혈소판 활성화를 막습니다.',
    warning: 'Clopidogrel은 간 CYP2C19 활성화가 필요한 전구약물이라 Omeprazole 병용 시 약효가 감소할 수 있습니다. Ticagrelor는 호흡곤란 부작용 가능.'
  },
  {
    id: 'gpiibiiia-cilostazol',
    name: 'Abciximab, Eptifibatide, Tirofiban (GP IIb/IIIa) · Cilostazol (PDE-3 억제)',
    korName: 'GP IIb/IIIa 정맥 차단제 & 실로스타졸',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고 · 혈전용해 · 지혈 · 항혈소판',
    treats: ['고위험 관상동맥 중재시술(GP IIb/IIIa)', '말초동맥질환 간헐적 파행증 · 뇌경색 예방(Cilostazol)'],
    mechanism: 'GP IIb/IIIa 차단제는 혈소판 간 피브리노겐 가교 결합의 최종 단계를 막고, Cilostazol은 PDE-3 억제로 혈소판 억제와 동맥 확장을 겸비합니다.',
    warning: 'Cilostazol은 두통·빈맥이 흔하며 심부전 환자에서는 금기입니다.'
  },
  {
    id: 'nutritional-anemia',
    name: 'Ferrous sulfate, Ferric carboxymaltose (철분) · Cyanocobalamin (B12) · Folic acid (엽산)',
    korName: '영양성 빈혈 치료제 (철분 · B12 · 엽산)',
    organ: 'vessels',
    quizGroup: 'hematology',
    category: '빈혈 · 조혈성장인자',
    treats: ['철결핍성 소적혈구 빈혈(철분)', '악성빈혈 · 위절제 후 거대적혈모구빈혈(비타민 B12)', '엽산 결핍 빈혈 · 임신부 신경관결손 예방(엽산)'],
    mechanism: '헤모글로빈 헴(Heme) 원료인 철분 또는 적혈구 전구세포 DNA 합성에 필수적인 비타민 B12·엽산을 직접 보충합니다.',
    warning: '거대적혈모구빈혈에서 B12 결핍을 확인하지 않고 엽산만 단독 투여하면 빈혈은 가려지나 척수 신경손상이 악화됩니다!'
  },
  {
    id: 'hematopoietic-factors',
    name: 'Epoetin alfa, Darbepoetin (적혈구) · Filgrastim, Pegfilgrastim (호중구) · Romiplostim, Eltrombopag (혈소판)',
    korName: '혈구별 재조합 조혈성장인자',
    organ: 'vessels',
    quizGroup: 'hematology',
    category: '빈혈 · 조혈성장인자',
    treats: ['만성신부전 신성 빈혈(EPO)', '항암화학요법 유발 열성 호중구감소증(G-CSF)', '면역성 혈소판감소증(TPO 효능약)'],
    mechanism: '골수 전구세포의 EPO 수용체, G-CSF 수용체, 또는 트롬보포이에틴(TPO) 수용체를 각각 특이적으로 자극해 혈구 생성을 늘립니다.',
    warning: 'EPO로 헤모글로빈을 과도하게(>11~12 g/dL) 올리면 고혈압·혈전색전증 위험이 증가하며, Filgrastim은 뼈 통증 부작용이 흔합니다.'
  },

  // ======================== 7. 간 & 대사 ========================
  {
    id: 'statins',
    name: 'Rosuvastatin, Atorvastatin, Simvastatin, Pitavastatin (~statin)',
    korName: '스타틴계 (콜레스테롤 합성 억제 · LDL 1차약)',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증 1차 치료', '죽상동맥경화성 심혈관질환 예방'],
    mechanism: '간세포의 HMG-CoA 환원효소를 억제해 콜레스테롤 합성을 줄이고, 간 표면 LDL 수용체 발현을 늘려 혈중 LDL을 제거합니다.',
    warning: '근육통·횡문근융해증 및 간효소(AST/ALT) 상승 모니터링. 임신부 금기.'
  },
  {
    id: 'ezetimibe',
    name: 'Ezetimibe',
    korName: '에제티미브 (소장 콜레스테롤 흡수 억제)',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증 (스타틴 병용 시너지 · 스타틴 불내성 대체)'],
    mechanism: '소장 융모의 NPC1L1 수송단백질을 선택적으로 차단해 음식·담즙 유래 콜레스테롤 흡수를 억제합니다.',
    warning: '전신 부작용이 매우 적으며 중강도 스타틴과 병용 시 고강도 스타틴 못지않은 LDL 강하 효과를 냅니다.'
  },
  {
    id: 'bile-acid-resins',
    name: 'Cholestyramine, Colesevelam, Colestipol',
    korName: '담즙산 결합수지',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증', '담즙산 유발 만성 설사 · 담즙정체 가려움증'],
    mechanism: '장 내에서 담즙산과 결합해 대변으로 배출시킴으로써 간이 혈중 콜레스테롤을 끌어다 새 담즙산을 만들게 합니다.',
    warning: '장관 흡수되지 않아 임신부도 가능하나, 복부팽만·변비·중성지방(TG) 상승 및 지용성 비타민·타 약물 흡수 방해 주의.'
  },
  {
    id: 'fibrates-omega3',
    name: 'Fenofibrate, Gemfibrozil (피브레이트) · Icosapent ethyl, Omega-3 · Niacin',
    korName: '피브레이트계 & 중성지방(TG) 강하약',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['중증 고중성지방혈증 (급성 췌장염 예방)', '저HDL 이상지질혈증'],
    mechanism: '핵수용체 PPAR-α를 활성화해 지단백질 지질분해효소(LPL)를 늘려 VLDL·중성지방(TG)을 35~50% 낮추고 HDL을 높입니다.',
    warning: 'Gemfibrozil을 스타틴과 병용하면 횡문근융해증 위험이 급증합니다(병용 필요 시 Fenofibrate 선호). 담석 위험 주의.'
  },
  {
    id: 'pcsk9-inhibitors',
    name: 'Evolocumab, Alirocumab (단클론항체) · Inclisiran (siRNA)',
    korName: 'PCSK9 억제 표적 고지혈증약',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['가족성 고콜레스테롤혈증', '최대용량 스타틴+에제티미브에도 목표 미달인 초고위험군'],
    mechanism: '간세포 LDL 수용체를 파괴하는 PCSK9 단백질을 중화하거나(항체) mRNA 합성을 침묵시켜(Inclisiran) LDL을 50~60% 추가 감소시킵니다.',
    warning: '2주~6개월 간격 피하주사로 투여하며 근육 부작용이 거의 없습니다.'
  },
  {
    id: 'metformin',
    name: 'Metformin',
    korName: '메트포르민 (간 포도당 신생 억제)',
    organ: 'liver',
    quizGroup: 'diabetes',
    category: '간 대사 · 해독 · 간염',
    treats: ['제2형 당뇨병 1차 표준 치료', '다낭성난소증후군(PCOS) 인슐린 저항성 개선'],
    mechanism: '간세포 AMPK를 활성화해 간의 포도당 신생합성(Gluconeogenesis)을 억제하고 근육의 포도당 이용을 높입니다.',
    warning: '저혈당·체중증가가 없으나, 중증 신부전(eGFR < 30)·조영제 검사 전후·중증 저산소증에서는 치명적 유산산증 위험으로 중단합니다!'
  },
  {
    id: 'acetaminophen',
    name: 'Acetaminophen (Paracetamol, 타이레놀)',
    korName: '아세트아미노펜 (해열 · 진통제)',
    organ: 'liver',
    quizGroup: 'nsaids-pain',
    category: '간 대사 · 해독 · 간염',
    treats: ['발열 완화 · 경~중등도 통증', '소아 · 임신부 · 위궤양 · 신질환 환자의 1차 해열진통제'],
    mechanism: '중추신경계에서 프로스타글란딘 합성을 억제해 해열·진통 작용을 나타내며, 말초 소염 및 항혈소판 작용은 없습니다.',
    warning: '성인 1일 최대 4g(음주자·간질환자 2g 이하) 초과 시 간 CYP2E1이 만드는 독성 대사체 NAPQI로 급성 간괴사 발생! 해독제: N-acetylcysteine(NAC).'
  },
  {
    id: 'disulfiram',
    name: 'Disulfiram',
    korName: '디설피람 (알코올 분해효소 억제)',
    organ: 'liver',
    quizGroup: 'cns-sedative',
    category: '간 대사 · 해독 · 간염',
    treats: ['알코올 의존증 단주 보조 (혐오 요법)'],
    mechanism: '간의 아세트알데하이드 탈수소효소(ALDH)를 비가역 억제해 음주 시 혈중 아세트알데하이드를 5~10배 급증시킵니다.',
    warning: '소량의 알코올(구강청결제·소스 포함) 섭취만으로도 심한 안면홍조·박동성 두통·구토·빈맥·저혈압이 발생합니다.'
  },
  {
    id: 'hbv-antivirals',
    name: 'Entecavir, Tenofovir disoproxil (TDF), Tenofovir alafenamide (TAF), Besifovir',
    korName: '만성 B형 간염 경구 항바이러스제',
    organ: 'liver',
    quizGroup: 'antiviral',
    category: '간 대사 · 해독 · 간염',
    treats: ['만성 B형 간염 바이러스 증식 억제 · 간경변 및 간세포암 예방'],
    mechanism: '높은 내성 장벽을 가진 뉴클레오시드/뉴클레오티드 유사체로 HBV 역전사효소(DNA 중합효소)를 강력히 억제합니다.',
    warning: '환자 임의로 복용 중단 시 치명적인 급성 간부전 악화(flare)가 올 수 있습니다. TDF는 신기능·골밀도 감소 주의(TAF가 더 안전).'
  },
  {
    id: 'hcv-daa',
    name: 'Sofosbuvir + Velpatasvir, Glecaprevir + Pibrentasvir',
    korName: '만성 C형 간염 직접작용 항바이러스제 (DAA)',
    organ: 'liver',
    quizGroup: 'antiviral',
    category: '간 대사 · 해독 · 간염',
    treats: ['전 유전자형 만성 C형 간염 (8~12주 경구 복용으로 98% 이상 완치)'],
    mechanism: 'HCV 복제 복합체 단백질인 NS5B 중합효소(~buvir), NS5A(~asvir), NS3/4A 단백분해효소(~previr)를 직접 차단합니다.',
    warning: 'Amiodarone과 Sofosbuvir 병용 시 중증 서맥 위험! 치료 전 B형 간염 동시 감염(재활성화 위험) 확인 필수.'
  },

  // ======================== 8. 위장관 ========================
  {
    id: 'ppi',
    name: 'Omeprazole, Esomeprazole, Rabeprazole, Lansoprazole, Pantoprazole (~prazole)',
    korName: '양성자펌프 억제약 (PPI)',
    organ: 'stomach',
    quizGroup: 'gi-acid',
    category: '위산 억제 · 위점막 보호',
    treats: ['위식도역류질환(GERD)', '위 · 십이지장 소화성 궤양', 'H. pylori 제균 표준 3제·4제 요법'],
    mechanism: '산성 환경에서 활성화된 뒤 위 벽세포의 최종 산 분비 통로인 H⁺/K⁺-ATPase에 공유결합해 비가역적으로 차단합니다.',
    warning: '아침 식전 30~60분 공복 복용 필수! 장기 복용 시 C. difficile 장염, 골다공증 골절, 비타민 B12·마그네슘 결핍 주의.'
  },
  {
    id: 'pcab',
    name: 'Tegoprazan (케이캡), Fexuprazan (펙수클루), Vonoprazan',
    korName: '칼륨경쟁적 위산분비억제제 (P-CAB)',
    organ: 'stomach',
    quizGroup: 'gi-acid',
    category: '위산 억제 · 위점막 보호',
    treats: ['미란성 · 비미란성 위식도역류질환', '위궤양 · H. pylori 제균 병용'],
    mechanism: '위산에 의한 활성화 과정 없이 양성자펌프의 칼륨(K⁺) 결합 부위를 가역적·경쟁적으로 즉각 차단합니다.',
    warning: 'PPI와 달리 식사 여부와 무관하게 복용 가능하며 첫날부터 빠르고 야간까지 지속적인 산 억제 효과를 나타냅니다.'
  },
  {
    id: 'h2-blockers',
    name: 'Famotidine, Lafutidine, Nizatidine, Cimetidine',
    korName: '히스타민 H2 수용체 길항약',
    organ: 'stomach',
    quizGroup: 'gi-acid',
    category: '위산 억제 · 위점막 보호',
    treats: ['경증 속쓰림 · 위염', '야간 산 돌파 보조'],
    mechanism: '위 벽세포의 기저측 히스타민 H2 수용체를 경쟁적으로 차단해 기저·야간 위산 분비를 줄입니다.',
    warning: '연속 복용 시 수일~수주 내 내성(tachyphylaxis) 발생 가능. Cimetidine은 강력한 CYP450 억제와 여성형 유방 부작용이 있어 거의 쓰지 않습니다.'
  },
  {
    id: 'antacids',
    name: 'Magnesium hydroxide, Aluminum hydroxide, Almagate, Sodium alginate',
    korName: '제산약 & 알긴산 역류방지제',
    organ: 'stomach',
    quizGroup: 'gi-acid',
    category: '위산 억제 · 위점막 보호',
    treats: ['식후 즉각적인 속쓰림 · 산 역류 증상 완화'],
    mechanism: '이미 분비된 위산(HCl)을 알칼리 염으로 직접 중화하거나 위 내용물 위에 물리적 방어층(Alginate)을 띄웁니다.',
    warning: 'Mg염=설사, Al염=변비(복합제로 상쇄)! 철분제·레보티록신·퀴놀론·테트라사이클린과 킬레이트를 형성해 흡수를 막으므로 2시간 간격 복용!'
  },
  {
    id: 'mucosal-protectants',
    name: 'Rebamipide, 애엽연조엑스(스티렌), Sucralfate, Misoprostol, Bismuth',
    korName: '위점막 방어인자 증강 · 코팅제',
    organ: 'stomach',
    quizGroup: 'gi-acid',
    category: '위산 억제 · 위점막 보호',
    treats: ['급·만성 위염 점막 보호', 'NSAIDs 유발 위궤양 예방(Misoprostol, Rebamipide)', '궤양면 물리적 코팅(Sucralfate)'],
    mechanism: '내인성 프로스타글란딘·점액 분비를 늘리거나(Rebamipide, Misoprostol) 궤양 바닥 단백질과 결합해 보호막(Sucralfate)을 만듭니다.',
    warning: 'Misoprostol(PGE1 유사체)은 자궁경부 연화·강력한 자궁수축을 일으켜 유산을 유발하므로 임신부 절대 금기입니다!'
  },
  {
    id: 'prokinetics',
    name: 'Mosapride, Prucalopride (5-HT4 효능) · Metoclopramide, Domperidone, Itopride (D2 차단)',
    korName: '위장관 운동 촉진약 (Prokinetics)',
    organ: 'stomach',
    quizGroup: 'gi-motility',
    category: '장운동 · 변비 · 설사 · 염증성장질환',
    treats: ['기능성 소화불량 · 당뇨병성 위마비', '기존 완하제 불응성 만성 변비(Prucalopride)'],
    mechanism: '장신경총 아세틸콜린 유리를 늘려(5-HT4 자극 또는 D2 억제) 위 배출과 장 연동운동을 촉진합니다.',
    warning: 'Metoclopramide는 BBB를 통과해 파킨슨증·근긴장이상 위험(장기 투여 금지)! Domperidone은 BBB 통과는 적으나 고프로락틴혈증·QT 연장 주의.'
  },
  {
    id: 'laxatives-osmotic-bulk',
    name: 'Polyethylene glycol (PEG), Lactulose, Magnesium oxide (삼투성) · Psyllium (팽창성) · Docusate (연화)',
    korName: '삼투성 · 팽창성 · 연화 완하약',
    organ: 'stomach',
    quizGroup: 'gi-motility',
    category: '장운동 · 변비 · 설사 · 염증성장질환',
    treats: ['만성 변비 1차 안전 치료', '간경변 간성뇌증 암모니아 배출(Lactulose)'],
    mechanism: '장관 내 수분을 끌어당기거나(삼투성) 식이섬유 겔로 변 부피를 키워 자연스러운 연동운동을 유도합니다.',
    warning: '충분한 수분 섭취 필수! 신부전 환자에서 마그네슘 완하제(MgO) 투여 시 고마그네슘혈증 주의.'
  },
  {
    id: 'laxatives-stimulant-secretory',
    name: 'Bisacodyl, Senna (자극성) · Lubiprostone, Linaclotide (장액 분비 활성)',
    korName: '자극성 & 염소분비 완하약',
    organ: 'stomach',
    quizGroup: 'gi-motility',
    category: '장운동 · 변비 · 설사 · 염증성장질환',
    treats: ['단기 변비 구제 · 대장내시경 전처치(Bisacodyl)', '변비형 과민대장증후군(Lubiprostone, Linaclotide)'],
    mechanism: '장 점막 신경총을 직접 자극(Bisacodyl)하거나 장 상피 염소(Cl⁻) 통로·GC-C 수용체를 열어 수분 분비를 늘립니다.',
    warning: '자극성 완하제(센나·비사코딜) 장기 남용 시 대장 흑색증 및 장 신경 손상에 의한 완하제 의존성 주의.'
  },
  {
    id: 'antidiarrheals-ibs',
    name: 'Loperamide, Racecadotril (지사약) · Trimebutine, Pinaverium, Ramosetron (IBS)',
    korName: '지사약 & 과민대장증후군(IBS) 조절약',
    organ: 'stomach',
    quizGroup: 'gi-motility',
    category: '장운동 · 변비 · 설사 · 염증성장질환',
    treats: ['비감염성 급·만성 설사(Loperamide)', '복통 · 설사형 과민대장증후군(Trimebutine, Ramosetron/Alosetron)'],
    mechanism: 'Loperamide는 말초 장관 μ-오피오이드 수용체만 자극해(P-gp로 뇌 유입 차단) 장 통과시간을 늦추고, Ramosetron은 5-HT3를 차단합니다.',
    warning: '고열·혈변을 동반한 침습성 세균 장염이나 C. difficile 설사에서는 독소 정체·독성거대결장 위험으로 Loperamide 절대 금기!'
  },
  {
    id: 'ibd-5asa',
    name: 'Mesalamine (5-ASA), Sulfasalazine, Balsalazide',
    korName: '5-아미노살리실산 (염증성 장질환 1차약)',
    organ: 'stomach',
    quizGroup: 'gi-motility',
    category: '장운동 · 변비 · 설사 · 염증성장질환',
    treats: ['경증~중등도 궤양성 대장염 관해 유도 및 유지', '대장 침범 크론병'],
    mechanism: '장 점막에서 국소적으로 프로스타글란딘·류코트리엔과 NF-κB 염증 신호를 직접 억제합니다.',
    warning: 'Sulfasalazine은 설파피리딘 성분 때문에 오심·발진·가역적 남성 정자감소증·엽산 결핍을 유발해 순수 Mesalamine 제제를 더 선호합니다.'
  },
  {
    id: 'antiemetics-5ht3',
    name: 'Ondansetron, Ramosetron, Granisetron, Palonosetron (~setron)',
    korName: '세로토닌 5-HT3 길항 항구토약',
    organ: 'stomach',
    quizGroup: 'antiemetic',
    category: '항구토 · 멀미약',
    treats: ['항암화학요법 · 방사선 치료 유발 급성 구역·구토 1차약', '수술 후 구역·구토(PONV)'],
    mechanism: '장 크롬친화세포의 미주신경 말단과 연수 화학수용체 방아쇠영역(CTZ)의 5-HT3 수용체를 선택 차단합니다.',
    warning: '변비·두통 및 고용량에서 심전도 QT 간격 연장 주의. Palonosetron은 반감기가 길어(40시간) 지연성 구토에도 효과적입니다.'
  },
  {
    id: 'antiemetics-nk1-motion',
    name: 'Aprepitant, Fosaprepitant, Netupitant (~pitant, NK1) · Scopolamine 패치, Dimenhydrinate (멀미)',
    korName: '중추 NK1 항구토약 & 전정계 멀미약',
    organ: 'stomach',
    quizGroup: 'antiemetic',
    category: '항구토 · 멀미약',
    treats: ['고위험 항암제(Cisplatin 등) 지연성 구토 예방(~pitant)', '배 · 차 멀미 및 어지럼증(Scopolamine, Meclizine)'],
    mechanism: '~pitant는 뇌 구토중추의 Substance P(NK1) 수용체를 차단하고, 멀미약은 전정핵의 무스카린(M1)·히스타민(H1) 신호를 차단합니다.',
    warning: 'Scopolamine 귀밑 패치는 탑승 4시간 전 부착하며, 만진 손으로 눈을 비비면 한쪽 동공이 커지는 산동·시야흐림이 발생합니다!'
  },

  // ======================== 9. 췌장 (혈당 조절) ========================
  {
    id: 'bolus-insulins',
    name: 'Insulin Aspart, Lispro, Glulisine (초속효성) · Regular Insulin (속효성)',
    korName: '초속효성 · 속효성 식사 인슐린',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '인슐린 주사제',
    treats: ['제1형 · 제2형 당뇨병 식후 혈당 급상승 조절', '당뇨병성 케톤산증 · 고칼륨혈증 정맥주사(Regular Insulin)'],
    mechanism: '육량체 해리를 빠르게 개량한 초속효성 인슐린이 주사 10~15분 내 작용을 시작해 식후 혈당을 가장 신속히 낮춥니다.',
    warning: '초속효성 주사 직후 반드시 식사를 해야 저혈당을 막을 수 있습니다. 정맥주사(IV) 응급용 표준은 Regular Insulin입니다.'
  },
  {
    id: 'basal-insulins',
    name: 'Insulin Glargine, Degludec, Detemir (지속형) · NPH Insulin (중간형)',
    korName: '지속형 · 중간형 기저 인슐린',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '인슐린 주사제',
    treats: ['제1형 당뇨병 필수 기저 공급', '경구약 불충분 제2형 당뇨병 1일 1회 공복혈당 조절'],
    mechanism: '피하에서 서서히 방출되어 뚜렷한 피크 없이 24시간 이상(Degludec은 42시간) 일정한 기저 인슐린 농도를 유지합니다.',
    warning: 'NPH(뿌연 현탁액)에 비해 지속형(Glargine, Degludec)은 야간 저혈당 위험이 현저히 낮습니다.'
  },
  {
    id: 'sulfonylureas-glinides',
    name: 'Glimepiride, Gliclazide (설포닐유레아) · Repaglinide, Mitiglinide (메글리티나이드)',
    korName: '췌장 인슐린 분비촉진제 (SU · 글리나이드)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 · 주사 혈당강하제',
    treats: ['췌장 β세포 기능이 남아 있는 제2형 당뇨병'],
    mechanism: '췌장 β세포막의 ATP-민감성 K⁺ 통로(SUR1)를 닫아 탈분극과 Ca²⁺ 유입을 일으켜 인슐린 과립 방출을 직접 강제합니다.',
    warning: '현재 혈당 수치와 무관하게 인슐린을 분비시키므로 저혈당(특히 고령·신부전·결식 시)과 체중 증가 위험이 큽니다!'
  },
  {
    id: 'glp1-gip-agonists',
    name: 'Semaglutide (오젬픽·위고비, 주1회) · Liraglutide (삭센다, 1일1회) · Dulaglutide · Tirzepatide (마운자로, GIP/GLP-1)',
    korName: 'GLP-1 & GIP/GLP-1 이중 인크레틴 효능제',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 · 주사 혈당강하제',
    treats: ['제2형 당뇨병 (심혈관 사건 감소)', '비만 · 과체중 강력한 체중 감량'],
    mechanism: '포도당 의존성 인슐린 분비 촉진 + 글루카곤 억제 + 위배출 지연 + 시상하부 포만중추 식욕 억제를 유도합니다.',
    warning: 'Liraglutide 주사제는 1일 1회, Semaglutide·Tirzepatide 주사제는 주 1회 투여! 오심·구토·담석·췌장염 주의 및 갑상샘 수질암 가족력 금기.'
  },
  {
    id: 'dpp4-inhibitors',
    name: 'Sitagliptin, Linagliptin, Gemigliptin, Evogliptin, Teneligliptin (~gliptin)',
    korName: '경구 DPP-4 억제약',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 · 주사 혈당강하제',
    treats: ['제2형 당뇨병 (고령 · 신장애 환자에게도 안전한 경구 병용약)'],
    mechanism: '내인성 인크레틴(GLP-1, GIP)을 수 분 내 파괴하는 DPP-4 효소를 억제해 식후 생리적 인슐린 분비를 돕습니다.',
    warning: '체중 중립적이고 단독 저혈당이 거의 없습니다. Linagliptin·Gemigliptin은 주로 담즙 배설되어 신부전에서도 감량이 불필요합니다.'
  },
  {
    id: 'tzd',
    name: 'Pioglitazone, Lobeglitazone (~glitazone)',
    korName: '치아졸리딘디온 (TZD · 인슐린 저항성 개선)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 · 주사 혈당강하제',
    treats: ['인슐린 저항성 · 비알코올성 지방간염(MASH) 동반 제2형 당뇨병'],
    mechanism: '지방·근육·간의 핵수용체 PPAR-γ를 활성화해 아디포넥틴을 늘리고 말초 조직의 인슐린 감수성을 근본적으로 높입니다.',
    warning: '신장 나트륨·수분 재흡수를 늘려 부종·체중증가를 유발하므로 심부전 환자에게는 금기! 여성 골절 및 방광암(Pioglitazone) 주의.'
  },
  {
    id: 'alpha-glucosidase-inhibitors',
    name: 'Acarbose, Voglibose, Miglitol',
    korName: '알파-글루코시다제 억제약 (식후 혈당 조절)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 · 주사 혈당강하제',
    treats: ['탄수화물 위주 식습관의 제2형 당뇨병 식후 고혈당 완화'],
    mechanism: '소장 솔가장자리의 α-glucosidase 효소를 억제해 다당류가 단당류(포도당)로 분해·흡수되는 속도를 늦춥니다.',
    warning: '복부팽만·방귀·설사가 흔하며 중증 신부전 금기! 병용 중 저혈당 발생 시 설탕(이당류)은 분해되지 않으므로 반드시 순수 포도당(사탕·주스)을 먹어야 합니다!'
  },

  // ======================== 10. 부신 ========================
  {
    id: 'systemic-glucocorticoids',
    name: 'Hydrocortisone, Prednisolone, Methylprednisolone, Triamcinolone, Dexamethasone',
    korName: '전신 글루코코르티코이드 (부신피질 스테로이드)',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal',
    category: '부신 호르몬 · 쿠싱증후군',
    treats: ['중증 염증 · 자가면역질환 · 알레르기 쇼크 · 장기이식', '원발성 부신부전(애디슨병) 보충(Hydrocortisone)', '뇌부종 · 태아 폐성숙(Dexamethasone)'],
    mechanism: '세포질 GR 수용체와 결합해 핵 내에서 Phospholipase A2 억제(리포코르틴 유도) 및 NF-κB 차단으로 모든 염증 경로를 억제합니다.',
    warning: '장기 사용 시 의인성 쿠싱증후군·고혈당·골다공증·소화성궤양·감염 증가! 시상하부-뇌하수체-부신축 억제 때문에 갑자기 끊으면 급성 부신위기 발생!'
  },
  {
    id: 'mineralocorticoids',
    name: 'Fludrocortisone',
    korName: '플루드로코르티손 (미네랄코르티코이드 보충)',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal',
    category: '부신 호르몬 · 쿠싱증후군',
    treats: ['원발성 부신부전(애디슨병) 염분 소실 교정', '신경인성 기립성 저혈압'],
    mechanism: '신장 원위세뇨관·집합관 알도스테론 수용체를 강력히 자극해 Na⁺·수분 재흡수와 K⁺·H⁺ 배설을 촉진합니다.',
    warning: '과량 투여 시 부종·고혈압·저칼륨혈증 대사성 알칼리증 유발.'
  },
  {
    id: 'cushing-inhibitors',
    name: 'Metyrapone, Osilodrostat, Ketoconazole, Etomidate, Mitotane',
    korName: '쿠싱증후군 스테로이드 합성 억제약',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal',
    category: '부신 호르몬 · 쿠싱증후군',
    treats: ['수술 전·수술 불가 내인성 쿠싱증후군 코르티솔 과잉 조절', '수술 불능 부신피질암(Mitotane)'],
    mechanism: '부신 피질의 11β-hydroxylase(Metyrapone, Osilodrostat) 또는 콜레스테롤 절단 효소(Ketoconazole)를 차단해 코르티솔 생성을 줄입니다.',
    warning: '부신부전 증상 모니터링 및 Ketoconazole의 간독성·CYP3A4 약물상호작용 주의.'
  },

  // ======================== 11. 신장 & 방광 ========================
  {
    id: 'loop-diuretics',
    name: 'Furosemide, Torsemide, Bumetanide · Ethacrynic acid',
    korName: '고리이뇨약 (헨레고리 NKCC2 차단)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '세뇨관 부위별 이뇨약',
    treats: ['급성 폐부종 · 울혈성 심부전 체액 과부하 1차약', '간경변 복수 · 신증후군 부종 · 급성 고칼슘혈증'],
    mechanism: '헨레고리 굵은 상행각의 Na⁺/K⁺/2Cl⁻ 공동수송체(NKCC2)를 차단해 가장 강력한 나트륨·수분·칼슘 배설을 일으킵니다.',
    warning: '저칼륨혈증·저마그네슘혈증·탈수·고요산혈증·청각 이독성 주의! 설폰아마이드 중증 알레르기 환자는 비설폰계 Ethacrynic acid를 사용합니다.'
  },
  {
    id: 'thiazides',
    name: 'Hydrochlorothiazide (HCTZ), Chlorthalidone, Indapamide, Metolazone',
    korName: '티아지드계 이뇨약 (원위세뇨관 NCC 차단)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '세뇨관 부위별 이뇨약',
    treats: ['본태성 고혈압 1차 치료제 (Chlorthalidone, Indapamide)', '특발성 고칼슘뇨증 신결석 예방 · 신원성 요붕증'],
    mechanism: '원위세뇨관 초기 부위의 Na⁺/Cl⁻ 공동수송체(NCC)를 억제해 완만한 이뇨와 혈관 저항 감소를 유도하고 칼슘 재흡수는 늘립니다.',
    warning: '4고 3저 부작용 주의: 고혈당·고지혈증·고요산혈증(통풍 금기!)·고칼슘혈증 / 저나트륨혈증·저칼륨혈증·저마그네슘혈증.'
  },
  {
    id: 'mra-diuretics',
    name: 'Spironolactone, Eplerenone · Finerenone (비스테로이드성)',
    korName: '알도스테론 수용체 길항약 (MRA · 칼륨보존)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '세뇨관 부위별 이뇨약',
    treats: ['박출률 감소 심부전 사망률 감소', '원발성 알도스테론증 · 간경변 복수', '제2형 당뇨병 동반 만성신장병 보호(Finerenone)'],
    mechanism: '집합관 세포 내 미네랄코르티코이드 수용체(MR)를 경쟁 차단해 Na⁺ 재흡수·K⁺ 배설과 심장·신장 섬유화를 억제합니다.',
    warning: '고칼륨혈증 주의(ACEi/ARB 병용 시 K⁺ 모니터링 필수)! Spironolactone은 안드로겐 수용체도 막아 남성 여성형유방·유방통을 유발합니다(Eplerenone·Finerenone은 없음).'
  },
  {
    id: 'enac-diuretics',
    name: 'Amiloride, Triamterene',
    korName: '집합관 ENaC 소듐통로 차단약 (칼륨보존)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '세뇨관 부위별 이뇨약',
    treats: ['티아지드 · 고리이뇨약 병용 시 저칼륨혈증 방지', '리튬 유발 신원성 요붕증(Amiloride — 리튬 유입 차단)'],
    mechanism: '알도스테론과 무관하게 집합관 내강막의 상피 소듐통로(ENaC)를 직접 막아 칼륨 유출 구동력을 없앱니다.',
    warning: '단독 이뇨 효과는 약하며 고칼륨혈증이 핵심 부작용입니다.'
  },
  {
    id: 'sglt2-inhibitors',
    name: 'Empagliflozin, Dapagliflozin, Canagliflozin, Ertugliflozin (~gliflozin)',
    korName: 'SGLT2 억제약 (당뇨 · 심부전 · 신장병 3대 표준)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '세뇨관 부위별 이뇨약',
    treats: ['제2형 당뇨병', '당뇨 유무와 무관한 만성 심부전(HFrEF · HFpEF)', '단백뇨성 만성신장병 진행 억제'],
    mechanism: '근위세뇨관 SGLT2를 차단해 포도당·나트륨 재흡수를 막아 삼투성 이뇨와 사구체내압 감소(요세관-사구체 되먹임 회복)를 유도합니다.',
    warning: '소변 당 배출로 여성 외음부·질 칸디다증, 요로감염 및 수술·금식 시 정상혈당 당뇨병성 케톤산증(수술 3일 전 중단!) 주의.'
  },
  {
    id: 'cai-mannitol',
    name: 'Acetazolamide (탄산탈수효소 억제) · Mannitol (삼투성 이뇨)',
    korName: '근위세뇨관 CA 억제약 & 삼투성 만니톨',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '세뇨관 부위별 이뇨약',
    treats: ['급성 고산병 예방·치료 · 급성 녹내장(Acetazolamide)', '외상·뇌출혈 급성 두개내압 상승 응급 강하(Mannitol IV)'],
    mechanism: 'Acetazolamide는 근위세뇨관 HCO₃⁻ 재흡수를 막아 소변을 알칼리화하고, Mannitol은 여과된 후 재흡수되지 않고 수분을 끌고 나갑니다.',
    warning: 'Acetazolamide는 고염소성 대사성 산증·인산칼슘 결석 주의. Mannitol은 혈장량 급증으로 폐부종·중증 심부전 환자 금기!'
  },
  {
    id: 'vaptans',
    name: 'Tolvaptan (경구 V2 선택), Conivaptan (정맥 V1a/V2)',
    korName: '바소프레신 길항 수분배설제 (Vaptan)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '수분 조절 · 과민성 방광',
    treats: ['항이뇨호르몬 부적절분비증후군(SIADH) 저나트륨혈증', '상염색체 우성 다낭신장병 진행 지연(Tolvaptan)'],
    mechanism: '집합관 바소프레신 V2 수용체를 차단해 아쿠아포린-2 수분통로 삽입을 막아 전해질 손실 없이 순수 물만 배출(Aquaresis)합니다.',
    warning: '혈청 나트륨이 하루 8~10 mEq/L 이상 너무 빨리 오르면 치명적인 삼투성 탈수초 증후군(교뇌 수초용해) 위험! Tolvaptan 간독성 모니터링.'
  },
  {
    id: 'overactive-bladder',
    name: 'Mirabegron, Vibegron (방광 β3 효능) · Solifenacin, Tolterodine, Oxybutynin (M3 항콜린)',
    korName: '과민성 방광 배뇨근 이완제',
    organ: 'kidney',
    quizGroup: 'bladder-prostate',
    category: '수분 조절 · 과민성 방광',
    treats: ['과민성 방광 (빈뇨 · 절박뇨 · 절박성 요실금)'],
    mechanism: '방광 배뇨근의 β3 수용체를 자극해 이완시키거나(Mirabegron) 수축성 M3 무스카린 수용체를 차단(Solifenacin)해 방광 용적을 늘립니다.',
    warning: '항콜린제는 구갈·변비·고령자 인지저하 위험이 있어 노인에서는 β3 효능제(Mirabegron — 단, 중증 미조절 고혈압 주의)를 선호합니다.'
  },

  // ======================== 12. 생식기관 & 전립선 ========================
  {
    id: 'bph-alpha1',
    name: 'Tamsulosin, Silodosin, Alfuzosin, Naftopidil · Terazosin, Doxazosin',
    korName: '전립선 선택성 α1A 차단약',
    organ: 'reproductive',
    quizGroup: 'bladder-prostate',
    category: '전립선 · 발기부전',
    treats: ['양성전립선비대증(BPH) 배뇨곤란 · 약뇨 신속 개선', '하부 요관결석 자연배출 촉진(Tamsulosin)'],
    mechanism: '전립선 기질과 방광경부 평활근에 분포하는 α1A 수용체를 선택 차단해 요도 압박을 즉시 이완시킵니다.',
    warning: '기립성 저혈압·어지럼증(취침 전 복용 권장), 사정장애(Silodosin), 백내장 수술 시 홍채이완증후군(안과 의사에게 복용 고지 필수!) 주의.'
  },
  {
    id: '5alpha-reductase',
    name: 'Finasteride (제2형 억제), Dutasteride (제1·2형 이중 억제)',
    korName: '5α-환원효소 억제약 (전립선 축소 · 탈모)',
    organ: 'reproductive',
    quizGroup: 'bladder-prostate',
    category: '전립선 · 발기부전',
    treats: ['전립선 용적이 큰 양성전립선비대증 근본 축소', '남성형 안드로겐 탈모'],
    mechanism: '테스토스테론이 강력한 디하이드로테스토스테론(DHT)으로 전환되는 5α-reductase를 차단해 전립선 상피를 위축시킵니다.',
    warning: '효과 발현에 3~6개월 소요 및 PSA 수치를 약 50% 낮춤! 깨진 정제 피부 접촉만으로도 남성 태아 외부생식기 기형을 유발하므로 임신부 접촉 절대 금기!'
  },
  {
    id: 'prostate-cancer-antiandrogen',
    name: 'Enzalutamide, Apalutamide, Darolutamide, Bicalutamide (AR 차단) · Abiraterone (CYP17 억제)',
    korName: '전립선암 항안드로겐 표적제',
    organ: 'reproductive',
    quizGroup: 'endo-repro',
    category: '전립선 · 발기부전',
    treats: ['전이성 · 거세저항성 전립선암'],
    mechanism: '안드로겐 수용체(AR) 핵 이동을 강력히 차단하거나 고환·부신·종양 내 안드로겐 생합성 효소 CYP17(Abiraterone)을 억제합니다.',
    warning: 'Abiraterone은 미네랄코르티코이드 과잉(고혈압·저칼륨혈증)을 막기 위해 반드시 소량 Prednisone과 병용 투여합니다.'
  },
  {
    id: 'pde5-inhibitors',
    name: 'Sildenafil (비아그라), Tadalafil (시알리스), Udenafil, Mirodenafil',
    korName: 'PDE-5 억제제 (발기부전 1차약)',
    organ: 'reproductive',
    quizGroup: 'pah-ed',
    category: '전립선 · 발기부전',
    treats: ['남성 발기부전 1차 치료', '양성전립선비대증 배뇨증상 동시 개선(저용량 Tadalafil)', '폐동맥 고혈압(Sildenafil, Tadalafil)'],
    mechanism: '음경 해면체 평활근에서 cGMP 분해효소인 PDE-5를 억제해 성적 자극 시 방출된 NO-cGMP 혈관 이완 신호를 증폭합니다.',
    warning: '협심증 질산염 제제(Nitroglycerin 등)와 병용 시 혈압이 급격히 추락해 사망할 수 있으므로 24~48시간 이내 절대 병용 금기! 청색시증·두통·홍조 주의.'
  },
  {
    id: 'estrogen-progestin',
    name: 'Estradiol, Ethinyl estradiol (에스트로겐) · Progesterone, Dienogest, Levonorgestrel, Ulipristal',
    korName: '여성호르몬 · 피임제 · 자궁내막증약',
    organ: 'reproductive',
    quizGroup: 'endo-repro',
    category: '여성호르몬 · 유방암 · 산과',
    treats: ['복합 경구피임 · 응급피임(Levonorgestrel, Ulipristal)', '폐경기 혈관운동 증상 호르몬대체요법', '자궁내막증 통증 억제(Dienogest)'],
    mechanism: '뇌하수체 LH/FSH 급증을 억제해 배란을 막고 자궁경부 점액 비후 및 자궁내막 위축을 유도합니다.',
    warning: '에스트로겐은 간 응고인자 합성을 늘려 정맥혈전색전증 위험 증가! 35세 이상 흡연자·유방암·혈전증 병력자 금기. 자궁이 있는 여성은 내막암 예방을 위해 반드시 프로게스틴을 병합합니다.'
  },
  {
    id: 'serms',
    name: 'Tamoxifen (유방암) · Raloxifene, Bazedoxifene (골다공증) · Clomifene (배란유도)',
    korName: '선택적 에스트로겐 수용체 조절약 (SERMs)',
    organ: 'reproductive',
    quizGroup: 'endo-repro',
    category: '여성호르몬 · 유방암 · 산과',
    treats: ['폐경 전 호르몬 수용체 양성 유방암(Tamoxifen)', '폐경 후 골다공증 및 유방암 예방(Raloxifene)', '무배란 난임 배란 유도(Clomifene)'],
    mechanism: '조직 특이적으로 유방에서는 에스트로겐 길항, 뼈에서는 에스트로겐 효능 작용을 나타내며 Clomifene은 시상하부 음성되먹임을 차단해 FSH/LH를 늘립니다.',
    warning: '공통 부작용은 안면홍조와 정맥혈전증! Tamoxifen은 자궁내막에서는 부분효능으로 작용해 자궁내막증식·자궁내막암 위험이 있으나 Raloxifene은 자궁 자극이 없습니다.'
  },
  {
    id: 'aromatase-inhibitors',
    name: 'Letrozole, Anastrozole (비가역/가역 비스테로이드) · Exemestane (스테로이드성)',
    korName: '아로마타제 억제약 (폐경 후 유방암 · 배란유도)',
    organ: 'reproductive',
    quizGroup: 'endo-repro',
    category: '여성호르몬 · 유방암 · 산과',
    treats: ['폐경 후 에스트로겐 수용체 양성 유방암 1차 내분비치료', '다낭성난소증후군 난임 배란 유도 1차약(Letrozole)'],
    mechanism: '말초 지방조직 등에서 안드로겐을 에스트로겐으로 전환하는 Aromatase(CYP19) 효소를 차단합니다.',
    warning: '에스트로겐 결핍 심화로 관절통·근육통과 골밀도 감소(골다공증 골절)가 흔해 골밀도 관리가 필수입니다.'
  },
  {
    id: 'uterotonics',
    name: 'Oxytocin · Dinoprostone (PGE2), Misoprostol (PGE1) · Methylergometrine/Ergonovine · Carboprost (PGF2α)',
    korName: '분만 유도 · 산후출혈 자궁수축약',
    organ: 'reproductive',
    quizGroup: 'obstetric',
    category: '여성호르몬 · 유방암 · 산과',
    treats: ['자궁경부 숙화 및 유도분만(Dinoprostone, Oxytocin)', '분만 후 자궁이완성 대량 산후출혈 지혈'],
    mechanism: '자궁 평활근 Ca²⁺ 유입과 수축 빈도·강도를 높여 태아 만출을 돕고 산후 태반 부착부 혈관을 압박 지혈합니다.',
    warning: '금기 구분 필수: 맥각류(Ergonovine)는 심한 말초혈관 수축을 일으키므로 고혈압·전자간증 산모 금기! Carboprost(PGF2α)는 기관지 수축을 일으키므로 천식 산모 금기!'
  },
  {
    id: 'tocolytics-mifepristone',
    name: 'Atosiban (옥시토신 길항), Ritodrine (β2 효능), Nifedipine (조산 억제) · Mifepristone (프로게스테론 길항)',
    korName: '조기진통 억제제 & 프로게스테론 길항제',
    organ: 'reproductive',
    quizGroup: 'obstetric',
    category: '여성호르몬 · 유방암 · 산과',
    treats: ['조기진통 억제 (태아 폐성숙 시간 확보)', '약물적 초기 임신중절(Mifepristone + Misoprostol)'],
    mechanism: 'Atosiban·Nifedipine·Ritodrine은 자궁 평활근 수축을 이완시키고, Mifepristone은 프로게스테론 수용체를 차단해 탈락막 유지를 멈춥니다.',
    warning: 'Ritodrine은 산모 빈맥·고혈당·폐부종 부작용이 커서 최근에는 Atosiban이나 Nifedipine을 우선 사용합니다.'
  },

  // ======================== 13. 뼈 & 관절 ========================
  {
    id: 'bisphosphonates',
    name: 'Alendronate, Risedronate, Ibandronate (경구) · Zoledronate, Pamidronate (정맥) [~dronate]',
    korName: '비스포스포네이트 (골다공증 1차 골흡수억제)',
    organ: 'bones',
    quizGroup: 'bone',
    category: '골다공증 · 칼슘 대사',
    treats: ['폐경 후 · 남성 · 스테로이드 유발 골다공증 1차 치료', '암 뼈전이 · 악성 고칼슘혈증 · 파제트병'],
    mechanism: '뼈 하이드록시아파타이트 결정에 강하게 결합한 뒤 이를 흡수한 파골세포의 파르네실 이인산 합성효소를 억제해 세포자멸사(apoptosis)를 유도합니다.',
    warning: '경구제는 흡수율이 매우 낮고 심한 식도염·식도궤양을 일으키므로 아침 공복에 맹물 한 컵과 복용 후 30~60분간 절대 눕지 말 것! 치과 발치·임플란트 시 턱뼈괴사(MRONJ) 주의.'
  },
  {
    id: 'denosumab',
    name: 'Denosumab',
    korName: '데노수맙 (RANKL 표적 단클론항체)',
    organ: 'bones',
    quizGroup: 'bone',
    category: '골다공증 · 칼슘 대사',
    treats: ['골다공증 (6개월 1회 피하주사, 신부전 환자도 투여 가능)', '고형암 뼈전이 골격계 합병증 예방'],
    mechanism: '조골세포가 분비하는 RANKL에 결합해 파골세포 전구체의 분화·활성화·생존을 강력하게 차단합니다.',
    warning: '저칼슘혈증 주의(칼슘·비타민 D 보충 필수, 특히 중증 신부전)! 투여를 임의 중단하면 반동성 다발 척추골절이 급증하므로 중단 시 비스포스포네이트 전환이 필수입니다.'
  },
  {
    id: 'bone-anabolics',
    name: 'Teriparatide (재조합 PTH 1-34) · Romosozumab (항-Sclerostin 항체)',
    korName: '골형성 촉진제 (초고위험 골다공증)',
    organ: 'bones',
    quizGroup: 'bone',
    category: '골다공증 · 칼슘 대사',
    treats: ['다발성 골절 동반 초고위험 중증 골다공증'],
    mechanism: '간헐적 저용량 PTH 투여로 조골세포를 자극(Teriparatide)하거나, 골형성 억제 단백질 Sclerostin을 차단해 골형성↑+골흡수↓ 이중 효과(Romosozumab)를 냅니다.',
    warning: '투여 기간이 제한(1~2년)되며 종료 후 골흡수억제제로 유지해야 합니다. Romosozumab은 최근 1년 내 심근경색·뇌졸중 병력자 금기!'
  },
  {
    id: 'vitd-calcimimetic',
    name: 'Calcitriol, Alfacalcidol, Cholecalciferol (비타민 D) · Cinacalcet (칼슘수용체 효능약)',
    korName: '활성 비타민 D & 부갑상샘 조절약',
    organ: 'bones',
    quizGroup: 'bone',
    category: '골다공증 · 칼슘 대사',
    treats: ['만성신부전 신성 골이영양증 · 부갑상샘기능저하증(Calcitriol)', '투석 환자 이차성 부갑상샘기능항진증(Cinacalcet)'],
    mechanism: '신장에서 최종 활성화된 Calcitriol(1,25-(OH)₂D₃)은 장 칼슘 흡수를 높이고, Cinacalcet은 부갑상샘 칼슘감지수용체(CaSR) 민감도를 높여 PTH 분비를 억제합니다.',
    warning: 'Calcitriol 과량 시 고칼슘혈증·신석회화 주의, Cinacalcet은 저칼슘혈증·오심 주의.'
  },
  {
    id: 'nonselective-nsaids',
    name: 'Ibuprofen, Naproxen, Dexibuprofen, Aceclofenac, Meloxicam, Indomethacin, Ketorolac',
    korName: '비스테로이드성 소염진통제 (NSAIDs)',
    organ: 'bones',
    quizGroup: 'nsaids-pain',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['골관절염 · 염좌 · 근육통 · 생리통 · 치통 · 발열', '수술 후 단기 강성 진통(Ketorolac)', '신생아 동맥관 개존증 폐쇄(Indomethacin, Ibuprofen)'],
    mechanism: 'COX-1과 COX-2 효소를 가역적으로 억제해 염증·통증·발열 매개체인 프로스타글란딘 합성을 차단합니다.',
    warning: '3대 부작용: 위점막 손상·위장관 출혈, 신장 수입세동맥 수축에 의한 급성신손상·체액저류(고혈압·심부전 악화), 심혈관 혈전 위험(Naproxen이 상대적 낮음)!'
  },
  {
    id: 'cox2-inhibitors',
    name: 'Celecoxib, Etoricoxib, Polmacoxib',
    korName: '선택적 COX-2 억제제 (콕시브계)',
    organ: 'bones',
    quizGroup: 'nsaids-pain',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['위궤양 위험이 높은 골관절염 · 류마티스 관절염 · 강직척추염 · 급성 통증'],
    mechanism: '위점막 보호와 혈소판 응집에 관여하는 COX-1은 보존하고 염증 부위에 유도되는 COX-2만 선택적으로 억제합니다.',
    warning: '위궤양·출혈 부작용은 적고 수술 전 혈소판 기능 방해도 없으나, 신독성과 심혈관 혈전 위험(심근경색·뇌졸중) 주의 및 Celecoxib 설폰아마이드 알레르기 확인!'
  },
  {
    id: 'csdmards',
    name: 'Methotrexate (1차 표준), Leflunomide, Hydroxychloroquine, Sulfasalazine',
    korName: '고전적 합성 항류마티스약 (csDMARDs)',
    organ: 'bones',
    quizGroup: 'dmard-gout',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['류마티스 관절염 관절 파괴 억제 1차 기본약', '전신홍반루푸스 필수 기본약(Hydroxychloroquine)'],
    mechanism: '저용량 주 1회 Methotrexate는 AICAR 축적을 통한 아데노신 항염증 작용과 DHFR 억제로 자가면역 활막 염증을 차단합니다.',
    warning: 'Methotrexate는 매일 복용이 아닌 주 1회 복용(엽산 병용으로 구내염·간독성 감소, 임신 절대 금기·폐섬유화 주의)! Hydroxychloroquine은 망막독성 정기 안과검사 필수.'
  },
  {
    id: 'biologic-jak-dmards',
    name: 'Adalimumab, Etanercept, Infliximab (TNF-α) · Tocilizumab (IL-6R) · Abatacept (CTLA-4) · Tofacitinib, Upadacitinib (경구 JAK 억제)',
    korName: '생물학적 제제 & 경구 JAK 억제 항류마티스약',
    organ: 'bones',
    quizGroup: 'dmard-gout',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['csDMARD 불응성 류마티스 관절염 · 강직척추염 · 건선관절염 · 중증 아토피·궤양성대장염(JAK)'],
    mechanism: '염증 연쇄반응의 핵심 사이토카인(TNF-α, IL-6, IL-17A)을 세포 밖에서 중화하거나 세포 내 신호전달 효소 JAK-STAT 경로를 차단합니다.',
    warning: '면역억제로 잠복 결핵과 B형 간염이 재활성화될 수 있으므로 치료 시작 전 반드시 결핵(IGRA/흉부X선)·간염 선별검사를 시행해야 합니다! JAK 억제제는 대상포진·혈전 주의.'
  },
  {
    id: 'gout-xo-inhibitors',
    name: 'Allopurinol, Febuxostat',
    korName: '만성 통풍 요산생성 억제제 (1차 요산강하약)',
    organ: 'bones',
    quizGroup: 'dmard-gout',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['반복성 통풍 · 통풍결절 장기 요산 수치(< 6 mg/dL) 유지', '항암 종양용해증후군 고요산혈증 예방'],
    mechanism: '퓨린 대사에서 하이포잔틴·잔틴을 요산으로 만드는 Xanthine oxidase 효소를 차단해 요산 생성을 원천 감소시킵니다.',
    warning: '요산 급감 시 초기 통풍 발작이 유발될 수 있어 저용량 Colchicine 예방 병용! Allopurinol은 한국인에서 HLA-B*5801 유전자 양성 시 치명적 중증피부이상반응(SCAR/SJS) 위험! Azathioprine·6-MP 대사를 막아 골수독성 급증 주의.'
  },
  {
    id: 'gout-uricosuric-uricase',
    name: 'Benzbromarone, Probenecid (요산배설 촉진) · Rasburicase, Pegloticase (요산분해 효소)',
    korName: '요산배설 촉진약 & 재조합 요산분해효소',
    organ: 'bones',
    quizGroup: 'dmard-gout',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['요산생성 억제제 불응·불내성 만성 통풍', '항암 중증 종양용해증후군 응급 요산 제거(Rasburicase)'],
    mechanism: '근위세뇨관 URAT1 재흡수 수송체를 막아 소변 요산 배설을 늘리거나, 불용성 요산을 수용성 알란토인으로 즉시 분해합니다.',
    warning: '요로결석 병력자·중증 신부전에서는 배설촉진제 금기(충분한 수분 섭취 필수)! Benzbromarone 전격성 간독성 주의, Rasburicase는 G6PD 결핍자 용혈 금기.'
  },
  {
    id: 'colchicine',
    name: 'Colchicine',
    korName: '콜히친 (급성 통풍 발작 & 발작 예방)',
    organ: 'bones',
    quizGroup: 'dmard-gout',
    category: '소염진통 · 류마티스 · 통풍',
    treats: ['급성 통풍 관절염 발작 초기 완화', '요산강하치료 시작 초기 발작 예방 · 가족성 지중해열 · 급성 심낭염'],
    mechanism: '호중구의 β-튜불린에 결합해 미세소관 중합을 억제함으로써 요산 결정 부위로의 호중구 유주와 NLRP3 인플라마좀 염증을 차단합니다.',
    warning: '요산 수치를 낮추는 작용은 없습니다! 치료역이 좁아 과량 시 심한 설사·복통·골수억제·근육병증 위험(신부전·클래리스로마이신 병용 시 독성 급증).'
  },

  // ======================== 14. 골격근 & 말초신경 ========================
  {
    id: 'nondepolarizing-nmj',
    name: 'Rocuronium, Vecuronium, Cisatracurium + 역전제 Sugammadex',
    korName: '비탈분극성 신경근차단약 & 포접 역전제',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '수술 근이완 · 악성고열 · 경직',
    treats: ['전신마취 기관삽관 · 복부·흉부 수술 골격근 완전 이완', '중환자실 인공호흡기 동조'],
    mechanism: '운동종판 니코틴성 수용체(Nm)를 아세틸콜린과 경쟁적으로 차단합니다. Sugammadex는 Rocuronium·Vecuronium 분자를 감싸 즉시 무력화합니다.',
    warning: '의식이나 통증은 전혀 차단하지 못하므로 반드시 충분한 마취·진정 하에 투여! Cisatracurium은 간·신장 무관하게 호프만 제거로 분해되어 다발성 장기부전에 안전합니다.'
  },
  {
    id: 'succinylcholine',
    name: 'Succinylcholine (Suxamethonium)',
    korName: '탈분극성 신경근차단약 (석시닐콜린)',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '수술 근이완 · 악성고열 · 경직',
    treats: ['초응급 신속연속기관삽관(RSI) 단시간 근이완'],
    mechanism: '아세틸콜린처럼 Nm 수용체에 결합해 일시적 근섬유다발수축 후 지속적 탈분극 상태를 유지해 5~10분간 이완성 마비를 일으킵니다.',
    warning: '화상·중증 외상·척수손상·신부전 환자에서 세포 내 K⁺ 유출로 치명적인 고칼륨혈증 심정지 유발 금기! 흡입마취제와 함께 악성고열증 대표 유발 약물입니다.'
  },
  {
    id: 'dantrolene',
    name: 'Dantrolene',
    korName: '단트롤렌 (악성고열증 특이 해독제)',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '수술 근이완 · 악성고열 · 경직',
    treats: ['마취 유발 악성고열증(Malignant hyperthermia) 응급 구조', '신경이완제 악성증후군(NMS) · 중증 상위운동신경원 경직'],
    mechanism: '골격근 근소포체의 Ryanodine 수용체(RyR1) 칼슘 방출 통로를 직접 차단해 조절 불능의 근강직과 열 생산을 멈춥니다.',
    warning: '악성고열증(고열·근강직·호기말 CO₂ 급증·산증) 발생 즉시 유발 마취제를 끊고 Dantrolene 정맥주사와 냉각요법을 시행합니다.'
  },
  {
    id: 'botulinum-toxin',
    name: 'Botulinum toxin type A (보톡스 등)',
    korName: '보툴리늄 독소 (국소 ACh 유리 차단)',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '수술 근이완 · 악성고열 · 경직',
    treats: ['사경 · 안검경련 · 뇌졸중 후 국소 근육 경직', '만성 편두통 예방 · 다한증 · 신경인성 과민성방광 · 미용 주름'],
    mechanism: '콜린성 신경말단 내 SNARE 단백질(SNAP-25)을 절단해 아세틸콜린 소포 융합과 유리를 수개월간 국소 차단합니다.',
    warning: '주사 부위 주변 근육으로 확산 시 안검하수·연하곤란·호흡근 약화 주의.'
  },
  {
    id: 'central-muscle-relaxants',
    name: 'Baclofen (GABA-B 효능), Tizanidine (중추 α2 효능), Eperisone, Cyclobenzaprine',
    korName: '중추성 골격근 이완약',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '수술 근이완 · 악성고열 · 경직',
    treats: ['척수손상 · 다발성경화증 · 뇌성마비 강직(Baclofen, Tizanidine)', '요통 · 경부통 근골격계 근연축(Eperisone)'],
    mechanism: '척수 반사궁의 GABA-B 또는 α2 수용체를 자극해 흥분성 운동신경 전달을 억제하고 근긴장도를 낮춥니다.',
    warning: '졸림·어지럼증 주의. 장기 복용하던 Baclofen을 갑자기 중단하면 환각·고열·발작 등 중증 금단 증후군이 발생합니다.'
  },
  {
    id: 'mg-ache-inhibitors',
    name: 'Pyridostigmine (경구 유지), Neostigmine (정맥 역전) · Edrophonium (초단시간 진단)',
    korName: '중증근무력증 가역적 AChE 억제약',
    organ: 'muscle',
    quizGroup: 'cholinergic-peripheral',
    category: '신경근접합부 · 자율신경 · 국소마취',
    treats: ['중증근무력증 대증 근력 개선 1차약(Pyridostigmine)', '수술 후 비탈분극성 근이완 역전(Neostigmine + Glycopyrrolate)', '장·방광 수술 후 마비'],
    mechanism: '신경근접합부 아세틸콜린 분해효소(AChE)를 가역적으로 카바밀화해 시냅스 아세틸콜린 농도와 근수축력을 높입니다(4급 아민이라 뇌 침투 X).',
    warning: '수술 후 Neostigmine 단독 투여 시 심한 서맥·기관지분비 증가가 오므로 반드시 항무스카린제(Atropine 또는 Glycopyrrolate)와 함께 주사합니다!'
  },
  {
    id: 'organophosphate-antidote',
    name: 'Atropine (무스카린 길항) + Pralidoxime (2-PAM, AChE 재활성화)',
    korName: '유기인 농약 · 신경가스 중독 해독제',
    organ: 'muscle',
    quizGroup: 'cholinergic-peripheral',
    category: '신경근접합부 · 자율신경 · 국소마취',
    treats: ['유기인계 살충제(Malathion, Parathion) · 사린 신경가스 콜린성 중독 응급 해독', '증상성 서맥(Atropine)'],
    mechanism: 'Atropine이 치명적인 기관지 분비물·기관지수축·서맥(DUMBELS)을 즉각 막고, Pralidoxime이 인산화된 AChE에서 유기인을 떼어내 니코틴성 호흡근 마비를 회복시킵니다.',
    warning: '효소 결합이 비가역적으로 굳어지는 노화(aging) 현상이 일어나기 전에 Pralidoxime을 조기 투여해야 효과가 있습니다!'
  },
  {
    id: 'local-anesthetics',
    name: 'Lidocaine, Bupivacaine, Ropivacaine, Mepivacaine (아미드형) · Procaine, Tetracaine, Benzocaine (에스테르형)',
    korName: '국소마취약 (아미드형 · 에스테르형)',
    organ: 'muscle',
    quizGroup: 'anesthetic',
    category: '신경근접합부 · 자율신경 · 국소마취',
    treats: ['창상 봉합 침윤마취 · 치과 신경차단 · 경막외 · 척추마취'],
    mechanism: '비이온화 형태로 신경막을 통과한 뒤 이온화되어 세포 안쪽에서 전압작동 Na⁺ 통로를 막아 통증 활동전위 전도를 차단합니다(Epinephrine 혼합 시 혈관수축으로 지속시간↑·전신독성↓).',
    warning: '구분 팁: 영문명 -caine 앞에 i가 있으면 아미드형(알레르기 드묾)! 혈관 내 오주입 시 입주위 저림·이명·경련 후 Bupivacaine에 의한 난치성 심정지 주의(해독: 20% 지질유제 Intralipid).'
  },

  // ======================== 15. 전신 감염 & 알레르기 ========================
  {
    id: 'h1-1st-gen',
    name: 'Chlorpheniramine, Diphenhydramine (베나드릴), Hydroxyzine, Dimenhydrinate',
    korName: '1세대 H1 항히스타민약 (진정성)',
    organ: 'systemic',
    quizGroup: 'antihistamine',
    category: '알레르기 (항히스타민)',
    treats: ['급성 두드러기 · 가려움증 · 아나필락시스 보조 주사', '단기 수면유도제(Diphenhydramine) · 멀미'],
    mechanism: '말초 H1 수용체 차단으로 부종·소양증을 줄이나, 지용성이 높아 BBB를 통과해 중추 H1·무스카린 수용체까지 차단합니다.',
    warning: '심한 졸림·운전 위험 및 구갈·배뇨곤란·녹내장 악화·노인 섬망 등 항콜린 부작용이 뚜렷합니다.'
  },
  {
    id: 'h1-2nd-gen',
    name: 'Fexofenadine (알레그라), Cetirizine (지르텍), Levocetirizine, Loratadine (클라리틴), Bepotastine',
    korName: '2세대 H1 항히스타민약 (비진정성 1차약)',
    organ: 'systemic',
    quizGroup: 'antihistamine',
    category: '알레르기 (항히스타민)',
    treats: ['알레르기 비염 · 만성 두드러기 · 알레르기 결막염 1차 표준 치료'],
    mechanism: '이온화되어 혈액뇌장벽(BBB)을 거의 통과하지 않고 말초 H1 수용체만 선택적으로 오랫동안 차단합니다.',
    warning: '1세대 대비 졸림과 항콜린 부작용이 현저히 적으며, 특히 Fexofenadine은 중추 진정 영향이 거의 없어 운전·수험생에게 가장 안전합니다.'
  },
  {
    id: 'penicillins',
    name: 'Penicillin G (매독 1차), Amoxicillin + Clavulanate (오구멘틴), Piperacillin + Tazobactam, Nafcillin/Oxacillin (MSSA)',
    korName: '페니실린계 항생제',
    organ: 'systemic',
    quizGroup: 'beta-lactam',
    category: '항균약 (세포벽 · 세포막)',
    treats: ['연쇄상구균 인두염 · 중이염 · 부비동염(Amoxicillin)', '매독(Penicillin G)', '녹농균 포함 중증 원내감염(Piperacillin/Tazobactam)'],
    mechanism: '페니실린 결합 단백질(PBP, Transpeptidase)을 아실화해 펩티도글리칸 세포벽 교차결합을 막아 살균합니다(Clavulanate·Tazobactam은 β-lactamase 불활성화).',
    warning: '두드러기·혈관부종·아나필락시스 과민반응 병력 확인 필수!'
  },
  {
    id: 'cephalosporins',
    name: '1세대(Cefazolin) · 2세대(Cefuroxime, Cefoxitin) · 3세대(Ceftriaxone, Cefotaxime, Ceftazidime) · 4세대(Cefepime) · 5세대(Ceftaroline)',
    korName: '세팔로스포린계 항생제 (1~5세대)',
    organ: 'systemic',
    quizGroup: 'beta-lactam',
    category: '항균약 (세포벽 · 세포막)',
    treats: ['수술 예방 항생제 · 피부감염(Cefazolin)', '폐렴 · 수막염 · 임질(Ceftriaxone)', '녹농균 감염(Ceftazidime, Cefepime)'],
    mechanism: '베타락탐 고리로 세균 PBP를 억제해 세포벽 합성을 차단하며, 세대가 올라갈수록 그람음성균과 뇌수막 투과력이 강화됩니다.',
    warning: '1~4세대 세팔로스포린은 장구균(Enterococcus)과 리스테리아, MRSA(5세대 제외)에 자연 내성이 있어 효과가 없습니다!'
  },
  {
    id: 'carbapenems-monobactam',
    name: 'Meropenem, Imipenem + Cilastatin, Ertapenem (카바페넴) · Aztreonam (모노박탐)',
    korName: '카바페넴 & 모노박탐 항생제',
    organ: 'systemic',
    quizGroup: 'beta-lactam',
    category: '항균약 (세포벽 · 세포막)',
    treats: ['ESBL 생성 다제내성 그람음성균 중증 패혈증(카바페넴)', '중증 베타락탐 알레르기 환자의 그람음성균·녹농균 감염(Aztreonam)'],
    mechanism: '대부분의 β-lactamase에 저항성을 가지며 세포벽 합성을 강력히 억제합니다(Cilastatin은 신세뇨관 dehydropeptidase에 의한 Imipenem 파괴 방지).',
    warning: 'Imipenem 고용량은 경련 역치를 낮추며(수막염·뇌전증에서는 Meropenem 선호), Aztreonam은 페니실린 교차 알레르기가 전혀 없으나 그람음성 호기성균에만 듣습니다!'
  },
  {
    id: 'glycopeptide-lipopeptide',
    name: 'Vancomycin, Teicoplanin (글리코펩타이드) · Daptomycin (리포펩타이드)',
    korName: '반코마이신 & 답토마이신 (그람양성 내성균)',
    organ: 'systemic',
    quizGroup: 'beta-lactam',
    category: '항균약 (세포벽 · 세포막)',
    treats: ['MRSA 균혈증 · 심내막염 · 골수염 · 수막염(정맥 Vancomycin)', '중증 C. difficile 위막성 대장염(경구 Vancomycin)'],
    mechanism: 'Vancomycin은 세포벽 전구체 D-Ala-D-Ala 말단에 결합해 중합을 막고, Daptomycin은 세포막에 구멍을 내 탈분극시킵니다.',
    warning: 'Vancomycin 급속 정맥주입 시 히스타민 유리에 의한 Red man 증후군(천천히 주입) 및 신독성 TDM 모니터링 필수! Daptomycin은 폐 계면활성제에 불활성화되어 폐렴에는 쓰지 못합니다!'
  },
  {
    id: 'tetracyclines',
    name: 'Doxycycline, Minocycline, Tetracycline · Tigecycline',
    korName: '테트라사이클린계 (30S 단백질 합성억제)',
    organ: 'systemic',
    quizGroup: 'protein-synthesis',
    category: '항균약 (단백질 합성 억제)',
    treats: ['쯔쯔가무시병 · 라임병 · 리케차 1차약(Doxycycline)', '클라미디아 · 마이코플라스마 폐렴 · 여드름'],
    mechanism: '세균 리보솜 30S 소단위에 가역 결합해 aminoacyl-tRNA가 A 부위에 들어오는 것을 막습니다.',
    warning: '태아·소아 뼈 성장 억제 및 영구치 황갈색 착색으로 임신부·8세 미만 금기! 우유·칼슘·철분과 흡착되어 흡수 저하, 식도궤양(충분한 물 복용), 광과민증 주의. Doxycycline은 대변 배설이라 신부전에도 안전합니다.'
  },
  {
    id: 'aminoglycosides',
    name: 'Gentamicin, Amikacin, Tobramycin, Streptomycin, Neomycin',
    korName: '아미노글리코사이드계 (30S 비가역 살균)',
    organ: 'systemic',
    quizGroup: 'protein-synthesis',
    category: '항균약 (단백질 합성 억제)',
    treats: ['중증 호기성 그람음성 막대균 패혈증 · 요로감염', '장구균 심내막염 시너지 병용(Gentamicin + 베타락탐)'],
    mechanism: '산소 의존적 능동수송으로 세균 내에 들어간 뒤 30S 리보솜 개시복합체를 비가역적으로 교란해 농도의존성 살균 효과를 냅니다.',
    warning: '산소가 없는 혐기성 세균에는 전혀 효과가 없습니다! 대표 3대 독성: 신독성(가역적), 내이 청각·전정 이독성(비가역적), 신경근차단.'
  },
  {
    id: 'macrolides',
    name: 'Azithromycin, Clarithromycin, Erythromycin',
    korName: '마크로라이드계 (50S 단백질 합성억제)',
    organ: 'systemic',
    quizGroup: 'protein-synthesis',
    category: '항균약 (단백질 합성 억제)',
    treats: ['마이코플라스마 · 레지오넬라 · 클라미디아 비정형 폐렴', '백일해 · H. pylori 제균(Clarithromycin)'],
    mechanism: '세균 리보솜 50S 소단위(23S rRNA)에 결합해 전위(translocation)와 펩티드 사슬 연장을 억제합니다.',
    warning: '심전도 QT 연장(Torsades de pointes 부정맥), 모틸린 수용체 자극 복통·설사 주의! Erythromycin·Clarithromycin은 강력한 CYP3A4 억제제이나 Azithromycin은 상호작용이 적습니다.'
  },
  {
    id: 'clindamycin-linezolid-chloramphenicol',
    name: 'Clindamycin (린코사마이드) · Linezolid (옥사졸리디논) · Chloramphenicol',
    korName: '클린다마이신 · 리네졸리드 · 클로람페니콜 (50S)',
    organ: 'systemic',
    quizGroup: 'protein-synthesis',
    category: '항균약 (단백질 합성 억제)',
    treats: ['횡격막 상부 흡인성 폐렴 · 구강 혐기성 감염 · 독소생산 연쇄구균(Clindamycin)', 'VRE · MRSA 폐렴(Linezolid)'],
    mechanism: '세균 리보솜 50S 소단위에 결합해 펩티드 전이 또는 개시복합체 형성을 억제합니다.',
    warning: '독성 1:1 매칭 필수: Clindamycin(C. difficile 위막성 대장염 대표 유발!), Linezolid(혈소판감소증·약한 MAO 억제로 세로토닌 증후군 주의), Chloramphenicol(신생아 회색아기증후군·재생불량성 빈혈)!'
  },
  {
    id: 'fluoroquinolones',
    name: 'Ciprofloxacin, Levofloxacin, Moxifloxacin (~floxacin)',
    korName: '플루오로퀴놀론계 (DNA gyrase 억제)',
    organ: 'systemic',
    quizGroup: 'nucleic-folate',
    category: '항균약 (핵산 · 엽산 · 혐기성)',
    treats: ['복잡성 요로감염 · 신우신염 · 녹농균 · 탄저병 · 장티푸스(Ciprofloxacin)', '지역사회 폐렴(호흡기 퀴놀론 Levofloxacin, Moxifloxacin)'],
    mechanism: '세균 DNA gyrase(Topoisomerase II)와 Topoisomerase IV를 억제해 DNA 초나선 풀림과 복제를 막는 살균제입니다.',
    warning: '소아·임신부 성장 연골 손상 금기, 아킬레스건염·건파열, 대동맥류 파열, 말초신경병증, QT 연장 주의! Moxifloxacin은 소변 배설이 적어 요로감염에는 쓰지 않습니다.'
  },
  {
    id: 'tmp-smx',
    name: 'Trimethoprim + Sulfamethoxazole (TMP-SMX, 박트림)',
    korName: '항엽산 병용 항생제 (TMP-SMX)',
    organ: 'systemic',
    quizGroup: 'nucleic-folate',
    category: '항균약 (핵산 · 엽산 · 혐기성)',
    treats: ['면역저하자 주폐포자충 폐렴(PCP) 치료 및 예방 1차약', '단순 요로감염 · 지역사회 MRSA 피부감염 · 노카르디아'],
    mechanism: 'PABA 유사체 Sulfamethoxazole(dihydropteroate synthase 억제)과 Trimethoprim(세균 DHFR 억제)이 엽산 합성 두 단계를 연속 차단해 살균 시너지를 냅니다.',
    warning: '스티븐스-존슨 증후군(설파 알레르기), 골수억제(엽산 결핍), 고칼륨혈증(Trimethoprim의 ENaC 차단 효과), G6PD 결핍자 용혈성 빈혈 주의.'
  },
  {
    id: 'metronidazole',
    name: 'Metronidazole',
    korName: '메트로니다졸 (혐기성 세균 · 원충 특화)',
    organ: 'systemic',
    quizGroup: 'nucleic-folate',
    category: '항균약 (핵산 · 엽산 · 혐기성)',
    treats: ['횡격막 하부 복강 내 혐기성 세균(Bacteroides) 감염', '트리코모나스 질염 · 아메바증 · 람블편모충증 1차약', 'H. pylori 제균 · 세균성 질염'],
    mechanism: '혐기성 미생물 내부에서만 니트로기가 환원되어 자유 라디칼을 생성함으로써 미생물 DNA 나선을 직접 파괴합니다.',
    warning: '호기성 세균에는 전혀 효과가 없습니다! 복용 중 및 종료 후 3일간 음주 시 Disulfiram 유사 숙취 독성(심한 구토·홍조) 발생하므로 절대 금주! 금속성 쓴맛 주의.'
  },
  {
    id: 'polyene-azole-antifungals',
    name: 'Amphotericin B (폴리엔) · Fluconazole, Itraconazole, Voriconazole, Posaconazole (아졸계)',
    korName: '암포테리신 B & 아졸계 전신 항진균제',
    organ: 'systemic',
    quizGroup: 'antifungal',
    category: '항진균 · 항바이러스 · 구충',
    treats: ['크립토코쿠스 수막염 · 치명적 전신 진균증(Amphotericin B + Flucytosine)', '칸디다증(Fluconazole)', '침습성 아스페르길루스증 1차약(Voriconazole)'],
    mechanism: 'Amphotericin B는 진균 세포막 Ergosterol에 결합해 구멍(pore)을 뚫고, 아졸계는 14α-demethylase(CYP)를 억제해 Ergosterol 합성을 막습니다.',
    warning: 'Amphotericin B는 오한·발열 주입반응과 심각한 신독성·저칼륨혈증·저마그네슘혈증 유발(리포좀 제형으로 완화)! 아졸계는 간독성·강력한 CYP3A4 억제, Voriconazole은 일시적 시각장애 주의.'
  },
  {
    id: 'echinocandin-terbinafine',
    name: 'Caspofungin, Micafungin, Anidulafungin (에키노칸딘) · Terbinafine (알릴아민)',
    korName: '에키노칸딘(세포벽) & 테르비나핀(무좀·조갑백선)',
    organ: 'systemic',
    quizGroup: 'antifungal',
    category: '항진균 · 항바이러스 · 구충',
    treats: ['칸디다 균혈증(칸디다혈증) 1차 정맥 항진균제(에키노칸딘)', '손발톱 무좀(조갑백선) · 피부 백선 1차 경구약(Terbinafine)'],
    mechanism: '에키노칸딘은 진균 세포벽 β-(1,3)-D-glucan 합성을 억제(진균계의 페니실린!)하고, Terbinafine은 Squalene epoxidase를 차단합니다.',
    warning: '에키노칸딘은 신독성이 거의 없으나 크립토코쿠스에는 무효합니다. 경구 Terbinafine은 간기능 검사 확인 필요.'
  },
  {
    id: 'herpes-cmv-antivirals',
    name: 'Acyclovir, Valacyclovir, Famciclovir (헤르페스·수두·대상포진) · Ganciclovir, Valganciclovir, Foscarnet, Letermovir (CMV)',
    korName: '헤르페스 · 거대세포바이러스(CMV) 항바이러스제',
    organ: 'systemic',
    quizGroup: 'antiviral',
    category: '항진균 · 항바이러스 · 구충',
    treats: ['단순포진 · 대상포진 · 헤르페스 뇌염(Acyclovir)', '이식 · AIDS 환자 CMV 망막염·폐렴(Ganciclovir)'],
    mechanism: '바이러스 티미딘 키나아제에 의해 감염된 세포 안에서만 인산화된 뒤 바이러스 DNA 중합효소를 선택적으로 종결시킵니다(Foscarnet은 인산화 없이 직접 억제).',
    warning: '고용량 정맥 Acyclovir는 신세뇨관 내 결정 침착 신독성 예방을 위해 충분한 수액 공급 필수! Ganciclovir는 골수억제(백혈구감소), Foscarnet은 신독성·저칼슘혈증 주의.'
  },
  {
    id: 'flu-covid-antivirals',
    name: 'Oseltamivir (타미플루), Peramivir, Zanamivir, Baloxavir (독감) · Nirmatrelvir + Ritonavir (팍스로비드), Remdesivir (코로나19)',
    korName: '인플루엔자 & 코로나19 항바이러스제',
    organ: 'systemic',
    quizGroup: 'antiviral',
    category: '항진균 · 항바이러스 · 구충',
    treats: ['A·B형 인플루엔자 치료 및 노출 후 예방', '중증 진행 고위험군 경·중등증 코로나19 조기 치료'],
    mechanism: '인플루엔자 뉴라미니다아제 억제(Oseltamivir — 바이러스 방출 차단) 또는 캡 의존 엔도뉴클레아제 억제(Baloxavir 1회 복용), 코로나 3CL 단백분해효소 억제(팍스로비드)로 증식을 막습니다.',
    warning: '증상 발생 초기(독감 48시간, 코로나 5일 이내) 투여 시 가장 효과적! 팍스로비드의 Ritonavir는 초강력 CYP3A4 억제제라 스타틴·항부정맥제 등 병용 금기 약물 확인 필수!'
  },
  {
    id: 'hiv-art',
    name: 'Bictegravir, Dolutegravir (통합효소 INSTI) · Tenofovir, Emtricitabine, Abacavir (NRTI) · Ritonavir/Darunavir (PI) · Efavirenz (NNRTI)',
    korName: 'HIV 항레트로바이러스 병용요법 (ART)',
    organ: 'systemic',
    quizGroup: 'antiviral',
    category: '항진균 · 항바이러스 · 구충',
    treats: ['HIV 감염 표준 1일 1정 복합제 치료(2 NRTI + 1 INSTI)', '노출 전·후 감염 예방(PrEP · PEP)'],
    mechanism: '역전사효소(NRTI·NNRTI), 숙주 유전체 삽입 통합효소(INSTI — 현대 1차 핵심!), 단백분해효소(PI), 진입(Maraviroc) 단계를 다중 차단합니다.',
    warning: 'Abacavir 투여 전 HLA-B*5701 치명적 과민반응 유전자 검사 필수!'
  },
  {
    id: 'antimalarial-anthelmintic',
    name: 'Chloroquine, Primaquine, Atovaquone-Proguanil, Artemisinin (말라리아) · Albendazole (선충) · Praziquantel (흡충·조충)',
    korName: '항말라리아제 & 구충제',
    organ: 'systemic',
    quizGroup: 'antifungal',
    category: '항진균 · 항바이러스 · 구충',
    treats: ['삼일열 말라리아 간 수면소체 근치(Primaquine) · 열대열 말라리아(Artemisinin)', '회충 · 요충 · 편충(Albendazole)', '간흡충(간디스토마) · 폐흡충 · 민촌충(Praziquantel)'],
    mechanism: 'Albendazole은 기생충 β-튜불린 미세소관 합성을 막아 포도당 흡수를 고갈시키고, Praziquantel은 흡충 세포막 Ca²⁺ 투과성을 급증시켜 강직 마비를 유도합니다.',
    warning: 'Primaquine은 G6PD 결핍자 급성 용혈빈혈 주의! 일반 구충제(Albendazole)로는 생선회로 감염되는 간디스토마가 치료되지 않으며 반드시 Praziquantel이 필요합니다!'
  },

  // ======================== 16. 항암 & 면역약리 ========================
  {
    id: 'chemo-alkylating',
    name: 'Cyclophosphamide, Ifosfamide, Busulfan, Melphalan, Temozolomide',
    korName: '알킬화제 항암제',
    organ: 'immune',
    quizGroup: 'chemo-cytotoxic',
    category: '세포독성 항암제',
    treats: ['림프종 · 백혈병 · 유방암 · 육종 · 중증 루푸스 신염(Cyclophosphamide)', '교모세포종 뇌종양(Temozolomide — BBB 통과)'],
    mechanism: '세포주기 비특이적으로 구아닌 염기(N7)에 알킬기를 공유결합시켜 DNA 가닥 간 교차결합과 세포사멸을 일으킵니다.',
    warning: '골수억제·생식선 불임 주의! Cyclophosphamide·Ifosfamide 대사체(Acrolein)가 일으키는 출혈성 방광염은 수액 공급과 해독제 Mesna로 예방합니다! Busulfan은 폐섬유화 주의.'
  },
  {
    id: 'chemo-platinum',
    name: 'Cisplatin, Carboplatin, Oxaliplatin',
    korName: '백금 착물 항암제',
    organ: 'immune',
    quizGroup: 'chemo-cytotoxic',
    category: '세포독성 항암제',
    treats: ['폐암 · 고환암 · 방광암 · 두경부암(Cisplatin)', '난소암(Carboplatin)', '대장암 FOLFOX 요법(Oxaliplatin)'],
    mechanism: '백금 원자가 암세포 DNA 인접 구아닌 염기들과 결합해 DNA 복제와 전사를 차단합니다.',
    warning: '약물별 특이 독성 구분: Cisplatin(심한 신독성·청각 이독성·극심한 구토 → 강제 수액 이뇨), Carboplatin(골수억제), Oxaliplatin(찬물 접촉 시 악화되는 한랭 유발 말초신경병증)!'
  },
  {
    id: 'chemo-antimetabolites',
    name: '5-Fluorouracil (5-FU), Capecitabine, Pemetrexed, Methotrexate, Cytarabine, Gemcitabine, 6-MP',
    korName: '항대사성 항암제 (S기 특이)',
    organ: 'immune',
    quizGroup: 'chemo-cytotoxic',
    category: '세포독성 항암제',
    treats: ['대장암 · 위암(5-FU, Capecitabine)', '비편평 비소세포폐암(Pemetrexed)', '췌장암(Gemcitabine)', '급성백혈병(Cytarabine, 6-MP)'],
    mechanism: '세포분열 S기에서 엽산·피리미딘·퓨린 대사 효소(Thymidylate synthase 등)를 속여 암세포 DNA·RNA 합성을 멈춥니다.',
    warning: '고용량 Methotrexate 항암 투여 후 정상 세포 구제를 위해 Leucovorin(Folinic acid) 구제요법을 시행합니다! Capecitabine은 손발증후군 흔함.'
  },
  {
    id: 'chemo-microtubule',
    name: 'Paclitaxel, Docetaxel (탁산계) · Vincristine, Vinblastine (빈카 알칼로이드)',
    korName: '미세소관 저해 항암제 (M기 특이)',
    organ: 'immune',
    quizGroup: 'chemo-cytotoxic',
    category: '세포독성 항암제',
    treats: ['유방암 · 난소암 · 폐암 · 위암(Paclitaxel, Docetaxel)', '림프종 · 급성림프모구백혈병(Vincristine, Vinblastine)'],
    mechanism: '유사분열 M기 방추사에서 Vinca는 튜불린 중합(형성)을 막고, Taxane은 미세소관을 과도하게 고정시켜 해중합(분해)을 막아 분열을 정지시킵니다.',
    warning: 'Vincristine은 골수억제는 적으나 용량제한 감각·운동 말초신경병증(손발저림·장마비)이 특징적이며, 척수강 내 오주입 시 치명적입니다!'
  },
  {
    id: 'chemo-topo-antibiotics',
    name: 'Irinotecan, Topotecan (Topo I) · Etoposide (Topo II) · Doxorubicin (안트라사이클린) · Bleomycin',
    korName: '토포이소머라제 억제제 & 항암항생제',
    organ: 'immune',
    quizGroup: 'chemo-cytotoxic',
    category: '세포독성 항암제',
    treats: ['전이성 대장암 FOLFIRI(Irinotecan)', '소세포폐암 · 고환암(Etoposide)', '유방암 · 림프종 · 육종(Doxorubicin)', '호지킨림프종 · 고환암(Bleomycin)'],
    mechanism: 'DNA 절단·재결합 효소(Topoisomerase I/II)를 억제하거나, DNA 염기쌍 삽입·자유라디칼 생성(Doxorubicin, Bleomycin)으로 암세포를 파괴합니다.',
    warning: '시험 0순위 독성: Doxorubicin(누적 용량 비가역적 확장성 심근병증 → 심장보호제 Dexrazoxane), Bleomycin(폐섬유화), Irinotecan(콜린성·지연성 중증 설사 → Atropine/Loperamide)!'
  },
  {
    id: 'chemo-tki',
    name: 'Imatinib, Dasatinib (BCR-ABL) · Osimertinib, Gefitinib, Erlotinib (EGFR) · Alectinib (ALK) · Lenvatinib, Sunitinib',
    korName: '경구 티로신 키나아제 표적항암제 (TKI, ~nib)',
    organ: 'immune',
    quizGroup: 'chemo-targeted-io',
    category: '표적항암제 · 면역항암제',
    treats: ['필라델피아 염색체 만성골수성백혈병 · GIST(Imatinib)', 'EGFR 변이 비소세포폐암 1차약(Osimertinib)', 'ALK 양성 폐암(Alectinib)'],
    mechanism: '암세포 생존·증식을 유도하는 돌연변이 수용체 또는 융합 티로신 키나아제의 ATP 결합 부위를 경구 소분자로 정밀 차단합니다.',
    warning: '탈모·골수억제는 적으나 Imatinib(눈주위 부종·체액저류), EGFR 억제제(여드름양 피부발진·설사·간질성 폐렴) 주의.'
  },
  {
    id: 'chemo-mab-proteasome',
    name: 'Trastuzumab (HER2) · Rituximab (CD20) · Cetuximab (EGFR) · Bevacizumab (VEGF) · Bortezomib (프로테아좀)',
    korName: '단클론항체 & 프로테아좀 표적항암제',
    organ: 'immune',
    quizGroup: 'chemo-targeted-io',
    category: '표적항암제 · 면역항암제',
    treats: ['HER2 양성 유방암·위암(Trastuzumab)', 'B세포 비호지킨림프종(Rituximab)', '대장암·난소암 신생혈관 억제(Bevacizumab)', '다발골수종(Bortezomib)'],
    mechanism: '종양 표면 항원(HER2, CD20), 신생혈관 성장인자(VEGF), 또는 다발골수종 단백질 분해 복합체(26S 프로테아좀)를 표적 억제합니다.',
    warning: 'Trastuzumab(가역적 심박출률 감소 심장독성), Bevacizumab(고혈압·단백뇨·위장관 천공·출혈 → 수술 전후 휴약 필수), Rituximab(B형 간염 재활성화) 주의!'
  },
  {
    id: 'immune-checkpoint-inhibitors',
    name: 'Pembrolizumab (키트루다), Nivolumab (옵디보) [PD-1] · Atezolizumab, Durvalumab [PD-L1] · Ipilimumab [CTLA-4]',
    korName: '면역관문억제제 (3세대 면역항암제)',
    organ: 'immune',
    quizGroup: 'chemo-targeted-io',
    category: '표적항암제 · 면역항암제',
    treats: ['비소세포폐암 · 흑색종 · 신세포암 · 위암 · 요로상피암 · MSI-H 고형암'],
    mechanism: '암세포가 T세포의 면역 브레이크(PD-1/PD-L1, CTLA-4)를 밟아 회피하는 것을 차단해 환자 자신의 세포독성 T림프구가 암을 공격하게 합니다.',
    warning: '일반 항암 부작용 대신 과활성화된 T세포가 정상 장기를 공격하는 면역관련 이상반응(irAE: 면역성 폐렴, 대장염, 갑상샘염, 뇌하수체염, 간염 → 스테로이드로 치료) 주의!'
  },
  {
    id: 'calcineurin-inhibitors',
    name: 'Tacrolimus (FK506, 프로그랍), Cyclosporine',
    korName: '칼시뉴린 억제제 (장기이식 핵심 면역억제)',
    organ: 'immune',
    quizGroup: 'immunosuppressant',
    category: '이식면역억제 · 면역글로불린',
    treats: ['신장 · 간 · 심장 등 고형장기이식 거부반응 예방 핵심 약물', '조혈모세포이식 이식편대숙주병 · 중증 아토피(외용 Tacrolimus)'],
    mechanism: '세포 내 Immunophilin(FKBP-12 또는 Cyclophilin)과 결합해 Calcineurin 탈인산화효소를 억제함으로써 T세포 활성의 핵심인 IL-2 전사(NFAT)를 차단합니다.',
    warning: '공통 핵심 독성은 용량의존적 신독성·고혈압·고칼륨혈증(혈중농도 TDM 필수)! Tacrolimus는 당뇨·신경독성, Cyclosporine은 잇몸비대·다모증이 특징적입니다.'
  },
  {
    id: 'mtor-antimetabolite-immuno',
    name: 'Sirolimus, Everolimus (mTOR 억제) · Mycophenolate mofetil (MMF), Azathioprine (림프구 증식 억제)',
    korName: 'mTOR 억제제 & 마이코페놀레이트 (이식 병용약)',
    organ: 'immune',
    quizGroup: 'immunosuppressant',
    category: '이식면역억제 · 면역글로불린',
    treats: ['장기이식 3제 면역억제 병용(Tacrolimus + MMF + 스테로이드)', '관상동맥 약물방출 스텐트 재협착 방지 코팅(Everolimus, Sirolimus)'],
    mechanism: 'mTOR 억제제는 IL-2 수용체 이후 세포주기(G1→S) 진행을 막고, MMF는 T·B 림프구가 전적으로 의존하는 신생 구아닌 합성 효소(IMPDH)를 선택 차단합니다.',
    warning: 'Sirolimus는 신독성은 적으나 고지혈증·구내염·창상치유 지연 유발! MMF는 설사·백혈구감소 및 심각한 태아 기형 유발 주의.'
  },
  {
    id: 'immunoglobulins-interferons',
    name: 'IVIG (정맥 면역글로불린) · Rh₀(D) 면역글로불린 (Rh₀GAM) · Basiliximab (항-IL-2R) · Interferon-β, Interferon-γ',
    korName: '면역글로불린 · 이식유도항체 · 인터페론',
    organ: 'immune',
    quizGroup: 'immunosuppressant',
    category: '이식면역억제 · 면역글로불린',
    treats: ['가와사키병 · 길랑-바레 증후군 · 면역성 혈소판감소증(IVIG)', 'Rh 음성 산모 태아 적아구증 예방(Rh₀GAM)', '신장이식 급성거부 유도예방(Basiliximab)', '재발성 다발성경화증(IFN-β) · 만성 육아종증(IFN-γ)'],
    mechanism: '다클론 공여자 IgG로 자가항체·대식세포를 중화하거나(IVIG), 활성 T세포 IL-2 수용체 CD25(Basiliximab) 및 선천·적응 면역 신호를 조절합니다.',
    warning: 'Rh₀GAM은 Rh(-) 산모가 Rh(+) 아기를 임신했을 때 임신 28주 및 분만 후 72시간 이내에 투여해 모체 감작을 예방합니다.'
  }
];

