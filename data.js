// 약물학 인체 작용 아틀라스 데이터 (2p 핵심 요약 + 15p 전 단원 정리 통합본)

window.PHARMA_ORGANS = [
  {
    id: 'brain',
    name: '뇌 & 중추신경계',
    enName: 'Brain & CNS',
    color: '#6366f1',
    softBg: '#eef2ff',
    summary: '파킨슨병, 우울증, 불안·불면(BZD·Orexin·Melatonin), 항경련(발작유형별), 항정신병, 전신마취, 오피오이드, 시상하부·뇌하수체 호르몬, 천연신경독소',
    anchor: { x: 200, y: 62 },
    zoomOrigin: '50% 10%'
  },
  {
    id: 'eye',
    name: '눈 (안과)',
    enName: 'Eye / Ocular',
    color: '#0ea5e9',
    softBg: '#e0f2fe',
    summary: '녹내장 안압 저하(프로스타노이드, α2 효능약, 콜린 효능약, CA 억제약), 산동제(Tropicamide)',
    anchor: { x: 222, y: 80 },
    zoomOrigin: '54% 13%'
  },
  {
    id: 'thyroid',
    name: '갑상샘',
    enName: 'Thyroid Gland',
    color: '#a855f7',
    softBg: '#faf5ff',
    summary: '갑상샘 항진증(Methimazole·PTU·요오드화물·방사성요오드·Propranolol) 및 저하증(Levothyroxine·Liothyronine)',
    anchor: { x: 200, y: 124 },
    zoomOrigin: '50% 21%'
  },
  {
    id: 'lungs',
    name: '폐 & 기관지',
    enName: 'Lungs & Bronchi',
    color: '#06b6d4',
    softBg: '#ecfeff',
    summary: '천식·COPD(β2 효능약·항무스카린·ICS·LT억제·표적항체), 진해약, 1·2차 결핵치료제, 폐동맥고혈압',
    anchor: { x: 242, y: 196 },
    zoomOrigin: '58% 33%'
  },
  {
    id: 'heart',
    name: '심장',
    enName: 'Heart',
    color: '#ef4444',
    softBg: '#fef2f2',
    summary: '협심증(질산염·CCB·BB·Ranolazine), 심부전(Digoxin·PDE3·Sacubitril), 심부정맥(Class 1~4·Adenosine)',
    anchor: { x: 194, y: 206 },
    zoomOrigin: '48% 34%'
  },
  {
    id: 'vessels',
    name: '혈관 & 혈액',
    enName: 'Vessels & Blood',
    color: '#e11d48',
    softBg: '#fff1f2',
    summary: '항고혈압(ACEi·ARB·Renin·혈관확장), 항응고(Heparin·Warfarin·DOAC), 섬유소용해(tPA), 항혈소판, 지혈약, 빈혈·조혈',
    anchor: { x: 120, y: 222 },
    zoomOrigin: '32% 38%'
  },
  {
    id: 'liver',
    name: '간 & 대사',
    enName: 'Liver & Metabolism',
    color: '#b45309',
    softBg: '#fffbeb',
    summary: '이상지질혈증(Statin·Fibrate·PCSK9·Niacin·Ezetimibe), 간 포도당 생성 억제(Metformin), 알코올 대사(Disulfiram), 항간염약',
    anchor: { x: 168, y: 266 },
    zoomOrigin: '42% 45%'
  },
  {
    id: 'stomach',
    name: '위장관',
    enName: 'GI Tract',
    color: '#f59e0b',
    softBg: '#fefce8',
    summary: '위산억제(제산제·H2·PPI·점막보호), 운동촉진(Metoclopramide), 완하약(6대분류), 지사약, IBS, 항구토(5-HT3·NK1)',
    anchor: { x: 222, y: 288 },
    zoomOrigin: '54% 49%'
  },
  {
    id: 'pancreas',
    name: '췌장 (혈당 조절)',
    enName: 'Pancreas',
    color: '#eab308',
    softBg: '#fefce8',
    summary: '인슐린 제제(초속효~지속형), 인슐린 분비촉진(SU·메글리티나이드), GLP-1·DPP-4, TZD, α-glucosidase 억제약',
    anchor: { x: 212, y: 312 },
    zoomOrigin: '53% 53%'
  },
  {
    id: 'adrenal',
    name: '부신',
    enName: 'Adrenal Gland',
    color: '#d97706',
    softBg: '#fff7ed',
    summary: '글루코코르티코이드, 미네랄코르티코이드 및 스테로이드 합성 억제약(Metyrapone·Etomidate·Mitotane 등)',
    anchor: { x: 164, y: 306 },
    zoomOrigin: '41% 52%'
  },
  {
    id: 'kidney',
    name: '신장 (콩팥)',
    enName: 'Kidney',
    color: '#10b981',
    softBg: '#ecfdf5',
    summary: '이뇨약(CA·SGLT2·아데노신A1·고리·Thiazide·K보존·삼투성·ADH길항) 및 과민성방광(β3 효능약)',
    anchor: { x: 236, y: 334 },
    zoomOrigin: '59% 56%'
  },
  {
    id: 'reproductive',
    name: '생식기관 & 전립선',
    enName: 'Reproductive & Prostate',
    color: '#ec4899',
    softBg: '#fdf2f8',
    summary: '에스트로겐·프로게스틴·SERMs·아로마타제억제, 자궁수축·유산(PGE/PGF/옥시토신), 전립선비대증·항안드로겐',
    anchor: { x: 200, y: 398 },
    zoomOrigin: '50% 66%'
  },
  {
    id: 'bones',
    name: '뼈 & 관절',
    enName: 'Bones & Joints',
    color: '#64748b',
    softBg: '#f1f5f9',
    summary: '골다공증(비스포스포네이트·Denosumab·Teriparatide·Cinacalcet), 통풍(생성억제·배설촉진·급성), NSAIDs, DMARDs',
    anchor: { x: 244, y: 495 },
    zoomOrigin: '60% 80%'
  },
  {
    id: 'muscle',
    name: '골격근 & 말초신경',
    enName: 'Muscle & Peripheral Nerves',
    color: '#f97316',
    softBg: '#fff7ed',
    summary: '신경근차단약(비탈분극·탈분극), 중추/직접 근이완약, 국소마취약(에스테르/아마이드), 자율신경 콜린·아드레날린 전달',
    anchor: { x: 150, y: 482 },
    zoomOrigin: '38% 78%'
  },
  {
    id: 'systemic',
    name: '전신 감염 & 알레르기',
    enName: 'Infection & Allergy',
    color: '#14b8a6',
    softBg: '#f0fdfa',
    summary: '항균약(세포벽·30S/50S·핵산·엽산), 항진균약, 항바이러스(헤르페스·CMV·독감·HIV), 항말라리아, H1 항히스타민',
    anchor: { x: 334, y: 150 },
    zoomOrigin: '75% 28%'
  },
  {
    id: 'immune',
    name: '항암 & 면역약리',
    enName: 'Oncology & Immunology',
    color: '#8b5cf6',
    softBg: '#f5f3ff',
    summary: '세포독성 항암제(알킬화·백금·항대사·미세소관·토포이소머라제), 표적항암제(TKI·VEGF·HER2), 면역억제제·단일클론항체',
    anchor: { x: 66, y: 150 },
    zoomOrigin: '22% 28%'
  }
];

window.PHARMA_DRUGS = [
  // ======================== 1. 뇌 & 중추신경계 ========================
  {
    id: 'rivastigmine',
    name: 'Rivastigmine',
    korName: '리바스티그민',
    organ: 'brain',
    quizGroup: 'cholinergic',
    category: '콜린성수용체 약 (ChE 억제)',
    treats: ['알츠하이머병(치매)'],
    mechanism: '뇌 내 아세틸콜린 분해효소(AChE)를 억제하여 중추 콜린성 신경전달을 증가시킴.',
    warning: '중추에 침투하여 인지 기능을 보조.'
  },
  {
    id: 'indirect-sympathomimetics',
    name: 'Amphetamine / Methylphenidate / Modafinil / Atomoxetine',
    korName: '간접작용 교감신경효능약 (중추각성)',
    organ: 'brain',
    quizGroup: 'adrenergic',
    category: '간접작용 교감신경효능약',
    treats: ['ADHD', '기면병·각성 유지'],
    mechanism: 'Amphetamine·Methylphenidate·Modafinil은 카테콜아민 유리를 촉진하고, Atomoxetine·Reboxetine·Sibutramine은 재흡수를 억제해 중추 각성을 높임.',
    warning: 'Tyramine은 MAO 억제제 복용 중 섭취 시 악성고혈압 유발!'
  },
  {
    id: 'alpha2-central',
    name: 'Clonidine / Methyldopa / Guanfacine / Dexmedetomidine',
    korName: '중추 α2 수용체 효능약',
    organ: 'brain',
    quizGroup: 'antihypertensive',
    category: '직접작용 교감신경효능약 / 항고혈압약',
    treats: ['고혈압(Clonidine, Methyldopa)', '진정·마취 보조(Dexmedetomidine)'],
    mechanism: '중추신경계의 시냅스 전 α2 수용체를 자극해 교감신경 유출(노르에피네프린 방출)을 억제하여 혈압을 낮추고 진정을 유도함.',
    warning: 'Clonidine 갑작스러운 중단 시 반동성 고혈압 주의.'
  },
  {
    id: 'buspirone',
    name: 'Buspirone',
    korName: '부스피론',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '세로토닌수용체 효능약 / 항불안약',
    treats: ['범불안장애 (항불안약)'],
    mechanism: '5-HT1A 수용체 부분 효능약(D2 수용체 친화력 있음)으로, 진정·의존성 부담이 적게 불안을 완화함.',
    warning: '벤조다이아제핀과 달리 즉각적 진정이나 항경련 효과는 없음.'
  },
  {
    id: 'orexin-antagonists',
    name: 'Suvorexant / Almorexant',
    korName: '수보렉산트 / 알모렉산트 (Orexin 길항약)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정수면약 (Orexin 수용체 길항약)',
    treats: ['불면증 (수면 유지)'],
    mechanism: '시상하부에서 각성 조절에 관여하는 Orexin A, B 수용체를 차단하여 각성 신호를 억제하고 수면을 유도함.',
    warning: '참고: Orexin 신경세포 소실로 발생하는 발작적 졸음 질환이 기면병(Narcolepsy).'
  },
  {
    id: 'melatonin-agonists',
    name: 'Ramelteon / Tasimelteon',
    korName: '라멜테온 / 타시멜테온 (멜라토닌 효능약)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정수면약 (Melatonin 수용체 효능약)',
    treats: ['입면 장애 불면증', '일주기 리듬 수면장애'],
    mechanism: 'CNS 시신경 교차위핵(SCN)의 MT1, MT2 수용체를 활성화하여 생체 시계를 조절함. (CYP1A2 대사)',
    warning: 'CYP1A2 억제약인 Fluvoxamine 병용 시 Ramelteon 혈중농도 50배 이상 증가! Rifampin 병용 시 효과 감소.'
  },
  {
    id: 'benzodiazepines',
    name: 'Diazepam, Lorazepam, Midazolam, Alprazolam, Triazolam',
    korName: '벤조다이아제핀계',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정수면약 / 항경련약',
    treats: ['불안증', '불면증', '과도음주 경련·간질중첩증', '정맥주사용 마취(Midazolam)'],
    mechanism: 'GABA-A 수용체의 염소통로 개방 빈도를 높여 중추신경계를 진정시킴.',
    warning: '모든 수면진정약은 태반 통과 및 모유 검출! 과량투여 해독제는 Flumazenil.'
  },
  {
    id: 'flumazenil',
    name: 'Flumazenil',
    korName: '플루마제닐',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정수면약 (해독제)',
    treats: ['벤조다이아제핀 과량투여 해독'],
    mechanism: '벤조다이아제핀 결합 부위를 경쟁적으로 차단하는 정맥투여용 해독제.',
    warning: 'Phenobarbital(바르비투르산계)의 작용은 차단하지 못함!'
  },
  {
    id: 'barbiturates-zdrugs',
    name: 'Barbiturates (Phenobarbital, Thiopental) / Z-drugs (Zolpidem, Zaleplon, Eszopiclone)',
    korName: '바르비투르산계 / 새로운 수면약(Z-drugs)',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '진정수면약',
    treats: ['불면증(Zolpidem, Zaleplon, Eszopiclone)', '마취·경련(Thiopental, Phenobarbital)'],
    mechanism: 'Barbiturates는 GABA-A 염소통로 개방 시간을 연장(고용량 호흡억제 위험). Z-drugs는 벤조다이아제핀 수용체 아형에 선택적으로 결합해 수면 유도.',
    warning: 'Barbiturates는 Flumazenil로 해독 불가.'
  },
  {
    id: 'naltrexone-acamprosate',
    name: 'Naltrexone / Acamprosate',
    korName: '날트렉손 / 아캄프로세이트',
    organ: 'brain',
    quizGroup: 'cns-sedative',
    category: '알코올 중독 치료약',
    treats: ['알코올 중독 재발 위험 감소'],
    mechanism: 'Naltrexone: 오피오이드 수용체 비특이적 경쟁적 길항약. Acamprosate: NMDA 수용체 길항 및 GABA-A 수용체 효능 작용으로 재발 감소.',
    warning: '금주 유지 및 음주 갈망 억제.'
  },
  {
    id: 'seizure-focal-na',
    name: 'Carbamazepine / Oxcarbazepine / Phenytoin / Lacosamide',
    korName: '소듐통로차단 항경련약 (국소발작)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (국소·부분발현발작)',
    treats: ['국소(부분발현) 발작'],
    mechanism: '신경세포의 전압작동 소듐(Na⁺) 통로를 차단하여 과도한 반복 발화를 억제함.',
    warning: 'Phenytoin·Carbamazepine은 간대사 효소 유도 및 약물상호작용 주의.'
  },
  {
    id: 'seizure-broad',
    name: 'Valproate / Lamotrigine / Levetiracetam / Topiramate / Zonisamide',
    korName: '광범위 항경련약 (발프로에이트 등)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (전신·광범위 발작)',
    treats: ['전신발현 발작', '양극성장애·조증(Valproate)', '레녹스-가스토 증후군(Topiramate, Lamotrigine)'],
    mechanism: 'Na⁺/Ca²⁺ 통로 억제, GABA 증강 등 다중 기전으로 광범위한 발작을 억제함.',
    warning: 'Valproate는 전신발현발작 1차 약물이자 조증 치료제.'
  },
  {
    id: 'seizure-absence',
    name: 'Ethosuximide / Trimethadione',
    korName: '에토숙시미드 / 트리메타디온',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (전신소발작)',
    treats: ['전신소발작 (결신발작, Absence seizure)'],
    mechanism: '시상(thalamus) 신경세포의 T-형 칼슘통로를 차단하여 소발작을 선택적으로 억제함.',
    warning: '전신소발작에 특화된 칼슘통로 차단 항경련약.'
  },
  {
    id: 'seizure-special',
    name: 'Gabapentin, Pregabalin / Vigabatrin, Tiagabine / Perampanel / Cannabidiol / Everolimus',
    korName: '특수 항경련약 (영아연축·드라베·GABA)',
    organ: 'brain',
    quizGroup: 'antiseizure',
    category: '항경련약 (기타·특수 증후군)',
    treats: ['국소발작·신경병증통증(Gabapentin, Pregabalin)', '영아연축(Vigabatrin)', '드라베증후군(Cannabidiol, Stiripentol)', '결절경화증 발작(Everolimus)'],
    mechanism: 'Vigabatrin·Tiagabine은 GABA 기전 조절. Perampanel은 AMPA 수용체 차단. Retigabine은 포타슘통로 개방.',
    warning: '영아연축 → Vigabatrin, 드라베증후군 → Cannabidiol/Stiripentol/Fenfluramine 구분.'
  },
  {
    id: 'inhalation-anesthetics',
    name: 'Halothane, Enflurane, Isoflurane, Desflurane, Sevoflurane, N₂O',
    korName: '흡입마취약',
    organ: 'brain',
    quizGroup: 'anesthetic',
    category: '전신마취약',
    treats: ['전신마취 유도 및 유지'],
    mechanism: '호흡기를 통해 흡수되어 중추신경계 억제(의식·통증·반사 소실)를 유도함.',
    warning: 'Halothane 등은 감수성 환자에서 악성고열증 유발 가능(치료: Dantrolene).'
  },
  {
    id: 'iv-anesthetics',
    name: 'Propofol, Etomidate, Ketamine, Thiopental, Midazolam',
    korName: '정맥마취약',
    organ: 'brain',
    quizGroup: 'anesthetic',
    category: '전신마취약',
    treats: ['정맥 전신마취 유도·진정'],
    mechanism: 'Propofol·Etomidate·Barbiturate·BZD는 주로 GABA-A 증강, Ketamine은 NMDA 수용체 차단(해리성 마취).',
    warning: 'Etomidate는 부신 스테로이드 합성 억제 작용도 있음.'
  },
  {
    id: 'carbidopa-sinemet',
    name: 'Levodopa / Carbidopa / Sinemet / Stalevo',
    korName: '레보도파 & 카르비도파 복합제',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨증 치료약',
    treats: ['파킨슨병'],
    mechanism: 'Carbidopa는 BBB를 통과하지 않고 말초 decarboxylase를 억제하여 Levodopa의 뇌 내 이동을 늘림. Sinemet(Levodopa+Carbidopa), Stalevo(+Entacapone).',
    warning: '파킨슨병의 가장 강력한 중심 치료제.'
  },
  {
    id: 'dopamine-agonists-parkinson',
    name: 'Pramipexole / Ropinirole / Bromocriptine / Apomorphine / Benztropine',
    korName: '도파민 효능약 & 항콜린 파킨슨약',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨증 치료약',
    treats: ['파킨슨병', '고프로락틴혈증(Bromocriptine)'],
    mechanism: 'Pramipexole·Ropinirole·Apomorphine은 도파민 수용체를 직접 자극. Benztropine·Biperiden은 3급 아민 항무스카린약으로 중추 진전(떨림)을 완화함.',
    warning: '충동조절장애·기립성 저혈압 주의.'
  },
  {
    id: 'selegiline-rasagiline',
    name: 'Selegiline / Rasagiline (~giline)',
    korName: '셀레길린 / 라사길린 (MAO-B 억제약)',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨증 치료약 (MAO 억제약)',
    treats: ['파킨슨병', '알츠하이머 보조'],
    mechanism: '뇌 내 MAO(모노아민산화효소)를 억제하여 도파민 분해를 차단함.',
    warning: '티라민이 많은 치즈·소시지 과량 섭취 시 악성고혈압 주의!'
  },
  {
    id: 'entacapone-tolcapone',
    name: 'Entacapone / Tolcapone',
    korName: '엔타카폰 / 톨카폰 (COMT 억제약)',
    organ: 'brain',
    quizGroup: 'parkinson',
    category: '파킨슨증 치료약 (COMT 억제약)',
    treats: ['파킨슨병 (Levodopa 보조)'],
    mechanism: 'COMT를 억제해 3-O-methyldopa 농도를 낮추고 Levodopa의 뇌 이행과 지속시간을 늘림.',
    warning: 'Tolcapone은 간부전 보고가 있어 간질환 환자 금기!'
  },
  {
    id: 'antipsychotics-1st',
    name: 'Chlorpromazine, Fluphenazine / Haloperidol',
    korName: '1세대(정형) 항정신병약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병약 (1세대)',
    treats: ['조현병', '급성 정신병적 흥분'],
    mechanism: 'Phenothiazine 유도체(Chlorpromazine) 및 Butyrophenone 유도체(Haloperidol)로 중추 D2 도파민 수용체를 강하게 차단함.',
    warning: '추체외로 증상(EPS) 및 고프로락틴혈증 주의.'
  },
  {
    id: 'antipsychotics-2nd-lithium',
    name: 'Olanzapine, Clozapine, Risperidone, Quetiapine, Aripiprazole / Lithium',
    korName: '2세대 항정신병약 & 리튬',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항정신병약 (2세대) & 기분안정제',
    treats: ['조현병 (양성·음성 증상)', '양극성장애·조증(Lithium)'],
    mechanism: '2세대 항정신병약은 5-HT2A 및 D2 수용체를 함께 조절. Lithium은 양극성장애 및 조증의 대표 안정제.',
    warning: 'Lithium은 신장에서 ADH 길항(요붕증) 유발 가능.'
  },
  {
    id: 'ssri-snri',
    name: 'Fluoxetine, Sertraline, Escitalopram, Fluvoxamine / Duloxetine, Venlafaxine',
    korName: 'SSRI & SNRI 항우울약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항우울약 (SSRI / SNRI)',
    treats: ['우울증', '불안장애', '비만 보조(Fluoxetine)'],
    mechanism: 'SSRI는 세로토닌 재흡수 선택적 억제, SNRI는 세로토닌+노르에피네프린 재흡수 억제.',
    warning: 'Fluoxetine은 성기능장애·설사·체중감소 부작용(비만에도 활용). Fluvoxamine은 CYP1A2 강력 억제!'
  },
  {
    id: 'tca-atypical-maoi',
    name: 'Clomipramine, Amitriptyline (TCA) / Nefazodone, Trazodone / Bupropion / Ketamine / Phenelzine',
    korName: 'TCA · 비정형 · MAOI 항우울약',
    organ: 'brain',
    quizGroup: 'psych-antidepressant',
    category: '항우울약 (TCA · 5-HT2 · NMDA · MAOI)',
    treats: ['우울증', '치료저항성 우울증(Ketamine/Esketamine)', '산후우울증(Brexanolone)'],
    mechanism: 'TCA(Clomipramine 등): NE/5-HT 재흡수 억제. Nefazodone·Trazodone: 5-HT2 차단. Bupropion: 단환계. Esketamine: NMDA 차단. Brexanolone: GABA-A 조절. Phenelzine·Tranylcypromine: MAOI.',
    warning: 'MAOI는 티라민 치즈 반응 및 세로토닌 증후군 주의.'
  },
  {
    id: 'opioids-strong',
    name: 'Morphine, Methadone, Fentanyl / Buprenorphine',
    korName: '강한 오피오이드 & 복합 효능-길항약',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '오피오이드 진통약',
    treats: ['극심한 통증(마약성 진통)', '헤로인 중독 치료(Methadone, Buprenorphine)'],
    mechanism: '중추 μ 오피오이드 수용체 효능약. Buprenorphine·Nalbuphine은 복합 효능-길항약으로 호흡억제 천장효과가 있음.',
    warning: '호흡억제·의존성 주의! 급성 과량투여 시 Naloxone으로 즉시 해독.'
  },
  {
    id: 'opioid-antagonist',
    name: 'Naloxone / Naltrexone / Nalmefene',
    korName: '오피오이드 길항약 (해독제)',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '오피오이드 길항약',
    treats: ['급성 오피오이드 과다사용 및 호흡억제 해독(Naloxone)', '중독 재발 방지(Naltrexone)'],
    mechanism: '오피오이드 수용체에 경쟁적으로 결합해 마약진통제의 호흡억제·혼수를 신속히 역전시킴.',
    warning: 'Alvimopan·Methylnaltrexone·Naldemedine은 말초 오피오이드 길항약(변비 치료).'
  },
  {
    id: 'tramadol-tapentadol',
    name: 'Tramadol / Tapentadol',
    korName: '트라마돌 / 타펜타돌',
    organ: 'brain',
    quizGroup: 'opioid-analgesic',
    category: '비아편유사 / 중등도 합성 진통약',
    treats: ['중등도 통증 완화'],
    mechanism: '중추에 작용하는 합성 진통약으로 μ-Opioid 수용체에 약하게 결합하며 세로토닌·NE 재흡수를 억제함.',
    warning: '전통적인 Opioid보다 호흡억제·중독 잠재력이 낮음.'
  },
  {
    id: 'serotonin-cns-special',
    name: '~triptans / Dexfenfluramine, Lorcaserin / Flibanserin / LSD',
    korName: '세로토닌 중추 특화약 & 맥각(LSD)',
    organ: 'brain',
    quizGroup: 'autacoid',
    category: '세로토닌 효능약 & 맥각알칼로이드',
    treats: ['편두통(~triptans, 5-HT1B/1D)', '비만·식욕억제(5-HT2C)', '여성 성욕저하(Flibanserin)'],
    mechanism: '~triptans: 5-HT1B/1D 효능. Dexfenfluramine·Lorcaserin: 5-HT2C 효능. Flibanserin: 5-HT1A 효능 + 5-HT2A 길항. LSD: 중추 선택적 맥각알칼로이드.',
    warning: '5-HT 수용체 아형별 임상 적응증 구분이 핵심!'
  },
  {
    id: 'pituitary-gh',
    name: 'Somatotropin, Mecasermin / Octreotide, Lanreotide, Pegvisomant',
    korName: '성장호르몬(GH) 효능·길항약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부·뇌하수체 호르몬',
    treats: ['성장호르몬 결핍(Somatotropin, Mecasermin)', '말단비대증(Octreotide, Pegvisomant)'],
    mechanism: 'Mecasermin: IGF-1 효능약. Octreotide·Lanreotide: Somatostatin 유도체(GH·인슐린 분비억제). Pegvisomant: GH 수용체 길항(분비억제 X).',
    warning: 'Mecasermin: 저혈당 주의(투여 전 고탄수 식사). Octreotide: 지방변증·담석·B12 결핍. Pegvisomant: GH 농도↑ 및 샘종 유발 주의!'
  },
  {
    id: 'pituitary-gnrh-prolactin',
    name: 'Menotropin, Leuprolide (~relin), Ganirelix (~relix) / Bromocriptine, Cabergoline, Quinagolide',
    korName: '생식샘자극호르몬 & 프로락틴 조절약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부·뇌하수체 호르몬',
    treats: ['불임·난포발달(Menotropin, rFSH, rhCG)', '호르몬 억제(~relin 지속, ~relix)', '고프로락틴혈증(도파민 효능약)'],
    mechanism: '~relin(GnRH 유도체), ~relix(GnRH 수용체 길항약). 도파민 효능약(Bromocriptine 7h, Quinagolide 20h, Cabergoline 65h)은 뇌하수체 전엽 D2 수용체를 자극해 프로락틴 분비를 억제함.',
    warning: '고프로락틴혈증(무월경·유즙과다·불임)은 도파민 효능약으로 치료.'
  },
  {
    id: 'oxytocin-desmopressin',
    name: '옥시토신(길항: Atosiban) / Desmopressin',
    korName: '뇌하수체 후엽 호르몬 약',
    organ: 'brain',
    quizGroup: 'endo-pituitary-thyroid',
    category: '시상하부·뇌하수체 후엽 호르몬',
    treats: ['분만 촉진·산후출혈(옥시토신)', '중추성 요붕증·야뇨증·A형 혈우병·폰빌레브란트병(Desmopressin)'],
    mechanism: '옥시토신: 자궁 평활근 수축(PG·LT 분비 촉진) 및 유즙 배출. Desmopressin: 바소프레신 V2 수용체 효능약으로 이뇨 억제 및 응고인자 방출.',
    warning: 'Desmopressin 과량 시 저나트륨혈증·경련 주의!'
  },
  {
    id: 'natural-neurotoxins',
    name: 'TTX(복어독), BTX / Apamin / Conotoxin / α-Bungarotoxin / Picrotoxin / Strychnine',
    korName: '이온통로·수용체 천연 신경독소',
    organ: 'brain',
    quizGroup: 'toxin',
    category: '중추신경 약리학 서론 (천연독소)',
    treats: ['이온통로·수용체 연구 표준 독소'],
    mechanism: '전압작동: Na⁺(TTX 복어독, BTX 개구리독), K⁺(Apamin 꿀벌독, Charybdotoxin 전갈독), Ca²⁺(Omega-conotoxin, Agatoxin). 리간드작동: nAChR(α-Bungarotoxin 바다뱀독), GABA-A(Picrotoxin), Glycine(Strychnine), AMPA(Philanthotoxin).',
    warning: '시험 단골 출제: 각 천연독소가 차단하는 이온통로/수용체 매칭!'
  },

  // ======================== 2. 눈 (안과) ========================
  {
    id: 'pilocarpine',
    name: 'Pilocarpine / Echothiophate',
    korName: '필로카르핀 / 에코티오페이트',
    organ: 'eye',
    quizGroup: 'cholinergic',
    category: '콜린성수용체 약 (안과용)',
    treats: ['녹내장 (안압 저하)', '쇼그렌증후군 구강건조증(Pilocarpine)'],
    mechanism: 'Pilocarpine은 직접작용 콜린유사 알칼로이드. Echothiophate는 장시간(100h) 비가역적 AChE 억제제.',
    warning: '축동 및 모양체근 수축으로 방수 배출 촉진.'
  },
  {
    id: 'brimonidine-apraclonidine',
    name: 'Brimonidine / Apraclonidine',
    korName: '브리모니딘 / 아프라클로니딘',
    organ: 'eye',
    quizGroup: 'adrenergic',
    category: '아드레날린수용체 약 (α2 효능약)',
    treats: ['녹내장 (안압 저하)'],
    mechanism: '눈에 국소 점안 투여 시 방수 생성을 억제해 안압을 낮추는 α2 효능약.',
    warning: '안과 국소 점안용. (α2 효능약 — 일부 요약자료의 α1 표기는 오기)'
  },
  {
    id: 'latanoprost',
    name: 'Latanoprost / Bimatoprost / Travoprost / Tafluprost',
    korName: '라타노프로스트 등 (PGF2α 유도체)',
    organ: 'eye',
    quizGroup: 'autacoid',
    category: '아이코사노이드 (Prostanoid)',
    treats: ['녹내장 1차 치료', '속눈썹털 감소증(Bimatoprost)'],
    mechanism: 'Latanoprost는 녹내장 치료에 사용되는 최초의 prostanoid(PGF2α 유도체)로 포도막공막 방수 유출을 증가시킴.',
    warning: 'Bimatoprost는 속눈썹 성장(감소증 치료)에도 사용.'
  },
  {
    id: 'tropicamide',
    name: 'Tropicamide',
    korName: '트로피카마이드',
    organ: 'eye',
    quizGroup: 'cholinergic',
    category: '콜린수용체 차단약 (3급 아민)',
    treats: ['안저 검사용 산동(동공 확장)'],
    mechanism: '3급 아민(Tertiary amine) 합성 항무스카린약으로 눈에 작용해 동공을 확장시킴.',
    warning: '폐쇄각 녹내장 환자에서 안압 급상승 주의.'
  },

  // ======================== 3. 갑상샘 ========================
  {
    id: 'methimazole-carbimazole',
    name: 'Methimazole / Carbimazole',
    korName: '메티마졸 / 카르비마졸',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 항진증 치료약',
    treats: ['갑상샘 기능항진증', '그레이브스병'],
    mechanism: '요오드의 유기화를 억제하여 갑상샘 호르몬 합성을 차단(요오드 재흡수는 차단 X). Carbimazole은 체내에서 Methimazole로 대사됨.',
    warning: '독성: 담즙정체 황달, 무과립구증(감염 위험 증가)! 태반 통과(태아 갑상샘 저하 위험). 간손상 위험은 낮고 1일 1회 투여.'
  },
  {
    id: 'ptu',
    name: 'Propylthiouracil (PTU)',
    korName: '프로필티오우라실 (PTU)',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 항진증 치료약 (급성)',
    treats: ['갑상샘 기능항진증', '갑상샘 위기 급성 치료'],
    mechanism: '① 요오드 유기화 억제 + ② 말초에서 T4가 활성형 T3로 전환(탈요오드반응)되는 것을 억제하여 활성 호르몬 농도를 신속히 낮춤.',
    warning: '임신 초기(1삼분기) 항갑상샘 치료가 필요할 때는 Methimazole 대신 오히려 PTU를 우선 사용! (간독성 모니터링 필요)'
  },
  {
    id: 'iodide-radioiodine',
    name: 'Lugol soln, Potassium iodide / 방사성 요오드 (¹³¹I) / Perchlorate',
    korName: '요오드화물 · 방사성요오드 · 음이온억제약',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 항진증 치료약 (수술전처리·파괴)',
    treats: ['갑상샘 절제 수술 전처리(Lugol/KI)', '갑상샘 항진증 근치(¹³¹I)'],
    mechanism: 'Lugol/KI: 유기화 억제, 호르몬 분비 및 갑상샘 크기·혈관 분포 감소. ¹³¹I: 방사선으로 갑상샘 실질조직 파괴. Perchlorate: 요오드화물 운반 경쟁적 억제.',
    warning: '방사성 요오드(¹³¹I)는 임신·수유기 절대 금기! 갑상샘 위기 빈맥 보조제는 Propranolol(말초 T4→T3 전환도 억제).'
  },
  {
    id: 'levothyroxine-liothyronine',
    name: 'Levothyroxine (T4) / Liothyronine (T3) / Liotrix',
    korName: '레보티록신 / 리오티로닌',
    organ: 'thyroid',
    quizGroup: 'endo-pituitary-thyroid',
    category: '갑상샘 저하증 치료약',
    treats: ['갑상샘 기능저하증', '하시모토 갑상샘염', '갑상샘 비대증'],
    mechanism: '핵수용체 활성화를 통해 유전자 발현과 단백질 합성을 증가시켜 부족한 갑상샘 호르몬을 보충함.',
    warning: '심장질환 환자 주의! 과량 독성: 불안, 불면, 빈맥, 체중감소, 비정상적 뼈 성숙.'
  },

  // ======================== 4. 폐 & 기관지 ========================
  {
    id: 'asthma-sympathomimetic',
    name: 'Epinephrine / Isoproterenol / Ephedrine',
    korName: '비선택적 교감신경 흥분약',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식치료약 (기관지확장약)',
    treats: ['급성 기관지 수축', '아나필락시스(Epinephrine)'],
    mechanism: 'Epinephrine(α·β 비선택적), Isoproterenol(β1·β2)은 기관지를 확장하나 심혈관 흥분 부작용이 커 천식에는 β2 선택제제를 선호함.',
    warning: 'Ephedrine은 경구 진해·기관지확장 시 tachyphylaxis(속성내성) 및 불면 부작용 유발.'
  },
  {
    id: 'albuterol-terbutaline',
    name: 'Albuterol / Terbutaline / Metaproterenol',
    korName: '속효성 β2 선택적 효능약 (SABA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식치료약 (β2 선택적 효능약)',
    treats: ['급성 천식 기관지 연축 (1차 선택약)', 'COPD'],
    mechanism: '기관지 평활근 β2 수용체를 선택적으로 자극해 cAMP를 높여 신속히 기도를 확장함. Albuterol은 MDI 흡입, Terbutaline은 피하주사 이용.',
    warning: 'Terbutaline은 작용시간이 길어 반복투여 시 축적효과 주의.'
  },
  {
    id: 'salmeterol-formoterol',
    name: 'Salmeterol / Formoterol / Vilanterol',
    korName: '지속성 β2 선택적 효능약 (LABA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식치료약 (예방용 β2 효능약)',
    treats: ['천식 악화 방지 (예방·유지)', 'COPD'],
    mechanism: '느린 발현, 장시간 지속되는 β2 효능약으로 흡입 스테로이드(ICS) 효과를 강화함.',
    warning: '급성 발작 응급 완화용이 아닌 예방 유지용.'
  },
  {
    id: 'theophylline-roflumilast',
    name: 'Theophylline / Roflumilast',
    korName: '테오필린 / 로플루밀라스트',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식치료약 (Methylxanthine / PDE억제)',
    treats: ['천식·COPD 기관지 확장 및 염증 억제'],
    mechanism: 'PDE를 억제해 cAMP 분해를 막고 기관지를 이완시킴(Theophylline은 아데노신 수용체 길항도 함).',
    warning: 'Theophylline은 치료역이 좁아 혈중농도 모니터링 필요.'
  },
  {
    id: 'antimuscarinic-asthma',
    name: 'Ipratropium / Tiotropium / Aclidinium / Umeclidinium / Glycopyrrolate',
    korName: '항무스카린 흡입약 (LAMA/SAMA)',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식·COPD 유지치료약 (항무스카린약)',
    treats: ['COPD 1차 유지치료', '천식 보조 치료'],
    mechanism: '4급 아민(말초효과) 무스카린 차단약으로 부교감신경에 의한 기관지 수축을 차단함.',
    warning: '4급 아민 구조로 중추 부작용이 적음.'
  },
  {
    id: 'asthma-ics',
    name: 'Fluticasone, Budesonide, Beclometasone (ICS) / Prednisone, Methylprednisolone',
    korName: '흡입·전신 코르티코스테로이드',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 항염증약물 (Corticosteroids)',
    treats: ['만성 천식 기도 염증 근본 치료'],
    mechanism: '유전자 발현 변화를 통해 염증 매개체 생성을 강력히 억제함.',
    warning: '흡입제(ICS) 부작용: 입인두 칸디다증, 발성장애(목쉼) → 흡입 후 반드시 물로 가글! 만성 사용 시 골다공증·백내장 주의.'
  },
  {
    id: 'asthma-leukotriene-biologics',
    name: 'Zileuton / Montelukast, Zafirlukast / Omalizumab, Mepolizumab, Benralizumab, Dupilumab / Cromolyn',
    korName: '류코트리엔 억제약 & 천식 표적항체',
    organ: 'lungs',
    quizGroup: 'asthma',
    category: '천식 항염증약물 (LT·표적치료·세포안정)',
    treats: ['천식 악화 빈도 감소', '중증 알레르기성·호산구성 천식'],
    mechanism: 'Zileuton: 5-lipoxygenase 억제. Montelukast·Zafirlukast: LTD4 수용체 차단. Omalizumab(항-IgE), Mepolizumab(IL-5), Benralizumab(IL-5R), Dupilumab(항-IL-4α). Cromolyn·Nedocromil: 비만세포 안정제.',
    warning: '표적 항체별 타겟(IgE vs IL-5 vs IL-4α) 구분 필수!'
  },
  {
    id: 'codeine-dextromethorphan',
    name: 'Codeine (~codone) / Dextromethorphan',
    korName: '코데인 / 덱스트로메토르판 (진해약)',
    organ: 'lungs',
    quizGroup: 'opioid-analgesic',
    category: '오피오이드 (진해약)',
    treats: ['기침 억제 (진해)', '중등도 진통(Codeine)'],
    mechanism: 'Codeine은 진해 >>> 진통 효과. Dextromethorphan은 오피오이드 유도체로 OTC 감기약에 쓰이며 진통·의존성 부작용이 거의 없음.',
    warning: '연수의 기침 중추 억제.'
  },
  {
    id: 'tb-first-line',
    name: 'Isoniazid / Rifampin / Pyrazinamide / Ethambutol / Streptomycin',
    korName: '제1차 결핵치료제 (RIPE)',
    organ: 'lungs',
    quizGroup: 'tb-antifungal-antiviral',
    category: '결핵약 (제1차)',
    treats: ['폐결핵', '결핵성 뇌막염(Streptomycin)'],
    mechanism: 'Isoniazid: mycolic acid 합성억제. Rifampin: DNA 의존성 RNA polymerase 억제. Ethambutol: arabinoglycan 중합 차단.',
    warning: 'Isoniazid: 말초신경염(방지약 Pyridoxine 비타민 B6!). Rifampin: 황달·적색요(무해). Pyrazinamide: 간독성·고요산혈증. Ethambutol: 시신경염·시력감퇴!'
  },
  {
    id: 'tb-second-line',
    name: 'Ethionamide / Cycloserine / Aminosalicylic acid (PAS)',
    korName: '제2차 결핵치료제',
    organ: 'lungs',
    quizGroup: 'tb-antifungal-antiviral',
    category: '결핵약 (제2차)',
    treats: ['다제내성 결핵'],
    mechanism: 'Ethionamide: INH 유사(mycolic acid 억제). Cycloserine: D-Ala 유사체(세포벽 합성 억제). PAS: PABA·sulfonamide 유사.',
    warning: 'Cycloserine: 심한 CNS 독성(우울증) 및 말초신경장애(Pyridoxine 투여). PAS: 소화성 궤양 유발.'
  },
  {
    id: 'epoprostenol-pgi2',
    name: 'Epoprostenol (PGI₂) / Iloprost / Treprostinil / Selexipag',
    korName: '프로스타사이클린 제제 (폐고혈압)',
    organ: 'lungs',
    quizGroup: 'autacoid',
    category: '아이코사노이드 (PGI₂)',
    treats: ['폐동맥 고혈압'],
    mechanism: '강력한 폐혈관 확장 및 혈소판 응집 억제 작용으로 폐고혈압을 치료함.',
    warning: '부작용: 홍조, 두통, 저혈압, 구역, 설사.'
  },

  // ======================== 5. 심장 ========================
  {
    id: 'angina-nitrates',
    name: 'Nitroglycerin / Isosorbide dinitrate / Isosorbide mononitrate / Amyl nitrite',
    korName: '질산염 & 아질산염 (협심증)',
    organ: 'heart',
    quizGroup: 'angina',
    category: '협심증 치료약 (질산염)',
    treats: ['급성 협심증 발작 완화', '협심증 예방', '심부전 정맥확장(ISDN)'],
    mechanism: '혈관 평활근에서 NO(산화질소)를 유리해 정맥을 확장(전부하 감소)시켜 심근 산소 요구량을 즉각 낮춤.',
    warning: 'PDE-5 억제제 병용 시 치명적 저혈압 금기! 연속 투여 시 내성 주의.'
  },
  {
    id: 'angina-novel',
    name: 'Ranolazine / Ivabradine',
    korName: '라놀라진 / 이바브라딘',
    organ: 'heart',
    quizGroup: 'angina',
    category: '협심증 · 부정맥 신약',
    treats: ['만성 안정형 협심증', '심박수 저하(Ivabradine)'],
    mechanism: '혈압을 크게 떨어뜨리지 않으면서 심근의 산소 효율을 개선(Ranolazine)하거나 동방결절 심박수를 선택적으로 낮춤(Ivabradine).',
    warning: '기존 질산염·BB·CCB에 반응 부족 시 추가/대체.'
  },
  {
    id: 'dobutamine',
    name: 'Dobutamine',
    korName: '도부타민 (β1 효능약)',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '아드레날린수용체 약 / 심부전 치료약',
    treats: ['급성 심부전'],
    mechanism: '심장 β1 수용체를 선택적으로 자극해 심근 수축력을 신속히 증가시킴.',
    warning: '급성 심부전 단기 강심 치료.'
  },
  {
    id: 'beta-blockers',
    name: 'Metoprolol, Atenolol, Esmolol, Nebivolol (β1 선택) / Propranolol, Timolol, Nadolol (비선택)',
    korName: '베타 수용체 차단약 (~olol)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '아드레날린 길항약 / 항고혈압 / 협심증 / 부정맥 Class 2',
    treats: ['고혈압', '협심증', '심부정맥 (Class 2)', '갑상샘 위기 빈맥(Propranolol)'],
    mechanism: '심장 β1 수용체를 차단해 심박수·수축력·방실전도를 낮춤. β1 선택성(Metoprolol·Atenolol·Esmolol·Nebivolol)은 기관지 수축 위험이 덜함. Butoxamine은 β2 선택 차단.',
    warning: '비선택적 베타차단약(Propranolol 등)은 천식·COPD 환자에서 기관지 수축 주의!'
  },
  {
    id: 'digoxin-ouabain',
    name: 'Digoxin / Ouabain / Istaroxime / Levosimendan / Omecamtiv mecarbil',
    korName: '강심배당체 & 수축력촉진 심부전약',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약 (수축력 촉진)',
    treats: ['만성·급성 심부전'],
    mechanism: 'Digoxin·Ouabain(속효성 IV): Na⁺/K⁺-ATPase 억제로 세포 내 Ca²⁺ 증가 → 수축력 강화. Levosimendan·Omecamtiv mecarbil 등 신약도 수축력 촉진.',
    warning: 'Verapamil 병용 시 Digoxin 독성 주의! 저칼륨혈증 시 부정맥 위험 증가.'
  },
  {
    id: 'milrinone-sacubitril',
    name: 'Milrinone, Amrinone (PDE-3 억제) / Sacubitril (+valsartan) / Nesiritide',
    korName: '밀리논 · 사쿠비트릴 · 네시리타이드',
    organ: 'heart',
    quizGroup: 'heart-failure',
    category: '심부전 치료약 (PDE-3·기타)',
    treats: ['급성·만성 심부전'],
    mechanism: 'Milrinone·Amrinone: PDE-3 억제로 심근 수축력↑ 및 혈관확장. Sacubitril(+valsartan): 나트륨이뇨펩티드 분해 억제. Nesiritide: 재조합 BNP.',
    warning: 'Sacubitril은 ACE 억제약과 병용 금기(혈관부종 위험).'
  },
  {
    id: 'antiarrhythmic-class1',
    name: '1A (Procainamide, Quinidine, Disopyramide) / 1B (Lidocaine, Mexiletine) / 1C (Flecainide, Propafenone)',
    korName: '심부정맥 Class 1 (소듐통로 차단약)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약 (Class 1)',
    treats: ['심실·심방 부정맥', '말라리아(Quinidine)'],
    mechanism: '심근의 Na⁺ 통로를 차단해 탈분극 속도를 늦춤. 1B(Lidocaine)는 심장독성이 낮아 정맥주사 심실부정맥에 사용.',
    warning: 'Class 1A/1B/1C 세부 대표 약물 구분 필수!'
  },
  {
    id: 'antiarrhythmic-class3',
    name: 'Amiodarone / Dronedarone / Sotalol / Dofetilide / Ibutilide',
    korName: '심부정맥 Class 3 (포타슘통로 차단약)',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약 (Class 3)',
    treats: ['중증 심방·심실 부정맥'],
    mechanism: 'K⁺ 통로를 차단해 활동전위 기간과 불응기를 연장함. Sotalol은 Class 2(베타차단) + Class 3 복합 작용.',
    warning: 'Amiodarone은 요오드가 많아 갑상샘 항진·저하 둘 다 유발 가능! Warfarin 항응고 항진으로 출혈 위험!'
  },
  {
    id: 'verapamil-diltiazem-adenosine',
    name: 'Verapamil, Diltiazem (Class 4) / Adenosine',
    korName: '심부정맥 Class 4 (비-DHP CCB) & 아데노신',
    organ: 'heart',
    quizGroup: 'antiarrhythmic',
    category: '심부정맥 치료약 (Class 4 · 기타)',
    treats: ['상심실성 빈맥(Adenosine, Verapamil)', '고혈압·협심증'],
    mechanism: 'Verapamil·Diltiazem은 심장 쪽에 작용하는 칼슘통로억제약으로 방실결절 전도와 심박수를 저하시킴. Adenosine은 초단시간 방실전도 차단.',
    warning: 'Verapamil은 Digoxin과 병용 시 독성 주의!'
  },

  // ======================== 6. 혈관 & 혈액 ========================
  {
    id: 'acei-arb-renin',
    name: 'Aliskiren (Renin억제) / Enalapril, Captopril, Lisinopril (~pril) / Losartan, Valsartan (~sartan)',
    korName: '안지오텐신 억제약 (Renin · ACEi · ARB)',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압약 (RAAS 억제)',
    treats: ['고혈압', '심부전', '당뇨병성 신증 보호'],
    mechanism: 'Aliskiren: Renin 직접 억제. ~pril(ACEi): ACE 및 bradykinin 불활성화 효소 억제. ~sartan(ARB): 안지오텐신 II 수용체 차단.',
    warning: 'ACEi(~pril)는 bradykinin 축적으로 마른기침 유발 → 마른기침 시 ~sartan(ARB)으로 대체! 임신 금기.'
  },
  {
    id: 'vasodilators-oral-parenteral',
    name: 'Hydralazine, Minoxidil (경구) / Sodium Nitroprusside, Diazoxide, Fenoldopam (비경구 주사)',
    korName: '경구·비경구 혈관확장약',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압약 (혈관확장약)',
    treats: ['고혈압', '고혈압 응급(Nitroprusside, Fenoldopam)', '심부전(Hydralazine)', '탈모(Minoxidil 국소)'],
    mechanism: 'Minoxidil: 세동맥 확장(정맥 X), 국소적용 시 모발성장 자극. Hydralazine: 세동맥 확장. Nitroprusside: 세동맥+정맥 확장.',
    warning: 'Sodium Nitroprusside·Diazoxide·Fenoldopam은 반드시 주사제(비경구)로만 사용!'
  },
  {
    id: 'dhp-ccb',
    name: 'Amlodipine, Nifedipine, Felodipine, Nicardipine, Clevidipine (~dipine)',
    korName: 'DHP계 칼슘통로억제약 (~dipine)',
    organ: 'vessels',
    quizGroup: 'antihypertensive',
    category: '항고혈압약 / 협심증 (DHP CCB)',
    treats: ['고혈압', '협심증'],
    mechanism: '심장보다 혈관 평활근 쪽에 선택적으로 작용하는 DHP(dihydropyridine) 칼슘통로 차단약으로 말초혈관을 확장함.',
    warning: 'Verapamil/Diltiazem은 심장 쪽, ~dipine은 혈관 쪽 작용으로 구분!'
  },
  {
    id: 'alpha-antagonists-nonselective',
    name: 'Phenoxybenzamine (비가역) / Phentolamine (가역) / Guanethidine, Reserpine',
    korName: '비선택적 α 차단약 & 교감신경절 차단약',
    organ: 'vessels',
    quizGroup: 'adrenergic',
    category: '아드레날린 길항약 / 항고혈압약',
    treats: ['갈색세포종 고혈압(Phenoxybenzamine, Phentolamine)', '난치성 고혈압(Reserpine)'],
    mechanism: 'Phenoxybenzamine: 비가역적·비선택적 α 길항(α1>α2). Phentolamine: 가역적·비선택적(α1=α2). Guanethidine·Reserpine: 아드레날린 신경말단 차단.',
    warning: 'Yohimbine·Tolazoline은 α2 선택적 길항약.'
  },
  {
    id: 'heparin-lmwh',
    name: 'Heparin / Enoxaparin, Dalteparin (LMWH) / Fondaparinux',
    korName: '헤파린 & 간접 트롬빈 억제약',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고약 (간접 트롬빈 억제)',
    treats: ['급성 혈전색전증 예방 및 치료'],
    mechanism: '안티트롬빈 3(AT-III) 활성을 크게 높여 트롬빈·Xa 인자를 간접 억제함.',
    warning: '헤파린 유도 혈소판감소증(HIT) 주의! 해독제: Protamine sulfate.'
  },
  {
    id: 'direct-anticoagulants',
    name: 'Hirudin, Bivalirudin, Argatroban, Dabigatran (직접 트롬빈) / Rivaroxaban, Apixaban, Edoxaban (직접 Xa)',
    korName: '직접 트롬빈 · 경구 Xa 인자 억제약 (DOAC)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고약 (직접 억제약)',
    treats: ['심방세동 뇌졸중 예방', '심부정맥혈전증·폐색전증'],
    mechanism: 'AT-III를 거치지 않고 트롬빈(Dabigatran 등)이나 응고인자 Xa(Rivaroxaban·Apixaban·Edoxaban)를 직접 차단함.',
    warning: '경구 복용이 편리한 차세대 항응고약(출혈 모니터링 필요).'
  },
  {
    id: 'warfarin',
    name: 'Warfarin / Dicumarol',
    korName: '와파린 (Coumarin계 항응고약)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항응고약 (Coumarin계)',
    treats: ['경구 장기 항응고 (인공판막·혈전 예방)'],
    mechanism: '100% 경구 생체이용률. 비타민 K epoxide reductase를 억제하여 응고인자(II, VII, IX, X) 합성을 차단함.',
    warning: 'Amiodarone·Chloramphenicol 병용 시 출혈 위험 급증! 해독/지혈: 비타민 K1(Phytonadione).'
  },
  {
    id: 'fibrinolytics-hemostatics',
    name: 'Alteplase (tPA), Streptokinase, Urokinase (혈전용해) / Vitamin K1, Tranexamic acid, Emicizumab (지혈약)',
    korName: '섬유소(Fibrin) 용해약 & 지혈약',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '혈전용해약 / 출혈장애 지혈약',
    treats: ['급성 심근경색·뇌경색 혈전용해(tPA)', '출혈·와파린 과량 지혈(Vit K1, Tranexamic acid)', '혈우병(Emicizumab)'],
    mechanism: 'tPA·Streptokinase는 플라스미노겐을 활성화해 이미 생긴 혈전(Fibrin)을 녹임. 반면 Aminocaproic acid·Tranexamic acid는 Fibrin 용해를 억제해 지혈함.',
    warning: '혈전용해약(tPA) vs 섬유소용해억제약(Tranexamic acid) 반대 기전 주의!'
  },
  {
    id: 'antiplatelets',
    name: 'Aspirin / Clopidogrel, Prasugrel, Ticagrelor (P2Y12) / Abciximab, Eptifibatide, Tirofiban (GP IIb/IIIa) / Dipyridamole',
    korName: '항혈소판약 (COX · P2Y12 · GP IIb/IIIa)',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '항혈소판약',
    treats: ['심근경색·뇌졸중 예방', '관상동맥 스텐트 혈전 방지'],
    mechanism: 'Aspirin: COX 비가역 아세틸화로 TXA2 억제. Clopidogrel 등: 혈소판 ADP P2Y12 수용체 억제. Abciximab 등: 혈소판 GP IIb/IIIa 수용체 차단. Dipyridamole: Adenosine 흡수·PDE 억제.',
    warning: '기전별 4가지 계열 구분이 매우 중요!'
  },
  {
    id: 'anemia-hematopoietic',
    name: '철분제제(Ferrous sulfate) / 비타민 B12 / 엽산 / Epoetin alfa / Filgrastim(G-CSF) / Romiplostim, Eltrombopag',
    korName: '빈혈 치료약 & 조혈성장인자',
    organ: 'vessels',
    quizGroup: 'blood-coag',
    category: '빈혈치료약 (조혈성장인자)',
    treats: ['철결핍빈혈', '거대적혈모구빈혈(B12·엽산)', '만성신부전 빈혈(Epoetin)', '호중구감소증(G-CSF)', '혈소판감소증(Romiplostim, Eltrombopag)'],
    mechanism: '부족한 조혈 원료(철·B12·엽산)를 보충하거나 적혈구(EPO)·백혈구(G-CSF/GM-CSF)·거대핵세포/혈소판(IL-11·Romiplostim·Eltrombopag) 생성을 촉진함.',
    warning: '혈구 종류(적혈구·백혈구·혈소판)별 성장인자 매칭 필수.'
  },
  {
    id: 'ergotamine-vasoconstrictor',
    name: 'Ergotamine / Phenylephrine, Midodrine',
    korName: '에르고타민 / 페닐에프린·미도드린',
    organ: 'vessels',
    quizGroup: 'adrenergic',
    category: '맥각알칼로이드 / α1 효능약',
    treats: ['편두통(Ergotamine)', '저혈압·기립성 저혈압(Midodrine, Phenylephrine)'],
    mechanism: 'Ergotamine: α 수용체 차단/부분효능 및 혈관 평활근 선택적 수축(자궁수축 작용도 있음). Phenylephrine·Midodrine: 직접 α1 효능약으로 혈관 수축.',
    warning: '말초 혈관 수축·고혈압 주의.'
  },

  // ======================== 7. 간 & 대사 ========================
  {
    id: 'statins',
    name: 'Atorvastatin, Simvastatin, Rosuvastatin, Pitavastatin (~statin)',
    korName: '스타틴계 [LDL 강하]',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증 (LDL 강하 1차약)'],
    mechanism: '간의 HMG-CoA reductase를 억제하여 콜레스테롤 합성을 줄이고, 간의 혈중 LDL 재흡수를 증가시킴.',
    warning: '근육병증·간효소 상승 모니터링.'
  },
  {
    id: 'fibrates-niacin',
    name: 'Fenofibrate, Gemfibrozil [TG] / Niacin [HDL]',
    korName: '피브레이트계 & 니아신',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고중성지방(TG)·VLDL 혈증(Fibrate)', '저HDL 혈증(Niacin)'],
    mechanism: 'Fibrate계는 PPAR-α 리간드로 작용해 VLDL·TG를 낮추고 HDL을 높임. Niacin은 HDL 상승 효과가 가장 뛰어남.',
    warning: 'Niacin은 피부 홍조 부작용(아스피린 전처치로 완화).'
  },
  {
    id: 'cholestyramine-ezetimibe',
    name: 'Cholestyramine, Colesevelam / Ezetimibe',
    korName: '담즙산교환수지 & 에제티미브 [LDL]',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약',
    treats: ['고콜레스테롤혈증 (LDL 강하)'],
    mechanism: '담즙산교환수지(Cholestyramine 등): 장에서 담즙산 재흡수를 방해해 간의 콜레스테롤 소모를 촉진. Ezetimibe: 장의 NPC1L1 수송단백질을 차단해 sterol 흡수 억제.',
    warning: '스타틴과 병용 시 강력한 LDL 강하.'
  },
  {
    id: 'pcsk9-novel-lipids',
    name: 'Evolocumab, Alirocumab (PCSK9 항체) / Inclisiran (RNAi) / Bempedoic acid / Lomitapide',
    korName: '차세대 고지혈증 표적약 (PCSK9 등)',
    organ: 'liver',
    quizGroup: 'lipid',
    category: '이상지질혈증 치료약 (표적·신약)',
    treats: ['가족성·고위험 고콜레스테롤혈증'],
    mechanism: 'Evolocumab·Alirocumab: PCSK9 억제 항체. Inclisiran: PCSK9 RNAi. Bempedoic acid: ATP citrate lyase 억제. Lomitapide: MTP 억제.',
    warning: '스타틴 불내성 또는 초고위험군 LDL 조절.'
  },
  {
    id: 'metformin',
    name: 'Metformin',
    korName: '메트포르민',
    organ: 'liver',
    quizGroup: 'diabetes',
    category: '당뇨약 (간·근육 작용)',
    treats: ['제2형 당뇨병 (1차 선택약)'],
    mechanism: 'AMPK를 활성화하여 간에서의 포도당 생성을 감소시키고 인슐린 감수성을 높임.',
    warning: '체중 증가와 저혈당 위험이 적은 1차 선택약.'
  },
  {
    id: 'disulfiram',
    name: 'Disulfiram',
    korName: '디설피람',
    organ: 'liver',
    quizGroup: 'cns-sedative',
    category: '알코올 중독 치료약',
    treats: ['알코올 중독 (금주 혐오 요법)'],
    mechanism: '간의 ALDH를 억제하여 음주 시 아세트알데하이드를 축적시킴.',
    warning: '음주 시 독성: 심한 홍조, 두통, 구역, 구토, 저혈압 유발!'
  },
  {
    id: 'acetaminophen',
    name: '아세트아미노펜 (타이레놀)',
    korName: '아세트아미노펜',
    organ: 'liver',
    quizGroup: 'opioid-analgesic',
    category: '비아편유사 진통약',
    treats: ['통증 완화(진통 O)', '발열 완화(해열 O)', '아스피린 알러지·소아 대체약'],
    mechanism: '약한 COX-1, -2 억제약으로 진통·해열 효과는 우수하나 소염 효과는 없음. 요산 배설촉진약 효과를 길항하지 않음.',
    warning: '간 CYP2E1 대사 시 독성 대사체 NAPQI 생성 → 과량 시 간독성! 해독제: NAC(N-acetylcysteine).'
  },
  {
    id: 'anti-hepatitis',
    name: 'Entecavir, Tenofovir, Lamivudine, Adefovir / Sofosbuvir, Ribavirin, IFN-α',
    korName: '항간염 바이러스 약물',
    organ: 'liver',
    quizGroup: 'tb-antifungal-antiviral',
    category: '항바이러스 약물 (항간염약)',
    treats: ['B형 간염(Entecavir, Tenofovir)', 'C형 간염(Sofosbuvir, Ribavirin)'],
    mechanism: '간염 바이러스의 중합효소·역전사효소를 차단하여 간 내 바이러스 증식을 억제함.',
    warning: 'B형·C형 간염 원인 바이러스에 맞춰 선택.'
  },

  // ======================== 8. 위장관 ========================
  {
    id: 'antacids-mg-al',
    name: 'Mg-hydroxide (겔포스) / Al-hydroxide / Sodium Bicarbonate / Calcium Carbonate',
    korName: '제산약 (위산 중화)',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (산-소화성 질환)',
    treats: ['속쓰림', '위산과다'],
    mechanism: '위산을 화학적으로 직접 중화시켜 위 점막 자극을 완화함.',
    warning: 'Mg 제산제는 설사 부작용, Al 제산제는 변비 부작용! Azithromycin 흡수 지연 가능.'
  },
  {
    id: 'h2-blockers',
    name: 'Cimetidine / Ranitidine / Famotidine / Nizatidine',
    korName: 'H2 수용체 길항약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (산-소화성 질환)',
    treats: ['위식도역류', '위궤양', '속쓰림(Famotidine OTC)'],
    mechanism: '위 벽세포의 히스타민 H2 수용체를 차단해 위산 분비를 억제함.',
    warning: 'Cimetidine은 CYP450 간대사 효소를 강력히 억제해 약물 상호작용 주의!'
  },
  {
    id: 'ppi-omeprazole',
    name: 'Omeprazole / Esomeprazole / Lansoprazole / Rabeprazole / Pantoprazole',
    korName: '양성자펌프억제약 (PPI)',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (강력한 위산 억제)',
    treats: ['위궤양', '역류성 식도염', 'H. pylori 제균 병용'],
    mechanism: '위산 분비의 최종 단계인 H⁺/K⁺-ATPase(양성자펌프)를 강력하게 차단함.',
    warning: 'Omeprazole: H. pylori 염증 악화 주의! Esomeprazole: Diazepam 대사 억제 주의.'
  },
  {
    id: 'mucosal-protectants',
    name: 'Sucralfate / 애엽연조엑스(스티렌) / Misoprostol / Bismuth subsalicylate',
    korName: '위점막 보호약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (점막보호약)',
    treats: ['위염·위궤양 점막 보호', 'NSAIDs 궤양 예방(Misoprostol)', '여행자 설사(Bismuth)'],
    mechanism: '궤양 부위를 코팅(Sucralfate)하거나 점액·중탄산염 분비를 촉진(Misoprostol, 스티렌)해 위점막을 보호함.',
    warning: 'Misoprostol(PGE1 analog)은 자궁수축 유발로 임산부 금기!'
  },
  {
    id: 'prokinetics',
    name: 'Metoclopramide / Domperidone / Bethanechol / Cisapride / Erythromycin',
    korName: '위장관 운동 촉진약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관 운동촉진약',
    treats: ['위배출 지연', '위식도역류', '구역·구토(Metoclopramide, Domperidone)'],
    mechanism: 'Metoclopramide·Domperidone: D2 수용체 길항으로 위배출 촉진 및 구토 억제. Cisapride: 5-HT4 효능. Erythromycin: Motilin 수용체 직접 자극.',
    warning: 'Metoclopramide는 BBB를 통과해 추체외로 부작용 가능.'
  },
  {
    id: 'laxatives',
    name: 'Psyllium (팽창) / Docusate (연화) / Mg-hydroxide (삼투) / Bisacodyl (자극) / Lubiprostone (염소) / Prucalopride (5-HT4)',
    korName: '완하약 (변비 치료 6대 분류)',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (완하약)',
    treats: ['만성 변비', '변비형 과민대장증후군(Lubiprostone)', '오피오이드 변비(Methylnaltrexone, Alvimopan)'],
    mechanism: '팽창성(Methylcellulose·Psyllium), 연화약(Docusate), 삼투성(Mg-hydroxide), 자극성(Bisacodyl), 염소분비 활성(Lubiprostone), 5-HT4 효능(Prucalopride).',
    warning: 'Bisacodyl 등 자극성 완하약은 장기간 사용 시 의존성 생김!'
  },
  {
    id: 'antidiarrheals-ibs',
    name: 'Loperamide, Diphenoxylate (지사약) / Alosetron (설사형 IBS) / Dicyclomine (진경약)',
    korName: '지사약 & 과민대장증후군(IBS) 치료약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (지사약 · IBS)',
    treats: ['급·만성 설사(Loperamide, Diphenoxylate)', '설사 우세 여성 IBS(Alosetron)', '장 경련(Dicyclomine)'],
    mechanism: 'Loperamide·Diphenoxylate: 장관 오피오이드 수용체 작용(진통 X, 의존성 낮음). Alosetron: 5-HT3 길항으로 장 평활근 활성 감소. Dicyclomine: 항콜린 진경약.',
    warning: '설사형 IBS → Alosetron(5-HT3 길항), 변비형 IBS → Lubiprostone(염소통로 활성) / Tegaserod 구분!'
  },
  {
    id: 'antiemetics',
    name: 'Ondansetron, Palonosetron (5-HT3) / Aprepitant, Netupitant, Rolapitant (NK1) / Meclizine',
    korName: '항구토약 & 멀미약',
    organ: 'stomach',
    quizGroup: 'gi',
    category: '위장관약 (항구토약)',
    treats: ['항암화학요법·수술·방사선 구역·구토', '멀미(Meclizine)'],
    mechanism: 'Ondansetron·Granisetron·Palonosetron: 5-HT3 길항. Aprepitant(12h)·Netupitant(90h)·Rolapitant(180h): 중추 NK1 수용체 차단. Corticosteroids는 5-HT3 길항 효과를 증강.',
    warning: 'NK1 길항약(~pitant)은 지연성 항암 구토 예방에 핵심.'
  },

  // ======================== 9. 췌장 (당뇨) ========================
  {
    id: 'insulins',
    name: '초속효성(Lispro, Aspart, Glulisine) / 속효성(Regular) / 중간형(NPH) / 지속형(Glargine, Detemir)',
    korName: '인슐린 제제 (작용시간별)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '췌장호르몬 (인슐린 제제)',
    treats: ['제1형 당뇨병', '인슐린 필요 제2형 당뇨병'],
    mechanism: '인슐린 수용체에 결합해 말초 포도당 흡수를 촉진하고 혈당을 직접 낮춤. Lispro·Aspart·Glulisine이 혈당을 가장 빨리 낮추며(초속효성), Glargine·Detemir는 기저 혈당을 하루 종일 유지함.',
    warning: '시험 단골: 혈당을 가장 빨리 낮추는 약물 = Insulin aspart / lispro / glulisine!'
  },
  {
    id: 'sulfonylureas-meglitinides',
    name: 'Tolbutamide, Glimepiride, Glipizide, Glyburide / Repaglinide, Nateglinide',
    korName: '인슐린 분비촉진약 (SU · 메글리티나이드)',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 당뇨약 (인슐린 분비촉진)',
    treats: ['제2형 당뇨병'],
    mechanism: '췌장 β세포의 K⁺ 통로를 닫아 인슐린 분비를 직접 촉진함. Tolbutamide는 신기능장애 노인환자, Glimepiride는 Tolbutamide보다 200배 강력.',
    warning: '저혈당 및 체중 증가 주의! 신기능 저하 환자는 Glimepiride 주의.'
  },
  {
    id: 'glp1-agonists',
    name: 'Liraglutide (삭센다) / Semaglutide (위고비) / Dulaglutide / Exenatide',
    korName: 'GLP-1 수용체 효능약',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '당뇨약 / 비만치료제',
    treats: ['제2형 당뇨병', '체중 감량(비만)'],
    mechanism: 'GLP-1 수용체를 활성화해 혈당 의존적 인슐린 분비 촉진, 글루카곤 억제, 위배출 지연 및 식욕 억제를 유도함. Liraglutide(삭센다) 주사제는 1일 1회, Semaglutide(위고비) 주사제 기준 주 1회 투여.',
    warning: 'Liraglutide 주사제 = 1일 1회, Semaglutide 주사제 = 주 1회! 오심·구토 등 위장관 부작용 주의.'
  },
  {
    id: 'dpp4-tzd-acarbose',
    name: 'Sitagliptin, Linagliptin (DPP-4) / Pioglitazone (TZD) / Acarbose, Voglibose (α-glucosidase)',
    korName: 'DPP-4 억제 · TZD · 포도당흡수억제약',
    organ: 'pancreas',
    quizGroup: 'diabetes',
    category: '경구 당뇨약 (인크레틴·감수성·흡수억제)',
    treats: ['제2형 당뇨병 (식후 혈당 및 인슐린 저항성 개선)'],
    mechanism: '~gliptin: 인크레틴 분해 효소 DPP-4 억제. Pioglitazone·Rosiglitazone: 근육·지방 인슐린 감수성 개선. Acarbose·Miglitol·Voglibose: 장의 α-glucosidase 억제로 탄수화물 흡수 지연.',
    warning: 'Acarbose는 미변화체로 신장 배설되므로 신부전 환자 금기!'
  },

  // ======================== 10. 부신 ========================
  {
    id: 'glucocorticoids',
    name: 'Hydrocortisone / Prednisone / Dexamethasone / Triamcinolone / Budesonide',
    korName: '글루코코르티코이드 (부신피질호르몬)',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal-repro',
    category: '부신피질스테로이드',
    treats: ['애디슨병(부족 시 보충)', '강력한 항염증·면역억제·자가면역질환'],
    mechanism: '세포 내 글루코코르티코이드 수용체에 결합해 염증성 유전자 발현을 강력히 억제함.',
    warning: '부족 시 애디슨병, 과다 시 쿠싱증후군! 장기 사용 시 골다공증·고혈당·감염 주의.'
  },
  {
    id: 'mineralocorticoids',
    name: '알도스테론 / Fludrocortisone / Deoxycorticosterone (DOC)',
    korName: '미네랄코르티코이드',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal-repro',
    category: '부신피질스테로이드',
    treats: ['부신부전 시 전해질·혈압 유지'],
    mechanism: '신장에서 나트륨(Na⁺) 재흡수↑ 및 칼륨 배설을 촉진하여 체액량과 혈압을 유지함.',
    warning: '과다 시 알도스테론증(길항약: Spironolactone, Eplerenone, Drospirenone).'
  },
  {
    id: 'adrenal-synthesis-inhibitors',
    name: 'Metyrapone / Ketoconazole / Aminoglutethimide / Etomidate / Abiraterone / Mitotane',
    korName: '부신 스테로이드 합성 억제약',
    organ: 'adrenal',
    quizGroup: 'endo-adrenal-repro',
    category: '부신피질 길항약',
    treats: ['쿠싱증후군 (코르티솔 과다 억제)', '부신피질암(Mitotane)'],
    mechanism: 'Metyrapone(11β-hydroxylase 선택 억제), Ketoconazole, Aminoglutethimide, Etomidate 등이 부신 스테로이드 생합성 효소를 차단함.',
    warning: '부신 기능 저하(저코르티솔혈증) 모니터링 필요.'
  },

  // ======================== 11. 신장 (콩팥) ========================
  {
    id: 'ca-inhibitors',
    name: 'Acetazolamide / Methazolamide / Dorzolamide / Brinzolamide (~zolamide)',
    korName: '탄산탈수효소(CA) 억제약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (CA 억제약)',
    treats: ['녹내장', '고산병', '대사성 알칼리증 이뇨'],
    mechanism: '신장 근위세뇨관 등의 탄산탈수효소(CA)를 억제하여 중탄산염과 수분 배설을 촉진함.',
    warning: '대사성 산증 주의.'
  },
  {
    id: 'sglt2-inhibitors',
    name: 'Dapagliflozin / Canagliflozin / Empagliflozin (~gliflozin)',
    korName: 'SGLT2 억제약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 / 당뇨약 (SGLT2 억제)',
    treats: ['제2형 당뇨병', '심부전·만성신장병 보호'],
    mechanism: '근위세뇨관에서 포도당 재흡수의 90%를 담당하는 SGLT2를 차단하여 소변으로 포도당과 나트륨·수분을 함께 배출함.',
    warning: '요로·생식기 감염 주의.'
  },
  {
    id: 'loop-diuretics',
    name: 'Furosemide / Torsemide / Bumetanide / Ethacrynic acid',
    korName: '고리이뇨약 (NKCC2 억제)',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (고리작용이뇨약)',
    treats: ['급성 폐부종', '심한 부종', '고혈압'],
    mechanism: '헨레고리 굵은 상행각의 NKCC2 수송체를 강력히 억제하여 가장 센 이뇨 효과를 냄.',
    warning: 'Sulfonamide 과민성 환자에게 Furosemide 투여 X! 피부발진 알레르기 시 비설폰아마이드계 Ethacrynic acid로 대체.'
  },
  {
    id: 'thiazides',
    name: 'Hydrochlorothiazide (HCTZ) / Chlorthalidone / Indapamide / Metolazone',
    korName: '티아지드계 이뇨약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (Thiazides)',
    treats: ['고혈압 (저용량 1차 이뇨제)', '경증 부종'],
    mechanism: '원위세뇨관의 Na⁺/Cl⁻ 공동수송체를 억제. 고혈압 치료 시 저용량 사용으로 대사성 유해작용을 최소화함.',
    warning: '저칼륨혈증·고요산혈증·고혈당 주의.'
  },
  {
    id: 'k-sparing-diuretics',
    name: 'Spironolactone, Eplerenone / Amiloride, Triamterene',
    korName: '포타슘보존 이뇨약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (칼륨보존)',
    treats: ['알도스테론증', '심부전·고혈압 (칼륨 보존)'],
    mechanism: 'Spironolactone·Eplerenone: 알도스테론 수용체 길항. Amiloride·Triamterene: 집합관 ENaC 소듐통로 차단.',
    warning: '고칼륨혈증 및 여성형 유방(Spironolactone) 부작용 주의!'
  },
  {
    id: 'mannitol-adh-adenosine',
    name: 'Mannitol (삼투성) / Conivaptan, Tolvaptan, Lithium, Demeclocycline (ADH 길항) / Rolofylline (아데노신 A1) / Mirabegron (β3)',
    korName: '삼투성 · ADH 길항 이뇨약 & 방광 β3 효능약',
    organ: 'kidney',
    quizGroup: 'diuretic',
    category: '이뇨약 (수분배설·ADH·A1) & 방광약',
    treats: ['뇌압·안압 응급 완화(Mannitol)', '저나트륨혈증(Conivaptan V1a/V2, Tolvaptan V2)', '과민성 방광(Mirabegron)'],
    mechanism: 'Mannitol: 삼투성 이뇨. Conivaptan(V1a+V2 길항)·Tolvaptan(V2 선택 길항): 자유수분 배설. Mirabegron: 방광 β3 수용체 효능약으로 방광을 이완시킴.',
    warning: 'Tolvaptan은 간독성 위험 주의!'
  },

  // ======================== 12. 생식기관 & 전립선 ========================
  {
    id: 'alpha1-blockers',
    name: 'Prazosin / Terazosin / Doxazosin / Tamsulosin (~zosin)',
    korName: 'α1 선택적 길항약',
    organ: 'reproductive',
    quizGroup: 'adrenergic',
    category: '아드레날린수용체 길항약 (α1 >>>>> α2)',
    treats: ['양성전립선비대증 (BPH)', '고혈압'],
    mechanism: '전립선 평활근과 혈관의 α1 수용체를 선택적으로 차단해 배뇨 장애를 개선하고 혈압을 낮춤. Tamsulosin은 전립선(α1A) 선택성이 높아 혈압 저하가 적음.',
    warning: '첫 투여 기립성 저혈압 주의.'
  },
  {
    id: 'anti-androgens',
    name: 'Finasteride, Dutasteride (5α-환원효소) / Flutamide, Bicalutamide, Enzalutamide (수용체) / Ketoconazole',
    korName: '항안드로겐 약물 (전립선·탈모)',
    organ: 'reproductive',
    quizGroup: 'endo-adrenal-repro',
    category: '생식샘호르몬 (항안드로겐)',
    treats: ['양성전립선비대증·탈모(Finasteride, Dutasteride)', '전립선암(Flutamide, Bicalutamide, Enzalutamide)'],
    mechanism: 'Finasteride·Dutasteride는 5α-reductase를 억제해 DHT 생성을 차단. Flutamide·Enzalutamide는 안드로겐 수용체를 직접 차단.',
    warning: 'Finasteride는 임산부 접촉 금기(태아 기형 위험).'
  },
  {
    id: 'estrogen-progesterone',
    name: 'Estradiol, Ethinyl estradiol / 프로게스테론 / Anastrozole, Letrozole (아로마타제 억제)',
    korName: '여성호르몬 & 아로마타제 억제약',
    organ: 'reproductive',
    quizGroup: 'endo-adrenal-repro',
    category: '생식샘호르몬',
    treats: ['호르몬 대체·피임', '에스트로겐 수용체 양성 유방암(Anastrozole, Letrozole, Exemestane)'],
    mechanism: '천연(Estradiol)·합성(Ethinyl estradiol) 에스트로겐과 프로게스틴. Anastrozole·Letrozole은 에스트로겐 합성 효소(aromatase)를 억제함.',
    warning: '혈전색전증 위험 평가 필요.'
  },
  {
    id: 'serms',
    name: 'Raloxifene / Tamoxifen / Clomifene / Fulvestrant',
    korName: 'SERMs (선택적 에스트로겐 수용체 조절약)',
    organ: 'reproductive',
    quizGroup: 'endo-adrenal-repro',
    category: '생식샘호르몬 (SERMs)',
    treats: ['폐경 후 골다공증·유방암 예방(Raloxifene)', '유방암 치료(Tamoxifen)', '배란 유도(Clomifene)'],
    mechanism: '조직별 선택적 에스트로겐 부분효능/길항약. Raloxifene은 뼈 보호+유방 길항(자궁내막 자극 X). Tamoxifen은 유방암 치료.',
    warning: '혈전 위험 주의.'
  },
  {
    id: 'mifepristone-danazol-pg-uterus',
    name: 'Mifepristone / Danazol / Dinoprostone (PGE2) / Carboprost (PGF2α) / Ergonovine / Alprostadil (PGE1)',
    korName: '자궁·산과 조절약 & 발기부전(PGE1)',
    organ: 'reproductive',
    quizGroup: 'autacoid',
    category: '생식샘호르몬 / 아이코사노이드 / 맥각',
    treats: ['조기유산(Mifepristone+Misoprostol)', '자궁내막증(Danazol)', '분만촉진(Dinoprostone)', '산후출혈(Ergonovine, Carboprost)', '발기부전·신생아 동맥관 유지(Alprostadil)'],
    mechanism: 'Mifepristone: 프로게스테론 수용체 길항. Danazol: 난소기능 억제(aromatase 억제 X). Dinoprostone(PGE2)·Carboprost(PGF2α)·Ergonovine: 자궁 평활근 수축.',
    warning: 'Carboprost는 구토·설사 및 기관지 수축 주의! Alprostadil은 무호흡·저혈압 주의.'
  },

  // ======================== 13. 뼈 & 관절 ========================
  {
    id: 'bisphosphonates',
    name: 'Alendronate / Zoledronate / Risedronate / Ibandronate / Pamidronate (~dronate)',
    korName: '비스포스포네이트 (골다공증 1차)',
    organ: 'bones',
    quizGroup: 'bone',
    category: '뼈약 (골다공증)',
    treats: ['골다공증 (골밀도↑)', '고칼슘혈증'],
    mechanism: '파골세포 경로를 억제해 파골세포의 세포자멸사(apoptosis)를 유도하여 골흡수를 막음.',
    warning: '공복 시 복용하되 식도·위 자극이 심하므로 복용 후 최소 30분간 절대 눕지 말 것!'
  },
  {
    id: 'denosumab-teriparatide-calcitriol',
    name: 'Denosumab / Teriparatide / Calcitonin / Calcitriol / Cinacalcet',
    korName: '데노수맙 · 테리파라타이드 · 시나칼셋',
    organ: 'bones',
    quizGroup: 'bone',
    category: '뼈약 (무기질 항상성)',
    treats: ['중증 골다공증(Denosumab, Teriparatide)', '이차성 부갑상샘항진증(Cinacalcet)'],
    mechanism: 'Denosumab: RANKL 억제 항체(파골세포 생성·활성↓). Teriparatide: PTH 유도체(골형성 촉진). Calcitriol: 활성형 비타민 D(주로 신장에서 활성형으로 생성되어 장 칼슘 흡수 촉진). Cinacalcet: 부갑상샘 칼슘수용체 효능약(PTH 분비 억제).',
    warning: 'Denosumab은 저칼슘혈증 모니터링. Calcitriol은 주로 신장에서 활성화됨(갑상샘 생성 아님).'
  },
  {
    id: 'nsaids',
    name: 'Aspirin / Ibuprofen, Naproxen, Indomethacin, Ketorolac (비선택) / Celecoxib, Meloxicam (COX-2 선택)',
    korName: 'NSAIDs (비스테로이드 소염진통제)',
    organ: 'bones',
    quizGroup: 'opioid-analgesic',
    category: 'NSAIDs (소염진통약)',
    treats: ['관절염·근골격계 염증', '통증·발열 완화'],
    mechanism: 'COX를 억제하여 프로스타글란딘(PG) 생합성과 프리라디칼 생성을 감소시킴. Celecoxib은 선택적 COX-2 억제로 위장관 부작용 감소.',
    warning: 'Aspirin은 소아 인플루엔자 시 라이증후군(간성뇌병증) 위험 금기! Ketorolac은 신독성 주의(65세 이상·50kg 미만 용량 ½ 감량).'
  },
  {
    id: 'dmards',
    name: 'Methotrexate, Leflunomide, Sulfasalazine (비생물학) / Adalimumab, Etanercept, Infliximab (TNF-α) / Tocilizumab (IL-6) / Rituximab / Abatacept / Secukinumab (IL-17A)',
    korName: 'DMARDs (항류마티스약 · 생물학적 제제)',
    organ: 'bones',
    quizGroup: 'gout-dmard',
    category: 'DMARDs (류마티스 관절염)',
    treats: ['류마티스 관절염', '건선·강직척추염'],
    mechanism: 'Methotrexate: DHFR 억제 항대사제. 생물학적 DMARDs: TNF-α 차단(Adalimumab·Etanercept·Infliximab·Golimumab·Certolizumab), 항-IL-6(Tocilizumab), T세포(Abatacept), B세포(Rituximab), IL-1(Anakinra), IL-17A(Secukinumab).',
    warning: 'TNF-α 차단약 투여 전 잠복 결핵 검사 필수!'
  },
  {
    id: 'gout-drugs',
    name: 'Allopurinol, Febuxostat (생성억제) / Probenecid, Lesinurad (배설촉진) / Pegloticase / Colchicine (급성)',
    korName: '통풍 치료약 (만성 · 급성)',
    organ: 'bones',
    quizGroup: 'gout-dmard',
    category: '통풍치료약',
    treats: ['만성 통풍·고요산혈증(Allopurinol, Febuxostat, Probenecid)', '급성 통풍 발작(Colchicine, NSAIDs, 스테로이드)'],
    mechanism: 'Allopurinol·Febuxostat: Xanthine oxidase 억제(요산 생성↓). Probenecid: 신장 요산 배설 촉진. Pegloticase: 요산을 알란토인으로 변환. Colchicine: 튜불린 합성 억제(급성 염증 차단).',
    warning: '급성 통풍 NSAIDs 치료 시 Aspirin·Salicylates는 요산 배설을 방해하므로 제외!'
  },

  // ======================== 14. 골격근 & 말초신경 ========================
  {
    id: 'nmj-blockers',
    name: '비탈분극성 (Rocuronium, Vecuronium, Cis-atracurium, d-Tubocurarine) / 탈분극성 (Succinylcholine)',
    korName: '신경근차단약 (수술용 근이완약)',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '골격근이완약 (신경근차단약)',
    treats: ['전신마취 시 기관삽관 및 수술 근육 이완'],
    mechanism: '신경근접합부 니코틴성 수용체(Nm)를 차단. 비탈분극성은 경쟁적 길항(Neostigmine으로 역전 가능), Succinylcholine은 지속적 탈분극 유발.',
    warning: 'Succinylcholine은 고칼륨혈증 및 악성고열증(Halothane 병용 시) 주의!'
  },
  {
    id: 'dantrolene-botulinum-central',
    name: 'Dantrolene, 보툴리늄독소 (직접작용) / Baclofen, Tizanidine, Diazepam, Cyclobenzaprine (중추성)',
    korName: '직접작용 & 중추성 근이완약',
    organ: 'muscle',
    quizGroup: 'muscle-relaxant',
    category: '골격근이완약',
    treats: ['악성고열증(Dantrolene)', '국소 근육 경직(보툴리늄독소)', '중추성 경련·경직(Baclofen, Tizanidine)'],
    mechanism: 'Dantrolene: 골격근 근소포체 Ca²⁺ 유리 직접 억제. 보툴리늄독소: ACh 유리 차단. Baclofen(GABA-B 효능)·Tizanidine(α2 효능): 척수 중추성 근이완.',
    warning: '악성고열증 응급 해독제 = Dantrolene!'
  },
  {
    id: 'cholinesterase-inhibitors',
    name: 'Edrophonium (단시간 5-15분) / Neostigmine, Physostigmine, Pyridostigmine (중간시간)',
    korName: '가역적 ChE 억제약 (중증근무력증)',
    organ: 'muscle',
    quizGroup: 'cholinergic',
    category: '콜린성수용체 약 (간접작용)',
    treats: ['중증근무력증 진단(Edrophonium) 및 유지 치료(Pyridostigmine, Neostigmine)'],
    mechanism: 'AChE를 가역적으로 억제해 시냅스의 아세틸콜린 농도를 높임. 작용시간: Edrophonium(5-15m) < Physostigmine(0.5-2h) < Neostigmine(0.5-4h) < Pyridostigmine(4-6h).',
    warning: '유기인산염(Malathion·Parathion·Sarin)은 비가역적 ChE 억제제 → 해독제: 2-PAM(Pralidoxime) + Atropine!'
  },
  {
    id: 'cholinergic-core',
    name: 'Acetylcholine, Methacholine, Carbachol, Bethanechol / Atropine, Scopolamine / 2-PAM (Pralidoxime)',
    korName: '직접 콜린효능약 · 항무스카린 · 유기인 해독제',
    organ: 'muscle',
    quizGroup: 'cholinergic',
    category: '콜린성수용체 약 & 차단약',
    treats: ['방광·장 무력증(Bethanechol)', '유기인 중독 해독(Atropine + 2-PAM)', '멀미(Scopolamine)'],
    mechanism: 'Bethanechol: 4급 암모늄, AChE 저항성, 작용시간 김(해독: Atropine). Hemicholinium: 콜린 수송 차단. Atropine(Hyoscyamine)·Scopolamine(Hyoscine): 라세미 알칼로이드 항무스카린약.',
    warning: '유기인 농약 중독 시 반드시 Atropine + 2-PAM(Pralidoxime) 병용 해독!'
  },
  {
    id: 'local-anesthetics',
    name: '에스테르형 (Cocaine, Procaine, Tetracaine, Benzocaine) / 아미드형 (Lidocaine, Bupivacaine, Ropivacaine, Mepivacaine)',
    korName: '국소마취약 (에스테르형 / 아미드형)',
    organ: 'muscle',
    quizGroup: 'anesthetic',
    category: '국소마취약',
    treats: ['국소 부위 시술·수술 통증 신경 차단'],
    mechanism: '말초 감각신경의 전압작동 Na⁺ 통로를 차단해 통증 자극 전도를 막음.',
    warning: '이름에 i가 두 번 들어가면(Lidocaine, Bupivacaine 등) 대부분 아미드(amide)형!'
  },

  // ======================== 15. 전신 감염 & 알레르기 ========================
  {
    id: 'antihistamines-h1',
    name: '1세대 (Diphenhydramine, Carbinoxamine, Chlorpheniramine, Promethazine) / 2세대 (Cetirizine, Fexofenadine, Loratadine, Levocetirizine)',
    korName: 'H1 항히스타민약 (알레르기약)',
    organ: 'systemic',
    quizGroup: 'autacoid',
    category: '히스타민 H1 수용체 길항약',
    treats: ['알레르기 비염', '두드러기·가려움증'],
    mechanism: 'H1 수용체 차단. 1세대(베나드릴·클리스틴 등)는 강한 진정 및 항콜린작용 동반. 2세대(지르텍·알레그라·클라리틴)는 중추 침투가 적어 졸음이 덜함.',
    warning: 'Fexofenadine(알레그라)은 중추신경계 영향이 없어 운전·기계 조작 가능(O)!'
  },
  {
    id: 'beta-lactams',
    name: 'Penicillin G/V, Amoxicillin, Oxacillin / Cephalosporin (1~4세대) / Imipenem+Cilastatin / Aztreonam / Clavulanic acid',
    korName: '베타락탐 항균약 (세포벽 합성억제)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (Transpeptidase 억제)',
    treats: ['광범위 세균 감염증'],
    mechanism: 'Transpeptidase에 결합해 세균 세포벽 합성을 억제함. Cilastatin은 신세뇨관 dehydropeptidase를 억제해 Imipenem 분해를 막음. Clavulanic acid는 β-lactamase 저해.',
    warning: 'Aztreonam(Monobactam)은 β-lactam 과민성 환자에도 교차 알레르기 없음! Oxacillin은 포도상구균 β-lactamase 저항성.'
  },
  {
    id: 'vancomycin-cellwall-other',
    name: 'Vancomycin / Daptomycin / Fosfomycin / Bacitracin',
    korName: '반코마이신 & 기타 세포벽 항균약',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (세포벽·세포막 억제)',
    treats: ['MRSA 중증 감염', 'C. difficile 위막성 결장염(Vancomycin 경구)'],
    mechanism: 'Vancomycin: peptidoglycan D-Ala-D-Ala 말단에 결합해 세포벽 합성 억제. Daptomycin: Vancomycin 대체약. Fosfomycin: UDP-NAM 초기단계 차단. Bacitracin: 국소용(전신 신독성).',
    warning: 'Vancomycin 급속 주입 시 유해반응: "Red man" 증후군(홍조)!'
  },
  {
    id: 'protein-30s',
    name: 'Tetracycline, Doxycycline, Minocycline / Aminoglycosides (Gentamicin, Streptomycin, Tobramycin, Kanamycin)',
    korName: '30S 단백질 합성억제 항균약',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (30S 리보솜 저해)',
    treats: ['광범위·비정형 세균 감염(Tetracycline)', '중증 그람음성 감염(Aminoglycosides)'],
    mechanism: '세균 리보솜 30S 소단위에 결합해 단백질 합성을 차단함(Aminoglycosides는 비가역적 억제).',
    warning: 'Tetracycline은 뼈 침착·성장지연 및 치아 영구 착색으로 임신부·소아 금기! (Doxycycline·Tigecycline은 신독성 예외)'
  },
  {
    id: 'protein-50s',
    name: 'Macrolides (Erythromycin, Clarithromycin, Azithromycin) / Clindamycin / Chloramphenicol / Linezolid',
    korName: '50S 단백질 합성억제 항균약',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (50S 리보솜 저해)',
    treats: ['호흡기·비정형 균(Macrolide)', '혐기성 감염(Clindamycin)', '내성 그람양성균(Linezolid)'],
    mechanism: '세균 리보솜 50S 소단위에 결합해 펩티드 사슬 연장을 방해함.',
    warning: 'Azithromycin: QT 간격 연장(Torsades de pointes)! Clindamycin: C. difficile 설사·위막성 결장염! Chloramphenicol: 신생아 회색아기증후군(Gray baby syndrome) & 골수억제!'
  },
  {
    id: 'quinolone-antifolate',
    name: 'Ciprofloxacin, Fluoroquinolones (DNA gyrase) / Sulfonamides + Trimethoprim (엽산길항)',
    korName: '퀴놀론계 & 항엽산 항균약 (TMP-SMX)',
    organ: 'systemic',
    quizGroup: 'antibacterial',
    category: '항균약 (핵산 · 엽산 대사억제)',
    treats: ['장티푸스·탄저병 1차약(Ciprofloxacin)', '요로감염(TMP-SMX)'],
    mechanism: 'Fluoroquinolones: DNA gyrase(topoisomerase II) 및 IV 억제. Sulfonamides(PABA 유사): dihydropteroate synthase 억제. Trimethoprim: dihydrofolate reductase(DHFR) 억제.',
    warning: 'Fluoroquinolones: 성장기 연골 손상(arthropathy) 및 광과민증 주의! Sulfonamides: SJS, G6PD 결핍자 용혈성 빈혈 주의.'
  },
  {
    id: 'antifungals',
    name: 'Amphotericin B / Flucytosine / Azoles (Fluconazole, Itraconazole, Voriconazole) / Griseofulvin, Terbinafine',
    korName: '항진균약 (곰팡이 감염)',
    organ: 'systemic',
    quizGroup: 'tb-antifungal-antiviral',
    category: '항진균약',
    treats: ['중증 전신 진균감염(Amphotericin B)', '칸디다·아스페르길루스(Azoles)', '피부사상균·조갑백선(Griseofulvin, Terbinafine)'],
    mechanism: 'Amphotericin B: 진균 세포막 Ergosterol에 결합해 구멍(pore) 형성. Azoles: Ergosterol 합성 저해. Flucytosine(5-FU 유사): 진균 DNA/RNA 억제.',
    warning: 'Amphotericin B는 신장독성이 가장 큰 문제! Flucytosine은 골수독성 주의.'
  },
  {
    id: 'antivirals-herpes-flu-hiv',
    name: 'Acyclovir (헤르페스) / Ganciclovir, Foscarnet (CMV) / Oseltamivir, Zanamivir (인플루엔자) / Abacavir, Tenofovir, Efavirenz, Ritonavir, Maraviroc (HIV) / Primaquine (말라리아)',
    korName: '항바이러스약 & 항말라리아약',
    organ: 'systemic',
    quizGroup: 'tb-antifungal-antiviral',
    category: '항바이러스 & 항원충약',
    treats: ['헤르페스(Acyclovir)', '거대세포바이러스(Ganciclovir)', '독감(Oseltamivir)', 'HIV(NRTIs·NNRTIs·PIs·진입억제)', '말라리아(Primaquine)'],
    mechanism: 'HIV 치료 4대 계열: NRTIs(Abacavir·Tenofovir·Zidovudine), NNRTIs(Efavirenz·Nevirapine), 단백분해효소억제제 PIs(Ritonavir·Atazanavir), 진입억제제(Enfuvirtide·Maraviroc).',
    warning: '바이러스 종류별 특이 약물 매칭이 핵심!'
  },

  // ======================== 16. 항암 & 면역약리 ========================
  {
    id: 'chemo-alkylating-platinum',
    name: 'Cyclophosphamide, Busulfan, Carmustine / Cisplatin, Carboplatin, Oxaliplatin (백금유도체)',
    korName: '알킬화제 & 백금유도체 항암제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '항암요법 (DNA 교차결합)',
    treats: ['고형암 · 혈액암 광범위 항암'],
    mechanism: '암세포 DNA 가닥에 알킬기 또는 백금 착물을 공유결합시켜 DNA 복제와 전사를 차단함.',
    warning: '골수억제·오심구토·신독성(Cisplatin) 주의.'
  },
  {
    id: 'chemo-antimetabolites',
    name: 'Methotrexate / 6-Mercaptopurine (6-MP) / 5-Fluorouracil (5-FU) / Cytarabine / Gemcitabine',
    korName: '항대사제 (Anti-metabolites)',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '항암요법 (핵산 합성 방해)',
    treats: ['백혈병', '대장암·유방암·췌장암 등'],
    mechanism: '정상 대사물질(엽산·퓨린·피리미딘)을 모방해 S기 암세포의 DNA/RNA 합성을 차단함.',
    warning: '점막염·골수억제 모니터링.'
  },
  {
    id: 'chemo-mitotic-topo-antibiotic',
    name: 'Vincristine, Vinblastine (Vinca) / Paclitaxel, Docetaxel (Taxane) / Etoposide, Irinotecan / Doxorubicin, Bleomycin',
    korName: '미세소관 · 토포이소머라제 · 항암항생제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '항암요법 (세포분열·DNA 절단)',
    treats: ['유방암·폐암·림프종·고환암 등'],
    mechanism: 'Vinca·Taxane: 미세소관 중합/해중합 방해(M기 차단). Etoposide(Podophyllotoxin)·Topotecan/Irinotecan(Camptothecin): 토포이소머라제 억제. Doxorubicin(Anthracycline)·Bleomycin: DNA 삽입 및 절단.',
    warning: 'Doxorubicin은 심장독성, Bleomycin은 폐섬유화, Vincristine은 말초신경병증 주의!'
  },
  {
    id: 'chemo-targeted',
    name: 'Imatinib (TKI) / Trastuzumab, Cetuximab, Gefitinib (성장인자) / Bevacizumab (VEGF) / Bortezomib (프로테아좀)',
    korName: '표적 항암치료제',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '항암요법 (분자 표적치료)',
    treats: ['만성골수성백혈병(Imatinib)', 'HER2 유방암(Trastuzumab)', '혈관신생 억제(Bevacizumab)', '다발골수종(Bortezomib)'],
    mechanism: 'Imatinib·Dasatinib·Sunitinib: Tyrosine kinase 저해. Trastuzumab·Cetuximab: 성장인자 수용체 저해. Bevacizumab: VEGF 억제. Bortezomib·Carfilzomib: 프로테아좀 억제.',
    warning: '정상 세포 독성을 줄이고 암 특이 신호전달을 차단.'
  },
  {
    id: 'immunosuppressants-calcineurin',
    name: 'Cyclosporine / Tacrolimus / Sirolimus, Everolimus / Mycophenolate mofetil / Thalidomide',
    korName: '면역억제제 (장기이식 거부반응 방지)',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '면역약리 (Immunophilin 리간드 · Purine 길항)',
    treats: ['장기이식 거부반응 예방', '중증 자가면역질환'],
    mechanism: 'Cyclosporine·Tacrolimus(FK506): Immunophilin에 결합해 Calcineurin을 억제(IL-2 생성 차단). Sirolimus·Everolimus: IL-2 신호(mTOR) 억제. Mycophenolate mofetil: Purine 길항제.',
    warning: 'Sirolimus 독성: 고중성지방혈증, 간독성, 설사, 골수억제!'
  },
  {
    id: 'immunomodulators-antibodies',
    name: 'IGIV / Rh₀GAM / Muromonab-CD3 / Daclizumab (IL-2) / Alefacept (CD-2) / Interferon-β-1b, Interferon-γ-1b',
    korName: '면역글로불린 · 항체 · 인터페론',
    organ: 'immune',
    quizGroup: 'chemo-immune',
    category: '면역약리 (항체 · 사이토카인)',
    treats: ['Rh 혈액형 부적합 예방(Rh₀GAM)', '다발성 경화증(IFN-β-1b)', '만성 육아종증(IFN-γ-1b)', '이식 거부(CD3/IL-2 길항)'],
    mechanism: 'IGIV: 공여자 IgG 제제. Muromonab-CD3(T세포 차단), Daclizumab(IL-2R 길항), ATG/ALG(면역억제 항혈청). IFN-β/γ는 특이 면역질환 조절.',
    warning: 'IFN-β-1b(자료 표기 α-1b) → 다발성 경화증, IFN-γ-1b → 만성 육아종증 구분!'
  }
];
