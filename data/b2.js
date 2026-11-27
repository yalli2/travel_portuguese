window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 14. 돈과 은행 ───────── */
window.VAMOS.chapters.push({
  id: 'money', part: 'practical', no: 14, emoji: '💶',
  ko: '돈과 은행', es: 'Dinheiro e banco', en: 'Money & Banking',
  scene: '리스본 여행 셋째 날, 현금이 떨어졌어요. 식당에서 계산을 마치고 멀티방코(ATM)와 환전소에서 돈 문제를 해결해 보세요.',
  goals: ['카드·현금 결제 가능 여부를 묻고 계산서를 요청할 수 있다', '환전하고 환율·수수료를 물어볼 수 있다', 'ATM이 카드를 삼켰을 때 문제 상황을 설명할 수 있다'],
  phrases: [
    {es: 'Aceitam cartão?', ko: '카드 받나요?', pr: '아세이따웅 까르따웅', mk: 'qa', ans: {es: 'Sim, mas só a partir de cinco euros.', ko: '네, 하지만 5유로 이상부터요.'}},
    {es: 'A conta, se faz favor.', ko: '계산서 주세요.', pr: '아 꽁따, 스 파시 파보르', mk: 'short'},
    {es: 'Onde há um multibanco?', ko: 'ATM(멀티방코)이 어디 있나요?', pr: '옹드 아 웅 물띠방꾸'},
    {es: 'Queria trocar dinheiro.', ko: '환전하고 싶어요.', pr: '끄리아 뜨루까르 디녜이루'},
    {es: 'Qual é a taxa de câmbio?', ko: '환율이 얼마예요?', pr: '꽐 에 아 따샤 드 깜비우', mk: 'qa', ans: {es: 'Um euro são cerca de mil e quatrocentos wons.', ko: '1유로에 1,400원 정도예요.'}},
    {es: 'Qual é a comissão?', ko: '수수료가 얼마예요?', pr: '꽐 에 아 꾸미사웅'},
    {es: 'Posso pagar em dinheiro?', ko: '현금으로 내도 되나요?', pr: '뽀수 빠가르 아잉 디녜이루'},
    {es: 'Pode dar-me a fatura?', ko: '영수증 주시겠어요?', pr: '뽀드 다르므 아 파뚜라', mk: 'short'},
    {es: 'O multibanco ficou com o meu cartão.', ko: 'ATM이 제 카드를 먹어 버렸어요.', pr: '우 물띠방꾸 피꼬 꽁 우 메우 까르따웅'},
    {es: 'Câmbio / Exchange', ko: '환전 (간판)', pr: '깜비우', mk: 'look'},
    {es: 'Introduza o seu código.', ko: '비밀번호를 입력하세요. (ATM 화면)', pr: '인뜨루두자 우 세우 꼬디구', mk: 'look'},
    {es: 'Quer número de contribuinte na fatura?', ko: '영수증에 납세자 번호(NIF)를 넣어 드릴까요?', pr: '께르 누므루 드 꽁뜨리부인뜨 나 파뚜라', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"현금으로"는 em dinheiro, "카드로"는 com cartão라고 해요. 포르투갈에서는 계산할 때 por favor 대신 "se faz favor"(스 파시 파보르)도 아주 많이 쓰는데, 뜻은 똑같이 "부탁해요"예요.'},
    {mk: 'culture', ko: '포르투갈의 은행 ATM은 Multibanco(MB)라는 공동 네트워크로 연결돼 있어 거리 어디서나 MB 로고를 볼 수 있어요. 계산할 때 "Contribuinte?"(납세자 번호 넣을까요?)라는 질문을 자주 받는데, 여행자는 "Não, obrigado/obrigada."라고 답하면 됩니다.'},
    {mk: 'lang', ko: '관광지에 있는 은행이 아닌 독립 ATM은 수수료가 높고 원화 결제(DCC)를 권하기도 해요. 화면에서 현지 통화(euros)로 결제를 고르세요. 참고로 브라질에서는 ATM을 caixa eletrônico라고 부르고, 현금 대신 즉시이체 Pix를 많이 씁니다.'}
  ],
  vocab: [
    {es: 'o dinheiro', ko: '돈 / 현금'}, {es: 'o cartão de crédito', ko: '신용카드'}, {es: 'a nota', ko: '지폐'},
    {es: 'a moeda', ko: '동전 / 통화'}, {es: 'o troco', ko: '거스름돈, 잔돈'}, {es: 'o câmbio', ko: '환전 / 환율'},
    {es: 'a comissão', ko: '수수료'}, {es: 'o multibanco', ko: 'ATM (포르투갈)'}, {es: 'a fatura', ko: '영수증, 계산서(세금 영수증)'},
    {es: 'a conta', ko: '계산서 / 계좌'}, {es: 'o banco', ko: '은행'}, {es: 'a gorjeta', ko: '팁'}
  ],
  quiz: [
    {q: '"계산서 주세요"를 포르투갈어로?', opts: ['A ementa, se faz favor.', 'A conta, se faz favor.', 'O troco, se faz favor.', 'O cartão, se faz favor.'], a: 1, ex: 'a conta = 계산서. a ementa는 메뉴판이에요.'},
    {q: '"Aceitam cartão?"의 뜻은?', opts: ['카드 받나요?', '카드 잃어버렸어요.', '카드 비밀번호가 뭐예요?', '카드를 만들고 싶어요.'], a: 0, ex: 'aceitar = 받다, 허용하다.'},
    {q: '포르투갈에서 ATM을 흔히 부르는 말은?', opts: ['a bilheteira', 'o correio', 'o multibanco', 'a esquadra'], a: 2, ex: '포르투갈의 은행 ATM 네트워크 이름이 그대로 ATM을 뜻하게 됐어요. bilheteira는 매표소, esquadra는 경찰서예요.'},
    {q: 'ATM 화면의 "Introduza o seu código"는 무슨 뜻일까요?', opts: ['카드를 빼세요', '금액을 선택하세요', '영수증을 받으세요', '비밀번호를 입력하세요'], a: 3, ex: 'introduzir = 넣다, 입력하다. código = 코드(비밀번호).'},
    {q: '계산대에서 "Quer número de contribuinte?"라고 물으면?', opts: ['카드로 하실래요?', '영수증에 납세자 번호를 넣을까요?', '팁을 주시겠어요?', '현금 있으세요?'], a: 1, ex: '포르투갈 사람들은 세금 공제를 위해 영수증에 납세자 번호(NIF)를 넣어요. 여행자는 Não, obrigado/a.'}
  ],
  poll: {q: '해외여행에서 주로 어떻게 결제하나요?', opts: ['💳 신용카드', '📱 모바일 페이', '💶 현지 현금', '🏧 트래블 체크카드', '🤝 섞어서 그때그때']},
  write: {prompt: '환전소나 가게에서 쓸 "~할 수 있나요?" 문장을 만들어 보세요.', pattern: 'Posso ___?', hint: 'pagar com cartão / trocar dólares / levantar dinheiro(현금 인출) 등을 넣어 보세요.', example: 'Posso pagar com cartão?'},
  dialog: { title: '환전소에서 유로 바꾸기', lines: [
    {who: 'npc', es: 'Bom dia, em que posso ajudar?', ko: '안녕하세요, 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Queria comer bacalhau.', ko: '바칼라우 먹고 싶어요.', ok: false, why: '여기는 식당이 아니라 환전소예요.'},
      {es: 'Queria trocar dólares por euros.', ko: '달러를 유로로 바꾸고 싶어요.', ok: true},
      {es: 'A conta, se faz favor.', ko: '계산서 주세요.', ok: false, why: '계산서는 식사 후 식당에서 요청하는 말이에요.'}
    ]},
    {who: 'npc', es: 'Com certeza. Quanto quer trocar?', ko: '물론이죠. 얼마나 바꾸실 건가요?'},
    {who: 'me', opts: [
      {es: 'São duas horas.', ko: '두 시예요.', ok: false, why: '시간이 아니라 금액을 묻고 있어요.'},
      {es: 'Duzentos dólares. Qual é a comissão?', ko: '200달러요. 수수료가 얼마예요?', ok: true}
    ]},
    {who: 'npc', es: 'A comissão é de três por cento. Preciso do seu passaporte.', ko: '수수료는 3%예요. 여권이 필요합니다.'},
    {who: 'me', opts: [
      {es: 'Não, obrigado.', ko: '아니요, 괜찮아요.', ok: false, why: '환전하려면 여권을 보여줘야 해요.'},
      {es: 'Desculpe, não tenho fome.', ko: '죄송해요, 배가 안 고파요.', ok: false, why: '대화와 상관없는 말이에요.'},
      {es: 'Aqui tem.', ko: '여기 있습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Perfeito. Aqui tem os seus euros e o recibo.', ko: '좋습니다. 여기 유로와 영수증이요.'},
    {who: 'me', opts: [
      {es: 'Muito obrigado. Adeus!', ko: '정말 감사합니다. 안녕히 계세요!', ok: true},
      {es: 'Aceitam cartão?', ko: '카드 받나요?', ok: false, why: '이미 환전이 끝났어요. 감사 인사로 마무리해요.'}
    ]}
  ]}
});

/* ───────── 15. 비즈니스 ───────── */
window.VAMOS.chapters.push({
  id: 'business', part: 'practical', no: 15, emoji: '💼',
  ko: '비즈니스', es: 'Negócios', en: 'Business',
  scene: '포르투 출장 첫날, 거래처 사무실 안내 데스크(receção)에 도착했어요. 약속을 확인하고 담당자와 인사·명함 교환을 해 보세요.',
  goals: ['회의 약속이 있음을 알리고 담당자를 찾을 수 있다', '자기소개와 명함 교환을 격식 있게 할 수 있다', 'o senhor / a senhora, Doutor·Engenheiro 등 존칭을 상황에 맞게 쓸 수 있다'],
  phrases: [
    {es: 'Tenho uma reunião com a Dra. Sofia Costa.', ko: '소피아 코스타 박사님과 회의가 있습니다.', pr: '떼뉴 우마 흐우니아웅 꽁 아 도또라 소피아 꼬시따'},
    {es: 'Estou cá em trabalho.', ko: '출장(업무)으로 왔습니다.', pr: '이시또 까 아잉 뜨라발류', mk: 'short'},
    {es: 'Aqui tem o meu cartão.', ko: '제 명함입니다.', pr: '아끼 따잉 우 메우 까르따웅'},
    {es: 'Pode dar-me o seu cartão?', ko: '명함 한 장 주시겠어요?', pr: '뽀드 다르므 우 세우 까르따웅'},
    {es: 'Muito prazer em conhecê-lo.', ko: '만나 뵙게 되어 반갑습니다. (상대가 남성일 때)', pr: '무이뚜 쁘라제르 아잉 꾸녜셀루'},
    {es: 'Tem marcação?', ko: '약속(예약) 있으세요?', pr: '따잉 마르까사웅', mk: 'qa', ans: {es: 'Sim, às dez horas com o Eng. Rui Santos.', ko: '네, 10시에 후이 산투스 엔지니어님과요.'}},
    {es: 'Trabalho numa empresa coreana.', ko: '한국 회사에서 일합니다.', pr: '뜨라발류 누마 잉쁘레자 꼬리아나'},
    {es: 'Qual é a palavra-passe do wi-fi?', ko: '와이파이 비밀번호가 뭐예요?', pr: '꽐 에 아 빨라브라 빠스 두 와이파이'},
    {es: 'Envio-lhe a proposta por e-mail.', ko: '제안서를 이메일로 보내드리겠습니다.', pr: '잉비우리 아 쁘루뽀시따 뿌르 이메일'},
    {es: 'Receção', ko: '안내 데스크 (표지판)', pr: '흐세사웅', mk: 'look'},
    {es: 'Sente-se, por favor. Ele já vem.', ko: '앉으세요. 곧 오실 거예요.', pr: '센뜨스, 뿌르 파보르. 엘르 자 바잉', mk: 'listen'},
    {es: 'Foi um prazer!', ko: '즐거운 만남이었습니다!', pr: '포이 웅 쁘라제르', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: '처음 만난 비즈니스 상대에게는 tu 대신 o senhor / a senhora를 쓰고, 동사는 3인칭 형태(tem, pode)로 말해요. 포르투갈에서는 você를 직접 부르면 딱딱하거나 무례하게 들릴 수 있어서 아예 주어를 빼고 "Pode ajudar-me?"처럼 말하는 경우가 많아요. 브라질에서는 você가 일상적인 존중 표현이에요.'},
    {mk: 'culture', ko: '포르투갈은 학위·직함을 중시해요. 대학 졸업자에게는 Doutor(Dr.)/Doutora(Dra.), 엔지니어에게는 Engenheiro(Eng.)를 이름 앞에 붙여 부르는 일이 흔합니다. 명함에 적힌 호칭을 그대로 불러 주면 좋은 인상을 줘요.'},
    {mk: 'culture', ko: '포르투갈의 점심시간은 보통 12시 30분~14시 30분 사이로, 업무 점심도 여유 있게 길어요. 8월은 휴가철이라 업무 연락이 느려질 수 있으니 일정을 미리 잡으세요.'}
  ],
  vocab: [
    {es: 'a reunião', ko: '회의'}, {es: 'a marcação', ko: '약속, 예약'}, {es: 'a empresa', ko: '회사'},
    {es: 'o cartão de visita', ko: '명함'}, {es: 'o cliente', ko: '고객, 거래처'}, {es: 'a proposta', ko: '제안서'},
    {es: 'o contrato', ko: '계약서'}, {es: 'o escritório', ko: '사무실'}, {es: 'o correio eletrónico', ko: '이메일'},
    {es: 'a sala de reuniões', ko: '회의실'}, {es: 'o gerente', ko: '매니저, 관리자'}
  ],
  quiz: [
    {q: '"출장으로 왔습니다"는?', opts: ['Estou cá de férias.', 'Estou cá em trabalho.', 'Estou cá com a minha família.', 'Estou cá para estudar.'], a: 1, ex: 'em trabalho = 업무로. de férias는 휴가로예요.'},
    {q: '처음 만난 거래처 대표에게 알맞은 질문은?', opts: ['Dás-me o teu cartão?', 'Então, pá, tudo fixe?', 'Pode dar-me o seu cartão?', 'Dá cá isso!'], a: 2, ex: '격식 상황에서는 3인칭 형태(pode, o seu)를 써요.'},
    {q: '"Tem marcação?"의 의미는?', opts: ['약속 있으세요?', '시간 있으세요?', '명함 있으세요?', '여권 있으세요?'], a: 0, ex: 'a marcação = 약속, 예약 (포르투갈식 표현).'},
    {q: '"a reunião"의 뜻은?', opts: ['계약', '사무실', '휴가', '회의'], a: 3, ex: 'Tenho uma reunião = 회의가 있어요.'},
    {q: '헤어질 때 쓰기 좋은 격식 있는 인사는?', opts: ['Fixe, pá!', 'Foi um prazer!', 'Tchau, querido!', 'Bora!'], a: 1, ex: '"즐거운 만남이었습니다"라는 정중한 인사예요. fixe, pá, bora는 친구끼리 쓰는 말이에요.'}
  ],
  poll: {q: '해외 출장에서 가장 긴장되는 순간은?', opts: ['🤝 첫인사·명함 교환', '🎤 프레젠테이션', '🍽️ 비즈니스 식사', '📞 전화 통화', '💬 스몰토크']},
  write: {prompt: '포르투갈어로 짧은 비즈니스 자기소개 문장을 만들어 보세요.', pattern: 'Trabalho na ___ como ___.', hint: '회사 이름과 직무(gerente, engenheiro/a, professor/a…)를 넣어 보세요.', example: 'Trabalho na Dain Edu como diretora.'},
  dialog: { title: '거래처 안내 데스크에서', lines: [
    {who: 'npc', es: 'Bom dia. Tem marcação?', ko: '안녕하세요. 약속 있으세요?'},
    {who: 'me', opts: [
      {es: 'Sim, tenho uma reunião com o Eng. Rui Santos às dez.', ko: '네, 10시에 후이 산투스 엔지니어님과 회의가 있습니다.', ok: true},
      {es: 'Não, obrigado, estou só a ver.', ko: '아니요, 그냥 구경 중이에요.', ok: false, why: '가게에서 쓰는 말이에요. 회의 약속을 말해야 해요.'},
      {es: 'Uma mesa para dois, se faz favor.', ko: '두 명 자리 부탁해요.', ok: false, why: '식당에서 자리를 요청하는 말이에요.'}
    ]},
    {who: 'npc', es: 'Muito bem. O seu nome, por favor?', ko: '네. 성함이 어떻게 되시죠?'},
    {who: 'me', opts: [
      {es: 'Tenho trinta anos.', ko: '서른 살이에요.', ok: false, why: '나이가 아니라 이름을 묻고 있어요.'},
      {es: 'Chamo-me Kim Minji, da empresa Hanbit.', ko: '한빛 회사의 김민지입니다.', ok: true}
    ]},
    {who: 'npc', es: 'Sente-se, por favor. O Eng. Santos já vem.', ko: '앉으세요. 산투스 엔지니어님이 곧 오십니다.'},
    {who: 'npc', es: 'Bom dia, Sra. Kim. Sou o Rui Santos.', ko: '안녕하세요, 김 선생님. 후이 산투스입니다.'},
    {who: 'me', opts: [
      {es: 'Então, Rui, tudo fixe?', ko: '어이, 후이, 잘 지내?', ok: false, why: '첫 비즈니스 만남에는 너무 친근한 말투예요.'},
      {es: 'Adeus, Eng. Santos.', ko: '안녕히 가세요, 산투스 씨.', ok: false, why: '만나자마자 작별 인사를 하고 있어요.'},
      {es: 'Muito prazer em conhecê-lo. Aqui tem o meu cartão.', ko: '만나 뵙게 되어 반갑습니다. 제 명함입니다.', ok: true}
    ]},
    {who: 'npc', es: 'Obrigado. Vamos para a sala de reuniões.', ko: '감사합니다. 회의실로 가시죠.'}
  ]}
});

/* ───────── 16. 관광 ───────── */
window.VAMOS.chapters.push({
  id: 'sightseeing', part: 'practical', no: 16, emoji: '🏛️',
  ko: '관광', es: 'Turismo', en: 'Sightseeing',
  scene: '리스본 관광 안내소(posto de turismo)에 들렀다가 국립 아줄레주(타일) 박물관 매표소로 가요. 운영 시간·입장료·할인·투어 정보를 포르투갈어로 알아내세요.',
  goals: ['관광지의 운영 시간과 입장료를 물어볼 수 있다', '학생·경로 할인과 무료 입장 여부를 확인할 수 있다', '가이드 투어를 예약하고 사진 촬영 가능 여부를 물어볼 수 있다'],
  phrases: [
    {es: 'Tem um mapa da cidade?', ko: '시내 지도 있나요?', pr: '따잉 웅 마빠 다 시다드'},
    {es: 'O que me recomenda visitar?', ko: '어디를 가 보라고 추천하시겠어요?', pr: '우 끄 므 흐꾸멘다 비지따르'},
    {es: 'A que horas abre o museu?', ko: '박물관은 몇 시에 열어요?', pr: '아 끼 오라시 아브르 우 무제우', mk: 'qa', ans: {es: 'Abre às dez e fecha às seis.', ko: '10시에 열고 6시에 닫아요.'}},
    {es: 'Quanto custa o bilhete?', ko: '입장권이 얼마예요?', pr: '꽌뚜 꾸시따 우 빌례뜨', mk: 'short'},
    {es: 'Há desconto para estudantes?', ko: '학생 할인 있나요?', pr: '아 디시꽁뚜 빠라 이시뚜단뜨시'},
    {es: 'A entrada é gratuita ao domingo?', ko: '일요일에는 무료 입장인가요?', pr: '아 엔뜨라다 에 그라뚜이따 아우 두밍구'},
    {es: 'Pode-se tirar fotografias?', ko: '사진 찍어도 되나요?', pr: '뽀드스 띠라르 포뚜그라피아시', mk: 'qa', ans: {es: 'Sim, mas sem flash.', ko: '네, 하지만 플래시는 안 돼요.'}},
    {es: 'Há visitas guiadas em inglês?', ko: '영어 가이드 투어 있나요?', pr: '아 비지따시 기아다시 아잉 잉글레시'},
    {es: 'A que horas começa a visita?', ko: '투어는 몇 시에 시작해요?', pr: '아 끼 오라시 꾸메사 아 비지따'},
    {es: 'Dois bilhetes, por favor.', ko: '입장권 두 장 주세요.', pr: '도이시 빌례뜨시, 뿌르 파보르', mk: 'short'},
    {es: 'Proibido tirar fotografias', ko: '사진 촬영 금지', pr: '쁘루이비두 띠라르 포뚜그라피아시', mk: 'look'},
    {es: 'Encerrado para obras', ko: '공사로 휴관', pr: '잉스하두 빠라 오브라시', mk: 'look'}
  ],
  tips: [
    {mk: 'culture', ko: '포르투갈의 박물관·기념물은 월요일에 쉬는 곳이 많아요. 리스본에 며칠 머문다면 Lisboa Card를 살펴보세요. 대중교통이 무료이고 제로니무스 수도원·벨렝 탑 같은 명소 입장이 무료 또는 할인돼요. 성수기엔 매표 줄이 길어 온라인 예매가 편합니다.'},
    {mk: 'lang', ko: '"Pode-se …?"는 "~해도 되나요?"라는 만능 허락 표현이에요. 뒤에 동사원형을 붙이면 돼요: Pode-se entrar? (들어가도 되나요?), Pode-se comer aqui? (여기서 먹어도 되나요?) 브라질에서는 "Pode …?"나 "Dá para …?"를 더 많이 써요.'},
    {mk: 'culture', ko: '성당(igreja, sé) 같은 종교 시설은 어깨와 무릎을 가리는 복장이 좋아요. 미사 시간에는 관광 입장이 제한될 수 있어요. 입장권은 포르투갈에서 bilhete, 브라질에서는 ingresso라고 해요.'}
  ],
  vocab: [
    {es: 'o museu', ko: '박물관, 미술관'}, {es: 'a sé', ko: '대성당'}, {es: 'o castelo', ko: '성'},
    {es: 'o bilhete', ko: '입장권, 표'}, {es: 'a visita guiada', ko: '가이드 투어'}, {es: 'o horário', ko: '운영 시간표'},
    {es: 'o posto de turismo', ko: '관광 안내소'}, {es: 'a exposição', ko: '전시회'}, {es: 'o centro histórico', ko: '구시가지'},
    {es: 'o desconto', ko: '할인'}, {es: 'o folheto', ko: '안내 책자, 팸플릿'}, {es: 'o miradouro', ko: '전망대'}
  ],
  quiz: [
    {q: '"입장권이 얼마예요?"는?', opts: ['Onde é a entrada?', 'Quanto custa o bilhete?', 'Quando é o bilhete?', 'O que é o bilhete?'], a: 1, ex: 'o bilhete = 입장권/표, Quanto custa? = 얼마예요?'},
    {q: '박물관 입구의 "Proibido tirar fotografias"는?', opts: ['사진 촬영 가능', '사진 판매처', '기념사진 촬영 장소', '사진 촬영 금지'], a: 3, ex: 'proibido = 금지된, tirar fotografias = 사진을 찍다.'},
    {q: '"학생 할인 있나요?"에 맞는 것은?', opts: ['Há desconto para estudantes?', 'Há estudantes aqui?', 'É estudante?', 'Onde estudam?'], a: 0, ex: 'desconto = 할인.'},
    {q: '"Encerrado para obras"를 보면?', opts: ['오늘 무료 입장', '공사 중이라 닫혀 있음', '예술 작품 전시 중', '공연 중'], a: 1, ex: 'encerrado = 닫힌, obras = 공사.'},
    {q: '리스본 언덕 위에서 시내를 내려다보는 "전망대"는?', opts: ['o mosteiro', 'o folheto', 'o miradouro', 'o horário'], a: 2, ex: '리스본에는 무료 miradouro가 곳곳에 있어요. mosteiro는 수도원이에요.'}
  ],
  poll: {q: '포르투갈에서 가장 가 보고 싶은 관광지는?', opts: ['🏛️ 리스본 제로니무스 수도원', '🏰 신트라 페나 궁전', '🍷 포르투 와인 셀러', '🌅 리스본 전망대(miradouro)', '🏖️ 알가르브 해안 절벽', '📚 코임브라 대학 도서관']},
  write: {prompt: '관광지에서 허락을 구하는 문장을 만들어 보세요.', pattern: 'Pode-se ___?', hint: 'entrar com mochila / tirar fotografias / tocar na obra 등을 넣어 보세요.', example: 'Pode-se entrar com mochila?'},
  dialog: { title: '박물관 매표소에서', lines: [
    {who: 'npc', es: 'Olá, boa tarde. Diga, por favor.', ko: '안녕하세요. 말씀하세요.'},
    {who: 'me', opts: [
      {es: 'Um galão, por favor.', ko: '갈랑(카페라테) 한 잔 주세요.', ok: false, why: '여기는 카페가 아니라 매표소예요.'},
      {es: 'Dois bilhetes, por favor. Quanto custam?', ko: '입장권 두 장 주세요. 얼마예요?', ok: true}
    ]},
    {who: 'npc', es: 'São dez euros cada um.', ko: '한 장에 10유로입니다.'},
    {who: 'me', opts: [
      {es: 'Há desconto para estudantes?', ko: '학생 할인 있나요?', ok: true},
      {es: 'Onde é a casa de banho?', ko: '화장실 어디예요?', ok: false, why: '지금은 표를 사는 중이에요. 할인을 물어볼 기회예요.'},
      {es: 'Dez anos.', ko: '열 살이에요.', ok: false, why: '나이가 아니라 가격 이야기를 하고 있어요.'}
    ]},
    {who: 'npc', es: 'Sim, com o cartão de estudante são cinco euros.', ko: '네, 학생증이 있으면 5유로예요.'},
    {who: 'me', opts: [
      {es: 'Não tenho fome.', ko: '배 안 고파요.', ok: false, why: '대화와 상관없는 대답이에요.'},
      {es: 'Perfeito, aqui tem o meu cartão. Pode-se tirar fotografias?', ko: '좋아요, 학생증 여기 있어요. 사진 찍어도 되나요?', ok: true}
    ]},
    {who: 'npc', es: 'Sim, mas sem flash. A visita guiada começa às cinco.', ko: '네, 하지만 플래시는 안 돼요. 가이드 투어는 5시에 시작해요.'},
    {who: 'me', opts: [
      {es: 'Desculpe, está fechado.', ko: '죄송해요, 문 닫았어요.', ok: false, why: '그건 직원이 할 말이에요.'},
      {es: 'Ótimo! Muito obrigada.', ko: '좋네요! 정말 감사합니다.', ok: true}
    ]}
  ]}
});

/* ───────── 17. 시니어·장애인 여행 ───────── */
window.VAMOS.chapters.push({
  id: 'accessible', part: 'practical', no: 17, emoji: '♿',
  ko: '시니어·장애인 여행', es: 'Viagem acessível', en: 'Senior & Disabled Travellers',
  scene: '휠체어를 쓰는 부모님과 언덕이 많은 리스본을 여행해요. 호텔과 관광지에서 접근성 시설을 확인하고 필요한 도움을 정중하게 요청해 보세요.',
  goals: ['엘리베이터·경사로·장애인 화장실이 있는지 물어볼 수 있다', '자신이나 동행인의 필요(휠체어, 청각·시각 등)를 설명할 수 있다', '경로·장애인 할인과 우선 좌석을 확인할 수 있다'],
  phrases: [
    {es: 'Há elevador?', ko: '엘리베이터 있나요?', pr: '아 일르바도르', mk: 'short'},
    {es: 'Há acesso para cadeiras de rodas?', ko: '휠체어로 들어갈 수 있나요?', pr: '아 아세수 빠라 까데이라시 드 호다시', mk: 'qa', ans: {es: 'Sim, há uma rampa à direita.', ko: '네, 오른쪽에 경사로가 있어요.'}},
    {es: 'Há casa de banho adaptada?', ko: '장애인 화장실 있나요?', pr: '아 까자 드 바뉴 아답따다'},
    {es: 'A minha mãe anda de cadeira de rodas.', ko: '어머니가 휠체어를 사용하세요.', pr: '아 미냐 마잉 안다 드 까데이라 드 호다시'},
    {es: 'Tenho dificuldade em andar.', ko: '걷는 게 불편해요.', pr: '떼뉴 디피꿀다드 아잉 안다르'},
    {es: 'Sou surdo. Pode escrever?', ko: '저는 청각장애가 있어요. 써 주실 수 있나요?', pr: '소 수르두. 뽀드 이시끄르베르'},
    {es: 'Quantos degraus há?', ko: '계단이 몇 개 있나요?', pr: '꽌뚜시 드그라우시 아'},
    {es: 'Há desconto para seniores?', ko: '경로 할인 있나요?', pr: '아 디시꽁뚜 빠라 세니오르시'},
    {es: 'Pode ajudar-me, por favor?', ko: '좀 도와주실 수 있나요?', pr: '뽀드 아주다르므, 뿌르 파보르', mk: 'short'},
    {es: 'Lugar reservado', ko: '우선 좌석 (교통약자석)', pr: '루가르 흐즈르바두', mk: 'look'},
    {es: 'Mobilidade reduzida', ko: '거동 불편자용 (교통약자 표시)', pr: '무빌리다드 흐두지다', mk: 'look'},
    {es: 'Precisa de ajuda?', ko: '도움이 필요하세요?', pr: '쁘르시자 드 아주다', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"장애인용, 무장애"는 adaptado(맞춤화된) 또는 acessível이라고 해요. casa de banho adaptada, quarto adaptado처럼 명사 뒤에 붙이고 명사의 성에 맞춰 -o/-a를 바꿔요. 참고로 "화장실"은 포르투갈에서 casa de banho, 브라질에서 banheiro예요.'},
    {mk: 'culture', ko: '리스본은 "일곱 언덕의 도시"라 경사가 심하고, 보도는 작은 돌을 박은 calçada portuguesa라서 비가 오면 미끄럽고 휠체어는 덜컹거려요. 오래된 노면전차는 계단이 있어 휠체어 탑승이 어렵습니다. 포르투갈 철도(CP)는 교통약자 승하차 지원을 하니 출발 전에 미리 신청하세요.'},
    {mk: 'lang', ko: '나이 든 분을 가리킬 때는 velho보다 idoso/idosa, pessoas de idade, sénior가 훨씬 정중한 표현이에요.'}
  ],
  vocab: [
    {es: 'o elevador', ko: '엘리베이터'}, {es: 'a rampa', ko: '경사로'}, {es: 'a cadeira de rodas', ko: '휠체어'},
    {es: 'o degrau', ko: '계단(한 칸)'}, {es: 'a bengala', ko: '지팡이'}, {es: 'o cão-guia', ko: '안내견'},
    {es: 'a casa de banho adaptada', ko: '장애인 화장실'}, {es: 'o idoso / a idosa', ko: '어르신'}, {es: 'a deficiência', ko: '장애'},
    {es: 'o lugar reservado', ko: '우선 좌석'}, {es: 'a ajuda', ko: '도움'}
  ],
  quiz: [
    {q: '"엘리베이터 있나요?"는?', opts: ['Há escada?', 'Há elevador?', 'Há autocarro?', 'Há lugar?'], a: 1, ex: 'o elevador = 엘리베이터, a escada = 계단, o autocarro = 버스(포르투갈).'},
    {q: '"cadeira de rodas"는?', opts: ['흔들의자', '유모차', '휠체어', '지팡이'], a: 2, ex: 'cadeira(의자) + de rodas(바퀴 달린) = 휠체어.'},
    {q: '어르신 할인을 정중하게 물을 때 알맞은 말은?', opts: ['Há desconto para velhos?', 'Há desconto para crianças?', 'Há desconto para grupos?', 'Há desconto para seniores?'], a: 3, ex: 'seniores가 velhos보다 정중해요.'},
    {q: '"Precisa de ajuda?"라고 들으면 무슨 뜻일까요?', opts: ['도움이 필요하세요?', '어디 가세요?', '예약하셨어요?', '표 있으세요?'], a: 0, ex: 'precisar de = ~이 필요하다, ajuda = 도움.'},
    {q: '포르투갈에서 "장애인 화장실"은?', opts: ['o quarto duplo', 'a casa de banho adaptada', 'a sala de espera', 'a bilheteira'], a: 1, ex: 'casa de banho = 화장실(포르투갈), adaptada = 맞춤형(접근 가능한).'}
  ],
  poll: {q: '여행지를 고를 때 가장 중요하게 확인하는 편의시설은?', opts: ['🛗 엘리베이터', '🚻 깨끗한 화장실', '🪑 쉴 수 있는 벤치', '🚕 택시·교통 접근성', '🧭 안내 표지판']},
  write: {prompt: '여행지에서 시설이 있는지 묻는 문장을 만들어 보세요.', pattern: 'Há ___ ?', hint: 'elevador / rampa / casa de banho adaptada / um banco para descansar 등을 넣어 보세요.', example: 'Há uma casa de banho adaptada aqui perto?'},
  dialog: { title: '호텔에서 접근성 확인하기', lines: [
    {who: 'npc', es: 'Bem-vindos ao hotel. Em que posso ajudar?', ko: '호텔에 오신 것을 환영합니다. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Queria um gelado de chocolate.', ko: '초콜릿 아이스크림 주세요.', ok: false, why: '호텔 리셉션에서 할 요청이 아니에요.'},
      {es: 'O meu pai anda de cadeira de rodas. Há elevador?', ko: '아버지가 휠체어를 쓰세요. 엘리베이터 있나요?', ok: true},
      {es: 'O meu pai é muito alto.', ko: '아버지는 키가 아주 커요.', ok: false, why: '필요한 시설과 관련 없는 정보예요.'}
    ]},
    {who: 'npc', es: 'Sim, o elevador fica ao fundo, à esquerda.', ko: '네, 엘리베이터는 안쪽 왼편에 있어요.'},
    {who: 'me', opts: [
      {es: 'O quarto tem casa de banho adaptada?', ko: '객실에 장애인용 욕실이 있나요?', ok: true},
      {es: 'A que horas parte o comboio?', ko: '기차는 몇 시에 출발해요?', ok: false, why: '지금은 호텔 객실에 대해 확인하는 중이에요.'}
    ]},
    {who: 'npc', es: 'Sim, temos um quarto adaptado no rés-do-chão.', ko: '네, 1층(지상층)에 장애인용 객실이 있습니다.'},
    {who: 'me', opts: [
      {es: 'Não gosto de futebol.', ko: '축구 안 좋아해요.', ok: false, why: '대화 흐름과 무관해요.'},
      {es: 'Desculpe, não falo português.', ko: '죄송해요, 포르투갈어 못해요.', ok: false, why: '이미 포르투갈어로 잘 대화하고 있어요!'},
      {es: 'Perfeito! Pode ajudar-me com as malas?', ko: '완벽해요! 짐 좀 도와주실 수 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Com certeza, é para já!', ko: '물론이죠, 바로 도와드릴게요!'}
  ]}
});

/* ───────── 18. 아이와 함께 여행 ───────── */
window.VAMOS.chapters.push({
  id: 'children', part: 'practical', no: 18, emoji: '🧸',
  ko: '아이와 함께 여행', es: 'Viajar com crianças', en: 'Travel with Children',
  scene: '다섯 살 아이와 함께 알가르브의 라구스(Lagos)로 가족 여행 중이에요. 식당·호텔·공원에서 아이에게 필요한 것들을 포르투갈어로 요청해 보세요.',
  goals: ['유아용 의자·아기 침대 등 아이 용품을 요청할 수 있다', '어린이 요금·할인과 아이에게 맞는 장소를 물어볼 수 있다', '아이의 나이와 필요(기저귀, 알레르기 등)를 설명할 수 있다'],
  phrases: [
    {es: 'Têm uma cadeira para bebé?', ko: '유아용 의자 있나요?', pr: '따잉아잉 우마 까데이라 빠라 베베'},
    {es: 'Há menu infantil?', ko: '어린이 메뉴 있나요?', pr: '아 므누 인판띨', mk: 'qa', ans: {es: 'Sim, com massa ou frango e um sumo.', ko: '네, 파스타나 치킨에 주스가 나와요.'}},
    {es: 'Há desconto para crianças?', ko: '어린이 할인 있나요?', pr: '아 디시꽁뚜 빠라 끄리안사시', mk: 'short'},
    {es: 'Podem pôr um berço no quarto?', ko: '객실에 아기 침대를 넣어 주실 수 있나요?', pr: '뽀다잉 뽀르 웅 베르수 누 꽈르뚜'},
    {es: 'Onde posso mudar a fralda?', ko: '기저귀를 어디서 갈 수 있나요?', pr: '옹드 뽀수 무다르 아 프랄다'},
    {es: 'Há um parque infantil aqui perto?', ko: '근처에 놀이터 있나요?', pr: '아 웅 빠르끄 인판띨 아끼 뻬르뚜'},
    {es: 'É adequado para crianças?', ko: '아이들이 해도(가도) 괜찮은가요?', pr: '에 아드꽈두 빠라 끄리안사시', mk: 'short'},
    {es: 'O meu filho tem cinco anos.', ko: '제 아들은 다섯 살이에요.', pr: '우 메우 필류 따잉 싱꾸 아누시'},
    {es: 'A minha filha é alérgica a frutos secos.', ko: '제 딸은 견과류 알레르기가 있어요.', pr: '아 미냐 필랴 에 알레르지까 아 프루뚜시 세꾸시'},
    {es: 'Quantos anos tem?', ko: '(아이가) 몇 살이에요?', pr: '꽌뚜시 아누시 따잉', mk: 'listen'},
    {es: 'Crianças até aos 3 anos: grátis', ko: '3세 이하 무료', pr: '끄리안사시 아떼 아우시 뜨레시 아누시: 그라띠시', mk: 'look'},
    {es: 'Que menino tão giro!', ko: '아이가 정말 귀엽네요!', pr: '끄 므니누 따웅 지루', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '포르투갈은 아이에게 아주 너그럽고 다정한 문화예요. 식당 직원이나 어르신이 처음 보는 아이에게 말을 걸고 칭찬하는 일이 흔해요. "giro/gira"(귀여운)는 포르투갈에서 정말 자주 듣는 칭찬이에요.'},
    {mk: 'lang', ko: '포르투갈어(유럽)는 소유사 앞에 정관사를 붙여 o meu filho(내 아들), a minha filha(내 딸)라고 해요. 브라질에서는 meu filho처럼 관사를 자주 생략해요. 나이는 ser가 아니라 ter로 말해요: Ele tem cinco anos.'},
    {mk: 'lang', ko: '아이 용품 단어는 포르투갈과 브라질이 달라요. 젖병 biberão(PT) / mamadeira(BR), 공갈젖꼭지 chucha(PT) / chupeta(BR), 주스 sumo(PT) / suco(BR), 아기 bebé(PT) / bebê(BR).'}
  ],
  vocab: [
    {es: 'o menino / a menina', ko: '남자아이 / 여자아이'}, {es: 'o bebé', ko: '아기'}, {es: 'a cadeira para bebé', ko: '유아용 식탁 의자'},
    {es: 'o berço', ko: '아기 침대'}, {es: 'a fralda', ko: '기저귀'}, {es: 'o carrinho de bebé', ko: '유모차'},
    {es: 'o parque infantil', ko: '놀이터'}, {es: 'o menu infantil', ko: '어린이 메뉴'}, {es: 'o biberão', ko: '젖병 (포르투갈)'},
    {es: 'a chucha', ko: '공갈젖꼭지 (포르투갈)'}, {es: 'o sumo', ko: '주스 (포르투갈)'}
  ],
  quiz: [
    {q: '식당에서 "유아용 의자 있나요?"는?', opts: ['Têm um berço?', 'Têm uma mesa?', 'Têm uma cadeira para bebé?', 'Têm uma fralda?'], a: 2, ex: 'cadeira para bebé = 유아용 의자, berço = 아기 침대.'},
    {q: '"제 딸은 여섯 살이에요"를 바르게 말한 것은?', opts: ['A minha filha tem seis anos.', 'A minha filha é seis anos.', 'A minha filha está seis anos.', 'A minha filha há seis anos.'], a: 0, ex: '나이는 ter로 말해요.'},
    {q: '"Crianças até aos 3 anos: grátis"의 뜻은?', opts: ['3세 이상 무료', '어린이 3명까지 무료', '3시까지 어린이 무료', '3세 이하 어린이 무료'], a: 3, ex: 'até = ~까지, grátis = 무료.'},
    {q: '"a fralda"는?', opts: ['젖병', '기저귀', '유모차', '장난감'], a: 1, ex: 'Onde posso mudar a fralda? = 기저귀 어디서 갈아요?'},
    {q: '포르투갈 식당에서 "주스"를 뜻하는 말은?', opts: ['o leite', 'a sopa', 'o sumo', 'o café'], a: 2, ex: '포르투갈에서는 sumo, 브라질에서는 suco라고 해요.'}
  ],
  poll: {q: '아이와 여행할 때 가장 챙기기 어려운 것은?', opts: ['🍽️ 아이 입맛에 맞는 식사', '😴 낮잠·수면 시간', '🚻 화장실·기저귀', '🎡 아이가 즐길 거리', '🚌 이동·교통']},
  write: {prompt: '아이(또는 가족)에 대해 소개하는 문장을 만들어 보세요.', pattern: 'O meu / A minha ___ tem ___ anos.', hint: 'o meu filho, a minha filha, o meu sobrinho(조카), o meu irmão 등과 나이를 넣어 보세요.', example: 'A minha filha tem sete anos.'},
  dialog: { title: '가족 식당에서 주문하기', lines: [
    {who: 'npc', es: 'Boa noite. Mesa para quantos?', ko: '안녕하세요. 몇 분이세요?'},
    {who: 'me', opts: [
      {es: 'Para três: dois adultos e uma criança. Têm uma cadeira para bebé?', ko: '세 명이요: 어른 둘, 아이 하나. 유아용 의자 있나요?', ok: true},
      {es: 'Tenho trinta e cinco anos.', ko: '저는 서른다섯 살이에요.', ok: false, why: '나이가 아니라 인원수를 묻고 있어요.'}
    ]},
    {who: 'npc', es: 'Sim, claro. Quantos anos tem o menino?', ko: '네, 물론이죠. 아이는 몇 살이에요?'},
    {who: 'me', opts: [
      {es: 'É muito giro.', ko: '아주 귀여워요.', ok: false, why: '나이를 묻는 질문에 대한 답이 아니에요.'},
      {es: 'Tem quatro anos.', ko: '네 살이에요.', ok: true},
      {es: 'São quatro horas.', ko: '4시예요.', ok: false, why: '시간을 말하는 표현이에요. 나이는 ter를 써요.'}
    ]},
    {who: 'npc', es: 'Temos menu infantil: massa ou frango com batatas fritas.', ko: '어린이 메뉴가 있어요: 파스타나 감자튀김을 곁들인 치킨이요.'},
    {who: 'me', opts: [
      {es: 'Massa, por favor. Ele é alérgico a frutos secos.', ko: '파스타로 주세요. 아이가 견과류 알레르기가 있어요.', ok: true},
      {es: 'A conta, se faz favor.', ko: '계산서 주세요.', ok: false, why: '아직 주문도 안 했어요.'}
    ]},
    {who: 'npc', es: 'Entendido, não leva frutos secos. Que menino tão simpático!', ko: '알겠습니다, 견과류는 안 들어가요. 아이가 참 붙임성 있네요!'},
    {who: 'me', opts: [
      {es: 'Não, obrigado.', ko: '아니요, 괜찮아요.', ok: false, why: '칭찬에는 감사 인사로 답하는 게 자연스러워요.'},
      {es: 'Muito obrigado! Ele é muito simpático.', ko: '정말 감사해요! 아이가 붙임성이 좋아요.', ok: true}
    ]}
  ]}
});
