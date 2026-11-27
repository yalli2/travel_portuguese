window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 27. Emergências ===== */
window.VAMOS.chapters.push({
  id: 'emergencies', part: 'safe', no: 27, emoji: '🚨',
  ko: '긴급 상황', es: 'Emergências', en: 'Emergencies',
  widget: 'signs',
  scene: '리스본 바이샤 거리에서 일행이 갑자기 쓰러졌습니다. 주변 사람에게 도움을 요청하고 구급차를 부르는 미션입니다.',
  goals: ['위급한 순간에 짧고 크게 도움을 요청할 수 있다', '구급차·경찰·소방을 불러 달라고 말할 수 있다', '비상 표지판을 읽고 의미를 파악할 수 있다'],
  phrases: [
    {es: 'Socorro!', ko: '도와주세요! (위급)', pr: '수꼬후', mk: 'short'},
    {es: 'Ajuda, por favor!', ko: '도와주세요, 제발!', pr: '아주다, 뿌르 파보르'},
    {es: 'Cuidado!', ko: '조심해요!', pr: '꾸이다두', mk: 'short'},
    {es: 'Fogo!', ko: '불이야!', pr: '포구'},
    {es: 'Chame uma ambulância, por favor.', ko: '구급차를 불러 주세요.', pr: '샤므 우마 암불란시아, 뿌르 파보르'},
    {es: 'Chame a polícia.', ko: '경찰을 불러 주세요.', pr: '샤므 아 뿔리시아'},
    {es: 'É uma emergência.', ko: '긴급 상황이에요.', pr: '에 우마 이므르젠시아'},
    {es: 'Há aqui algum médico?', ko: '여기 의사 계세요?', pr: '아 아끼 알궁 메디꾸', mk: 'qa', ans: {es: 'Sim, eu sou enfermeira.', ko: '네, 저는 간호사예요.'}},
    {es: 'Posso usar o seu telemóvel?', ko: '휴대폰 좀 써도 될까요?', pr: '뽀수 우자르 우 세우 뗄르모벨', mk: 'qa', ans: {es: 'Claro, tome.', ko: '물론이죠, 여기요.'}},
    {es: 'Estou perdido / perdida.', ko: '길을 잃었어요. (남/여)', pr: '이시또 쁘르디두 / 쁘르디다'},
    {es: 'Saída de emergência', ko: '비상구', pr: '사이다 드 이므르젠시아', mk: 'look'},
    {es: 'Está ferido?', ko: '다치셨어요?', pr: '이시따 프리두', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '위급할 때는 문장을 완성하려 애쓰지 말고 Socorro!, Ajuda!처럼 한 단어로 크게 외치는 것이 가장 빠릅니다. 부탁할 때는 Chame... (~를 불러 주세요) 한 패턴만 기억해도 충분해요.'},
    {mk: 'culture', ko: '포르투갈은 EU 공통 긴급번호 112 하나로 경찰·구급·소방을 모두 부를 수 있어요. 응급은 아니지만 몸이 아플 때는 국가 보건 상담 전화 SNS 24(808 24 24 24)로 조언을 받을 수 있습니다. 브라질은 번호가 달라서 구급 192, 경찰 190, 소방 193이에요.'},
    {mk: 'culture', ko: '포르투갈 건물·지하철의 비상구 표시는 초록 바탕에 달려 나가는 사람 그림과 Saída(출구)가 적혀 있어요. Saída de emergência만 알아 두어도 대피 동선을 찾기 쉽습니다. 휴대폰은 포르투갈에서 telemóvel, 브라질에서 celular라고 해요.'}
  ],
  vocab: [
    {es: 'a ambulância', ko: '구급차'}, {es: 'a polícia', ko: '경찰'}, {es: 'os bombeiros', ko: '소방관'},
    {es: 'o incêndio', ko: '화재'}, {es: 'o acidente', ko: '사고'}, {es: 'o hospital', ko: '병원'},
    {es: 'o ferido', ko: '부상자'}, {es: 'a saída', ko: '출구'}, {es: 'o extintor', ko: '소화기'},
    {es: 'as urgências', ko: '응급실'}, {es: 'o telemóvel', ko: '휴대폰 (포르투갈)'}
  ],
  quiz: [
    {q: '"도와주세요!"를 위급하게 외칠 때 가장 알맞은 말은?', opts: ['Saúde!', 'Socorro!', 'Olá!', 'Pronto!'], a: 1, ex: 'Socorro!는 위급 상황에서 도움을 청하는 외침입니다. Saúde!는 건배하거나 재채기할 때 쓰는 말이에요.'},
    {q: '"Chame uma ambulância."의 뜻은?', opts: ['구급차를 불러 주세요.', '택시를 불러 주세요.', '경찰서가 어디예요?', '병원에 가고 싶어요.'], a: 0, ex: 'Chame ~ 는 "~를 불러 주세요(존댓말)", ambulância는 구급차입니다.'},
    {q: '포르투갈에서 경찰·구급·소방을 모두 부를 수 있는 번호는?', opts: ['119', '190', '911', '112'], a: 3, ex: 'EU 공통 긴급번호는 112입니다. 190은 브라질 경찰 번호예요.'},
    {q: '건물 안에서 "Saída de emergência" 표지판이 가리키는 것은?', opts: ['화장실', '엘리베이터', '비상구', '안내 데스크'], a: 2, ex: 'saída(출구) + de emergência(비상의) = 비상구.'},
    {q: '"Está ferido?"라고 물으면 무슨 뜻일까요?', opts: ['다치셨어요?', '길을 잃으셨어요?', '배고프세요?', '어디 가세요?'], a: 0, ex: 'ferido = 다친, 부상당한.'}
  ],
  poll: {q: '해외여행 중 가장 걱정되는 긴급 상황은?', opts: ['🤒 갑자기 아플 때', '👜 소지품 분실·도난', '🧭 길을 잃었을 때', '🚗 교통사고', '🔥 화재·자연재해']},
  write: {prompt: 'Chame ___ 패턴으로 누군가를 불러 달라는 문장을 만들어 보세요.', pattern: 'Chame ___, por favor.', hint: 'uma ambulância / a polícia / os bombeiros / um médico', example: 'Chame os bombeiros, por favor.'},
  dialog: {title: '길에서 일행이 쓰러졌어요', lines: [
    {who: 'npc', es: 'O que aconteceu? Precisa de ajuda?', ko: '무슨 일이에요? 도움이 필요하세요?'},
    {who: 'me', opts: [
      {es: 'Sim, é uma emergência. O meu amigo desmaiou.', ko: '네, 긴급 상황이에요. 친구가 기절했어요.', ok: true},
      {es: 'Não, obrigado. Estou bem.', ko: '아니요, 괜찮아요.', ok: false, why: '친구가 쓰러진 상황인데 도움을 거절하면 안 되죠.'},
      {es: 'Onde fica o museu?', ko: '박물관이 어디예요?', ok: false, why: '지금 상황과 전혀 관계없는 질문입니다.'}
    ]},
    {who: 'npc', es: 'Meu Deus! Chamo uma ambulância?', ko: '세상에! 구급차 부를까요?'},
    {who: 'me', opts: [
      {es: 'Amanhã, por favor.', ko: '내일요.', ok: false, why: '응급 상황에서 내일 부르면 늦어요!'},
      {es: 'Sim, por favor, ligue já para o 112.', ko: '네, 112에 지금 바로 전화해 주세요.', ok: true},
      {es: 'Queria um café.', ko: '커피 주세요.', ok: false, why: '카페에서 주문할 때 쓰는 말입니다.'}
    ]},
    {who: 'npc', es: 'Já vêm a caminho. O seu amigo está a respirar? Está ferido?', ko: '오고 있어요. 친구분 숨은 쉬어요? 다쳤나요?'},
    {who: 'me', opts: [
      {es: 'Chamo-me Minji.', ko: '제 이름은 민지예요.', ok: false, why: '질문은 친구의 상태입니다. 자기소개는 맞지 않아요.'},
      {es: 'Sim, respira, mas está a sangrar da cabeça.', ko: '네, 숨은 쉬는데 머리에서 피가 나요.', ok: true}
    ]},
    {who: 'npc', es: 'Tenha calma, não o mova. Há aqui algum médico? Ah, olhe, já chegou a ambulância!', ko: '진정하세요, 움직이지 마세요. 여기 의사 있나요? 아, 보세요, 구급차가 도착했어요!'},
    {who: 'me', opts: [
      {es: 'Adeus!', ko: '안녕히 가세요!', ok: false, why: '도와준 사람에게 감사 인사를 먼저 해야겠죠.'},
      {es: 'Desculpe, não falo português.', ko: '죄송해요, 포르투갈어 못해요.', ok: false, why: '지금까지 잘 대화했잖아요!'},
      {es: 'Muito obrigada pela sua ajuda!', ko: '도와주셔서 정말 감사합니다!', ok: true}
    ]},
    {who: 'npc', es: 'De nada. As melhoras!', ko: '천만에요. 쾌차하길 바라요!'}
  ]}
});

/* ===== 28. A polícia ===== */
window.VAMOS.chapters.push({
  id: 'police', part: 'safe', no: 28, emoji: '👮',
  ko: '경찰서', es: 'A polícia', en: 'Police',
  scene: '리스본의 명물 28번 트램(elétrico 28)에서 배낭을 도둑맞았습니다. 경찰서(esquadra)에 가서 도난 신고를 하고 보험용 신고서 사본을 받아 오는 미션입니다.',
  goals: ['분실·도난 사실과 잃어버린 물건을 설명할 수 있다', '언제·어디서 일어났는지 말할 수 있다', '보험용 신고서와 대사관 연락을 요청할 수 있다'],
  phrases: [
    {es: 'Onde fica a esquadra?', ko: '경찰서가 어디예요?', pr: '옹드 피까 아 이시꽈드라', mk: 'qa', ans: {es: 'Fica ao fundo desta rua.', ko: '이 길 끝에 있어요.'}},
    {es: 'Quero apresentar queixa de um roubo.', ko: '도난 신고를 하고 싶어요.', pr: '께루 아쁘르젠따르 께이샤 드 웅 호부'},
    {es: 'Perdi o meu passaporte.', ko: '여권을 잃어버렸어요.', pr: '뻬르디 우 메우 빠사뽀르뜨'},
    {es: 'Roubaram-me a carteira.', ko: '지갑을 도둑맞았어요.', pr: '호바라웅므 아 까르떼이라'},
    {es: 'Ladrão!', ko: '도둑이야!', pr: '라드라웅', mk: 'short'},
    {es: 'Foi no elétrico 28, esta manhã.', ko: '오늘 아침 28번 트램에서였어요.', pr: '포이 누 일레뜨리꾸 빈뜨 이 오이뚜, 에시따 마냐'},
    {es: 'Preciso de uma cópia da queixa para o seguro.', ko: '보험용 신고서 사본이 필요해요.', pr: '쁘르시주 드 우마 꼬삐아 다 께이샤 빠라 우 스구루'},
    {es: 'Quero contactar a minha embaixada.', ko: '대사관에 연락하고 싶어요.', pr: '께루 꽁딱따르 아 미냐 잉바이샤다'},
    {es: 'Há alguém que fale inglês?', ko: '영어 하시는 분 있나요?', pr: '아 알가잉 끄 팔르 잉글레시'},
    {es: 'O que lhe roubaram?', ko: '무엇을 도둑맞으셨나요?', pr: '우 끄 리 호바라웅', mk: 'listen'},
    {es: 'Preencha este formulário.', ko: '이 서식을 작성해 주세요.', pr: '쁘리엔샤 에시뜨 포르물라리우', mk: 'listen'},
    {es: 'Perdidos e achados', ko: '분실물 센터', pr: '쁘르디두시 이 아샤두시', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '"잃어버렸다"는 Perdi ~ (내가 잃음), "도둑맞았다"는 Roubaram-me ~ (누군가 훔쳐 감)로 구분합니다. 보험 청구에는 도난인지 분실인지가 중요해요. 경찰서는 포르투갈에서 esquadra, 브라질에서는 delegacia라고 해요.'},
    {mk: 'culture', ko: '포르투갈의 도시 지역은 PSP(Polícia de Segurança Pública), 시골과 도로는 GNR이 담당해요. 리스본 헤스타우라도르스 광장 근처에는 관광객 신고를 전담하는 관광 경찰서가 있어요. 28번 트램과 붐비는 관광지는 소매치기가 많으니 가방을 앞으로 메세요.'},
    {mk: 'culture', ko: '여권을 잃어버렸다면 경찰 신고서를 받은 뒤 리스본에 있는 주포르투갈 대한민국 대사관에서 여행증명서나 긴급여권을 발급받아야 합니다. 여권 사본과 여권 사진을 따로 보관해 두면 훨씬 빨라져요.'}
  ],
  vocab: [
    {es: 'a esquadra', ko: '경찰서 (포르투갈)'}, {es: 'o roubo', ko: '도난'}, {es: 'o ladrão', ko: '도둑'},
    {es: 'a queixa', ko: '신고, 고소'}, {es: 'o passaporte', ko: '여권'}, {es: 'a carteira', ko: '지갑'},
    {es: 'a mala', ko: '가방, 핸드백'}, {es: 'a mochila', ko: '배낭'}, {es: 'o seguro', ko: '보험'},
    {es: 'a embaixada', ko: '대사관'}, {es: 'o advogado', ko: '변호사'}
  ],
  quiz: [
    {q: '"여권을 잃어버렸어요."를 포르투갈어로?', opts: ['Perdi o meu passaporte.', 'Tenho o meu passaporte.', 'Procuro o passaporte.', 'Gosto do meu passaporte.'], a: 0, ex: 'Perdi = 잃어버렸다 (perder의 과거형).'},
    {q: '포르투갈에서 "esquadra"는 무엇일까요?', opts: ['약국', '대사관', '경찰서', '은행'], a: 2, ex: 'esquadra (de polícia) = 경찰서. 브라질은 delegacia.'},
    {q: '보험 청구를 위해 경찰에게 받아야 하는 서류는?', opts: ['a ementa', 'a cópia da queixa', 'a receita', 'o bilhete'], a: 1, ex: 'queixa는 신고서. ementa는 메뉴판, receita는 처방전, bilhete는 표예요.'},
    {q: '경찰이 "O que lhe roubaram?"이라고 물었습니다. 알맞은 대답은?', opts: ['No elétrico.', 'Esta manhã.', 'Sou coreano.', 'O telemóvel e a carteira.'], a: 3, ex: '"무엇을 도둑맞았냐"는 질문이므로 물건을 답해야 합니다.'},
    {q: '"Perdidos e achados" 표지판이 있는 곳은?', opts: ['분실물 센터', '출입 금지 구역', '면세점', '매표소'], a: 0, ex: 'perdidos(잃어버린 것) + achados(찾은 것) = 분실물 센터.'}
  ],
  poll: {q: '여행 중 가장 잃어버리기 싫은 물건은?', opts: ['🛂 여권', '📱 휴대폰', '💳 지갑·카드', '📷 카메라', '🎒 배낭 전체']},
  write: {prompt: 'Roubaram-me ___ 패턴으로 도둑맞은 물건을 말해 보세요.', pattern: 'Roubaram-me ___.', hint: 'o telemóvel / a carteira / a mala / a máquina fotográfica / o passaporte', example: 'Roubaram-me o telemóvel no elétrico.'},
  dialog: {title: '경찰서에서 도난 신고하기', lines: [
    {who: 'npc', es: 'Boa tarde. Em que posso ajudar?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Uma mesa para dois, por favor.', ko: '두 명 자리 부탁해요.', ok: false, why: '레스토랑에서 쓰는 표현입니다.'},
      {es: 'Quero apresentar queixa de um roubo.', ko: '도난 신고를 하고 싶어요.', ok: true},
      {es: 'Está bom tempo hoje.', ko: '오늘 날씨 좋네요.', ok: false, why: '경찰서에 온 목적을 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Muito bem. O que lhe roubaram?', ko: '알겠습니다. 무엇을 도둑맞으셨죠?'},
    {who: 'me', opts: [
      {es: 'Roubaram-me a mochila com o passaporte lá dentro.', ko: '여권이 든 배낭을 도둑맞았어요.', ok: true},
      {es: 'Roubaram-me ontem.', ko: '어제 도둑맞았어요.', ok: false, why: '무엇을 잃었는지 물었는데 시간만 답했어요.'}
    ]},
    {who: 'npc', es: 'Onde e quando aconteceu?', ko: '언제 어디서 일어났나요?'},
    {who: 'me', opts: [
      {es: 'Sou da Coreia do Sul.', ko: '한국에서 왔어요.', ok: false, why: '국적이 아니라 장소와 시간을 말해야 합니다.'},
      {es: 'Muito bem, obrigado.', ko: '잘 지내요, 감사합니다.', ok: false, why: '안부 인사에 대한 대답이에요.'},
      {es: 'No elétrico 28, por volta das dez da manhã.', ko: '28번 트램에서, 오전 10시쯤이요.', ok: true}
    ]},
    {who: 'npc', es: 'Certo. Preencha este formulário, por favor.', ko: '좋습니다. 이 서식을 작성해 주세요.'},
    {who: 'me', opts: [
      {es: 'Quanto custa o formulário?', ko: '서식은 얼마예요?', ok: false, why: '신고 서식은 돈을 내는 것이 아닙니다. 보험용 사본을 요청하는 게 핵심이에요.'},
      {es: 'Está bem. Pode dar-me uma cópia da queixa para o seguro?', ko: '네. 보험용으로 신고서 사본을 받을 수 있을까요?', ok: true}
    ]},
    {who: 'npc', es: 'Claro. E, para o passaporte, contacte a sua embaixada.', ko: '물론이죠. 여권은 대사관에 연락하세요.'}
  ]}
});

/* ===== 29. A saúde ===== */
window.VAMOS.chapters.push({
  id: 'health', part: 'safe', no: 29, emoji: '🩺',
  ko: '건강·약국', es: 'A saúde', en: 'Health',
  widget: 'body',
  scene: '포르투 여행 사흘째, 열이 나고 목이 아픕니다. 초록 십자가 간판의 약국(farmácia)에서 증상을 설명하고 필요하면 보건소 진료를 받는 미션입니다.',
  goals: ['아픈 곳과 증상을 Dói-me ~ / Tenho ~ 로 말할 수 있다', '알레르기와 복용 중인 약을 알릴 수 있다', '약국에서 약을 사고 복용법을 이해할 수 있다'],
  phrases: [
    {es: 'Não me sinto bem.', ko: '몸이 안 좋아요.', pr: '나웅 므 신뚜 바잉', mk: 'short'},
    {es: 'Dói-me a cabeça.', ko: '머리가 아파요.', pr: '도이므 아 까베사'},
    {es: 'Dói-me a garganta.', ko: '목이 아파요.', pr: '도이므 아 가르간따'},
    {es: 'Tenho febre.', ko: '열이 있어요.', pr: '떼뉴 페브르'},
    {es: 'Tenho diarreia.', ko: '설사를 해요.', pr: '떼뉴 디아헤이아'},
    {es: 'Sou alérgico à penicilina.', ko: '페니실린 알레르기가 있어요.', pr: '소 알레르지꾸 아 쁘니실리나'},
    {es: 'Preciso de um médico.', ko: '의사가 필요해요.', pr: '쁘르시주 드 웅 메디꾸'},
    {es: 'Tem alguma coisa para a constipação?', ko: '감기약 있나요?', pr: '따잉 알구마 꼬이자 빠라 아 꽁시띠빠사웅', mk: 'qa', ans: {es: 'Sim, tome este xarope.', ko: '네, 이 시럽을 드세요.'}},
    {es: 'Desde quando?', ko: '언제부터요?', pr: '데즈드 꽌두', mk: 'listen'},
    {es: 'Tome três vezes por dia.', ko: '하루 세 번 드세요.', pr: '또므 뜨레시 베즈시 뿌르 디아', mk: 'listen'},
    {es: 'Farmácia de serviço', ko: '당번 약국 (야간·휴일 영업)', pr: '파르마시아 드 스르비수', mk: 'look'},
    {es: 'Preciso de uma fatura para o seguro.', ko: '보험용 영수증이 필요해요.', pr: '쁘르시주 드 우마 파뚜라 빠라 우 스구루'}
  ],
  tips: [
    {mk: 'lang', ko: 'Dói-me + 단수 신체부위, Doem-me + 복수 신체부위예요. Dói-me o estômago(배가 아파요) / Doem-me os pés(발이 아파요). "내 머리"가 아니라 a cabeça처럼 정관사를 써요. 브라질에서는 Estou com dor de cabeça처럼 말하는 경우가 많아요.'},
    {mk: 'lang', ko: '헷갈리기 쉬운 단어: 포르투갈에서 constipação는 "감기"예요! 변비는 prisão de ventre라고 해요. 브라질에서는 감기를 resfriado라고 하니, 같은 말이라도 나라에 따라 뜻이 달라질 수 있어요.'},
    {mk: 'culture', ko: '포르투갈 약국은 초록 십자가 간판이 표시이고, 약사가 가벼운 증상을 꼼꼼히 상담해 줘요. 밤이나 휴일엔 문 앞에 붙은 farmácia de serviço(당번 약국) 안내를 확인하세요. 항생제 등은 처방전(receita)이 필요하고, 보험 청구용 영수증(fatura)과 진단서는 꼭 받아 두세요.'}
  ],
  vocab: [
    {es: 'a cabeça', ko: '머리'}, {es: 'a garganta', ko: '목(목구멍)'}, {es: 'a barriga', ko: '배'},
    {es: 'as costas', ko: '등·허리'}, {es: 'o dente', ko: '이(치아)'}, {es: 'o ouvido', ko: '귀(속)'},
    {es: 'a febre', ko: '열'}, {es: 'a tosse', ko: '기침'}, {es: 'a receita', ko: '처방전'},
    {es: 'o xarope', ko: '시럽(물약)'}, {es: 'o comprimido', ko: '알약'}, {es: 'o penso rápido', ko: '반창고 (포르투갈)'}
  ],
  quiz: [
    {q: '"머리가 아파요."를 포르투갈어로?', opts: ['Tenho cabeça.', 'Dói-me a cabeça.', 'Gosto da cabeça.', 'É a cabeça.'], a: 1, ex: 'Dói-me + 신체부위 = ~가 아파요.'},
    {q: '"Tenho febre."의 뜻은?', opts: ['열이 있어요.', '배고파요.', '추워요.', '피곤해요.'], a: 0, ex: 'febre = 열. Tenho fome는 배고파요, Tenho frio는 추워요입니다.'},
    {q: '발(os pés)이 아플 때 알맞은 표현은?', opts: ['Dói-me os pés.', 'Doo-me os pés.', 'Doem-me os pés.', 'Tenho dói pés.'], a: 2, ex: '복수 신체부위에는 doem을 씁니다.'},
    {q: '포르투갈 약국에서 "constipação"라고 하면?', opts: ['변비', '감기', '두통', '알레르기'], a: 1, ex: '포르투갈에서 constipação는 감기예요. 변비는 prisão de ventre.'},
    {q: '약사가 "Tome três vezes por dia."라고 했습니다. 뜻은?', opts: ['사흘 동안 쉬세요.', '세 알을 한 번에 드세요.', '3일 뒤에 다시 오세요.', '하루 세 번 드세요.'], a: 3, ex: 'três vezes por dia = 하루에 세 번.'}
  ],
  poll: {q: '여행 갈 때 꼭 챙기는 상비약은?', opts: ['💊 진통·해열제', '🤢 소화제·지사제', '🤧 감기약', '🩹 반창고·연고', '🚗 멀미약']},
  write: {prompt: '바디 맵에서 고른 부위로 Dói-me ___ 문장을 써 보세요. (복수면 Doem-me!)', pattern: 'Dói-me ___.', hint: 'a cabeça / a barriga / o ouvido / as costas(→Doem-me) / os pés(→Doem-me)', example: 'Dói-me a barriga desde ontem.'},
  dialog: {title: '약국에서 증상 설명하기', lines: [
    {who: 'npc', es: 'Bom dia. Diga, o que é que se passa?', ko: '안녕하세요. 어디가 불편하세요?'},
    {who: 'me', opts: [
      {es: 'Dói-me muito a garganta e tenho febre.', ko: '목이 많이 아프고 열이 있어요.', ok: true},
      {es: 'Chamo-me Jisoo.', ko: '제 이름은 지수예요.', ok: false, why: '"무슨 일이냐"는 질문엔 증상을 말해야 해요.'},
      {es: 'Queria um quarto duplo.', ko: '더블룸 주세요.', ok: false, why: '호텔에서 쓰는 표현입니다.'}
    ]},
    {who: 'npc', es: 'Desde quando?', ko: '언제부터요?'},
    {who: 'me', opts: [
      {es: 'De manhã.', ko: '아침에요.', ok: false, why: '"언제부터"에는 desde(~부터)로 답하는 게 자연스러워요.'},
      {es: 'Desde ontem à noite.', ko: '어젯밤부터요.', ok: true}
    ]},
    {who: 'npc', es: 'É alérgico a algum medicamento?', ko: '알레르기 있는 약이 있나요?'},
    {who: 'me', opts: [
      {es: 'Sim, gosto muito.', ko: '네, 아주 좋아해요.', ok: false, why: '약 알레르기 여부를 묻는 질문입니다.'},
      {es: 'Três euros.', ko: '3유로요.', ok: false, why: '가격을 묻는 게 아니에요.'},
      {es: 'Sim, sou alérgico à aspirina.', ko: '네, 아스피린 알레르기가 있어요.', ok: true}
    ]},
    {who: 'npc', es: 'Então dou-lhe paracetamol. Tome três vezes por dia, depois das refeições.', ko: '그럼 파라세타몰을 드릴게요. 하루 세 번, 식후에 드세요.'},
    {who: 'me', opts: [
      {es: 'Três vezes por semana?', ko: '일주일에 세 번이요?', ok: false, why: 'por dia(하루에)라고 했어요. 잘못 알아들었네요.'},
      {es: 'Muito bem. Pode dar-me uma fatura para o seguro, por favor?', ko: '알겠습니다. 보험용 영수증 주시겠어요?', ok: true}
    ]},
    {who: 'npc', es: 'Claro. Se amanhã ainda tiver febre, vá ao centro de saúde.', ko: '물론이죠. 내일도 열이 계속되면 보건소에 가세요.'}
  ]}
});

/* ===== 30. Comer fora ===== */
window.VAMOS.chapters.push({
  id: 'eatingout', part: 'food', no: 30, emoji: '🍽️',
  ko: '레스토랑·바', es: 'Comer fora', en: 'Eating Out',
  widget: 'menu',
  scene: '리스본의 작은 동네 식당(tasca)에서 오늘의 요리(prato do dia)로 점심을 먹고, 저녁엔 맥줏집에서 생맥주와 안주를 주문한 뒤 계산까지 마치는 미션입니다.',
  goals: ['자리 요청부터 주문·추가 요청까지 할 수 있다', '고기 굽기·음료 등 원하는 방식을 말할 수 있다', '계산서를 요청하고 맛에 대한 칭찬·불만을 표현할 수 있다'],
  phrases: [
    {es: 'Uma mesa para dois, se faz favor.', ko: '두 명 자리 부탁해요.', pr: '우마 메자 빠라 도이시, 스 파시 파보르'},
    {es: 'Pode trazer-me a ementa?', ko: '메뉴판 좀 갖다 주시겠어요?', pr: '뽀드 뜨라제르므 아 이멘따'},
    {es: 'O que me recomenda?', ko: '뭘 추천하세요?', pr: '우 끄 므 흐꾸멘다', mk: 'qa', ans: {es: 'O bacalhau à Brás está ótimo.', ko: '바칼라우 아 브라스가 아주 맛있어요.'}},
    {es: 'O que leva este prato?', ko: '이 요리엔 뭐가 들어가요?', pr: '우 끄 레바 에시뜨 쁘라뚜'},
    {es: 'Para mim, o prato do dia.', ko: '저는 오늘의 요리로 할게요.', pr: '빠라 밍, 우 쁘라뚜 두 디아'},
    {es: 'Uma imperial, por favor.', ko: '생맥주 한 잔이요. (리스본)', pr: '우마 잉쁘리알, 뿌르 파보르', mk: 'short'},
    {es: 'Mal passado / Médio / Bem passado', ko: '레어 / 미디엄 / 웰던', pr: '말 빠사두 / 메디우 / 바잉 빠사두'},
    {es: 'O que vão querer?', ko: '뭘 드시겠어요?', pr: '우 끄 바웅 끄레르', mk: 'listen'},
    {es: 'Está delicioso!', ko: '정말 맛있어요!', pr: '이시따 들리시오주'},
    {es: 'A conta, se faz favor.', ko: '계산서 주세요.', pr: '아 꽁따, 스 파시 파보르', mk: 'short'},
    {es: 'Isto está frio.', ko: '이거 식었어요.', pr: '이시뚜 이시따 프리우'},
    {es: 'Prato do dia', ko: '오늘의 요리 (점심 특선)', pr: '쁘라뚜 두 디아', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '메뉴판은 포르투갈에서 a ementa 또는 a carta, 브라질에서는 o cardápio라고 해요. 생맥주는 리스본에서 imperial, 포르투에서는 fino라고 부릅니다. 주문할 때는 Para mim... (저는…) 또는 Queria... (~ 주세요)가 자연스러워요.'},
    {mk: 'culture', ko: '자리에 앉으면 빵·버터·올리브·치즈 같은 couvert(기본 안주)가 먼저 나오는데, 무료가 아니에요. 손대면 계산서에 추가되니 원하지 않으면 "Não, obrigado/obrigada"라고 말하고 돌려보내면 됩니다.'},
    {mk: 'culture', ko: '포르투갈 점심은 보통 12시 30분~15시, 저녁은 19시 30분~22시 정도로 스페인보다 이른 편이에요. 평일 점심의 prato do dia는 저렴하고 푸짐해요. 팁은 의무가 아니며, 만족했다면 잔돈을 남기거나 5~10% 정도면 충분합니다.'}
  ],
  vocab: [
    {es: 'a ementa', ko: '메뉴판 (포르투갈)'}, {es: 'a entrada', ko: '전채'}, {es: 'o prato principal', ko: '메인 요리'},
    {es: 'a sobremesa', ko: '디저트'}, {es: 'a bebida', ko: '음료'}, {es: 'o empregado de mesa', ko: '웨이터'},
    {es: 'a conta', ko: '계산서'}, {es: 'a gorjeta', ko: '팁'}, {es: 'a dose / a meia dose', ko: '1인분 / 반 인분'},
    {es: 'o couvert', ko: '기본 안주 (유료)'}, {es: 'o copo', ko: '잔·컵'}, {es: 'o guardanapo', ko: '냅킨'}
  ],
  quiz: [
    {q: '"계산서 주세요."는?', opts: ['A ementa, se faz favor.', 'A mesa, se faz favor.', 'A conta, se faz favor.', 'A imperial, se faz favor.'], a: 2, ex: 'conta = 계산서, ementa = 메뉴판, imperial = 생맥주.'},
    {q: '스테이크를 미디엄으로 원할 때?', opts: ['Médio', 'Mal passado', 'Bem passado', 'Cru'], a: 0, ex: 'mal passado 레어 / médio 미디엄 / bem passado 웰던.'},
    {q: '포르투갈 식당의 couvert에 대한 설명으로 맞는 것은?', opts: ['무조건 무료인 서비스 음식', '먹으면 요금이 붙는 빵·올리브 등 기본 안주', '디저트 메뉴판', '음료 목록'], a: 1, ex: '원하지 않으면 돌려보내도 돼요.'},
    {q: '리스본의 바에서 생맥주 한 잔을 주문하려면?', opts: ['Uma bica, por favor.', 'Um galão, por favor.', 'Um sumo, por favor.', 'Uma imperial, por favor.'], a: 3, ex: 'imperial = 생맥주(리스본, 포르투에선 fino). bica는 에스프레소, galão은 우유 커피예요.'},
    {q: '음식이 아주 맛있을 때 칭찬하는 말은?', opts: ['Está delicioso!', 'Está frio!', 'Que caro!', 'Socorro!'], a: 0, ex: 'delicioso = 맛있는.'}
  ],
  poll: {q: '포르투갈 식당에서 제일 먼저 먹어 보고 싶은 것은?', opts: ['🐟 정어리 숯불구이', '🦐 해산물 밥 (arroz de marisco)', '🐙 문어 요리', '🥪 비파나·프랑세지냐', '🥧 에그타르트 (pastel de nata)']},
  write: {prompt: '메뉴판 위젯에서 고른 음식으로 주문 문장을 만들어 보세요.', pattern: 'Para mim, ___, por favor.', hint: 'uma dose de sardinhas / o caldo verde / um copo de vinho tinto', example: 'Para mim, um caldo verde e uma imperial, por favor.'},
  dialog: {title: '동네 식당에서 점심 주문하기', lines: [
    {who: 'npc', es: 'Boa tarde. Quantos são?', ko: '안녕하세요. 몇 분이세요?'},
    {who: 'me', opts: [
      {es: 'Somos dois. Há mesa na esplanada?', ko: '두 명이에요. 테라스 자리 있나요?', ok: true},
      {es: 'São duas horas.', ko: '두 시예요.', ok: false, why: '시간이 아니라 인원을 물었어요.'},
      {es: 'Dois euros.', ko: '2유로요.', ok: false, why: '가격이 아니라 인원을 말해야 합니다.'}
    ]},
    {who: 'npc', es: 'Sim, façam favor. Aqui está a ementa. O que vão querer?', ko: '네, 이쪽으로 오세요. 메뉴판 여기 있습니다. 뭘 드시겠어요?'},
    {who: 'me', opts: [
      {es: 'A conta, se faz favor.', ko: '계산서 주세요.', ok: false, why: '아직 주문도 안 했어요!'},
      {es: 'Para mim, o prato do dia. Qual é a sopa?', ko: '저는 오늘의 요리요. 수프는 뭐예요?', ok: true}
    ]},
    {who: 'npc', es: 'Hoje temos caldo verde, e de prato, bitoque ou dourada grelhada.', ko: '오늘은 칼두 베르드가 있고, 메인은 비토크(달걀 얹은 스테이크)나 도미 구이가 있어요.'},
    {who: 'me', opts: [
      {es: 'Não tenho fome.', ko: '배 안 고파요.', ok: false, why: '이미 오늘의 요리를 시키겠다고 했잖아요.'},
      {es: 'Caldo verde e bitoque, por favor.', ko: '칼두 베르드랑 비토크 주세요.', ok: true},
      {es: 'Dói-me a cabeça.', ko: '머리가 아파요.', ok: false, why: '건강 상황에서 쓰는 표현이에요.'}
    ]},
    {who: 'npc', es: 'Como quer o bife?', ko: '스테이크는 어떻게 구워 드릴까요?'},
    {who: 'me', opts: [
      {es: 'Médio, por favor. E para beber, uma água sem gás.', ko: '미디엄으로요. 음료는 탄산 없는 물이요.', ok: true},
      {es: 'Muito frio, obrigado.', ko: '아주 차갑게요.', ok: false, why: '굽기 정도를 물었어요. mal passado / médio / bem passado 중에 고르세요.'}
    ]},
    {who: 'npc', es: 'Muito bem. Já trago.', ko: '좋습니다. 바로 가져다 드릴게요.'}
  ]}
});

/* ===== 31. Fazer as compras ===== */
window.VAMOS.chapters.push({
  id: 'selfcatering', part: 'food', no: 31, emoji: '🛒',
  ko: '장보기·요리', es: 'Fazer as compras', en: 'Self-Catering',
  scene: '포르투의 에어비앤비에 머물며 직접 저녁을 해 먹기로 했습니다. 볼량 시장(Mercado do Bolhão)에서 원하는 양만큼 재료를 사고 조리법을 물어보는 미션입니다.',
  goals: ['무게·개수·포장 단위로 원하는 양을 말할 수 있다', '가격과 신선도·원산지를 물어볼 수 있다', '간단한 조리 방법 표현을 이해할 수 있다'],
  phrases: [
    {es: 'Quem é o último?', ko: '마지막 순서가 누구예요? (줄 확인)', pr: '까잉 에 우 울띠무', mk: 'qa', ans: {es: 'Sou eu.', ko: '저예요.'}},
    {es: 'Meio quilo de tomates, por favor.', ko: '토마토 500그램 주세요.', pr: '메이우 낄루 드 뚜마뜨시, 뿌르 파보르'},
    {es: 'Cem gramas de presunto.', ko: '프레준투(생햄) 100그램이요.', pr: '사잉 그라마시 드 쁘르준뚜'},
    {es: 'Uma dúzia de ovos.', ko: '달걀 한 다스(12개)요.', pr: '우마 두지아 드 오부시'},
    {es: 'Ponha mais um bocadinho.', ko: '조금 더 주세요.', pr: '뽀냐 마이시 웅 부까디뉴'},
    {es: 'Quanto custa o quilo?', ko: '1킬로에 얼마예요?', pr: '꽌뚜 꾸시따 우 낄루'},
    {es: 'Posso provar?', ko: '맛봐도 돼요?', pr: '뽀수 쁘루바르'},
    {es: 'É daqui da região?', ko: '이 지역에서 난 거예요?', pr: '에 다끼 다 흐지아웅'},
    {es: 'Mais alguma coisa?', ko: '더 필요한 건요?', pr: '마이시 알구마 꼬이자', mk: 'listen'},
    {es: 'Mais nada, obrigado.', ko: '그게 다예요, 감사합니다.', pr: '마이시 나다, 오브리가두', mk: 'short'},
    {es: 'Como se cozinha isto?', ko: '이건 어떻게 요리해요?', pr: '꼬무 스 꾸지냐 이시뚜'},
    {es: 'Consumir de preferência antes de...', ko: '~까지 섭취 권장 (유통기한 표시)', pr: '꽁수미르 드 쁘르프렌시아 안뜨시 드', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '양을 말할 때는 [수량] + de + 재료: um quilo de, meio quilo de, cem gramas de, uma garrafa de(병), uma lata de(캔). "조금 더"는 포르투갈식으로 mais um bocadinho, 브라질에서는 mais um pouquinho라고 해요.'},
    {mk: 'culture', ko: '시장에서는 들어서며 Quem é o último?라고 묻고 마지막 사람 다음에 줄을 서요. 슈퍼마켓의 정육·생선·델리 코너에서는 번호표(senha)를 뽑고 화면에 내 번호가 뜰 때까지 기다리는 곳이 많아요.'},
    {mk: 'culture', ko: '포르투갈 슈퍼마켓(Continente, Pingo Doce 등)은 비닐봉지가 유료라 장바구니를 챙기면 좋아요. 올리브유는 포르투갈어로 azeite라고 하는데, 포르투갈산 올리브유는 품질이 좋아 선물용으로도 인기예요.'}
  ],
  vocab: [
    {es: 'o mercado', ko: '시장'}, {es: 'o supermercado', ko: '슈퍼마켓'}, {es: 'a padaria', ko: '빵집'},
    {es: 'o talho', ko: '정육점 (포르투갈)'}, {es: 'a peixaria', ko: '생선 가게'}, {es: 'a fruta', ko: '과일'},
    {es: 'os legumes', ko: '채소'}, {es: 'o azeite', ko: '올리브유'}, {es: 'a frigideira', ko: '프라이팬'},
    {es: 'a panela', ko: '냄비'}, {es: 'o saco', ko: '봉투'}
  ],
  quiz: [
    {q: '"토마토 500그램"을 포르투갈어로?', opts: ['Quinhentos tomates', 'Meio quilo de tomates', 'Um quilo de tomates', 'Cinco tomates'], a: 1, ex: 'meio quilo = 0.5kg = 500g.'},
    {q: '시장에서 줄 설 때 "Quem é o último?"는 무슨 뜻?', opts: ['마지막 순서가 누구예요?', '가장 싼 게 뭐예요?', '몇 시에 닫아요?', '사장님이 누구세요?'], a: 0, ex: 'último = 마지막. 줄 맨 끝 사람을 확인하는 말입니다.'},
    {q: 'uma dúzia de ovos는 달걀 몇 개?', opts: ['6개', '10개', '20개', '12개'], a: 3, ex: 'dúzia = 12개(한 다스).'},
    {q: '생선을 사려면 어디로 가야 할까요?', opts: ['a padaria', 'o talho', 'a peixaria', 'a farmácia'], a: 2, ex: 'peixe(생선) → peixaria. talho는 정육점이에요.'},
    {q: '포르투갈어로 "올리브유"는?', opts: ['a manteiga', 'o azeite', 'o vinagre', 'o açúcar'], a: 1, ex: 'azeite = 올리브유. manteiga는 버터, vinagre는 식초예요.'}
  ],
  poll: {q: '포르투갈 숙소에서 직접 요리한다면 무엇을 만들고 싶나요?', opts: ['🐟 정어리 구이', '🍳 바칼라우 아 브라스', '🥗 신선한 샐러드', '🍝 파스타', '🍜 결국 라면…']},
  write: {prompt: '시장에서 원하는 재료를 양과 함께 주문해 보세요.', pattern: '___ de ___, por favor.', hint: 'um quilo / meio quilo / cem gramas / uma dúzia / uma garrafa', example: 'Um quilo de laranjas e uma garrafa de azeite, por favor.'},
  dialog: {title: '볼량 시장에서 재료 사기', lines: [
    {who: 'npc', es: 'Bom dia! Quem é o último?', ko: '안녕하세요! 마지막 순서 누구세요?'},
    {who: 'me', opts: [
      {es: 'É terça-feira.', ko: '화요일이에요.', ok: false, why: '"마지막 순서가 누구냐"는 질문입니다.'},
      {es: 'Sou eu. Queria um quilo de tomates.', ko: '저예요. 토마토 1킬로 주세요.', ok: true},
      {es: 'Não, obrigado.', ko: '아니요, 괜찮아요.', ok: false, why: '줄 순서를 묻는 질문에 맞지 않아요.'}
    ]},
    {who: 'npc', es: 'Aqui tem. São muito bons, cá da região. Mais alguma coisa?', ko: '여기 있어요. 이 지역에서 난 아주 좋은 거예요. 더 필요하세요?'},
    {who: 'me', opts: [
      {es: 'Sim, cem gramas de queijo da serra. Posso provar?', ko: '네, 세하 치즈 100그램이요. 맛봐도 돼요?', ok: true},
      {es: 'A conta, se faz favor.', ko: '계산서 주세요.', ok: false, why: '시장에서는 Quanto é?(얼마예요?)라고 묻는 게 자연스러워요. 레스토랑 표현이에요.'}
    ]},
    {who: 'npc', es: 'Claro, prove. Que tal?', ko: '물론이죠, 드셔 보세요. 어때요?'},
    {who: 'me', opts: [
      {es: 'Dói-me.', ko: '아파요.', ok: false, why: '맛 평가가 필요해요.'},
      {es: 'Muito frio.', ko: '아주 차가워요.', ok: false, why: '치즈 맛을 칭찬하는 게 어울려요.'},
      {es: 'Delicioso! Ponha mais um bocadinho, por favor.', ko: '정말 맛있어요! 조금 더 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Muito bem. Mais alguma coisa?', ko: '좋아요. 더 필요하세요?'},
    {who: 'me', opts: [
      {es: 'Mais, mais, mais um bocadinho.', ko: '조금 더, 더, 더.', ok: false, why: '이제 계산할 차례예요.'},
      {es: 'Mais nada, obrigado. Quanto é?', ko: '그게 다예요. 얼마예요?', ok: true}
    ]},
    {who: 'npc', es: 'São nove euros e cinquenta. Bom apetite!', ko: '9유로 50센트입니다. 맛있게 드세요!'}
  ]}
});

/* ===== 32. Comida vegetariana e especial ===== */
window.VAMOS.chapters.push({
  id: 'vegetarian', part: 'food', no: 32, emoji: '🥗',
  ko: '채식·알레르기', es: 'Comida vegetariana e especial', en: 'Vegetarian & Special Meals',
  scene: '함께 여행하는 동료는 채식주의자이고, 나는 견과류 알레르기가 있습니다. 코임브라의 레스토랑에서 식단 조건을 정확히 전달하고 안전한 메뉴를 고르는 미션입니다.',
  goals: ['채식·비건 등 식단을 설명할 수 있다', '알레르기 재료와 빼 달라는 요청을 말할 수 있다', '요리에 특정 재료가 들어가는지 확인할 수 있다'],
  phrases: [
    {es: 'Sou vegetariano / vegetariana.', ko: '저는 채식주의자예요. (남/여)', pr: '소 브즈따리아누 / 브즈따리아나'},
    {es: 'Sou vegano / vegana.', ko: '저는 비건이에요. (남/여)', pr: '소 브가누 / 브가나'},
    {es: 'Não como carne nem peixe.', ko: '고기도 생선도 안 먹어요.', pr: '나웅 꼬무 까르느 나잉 뻬이시'},
    {es: 'Têm pratos vegetarianos?', ko: '채식 요리 있나요?', pr: '따잉아잉 쁘라뚜시 브즈따리아누시', mk: 'qa', ans: {es: 'Sim, temos um caril de legumes.', ko: '네, 채소 카레가 있어요.'}},
    {es: 'Leva carne ou caldo de carne?', ko: '고기나 고기 육수가 들어가요?', pr: '레바 까르느 오 깔두 드 까르느'},
    {es: 'Sou alérgico a frutos secos.', ko: '견과류 알레르기가 있어요.', pr: '소 알레르지꾸 아 프루뚜시 세꾸시'},
    {es: 'Pode fazer sem ovo?', ko: '달걀 빼고 만들어 줄 수 있어요?', pr: '뽀드 파제르 사잉 오부'},
    {es: 'Sem glúten', ko: '글루텐 프리', pr: '사잉 글루뗀', mk: 'look'},
    {es: 'Sem chouriço, por favor.', ko: '초리수(훈제 소시지) 빼 주세요.', pr: '사잉 쇼리수, 뿌르 파보르', mk: 'short'},
    {es: 'É muito grave se eu comer isto.', ko: '이걸 먹으면 아주 위험해요.', pr: '에 무이뚜 그라브 스 에우 꾸메르 이시뚜'},
    {es: 'Leva um bocadinho de presunto.', ko: '생햄이 조금 들어가요.', pr: '레바 웅 부까디뉴 드 쁘르준뚜', mk: 'listen'},
    {es: 'É cozinhado com manteiga?', ko: '버터로 요리했나요?', pr: '에 꾸지냐두 꽁 만떼이가'}
  ],
  tips: [
    {mk: 'lang', ko: 'sem + 재료 = "~ 없이/빼고": sem cebola(양파 빼고), sem picante(안 맵게). 들어가는지 확인할 땐 Leva ~? (~가 들어가요?)를 쓰세요. 성별에 따라 vegetariano/vegetariana로 어미가 바뀌어요. 견과류는 포르투갈에서 frutos secos라고 해요.'},
    {mk: 'culture', ko: '포르투갈 전통 요리는 고기·생선 중심이라 채소 수프도 고기 육수를 쓰거나, 국민 수프 caldo verde 위에 초리수 한 조각을 올리는 경우가 많아요. 콩 요리나 밥 요리에도 베이컨·소시지가 들어가곤 하니 꼭 확인하세요. 리스본·포르투에는 채식·비건 식당이 빠르게 늘고 있어요.'},
    {mk: 'culture', ko: 'EU 규정상 식당은 14가지 주요 알레르기 성분 정보를 제공해야 해서 "Têm informação sobre alergénios?"(알레르기 성분 정보 있나요?)라고 물으면 보여 주는 곳이 많아요. 포르투갈의 전통 디저트는 아몬드를 많이 쓰니 견과류 알레르기가 있다면 특히 조심하세요.'}
  ],
  vocab: [
    {es: 'a carne', ko: '고기'}, {es: 'o peixe', ko: '생선'}, {es: 'o marisco', ko: '해산물'},
    {es: 'o ovo', ko: '달걀'}, {es: 'os laticínios', ko: '유제품'}, {es: 'os frutos secos', ko: '견과류'},
    {es: 'o glúten', ko: '글루텐'}, {es: 'o caldo', ko: '육수'}, {es: 'os legumes', ko: '채소'},
    {es: 'as leguminosas', ko: '콩류'}, {es: 'os alergénios', ko: '알레르기 유발 성분'}
  ],
  quiz: [
    {q: '"견과류 알레르기가 있어요."를 포르투갈어로?', opts: ['Gosto de frutos secos.', 'Sou alérgico a frutos secos.', 'Não tenho frutos secos.', 'Quero frutos secos.'], a: 1, ex: 'Sou alérgico/a a ~ = ~에 알레르기가 있다.'},
    {q: '"Sem chouriço, por favor."의 뜻은?', opts: ['초리수 추가요.', '초리수만 주세요.', '초리수 빼 주세요.', '초리수 얼마예요?'], a: 2, ex: 'sem = ~ 없이.'},
    {q: '요리에 고기 육수가 들어가는지 확인하는 질문은?', opts: ['Leva caldo de carne?', 'Onde está a carne?', 'Quanto é a carne?', 'Gosta de carne?'], a: 0, ex: 'Leva ~? = ~가 들어가요?'},
    {q: '포장지에 "Sem glúten"이라고 적혀 있다면?', opts: ['글루텐 함유', '유기농', '무설탕', '글루텐 프리'], a: 3, ex: 'sem glúten = 글루텐이 없음.'},
    {q: '여성 채식주의자가 자신을 소개할 때 알맞은 말은?', opts: ['Sou vegetariana.', 'Sou vegetariano.', 'Estou vegetal.', 'Tenho vegetariana.'], a: 0, ex: '여성은 -a 어미: vegetariana.'}
  ],
  poll: {q: '해외 식당에서 식단 요청을 해 본 적이 있나요?', opts: ['🙋 자주 해요', '🙂 한두 번', '😅 말하기 어려워 그냥 먹었어요', '🤷 필요 없었어요']},
  write: {prompt: 'sem 또는 Leva...? 로 나만의 식단 요청 문장을 만들어 보세요.', pattern: 'Pode fazer sem ___?', hint: 'cebola / alho / ovo / manteiga / picante / glúten', example: 'Pode fazer sem cebola, por favor?'},
  dialog: {title: '채식·알레르기 조건으로 주문하기', lines: [
    {who: 'npc', es: 'Já escolheram?', ko: '주문하실 것 정하셨어요?'},
    {who: 'me', opts: [
      {es: 'A minha colega é vegetariana. Têm pratos vegetarianos?', ko: '제 동료가 채식주의자예요. 채식 요리 있나요?', ok: true},
      {es: 'Somos da Coreia.', ko: '저희는 한국에서 왔어요.', ok: false, why: '주문을 묻는 질문엔 식단 조건부터 알려야 해요.'}
    ]},
    {who: 'npc', es: 'Temos a sopa do dia ou uma salada de grão com atum.', ko: '오늘의 수프나 참치를 넣은 병아리콩 샐러드가 있어요.'},
    {who: 'me', opts: [
      {es: 'A sopa leva caldo de carne ou chouriço?', ko: '수프에 고기 육수나 초리수가 들어가요?', ok: true},
      {es: 'Duas saladas, rápido.', ko: '샐러드 두 개, 빨리요.', ok: false, why: '샐러드에는 참치가 들어간다고 했어요. 채식주의자에게 맞지 않아요.'},
      {es: 'Onde é a casa de banho?', ko: '화장실 어디예요?', ok: false, why: '주문 흐름과 관계없는 질문입니다.'}
    ]},
    {who: 'npc', es: 'Não, a sopa é só de legumes. Mas a salada leva atum.', ko: '아니요, 수프는 채소로만 만들어요. 하지만 샐러드엔 참치가 들어가요.'},
    {who: 'me', opts: [
      {es: 'Então, a salada com atum para ela.', ko: '그럼 그녀에겐 참치 샐러드로요.', ok: false, why: '채식주의자에게 참치가 든 샐러드는 맞지 않아요.'},
      {es: 'Perfeito, uma sopa para ela. E eu sou alérgico a frutos secos.', ko: '좋아요, 그녀에겐 수프 하나요. 그리고 저는 견과류 알레르기가 있어요.', ok: true}
    ]},
    {who: 'npc', es: 'Entendido. O polvo à lagareiro não leva frutos secos. E de sobremesa, toucinho do céu?', ko: '알겠습니다. 문어 요리에는 견과류가 없어요. 디저트로 토시뉴 두 세우는 어떠세요?'},
    {who: 'me', opts: [
      {es: 'Sim, com muitas amêndoas, por favor.', ko: '네, 아몬드 듬뿍이요.', ok: false, why: '아몬드는 견과류! 알레르기가 있다고 했잖아요.'},
      {es: 'O toucinho do céu leva amêndoa, não leva? Então não, obrigado. É muito grave para mim.', ko: '토시뉴 두 세우엔 아몬드가 들어가죠? 그럼 괜찮아요. 저한테는 아주 위험해요.', ok: true}
    ]},
    {who: 'npc', es: 'Tem razão, leva amêndoa. Não se preocupe, eu aviso a cozinha.', ko: '맞아요, 아몬드가 들어가요. 걱정 마세요, 주방에 꼭 전달할게요.'}
  ]}
});

/* ===== 33. Decifrar a ementa ===== */
window.VAMOS.chapters.push({
  id: 'decoder', part: 'food', no: 33, emoji: '📜',
  ko: '메뉴판 해독', es: 'Decifrar a ementa', en: 'Menu Decoder',
  scene: '그림 하나 없는 포르투갈어 메뉴판(ementa)을 받았습니다. 요리 이름과 조리법 단어를 해독해서 포르투갈 대표 요리를 골라 보는 미션입니다.',
  goals: ['포르투갈 대표 요리 이름과 특징을 알 수 있다', 'grelhado, frito, assado 등 조리법 단어를 해독할 수 있다', '메뉴판 구조(entradas·peixe·carne·sobremesas)와 dose/meia dose를 이해할 수 있다'],
  phrases: [
    {es: 'bacalhau à Brás', ko: '바칼라우 아 브라스: 잘게 찢은 소금 대구를 가늘게 썬 감자튀김·양파와 함께 볶아 달걀로 부드럽게 익히고 올리브·파슬리를 얹은 리스본 요리', pr: '바깔랴우 아 브라시', mk: 'look'},
    {es: 'caldo verde', ko: '칼두 베르드: 감자 수프에 가늘게 채 썬 케일을 넣고 초리수 한 조각을 올린 포르투갈의 국민 수프', pr: '깔두 베르드', mk: 'short'},
    {es: 'francesinha', ko: '프랑세지냐: 빵 사이에 햄·소시지·스테이크를 넣고 치즈로 덮은 뒤 매콤한 맥주 토마토소스를 부은 포르투 명물 샌드위치', pr: '프랑스지냐'},
    {es: 'sardinhas assadas', ko: '사르디냐스 아사다스: 굵은 소금을 뿌려 숯불에 통째로 구운 정어리, 6월 성인 축제의 대표 음식', pr: '사르디냐시 아사다시'},
    {es: 'pastel de nata', ko: '파스텔 드 나타: 바삭한 페이스트리에 커스터드 크림을 채워 구운 에그타르트, 계피·슈거파우더를 뿌려 먹어요', pr: '빠시뗄 드 나따'},
    {es: 'arroz de marisco', ko: '아호스 드 마리스쿠: 새우·조개·게 등 해산물을 토마토 국물에 넣고 촉촉하게 끓인 해산물 밥', pr: '아호시 드 마리시꾸'},
    {es: 'bifana', ko: '비파나: 마늘·와인에 재운 얇은 돼지고기를 빵에 끼운 샌드위치, 머스터드를 곁들여 먹어요', pr: '비파나'},
    {es: 'polvo à lagareiro', ko: '폴부 아 라가레이루: 삶은 문어를 오븐에 구워 마늘 듬뿍 넣은 올리브유를 끼얹고 껍질째 구운 작은 감자를 곁들인 요리', pr: '뽈부 아 라가레이루'},
    {es: 'cataplana de marisco', ko: '카타플라나: 조개 모양 구리 냄비(cataplana)에 해산물·토마토·피망을 넣고 쪄 낸 알가르브 요리', pr: '까따쁠라나 드 마리시꾸'},
    {es: 'prego no pão', ko: '프레구: 마늘 향을 입힌 얇은 소고기 스테이크를 빵에 끼운 샌드위치', pr: '쁘레구 누 빠웅'},
    {es: 'O que é isto, exatamente?', ko: '이건 정확히 뭐예요?', pr: '우 끄 에 이시뚜, 이자따멘뜨', mk: 'qa', ans: {es: 'É uma sopa de couve com chouriço.', ko: '초리수를 올린 케일 수프예요.'}},
    {es: 'É a especialidade da casa.', ko: '저희 집 대표 요리예요.', pr: '에 아 이시쁘시알리다드 다 까자', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '메뉴 이름은 [재료] + [조리법] 공식으로 해독하세요. peixe grelhado(생선 그릴구이), lulas fritas(오징어 튀김), frango assado(통닭구이). "à ~"는 "~식으로"라는 뜻이에요: à Brás(브라스식), à lagareiro(올리브유 듬뿍), à portuguesa(포르투갈식).'},
    {mk: 'lang', ko: '메뉴판 구조: entradas(전채) → sopas(수프) → peixe(생선 요리) / carne(고기 요리) → sobremesas(디저트). 포르투갈 식당의 1인분(dose)은 양이 많아서, 반 인분 meia dose를 주문할 수 있는 곳이 많아요: "Uma meia dose de…, por favor."'},
    {mk: 'culture', ko: '같은 단어라도 브라질과 달라요. 브라질의 pastel은 속을 넣어 튀긴 납작한 간식이지만, 포르투갈의 pastel은 페이스트리 과자예요. 브라질 국민 요리 feijoada는 검은콩으로 만들고, 포르투갈의 feijoada는 주로 흰콩이나 붉은콩을 써요.'}
  ],
  vocab: [
    {es: 'grelhado', ko: '그릴에 구운'}, {es: 'frito', ko: '튀긴'}, {es: 'assado', ko: '(오븐·숯불에) 구운'},
    {es: 'no forno', ko: '오븐에 구운'}, {es: 'estufado', ko: '뭉근히 졸인, 찜'}, {es: 'cozido', ko: '삶은'},
    {es: 'recheado', ko: '속을 채운'}, {es: 'cru', ko: '날것의'}, {es: 'panado', ko: '빵가루를 입혀 튀긴'},
    {es: 'o porco', ko: '돼지고기'}, {es: 'o borrego', ko: '양고기 (어린 양)'}, {es: 'o bacalhau', ko: '소금에 절인 대구'}
  ],
  quiz: [
    {q: '"peixe grelhado"는 어떤 요리일까요?', opts: ['생선 수프', '생선 그릴구이', '생선 튀김', '생선 회'], a: 1, ex: 'grelhado = 그릴에 구운.'},
    {q: '치즈와 맥주 소스를 듬뿍 부은 포르투 명물 샌드위치는?', opts: ['bifana', 'caldo verde', 'francesinha', 'prego no pão'], a: 2, ex: '프랑세지냐는 포르투를 대표하는 든든한 샌드위치예요.'},
    {q: '"polvo à lagareiro"의 주재료와 특징은?', opts: ['정어리 / 숯불구이', '감자 / 튀김', '돼지고기 / 빵', '문어 / 마늘 올리브유'], a: 3, ex: 'polvo = 문어, à lagareiro = 올리브유를 듬뿍 끼얹은.'},
    {q: '메뉴판의 "meia dose"는?', opts: ['반 인분', '두 배 분량', '디저트', '음료 세트'], a: 0, ex: 'dose = 1인분, meia = 절반.'},
    {q: '"pastel de nata"를 주문하면 나오는 것은?', opts: ['감자 오믈렛', '에그타르트', '해산물 볶음밥', '소금 대구 크로켓'], a: 1, ex: '포르투갈을 대표하는 에그타르트예요. 소금 대구 크로켓은 pastéis de bacalhau.'}
  ],
  poll: {q: '메뉴판에서 가장 먹어 보고 싶은 요리는?', opts: ['🍳 bacalhau à Brás', '🐙 polvo à lagareiro', '🥪 francesinha', '🦐 arroz de marisco', '🐟 sardinhas assadas', '🥧 pastel de nata']},
  write: {prompt: '[재료] + [조리법] 공식으로 나만의 메뉴 이름을 만들고 뜻을 적어 보세요.', pattern: '___ grelhado / ___ assado / ___ frito', hint: 'frango / porco / lulas / legumes / salmão + grelhado / assado / frito (여성·복수 명사면 -a, -os, -as로 맞춰요)', example: 'Salmão grelhado com legumes assados.'},
  dialog: {title: '낯선 메뉴판 해독하기', lines: [
    {who: 'npc', es: 'Aqui tem a ementa. Hoje a especialidade da casa é o cozido à portuguesa.', ko: '메뉴판 여기 있습니다. 오늘 대표 요리는 코지두 아 포르투게자예요.'},
    {who: 'me', opts: [
      {es: 'O que é o cozido à portuguesa, exatamente?', ko: '코지두 아 포르투게자가 정확히 뭐예요?', ok: true},
      {es: 'A conta, se faz favor.', ko: '계산서 주세요.', ok: false, why: '이제 막 메뉴판을 받았어요!'},
      {es: 'Sou alérgico à água.', ko: '물 알레르기가 있어요.', ok: false, why: '맞지 않는 말이에요. 모르는 요리는 무엇인지 물어보세요.'}
    ]},
    {who: 'npc', es: 'São várias carnes, enchidos e legumes cozidos juntos. É um prato forte!', ko: '여러 가지 고기·소시지·채소를 함께 삶은 요리예요. 아주 든든하죠!'},
    {who: 'me', opts: [
      {es: 'É frito?', ko: '튀긴 거예요?', ok: false, why: 'cozido는 "삶은"이라는 뜻이라고 이미 설명했어요.'},
      {es: 'Parece bom. E o que são "pastéis de bacalhau"?', ko: '좋네요. "파스테이스 드 바칼라우"는 뭐예요?', ok: true}
    ]},
    {who: 'npc', es: 'São bolinhos de bacalhau com batata, fritos. Muito típicos.', ko: '대구와 감자로 만든 작은 튀김 크로켓이에요. 아주 대표적이죠.'},
    {who: 'me', opts: [
      {es: 'Então, a sobremesa primeiro e a entrada no fim.', ko: '그럼 디저트 먼저, 전채는 마지막에요.', ok: false, why: '메뉴 순서는 entrada → prato principal → sobremesa예요.'},
      {es: 'Não gosto de comer.', ko: '먹는 거 안 좋아해요.', ok: false, why: '식당에서 주문하는 상황이에요.'},
      {es: 'Então, pastéis de bacalhau de entrada e uma meia dose de cozido.', ko: '그럼 전채로 바칼라우 크로켓, 메인으로 코지두 반 인분 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Muito bem. E de sobremesa? Temos pastel de nata e arroz doce.', ko: '좋습니다. 디저트는요? 파스텔 드 나타와 쌀 푸딩이 있어요.'},
    {who: 'me', opts: [
      {es: 'Sardinhas assadas de sobremesa.', ko: '디저트로 정어리 구이요.', ok: false, why: '정어리 구이는 디저트가 아니라 메인 요리예요.'},
      {es: 'Pastel de nata, claro!', ko: '파스텔 드 나타, 당연하죠!', ok: true}
    ]},
    {who: 'npc', es: 'Excelente escolha! Bom apetite!', ko: '탁월한 선택이에요! 맛있게 드세요!'}
  ]}
});
