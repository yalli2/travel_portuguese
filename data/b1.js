window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 8. Transportes ───────── */
window.VAMOS.chapters.push({
  id: 'transport', part: 'practical', no: 8, emoji: '🚆',
  ko: '교통', es: 'Transportes', en: 'Transport',
  widget: 'timetable',
  scene: '리스본 호시우역(Rossio)에 도착했습니다. 오늘 오후 신트라행 기차표를 사고, 승강장과 출발 시간을 확인해 무사히 탑승하는 것이 미션입니다.',
  goals: ['목적지·시간을 말하며 표 구입하기', '승강장·출발 시간·지연 여부 묻기', '버스·택시에서 필요한 표현 쓰기'],
  phrases: [
    {es: 'Um bilhete para Sintra, por favor.', ko: '신트라행 표 한 장 주세요.', pr: '웅 빌례뜨 빠라 신뜨라, 뿌르 파보르', mk: 'short'},
    {es: 'A que horas parte o próximo comboio?', ko: '다음 기차는 몇 시에 출발해요?', pr: '아 끼 오라쉬 빠르뜨 우 쁘로시무 꽁보이우', mk: 'qa', ans: {es: 'Parte às três e meia.', ko: '3시 반에 출발해요.'}},
    {es: 'De que linha parte?', ko: '몇 번 승강장에서 출발해요?', pr: '드 끼 리냐 빠르뜨', mk: 'qa', ans: {es: 'Da linha quatro.', ko: '4번 승강장이요.'}},
    {es: 'Ida e volta, por favor.', ko: '왕복으로 주세요.', pr: '이다 이 볼따, 뿌르 파보르'},
    {es: 'Quanto tempo demora a viagem?', ko: '가는 데 얼마나 걸려요?', pr: '꽌뚜 뗑푸 드모라 아 비아장'},
    {es: 'Este autocarro vai para o centro?', ko: '이 버스 시내 가요?', pr: '에쉬뜨 아우뚜까후 바이 빠라 우 센뜨루'},
    {es: 'Pode avisar-me quando chegarmos?', ko: '도착하면 알려 주시겠어요?', pr: '뽀드 아비자르므 꽌두 셰가르무쉬'},
    {es: 'Para esta morada, por favor.', ko: '이 주소로 가 주세요. (택시)', pr: '빠라 에쉬따 무라다, 뿌르 파보르', mk: 'short'},
    {es: 'Pare aqui, por favor.', ko: '여기 세워 주세요.', pr: '빠르 아끼, 뿌르 파보르'},
    {es: 'Chegadas / Partidas', ko: '도착 / 출발 (전광판)', pr: '셰가다쉬 / 빠르띠다쉬', mk: 'look'},
    {es: 'O comboio está atrasado.', ko: '기차가 지연되고 있습니다.', pr: '우 꽁보이우 이쉬따 아뜨라자두', mk: 'listen'},
    {es: 'Valide o seu título de transporte.', ko: '교통카드(승차권)를 단말기에 찍으세요.', pr: '발리드 우 세우 띠뚤루 드 뜨란쉬뽀르뜨', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '기차는 포르투갈에서 comboio, 브라질에서 trem이에요. 버스도 포르투갈은 autocarro, 브라질은 ônibus라서 단어가 완전히 달라요. "편도"는 ida, "왕복"은 ida e volta — 이 두 표현이면 매표소 대화의 절반이 끝납니다.'},
    {mk: 'culture', ko: '리스본 지하철·근교 기차·버스는 충전식 교통카드(navegante 등)를 많이 써요. 탑승할 때 단말기에 카드를 꼭 찍어야(validar) 하고, 안 찍으면 검표 때 벌금을 낼 수 있어요.'},
    {mk: 'culture', ko: '리스본~포르투 구간은 고속열차 Alfa Pendular와 Intercidades가 다녀요. 지정석이라 표에 적힌 carruagem(객차)과 lugar(좌석) 번호를 확인하고 타세요.'}
  ],
  vocab: [
    {es: 'o bilhete', ko: '표'}, {es: 'a linha', ko: '승강장·노선'}, {es: 'a bilheteira', ko: '매표소'},
    {es: 'o horário', ko: '시간표'}, {es: 'a estação', ko: '역'}, {es: 'a paragem', ko: '정류장(포르투갈)'},
    {es: 'o lugar', ko: '좌석'}, {es: 'a mala', ko: '여행 가방'}, {es: 'o atraso', ko: '지연'},
    {es: 'o aeroporto', ko: '공항'}, {es: 'a carruagem', ko: '(기차) 객차'}
  ],
  quiz: [
    {q: '"왕복표"를 포르투갈어로?', opts: ['bilhete de ida', 'bilhete de ida e volta', 'bilhete de partida', 'bilhete de chegada'], a: 1, ex: 'ida(가는 것) + volta(돌아오는 것) = 왕복'},
    {q: '전광판의 "Partidas"는?', opts: ['도착', '환승', '출발', '취소'], a: 2, ex: 'partir(출발하다)에서 온 말이에요. 도착은 Chegadas.'},
    {q: '"De que linha parte?"에 알맞은 대답은?', opts: ['Às cinco.', 'Vinte euros.', 'Duas horas.', 'Da linha sete.'], a: 3, ex: '기차역에서 linha = 승강장. 번호로 답해요.'},
    {q: '택시에서 "여기 세워 주세요"는?', opts: ['Pare aqui, por favor.', 'Siga em frente, por favor.', 'Mais depressa, por favor.', 'Abra a porta.'], a: 0, ex: 'parar(멈추다)의 존칭 명령형 pare를 써요.'},
    {q: '포르투갈에서 "버스"는?', opts: ['o ônibus', 'o autocarro', 'o comboio', 'o elétrico'], a: 1, ex: '브라질 ônibus, 포르투갈 autocarro. comboio는 기차, elétrico는 트램이에요.'}
  ],
  poll: {q: '포르투갈 여행에서 도시 간 이동, 어떤 수단을 가장 선호하세요?', opts: ['🚄 고속열차 (Alfa Pendular)', '🚌 장거리 버스', '✈️ 국내선 비행기', '🚗 렌터카', '🚋 트램·도보']},
  write: {prompt: '가고 싶은 도시와 원하는 조건을 넣어 표를 사는 문장을 만들어 보세요.', pattern: 'Um bilhete de ___ para ___, por favor.', hint: 'ida / ida e volta + 도시 이름 (Coimbra, Braga, Faro…)', example: 'Um bilhete de ida e volta para Coimbra, por favor.'},
  dialog: { title: '호시우역 매표소에서 신트라행 표 사기', lines: [
    {who: 'npc', es: 'Boa tarde. Para onde vai?', ko: '안녕하세요. 어디 가세요?'},
    {who: 'me', opts: [
      {es: 'Estou bem, obrigado.', ko: '잘 지내요, 고마워요.', ok: false, why: '안부가 아니라 목적지를 물었어요.'},
      {es: 'Para Sintra. Um bilhete, por favor.', ko: '신트라요. 표 한 장 주세요.', ok: true},
      {es: 'São duas horas.', ko: '두 시예요.', ok: false, why: '시간이 아니라 행선지를 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Só ida ou ida e volta?', ko: '편도요, 왕복이요?'},
    {who: 'me', opts: [
      {es: 'Ida e volta, por favor. Volto esta noite.', ko: '왕복이요. 오늘 밤에 돌아와요.', ok: true},
      {es: 'Na linha, por favor.', ko: '승강장에서요.', ok: false, why: '편도/왕복 중 하나를 골라야 해요.'}
    ]},
    {who: 'npc', es: 'Muito bem. São quatro euros e oitenta. O comboio parte às três e dez.', ko: '좋아요. 4유로 80센트입니다. 기차는 3시 10분에 출발해요.'},
    {who: 'me', opts: [
      {es: 'Quantos anos tem?', ko: '몇 살이세요?', ok: false, why: '상황과 무관한 질문이에요.'},
      {es: 'Não gosto de comboios.', ko: '저는 기차가 싫어요.', ok: false, why: '표를 사는 중이니 승강장을 확인해야죠.'},
      {es: 'Está bem. De que linha parte?', ko: '알겠어요. 몇 번 승강장에서 출발해요?', ok: true}
    ]},
    {who: 'npc', es: 'Da linha cinco. Veja o painel das partidas, por via das dúvidas.', ko: '5번 승강장이요. 혹시 모르니 출발 전광판도 확인하세요.'},
    {who: 'me', opts: [
      {es: 'Muito obrigado. Até logo!', ko: '정말 감사합니다. 안녕히 계세요!', ok: true},
      {es: 'Desculpe, não tenho fome.', ko: '미안해요, 배 안 고파요.', ok: false, why: '감사 인사로 마무리하면 돼요.'}
    ]}
  ]}
});

/* ───────── 9. Na fronteira ───────── */
window.VAMOS.chapters.push({
  id: 'border', part: 'practical', no: 9, emoji: '🛂',
  ko: '입국 심사', es: 'Na fronteira', en: 'Border Crossing',
  scene: '리스본 험베르투 델가두 공항에 막 착륙했습니다. 입국 심사관의 질문에 차분히 답하고, 세관(Alfândega)까지 통과하는 것이 미션입니다.',
  goals: ['방문 목적·체류 기간 말하기', '숙소·동행 여부에 답하기', '세관에서 신고할 물건 유무 말하기'],
  phrases: [
    {es: 'O seu passaporte, por favor.', ko: '여권 주세요.', pr: '우 세우 빠사뽀르뜨, 뿌르 파보르', mk: 'listen'},
    {es: 'Qual é o motivo da sua viagem?', ko: '여행 목적이 무엇입니까?', pr: '꽐 에 우 무띠부 다 수아 비아장', mk: 'qa', ans: {es: 'Venho fazer turismo.', ko: '관광하러 왔습니다.'}},
    {es: 'Quanto tempo vai ficar?', ko: '얼마나 머무를 예정입니까?', pr: '꽌뚜 뗑푸 바이 피까르', mk: 'qa', ans: {es: 'Duas semanas.', ko: '2주요.'}},
    {es: 'Estou de férias.', ko: '휴가 중이에요.', pr: '이쉬또 드 페리아쉬', mk: 'short'},
    {es: 'Estou aqui em viagem de negócios.', ko: '출장으로 왔어요.', pr: '이쉬또 아끼 앵 비아장 드 느고시우쉬'},
    {es: 'Vou ficar no Hotel Sol.', ko: '솔 호텔에 묵어요.', pr: '보 피까르 누 오뗄 솔'},
    {es: 'Viajo sozinho. / Viajo sozinha.', ko: '혼자 여행해요. (남/여)', pr: '비아주 소지뉴 / 비아주 소지냐'},
    {es: 'Viajo com a minha família.', ko: '가족과 함께 여행해요.', pr: '비아주 꽁 아 미냐 파밀리아'},
    {es: 'Não tenho nada a declarar.', ko: '신고할 물건이 없습니다.', pr: '나웅 떼뉴 나다 아 드끌라라르', mk: 'short'},
    {es: 'É para uso pessoal.', ko: '개인 용도예요.', pr: '에 빠라 우주 쁘수알'},
    {es: 'Alfândega', ko: '세관', pr: '알판드가', mk: 'look'},
    {es: 'Controlo de passaportes', ko: '출입국 심사', pr: '꽁뜨롤루 드 빠사뽀르뜨쉬', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '심사관은 존칭으로 "o seu / a sua"(당신의)를 써요: o seu passaporte, a sua viagem. 들을 때 seu/sua가 나오면 나에 대한 질문이에요. 포르투갈에서는 소유사 앞에 관사를 붙여 a minha família라고 하고, 브라질에서는 관사 없이 minha família라고 많이 말해요.'},
    {mk: 'culture', ko: '한국 여권 소지자는 솅겐 지역에 180일 중 최대 90일까지 무비자로 머물 수 있어요. 2026년 4월 10일부터 유럽 출입국시스템(EES)이 전면 시행되어 처음 입국할 때 지문·얼굴 사진을 등록해야 하니(만 12세 미만은 지문 면제), 귀국 항공권과 숙소 예약 확인서를 휴대폰에 바로 열 수 있게 준비해 두세요.'}
  ],
  vocab: [
    {es: 'o passaporte', ko: '여권'}, {es: 'o visto', ko: '비자'}, {es: 'a alfândega', ko: '세관'},
    {es: 'a bagagem', ko: '수하물'}, {es: 'o formulário', ko: '서식, 신고서'}, {es: 'a fronteira', ko: '국경'},
    {es: 'o motivo', ko: '목적, 이유'}, {es: 'a estadia', ko: '체류'}, {es: 'o voo', ko: '항공편'},
    {es: 'o carimbo', ko: '(여권) 도장'}
  ],
  quiz: [
    {q: '"Qual é o motivo da sua viagem?"에 맞는 대답은?', opts: ['No hotel.', 'Dez dias.', 'Venho fazer turismo.', 'Com a minha mulher.'], a: 2, ex: 'motivo = 목적. 관광/출장 등으로 답해요.'},
    {q: '"신고할 물건이 없습니다"는?', opts: ['Não tenho nada a declarar.', 'Não tenho passaporte.', 'Não falo português.', 'Não tenho mala.'], a: 0, ex: 'declarar = 신고하다'},
    {q: '여자 혼자 여행할 때 맞는 표현은?', opts: ['Viajo sozinho.', 'Viajo sozinha.', 'Viajo sozinhos.', 'Viajo sozinhas.'], a: 1, ex: '형용사 sozinho는 말하는 사람의 성에 맞춰 sozinha가 돼요.'},
    {q: '"Alfândega" 표지판은 무엇을 뜻할까요?', opts: ['환전소', '출구', '수하물 찾는 곳', '세관'], a: 3, ex: 'alfândega = 세관 (아랍어에서 온 단어예요)'},
    {q: '"Quanto tempo vai ficar?"에서 묻는 것은?', opts: ['체류 기간', '숙소', '여행 비용', '직업'], a: 0, ex: 'quanto tempo = 얼마 동안, ficar = 머무르다'}
  ],
  poll: {q: '입국 심사대 앞, 가장 긴장되는 순간은?', opts: ['😰 질문을 못 알아들을 때', '📄 서류를 찾을 때', '🧳 세관 검사', '⏳ 긴 줄', '😎 전혀 긴장 안 돼요']},
  write: {prompt: '자신의 실제(또는 꿈의) 여행에 맞게 방문 목적과 기간을 한 문장으로 말해 보세요.', pattern: 'Viajo por ___ e vou ficar ___.', hint: 'turismo / negócios / estudos + 기간(uma semana, dez dias…)', example: 'Viajo por turismo e vou ficar dez dias.'},
  dialog: { title: '리스본 공항 입국 심사', lines: [
    {who: 'npc', es: 'Bom dia. O seu passaporte, por favor.', ko: '안녕하세요. 여권 주세요.'},
    {who: 'me', opts: [
      {es: 'Não, obrigado.', ko: '아니요, 괜찮아요.', ok: false, why: '여권은 거절할 수 없어요!'},
      {es: 'Bom dia. Aqui tem.', ko: '안녕하세요. 여기 있습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Qual é o motivo da sua viagem?', ko: '방문 목적이 무엇입니까?'},
    {who: 'me', opts: [
      {es: 'Chamo-me Minsu.', ko: '제 이름은 민수예요.', ok: false, why: '이름이 아니라 목적을 물었어요.'},
      {es: 'De avião.', ko: '비행기로요.', ok: false, why: '교통수단이 아니라 방문 목적을 답해야 해요.'},
      {es: 'Venho fazer turismo.', ko: '관광하러 왔습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Quanto tempo vai ficar em Portugal?', ko: '포르투갈에 얼마나 머무르실 건가요?'},
    {who: 'me', opts: [
      {es: 'Duas semanas. Volto para Seul no dia vinte.', ko: '2주요. 20일에 서울로 돌아가요.', ok: true},
      {es: 'Tenho trinta anos.', ko: '서른 살이에요.', ok: false, why: '나이가 아니라 체류 기간을 물었어요.'}
    ]},
    {who: 'npc', es: 'E onde vai ficar?', ko: '어디에 묵으세요?'},
    {who: 'me', opts: [
      {es: 'Gosto muito.', ko: '아주 좋아요.', ok: false, why: '숙소 이름이나 주소를 말해야 해요.'},
      {es: 'No Hotel Avenida, no centro de Lisboa.', ko: '리스본 시내에 있는 아베니다 호텔이요.', ok: true}
    ]},
    {who: 'npc', es: 'Muito bem. Bem-vindo a Portugal.', ko: '좋습니다. 포르투갈에 오신 것을 환영합니다.'}
  ]}
});

/* ───────── 10. Direções ───────── */
window.VAMOS.chapters.push({
  id: 'directions', part: 'practical', no: 10, emoji: '🧭',
  ko: '길 찾기', es: 'Direções', en: 'Directions',
  widget: 'map',
  scene: '리스본 알파마의 미로 같은 골목에서 휴대폰 배터리가 꺼졌어요! 현지인에게 길을 묻고, 들은 설명대로 리스본 대성당(Sé)까지 찾아가는 것이 미션입니다.',
  goals: ['장소 위치 묻기 (Onde fica…?)', '방향 지시(직진·좌회전·우회전) 알아듣기', '거리·소요 시간 묻기'],
  phrases: [
    {es: 'Desculpe, onde fica a Sé?', ko: '실례합니다, 대성당이 어디 있어요?', pr: '드쉬꿀프, 온드 피까 아 세', mk: 'qa', ans: {es: 'Fica muito perto, a duas ruas daqui.', ko: '아주 가까워요, 여기서 두 블록이에요.'}},
    {es: 'Como chego à estação?', ko: '역에 어떻게 가요?', pr: '꼬무 셰구 아 이쉬따사웅'},
    {es: 'É longe?', ko: '멀어요?', pr: '에 롱즈', mk: 'short'},
    {es: 'Dá para ir a pé?', ko: '걸어서 갈 수 있어요?', pr: '다 빠라 이르 아 뻬'},
    {es: 'Pode mostrar-me no mapa?', ko: '지도에서 보여 주실 수 있어요?', pr: '뽀드 무쉬뜨라르므 누 마빠', mk: 'short'},
    {es: 'Siga sempre em frente.', ko: '쭉 직진하세요.', pr: '시가 셈쁘르 앵 프렌뜨', mk: 'listen'},
    {es: 'Vire à esquerda.', ko: '왼쪽으로 도세요.', pr: '비르 아 이쉬께르다', mk: 'listen'},
    {es: 'Vire à direita.', ko: '오른쪽으로 도세요.', pr: '비르 아 디레이따', mk: 'listen'},
    {es: 'Fica na esquina.', ko: '모퉁이에 있어요.', pr: '피까 나 이쉬끼나'},
    {es: 'Fica em frente ao banco.', ko: '은행 맞은편에 있어요.', pr: '피까 앵 프렌뜨 아우 방꾸'},
    {es: 'Fica a dez minutos a pé.', ko: '걸어서 10분 거리예요.', pr: '피까 아 데쉬 미누뚜즈 아 뻬'},
    {es: 'Rua / Praça / Avenida / Largo', ko: '거리 / 광장 / 대로 / 작은 광장 (표지판)', pr: '후아 / 쁘라사 / 아브니다 / 라르구', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '위치를 물을 때 포르투갈 사람은 estar보다 ficar를 즐겨 써요: Onde fica o museu?(박물관이 어디 있어요?). 또 em frente는 "직진"(Siga em frente)과 "맞은편"(em frente ao banco) 두 뜻이 있으니 뒤에 a/ao가 붙는지 들어 보세요.'},
    {mk: 'culture', ko: '리스본은 "일곱 언덕의 도시"라 지도에서 가까워 보여도 오르막과 계단이 많아요. "Dá para ir a pé?"(걸어서 갈 만해요?)를 꼭 물어보고, 가파른 길은 28번 트램이나 언덕 엘리베이터(elevador)를 활용하세요. 반짝이는 돌길(calçada)은 비 오면 미끄러워요!'}
  ],
  vocab: [
    {es: 'a rua', ko: '거리'}, {es: 'a esquina', ko: '모퉁이'}, {es: 'o semáforo', ko: '신호등'},
    {es: 'a praça', ko: '광장'}, {es: 'o cruzamento', ko: '교차로'}, {es: 'o quarteirão', ko: '블록'},
    {es: 'a calçada', ko: '(포르투갈식) 돌길'}, {es: 'o mapa', ko: '지도'}, {es: 'a ponte', ko: '다리'},
    {es: 'o norte', ko: '북쪽'}, {es: 'o sul', ko: '남쪽'}
  ],
  quiz: [
    {q: '"Vire à esquerda."의 뜻은?', opts: ['오른쪽으로 도세요', '직진하세요', '왼쪽으로 도세요', '돌아가세요'], a: 2, ex: 'esquerda = 왼쪽, direita = 오른쪽'},
    {q: '"걸어서 갈 수 있어요?"는?', opts: ['É longe?', 'Dá para ir a pé?', 'Onde fica?', 'Quanto custa?'], a: 1, ex: 'a pé = 걸어서'},
    {q: '"em frente ao banco"의 뜻은?', opts: ['은행 옆에', '은행 뒤에', '은행 안에', '은행 맞은편(앞)에'], a: 3, ex: 'em frente a = …의 맞은편/앞. a + o → ao.'},
    {q: '"Siga sempre em frente."를 들었다면?', opts: ['쭉 직진한다', '멈춘다', '오른쪽으로 돈다', '길을 건넌다'], a: 0, ex: 'sempre em frente = 계속 앞으로'},
    {q: '"박물관이 어디 있어요?"를 포르투갈식으로 가장 자연스럽게 말하면?', opts: ['Onde vai o museu?', 'Onde faz o museu?', 'Onde fica o museu?', 'Onde tem o museu?'], a: 2, ex: 'ficar = (건물·장소가) …에 있다.'}
  ],
  poll: {q: '처음 가는 도시에서 길을 찾을 때 나는?', opts: ['📱 무조건 지도 앱', '🙋 현지인에게 묻기', '🗺️ 종이 지도', '🚶 일단 걷고 본다', '🚕 택시 탄다']},
  write: {prompt: '가고 싶은 장소를 넣어 길을 묻는 문장을 만들어 보세요.', pattern: 'Desculpe, onde fica ___?', hint: 'o museu, a estação, a farmácia, o Castelo de São Jorge… 등', example: 'Desculpe, onde fica o Castelo de São Jorge?'},
  dialog: { title: '알파마 골목에서 대성당 가는 길 묻기', lines: [
    {who: 'me', opts: [
      {es: 'Desculpe, onde fica a Sé?', ko: '실례합니다, 대성당이 어디 있어요?', ok: true},
      {es: 'Adeus! A Sé?', ko: '안녕히 가세요! 대성당?', ok: false, why: '대화를 시작할 때는 Desculpe(실례합니다)가 자연스러워요.'}
    ]},
    {who: 'npc', es: 'A Sé… Fica perto. Siga sempre em frente por esta rua.', ko: '대성당이라… 가까워요. 이 길로 쭉 직진하세요.'},
    {who: 'me', opts: [
      {es: 'Gosto de futebol.', ko: '저는 축구를 좋아해요.', ok: false, why: '길 안내 중이에요. 거리를 묻는 게 자연스러워요.'},
      {es: 'Está bem. É longe?', ko: '네. 멀어요?', ok: true},
      {es: 'Está calor.', ko: '날씨가 덥네요.', ok: false, why: '설명을 더 듣기 위한 질문이 필요해요.'}
    ]},
    {who: 'npc', es: 'Não, fica a cinco minutos a pé. No largo, vire à direita.', ko: '아니요, 걸어서 5분이에요. 작은 광장에서 오른쪽으로 도세요.'},
    {who: 'me', opts: [
      {es: 'No largo, à esquerda? Obrigado.', ko: '광장에서 왼쪽이요? 고마워요.', ok: false, why: 'direita는 오른쪽이에요. 잘못 알아들었네요.'},
      {es: 'No largo, à direita?', ko: '광장에서, 오른쪽이요?', ok: true}
    ]},
    {who: 'npc', es: 'Isso mesmo. A Sé fica em frente ao largo, não tem nada que enganar.', ko: '맞아요. 대성당은 광장 맞은편에 있어요. 헷갈릴 일이 없어요.'},
    {who: 'me', opts: [
      {es: 'Peço desculpa.', ko: '죄송합니다.', ok: false, why: '사과할 상황이 아니라 감사할 상황이에요.'},
      {es: 'Muito obrigado, é muito simpático!', ko: '정말 감사합니다, 친절하시네요!', ok: true}
    ]}
  ]}
});

/* ───────── 11. Alojamento ───────── */
window.VAMOS.chapters.push({
  id: 'accommodation', part: 'practical', no: 11, emoji: '🏨',
  ko: '숙소', es: 'Alojamento', en: 'Accommodation',
  scene: '포르투 히베이라(Ribeira) 강변의 작은 게스트하우스에 밤늦게 도착했습니다. 예약을 확인해 체크인하고, 방에 문제가 생기면 요청하고, 다음 날 체크아웃까지 마치는 것이 미션입니다.',
  goals: ['예약 확인·체크인 하기', '방 조건·편의시설 묻고 요청하기', '불편 사항 말하고 체크아웃하기'],
  phrases: [
    {es: 'Tenho uma reserva em nome de Kim.', ko: '김(Kim) 이름으로 예약했어요.', pr: '떼뉴 우마 흐제르바 앵 노므 드 김', mk: 'short'},
    {es: 'Tem um quarto livre?', ko: '빈방 있어요?', pr: '뗑 웅 꽈르뚜 리브르', mk: 'qa', ans: {es: 'Sim, para quantas noites?', ko: '네, 몇 박 하실 건가요?'}},
    {es: 'Um quarto duplo para duas noites.', ko: '더블룸 2박이요.', pr: '웅 꽈르뚜 두쁠루 빠라 두아쉬 노이뜨쉬'},
    {es: 'Quanto custa por noite?', ko: '1박에 얼마예요?', pr: '꽌뚜 꾸쉬따 뿌르 노이뜨'},
    {es: 'O pequeno-almoço está incluído?', ko: '조식 포함인가요?', pr: '우 쁘께누 알모수 이쉬따 잉끌루이두', mk: 'qa', ans: {es: 'Sim, das sete às dez.', ko: '네, 7시부터 10시까지예요.'}},
    {es: 'Qual é a palavra-passe do wi-fi?', ko: '와이파이 비밀번호가 뭐예요?', pr: '꽐 에 아 빨라브라 빠스 두 와이파이'},
    {es: 'Posso deixar a mala aqui?', ko: '여기에 가방 맡겨도 돼요?', pr: '뽀수 데이샤르 아 말라 아끼'},
    {es: 'O ar condicionado não funciona.', ko: '에어컨이 작동하지 않아요.', pr: '우 아르 꽁디시우나두 나웅 풍시오나'},
    {es: 'Não há água quente.', ko: '뜨거운 물이 안 나와요.', pr: '나웅 아 아구아 껜뜨'},
    {es: 'A que horas tenho de deixar o quarto?', ko: '몇 시까지 방을 비워야 해요?', pr: '아 끼 오라쉬 떼뉴 드 데이샤르 우 꽈르뚜'},
    {es: 'Completo', ko: '만실', pr: '꽁쁠레뚜', mk: 'look'},
    {es: 'Assine aqui, por favor.', ko: '여기에 서명해 주세요.', pr: '아신 아끼, 뿌르 파보르', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '포르투갈에서 "조식"은 pequeno-almoço, 브라질은 café da manhã예요. "비밀번호"도 포르투갈은 palavra-passe, 브라질은 senha. 고장 신고는 não funciona 하나면 대부분 해결돼요: O duche não funciona(샤워기가 안 돼요).'},
    {mk: 'culture', ko: '포르투갈에는 호텔 외에 alojamento local(민박·아파트), 옛 수도원·성을 개조한 역사 호텔 pousada 등이 있어요. 리스본·포르투 등 여러 도시는 1박당 몇 유로의 관광세(taxa turística)를 체크인 때 따로 받으니 놀라지 마세요.'},
    {mk: 'culture', ko: '포르투갈 수도꼭지는 보통 Q(quente, 뜨거운 물)와 F(fria, 찬물)로 표시돼요. 체크인 때 여권을 보여 달라고 하는 건 외국인 숙박 등록 절차예요.'}
  ],
  vocab: [
    {es: 'o quarto', ko: '방'}, {es: 'a reserva', ko: '예약'}, {es: 'a chave', ko: '열쇠'},
    {es: 'a receção', ko: '프런트'}, {es: 'o pequeno-almoço', ko: '아침 식사(포르투갈)'}, {es: 'a toalha', ko: '수건'},
    {es: 'a cama', ko: '침대'}, {es: 'o duche', ko: '샤워(포르투갈)'}, {es: 'o elevador', ko: '엘리베이터'},
    {es: 'a almofada', ko: '베개'}, {es: 'a fatura', ko: '계산서, 영수증'}
  ],
  quiz: [
    {q: '"Tenho uma reserva."의 뜻은?', opts: ['방이 있나요?', '예약했어요.', '취소하고 싶어요.', '열쇠를 잃어버렸어요.'], a: 1, ex: 'reserva = 예약'},
    {q: '"조식 포함인가요?"는?', opts: ['Onde é o pequeno-almoço?', 'Há elevador?', 'O pequeno-almoço está incluído?', 'Tem toalhas?'], a: 2, ex: 'incluído = 포함된'},
    {q: '포르투갈 수도꼭지의 "Q"는 무엇일까요?', opts: ['quente (뜨거운 물)', 'quieto (조용한)', 'quarto (방)', 'queijo (치즈)'], a: 0, ex: 'Q = quente, F = fria'},
    {q: '"O ar condicionado não funciona."는 어떤 상황?', opts: ['와이파이가 안 돼요', '물이 안 나와요', '방이 시끄러워요', '에어컨이 고장 났어요'], a: 3, ex: 'não funciona = 작동하지 않는다'},
    {q: '포르투갈에서 "샤워기"는?', opts: ['o chuveiro', 'o duche', 'a banheira', 'a toalha'], a: 1, ex: '포르투갈 duche, 브라질 chuveiro. banheira는 욕조예요.'}
  ],
  poll: {q: '여행 숙소를 고를 때 가장 중요한 기준은?', opts: ['📍 위치', '💶 가격', '🧼 청결', '🍳 조식', '📶 와이파이', '⭐ 후기 평점']},
  write: {prompt: '숙소 리셉션에 요청하는 문장을 만들어 보세요.', pattern: 'Pode dar-me ___, por favor?', hint: 'outra toalha, outra almofada, a chave, a fatura…', example: 'Pode dar-me outra toalha, por favor?'},
  dialog: { title: '포르투 게스트하우스 체크인', lines: [
    {who: 'npc', es: 'Boa noite. Em que posso ajudar?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Queria um galão, por favor.', ko: '갈라웅(우유 커피) 한 잔 주세요.', ok: false, why: '여기는 카페가 아니라 숙소 리셉션이에요.'},
      {es: 'Boa noite. Tenho uma reserva em nome de Lee.', ko: '안녕하세요. 이(Lee) 이름으로 예약했어요.', ok: true}
    ]},
    {who: 'npc', es: 'Sim, está aqui. Um quarto duplo, três noites. Pode dar-me o seu passaporte?', ko: '네, 여기 있네요. 더블룸 3박이요. 여권 주시겠어요?'},
    {who: 'me', opts: [
      {es: 'Não sei.', ko: '모르겠어요.', ok: false, why: '체크인에는 여권 제시가 필요해요.'},
      {es: 'Duas noites, por favor.', ko: '2박이요.', ok: false, why: '이미 3박으로 예약되어 있고, 여권을 달라고 했어요.'},
      {es: 'Claro, aqui tem. O pequeno-almoço está incluído?', ko: '물론이죠, 여기요. 조식 포함인가요?', ok: true}
    ]},
    {who: 'npc', es: 'Sim, das sete às dez e meia, no rés do chão.', ko: '네, 7시부터 10시 반까지, 1층(지상층)에서요.'},
    {who: 'me', opts: [
      {es: 'Muito bem. E qual é a palavra-passe do wi-fi?', ko: '좋아요. 와이파이 비밀번호는요?', ok: true},
      {es: 'Onde fica a Sé?', ko: '대성당은 어디예요?', ok: false, why: '틀린 말은 아니지만, 체크인 흐름에 맞는 질문이 아니에요.'}
    ]},
    {who: 'npc', es: 'Está no cartão, com a chave. Quarto 305. Descanse bem!', ko: '열쇠와 함께 드린 카드에 있어요. 305호입니다. 편히 쉬세요!'},
    {who: 'me', opts: [
      {es: 'Bom apetite!', ko: '맛있게 드세요!', ok: false, why: '식사 인사예요. 감사 인사가 맞아요.'},
      {es: 'Obrigado, boa noite!', ko: '감사합니다, 안녕히 주무세요!', ok: true}
    ]}
  ]}
});

/* ───────── 12. Às compras ───────── */
window.VAMOS.chapters.push({
  id: 'shopping', part: 'practical', no: 12, emoji: '🛍️',
  ko: '쇼핑', es: 'Às compras', en: 'Shopping',
  widget: 'price',
  scene: '리스본의 벼룩시장 페이라 다 라드라(Feira da Ladra)와 시아두(Chiado)의 옷가게를 돌아봅니다. 가격을 묻고, 옷을 입어 보고, 시장에서는 살짝 흥정까지 해서 아줄레주 기념품을 사는 것이 미션입니다.',
  goals: ['가격 묻고 숫자 알아듣기', '사이즈·색상 말하고 입어 보기', '결제 수단 묻고 흥정하기'],
  phrases: [
    {es: 'Quanto custa isto?', ko: '이거 얼마예요?', pr: '꽌뚜 꾸쉬따 이쉬뚜', mk: 'short'},
    {es: 'Estou só a ver, obrigado.', ko: '그냥 구경하는 중이에요, 고마워요.', pr: '이쉬또 소 아 베르, 오브리가두'},
    {es: 'Posso experimentar?', ko: '입어 봐도 돼요?', pr: '뽀수 이쉬쁘리멘따르', mk: 'qa', ans: {es: 'Sim, os provadores são ao fundo.', ko: '네, 탈의실은 안쪽에 있어요.'}},
    {es: 'Tem noutro tamanho?', ko: '다른 사이즈 있어요?', pr: '뗑 노우뜨루 따마뉴'},
    {es: 'Tem em azul?', ko: '파란색 있어요?', pr: '뗑 앵 아줄'},
    {es: 'Fica-me grande / pequeno.', ko: '저한테 커요 / 작아요.', pr: '피까므 그란드 / 쁘께누'},
    {es: 'Levo este.', ko: '이걸로 살게요.', pr: '레부 에쉬뜨', mk: 'short'},
    {es: 'Aceitam cartão de crédito?', ko: '신용카드 돼요?', pr: '아세이따웅 까르따웅 드 끄레디뚜', mk: 'qa', ans: {es: 'Sim, mas só a partir de dez euros.', ko: '네, 하지만 10유로 이상부터예요.'}},
    {es: 'É um pouco caro. Faz-me um desconto?', ko: '좀 비싸네요. 깎아 주실 수 있어요?', pr: '에 웅 뽀꾸 까루. 파쉬므 웅 드쉬꽁뚜'},
    {es: 'Pode escrever o preço?', ko: '가격을 적어 주실 수 있어요?', pr: '뽀드 이쉬끄르베르 우 쁘레수'},
    {es: 'Saldos', ko: '세일', pr: '살두쉬', mk: 'look'},
    {es: 'Mais alguma coisa?', ko: '더 필요한 거 있으세요?', pr: '마이즈 알구마 꼬이자', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"Fica-me bem."은 "나한테 잘 맞아요/어울려요"라는 뜻이고, 주어는 옷이에요: A camisa fica-me grande(셔츠가 나한테 커요). 포르투갈에서는 대명사를 동사 뒤에 하이픈으로 붙이고(fica-me), 브라질에서는 앞에 두는 편이에요(me fica).'},
    {mk: 'culture', ko: '정찰제 매장에서는 흥정하지 않지만, 벼룩시장(feira)에서는 여러 개를 사면서 가볍게 할인을 묻는 건 자연스러워요. 웃으면서 "E se levar dois?"(두 개 사면요?)라고 해 보세요. 시장 노점은 현금만 받는 곳이 많아요.'},
    {mk: 'culture', ko: '포르투갈은 겨울(1~2월)과 여름(7~8월)에 큰 세일(saldos)이 있어요. EU 밖에 사는 여행자는 일정 금액 이상 사면 부가세 환급(tax free)을 받을 수 있으니 결제할 때 서류를 요청하세요.'}
  ],
  vocab: [
    {es: 'a loja', ko: '가게'}, {es: 'o preço', ko: '가격'}, {es: 'o tamanho', ko: '(옷) 사이즈'},
    {es: 'o provador', ko: '탈의실'}, {es: 'o talão', ko: '영수증'}, {es: 'o cartão', ko: '카드'},
    {es: 'o dinheiro', ko: '돈·현금'}, {es: 'o desconto', ko: '할인'}, {es: 'a prenda', ko: '선물(포르투갈)'},
    {es: 'o saco', ko: '봉투'}, {es: 'a feira', ko: '장터·벼룩시장'}
  ],
  quiz: [
    {q: '"이걸로 살게요."는?', opts: ['Estou só a ver.', 'Levo este.', 'É muito caro.', 'Mais alguma coisa?'], a: 1, ex: 'levar = 가져가다 → 사다'},
    {q: '"Fica-me pequeno."의 뜻은?', opts: ['저한테 작아요', '저한테 커요', '잘 어울려요', '마음에 들어요'], a: 0, ex: 'pequeno = 작은'},
    {q: '가게 창문에 "Saldos"가 붙어 있다면?', opts: ['임시 휴업', '신상품', '현금만 가능', '세일 중'], a: 3, ex: 'saldos = 할인 판매'},
    {q: '"신용카드 돼요?"로 알맞은 것은?', opts: ['Tem noutro tamanho?', 'Posso experimentar?', 'Aceitam cartão de crédito?', 'Onde é a caixa?'], a: 2, ex: 'aceitar = 받다, 허용하다'},
    {q: '"em dinheiro"로 계산한다는 것은?', opts: ['카드로', '현금으로', '할부로', '영수증과 함께'], a: 1, ex: 'pagar em dinheiro = 현금으로 내다'}
  ],
  poll: {q: '포르투갈에서 꼭 사 오고 싶은 기념품은?', opts: ['🍷 포트와인', '🐟 정어리 통조림', '🟦 아줄레주 타일', '🐓 바르셀루스 수탉', '🫒 올리브오일·코르크 제품', '⚽ 축구 유니폼']},
  write: {prompt: '가게에서 원하는 색이나 사이즈를 묻는 문장을 만들어 보세요.', pattern: 'Tem em ___?', hint: '색(preto, vermelho, verde…) 또는 사이즈(o tamanho M, o 40…)', example: 'Tem em preto, no tamanho M?'},
  dialog: { title: '벼룩시장에서 아줄레주 타일 사기', lines: [
    {who: 'npc', es: 'Olá! Posso ajudar?', ko: '안녕하세요! 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Olá. Onde é a casa de banho?', ko: '안녕하세요. 화장실 어디예요?', ok: false, why: '쇼핑 중이니 가격을 먼저 물어보세요.'},
      {es: 'Olá. Quanto custa este azulejo?', ko: '안녕하세요. 이 타일 얼마예요?', ok: true}
    ]},
    {who: 'npc', es: 'Esse custa quinze euros. É pintado à mão.', ko: '그건 15유로예요. 손으로 그린 거예요.'},
    {who: 'me', opts: [
      {es: 'Fica-me grande.', ko: '저한테 커요.', ok: false, why: '타일은 입는 게 아니에요. 가격 흥정이 자연스러워요.'},
      {es: 'Quinze, obrigado. Adeus.', ko: '15요, 감사해요. 안녕히.', ok: false, why: '사지도 않고 대화를 끝내 버렸어요.'},
      {es: 'É muito bonito, mas um pouco caro. Faz-me um desconto?', ko: '아주 예쁜데 좀 비싸요. 깎아 주실 수 있어요?', ok: true}
    ]},
    {who: 'npc', es: 'Hum… Se levar dois, faço os dois por vinte e cinco.', ko: '음… 두 개 사면 둘 다 25유로에 드릴게요.'},
    {who: 'me', opts: [
      {es: 'Está bem, levo dois. Aceitam cartão?', ko: '좋아요, 두 개 살게요. 카드 돼요?', ok: true},
      {es: 'Não falo inglês.', ko: '영어 못해요.', ok: false, why: '상인은 포르투갈어로 말하고 있어요.'}
    ]},
    {who: 'npc', es: 'Aqui só dinheiro, se faz favor.', ko: '여기는 현금만 돼요, 죄송해요.'},
    {who: 'me', opts: [
      {es: 'Posso experimentar?', ko: '입어 봐도 돼요?', ok: false, why: '결제 단계예요. 현금을 건네며 인사하면 돼요.'},
      {es: 'Muito bem, aqui tem. Muito obrigado!', ko: '좋아요, 여기 있습니다. 감사합니다!', ok: true}
    ]}
  ]}
});

/* ───────── 13. Comunicações ───────── */
window.VAMOS.chapters.push({
  id: 'communications', part: 'practical', no: 13, emoji: '📱',
  ko: '통신·인터넷', es: 'Comunicações', en: 'Communications',
  scene: '리스본에 도착해 현지 유심(SIM)이 필요합니다. 휴대폰 매장에서 데이터 요금제를 고르고, 카페에서 와이파이를 연결하고, 숙소에 전화로 도착 시간을 알리는 것이 미션입니다.',
  goals: ['유심·데이터 요금제 구입하기', '와이파이·충전 관련 질문하기', '전화 통화의 기본 표현 쓰기'],
  phrases: [
    {es: 'Queria um cartão SIM.', ko: '유심 카드를 사고 싶어요.', pr: '끄리아 웅 까르따웅 심', mk: 'short'},
    {es: 'Quantos gigas inclui?', ko: '데이터가 몇 기가 포함돼요?', pr: '꽌뚜쉬 지가쉬 잉끌루이'},
    {es: 'Há wi-fi aqui?', ko: '여기 와이파이 있어요?', pr: '아 와이파이 아끼', mk: 'qa', ans: {es: 'Sim, a palavra-passe está no talão.', ko: '네, 비밀번호는 영수증에 있어요.'}},
    {es: 'Não tenho rede.', ko: '신호(네트워크)가 안 잡혀요.', pr: '나웅 떼뉴 헤드'},
    {es: 'Onde posso carregar o telemóvel?', ko: '휴대폰 어디서 충전할 수 있어요?', pr: '온드 뽀수 까흐가르 우 뗄르모벨'},
    {es: 'Fiquei sem bateria.', ko: '배터리가 다 됐어요.', pr: '피께이 생 바뜨리아'},
    {es: 'Estou? / Alô?', ko: '여보세요? (포르투갈 / 브라질)', pr: '이쉬또 / 알로', mk: 'listen'},
    {es: 'Posso falar com…?', ko: '…와 통화할 수 있을까요?', pr: '뽀수 팔라르 꽁', mk: 'qa', ans: {es: 'Um momento, por favor.', ko: '잠시만 기다리세요.'}},
    {es: 'Ligo mais tarde.', ko: '나중에 다시 전화할게요.', pr: '리구 마이쉬 따르드'},
    {es: 'Pode falar mais alto?', ko: '좀 더 크게 말씀해 주시겠어요?', pr: '뽀드 팔라르 마이즈 알뚜', mk: 'short'},
    {es: 'A chamada caiu.', ko: '전화가 끊겼어요.', pr: '아 샤마다 까이우'},
    {es: 'Avariado', ko: '고장 / 사용 불가', pr: '아바리아두', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '휴대폰은 포르투갈에서 o telemóvel, 브라질에서는 o celular예요. 전화를 받을 때 포르투갈 사람은 "Estou?"(직역: 저 여기 있어요?)나 "Sim?", 브라질 사람은 "Alô?"라고 해요. "전화하다"는 ligar: Ligo amanhã(내일 전화할게요).'},
    {mk: 'culture', ko: '포르투갈에서는 MEO·NOS·Vodafone 매장이나 공항에서 선불 유심을 살 수 있고, 개통할 때 여권을 보여 달라고 해요. 포르투갈에서 산 EU 유심은 스페인 등 다른 EU 나라에서도 대부분 추가 요금 없이 쓸 수 있어 이웃 나라까지 여행할 때 편리해요.'}
  ],
  vocab: [
    {es: 'o telemóvel', ko: '휴대폰(포르투갈)'}, {es: 'o carregador', ko: '충전기'}, {es: 'a bateria', ko: '배터리'},
    {es: 'a palavra-passe', ko: '비밀번호'}, {es: 'a chamada', ko: '통화, 전화'}, {es: 'a mensagem', ko: '메시지'},
    {es: 'a rede', ko: '네트워크·신호'}, {es: 'a tomada', ko: '콘센트'}, {es: 'os dados', ko: '데이터'},
    {es: 'o e-mail', ko: '이메일'}, {es: 'o tarifário', ko: '요금제'}
  ],
  quiz: [
    {q: '"Fiquei sem bateria."는 어떤 상황?', opts: ['와이파이가 없어요', '배터리가 다 됐어요', '충전기를 잃어버렸어요', '전화가 끊겼어요'], a: 1, ex: 'ficar sem… = …이 다 떨어지다'},
    {q: '포르투갈에서 휴대폰을 뭐라고 할까요?', opts: ['o celular', 'o telefone fixo', 'o telemóvel', 'o carregador'], a: 2, ex: '포르투갈 telemóvel, 브라질 celular'},
    {q: '"좀 더 크게 말씀해 주시겠어요?"는?', opts: ['Pode falar mais alto?', 'Pode falar mais devagar?', 'Posso falar com a Ana?', 'Ligo mais tarde.'], a: 0, ex: 'mais alto = 더 크게 (devagar는 천천히)'},
    {q: '"Avariado" 표지가 붙은 자판기는?', opts: ['무료', '카드 전용', '할인 중', '고장'], a: 3, ex: 'avariado = 고장 난'},
    {q: '"palavra-passe"의 뜻은?', opts: ['요금제', '비밀번호', '충전기', '메시지'], a: 1, ex: 'a palavra-passe do wi-fi = 와이파이 비밀번호 (브라질은 senha)'}
  ],
  poll: {q: '해외여행 중 인터넷, 어떻게 쓰세요?', opts: ['📶 현지 유심', '🌐 eSIM', '📡 포켓 와이파이', '💳 통신사 로밍', '☕ 무료 와이파이만']},
  write: {prompt: '카페나 숙소에서 필요한 것을 묻는 문장을 만들어 보세요.', pattern: 'Onde posso ___?', hint: 'carregar o telemóvel, ligar-me ao wi-fi, comprar um cartão SIM…', example: 'Onde posso comprar um cartão SIM?'},
  dialog: { title: '리스본 휴대폰 매장에서 유심 사기', lines: [
    {who: 'npc', es: 'Bom dia. Em que posso ajudar?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Bom dia. Queria um cartão SIM com dados.', ko: '안녕하세요. 데이터 되는 유심을 사고 싶어요.', ok: true},
      {es: 'Queria uma pizza grande.', ko: '라지 피자 하나 주세요.', ok: false, why: '휴대폰 매장이에요!'}
    ]},
    {who: 'npc', es: 'Claro. Temos um tarifário de vinte gigas por trinta dias.', ko: '물론이죠. 30일에 20기가 요금제가 있어요.'},
    {who: 'me', opts: [
      {es: 'Fica-me pequeno.', ko: '저한테 작아요.', ok: false, why: '옷 사이즈 표현이에요. 가격이나 조건을 물어보세요.'},
      {es: 'Siga em frente.', ko: '쭉 직진하세요.', ok: false, why: '길 안내 표현이에요.'},
      {es: 'Quanto custa? Inclui chamadas?', ko: '얼마예요? 통화도 포함인가요?', ok: true}
    ]},
    {who: 'npc', es: 'Custa quinze euros e inclui chamadas nacionais. Preciso do seu passaporte para o registo.', ko: '15유로이고 국내 통화 포함이에요. 등록하려면 여권이 필요해요.'},
    {who: 'me', opts: [
      {es: 'Perfeito. Aqui tem o meu passaporte.', ko: '좋아요. 여기 제 여권이요.', ok: true},
      {es: 'Não tenho nada a declarar.', ko: '신고할 물건이 없어요.', ok: false, why: '세관에서 쓰는 표현이에요.'}
    ]},
    {who: 'npc', es: 'Pronto. Já tem rede. Reinicie o telemóvel, por favor.', ko: '다 됐습니다. 이제 신호가 잡혀요. 휴대폰을 재부팅해 주세요.'},
    {who: 'me', opts: [
      {es: 'Estou?', ko: '여보세요?', ok: false, why: '전화를 받는 표현이에요. 감사 인사로 마무리하세요.'},
      {es: 'Funciona! Muito obrigado.', ko: '돼요! 정말 감사합니다.', ok: true}
    ]}
  ]}
});
