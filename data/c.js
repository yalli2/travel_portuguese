window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 19. 사람 만나기 ───────── */
window.VAMOS.chapters.push({
  id: 'meeting', part: 'social', no: 19, emoji: '🤝',
  ko: '사람 만나기', es: 'Conhecer pessoas', en: 'Meeting People',
  scene: '리스본 알파마 지구의 호스텔 공용 주방에서 다른 여행자를 처음 만났습니다. 인사하고, 이름·출신·직업을 주고받으며 자연스럽게 대화를 이어가 보세요.',
  goals: ['상황에 맞게 인사하고 작별 인사하기', '이름·출신·나이·직업 묻고 답하기', 'tu(반말)와 o senhor / a senhora(존댓말) 구분해 쓰기'],
  phrases: [
    {es: 'Olá! Tudo bem?', ko: '안녕! 잘 지내?', pr: '올라! 뚜두 바잉', mk: 'short'},
    {es: 'Bom dia.', ko: '좋은 아침이에요. (오전 인사)', pr: '봉 디아'},
    {es: 'Como te chamas?', ko: '이름이 뭐예요? (친근하게)', pr: '꼬무 뜨 샤마시', mk: 'qa', ans: {es: 'Chamo-me Minji. E tu?', ko: '저는 민지예요. 당신은요?'}},
    {es: 'Muito prazer.', ko: '만나서 반갑습니다.', pr: '무이뚜 쁘라제르', mk: 'short'},
    {es: 'De onde és?', ko: '어디서 왔어요?', pr: '드 옹드 에시', mk: 'qa', ans: {es: 'Sou da Coreia do Sul, de Seul.', ko: '한국 서울에서 왔어요.'}},
    {es: 'O que fazes na vida?', ko: '무슨 일 하세요?', pr: '우 끄 파즈시 나 비다', mk: 'listen'},
    {es: 'Trabalho numa empresa de informática.', ko: 'IT 회사에서 일해요.', pr: '뜨라발류 누마 잉쁘레자 드 잉푸르마띠까'},
    {es: 'Quantos anos tens?', ko: '몇 살이에요?', pr: '꽌뚜시 아누시 따잉시', mk: 'listen'},
    {es: 'És casado / casada?', ko: '결혼했어요? (남/여)', pr: '에시 까자두 / 까자다'},
    {es: 'Apresento-te a minha amiga Rita.', ko: '내 친구 히타를 소개할게.', pr: '아쁘르젠뚜뜨 아 미냐 아미가 히따'},
    {es: 'Até logo!', ko: '나중에 봐요! (가벼운 작별)', pr: '아떼 로구', mk: 'short'},
    {es: 'Senhor / Senhora / Menina', ko: '~씨, ~님 (남성 / 여성 / 젊은 여성)', pr: '스뇨르 / 스뇨라 / 므니나', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '포르투갈에서 친구·또래에게는 tu(동사도 tens, és 같은 2인칭)를, 처음 보는 어른이나 공식적인 자리에서는 o senhor / a senhora + 3인칭(tem, é)을 씁니다. 브라질에서는 você가 일상적인 "너/당신"이지만, 포르투갈에서 você를 직접 부르면 딱딱하게 들릴 수 있어요.'},
    {mk: 'culture', ko: '포르투갈에서는 친구의 친구처럼 가볍게 소개받은 사이라도 여성과는 양 볼에 한 번씩 볼 인사(dois beijinhos)를 하는 경우가 많아요. 남성끼리는 보통 악수, 비즈니스 자리에서는 남녀 모두 악수가 기본이에요.'},
    {mk: 'lang', ko: '"감사합니다"는 말하는 사람의 성별에 따라 달라요. 남성은 Obrigado, 여성은 Obrigada. 참고로 "성(姓)"은 포르투갈에서 o apelido, 브라질에서 o sobrenome라고 해요.'}
  ],
  vocab: [
    {es: 'o nome', ko: '이름'}, {es: 'o apelido', ko: '성 (포르투갈)'}, {es: 'a idade', ko: '나이'},
    {es: 'o trabalho', ko: '일, 직업'}, {es: 'o estudante / a estudante', ko: '학생'}, {es: 'a família', ko: '가족'},
    {es: 'o irmão', ko: '형제'}, {es: 'a filha', ko: '딸'}, {es: 'o filho', ko: '아들'},
    {es: 'o país', ko: '나라'}, {es: 'a cidade', ko: '도시'}, {es: 'o amigo / a amiga', ko: '친구'}
  ],
  quiz: [
    {q: '처음 만난 나이 많은 호텔 지배인에게 이름을 물을 때 가장 알맞은 표현은?', opts: ['Como te chamas?', 'Como se chama?', 'Então, pá, quem és?', 'Quem és tu?'], a: 1, ex: '어른·공식 상황에서는 3인칭 형태(se chama)가 정중해요.'},
    {q: '"De onde és?"에 대한 알맞은 대답은?', opts: ['Tenho trinta anos.', 'Chamo-me Jun.', 'Sou da Coreia.', 'Sou professor.'], a: 2, ex: '출신을 물었으니 "Sou de + 나라"로 답해요. de + a Coreia = da Coreia.'},
    {q: '여성인 내가 "감사합니다"라고 말할 때?', opts: ['Obrigado.', 'Obrigados.', 'Obrigadas.', 'Obrigada.'], a: 3, ex: '여성 화자는 -a로 끝나는 Obrigada를 써요.'},
    {q: '"O que fazes na vida?"는 무엇을 묻는 질문일까요?', opts: ['직업', '나이', '취미', '주소'], a: 0, ex: '"인생에서 뭘 하니?", 즉 무슨 일을 하는지 묻는 표현이에요.'},
    {q: '"Tenho 28 anos."의 뜻은?', opts: ['28일에 떠나요.', '저는 28살이에요.', '28년째 일해요.', '형제가 28명이에요.'], a: 1, ex: '포르투갈어도 나이를 ter(가지다) 동사로 말해요.'}
  ],
  poll: {q: '여행지에서 처음 만난 사람과 대화를 시작할 때 가장 먼저 꺼내는 주제는?', opts: ['🌍 어디서 왔는지', '🗺️ 여행 코스', '🍽️ 맛집 정보', '💼 하는 일', '⚽ 스포츠·취미']},
  write: {prompt: '나를 소개하는 문장을 써 보세요. 이름·출신·직업 중 두 가지 이상을 넣어 보세요.', pattern: 'Chamo-me ___ e sou de ___.', hint: '직업은 "Sou + 직업" 또는 "Trabalho em + 장소"로 붙여요.', example: 'Chamo-me Jiho e sou de Busan. Sou enfermeira.'},
  dialog: {title: '호스텔 주방에서 첫 만남', lines: [
    {who: 'npc', es: 'Olá! Sou o Tiago. E tu, como te chamas?', ko: '안녕! 난 치아구야. 너는 이름이 뭐야?'},
    {who: 'me', opts: [
      {es: 'Tenho vinte e cinco anos.', ko: '나는 25살이야.', ok: false, why: '이름을 물었는데 나이로 답했어요.'},
      {es: 'Chamo-me Sora. Muito prazer!', ko: '난 소라야. 반가워!', ok: true},
      {es: 'Adeus, Tiago!', ko: '잘 가, 치아구!', ok: false, why: '만나자마자 작별 인사는 어색해요.'}
    ]},
    {who: 'npc', es: 'Igualmente! De onde és?', ko: '나도 반가워! 어디서 왔어?'},
    {who: 'me', opts: [
      {es: 'Sou da Coreia do Sul. E tu?', ko: '한국에서 왔어. 너는?', ok: true},
      {es: 'Estou muito bem, obrigada.', ko: '아주 잘 지내, 고마워.', ok: false, why: '안부가 아니라 출신을 물었어요.'}
    ]},
    {who: 'npc', es: 'Eu sou do Porto. E o que fazes na vida?', ko: '나는 포르투 출신이야. 너는 무슨 일 해?'},
    {who: 'me', opts: [
      {es: 'Trabalho no Porto com a minha família.', ko: '포르투에서 가족이랑 일해.', ok: false, why: '포르투는 치아구의 고향이지 내 이야기가 아니에요.'},
      {es: 'Gosto muito de bacalhau.', ko: '나는 바칼라우를 정말 좋아해.', ok: false, why: '직업 질문에 음식 취향으로 답했어요.'},
      {es: 'Sou designer gráfica. E tu?', ko: '그래픽 디자이너야. 너는?', ok: true}
    ]},
    {who: 'npc', es: 'Sou professor de música. Bem, vou jantar. Até logo!', ko: '나는 음악 선생님이야. 자, 저녁 먹으러 갈게. 나중에 봐!'},
    {who: 'me', opts: [
      {es: 'Bom dia, Tiago!', ko: '좋은 아침, 치아구!', ok: false, why: '헤어지는 저녁 상황에는 작별 인사가 맞아요.'},
      {es: 'Até logo, Tiago! Bom apetite!', ko: '나중에 봐, 치아구! 맛있게 먹어!', ok: true}
    ]}
  ]}
});

/* ───────── 20. 관심사 ───────── */
window.VAMOS.chapters.push({
  id: 'interests', part: 'social', no: 20, emoji: '🎨',
  ko: '관심사', es: 'Interesses', en: 'Interests',
  scene: '리스본의 언어교환 모임에 참석했습니다. 취미·음악(파두!)·영화·책 이야기를 나누며 공통 관심사를 찾아보세요.',
  goals: ['gostar de로 좋아하는 것·싫어하는 것 말하기', '여가 시간에 하는 일 묻고 답하기', '음악·영화·책 취향 표현하기'],
  phrases: [
    {es: 'O que gostas de fazer nos tempos livres?', ko: '여가 시간에 뭐 하는 걸 좋아해?', pr: '우 끄 고시따시 드 파제르 누시 뗑뿌시 리브르시', mk: 'qa', ans: {es: 'Gosto de ler e de fazer caminhadas.', ko: '책 읽기랑 걷기 여행을 좋아해.'}},
    {es: 'Adoro fado.', ko: '파두를 정말 좋아해.', pr: '아도루 파두'},
    {es: 'Não gosto muito.', ko: '별로 안 좋아해.', pr: '나웅 고시뚜 무이뚜', mk: 'short'},
    {es: 'Que tipo de música ouves?', ko: '어떤 음악 들어?', pr: '끄 띠뿌 드 무지까 오브시', mk: 'listen'},
    {es: 'Tocas algum instrumento?', ko: '악기 연주해?', pr: '또까시 알궁 인시뜨루멘뚜', mk: 'qa', ans: {es: 'Sim, toco um pouco de guitarra.', ko: '응, 기타를 조금 쳐.'}},
    {es: 'Já viste algum filme português?', ko: '포르투갈 영화 본 적 있어?', pr: '자 비시뜨 알궁 필므 뿌르뚜게시'},
    {es: 'Quem é o teu escritor favorito?', ko: '좋아하는 작가가 누구야?', pr: '까잉 에 우 떼우 이시끄리또르 파부리뚜'},
    {es: 'Eu também.', ko: '나도 그래. (긍정에 동의)', pr: '에우 땅바잉', mk: 'short'},
    {es: 'Eu também não.', ko: '나도 아니야. (부정에 동의)', pr: '에우 땅바잉 나웅', mk: 'short'},
    {es: 'Bilheteira', ko: '매표소', pr: '빌례떼이라', mk: 'look'},
    {es: 'VP – Versão Portuguesa', ko: '포르투갈어 더빙판 (영화관 표시)', pr: '베 뻬 – 브르사웅 뿌르뚜게자', mk: 'look'},
    {es: 'Apetece-te ir a um concerto?', ko: '콘서트 갈래?', pr: '아쁘떼스뜨 이르 아 웅 꽁세르뚜'}
  ],
  tips: [
    {mk: 'lang', ko: 'gostar는 "나는 ~를 좋아한다"를 그대로 Eu gosto de ~ 로 말하고, 대상 앞에 de를 꼭 붙여요. 관사와 만나면 de + o = do, de + a = da가 됩니다. 예) Gosto do Porto. / Gosto da praia. / Gosto de ler.'},
    {mk: 'culture', ko: '포르투갈 영화관은 외국 영화를 원어 그대로, 포르투갈어 자막(legendas)을 붙여 상영하는 것이 기본이에요. 애니메이션·어린이 영화만 VP(Versão Portuguesa, 더빙)로 따로 표시하니, 상영표에서 VP 여부를 확인하세요.'},
    {mk: 'culture', ko: '파두(fado)는 유네스코 인류무형문화유산으로 등재된 포르투갈의 애절한 노래예요. 리스본 알파마·바이후 알투의 casa de fados에서 식사와 함께 들을 수 있는데, 노래하는 동안에는 대화를 멈추고 조용히 듣는 것이 예의입니다.'}
  ],
  vocab: [
    {es: 'os tempos livres', ko: '여가 시간'}, {es: 'o passatempo', ko: '취미'}, {es: 'a música', ko: '음악'},
    {es: 'o cinema', ko: '영화관, 영화'}, {es: 'o filme', ko: '영화 한 편'}, {es: 'o livro', ko: '책'},
    {es: 'o romance', ko: '장편 소설'}, {es: 'o concerto', ko: '콘서트'}, {es: 'a guitarra portuguesa', ko: '포르투갈 기타 (파두 반주 악기)'},
    {es: 'o teatro', ko: '연극, 극장'}, {es: 'a fotografia', ko: '사진'}, {es: 'o voluntariado', ko: '자원봉사'}
  ],
  quiz: [
    {q: '"나는 포르투를 좋아해"를 바르게 쓴 것은?', opts: ['Gosto o Porto.', 'Gosto do Porto.', 'Me gusta o Porto.', 'Gosto ao Porto.'], a: 1, ex: 'gostar 뒤에는 de가 필요해요. de + o Porto = do Porto.'},
    {q: '친구: "Não gosto de futebol." — "나도 안 좋아해"라고 맞장구치려면?', opts: ['Eu também.', 'Eu sim.', 'Eu também não.', 'Adoro.'], a: 2, ex: '부정문에 동의할 때는 Eu também não를 써요.'},
    {q: '포르투갈 영화관에서 외국 영화는 보통 어떻게 상영할까요?', opts: ['모두 포르투갈어 더빙', '자막 없이 원어만', '영어 자막만', '원어 + 포르투갈어 자막'], a: 3, ex: '자막 상영이 기본이고, 어린이 영화만 VP(더빙)로 따로 표시해요.'},
    {q: '"Tocas algum instrumento?"에 알맞은 대답은?', opts: ['Sim, toco piano.', 'Sim, jogo ténis.', 'Sim, leio romances.', 'Sim, vou ao cinema.'], a: 0, ex: '악기를 연주하다는 tocar를 써요.'},
    {q: '"Adoro"의 뉘앙스로 가장 알맞은 것은?', opts: ['조금 좋아한다', '정말 좋아한다', '싫어한다', '관심 없다'], a: 1, ex: 'adorar는 gostar보다 강한 "아주 좋아하다"예요.'}
  ],
  poll: {q: '포르투갈 여행에서 가장 체험해 보고 싶은 문화 활동은?', opts: ['🎶 파두 공연', '🎸 라이브 음악 바', '🎬 현지 영화관', '🏛️ 아줄레주 박물관 투어', '📚 포르투 렐루 서점 탐방', '🤝 자원봉사']},
  write: {prompt: '좋아하는 것과 좋아하지 않는 것을 하나씩 써 보세요.', pattern: 'Gosto de ___, mas não gosto de ___.', hint: '관사가 붙으면 de + o = do, de + a = da: Gosto do cinema. 동사는 원형 그대로: Gosto de dançar.', example: 'Gosto do cinema coreano, mas não gosto de filmes de terror.'},
  dialog: {title: '언어교환 모임에서 취미 이야기', lines: [
    {who: 'npc', es: 'E o que gostas de fazer nos tempos livres?', ko: '여가 시간엔 뭐 하는 걸 좋아해?'},
    {who: 'me', opts: [
      {es: 'Gosto muito de fotografia.', ko: '사진 찍는 걸 아주 좋아해.', ok: true},
      {es: 'Trabalho num banco.', ko: '은행에서 일해.', ok: false, why: '취미가 아니라 직업을 말했어요.'},
      {es: 'Gosto muito fotografia.', ko: '(문법 오류)', ok: false, why: 'gostar 뒤에는 de가 꼭 필요해요: gosto de fotografia.'}
    ]},
    {who: 'npc', es: 'Que bom! Eu também. E que música ouves?', ko: '좋다! 나도야. 음악은 뭐 들어?'},
    {who: 'me', opts: [
      {es: 'Vejo filmes de ação.', ko: '액션 영화를 봐.', ok: false, why: '음악 질문에 영화로 답했어요.'},
      {es: 'Ouço K-pop e um pouco de fado.', ko: 'K팝이랑 파두를 조금 들어.', ok: true}
    ]},
    {who: 'npc', es: 'Fado? A sério? Eu acho um bocado triste, sinceramente.', ko: '파두? 정말? 솔직히 난 좀 슬픈 것 같아.'},
    {who: 'me', opts: [
      {es: 'Eu também não gosto de fotografia.', ko: '나도 사진 안 좋아해.', ok: false, why: '대화 주제와 맞지 않고 앞의 말과도 모순이에요.'},
      {es: 'Pois eu adoro! É triste, mas muito bonito.', ko: '난 정말 좋던데! 슬프지만 아주 아름다워.', ok: true},
      {es: 'Eu também não. Estou a brincar!', ko: '나도 아니야. 농담이야!', ok: false, why: '방금 파두를 듣는다고 했으니 앞뒤가 안 맞아요.'}
    ]},
    {who: 'npc', es: 'Está bem, está bem. Olha, no sábado há um concerto no Coliseu. Apetece-te ir?', ko: '알았어. 근데 토요일에 콜리제우에서 콘서트가 있는데 갈래?'},
    {who: 'me', opts: [
      {es: 'Sim, toco no Coliseu.', ko: '응, 나 콜리제우에서 연주해.', ok: false, why: '초대에 대한 답이 아니에요.'},
      {es: 'Sim, apetece-me muito! A que horas é?', ko: '응, 정말 가고 싶어! 몇 시야?', ok: true}
    ]}
  ]}
});

/* ───────── 21. 감정과 의견 ───────── */
window.VAMOS.chapters.push({
  id: 'feelings', part: 'social', no: 21, emoji: '😊',
  ko: '감정과 의견', es: 'Sentimentos e opiniões', en: 'Feelings & Opinions',
  widget: 'feelings',
  scene: '하루 종일 신트라의 궁전과 정원을 걸어 다닌 뒤, 함께 투어한 사람들과 카페에서 오늘 기분과 감상을 나눕니다. 감정과 의견을 정확하게 표현해 보세요.',
  goals: ['estar + 형용사로 지금 기분 말하기', 'ter 표현(배고픔·추위·졸림 등) 쓰기', '의견을 묻고 동의·반대하기'],
  phrases: [
    {es: 'Como estás?', ko: '기분 어때? / 어떻게 지내?', pr: '꼬무 이시따시', mk: 'qa', ans: {es: 'Um bocado cansado, mas contente.', ko: '조금 피곤하지만 기분은 좋아.'}},
    {es: 'Estou muito feliz.', ko: '정말 행복해.', pr: '이시또 무이뚜 펠리시'},
    {es: 'Estou cansado / cansada.', ko: '피곤해. (남/여)', pr: '이시또 깐사두 / 깐사다'},
    {es: 'Tenho fome.', ko: '배고파.', pr: '떼뉴 포므', mk: 'short'},
    {es: 'Tenho frio / calor.', ko: '추워. / 더워.', pr: '떼뉴 프리우 / 깔로르'},
    {es: 'Estou um pouco preocupado.', ko: '조금 걱정돼.', pr: '이시또 웅 뽀꾸 쁘리오꾸빠두'},
    {es: 'O que achaste?', ko: '어땠어? (감상 묻기)', pr: '우 끄 아샤시뜨', mk: 'qa', ans: {es: 'Achei incrível!', ko: '정말 대단했어!'}},
    {es: 'Acho que tens razão.', ko: '네 말이 맞는 것 같아.', pr: '아슈 끄 따잉시 하자웅'},
    {es: 'Não concordo.', ko: '동의하지 않아.', pr: '나웅 꽁꼬르두', mk: 'listen'},
    {es: 'Que pena!', ko: '안됐다! / 아쉽다!', pr: '끄 뻬나', mk: 'short'},
    {es: 'Que fixe!', ko: '멋지다! / 좋다! (포르투갈 구어)', pr: '끄 피시', mk: 'short'},
    {es: 'Tanto faz.', ko: '난 상관없어.', pr: '딴뚜 파시', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '지금의 기분·상태는 estar로 말해요(Estou triste). 반면 배고픔·목마름·추위·더위·졸림·무서움은 ter + 명사로 표현합니다: Tenho sede(목말라), Tenho sono(졸려), Tenho medo(무서워).'},
    {mk: 'lang', ko: '형용사는 말하는 사람의 성별에 맞춰요. 남성은 cansado·contente, 여성은 cansada·contente. feliz·triste·contente처럼 -e, -z로 끝나는 말은 그대로 씁니다. "멋지다!"는 포르투갈에서 Que fixe!, 브라질에서는 Que legal!이라고 해요.'},
    {mk: 'culture', ko: '포르투갈 사람들의 정서를 대표하는 단어가 saudade예요. 멀리 있는 사람·장소·지나간 시간을 향한 애틋한 그리움을 뜻하죠. "Tenho saudades de casa."(집이 그리워)처럼 일상에서도 자주 써요.'}
  ],
  vocab: [
    {es: 'a alegria', ko: '기쁨'}, {es: 'a tristeza', ko: '슬픔'}, {es: 'o medo', ko: '두려움'},
    {es: 'o sono', ko: '졸음, 잠'}, {es: 'a sede', ko: '목마름'}, {es: 'a fome', ko: '배고픔'},
    {es: 'a opinião', ko: '의견'}, {es: 'o problema', ko: '문제'}, {es: 'a saudade', ko: '그리움'},
    {es: 'a surpresa', ko: '놀람'}, {es: 'o stress', ko: '스트레스'}
  ],
  quiz: [
    {q: '"나 졸려"를 포르투갈어로?', opts: ['Estou sono.', 'Sou sono.', 'Tenho sono.', 'Faço sono.'], a: 2, ex: '졸림은 ter + sono로 표현해요.'},
    {q: '여성 화자가 "나 피곤해"라고 할 때?', opts: ['Estou cansada.', 'Sou cansado.', 'Tenho cansada.', 'Estou cansado.'], a: 0, ex: '지금 상태는 estar, 여성은 -a 형태예요.'},
    {q: '"Não concordo."의 뜻은?', opts: ['잘 모르겠어.', '상관없어.', '정말 좋아.', '동의하지 않아.'], a: 3, ex: 'concordar = 동의하다.'},
    {q: '친구가 기차를 놓쳤다고 할 때 알맞은 반응은?', opts: ['Que fixe!', 'Que pena!', 'Adoro!', 'Tanto faz.'], a: 1, ex: '안타까운 소식에는 Que pena!'},
    {q: '"Tenho saudades de casa."의 뜻은?', opts: ['집에 가기 싫어.', '집이 너무 작아.', '집이 그리워.', '집을 샀어.'], a: 2, ex: 'saudade = 그리움. 포르투갈 정서를 대표하는 단어예요.'}
  ],
  poll: {q: '지금 이 순간, 여러분의 기분은?', opts: ['😄 Feliz (행복)', '😌 Tranquilo/a (편안)', '😴 Cansado/a (피곤)', '🤩 Entusiasmado/a (설렘)', '😰 Nervoso/a (긴장)', '🤔 Confuso/a (헷갈림)']},
  write: {prompt: '오늘 기분과 그 이유를 한 문장으로 써 보세요.', pattern: 'Hoje estou ___ porque ___.', hint: 'porque(왜냐하면) 뒤에는 완전한 문장을 써요.', example: 'Hoje estou contente porque é sexta-feira.'},
  dialog: {title: '신트라 투어 후 카페에서 감상 나누기', lines: [
    {who: 'npc', es: 'Uf, que dia! Como estás?', ko: '휴, 대단한 하루였어! 기분 어때?'},
    {who: 'me', opts: [
      {es: 'Sou cansado.', ko: '(문법 오류)', ok: false, why: '일시적인 상태는 ser가 아니라 estar를 써요.'},
      {es: 'Estou cansado, mas muito contente.', ko: '피곤하지만 아주 기분 좋아.', ok: true}
    ]},
    {who: 'npc', es: 'Eu também. O que achaste do Palácio da Pena?', ko: '나도. 페나 궁전은 어땠어?'},
    {who: 'me', opts: [
      {es: 'Tenho fome.', ko: '배고파.', ok: false, why: '감상을 물었는데 상태만 말했어요.'},
      {es: 'Não concordo.', ko: '동의하지 않아.', ok: false, why: '상대가 의견을 말한 게 아니라 질문했어요.'},
      {es: 'Achei impressionante! Tão colorido!', ko: '정말 인상적이었어! 색이 정말 화려하더라!', ok: true}
    ]},
    {who: 'npc', es: 'Pois é. Mas, para mim, o museu foi um bocado aborrecido.', ko: '맞아. 근데 나한텐 박물관이 좀 지루했어.'},
    {who: 'me', opts: [
      {es: 'Não concordo, eu gostei muito.', ko: '난 생각이 달라, 난 아주 좋았어.', ok: true},
      {es: 'Que fixe! É aborrecido.', ko: '멋지다! 지루해.', ok: false, why: '감탄과 내용이 서로 맞지 않아요.'}
    ]},
    {who: 'npc', es: 'Bem, cada um tem a sua opinião. Pedimos alguma coisa? Tenho imensa sede.', ko: '뭐, 각자 생각이 있지. 뭐 시킬까? 너무 목말라.'},
    {who: 'me', opts: [
      {es: 'Tanto faz, tu és cansado.', ko: '상관없어, 너는 피곤한 사람이야.', ok: false, why: '무례하고 문법도 틀렸어요.'},
      {es: 'Sim, eu também tenho sede. Duas limonadas!', ko: '응, 나도 목말라. 레모네이드 두 잔!', ok: true}
    ]}
  ]}
});

/* ───────── 22. 외출·약속 ───────── */
window.VAMOS.chapters.push({
  id: 'goingout', part: 'social', no: 22, emoji: '🌃',
  ko: '외출·약속', es: 'Sair à noite', en: 'Going Out',
  scene: '리스본에서 사귄 현지 친구가 오늘 밤 함께 나가자고 합니다. 갈 곳을 정하고, 초대에 응하거나 거절하고, 만날 시간과 장소를 약속해 보세요.',
  goals: ['오늘 밤 갈 만한 곳 묻기', '초대하고, 수락·거절하기', '만날 시간과 장소 정하기'],
  phrases: [
    {es: 'O que há para fazer esta noite?', ko: '오늘 밤 뭐 할 만한 거 있어?', pr: '우 끄 아 빠라 파제르 에시따 노이뜨'},
    {es: 'Onde se pode ir beber um copo?', ko: '한잔하러 어디 갈 수 있어?', pr: '옹드 스 뽀드 이르 브베르 웅 꼬뿌'},
    {es: 'Queres sair comigo esta noite?', ko: '오늘 밤 나랑 나갈래?', pr: '께르시 사이르 꾸미구 에시따 노이뜨', mk: 'qa', ans: {es: 'Claro! A que horas?', ko: '물론이지! 몇 시에?'}},
    {es: 'Adorava!', ko: '정말 좋아! (초대 수락)', pr: '아두라바', mk: 'short'},
    {es: 'Desculpa, não posso.', ko: '미안, 못 가.', pr: '디시꿀빠, 나웅 뽀수', mk: 'short'},
    {es: 'Encontramo-nos às nove?', ko: '9시에 만날까?', pr: '잉꽁뜨라무누시 아시 노브', mk: 'qa', ans: {es: 'Melhor às dez, pode ser?', ko: '10시가 더 좋아, 괜찮아?'}},
    {es: 'Onde nos encontramos?', ko: '어디서 만날까?', pr: '옹드 누시 잉꽁뜨라무시'},
    {es: 'Vemo-nos à saída do metro.', ko: '지하철 출구에서 보자.', pr: '베무누시 아 사이다 두 메뜨루'},
    {es: 'Vou chegar um bocadinho atrasado.', ko: '나 조금 늦을 것 같아.', pr: '보 시가르 웅 부까디뉴 아뜨라자두'},
    {es: 'Entrada livre', ko: '무료 입장', pr: '엔뜨라다 리브르', mk: 'look'},
    {es: 'Tens planos para o fim de semana?', ko: '주말에 계획 있어?', pr: '따잉시 쁠라누시 빠라 우 핑 드 스마나', mk: 'listen'},
    {es: 'Esta é por minha conta.', ko: '이번 건 내가 살게.', pr: '에시따 에 뿌르 미냐 꽁따', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '리스본의 바이후 알투(Bairro Alto)와 포르투의 갈레리아스 거리는 밤 10시 이후에야 붐비기 시작해요. 좁은 골목에 잔을 들고 서서 이야기하는 풍경이 유명하고, 클럽은 자정이 넘어야 분위기가 올라옵니다. 저녁 식사는 보통 8시 전후로 스페인보다는 이른 편이에요.'},
    {mk: 'lang', ko: '유럽 포르투갈어는 대명사를 동사 뒤에 하이픈으로 붙이는 경우가 많아요: Encontramo-nos(우리 만나자), Vemo-nos(보자). 브라질에서는 A gente se encontra? / A gente se vê처럼 앞에 둡니다. 약속이 정해지면 "Combinado!"(그렇게 하자!)라고 말해요.'},
    {mk: 'culture', ko: '친구끼리는 돌아가며 한 잔씩 사는 일이 흔하고, 그럴 때 "Esta é por minha conta."(이번엔 내가 낼게)라고 해요. 리스본에서는 작은 잔에 담긴 체리 리큐어 ginjinha를 가볍게 한 잔 하는 것도 즐거운 경험이에요.'}
  ],
  vocab: [
    {es: 'o bar', ko: '바'}, {es: 'a discoteca', ko: '클럽, 나이트'}, {es: 'o concerto', ko: '콘서트'},
    {es: 'a festa', ko: '파티, 축제'}, {es: 'a entrada', ko: '입장권; 입구'}, {es: 'o encontro', ko: '만남, 약속'},
    {es: 'os planos', ko: '계획'}, {es: 'a noite', ko: '밤'}, {es: 'o fim de semana', ko: '주말'},
    {es: 'o convite', ko: '초대'}, {es: 'a fila', ko: '줄 (대기열)'}
  ],
  quiz: [
    {q: '"9시에 만날까?"를 포르투갈어로?', opts: ['Encontramo-nos às nove?', 'Somos às nove?', 'Temos as nove?', 'Vamos nove?'], a: 0, ex: 'encontrar-se = 만나다. 유럽식으로 대명사를 뒤에 붙여요.'},
    {q: '초대를 정중하게 거절하는 표현은?', opts: ['Adorava!', 'Esta é por minha conta.', 'Desculpa, não posso.', 'Claro que sim!'], a: 2, ex: 'Desculpa(미안해) + não posso(할 수 없어).'},
    {q: '"Entrada livre" 표지판의 뜻은?', opts: ['출입 금지', '입구 없음', '자유석', '무료 입장'], a: 3, ex: 'livre는 "자유로운, 무료의"라는 뜻이에요.'},
    {q: '친구가 "Esta é por minha conta."라고 했다면?', opts: ['나를 파티에 초대했다', '자기가 계산하겠다는 뜻', '나를 기다리겠다', '늦는다는 뜻'], a: 1, ex: 'por minha conta = 내 계산으로, 즉 "내가 낼게".'},
    {q: '"Onde nos encontramos?"에 알맞은 대답은?', opts: ['Às dez.', 'Sim, gosto.', 'Na Praça do Comércio.', 'Desculpa.'], a: 2, ex: '장소를 물었으니 장소로 답해요.'}
  ],
  poll: {q: '포르투갈 도시에서 보내고 싶은 밤은?', opts: ['🍷 바이후 알투 바 투어', '🎶 파두 하우스', '💃 클럽', '🌅 전망대 야경 산책', '🎭 극장·공연', '🛏️ 일찍 자기']},
  write: {prompt: '친구를 초대하는 문장을 써 보세요. 활동과 시간을 넣어 보세요.', pattern: 'Queres ___ comigo ___?', hint: '시간: esta noite(오늘 밤), no sábado(토요일에), amanhã(내일)', example: 'Queres ir a um concerto comigo no sábado?'},
  dialog: {title: '현지 친구와 오늘 밤 약속 잡기', lines: [
    {who: 'npc', es: 'Olha, tens planos para esta noite?', ko: '야, 오늘 밤 계획 있어?'},
    {who: 'me', opts: [
      {es: 'Não, nada. Porquê?', ko: '아니, 없어. 왜?', ok: true},
      {es: 'Desculpa, são nove horas.', ko: '미안, 9시야.', ok: false, why: '질문과 상관없는 대답이에요.'}
    ]},
    {who: 'npc', es: 'Há um concerto de jazz no centro. Queres vir?', ko: '시내에서 재즈 공연이 있어. 같이 갈래?'},
    {who: 'me', opts: [
      {es: 'Entrada livre.', ko: '무료 입장.', ok: false, why: '표지판 문구지, 초대에 대한 대답이 아니에요.'},
      {es: 'Esta é por minha conta, o jazz.', ko: '재즈는 내가 살게.', ok: false, why: '초대받은 쪽이 갑자기 한턱낸다는 건 흐름에 맞지 않아요.'},
      {es: 'Adorava! A que horas começa?', ko: '정말 좋아! 몇 시에 시작해?', ok: true}
    ]},
    {who: 'npc', es: 'Às onze. Encontramo-nos às dez e meia para beber um copo antes?', ko: '11시. 그 전에 한잔하게 10시 반에 만날까?'},
    {who: 'me', opts: [
      {es: 'Não concordo com o jazz.', ko: '재즈에 동의하지 않아.', ok: false, why: '약속 시간 제안에 맞지 않는 반응이에요.'},
      {es: 'Combinado! Onde nos encontramos?', ko: '좋아! 어디서 만날까?', ok: true}
    ]},
    {who: 'npc', es: 'À saída do metro Baixa-Chiado. Não chegues atrasado!', ko: '바이샤-시아두 지하철역 출구에서. 늦지 마!'},
    {who: 'me', opts: [
      {es: 'Até logo, encontramo-nos amanhã?', ko: '나중에 봐, 내일 만날까?', ok: false, why: '방금 오늘 밤 약속을 잡았어요.'},
      {es: 'Fica descansado! Até às dez e meia.', ko: '걱정 마! 10시 반에 봐.', ok: true}
    ]}
  ]}
});

/* ───────── 23. 로맨스 ───────── */
window.VAMOS.chapters.push({
  id: 'romance', part: 'social', no: 23, emoji: '💌',
  ko: '로맨스', es: 'Romance', en: 'Romance',
  scene: '포르투 도우루 강변을 함께 걷는 투어에서 마음이 잘 맞는 사람을 만났습니다. 예의 바르게 커피를 제안하고, 칭찬하고, 거절할 때도 상대를 존중하는 표현을 익혀 보세요.',
  goals: ['정중하게 커피·식사 제안하기', '칭찬과 호감 표현하기', '부드럽게 거절하고 거절 받아들이기'],
  phrases: [
    {es: 'Apetece-te tomar um café?', ko: '커피 한잔할래?', pr: '아쁘떼스뜨 뚜마르 웅 까페', mk: 'qa', ans: {es: 'Sim, adorava.', ko: '응, 좋아.'}},
    {es: 'Posso convidar-te para jantar?', ko: '저녁 대접해도 될까?', pr: '뽀수 꽁비다르뜨 빠라 잔따르'},
    {es: 'Gosto de ti.', ko: '너 좋아. (호감)', pr: '고시뚜 드 띠', mk: 'short'},
    {es: 'Tens um sorriso lindo.', ko: '미소가 정말 예뻐.', pr: '따잉시 웅 수히주 린두'},
    {es: 'Gosto muito de estar contigo.', ko: '너랑 있으면 정말 즐거워.', pr: '고시뚜 무이뚜 드 이시따르 꽁띠구'},
    {es: 'Dás-me o teu número?', ko: '번호 알려줄래?', pr: '다시므 우 떼우 누므루', mk: 'qa', ans: {es: 'Prefiro seguir-te no Instagram.', ko: '차라리 인스타 팔로우할게.'}},
    {es: 'Obrigada, mas tenho namorado.', ko: '고맙지만 남자친구가 있어요.', pr: '오브리가다, 마시 떼뉴 나무라두', mk: 'listen'},
    {es: 'Não, obrigado. Não estou interessado.', ko: '아니요, 괜찮아요. 관심 없어요.', pr: '나웅, 오브리가두. 나웅 이시또 인뜨르사두', mk: 'listen'},
    {es: 'Eu percebo, não faz mal.', ko: '이해해, 괜찮아.', pr: '에우 뻬르세부, 나웅 파시 말'},
    {es: 'Tenho saudades tuas.', ko: '보고 싶어.', pr: '떼뉴 사우다드시 뚜아시'},
    {es: 'Adoro-te.', ko: '정말 좋아해. / 사랑해.', pr: '아도루뜨', mk: 'short'},
    {es: 'querido / querida / meu amor', ko: '자기야 / 내 사랑 (애칭)', pr: '끄리두 / 끄리다 / 메우 아모르', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '"Amo-te"(사랑해)는 아주 진지하고 무게 있는 고백이라 아껴 쓰는 편이에요. 연인·가족 사이 일상에서는 "Gosto muito de ti", "Adoro-te"를 더 자주 씁니다. 브라질에서는 Te amo를 비교적 편하게 말해요.'},
    {mk: 'lang', ko: '"보고 싶어"는 포르투갈에서 Tenho saudades tuas, 브라질에서는 Estou com saudade de você라고 해요. "이해해"는 포르투갈에서 percebo, 브라질에서는 entendo를 더 많이 씁니다.'},
    {mk: 'culture', ko: '포르투갈 사람들은 첫 만남에서 비교적 차분하고 예의 바른 편이에요. 가게 주인이 손님을 querida(아가씨, 자기)라고 부르는 일도 있으니 너무 놀라지 마세요. 상대가 거절하면 깔끔하게 받아들이는 것이 기본 매너입니다.'}
  ],
  vocab: [
    {es: 'o encontro', ko: '데이트, 만남'}, {es: 'o casal', ko: '커플'}, {es: 'o namorado', ko: '남자친구'},
    {es: 'a namorada', ko: '여자친구'}, {es: 'o beijo', ko: '키스, 볼 인사'}, {es: 'o abraço', ko: '포옹'},
    {es: 'o amor', ko: '사랑'}, {es: 'o sorriso', ko: '미소'}, {es: 'o coração', ko: '마음, 심장'},
    {es: 'o casamento', ko: '결혼, 결혼식'}
  ],
  quiz: [
    {q: '"너랑 있으면 즐거워"에 가장 가까운 표현은?', opts: ['Não estou interessado.', 'Gosto muito de estar contigo.', 'Desculpa, não posso.', 'Tenho saudades tuas.'], a: 1, ex: 'estar contigo = 너와 함께 있다.'},
    {q: '"Tenho saudades tuas."의 뜻은?', opts: ['보고 싶어.', '너를 잊었어.', '조금만 기다려.', '배고파.'], a: 0, ex: 'ter saudades de alguém = 누군가를 그리워하다.'},
    {q: '데이트 제안을 정중하게 거절하는 표현은?', opts: ['Adorava!', 'Adoro-te.', 'Obrigada, mas tenho namorado.', 'Dás-me o teu número?'], a: 2, ex: '감사 표현 + 이유로 부드럽게 거절해요.'},
    {q: '"Amo-te"에 대한 설명으로 알맞은 것은?', opts: ['가볍게 쓰는 인사', '친구에게 매일 쓰는 말', '가게 직원에게 쓰는 감사 인사', '아주 진지한 사랑 고백'], a: 3, ex: '포르투갈에서는 무게 있는 말이라 Gosto muito de ti를 더 자주 써요.'},
    {q: '상대가 거절했을 때 매너 있는 반응은?', opts: ['Porque não?', 'Eu percebo, não faz mal.', 'Que fixe!', 'Adoro-te.'], a: 1, ex: '"이해해, 괜찮아"로 존중을 표현해요.'}
  ],
  poll: {q: '여행지에서 새로운 사람과 친해지기 가장 좋은 장소는?', opts: ['☕ 카페', '🏨 호스텔 라운지', '🚶 워킹 투어', '🍷 와인 바', '🗣️ 언어교환 모임']},
  write: {prompt: '여행에서 만난 친구에게 남길 다정한 메시지를 써 보세요.', pattern: 'Gosto muito de estar contigo. ___', hint: 'Tomamos um café amanhã? / Tenho saudades tuas. 등을 붙여 보세요.', example: 'Gosto muito de estar contigo. Tomamos um café amanhã?'},
  dialog: {title: '여행 친구에게 커피 제안하기', lines: [
    {who: 'npc', es: 'Bem, a visita guiada acabou. Que rápido!', ko: '자, 가이드 투어 끝났네. 정말 빠르다!'},
    {who: 'me', opts: [
      {es: 'Amo-te, meu amor.', ko: '사랑해, 내 사랑.', ok: false, why: '방금 만난 사이에 너무 갑작스러워요.'},
      {es: 'Pois é. Olha, apetece-te tomar um café?', ko: '그러게. 저기, 커피 한잔할래?', ok: true}
    ]},
    {who: 'npc', es: 'Boa! Conheço um sítio muito giro aqui perto.', ko: '좋아! 근처에 정말 예쁜 곳을 알아.'},
    {who: 'me', opts: [
      {es: 'Perfeito! Vamos.', ko: '완벽해! 가자.', ok: true},
      {es: 'Não, obrigado. Não estou interessado.', ko: '아니요, 관심 없어요.', ok: false, why: '내가 제안해 놓고 거절하는 셈이에요.'}
    ]},
    {who: 'npc', es: 'És muito simpático. Gostei muito de hoje.', ko: '너 정말 좋은 사람이다. 오늘 정말 즐거웠어.'},
    {who: 'me', opts: [
      {es: 'Não gosto de ti.', ko: '난 너 별로야.', ok: false, why: '호감 표현에 대한 무례한 반응이에요.'},
      {es: 'Desculpa, não posso.', ko: '미안, 못 해.', ok: false, why: '칭찬에 대한 답이 아니에요.'},
      {es: 'Eu também. Dás-me o teu número para combinarmos outro dia?', ko: '나도. 다음에 또 보게 번호 줄래?', ok: true}
    ]},
    {who: 'npc', es: 'Claro, aponta: nove, um, dois… Manda mensagem!', ko: '물론이지, 적어: 9, 1, 2… 연락해!'},
    {who: 'me', opts: [
      {es: 'Mando-te mensagem esta noite! Até breve.', ko: '오늘 밤에 연락할게! 곧 보자.', ok: true},
      {es: 'Obrigado, mas tenho namorada.', ko: '고맙지만 여자친구가 있어.', ok: false, why: '번호를 달라고 한 건 나였으니 앞뒤가 안 맞아요.'}
    ]}
  ]}
});

/* ───────── 24. 종교와 문화 ───────── */
window.VAMOS.chapters.push({
  id: 'beliefs', part: 'social', no: 24, emoji: '⛪',
  ko: '종교와 문화', es: 'Crenças e cultura', en: 'Beliefs & Culture',
  scene: '5월 순례 기간에 포르투갈의 성지 파티마(Fátima)에 도착했습니다. 촛불 행렬을 지켜보며 현지인과 종교·전통·문화 차이에 대해 서로 존중하며 이야기 나눠 보세요.',
  goals: ['종교·신념을 묻고 정중하게 답하기', '문화 차이와 관습에 대해 묻기', '축제·전통에 관심 표현하기'],
  phrases: [
    {es: 'É religioso / religiosa?', ko: '종교가 있으세요? (남/여)', pr: '에 흘리지오주 / 흘리지오자', mk: 'qa', ans: {es: 'Não muito, mas respeito todas as crenças.', ko: '별로요, 하지만 모든 신념을 존중해요.'}},
    {es: 'Sou budista / católico / protestante.', ko: '저는 불교 / 가톨릭 / 개신교 신자예요.', pr: '소 부디시따 / 까똘리꾸 / 쁘루뜨시딴뜨'},
    {es: 'Não sou religioso.', ko: '종교가 없어요.', pr: '나웅 소 흘리지오주'},
    {es: 'Aqui é costume…?', ko: '여기서는 ~하는 게 관습인가요?', pr: '아끼 에 꾸시뚜므', mk: 'short'},
    {es: 'Posso entrar na igreja?', ko: '성당에 들어가도 되나요?', pr: '뽀수 엔뜨라르 나 이그레자'},
    {es: 'Pode-se acender uma vela?', ko: '초를 켜도 되나요?', pr: '뽀드스 아센데르 우마 벨라', mk: 'qa', ans: {es: 'Sim, ali, ao lado da capela.', ko: '네, 저기 예배당 옆에서요.'}},
    {es: 'Silêncio, por favor', ko: '정숙해 주세요', pr: '실렌시우, 뿌르 파보르', mk: 'look'},
    {es: 'Pede-se vestuário adequado', ko: '단정한 복장을 부탁드립니다', pr: '뻬드스 브시뚜아리우 아드꽈두', mk: 'look'},
    {es: 'Desculpe, não sabia.', ko: '죄송해요, 몰랐어요.', pr: '디시꿀프, 나웅 사비아', mk: 'short'},
    {es: 'O que se celebra hoje?', ko: '오늘은 무슨 날이에요?', pr: '우 끄 스 셀르브라 오즈', mk: 'listen'},
    {es: 'É um lugar sagrado.', ko: '신성한 장소예요.', pr: '에 웅 루가르 사그라두'},
    {es: 'Na Coreia celebramos o Chuseok.', ko: '한국에서는 추석을 기념해요.', pr: '나 꼬레이아 셀르브라무시 우 추석'}
  ],
  tips: [
    {mk: 'culture', ko: '파티마는 1917년 성모 발현 이야기로 알려진 세계적인 가톨릭 순례지예요. 5월 13일과 10월 13일 전후에는 수많은 순례자가 모이고, 전날 밤에는 촛불을 든 행렬(procissão das velas)이 열려요. 기도하는 사람들 앞에서는 조용히, 사진도 조심스럽게 찍으세요.'},
    {mk: 'culture', ko: '6월에는 성인 축제(Santos Populares)가 열려요. 리스본은 6월 12~13일 밤 성 안토니우 축제로 골목마다 정어리 굽는 연기가 가득하고, 포르투는 6월 23~24일 밤 상 조앙 축제에서 플라스틱 망치로 사람들의 머리를 톡톡 두드리는 재미있는 풍습이 있어요.'},
    {mk: 'lang', ko: '종교는 민감한 주제라 처음부터 깊게 묻기보다 "O que se celebra hoje?"처럼 축제·전통을 묻는 것으로 대화를 여는 게 자연스러워요. 낯선 어른에게는 tu 대신 3인칭(É religioso?)으로 정중하게 물어요.'}
  ],
  vocab: [
    {es: 'a religião', ko: '종교'}, {es: 'a igreja', ko: '교회, 성당'}, {es: 'a sé', ko: '대성당'},
    {es: 'a missa', ko: '미사'}, {es: 'o templo', ko: '사원, 절'}, {es: 'o costume', ko: '관습'},
    {es: 'a tradição', ko: '전통'}, {es: 'a procissão', ko: '종교 행렬'}, {es: 'a festa', ko: '축제'},
    {es: 'a crença', ko: '신념, 믿음'}, {es: 'a vela', ko: '초'}, {es: 'o santuário', ko: '성지, 성소'}
  ],
  quiz: [
    {q: '"Pede-se vestuário adequado" 안내문의 뜻은?', opts: ['입장료 있음', '사진 촬영 금지', '단정한 복장 요청', '음식물 반입 금지'], a: 2, ex: 'vestuário = 복장, adequado = 알맞은.'},
    {q: '모르고 실수했을 때 사과하는 표현은?', opts: ['Desculpe, não sabia.', 'Tanto faz.', 'Que fixe!', 'Sem flash.'], a: 0, ex: '"죄송해요, 몰랐어요."'},
    {q: '"종교가 없어요"를 포르투갈어로?', opts: ['Não tenho igreja.', 'Sou católico.', 'Não sou festa.', 'Não sou religioso.'], a: 3, ex: 'religioso/a = 종교적인, 신앙이 있는.'},
    {q: '축제 기간 현지인에게 자연스럽게 물을 수 있는 말은?', opts: ['É rico?', 'O que se celebra hoje?', 'Quantos anos tem?', 'É casado?'], a: 1, ex: '오늘 무엇을 기념하는지 묻는 열린 질문이에요.'},
    {q: '포르투 상 조앙 축제(6월 23~24일 밤)의 유명한 풍습은?', opts: ['토마토 던지기', '소 달리기', '플라스틱 망치로 머리 톡톡 치기', '물총 싸움'], a: 2, ex: '장난스럽게 머리를 두드리며 축제를 즐겨요. 숯불 정어리도 빠지지 않죠.'}
  ],
  poll: {q: '포르투갈어권 축제 중 가장 가 보고 싶은 것은?', opts: ['🕯️ 파티마 촛불 행렬', '🐟 리스본 성 안토니우 축제', '🔨 포르투 상 조앙 축제', '🎓 코임브라 대학 축제(Queima das Fitas)', '🎭 브라질 리우 카니발']},
  write: {prompt: '한국의 명절이나 전통 하나를 포르투갈어로 소개해 보세요.', pattern: 'Na Coreia celebramos ___. É uma festa ___.', hint: '형용사: familiar(가족적인), tradicional(전통적인), importante(중요한)', example: 'Na Coreia celebramos o Seollal. É uma festa muito familiar.'},
  dialog: {title: '파티마 촛불 행렬을 보며 현지인과 대화', lines: [
    {who: 'npc', es: 'É a primeira vez que vê uma procissão?', ko: '행렬 보는 거 처음이세요?'},
    {who: 'me', opts: [
      {es: 'Sim, é a primeira vez. O que se celebra hoje?', ko: '네, 처음이에요. 오늘은 무슨 날이에요?', ok: true},
      {es: 'Sim, sou a procissão.', ko: '네, 제가 행렬이에요.', ok: false, why: '의미가 통하지 않는 문장이에요.'}
    ]},
    {who: 'npc', es: 'É a peregrinação de maio, um dos dias mais importantes. No seu país há algum costume parecido?', ko: '5월 순례예요. 가장 중요한 날 중 하나죠. 당신 나라에도 비슷한 관습이 있어요?'},
    {who: 'me', opts: [
      {es: 'Pode-se acender uma vela, sem flash.', ko: '초는 켤 수 있어요, 플래시 없이.', ok: false, why: '질문과 관계없는 대답이에요.'},
      {es: 'Não muito, mas na Coreia celebramos o nascimento de Buda com lanternas.', ko: '별로요, 하지만 한국에서는 연등으로 부처님 오신 날을 기념해요.', ok: true},
      {es: 'Não me interessa o seu país.', ko: '당신 나라는 관심 없어요.', ok: false, why: '무례한 표현이에요.'}
    ]},
    {who: 'npc', es: 'Que bonito! É budista?', ko: '정말 멋지네요! 불교 신자예요?'},
    {who: 'me', opts: [
      {es: 'Não sou religioso, mas gosto muito das tradições.', ko: '종교는 없지만 전통을 아주 좋아해요.', ok: true},
      {es: 'Silêncio, por favor.', ko: '조용히 해 주세요.', ok: false, why: '대화 상대에게 갑자기 정숙을 요구하는 건 어색해요.'}
    ]},
    {who: 'npc', es: 'Então amanhã visite a Basílica, mas lembre-se: ombros tapados.', ko: '그럼 내일 대성당에 가 보세요. 단, 어깨는 가려야 해요.'},
    {who: 'me', opts: [
      {es: 'Não concordo, vou de top de alças.', ko: '동의 안 해요, 민소매로 갈 거예요.', ok: false, why: '현지 관습을 존중하지 않는 태도예요.'},
      {es: 'Obrigado pelo conselho. Vou ter isso em conta!', ko: '조언 고마워요. 꼭 기억할게요!', ok: true}
    ]}
  ]}
});

/* ───────── 25. 스포츠 ───────── */
window.VAMOS.chapters.push({
  id: 'sports', part: 'social', no: 25, emoji: '⚽',
  ko: '스포츠', es: 'Desporto', en: 'Sports',
  scene: '리스본 이스타디우 다 루스(Estádio da Luz)에서 벤피카의 축구 경기를 직관하기로 했습니다. 좋아하는 스포츠를 이야기하고, 표를 사고, 응원하며 점수를 물어보세요.',
  goals: ['좋아하는 스포츠 묻고 답하기 (jogar / fazer / ver)', '경기 표 구매하고 좌석 묻기', '응원 구호와 점수 표현하기'],
  phrases: [
    {es: 'Gostas de futebol?', ko: '축구 좋아해?', pr: '고시따시 드 푸뜨볼', mk: 'qa', ans: {es: 'Adoro! Sou do Benfica.', ko: '정말 좋아해! 난 벤피카 팬이야.'}},
    {es: 'Que desporto praticas?', ko: '무슨 운동 해?', pr: '끄 드시뽀르뚜 쁘라띠까시'},
    {es: 'Jogo ténis aos fins de semana.', ko: '주말마다 테니스를 쳐.', pr: '조구 떼니시 아우시 핑시 드 스마나'},
    {es: 'De que clube és?', ko: '어느 팀 팬이야?', pr: '드 끄 끌루브 에시', mk: 'listen'},
    {es: 'Quanto custa um bilhete?', ko: '표 한 장에 얼마예요?', pr: '꽌뚜 꾸시따 웅 빌례뜨'},
    {es: 'Quem joga?', ko: '누가 경기해?', pr: '까잉 조가', mk: 'qa', ans: {es: 'O Benfica contra o Sporting.', ko: '벤피카 대 스포르팅.'}},
    {es: 'Como está o jogo?', ko: '지금 스코어 어때?', pr: '꼬무 이시따 우 조구', mk: 'listen'},
    {es: 'Golo!', ko: '골!', pr: '골루', mk: 'short'},
    {es: 'Força, força!', ko: '힘내, 힘내!', pr: '포르사, 포르사', mk: 'short'},
    {es: 'Está empatado: um a um.', ko: '1대1 동점이야.', pr: '이시따 잉빠따두: 웅 아 웅'},
    {es: 'Bilheteira – Venda de bilhetes', ko: '매표소 – 입장권 판매', pr: '빌례떼이라 – 벤다 드 빌례뜨시', mk: 'look'},
    {es: 'Que jogaço!', ko: '정말 끝내주는 경기다!', pr: '끄 주가수'}
  ],
  tips: [
    {mk: 'lang', ko: '운동 종목에 따라 동사가 달라요. 공으로 하는 경기는 jogar(Jogo futebol), 개인 운동은 fazer(Faço ioga, Faço surf), 보는 것은 ver(Vejo o jogo)를 씁니다. 단어도 포르투갈은 desporto·ténis·golo·equipa, 브라질은 esporte·tênis·gol·time이에요.'},
    {mk: 'culture', ko: '포르투갈 축구는 벤피카·스포르팅(리스본)과 FC 포르투, 이른바 "os três grandes"(빅3)가 이끌어요. 라이벌 경기 날 경기장 근처에서 상대 팀 유니폼을 입는 건 피하세요. 대서양 쪽 나자레의 거대한 파도와 에리세이라의 서핑 해변도 유명해요.'},
    {mk: 'lang', ko: '포르투갈어 접미사 -aço는 "대단한, 엄청난"이라는 강조 의미를 더해요. jogo(경기) → jogaço(대박 경기), golo → golaço(환상적인 골).'}
  ],
  vocab: [
    {es: 'o jogo', ko: '경기'}, {es: 'a equipa', ko: '팀 (포르투갈)'}, {es: 'o jogador', ko: '선수'},
    {es: 'o estádio', ko: '경기장'}, {es: 'o bilhete', ko: '입장권'}, {es: 'o golo', ko: '골 (포르투갈)'},
    {es: 'o árbitro', ko: '심판'}, {es: 'os adeptos', ko: '팬들, 서포터'}, {es: 'o empate', ko: '무승부'},
    {es: 'a bola', ko: '공'}, {es: 'a bicicleta', ko: '자전거'}, {es: 'a prancha de surf', ko: '서핑 보드'}
  ],
  quiz: [
    {q: '"나는 축구를 해"를 바르게 쓴 것은?', opts: ['Faço futebol.', 'Jogo futebol.', 'Vejo ao futebol.', 'Sou futebol.'], a: 1, ex: '공을 쓰는 경기는 jogar를 써요.'},
    {q: '"De que clube és?"의 뜻은?', opts: ['어느 팀 팬이야?', '어느 팀이 이겼어?', '팀이 몇 개야?', '어느 경기장이야?'], a: 0, ex: 'ser de + 팀 = ~의 팬이다.'},
    {q: '"Está empatado: dois a dois."는?', opts: ['2대0으로 이기는 중', '2분 남았다', '두 팀이 떠났다', '2대2 동점'], a: 3, ex: 'empatado = 동점인.'},
    {q: '"golaço"의 의미는?', opts: ['자책골', '취소된 골', '환상적인 골', '골키퍼'], a: 2, ex: '-aço는 "엄청난"이라는 강조 접미사예요.'},
    {q: '포르투갈에서 "팀"을 뜻하는 말은?', opts: ['o time', 'a equipa', 'o adepto', 'a bola'], a: 1, ex: 'equipa는 포르투갈식, time은 브라질식이에요. adepto는 팬이에요.'}
  ],
  poll: {q: '포르투갈 여행 중 가장 해 보고 싶은 스포츠 체험은?', opts: ['⚽ 벤피카·포르투 경기 직관', '🏄 나자레·에리세이라 서핑', '🚴 해안 자전거 투어', '🎾 테니스·파델', '⛳ 알가르브 골프', '🏃 리스본 하프 마라톤']},
  write: {prompt: '내가 좋아하는 스포츠와 하는 방법(직접/관람)을 써 보세요.', pattern: 'Gosto de ___. Jogo / Faço / Vejo ___.', hint: 'jogar + 경기 / fazer + 운동 / ver + 경기', example: 'Gosto de basebol. Vejo os jogos na televisão.'},
  dialog: {title: '경기장 매표소와 관중석에서', lines: [
    {who: 'npc', es: 'Boa tarde. Diga, por favor.', ko: '안녕하세요. 말씀하세요.'},
    {who: 'me', opts: [
      {es: 'Golo, golo, golo!', ko: '골, 골, 골!', ok: false, why: '매표소에서 아직 경기 시작 전이에요.'},
      {es: 'Dois bilhetes para o jogo desta noite, por favor.', ko: '오늘 밤 경기 표 두 장 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Restam lugares na bancada norte, a quarenta euros cada um.', ko: '북쪽 스탠드 자리가 남았어요, 한 장에 40유로입니다.'},
    {who: 'me', opts: [
      {es: 'Jogo ténis.', ko: '저는 테니스를 쳐요.', ok: false, why: '표 구매 흐름에서 벗어났어요.'},
      {es: 'Muito bem. Posso pagar com cartão?', ko: '좋아요. 카드로 결제해도 되나요?', ok: true},
      {es: 'De que clube é?', ko: '어느 팀 팬이세요?', ok: false, why: '가격 안내에 대한 대답이 아니에요.'}
    ]},
    {who: 'npc', es: '(No estádio) Uau! Viste aquilo? Como está o jogo?', ko: '(경기장에서) 와! 방금 봤어? 스코어 어때?'},
    {who: 'me', opts: [
      {es: 'Está empatado: um a um.', ko: '1대1 동점이야.', ok: true},
      {es: 'Quarenta euros cada um.', ko: '한 장에 40유로.', ok: false, why: '점수를 물었는데 가격을 말했어요.'}
    ]},
    {who: 'npc', es: 'GOOOLO! Dois a um! Que golaço!', ko: '골!! 2대1! 엄청난 골이다!'},
    {who: 'me', opts: [
      {es: 'Desculpe, não sabia.', ko: '죄송해요, 몰랐어요.', ok: false, why: '골 장면에 사과는 어울리지 않아요.'},
      {es: 'Que jogaço! Força, força!', ko: '끝내주는 경기다! 힘내, 힘내!', ok: true}
    ]}
  ]}
});

/* ───────── 26. 아웃도어·날씨 ───────── */
window.VAMOS.chapters.push({
  id: 'outdoors', part: 'social', no: 26, emoji: '🏞️',
  ko: '아웃도어·날씨', es: 'Ao ar livre', en: 'Outdoors',
  widget: 'weather',
  scene: '알가르브의 해안 절벽길 "일곱 계곡 트레일(Percurso dos Sete Vales Suspensos)" 걷기를 앞두고 있어요. 관광 안내소 직원에게 코스와 날씨를 묻고, 해변·자연에서 필요한 표현까지 익혀 보세요.',
  goals: ['하이킹 코스·난이도·소요 시간 묻기', '날씨 묻고 답하기 (está / há / estar a + 동사)', '해변·자연 안전 표지 읽기'],
  phrases: [
    {es: 'Como está o tempo hoje?', ko: '오늘 날씨 어때요?', pr: '꼬무 이시따 우 뗑뿌 오즈', mk: 'qa', ans: {es: 'Está sol, mas amanhã vai chover.', ko: '맑아요, 하지만 내일은 비가 올 거예요.'}},
    {es: 'Está calor / frio.', ko: '더워요. / 추워요.', pr: '이시따 깔로르 / 프리우', mk: 'short'},
    {es: 'Está muito vento.', ko: '바람이 많이 불어요.', pr: '이시따 무이뚜 벤뚜'},
    {es: 'Está a chover.', ko: '비가 오고 있어요.', pr: '이시따 아 슈베르'},
    {es: 'Está nublado.', ko: '흐려요.', pr: '이시따 누블라두', mk: 'listen'},
    {es: 'Quanto tempo demora até ao fim do trilho?', ko: '트레일 끝까지 얼마나 걸려요?', pr: '꽌뚜 뗑뿌 드모라 아떼 아우 핑 두 뜨릴류', mk: 'qa', ans: {es: 'Cerca de três horas.', ko: '세 시간쯤이요.'}},
    {es: 'Este trilho é difícil?', ko: '이 코스 어려워요?', pr: '에시뜨 뜨릴류 에 디피실'},
    {es: 'Precisamos de um guia?', ko: '가이드가 필요한가요?', pr: '쁘르시자무시 드 웅 기아'},
    {es: 'É seguro tomar banho aqui?', ko: '여기서 수영해도 안전해요?', pr: '에 스구루 뚜마르 바뉴 아끼'},
    {es: 'Proibido tomar banho', ko: '수영(입수) 금지', pr: '쁘루이비두 뚜마르 바뉴', mk: 'look'},
    {es: 'Perigo – Arribas instáveis', ko: '위험 – 무너지기 쉬운 절벽', pr: '쁘리구 – 아히바시 인시따베이시', mk: 'look'},
    {es: 'Perdi-me.', ko: '길을 잃었어요.', pr: '뻬르디므'}
  ],
  tips: [
    {mk: 'lang', ko: '날씨는 주로 estar로 말해요: Está sol(맑아요), Está calor(더워요), Está nublado(흐려요). 안개처럼 "있다"는 há를 써요(Há nevoeiro). 지금 진행 중인 일은 포르투갈식으로 estar a + 동사원형: Está a chover(비가 와요). 브라질에서는 Está chovendo라고 해요.'},
    {mk: 'culture', ko: '알가르브 해안의 황금빛 절벽(arriba)은 아름답지만 무너질 위험이 있어 "절벽 가장자리·아래에 머물지 마세요"라는 경고판이 많아요. 해변 깃발은 초록(수영 가능), 노랑(주의: 물가에서만), 빨강(입수 금지)이니 꼭 확인하세요.'},
    {mk: 'culture', ko: '포르투갈은 대서양에 접해 있어 한여름에도 바닷물이 차가운 편이에요(특히 리스본 북쪽). 7~8월 내륙은 아주 덥고 그늘이 적으니, 트레킹은 이른 아침에 출발하고 물과 모자를 꼭 챙기세요.'}
  ],
  vocab: [
    {es: 'o tempo', ko: '날씨; 시간'}, {es: 'o sol', ko: '해'}, {es: 'a chuva', ko: '비'},
    {es: 'a neve', ko: '눈'}, {es: 'o vento', ko: '바람'}, {es: 'o nevoeiro', ko: '안개'},
    {es: 'o trilho', ko: '오솔길, 트레일'}, {es: 'a montanha', ko: '산'}, {es: 'a praia', ko: '해변'},
    {es: 'o mapa', ko: '지도'}, {es: 'a tempestade', ko: '폭풍우'}, {es: 'a arriba', ko: '해안 절벽'}
  ],
  quiz: [
    {q: '"비가 오고 있어요"를 포르투갈식으로 바르게 쓴 것은?', opts: ['Faz chuva.', 'Tem chover.', 'Está a chover.', 'É chuva.'], a: 2, ex: '포르투갈에서는 estar a + 동사원형으로 진행을 나타내요. (브라질식은 Está chovendo)'},
    {q: '해변 표지판 "Proibido tomar banho"의 뜻은?', opts: ['수영 금지', '샤워 시설', '구조대', '수영 가능'], a: 0, ex: 'proibido = 금지된, tomar banho = (바다에서) 수영하다/목욕하다.'},
    {q: '"Está nublado."는 어떤 날씨?', opts: ['맑음', '눈', '더움', '흐림'], a: 3, ex: 'nublado = 구름 낀.'},
    {q: '"트레일 끝까지 얼마나 걸려요?"', opts: ['Onde é o fim do trilho?', 'Quanto tempo demora até ao fim do trilho?', 'É seguro o trilho?', 'Como está o tempo no trilho?'], a: 1, ex: 'demorar = (시간이) 걸리다.'},
    {q: '"Perigo – Arribas instáveis" 표지판이 경고하는 것은?', opts: ['높은 파도', '수영 가능 구역', '구조대 위치', '절벽 붕괴 위험'], a: 3, ex: 'arriba = 해안 절벽, instável = 불안정한.'}
  ],
  poll: {q: '포르투갈에서 가장 해 보고 싶은 아웃도어 활동은?', opts: ['🥾 알가르브 절벽길 트레킹', '🏖️ 알가르브 해변', '🌋 아소르스 화산 호수', '🌿 마데이라 레바다(수로) 걷기', '🏄 서핑 강습', '🐬 돌고래 관찰']},
  write: {prompt: '오늘 여러분이 있는 곳의 날씨를 포르투갈어로 써 보세요.', pattern: 'Hoje está ___ e ___.', hint: 'está sol / frio / calor / nublado / muito vento, está a chover', example: 'Hoje está frio e nublado em Seul.'},
  dialog: {title: '관광 안내소에서 트레킹 정보 묻기', lines: [
    {who: 'npc', es: 'Bom dia! Bem-vindos ao posto de turismo. Em que posso ajudar?', ko: '안녕하세요! 관광 안내소에 오신 걸 환영해요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Proibido tomar banho.', ko: '수영 금지.', ok: false, why: '표지판 문구일 뿐, 질문이 아니에요.'},
      {es: 'Queremos fazer o trilho dos Sete Vales. É difícil?', ko: '일곱 계곡 트레일을 걷고 싶어요. 어려운가요?', ok: true}
    ]},
    {who: 'npc', es: 'É de dificuldade média. Há algumas subidas e descidas.', ko: '중간 난이도예요. 오르막과 내리막이 좀 있어요.'},
    {who: 'me', opts: [
      {es: 'E quanto tempo demora?', ko: '얼마나 걸려요?', ok: true},
      {es: 'Está calor na Coreia.', ko: '한국은 더워요.', ok: false, why: '대화 흐름과 관계없는 말이에요.'},
      {es: 'Perdi-me.', ko: '길을 잃었어요.', ok: false, why: '아직 출발도 안 했어요.'}
    ]},
    {who: 'npc', es: 'Cerca de três horas, só ida. Mas atenção ao tempo.', ko: '편도 세 시간쯤이요. 하지만 날씨를 조심하세요.'},
    {who: 'me', opts: [
      {es: 'Três horas, por favor.', ko: '세 시간 주세요.', ok: false, why: '시간을 주문하는 표현은 맞지 않아요.'},
      {es: 'Como vai estar o tempo à tarde?', ko: '오후 날씨는 어떨까요?', ok: true}
    ]},
    {who: 'npc', es: 'De manhã está agradável, mas à tarde vai estar muito calor e há pouca sombra no trilho.', ko: '오전엔 쾌적하지만 오후엔 아주 덥고 트레일에 그늘이 거의 없어요.'},
    {who: 'me', opts: [
      {es: 'Ótimo, saímos às duas da tarde, sem água.', ko: '좋아요, 오후 2시에 물 없이 출발할게요.', ok: false, why: '더위와 그늘 부족 경고를 무시한 위험한 계획이에요.'},
      {es: 'Então saímos cedo e levamos muita água e chapéu. Obrigado!', ko: '그럼 일찍 출발하고 물과 모자를 챙길게요. 감사합니다!', ok: true}
    ]}
  ]}
});
