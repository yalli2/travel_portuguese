window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 1. 포르투갈어 세계로 ===== */
window.VAMOS.chapters.push({
  id: 'intro', part: 'about', no: 1, emoji: '🌎',
  ko: '포르투갈어 세계로', es: 'O mundo lusófono', en: 'Introduction',
  widget: 'world',
  scene: '인천공항 출국 게이트 앞입니다. 리스본행 비행기에 오르기 전, 유럽·남미·아프리카·아시아에 걸친 포르투갈어 세계를 둘러보고 첫인사로 여행의 문을 열어 봅시다.',
  goals: ['포르투갈어를 공용어로 쓰는 나라와 지역을 말할 수 있다', '포르투갈식과 브라질식 포르투갈어의 차이를 이해한다', '자기소개 첫 문장을 말할 수 있다'],
  phrases: [
    {es: 'Olá!', ko: '안녕하세요!', pr: '올라', mk: 'short'},
    {es: 'Fala português?', ko: '포르투갈어 하세요?', pr: '팔라 뿌르뚜게쉬', mk: 'qa', ans: {es: 'Sim, claro.', ko: '네, 물론이죠.'}},
    {es: 'Sou da Coreia do Sul.', ko: '저는 한국에서 왔어요.', pr: '소 다 꾸레이아 두 술'},
    {es: 'De onde é?', ko: '어디서 오셨어요?', pr: '드 온드 에', mk: 'qa', ans: {es: 'Sou de Seul.', ko: '서울에서 왔어요.'}},
    {es: 'Falo um pouco de português.', ko: '포르투갈어를 조금 해요.', pr: '팔루 웅 뽀꾸 드 뿌르뚜게쉬'},
    {es: 'Estou a aprender português.', ko: '포르투갈어를 배우는 중이에요.', pr: '이쉬또 아 아쁘렌데르 뿌르뚜게쉬'},
    {es: 'Bem-vindo a Portugal!', ko: '포르투갈에 오신 걸 환영해요!', pr: '뱅빈두 아 뿌르뚜갈', mk: 'listen'},
    {es: 'Língua portuguesa', ko: '포르투갈어 (표지·책 제목)', pr: '링구아 뿌르뚜게자', mk: 'look'},
    {es: 'Como se diz ... em português?', ko: '…를 포르투갈어로 어떻게 말해요?', pr: '꼬무 스 디쉬 … 앵 뿌르뚜게쉬'},
    {es: 'Quero visitar o Brasil.', ko: '브라질에 가 보고 싶어요.', pr: '께루 비지따르 우 브라질'},
    {es: 'Boa viagem!', ko: '즐거운 여행 되세요!', pr: '보아 비아장', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: '포르투갈과 브라질의 포르투갈어는 철자는 거의 같지만 소리가 꽤 달라요. 포르투갈은 약한 모음을 삼키듯 짧게 말하고 끝의 s를 "쉬"로, 브라질은 모음을 또렷하게 발음합니다. 이 과정은 포르투갈식을 기준으로 해요.'},
    {mk: 'culture', ko: '포르투갈어 화자의 대부분은 브라질 사람이고, 포르투갈 인구는 약 1천만 명이에요. 포르투갈 사람에게 스페인어로 말을 거는 건 실례로 느껴질 수 있으니 서툴러도 포르투갈어나 영어로 시작하세요.'},
    {mk: 'lang', ko: '"배우는 중이에요"를 포르투갈에서는 estar a + 동사원형(Estou a aprender), 브라질에서는 estar + -ndo(Estou aprendendo)로 말해요. 둘 다 서로 알아듣습니다.'}
  ],
  vocab: [
    {es: 'a língua', ko: '언어'}, {es: 'o país', ko: '나라'}, {es: 'a cidade', ko: '도시'},
    {es: 'a viagem', ko: '여행'}, {es: 'o passaporte', ko: '여권'}, {es: 'o mundo', ko: '세계'},
    {es: 'a língua oficial', ko: '공용어'}, {es: 'o sotaque', ko: '억양·사투리 억양'},
    {es: 'o turista', ko: '관광객(남)'}, {es: 'a fronteira', ko: '국경'}
  ],
  quiz: [
    {q: '아시아에서 포르투갈어를 공용어로 쓰는 나라는?', opts: ['필리핀', '동티모르', '베트남', '말레이시아'], a: 1, ex: '동티모르(Timor-Leste)는 테툼어와 함께 포르투갈어를 공용어로 써요.'},
    {q: '"Sou da Coreia do Sul."의 뜻은?', opts: ['한국에 살아요.', '한국에 가요.', '한국에서 왔어요.', '한국어를 해요.'], a: 2, ex: 'ser de + 나라 = …출신이다. de + a Coreia → da Coreia.'},
    {q: '포르투갈식 발음에서 dois(2)의 끝 s는 주로 어떻게 들릴까?', opts: ['쉬', 'ㅅ', '묵음', 'ㄹ'], a: 0, ex: '포르투갈에서는 단어 끝 s를 "쉬"로 발음해요: 도이쉬.'},
    {q: '처음 만난 사람에게 정중하게 "포르투갈어 하세요?"라고 하면?', opts: ['Falas português?', 'Falamos português?', 'Falo português?', 'Fala português?'], a: 3, ex: '존칭(o senhor/a senhora)에는 3인칭 형태 fala를 써요. 친구(tu)에게는 falas.'},
    {q: '포르투갈어 사용 인구가 가장 많은 나라는?', opts: ['포르투갈', '브라질', '앙골라', '모잠비크'], a: 1, ex: '브라질 인구가 2억 명이 넘어 전체 화자의 약 80%를 차지해요.'}
  ],
  poll: {q: '가장 가 보고 싶은 포르투갈어권 여행지는?', opts: ['🇵🇹 포르투갈', '🇧🇷 브라질', '🇨🇻 카보베르데', '🇲🇿 모잠비크', '🇦🇴 앙골라', '🇲🇴 마카오']},
  write: {prompt: '나를 소개하는 첫 문장을 써 보세요.', pattern: 'Chamo-me ___ e sou de ___.', hint: '이름과 출신 도시·나라를 넣어요. (Chamo-me = 제 이름은 …예요)', example: 'Chamo-me Minji e sou de Busan.'},
  dialog: { title: '리스본행 비행기 옆자리 승객과 첫인사', lines: [
    {who: 'npc', es: 'Olá! Também vai para Lisboa?', ko: '안녕하세요! 리스본 가세요?'},
    {who: 'me', opts: [
      {es: 'Sim, vou para Lisboa. E a senhora?', ko: '네, 리스본 가요. 그쪽은요?', ok: true},
      {es: 'Adeus, até logo.', ko: '안녕히 가세요, 또 봐요.', ok: false, why: '대화를 시작하는데 작별 인사는 어색해요.'},
      {es: 'São três horas.', ko: '3시예요.', ok: false, why: '시간을 물은 게 아니에요.'}
    ]},
    {who: 'npc', es: 'Eu também. Moro lá. De onde é?', ko: '저도요. 거기 살아요. 어디서 오셨어요?'},
    {who: 'me', opts: [
      {es: 'Tenho trinta anos.', ko: '서른 살이에요.', ok: false, why: '출신을 물었는데 나이를 답했어요.'},
      {es: 'Sou da Coreia do Sul.', ko: '한국에서 왔어요.', ok: true},
      {es: 'Gosto de café.', ko: '커피를 좋아해요.', ok: false, why: '질문과 관계없는 대답이에요.'}
    ]},
    {who: 'npc', es: 'Que bom! Fala muito bem português.', ko: '좋네요! 포르투갈어 정말 잘하시네요.'},
    {who: 'me', opts: [
      {es: 'Não, não falo.', ko: '아뇨, 말 못 해요.', ok: false, why: '포르투갈어로 말하면서 못 한다고 하면 모순이에요.'},
      {es: 'Obrigado! Estou a aprender.', ko: '고마워요! 배우는 중이에요.', ok: true}
    ]},
    {who: 'npc', es: 'Força! Boa viagem!', ko: '힘내세요! 즐거운 여행 되세요!'}
  ]}
});

/* ===== 2. 여행 필수 표현 ===== */
window.VAMOS.chapters.push({
  id: 'top', part: 'about', no: 2, emoji: '⭐',
  ko: '여행 필수 표현', es: 'Frases essenciais', en: 'Top Phrases',
  scene: '리스본 도착 첫날, 바이샤(Baixa) 거리로 나섰습니다. 영업시간·무료 여부·감탄 표현 등 하루에도 몇 번씩 쓰는 생존 표현으로 무장해 봅시다.',
  goals: ['가게 영업시간과 무료 여부를 물을 수 있다', '현지인처럼 맞장구치는 감탄 표현을 쓸 수 있다', '모르는 말을 포르투갈어로 묻는 법을 익힌다'],
  phrases: [
    {es: 'A que horas abre?', ko: '몇 시에 문 열어요?', pr: '아 끼 오라즈 아브르', mk: 'qa', ans: {es: 'Às dez.', ko: '10시에요.'}},
    {es: 'A que horas fecha?', ko: '몇 시에 문 닫아요?', pr: '아 끼 오라쉬 페샤'},
    {es: 'É grátis?', ko: '무료예요?', pr: '에 그라띠쉬', mk: 'short'},
    {es: 'Quando é a entrada gratuita?', ko: '무료 입장은 언제예요?', pr: '꽌두 에 아 엔뜨라다 그라뚜이따'},
    {es: 'Onde é a casa de banho?', ko: '화장실이 어디예요?', pr: '온드 에 아 까자 드 바뉴', mk: 'qa', ans: {es: 'Ao fundo, à direita.', ko: '안쪽 오른편이에요.'}},
    {es: 'Fechado', ko: '영업 종료 / 닫힘', pr: '프샤두', mk: 'look'},
    {es: 'Fixe!', ko: '멋지다!(포르투갈 구어)', pr: '피쉬', mk: 'short'},
    {es: 'A sério?', ko: '진짜요?', pr: '아 세리우'},
    {es: 'Está bem.', ko: '오케이 / 알겠어요.', pr: '이쉬따 뱅', mk: 'listen'},
    {es: 'Claro que sim!', ko: '물론이죠!', pr: '끌라루 끄 싱'},
    {es: 'Como se diz isto em português?', ko: '이걸 포르투갈어로 뭐라고 해요?', pr: '꼬무 스 디쉬 이쉬뚜 앵 뿌르뚜게쉬'},
    {es: 'Onde posso ouvir fado?', ko: '어디서 파두를 들을 수 있어요?', pr: '온드 뽀수 오비르 파두'}
  ],
  tips: [
    {mk: 'culture', ko: '포르투갈 상점은 보통 오전 9~10시에 열어 저녁 7시 전후에 닫고, 대형 쇼핑센터는 밤 11시 무렵까지 열어요. 동네 작은 가게는 점심시간(13~15시)에 잠시 문을 닫기도 하고, 일요일에 쉬는 곳도 많아요.'},
    {mk: 'lang', ko: '포르투갈 사람은 맞장구치거나 말을 마무리할 때 "Pronto"(자, 됐어요/그러니까)를 정말 자주 써요. "알겠어요"는 Está bem 또는 줄여서 Tá bem. 브라질에서는 Tá bom, Beleza가 흔해요.'},
    {mk: 'culture', ko: '박물관·기념물마다 무료·할인 시간이 다르고, 일부 무료 입장은 포르투갈 거주자에게만 적용돼요. 매표소에서 무료 시간이나 "Há desconto?"(할인 있어요?)를 먼저 묻고, 리스보아 카드 같은 관광 패스와도 비교해 보세요.'}
  ],
  vocab: [
    {es: 'a entrada', ko: '입장권·입구'}, {es: 'a saída', ko: '출구'}, {es: 'o horário', ko: '영업시간표'},
    {es: 'a casa de banho', ko: '화장실(포르투갈)'}, {es: 'a loja', ko: '가게'}, {es: 'o museu', ko: '박물관'},
    {es: 'o miradouro', ko: '전망대'}, {es: 'o fado', ko: '파두(포르투갈 전통 노래)'}, {es: 'o elétrico', ko: '트램(노면전차)'}
  ],
  quiz: [
    {q: '"몇 시에 문 닫아요?"는?', opts: ['A que horas abre?', 'A que horas fecha?', 'Que horas são?', 'Está aberto?'], a: 1, ex: 'fechar(닫다) → fecha. abrir(열다) → abre.'},
    {q: '가게 문에 "Fechado"라고 붙어 있다. 의미는?', opts: ['영업 중', '세일 중', '닫힘', '당기시오'], a: 2, ex: 'Aberto는 영업 중, Fechado는 닫힘.'},
    {q: '친구 말에 "진짜?"라고 놀라며 되물을 때', opts: ['A sério?', 'Está bem!', 'Saúde!', 'Desculpe.'], a: 0, ex: 'A sério? = 정말이야? (브라질에서는 Sério?)'},
    {q: '"É grátis?"에 대한 자연스러운 대답은?', opts: ['Às oito.', 'Ao fundo.', 'De nada.', 'Sim, ao domingo de manhã.'], a: 3, ex: '무료냐는 질문 → 네, 일요일 오전에요.'},
    {q: '포르투갈에서 "화장실"을 가리키는 말은?', opts: ['o banheiro', 'a casa de banho', 'o quarto', 'a cozinha'], a: 1, ex: '포르투갈은 casa de banho, 브라질은 banheiro. quarto는 방, cozinha는 부엌이에요.'}
  ],
  poll: {q: '여행지에서 가장 먼저 물어볼 것 같은 질문은?', opts: ['🚻 화장실 위치', '🕘 영업시간', '💸 무료 여부', '📶 와이파이', '🍷 맛집 추천']},
  write: {prompt: '가고 싶은 장소의 영업시간을 묻는 문장을 써 보세요.', pattern: 'A que horas abre ___?', hint: 'o museu, a farmácia, o mercado, a livraria 등', example: 'A que horas abre o mercado?'},
  dialog: { title: '아줄레주 박물관 매표소에서', lines: [
    {who: 'npc', es: 'Boa tarde. Diga, por favor.', ko: '안녕하세요. 말씀하세요.'},
    {who: 'me', opts: [
      {es: 'Boa tarde. Quando é a entrada gratuita?', ko: '안녕하세요. 무료 입장은 언제예요?', ok: true},
      {es: 'Uma imperial, por favor.', ko: '생맥주 한 잔 주세요.', ok: false, why: '박물관 매표소에서 맥주를 주문하네요.'},
      {es: 'Onde é o hotel?', ko: '호텔이 어디예요?', ok: false, why: '매표소 직원에게 할 질문으로는 엉뚱해요.'}
    ]},
    {who: 'npc', es: 'Só para residentes, ao domingo. Para turistas, são oito euros.', ko: '일요일 거주자만 무료예요. 관광객은 8유로입니다.'},
    {who: 'me', opts: [
      {es: 'Claro que sim!', ko: '물론이죠!', ok: false, why: '정보를 들었을 때는 "알겠어요"가 자연스러워요.'},
      {es: 'Está bem. E a que horas fecha hoje?', ko: '알겠어요. 오늘은 몇 시에 닫아요?', ok: true}
    ]},
    {who: 'npc', es: 'Hoje fechamos às seis.', ko: '오늘은 6시에 닫아요.'},
    {who: 'me', opts: [
      {es: 'Peço imensa desculpa.', ko: '정말 죄송합니다.', ok: false, why: '사과할 상황이 아니에요.'},
      {es: 'Tenho fome.', ko: '배고파요.', ok: false, why: '대화 흐름과 상관없어요.'},
      {es: 'Fixe! Um bilhete, por favor.', ko: '좋아요! 표 한 장 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Aqui tem. Boa visita!', ko: '여기 있습니다. 즐거운 관람 되세요!'}
  ]}
});

/* ===== 3. 발음 ===== */
window.VAMOS.chapters.push({
  id: 'pron', part: 'about', no: 3, emoji: '🗣️',
  ko: '발음', es: 'Pronúncia', en: 'Pronunciation',
  widget: 'pron',
  scene: '호텔 체크인 전에 거리 표지판과 메뉴판을 소리 내어 읽어 보는 시간! 포르투갈어는 철자 규칙은 단순하지만, 콧소리 모음과 "삼키는" 약한 모음이 특징이에요.',
  goals: ['ã·ão·õe 같은 콧소리 모음을 낼 수 있다', 'lh·nh·ç·ch·rr 등 특징적인 자음을 구별할 수 있다', '포르투갈식 약모음과 끝소리 s를 알아듣는다'],
  phrases: [
    {es: 'Portugal', ko: '포르투갈', pr: '뿌르뚜갈', mk: 'short'},
    {es: 'o pão', ko: '빵', pr: '우 빠웅 (코로 울림)'},
    {es: 'o pau', ko: '막대기 (pão와 구별!)', pr: '우 빠우'},
    {es: 'o bacalhau', ko: '바칼랴우(말린 대구)', pr: '우 바깔랴우', mk: 'look'},
    {es: 'o vinho', ko: '와인', pr: '우 비뉴'},
    {es: 'obrigado / obrigada', ko: '고마워요 (남자가 / 여자가 말할 때)', pr: '오브리가두 / 오브리가다'},
    {es: 'a praça', ko: '광장', pr: '아 쁘라사'},
    {es: 'Lisboa', ko: '리스본', pr: '리쥬보아'},
    {es: 'Como se pronuncia?', ko: '어떻게 발음해요?', pr: '꼬무 스 쁘루눈시아', mk: 'qa', ans: {es: 'Pronuncia-se assim: ...', ko: '이렇게 발음해요: …'}},
    {es: 'Mais devagar, por favor.', ko: '좀 더 천천히요.', pr: '마이쉬 드바가르, 뿌르 파보르', mk: 'short'},
    {es: 'o carro', ko: '자동차', pr: '우 까후 (목 뒤에서 긁는 r)', mk: 'listen'},
    {es: 'o café', ko: '커피(é에 강세)', pr: '우 까페'}
  ],
  tips: [
    {mk: 'lang', ko: '포르투갈식은 강세 없는 e를 거의 발음하지 않고, 강세 없는 o는 "우"로 소리 나요. 그래서 pequeno는 "쁘께누", telefone는 "뜰르폰"처럼 들립니다. 브라질식은 모음을 또렷하게 살려 "뻬께누"에 가까워요.'},
    {mk: 'lang', ko: '물결표(~, til)가 붙은 ã·õ와 -ão, -em, -im은 코로 울리는 비모음이에요. pão는 "빠오"가 아니라 코를 울리며 "빠웅"! 철자 ç(cedilha)는 a·o·u 앞에서도 ㅅ 소리입니다: praça, açúcar.'},
    {mk: 'culture', ko: '단어 끝이나 자음 앞의 s를 "쉬"로 발음해서(dois → 도이쉬, Lisboa → 리쥬보아) 포르투갈어가 러시아어처럼 들린다는 농담도 있어요. 빠른 말에 당황하지 말고 웃으며 "Mais devagar"를 부탁하세요.'}
  ],
  vocab: [
    {es: 'a vogal', ko: '모음'}, {es: 'a consoante', ko: '자음'}, {es: 'a sílaba', ko: '음절'},
    {es: 'o acento', ko: '강세 부호(´ ^)'}, {es: 'a letra', ko: '글자'}, {es: 'a palavra', ko: '단어'},
    {es: 'o til', ko: '물결 부호(~)'}, {es: 'a cedilha', ko: 'ç의 꼬리 부호'}, {es: 'a frase', ko: '문장'}
  ],
  quiz: [
    {q: 'hotel의 h는 어떻게 발음할까?', opts: ['ㅎ', '소리 내지 않음', 'ㅊ', 'ㅋ'], a: 1, ex: '포르투갈어의 h는 단어 처음에서 항상 묵음이에요: 오뗄.'},
    {q: 'vinho의 nh 소리에 가장 가까운 것은?', opts: ['ㄴ', 'ㅇ', '냐·뉴처럼 ㄴ+ㅣ', 'ㄹ'], a: 2, ex: 'nh는 스페인어 ñ와 같은 소리예요: 비뉴.'},
    {q: 'pão의 ão는 어떻게 발음할까?', opts: ['파오(또렷이)', '빤', '뽀', '빠웅(코로 울림)'], a: 3, ex: 'ão는 코로 울리는 이중모음이에요.'},
    {q: '포르투갈식으로 dois(2)를 읽으면?', opts: ['도이쉬', '도이스', '도이', '도이즈'], a: 0, ex: '포르투갈에서는 끝소리 s가 "쉬". 브라질(리우 제외)은 대부분 "도이스".'},
    {q: 'carro의 rr은 어떤 소리일까?', opts: ['한 번 튕기는 ㄹ', '묵음', '목 뒤에서 긁는 ㅎ 비슷한 소리', 'ㄴ'], a: 2, ex: 'rr과 단어 첫 r은 목 뒤에서 내는 소리예요. caro(비싼)의 r은 한 번 튕기는 ㄹ이라 뜻이 달라져요.'}
  ],
  poll: {q: '가장 발음하기 어려운 포르투갈어 소리는?', opts: ['👃 ão·ã 콧소리', '🌀 rr (목 r)', '🤫 삼키는 약모음', '🐍 끝소리 s (쉬)', '🔤 lh·nh']},
  write: {prompt: '가장 좋아하는 포르투갈어 단어를 쓰고, 한글로 발음을 달아 보세요.', pattern: '___ (발음: ___)', hint: 'saudade, obrigado, azulejo, pastel 등', example: 'saudade (발음: 사우다드)'},
  dialog: { title: '리스본 카페에서 발음 확인하기', lines: [
    {who: 'npc', es: 'Bom dia, o que vai ser?', ko: '안녕하세요, 뭘로 하시겠어요?'},
    {who: 'me', opts: [
      {es: 'Um café, por favor.', ko: '커피 한 잔 주세요.', ok: true},
      {es: 'Um carro, por favor.', ko: '자동차 한 대 주세요.', ok: false, why: 'carro(자동차)! café와 헷갈리지 않게 발음 주의!'},
      {es: 'Um hotel, por favor.', ko: '호텔 하나 주세요.', ok: false, why: '카페에서 호텔을 주문할 수는 없어요.'}
    ]},
    {who: 'npc', es: 'Quer também um pastel de nata? Acabaram de sair do forno.', ko: '에그타르트도 드릴까요? 방금 오븐에서 나왔어요.'},
    {who: 'me', opts: [
      {es: 'Adeus.', ko: '안녕히 계세요.', ok: false, why: '주문 중에 갑자기 떠나는 인사예요.'},
      {es: 'Desculpe, mais devagar, por favor.', ko: '죄송해요, 좀 더 천천히요.', ok: true}
    ]},
    {who: 'npc', es: 'Claro. Um pas-tel de na-ta?', ko: '물론이죠. 에그-타르트요?'},
    {who: 'me', opts: [
      {es: 'Não falo inglês.', ko: '영어 못해요.', ok: false, why: '직원은 포르투갈어로 말하고 있어요.'},
      {es: 'São duas horas.', ko: '2시예요.', ok: false, why: '주문에 대한 대답이 아니에요.'},
      {es: 'Sim, um pastel de nata. Obrigado!', ko: '네, 에그타르트 하나 주세요. 고마워요!', ok: true}
    ]},
    {who: 'npc', es: 'Muito bem pronunciado! É para já.', ko: '발음 아주 좋네요! 바로 드릴게요.'}
  ]}
});

/* ===== 4. 여행 문법 ===== */
window.VAMOS.chapters.push({
  id: 'grammar', part: 'about', no: 4, emoji: '🧩',
  ko: '여행 문법', es: 'Gramática', en: 'Grammar',
  widget: 'conjugate',
  scene: '여행 중 문장을 스스로 조립하고 싶어졌어요. 존칭(o senhor/a senhora)과 반말(tu), 명사의 성, ser/estar, ter, gostar de, 공손한 queria만 익히면 수백 개 문장을 만들 수 있어요.',
  goals: ['tu와 존칭(o senhor / a senhora)을 상황에 맞게 고를 수 있다', 'ser와 estar, ter의 쓰임을 구별할 수 있다', 'queria / ir + 동사원형으로 원하는 것과 계획을 말할 수 있다'],
  phrases: [
    {es: 'Como está?', ko: '어떻게 지내세요?(존댓말)', pr: '꼬무 이쉬따', mk: 'qa', ans: {es: 'Muito bem, obrigado.', ko: '아주 좋아요, 고마워요.'}},
    {es: 'Como estás?', ko: '잘 지내?(반말)', pr: '꼬무 이쉬따쉬', mk: 'short'},
    {es: 'Sou coreano. / Sou coreana.', ko: '저는 한국인이에요.(남/여)', pr: '소 꾸레아누 / 꾸레아나'},
    {es: 'Estou cansado.', ko: '피곤해요.(지금 상태)', pr: '이쉬또 깐사두'},
    {es: 'Tenho uma reserva.', ko: '예약이 있어요.', pr: '떼뉴 우마 흐제르바'},
    {es: 'Tenho fome.', ko: '배고파요.', pr: '떼뉴 폼'},
    {es: 'Queria um quarto.', ko: '방 하나 부탁드려요.(정중)', pr: '끄리아 웅 꽈르뚜'},
    {es: 'Vou visitar o museu.', ko: '박물관에 갈 거예요.', pr: '보 비지따르 우 무제우'},
    {es: 'Posso pagar com cartão?', ko: '카드로 내도 돼요?', pr: '뽀수 빠가르 꽁 까르따웅', mk: 'qa', ans: {es: 'Sim, claro.', ko: '네, 물론이죠.'}},
    {es: 'Gosto de vinho tinto.', ko: '레드 와인을 좋아해요.', pr: '고쉬뚜 드 비뉴 띤뚜'},
    {es: 'Há um multibanco aqui perto?', ko: '이 근처에 ATM 있어요?', pr: '아 웅 물띠방꾸 아끼 뻬르뚜', mk: 'listen'},
    {es: 'o / a · um / uma', ko: '정관사·부정관사 (남성/여성)', pr: '우 / 아 · 웅 / 우마', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '포르투갈에서 처음 만난 어른·직원에게는 o senhor / a senhora를 쓰거나 주어 없이 3인칭 동사로 말하면 안전해요: Fala inglês? 포르투갈에서 você는 다소 거리감 있게 들릴 수 있고, 브라질에서는 você가 일상적인 "너/당신"이에요. 친구·또래끼리는 tu.'},
    {mk: 'lang', ko: 'ser는 국적·직업·성격처럼 변하지 않는 것, estar는 기분·상태처럼 변하는 것에 써요. "좋아하다"는 gostar de + 대상이고, de가 관사와 합쳐져 do/da가 됩니다: Gosto do Porto(포르투가 좋아요).'},
    {mk: 'culture', ko: '주문할 때 Quero(원해요)보다 Queria(원했는데요 → ~부탁해요)가 훨씬 공손하게 들려요. 포르투갈 카페·식당에서 가장 많이 듣는 주문 표현입니다.'}
  ],
  vocab: [
    {es: 'o verbo', ko: '동사'}, {es: 'o substantivo', ko: '명사'}, {es: 'o artigo', ko: '관사'},
    {es: 'o género', ko: '성(남성·여성)'}, {es: 'a reserva', ko: '예약'}, {es: 'o quarto', ko: '방'},
    {es: 'o cartão', ko: '카드'}, {es: 'o multibanco', ko: 'ATM(포르투갈)'}, {es: 'o problema', ko: '문제(남성명사 주의)'}, {es: 'a mão', ko: '손(여성명사 주의)'}
  ],
  quiz: [
    {q: '호텔 직원에게 정중하게 "영어 하세요?"라고 할 때', opts: ['Falas inglês?', 'O senhor fala inglês?', 'Falo inglês?', 'Falamos inglês?'], a: 1, ex: 'o senhor + 3인칭 동사 fala.'},
    {q: '"지금 피곤해요"에 맞는 동사는?', opts: ['Sou cansado.', 'Tenho cansado.', 'Estou cansado.', 'Há cansado.'], a: 2, ex: '일시적 상태는 estar.'},
    {q: '"배고파요"는 포르투갈어로?', opts: ['Estou fome.', 'Sou fome.', 'Há fome.', 'Tenho fome.'], a: 3, ex: '배고픔·목마름·추위는 ter로 표현: ter fome/sede/frio.'},
    {q: '"내일 신트라를 방문할 거예요."', opts: ['Amanhã vou visitar Sintra.', 'Ontem visitei Sintra.', 'Amanhã estou visitar Sintra.', 'Amanhã sou visitar Sintra.'], a: 0, ex: 'ir + 동사원형 = …할 거예요(가까운 미래).'},
    {q: '"포르투(도시)가 좋아요."', opts: ['Gosto o Porto.', 'Gosto do Porto.', 'Gosto de o Porto.', 'Gosto no Porto.'], a: 1, ex: 'gostar de + o Porto → do Porto. de와 관사는 합쳐 써요.'}
  ],
  poll: {q: '포르투갈어 문법에서 가장 헷갈리는 것은?', opts: ['🤝 tu · você · o senhor', '⚖️ ser vs estar', '🚹🚺 명사의 성', '🔄 동사 변화', '🔗 de + 관사 축약']},
  write: {prompt: '여행 계획을 ir + 동사원형으로 써 보세요.', pattern: 'Vou ___.', hint: 'visitar, comer, ver, comprar + 대상', example: 'Vou comer uma francesinha no Porto.'},
  dialog: { title: '호텔 프런트에서 문법 실전', lines: [
    {who: 'npc', es: 'Boa noite. Em que posso ajudar?', ko: '안녕하세요(저녁). 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Sou uma reserva.', ko: '저는 예약이에요.', ok: false, why: '"예약이 있다"는 ter를 써야 해요.'},
      {es: 'Tenho uma reserva em nome de Kim.', ko: '김으로 예약했어요.', ok: true},
      {es: 'Estou uma reserva.', ko: '저는 예약 상태예요.', ok: false, why: 'estar도 맞지 않아요. Tenho uma reserva!'}
    ]},
    {who: 'npc', es: 'Perfeito. O senhor é coreano?', ko: '좋습니다. 한국 분이세요?'},
    {who: 'me', opts: [
      {es: 'Sim, estou coreano.', ko: '네, 한국인 상태예요.', ok: false, why: '국적은 변하지 않는 특징 → ser.'},
      {es: 'Sim, sou coreano.', ko: '네, 한국인이에요.', ok: true}
    ]},
    {who: 'npc', es: 'Aqui tem a chave. Precisa de mais alguma coisa?', ko: '열쇠 여기 있습니다. 더 필요한 거 있으세요?'},
    {who: 'me', opts: [
      {es: 'Vou preciso de um mapa.', ko: '(틀린 문장)', ok: false, why: 'ir 다음에는 동사원형: Vou precisar.'},
      {es: 'Gosto um mapa.', ko: '(틀린 문장)', ok: false, why: 'gostar 뒤에는 de가 필요하고, 뜻도 "지도를 좋아해요"가 돼요.'},
      {es: 'Sim, queria um mapa da cidade.', ko: '네, 시내 지도를 하나 부탁드려요.', ok: true}
    ]},
    {who: 'npc', es: 'Claro, aqui tem. Boa estadia!', ko: '물론이죠, 여기 있습니다. 즐거운 숙박 되세요!'}
  ]}
});

/* ===== 5. 알아듣기 ===== */
window.VAMOS.chapters.push({
  id: 'understanding', part: 'basics', no: 5, emoji: '👂',
  ko: '알아듣기', es: 'Perceber', en: 'Understanding',
  scene: '포르투의 볼량 시장(Mercado do Bolhão)에서 상인이 빠른 포르투갈어로 말을 쏟아냅니다. 당황하지 말고 다시 말해 달라고, 천천히 혹은 적어 달라고 요청하며 대화를 이어가 봅시다.',
  goals: ['못 알아들었을 때 반복·천천히를 요청할 수 있다', '뜻과 철자를 물어볼 수 있다', '이해 여부를 확인하는 표현을 알아듣는다'],
  phrases: [
    {es: 'Fala inglês?', ko: '영어 하세요?', pr: '팔라 잉글레쉬', mk: 'qa', ans: {es: 'Não, desculpe. Só português.', ko: '아뇨, 죄송해요. 포르투갈어만요.'}},
    {es: 'Alguém fala inglês?', ko: '영어 하시는 분 있나요?', pr: '알갱 팔라 잉글레쉬'},
    {es: 'Não percebo.', ko: '이해 못 했어요.', pr: '나웅 쁘르쎄부', mk: 'short'},
    {es: 'Percebeu?', ko: '이해하셨어요?', pr: '쁘르스베우', mk: 'listen'},
    {es: 'Pode repetir, por favor?', ko: '다시 말씀해 주시겠어요?', pr: '뽀드 흐쁘띠르, 뿌르 파보르'},
    {es: 'Pode falar mais devagar?', ko: '좀 더 천천히 말씀해 주시겠어요?', pr: '뽀드 팔라르 마이쉬 드바가르'},
    {es: 'O que quer dizer ...?', ko: '…는 무슨 뜻이에요?', pr: '우 끼 께르 디제르 …', mk: 'qa', ans: {es: 'Quer dizer "barato".', ko: '"싸다"라는 뜻이에요.'}},
    {es: 'Como se escreve?', ko: '어떻게 써요?(철자)', pr: '꼬무 스 이쉬끄레브'},
    {es: 'Pode escrever, por favor?', ko: '적어 주시겠어요?', pr: '뽀드 이쉬끄르베르, 뿌르 파보르'},
    {es: 'Desculpe?', ko: '네?(다시 말해 달라는 뜻)', pr: '드쉬꿀프', mk: 'short'},
    {es: 'Informações', ko: '안내소', pr: '잉푸르마쏘잉쉬', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '포르투갈에서는 "이해하다"를 entender보다 perceber로 더 자주 말해요: Não percebo(못 알아들었어요), Percebeu?(이해하셨어요?). 브라질에서는 Não entendo가 일반적이에요. 못 들었을 때는 "O quê?"보다 "Desculpe?"가 훨씬 부드러워요.'},
    {mk: 'culture', ko: '포르투갈 사람들은 영어를 잘하는 편이라 금방 영어로 바꿔 주기도 해요. 그래도 먼저 "Bom dia"로 인사하고 포르투갈어 한두 마디를 건네면 훨씬 따뜻하게 맞아 준답니다.'}
  ],
  vocab: [
    {es: 'a palavra', ko: '단어'}, {es: 'o significado', ko: '의미'}, {es: 'a pergunta', ko: '질문'},
    {es: 'a resposta', ko: '대답'}, {es: 'o inglês', ko: '영어'}, {es: 'o dicionário', ko: '사전'},
    {es: 'o tradutor', ko: '번역기·통역사'}, {es: 'as informações', ko: '정보·안내'}
  ],
  quiz: [
    {q: '상대가 너무 빨리 말할 때 쓰는 표현은?', opts: ['Pode falar mais devagar?', 'Onde fica?', 'Quanto custa?', 'Até logo!'], a: 0, ex: 'mais devagar = 더 천천히.'},
    {q: '"Não percebo."의 뜻은?', opts: ['몰라요(정보)', '이해 못 했어요', '안 들려요', '필요 없어요'], a: 1, ex: 'perceber = 이해하다(포르투갈에서 자주 씀).'},
    {q: '단어의 뜻을 물을 때', opts: ['Como se chama?', 'Que horas são?', 'O que quer dizer "barato"?', 'De onde é?'], a: 2, ex: 'querer dizer = 의미하다.'},
    {q: '직원이 "Percebeu?"라고 물었다. 무슨 뜻일까?', opts: ['들어오세요?', '기다리세요?', '주문하시겠어요?', '이해하셨어요?'], a: 3, ex: '확인 질문이에요. "Sim, percebi."로 답해요.'},
    {q: '주소를 받아 적고 싶을 때 가장 알맞은 표현은?', opts: ['Não falo português.', 'Há wi-fi?', 'Pode escrever, por favor?', 'Tenho fome.'], a: 2, ex: '적어 달라고 부탁하는 표현이에요.'}
  ],
  poll: {q: '말을 못 알아들었을 때 나의 생존 전략은?', opts: ['🔁 다시 말해 달라고 한다', '🐢 천천히 부탁한다', '📱 번역 앱을 켠다', '✍️ 적어 달라고 한다', '😅 웃으며 Sim이라고 한다']},
  write: {prompt: '모르는 단어의 뜻을 묻는 문장을 써 보세요.', pattern: 'O que quer dizer "___"?', hint: '여행 중 본 간판이나 메뉴 단어를 넣어 보세요.', example: 'O que quer dizer "petiscos"?'},
  dialog: { title: '볼량 시장에서 빠른 상인과 대화하기', lines: [
    {who: 'npc', es: 'Bom dia! Estas laranjas são do Algarve, muito doces, dois euros o quilo!', ko: '안녕하세요! 이 오렌지는 알가르브산이고 아주 달아요, 1킬로에 2유로예요!'},
    {who: 'me', opts: [
      {es: 'Tenho vinte anos.', ko: '스무 살이에요.', ok: false, why: '나이를 묻지 않았어요.'},
      {es: 'Desculpe, pode falar mais devagar?', ko: '죄송해요, 좀 더 천천히 말씀해 주시겠어요?', ok: true},
      {es: 'Boa viagem!', ko: '즐거운 여행 되세요!', ok: false, why: '여행자는 바로 나예요!'}
    ]},
    {who: 'npc', es: 'Claro. La-ran-jas... dois euros... o quilo.', ko: '물론이죠. 오-렌-지… 2유로… 1킬로에.'},
    {who: 'me', opts: [
      {es: 'Percebo. O que quer dizer "doces"?', ko: '알겠어요. "doces"는 무슨 뜻이에요?', ok: true},
      {es: 'Não, obrigado, não percebo nada.', ko: '아뇨, 하나도 모르겠어요.', ok: false, why: '이번에는 천천히 말해 줬으니 이어서 질문해 봐요.'}
    ]},
    {who: 'npc', es: 'Doce... como o açúcar. Hum!', ko: 'Doce는… 설탕처럼요. 음~! (달다는 뜻)'},
    {who: 'me', opts: [
      {es: 'Como se chama?', ko: '성함이 어떻게 되세요?', ok: false, why: '물건을 사는 흐름에서 갑자기 이름을 묻네요.'},
      {es: 'Onde é a casa de banho?', ko: '화장실 어디예요?', ok: false, why: '대화 흐름과 맞지 않아요.'},
      {es: 'Ah, está bem! Um quilo, por favor.', ko: '아, 알겠어요! 1킬로 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Aqui tem. Fala muito bem!', ko: '여기 있어요. 말 잘하시네요!'}
  ]}
});

/* ===== 6. 숫자와 수량 ===== */
window.VAMOS.chapters.push({
  id: 'numbers', part: 'basics', no: 6, emoji: '🔢',
  ko: '숫자와 수량', es: 'Números', en: 'Numbers & Amounts',
  widget: 'numbers',
  scene: '리스본 동네 과일 가게와 빵집(pastelaria)에서 가격을 듣고, 개수와 무게를 말해야 합니다. 기수·서수·수량 표현을 익혀 계산대 앞에서 당황하지 않도록 해요.',
  goals: ['0~1000까지의 기수를 듣고 말할 수 있다', '첫 번째·두 번째 등 서수를 쓸 수 있다', '조금·많이·반·킬로 등 수량을 표현할 수 있다'],
  phrases: [
    {es: 'Quanto custa?', ko: '얼마예요?', pr: '꽌뚜 꾸쉬따', mk: 'qa', ans: {es: 'Custa cinco euros.', ko: '5유로예요.'}},
    {es: 'Quantos quer?', ko: '몇 개 드릴까요?', pr: '꽌뚜쉬 께르', mk: 'listen'},
    {es: 'Dois, por favor.', ko: '두 개 주세요.', pr: '도이쉬, 뿌르 파보르', mk: 'short'},
    {es: 'Meio quilo de tomates.', ko: '토마토 반 킬로요.', pr: '메이우 낄루 드 뚜마뜨쉬'},
    {es: 'Um pouco mais.', ko: '조금 더요.', pr: '웅 뽀꾸 마이쉬'},
    {es: 'É demais.', ko: '너무 많아요.', pr: '에 드마이쉬'},
    {es: 'Uma dúzia de ovos.', ko: '달걀 한 다스(12개).', pr: '우마 두지아 드 오부쉬'},
    {es: 'a primeira rua', ko: '첫 번째 거리', pr: '아 쁘리메이라 후아'},
    {es: 'o rés do chão', ko: '지상층(한국식 1층)', pr: '우 헤쉬 두 샤웅', mk: 'look'},
    {es: 'São vinte euros e cinquenta.', ko: '20유로 50센트예요.', pr: '사웅 빈뜨 에우루즈 이 싱꽌따', mk: 'listen'},
    {es: 'Pode dar-me uma fatia?', ko: '한 조각 주시겠어요?', pr: '뽀드 다르므 우마 파띠아'},
    {es: 'Quantas pessoas são?', ko: '몇 분이세요?', pr: '꽌따쉬 쁘소아쉬 사웅', mk: 'qa', ans: {es: 'Somos quatro.', ko: '네 명이에요.'}}
  ],
  tips: [
    {mk: 'lang', ko: '1과 2는 뒤에 오는 명사의 성에 따라 바뀌어요: um café / uma bica, dois pastéis / duas bicas. 16·17·19는 포르투갈에서 dezasseis·dezassete·dezanove, 브라질에서는 dezesseis·dezessete·dezenove로 씁니다.'},
    {mk: 'culture', ko: '포르투갈도 소수점에 쉼표(,)를 써요. 12,50 €는 "doze euros e cinquenta"라고 읽어요. 센트는 포르투갈에서 cêntimo, 브라질에서는 centavo라고 합니다.'},
    {mk: 'culture', ko: '포르투갈 건물의 rés do chão(R/C)가 한국의 1층이고, 1.º andar가 한국식 2층이에요. 주소에 "3.º Esq."라고 적혀 있으면 한국식 4층의 왼쪽(esquerdo) 집이라는 뜻입니다.'}
  ],
  vocab: [
    {es: 'o número', ko: '숫자·번호'}, {es: 'o quilo', ko: '킬로그램'}, {es: 'o grama', ko: '그램'},
    {es: 'a dúzia', ko: '다스(12개)'}, {es: 'a metade', ko: '반·절반'}, {es: 'a fatia', ko: '조각·슬라이스'},
    {es: 'a garrafa', ko: '병'}, {es: 'a lata', ko: '캔'}, {es: 'o pacote', ko: '봉지·꾸러미'}, {es: 'o par', ko: '켤레·쌍'}
  ],
  quiz: [
    {q: '"quinze"는 몇일까?', opts: ['5', '15', '50', '500'], a: 1, ex: 'cinco 5, quinze 15, cinquenta 50, quinhentos 500.'},
    {q: '45를 포르투갈어로?', opts: ['quarenta cinco', 'quatro cinco', 'quarenta e cinco', 'quarentecinco'], a: 2, ex: '십의 자리와 일의 자리를 e(그리고)로 연결해요.'},
    {q: '"meio quilo"는?', opts: ['1킬로', '2킬로', '100그램', '반 킬로'], a: 3, ex: 'meio = 절반.'},
    {q: '"세 번째 거리"를 포르투갈어로?', opts: ['a terceira rua', 'a três rua', 'a terceiro rua', 'a rua terça'], a: 0, ex: '서수 terceiro는 여성 명사 rua 앞에서 terceira.'},
    {q: '리스본 카페에서 "duas bicas"를 주문했다. 무엇일까?', opts: ['빵 두 개', '에스프레소 두 잔', '에스프레소 열두 잔', '맥주 두 잔'], a: 1, ex: 'bica는 리스본식 에스프레소. 여성명사라 dois가 아니라 duas예요.'}
  ],
  poll: {q: '여행 중 숫자를 가장 많이 듣게 되는 곳은?', opts: ['🛒 시장·마트', '🍽️ 식당 계산', '🏨 호텔 방 번호', '🚆 기차 승강장', '🚕 택시 요금']},
  write: {prompt: '시장에서 원하는 물건과 수량을 주문해 보세요.', pattern: 'Queria ___ de ___, por favor.', hint: 'um quilo, meio quilo, uma dúzia, duas garrafas…', example: 'Queria meio quilo de cerejas, por favor.'},
  dialog: { title: '동네 과일 가게에서 장보기', lines: [
    {who: 'npc', es: 'Bom dia, o que vai ser?', ko: '안녕하세요, 뭘 드릴까요?'},
    {who: 'me', opts: [
      {es: 'Somos quatro.', ko: '네 명이에요.', ok: false, why: '식당 인원을 말하는 표현이에요.'},
      {es: 'O primeiro andar.', ko: '2층(한국식)이요.', ok: false, why: '과일 가게에서 층수를 말하네요.'},
      {es: 'Bom dia. Um quilo de maçãs, por favor.', ko: '안녕하세요. 사과 1킬로 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Aqui tem. Mais alguma coisa?', ko: '여기 있습니다. 더 필요한 거 있으세요?'},
    {who: 'me', opts: [
      {es: 'Sim, meio quilo de uvas.', ko: '네, 포도 반 킬로요.', ok: true},
      {es: 'Sim, cem quilos de uvas.', ko: '네, 포도 100킬로요.', ok: false, why: '100킬로는 여행자에게 너무 많아요! cem = 100.'}
    ]},
    {who: 'npc', es: 'Muito bem. São três euros e vinte.', ko: '좋아요. 3유로 20센트입니다.'},
    {who: 'me', opts: [
      {es: 'Trinta euros? É muito caro!', ko: '30유로요? 너무 비싸요!', ok: false, why: 'três(3)와 trinta(30)를 혼동했어요.'},
      {es: 'Aqui tem cinco euros.', ko: '여기 5유로요.', ok: true},
      {es: 'Quantos quer?', ko: '몇 개 원하세요?', ok: false, why: '그건 상인이 하는 질문이에요.'}
    ]},
    {who: 'npc', es: 'Obrigada. O seu troco: um euro e oitenta.', ko: '감사합니다. 거스름돈 1유로 80센트입니다.'}
  ]}
});

/* ===== 7. 시간과 날짜 ===== */
window.VAMOS.chapters.push({
  id: 'times', part: 'basics', no: 7, emoji: '🕰️',
  ko: '시간과 날짜', es: 'As horas e as datas', en: 'Times & Dates',
  widget: 'clock',
  scene: '내일 포르투행 기차를 타야 하고, 알파마의 파두 공연도 예약하고 싶어요. 시각을 묻고 답하고, 요일·월·날짜와 어제·내일을 말하는 법을 익혀요.',
  goals: ['지금 몇 시인지 묻고 답할 수 있다', '요일·월·날짜를 말할 수 있다', '오늘·내일·지난주 등 시간 표현으로 일정을 말할 수 있다'],
  phrases: [
    {es: 'Que horas são?', ko: '몇 시예요?', pr: '끼 오라쉬 사웅', mk: 'qa', ans: {es: 'São três e um quarto.', ko: '3시 15분이에요.'}},
    {es: 'É uma hora.', ko: '1시예요.', pr: '에 우마 오라'},
    {es: 'São oito e meia.', ko: '8시 반이에요.', pr: '사웅 오이뚜 이 메이아'},
    {es: 'São dez menos um quarto.', ko: '10시 15분 전이에요.(9:45)', pr: '사웅 데쉬 메누즈 웅 꽈르뚜'},
    {es: 'A que horas parte o comboio?', ko: '기차가 몇 시에 출발해요?', pr: '아 끼 오라쉬 빠르뜨 우 꽁보이우', mk: 'qa', ans: {es: 'Às nove da manhã.', ko: '오전 9시에요.'}},
    {es: 'Que dia é hoje?', ko: '오늘 무슨 요일이에요?', pr: '끼 디아 에 오즈'},
    {es: 'Hoje é dia doze de outubro.', ko: '오늘은 10월 12일이에요.', pr: '오즈 에 디아 도즈 드 오뚜브루'},
    {es: 'amanhã de manhã', ko: '내일 아침', pr: '아마냥 드 마냥', mk: 'short'},
    {es: 'Segunda a sexta', ko: '월요일~금요일', pr: '스군다 아 세쉬따', mk: 'look'},
    {es: 'a semana passada', ko: '지난주', pr: '아 스마나 빠사다'},
    {es: 'O comboio chega com atraso.', ko: '기차가 지연 도착합니다.', pr: '우 꽁보이우 셰가 꽁 아뜨라주', mk: 'listen'},
    {es: 'Agora mesmo!', ko: '지금 당장!', pr: '아고라 메쥬무', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: '1시와 정오·자정만 단수예요: É uma hora, É meio-dia, É meia-noite. 나머지는 "São + 숫자 + horas"이고, 15분은 e um quarto, 30분은 e meia, "…분 전"은 다음 시각 + menos로 말해요: São dez menos dez = 9시 50분.'},
    {mk: 'lang', ko: '포르투갈어 요일은 월요일부터 금요일까지 segunda-feira(둘째 날)~sexta-feira(여섯째 날)처럼 숫자로 셉니다. 일요일(domingo)을 한 주의 첫날로 세던 옛 교회 전통 때문이에요. 요일·월 이름은 소문자로 써요.'},
    {mk: 'culture', ko: '기차·공연 시간은 24시간제(20h30)로 표기돼요. 포르투갈의 점심은 보통 12시 반~14시, 저녁은 20시 전후로 스페인보다 조금 이른 편이에요. 파두 하우스 공연은 저녁 식사와 함께 9시 넘어 시작하는 곳이 많아요.'}
  ],
  vocab: [
    {es: 'a hora', ko: '시간·시각'}, {es: 'o minuto', ko: '분'}, {es: 'o dia', ko: '날·하루'},
    {es: 'a semana', ko: '주'}, {es: 'o mês', ko: '달·월'}, {es: 'o ano', ko: '해·년'},
    {es: 'a manhã', ko: '아침·오전'}, {es: 'a tarde', ko: '오후'}, {es: 'a noite', ko: '밤'},
    {es: 'o fim de semana', ko: '주말'}, {es: 'o horário', ko: '시간표'}
  ],
  quiz: [
    {q: '"São quatro e meia."는 몇 시?', opts: ['4:15', '4:30', '4:45', '3:30'], a: 1, ex: 'e meia = 30분.'},
    {q: '1:00을 올바르게 말한 것은?', opts: ['São uma hora.', 'É umas horas.', 'É uma hora.', 'São a uma.'], a: 2, ex: '1시만 단수: É uma hora.'},
    {q: '"São sete menos um quarto."는?', opts: ['7:15', '7:45', '6:15', '6:45'], a: 3, ex: '7시 15분 전 = 6시 45분.'},
    {q: '"내일 아침"은 포르투갈어로?', opts: ['amanhã de manhã', 'ontem à noite', 'hoje à tarde', 'a manhã passada'], a: 0, ex: 'amanhã(내일) + de manhã(아침에).'},
    {q: '역 전광판에 "Atrasado"가 떴다. 의미는?', opts: ['정시', '지연', '취소', '탑승 중'], a: 1, ex: 'atraso = 지연. 운행 취소는 Suprimido로 표시돼요.'}
  ],
  poll: {q: '여행 중 나는 어떤 타입?', opts: ['🌅 아침형 (8시 전 출발)', '☀️ 느긋한 오전형', '🌇 오후 활동형', '🌙 밤이 진짜 여행 (파두 공연!)', '🛌 낮잠 필수']},
  write: {prompt: '내일 일정을 시간과 함께 써 보세요.', pattern: 'Amanhã às ___ vou ___.', hint: '시간(dez, três e meia…) + 할 일(visitar, comer…)', example: 'Amanhã às dez vou visitar a Torre de Belém.'},
  dialog: { title: '산타 아폴로니아역 매표소에서 시간 확인', lines: [
    {who: 'npc', es: 'Boa tarde. Para onde vai?', ko: '안녕하세요. 어디 가세요?'},
    {who: 'me', opts: [
      {es: 'Hoje é segunda-feira.', ko: '오늘은 월요일이에요.', ok: false, why: '목적지를 물었는데 요일을 답했어요.'},
      {es: 'Para o Porto. A que horas parte o próximo comboio?', ko: '포르투요. 다음 기차는 몇 시에 출발해요?', ok: true},
      {es: 'São três horas.', ko: '3시예요.', ok: false, why: '목적지를 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Parte às cinco e um quarto e chega às oito e cinco.', ko: '5시 15분에 출발해서 8시 5분에 도착해요.'},
    {who: 'me', opts: [
      {es: 'Às cinco menos um quarto?', ko: '4시 45분이요?', ok: false, why: 'e um quarto(15분 후)와 menos um quarto(15분 전)를 혼동했어요.'},
      {es: 'Perfeito. E amanhã de manhã há comboios?', ko: '좋아요. 그럼 내일 아침에도 기차 있어요?', ok: true}
    ]},
    {who: 'npc', es: 'Sim, amanhã há um às oito e outro às dez.', ko: '네, 내일 8시에 하나, 10시에 하나 있어요.'},
    {who: 'me', opts: [
      {es: 'A semana passada, por favor.', ko: '지난주 걸로 주세요.', ok: false, why: '과거의 기차표는 살 수 없어요!'},
      {es: 'Amanhã é domingo.', ko: '내일은 일요일이에요.', ok: false, why: '어떤 기차로 할지 선택해야 해요.'},
      {es: 'Um bilhete para amanhã às dez, por favor.', ko: '내일 10시 표 한 장 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Aqui tem. Linha três. Boa viagem!', ko: '여기 있습니다. 3번 승강장이에요. 좋은 여행 되세요!'}
  ]}
});
