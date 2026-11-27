/* Language pack — Portuguese (European Portuguese, destination: Portugal) */
(function(){
const U=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezasseis','dezassete','dezoito','dezanove'];
const T={2:'vinte',3:'trinta',4:'quarenta',5:'cinquenta',6:'sessenta',7:'setenta',8:'oitenta',9:'noventa'};
const H={1:'cento',2:'duzentos',3:'trezentos',4:'quatrocentos',5:'quinhentos',6:'seiscentos',7:'setecentos',8:'oitocentos',9:'novecentos'};
function num(n){
  if(n<20) return U[n];
  if(n<100){ const t=Math.floor(n/10), u=n%10; return T[t]+(u?' e '+U[u]:''); }
  if(n===100) return 'cem';
  if(n<1000){ const h=Math.floor(n/100), r=n%100; return H[h]+(r?' e '+num(r):''); }
  const k=Math.floor(n/1000), r=n%1000; const head=(k===1?'mil':num(k)+' mil');
  if(!r) return head;
  return head+((r<100||r%100===0)?' e ':' ')+num(r);
}
/* hours are feminine (a hora): uma, duas … ; 12 → meio-dia */
const HW=['','uma','duas','três','quatro','cinco','seis','sete','oito','nove','dez','onze','meio-dia'];
const head=hh=> hh===12?'É meio-dia': hh===1?'É uma':`São ${HW[hh]}`;
function time(h,m){ let hh=h, mm=m, menos=false; if(m>30){ hh=h%12+1; mm=60-m; menos=true; }
  if(mm===0) return hh===12?'É meio-dia':hh===1?'É uma hora':`São ${HW[hh]} horas`;
  return `${head(hh)} ${menos?'menos':'e'} ${mm===15?'um quarto':mm===30?'meia':num(mm)}`; }
const priceWords=(e,c)=>`${num(e)} ${e===1?'euro':'euros'}${c?` e ${num(c)}`:''}`;
const fmt=(e,c)=>`${e},${String(c).padStart(2,'0')} €`;
const QW=['','um quarteirão','dois quarteirões','três quarteirões','quatro quarteirões'];
const dest=c=> c==='Porto' ? 'o Porto' : c;

window.LANG = {
  site:'travel_portuguese', code:'pt', ko:'포르투갈어', en:'Portuguese', ttsBase:'pt',
  voices:[{code:'pt-PT',label:'🇵🇹 포르투갈 발음',hello:'Olá, tudo bem?'},{code:'pt-BR',label:'🇧🇷 브라질 발음',hello:'Oi, tudo bem?'}],
  ui:{ name:'Passaporte', accentName:'Vamos lá!', heroFromTo:'공항에서 파스텔 드 나타 카페까지',
    parts:['Antes de partir','O essencial','A caminho','Vida social','Viagem segura','À mesa!'],
    icons:'Ícones do livro', map:'Mapa da viagem', vocab:'Vocabulário', wall:'O mural da turma', myPassport:'O meu passaporte',
    panel:'Painel da turma', dict:'Dicionário', roomCode:'Código da turma', dictEx:'casa de banho', stamp:'CARIMBADO', passport:'PASSAPORTE', mrz:'VAMOSLA',
    like:'Boa!', welcome:'Bem-vindo/a', askName:'Escreva o seu nome:', cheers:['Perfeito!','Muito bem!','Força!'], chars:'á à â ã é ê í ó ô õ ú ç',
    footer:'다인원격평생교육직업학원 HR 성인 외국어 프로그램', book:'포르투갈어 여행회화 33개 장면 — 연습 문장·설명은 다인에듀 수업용으로 새로 작성되었습니다.' },
  w:{
    world:{ title:'🗺️ 포르투갈어 세계 지도 — 가고 싶은 나라 투표 & 수도 퀴즈', voteQ:'이번 과정에서 가장 가 보고 싶은 나라·지역을 눌러 투표하세요', quizQ:'수도 퀴즈 — 이 나라의 수도는?', quizLabel:'수도 퀴즈 순위', topLabel:'가고 싶은 나라 TOP',
      regions:{eu:'유럽',sa:'남미',af:'아프리카',as:'아시아'},
      places:[['PT','🇵🇹','Portugal','포르투갈','Lisboa','eu'],['BR','🇧🇷','Brasil','브라질','Brasília','sa'],['AO','🇦🇴','Angola','앙골라','Luanda','af'],['MZ','🇲🇿','Moçambique','모잠비크','Maputo','af'],['CV','🇨🇻','Cabo Verde','카보베르데','Praia','af'],['GW','🇬🇼','Guiné-Bissau','기니비사우','Bissau','af'],['ST','🇸🇹','São Tomé e Príncipe','상투메 프린시페','São Tomé','af'],['GQ','🇬🇶','Guiné Equatorial','적도기니 (공용어 중 하나)',null,'af'],['TL','🇹🇱','Timor-Leste','동티모르','Díli','as'],['MO','🇲🇴','Macau','마카오 (중국 특별행정구)',null,'as']],
      stat:{title:'포르투갈어 사용 인구 (어림값)', pct:80, big:'2.6억', lines:['<b style="color:#c8553d">■</b> 브라질 화자가 약 80%','<b style="color:#e3a03a">■</b> 포르투갈 약 1천만 명 + 아프리카·아시아','<span class="muted">사용 인구 약 2억 6천만 명 · 9개국 공용어(CPLP)</span>']} },
    pron:{ chart:[['a (강세)','casa','아'],['e (약세)','pequeno','거의 묵음 (쁘께누)'],['o (끝)','obrigado','우'],['ã','maçã','앙 (콧소리)'],['ão','pão','아웅 (콧소리)'],['õe','limões','오잉 (콧소리)'],['lh','olho','ㄹ+ㅣ (올류)'],['nh','vinho','ㄴ+ㅣ (비뉴)'],['ç','praça','ㅅ'],['ch','chave','쉬'],['j','janela','ㅈ (부드러운 zh)'],['s (끝)','dois','쉬 (포르투갈식)'],['r (사이)','caro','ㄹ (한 번 튕김)'],['rr / r (처음)','carro','ㅎ (목 뒤에서 긁는 r)'],['x','caixa','쉬'],['h','hotel','묵음']],
      note:'포르투갈식은 약한 모음을 삼키고 끝의 s를 "쉬"로, 브라질식은 모음을 또렷하게 발음해요.',
      pairs:[['avó','avô'],['pão','pau'],['caro','carro'],['mão','mau'],['pais','país'],['cão','com'],['vinho','vinha'],['sim','sem'],['bolo','bola'],['casa','caça']] },
    grammar:{ title:'🧩 동사 변화표 — 빈칸 채우기',
      table:{head:['','ser','estar','ter','ir','querer','poder'], rows:[['eu','sou','estou','tenho','vou','quero','posso'],['tu','és','estás','tens','vais','queres','podes'],['ele / ela / você','é','está','tem','vai','quer','pode'],['nós','somos','estamos','temos','vamos','queremos','podemos'],['eles / elas / vocês','são','estão','têm','vão','querem','podem']]},
      note:'포르투갈에서 <b>tu</b>는 친한 사이, 존칭 <b>o senhor / a senhora</b>·<b>você</b>는 3인칭 형태를 씁니다. 브라질에서는 tu 대신 você를 주로 써요.',
      qs:[{s:'Eu ___ da Coreia.',a:'sou',w:['és','é','somos'],ko:'저는 한국 출신이에요.',tag:'ser'},{s:'Onde ___ a casa de banho?',a:'está',w:['estou','estás','estão'],ko:'화장실이 어디에 있나요?',tag:'estar'},{s:'O senhor ___ um quarto livre?',a:'tem',w:['tenho','tens','temos'],ko:'빈 방 있으세요?',tag:'ter'},{s:'Amanhã nós ___ a Sintra.',a:'vamos',w:['vou','vai','vão'],ko:'내일 우리는 신트라에 가요.',tag:'ir'},{s:'Eu ___ um café, por favor.',a:'quero',w:['queres','quer','querem'],ko:'커피 한 잔 원해요.',tag:'querer'},{s:'___ (tu) falar mais devagar?',a:'Podes',w:['Posso','Pode','Podem'],ko:'더 천천히 말해 줄 수 있어?',tag:'poder'},{s:'Nós ___ cansados.',a:'estamos',w:['estou','está','estão'],ko:'우리는 피곤해요.',tag:'estar'},{s:'Quantos anos ___ (tu)?',a:'tens',w:['tenho','tem','têm'],ko:'너 몇 살이야?',tag:'ter'},{s:'Eles ___ estudantes.',a:'são',w:['sou','é','somos'],ko:'그들은 학생이에요.',tag:'ser'},{s:'Para onde ___ o senhor?',a:'vai',w:['vou','vais','vamos'],ko:'어디 가세요?',tag:'ir'},{s:'A senhora ___ pagar com cartão.',a:'pode',w:['posso','podes','podem'],ko:'카드로 결제하셔도 돼요.',tag:'poder'},{s:'Nós ___ uma mesa para dois.',a:'queremos',w:['quero','queres','quer'],ko:'우리는 2인 테이블을 원해요.',tag:'querer'}] },
    numbers:{ num, note:'16·17·19는 포르투갈 <b>dezasseis·dezassete·dezanove</b>, 브라질 dezesseis·dezessete·dezenove. 1·2는 여성형 uma·duas가 있어요.' },
    clock:{ time, h24:false, q:'Que horas são?', note:'1시·정오는 단수(É uma / É meio-dia), …분 전은 "다음 시각 + menos"예요.', days:[['월','segunda-feira'],['화','terça-feira'],['수','quarta-feira'],['목','quinta-feira'],['금','sexta-feira'],['토','sábado'],['일','domingo']] },
    timetable:{ title:'🚉 출발 안내판 읽기 — Partidas', board:'PARTIDAS · Lisboa Oriente', head:['HORA','DESTINO','LINHA','ESTADO'], st:{ok:'Pontual',late:'Atrasado',cancel:'Suprimido'},
      cities:['Porto','Coimbra','Braga','Faro','Aveiro','Évora','Guimarães','Tomar','Sintra','Beja'],
      qTime:c=>({q:`A que horas parte o comboio para ${dest(c)}?`,ko:`${c}행 기차는 몇 시에 출발해요?`}), qPlat:c=>({q:`De que linha parte o comboio para ${dest(c)}?`,ko:`${c}행 기차는 몇 번 승강장에서 출발해요?`}), qStat:c=>({q:`Qual é o estado do comboio para ${dest(c)}?`,ko:`${c}행 기차의 상태는?`}),
      sayTime:(c,hm)=>`O comboio para ${dest(c)} parte às ${hm}.`, sayPlat:n=>`Parte da linha ${num(n)}.`, plat:n=>`Linha ${n}`,
      look:'<b class="notranslate">Partidas</b> 출발 · <b class="notranslate">Chegadas</b> 도착 · <b class="notranslate">Linha</b> 승강장 · <b class="notranslate">Atrasado</b> 지연 · <b class="notranslate">Suprimido</b> 운행 취소' },
    map:{ here:'Está aqui', instrTitle:'Indicações', straight:n=>`Siga em frente ${QW[n]}.`, turn:left=>`Vire à ${left?'esquerda':'direita'}.`, more:n=>`Continue mais ${QW[n]}.`, arrived:'Já chegou!',
      places:['o museu','o banco','a farmácia','o hotel','a igreja','o mercado','a estação','o restaurante','os correios','o parque','o café','o hospital'],
      hints:[['em frente','직진'],['à esquerda','왼쪽'],['à direita','오른쪽'],['o quarteirão','블록']] },
    price:{ titleQ:'Quanto custa?', items:[['👕','a t-shirt'],['👟','os ténis'],['🧣','o cachecol'],['🕶️','os óculos de sol'],['📚','o livro'],['🐓','o galo de Barcelos'],['🍷','o vinho do Porto'],['🫒','o azeite'],['🐟','as conservas de sardinha'],['🧲','o íman']],
      round(it){ const pl=/^(os|as) /.test(it[1]); const e=1+Math.floor(Math.random()*95), c=[0,0,50,20,95,75][Math.floor(Math.random()*6)];
        const o=mkOpts(fmt(e,c),()=>fmt(Math.max(1,e+[10,-10,1,-1,20][Math.floor(Math.random()*5)]),[0,50,20,c][Math.floor(Math.random()*4)]));
        return {q:(pl?'Quanto custam ':'Quanto custa ')+it[1]+'?', line:`${it[1][0].toUpperCase()+it[1].slice(1)} ${pl?'custam':'custa'} ${priceWords(e,c)}.`, opts:o.opts, a:o.a}; } },
    feelings:{ q:'Como está hoje?', note:'(남성 -o / 여성 -a)', feels:['Estou contente','Estou entusiasmado/a','Estou cansado/a','Estou nervoso/a','Estou tranquilo/a','Estou confuso/a','Tenho fome','Estou apaixonado/a por Portugal'], say:f=>f.replace(/\/a/g,''),
      opinQ:'O que acha?', opins:[['Um café depois de cada refeição é essencial.','식사 후 에스프레소 한 잔은 필수다.'],['O pastel de nata é melhor com canela.','에그타르트는 계피를 뿌려야 더 맛있다.'],['É melhor viajar sozinho/a.','혼자 여행하는 게 더 좋다.']], agree:['Concordo.','Depende.','Não concordo.'] },
    weather:{ q:'Como está o tempo?', items:['Está sol.','Está calor.','Está frio.','Está a chover.','Está a nevar.','Está vento.','Está nublado.','Há trovoada.','Há nevoeiro.'], cities:['Lisboa','Porto','Faro','Coimbra','Braga','Évora','Serra da Estrela'] },
    signs:{ items:['Saída de emergência','Perigo','Entrada proibida','Urgência','Esquadra da polícia','Casas de banho','Proibido fumar','Empurrar','Puxar','Farmácia de serviço','Fechado','Aberto','Perdidos e achados','Informações'] },
    body:{ q:'O que lhe dói?', patient:'Paciente', pattern:'Dói-me + 신체 부위', parts:[['a cabeça','Dói-me a cabeça.'],['a garganta','Dói-me a garganta.'],['o peito','Dói-me o peito.'],['o estômago','Dói-me o estômago.'],['o braço','Dói-me o braço.'],['a mão','Dói-me a mão.'],['a perna','Dói-me a perna.'],['o joelho','Dói-me o joelho.'],['o pé','Dói-me o pé.'],['o tornozelo','Dói-me o tornozelo.']] },
    menu:{ wtitle:'오늘의 메뉴(Menu do dia) 주문하기', title:'MENU DO DIA', sub:'Pão, bebida e café incluídos', price:12.5, priceLabel:'12,50 €', cur:n=>n.toFixed(0)+' €',
      courses:[{key:'Sopas',ko:'수프'},{key:'Pratos',ko:'메인 요리'},{key:'Sobremesas',ko:'디저트'},{key:'Bebidas',ko:'음료'}],
      items:{Sopas:[['Caldo verde','케일·감자 수프와 초리소'],['Sopa de legumes','채소 수프'],['Creme de abóbora','단호박 크림 수프'],['Sopa de peixe','생선 수프']],Pratos:[['Bacalhau à Brás','감자채·달걀과 볶은 대구'],['Sardinhas assadas','숯불 정어리구이'],['Arroz de marisco','해산물 국물 밥'],['Bitoque','달걀 프라이 얹은 스테이크']],Sobremesas:[['Pastel de nata','에그타르트'],['Arroz doce','계피 뿌린 쌀 푸딩'],['Baba de camelo','캐러멜 무스'],['Fruta da época','제철 과일']],Bebidas:[['Água mineral','생수'],['Vinho verde','비뉴 베르드(가벼운 화이트 와인)'],['Imperial','작은 잔 생맥주'],['Sumo de laranja','오렌지 주스']]},
      order:(ci,name)=>`${['Para começar','Como prato principal','Para sobremesa','Para beber'][ci]}, queria ${name[0].toLowerCase()+name.slice(1)}.`, thanks:'Obrigado.',
      waiter:[['O que vão querer?','뭘 드시겠어요?'],['A conta, por favor.','계산서 주세요.']] }
  }
};
})();
