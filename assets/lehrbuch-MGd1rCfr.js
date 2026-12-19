var e=(e,t,n,r,i={})=>({id:e,kind:`phrase`,ko:t,en:n,de:r,...i}),t=(e,t,n,r,i={})=>({id:e,kind:`word`,ko:t,en:n,de:r,...i}),n=`세종학당 한국어 입문`,r=`세종학당 한국어 1`,i=`세종학당 한국어 2`,a=`세종학당 한국어 3A`,o=`세종학당 한국어 3B`,s=[{id:`k1-01`,number:1,label:`1과`,book:r,title:`저는 한국 사람이에요`,titleDe:`Ich bin aus Korea`,goal:`Sich vorstellen (Name, Land, Beruf) und fragen, woher jemand kommt. Grammatik: N이에요/예요, N은/는.`,grammar:[{id:`k1-01-g1`,title:`N이에요/예요 – „sein“`,explanation:`Hängt **ohne Leerzeichen** direkt am Nomen und heißt „ist / bin / sind“. Aussage und Frage sehen gleich aus: Nur das Fragezeichen und die Satzmelodie (am Ende nach oben) machen die Frage.

Welche Form du nimmst, hängt nur vom **letzten Laut des Nomens** ab.`,rules:[{when:`Nomen endet auf Konsonant (Batchim)`,form:`이에요`,examples:`학생이에요 · 사람이에요 · 지훈이에요`},{when:`Nomen endet auf Vokal`,form:`예요`,examples:`저예요 · 리사예요 · 뭐예요?`}],examples:[{ko:`저는 학생이에요.`,en:`I’m a student.`,de:`Ich bin Student/in.`,pron:`저는 학쌩이에요`},{ko:`저는 리사예요.`,en:`I’m Lisa.`,de:`Ich bin Lisa.`},{ko:`한국 사람이에요?`,en:`Are you Korean?`,de:`Bist du Koreaner/in?`,pron:`한국 싸라미에요`}],mistakes:[{wrong:`학생예요`,right:`학생이에요`,why:`학생 endet auf ㅇ (Batchim) → 이에요`},{wrong:`리사이에요`,right:`리사예요`,why:`리사 endet auf Vokal → 예요`},{wrong:`학생 이에요`,right:`학생이에요`,why:`kein Leerzeichen vor 이에요/예요`}],unitGrammarId:`u01-ieyo`},{id:`k1-01-g2`,title:`N은/는 – das Thema`,explanation:`Markiert, **worüber** du sprichst: „Was mich betrifft, …“, „Was die Lehrerin betrifft, …“. Bei der Selbstvorstellung steht fast immer **저는**.

Wenn klar ist, um wen es geht, lässt man das Thema einfach weg: **한국 사람이에요.** (Ich bin Koreaner.)`,rules:[{when:`Nomen endet auf Konsonant (Batchim)`,form:`은`,examples:`선생님은 · 여러분은 · 쯔엉은`},{when:`Nomen endet auf Vokal`,form:`는`,examples:`저는 · 친구는 · 리사 씨는`}],examples:[{ko:`저는 한국 사람이에요.`,en:`I’m Korean.`,de:`Ich bin Koreaner/in.`,pron:`저는 한국 싸라미에요`},{ko:`선생님은 한국 사람이에요.`,en:`The teacher is Korean.`,de:`Die Lehrerin ist Koreanerin.`,pron:`선생니믄 한국 싸라미에요`},{ko:`리사 씨는 미국 사람이에요.`,en:`Lisa is American.`,de:`Lisa ist Amerikanerin.`,pron:`리사 씨는 미국 싸라미에요`}],mistakes:[{wrong:`저은`,right:`저는`,why:`저 endet auf Vokal → 는`},{wrong:`선생님는`,right:`선생님은`,why:`선생님 endet auf ㅁ → 은`},{wrong:`리사 씨은`,right:`리사 씨는`,why:`씨 endet auf Vokal → nach 씨 immer 는`}],unitGrammarId:`u01-eun-neun`},{id:`k1-01-g3`,title:`Satzbau: A은/는 B이에요/예요`,explanation:`Mit diesem einen Muster stellst du dich und andere vor. Du tauschst nur die Teile aus, der Bau bleibt gleich. **Land + 사람** ist die Nationalität: 중국 사람 = Chinese/Chinesin, 독일 사람 = Deutsche/r.

Fragen: **어느 나라 사람이에요?** (Aus welchem Land?) · **이름이 뭐예요?** (Wie heißt du?) · Ja-Antwort mit **네, …**`,pattern:{parts:[`Wer?`,`+ 은/는`,`Was?`,`+ 이에요/예요`],examples:[[`저`,`는`,`중국 사람`,`이에요`],[`저`,`는`,`리사`,`예요`],[`쯔엉 씨`,`는`,`학생`,`이에요`],[`선생님`,`은`,`한국 사람`,`이에요`]]},examples:[{ko:`어느 나라 사람이에요?`,en:`Which country are you from?`,de:`Aus welchem Land kommst du?`,pron:`어느 나라 사라미에요`},{ko:`저는 독일 사람이에요.`,en:`I’m from Germany.`,de:`Ich komme aus Deutschland.`,pron:`저는 독일 싸라미에요`},{ko:`네, 저는 학생이에요.`,en:`Yes, I’m a student.`,de:`Ja, ich bin Student.`,pron:`네 저는 학쌩이에요`}]},{id:`k1-01-g4`,title:`Begrüßen: drei Höflichkeitsstufen`,explanation:`Koreanisch unterscheidet, mit wem du sprichst. Im Alltag ist **안녕하세요?** immer richtig.`,rules:[{when:`Freunde, Jüngere, Kinder`,form:`안녕?`,examples:`친구야, 안녕?`},{when:`höflich, im Alltag`,form:`안녕하세요?`,examples:`선생님, 안녕하세요?`},{when:`sehr förmlich (Vortrag, Nachrichten, Bewerbung)`,form:`안녕하십니까?`,examples:`[안녕하심니까]`}],examples:[{ko:`선생님, 안녕하세요?`,en:`Hello, teacher.`,de:`Guten Tag, Frau Lehrerin.`}]}],sections:[{id:`k1-01-1`,title:`어휘 및 표현`,titleDe:`Länder, Berufe, Begrüßen`,pages:`S. 22–23`,items:[e(`k1-01-p01`,`선생님은 한국 사람이에요.`,`My teacher is from Korea.`,`Die Lehrerin ist aus Korea.`,{pron:`선생니믄 한국 싸라미에요`}),e(`k1-01-p07`,`저는 한국 사람이에요.`,`I’m from Korea.`,`Ich bin aus Korea.`,{pron:`저는 한국 싸라미에요`,note:`Muster: 저는 [Land] 사람이에요. Andere Länder übst du im Muster-Training.`}),e(`k1-01-p10`,`어느 나라 사람이에요?`,`Which country are you from?`,`Aus welchem Land kommst du?`,{pron:`어느 나라 사라미에요`}),e(`k1-01-p12`,`안녕?`,`Hello? (casual)`,`Hallo! (unter Freunden)`,{note:`unter Freunden und zu Kindern`}),e(`k1-01-p13`,`안녕하세요?`,`Hello?`,`Hallo! / Guten Tag!`,{note:`höflich, im Alltag`}),e(`k1-01-p14`,`안녕하십니까?`,`Hello? (formal)`,`Guten Tag! (sehr förmlich)`,{pron:`안녕하심니까`,note:`sehr förmlich`})]},{id:`k1-01-2`,title:`문법`,titleDe:`Grammatik: -이에요/예요, 은/는`,pages:`S. 24–27`,items:[e(`k1-01-p17`,`쯔엉 씨는 어느 나라 사람이에요?`,`Which country is Truong from?`,`Aus welchem Land kommt Truong?`,{pron:`쯔엉 씨는 어느 나라 사라미에요`}),e(`k1-01-p18`,`이름이 뭐예요?`,`What’s your name?`,`Wie heißt du? / Wie ist Ihr Name?`,{pron:`이르미 뭐예요`}),e(`k1-01-p19`,`저는 리사예요.`,`I’m Lisa.`,`Ich bin Lisa.`,{note:`Nomen ohne Batchim + 예요 (리사예요), mit Batchim + 이에요 (사람이에요)`}),e(`k1-01-p22`,`지훈 씨는 한국 사람이에요?`,`Jihun, are you Korean?`,`Jihun, bist du Koreaner?`,{pron:`지훈 씨는 한국 싸라미에요`}),e(`k1-01-p23`,`네, 저는 한국 사람이에요.`,`Yes, I’m Korean.`,`Ja, ich bin Koreaner.`,{pron:`네, 저는 한국 싸라미에요`}),e(`k1-01-p24`,`저는 학생이에요.`,`I’m a student.`,`Ich bin Schüler/in. / Ich bin Student/in.`,{pron:`저는 학쌩이에요`})]},{id:`k1-01-4`,title:`읽고 쓰기`,titleDe:`Lesen und schreiben`,pages:`S. 30–32`,items:[e(`k1-01-p35`,`안녕하세요? 저는 이지훈이에요.`,`Hello. I’m Lee Jihun.`,`Hallo. Ich bin Lee Jihun.`,{pron:`안녕하세요 저는 이지후니에요`}),e(`k1-01-p36`,`한국 사람이에요.`,`I’m Korean.`,`Ich bin Koreaner.`,{pron:`한국 싸라미에요`}),e(`k1-01-p37`,`리사 씨예요.`,`This is Lisa.`,`Das ist Lisa.`),e(`k1-01-p38`,`친구예요.`,`She’s my friend.`,`Sie ist eine Freundin.`),e(`k1-01-p40`,`리사 씨는 영어 선생님이에요.`,`Lisa is an English teacher.`,`Lisa ist Englischlehrerin.`,{pron:`리사 씨는 영어 선생니미에요`}),e(`k1-01-p43`,`안녕하세요? 저는 이지훈이에요. 한국 사람이에요. 저는 선생님이에요.`,`Hello. I’m Lee Jihun. I’m Korean. I’m a teacher.`,`Hallo. Ich bin Lee Jihun. Ich bin Koreaner. Ich bin Lehrer.`,{pron:`안녕하세요 저는 이지후니에요 한국 싸라미에요 저는 선생니미에요`,note:`Beispiel für deine Selbstvorstellung (Schreibaufgabe S. 32)`})]},{id:`k1-01-w`,title:`어휘`,titleDe:`Wörter aus 1과`,pages:`S. 22–31`,items:[t(`k1-01-w01`,`한국`,`Korea`,`Korea`),t(`k1-01-w02`,`미국`,`United States`,`USA`),t(`k1-01-w03`,`멕시코`,`Mexico`,`Mexiko`,{pron:`멕씨코`}),t(`k1-01-w04`,`러시아`,`Russia`,`Russland`),t(`k1-01-w05`,`베트남`,`Vietnam`,`Vietnam`),t(`k1-01-w06`,`중국`,`China`,`China`),t(`k1-01-w07`,`선생님`,`teacher`,`Lehrer/in`),t(`k1-01-w08`,`학생`,`student`,`Schüler/in, Student/in`,{pron:`학쌩`}),t(`k1-01-w09`,`어느`,`which`,`welche/r/s`),t(`k1-01-w10`,`나라`,`country`,`Land`),t(`k1-01-w11`,`사람`,`person`,`Mensch, Person`),t(`k1-01-w12`,`저`,`I (humble)`,`ich (höflich)`,{note:`저 + 는 → 저는`}),t(`k1-01-w13`,`여러분`,`everyone (addressing a group)`,`ihr alle, Sie alle (Anrede)`),t(`k1-01-w14`,`이름`,`name`,`Name`),t(`k1-01-w15`,`뭐`,`what`,`was`,{note:`뭐예요? = Was ist …?`}),t(`k1-01-w16`,`씨`,`Mr., Ms. (after a name)`,`Herr, Frau (nach dem Namen)`,{note:`리사 씨, 지훈 씨`}),t(`k1-01-w17`,`친구`,`friend`,`Freund/in`),t(`k1-01-w18`,`영어`,`English (language)`,`Englisch (Sprache)`),t(`k1-01-w19`,`모두`,`all`,`alle, alles`),t(`k1-01-w20`,`네`,`yes`,`ja`)]}]},{id:`k1-02`,number:2,label:`2과`,book:r,title:`회사원이 아니에요`,titleDe:`Ich bin kein/e Büroangestellte/r`,goal:`Die Familie vorstellen, nach dem Beruf fragen und verneinen. Grammatik: N이/가, N이/가 아니에요.`,grammar:[{id:`k1-02-g1`,title:`N이/가 – das Subjekt`,explanation:`Markiert das **Subjekt**. Für den Anfang reicht: 이/가 steht bei Fragewörtern und bei **neuer Information** – „**genau diese** Person ist …“. 은/는 dagegen nennt das Thema oder einen Gegensatz.

Typisch:
- **이름이** 뭐예요? · **직업이** 뭐예요? · **이 사람이** 누구예요?
- **언니가** 가수예요. (Meine Schwester ist Sängerin – neue Info.)`,rules:[{when:`Nomen endet auf Konsonant (Batchim)`,form:`이`,examples:`동생이 · 형이 · 직업이 · 이름이`},{when:`Nomen endet auf Vokal`,form:`가`,examples:`누나가 · 아버지가 · 친구가`}],examples:[{ko:`직업이 뭐예요?`,en:`What’s your job?`,de:`Was bist du von Beruf?`,pron:`지거비 뭐예요`},{ko:`언니가 가수예요.`,en:`My older sister is a singer.`,de:`Meine ältere Schwester ist Sängerin.`},{ko:`이 사람이 제 아버지예요.`,en:`This person is my father.`,de:`Das ist mein Vater.`,pron:`이 사라미 제 아버지예요`}],mistakes:[{wrong:`이름가 뭐예요?`,right:`이름이 뭐예요?`,why:`이름 endet auf ㅁ → 이`},{wrong:`누나이 가수예요.`,right:`누나가 가수예요.`,why:`누나 endet auf Vokal → 가`}]},{id:`k1-02-g2`,title:`N이/가 아니에요 – „nicht sein“`,explanation:`Die Verneinung von 이에요/예요. Das Nomen bekommt **이/가**, dann folgt mit Leerzeichen **아니에요**.

Typische Antwort: **아니요, (저는) A이/가 아니에요. B이에요/예요.** – erst verneinen, dann richtigstellen.`,rules:[{when:`Nomen endet auf Konsonant (Batchim)`,form:`이 아니에요`,examples:`회사원이 아니에요 · 사람이 아니에요`},{when:`Nomen endet auf Vokal`,form:`가 아니에요`,examples:`가수가 아니에요 · 의사가 아니에요`}],pattern:{parts:[`(저는)`,`A + 이/가`,`아니에요.`,`B + 이에요/예요.`],examples:[[`저는`,`한국 사람이`,`아니에요.`,`미국 사람이에요.`],[``,`배우가`,`아니에요.`,`가수예요.`],[``,`회사원이`,`아니에요.`,`의사예요.`]]},examples:[{ko:`아니요. 저는 회사원이 아니에요.`,en:`No. I’m not an office worker.`,de:`Nein. Ich bin kein Büroangestellter.`,pron:`아니요 저는 회사워니 아니에요`},{ko:`배우가 아니에요. 가수예요.`,en:`She’s not an actress. She’s a singer.`,de:`Sie ist keine Schauspielerin, sondern Sängerin.`}],mistakes:[{wrong:`회사원 아니에요`,right:`회사원이 아니에요`,why:`vor 아니에요 steht 이/가`},{wrong:`배우이 아니에요`,right:`배우가 아니에요`,why:`배우 endet auf Vokal → 가`},{wrong:`회사원이아니에요`,right:`회사원이 아니에요`,why:`vor 아니에요 kommt ein Leerzeichen`},{wrong:`의사가 아니예요`,right:`의사가 아니에요`,why:`immer 아니에요, nie 아니예요`}],unitGrammarId:`u02-anieyo`},{id:`k1-02-g3`,title:`Familie: Wer spricht?`,explanation:`Bei älteren Geschwistern hängt das Wort davon ab, **wer spricht**. Jüngere Geschwister sind immer **동생**.`,rules:[{when:`ältere Schwester – eine Frau spricht`,form:`언니`,examples:`언니가 가수예요.`},{when:`ältere Schwester – ein Mann spricht`,form:`누나`,examples:`누나가 가수예요.`},{when:`älterer Bruder – eine Frau spricht`,form:`오빠`,examples:`오빠가 배우예요.`},{when:`älterer Bruder – ein Mann spricht`,form:`형`,examples:`형이 배우예요.`}],examples:[{ko:`동생이 학생이에요.`,en:`My younger sibling is a student.`,de:`Mein jüngeres Geschwister ist Schüler/in.`,pron:`동생이 학쌩이에요`}]},{id:`k1-02-g4`,title:`제 · 우리 · 이 · 누구 · 그리고`,explanation:`Kleine Wörter aus 2과:
- **제** = mein (höflich, aus 저 + 의): 제 아버지, 제 가족.
- **우리** = wir / unser – Koreaner sagen bei Familie, Haus und Land meist 우리: **우리 가족** = meine Familie.
- **이** + Nomen = diese/r/s: **이 사람** = diese Person.
- **누구예요?** = Wer ist das?
- **그리고** = und, verbindet zwei Sätze: 아버지는 회사원이에요. **그리고** 이 사람은 어머니예요.`,examples:[{ko:`제 가족 사진이에요.`,en:`This is a photo of my family.`,de:`Das ist ein Foto meiner Familie.`,pron:`제 가족 싸지니에요`},{ko:`가족이에요. 누구예요?`,en:`It’s your family. Who is it?`,de:`Deine Familie? Wer ist das?`,pron:`가조기에요 누구예요`}]}],sections:[{id:`k1-02-1`,title:`어휘 및 표현`,titleDe:`Familie, Berufe, Ausdrücke`,pages:`S. 34–35`,items:[e(`k1-02-p08`,`언니가 가수예요.`,`My older sister is a singer.`,`Meine ältere Schwester ist Sängerin.`),e(`k1-02-p12`,`여기는 우리 가족이에요.`,`This is my family.`,`Das hier ist meine Familie.`,{pron:`여기는 우리 가조기에요`}),e(`k1-02-p13`,`안녕하세요? 만나서 반갑습니다.`,`Hello. Nice to meet you.`,`Hallo. Freut mich, Sie kennenzulernen.`,{pron:`안녕하세요 만나서 반갑씀니다`}),e(`k1-02-p14`,`직업이 뭐예요?`,`What’s your job?`,`Was sind Sie von Beruf?`,{pron:`지거비 뭐예요`}),e(`k1-02-p15`,`저는 회사원이에요.`,`I’m an office worker.`,`Ich bin Büroangestellte/r.`,{pron:`저는 회사워니에요`})]},{id:`k1-02-2`,title:`문법`,titleDe:`Grammatik: 이/가, 이/가 아니에요`,pages:`S. 36–41`,items:[e(`k1-02-p17`,`저는 한국 사람이 아니에요. 미국 사람이에요.`,`I’m not Korean. I’m American.`,`Ich bin kein Koreaner. Ich bin Amerikaner.`,{pron:`저는 한국 싸라미 아니에요 미국 싸라미에요`,note:`Verneinung: Nomen + 이/가 아니에요 (사람이 아니에요, 누나가 아니에요)`}),e(`k1-02-p18`,`라라 씨, 언니가 학생이에요?`,`Lara, is your older sister a student?`,`Lara, ist deine ältere Schwester Studentin?`,{pron:`라라 씨 언니가 학쌩이에요`}),e(`k1-02-p19`,`네, 학생이에요.`,`Yes, she’s a student.`,`Ja, sie ist Studentin.`,{pron:`네 학쌩이에요`}),e(`k1-02-p25`,`지훈 씨 형이 회사원이에요?`,`Is Jihun’s older brother an office worker?`,`Ist Jihuns älterer Bruder Büroangestellter?`,{pron:`지훈 씨 형이 회사워니에요`}),e(`k1-02-p26`,`회사원이 아니에요. 의사예요.`,`He’s not an office worker. He’s a doctor.`,`Er ist kein Büroangestellter. Er ist Arzt.`,{pron:`회사워니 아니에요 의사예요`}),e(`k1-02-p27`,`이 사람이 배우예요?`,`Is this person an actor?`,`Ist diese Person Schauspieler/in?`,{pron:`이 사라미 배우예요`}),e(`k1-02-p28`,`배우가 아니에요. 가수예요.`,`She’s not an actress. She’s a singer.`,`Sie ist keine Schauspielerin. Sie ist Sängerin.`),e(`k1-02-p35`,`아니요. 저는 회사원이 아니에요.`,`No. I’m not an office worker.`,`Nein. Ich bin kein Büroangestellter.`,{pron:`아니요 저는 회사워니 아니에요`}),e(`k1-02-p37`,`누나의 직업이 뭐예요?`,`What is his older sister’s job?`,`Was ist seine ältere Schwester von Beruf?`,{pron:`누나에 지거비 뭐예요`,note:`의 (von, besitzanzeigend) klingt wie [에]`})]},{id:`k1-02-4`,title:`읽고 쓰기`,titleDe:`Lesen und schreiben`,pages:`S. 42–44`,items:[e(`k1-02-p42`,`제 가족 사진이에요.`,`This is a photo of my family.`,`Das ist ein Foto meiner Familie.`,{pron:`제 가족 싸지니에요`}),e(`k1-02-p43`,`우리 가족은 아버지, 어머니, 저예요.`,`My family is my father, my mother and me.`,`Meine Familie: Vater, Mutter und ich.`,{pron:`우리 가조근 아버지 어머니 저예요`}),e(`k1-02-p44`,`이 사람이 제 아버지예요.`,`This person is my father.`,`Diese Person ist mein Vater.`,{pron:`이 사라미 제 아버지예요`}),e(`k1-02-p46`,`그리고 이 사람은 어머니예요.`,`And this is my mother.`,`Und das ist meine Mutter.`,{pron:`그리고 이 사라믄 어머니예요`}),e(`k1-02-p51`,`가족이에요. 누구예요?`,`It’s your family. Who is it?`,`Das ist deine Familie. Wer ist das?`,{pron:`가조기에요 누구예요`}),e(`k1-02-p55`,`제 가족이에요. 우리 가족은 아버지, 어머니, 저예요. 아버지는 회사원이에요. 선생님이 아니에요. 어머니는 배우예요. 가수가 아니에요.`,`This is my family. My family is my father, my mother and me. My father is an office worker. He’s not a teacher. My mother is an actress. She’s not a singer.`,`Das ist meine Familie. Meine Familie: Vater, Mutter und ich. Mein Vater ist Büroangestellter, kein Lehrer. Meine Mutter ist Schauspielerin, keine Sängerin.`,{note:`Beispiel für deine Familienvorstellung (Schreibaufgabe S. 44)`})]},{id:`k1-02-w`,title:`어휘`,titleDe:`Wörter aus 2과`,pages:`S. 34–43`,items:[t(`k1-02-w01`,`아버지`,`father`,`Vater`),t(`k1-02-w02`,`어머니`,`mother`,`Mutter`),t(`k1-02-w03`,`동생`,`younger brother / sister`,`jüngerer Bruder / jüngere Schwester`),t(`k1-02-w04`,`언니`,`older sister (of a woman)`,`ältere Schwester (einer Frau)`),t(`k1-02-w05`,`누나`,`older sister (of a man)`,`ältere Schwester (eines Mannes)`),t(`k1-02-w06`,`오빠`,`older brother (of a woman)`,`älterer Bruder (einer Frau)`),t(`k1-02-w07`,`형`,`older brother (of a man)`,`älterer Bruder (eines Mannes)`),t(`k1-02-w08`,`부모님`,`parents`,`Eltern`),t(`k1-02-w09`,`가족`,`family`,`Familie`),t(`k1-02-w10`,`우리`,`we, our`,`wir, unser/e`,{note:`우리 가족 = meine Familie`}),t(`k1-02-w11`,`가수`,`singer`,`Sänger/in`),t(`k1-02-w12`,`배우`,`actor, actress`,`Schauspieler/in`),t(`k1-02-w13`,`회사원`,`office worker`,`Büroangestellte/r`),t(`k1-02-w14`,`의사`,`doctor`,`Arzt, Ärztin`),t(`k1-02-w15`,`대학생`,`university student`,`Student/in`,{pron:`대학쌩`}),t(`k1-02-w16`,`직업`,`job, occupation`,`Beruf`,{note:`직업이 뭐예요? [지거비 뭐예요]`}),t(`k1-02-w17`,`사진`,`photo`,`Foto`),t(`k1-02-w18`,`여기`,`here`,`hier`),t(`k1-02-w19`,`이`,`this (+ noun)`,`diese/r/s (+ Nomen)`,{note:`이 사람 = diese Person`}),t(`k1-02-w20`,`제`,`my (humble)`,`mein/e (höflich)`,{note:`제 아버지, 제 가족`}),t(`k1-02-w21`,`누구`,`who`,`wer`,{note:`누구예요? = Wer ist das?`}),t(`k1-02-w22`,`그리고`,`and (between sentences)`,`und (zwischen Sätzen)`),t(`k1-02-w23`,`아니요`,`no`,`nein`),t(`k1-02-w24`,`남자`,`man`,`Mann`),t(`k1-02-w25`,`여자`,`woman`,`Frau`)]}]},{id:`k1-03`,number:3,label:`3과`,book:r,title:`저도 드라마를 좋아합니다`,titleDe:`Ich mag auch Dramen`,goal:`Über den Alltag und Vorlieben sprechen. Grammatik: -습니다/-ㅂ니다 (förmlich), 을/를, 도.`,topics:[{id:`k1-03-food`,title:`한국 음식`,titleDe:`Koreanisches Essen`,description:`Nur die Sätze und Wörter aus 3과, in denen es ums Essen geht – zum gezielten Lernen und Üben.`,patterns:[{ko:`N을/를 먹습니다.`,de:`Ich esse N.`},{ko:`N을/를 좋아합니다. = N이/가 좋습니다.`,de:`Ich mag N.`},{ko:`무슨 음식을 좋아합니까?`,de:`Welches Essen magst du?`},{ko:`N도 좋아합니다. · 저도 …`,de:`Ich mag auch N. · Auch ich …`}],itemIds:`k1-03-p02.k1-03-p03.k1-03-p06.k1-03-p11.k1-03-p13.k1-03-p14.k1-03-p16.k1-03-p20.k1-03-p21.k1-03-p22.k1-03-p28.k1-03-p29.k1-03-p30.k1-03-p32.k1-03-p33.k1-03-p34.k1-03-p36.k1-03-w03.k1-03-w06.k1-03-w08.k1-03-w22.k1-03-w23.k1-03-w24.k1-03-w25.k1-03-w26.k1-03-w27.k1-03-w29`.split(`.`)}],grammar:[{id:`k1-03-g1`,title:`-습니다 / -ㅂ니다 – die förmliche Form`,explanation:`Die **förmliche Höflichkeitsform**: in Nachrichten, Vorträgen, im Kurs und gegenüber Fremden. Sie funktioniert mit allen Verben und Adjektiven, auch mit 이다 und 아니다. Für die Frage wird aus **-니다** einfach **-니까?**.

So bildest du sie: **-다** wegstreichen, dann auf den letzten Laut des Stamms schauen.

Aussprache: **습니다** klingt wie [씀니다], **ㅂ니다** wie [ㅁ니다]: 먹습니다 [먹씀니다], 갑니다 [감니다].`,rules:[{when:`Stamm endet auf Konsonant (Batchim)`,form:`-습니다 / -습니까?`,examples:`먹다 → 먹습니다 · 좋다 → 좋습니다 · 듣다 → 듣습니다`},{when:`Stamm endet auf Vokal: ㅂ wird zum Batchim`,form:`-ㅂ니다 / -ㅂ니까?`,examples:`가다 → 갑니다 · 자다 → 잡니다 · 하다 → 합니다 · 예쁘다 → 예쁩니다`},{when:`Nomen + 이다 / 아니다`,form:`입니다 · 아닙니다`,examples:`학생입니다 · 의사입니다 · 한국 음식이 아닙니다`}],examples:[{ko:`노래가 좋습니까?`,en:`Is the song good?`,de:`Ist das Lied gut?`,pron:`노래가 조씀니까`},{ko:`노래가 좋습니다.`,en:`The song is good.`,de:`Das Lied ist gut.`,pron:`노래가 조씀니다`},{ko:`저는 학생입니다.`,en:`I’m a student.`,de:`Ich bin Student/in.`,pron:`저는 학쌩임니다`}],mistakes:[{wrong:`먹니다`,right:`먹습니다`,why:`먹- endet auf ㄱ (Batchim) → 습니다`},{wrong:`가습니다`,right:`갑니다`,why:`가- endet auf Vokal → ㅂ wird Batchim: 갑니다`},{wrong:`좋아합습니다`,right:`좋아합니다`,why:`하- endet auf Vokal → 합니다, nicht beides`},{wrong:`학생이습니다`,right:`학생입니다`,why:`Nomen + 입니다`}]},{id:`k1-03-g2`,title:`N을/를 – das Objekt`,explanation:`Markiert, **was** gegessen, gehört, gemocht wird: das Objekt. Es steht direkt vor dem Verb.

Achtung: **좋아하다** (mögen) braucht 을/를, aber **좋다** (gut sein / gefallen) braucht 이/가:
- 저는 한국**을** 좋아합니다. = 저는 한국**이** 좋습니다. (Ich mag Korea.)`,rules:[{when:`Nomen endet auf Konsonant (Batchim)`,form:`을`,examples:`밥을 · 음식을 · 한국을 · 빵을`},{when:`Nomen endet auf Vokal`,form:`를`,examples:`노래를 · 드라마를 · 김치를 · 과자를`}],examples:[{ko:`저는 밥을 먹습니다.`,en:`I eat rice.`,de:`Ich esse Reis.`,pron:`저는 바블 먹씀니다`},{ko:`한국 노래를 듣습니다.`,en:`I listen to Korean songs.`,de:`Ich höre koreanische Lieder.`,pron:`한국 노래를 듣씀니다`},{ko:`무슨 음식을 좋아합니까?`,en:`What food do you like?`,de:`Welches Essen magst du?`,pron:`무슨 음시글 조아함니까`}],mistakes:[{wrong:`노래을`,right:`노래를`,why:`노래 endet auf Vokal → 를`},{wrong:`밥를`,right:`밥을`,why:`밥 endet auf ㅂ → 을`},{wrong:`한국을 좋습니다`,right:`한국이 좋습니다`,why:`좋다 braucht 이/가, 좋아하다 braucht 을/를`}]},{id:`k1-03-g3`,title:`N도 – auch`,explanation:`**도** heißt „auch“ und hängt direkt am Nomen – egal ob mit oder ohne Batchim. Es **ersetzt** 은/는, 이/가 und 을/를; die Partikeln stehen nie zusammen.
- 저는 학생입니다. 쯔엉 씨**도** 학생입니다. (auch Truong)
- 빵을 먹습니다. 과자**도** 먹습니다. (auch Kekse)`,rules:[{when:`statt 은/는 oder 이/가 (Subjekt)`,form:`도`,examples:`저는 → 저도 · 동생이 → 동생도`},{when:`statt 을/를 (Objekt)`,form:`도`,examples:`음식을 → 음식도 · 드라마를 → 드라마도`}],examples:[{ko:`한국 음식도 좋아합니다.`,en:`I like Korean food, too.`,de:`Ich mag auch koreanisches Essen.`,pron:`한국 음식또 조아함니다`},{ko:`저도 한국 음식을 좋아합니다.`,en:`I like Korean food, too.`,de:`Auch ich mag koreanisches Essen.`,pron:`저도 한국 음시글 조아함니다`}],mistakes:[{wrong:`저는도`,right:`저도`,why:`도 ersetzt 는`},{wrong:`음식을도`,right:`음식도`,why:`도 ersetzt 을`}]},{id:`k1-03-g4`,title:`Satzbau: Wer – was – tun`,explanation:`Im Koreanischen steht das **Verb immer am Ende**. Davor kommen Thema (은/는) und Objekt (을/를). **무슨** + Nomen fragt nach der Art: 무슨 노래 = was für ein Lied. **무엇** = was (kurz und gesprochen: 뭐).`,pattern:{parts:[`Wer? + 은/는`,`Was? + 을/를`,`Verb + 습니다/ㅂ니다`],examples:[[`저는`,`김치를`,`먹습니다.`],[`리사 씨는`,`한국 노래를`,`듣습니다.`],[`여러분은`,`무슨 음식을`,`좋아합니까?`]]},examples:[{ko:`지금 무엇을 합니까?`,en:`What are you doing now?`,de:`Was machst du gerade?`,pron:`지금 무어슬 함니까`},{ko:`무슨 노래를 듣습니까?`,en:`What song do you listen to?`,de:`Was für ein Lied hörst du?`,pron:`무슨 노래를 듣씀니까`}]}],sections:[{id:`k1-03-1`,title:`어휘 및 표현`,titleDe:`Alltag, Verben, Adjektive`,pages:`S. 46–47`,items:[e(`k1-03-p01`,`한국 드라마를 좋아합니다.`,`I like Korean dramas.`,`Ich mag koreanische Dramen.`,{pron:`한국 드라마를 조아함니다`}),e(`k1-03-p02`,`김치, 비빔밥은 한국 음식입니다.`,`Kimchi and bibimbap are Korean foods.`,`Kimchi und Bibimbap sind koreanische Gerichte.`,{pron:`김치 비빔빠븐 한국 음시김니다`,note:`N입니다 = förmliches N이에요/예요`}),e(`k1-03-p03`,`한국 음식을 먹습니다.`,`I eat Korean food.`,`Ich esse koreanisches Essen.`,{pron:`한국 음시글 먹씀니다`}),e(`k1-03-p04`,`한국 노래를 듣습니다.`,`I listen to Korean songs.`,`Ich höre koreanische Lieder.`,{pron:`한국 노래를 듣씀니다`}),e(`k1-03-p05`,`꽃이 예쁩니다.`,`The flowers are pretty.`,`Die Blumen sind hübsch.`,{pron:`꼬치 예쁨니다`,note:`Adjektive bilden die Form genauso: 예쁘다 → 예쁩니다`}),e(`k1-03-p06`,`한국 음식이 좋습니다.`,`Korean food is good.`,`Koreanisches Essen ist gut.`,{pron:`한국 음시기 조씀니다`}),e(`k1-03-p07`,`저는 한국을 좋아합니다.`,`I like Korea.`,`Ich mag Korea.`,{pron:`저는 한구글 조아함니다`,note:`N을/를 좋아하다 = N이/가 좋다`}),e(`k1-03-p08`,`저는 한국이 좋습니다.`,`I like Korea. (Korea is good to me.)`,`Mir gefällt Korea.`,{pron:`저는 한구기 조씀니다`}),e(`k1-03-p09`,`무슨 노래를 듣습니까?`,`What song do you listen to?`,`Was für ein Lied hörst du?`,{pron:`무슨 노래를 듣씀니까`,note:`무슨 + Nomen = was für ein …`})]},{id:`k1-03-2`,title:`문법`,titleDe:`Grammatik: -습니다, 을/를, 도`,pages:`S. 48–51`,items:[e(`k1-03-p10`,`노래가 좋습니까?`,`Is the song good?`,`Ist das Lied gut?`,{pron:`노래가 조씀니까`,note:`Frage: -습니까? / -ㅂ니까?`}),e(`k1-03-p11`,`저는 밥을 먹습니다.`,`I eat rice.`,`Ich esse Reis.`,{pron:`저는 바블 먹씀니다`}),e(`k1-03-p12`,`지금 무엇을 합니까?`,`What are you doing now?`,`Was machst du gerade?`,{pron:`지금 무어슬 함니까`}),e(`k1-03-p13`,`한국 음식도 좋아합니다.`,`I like Korean food, too.`,`Ich mag auch koreanisches Essen.`,{pron:`한국 음식또 조아함니다`,note:`도 ersetzt 을/를`}),e(`k1-03-p14`,`저도 한국 음식을 좋아합니다.`,`I like Korean food, too. (me too)`,`Auch ich mag koreanisches Essen.`,{pron:`저도 한국 음시글 조아함니다`,note:`도 ersetzt 은/는`}),e(`k1-03-p15`,`저는 학생입니다. 쯔엉 씨도 학생입니다.`,`I’m a student. Truong is a student, too.`,`Ich bin Student. Truong ist auch Student.`,{pron:`저는 학쌩임니다 쯔엉 씨도 학쌩임니다`}),e(`k1-03-p16`,`리사 씨는 빵을 먹습니다. 그리고 과자도 먹습니다.`,`Lisa eats bread. And she eats snacks, too.`,`Lisa isst Brot. Und sie isst auch Kekse.`,{pron:`리사 씨는 빵을 먹씀니다 그리고 과자도 먹씀니다`}),e(`k1-03-p17`,`이 꽃이 예쁩니까?`,`Are these flowers pretty?`,`Sind diese Blumen hübsch?`,{pron:`이 꼬치 예쁨니까`}),e(`k1-03-p18`,`네, 예쁩니다.`,`Yes, they’re pretty.`,`Ja, sie sind hübsch.`,{pron:`네 예쁨니다`}),e(`k1-03-p19`,`수미 씨도 한국 사람이에요.`,`Sumi is Korean, too.`,`Sumi ist auch Koreanerin.`,{pron:`수미 씨도 한국 싸라미에요`}),e(`k1-03-p20`,`리사 씨, 김치를 먹습니까?`,`Lisa, do you eat kimchi?`,`Lisa, isst du Kimchi?`,{pron:`리사 씨 김치를 먹씀니까`}),e(`k1-03-p21`,`네, 김치를 먹습니다. 저는 한국 음식을 좋아합니다.`,`Yes, I eat kimchi. I like Korean food.`,`Ja, ich esse Kimchi. Ich mag koreanisches Essen.`,{pron:`네 김치를 먹씀니다 저는 한국 음시글 조아함니다`})]},{id:`k1-03-3`,title:`듣고 말하기`,titleDe:`Hören und sprechen`,pages:`S. 52–53`,items:[e(`k1-03-p22`,`여러분은 한국 음식을 좋아합니까?`,`Do you like Korean food?`,`Magst du koreanisches Essen?`,{pron:`여러부는 한국 음시글 조아함니까`}),e(`k1-03-p23`,`한국 드라마를 좋아합니까?`,`Do you like Korean dramas?`,`Magst du koreanische Dramen?`,{pron:`한국 드라마를 조아함니까`}),e(`k1-03-p24`,`리사 씨는 지금 한국 노래를 듣습니다.`,`Lisa is listening to a Korean song now.`,`Lisa hört gerade ein koreanisches Lied.`,{pron:`리사 씨는 지금 한국 노래를 듣씀니다`}),e(`k1-03-p25`,`그리고 박 선생님은 드라마를 좋아합니다.`,`And Mr. Park likes dramas.`,`Und Herr Park (der Lehrer) mag Dramen.`,{pron:`그리고 박 선생니믄 드라마를 조아함니다`}),e(`k1-03-p26`,`그것이 아주 재미있습니다.`,`It is very interesting.`,`Das ist sehr spannend.`,{pron:`그거시 아주 재미읻씀니다`}),e(`k1-03-p27`,`네, 저는 한국 노래가 좋습니다.`,`Yes, I like Korean songs.`,`Ja, mir gefallen koreanische Lieder.`,{pron:`네 저는 한국 노래가 조씀니다`})]},{id:`k1-03-4`,title:`읽고 쓰기`,titleDe:`Lesen und schreiben`,pages:`S. 54–56`,items:[e(`k1-03-p28`,`저는 한국 음식을 아주 좋아합니다.`,`I like Korean food very much.`,`Ich mag koreanisches Essen sehr.`,{pron:`저는 한국 음시글 아주 조아함니다`}),e(`k1-03-p29`,`비빔밥을 제일 좋아합니다.`,`I like bibimbap the most.`,`Am liebsten mag ich Bibimbap.`,{pron:`비빔빠블 제일 조아함니다`}),e(`k1-03-p30`,`비빔밥은 야채가 많습니다.`,`Bibimbap has a lot of vegetables.`,`In Bibimbap ist viel Gemüse.`,{pron:`비빔빠븐 야채가 만씀니다`}),e(`k1-03-p31`,`그리고 색이 예쁩니다.`,`And the colors are pretty.`,`Und die Farben sind hübsch.`,{pron:`그리고 새기 예쁨니다`}),e(`k1-03-p32`,`그래서 저는 비빔밥을 자주 먹습니다.`,`So I often eat bibimbap.`,`Deshalb esse ich oft Bibimbap.`,{pron:`그래서 저는 비빔빠블 자주 먹씀니다`}),e(`k1-03-p33`,`여러분은 무슨 음식을 좋아합니까?`,`What food do you like?`,`Welches Essen magst du?`,{pron:`여러부는 무슨 음시글 조아함니까`}),e(`k1-03-p34`,`비빔밥은 한국 음식이 아닙니다.`,`Bibimbap is not Korean food.`,`Bibimbap ist kein koreanisches Essen.`,{pron:`비빔빠븐 한국 음시기 아님니다`,note:`아닙니다 = förmliches 아니에요 (falsche Aussage aus der Richtig/Falsch-Aufgabe)`}),e(`k1-03-p35`,`그것을 좋아합니까? 또 무엇을 좋아합니까?`,`Do you like it? What else do you like?`,`Magst du das? Was magst du noch?`,{pron:`그거슬 조아함니까 또 무어슬 조아함니까`}),e(`k1-03-p36`,`저는 한국 음식을 좋아합니다. 비빔밥을 좋아합니다. 그리고 불고기도 좋아합니다. 그래서 자주 먹습니다.`,`I like Korean food. I like bibimbap. And I like bulgogi, too. So I eat it often.`,`Ich mag koreanisches Essen. Ich mag Bibimbap. Und ich mag auch Bulgogi. Deshalb esse ich es oft.`,{note:`Beispiel für deinen Text über dein Lieblingsessen (Schreibaufgabe S. 56)`})]},{id:`k1-03-w`,title:`어휘`,titleDe:`Wörter aus 3과`,pages:`S. 46–56`,items:[t(`k1-03-w01`,`노래`,`song`,`Lied`),t(`k1-03-w02`,`드라마`,`drama (TV series)`,`Serie, Drama`),t(`k1-03-w03`,`음식`,`food`,`Essen, Speise`),t(`k1-03-w04`,`전화`,`phone call, telephone`,`Anruf, Telefon`,{note:`전화를 하다 = telefonieren`}),t(`k1-03-w05`,`하다`,`to do`,`machen, tun`,{note:`합니다`}),t(`k1-03-w06`,`좋아하다`,`to like`,`mögen`,{pron:`조아하다`,note:`좋아합니다 · braucht 을/를`}),t(`k1-03-w07`,`가다`,`to go`,`gehen, fahren`,{note:`갑니다`}),t(`k1-03-w08`,`먹다`,`to eat`,`essen`,{pron:`먹따`,note:`먹습니다 [먹씀니다]`}),t(`k1-03-w09`,`듣다`,`to listen`,`hören`,{pron:`듣따`,note:`듣습니다 [듣씀니다]`}),t(`k1-03-w10`,`자다`,`to sleep`,`schlafen`,{note:`잡니다`}),t(`k1-03-w11`,`크다`,`to be big`,`groß sein`,{note:`큽니다`}),t(`k1-03-w12`,`작다`,`to be small`,`klein sein`,{pron:`작따`,note:`작습니다`}),t(`k1-03-w13`,`예쁘다`,`to be pretty`,`hübsch sein`,{note:`예쁩니다`}),t(`k1-03-w14`,`좋다`,`to be good`,`gut sein, gefallen`,{pron:`조타`,note:`좋습니다 [조씀니다] · braucht 이/가`}),t(`k1-03-w15`,`많다`,`to be many, a lot`,`viel sein`,{pron:`만타`,note:`많습니다 [만씀니다]`}),t(`k1-03-w16`,`재미있다`,`to be fun, interesting`,`Spaß machen, spannend sein`,{pron:`재미읻따`,note:`재미있습니다`}),t(`k1-03-w17`,`무슨`,`what kind of (+ noun)`,`was für ein (+ Nomen)`),t(`k1-03-w18`,`무엇`,`what`,`was`,{pron:`무얻`,note:`무엇을 [무어슬] · gesprochen oft 뭐`}),t(`k1-03-w19`,`지금`,`now`,`jetzt`),t(`k1-03-w20`,`개`,`dog`,`Hund`),t(`k1-03-w21`,`꽃`,`flower`,`Blume`,{pron:`꼳`}),t(`k1-03-w22`,`밥`,`rice, meal`,`Reis, Mahlzeit`),t(`k1-03-w23`,`빵`,`bread`,`Brot`),t(`k1-03-w24`,`과자`,`snack, cookie`,`Knabberzeug, Keks`),t(`k1-03-w25`,`김치`,`kimchi`,`Kimchi`),t(`k1-03-w26`,`비빔밥`,`bibimbap`,`Bibimbap`,{pron:`비빔빱`}),t(`k1-03-w27`,`불고기`,`bulgogi`,`Bulgogi`),t(`k1-03-w28`,`여행`,`trip, travel`,`Reise`),t(`k1-03-w29`,`야채`,`vegetables`,`Gemüse`),t(`k1-03-w30`,`색`,`color`,`Farbe`),t(`k1-03-w31`,`아주`,`very`,`sehr`),t(`k1-03-w32`,`제일`,`the most, best`,`am meisten, am liebsten`),t(`k1-03-w33`,`자주`,`often`,`oft`),t(`k1-03-w34`,`또`,`also, again`,`auch, noch, wieder`),t(`k1-03-w35`,`그래서`,`so, therefore`,`deshalb, also`),t(`k1-03-w36`,`고향`,`hometown`,`Heimat, Heimatort`)]}]},{id:`b11`,number:11,label:`Kapitel 11`,book:n,title:`Expression 1`,titleDe:`Ausdrücke im Unterricht`,goal:`Ausdrücke verstehen und benutzen, die im Unterricht oft vorkommen.`,sections:[{id:`b11-1`,title:`Classroom expression 1`,titleDe:`Anweisungen der Lehrkraft`,pages:`S. 221–223`,items:[e(`b11-p01`,`선생님을 보세요.`,`Look at the teacher.`,`Schaut zur Lehrerin / zum Lehrer.`,{pron:`선생니믈 보세요`}),e(`b11-p02`,`여러분, 들으세요.`,`Everyone, listen.`,`Alle mal zuhören, bitte.`,{pron:`여러분 드르세요`}),e(`b11-p03`,`책을 읽으세요.`,`Read the book.`,`Lest im Buch.`,{pron:`채글 일그세요`}),e(`b11-p04`,`이름을 쓰세요.`,`Write your name.`,`Schreibt euren Namen.`,{pron:`이르믈 쓰세요`}),e(`b11-p05`,`보세요.`,`Look.`,`Schaut her.`),e(`b11-p06`,`들으세요.`,`Listen.`,`Hört zu.`,{pron:`드르세요`}),e(`b11-p07`,`읽으세요.`,`Read.`,`Lest.`,{pron:`일그세요`}),e(`b11-p08`,`쓰세요.`,`Write.`,`Schreibt.`)]},{id:`b11-2`,title:`Classroom expression 2`,titleDe:`Sprechen, Lob, Pause`,pages:`S. 224–226`,items:[e(`b11-p09`,`말하세요.`,`Speak. / Say it.`,`Sprecht. / Sagt es.`),e(`b11-p10`,`이야기하세요.`,`Talk (to each other).`,`Unterhaltet euch.`),e(`b11-p11`,`친구와 이야기하세요.`,`Talk with your friend.`,`Unterhaltet euch mit eurem Partner.`),e(`b11-p12`,`좋아요.`,`Good.`,`Gut.`,{pron:`조아요`}),e(`b11-p13`,`따라 하세요.`,`Repeat after me.`,`Sprecht mir nach.`,{accepted:[`따라하세요.`]}),e(`b11-p14`,`잘했어요.`,`Well done.`,`Gut gemacht.`,{pron:`잘해써요`}),e(`b11-p15`,`쉬세요.`,`Take a break.`,`Macht eine Pause.`)]},{id:`b11-3`,title:`Classroom expression 3`,titleDe:`Fragen und verstehen`,pages:`S. 227–230`,items:[e(`b11-p16`,`질문이 있어요?`,`Do you have a question?`,`Habt ihr eine Frage?`,{pron:`질무니 이써요`}),e(`b11-p17`,`질문이 있어요.`,`I have a question.`,`Ich habe eine Frage.`,{pron:`질무니 이써요`}),e(`b11-p18`,`네, 있어요.`,`Yes, I do.`,`Ja, habe ich.`,{pron:`네, 이써요`}),e(`b11-p19`,`아니요, 없어요.`,`No, I don’t.`,`Nein, habe ich nicht.`,{pron:`아니요, 업써요`}),e(`b11-p20`,`없어요.`,`There is none. / I don’t have any.`,`Gibt es nicht. / Habe ich nicht.`,{pron:`업써요`}),e(`b11-p21`,`알겠어요?`,`Do you understand?`,`Habt ihr verstanden?`,{pron:`알게써요`}),e(`b11-p22`,`네, 알겠어요.`,`Yes, I understand.`,`Ja, verstanden.`,{pron:`네, 알게써요`}),e(`b11-p23`,`아니요, 모르겠어요.`,`No, I don’t understand.`,`Nein, das verstehe ich nicht.`,{pron:`아니요, 모르게써요`}),e(`b11-p24`,`알겠어요.`,`I understand. / Got it.`,`Verstanden. / Alles klar.`,{pron:`알게써요`}),e(`b11-p25`,`모르겠어요.`,`I don’t know. / I don’t understand.`,`Weiß ich nicht. / Verstehe ich nicht.`,{pron:`모르게써요`})]}]},{id:`b12`,number:12,label:`Kapitel 12`,book:n,title:`Expression 2`,titleDe:`Begrüßen, danken, sich verabschieden`,goal:`Koreanische Begrüßungen und Höflichkeitsformeln je nach Situation verstehen und benutzen.`,sections:[{id:`b12-1`,title:`Greetings when meeting for the first time`,titleDe:`Begrüßen und kennenlernen`,pages:`S. 233–235`,items:[e(`b12-p01`,`안녕하세요?`,`Hello.`,`Hallo. / Guten Tag.`,{note:`höflich, im Alltag`}),e(`b12-p02`,`네, 안녕하세요?`,`Yes, hello.`,`Ja, hallo.`,{note:`Antwort auf 안녕하세요?`}),e(`b12-p03`,`안녕하십니까?`,`Hello. (very formal)`,`Guten Tag. (sehr förmlich)`,{pron:`안녕하심니까`,note:`sehr höflich: Nachrichten, Vorstellungsgespräch, Rede`}),e(`b12-p04`,`안녕?`,`Hi.`,`Hallo. / Hi.`,{note:`unter Freunden und zu Kindern`}),e(`b12-p05`,`처음 뵙겠습니다.`,`Nice to meet you. (lit. "I see you for the first time")`,`Freut mich, Sie kennenzulernen. (wörtl. „Ich sehe Sie zum ersten Mal“)`,{pron:`처음 뵙껟씀니다`}),e(`b12-p06`,`만나서 반갑습니다.`,`Nice to meet you.`,`Schön, Sie kennenzulernen.`,{pron:`만나서 반갑씀니다`}),e(`b12-p07`,`네, 반가워요.`,`Yes, nice to meet you too.`,`Ja, freut mich auch.`),e(`b12-p08`,`반가워요.`,`Nice to meet you.`,`Freut mich.`)]},{id:`b12-2`,title:`Gratitude and apology`,titleDe:`Danken und sich entschuldigen`,pages:`S. 236–238`,items:[e(`b12-p09`,`실례합니다.`,`Excuse me.`,`Entschuldigung. (um jemanden anzusprechen)`,{pron:`실례함니다`}),e(`b12-p10`,`감사합니다.`,`Thank you.`,`Vielen Dank.`,{pron:`감사함니다`}),e(`b12-p11`,`아닙니다.`,`Not at all. / You’re welcome.`,`Gern geschehen. / Keine Ursache.`,{pron:`아님니다`,note:`Antwort auf 감사합니다`}),e(`b12-p12`,`고마워요.`,`Thanks.`,`Danke.`),e(`b12-p13`,`별말씀을요.`,`Don’t mention it.`,`Nicht der Rede wert.`,{pron:`별말쓰므료`,note:`Antwort auf 고마워요`}),e(`b12-p14`,`고맙습니다.`,`Thank you.`,`Danke schön.`,{pron:`고맙씀니다`}),e(`b12-p15`,`아니에요.`,`Not at all.`,`Keine Ursache.`,{note:`Antwort auf 고맙습니다`}),e(`b12-p16`,`죄송합니다.`,`I’m sorry. (formal)`,`Es tut mir leid. (förmlich)`,{pron:`죄송함니다`}),e(`b12-p17`,`괜찮아요.`,`It’s okay.`,`Macht nichts. / Schon gut.`,{pron:`괜차나요`,note:`Antwort auf 죄송합니다`}),e(`b12-p18`,`미안합니다.`,`I’m sorry.`,`Entschuldigung. / Tut mir leid.`,{pron:`미안함니다`}),e(`b12-p19`,`괜찮습니다.`,`It’s okay. (formal)`,`Macht nichts. (förmlich)`,{pron:`괜찬씀니다`,note:`Antwort auf 미안합니다`})]},{id:`b12-3`,title:`Meals and birthdays`,titleDe:`Beim Essen und zum Geburtstag`,pages:`S. 239–241`,items:[e(`b12-p20`,`맛있게 먹어요.`,`Enjoy your meal.`,`Guten Appetit.`,{pron:`마딛께 머거요`,note:`auch [마싣께 머거요]`}),e(`b12-p21`,`잘 먹겠습니다.`,`Thank you for the meal. (before eating)`,`Danke für das Essen. (vor dem Essen)`,{pron:`잘 먹껟씀니다`}),e(`b12-p22`,`맛있게 먹었어요?`,`Did you enjoy your meal?`,`Hat es geschmeckt?`,{pron:`마딛께 머거써요`,note:`auch [마싣께 머거써요]`}),e(`b12-p23`,`잘 먹었습니다.`,`Thank you for the meal. (after eating)`,`Danke für das Essen. (nach dem Essen)`,{pron:`잘 머걷씀니다`}),e(`b12-p24`,`생일 축하해요.`,`Happy birthday.`,`Alles Gute zum Geburtstag.`,{pron:`생일 추카해요`})]},{id:`b12-4`,title:`Saying goodbye`,titleDe:`Sich verabschieden`,pages:`S. 242–245`,items:[e(`b12-p25`,`안녕히 가세요.`,`Goodbye. (to someone leaving)`,`Auf Wiedersehen. (zu jemandem, der geht)`),e(`b12-p26`,`안녕히 계세요.`,`Goodbye. (to someone staying)`,`Auf Wiedersehen. (zu jemandem, der bleibt)`,{pron:`안녕히 게세요`,note:`wer geht, sagt das zu dem, der bleibt`}),e(`b12-p27`,`잘 가요.`,`Bye. / Take care.`,`Tschüss. / Komm gut heim.`,{note:`freundlich, zu Gleichaltrigen`}),e(`b12-p28`,`또 봐요.`,`See you again.`,`Bis bald. / Bis dann.`),e(`b12-p29`,`안녕.`,`Bye.`,`Tschüss.`,{note:`unter Freunden`})]}]}],c=Object.fromEntries(s.flatMap(e=>(e.topics??[]).map(t=>[t.id,{...t,chapter:e.number}])));s.flatMap(e=>e.sections.flatMap(t=>t.items.map(n=>({...n,chapter:e.number,chapterLabel:e.label,book:e.book,sectionId:t.id}))));var l=e=>e.split(`
`).map(e=>e.trim()).filter(e=>e&&!e.startsWith(`#`)).map(e=>e.split(`|`).map(e=>e.trim())),u=e=>String(e).padStart(2,`0`);function d(e,t,n){let r=t===`word`?`w`:`p`;return l(n).map(([n,i,a,o],s)=>{let c=n.split(` / `);return{id:`${e}-${r}${u(s+1)}`,kind:t,ko:c[0],en:i,de:a,...o?{note:o}:{},...c.length>1?{accepted:c.slice(1)}:{}}})}function f(e,t){return t.map((t,n)=>({id:`${e}-g${n+1}`,title:t.title,explanation:t.explanation.trim(),...t.rules?{rules:l(t.rules).map(([e,t,n])=>({when:e,form:t,examples:n}))}:{},examples:l(t.examples).map(([e,t,n])=>({ko:e,en:t,de:n})),...t.drills?{drills:l(t.drills).map(p)}:{},...t.mistakes?{mistakes:l(t.mistakes).map(([e,t,n])=>({wrong:e,right:t,why:n}))}:{}}))}function p([e,t,n,r,i]){return{q:e,a:t.split(`/`).map(e=>e.trim()),wrong:n?n.split(`,`).map(e=>e.trim()).filter(Boolean):[],de:r,...i?{hint:i}:{}}}function m(e){let t=[{id:`${e.id}-1`,title:`어휘 및 표현`,titleDe:`Wörter und Ausdrücke`,pages:e.pages,items:d(e.id,`word`,e.words)},{id:`${e.id}-2`,title:`문장`,titleDe:`Sätze aus dem Kapitel`,pages:e.pages,items:d(e.id,`phrase`,e.phrases)}];return{id:e.id,number:e.number,label:`${e.number}과`,book:e.book,title:e.title,titleDe:e.titleDe,goal:e.goal,grammar:f(e.id,e.grammar),...e.topics?{topics:e.topics}:{},sections:t}}var h=[m({id:`k1-04`,number:4,book:r,title:`여기가 지훈 씨의 학교입니까?`,titleDe:`Ist das hier Jihoons Schule?`,goal:`Schule und Klassenzimmer beschreiben. Grammatik: 과/와, 하고 (und), 의 (Besitz).`,pages:`S. 57–68`,words:`
공부하다 | to study | lernen, studieren
만나다 | to meet | treffen
학교 | school | Schule
도서관 | library | Bibliothek
식당 | restaurant | Restaurant, Mensa
교실 | classroom | Klassenzimmer
건물 | building | Gebäude
있다 | there is; to have | es gibt; haben
없다 | there is no; not to have | es gibt nicht; nicht haben
넓다 | to be wide, spacious | weit, geräumig sein
따라 하세요 | Repeat after me. | Sprecht nach.
질문이 있어요 | I have a question. | Ich habe eine Frage.
잘 모르겠어요 | I don't really know. | Das weiß ich nicht genau.
질문 | question | Frage
모르다 | to not know | nicht wissen
책상 | desk | Schreibtisch
의자 | chair | Stuhl
지도 | map | Landkarte
칠판 | blackboard | Tafel
시계 | clock, watch | Uhr
컴퓨터 | computer | Computer
`,phrases:`
한국어를 공부합니다. | I study Korean. | Ich lerne Koreanisch.
리사 씨를 만납니다. | I'm meeting Lisa. | Ich treffe Lisa.
학교, 식당, 도서관은 건물입니다. | Schools, restaurants and libraries are buildings. | Schulen, Restaurants und Bibliotheken sind Gebäude.
학생이 많습니다. | There are a lot of students. | Es gibt viele Studenten.
학생이 없습니다. | There are no students. | Es gibt keine Studenten.
학교가 넓습니다. | The school is big. | Die Schule ist groß.
여러분, 따라 하세요. | Everyone, repeat after me. | Alle bitte nachsprechen.
선생님, 질문이 있어요. | Teacher, I have a question. | Entschuldigung, ich habe eine Frage.
선생님, 잘 모르겠어요. | Teacher, I don't know. | Das verstehe ich nicht ganz.
저는 형하고 누나가 있습니다. | I have an older brother and an older sister. | Ich habe einen älteren Bruder und eine ältere Schwester.
저는 나타샤 씨와 리사 씨를 만납니다. | I'm meeting Natasha and Lisa. | Ich treffe Natascha und Lisa.
선생님의 개가 귀엽습니다. | The teacher's dog is cute. | Der Hund der Lehrerin ist süß.
여기가 지훈 씨의 학교입니까? | Is this Jihoon's school? | Ist das hier Jihoons Schule?
누구의 가방입니까? | Whose bag is it? | Wessen Tasche ist das?
여러분의 학교는 어때요? | How is your school? | Wie ist eure Schule?
우리 교실입니다. 교실이 넓습니다. | This is our classroom. It is spacious. | Das ist unser Klassenzimmer. Es ist geräumig.
책상하고 의자가 많습니다. | There are many desks and chairs. | Es gibt viele Tische und Stühle.
하지만 컴퓨터는 없습니다. | But there is no computer. | Aber einen Computer gibt es nicht.
이것은 제 책상입니다. | This is my desk. | Das ist mein Schreibtisch.
저와 리사 씨는 한국어를 공부합니다. | Lisa and I study Korean. | Lisa und ich lernen Koreanisch.
`,grammar:[{title:`N과/와, N하고 – „und“ zwischen Nomen`,explanation:`
Verbindet **zwei Nomen** zu einer Aufzählung: „A und B“. Auch „mit“ (리사 씨**하고** 공부해요 = mit Lisa).

- **과/와** klingt eher schriftlich: nach Batchim **과**, nach Vokal **와**.
- **하고** passt immer und ist in Gesprächen üblicher.

Achtung: Nur zwischen **Nomen**! Sätze verbindest du mit 그리고 oder später mit -고.`,rules:`
Nomen endet auf Konsonant (Batchim) | 과 · 하고 | 선생님과 · 선생님하고 · 책상과 의자
Nomen endet auf Vokal | 와 · 하고 | 학교와 · 한국어와 · 시계하고 지도`,examples:`
저는 형과 누나가 있습니다. | I have an older brother and an older sister. | Ich habe einen älteren Bruder und eine ältere Schwester.
나타샤 씨하고 리사 씨를 만납니다. | I'm meeting Natasha and Lisa. | Ich treffe Natascha und Lisa.
책상하고 의자가 많습니다. | There are many desks and chairs. | Es gibt viele Tische und Stühle.`,drills:`
저는 빵___ 우유를 먹습니다. | 과/하고 | 와,을 | Ich esse Brot und trinke Milch.
사과___ 바나나가 있습니다. | 와/하고 | 과,의 | Es gibt Äpfel und Bananen.
책상___ 의자가 많습니다. | 과/하고 | 와,도 | Es gibt viele Tische und Stühle.
시계___ 지도가 있습니다. | 와/하고 | 과,의 | Es gibt eine Uhr und eine Landkarte.
지훈 씨는 동생___ 학교에 갑니다. | 과/하고 | 와,를 | Jihoon geht mit seinem jüngeren Geschwister zur Schule.`,mistakes:`
학교과 도서관 | 학교와 도서관 | 학교 endet auf Vokal → 와
선생님와 학생 | 선생님과 학생 | 선생님 endet auf ㅁ → 과
공부하고와 일합니다 | 공부하고 일합니다 | 과/와 nur zwischen Nomen, nicht nach Verben`},{title:`N의 – Besitz („von“, Genitiv)`,explanation:`
**A의 B** = „B von A“, „As B“: 선생님**의** 개 = der Hund der Lehrerin. Der Besitzer steht **vorne**.

- Aussprache: 의 klingt hier meist wie **[에]**: 지훈 씨의 [지훈 씨에].
- Im Gespräch fällt 의 oft weg: 지훈 씨 학교, 우리 교실.
- Kurzformen: **저의 → 제**, **나의 → 내**, **너의 → 네**.`,rules:`
nach Batchim und nach Vokal gleich | 의 | 선생님의 · 오빠의 · 리사 씨의
저 (ich, höflich) + 의 | 제 | 제 책상 · 제 이름
나 (ich) + 의 | 내 | 내 가방`,examples:`
선생님의 개가 귀엽습니다. | The teacher's dog is cute. | Der Hund der Lehrerin ist süß.
여기가 지훈 씨의 학교입니까? | Is this Jihoon's school? | Ist das hier Jihoons Schule?
이것은 제 책상입니다. | This is my desk. | Das ist mein Schreibtisch.`,drills:`
이것은 리사 씨___ 가방입니다. | 의 | 이,를 | Das ist Lisas Tasche.
누구___ 가방입니까? | 의 | 가,를 | Wessen Tasche ist das?
선생님___ 개가 귀엽습니다. | 의 | 이,과 | Der Hund der Lehrerin ist süß.
이것은 ___ 책상입니다. | 제 | 저,저는 | Das ist mein Schreibtisch. | 저의 kurz
나타샤 씨___ 오빠는 가수입니다. | 의 | 와,도 | Nataschas älterer Bruder ist Sänger.`,mistakes:`
저의 책 (geht, aber steif) | 제 책 | 저의 wird fast immer zu 제
가방의 리사 씨 | 리사 씨의 가방 | der Besitzer steht vorne`}]}),m({id:`k1-05`,number:5,book:r,title:`날씨가 좋지 않아요`,titleDe:`Das Wetter ist nicht gut`,goal:`Über Wetter und Jahreszeiten sprechen. Grammatik: -아요/어요 (höflich-informell), -지 않다 / 안 (Verneinung).`,pages:`S. 69–80`,words:`
날씨 | weather | Wetter
흐리다 | to be cloudy | bewölkt sein
맑다 | to be clear, sunny | klar, sonnig sein
눈 | snow | Schnee
비 | rain | Regen
오다 | to come; to fall (rain, snow) | kommen; fallen (Regen, Schnee)
덥다 | to be hot | heiß sein
춥다 | to be cold | kalt sein
따뜻하다 | to be warm | warm sein
시원하다 | to be cool | kühl, frisch sein
봄 | spring | Frühling
여름 | summer | Sommer
가을 | autumn | Herbst
겨울 | winter | Winter
계절 | season | Jahreszeit
하늘 | sky | Himmel
내리다 | to fall (rain, snow) | fallen (Regen, Schnee)
바람 | wind | Wind
불다 | to blow | wehen
어떻다 | to be how | wie sein
`,phrases:`
오늘 날씨가 좋습니다. | Today's weather is good. | Heute ist das Wetter gut.
하늘이 흐립니다. | The sky is cloudy. | Der Himmel ist bewölkt.
하늘이 맑습니다. | The sky is clear. | Der Himmel ist klar.
눈이 옵니다. | It's snowing. | Es schneit.
비가 옵니다. | It's raining. | Es regnet.
날씨가 덥습니다. | The weather is hot. | Es ist heiß.
날씨가 춥습니다. | The weather is cold. | Es ist kalt.
봄입니다. 날씨가 따뜻합니다. | It's spring. The weather is warm. | Es ist Frühling. Es ist warm.
가을입니다. 날씨가 시원합니다. | It's autumn. The weather is cool. | Es ist Herbst. Es ist kühl.
날씨가 어떻습니까? | How is the weather? | Wie ist das Wetter?
날씨가 좋아요. | The weather is good. | Das Wetter ist gut.
날씨가 좋지 않아요. | The weather isn't good. | Das Wetter ist nicht gut.
날씨가 안 좋아요. | The weather isn't good. | Das Wetter ist nicht gut. | kurze Verneinung mit 안
여러분 나라는 따뜻해요? 추워요? | Is your country warm or cold? | Ist es in deinem Land warm oder kalt?
무슨 계절을 좋아해요? | Which season do you like? | Welche Jahreszeit magst du?
한국은 봄, 여름, 가을, 겨울이 있어요. | Korea has spring, summer, autumn and winter. | Korea hat Frühling, Sommer, Herbst und Winter.
봄은 바람이 많이 불어요. | In spring it's very windy. | Im Frühling weht viel Wind.
여름은 아주 더워요. 자주 비가 와요. | Summer is very hot. It rains often. | Der Sommer ist sehr heiß. Es regnet oft.
가을은 춥지 않아요. 그리고 덥지 않아요. | Autumn is not cold and not hot. | Der Herbst ist nicht kalt und nicht heiß.
겨울은 추워요. 눈도 내려요. | Winter is cold. It also snows. | Der Winter ist kalt. Es schneit auch.
`,grammar:[{title:`-아요/어요 – die höflich-informelle Form`,explanation:`
Die Form für **fast alle Gespräche**: höflich, aber nicht steif (lockerer als -습니다). Frage und Aussage sind gleich – nur die Stimme geht bei der Frage hoch: 날씨가 좋아요? ↗

So bildest du sie: **-다** weg, dann auf den **letzten Vokal** des Stamms schauen:
- **ㅏ oder ㅗ** → **-아요**: 좋다 → 좋아요, 많다 → 많아요
- **alle anderen Vokale** → **-어요**: 있다 → 있어요, 먹다 → 먹어요
- **하다** → **해요**: 공부하다 → 공부해요

Endet der Stamm auf Vokal, verschmilzt alles: 가- + 아요 → **가요**, 오- + 아요 → **와요**, 마시- + 어요 → **마셔요**, 배우- + 어요 → **배워요**. ㅂ-Stämme: 덥다 → **더워요**, 춥다 → **추워요**. ㅡ fällt weg: 나쁘다 → **나빠요**, 예쁘다 → **예뻐요**.`,rules:`
letzter Vokal ㅏ / ㅗ | -아요 | 좋다 → 좋아요 · 많다 → 많아요 · 맑다 → 맑아요 · 오다 → 와요
anderer Vokal | -어요 | 있다 → 있어요 · 먹다 → 먹어요 · 흐리다 → 흐려요 · 내리다 → 내려요
하다 | 해요 | 공부하다 → 공부해요 · 따뜻하다 → 따뜻해요
ㅂ am Ende (덥다, 춥다) | -워요 | 덥다 → 더워요 · 춥다 → 추워요
ㅡ am Ende | ㅡ fällt weg | 예쁘다 → 예뻐요 · 나쁘다 → 나빠요`,examples:`
날씨가 좋아요. | The weather is good. | Das Wetter ist gut.
비가 와요. | It's raining. | Es regnet.
여름은 아주 더워요. | Summer is very hot. | Der Sommer ist sehr heiß.`,drills:`
날씨가 ___? (좋다) | 좋아요 | 좋어요,좋해요,좋습니다요 | Ist das Wetter gut?
하늘이 ___. (맑다) | 맑아요 | 맑어요,맑요 | Der Himmel ist klar.
사과가 ___. (있다) | 있어요 | 있아요,있요 | Es gibt Äpfel.
비가 ___. (오다) | 와요 | 오어요,오요,와어요 | Es regnet.
겨울은 ___. (춥다) | 추워요 | 춥어요,추와요 | Der Winter ist kalt.
봄은 날씨가 ___. (따뜻하다) | 따뜻해요 | 따뜻하요,따뜻어요 | Im Frühling ist es warm.
하늘이 ___. (흐리다) | 흐려요 | 흐리어요,흐리아요 | Der Himmel ist bewölkt.`,mistakes:`
좋어요 | 좋아요 | 좋- hat ㅗ → -아요
먹아요 | 먹어요 | 먹- hat ㅓ → -어요
덥어요 | 더워요 | ㅂ wird zu 우: 더우- + 어요 → 더워요
공부하어요 | 공부해요 | 하다 → 해요`},{title:`-지 않다 / 안 – nicht`,explanation:`
Zwei Wege, ein Verb oder Adjektiv zu **verneinen** – beide bedeuten dasselbe:
- **Stamm + 지 않다**: 좋**지 않아요**, 오**지 않아요** (etwas formeller)
- **안 + Verb**: **안** 좋아요, **안** 와요 (kurz, im Gespräch häufig)

Bei **Nomen + 하다** steht 안 direkt vor 하다: 공부 **안** 해요 (nicht: 안 공부해요). Aber bei Adjektiven mit 하다: **안** 따뜻해요.
Für Nomen verneinst du mit **아니다** (2과), für 있다 nimmst du **없다**.`,rules:`
Stamm + 지 않다 | -지 않아요 | 먹다 → 먹지 않아요 · 좋다 → 좋지 않아요 · 오다 → 오지 않아요
안 + Verb/Adjektiv | 안 … | 안 먹어요 · 안 좋아요 · 안 와요
Nomen + 하다 (Verb) | N 안 해요 | 공부하다 → 공부 안 해요 · 전화 안 해요`,examples:`
날씨가 좋지 않아요. | The weather isn't good. | Das Wetter ist nicht gut.
날씨가 안 좋아요. | The weather isn't good. | Das Wetter ist nicht gut.
가을은 춥지 않아요. | Autumn isn't cold. | Der Herbst ist nicht kalt.`,drills:`
아니요, 눈이 ___ 않아요. | 오지 | 오,와,안 오 | Nein, es schneit nicht.
아니요, 날씨가 ___ 좋아요. | 안 | 못,지,않 | Nein, das Wetter ist nicht gut.
가을은 덥___ 않아요. | 지 | 어,고,안 | Im Herbst ist es nicht heiß.
저는 주말에 공부 ___ 해요. | 안 | 않,지,안 공부 | Am Wochenende lerne ich nicht.
하늘이 흐리지 ___. | 않아요 | 안요,아니에요,없어요 | Der Himmel ist nicht bewölkt.`,mistakes:`
안 공부해요 | 공부 안 해요 | bei Nomen + 하다 steht 안 vor 하다
좋지 안아요 | 좋지 않아요 | 않다 schreibt man mit ㄶ
학생이 안이에요 | 학생이 아니에요 | Nomen verneint man mit 아니다`}]}),m({id:`k1-06`,number:6,book:r,title:`친구한테 편지를 써요`,titleDe:`Ich schreibe einem Freund einen Brief`,goal:`Über Freunde sprechen, sich bedanken und entschuldigen, einen Brief schreiben. Grammatik: 에게/한테 (an, für), 만 (nur).`,pages:`S. 83–94`,words:`
선물 | present | Geschenk
카드 | card | Karte
편지 | letter | Brief
주다 | to give | geben
보내다 | to send | schicken
쓰다 | to write | schreiben
생일 | birthday | Geburtstag
실례합니다 | Excuse me. | Entschuldigung (um etwas zu fragen)
감사합니다 | Thank you. | Danke (höflich)
고마워요 | Thanks. | Danke
미안해요 | I'm sorry. | Tut mir leid.
죄송합니다 | I'm sorry. (formal) | Es tut mir sehr leid. (höflich)
만나서 반갑습니다 | Nice to meet you. | Schön, Sie kennenzulernen.
괜찮아요 | It's okay. | Das macht nichts. / Alles gut.
안녕히 가세요 | Goodbye (to someone leaving) | Auf Wiedersehen (zu dem, der geht)
안녕히 계세요 | Goodbye (to someone staying) | Auf Wiedersehen (zu dem, der bleibt)
또 봐요 | See you again. | Bis bald.
천만에요 | You're welcome. | Gern geschehen.
별말씀을요 | Don't mention it. | Nicht der Rede wert.
축하하다 | to congratulate | gratulieren
요즘 | these days | in letzter Zeit, zurzeit
지내다 | to get along, to live | (es) gehen, verbringen
건강 | health | Gesundheit
도와주다 | to help | helfen
힘들다 | to be hard, tough | anstrengend, schwer sein
연락하다 | to contact | sich melden, kontaktieren
`,phrases:`
생일 선물이에요. | It's a birthday present. | Das ist ein Geburtstagsgeschenk.
카드를 줘요. | I give a card. | Ich gebe eine Karte.
편지를 보내요. | I send a letter. | Ich schicke einen Brief.
편지를 써요. | I write a letter. | Ich schreibe einen Brief.
실례합니다. 세종학교가 어디에 있어요? | Excuse me. Where is Sejong School? | Entschuldigung, wo ist die Sejong-Schule?
선생님, 감사합니다. | Thank you, teacher. | Vielen Dank, Herr Lehrer.
쯔엉 씨, 고마워요. | Thank you, Truong. | Danke, Truong.
지훈 씨, 미안해요. | I'm sorry, Jihoon. | Tut mir leid, Jihoon.
선생님, 죄송합니다. | I'm sorry, teacher. | Entschuldigen Sie bitte.
아니에요. 괜찮아요. | No, it's okay. | Nein, das macht nichts.
안녕히 가세요. 또 봐요. | Goodbye. See you again. | Tschüss, bis bald.
동생에게 책을 줘요. | I give a book to my younger sibling. | Ich gebe meinem Geschwister ein Buch.
동생한테 책을 줘요. | I give a book to my younger sibling. | Ich gebe meinem Geschwister ein Buch. | 한테 = im Gespräch
가영 씨가 리사 씨에게 전화를 해요. | Gayoung calls Lisa. | Gayoung ruft Lisa an.
나타샤 씨는 친구한테 편지를 써요. | Natasha writes a letter to a friend. | Natascha schreibt einer Freundin einen Brief.
저와 언니는 회사원이에요. 동생만 학생이에요. | My sister and I are office workers. Only my younger sibling is a student. | Meine Schwester und ich sind Angestellte. Nur mein Geschwister ist Schüler.
생일 정말 축하해요. | Happy birthday! | Alles Gute zum Geburtstag!
요즘 잘 지내요? | How are you doing these days? | Wie geht es dir zurzeit?
친구들이 저를 많이 도와줘요. | My friends help me a lot. | Meine Freunde helfen mir sehr.
그래서 별로 힘들지 않아요. | So it's not very hard. | Deshalb ist es nicht so anstrengend.
이번에는 서울 사진만 있어요. | This time there are only photos of Seoul. | Diesmal sind nur Fotos von Seoul dabei.
그럼 우리 또 연락해요. | Then let's keep in touch. | Dann melden wir uns wieder.
`,grammar:[{title:`N에게 / N한테 – an jemanden, für jemanden`,explanation:`
Zeigt, **an wen** sich eine Handlung richtet: jemandem etwas **geben, schicken, schreiben, anrufen** (Dativ im Deutschen).
- **에게** klingt etwas schriftlicher, **한테** ist im Gespräch üblich. Beide stehen nach Batchim und Vokal gleich.
- Nur für **Personen und Tiere**! Für Orte und Dinge nimmst du **에**: 회사**에** 전화해요.
- Höflich (für Ältere): **께** – kommt in Band 2.`,rules:`
nach Batchim und Vokal gleich | 에게 · 한테 | 동생에게 · 동생한테 · 누나에게 · 오빠한테
Ort oder Sache (kein Mensch) | 에 | 회사에 전화해요 · 학교에 편지를 보내요`,examples:`
동생에게 책을 줘요. | I give a book to my younger sibling. | Ich gebe meinem Geschwister ein Buch.
친구한테 편지를 써요. | I write a letter to a friend. | Ich schreibe einem Freund einen Brief.
제가 에바 씨한테 선물을 보내요. | I'm sending Eva a present. | Ich schicke Eva ein Geschenk.`,drills:`
가영 씨가 리사 씨___ 전화를 해요. | 에게/한테 | 를,에서,의 | Gayoung ruft Lisa an.
나타샤 씨는 친구___ 편지를 써요. | 한테/에게 | 를,와,에서 | Natascha schreibt einer Freundin einen Brief.
저는 동생___ 선물을 줬어요. | 에게/한테 | 이,을,에서 | Ich habe meinem Geschwister ein Geschenk gegeben.
선생님___ 카드를 보내요. | 에게/한테 | 을,의,에서 | Ich schicke dem Lehrer eine Karte.
회사___ 전화해요. | 에 | 에게,한테,를 | Ich rufe in der Firma an. | Firma = Ort`,mistakes:`
친구를 편지를 써요 | 친구한테 편지를 써요 | Empfänger bekommt 한테/에게
회사한테 전화해요 | 회사에 전화해요 | 한테/에게 nur für Personen`},{title:`N만 – nur`,explanation:`
**만** = „nur“, direkt ans Nomen. Es **ersetzt** 이/가 und 을/를 (bei 은/는 und anderen Partikeln steht es davor: 동생**만**은, 서울**에만**).
- 동생**만** 학생이에요. = Nur mein Geschwister ist Schüler.
- 서울 사진**만** 있어요. = Es gibt nur Fotos von Seoul.`,rules:`
statt 이/가 | N만 | 동생이 → 동생만
statt 을/를 | N만 | 김치를 → 김치만 · 사진을 → 사진만
mit Ortspartikel | N에만, N에서만 | 집에만 있어요 · 학교에서만 공부해요`,examples:`
동생만 학생이에요. | Only my younger sibling is a student. | Nur mein Geschwister ist Schüler.
이번에는 서울 사진만 있어요. | This time there are only photos of Seoul. | Diesmal sind nur Fotos von Seoul dabei.
저는 커피만 마셔요. | I only drink coffee. | Ich trinke nur Kaffee.`,drills:`
저와 언니는 회사원이에요. 동생___ 학생이에요. | 만 | 도,은,과 | Nur mein Geschwister ist Schüler.
저는 커피___ 마셔요. | 만 | 를만,도,와 | Ich trinke nur Kaffee.
주말에는 집에___ 있어요. | 만 | 서,를,도 | Am Wochenende bin ich nur zu Hause.
이번에는 서울 사진___ 있어요. | 만 | 을,의,과 | Diesmal gibt es nur Fotos von Seoul.`,mistakes:`
커피를만 마셔요 | 커피만 마셔요 | 만 ersetzt 을/를
동생이만 학생이에요 | 동생만 학생이에요 | 만 ersetzt 이/가`}]}),m({id:`k1-07`,number:7,book:r,title:`지금 어디에 있어요?`,titleDe:`Wo bist du gerade?`,goal:`Sagen, wo etwas ist und wo man etwas tut. Grammatik: (Ort)에 있다/없다, (Ort)에서 + Tätigkeit.`,pages:`S. 95–106`,words:`
어디 | where | wo
서점 | bookstore | Buchhandlung
기숙사 | dormitory | Wohnheim
책 | book | Buch
공책 | notebook | Heft
연필 | pencil | Bleistift
앞 | front | vor, vorne
뒤 | behind | hinter, hinten
옆 | next to | neben
위 | on, above | auf, über
아래 | under | unter
안 | inside | in, drinnen
밖 | outside | draußen, außerhalb
사이 | between | zwischen
가운데 | middle | Mitte
운동장 | playground, sports field | Sportplatz
나무 | tree | Baum
휴대 전화 | mobile phone | Handy
방 | room | Zimmer
집 | house, home | Haus, Zuhause
은행 | bank | Bank
회사 | company | Firma
살다 | to live | wohnen, leben
쉬다 | to rest | sich ausruhen
일하다 | to work | arbeiten
`,phrases:`
쯔엉 씨는 어디에 살아요? | Where does Truong live? | Wo wohnt Truong?
서점에 책이 많아요. | There are many books in the bookstore. | In der Buchhandlung gibt es viele Bücher.
기숙사가 어디입니까? | Where is the dormitory? | Wo ist das Wohnheim?
나타샤 씨가 책을 읽어요. | Natasha is reading a book. | Natascha liest ein Buch.
저한테 연필이 없어요. | I don't have a pencil. | Ich habe keinen Bleistift.
나타샤 씨가 나무 앞에 있어요. | Natasha is in front of the tree. | Natascha ist vor dem Baum.
나타샤 씨가 나무 뒤에 있어요. | Natasha is behind the tree. | Natascha ist hinter dem Baum.
나타샤 씨가 나무 옆에 있어요. | Natasha is next to the tree. | Natascha ist neben dem Baum.
책이 책상 위에 있어요. | The book is on the desk. | Das Buch liegt auf dem Tisch.
책이 책상 아래에 있어요. | The book is under the desk. | Das Buch liegt unter dem Tisch.
책과 공책 사이에 연필이 있습니다. | There is a pencil between the book and the notebook. | Zwischen Buch und Heft liegt ein Bleistift.
운동장 가운데 나타샤 씨가 있습니다. | Natasha is in the middle of the field. | Natascha steht mitten auf dem Sportplatz.
휴대 전화가 어디에 있어요? | Where is the mobile phone? | Wo ist das Handy?
휴대 전화가 책상 위에 있어요. | The phone is on the desk. | Das Handy liegt auf dem Tisch.
지금 뭘 해요? | What are you doing now? | Was machst du gerade?
방에서 쉬어요. | I'm resting in my room. | Ich ruhe mich im Zimmer aus.
저는 도서관에서 한국어를 공부해요. | I study Korean in the library. | Ich lerne in der Bibliothek Koreanisch.
제임스 씨는 한국 회사에서 일해요. | James works at a Korean company. | James arbeitet bei einer koreanischen Firma.
은행이 회사 앞에 있어요. | The bank is in front of the company. | Die Bank ist vor der Firma.
지금 어디에 있어요? | Where are you now? | Wo bist du gerade?
`,grammar:[{title:`(Ort)에 있다/없다 – wo etwas ist`,explanation:`
**에** nach einem Ort sagt, **wo** sich jemand oder etwas **befindet** – zusammen mit **있다** (da sein) oder **없다** (nicht da sein).

Ortswörter kommen **nach** dem Nomen, dann 에: 책상 **위에** (auf dem Tisch), 나무 **앞에** (vor dem Baum), 은행 **옆에** (neben der Bank).
Bauplan: **[Ding]이/가 [Bezugsding] [Ortswort]에 있어요.**`,rules:`
nach Batchim und Vokal gleich | 에 | 집에 · 방에 · 학교에 · 회사에
Ortswort nach dem Nomen | N 위/아래/앞/뒤/옆/안에 | 책상 위에 · 나무 뒤에 · 가방 안에
zwischen A und B | A와/과 B 사이에 | 책과 공책 사이에`,examples:`
휴대 전화가 책상 위에 있어요. | The phone is on the desk. | Das Handy liegt auf dem Tisch.
동생이 집에 없어요. | My younger sibling isn't at home. | Mein Geschwister ist nicht zu Hause.
은행이 회사 앞에 있어요. | The bank is in front of the company. | Die Bank ist vor der Firma.`,drills:`
동생이 집___ 있어요? | 에 | 에서,를,이 | Ist dein Geschwister zu Hause?
책이 책상 ___에 있어요. | 위 | 앞에,위에서,위를 | Das Buch liegt auf dem Tisch.
연필이 가방 ___에 있어요. | 안 | 밖에,안에서,안을 | Der Bleistift ist in der Tasche.
은행이 어디___ 있어요? | 에 | 에서,가,를 | Wo ist die Bank?
책과 공책 ___에 연필이 있어요. | 사이 | 옆에,사이에서,가운데에서 | Zwischen Buch und Heft liegt ein Bleistift.`,mistakes:`
위에 책상 | 책상 위에 | erst das Ding, dann das Ortswort
도서관에서 있어요 | 도서관에 있어요 | 있다/없다 → 에 (nicht 에서)`},{title:`(Ort)에서 – wo man etwas tut`,explanation:`
**에서** markiert den Ort, an dem eine **Handlung** stattfindet: lernen, essen, arbeiten, sich ausruhen …
- **에** = wo etwas ist (있다/없다) oder wohin man geht (가다/오다)
- **에서** = wo man etwas **tut**

Merksatz: 도서관**에** 있어요 (Ich bin in der Bibliothek). 도서관**에서** 공부해요 (Ich lerne in der Bibliothek).`,rules:`
Ort + Handlung | 에서 | 집에서 쉬어요 · 학교에서 공부해요 · 회사에서 일해요
Ort + 있다/없다/살다 | 에 | 집에 있어요 · 서울에 살아요 | 살다 geht auch mit 에서`,examples:`
방에서 쉬어요. | I'm resting in my room. | Ich ruhe mich im Zimmer aus.
저는 도서관에서 한국어를 공부해요. | I study Korean in the library. | Ich lerne in der Bibliothek Koreanisch.
우리는 학교 도서관에서 공부해요. | We study in the school library. | Wir lernen in der Schulbibliothek.`,drills:`
저는 도서관___ 한국어를 공부해요. | 에서 | 에,을,이 | Ich lerne in der Bibliothek Koreanisch.
제임스 씨는 한국 회사___ 일해요. | 에서 | 에,를,와 | James arbeitet bei einer koreanischen Firma.
지금 방___ 쉬어요. | 에서 | 에,을,의 | Ich ruhe mich gerade im Zimmer aus.
동생은 지금 집___ 있어요. | 에 | 에서,을,의 | Mein Geschwister ist gerade zu Hause.
식당___ 밥을 먹어요. | 에서 | 에,가,의 | Ich esse im Restaurant.`,mistakes:`
식당에 밥을 먹어요 | 식당에서 밥을 먹어요 | essen = Handlung → 에서
집에서 있어요 | 집에 있어요 | 있다 → 에`}]}),m({id:`k1-08`,number:8,book:r,title:`토요일에 친구를 만났어요`,titleDe:`Am Samstag habe ich einen Freund getroffen`,goal:`Datum, Wochentage und Uhrzeit, über Vergangenes sprechen. Grammatik: -았/었- (Vergangenheit), (Zeit)에.`,pages:`S. 107–118`,words:`
일 | one (Sino-Korean); day | eins; Tag (Datum)
이 | two | zwei
삼 | three | drei
사 | four | vier
오 | five | fünf
육 | six | sechs
칠 | seven | sieben
팔 | eight | acht
구 | nine | neun
십 | ten | zehn
월 | month | Monat
언제 | when | wann
며칠 | what date | der Wievielte
요일 | day of the week | Wochentag
월요일 | Monday | Montag
화요일 | Tuesday | Dienstag
수요일 | Wednesday | Mittwoch
목요일 | Thursday | Donnerstag
금요일 | Friday | Freitag
토요일 | Saturday | Samstag
일요일 | Sunday | Sonntag
오전 | a.m., morning | vormittags
오후 | p.m., afternoon | nachmittags
주말 | weekend | Wochenende
지난주 | last week | letzte Woche
시험 | exam | Prüfung
청소하다 | to clean | putzen
피곤하다 | to be tired | müde sein
늦게 | late | spät
일어나다 | to get up | aufstehen
`,phrases:`
생일이 언제예요? | When is your birthday? | Wann hast du Geburtstag?
오늘이 며칠이에요? | What's the date today? | Der Wievielte ist heute?
25일이에요. | It's the 25th. | Der 25.
오늘이 무슨 요일이에요? | What day is it today? | Welcher Wochentag ist heute?
토요일이에요. | It's Saturday. | Samstag.
오전 11시예요. | It's 11 a.m. | Es ist 11 Uhr vormittags.
주말은 학교에 안 가요. | On weekends I don't go to school. | Am Wochenende gehe ich nicht zur Schule.
날씨가 좋았어요. | The weather was good. | Das Wetter war gut.
가영 씨가 주말에 친구를 만났어요. | Gayoung met a friend on the weekend. | Gayoung hat am Wochenende eine Freundin getroffen.
한국에 언제 가요? | When are you going to Korea? | Wann fliegst du nach Korea?
3월 2일에 가요. | I'm going on March 2nd. | Am 2. März.
월요일에 수업이 많았습니다. | I had a lot of classes on Monday. | Am Montag hatte ich viel Unterricht.
화요일에 한국 가수의 콘서트에 갔습니다. | On Tuesday I went to a Korean singer's concert. | Am Dienstag war ich auf dem Konzert eines koreanischen Sängers.
금요일에 한국어 시험이 있었습니다. | On Friday I had a Korean exam. | Am Freitag hatte ich eine Koreanischprüfung.
그래서 목요일에 도서관에서 공부했습니다. | So on Thursday I studied in the library. | Deshalb habe ich am Donnerstag in der Bibliothek gelernt.
토요일 오전에는 집에서 청소했습니다. | On Saturday morning I cleaned at home. | Am Samstagvormittag habe ich zu Hause geputzt.
오후에 고향 집에 전화했습니다. | In the afternoon I called my family back home. | Am Nachmittag habe ich zu Hause in der Heimat angerufen.
일요일에 너무 피곤했습니다. 그래서 늦게 일어났습니다. | On Sunday I was very tired, so I got up late. | Am Sonntag war ich sehr müde, deshalb bin ich spät aufgestanden.
`,grammar:[{title:`-았/었- – Vergangenheit`,explanation:`
Die **Vergangenheit** bildest du wie -아요/어요 – nur mit **ㅆ** dazwischen:
- **ㅏ/ㅗ** → **-았어요**: 좋다 → 좋았어요, 가다 → 갔어요, 오다 → 왔어요
- **sonst** → **-었어요**: 먹다 → 먹었어요, 있다 → 있었어요
- **하다** → **했어요**: 공부하다 → 공부했어요

Tipp: Nimm die 아요/어요-Form und ersetze **요** durch **ㅆ어요**: 가요 → **갔**어요, 마셔요 → **마셨**어요, 해요 → **했**어요.
Nomen: 학생이**었어요** (nach Batchim), 의사**였어요** (nach Vokal). Förmlich: 갔**습니다**.`,rules:`
ㅏ / ㅗ | -았어요 | 찾다 → 찾았어요 · 많다 → 많았어요 · 만나다 → 만났어요
andere Vokale | -었어요 | 먹다 → 먹었어요 · 있다 → 있었어요 · 쓰다 → 썼어요
하다 | 했어요 | 공부하다 → 공부했어요 · 전화하다 → 전화했어요
ㅡ fällt weg | 바빴어요 | 바쁘다 → 바빴어요 · 예쁘다 → 예뻤어요
Nomen + 이다 | 이었어요 / 였어요 | 학생이었어요 · 가수였어요`,examples:`
날씨가 좋았어요. | The weather was good. | Das Wetter war gut.
가영 씨가 주말에 친구를 만났어요. | Gayoung met a friend on the weekend. | Gayoung hat am Wochenende eine Freundin getroffen.
도서관에서 공부했습니다. | I studied in the library. | Ich habe in der Bibliothek gelernt.`,drills:`
어제 비빔밥을 ___. (먹다) | 먹었어요 | 먹았어요,먹어요,먹엇어요 | Gestern habe ich Bibimbap gegessen.
친구한테 편지를 ___. (쓰다) | 썼어요 | 쓰었어요,썻어요,써요 | Ich habe einem Freund einen Brief geschrieben.
주말에 가족을 ___. (만나다) | 만났어요 | 만나었어요,만낫어요,만나요 | Am Wochenende habe ich meine Familie getroffen.
가족에게 ___. (전화하다) | 전화했어요 | 전화하었어요,전화해요,전화했요 | Ich habe meine Familie angerufen.
지난주에 아주 ___. (바쁘다) | 바빴어요 | 바쁘었어요,바뻤어요,바빠요 | Letzte Woche war ich sehr beschäftigt.
어제 날씨가 ___. (춥다) | 추웠어요 | 춥었어요,추왔어요,추워요 | Gestern war es kalt.`,mistakes:`
먹았어요 | 먹었어요 | 먹- hat ㅓ → 었
갔었어요 (für „ging“) | 갔어요 | einfache Vergangenheit = 갔어요
공부했었요 | 공부했어요 | 했 + 어요`},{title:`(Zeit)에 – um, am, im`,explanation:`
**에** nach einer **Zeitangabe**: um 3 Uhr, am Samstag, im März, am Wochenende.
- 3시**에**, 토요일**에**, 3월 2일**에**, 주말**에**, 오후**에**
- **Kein 에** bei: 오늘, 어제, 내일, 지금, 언제 – 어제**에** ist falsch.`,rules:`
Zeitpunkt (Uhrzeit, Tag, Monat) | 에 | 주말에 · 오전에 · 오후에 · 3월 2일에 · 토요일에
오늘, 어제, 내일, 지금, 언제 | ohne 에 | 어제 만났어요 · 내일 가요 · 언제 와요?`,examples:`
가영 씨가 주말에 친구를 만났어요. | Gayoung met a friend on the weekend. | Gayoung hat am Wochenende eine Freundin getroffen.
3월 2일에 가요. | I'm going on March 2nd. | Ich fahre am 2. März.
오후에 고향 집에 전화했습니다. | In the afternoon I called home. | Am Nachmittag habe ich zu Hause angerufen.`,drills:`
토요일___ 친구를 만났어요. | 에 | 에서,을,이 | Am Samstag habe ich einen Freund getroffen.
저는 3월 2일___ 한국에 가요. | 에 | 에서,을,의 | Am 2. März fliege ich nach Korea.
오후___ 고향 집에 전화했어요. | 에 | 에서,을,는 | Am Nachmittag habe ich zu Hause angerufen.
___ 친구를 만났어요. | 어제 | 어제에,어제에서,어제를 | Gestern habe ich einen Freund getroffen.`,mistakes:`
어제에 갔어요 | 어제 갔어요 | 어제, 오늘, 내일 ohne 에
주말에서 쉬어요 | 주말에 쉬어요 | Zeit → 에, nicht 에서`}]}),m({id:`k1-09`,number:9,book:r,title:`저는 수영을 못해요`,titleDe:`Ich kann nicht schwimmen`,goal:`Über Sport sprechen, sagen was man (nicht) kann und seit wann. Grammatik: 부터 (ab, seit), -지 못하다 / 못 (nicht können).`,pages:`S. 119–130`,words:`
운동 | exercise, sports | Sport
운동하다 | to exercise | Sport machen
축구 | soccer | Fußball
야구 | baseball | Baseball
수영 | swimming | Schwimmen
농구 | basketball | Basketball
연습 | practice | Übung, Training
연습하다 | to practice | üben, trainieren
잘하다 | to be good at | gut können
못하다 | to be bad at, can't | nicht können
시작하다 | to start | anfangen
배우다 | to learn | lernen
다시 | again | wieder
매일 | every day | jeden Tag
하지만 | but | aber
선수 | player, athlete | Spieler, Sportler
아프다 | to hurt, to be sick | weh tun, krank sein
다리 | leg | Bein
기분 | mood, feeling | Stimmung
다음 주 | next week | nächste Woche
어제 | yesterday | gestern
`,phrases:`
저는 운동을 좋아해요. | I like sports. | Ich mache gern Sport.
쯔엉 씨가 축구를 해요. | Truong plays soccer. | Truong spielt Fußball.
지훈 씨가 야구를 해요. | Jihoon plays baseball. | Jihoon spielt Baseball.
나타샤 씨가 수영을 해요. | Natasha swims. | Natascha schwimmt.
리사 씨가 농구를 해요. | Lisa plays basketball. | Lisa spielt Basketball.
나타샤 씨는 수영을 잘해요. | Natasha is good at swimming. | Natascha schwimmt gut.
저도 운동을 시작했어요. | I started exercising too. | Ich habe auch mit Sport angefangen.
운동을 자주 해요? | Do you exercise often? | Machst du oft Sport?
다시 야구를 시작했어요. | I started baseball again. | Ich habe wieder mit Baseball angefangen.
매일 농구를 해요. | I play basketball every day. | Ich spiele jeden Tag Basketball.
수영을 좋아해요. 하지만 잘하지 못해요. | I like swimming, but I'm not good at it. | Ich schwimme gern, aber ich kann es nicht gut.
저는 수영 연습을 해요. | I practice swimming. | Ich trainiere Schwimmen.
한국어를 언제부터 공부했어요? | Since when have you studied Korean? | Seit wann lernst du Koreanisch?
1월부터 한국어를 공부했어요. | I've studied Korean since January. | Ich lerne seit Januar Koreanisch.
9시부터 비가 왔어요. | It's been raining since 9 o'clock. | Seit 9 Uhr regnet es.
나타샤 씨는 김치를 먹지 못해요. | Natasha can't eat kimchi. | Natascha kann keinen Kimchi essen.
나타샤 씨는 김치를 못 먹어요. | Natasha can't eat kimchi. | Natascha kann keinen Kimchi essen. | kurz mit 못
저는 수영을 못해요. | I can't swim. | Ich kann nicht schwimmen.
나타샤 씨는 농구를 아주 잘합니다. 하지만 저는 잘 못합니다. | Natasha is very good at basketball, but I'm not. | Natascha spielt sehr gut Basketball, aber ich nicht.
지난주부터 제 다리가 조금 아팠어요. | My leg has hurt a little since last week. | Seit letzter Woche tat mir das Bein etwas weh.
다음 주부터 나타샤 씨하고 농구를 해요. | From next week I'll play basketball with Natasha. | Ab nächster Woche spiele ich mit Natascha Basketball.
그래서 기분이 좋아요. | So I'm in a good mood. | Deshalb bin ich gut gelaunt.
`,grammar:[{title:`N부터 – ab, seit, zuerst`,explanation:`
**부터** nach einer Zeit oder Person: **ab wann / seit wann** etwas gilt oder **wer zuerst** dran ist.
- 1월**부터** = ab Januar / seit Januar
- 동생**부터** 먹어요. = Mein Geschwister isst zuerst.
- Das Ende kommt mit **까지** (bis) – in 16과: 9시**부터** 5시**까지**.`,rules:`
Zeit | 부터 | 오늘부터 · 어제부터 · 9시부터 · 지난주부터
Person (Reihenfolge) | 부터 | 동생부터 · 언니부터 · 저부터`,examples:`
1월부터 한국어를 공부했어요. | I've studied Korean since January. | Ich lerne seit Januar Koreanisch.
9시부터 비가 왔어요. | It's been raining since 9. | Seit 9 Uhr regnet es.
다음 주부터 농구를 해요. | I'll play basketball from next week. | Ab nächster Woche spiele ich Basketball.`,drills:`
한국어를 언제___ 공부했어요? | 부터 | 에서,에,까지 | Seit wann lernst du Koreanisch?
네, 9시___ 비가 왔어요. | 부터 | 에서,에,의 | Ja, seit 9 Uhr regnet es.
어제___ 수영을 시작했어요. | 부터 | 에,에서,를 | Seit gestern schwimme ich.
아침___ 전화를 기다렸어요. | 부터 | 에서,에,을 | Ich habe seit dem Morgen auf den Anruf gewartet.`,mistakes:`
9시에서 비가 왔어요 | 9시부터 비가 왔어요 | Zeitpunkt „seit“ → 부터
어제부터에 | 어제부터 | kein 에 dazu`},{title:`-지 못하다 / 못 – nicht können`,explanation:`
**Nicht können** (fehlende Fähigkeit oder äußere Umstände) – im Gegensatz zu **안** (nicht wollen / einfach nicht tun):
- 김치를 **안** 먹어요. = Ich esse keinen Kimchi (will nicht).
- 김치를 **못** 먹어요. = Ich kann keinen Kimchi essen.

Zwei Formen, gleiche Bedeutung: **Stamm + 지 못하다** oder **못 + Verb**.
Bei Nomen + 하다 steht 못 vor 하다: 수영 **못** 해요 → als festes Wort **수영을 못해요**.
Aussprache: 못 먹어요 [몬머거요], 못 해요 [모태요].`,rules:`
Stamm + 지 못하다 | -지 못해요 | 먹다 → 먹지 못해요 · 가다 → 가지 못해요
못 + Verb | 못 … | 못 먹어요 · 못 가요 · 못 읽어요
Nomen + 하다 | N 못 해요 | 수영 못 해요 · 공부 못 해요`,examples:`
나타샤 씨는 김치를 먹지 못해요. | Natasha can't eat kimchi. | Natascha kann keinen Kimchi essen.
저는 수영을 못해요. | I can't swim. | Ich kann nicht schwimmen.
요즘 나타샤 씨하고 농구를 못 해요. | These days I can't play basketball with Natasha. | Zurzeit kann ich nicht mit Natascha Basketball spielen.`,drills:`
저는 매운 음식을 ___ 먹어요. | 못 | 안 못,지 못,못해 | Ich kann kein scharfes Essen essen.
나타샤 씨에게 편지를 쓰지 ___. | 못했어요 | 못었어요,안했어요,못요 | Ich konnte Natascha keinen Brief schreiben.
다리가 아파요. 그래서 오늘 운동을 ___ 해요. | 못 | 안 돼,못해,지 못 | Mein Bein tut weh, deshalb kann ich heute keinen Sport machen.
바빠요. 그래서 친구를 만나___ 못해요. | 지 | 고,어,안 | Ich bin beschäftigt, deshalb kann ich meinen Freund nicht treffen.`,mistakes:`
못 수영해요 | 수영 못 해요 | bei Nomen + 하다 steht 못 vor 하다
먹지 안 해요 | 먹지 못해요 / 먹지 않아요 | -지 못하다 oder -지 않다
김치를 안 먹어요 (= kann nicht) | 김치를 못 먹어요 | „nicht können“ = 못`}]}),m({id:`k1-10`,number:10,book:r,title:`같이 점심을 먹을까요?`,titleDe:`Sollen wir zusammen zu Mittag essen?`,goal:`Uhrzeit sagen, etwas vorschlagen und sich verabreden. Grammatik: -을까요? (sollen wir?), -읍시다 (lass uns), -고 (und).`,pages:`S. 131–142`,words:`
하나 | one (native Korean) | eins (koreanisch)
둘 | two | zwei
셋 | three | drei
넷 | four | vier
다섯 | five | fünf
여섯 | six | sechs
일곱 | seven | sieben
여덟 | eight | acht
아홉 | nine | neun
열 | ten | zehn
시간 | time; hour | Zeit; Stunde
시 | o'clock | Uhr (Stunde)
분 | minute | Minute
반 | half | halb
몇 시 | what time | wie viel Uhr
아침 | morning; breakfast | Morgen; Frühstück
점심 | lunch; noon | Mittag; Mittagessen
저녁 | evening; dinner | Abend; Abendessen
시간이 있다 | to have time | Zeit haben
시간이 없다 | to have no time | keine Zeit haben
한가하다 | to be free, not busy | frei sein, Zeit haben
이번 주말 | this weekend | dieses Wochenende
약속 | appointment, promise | Verabredung, Versprechen
같이 | together | zusammen
영화 | movie | Film
보다 | to see, to watch | sehen, anschauen
`,phrases:`
지금 몇 시예요? | What time is it now? | Wie spät ist es jetzt?
다섯 시예요. | It's five o'clock. | Es ist fünf Uhr.
다섯 시 삼십 분이에요. | It's 5:30. | Es ist halb sechs.
아침에 학교에 가요. | I go to school in the morning. | Morgens gehe ich zur Schule.
점심에 식당에서 밥을 먹어요. | At lunch I eat at a restaurant. | Mittags esse ich im Restaurant.
저녁에 집에서 쉬어요. | I rest at home in the evening. | Abends ruhe ich mich zu Hause aus.
이번 주말에 시간이 있어요? | Do you have time this weekend? | Hast du dieses Wochenende Zeit?
네. 이번 주말에 한가해요. | Yes, I'm free this weekend. | Ja, dieses Wochenende habe ich Zeit.
미안해요. 오후에 시간이 없어요. | Sorry, I have no time this afternoon. | Tut mir leid, nachmittags habe ich keine Zeit.
같이 점심을 먹을까요? | Shall we have lunch together? | Sollen wir zusammen zu Mittag essen?
점심에 뭘 먹을까요? | What shall we eat for lunch? | Was sollen wir mittags essen?
비빔밥을 먹읍시다. | Let's eat bibimbap. | Lass uns Bibimbap essen.
몇 시에 만날까요? | What time shall we meet? | Um wie viel Uhr sollen wir uns treffen?
두 시에 만납시다. | Let's meet at two. | Treffen wir uns um zwei.
같이 영화를 볼까요? | Shall we watch a movie together? | Sollen wir zusammen einen Film sehen?
저는 밥을 먹고 동생은 우유를 마셔요. | I eat rice and my younger sibling drinks milk. | Ich esse Reis und mein Geschwister trinkt Milch.
쯔엉 씨는 베트남 사람이고 리사 씨는 미국 사람이에요. | Truong is Vietnamese and Lisa is American. | Truong ist Vietnamese und Lisa Amerikanerin.
주말에 청소하고 쉬어요. | On the weekend I clean and rest. | Am Wochenende putze ich und ruhe mich aus.
`,grammar:[{title:`-을까요? / -ㄹ까요? – Sollen wir …?`,explanation:`
Damit **schlägst du etwas vor** oder fragst nach der Meinung des anderen: „Sollen wir …?“, „Wollen wir …?“
- Stamm mit Batchim → **-을까요?**: 먹다 → 먹**을까요**?
- Stamm ohne Batchim → **-ㄹ까요?**: 가다 → **갈까요**?, 보다 → **볼까요**?
- Stamm auf ㄹ → nur **-까요?**: 놀다 → 놀**까요**?

Antwort: mit **-읍시다** (lass uns) oder -아요/어요: 네, 좋아요. 같이 가요.`,rules:`
mit Batchim | -을까요? | 먹다 → 먹을까요? · 읽다 → 읽을까요?
ohne Batchim | -ㄹ까요? | 가다 → 갈까요? · 만나다 → 만날까요? · 보다 → 볼까요?
Stamm auf ㄹ | -까요? | 놀다 → 놀까요?`,examples:`
같이 점심을 먹을까요? | Shall we have lunch together? | Sollen wir zusammen zu Mittag essen?
몇 시에 만날까요? | What time shall we meet? | Um wie viel Uhr treffen wir uns?
같이 영화를 볼까요? | Shall we watch a movie? | Sollen wir einen Film sehen?`,drills:`
점심에 뭘 ___? (먹다) | 먹을까요 | 먹ㄹ까요,먹까요,먹을까 | Was sollen wir mittags essen?
같이 도서관에 ___? (가다) | 갈까요 | 가을까요,가까요,갈가요 | Sollen wir zusammen in die Bibliothek gehen?
몇 시에 ___? (만나다) | 만날까요 | 만나을까요,만나까요,만날가요 | Um wie viel Uhr treffen wir uns?
주말에 같이 영화를 ___? (보다) | 볼까요 | 보을까요,보까요,봘까요 | Sollen wir am Wochenende einen Film sehen?`,mistakes:`
먹ㄹ까요 | 먹을까요 | mit Batchim → 을까요
가을까요 | 갈까요 | ohne Batchim → ㄹ까요
놀을까요 | 놀까요 | ㄹ-Stamm → nur 까요`},{title:`-읍시다 / -ㅂ시다 – Lass(t) uns …`,explanation:`
Ein **Vorschlag zum gemeinsamen Handeln**: „Lass uns …“. Typische Antwort auf -을까요?
- mit Batchim → **-읍시다**: 먹**읍시다**
- ohne Batchim → **-ㅂ시다**: 가다 → **갑시다**, 만나다 → **만납시다**

Achtung: Gegenüber **Älteren oder Vorgesetzten** klingt -읍시다 zu direkt – dann lieber **같이 가요** oder **-(으)시죠**.`,rules:`
mit Batchim | -읍시다 | 먹다 → 먹읍시다 · 읽다 → 읽읍시다
ohne Batchim | -ㅂ시다 | 가다 → 갑시다 · 만나다 → 만납시다 · 보다 → 봅시다
Stamm auf ㄹ | ㄹ fällt weg + ㅂ시다 | 놀다 → 놉시다`,examples:`
비빔밥을 먹읍시다. | Let's eat bibimbap. | Lass uns Bibimbap essen.
두 시에 만납시다. | Let's meet at two. | Treffen wir uns um zwei.
같이 갑시다. | Let's go together. | Lass uns zusammen gehen.`,drills:`
가: 점심에 뭘 먹을까요? 나: 비빔밥을 ___. (먹다) | 먹읍시다 | 먹ㅂ시다,먹시다,먹을시다 | Lass uns Bibimbap essen.
가: 어디에서 만날까요? 나: 학교 앞에서 ___. (만나다) | 만납시다 | 만나읍시다,만나시다,만날시다 | Treffen wir uns vor der Schule.
가: 같이 영화를 볼까요? 나: 네, 좋아요. ___. (보다) | 봅시다 | 보읍시다,보시다,봅니다 | Ja, gern. Lass uns schauen.`,mistakes:`
먹ㅂ시다 | 먹읍시다 | mit Batchim → 읍시다
가읍시다 | 갑시다 | ohne Batchim → ㅂ시다`},{title:`-고 – und (Sätze verbinden)`,explanation:`
**-고** verbindet zwei **Sätze** oder Eigenschaften: „… und …“. Einfach an den Stamm hängen – egal ob Batchim oder nicht.
- 밥을 먹**고** 우유를 마셔요. = Ich esse Reis und trinke Milch.
- Die Zeit (Vergangenheit) steht meist nur am **Ende**: 청소하**고** 쉬었어요.
- Nomen: **이고** – 베트남 사람**이고** … (nach Vokal nur **고**: 가수**고**).

Unterschied: **하고/과/와** verbinden **Nomen**, **-고** verbindet **Verben/Adjektive**.`,rules:`
Verb / Adjektiv | Stamm + 고 | 먹다 → 먹고 · 마시다 → 마시고 · 좋다 → 좋고
Nomen + 이다 | 이고 / 고 | 학생이고 · 의사고`,examples:`
저는 밥을 먹고 동생은 우유를 마셔요. | I eat rice and my sibling drinks milk. | Ich esse Reis und mein Geschwister trinkt Milch.
쯔엉 씨는 베트남 사람이고 리사 씨는 미국 사람이에요. | Truong is Vietnamese and Lisa is American. | Truong ist Vietnamese und Lisa Amerikanerin.
주말에 청소하고 쉬어요. | On the weekend I clean and rest. | Am Wochenende putze ich und ruhe mich aus.`,drills:`
저는 밥을 먹___ 동생은 우유를 마셔요. | 고 | 과,하고,어서 | Ich esse Reis und mein Geschwister trinkt Milch.
쯔엉 씨는 베트남 사람___ 리사 씨는 미국 사람이에요. | 이고 | 고,하고,과 | Truong ist Vietnamese und Lisa ist Amerikanerin.
날씨가 맑___ 따뜻해요. | 고 | 아서,하고,과 | Das Wetter ist klar und warm.
주말에 청소하___ 쉬었어요. | 고 | 고서,했고,와 | Am Wochenende habe ich geputzt und mich ausgeruht.`,mistakes:`
밥하고 먹고 | 밥을 먹고 | 하고 nur zwischen Nomen
먹었고 쉬었어요 (Abfolge) | 먹고 쉬었어요 | Vergangenheit meist nur am Satzende`}]}),m({id:`k1-11`,number:11,book:r,title:`떡볶이는 매워서 잘 못 먹어요`,titleDe:`Tteokbokki ist zu scharf, ich kann es kaum essen`,goal:`Im Restaurant bestellen, Geschmack beschreiben, Gründe nennen und Wünsche äußern. Grammatik: -아서/어서 (weil), -고 싶다 (möchten).`,pages:`S. 145–156`,words:`
떡볶이 | tteokbokki (spicy rice cakes) | Tteokbokki (scharfe Reiskuchen)
김밥 | gimbap | Gimbap (Reisrolle)
라면 | ramyeon | Ramyeon (Instantnudeln)
음료수 | drink | Getränk
메뉴 | menu (dish) | Gericht, Menü
메뉴판 | menu (card) | Speisekarte
주문 | order | Bestellung
인분 | serving, portion | Portion
주세요 | please give me | Bitte geben Sie mir …
시키다 | to order | bestellen
맛있다 | to be delicious | lecker sein
맛없다 | to taste bad | nicht schmecken
맵다 | to be spicy | scharf sein
달다 | to be sweet | süß sein
싱겁다 | to be bland | fade, zu wenig gesalzen sein
짜다 | to be salty | salzig sein
쓰다 | to be bitter | bitter sein
국 | soup | Suppe
배가 고프다 | to be hungry | Hunger haben
숙제 | homework | Hausaufgabe
방학 | school vacation | Ferien
다양하다 | to be various | vielfältig sein
깨끗하다 | to be clean | sauber sein
다음에 | next time | nächstes Mal
`,phrases:`
점심 메뉴는 떡볶이가 어때요? | How about tteokbokki for lunch? | Wie wäre es mit Tteokbokki zum Mittag?
음료수를 마실까요? | Shall we have a drink? | Sollen wir etwas trinken?
학교 식당의 메뉴가 다양해요. | The school cafeteria's menu is varied. | Die Mensa hat ein vielfältiges Angebot.
비빔밥을 이 인분 시킵시다. | Let's order two servings of bibimbap. | Lass uns zwei Portionen Bibimbap bestellen.
불고기 일 인분 주세요. | One serving of bulgogi, please. | Eine Portion Bulgogi, bitte.
음식이 맛있어요. | The food is delicious. | Das Essen ist lecker.
떡볶이가 매워요. | Tteokbokki is spicy. | Tteokbokki ist scharf.
초콜릿이 달아요. | Chocolate is sweet. | Schokolade ist süß.
국이 싱거워요. | The soup is bland. | Die Suppe ist fade.
김밥은 어때요? | How about gimbap? | Wie wäre es mit Gimbap?
저는 불고기가 좋아요. | I like bulgogi. | Ich mag Bulgogi.
기숙사가 좋아요. 넓고 깨끗해요. | I like the dorm. It's spacious and clean. | Das Wohnheim ist gut: groß und sauber.
배가 고파서 식당에 가요. | I'm hungry, so I'm going to a restaurant. | Ich habe Hunger, deshalb gehe ich ins Restaurant.
숙제가 많아서 숙제해요. | I have a lot of homework, so I'm doing it. | Ich habe viele Hausaufgaben, deshalb mache ich sie.
약속이 있어서 영화를 못 봐요. | I have plans, so I can't see the movie. | Ich bin verabredet, deshalb kann ich den Film nicht sehen.
떡볶이는 매워서 잘 못 먹어요. | Tteokbokki is too spicy, so I can hardly eat it. | Tteokbokki ist zu scharf, ich kann es kaum essen.
방학 때 뭐 하고 싶어요? | What do you want to do during vacation? | Was möchtest du in den Ferien machen?
제주도에 가고 싶어요. | I want to go to Jeju Island. | Ich möchte nach Jeju.
다음에 또 가고 싶어요. | I want to go again next time. | Ich möchte nächstes Mal wieder hin.
비빔밥을 먹고 싶어요. | I want to eat bibimbap. | Ich möchte Bibimbap essen.
`,grammar:[{title:`-아서/어서 – weil, deshalb`,explanation:`
**-아서/어서** nennt den **Grund**: „A, deshalb B“ / „weil A, B“. Gebildet wie -아요/어요 – nur **요** durch **서** ersetzen:
- 많아요 → 많**아서**, 먹어요 → 먹**어서**, 해요 → **해서**, 매워요 → 매**워서**, 고파요 → 고**파서**

Wichtig:
- **Keine Vergangenheit** vor -아서: 어제 아**파서** 못 갔어요 (nicht 아팠어서).
- **Kein Vorschlag/Befehl** danach (-읍시다, -으세요) – dafür kommt -으니까 (18과).
- Nomen: **이라서 / 라서** (학생이라서) oder 이어서/여서.`,rules:`
ㅏ / ㅗ | -아서 | 많다 → 많아서 · 찾다 → 찾아서 · 오다 → 와서
andere Vokale | -어서 | 먹다 → 먹어서 · 있다 → 있어서 · 맛있다 → 맛있어서
하다 | 해서 | 피곤하다 → 피곤해서 · 공부하다 → 공부해서
ㅂ / ㅡ | 워서 / ㅡ fällt weg | 맵다 → 매워서 · 바쁘다 → 바빠서 · 고프다 → 고파서`,examples:`
배가 고파서 식당에 가요. | I'm hungry, so I'm going to a restaurant. | Ich habe Hunger, deshalb gehe ich ins Restaurant.
떡볶이는 매워서 잘 못 먹어요. | Tteokbokki is too spicy, so I can hardly eat it. | Tteokbokki ist zu scharf, ich kann es kaum essen.
약속이 있어서 영화를 못 봐요. | I have plans, so I can't see the movie. | Ich bin verabredet, deshalb kann ich den Film nicht sehen.`,drills:`
숙제가 ___ 숙제해요. (많다) | 많아서 | 많어서,많고,많았어서 | Ich habe viele Hausaufgaben, deshalb mache ich sie.
약속이 ___ 영화를 못 봐요. (있다) | 있어서 | 있아서,있고,있었어서 | Ich bin verabredet, deshalb kann ich den Film nicht sehen.
너무 ___ 집에서 쉬었어요. (피곤하다) | 피곤해서 | 피곤했어서,피곤하어서,피곤하고 | Ich war sehr müde, deshalb habe ich mich zu Hause ausgeruht.
떡볶이는 ___ 못 먹어요. (맵다) | 매워서 | 맵어서,매와서,맵고 | Tteokbokki ist zu scharf, ich kann es nicht essen.
배가 ___ 밥을 먹었어요. (고프다) | 고파서 | 고프어서,고퍼서,고팠어서 | Ich hatte Hunger, deshalb habe ich gegessen.`,mistakes:`
아팠어서 못 갔어요 | 아파서 못 갔어요 | keine Vergangenheit vor -아서
시간이 없어서 내일 만납시다 | 시간이 없으니까 내일 만납시다 | nach -아서 kein Vorschlag`},{title:`-고 싶다 – möchten, wollen`,explanation:`
**Stamm + 고 싶다** = „ich möchte …“. Gilt für **ich** (Aussage) und **du** (Frage).
- 가**고 싶어요**, 먹**고 싶어요**, 보**고 싶어요** (auch: „ich vermisse dich“ = 보고 싶어요)
- Vergangenheit: 가고 **싶었어요** (ich wollte)
- Für **andere Personen** (er/sie möchte) nimmt man **-고 싶어 하다** – kommt in 3A.`,rules:`
alle Verben gleich | Stamm + 고 싶어요 | 가다 → 가고 싶어요 · 먹다 → 먹고 싶어요 · 하다 → 하고 싶어요
Vergangenheit | -고 싶었어요 | 가고 싶었어요 · 보고 싶었어요`,examples:`
방학 때 뭐 하고 싶어요? | What do you want to do during vacation? | Was möchtest du in den Ferien machen?
제주도에 가고 싶어요. | I want to go to Jeju Island. | Ich möchte nach Jeju.
다음에 또 가고 싶어요. | I want to go again next time. | Ich möchte nächstes Mal wieder hin.`,drills:`
방학 때 제주도에 ___. (가다) | 가고 싶어요 | 가고 싶다요,가 싶어요,가고 싶어 해요 | In den Ferien möchte ich nach Jeju.
오늘은 비빔밥을 ___. (먹다) | 먹고 싶어요 | 먹고 싶어,먹어 싶어요,먹고 싶다 | Heute möchte ich Bibimbap essen.
주말에 뭐 하___? | 고 싶어요 | 고 싶다,고 싶어 해요,어 싶어요 | Was möchtest du am Wochenende machen?
어제 그 영화를 보고 ___. | 싶었어요 | 싶어요,싶었다요,싶어었어요 | Gestern wollte ich den Film sehen.`,mistakes:`
가싶어요 | 가고 싶어요 | -고 nicht vergessen
친구가 가고 싶어요 | 친구가 가고 싶어 해요 | für andere Personen: -고 싶어 하다`}]}),m({id:`k1-12`,number:12,book:r,title:`운동화를 좀 보고 싶어요`,titleDe:`Ich möchte mir Turnschuhe ansehen`,goal:`Einkaufen: nach Preis fragen, vergleichen, Gegensätze ausdrücken. Grammatik: -지만 (aber), 보다 (als – Vergleich).`,pages:`S. 157–168`,words:`
가방 | bag | Tasche
신발 | shoes | Schuhe
운동화 | sneakers | Turnschuhe
모자 | hat, cap | Mütze, Hut
옷 | clothes | Kleidung
원피스 | dress | Kleid
화장품 | cosmetics | Kosmetik
원 | won (currency) | Won (Währung)
가게 | store | Laden
옷가게 | clothing store | Bekleidungsgeschäft
손님 | customer, guest | Kunde, Gast
점원 | clerk | Verkäufer/in
가격 | price | Preis
쇼핑 | shopping | Einkaufen, Shopping
입다 | to wear (clothes) | anziehen, tragen
쓰다 | to wear (a hat) | aufsetzen (Mütze)
벗다 | to take off | ausziehen
신다 | to put on (shoes) | anziehen (Schuhe)
친절하다 | to be kind | freundlich sein
얼마예요? | How much is it? | Wie viel kostet das?
고르다 | to choose | aussuchen
비싸다 | to be expensive | teuer sein
싸다 | to be cheap | billig sein
할인하다 | to give a discount | Rabatt geben
계산하다 | to pay | bezahlen
디자인 | design | Design
사이즈 | size | Größe
마음에 들다 | to like (it) | gefallen
더 | more | mehr
새 | new | neu
들어가다 | to fit (into) | hineinpassen (z. B. in eine Tasche)
`,phrases:`
가방 안에 책이 있어요. | There is a book in the bag. | In der Tasche ist ein Buch.
신발을 벗으세요. | Please take off your shoes. | Bitte zieh die Schuhe aus.
이 신발은 오만 원이에요. | These shoes are 50,000 won. | Diese Schuhe kosten 50.000 Won.
옷가게에 손님이 많아요. | There are many customers in the clothing store. | Im Bekleidungsgeschäft sind viele Kunden.
이 가게는 점원이 아주 친절해요. | The clerks in this store are very kind. | Die Verkäufer in diesem Laden sind sehr freundlich.
가방 가격이 많이 비쌌어요. | The bag was very pricey. | Die Tasche war ziemlich teuer.
어제는 명동에서 쇼핑을 했어요. | Yesterday I went shopping in Myeongdong. | Gestern war ich in Myeongdong einkaufen.
새 옷을 입었어요. | I wore new clothes. | Ich habe neue Kleidung angezogen.
이 옷은 얼마예요? | How much are these clothes? | Wie viel kostet dieses Kleidungsstück?
할인해서 사만 원입니다. | With the discount it's 40,000 won. | Mit Rabatt 40.000 Won.
오렌지 주스를 골랐어요. | I chose orange juice. | Ich habe Orangensaft ausgesucht.
원피스가 비싸요. | The dress is expensive. | Das Kleid ist teuer.
계산해 주세요. | The bill, please. | Bezahlen, bitte.
운동화를 좀 보고 싶어요. | I'd like to look at some sneakers. | Ich möchte mir Turnschuhe ansehen.
새 가방 어때요? | How's the new bag? | Wie ist die neue Tasche?
작지만 물건이 많이 들어가서 좋아요. | It's small, but it holds a lot, so it's good. | Sie ist klein, aber es passt viel hinein – gut.
한국어 공부가 어렵지만 재미있어요. | Studying Korean is hard but fun. | Koreanisch lernen ist schwer, aber es macht Spaß.
디자인은 마음에 들지만 사이즈가 작아요. | I like the design, but the size is small. | Das Design gefällt mir, aber die Größe ist zu klein.
주스가 커피보다 비싸요. | Juice is more expensive than coffee. | Saft ist teurer als Kaffee.
이 가방이 저 가방보다 더 커요. | This bag is bigger than that one. | Diese Tasche ist größer als jene.
`,grammar:[{title:`-지만 – aber`,explanation:`
**Stamm + 지만** verbindet zwei Sätze mit Gegensatz: „A, aber B“. Gleich nach Batchim und Vokal.
- 작**지만** 좋아요. Klein, aber gut.
- Vergangenheit geht davor: 비쌌**지만** 샀어요. (Es war teuer, aber ich habe es gekauft.)
- Nomen: **이지만** / nach Vokal auch **지만**: 학생**이지만**, 가수**지만**.
- Am Satzanfang heißt „aber“ **하지만** oder **그렇지만**.`,rules:`
Verb / Adjektiv | Stamm + 지만 | 먹다 → 먹지만 · 작다 → 작지만 · 크다 → 크지만
Vergangenheit | -았/었지만 | 비쌌지만 · 먹었지만
Nomen + 이다 | 이지만 | 학생이지만 · 주말이지만`,examples:`
작지만 물건이 많이 들어가서 좋아요. | It's small, but holds a lot. | Sie ist klein, aber es passt viel hinein.
한국어 공부가 어렵지만 재미있어요. | Korean is hard but fun. | Koreanisch ist schwer, aber es macht Spaß.
디자인은 마음에 들지만 사이즈가 작아요. | I like the design, but it's too small. | Das Design gefällt mir, aber es ist zu klein.`,drills:`
한국어 공부가 어렵___ 재미있어요. | 지만 | 고,아서,지 않아 | Koreanisch ist schwer, aber es macht Spaß.
디자인은 마음에 들___ 사이즈가 작아요. | 지만 | 어서,고,으면 | Das Design gefällt mir, aber die Größe ist zu klein.
가방이 ___ 샀어요. (비쌌다) | 비쌌지만 | 비싸지만었어요,비쌌고,비싸서 | Die Tasche war teuer, aber ich habe sie gekauft.
주말___ 회사에 가요. | 이지만 | 지만,하지만,에지만 | Es ist Wochenende, aber ich gehe in die Firma.`,mistakes:`
작지만요 | 작지만 … (Satz geht weiter) | -지만 verbindet zwei Sätze
학생지만 | 학생이지만 | nach Batchim: 이지만`},{title:`N보다 (더) – als (Vergleich)`,explanation:`
**A이/가 B보다 (더) Adjektiv** = „A ist (mehr) … als B“. **보다** hängt an das Nomen, mit dem verglichen wird.
- 주스가 커피**보다** 비싸요. = Saft ist teurer **als** Kaffee.
- **더** (mehr) kann dazu, muss aber nicht: 커피보다 **더** 비싸요.
- Reihenfolge ist frei: 커피보다 주스가 비싸요 – das Nomen mit 보다 ist immer die Vergleichsbasis.`,rules:`
nach Batchim und Vokal gleich | N보다 | 커피보다 · 저보다 · 어제보다
mit 더 (mehr) | N보다 더 … | 저보다 더 커요 · 어제보다 더 추워요`,examples:`
주스가 커피보다 비싸요. | Juice is more expensive than coffee. | Saft ist teurer als Kaffee.
이 가방이 저 가방보다 더 커요. | This bag is bigger than that one. | Diese Tasche ist größer als jene.
오늘은 어제보다 더 추워요. | Today is colder than yesterday. | Heute ist es kälter als gestern.`,drills:`
주스가 커피___ 비싸요. | 보다 | 더,만,부터 | Saft ist teurer als Kaffee.
오늘은 어제보다 ___ 추워요. | 더 | 보다,많이 더,도 | Heute ist es noch kälter als gestern.
동생이 저___ 키가 커요. | 보다 | 에서,는,의 | Mein Geschwister ist größer als ich.
이 가방이 저 가방___ 싸요. | 보다 | 더,에게,까지 | Diese Tasche ist billiger als die da.`,mistakes:`
커피가 주스보다 비싸요 (gemeint: Saft ist teurer) | 주스가 커피보다 비싸요 | 보다 steht beim Nomen, mit dem verglichen wird
더 비싸요 보다 커피 | 커피보다 더 비싸요 | 보다 hängt am Nomen`}]}),m({id:`k1-13`,number:13,book:r,title:`케이 팝 댄스를 출 수 있어요?`,titleDe:`Kannst du K-Pop-Dance tanzen?`,goal:`Über Hobbys sprechen, sagen was man kann und gerade tut. Grammatik: -을 수 있다/없다 (können), -고 있다 (gerade tun).`,pages:`S. 169–180`,words:`
취미 | hobby | Hobby
취미 활동 | hobby activity | Freizeitbeschäftigung
댄스 | dance | Tanz
춤 | dance | Tanz
추다 | to dance | tanzen
그림 | painting, drawing | Bild, Zeichnung
그리다 | to draw | zeichnen, malen
요리 | cooking | Kochen
요리하다 | to cook | kochen
만들다 | to make | machen, herstellen
악기 | instrument | Instrument
피아노 | piano | Klavier
연주하다 | to play (an instrument) | spielen (Instrument)
찍다 | to take (a photo) | (Foto) machen
외국어 | foreign language | Fremdsprache
자전거 | bicycle | Fahrrad
타다 | to ride | fahren (Rad, Bus)
바쁘다 | to be busy | beschäftigt sein
주중 | weekdays | unter der Woche
요리법 | recipe | Rezept
즐겁다 | to be enjoyable | fröhlich sein, Spaß machen
늘다 | to increase, improve | zunehmen, besser werden
처음 | first time, beginning | das erste Mal, Anfang
다르다 | to be different | verschieden sein
`,phrases:`
취미가 뭐예요? | What is your hobby? | Was ist dein Hobby?
제 취미는 여행이에요. | My hobby is traveling. | Mein Hobby ist Reisen.
저는 케이 팝 댄스를 춰요. | I dance K-pop dance. | Ich tanze K-Pop-Dance.
그림을 그려요. | I draw pictures. | Ich zeichne.
한국 음식을 만들어요. | I make Korean food. | Ich koche koreanisches Essen.
피아노를 연주해요. | I play the piano. | Ich spiele Klavier.
사진을 찍어요. | I take pictures. | Ich fotografiere.
저는 학교에서 외국어를 배워요. | I learn a foreign language at school. | Ich lerne in der Schule eine Fremdsprache.
지난주부터 그림 공부를 시작했어요. | I started learning to draw last week. | Seit letzter Woche lerne ich zeichnen.
이 악기 이름이 뭐예요? | What's this instrument called? | Wie heißt dieses Instrument?
케이 팝 댄스를 출 수 있어요? | Can you dance K-pop dance? | Kannst du K-Pop-Dance tanzen?
나타샤 씨, 자전거를 탈 수 있어요? | Natasha, can you ride a bike? | Natascha, kannst du Fahrrad fahren?
네, 저는 자전거를 탈 수 있어요. | Yes, I can ride a bike. | Ja, ich kann Fahrrad fahren.
아니요, 저는 자전거를 탈 수 없어요. | No, I can't ride a bike. | Nein, ich kann nicht Fahrrad fahren.
미안해요. 약속이 있어서 같이 저녁을 먹을 수 없어요. | Sorry, I have plans, so I can't have dinner with you. | Tut mir leid, ich bin verabredet und kann nicht mit dir essen.
지금 뭐 하고 있어요? | What are you doing now? | Was machst du gerade?
한국 노래를 듣고 있어요. | I'm listening to a Korean song. | Ich höre gerade ein koreanisches Lied.
주중에는 회사 일이 많아서 취미 생활을 할 수 없습니다. | On weekdays I have a lot of work, so I can't do hobbies. | Unter der Woche habe ich viel Arbeit und keine Zeit für Hobbys.
토요일에는 한국 요리를 만듭니다. | On Saturdays I cook Korean food. | Samstags koche ich koreanisch.
일요일에는 케이 팝 노래를 배우고 있습니다. | On Sundays I'm learning K-pop songs. | Sonntags lerne ich gerade K-Pop-Lieder.
처음보다 한국어가 많이 늘었습니다. | My Korean has improved a lot since the beginning. | Mein Koreanisch ist viel besser geworden als am Anfang.
주말에 바쁘지만 즐겁습니다. | I'm busy on weekends, but it's fun. | Am Wochenende bin ich beschäftigt, aber es macht Spaß.
`,grammar:[{title:`-을 수 있다 / 없다 – können, nicht können`,explanation:`
**Fähigkeit oder Möglichkeit**: „kann / kann nicht“.
- mit Batchim: **-을 수 있다**: 먹**을 수 있어요**
- ohne Batchim: **-ㄹ 수 있다**: 가다 → **갈 수 있어요**, 타다 → **탈 수 있어요**
- Stamm auf ㄹ: nur **수 있다**: 만들다 → 만**들 수 있어요**
- Unregelmäßig: 듣다 → **들을 수 있어요**, 춥다 → 추**울 수 있어요**

Verneint: **-을 수 없다** (= 못 …): 갈 수 없어요 ≈ 못 가요.`,rules:`
mit Batchim | -을 수 있다/없다 | 먹다 → 먹을 수 있어요 · 읽다 → 읽을 수 없어요
ohne Batchim | -ㄹ 수 있다/없다 | 가다 → 갈 수 있어요 · 추다 → 출 수 있어요 · 타다 → 탈 수 있어요
Stamm auf ㄹ | 수 있다 | 만들다 → 만들 수 있어요 · 놀다 → 놀 수 있어요`,examples:`
케이 팝 댄스를 출 수 있어요? | Can you dance K-pop dance? | Kannst du K-Pop-Dance tanzen?
저는 자전거를 탈 수 없어요. | I can't ride a bike. | Ich kann nicht Fahrrad fahren.
한국 음식을 만들 수 있어요. | I can make Korean food. | Ich kann koreanisch kochen.`,drills:`
나타샤 씨, 자전거를 ___? (타다) | 탈 수 있어요 | 타을 수 있어요,탈 수 있다요,타 수 있어요 | Natascha, kannst du Fahrrad fahren?
저는 김치를 ___. (먹다) | 먹을 수 있어요 | 먹ㄹ 수 있어요,먹을 수 있다,먹을 수 있었요 | Ich kann Kimchi essen.
약속이 있어서 같이 저녁을 먹을 수 ___. | 없어요 | 안 있어요,못 있어요,없다요 | Ich bin verabredet und kann nicht mit dir essen.
한국 음식을 ___. (만들다) | 만들 수 있어요 | 만들을 수 있어요,만드을 수 있어요,만들 수 있다 | Ich kann koreanisch kochen.
케이 팝 댄스를 ___? (추다) | 출 수 있어요 | 추을 수 있어요,춰 수 있어요,추 수 있어요 | Kannst du K-Pop-Dance tanzen?`,mistakes:`
가을 수 있어요 | 갈 수 있어요 | ohne Batchim → ㄹ 수
만들을 수 있어요 | 만들 수 있어요 | ㄹ-Stamm → nur 수
수영할 수 안 있어요 | 수영할 수 없어요 | Verneinung: 수 없다`},{title:`-고 있다 – gerade tun (Verlauf)`,explanation:`
**Stamm + 고 있다** beschreibt eine Handlung **im Verlauf**: „gerade dabei sein, etwas zu tun“ – wie die englische -ing-Form.
- 듣**고 있어요** = ich höre gerade
- auch für länger andauernde Dinge: 요즘 한국어를 배우**고 있어요** (lerne zurzeit)
- Vergangenheit: 하**고 있었어요** (war gerade dabei)
- Für Kleidung heißt -고 있다 „tragen“: 모자를 쓰**고 있어요**.`,rules:`
alle Verben gleich | Stamm + 고 있어요 | 찾다 → 찾고 있어요 · 가다 → 가고 있어요 · 공부하다 → 공부하고 있어요
Vergangenheit | -고 있었어요 | 자고 있었어요 · 먹고 있었어요`,examples:`
한국 노래를 듣고 있어요. | I'm listening to a Korean song. | Ich höre gerade ein koreanisches Lied.
일요일에는 케이 팝 노래를 배우고 있습니다. | On Sundays I'm learning K-pop songs. | Sonntags lerne ich gerade K-Pop-Lieder.
지금 뭐 하고 있어요? | What are you doing now? | Was machst du gerade?`,drills:`
지금 뭐 하___? | 고 있어요 | 고 싶어요,ㄹ 수 있어요,어 있어요 | Was machst du gerade?
저는 지금 친구를 기다리___ 있어요. | 고 | 어,ㄹ 수,지 | Ich warte gerade auf einen Freund.
요즘 한국어를 ___. (배우다) | 배우고 있어요 | 배워 있어요,배우고 있다요,배울 있어요 | Zurzeit lerne ich Koreanisch.
어제 9시에 저는 ___. (자다) | 자고 있었어요 | 자고 있어었어요,잤고 있어요,자고 있어요 | Gestern um 9 habe ich gerade geschlafen.`,mistakes:`
먹어 있어요 (= essen gerade) | 먹고 있어요 | Verlauf: -고 있다
듣었고 있어요 | 듣고 있어요 | Stamm + 고 있다, Zeit nur am Ende`}]}),m({id:`k1-14`,number:14,book:r,title:`고향에 가기 전에 여행을 할 거예요`,titleDe:`Bevor ich nach Hause fliege, mache ich eine Reise`,goal:`Reisen planen und Reiseziele beschreiben. Grammatik: -기 전에 (bevor), -으려고 (um zu). Dazu: -을 거예요 (werden).`,pages:`S. 181–192`,words:`
산 | mountain | Berg
바다 | sea | Meer
서울 | Seoul | Seoul
부산 | Busan | Busan
인천 | Incheon | Incheon
제주도 | Jeju Island | Insel Jeju
외국 | foreign country | Ausland
여권 | passport | Reisepass
잃어버리다 | to lose | verlieren
비행기 | airplane | Flugzeug
비행기 표 | plane ticket | Flugticket
호텔 | hotel | Hotel
여행사 | travel agency | Reisebüro
신혼여행 | honeymoon | Flitterwochen
결혼식 | wedding | Hochzeit
숙소 | accommodation | Unterkunft
예약하다 | to reserve | reservieren
예매하다 | to book (tickets) | (Tickets) vorbestellen
공항 | airport | Flughafen
구경하다 | to look around, sightsee | besichtigen
한옥 | traditional Korean house | traditionelles Haus
한복 | traditional Korean clothes | Hanbok (Tracht)
마을 | village | Dorf
공원 | park | Park
올라가다 | to go up, climb | hinaufgehen
유명하다 | to be famous | berühmt sein
`,phrases:`
주말에 부산에 여행을 갈 거예요. | I'm going to travel to Busan on the weekend. | Am Wochenende fahre ich nach Busan.
주말에 산에 올라갔어요. | I climbed a mountain on the weekend. | Am Wochenende bin ich auf einen Berg gestiegen.
바다에서 수영을 했어요. | I swam in the sea. | Ich bin im Meer geschwommen.
부산은 바다가 유명해요. | Busan is famous for its sea. | Busan ist für sein Meer berühmt.
인천에서 공항버스를 타고 서울에 왔어요. | I took the airport bus from Incheon to Seoul. | Ich bin mit dem Flughafenbus von Incheon nach Seoul gekommen.
여권을 잃어버려서 비행기를 못 탔어요. | I lost my passport, so I couldn't board the plane. | Ich habe meinen Pass verloren und konnte nicht fliegen.
명동 근처에 호텔이 많아요. | There are many hotels near Myeongdong. | In der Nähe von Myeongdong gibt es viele Hotels.
여행사에 전화해서 비행기 표를 예매했어요. | I called a travel agency and booked a plane ticket. | Ich habe das Reisebüro angerufen und ein Flugticket gebucht.
숙소를 예약했어요. | I reserved accommodation. | Ich habe eine Unterkunft reserviert.
자기 전에 뭐 해요? | What do you do before going to bed? | Was machst du vor dem Schlafengehen?
자기 전에 책을 읽어요. | I read a book before going to bed. | Vor dem Schlafen lese ich ein Buch.
고향에 가기 전에 여행을 할 거예요. | Before going home I'll travel. | Bevor ich nach Hause fliege, mache ich eine Reise.
점심에 먹으려고 빵을 샀어요. | I bought bread to eat for lunch. | Ich habe Brot gekauft, um es mittags zu essen.
친구를 만나려고 공원에 가요. | I'm going to the park to meet a friend. | Ich gehe in den Park, um einen Freund zu treffen.
비행기 표를 예매하려고 여행사에 전화했어요. | I called the travel agency to book a plane ticket. | Ich habe das Reisebüro angerufen, um ein Ticket zu buchen.
지난 주말에 한옥 마을을 구경하려고 전주에 갔습니다. | Last weekend I went to Jeonju to see the hanok village. | Letztes Wochenende war ich in Jeonju, um das Hanok-Dorf anzuschauen.
한복을 입고 사진을 많이 찍었습니다. | I wore a hanbok and took many pictures. | Ich habe einen Hanbok getragen und viele Fotos gemacht.
`,grammar:[{title:`-기 전에 / N 전에 – bevor, vor`,explanation:`
**Stamm + 기 전에** = „bevor ich …“: Die Handlung **danach** (im Hauptsatz) passiert **zuerst**.
- 자**기 전에** 책을 읽어요. = Bevor ich schlafe, lese ich.
- Mit Nomen: **N 전에** – 수업 **전에**, 3시 **전에**, 1년 **전에** (vor einem Jahr).
- Keine Vergangenheit vor -기 전에: 가**기 전에** 여행을 **했어요**.
- Gegenteil (nachdem): **-은 후에** → 15과.`,rules:`
alle Verben gleich | Stamm + 기 전에 | 먹다 → 먹기 전에 · 가다 → 가기 전에 · 자다 → 자기 전에
Nomen | N 전에 | 수업 전에 · 여행 전에 · 일주일 전에`,examples:`
자기 전에 책을 읽어요. | I read before going to bed. | Vor dem Schlafen lese ich.
고향에 가기 전에 여행을 할 거예요. | Before going home I'll travel. | Bevor ich nach Hause fliege, verreise ich.
밥을 먹기 전에 손을 씻어요. | I wash my hands before eating. | Vor dem Essen wasche ich mir die Hände.`,drills:`
자___ 전에 책을 읽어요. | 기 | 고,은,을 | Vor dem Schlafen lese ich ein Buch.
고향에 가기 ___ 여행을 할 거예요. | 전에 | 후에,전,에 전 | Bevor ich nach Hause fliege, verreise ich.
밥을 ___ 손을 씻어요. (먹다) | 먹기 전에 | 먹은 전에,먹기 전,먹었기 전에 | Vor dem Essen wasche ich mir die Hände.
수업 ___ 커피를 마셔요. | 전에 | 기 전에,전,후 | Vor dem Unterricht trinke ich Kaffee.`,mistakes:`
갔기 전에 | 가기 전에 | keine Vergangenheit vor -기 전에
자는 전에 | 자기 전에 | Verb + 기 전에`},{title:`-으려고 / -려고 – um zu, mit der Absicht`,explanation:`
**-으려고** nennt die **Absicht**: „um … zu“, „weil ich … will“.
- mit Batchim: **-으려고**: 먹**으려고**
- ohne Batchim oder auf ㄹ: **-려고**: 가**려고**, 만나**려고**, 놀**려고**

Danach kommt die Handlung, die man dafür tut: 친구를 만나**려고** 공원에 가요.
**-으려고 하다** = „vorhaben“: 내일 쉬**려고 해요** (Ich habe vor, mich auszuruhen).

Extra aus dem Kapitel: **-을 거예요** = „werden“ (Zukunft/Plan): 여행을 **할 거예요**, 부산에 **갈 거예요**, 비빔밥을 먹**을 거예요**.`,rules:`
mit Batchim | -으려고 | 먹다 → 먹으려고 · 찾다 → 찾으려고 · 읽다 → 읽으려고
ohne Batchim | -려고 | 가다 → 가려고 · 만나다 → 만나려고 · 예매하다 → 예매하려고
Stamm auf ㄹ | -려고 | 놀다 → 놀려고 · 만들다 → 만들려고
Zukunft | -을 거예요 / -ㄹ 거예요 | 먹을 거예요 · 갈 거예요 · 할 거예요`,examples:`
점심에 먹으려고 빵을 샀어요. | I bought bread to eat for lunch. | Ich habe Brot gekauft, um es mittags zu essen.
친구를 만나려고 공원에 가요. | I'm going to the park to meet a friend. | Ich gehe in den Park, um einen Freund zu treffen.
주말에 부산에 여행을 갈 거예요. | I'll travel to Busan this weekend. | Am Wochenende fahre ich nach Busan.`,drills:`
점심에 먹___ 빵을 샀어요. | 으려고 | 려고,을려고,으러고 | Ich habe Brot gekauft, um es mittags zu essen.
친구를 ___ 공원에 가요. (만나다) | 만나려고 | 만나으려고,만날려고,만나러고 | Ich gehe in den Park, um einen Freund zu treffen.
비행기 표를 ___ 여행사에 전화했어요. (예매하다) | 예매하려고 | 예매하으려고,예매해려고,예매할려고 | Ich habe das Reisebüro angerufen, um ein Ticket zu buchen.
주말에 부산에 여행을 ___. (가다) | 갈 거예요 | 가을 거예요,갈 거에요,가 거예요 | Am Wochenende fahre ich nach Busan.`,mistakes:`
먹려고 | 먹으려고 | mit Batchim → 으려고
갈려고 (umgangssprachlich) | 가려고 | korrekt: 가려고
할 거에요 | 할 거예요 | Schreibweise: 거예요`}]}),m({id:`k1-15`,number:15,book:r,title:`약을 먹은 후에 푹 쉬세요`,titleDe:`Ruh dich gut aus, nachdem du die Medizin genommen hast`,goal:`Körper, Krankheit und Arztbesuch. Grammatik: -은 후에 (nachdem), -으세요 (höfliche Bitte).`,pages:`S. 193–204`,words:`
몸 | body | Körper
머리 | head | Kopf
목 | throat, neck | Hals
배 | stomach | Bauch
팔 | arm | Arm
손 | hand | Hand
발 | foot | Fuß
병원 | hospital, clinic | Krankenhaus, Arztpraxis
약국 | pharmacy | Apotheke
약 | medicine | Medikament
약을 먹다 | to take medicine | Medikamente nehmen
감기 | cold | Erkältung
감기에 걸리다 | to catch a cold | sich erkälten
스트레스를 받다 | to get stressed | Stress haben
푹 | soundly, deeply | gründlich, tief (schlafen, ausruhen)
치료 | treatment | Behandlung
목욕하다 | to take a bath | baden
일찍 | early | früh
잠 | sleep | Schlaf
식사하다 | to have a meal | essen, speisen
방법 | method, way | Methode, Weg
아르바이트 | part-time job | Nebenjob
수업 | class | Unterricht
끝나다 | to end | enden
`,phrases:`
머리가 아파요. | I have a headache. | Ich habe Kopfschmerzen.
목이 아파요. | My throat hurts. | Mein Hals tut weh.
배가 아파요. | My stomach hurts. | Ich habe Bauchschmerzen.
배가 아파서 약을 먹었어요. | My stomach hurt, so I took medicine. | Ich hatte Bauchschmerzen und habe ein Medikament genommen.
약국에서 약을 사요. | I buy medicine at the pharmacy. | In der Apotheke kaufe ich Medikamente.
어제 몸이 아파서 수업에 못 갔어요. | I was sick yesterday, so I couldn't go to class. | Gestern war ich krank und konnte nicht zum Unterricht.
감기에 걸려서 병원에 갔어요. | I caught a cold, so I went to the doctor. | Ich habe mich erkältet und war beim Arzt.
너무 피곤해서 집에 가서 자고 싶어요. | I'm so tired I want to go home and sleep. | Ich bin so müde, ich will nach Hause und schlafen.
어떻게 스트레스를 풀어요? | How do you relieve stress? | Wie baust du Stress ab?
어디가 아프세요? | Where does it hurt? | Wo tut es weh?
약을 먹고 푹 쉬세요. | Take the medicine and get some good rest. | Nimm das Medikament und ruh dich gut aus.
감기에 걸려서 머리가 너무 아파요. | I have a cold and a bad headache. | Ich bin erkältet und habe starke Kopfschmerzen.
집에 가서 약을 먹은 후에 푹 쉬세요. | Go home, take the medicine and then get some rest. | Geh nach Hause, nimm das Medikament und ruh dich dann gut aus.
점심을 먹은 후에 아르바이트를 했어요. | After lunch I worked at my part-time job. | Nach dem Mittagessen habe ich gejobbt.
목욕을 한 후에 일찍 자서 지금은 괜찮아요. | I took a bath and went to bed early, so I'm fine now. | Ich habe gebadet und bin früh schlafen gegangen, jetzt geht es mir gut.
몸이 아파서 오늘은 수업에 못 가요. | I'm sick, so I can't go to class today. | Ich bin krank und kann heute nicht zum Unterricht.
약을 드신 후에 집에서 푹 쉬세요. | Please rest well at home after taking the medicine. | Ruhen Sie sich zu Hause gut aus, nachdem Sie das Medikament genommen haben.
자기 3시간 전에 식사하고 목욕한 후에 잡니다. | I eat three hours before bed, take a bath and then sleep. | Ich esse drei Stunden vor dem Schlafen, bade und gehe dann ins Bett.
`,grammar:[{title:`-은 후에 / -ㄴ 후에 – nachdem`,explanation:`
**-은 후에** = „nachdem …“, „nach dem …“: Erst passiert A, **danach** B.
- mit Batchim: **-은 후에**: 먹**은 후에**
- ohne Batchim: **-ㄴ 후에**: 배우다 → 배**운 후에**, 하다 → **한 후에**
- Stamm auf ㄹ: ㄹ fällt weg + ㄴ: 만들다 → 만**든 후에**
- Mit Nomen: **N 후에**: 수업 **후에**, 식사 **후에**.
Gleichbedeutend: **-은 다음에**. Gegenteil: **-기 전에** (14과).`,rules:`
mit Batchim | -은 후에 | 먹다 → 먹은 후에 · 씻다 → 씻은 후에
ohne Batchim | -ㄴ 후에 | 배우다 → 배운 후에 · 하다 → 한 후에 · 보다 → 본 후에
Stamm auf ㄹ | ㄹ fällt weg + ㄴ 후에 | 만들다 → 만든 후에 · 놀다 → 논 후에
Nomen | N 후에 | 수업 후에 · 식사 후에`,examples:`
약을 먹은 후에 푹 쉬세요. | Rest well after taking the medicine. | Ruh dich gut aus, nachdem du das Medikament genommen hast.
점심을 먹은 후에 아르바이트를 했어요. | After lunch I worked my part-time job. | Nach dem Mittagessen habe ich gejobbt.
목욕을 한 후에 일찍 잤어요. | After bathing I went to bed early. | Nach dem Baden bin ich früh schlafen gegangen.`,drills:`
점심을 ___ 아르바이트를 했어요. (먹다) | 먹은 후에 | 먹는 후에,먹ㄴ 후에,먹기 후에 | Nach dem Mittagessen habe ich gejobbt.
목욕을 ___ 일찍 잤어요. (하다) | 한 후에 | 하은 후에,할 후에,하는 후에 | Nach dem Baden bin ich früh schlafen gegangen.
한국어를 ___ 한국 회사에서 일하고 싶어요. (배우다) | 배운 후에 | 배우은 후에,배울 후에,배워 후에 | Nachdem ich Koreanisch gelernt habe, möchte ich bei einer koreanischen Firma arbeiten.
수업 ___ 같이 밥을 먹을까요? | 후에 | 은 후에,한 후에,후 | Sollen wir nach dem Unterricht zusammen essen?
음식을 ___ 사진을 찍었어요. (만들다) | 만든 후에 | 만들은 후에,만들 후에,만드는 후에 | Nachdem ich das Essen gekocht hatte, habe ich ein Foto gemacht.`,mistakes:`
먹는 후에 | 먹은 후에 | „nachdem“ = -은 후에
만들은 후에 | 만든 후에 | ㄹ fällt weg`},{title:`-으세요 / -세요 – Bitte tun Sie … (höfliche Aufforderung)`,explanation:`
**-으세요** ist eine **höfliche Bitte oder Aufforderung** (auch Ratschlag): „Bitte …“, „Tun Sie …“.
- mit Batchim: **-으세요**: 읽**으세요**, 앉**으세요**
- ohne Batchim: **-세요**: 가**세요**, 쉬**세요**
- Stamm auf ㄹ: ㄹ fällt weg: 만들다 → 만**드세요**, 놀다 → 노**세요**
- Besondere Verben: 먹다/마시다 → **드세요**, 자다 → **주무세요**, 있다 → **계세요**

Als Frage (höflich, über den anderen): 어디가 아프**세요**? (Wo tut es Ihnen weh?) – mehr dazu in 20과.`,rules:`
mit Batchim | -으세요 | 읽다 → 읽으세요 · 앉다 → 앉으세요
ohne Batchim | -세요 | 가다 → 가세요 · 쉬다 → 쉬세요 · 오다 → 오세요
Stamm auf ㄹ | ㄹ weg + 세요 | 만들다 → 만드세요 · 열다 → 여세요
besondere Wörter | 드세요 · 주무세요 | 먹다 → 드세요 · 자다 → 주무세요`,examples:`
약을 먹고 푹 쉬세요. | Take the medicine and rest well. | Nimm das Medikament und ruh dich gut aus.
어디가 아프세요? | Where does it hurt? | Wo tut es Ihnen weh?
약을 드신 후에 집에서 푹 쉬세요. | Rest well at home after taking the medicine. | Ruhen Sie sich nach dem Medikament zu Hause aus.`,drills:`
약을 먹고 푹 ___. (쉬다) | 쉬세요 | 쉬으세요,쉬어세요,쉽세요 | Nimm das Medikament und ruh dich gut aus.
이 책을 ___. (읽다) | 읽으세요 | 읽세요,읽어세요,일으세요 | Lesen Sie bitte dieses Buch.
여기에 ___. (앉다) | 앉으세요 | 앉세요,안즈세요,앉아세요 | Setzen Sie sich bitte hierhin.
집에서 김치찌개를 ___. (만들다) | 만드세요 | 만들으세요,만들세요,만드으세요 | Kochen Sie zu Hause Kimchi-Eintopf.
여기에서 잠깐 ___. (기다리다) | 기다리세요 | 기다리으세요,기다려세요,기다릴세요 | Warten Sie bitte kurz hier.`,mistakes:`
먹으세요 (zu Älteren) | 드세요 | höflich: 먹다 → 드시다
만들으세요 | 만드세요 | ㄹ fällt weg
가으세요 | 가세요 | ohne Batchim → 세요`}]}),m({id:`k1-16`,number:16,book:r,title:`여기에서 서울역까지 어떻게 가요?`,titleDe:`Wie komme ich von hier zum Bahnhof Seoul?`,goal:`Verkehrsmittel, Wege und Fahrzeiten. Grammatik: 에서 … 까지 (von … bis), -으십시오 (förmliche Aufforderung).`,pages:`S. 207–218`,words:`
교통 | traffic, transportation | Verkehr
버스 | bus | Bus
기차 | train | Zug
배 | ship, boat | Schiff
지하철 | subway | U-Bahn
택시 | taxi | Taxi
역 | station | Bahnhof, Station
기차표 | train ticket | Zugticket
터미널 | terminal | Busbahnhof
정류장 | bus stop | Haltestelle
걸어가다 | to walk (go on foot) | zu Fuß gehen
갈아타다 | to transfer | umsteigen
거리 | distance | Entfernung
멀다 | to be far | weit sein
가깝다 | to be close | nah sein
얼마나 | how (long, much) | wie (lange, viel)
걸리다 | to take (time) | (Zeit) dauern
길이 막히다 | to be congested | Stau sein
퇴근길 | the way home from work | Heimweg von der Arbeit
퇴근하다 | to leave work | Feierabend machen
한강 | Han River | Han-Fluss
한 번 | once | einmal
`,phrases:`
학교에 어떻게 가요? | How do you get to school? | Wie kommst du zur Schule?
버스를 타고 학교에 가요. | I take the bus to school. | Ich fahre mit dem Bus zur Schule.
기차를 타고 부산에 가요. | I take the train to Busan. | Ich fahre mit dem Zug nach Busan.
한강에서 배를 탈 수 있어요. | You can take a boat on the Han River. | Auf dem Han-Fluss kann man Boot fahren.
지하철을 타고 서울역에 갔어요. | I took the subway to Seoul Station. | Ich bin mit der U-Bahn zum Bahnhof Seoul gefahren.
역에서 기차표를 샀어요. | I bought a train ticket at the station. | Am Bahnhof habe ich ein Zugticket gekauft.
터미널에서 버스를 타요. | I take the bus at the terminal. | Am Busbahnhof steige ich in den Bus.
학교에 걸어가요. | I walk to school. | Ich gehe zu Fuß zur Schule.
학교 앞 버스 정류장에서 버스를 타세요. | Take the bus at the stop in front of the school. | Nimm den Bus an der Haltestelle vor der Schule.
시청역에서 한 번 갈아타요. | I transfer once at City Hall Station. | An der Station Rathaus steige ich einmal um.
집에서 학교까지 거리가 얼마나 돼요? | How far is it from home to school? | Wie weit ist es von zu Hause zur Schule?
회사가 집에서 멀어요. | My workplace is far from home. | Die Firma ist weit von zu Hause.
학교가 집에서 가까워요. | The school is close to my home. | Die Schule ist nah an meiner Wohnung.
서울역에서 공항까지 얼마나 걸려요? | How long does it take from Seoul Station to the airport? | Wie lange dauert es vom Bahnhof Seoul zum Flughafen?
퇴근길은 길이 많이 막혀요. | Traffic is heavy on the way home from work. | Auf dem Heimweg ist viel Stau.
집에서 회사까지 한 시간 걸려요. | It takes an hour from home to work. | Von zu Hause zur Firma brauche ich eine Stunde.
30분 걸려요. | It takes 30 minutes. | Es dauert 30 Minuten.
여기에서 서울역까지 어떻게 가요? | How do I get from here to Seoul Station? | Wie komme ich von hier zum Bahnhof Seoul?
9시부터 5시까지 일해요. | I work from 9 to 5. | Ich arbeite von 9 bis 17 Uhr.
다음 역에서 내리십시오. | Please get off at the next station. | Bitte steigen Sie an der nächsten Station aus.
`,grammar:[{title:`N에서 … N까지 – von … bis (Ort), N부터 … N까지 (Zeit)`,explanation:`
**에서** markiert den **Startpunkt** eines Weges, **까지** den **Endpunkt**: 집**에서** 학교**까지** = von zu Hause bis zur Schule.
- Für **Zeit** nimmt man meist **부터 … 까지**: 9시**부터** 5시**까지**.
- **까지** allein = „bis“: 서울역**까지** 가요. 내일**까지** 해요.
- Typisch dazu: **얼마나 걸려요?** (Wie lange dauert es?) – **한 시간 걸려요.**`,rules:`
Ort: Start | 에서 | 집에서 · 학교에서 · 여기에서
Ort / Zeit: Ende | 까지 | 학교까지 · 서울역까지 · 5시까지
Zeit: Start | 부터 | 9시부터 · 월요일부터`,examples:`
여기에서 서울역까지 어떻게 가요? | How do I get from here to Seoul Station? | Wie komme ich von hier zum Bahnhof Seoul?
집에서 회사까지 한 시간 걸려요. | It takes an hour from home to work. | Von zu Hause zur Firma brauche ich eine Stunde.
9시부터 5시까지 일해요. | I work from 9 to 5. | Ich arbeite von 9 bis 17 Uhr.`,drills:`
집___ 학교까지 거리가 얼마나 돼요? | 에서 | 부터,에,까지 | Wie weit ist es von zu Hause zur Schule?
서울역에서 공항___ 얼마나 걸려요? | 까지 | 에서,부터,에 | Wie lange dauert es vom Bahnhof Seoul zum Flughafen?
9시부터 5시___ 일해요. | 까지 | 에서,부터,에 | Ich arbeite von 9 bis 17 Uhr.
월요일___ 금요일까지 수업이 있어요. | 부터 | 에서,에,까지 | Von Montag bis Freitag habe ich Unterricht.`,mistakes:`
집부터 학교까지 (Ort) | 집에서 학교까지 | für Orte meist 에서 … 까지
9시에서 5시까지 | 9시부터 5시까지 | für Zeit meist 부터 … 까지`},{title:`-으십시오 / -십시오 – Bitte … (sehr förmlich)`,explanation:`
Die **förmlichste Aufforderung** – in Durchsagen, auf Schildern, im Beruf, vor Publikum: „Bitte …“.
- mit Batchim: **-으십시오**: 앉**으십시오**, 읽**으십시오**
- ohne Batchim: **-십시오**: 가**십시오**, 내리**십시오**
- Stamm auf ㄹ: ㄹ fällt weg: 열다 → 여**십시오**
- Verbot: **-지 마십시오** (Bitte nicht …).

Vergleich: **-으세요** (15과) ist höflich-freundlich, **-으십시오** ist offiziell.`,rules:`
mit Batchim | -으십시오 | 앉다 → 앉으십시오 · 읽다 → 읽으십시오
ohne Batchim | -십시오 | 가다 → 가십시오 · 내리다 → 내리십시오 · 갈아타다 → 갈아타십시오
Stamm auf ㄹ | ㄹ weg + 십시오 | 열다 → 여십시오`,examples:`
다음 역에서 내리십시오. | Please get off at the next station. | Bitte steigen Sie an der nächsten Station aus.
시청역에서 2호선으로 갈아타십시오. | Please transfer to line 2 at City Hall. | Bitte steigen Sie an der Station Rathaus in Linie 2 um.
여기에 앉으십시오. | Please sit here. | Bitte nehmen Sie hier Platz.`,drills:`
다음 역에서 ___. (내리다) | 내리십시오 | 내리으십시오,내립시오,내리세요요 | Bitte steigen Sie an der nächsten Station aus.
여기에 ___. (앉다) | 앉으십시오 | 앉십시오,앉으시오,안즈십시오 | Bitte nehmen Sie hier Platz.
시청역에서 ___. (갈아타다) | 갈아타십시오 | 갈아타으십시오,갈아탑시오,갈아타시오 | Bitte steigen Sie an der Station Rathaus um.
이 책을 ___. (읽다) | 읽으십시오 | 읽십시오,읽어십시오,일그십시오 | Bitte lesen Sie dieses Buch.`,mistakes:`
가으십시오 | 가십시오 | ohne Batchim → 십시오
여기에 앉십시오 | 앉으십시오 | mit Batchim → 으십시오`}]}),m({id:`k1-17`,number:17,book:r,title:`집들이에 뭘 사 가야 돼요?`,titleDe:`Was muss ich zur Einweihungsparty mitbringen?`,goal:`Einladungen, Hilfe anbieten, Pflichten ausdrücken. Grammatik: -어야 되다 (müssen), -고요 (und außerdem).`,pages:`S. 219–230`,words:`
집들이 | housewarming party | Einweihungsparty
이사하다 | to move (house) | umziehen
새집 | new house | neue Wohnung
휴지 | tissue, toilet paper | Taschentuch, Klopapier
쓰레기통 | trash can | Mülleimer
버리다 | to throw away | wegwerfen
초대장 | invitation card | Einladungskarte
초대 | invitation | Einladung
초대하다 | to invite | einladen
세제 | detergent | Waschmittel
세탁기 | washing machine | Waschmaschine
넣다 | to put in | hineintun
빨래하다 | to do laundry | Wäsche waschen
준비하다 | to prepare | vorbereiten
파티 | party | Party
좀 도와줄 수 있어요? | Can you help me? | Kannst du mir kurz helfen?
제가 도와 드릴게요 | Let me help you. | Ich helfe Ihnen.
그럼요 | Of course. | Natürlich.
보통 | usually | normalerweise
`,phrases:`
이사를 해서 집들이를 할 거예요. | I moved, so I'm going to have a housewarming party. | Ich bin umgezogen und mache eine Einweihungsparty.
휴지는 쓰레기통에 버리세요. | Throw tissues in the trash can. | Taschentücher bitte in den Mülleimer.
초대장을 만들어요. | I'm making invitations. | Ich mache Einladungskarten.
세탁기에 세제를 조금 넣은 후에 빨래하세요. | Put a little detergent in the washing machine, then do the laundry. | Gib etwas Waschmittel in die Maschine und wasch dann.
새집으로 이사해서 기분이 좋아요. | I moved into a new house, so I'm happy. | Ich bin in eine neue Wohnung gezogen und freue mich.
생일 파티에 누구를 초대하고 싶어요? | Who do you want to invite to your birthday party? | Wen möchtest du zur Geburtstagsparty einladen?
한국 음식을 준비할 거예요. | I'll prepare Korean food. | Ich bereite koreanisches Essen vor.
리사 씨, 주말에 집들이를 하려고 해요. 올 수 있어요? | Lisa, I'm having a housewarming this weekend. Can you come? | Lisa, ich mache am Wochenende eine Einweihungsparty. Kannst du kommen?
그럼요. 제가 좀 도와줄까요? | Of course. Shall I help? | Klar. Soll ich helfen?
고마워요. 음식을 만들어야 돼요. | Thanks. I have to cook. | Danke. Ich muss kochen.
그럼 좀 일찍 오세요. | Then please come a little early. | Dann komm bitte etwas früher.
동생 생일이라서 고향에 가야 돼요. | It's my sibling's birthday, so I have to go home. | Mein Geschwister hat Geburtstag, deshalb muss ich nach Hause.
한국 회사에서 일하고 싶어요. | I want to work at a Korean company. | Ich möchte bei einer koreanischen Firma arbeiten.
그럼 한국어를 잘해야 돼요. | Then you have to speak Korean well. | Dann musst du gut Koreanisch können.
집들이에 뭘 사 가야 돼요? | What do I have to bring to the housewarming? | Was muss ich zur Einweihungsparty mitbringen?
집들이에서 보통 뭘 해요? | What do people usually do at a housewarming? | Was macht man normalerweise auf einer Einweihungsparty?
집을 구경해요. 같이 식사도 하고요. | They look around the house. And they eat together, too. | Man schaut sich die Wohnung an. Und man isst auch zusammen.
`,grammar:[{title:`-아야/어야 되다 (하다) – müssen`,explanation:`
**Pflicht oder Notwendigkeit**: „muss …“. Gebildet aus der -아/어-Form + **야 되다** (oder **야 하다** – gleiche Bedeutung).
- ㅏ/ㅗ → **-아야 돼요**: 가다 → 가**야 돼요**, 일어나다 → 일어나**야 돼요**
- sonst → **-어야 돼요**: 먹다 → 먹**어야 돼요**
- 하다 → **해야 돼요**

**되다 + 어요 = 돼요** (nicht 되요!). Vergangenheit: 가야 **됐어요** (musste).`,rules:`
ㅏ / ㅗ | -아야 되다 | 가다 → 가야 돼요 · 일어나다 → 일어나야 돼요 · 오다 → 와야 돼요
andere Vokale | -어야 되다 | 먹다 → 먹어야 돼요 · 만들다 → 만들어야 돼요
하다 | 해야 되다 | 공부하다 → 공부해야 돼요 · 잘하다 → 잘해야 돼요`,examples:`
음식을 만들어야 돼요. | I have to cook. | Ich muss kochen.
동생 생일이라서 고향에 가야 돼요. | I have to go home for my sibling's birthday. | Ich muss zum Geburtstag meines Geschwisters nach Hause.
한국어를 잘해야 돼요. | You have to speak Korean well. | Man muss gut Koreanisch können.`,drills:`
동생 생일이라서 고향에 ___. (가다) | 가야 돼요 | 가어야 돼요,가야 되요,갈야 돼요 | Ich muss zum Geburtstag nach Hause.
내일 시험이 있어서 공부___. | 해야 돼요 | 하야 돼요,해야 되요,하어야 돼요 | Morgen ist Prüfung, ich muss lernen.
음식을 ___. (만들다) | 만들어야 돼요 | 만들아야 돼요,만드어야 돼요,만들야 돼요 | Ich muss kochen.
내일 아침 6시에 ___. (일어나다) | 일어나야 돼요 | 일어나어야 돼요,일어나아야 돼요,일어날야 돼요 | Morgen muss ich um 6 aufstehen.`,mistakes:`
가야 되요 | 가야 돼요 | 되 + 어요 = 돼요
먹아야 돼요 | 먹어야 돼요 | 먹- → 어야`},{title:`-고요 – und außerdem …`,explanation:`
Mit **-고요** **ergänzt** man im Gespräch etwas zum eigenen oder fremden Satz: „… und außerdem …“, „… und auch …“.
- 집을 구경해요. 같이 식사도 하**고요**. = Man schaut sich die Wohnung an. Und isst auch zusammen.
- Es ist die Satzende-Variante von -고 (10과) – der zweite Teil wird nachgeschoben.
- Vergangenheit: 했**고요**, 먹었**고요**. Nomen: 학생**이고요**.`,rules:`
Verb / Adjektiv | Stamm + 고요 | 하다 → 하고요 · 맛있다 → 맛있고요 · 싸다 → 싸고요
Vergangenheit | -았/었고요 | 갔고요 · 먹었고요
Nomen | 이고요 / 고요 | 학생이고요 · 의사고요`,examples:`
집을 구경해요. 같이 식사도 하고요. | They look around. And eat together, too. | Man schaut sich um. Und isst auch zusammen.
이 식당은 음식이 맛있어요. 가격도 싸고요. | The food here is delicious. And it's cheap. | Das Essen hier ist lecker. Und günstig ist es auch.
저는 학생이에요. 회사원이고요. | I'm a student. And an office worker. | Ich bin Student. Und Angestellter.`,drills:`
집을 구경해요. 같이 식사도 하___. | 고요 | 어요,고,지요 | Man schaut sich um. Und isst auch zusammen.
이 식당은 음식이 맛있어요. 가격도 싸___. | 고요 | 서요,지만요,고 있어요 | Das Essen ist lecker. Und günstig auch.
어제 영화를 봤어요. 쇼핑도 ___. (하다) | 했고요 | 하고요었어요,했어고요,해고요 | Gestern habe ich einen Film gesehen. Und war auch einkaufen.`,mistakes:`
쇼핑도 하었고요 | 쇼핑도 했고요 | 하다 → 했고요`}]}),m({id:`k1-18`,number:18,book:r,title:`길이 막히니까 공연장까지 지하철로 갑시다`,titleDe:`Es ist Stau, lass uns mit der U-Bahn zur Konzerthalle fahren`,goal:`Freizeit und Kultur, Mittel und Richtung, Gründe mit Vorschlägen. Grammatik: (으)로 (mit, nach), -으니까 (weil – mit Vorschlag).`,pages:`S. 231–242`,words:`
여가 활동 | leisure activity | Freizeitaktivität
텔레비전 | television | Fernseher
프로그램 | (TV) show | Sendung
평일 | weekday | Wochentag (Mo–Fr)
낮잠 | nap | Mittagsschlaf
미용실 | hair salon | Friseur
자르다 | to cut | schneiden
학원 | private academy | Sprachschule, Nachhilfeschule
출근하다 | to go to work | zur Arbeit gehen
산책하다 | to take a walk | spazieren gehen
공연 | performance | Aufführung
공연장 | concert hall | Konzerthalle
콘서트 | concert | Konzert
표 | ticket | Eintrittskarte, Ticket
인기가 많다 | to be popular | beliebt sein
극장 | theater | Theater, Kino
영화관 | movie theater | Kino
미술관 | art gallery | Kunstmuseum
연기 | acting | Schauspiel
젓가락 | chopsticks | Stäbchen
지우개 | eraser | Radiergummi
칼 | knife | Messer
지우다 | to erase | radieren, löschen
다녀오다 | to go and come back | hin und zurück gehen
`,phrases:`
평일에는 바빠서 텔레비전을 못 봐요. | On weekdays I'm busy, so I can't watch TV. | Unter der Woche bin ich beschäftigt und kann nicht fernsehen.
저는 이 여행 프로그램을 좋아해서 매일 봐요. | I like this travel show, so I watch it every day. | Ich mag diese Reisesendung und schaue sie jeden Tag.
점심을 먹고 낮잠을 자요. | After lunch I take a nap. | Nach dem Mittagessen mache ich einen Mittagsschlaf.
미용실에서 머리를 잘랐어요. | I got my hair cut at the salon. | Ich war beim Friseur.
회사에 출근하기 전에 외국어 학원에서 영어를 공부해요. | Before work I study English at a language school. | Vor der Arbeit lerne ich in einer Sprachschule Englisch.
한강 공원에서 산책을 해요. | I take a walk in Hangang Park. | Ich gehe im Hangang-Park spazieren.
저 가수의 콘서트를 여러 번 봤어요. | I've seen that singer's concert several times. | Ich habe das Konzert dieses Sängers mehrmals gesehen.
이 영화는 인기가 많아서 표가 없습니다. | This movie is so popular there are no tickets. | Der Film ist so beliebt, dass es keine Karten mehr gibt.
영화관에서 영화를 봐요. | I watch movies at the cinema. | Ich schaue Filme im Kino.
영화에서 배우들의 연기가 좋았어요. | The actors' acting in the movie was great. | Die Schauspieler haben im Film toll gespielt.
영화관에는 뭘 타고 가요? | How are you getting to the cinema? | Womit fährst du zum Kino?
택시로 가요. | I'm going by taxi. | Ich fahre mit dem Taxi.
어디로 갑니까? | Where are you going? | Wohin fahren Sie?
영화관으로 갑니다. | I'm going to the cinema. | Ich fahre zum Kino.
한국 사람들은 젓가락으로 밥을 먹어요. | Koreans eat with chopsticks. | Koreaner essen mit Stäbchen.
이 펜은 지우개로 지울 수 있어요. | This pen can be erased with an eraser. | Diesen Stift kann man radieren.
여름에 부산으로 휴가를 갈 거예요. | In summer I'll go on vacation to Busan. | Im Sommer fahre ich in den Urlaub nach Busan.
길이 막히니까 지하철로 갑시다. | The roads are congested, so let's take the subway. | Es ist Stau, lass uns die U-Bahn nehmen.
비가 오니까 우산을 가져가세요. | It's raining, so take an umbrella. | Es regnet, nimm einen Schirm mit.
`,grammar:[{title:`N(으)로 – mit (Mittel), nach (Richtung)`,explanation:`
**(으)로** hat zwei Hauptbedeutungen:
1. **Mittel / Werkzeug**: womit? → 지하철**로** 가요 (mit der U-Bahn), 젓가락**으로** 먹어요 (mit Stäbchen), 한국어**로** 말해요 (auf Koreanisch).
2. **Richtung**: wohin? → 영화관**으로** 가요, 집**으로** 가세요.

Form: nach Batchim **으로**, nach Vokal **로** – und nach **ㄹ** auch nur **로**: 칼**로**, 지하철**로**, 서울**로**.`,rules:`
nach Batchim (außer ㄹ) | 으로 | 젓가락으로 · 영화관으로 · 손으로
nach Vokal | 로 | 지우개로 · 택시로 · 버스로 · 학교로
nach ㄹ | 로 | 칼로 · 지하철로 · 서울로 · 연필로`,examples:`
길이 막히니까 지하철로 갑시다. | Let's take the subway. | Lass uns die U-Bahn nehmen.
한국 사람들은 젓가락으로 밥을 먹어요. | Koreans eat with chopsticks. | Koreaner essen mit Stäbchen.
영화관으로 갑니다. | I'm going to the cinema. | Ich fahre zum Kino.`,drills:`
길이 막히니까 지하철___ 갑시다. | 로 | 으로,에서,를 | Es ist Stau, lass uns mit der U-Bahn fahren.
한국 사람들은 젓가락___ 밥을 먹어요. | 으로 | 로,에서,와 | Koreaner essen mit Stäbchen.
이 펜은 지우개___ 지울 수 있어요. | 로 | 으로,에,가 | Diesen Stift kann man mit dem Radiergummi radieren.
여름에 부산___ 휴가를 갈 거예요. | 으로 | 로,에서,까지는 | Im Sommer fahre ich nach Busan in den Urlaub.
칼___ 빵을 잘라요. | 로 | 으로,에,을 | Ich schneide das Brot mit dem Messer.`,mistakes:`
지하철으로 | 지하철로 | nach ㄹ nur 로
젓가락로 | 젓가락으로 | nach Batchim → 으로`},{title:`-으니까 / -니까 – weil, da (auch mit Vorschlag)`,explanation:`
**-으니까** nennt einen **Grund** – wie -아서 (11과), aber:
- Danach darf ein **Vorschlag oder eine Aufforderung** kommen: 비가 오**니까** 우산을 **가져가세요**. 길이 막히**니까** 지하철로 **갑시다**.
- **Vergangenheit davor ist erlaubt**: 어제 많이 잤**으니까** 괜찮아요.

Form: mit Batchim **-으니까**, ohne Batchim **-니까**, Stamm auf ㄹ: ㄹ fällt weg (멀다 → 머**니까**).`,rules:`
mit Batchim | -으니까 | 먹다 → 먹으니까 · 많다 → 많으니까 · 있다 → 있으니까
ohne Batchim | -니까 | 오다 → 오니까 · 막히다 → 막히니까 · 바쁘다 → 바쁘니까
Stamm auf ㄹ | ㄹ weg + 니까 | 멀다 → 머니까 · 알다 → 아니까
Vergangenheit | -았/었으니까 | 왔으니까 · 먹었으니까`,examples:`
길이 막히니까 지하철로 갑시다. | The roads are congested, so let's take the subway. | Es ist Stau, lass uns die U-Bahn nehmen.
비가 오니까 우산을 가져가세요. | It's raining, so take an umbrella. | Es regnet, nimm einen Schirm mit.
학교가 머니까 버스를 타세요. | School is far, so take the bus. | Die Schule ist weit weg, nimm den Bus.`,drills:`
길이 막히___ 지하철로 갑시다. | 니까 | 어서,으니까,고 | Es ist Stau, lass uns die U-Bahn nehmen.
비가 오___ 우산을 가져가세요. | 니까 | 아서,와서,고 | Es regnet, nimm einen Schirm mit.
오늘은 바쁘___ 내일 만납시다. | 니까 | 어서,아서,지만 | Heute bin ich beschäftigt, treffen wir uns morgen.
학교가 ___ 버스를 타세요. (멀다) | 머니까 | 멀으니까,멀니까,멀어서 | Die Schule ist weit, nimm den Bus.
음식이 많___ 같이 먹어요. | 으니까 | 니까,아서,고 | Es gibt viel Essen, lass uns zusammen essen.`,mistakes:`
비가 와서 우산을 가져가세요 | 비가 오니까 우산을 가져가세요 | Grund + Aufforderung → -으니까
멀으니까 | 머니까 | ㄹ fällt weg`}]}),m({id:`k1-19`,number:19,book:r,title:`저랑 같이 사러 가요`,titleDe:`Komm mit mir einkaufen`,goal:`Nach dem Weg fragen und Wege beschreiben, Ziel einer Bewegung nennen. Grammatik: -으러 (um zu – mit gehen/kommen), 이랑/랑 (mit, und).`,pages:`S. 243–254`,words:`
빵집 | bakery | Bäckerei
지하철역 | subway station | U-Bahn-Station
횡단보도 | crosswalk | Zebrastreifen
출구 | exit | Ausgang
오른쪽 | right side | rechts
왼쪽 | left side | links
건너편 | the other side | gegenüber
근처 | nearby | Nähe, Umgebung
똑바로 | straight | geradeaus
나오다 | to come out | herauskommen
내리다 | to get off | aussteigen
건너다 | to cross | überqueren
길 | road, way | Straße, Weg
백화점 | department store | Kaufhaus
결혼하다 | to marry | heiraten
`,phrases:`
빵집에서 빵을 사고 있어요. | I'm buying bread at the bakery. | Ich kaufe Brot in der Bäckerei.
지하철역은 어디에 있어요? | Where is the subway station? | Wo ist die U-Bahn-Station?
횡단보도 앞에서 만납시다! | Let's meet in front of the crosswalk! | Treffen wir uns am Zebrastreifen!
여기에서 거기까지 얼마나 걸려요? | How long does it take from here to there? | Wie lange braucht man von hier bis dort?
1번 출구가 어디예요? | Where is exit 1? | Wo ist Ausgang 1?
빵집은 학교 오른쪽에 있어요. | The bakery is to the right of the school. | Die Bäckerei ist rechts von der Schule.
은행은 학교 왼쪽에 있어요. | The bank is to the left of the school. | Die Bank ist links von der Schule.
횡단보도 건너편에 버스 정류장이 있어요. | There's a bus stop across the crosswalk. | Gegenüber vom Zebrastreifen ist eine Bushaltestelle.
학교 근처에 가게가 있어요? | Is there a store near the school? | Gibt es in der Nähe der Schule einen Laden?
똑바로 가세요. 그럼 학교가 있어요. | Go straight. Then there's the school. | Gehen Sie geradeaus, dann kommt die Schule.
1번 출구로 나오세요. | Come out of exit 1. | Kommen Sie aus Ausgang 1 heraus.
여기에서 내리세요. | Get off here. | Steigen Sie hier aus.
길을 건넙시다. | Let's cross the street. | Lass uns die Straße überqueren.
근처에 빵집이 있어요? | Is there a bakery nearby? | Gibt es hier in der Nähe eine Bäckerei?
지훈 씨, 어디에 가요? | Jihoon, where are you going? | Jihoon, wohin gehst du?
친구를 만나러 가요. | I'm going to meet a friend. | Ich gehe einen Freund treffen.
배가 고파서 밥을 먹으러 식당에 가요. | I'm hungry, so I'm going to a restaurant to eat. | Ich habe Hunger und gehe essen.
내일 시험이라서 공부하러 도서관에 가요. | There's an exam tomorrow, so I'm going to the library to study. | Morgen ist Prüfung, ich gehe zum Lernen in die Bibliothek.
동생이랑 신발을 사러 백화점에 갈 거예요. | I'll go to the department store with my sibling to buy shoes. | Ich gehe mit meinem Geschwister ins Kaufhaus, Schuhe kaufen.
저랑 같이 사러 가요. | Come with me to buy it. | Komm mit mir einkaufen.
`,grammar:[{title:`-으러 / -러 – um zu (mit gehen, kommen)`,explanation:`
**-으러** nennt den **Zweck einer Bewegung**: „(gehen/kommen), um … zu“. Danach steht **immer** ein Bewegungsverb: 가다, 오다, 다니다, 나가다 …
- 밥을 먹**으러** 가요. = Ich gehe essen.
- 친구를 만나**러** 왔어요. = Ich bin gekommen, um einen Freund zu treffen.

Form: mit Batchim **-으러**, ohne Batchim und nach ㄹ **-러**: 사**러**, 만들**러**.
Unterschied zu **-으려고** (14과): -으려고 geht mit **allen** Verben, -으러 nur mit gehen/kommen.`,rules:`
mit Batchim | -으러 | 먹다 → 먹으러 · 찾다 → 찾으러 · 읽다 → 읽으러
ohne Batchim | -러 | 사다 → 사러 · 만나다 → 만나러 · 공부하다 → 공부하러
Stamm auf ㄹ | -러 | 만들다 → 만들러 · 놀다 → 놀러`,examples:`
친구를 만나러 가요. | I'm going to meet a friend. | Ich gehe einen Freund treffen.
밥을 먹으러 식당에 가요. | I'm going to a restaurant to eat. | Ich gehe ins Restaurant, um zu essen.
동생이랑 신발을 사러 백화점에 갈 거예요. | I'll go buy shoes with my sibling. | Ich gehe mit meinem Geschwister Schuhe kaufen.`,drills:`
배가 고파서 밥을 ___ 식당에 가요. (먹다) | 먹으러 | 먹러,먹으려,먹어러 | Ich habe Hunger und gehe essen.
내일 시험이라서 ___ 도서관에 가요. (공부하다) | 공부하러 | 공부하으러,공부해러,공부할러 | Morgen ist Prüfung, ich gehe zum Lernen in die Bibliothek.
한국 남자와 결혼해서 한국에 ___ 왔어요. (살다) | 살러 | 살으러,사러,살려 | Ich habe einen Koreaner geheiratet und bin zum Leben nach Korea gekommen.
친구를 ___ 가요. (만나다) | 만나러 | 만나으러,만날러,만나서 | Ich gehe einen Freund treffen.`,mistakes:`
먹으러 좋아해요 | 먹으려고 … / 먹는 것을 좋아해요 | nach -으러 kommt gehen/kommen
놀으러 가요 | 놀러 가요 | ㄹ-Stamm → 러`},{title:`N이랑 / N랑 – mit, und (umgangssprachlich)`,explanation:`
**이랑/랑** ist wie **하고** (4과): „und“ zwischen Nomen oder „mit“ (zusammen mit). Klingt locker und freundlich – im Gespräch sehr häufig.
- nach Batchim **이랑**: 동생**이랑**, 빵**이랑**
- nach Vokal **랑**: 저**랑**, 친구**랑**, 우유**랑**
- Oft mit **같이**: 저**랑 같이** 가요 (Komm mit mir).`,rules:`
nach Batchim | 이랑 | 동생이랑 · 빵이랑 · 선생님이랑
nach Vokal | 랑 | 저랑 · 친구랑 · 커피랑`,examples:`
저랑 같이 사러 가요. | Come with me to buy it. | Komm mit mir einkaufen.
동생이랑 신발을 사러 백화점에 갈 거예요. | I'll go to the store with my sibling to buy shoes. | Ich gehe mit meinem Geschwister Schuhe kaufen.
빵이랑 우유를 샀어요. | I bought bread and milk. | Ich habe Brot und Milch gekauft.`,drills:`
저___ 같이 사러 가요. | 랑 | 이랑,를,에 | Komm mit mir einkaufen.
동생___ 신발을 사러 가요. | 이랑 | 랑,을,에게 | Ich gehe mit meinem Geschwister Schuhe kaufen.
빵___ 우유를 샀어요. | 이랑 | 랑,을,의 | Ich habe Brot und Milch gekauft.
친구___ 영화를 봤어요. | 랑 | 이랑,를,가 | Ich habe mit einem Freund einen Film gesehen.`,mistakes:`
동생랑 | 동생이랑 | nach Batchim → 이랑
저이랑 | 저랑 | nach Vokal → 랑`}]}),m({id:`k1-20`,number:20,book:r,title:`어머니께서 꽃을 좋아하세요`,titleDe:`Meine Mutter mag Blumen`,goal:`Höflich über Ältere sprechen, Besuch bei Familie. Grammatik: 께서 (höfliches Subjekt), -으시- (Ehrform).`,pages:`S. 255–266`,words:`
높임말 | honorifics | Höflichkeitssprache
계시다 | to be (honorific) | da sein (höflich)
드시다 | to eat, drink (honorific) | essen, trinken (höflich)
주무시다 | to sleep (honorific) | schlafen (höflich)
말하다 | to say | sagen
말씀하시다 | to say (honorific) | sagen (höflich)
할아버지 | grandfather | Großvater
할머니 | grandmother | Großmutter
거실 | living room | Wohnzimmer
아이 | child | Kind
처음 뵙겠습니다 | Nice to meet you (very polite) | Sehr erfreut (sehr höflich)
성함 | name (honorific) | Name (höflich)
연세 | age (honorific) | Alter (höflich)
고등학교 | high school | Oberschule
수학 | math | Mathematik
가르치다 | to teach | unterrichten
사장님 | company president, boss | Chef/in
회의실 | meeting room | Besprechungsraum
방문하다 | to visit | besuchen
과일 | fruit | Obst
`,phrases:`
할아버지께서 거실에 계세요. | Grandfather is in the living room. | Großvater ist im Wohnzimmer.
할아버지께서 점심을 드시고 계세요. | Grandfather is having lunch. | Großvater isst gerade zu Mittag.
할머니께서 주무시고 계세요. | Grandmother is sleeping. | Großmutter schläft gerade.
선생님께서 말씀하셨어요. | The teacher said so. | Der Lehrer hat es gesagt.
아이가 잠을 자요. | The child is sleeping. | Das Kind schläft.
안녕하세요. 처음 뵙겠습니다. | Hello. Nice to meet you. | Guten Tag, sehr erfreut.
선생님 성함이 어떻게 되세요? | What is your name, teacher? | Wie ist Ihr Name, Herr Lehrer?
아버지께서 무슨 일을 하세요? | What does your father do? | Was macht Ihr Vater beruflich?
고등학교 선생님이세요. 수학을 가르치세요. | He's a high school teacher. He teaches math. | Er ist Lehrer an einer Oberschule und unterrichtet Mathe.
사장님께서 지금 어디에 계세요? | Where is the president now? | Wo ist der Chef gerade?
사장님께서는 지금 회의실에 계십니다. | The president is in the meeting room now. | Der Chef ist gerade im Besprechungsraum.
어머니께서 꽃을 좋아하세요. | My mother likes flowers. | Meine Mutter mag Blumen.
할아버지께서 방에서 주무세요. | Grandfather is sleeping in his room. | Großvater schläft in seinem Zimmer.
어머니께서 거실에 계세요. | Mother is in the living room. | Mutter ist im Wohnzimmer.
할머니, 과일 좀 드세요. | Grandma, please have some fruit. | Oma, nimm doch etwas Obst.
친구 부모님 댁을 방문했어요. | I visited my friend's parents' home. | Ich habe die Eltern meines Freundes besucht.
`,grammar:[{title:`N께서 – Subjekt in Ehrform`,explanation:`
**께서** ist die höfliche Form von **이/가**, wenn das Subjekt eine **ältere oder ranghöhere Person** ist (Eltern, Großeltern, Lehrer, Chef).
- 어머니**께서** 꽃을 좋아하**세요**. – 께서 und -으시- gehören fast immer zusammen.
- Mit Thema: **께서는** (statt 은/는).
- Nie für sich selbst! 저**께서** ist falsch.
- Verwandt: **께** = höfliches 에게 (an jemanden) – kommt in Band 2.`,rules:`
statt 이/가 | 께서 | 선생님께서 · 어머니께서 · 할아버지께서
statt 은/는 | 께서는 | 사장님께서는 · 아버지께서는`,examples:`
어머니께서 꽃을 좋아하세요. | My mother likes flowers. | Meine Mutter mag Blumen.
할아버지께서 거실에 계세요. | Grandfather is in the living room. | Großvater ist im Wohnzimmer.
선생님께서 말씀하셨어요. | The teacher said so. | Der Lehrer hat es gesagt.`,drills:`
할아버지___ 방에서 주무세요. | 께서 | 가,께,에게 | Großvater schläft in seinem Zimmer.
어머니___ 거실에 계세요. | 께서 | 가,께서는가,한테 | Mutter ist im Wohnzimmer.
사장님___ 지금 회의실에 계십니다. | 께서는 | 은,가는,께는서 | Der Chef ist gerade im Besprechungsraum.
선생님___ 말씀하셨어요. | 께서 | 이,께,에서 | Der Lehrer hat es gesagt.`,mistakes:`
할아버지가 자요 | 할아버지께서 주무세요 | Ältere: 께서 + Ehrform
저께서 갑니다 | 제가 갑니다 | nie für sich selbst`},{title:`-으시- / -시- – Ehrform im Verb`,explanation:`
Mit **-으시-** im Verb zeigst du **Respekt vor dem Subjekt** (nicht vor dem Zuhörer!).
- mit Batchim **-으시-**: 읽다 → 읽**으세요** / 읽**으셨어요**
- ohne Batchim **-시-**: 가다 → 가**세요** / 가**셨어요**
- Stamm auf ㄹ: ㄹ fällt weg: 살다 → 사**세요**

Formen: Präsens **-으세요**, Vergangenheit **-으셨어요**, förmlich **-으십니다**.
**Eigene Ehrwörter**: 먹다/마시다 → **드시다**, 자다 → **주무시다**, 있다 (da sein) → **계시다**, 말하다 → **말씀하시다**, 이름 → **성함**, 집 → **댁**.`,rules:`
mit Batchim | -으세요 / -으셨어요 | 읽다 → 읽으세요 · 받다 → 받으셨어요
ohne Batchim | -세요 / -셨어요 | 가다 → 가세요 · 가셨어요 · 좋아하다 → 좋아하세요
Stamm auf ㄹ | ㄹ weg | 살다 → 사세요 · 만들다 → 만드세요
eigene Wörter | 드시다 · 주무시다 · 계시다 | 먹다 → 드세요 · 자다 → 주무세요 · 있다 → 계세요`,examples:`
아버지께서 무슨 일을 하세요? | What does your father do? | Was macht Ihr Vater beruflich?
고등학교 선생님이세요. 수학을 가르치세요. | He's a high school teacher; he teaches math. | Er ist Oberschullehrer und unterrichtet Mathe.
사장님께서는 어디에 가셨습니까? | Where did the president go? | Wohin ist der Chef gegangen?`,drills:`
아버지께서 무슨 일을 ___? (하다) | 하세요 | 하으세요,해세요,해요 | Was macht Ihr Vater beruflich?
할머니께서 신문을 ___. (읽다) | 읽으세요 | 읽세요,읽어세요,읽시어요 | Großmutter liest Zeitung.
할아버지께서 점심을 ___. (먹다) | 드세요 | 먹으세요,먹세요,먹어요 | Großvater isst zu Mittag.
선생님께서 어제 고향에 ___. (가다) | 가셨어요 | 갔어요,갔으세요,가셨요 | Der Lehrer ist gestern in seine Heimat gefahren.
할머니께서 서울에 ___. (살다) | 사세요 | 살으세요,살세요,살아요 | Großmutter wohnt in Seoul.`,mistakes:`
할머니께서 자세요 | 할머니께서 주무세요 | 자다 → 주무시다
제가 가세요 | 제가 가요 | -시- nie für sich selbst
할아버지께서 먹으세요 | 할아버지께서 드세요 | 먹다 → 드시다`}]})],g=[m({id:`k2-01`,number:1,book:i,title:`비가 너무 많이 오네요`,titleDe:`Es regnet aber sehr viel`,goal:`Klima und Wetter, Wetterbericht verstehen, Vermutungen und Überraschung ausdrücken. Grammatik: -겠- (Vermutung), -네요 (ach, …!).`,pages:`S. 21–32`,words:`
기후 | climate | Klima
기온 | temperature | Temperatur
높다 | to be high | hoch sein
낮다 | to be low | niedrig sein
장마 | rainy season | Regenzeit
태풍 | typhoon | Taifun
강하다 | to be strong | stark sein
사계절 | four seasons | vier Jahreszeiten
햇빛 | sunlight | Sonnenlicht
땀이 나다 | to sweat | schwitzen
그치다 | to stop (rain) | aufhören (Regen)
우산 | umbrella | Regenschirm
선선하다 | to be cool, fresh | angenehm kühl sein
쌀쌀하다 | to be chilly | frisch, kühl sein
구름 | cloud | Wolke
구름이 끼다 | to be cloudy | bewölkt sein
해 | sun | Sonne
안개 | fog | Nebel
운전하다 | to drive | Auto fahren
바뀌다 | to change | sich ändern
밤 | night | Nacht
도로 | road | Straße
일기 예보 | weather forecast | Wettervorhersage
`,phrases:`
기온이 높아서 날씨가 더워요. | It's hot because the temperature is high. | Die Temperatur ist hoch, deshalb ist es heiß.
기온이 낮아서 날씨가 추워요. | It's cold because the temperature is low. | Die Temperatur ist niedrig, deshalb ist es kalt.
장마가 와요. 밖에서 놀 수 없어요. | The rainy season is coming. I can't play outside. | Die Regenzeit kommt. Man kann nicht draußen spielen.
태풍이 와요. 바람이 강하게 불고 비도 많이 내려요. | A typhoon is coming. It's very windy and rainy. | Ein Taifun kommt. Es stürmt und regnet stark.
한국에는 사계절이 있어요. | Korea has four seasons. | In Korea gibt es vier Jahreszeiten.
햇빛이 강해요. 땀이 나요. | The sunlight is strong. I'm sweating. | Die Sonne ist stark. Ich schwitze.
비가 그쳐서 우산을 쓰지 않아요. | The rain stopped, so I don't use an umbrella. | Der Regen hat aufgehört, deshalb brauche ich keinen Schirm.
가을이 되니까 날씨가 선선해요. | It's autumn now, so the weather is cool. | Jetzt ist Herbst, es ist angenehm kühl.
날씨가 쌀쌀해요. 옷을 많이 입어요. | It's chilly. I wear many layers. | Es ist frisch. Ich ziehe mich warm an.
구름이 껴서 해가 보이지 않아요. | It's cloudy, so I can't see the sun. | Es ist bewölkt, man sieht die Sonne nicht.
안개가 껴서 운전할 수 없어요. | It's foggy, so I can't drive. | Es ist neblig, ich kann nicht fahren.
비가 오니까 우산을 쓰세요. | It's raining, so use your umbrella. | Es regnet, nimm einen Schirm.
계절이 바뀌고 있어요. | The season is changing. | Die Jahreszeit ändert sich.
서울은 지금 밤이겠어요. | It must be night in Seoul now. | In Seoul ist jetzt wohl Nacht.
어제 공부를 하고 늦게 잤어요. | I studied yesterday and went to bed late. | Gestern habe ich gelernt und bin spät schlafen gegangen.
그래요? 많이 피곤하겠어요. | Really? You must be very tired. | Wirklich? Dann bist du bestimmt sehr müde.
와, 귀걸이가 예쁘네요. | Wow, the earrings are pretty! | Oh, die Ohrringe sind aber hübsch!
오늘은 도로에 차가 정말 많네요. | There are so many cars on the road today. | Heute sind aber viele Autos auf der Straße.
학교가 정말 머네요. | The school is really far! | Die Schule ist aber weit weg!
오늘 오전에는 구름이 많이 끼지만 비는 오지 않겠습니다. | This morning will be cloudy, but it won't rain. | Heute Vormittag wird es stark bewölkt, aber es regnet nicht.
오후부터는 비가 많이 오고 바람도 불겠습니다. | From the afternoon it will rain heavily and be windy. | Ab Nachmittag regnet es stark und es wird windig.
`,grammar:[{title:`-겠- – Vermutung (wohl, bestimmt) und Ankündigung`,explanation:`
**-겠-** drückt eine **Vermutung** aus, wenn man etwas sieht oder hört: „Das ist bestimmt …“, „Du musst … sein“.
- 많이 피곤하**겠어요**. = Du bist bestimmt sehr müde.
- 맛있**겠어요**! = Das sieht lecker aus!

Im **Wetterbericht** und in Ankündigungen bedeutet es **„wird“**: 비가 오**겠습니다**. (Es wird regnen.)
Bei **ich** als Subjekt = Absicht: 제가 하**겠습니다** (Ich werde es tun). Feste Floskeln: 잘 먹**겠습니다**, 처음 뵙**겠습니다**, 알**겠어요**.

Form: Stamm + **겠어요** – gleich nach Batchim und Vokal.`,rules:`
alle Stämme gleich | -겠어요 / -겠습니다 | 먹다 → 먹겠어요 · 오다 → 오겠어요 · 피곤하다 → 피곤하겠어요
Vergangenheit vermuten | -았/었겠어요 | 힘들었겠어요 · 재미있었겠어요
Nomen | 이겠어요 | 밤이겠어요 · 학생이겠어요`,examples:`
그래요? 많이 피곤하겠어요. | Really? You must be very tired. | Wirklich? Dann bist du bestimmt sehr müde.
서울은 지금 밤이겠어요. | It must be night in Seoul now. | In Seoul ist jetzt wohl Nacht.
오후부터는 비가 많이 오겠습니다. | It will rain heavily from the afternoon. | Ab Nachmittag wird es stark regnen.`,drills:`
어제 늦게 잤어요? 많이 ___. (피곤하다) | 피곤하겠어요 | 피곤했겠어요요,피곤해겠어요,피곤하네요겠 | Du bist bestimmt sehr müde.
이 음식 정말 ___! (맛있다) | 맛있겠어요 | 맛있었겠요,맛있게어요,맛있다겠어요 | Das sieht aber lecker aus!
내일은 비가 많이 오___. | 겠습니다 | 겠어습니다,겠니다,았습니다 | Morgen wird es stark regnen.
시험을 잘 봐서 기분이 좋___. | 겠어요 | 겠네요요,았겠어요요,게어요 | Du hast die Prüfung gut geschafft – du freust dich bestimmt.`,mistakes:`
피곤해겠어요 | 피곤하겠어요 | Stamm + 겠, nicht die 아/어-Form
(über sich selbst) 저는 배가 고프겠어요 | 저는 배가 고파요 | Eigenes Gefühl vermutet man nicht`},{title:`-네요 – ach, …! (gerade bemerkt)`,explanation:`
Mit **-네요** reagierst du auf etwas, das du **gerade siehst, hörst oder erfährst** – mit leichter Überraschung oder Bewunderung: „Oh, …!“, „… ja!“
- 귀걸이가 예쁘**네요**. = Oh, die Ohrringe sind aber hübsch!
- 비가 많이 오**네요**. = Es regnet ja ganz schön!

Form: Stamm + **네요**. Stamm auf **ㄹ**: ㄹ fällt weg: 멀다 → 머**네요**, 놀다 → 노**네요**.
Im Gespräch mit Freunden: **-네** (비가 오네).`,rules:`
alle Stämme | -네요 | 먹다 → 먹네요 · 하다 → 하네요 · 예쁘다 → 예쁘네요
Stamm auf ㄹ | ㄹ weg + 네요 | 멀다 → 머네요 · 놀다 → 노네요 · 길다 → 기네요
Vergangenheit | -았/었네요 | 왔네요 · 잘했네요`,examples:`
와, 귀걸이가 예쁘네요. | Wow, the earrings are pretty! | Oh, die Ohrringe sind aber hübsch!
오늘은 도로에 차가 정말 많네요. | There are so many cars today! | Heute sind aber viele Autos unterwegs!
학교가 정말 머네요. | The school is really far! | Die Schule ist aber weit!`,drills:`
와, 귀걸이가 ___. (예쁘다) | 예쁘네요 | 예뻐네요,예쁘겠네요요,예쁜네요 | Oh, die Ohrringe sind aber hübsch!
오늘은 도로에 차가 정말 ___. (많다) | 많네요 | 많으네요,많아네요,만네요 | Heute sind aber viele Autos auf der Straße!
집에서 학교까지 2시간? 학교가 정말 ___. (멀다) | 머네요 | 멀네요,멀으네요,멀어네요 | Zwei Stunden? Die Schule ist aber weit!
한국어를 정말 잘하___. | 네요 | 겠네요요,세네요,는네요 | Du sprichst aber gut Koreanisch!`,mistakes:`
멀네요 | 머네요 | ㄹ fällt vor ㄴ weg
(Wissen von früher) 제 고향은 춥네요 | 제 고향은 추워요 | -네요 nur für frisch Bemerktes`}]}),m({id:`k2-02`,number:2,book:i,title:`동대문에 가 보세요`,titleDe:`Geh doch mal nach Dongdaemun`,goal:`Einkaufsviertel in Seoul, Orte beschreiben, Empfehlungen geben. Grammatik: 에게서/한테서 (von jemandem), -아/어 보다 (ausprobieren).`,pages:`S. 33–44`,words:`
명동 | Myeong-dong | Myeong-dong
강남 | Gangnam | Gangnam
동대문 | Dongdaemun | Dongdaemun
인사동 | Insa-dong | Insa-dong
카페 | cafe | Café
사무실 | office | Büro
시장 | market | Markt
거리 | street | Straße, Viertel
더럽다 | to be dirty | schmutzig sein
복잡하다 | to be crowded, complicated | voll, kompliziert sein
시끄럽다 | to be noisy | laut sein
조용하다 | to be quiet | ruhig sein
그러면 | then, in that case | dann, in dem Fall
알겠어요 | I see, understood | Verstanden, alles klar
귀걸이 | earrings | Ohrringe
선배 | senior (at school/work) | Älterer (an Uni/Arbeit)
한식 | Korean food | koreanisches Essen
주로 | mainly | hauptsächlich
`,phrases:`
명동에는 화장품 가게가 많이 있어요. | There are many cosmetics stores in Myeong-dong. | In Myeong-dong gibt es viele Kosmetikläden.
강남에는 사무실이 많이 있어요. | There are many offices in Gangnam. | In Gangnam gibt es viele Büros.
카페에서 친구를 만나요. | I meet a friend at a cafe. | Ich treffe einen Freund im Café.
동대문에는 옷 가게가 많이 있어요. | There are many clothing stores in Dongdaemun. | In Dongdaemun gibt es viele Bekleidungsgeschäfte.
인사동에서 선물을 살 거예요. | I'll buy presents in Insa-dong. | In Insa-dong kaufe ich Geschenke.
시장에서 옷을 사요. | I buy clothes at the market. | Ich kaufe Kleidung auf dem Markt.
거리가 더러워요. | The street is dirty. | Die Straße ist schmutzig.
길이 복잡해요. | The streets are crowded. | Die Straßen sind voll.
시장이 너무 시끄러워요. | The market is too noisy. | Der Markt ist zu laut.
점심은 한식이 먹고 싶어요. | I want Korean food for lunch. | Zum Mittag möchte ich koreanisch essen.
그러면 비빔밥은 어때요? | Then how about bibimbap? | Wie wäre es dann mit Bibimbap?
친구 선물로 책은 어때요? | How about a book as a present for a friend? | Wie wäre ein Buch als Geschenk für einen Freund?
여러분, 같이 청소해요. | Everyone, let's clean together. | Leute, lasst uns zusammen putzen.
알겠어요. 같이 청소해요. | Okay. Let's clean together. | Alles klar, wir putzen zusammen.
누구한테서 그 말을 들었어요? | Who did you hear that from? | Von wem hast du das gehört?
언니한테서 들었어요. | I heard it from my older sister. | Von meiner Schwester.
친구에게서 편지가 왔어요. | A letter came from a friend. | Ein Brief von einem Freund ist gekommen.
선배한테서 피아노를 배워요. | I learn piano from a senior. | Ich lerne Klavier bei einem älteren Kommilitonen.
귀걸이를 사고 싶어요. | I want to buy earrings. | Ich möchte Ohrringe kaufen.
강남에 가 보세요. 여러 가게가 많이 있어요. | Try going to Gangnam. There are lots of stores. | Geh mal nach Gangnam, da gibt es viele Läden.
이 옷을 한번 입어 보세요. | Try on these clothes. | Probier dieses Kleidungsstück mal an.
`,grammar:[{title:`N에게서 / N한테서 – von jemandem`,explanation:`
**에게서/한테서** zeigt, **von wem** etwas kommt: hören, bekommen, lernen, einen Brief bekommen.
- 언니**한테서** 들었어요. = Ich habe es von meiner Schwester gehört.
- 에게서 eher schriftlich, 한테서 im Gespräch. Im Gespräch fällt **서** oft weg: 친구**한테** 받았어요.
- Nur für **Personen**. Bei Orten/Institutionen: **에서**: 회사**에서** 연락이 왔어요.
- Gegenteil (an jemanden): 에게/한테 (Band 1, 6과).`,rules:`
nach Batchim und Vokal gleich | 에게서 · 한테서 | 학생에게서 · 선배한테서 · 친구한테서
Ort / Institution | 에서 | 회사에서 · 학교에서 전화가 왔어요`,examples:`
누구한테서 그 말을 들었어요? | Who did you hear that from? | Von wem hast du das gehört?
친구에게서 편지가 왔어요. | A letter came from a friend. | Ein Brief von einem Freund ist gekommen.
선배한테서 피아노를 배워요. | I learn piano from a senior. | Ich lerne Klavier bei einem älteren Kommilitonen.`,drills:`
언니___ 그 말을 들었어요. | 한테서/에게서 | 한테로,에서,를 | Ich habe es von meiner Schwester gehört.
친구___ 편지가 왔어요. | 에게서/한테서 | 에게로,에,를 | Ein Brief von einem Freund ist gekommen.
선배___ 피아노를 배워요. | 한테서/에게서 | 에서는,한테로,와서 | Ich lerne Klavier bei einem älteren Kommilitonen.
회사___ 전화가 왔어요. | 에서 | 에게서,한테서,께서 | Die Firma hat angerufen.`,mistakes:`
친구에서 들었어요 | 친구한테서 들었어요 | Person → 한테서/에게서
회사한테서 연락이 왔어요 | 회사에서 연락이 왔어요 | Institution → 에서`},{title:`-아/어 보다 – (etwas) ausprobieren, mal tun`,explanation:`
**-아/어 보다** = „mal versuchen“, „ausprobieren“. Gebildet aus der -아/어-Form + **보다**:
- 가 **보세요** = Geh mal hin (Empfehlung)
- 입어 **봐도 돼요?** = Darf ich es anprobieren?
- 먹어 **봤어요** = Ich habe es (schon mal) probiert → **Erfahrung**: 한국에 가 **봤어요**? (Warst du schon mal in Korea?)

Formen: 가다 → 가 봐요, 먹다 → 먹어 봐요, 하다 → 해 봐요. Achtung: **보다 + 보다 = 봐 보다** klingt seltsam → einfach **봐요**.`,rules:`
ㅏ / ㅗ | -아 보다 | 가다 → 가 보세요 · 만나다 → 만나 봤어요 · 오다 → 와 봐요
andere Vokale | -어 보다 | 먹다 → 먹어 보세요 · 입다 → 입어 봐요 · 마시다 → 마셔 봤어요
하다 | 해 보다 | 하다 → 해 보세요 · 운전하다 → 운전해 봤어요`,examples:`
강남에 가 보세요. | Try going to Gangnam. | Geh doch mal nach Gangnam.
이 옷을 한번 입어 보세요. | Try on these clothes. | Probier das mal an.
떡볶이를 먹어 봤어요? | Have you tried tteokbokki? | Hast du schon mal Tteokbokki gegessen?`,drills:`
귀걸이를 사고 싶어요? 강남에 ___. (가다) | 가 보세요 | 가어 보세요,가 봐세요,갈 보세요 | Du willst Ohrringe kaufen? Geh mal nach Gangnam.
이 옷을 한번 ___. (입다) | 입어 보세요 | 입아 보세요,입 보세요,입어 봐세요 | Probier dieses Kleidungsstück mal an.
떡볶이를 ___? (먹다) | 먹어 봤어요 | 먹아 봤어요,먹어 보았요,먹 봤어요 | Hast du schon mal Tteokbokki gegessen?
한국 노래를 ___. (듣다) | 들어 보세요 | 듣어 보세요,들 보세요,듣어 봐세요 | Hör dir mal koreanische Lieder an.`,mistakes:`
가어 보세요 | 가 보세요 | 가 + 아 → 가
듣어 보세요 | 들어 보세요 | 듣다 → 들어 (ㄷ wird ㄹ)`}]}),m({id:`k2-03`,number:3,book:i,title:`엄마 친구는 어떻게 생겼어요?`,titleDe:`Wie sieht die Freundin deiner Mutter aus?`,goal:`Aussehen, Farben und Kleidung beschreiben, Personen genauer bestimmen. Grammatik: -은/-는 vor Nomen (Relativsatz), 께 (an – höflich).`,pages:`S. 45–58`,words:`
외모 | appearance | Aussehen
멋있다 | to be cool, handsome | toll, gutaussehend sein
귀엽다 | to be cute | süß sein
얼굴 | face | Gesicht
까만색 | black | schwarz
빨간색 | red | rot
하얀색 | white | weiß
파란색 | blue | blau
노란색 | yellow | gelb
바지 | pants | Hose
티셔츠 | T-shirt | T-Shirt
치마 | skirt | Rock
키가 크다 | to be tall | groß sein
키가 작다 | to be short | klein sein
머리가 길다 | to have long hair | lange Haare haben
머리가 짧다 | to have short hair | kurze Haare haben
생기다 | to look (like) | aussehen
안경 | glasses | Brille
친하다 | to be close (friends) | eng befreundet sein
피다 | to bloom | blühen
아파트 | apartment | Wohnung, Apartment
`,phrases:`
제 남자 친구는 아주 멋있어요. | My boyfriend is very handsome. | Mein Freund sieht sehr gut aus.
제 동생은 5살이에요. 정말 귀여워요. | My younger sibling is 5. Really cute. | Mein Geschwister ist 5 – wirklich süß.
그 사람의 얼굴을 알아요? | Do you know that person's face? | Weißt du, wie die Person aussieht?
저는 까만색 바지를 입고 있어요. | I'm wearing black pants. | Ich trage eine schwarze Hose.
제 가방은 빨간색이에요. | My bag is red. | Meine Tasche ist rot.
제 동생은 하얀색 모자를 써요. | My sibling wears a white hat. | Mein Geschwister trägt eine weiße Mütze.
우리 형은 파란색 티셔츠를 입었어요. | My older brother wore a blue T-shirt. | Mein Bruder hat ein blaues T-Shirt an.
동생은 어떻게 생겼어요? | What does your sibling look like? | Wie sieht dein Geschwister aus?
우리 언니는 키가 커요. | My older sister is tall. | Meine Schwester ist groß.
제 여자 친구는 머리가 길어요. | My girlfriend has long hair. | Meine Freundin hat lange Haare.
저기 머리가 긴 사람이 지훈 씨 누나예요? | Is the person with long hair Jihoon's sister? | Ist die Frau mit den langen Haaren Jihoons Schwester?
아니에요. 머리가 짧은 사람이 제 누나예요. | No. The one with short hair is my sister. | Nein, die mit den kurzen Haaren ist meine Schwester.
저기 책을 읽는 사람이 나타샤 씨예요. | The person reading a book over there is Natasha. | Die Person dort, die ein Buch liest, ist Natascha.
예쁜 꽃이 피었어요. | Pretty flowers have bloomed. | Hübsche Blumen sind aufgeblüht.
제가 듣는 음악은 케이 팝이에요. | The music I listen to is K-pop. | Die Musik, die ich höre, ist K-Pop.
제가 자주 가는 식당은 서울식당이에요. | The restaurant I often go to is Seoul Restaurant. | Das Restaurant, in das ich oft gehe, heißt Seoul Sikdang.
제가 사는 아파트는 서울에 있어요. | The apartment I live in is in Seoul. | Die Wohnung, in der ich wohne, ist in Seoul.
고향에 계신 부모님께 편지를 써요. | I write a letter to my parents back home. | Ich schreibe meinen Eltern in der Heimat einen Brief.
선생님께 여쭤 볼까요? | Shall we ask the teacher? | Sollen wir die Lehrerin fragen?
내일 엄마랑 친한 친구가 한국에 오셔. | Mom's close friend is coming to Korea tomorrow. | Morgen kommt eine enge Freundin von Mama nach Korea.
`,grammar:[{title:`Adjektiv + -은/ㄴ, Verb + -는 vor Nomen – der/die/das …`,explanation:`
So beschreibst du ein **Nomen genauer** – wie ein deutsches Adjektiv oder ein Relativsatz („der Mensch, **der** liest“). Die Beschreibung steht **vor** dem Nomen.

**Adjektive** (Gegenwart):
- mit Batchim **-은**: 작다 → **작은** 가방
- ohne Batchim **-ㄴ**: 크다 → **큰** 가방, 예쁘다 → **예쁜** 꽃
- Stamm auf ㄹ: ㄹ fällt weg + ㄴ: 길다 → **긴** 머리

**Verben** (Gegenwart): immer **-는**: 읽다 → 책을 **읽는** 사람, 가다 → 자주 **가는** 식당. Stamm auf ㄹ: 살다 → **사는** 아파트.
**있다/없다** (auch 맛있다, 재미있다): **-는**: 맛**있는** 음식.`,rules:`
Adjektiv mit Batchim | -은 | 작다 → 작은 · 짧다 → 짧은 · 많다 → 많은
Adjektiv ohne Batchim | -ㄴ | 크다 → 큰 · 예쁘다 → 예쁜 · 친하다 → 친한
Adjektiv auf ㄹ | ㄹ weg + ㄴ | 길다 → 긴 · 멀다 → 먼
Verb | -는 | 먹다 → 먹는 · 만나다 → 만나는 · 살다 → 사는
있다 / 없다 | -는 | 맛있다 → 맛있는 · 재미없다 → 재미없는`,examples:`
머리가 짧은 사람이 제 누나예요. | The one with short hair is my sister. | Die mit den kurzen Haaren ist meine Schwester.
저기 책을 읽는 사람이 나타샤 씨예요. | The person reading a book is Natasha. | Die Person, die dort liest, ist Natascha.
제가 자주 가는 식당은 서울식당이에요. | The restaurant I often go to is Seoul Restaurant. | Das Restaurant, in das ich oft gehe, ist Seoul Sikdang.`,drills:`
___ 바지를 입었어요. (길다) | 긴 | 길은,길는,길 | Ich habe eine lange Hose an.
___ 꽃이 피었어요. (예쁘다) | 예쁜 | 예쁘는,예쁘은,예뻐 | Hübsche Blumen sind aufgeblüht.
제가 ___ 음악은 케이 팝이에요. (듣다) | 듣는 | 들은,듣은,들는 | Die Musik, die ich höre, ist K-Pop.
제가 자주 ___ 식당은 서울식당이에요. (가다) | 가는 | 간,가은,갈 | Das Restaurant, in das ich oft gehe, ist Seoul Sikdang.
제가 ___ 아파트는 서울에 있어요. (살다) | 사는 | 살는,산,살은 | Die Wohnung, in der ich wohne, ist in Seoul.
___ 음식을 먹고 싶어요. (맛있다) | 맛있는 | 맛있은,맛있ㄴ,맛있어 | Ich möchte etwas Leckeres essen.`,mistakes:`
작는 가방 | 작은 가방 | Adjektiv → 은/ㄴ
읽은 사람 (= liest gerade) | 읽는 사람 | Verb Gegenwart → 는
맛있은 음식 | 맛있는 음식 | 있다/없다 → 는
살는 집 | 사는 집 | ㄹ fällt vor ㄴ weg`},{title:`N께 – an jemanden (höflich)`,explanation:`
**께** ist die höfliche Form von **에게/한테**: an ältere oder ranghöhere Personen etwas geben, schreiben, sagen.
- 부모님**께** 편지를 써요. = Ich schreibe meinen Eltern einen Brief.
- Oft zusammen mit höflichen Verben: **드리다** (geben), **여쭈다/여쭤 보다** (fragen), **말씀드리다** (sagen).
- Nicht verwechseln mit **께서** (höfliches Subjekt, Band 1, 20과).`,rules:`
nach Batchim und Vokal gleich | 께 | 선생님께 · 할아버지께 · 부모님께
höfliches Verb dazu | 드리다 · 여쭤 보다 | 선생님께 선물을 드려요 · 선생님께 여쭤 봐요`,examples:`
고향에 계신 부모님께 편지를 써요. | I write to my parents back home. | Ich schreibe meinen Eltern in der Heimat.
선생님께 여쭤 볼까요? | Shall we ask the teacher? | Sollen wir die Lehrerin fragen?
할아버지께 선물을 드렸어요. | I gave a present to my grandfather. | Ich habe meinem Großvater ein Geschenk gegeben.`,drills:`
고향에 계신 부모님___ 편지를 써요. | 께 | 께서,에게서,한테서 | Ich schreibe meinen Eltern in der Heimat einen Brief.
선생님___ 여쭤 볼까요? | 께 | 께서,에서,이 | Sollen wir die Lehrerin fragen?
할아버지___ 선물을 드렸어요. | 께 | 께서,가,에서 | Ich habe meinem Großvater ein Geschenk gegeben.`,mistakes:`
선생님께서 선물을 드렸어요 (Empfänger) | 선생님께 선물을 드렸어요 | Empfänger → 께, Subjekt → 께서
할아버지께 선물을 줬어요 | 할아버지께 선물을 드렸어요 | höflich: 드리다`}]}),m({id:`k2-04`,number:4,book:i,title:`불고기를 해 먹는 게 어때요?`,titleDe:`Wie wäre es, Bulgogi selbst zu kochen?`,goal:`Lebensmittel einkaufen, Zutaten und Gewürze, Angebote lesen. Grammatik: -는데 ① (Hintergrund), -는 것 (das …-en).`,pages:`S. 59–70`,words:`
마트 | mart, supermarket | Supermarkt
장을 보다 | to go grocery shopping | einkaufen (Lebensmittel)
공짜 | free (of charge) | gratis
할인 | discount | Rabatt
쿠폰 | coupon | Gutschein
양념 | seasoning | Würze, Marinade
고추장 | gochujang (chili paste) | Gochujang (Chilipaste)
된장 | doenjang (soybean paste) | Doenjang (Sojabohnenpaste)
간장 | soy sauce | Sojasoße
설탕 | sugar | Zucker
쌀 | rice (uncooked) | Reis (roh)
밀가루 | flour | Mehl
소고기 | beef | Rindfleisch
돼지고기 | pork | Schweinefleisch
닭고기 | chicken | Hähnchenfleisch
떡 | rice cake | Reiskuchen
삼겹살 | grilled pork belly | Schweinebauch
갈비 | ribs | Rippchen
튀기다 | to fry | frittieren
필요하다 | to be necessary | brauchen, nötig sein
어울리다 | to suit, go well with | passen, stehen
추석 | Chuseok (harvest festival) | Chuseok (Erntedankfest)
행사 | event | Veranstaltung, Aktion
특별하다 | to be special | besonders sein
`,phrases:`
마트에서 장을 보고 음식을 만들어요. | I shop at the mart and make food. | Ich kaufe im Supermarkt ein und koche.
오늘 사과 5개를 사세요. 그럼 하나는 공짜예요. | Buy 5 apples today and one is free. | Kaufen Sie heute 5 Äpfel, einer ist gratis.
쿠폰으로 할인을 받을 수 있어요? | Can I get a discount with a coupon? | Bekomme ich mit dem Gutschein Rabatt?
떡볶이를 만들 거예요. 떡과 고추장이 필요해요. | I'll make tteokbokki. I need rice cakes and gochujang. | Ich mache Tteokbokki. Ich brauche Reiskuchen und Gochujang.
커피에 설탕을 안 넣어요. | I don't put sugar in my coffee. | Ich tue keinen Zucker in den Kaffee.
빵을 만들 거예요. 밀가루가 필요해요. | I'll bake bread. I need flour. | Ich backe Brot. Ich brauche Mehl.
저녁에 소고기로 불고기를 해 먹어요. | In the evening I make bulgogi with beef. | Abends mache ich Bulgogi aus Rindfleisch.
저는 돼지고기 중에서 삼겹살을 제일 좋아해요. | Of pork dishes I like samgyeopsal best. | Beim Schweinefleisch mag ich Samgyeopsal am liebsten.
닭고기를 튀겨서 치킨을 만들어요. | I fry chicken to make fried chicken. | Ich frittiere Hähnchen.
고기와 야채를 같이 먹어야 해요. | You should eat meat and vegetables together. | Man sollte Fleisch und Gemüse zusammen essen.
어제 백화점에서 치마를 샀는데 어때요? | I bought a skirt yesterday – how is it? | Ich habe gestern einen Rock gekauft – wie findest du ihn?
아주 잘 어울려요. | It suits you very well. | Er steht dir sehr gut.
날씨가 좋은데 공원에 놀러 갈까요? | The weather is nice – shall we go to the park? | Das Wetter ist schön, sollen wir in den Park gehen?
제 친구인데 지금 미국에 있어요. | It's my friend; he's in America now. | Das ist mein Freund, er ist gerade in Amerika.
너 요리하는 것을 좋아해? | Do you like cooking? | Kochst du gern?
이번 주말에 가족 여행으로 어디를 가는 것이 좋을까? | Where would be good for a family trip this weekend? | Wohin sollten wir dieses Wochenende mit der Familie fahren?
불고기를 해 먹는 게 어때요? | How about making bulgogi? | Wie wäre es, Bulgogi selbst zu kochen?
대한마트에서 추석을 맞아 특별한 할인 행사를 합니다. | Daehan Mart is having a special Chuseok sale. | Der Daehan-Markt hat zu Chuseok eine besondere Rabattaktion.
`,grammar:[{title:`-는데 / -은데 ① – Hintergrund: …, und / aber`,explanation:`
**-는데** liefert den **Hintergrund oder die Situation** für das, was danach kommt – oft vor einer Frage, Bitte oder einem Vorschlag:
- 날씨가 좋**은데** 공원에 갈까요? = Das Wetter ist schön – sollen wir in den Park?
- 치마를 샀**는데** 어때요? = Ich habe einen Rock gekauft – wie findest du ihn?
Es kann auch einen leichten **Gegensatz** ausdrücken (wie „aber“) – mehr dazu in 9과.

Form:
- **Verb** und **있다/없다**: **-는데** (먹는데, 가는데, 맛있는데)
- **Adjektiv**: mit Batchim **-은데**, ohne **-ㄴ데** (작은데, 큰데); ㄹ fällt weg (먼데)
- **Nomen**: **인데** (친구인데)
- **Vergangenheit** (alle): **-았/었는데** (샀는데)`,rules:`
Verb / 있다 / 없다 | -는데 | 먹다 → 먹는데 · 가다 → 가는데 · 맛있다 → 맛있는데
Adjektiv mit Batchim | -은데 | 작다 → 작은데 · 좋다 → 좋은데
Adjektiv ohne Batchim | -ㄴ데 | 크다 → 큰데 · 멀다 → 먼데
Nomen | 인데 | 친구인데 · 학생인데
Vergangenheit | -았/었는데 | 샀는데 · 먹었는데 · 좋았는데`,examples:`
날씨가 좋은데 공원에 놀러 갈까요? | The weather is nice – shall we go to the park? | Das Wetter ist schön, sollen wir in den Park?
어제 백화점에서 치마를 샀는데 어때요? | I bought a skirt – how is it? | Ich habe einen Rock gekauft – wie findest du ihn?
제 친구인데 지금 미국에 있어요. | He's my friend; he's in America now. | Das ist mein Freund, er ist gerade in Amerika.`,drills:`
날씨가 ___ 공원에 놀러 갈까요? (좋다) | 좋은데 | 좋는데,좋아서,좋ㄴ데 | Das Wetter ist schön, sollen wir in den Park gehen?
이 사람은 제 ___ 지금 미국에 있어요. (친구이다) | 친구인데 | 친구는데,친구은데,친구이는데 | Das ist mein Freund, er ist gerade in Amerika.
어제 치마를 ___ 어때요? (샀다) | 샀는데 | 사는데,산데,샀은데 | Ich habe gestern einen Rock gekauft – wie findest du ihn?
지금 비가 ___ 우산 있어요? (오다) | 오는데 | 온데,오은데,와서 | Es regnet gerade – hast du einen Schirm?
집이 ___ 택시를 탈까요? (멀다) | 먼데 | 멀은데,멀는데,멀어서 | Es ist weit nach Hause – sollen wir ein Taxi nehmen?`,mistakes:`
좋는데 | 좋은데 | Adjektiv → 은데
가은데 | 가는데 | Verb → 는데`},{title:`-는 것 (-는 게) – das …-en (Verb als Nomen)`,explanation:`
**Verb + 는 것** macht aus einem Verb ein **Nomen**: „das Kochen“, „zu kochen“.
- 요리하**는 것**을 좋아해요. = Ich koche gern („mag das Kochen“).
- 한국어를 배우**는 것**이 재미있어요. = Koreanisch lernen macht Spaß.

Im Gespräch wird es kürzer: **것이 → 게**, **것을 → 걸**: 해 먹**는 게** 어때요? 노**는 걸** 좋아해요.
Stamm auf ㄹ: ㄹ fällt weg: 놀다 → 노**는 것**.`,rules:`
Verb | -는 것 | 먹다 → 먹는 것 · 하다 → 하는 것 · 놀다 → 노는 것
Gespräch | 것이 → 게 · 것을 → 걸 | 가는 게 좋아요 · 요리하는 걸 좋아해요`,examples:`
요리하는 것을 좋아해요. | I like cooking. | Ich koche gern.
불고기를 해 먹는 게 어때요? | How about making bulgogi? | Wie wäre es, Bulgogi selbst zu kochen?
가족 여행으로 어디를 가는 것이 좋을까? | Where would be good for a family trip? | Wohin fahren wir am besten mit der Familie?`,drills:`
너 요리하___ 좋아해? | 는 것을/는 걸 | 기를 것,은 것을,는 것이를 | Kochst du gern?
불고기를 해 먹___ 어때요? | 는 게 | 은 게,는 걸게,기 게 | Wie wäre es, Bulgogi selbst zu kochen?
저는 친구들과 ___ 것을 좋아해요. (놀다) | 노는 | 놀는,논,놀은 | Ich spiele gern mit Freunden.
한국어를 배우___ 재미있어요. | 는 것이/는 게 | 는 걸이,은 것이,기 것이 | Koreanisch lernen macht Spaß.`,mistakes:`
놀는 것 | 노는 것 | ㄹ fällt weg
요리하는 것 좋아해요 (geht im Gespräch) | 요리하는 것을 좋아해요 | schriftlich mit 을`}]}),m({id:`k2-05`,number:5,book:i,title:`주문할게요`,titleDe:`Ich bestelle`,goal:`Im Restaurant reservieren, bestellen, einpacken lassen, bezahlen. Grammatik: -을게요 (ich werde – Versprechen), -기 (Verb als Nomen).`,pages:`S. 71–82`,words:`
예약 | reservation | Reservierung
취소하다 | to cancel | stornieren
주문하다 | to order | bestellen
포장 | take-out, wrapping | zum Mitnehmen, Verpackung
식기 | tableware | Geschirr
접시 | plate | Teller
숟가락 | spoon | Löffel
수저 | spoon and chopsticks | Löffel und Stäbchen
담다 | to put in, to serve | (auf einen Teller) geben
바꾸다 | to change, exchange | wechseln, tauschen
계산 | payment, bill | Rechnung
반찬 | side dishes | Beilagen
자장면 | jajangmyeon (black bean noodles) | Jajangmyeon (Nudeln mit Bohnensoße)
드릴까요? | Shall I give you …? | Was darf es sein?
통화하다 | to talk on the phone | telefonieren
나중에 | later | später
풀다 | to solve | lösen
동네 | neighborhood | Viertel, Nachbarschaft
슈퍼마켓 | supermarket | Supermarkt
편하다 | to be comfortable, convenient | bequem, praktisch sein
싫다 | to dislike | nicht mögen
배부르다 | to be full | satt sein
`,phrases:`
이 메뉴는 예약하셔야 돼요. | This dish requires a reservation. | Dieses Gericht muss man vorbestellen.
메뉴 하나는 취소하고 싶어요. | I'd like to cancel one dish. | Ein Gericht möchte ich stornieren.
저희 주문할게요. | We'd like to order. | Wir möchten bestellen.
이 음식을 포장해 주세요. | Please wrap this food to go. | Bitte packen Sie das zum Mitnehmen ein.
이 접시에 음식을 담으세요. | Put the food on this plate. | Gib das Essen auf diesen Teller.
숟가락 좀 바꿔 주세요. | Please change my spoon. | Bitte einen anderen Löffel.
젓가락으로 자장면을 먹어요. | I eat jajangmyeon with chopsticks. | Ich esse Jajangmyeon mit Stäbchen.
여기 수저 좀 주세요. | Spoon and chopsticks here, please. | Löffel und Stäbchen hierher, bitte.
다 먹었으니까 계산할까요? | We're done eating – shall we pay? | Wir sind fertig, sollen wir zahlen?
뭘 드릴까요? | What can I get you? | Was darf ich Ihnen bringen?
주문하시겠어요? | Would you like to order? | Möchten Sie bestellen?
밥하고 다섯 가지 반찬이 나왔어요. | Rice and five side dishes came out. | Es kamen Reis und fünf Beilagen.
지금 통화할 수 있어? | Can you talk now? | Kannst du gerade telefonieren?
지금은 나가야 해. 내가 나중에 전화할게. | I have to go out now. I'll call you later. | Ich muss gerade raus. Ich rufe dich später an.
이 문제는 누가 풀어 볼까요? | Who will try to solve this problem? | Wer möchte diese Aufgabe lösen?
제가 풀어 볼게요. | I'll give it a try. | Ich versuche es.
9시까지는 갈게. | I'll be there by 9. | Ich komme bis 9.
집 근처에 슈퍼마켓이 있어서 살기가 편해요. | There's a supermarket near my house, so it's convenient to live here. | In der Nähe ist ein Supermarkt, deshalb wohnt es sich bequem.
숙제하기 싫어서 잠깐 나왔어요. | I didn't feel like doing homework, so I stepped out for a bit. | Ich hatte keine Lust auf Hausaufgaben und bin kurz rausgegangen.
배불러서 다 먹기 힘들어요. | I'm full, so it's hard to eat everything. | Ich bin satt, ich schaffe nicht alles.
`,grammar:[{title:`-을게요 / -ㄹ게요 – ich werde … (Versprechen, Entschluss)`,explanation:`
Mit **-을게요** sagst du, was **du** gleich oder später tun **wirst** – als Versprechen oder spontaner Entschluss, oft als Reaktion auf den anderen: „Ich mach das!“, „Ich rufe dich an.“
- 나중에 전화**할게요**. = Ich rufe dich später an.
- 주문**할게요**. = Ich bestelle (dann jetzt).

Nur für **ich/wir**, nicht in Fragen. Unterschied zu **-을 거예요**: das ist ein Plan/Zukunft allgemein; **-을게요** bezieht sich auf den Gesprächspartner.
Form: mit Batchim **-을게요**, ohne **-ㄹ게요**, Stamm auf ㄹ: **-게요** (팔게요). Gesprochen [-을께요], geschrieben aber **게**!`,rules:`
mit Batchim | -을게요 | 먹다 → 먹을게요 · 읽다 → 읽을게요
ohne Batchim | -ㄹ게요 | 하다 → 할게요 · 가다 → 갈게요 · 전화하다 → 전화할게요
Stamm auf ㄹ | -게요 | 팔다 → 팔게요 · 만들다 → 만들게요
mit Freunden | -을게 | 갈게 · 전화할게`,examples:`
저희 주문할게요. | We'd like to order. | Wir möchten bestellen.
내가 나중에 전화할게. | I'll call you later. | Ich rufe dich später an.
제가 풀어 볼게요. | I'll give it a try. | Ich versuche es.`,drills:`
지금은 바빠요. 나중에 ___. (전화하다) | 전화할게요 | 전화할께요,전화하을게요,전화할 거예요요 | Ich bin gerade beschäftigt. Ich rufe später an.
가: 이 문제는 누가 풀어 볼까요? 나: 제가 풀어 ___. | 볼게요 | 볼께요,보을게요,봐요게 | Wer versucht die Aufgabe? – Ich versuche es.
가: 파티에 몇 시에 올 거야? 나: 9시까지는 ___. (가다) | 갈게 | 가을게,갈께,갈게요요 | Wann kommst du zur Party? – Ich komme bis 9.
그럼 제가 이걸 ___. (먹다) | 먹을게요 | 먹ㄹ게요,먹을께요,먹게요 | Dann esse ich das.`,mistakes:`
할께요 | 할게요 | geschrieben mit 게 (gesprochen [께])
내일 비가 올게요 | 내일 비가 올 거예요 | -을게요 nur für eigene Handlungen
뭐 먹을게요? | 뭐 먹을래요? / 뭐 먹을 거예요? | -을게요 nicht in Fragen`},{title:`-기 – Verb als Nomen (zu …, das …-en)`,explanation:`
**Stamm + 기** macht aus einem Verb ein Nomen – besonders in festen Verbindungen:
- **-기가 편하다/힘들다/어렵다/쉽다**: 살**기가** 편해요 (es lebt sich bequem), 다 먹**기** 힘들어요 (schwer, alles zu essen)
- **-기 싫다/좋다**: 숙제하**기** 싫어요 (keine Lust auf Hausaufgaben)
- **-기 전에** (Band 1): 자**기 전에**
- auf Listen/Plänen: 숙제하**기**, 운동하**기**

Unterschied zu **-는 것** (4과): beide machen Nomen; **-기** steht vor allem vor Adjektiven wie 쉽다, 어렵다, 편하다, 좋다, 싫다.`,rules:`
alle Stämme | Stamm + 기 | 먹다 → 먹기 · 만나다 → 만나기 · 살다 → 살기
mit Adjektiv | -기(가) 편하다/힘들다/쉽다 | 살기가 편해요 · 먹기 힘들어요 · 배우기 쉬워요`,examples:`
집 근처에 슈퍼마켓이 있어서 살기가 편해요. | It's convenient to live here. | Hier lebt es sich bequem.
숙제하기 싫어서 잠깐 나왔어요. | I didn't feel like doing homework. | Ich hatte keine Lust auf Hausaufgaben.
배불러서 다 먹기 힘들어요. | I'm too full to eat it all. | Ich bin satt, ich schaffe nicht alles.`,drills:`
집 근처에 마트가 있어서 살___ 편해요. | 기가 | 는 것가,기를,기에 | In der Nähe ist ein Supermarkt, es lebt sich bequem.
숙제하___ 싫어요. | 기 | 는,고,게 | Ich habe keine Lust auf Hausaufgaben.
배불러서 다 ___ 힘들어요. (먹다) | 먹기 | 먹는,먹어서,먹을 | Ich bin satt, alles zu essen ist schwer.
한국어는 배우___ 재미있어요. | 기가 | 기를,는 게가,기에 | Koreanisch lernen macht Spaß.`,mistakes:`
살는 것이 편해요 | 살기가 편해요 / 사는 것이 편해요 | ㄹ fällt bei -는 weg; mit 편하다 meist -기
먹기를 힘들어요 | 먹기(가) 힘들어요 | Adjektiv → 기가 / 기`}]}),m({id:`k2-06`,number:6,book:i,title:`휴가를 어떻게 보내기로 했어요?`,titleDe:`Wie willst du deinen Urlaub verbringen?`,goal:`Urlaub planen, Entscheidungen und Erfahrungen. Grammatik: -기로 하다 (beschließen), -은 적이 있다/없다 (schon mal / noch nie).`,pages:`S. 85–96`,words:`
휴가 | vacation, leave | Urlaub
하루 | one day | ein Tag
이틀 | two days | zwei Tage
동안 | during, for | während, lang
해외여행 | overseas trip | Auslandsreise
경치 | scenery | Landschaft, Aussicht
아름답다 | to be beautiful | schön sein
관광 | sightseeing | Besichtigung, Tourismus
계획을 세우다 | to make a plan | einen Plan machen
부럽다 | to be envious | neidisch sein
알아보다 | to look into, find out | sich erkundigen
항공권 | plane ticket | Flugticket
걷다 | to walk | gehen, laufen
빠르다 | to be fast, early | schnell, früh sein
보내다 | to spend (time) | (Zeit) verbringen
시험을 보다 | to take an exam | eine Prüfung schreiben
`,phrases:`
하루 동안 방을 청소해요. | I clean my room for a day. | Ich putze einen Tag lang mein Zimmer.
이틀 동안 수영을 배워요. | I learn to swim for two days. | Zwei Tage lang lerne ich schwimmen.
이번에 해외여행을 갈 거예요. | This time I'm going abroad. | Diesmal mache ich eine Auslandsreise.
경치가 아름다워요. | The scenery is beautiful. | Die Landschaft ist wunderschön.
거기에 가서 관광을 할 거예요. | I'll go there and go sightseeing. | Ich fahre hin und schaue mir alles an.
휴가 계획을 다 세웠어요. | I've finished planning my vacation. | Ich habe meinen Urlaub fertig geplant.
와, 부러워요. | Wow, I envy you. | Oh, da bin ich neidisch.
항공권을 알아봤어요. | I looked into plane tickets. | Ich habe mich nach Flugtickets erkundigt.
어디에서 만날까요? | Where shall we meet? | Wo treffen wir uns?
도서관에서 만나기로 해요. | Let's meet at the library. | Lass uns in der Bibliothek treffen.
9시는 너무 빨라요. 10시에 만나기로 해요. | 9 is too early. Let's meet at 10. | 9 Uhr ist zu früh. Treffen wir uns um 10.
여름휴가 때 어디에 갈 거예요? | Where will you go for summer vacation? | Wohin fährst du im Sommerurlaub?
저는 한국에 가기로 했어요. | I decided to go to Korea. | Ich habe beschlossen, nach Korea zu fahren.
휴가를 어떻게 보내기로 했어요? | How did you decide to spend your vacation? | Wie willst du deinen Urlaub verbringen?
불고기 먹어 봤어요? | Have you tried bulgogi? | Hast du schon mal Bulgogi gegessen?
네, 한국에서 먹은 적이 있어요. | Yes, I've eaten it in Korea. | Ja, ich habe es in Korea gegessen.
저는 해외여행을 한 적이 없어요. | I've never traveled abroad. | Ich war noch nie im Ausland.
`,grammar:[{title:`-기로 하다 – beschließen, sich vornehmen, ausmachen`,explanation:`
**Stamm + 기로 하다** = eine **Entscheidung** oder **Verabredung** treffen: „beschließen, … zu tun“, „ausmachen, dass …“.
- 한국에 가**기로 했어요**. = Ich habe beschlossen, nach Korea zu fahren.
- 도서관에서 만나**기로 해요**. = Lass uns ausmachen, uns in der Bibliothek zu treffen.
- Meist in der Vergangenheit (die Entscheidung ist gefallen): **-기로 했어요**.
- Verneint: **-지 않기로 했어요** (beschlossen, nicht zu …).`,rules:`
alle Stämme gleich | -기로 하다 | 앉다 → 앉기로 하다 · 가다 → 가기로 하다 · 걷다 → 걷기로 하다
Entscheidung gefallen | -기로 했어요 | 만나기로 했어요 · 배우기로 했어요
Vorschlag | -기로 해요 | 만나기로 해요`,examples:`
도서관에서 만나기로 해요. | Let's meet at the library. | Lass uns in der Bibliothek treffen.
저는 한국에 가기로 했어요. | I decided to go to Korea. | Ich habe beschlossen, nach Korea zu fahren.
휴가를 어떻게 보내기로 했어요? | How did you decide to spend your vacation? | Wie willst du deinen Urlaub verbringen?`,drills:`
가: 어디에서 만날까요? 나: 도서관에서 만나___ 해요. | 기로 | 기를,는 것으로,려고 | Treffen wir uns in der Bibliothek.
9시는 너무 빨라요. 10시에 ___. (만나다) | 만나기로 해요 | 만나기로 돼요,만나기를 해요,만날기로 해요 | 9 ist zu früh. Treffen wir uns um 10.
여름휴가 때 한국에 ___. (가다) | 가기로 했어요 | 가기로 됐어요,갈기로 했어요,가기를 했어요 | Im Sommerurlaub fahre ich (beschlossen) nach Korea.
건강을 위해서 매일 ___. (걷다) | 걷기로 했어요 | 걸기로 했어요,걷기를 했어요,걸어기로 했어요 | Für meine Gesundheit gehe ich ab jetzt jeden Tag zu Fuß.`,mistakes:`
가기로 되요 | 가기로 했어요 | -기로 하다
걸기로 했어요 | 걷기로 했어요 | vor 기 bleibt ㄷ`},{title:`-은 적이 있다 / 없다 – schon einmal / noch nie`,explanation:`
**Erfahrung**: „Ich habe schon einmal …“ / „Ich habe noch nie …“.
- 먹**은 적이 있어요** = Ich habe es schon mal gegessen.
- 간 **적이 없어요** = Ich war noch nie dort.

Form: Vergangenheits-Form vor dem Nomen + **적이 있다/없다**:
- mit Batchim **-은 적**: 먹은 적
- ohne Batchim **-ㄴ 적**: 간 적, 한 적
- Stamm auf ㄹ: ㄹ fällt weg: 살다 → **산 적**
Sehr häufig mit **-아/어 보다** (2과): 가 **본 적이 있어요**? = Warst du schon mal dort?`,rules:`
mit Batchim | -은 적이 있다/없다 | 먹다 → 먹은 적이 있어요 · 읽다 → 읽은 적이 없어요
ohne Batchim | -ㄴ 적이 있다/없다 | 가다 → 간 적이 있어요 · 하다 → 한 적이 없어요
Stamm auf ㄹ | ㄹ weg + ㄴ 적 | 살다 → 산 적이 있어요 · 만들다 → 만든 적이 있어요
mit -아/어 보다 | -아/어 본 적 | 가 본 적이 있어요 · 먹어 본 적이 없어요`,examples:`
네, 한국에서 먹은 적이 있어요. | Yes, I've eaten it in Korea. | Ja, ich habe es in Korea gegessen.
저는 해외여행을 한 적이 없어요. | I've never traveled abroad. | Ich war noch nie im Ausland.
제주도에 가 본 적이 있어요? | Have you ever been to Jeju? | Warst du schon mal auf Jeju?`,drills:`
불고기를 먹___ 적이 있어요. | 은 | 는,을,어 | Ich habe schon mal Bulgogi gegessen.
저는 해외여행을 ___ 적이 없어요. (하다) | 한 | 하는,할,해 | Ich war noch nie im Ausland.
제주도에 가 ___ 적이 있어요? | 본 | 보는,봤,볼 | Warst du schon mal auf Jeju?
저는 한국에서 ___ 적이 있어요. (살다) | 산 | 살은,사는,살 | Ich habe schon mal in Korea gewohnt.`,mistakes:`
먹는 적이 있어요 | 먹은 적이 있어요 | Erfahrung = Vergangenheitsform 은/ㄴ
살은 적이 있어요 | 산 적이 있어요 | ㄹ fällt weg`}]}),m({id:`k2-07`,number:7,book:i,title:`찬 음식을 너무 많이 먹지 마세요`,titleDe:`Iss nicht zu viel kaltes Essen`,goal:`Beim Arzt: Symptome beschreiben, Ratschläge verstehen. Grammatik: -게 (so dass, damit), -지 말다 (nicht tun – Verbot).`,pages:`S. 97–108`,words:`
내과 | internal medicine | Innere Medizin (Hausarzt)
치과 | dentist | Zahnarzt
이를 뽑다 | to pull a tooth | einen Zahn ziehen
증상 | symptom | Symptom
기침 | cough | Husten
기침이 나다 | to cough | husten
배탈 | stomachache | Magenverstimmung
콧물 | runny nose | Schnupfen, Nasenlaufen
두통 | headache | Kopfschmerzen
재채기 | sneeze | Niesen
꽃가루 | pollen | Pollen
열이 나다 | to have a fever | Fieber haben
감기약 | cold medicine | Erkältungsmittel
소화제 | digestive medicine | Verdauungsmittel
수술 | surgery | Operation
병 | illness | Krankheit
소화가 되다 | to digest | verdauen
가볍다 | to be light | leicht sein
창문 | window | Fenster
닫다 | to close | schließen
차다 | to be cold (to touch) | kalt sein (Essen, Wasser)
금방 | right away | gleich, sofort
늦다 | to be late | spät sein, sich verspäten
`,phrases:`
배가 아파서 내과에 가요. | My stomach hurts, so I'm going to the doctor. | Ich habe Bauchschmerzen und gehe zum Arzt.
이를 뽑으러 치과에 가요. | I'm going to the dentist to have a tooth pulled. | Ich gehe zum Zahnarzt, um einen Zahn ziehen zu lassen.
감기에 걸려서 기침이 나요. | I have a cold, so I'm coughing. | Ich bin erkältet und huste.
매운 음식을 자주 먹어서 배탈이 났어요. | I often ate spicy food and got a stomachache. | Ich habe oft scharf gegessen und mir den Magen verdorben.
감기에 걸려서 콧물이 나와요. | I have a cold and a runny nose. | Ich bin erkältet, meine Nase läuft.
봄에 꽃가루가 날려서 재채기가 나요. | In spring pollen flies around, so I sneeze. | Im Frühling fliegen Pollen, deshalb muss ich niesen.
감기에 걸려서 몸에서 열이 나요. | I have a cold and a fever. | Ich bin erkältet und habe Fieber.
약국에서 감기약을 사요. | I buy cold medicine at the pharmacy. | In der Apotheke kaufe ich Erkältungsmittel.
소화가 잘 안돼서 소화제를 먹었어요. | I had indigestion, so I took digestive medicine. | Ich hatte Verdauungsprobleme und habe ein Mittel genommen.
병이 있네요. 빨리 수술하세요. | You have an illness. Have surgery soon. | Sie sind krank. Lassen Sie sich bald operieren.
어떻게 오셨어요? | What brings you here? | Was führt Sie zu uns?
식사 후에 가벼운 운동을 하면 소화가 잘돼요. | Light exercise after meals helps digestion. | Leichte Bewegung nach dem Essen hilft der Verdauung.
바람이 들어오지 않게 창문을 닫으세요. | Close the window so the wind doesn't come in. | Schließ das Fenster, damit kein Wind hereinkommt.
사진을 찍게 모두 이쪽으로 오세요. | Everyone come this way so we can take a photo. | Kommt alle hierher, damit wir ein Foto machen können.
알겠어요, 선생님. 금방 가요. | Okay, teacher. I'm coming right away. | Okay, ich komme gleich.
늦지 않게 택시를 타는 게 어때요? | How about taking a taxi so you're not late? | Wie wäre es mit einem Taxi, damit du nicht zu spät kommst?
여기에서 사진을 찍지 마세요. | Don't take pictures here. | Bitte hier nicht fotografieren.
안내문을 못 봤어요. 죄송합니다. | I didn't see the notice. I'm sorry. | Ich habe den Hinweis nicht gesehen, Entschuldigung.
찬 음식을 너무 많이 먹지 마세요. | Don't eat too much cold food. | Iss nicht zu viel kaltes Essen.
`,grammar:[{title:`-게 – so dass, damit; (Adjektiv →) Adverb`,explanation:`
**Stamm + 게** hat zwei wichtige Verwendungen:
1. **Zweck/Ergebnis**: „so dass …“, „damit …“: 바람이 들어오지 않**게** 창문을 닫으세요. (Schließ das Fenster, damit kein Wind reinkommt.)
2. **Adjektiv → Adverb** („wie?“): 크다 → 크**게** (laut, groß), 맛있다 → 맛있**게** (lecker), 예쁘다 → 예쁘**게** (hübsch): 맛있**게** 드세요! (Guten Appetit!)

Form: Stamm + **게**, gleich nach Batchim und Vokal.`,rules:`
alle Stämme gleich | -게 | 작다 → 작게 · 크다 → 크게 · 먹다 → 먹게 · 가다 → 가게
verneint (damit nicht) | -지 않게 | 늦지 않게 · 들어오지 않게
als Adverb | Adjektiv + 게 | 맛있게 · 재미있게 · 따뜻하게`,examples:`
바람이 들어오지 않게 창문을 닫으세요. | Close the window so the wind doesn't come in. | Schließ das Fenster, damit kein Wind hereinkommt.
늦지 않게 택시를 타세요. | Take a taxi so you're not late. | Nimm ein Taxi, damit du nicht zu spät kommst.
맛있게 드세요. | Enjoy your meal. | Guten Appetit.`,drills:`
사진을 찍___ 모두 이쪽으로 오세요. | 게 | 고,어서,으면 | Kommt alle hierher, damit wir ein Foto machen können.
늦___ 택시를 타세요. | 지 않게 | 지 말게,게 않아,지 않아서 | Nimm ein Taxi, damit du nicht zu spät kommst.
바람이 들어오지 ___ 창문을 닫으세요. | 않게 | 않고,말게,않아서 | Schließ das Fenster, damit kein Wind hereinkommt.
음식을 ___ 드세요. (맛있다) | 맛있게 | 맛있어,맛있는,맛있고 | Guten Appetit!
잘 안 들려요. 좀 ___ 말해 주세요. (크다) | 크게 | 커게,큰,크고 | Ich höre schlecht. Bitte sprich lauter.`,mistakes:`
맛있어 드세요 | 맛있게 드세요 | Adverb = Stamm + 게
늦지 말게 | 늦지 않게 | „damit nicht“ = -지 않게`},{title:`-지 말다 – nicht tun (Verbot, Bitte)`,explanation:`
**Verbot oder Bitte, etwas nicht zu tun**: „Tu das nicht!“
- 사진을 찍**지 마세요**. = Bitte nicht fotografieren.
- förmlich: **-지 마십시오**, unter Freunden: **-지 마**
- Vorschlag „lass uns nicht …“: **-지 맙시다** / **-지 말자**

Form: Stamm + **지 말다** → **지 마세요** (말 + 으세요 → 마세요, das ㄹ fällt weg).
Achtung: Für „nicht“ in normalen Aussagen bleibt **안 / -지 않다**. **-지 말다** nur bei Bitten/Befehlen/Vorschlägen.`,rules:`
höflich | -지 마세요 | 먹다 → 먹지 마세요 · 하다 → 하지 마세요
sehr förmlich | -지 마십시오 | 찍지 마십시오 · 들어가지 마십시오
lass uns nicht | -지 맙시다 / -지 말자 | 늦지 맙시다 · 가지 말자
unter Freunden | -지 마 | 울지 마 · 가지 마`,examples:`
여기에서 사진을 찍지 마세요. | Don't take pictures here. | Bitte hier nicht fotografieren.
찬 음식을 너무 많이 먹지 마세요. | Don't eat too much cold food. | Iss nicht zu viel kaltes Essen.
수업 시간에 늦지 맙시다. | Let's not be late for class. | Lasst uns nicht zu spät zum Unterricht kommen.`,drills:`
여기에서 사진을 찍___. | 지 마세요 | 지 않으세요,지 말세요,지 마요세요 | Bitte hier nicht fotografieren.
찬 음식을 너무 많이 먹___. | 지 마세요 | 지 않아요,지 말아세요,지 못해요 | Iss nicht zu viel kaltes Essen.
가: 지금 빨래를 할까요? 나: 밤이니까 지금은 하___. | 지 마세요 | 지 않으세요,지 말으세요,지 마어요 | Soll ich jetzt waschen? – Es ist Nacht, bitte jetzt nicht.
수업 시간에 늦___. | 지 맙시다 | 지 말읍시다,지 않읍시다,지 마세요요 | Lasst uns nicht zu spät kommen.`,mistakes:`
먹지 않으세요 (Bitte) | 먹지 마세요 | Verbot/Bitte → -지 말다
먹지 말으세요 | 먹지 마세요 | ㄹ fällt weg: 마세요`}]}),m({id:`k2-08`,number:8,book:i,title:`오늘 저녁에 뭐 할래요?`,titleDe:`Was willst du heute Abend machen?`,goal:`Kinokarten reservieren, Gefühle zu Filmen ausdrücken, nach Wünschen fragen. Grammatik: -을래요 (willst du? / ich will), 밖에 (nur – mit Verneinung).`,pages:`S. 109–120`,words:`
예매 | advance booking | Vorverkauf, Reservierung
시간표 | timetable | Zeitplan, Programm
자리 | seat | Platz, Sitz
휴일 | holiday | Feiertag, freier Tag
무료 | free (of charge) | kostenlos
팔리다 | to be sold | verkauft werden
시간이 나다 | to have time | Zeit haben
감정 | emotion | Gefühl
무섭다 | to be scary | gruselig, unheimlich sein
지루하다 | to be boring | langweilig sein
노트북 | laptop | Laptop
얼른 | quickly | schnell
매표소 | ticket office | Kartenschalter
남다 | to remain, be left | übrig bleiben
정하다 | to decide | festlegen, entscheiden
입장권 | admission ticket | Eintrittskarte
돕다 | to help | helfen
`,phrases:`
제가 영화 표를 예매할게요. | I'll book the movie tickets. | Ich reserviere die Kinokarten.
자리가 없어요. | There are no seats. | Es gibt keine Plätze mehr.
평일이라서 표가 많아요. | It's a weekday, so there are plenty of tickets. | Es ist ein Wochentag, deshalb gibt es viele Karten.
휴일에 영화 볼까요? | Shall we watch a movie on the holiday? | Sollen wir am Feiertag ins Kino gehen?
한 명은 무료로 볼 수 있어요. | One person can watch for free. | Eine Person kann kostenlos rein.
표가 다 팔렸어요. | The tickets are sold out. | Die Karten sind ausverkauft.
이 영화는 정말 무서워요. | This movie is really scary. | Dieser Film ist richtig gruselig.
영화가 좀 지루했어요. | The movie was a bit boring. | Der Film war etwas langweilig.
그럼 지금 바로 예매할 수 있는 영화는 뭐예요? | Then which movie can we book right now? | Welchen Film können wir dann jetzt gleich buchen?
얼른 노트북을 가져올게요. | I'll quickly bring my laptop. | Ich hole schnell meinen Laptop.
휴대 전화로 영화 표를 예매했어요. | I booked movie tickets on my phone. | Ich habe die Kinokarten mit dem Handy gebucht.
오늘 영화 볼래? | Wanna watch a movie today? | Wollen wir heute einen Film schauen?
좋아. 무서운 영화 볼래. | Sure. I want to watch a scary movie. | Gern. Ich will einen Gruselfilm sehen.
내일 같이 영화를 볼래요? | Do you want to watch a movie together tomorrow? | Willst du morgen mit ins Kino?
휴대폰으로 예매할래요? | Do you want to book on your phone? | Willst du mit dem Handy buchen?
아니요. 매표소에 가서 예매해요. | No. Let's go to the ticket office to book. | Nein, wir buchen am Schalter.
시간이 조금밖에 안 남았어요. 빨리 가요. | There's only a little time left. Let's hurry. | Es ist nur noch wenig Zeit. Beeil dich.
두 자리밖에 안 남았어요. 어떻게 할래요? | Only two seats are left. What do you want to do? | Es sind nur noch zwei Plätze frei. Was willst du machen?
가방 안에 책밖에 없어요. | There's nothing but books in the bag. | In der Tasche sind nur Bücher.
`,grammar:[{title:`-을래요 / -ㄹ래요 – willst du …? / ich will …`,explanation:`
**-을래요** fragt nach dem **Willen** des anderen oder sagt, was **man selbst will** – locker und freundlich, typisch für Verabredungen:
- 같이 영화 볼**래요**? = Willst du mit ins Kino?
- 저는 비빔밥 먹**을래요**. = Ich nehme Bibimbap.

Nur für **ich** (Aussage) und **du** (Frage). Unter Freunden: **-을래?** / **-을래**.
Form: mit Batchim **-을래요**, ohne **-ㄹ래요**, Stamm auf ㄹ **-래요** (만들래요). Unregelmäßig: 돕다 → **도울래요**, 걷다 → **걸을래요**.`,rules:`
mit Batchim | -을래요 | 먹다 → 먹을래요 · 읽다 → 읽을래요
ohne Batchim | -ㄹ래요 | 가다 → 갈래요 · 보다 → 볼래요 · 하다 → 할래요
Stamm auf ㄹ | -래요 | 만들다 → 만들래요 · 놀다 → 놀래요
unregelmäßig | ㅂ → 울, ㄷ → ㄹ | 돕다 → 도울래요 · 걷다 → 걸을래요`,examples:`
오늘 저녁에 뭐 할래요? | What do you want to do this evening? | Was willst du heute Abend machen?
좋아. 무서운 영화 볼래. | Sure. I want to watch a scary movie. | Gern, ich will einen Gruselfilm sehen.
두 자리밖에 안 남았어요. 어떻게 할래요? | Only two seats left. What do you want to do? | Nur zwei Plätze frei. Was willst du machen?`,drills:`
내일 같이 영화를 ___? (보다) | 볼래요 | 보을래요,볼레요,봐래요 | Willst du morgen mit ins Kino?
저는 비빔밥을 ___. (먹다) | 먹을래요 | 먹ㄹ래요,먹을레요,먹래요 | Ich nehme Bibimbap.
휴대폰으로 예매 ___? (하다) | 할래요 | 하을래요,할레요,해래요 | Willst du mit dem Handy buchen?
주말에 같이 케이크를 ___? (만들다) | 만들래요 | 만들을래요,만드래요,만들ㄹ래요 | Wollen wir am Wochenende zusammen einen Kuchen backen?
제가 ___? (돕다) | 도울래요 | 돕을래요,도와래요,돕래요 | Soll ich helfen?`,mistakes:`
볼레요 | 볼래요 | geschrieben mit ㅐ
(über andere) 친구가 갈래요 | 친구가 가고 싶어 해요 | -을래요 nur für ich / du`},{title:`N밖에 + Verneinung – nur, nichts als`,explanation:`
**밖에** heißt „außer“ und steht **immer mit einer Verneinung** (안, 못, 없다, 모르다). Zusammen bedeutet es **„nur“** – mit dem Gefühl „leider nur, zu wenig“:
- 두 자리**밖에 안** 남았어요. = Es sind nur noch zwei Plätze frei.
- 가방에 책**밖에 없어요**. = In der Tasche sind nur Bücher.

Vergleich mit **만** (Band 1): 만 geht mit positiven Sätzen (책**만** 있어요), **밖에** braucht die Verneinung (책**밖에** 없어요) und betont „wenig“.`,rules:`
nach Batchim und Vokal gleich | N밖에 + 안/못/없다 | 주말밖에 · 하나밖에 · 조금밖에
mit Zahlen/Mengen | 하나밖에 없어요 · 조금밖에 안 남았어요 | 1,000원밖에 없어요`,examples:`
시간이 조금밖에 안 남았어요. | There's only a little time left. | Es ist nur noch wenig Zeit.
두 자리밖에 안 남았어요. | Only two seats are left. | Nur zwei Plätze sind noch frei.
가방 안에 책밖에 없어요. | There's nothing but books in the bag. | In der Tasche sind nur Bücher.`,drills:`
시간이 조금___ 안 남았어요. | 밖에 | 만,도,부터 | Es ist nur noch wenig Zeit.
두 자리밖에 안 ___. (남다) | 남았어요 | 남아요밖에,안남았어요,남지 않았어요요 | Nur zwei Plätze sind noch frei.
가방 안에 책밖에 ___. | 없어요 | 있어요,있지요,많아요 | In der Tasche sind nur Bücher.
저는 주말___ 시간이 없어요. | 밖에 | 만,에만은,도 | Ich habe nur am Wochenende Zeit.`,mistakes:`
책밖에 있어요 | 책밖에 없어요 / 책만 있어요 | 밖에 braucht eine Verneinung
하나만 안 있어요 | 하나밖에 없어요 | „nur eins“ = 하나밖에 없다`}]}),m({id:`k2-09`,number:9,book:i,title:`주말마다 산에 가요`,titleDe:`Jedes Wochenende gehe ich in die Berge`,goal:`Über Freizeit und Gewohnheiten sprechen, Häufigkeit angeben, Interesse äußern. Grammatik: -는데요 ② (Ausruf, Reaktion), 마다 (jede/r).`,pages:`S. 121–132`,words:`
소풍 | picnic | Picknick, Ausflug
귀찮다 | to be bothersome | lästig sein, keine Lust haben
경기 | game, match | Spiel, Wettkampf
부지런하다 | to be diligent | fleißig sein
빈도 | frequency | Häufigkeit
가끔 | sometimes | manchmal
거의 | almost | fast
늘 | always | immer
매주 | every week | jede Woche
관심 | interest | Interesse
관심이 있다 | to be interested | Interesse haben
등산 | hiking | Bergwandern
동물 | animal | Tier
`,phrases:`
주말에 산에 갈 거예요. | I'll go to the mountains on the weekend. | Am Wochenende gehe ich in die Berge.
주말에 공원으로 소풍 갈래요? | Do you want to go on a picnic in the park this weekend? | Willst du am Wochenende im Park picknicken?
너무 추워서 나가기 귀찮아요. | It's too cold, I don't feel like going out. | Es ist zu kalt, ich habe keine Lust rauszugehen.
주말에 같이 운동 경기 보러 갈래요? | Do you want to go see a game this weekend? | Willst du am Wochenende mit zu einem Spiel?
정말 부지런하네요. | You're really diligent. | Du bist aber fleißig.
가끔 한국 음식을 먹어요. | I sometimes eat Korean food. | Manchmal esse ich koreanisch.
주말에는 거의 친구와 약속이 있어요. | On weekends I almost always have plans with friends. | Am Wochenende bin ich fast immer mit Freunden verabredet.
늘 한국어 공부를 해요. | I always study Korean. | Ich lerne immer Koreanisch.
매주 주말에 친구를 만나요. | I meet friends every weekend. | Jedes Wochenende treffe ich Freunde.
친구랑 같이 영화를 봐요. | I watch movies with friends. | Ich schaue mit Freunden Filme.
저는 한국어를 잘해요. 하지만 영어는 잘 못해요. | I'm good at Korean, but not at English. | Koreanisch kann ich gut, Englisch aber nicht.
저는 한국 음식에 관심이 있어요. | I'm interested in Korean food. | Ich interessiere mich für koreanisches Essen.
저는 여행하는 것에 관심이 없어요. | I'm not interested in traveling. | Reisen interessiert mich nicht.
저기에서 후안 씨가 운동을 해요. | Juan is exercising over there. | Dort drüben macht Juan Sport.
후안 씨가 운동을 잘하는데요. | Juan is really good at sports! | Juan ist aber gut im Sport!
오늘 날씨가 정말 좋은데요. | The weather is really nice today! | Heute ist das Wetter aber schön!
이분이 제 어머니세요. | This is my mother. | Das ist meine Mutter.
와, 정말 예쁘신데요. | Wow, she's really beautiful. | Oh, sie ist aber schön.
주말마다 산에 가요. | I go to the mountains every weekend. | Jedes Wochenende gehe ich in die Berge.
날마다 한국어를 공부해요. | I study Korean every day. | Ich lerne jeden Tag Koreanisch.
`,grammar:[{title:`-는데요 ② – Ausruf, Reaktion (… aber!)`,explanation:`
Am **Satzende** drückt **-는데요** eine **Reaktion oder Überraschung** aus und lädt den anderen ein, darauf einzugehen: „… aber!“, „… doch!“
- 후안 씨가 운동을 잘하**는데요**. = Juan ist aber gut im Sport!
- 오늘 날씨가 정말 좋**은데요**. = Heute ist das Wetter aber schön!

Es klingt weicher und offener als -네요 (1과). Oft auch als **höfliche Einleitung** oder **Einwand**: 저는 내일 바쁜**데요**. (Ich habe morgen eigentlich keine Zeit …)
Form wie -는데 ① (4과): Verb **-는데요**, Adjektiv **-은데요/-ㄴ데요**, Nomen **인데요**.`,rules:`
Verb / 있다 / 없다 | -는데요 | 먹다 → 먹는데요 · 잘하다 → 잘하는데요 · 재미있다 → 재미있는데요
Adjektiv mit Batchim | -은데요 | 좋다 → 좋은데요 · 작다 → 작은데요
Adjektiv ohne Batchim / ㄹ | -ㄴ데요 | 크다 → 큰데요 · 멀다 → 먼데요
Nomen | 인데요 | 학생인데요 · 제 동생인데요`,examples:`
후안 씨가 운동을 잘하는데요. | Juan is really good at sports! | Juan ist aber gut im Sport!
오늘 날씨가 정말 좋은데요. | The weather is really nice today! | Heute ist das Wetter aber schön!
와, 정말 예쁘신데요. | Wow, she's really beautiful. | Oh, sie ist aber schön.`,drills:`
오늘 날씨가 정말 ___. (좋다) | 좋은데요 | 좋는데요,좋네데요,좋아데요 | Heute ist das Wetter aber schön!
후안 씨가 운동을 ___. (잘하다) | 잘하는데요 | 잘한데요,잘하은데요,잘해는데요 | Juan ist aber gut im Sport!
가: 이 영화 볼래요? 나: 저는 무서운 영화를 못 ___. (보다) | 보는데요 | 본데요,보은데요,봐는데요 | Willst du den Film sehen? – Gruselfilme kann ich eigentlich nicht sehen.
학교가 정말 ___. (멀다) | 먼데요 | 멀은데요,멀는데요,머는데요 | Die Schule ist aber weit!`,mistakes:`
좋는데요 | 좋은데요 | Adjektiv → 은데요
재미있은데요 | 재미있는데요 | 있다/없다 → 는데요`},{title:`N마다 – jede/r, alle`,explanation:`
**마다** an einem Nomen = „**jede/r** …“, „**alle** …“ – besonders für Zeit: 주말**마다** (jedes Wochenende), 날**마다** (jeden Tag), 아침**마다** (jeden Morgen).
- Auch für Dinge/Personen: 사람**마다** 달라요 (Jeder Mensch ist anders), 나라**마다** (in jedem Land).
- Achtung: „jeden Tag“ = **매일** oder **날마다** (nicht 일마다).`,rules:`
nach Batchim und Vokal gleich | N마다 | 주말마다 · 아침마다 · 사람마다 · 집마다
mit 매- (gleiche Bedeutung) | 매일 = 날마다 · 매주 = 주마다 | 매일 공부해요 · 날마다 공부해요`,examples:`
주말마다 산에 가요. | I go to the mountains every weekend. | Jedes Wochenende gehe ich in die Berge.
날마다 한국어를 공부해요. | I study Korean every day. | Ich lerne jeden Tag Koreanisch.
사람마다 취미가 달라요. | Everyone has different hobbies. | Jeder hat andere Hobbys.`,drills:`
주말___ 산에 가요. | 마다 | 만,도,부터 | Jedes Wochenende gehe ich in die Berge.
아침___ 커피를 마셔요. | 마다 | 에마다,만에,까지 | Jeden Morgen trinke ich Kaffee.
사람___ 취미가 달라요. | 마다 | 이마다,들,에게 | Jeder Mensch hat andere Hobbys.
저는 ___ 한국어를 공부해요. | 날마다 | 일마다,매날,날마다에 | Ich lerne jeden Tag Koreanisch.`,mistakes:`
일마다 | 날마다 / 매일 | „jeden Tag“ = 날마다 oder 매일
주말에마다 | 주말마다 | 마다 direkt ans Nomen`}]}),m({id:`k2-10`,number:10,book:i,title:`밤 10시 이후로는 조용히 할 것`,titleDe:`Nach 22 Uhr Ruhe halten`,goal:`Studium, Regeln im Wohnheim und an der Uni verstehen. Grammatik: -을 것 (Anweisung, Regel), -을 수밖에 없다 (nicht anders können).`,pages:`S. 133–144`,words:`
대학원 | graduate school | Masterstudium, Graduiertenschule
교환 학생 | exchange student | Austauschstudent
전공 | major | Studienfach
학년 | school year, grade | Studienjahr, Klasse
출석하다 | to attend | anwesend sein
결석하다 | to be absent | fehlen
지각 | being late | Zuspätkommen
지각하다 | to be late | zu spät kommen
성적 | grades | Noten
규칙 | rule | Regel
지키다 | to keep, follow | einhalten
안내문 | notice, guide | Hinweisblatt, Info
게시판 | bulletin board | Schwarzes Brett
모임 | gathering | Treffen
취직하다 | to get a job | eine Stelle finden
장학금 | scholarship | Stipendium
조용히 | quietly | leise
이후 | after | nach, ab
`,phrases:`
대학원에 갈 거예요. | I'll go to graduate school. | Ich mache einen Master.
올해 교환 학생으로 한국에 가요. | This year I'm going to Korea as an exchange student. | Dieses Jahr gehe ich als Austauschstudent nach Korea.
전공이 뭐예요? | What's your major? | Was studierst du?
벌써 1학년이 끝나고 2학년이 돼요. | First year is already over, I'm becoming a second-year. | Das erste Jahr ist schon vorbei, ich komme ins zweite.
학생들이 날마다 수업에 출석해요. | The students attend class every day. | Die Studenten kommen jeden Tag zum Unterricht.
오늘 아파서 수업에 못 가고 결석했어요. | I was sick today, so I missed class. | Ich war heute krank und habe gefehlt.
버스가 늦게 와서 수업에 지각했어요. | The bus came late, so I was late for class. | Der Bus kam spät, deshalb kam ich zu spät.
열심히 공부해서 좋은 성적을 받았어요. | I studied hard and got good grades. | Ich habe fleißig gelernt und gute Noten bekommen.
기숙사에서는 규칙을 지켜요. | In the dormitory we follow the rules. | Im Wohnheim halten wir uns an die Regeln.
학교에 처음 와서 학교생활 안내문을 받았어요. | I came to school for the first time and got a guide to school life. | Am ersten Tag habe ich eine Info zum Unileben bekommen.
궁금한 것이 있어서 학교 게시판을 봤어요. | I had a question, so I looked at the school bulletin board. | Ich hatte eine Frage und habe ans Schwarze Brett geschaut.
다음 주에 기숙사 식당에서 친구들과 모임이 있어요. | Next week I have a gathering with friends at the dorm cafeteria. | Nächste Woche habe ich ein Treffen mit Freunden in der Wohnheimkantine.
한국 회사에 취직하려고 한국어로 전공을 정했어요. | I chose Korean as my major to get a job at a Korean company. | Ich habe Koreanisch als Fach gewählt, um bei einer koreanischen Firma zu arbeiten.
성적이 좋아서 장학금을 받았어요. | My grades were good, so I got a scholarship. | Meine Noten waren gut, deshalb habe ich ein Stipendium bekommen.
40쪽까지 읽을 것. | Read up to page 40. | Bis Seite 40 lesen.
밤 10시 이후로는 조용히 할 것. | Be quiet after 10 p.m. | Nach 22 Uhr Ruhe halten.
부산에 가야 하는데 기차를 탈까요, 비행기를 탈까요? | I have to go to Busan – train or plane? | Ich muss nach Busan – Zug oder Flugzeug?
기차표가 없어서 비행기를 탈 수밖에 없어요. | There are no train tickets, so I have no choice but to fly. | Es gibt keine Zugtickets, also muss ich fliegen.
`,grammar:[{title:`-을 것 / -ㄹ 것 – Anweisung, Regel (schriftlich)`,explanation:`
**-을 것** steht am Satzende in **schriftlichen Anweisungen**: Regeln, Hausaufgaben, Hinweisschilder, Notizen. Wie im Deutschen der Infinitiv: „Ruhe halten.“ „Bis Seite 40 lesen.“
- 조용히 **할 것**. = Ruhe halten.
- 40쪽까지 읽**을 것**. = Bis Seite 40 lesen.
- Verbot: **-지 말 것** (담배를 피우지 말 것 = Nicht rauchen).
Form: mit Batchim **-을 것**, ohne **-ㄹ 것**, Stamm auf ㄹ **것** (만들 것).`,rules:`
mit Batchim | -을 것 | 먹다 → 먹을 것 · 읽다 → 읽을 것
ohne Batchim | -ㄹ 것 | 하다 → 할 것 · 가다 → 갈 것
Stamm auf ㄹ | 것 | 만들다 → 만들 것
Verbot | -지 말 것 | 늦지 말 것 · 들어가지 말 것`,examples:`
밤 10시 이후로는 조용히 할 것. | Be quiet after 10 p.m. | Nach 22 Uhr Ruhe halten.
40쪽까지 읽을 것. | Read up to page 40. | Bis Seite 40 lesen.
수업에 늦지 말 것. | Don't be late for class. | Nicht zu spät zum Unterricht kommen.`,drills:`
밤 10시 이후로는 조용히 ___. (하다) | 할 것 | 하을 것,하는 것,할 거 | Nach 22 Uhr Ruhe halten.
숙제: 40쪽까지 ___. (읽다) | 읽을 것 | 읽ㄹ 것,읽는 것,일글 것 | Hausaufgabe: bis Seite 40 lesen.
기숙사에서 음식을 ___. (만들다) | 만들지 말 것 | 만들 말 것,만들지 마 것,안 만들 것 | Im Wohnheim nicht kochen.
수업에 늦지 ___. | 말 것 | 않을 것,마 것,말을 것 | Nicht zu spät zum Unterricht kommen.`,mistakes:`
조용히 하는 것. (Regel) | 조용히 할 것. | Anweisung → -을 것
늦지 않을 것 | 늦지 말 것 | Verbot → -지 말 것`},{title:`-을 수밖에 없다 – nicht anders können, müssen`,explanation:`
**-을 수밖에 없다** = „es bleibt nichts anderes übrig, als …“, „muss (zwangsläufig)“: Es gibt **keine andere Möglichkeit** oder das Ergebnis ist **selbstverständlich**.
- 기차표가 없어서 비행기를 탈 **수밖에 없어요**. = Es gibt keine Zugtickets, ich muss fliegen.
- 매일 연습하니까 잘할 **수밖에 없어요**. = Er übt jeden Tag, da muss er ja gut sein.

Aufbau: **-을 수** (Möglichkeit) + **밖에** (außer) + **없다** (nicht) = keine Möglichkeit außer dieser.
Form wie -을 수 있다: 먹**을** 수밖에, 할 수밖에, 놀 수밖에.`,rules:`
mit Batchim | -을 수밖에 없다 | 먹다 → 먹을 수밖에 없어요
ohne Batchim | -ㄹ 수밖에 없다 | 하다 → 할 수밖에 없어요 · 타다 → 탈 수밖에 없어요
Stamm auf ㄹ | 수밖에 없다 | 놀다 → 놀 수밖에 없어요`,examples:`
기차표가 없어서 비행기를 탈 수밖에 없어요. | There are no train tickets, so I have to fly. | Es gibt keine Zugtickets, also muss ich fliegen.
돈이 없어서 집에서 먹을 수밖에 없어요. | I have no money, so I have to eat at home. | Ich habe kein Geld, also muss ich zu Hause essen.
매일 연습하니까 잘할 수밖에 없어요. | He practices every day, so of course he's good. | Er übt jeden Tag, natürlich ist er gut.`,drills:`
기차표가 없어서 비행기를 ___. (타다) | 탈 수밖에 없어요 | 탈 수밖에 있어요,타을 수밖에 없어요,탈 수만 없어요 | Es gibt keine Zugtickets, ich muss fliegen.
돈이 없어서 집에서 ___. (먹다) | 먹을 수밖에 없어요 | 먹을 수 없어요밖에,먹ㄹ 수밖에 없어요,먹을 수밖에 있어요 | Ich habe kein Geld und muss zu Hause essen.
매일 연습하니까 잘할 수밖에 ___. | 없어요 | 있어요,안 해요,몰라요 | Er übt jeden Tag, natürlich ist er gut.
버스가 안 와서 걸어갈 ___ 없었어요. | 수밖에 | 수만,수도,밖에 수 | Der Bus kam nicht, ich musste zu Fuß gehen.`,mistakes:`
탈 수밖에 있어요 | 탈 수밖에 없어요 | 밖에 braucht die Verneinung 없다
탈 수 밖에 없어요 (Schreibweise) | 탈 수밖에 없어요 | 수밖에 zusammen`}]}),m({id:`k2-11`,number:11,book:i,title:`약속 장소에 가다가 돌아왔어요`,titleDe:`Auf dem Weg zum Treffpunkt bin ich umgekehrt`,goal:`Verlorene Dinge melden, Abläufe erzählen. Grammatik: -다가 (und dann mittendrin), 에서부터 (von … an).`,pages:`S. 147–158`,words:`
지갑 | wallet | Geldbörse
휴대폰 | cell phone | Handy
열쇠 | key | Schlüssel
분실물 | lost item | Fundsache
분실물 센터 | lost and found | Fundbüro
잊어버리다 | to forget | vergessen
걸어오다 | to walk (here) | hergelaufen kommen
가져오다 | to bring | mitbringen
멈추다 | to stop | anhalten
돌아오다 | to come back | zurückkommen
적다 | to write down | aufschreiben
물어보다 | to ask | fragen
돈을 내다 | to pay | bezahlen
두다 | to put, leave | hinlegen, liegen lassen
울다 | to cry | weinen
넘어지다 | to fall down | hinfallen
옆집 | next door | Nachbarhaus
아기 | baby | Baby
계속 | continuously | ständig, weiter
낮 | daytime | Tag (hell)
`,phrases:`
지갑에 돈이 있어요. | There's money in the wallet. | In der Geldbörse ist Geld.
휴대폰이 안 보여요. | I can't see my phone. | Ich finde mein Handy nicht.
비가 와서 우산을 썼어요. | It rained, so I used an umbrella. | Es hat geregnet, deshalb habe ich einen Schirm benutzt.
지갑을 잃어버렸어요. | I lost my wallet. | Ich habe meine Geldbörse verloren.
여기까지 걸어왔어요. | I walked all the way here. | Ich bin bis hierher gelaufen.
지갑을 가져왔어요. | I brought my wallet. | Ich habe meine Geldbörse mitgebracht.
버스 정류장에서 제 우산을 찾았어요. | I found my umbrella at the bus stop. | An der Bushaltestelle habe ich meinen Schirm gefunden.
이름을 적으세요. | Write down your name. | Schreiben Sie Ihren Namen auf.
저기요, 뭐 좀 물어볼게요. | Excuse me, can I ask something? | Entschuldigung, darf ich etwas fragen?
택시에서 돈을 냈어요. | I paid in the taxi. | Ich habe im Taxi bezahlt.
노트북을 책상에 두고 왔어요. | I left my laptop on the desk. | Ich habe den Laptop auf dem Tisch liegen lassen.
숙제를 다 했어요? | Did you finish your homework? | Hast du die Hausaufgaben fertig?
아니요, 어젯밤에 숙제를 하다가 잤어요. | No, I fell asleep while doing it last night. | Nein, ich bin gestern beim Hausaufgabenmachen eingeschlafen.
잠을 자다가 너무 더워서 일찍 일어났어요. | I was sleeping, but it was so hot I got up early. | Ich habe geschlafen, aber es war so heiß, dass ich früh aufgewacht bin.
아이가 놀다가 넘어져서 울어요. | The child fell while playing and is crying. | Das Kind ist beim Spielen hingefallen und weint.
옆집 아기가 밤에 계속 울었어요. | The baby next door kept crying at night. | Das Baby nebenan hat nachts ständig geweint.
낮에는 조용하다가 밤에 항상 울어요. | It's quiet during the day, but always cries at night. | Tagsüber ist es ruhig, aber nachts weint es immer.
약속 장소에 가다가 돌아왔어요. | I turned back on my way to the meeting place. | Auf dem Weg zum Treffpunkt bin ich umgekehrt.
서울에서부터 부산까지 기차를 탔어요. | I took the train from Seoul to Busan. | Ich bin von Seoul bis Busan mit dem Zug gefahren.
`,grammar:[{title:`-다가 – und dann (mittendrin wechseln)`,explanation:`
**Stamm + 다가** = eine Handlung oder ein Zustand wird **unterbrochen** und es passiert etwas anderes: „während …, (plötzlich)“, „… und dann“.
- 숙제를 하**다가** 잤어요. = Ich habe Hausaufgaben gemacht und bin (dabei) eingeschlafen.
- 가**다가** 돌아왔어요. = Ich war unterwegs und bin umgekehrt.
- Auch für Zustände: 낮에는 조용하**다가** 밤에 울어요. (Tagsüber ruhig, nachts weint es.)

Das Subjekt ist in beiden Teilen **gleich**. Form: Stamm + **다가**, gleich nach Batchim und Vokal.`,rules:`
alle Stämme gleich | -다가 | 먹다 → 먹다가 · 가다 → 가다가 · 자다 → 자다가
Adjektiv (Zustand wechselt) | -다가 | 조용하다 → 조용하다가 · 맑다 → 맑다가`,examples:`
어젯밤에 숙제를 하다가 잤어요. | I fell asleep doing homework last night. | Gestern Abend bin ich über den Hausaufgaben eingeschlafen.
아이가 놀다가 넘어져서 울어요. | The child fell while playing and is crying. | Das Kind ist beim Spielen hingefallen und weint.
약속 장소에 가다가 돌아왔어요. | I turned back on my way. | Auf dem Weg dorthin bin ich umgekehrt.`,drills:`
어젯밤에 숙제를 하___ 잤어요. | 다가 | 고,어서,면 | Gestern Abend bin ich über den Hausaufgaben eingeschlafen.
잠을 ___ 너무 더워서 일어났어요. (자다) | 자다가 | 자고,자서,잤다가 | Ich habe geschlafen, aber es war zu heiß und ich bin aufgewacht.
아이가 ___ 넘어져서 울어요. (놀다) | 놀다가 | 노다가,놀고서,놀아서 | Das Kind ist beim Spielen hingefallen.
낮에는 ___ 밤에 항상 울어요. (조용하다) | 조용하다가 | 조용해다가,조용하고,조용해서 | Tagsüber ist es ruhig, aber nachts weint es immer.`,mistakes:`
숙제를 하고 잤어요 (= erst fertig, dann schlafen) | 숙제를 하다가 잤어요 | unterbrochen → -다가
제가 가다가 친구가 왔어요 | 가다가 친구를 만났어요 | Subjekt bleibt gleich`},{title:`N에서부터 – von … an, ab (Ausgangspunkt)`,explanation:`
**에서부터** betont den **Ausgangspunkt** – stärker als 에서 oder 부터 allein. Oft mit **까지**:
- 서울**에서부터** 부산까지 = (ganz) von Seoul bis Busan
- 처음**부터** 끝까지 = von Anfang bis Ende
Bei Orten passt **에서(부터)**, bei Zeit **부터** (Band 1).`,rules:`
Ort | 에서부터 | 집에서부터 · 서울에서부터 · 여기에서부터
Zeit / Reihenfolge | 부터 | 아침부터 · 처음부터 · 1과부터`,examples:`
서울에서부터 부산까지 기차를 탔어요. | I took the train from Seoul to Busan. | Ich bin von Seoul bis Busan mit dem Zug gefahren.
집에서부터 여기까지 걸어왔어요. | I walked all the way from home. | Ich bin von zu Hause bis hierher gelaufen.
처음부터 끝까지 다 읽었어요. | I read it from beginning to end. | Ich habe alles von Anfang bis Ende gelesen.`,drills:`
서울___ 부산까지 기차를 탔어요. | 에서부터 | 에서까지,부터에서,에부터 | Ich bin von Seoul bis Busan mit dem Zug gefahren.
집에서부터 여기___ 걸어왔어요. | 까지 | 부터,에서,에 | Ich bin von zu Hause bis hierher gelaufen.
처음___ 끝까지 다 읽었어요. | 부터 | 에서,에서부터는,까지 | Ich habe alles von Anfang bis Ende gelesen.`,mistakes:`
아침에서부터 | 아침부터 | Zeit → 부터`}]}),m({id:`k2-12`,number:12,book:i,title:`사비나 씨는 어떤 사람을 좋아해요?`,titleDe:`Was für Menschen mag Sabina?`,goal:`Charakter und Beziehungen beschreiben, über Vergangenes genauer sprechen, Hilfe anbieten. Grammatik: -은 (Vergangenheit vor Nomen), -아/어 주다 (für jemanden tun).`,pages:`S. 159–170`,words:`
대인 관계 | interpersonal relationships | Beziehungen zu anderen
성격 | personality | Charakter
이상형 | ideal type | Traumtyp
거짓말 | lie | Lüge
거짓말을 하다 | to lie | lügen
믿다 | to believe, trust | glauben, vertrauen
화나다 | to get angry | wütend werden
착하다 | to be kind, good-natured | gutherzig sein
똑똑하다 | to be smart | klug sein
게으르다 | to be lazy | faul sein
약속을 지키다 | to keep a promise | ein Versprechen halten
꼭 | surely, definitely | unbedingt, auf jeden Fall
작년 | last year | letztes Jahr
복습하다 | to review | wiederholen
내용 | content | Inhalt
사귀다 | to make friends, to date | sich anfreunden, zusammen sein
`,phrases:`
여러분의 이상형은 어떤 사람이에요? | What's your ideal type? | Was ist dein Traumtyp?
제 친구는 성격이 좋아요. | My friend has a nice personality. | Mein Freund hat einen guten Charakter.
친구에게 거짓말을 하면 안 돼요. | You mustn't lie to friends. | Freunde darf man nicht anlügen.
제 친구는 다른 사람들을 잘 돕는 사람이에요. | My friend is someone who helps others a lot. | Mein Freund hilft anderen gern.
그 사람은 거짓말을 자주 해서 이제 믿을 수 없어요. | He lies often, so I can't trust him anymore. | Er lügt oft, ich kann ihm nicht mehr glauben.
친구가 거짓말을 해서 화났어요. | My friend lied, so I got angry. | Mein Freund hat gelogen, deshalb bin ich wütend.
저는 착한 사람을 좋아해요. | I like nice people. | Ich mag gutherzige Menschen.
동생은 매일 6시에 일어나는 부지런한 사람이에요. | My sibling is a diligent person who gets up at 6 every day. | Mein Geschwister steht jeden Tag um 6 auf – sehr fleißig.
제 친구는 똑똑해서 공부를 아주 잘해요. | My friend is smart and studies very well. | Mein Freund ist klug und lernt sehr gut.
동생은 게을러서 숙제를 늦게 시작해요. | My sibling is lazy and starts homework late. | Mein Geschwister ist faul und fängt spät mit den Hausaufgaben an.
저는 친구와 한 약속을 꼭 지켜요. | I always keep promises I make to friends. | Versprechen an Freunde halte ich immer.
지난주에 본 영화 재미있었어요? | Was the movie you saw last week fun? | War der Film, den du letzte Woche gesehen hast, gut?
네, 아주 재미있었어요. | Yes, it was a lot of fun. | Ja, sehr gut.
어제 산 옷이 작아서 바꾸러 가요. | The clothes I bought yesterday are small, so I'm going to exchange them. | Die Kleidung von gestern ist zu klein, ich tausche sie um.
작년에 제주도에서 찍은 사진이에요. | It's a photo I took on Jeju last year. | Das Foto habe ich letztes Jahr auf Jeju gemacht.
오늘 수업에서 배운 내용을 복습할 거예요. | I'll review what I learned in class today. | Ich wiederhole, was ich heute im Unterricht gelernt habe.
사비나 씨는 어떤 사람을 좋아해요? | What kind of person does Sabina like? | Was für Menschen mag Sabina?
제가 사진을 찍어 줄게요. | I'll take a picture for you. | Ich mache ein Foto von dir.
친구가 한국어를 가르쳐 줬어요. | A friend taught me Korean. | Ein Freund hat mir Koreanisch beigebracht.
`,grammar:[{title:`Verb + -은/ㄴ vor Nomen – Vergangenheit (der/die/das ich … habe)`,explanation:`
Für **abgeschlossene Handlungen** vor einem Nomen nimmst du bei **Verben -은/ㄴ** (Gegenwart war -는, Band 2, 3과):
- 지난주에 **본** 영화 = der Film, den ich letzte Woche gesehen habe
- 어제 **산** 옷 = die Kleidung, die ich gestern gekauft habe
- 제주도에서 **찍은** 사진 = das Foto, das ich auf Jeju gemacht habe

Form: mit Batchim **-은** (먹은), ohne **-ㄴ** (간, 본), Stamm auf ㄹ: ㄹ fällt weg (살다 → **산**, 만들다 → **만든**).
Achtung: Bei **Adjektiven** bedeutet -은 **Gegenwart** (작은 가방)! Nur bei **Verben** ist es Vergangenheit.`,rules:`
Verb mit Batchim | -은 | 먹다 → 먹은 · 찍다 → 찍은 · 읽다 → 읽은
Verb ohne Batchim | -ㄴ | 가다 → 간 · 보다 → 본 · 사다 → 산 · 배우다 → 배운
Verb auf ㄹ | ㄹ weg + ㄴ | 살다 → 산 · 만들다 → 만든
Vergleich | -는 = jetzt · -은 = vorbei | 먹는 음식 (das ich esse) · 먹은 음식 (das ich gegessen habe)`,examples:`
지난주에 본 영화 재미있었어요? | Was the movie you saw last week fun? | War der Film von letzter Woche gut?
어제 산 옷이 작아서 바꾸러 가요. | I'm going to exchange the clothes I bought yesterday. | Ich tausche die Kleidung von gestern um.
오늘 수업에서 배운 내용을 복습할 거예요. | I'll review what I learned today. | Ich wiederhole, was ich heute gelernt habe.`,drills:`
어제 ___ 옷이 작아서 바꾸러 가요. (사다) | 산 | 사는,살,사은 | Die Kleidung, die ich gestern gekauft habe, ist zu klein.
작년에 제주도에서 ___ 사진이에요. (찍다) | 찍은 | 찍는,찍을,찍ㄴ | Das Foto habe ich letztes Jahr auf Jeju gemacht.
오늘 수업에서 ___ 내용을 복습할 거예요. (배우다) | 배운 | 배우는,배울,배우은 | Ich wiederhole, was ich heute gelernt habe.
지난주에 ___ 영화 재미있었어요? (보다) | 본 | 보는,볼,봤는 | War der Film von letzter Woche gut?
제가 ___ 케이크예요. 드세요. (만들다) | 만든 | 만들은,만드는,만들ㄴ | Den Kuchen habe ich gebacken. Nimm dir.`,mistakes:`
어제 사는 옷 | 어제 산 옷 | vergangen → 은/ㄴ
만들은 케이크 | 만든 케이크 | ㄹ fällt weg`},{title:`-아/어 주다 – für jemanden tun`,explanation:`
**-아/어 주다** = etwas **für jemanden (als Gefallen) tun**:
- 사진을 찍**어 줄게요**. = Ich mache ein Foto von dir (für dich).
- 한국어를 가르쳐 **줬어요**. = Er hat mir Koreanisch beigebracht.
- **Bitte**: -아/어 주세요 = „Bitte tun Sie … (für mich)“: 도와**주세요**, 잠깐 기다려 **주세요**.
- Höflich (für Ältere): **-아/어 드리다**: 할머니께 길을 가르쳐 **드렸어요**.`,rules:`
ㅏ / ㅗ | -아 주다 | 사다 → 사 주다 · 닫다 → 닫아 주다 · 보다 → 봐 주다
andere Vokale | -어 주다 | 찍다 → 찍어 주다 · 가르치다 → 가르쳐 주다 · 기다리다 → 기다려 주다
하다 | 해 주다 | 청소하다 → 청소해 주다
für Ältere | -아/어 드리다 | 도와 드리다 · 가르쳐 드리다`,examples:`
제가 사진을 찍어 줄게요. | I'll take a picture for you. | Ich mache ein Foto von dir.
친구가 한국어를 가르쳐 줬어요. | A friend taught me Korean. | Ein Freund hat mir Koreanisch beigebracht.
10분만 기다려 주세요. | Please wait just 10 minutes. | Bitte warten Sie nur 10 Minuten.`,drills:`
제가 사진을 ___ 줄게요. (찍다) | 찍어 | 찍아,찍고,찍어서 | Ich mache ein Foto von dir.
친구가 한국어를 ___ 줬어요. (가르치다) | 가르쳐 | 가르치어서,가르치고,가르쳐서 | Ein Freund hat mir Koreanisch beigebracht.
10분만 ___ 주세요. (기다리다) | 기다려 | 기다리,기다리고,기다려서 | Bitte warten Sie nur 10 Minuten.
너는 청소를 해 ___. | 줘 | 주어서,주고,줬다 | Und du putzt (für uns).
할머니께 길을 가르쳐 ___. | 드렸어요 | 줬어요요,드려요었,주셨어요 | Ich habe der Großmutter den Weg gezeigt.`,mistakes:`
찍아 주세요 | 찍어 주세요 | 찍- → 어
할머니께 도와 줬어요 | 할머니를 도와 드렸어요 | für Ältere → 드리다`}]}),m({id:`k2-13`,number:13,book:i,title:`집안일을 나눠서 하는 게 어때?`,titleDe:`Wie wäre es, die Hausarbeit aufzuteilen?`,goal:`Hausarbeit verteilen, gleichzeitige Handlungen beschreiben, mit Freunden locker sprechen. Grammatik: -는 동안에 (während), -으면서 (während gleichzeitig).`,pages:`S. 171–182`,words:`
집안일 | housework | Hausarbeit
빨래 | laundry | Wäsche
설거지 | washing dishes | Abwasch
정리하다 | to organize, tidy | aufräumen
창문을 열다 | to open the window | das Fenster öffnen
세탁기를 돌리다 | to run the washing machine | die Waschmaschine anstellen
나누다 | to divide, share | aufteilen
쓰레기 | trash | Müll
천천히 | slowly | langsam
동시에 | at the same time | gleichzeitig
노래를 부르다 | to sing | singen
청소기 | vacuum cleaner | Staubsauger
치우다 | to tidy up, clear away | wegräumen
`,phrases:`
오늘은 날씨가 좋아서 빨래를 할 거예요. | The weather is nice today, so I'll do laundry. | Heute ist schönes Wetter, ich wasche Wäsche.
저녁을 먹은 후에 설거지를 했어요. | I washed the dishes after dinner. | Nach dem Abendessen habe ich abgewaschen.
누나가 만드는 요리는 모두 맛있어요. | Everything my sister cooks is delicious. | Alles, was meine Schwester kocht, ist lecker.
빨래하려고 옷을 세탁기에 넣었어요. | I put the clothes in the washing machine to wash them. | Ich habe die Kleidung zum Waschen in die Maschine getan.
저는 청소하는 것을 좋아해요. | I like cleaning. | Ich putze gern.
지금 책상을 정리하고 있어요. | I'm tidying my desk now. | Ich räume gerade meinen Schreibtisch auf.
세탁기를 돌리고 청소를 할 거예요. | I'll run the washing machine and clean. | Ich stelle die Waschmaschine an und putze.
우리 가족은 요즘 바빠서 주말에만 집안일을 해요. | My family is busy lately, so we only do housework on weekends. | Wir sind zurzeit beschäftigt und machen nur am Wochenende Hausarbeit.
저는 동생과 집안일을 나눠서 해요. | I share the housework with my sibling. | Ich teile mir die Hausarbeit mit meinem Geschwister.
저녁에 쓰레기를 버리세요. | Take out the trash in the evening. | Bring abends den Müll raus.
누나, 집안일 하는 거 나도 같이 할게. | Sis, I'll help with the housework too. | Schwesterherz, ich mache die Hausarbeit mit.
고마워. 내가 음식을 만들 테니까 너는 청소를 해 줘. | Thanks. I'll cook, so you clean. | Danke. Ich koche, und du putzt.
10분만 기다려 주세요. 금방 준비할게요. | Please wait 10 minutes. I'll be ready soon. | Warte 10 Minuten, ich bin gleich fertig.
네, 천천히 하세요. | Sure, take your time. | Klar, lass dir Zeit.
기다리는 동안에 책을 보고 있을게요. | I'll read a book while I wait. | Während ich warte, lese ich ein Buch.
동생이 요리를 하는 동안에 오빠가 방을 청소합니다. | While my sibling cooks, my brother cleans the room. | Während mein Geschwister kocht, putzt mein Bruder das Zimmer.
아기가 잠을 자는 동안에 엄마가 조용히 청소를 할 거예요. | While the baby sleeps, mom will clean quietly. | Während das Baby schläft, putzt Mama leise.
음악을 들으면서 청소해요. | I clean while listening to music. | Ich putze und höre dabei Musik.
집안일을 나눠서 하는 게 어때? | How about splitting the housework? | Wie wäre es, die Hausarbeit aufzuteilen?
`,grammar:[{title:`-는 동안에 / N 동안 – während`,explanation:`
**-는 동안에** = „**während** (der Zeit, in der) …“. Die beiden Handlungen können **verschiedene Personen** haben:
- 동생이 요리를 하**는 동안에** 오빠가 청소해요. = Während mein Geschwister kocht, putzt mein Bruder.
- 기다리**는 동안에** 책을 볼게요. = Während ich warte, lese ich.

Mit Nomen (Zeitdauer): **N 동안**: 하루 **동안**, 방학 **동안**, 일주일 **동안** (6과).
Form: Verb + **는 동안(에)**; Stamm auf ㄹ: ㄹ fällt weg (살다 → **사는 동안**).`,rules:`
Verb | -는 동안(에) | 먹다 → 먹는 동안에 · 가다 → 가는 동안에 · 살다 → 사는 동안에
Nomen (Dauer) | N 동안 | 방학 동안 · 이틀 동안 · 3년 동안`,examples:`
기다리는 동안에 책을 보고 있을게요. | I'll read while I wait. | Während ich warte, lese ich.
동생이 요리를 하는 동안에 오빠가 방을 청소합니다. | While my sibling cooks, my brother cleans. | Während mein Geschwister kocht, putzt mein Bruder.
한국에 사는 동안에 친구를 많이 사귀었습니다. | I made many friends while living in Korea. | Während ich in Korea lebte, habe ich viele Freunde gefunden.`,drills:`
기다리___ 동안에 책을 보고 있을게요. | 는 | 은,기,고 | Während ich warte, lese ich ein Buch.
동생이 요리를 하는 ___ 오빠가 청소해요. | 동안에 | 동안을,때문에,후에는 | Während mein Geschwister kocht, putzt mein Bruder.
아기가 잠을 ___ 동안에 엄마가 청소를 할 거예요. (자다) | 자는 | 잔,자기,잘 | Während das Baby schläft, putzt Mama.
한국에 ___ 동안에 친구를 많이 사귀었어요. (살다) | 사는 | 살는,산,살 | Während ich in Korea lebte, habe ich viele Freunde gefunden.
방학 ___ 여행을 했어요. | 동안 | 는 동안,하는 동안,동안을 | In den Ferien bin ich gereist.`,mistakes:`
살는 동안 | 사는 동안 | ㄹ fällt weg
방학는 동안 | 방학 동안 | Nomen + 동안`},{title:`-으면서 / -면서 – während, gleichzeitig (dieselbe Person)`,explanation:`
**-으면서** = zwei Handlungen **gleichzeitig**, von **derselben Person**: „… und dabei …“.
- 음악을 들**으면서** 청소해요. = Ich putze und höre dabei Musik.
- 친구들과 이야기하**면서** 밥을 먹었어요. = Wir haben beim Essen mit Freunden geredet.

Unterschied: **-는 동안에** erlaubt zwei verschiedene Personen, **-으면서** nur eine.
Form: mit Batchim **-으면서**, ohne Batchim und nach ㄹ **-면서**. 듣다 → **들으면서**.`,rules:`
mit Batchim | -으면서 | 먹다 → 먹으면서 · 읽다 → 읽으면서 · 듣다 → 들으면서
ohne Batchim | -면서 | 보다 → 보면서 · 마시다 → 마시면서
Stamm auf ㄹ | -면서 | 살다 → 살면서 · 만들다 → 만들면서`,examples:`
음악을 들으면서 청소해요. | I clean while listening to music. | Ich putze und höre dabei Musik.
커피를 마시면서 이야기해요. | We talk while drinking coffee. | Wir reden beim Kaffee.
친구들과 음악을 들으면서 놀았어요. | We listened to music and hung out with friends. | Wir haben mit Freunden Musik gehört und Spaß gehabt.`,drills:`
음악을 ___ 청소해요. (듣다) | 들으면서 | 듣으면서,듣면서,들면서 | Ich putze und höre dabei Musik.
커피를 ___ 이야기해요. (마시다) | 마시면서 | 마시으면서,마셔면서,마시는 동안 | Wir reden beim Kaffeetrinken.
텔레비전을 ___ 밥을 먹어요. (보다) | 보면서 | 보으면서,봐면서,보고서 | Ich esse und schaue dabei fern.
노래를 ___ 요리해요. (부르다) | 부르면서 | 불러면서,부르으면서,부르고 | Ich koche und singe dabei.`,mistakes:`
듣으면서 | 들으면서 | 듣다 → 들으
제가 요리하면서 동생이 청소해요 | 제가 요리하는 동안에 동생이 청소해요 | verschiedene Personen → -는 동안에`}]}),m({id:`k2-14`,number:14,book:i,title:`한국에서 찜질방은 처음인데요`,titleDe:`Im Jjimjilbang bin ich in Korea zum ersten Mal`,goal:`Einrichtungen nutzen (Sauna, Sportzentrum …), nachfragen und bestätigen, Gründe nennen. Grammatik: -지요? (…, oder?), -기 때문에 (weil), -음 (Nominalisierung).`,pages:`S. 183–194`,words:`
편의 시설 | amenities | Einrichtungen
편의점 | convenience store | Spätkauf, Convenience Store
목욕탕 | public bath | öffentliches Bad
찜질방 | jjimjilbang (Korean sauna) | Jjimjilbang (koreanische Sauna)
주차장 | parking lot | Parkplatz
주차하다 | to park | parken
계란 | egg | Ei
스포츠 센터 | sports center | Sportzentrum
엘리베이터 | elevator | Aufzug
이용하다 | to use | benutzen, nutzen
불편하다 | to be uncomfortable, inconvenient | unbequem, umständlich sein
편리하다 | to be convenient | praktisch sein
`,phrases:`
저는 편의점에서 일해요. | I work at a convenience store. | Ich arbeite in einem Convenience Store.
찜질방에서 논 후에 목욕탕에 가서 목욕을 했어요. | After hanging out at the jjimjilbang, I went to the bath. | Nach dem Jjimjilbang war ich im Bad.
주차장에 차를 주차했어요. | I parked the car in the parking lot. | Ich habe auf dem Parkplatz geparkt.
친구들과 찜질방에서 계란과 음료수를 먹으면서 놀았어요. | We ate eggs and drinks and hung out at the jjimjilbang. | Wir haben im Jjimjilbang Eier gegessen, getrunken und Spaß gehabt.
주말에는 스포츠 센터에서 운동을 해요. | On weekends I work out at the sports center. | Am Wochenende trainiere ich im Sportzentrum.
화장실 옆에 엘리베이터가 있어요. | There's an elevator next to the restroom. | Neben der Toilette ist ein Aufzug.
우리 학교 학생들은 이 자전거를 이용할 수 있어요. | Students at our school can use this bicycle. | Die Studenten unserer Uni können dieses Fahrrad nutzen.
신발이 불편해서 발이 아파요. | The shoes are uncomfortable, so my feet hurt. | Die Schuhe sind unbequem, meine Füße tun weh.
이 건물에는 엘리베이터가 있어서 편리해요. | This building has an elevator, so it's convenient. | Das Gebäude hat einen Aufzug, das ist praktisch.
찜질방을 이용하면 목욕탕을 무료로 이용할 수 있어요. | If you use the jjimjilbang, you can use the bath for free. | Wer ins Jjimjilbang geht, kann das Bad kostenlos nutzen.
엘리베이터를 타고 올라가면 아주 편리해요. | It's very convenient to take the elevator up. | Mit dem Aufzug nach oben ist es sehr bequem.
지훈 씨는 지금 운동하지요? | Jihoon is exercising now, right? | Jihoon macht gerade Sport, oder?
네. 지금 스포츠 센터에서 운동하고 있어요. | Yes. He's working out at the sports center now. | Ja, er trainiert gerade im Sportzentrum.
밖에 날씨가 흐리지요? | It's cloudy outside, isn't it? | Draußen ist es bewölkt, oder?
대한 씨는 한국 사람이지요? | Daehan is Korean, right? | Daehan ist Koreaner, nicht wahr?
한국에서 찜질방은 처음인데요. | It's my first time at a jjimjilbang in Korea. | Im Jjimjilbang bin ich in Korea zum ersten Mal.
비가 오기 때문에 집에 있었어요. | I stayed home because it rained. | Weil es geregnet hat, bin ich zu Hause geblieben.
수영장 이용 시간: 오전 9시부터. 수영 모자를 꼭 씀. | Pool hours from 9 a.m. Swim caps required. | Schwimmbad ab 9 Uhr. Badekappe ist Pflicht.
`,grammar:[{title:`-지요? (-죠?) – …, oder? / nicht wahr?`,explanation:`
Mit **-지요?** fragst du nach etwas, von dem du **annimmst, dass der andere es weiß oder bestätigt**: „…, oder?“, „…, nicht wahr?“
- 밖에 날씨가 흐리**지요**? = Draußen ist es bewölkt, oder?
- 대한 씨는 한국 사람이**지요**? = Daehan ist Koreaner, nicht?

Im Gespräch meist verkürzt: **-죠?**. Ohne Frage-Ton bedeutet **-지요** auch „… ja/doch“ (freundliche Feststellung).
Form: Stamm + **지요**; Nomen: **이지요** / nach Vokal **지요**; Vergangenheit: **-았/었지요**.`,rules:`
Verb / Adjektiv | -지요? | 닫다 → 닫지요? · 덥다 → 덥지요? · 가다 → 가지요?
Nomen | 이지요? / 지요? | 한국 사람이지요? · 의사지요?
Vergangenheit | -았/었지요? | 갔지요? · 먹었지요?
kurz | -죠? | 덥죠? · 맞죠?`,examples:`
지훈 씨는 지금 운동하지요? | Jihoon is exercising now, right? | Jihoon macht gerade Sport, oder?
밖에 날씨가 흐리지요? | It's cloudy outside, isn't it? | Draußen ist es bewölkt, oder?
대한 씨는 한국 사람이지요? | Daehan is Korean, right? | Daehan ist Koreaner, nicht wahr?`,drills:`
밖에 날씨가 ___? (흐리다) | 흐리지요 | 흐려지요,흐리이지요,흐리네요요 | Draußen ist es bewölkt, oder?
대한 씨는 한국 사람___? | 이지요 | 지요이,이에지요,이죠요 | Daehan ist Koreaner, oder?
오늘 정말 ___? (덥다) | 덥지요 | 더워지요,덥죠요,더웁지요 | Heute ist es echt heiß, oder?
어제 그 영화 ___? (봤다) | 봤지요 | 보았죠요,봤이지요,보지요었 | Du hast den Film gestern gesehen, oder?`,mistakes:`
더워지요? | 덥지요? | Stamm + 지요 (nicht 아/어-Form)`},{title:`-기 때문에 / N 때문에 – weil, wegen`,explanation:`
**-기 때문에** nennt einen **Grund** – etwas betonter und formeller als -아서:
- 비가 오**기 때문에** 집에 있었어요. = Weil es geregnet hat, bin ich zu Hause geblieben.
- Vergangenheit geht davor: 늦게 잤**기 때문에** 피곤해요.
- Mit Nomen: **N 때문에** = wegen: 시험 **때문에** 바빠요, 너 **때문에** (deinetwegen).
- Am Satzende: **-기 때문이에요** („Das liegt daran, dass …“).
- Nach -기 때문에 **keine** Aufforderung/Vorschlag (wie -아서) – dafür -으니까.`,rules:`
Verb / Adjektiv | -기 때문에 | 오다 → 오기 때문에 · 바쁘다 → 바쁘기 때문에
Vergangenheit | -았/었기 때문에 | 잤기 때문에 · 먹었기 때문에
Nomen | N 때문에 | 시험 때문에 · 감기 때문에
Satzende | -기 때문이에요 | 바쁘기 때문이에요`,examples:`
비가 오기 때문에 집에 있었어요. | I stayed home because it rained. | Weil es geregnet hat, bin ich zu Hause geblieben.
시험 때문에 요즘 바빠요. | I'm busy these days because of exams. | Wegen der Prüfungen bin ich zurzeit beschäftigt.
늦게 잤기 때문에 피곤해요. | I'm tired because I went to bed late. | Ich bin müde, weil ich spät ins Bett bin.`,drills:`
비가 오___ 때문에 집에 있었어요. | 기 | 는,어서,기에 | Weil es geregnet hat, bin ich zu Hause geblieben.
시험 ___ 요즘 바빠요. | 때문에 | 기 때문에,이기 때문,때문 | Wegen der Prüfungen bin ich zurzeit beschäftigt.
늦게 ___ 때문에 피곤해요. (잤다) | 잤기 | 자기 때문에는,잔기,잤는 | Ich bin müde, weil ich spät ins Bett bin.
왜 안 왔어요? – 감기에 걸렸기 ___. | 때문이에요 | 때문에요,때문해요,때문이요에 | Warum bist du nicht gekommen? – Weil ich erkältet war.`,mistakes:`
시험기 때문에 | 시험 때문에 | Nomen + 때문에
비가 오기 때문에 우산을 가져가세요 | 비가 오니까 우산을 가져가세요 | Aufforderung → -으니까`},{title:`-음 / -ㅁ – Nominalisierung in Notizen und Hinweisen`,explanation:`
**-음** macht ein Verb/Adjektiv zum **Nomen** – vor allem in **knappen schriftlichen Texten**: Hinweise, Notizen, Protokolle, Regeln.
- 수영 모자를 꼭 **씀**. = Badekappe ist Pflicht.
- 오늘 날씨가 **맑음**. = Heute: sonnig.
- 내일 회의 **있음**. = Morgen: Besprechung.

Form: mit Batchim **-음** (먹음, 있음), ohne Batchim **-ㅁ** (씀, 감, 함), Stamm auf ㄹ: **-ㅁ** an ㄹ (살다 → **삶**, 알다 → **앎**).
Vergangenheit: **-았/었음** (갔음, 했음).`,rules:`
mit Batchim | -음 | 있다 → 있음 · 없다 → 없음 · 맑다 → 맑음
ohne Batchim | -ㅁ | 쓰다 → 씀 · 하다 → 함 · 가다 → 감
Stamm auf ㄹ | ㄹ + ㅁ | 살다 → 삶 · 만들다 → 만듦
Vergangenheit | -았/었음 | 갔음 · 끝났음`,examples:`
수영 모자를 꼭 씀. | Swim caps required. | Badekappe ist Pflicht.
오늘 날씨: 맑음. | Today's weather: clear. | Wetter heute: sonnig.
내일 오후 3시에 회의 있음. | Meeting tomorrow at 3 p.m. | Morgen 15 Uhr Besprechung.`,drills:`
수영장에서는 수영 모자를 꼭 ___. (쓰다) | 씀 | 쓰음,쓸,써음 | Im Schwimmbad ist die Badekappe Pflicht.
오늘 날씨: ___. (맑다) | 맑음 | 맑ㅁ,맑기,맑은 | Wetter heute: sonnig.
내일 오후 3시에 회의 ___. (있다) | 있음 | 있ㅁ,있기,있는 | Morgen 15 Uhr Besprechung.
숙제 다 ___. (했다) | 했음 | 했ㅁ,하음,했기 | Hausaufgaben alle erledigt.`,mistakes:`
있ㅁ | 있음 | mit Batchim → 음
쓰음 | 씀 | ohne Batchim → ㅁ`}]}),m({id:`k2-15`,number:15,book:i,title:`치킨 두 마리를 주문하려고 해요`,titleDe:`Ich will zwei Hähnchen bestellen`,goal:`Essen liefern lassen, Mengen angeben, bezahlen. Grammatik: 에다가 (dazu, zusätzlich), -으면 (wenn, falls).`,pages:`S. 195–206`,words:`
배달 | delivery | Lieferung
짜장면 | jajangmyeon | Jajangmyeon
치킨 | fried chicken | Brathähnchen
피자 | pizza | Pizza
햄버거 | hamburger | Hamburger
현금 | cash | Bargeld
돈을 찾다 | to withdraw money | Geld abheben
개 | item (counter) | Stück (Zähler)
마리 | animal (counter) | Tier (Zähler)
명 | person (counter) | Person (Zähler)
그릇 | bowl (counter) | Schüssel (Zähler)
차가 밀리다 | to be backed up (traffic) | Stau sein
출퇴근 시간 | rush hour | Berufsverkehr
카드로 계산하다 | to pay by card | mit Karte zahlen
탕수육 | sweet and sour pork | süßsaures Schweinefleisch
`,phrases:`
이사하는 날에는 주로 짜장면을 먹어요. | On moving day people usually eat jajangmyeon. | Am Umzugstag isst man meist Jajangmyeon.
한강 공원에서 치킨을 먹었어요. | I ate chicken at Hangang Park. | Wir haben im Hangang-Park Hähnchen gegessen.
인터넷으로 배달 음식을 주문할 수 있어요. | You can order delivery food online. | Man kann Lieferessen online bestellen.
친구들과 집에서 피자를 먹고 놀았어요. | I ate pizza at home with friends and hung out. | Ich habe mit Freunden zu Hause Pizza gegessen.
여행을 가려고 은행에서 현금을 많이 찾았어요. | I withdrew a lot of cash for my trip. | Für die Reise habe ich viel Bargeld abgehoben.
요즘에는 현금보다 카드를 많이 사용해요. | These days people use cards more than cash. | Heute zahlt man mehr mit Karte als bar.
햄버거를 다섯 개 샀어요. | I bought five hamburgers. | Ich habe fünf Hamburger gekauft.
치킨을 두 마리 시켰어요. | I ordered two chickens. | Ich habe zwei Hähnchen bestellt.
학생이 세 명 있어요. | There are three students. | Es sind drei Studenten da.
짜장면 한 그릇과 탕수육을 주문했어요. | I ordered a bowl of jajangmyeon and sweet and sour pork. | Ich habe eine Schüssel Jajangmyeon und Tangsuyuk bestellt.
식당에서 음식을 시켰어요. | I ordered food at the restaurant. | Ich habe im Restaurant bestellt.
출퇴근 시간에는 차가 밀려요. | Traffic is heavy at rush hour. | Im Berufsverkehr ist Stau.
카드로 계산할 수 있어요? | Can I pay by card? | Kann ich mit Karte zahlen?
리사 씨는 한국어를 정말 잘하지요? | Lisa speaks Korean really well, right? | Lisa spricht richtig gut Koreanisch, oder?
네, 리사 씨는 한국어에다가 중국어까지 잘해요. | Yes, on top of Korean she even speaks Chinese well. | Ja, neben Koreanisch kann sie sogar gut Chinesisch.
짜장면에다가 탕수육 하나를 시켜 주세요. | Please order jajangmyeon plus one sweet and sour pork. | Bitte Jajangmyeon und dazu einmal Tangsuyuk.
배가 고프면 피자를 시킬까요? | If you're hungry, shall we order pizza? | Wenn du Hunger hast, sollen wir Pizza bestellen?
치킨 두 마리를 주문하려고 해요. | I'd like to order two chickens. | Ich möchte zwei Hähnchen bestellen.
`,grammar:[{title:`N에다가 – dazu, zusätzlich zu; auf/in (etwas hinein)`,explanation:`
**에다가** hat zwei Bedeutungen:
1. **Hinzufügen**: „A und dazu noch B“: 짜장면**에다가** 탕수육 하나 = Jajangmyeon und dazu einmal Tangsuyuk. Oft mit **까지** (sogar): 한국어**에다가** 중국어**까지**.
2. **Ort, an/in den etwas getan wird** (betont 에): 책상 위**에다가** 두세요 (Leg es auf den Tisch), 여기**에다가** 이름을 쓰세요.

Kurzform im Gespräch: **에다**.`,rules:`
hinzufügen | A에다가 B | 짜장면에다가 탕수육 · 한국어에다가 중국어까지
Ort (wohin etwas getan wird) | N에다가 | 책에다가 · 여기에다가 · 가방에다가`,examples:`
짜장면에다가 탕수육 하나를 시켜 주세요. | Jajangmyeon plus one sweet and sour pork, please. | Jajangmyeon und dazu einmal Tangsuyuk, bitte.
리사 씨는 한국어에다가 중국어까지 잘해요. | Lisa speaks Korean and even Chinese well. | Lisa kann Koreanisch und sogar Chinesisch.
여기에다가 이름을 쓰세요. | Write your name here. | Schreib deinen Namen hierhin.`,drills:`
짜장면___ 탕수육 하나를 시켜 주세요. | 에다가 | 에서,부터,에게 | Jajangmyeon und dazu einmal Tangsuyuk, bitte.
리사 씨는 한국어에다가 중국어___ 잘해요. | 까지 | 부터,에서,만에 | Lisa kann Koreanisch und sogar Chinesisch.
여기___ 이름을 쓰세요. | 에다가 | 에서다가,에게,부터 | Schreib deinen Namen hierhin.`,mistakes:`
여기에서다가 쓰세요 | 여기에다가 쓰세요 | Ziel → 에다가`},{title:`-으면 / -면 – wenn, falls`,explanation:`
**-으면** = **Bedingung**: „wenn …“, „falls …“.
- 배가 고프**면** 피자를 시킬까요? = Wenn du Hunger hast, sollen wir Pizza bestellen?
- 시간이 있**으면** 같이 가요. = Wenn du Zeit hast, komm mit.

Form: mit Batchim **-으면**, ohne Batchim und nach ㄹ **-면** (살면, 만들면). Unregelmäßig: 듣다 → **들으면**, 덥다 → **더우면**.
Feste Ausdrücke: **-으면 되다** (es reicht, wenn …), **-으면 안 되다** (man darf nicht) – kommen in 3A.`,rules:`
mit Batchim | -으면 | 먹다 → 먹으면 · 있다 → 있으면 · 많다 → 많으면
ohne Batchim | -면 | 가다 → 가면 · 고프다 → 고프면 · 오다 → 오면
Stamm auf ㄹ | -면 | 살다 → 살면 · 멀다 → 멀면
unregelmäßig | ㅂ → 우, ㄷ → ㄹ | 덥다 → 더우면 · 듣다 → 들으면`,examples:`
배가 고프면 피자를 시킬까요? | If you're hungry, shall we order pizza? | Wenn du Hunger hast, sollen wir Pizza bestellen?
시간이 있으면 같이 가요. | If you have time, let's go together. | Wenn du Zeit hast, komm mit.
날씨가 더우면 창문을 여세요. | If it's hot, open the window. | Wenn es heiß ist, öffne das Fenster.`,drills:`
배가 고프___ 피자를 시킬까요? | 면 | 으면,어서,니까요 | Wenn du Hunger hast, sollen wir Pizza bestellen?
시간이 있___ 같이 가요. | 으면 | 면,어서,고 | Wenn du Zeit hast, komm mit.
날씨가 ___ 창문을 여세요. (덥다) | 더우면 | 덥으면,덥면,더워면 | Wenn es heiß ist, öffne das Fenster.
이 노래를 ___ 기분이 좋아요. (듣다) | 들으면 | 듣으면,듣면,들면 | Wenn ich dieses Lied höre, bin ich gut gelaunt.
학교가 ___ 버스를 타세요. (멀다) | 멀면 | 멀으면,머면,멀어면 | Wenn die Schule weit ist, nimm den Bus.`,mistakes:`
있면 | 있으면 | mit Batchim → 으면
멀으면 | 멀면 | Stamm auf ㄹ → 면`}]}),m({id:`k2-16`,number:16,book:i,title:`이 원피스를 입어 봐도 돼요?`,titleDe:`Darf ich dieses Kleid anprobieren?`,goal:`Kleidung kaufen, anprobieren, um Erlaubnis bitten, vergleichen. Grammatik: 처럼 (wie), -아/어도 되다 (dürfen).`,pages:`S. 209–220`,words:`
의복 | clothing | Kleidung
정장 | suit | Anzug, Kostüm
코트 | coat | Mantel
색깔 | color | Farbe
두껍다 | to be thick | dick sein
얇다 | to be thin | dünn sein
요리사 | cook, chef | Koch, Köchin
꼭 | just (like) | genau (wie)
탈의실 | fitting room | Umkleidekabine
허락 | permission | Erlaubnis
들어가다 | to go in | hineingehen
켜다 | to turn on | einschalten
`,phrases:`
생일 선물로 원피스를 받았어요. | I got a dress as a birthday present. | Zum Geburtstag habe ich ein Kleid bekommen.
이 까만색 치마가 제일 예뻐요. | This black skirt is the prettiest. | Dieser schwarze Rock ist der schönste.
이번 주말에 친구의 결혼식이 있어서 정장을 입을 거예요. | My friend's wedding is this weekend, so I'll wear a suit. | Am Wochenende ist die Hochzeit meines Freundes, ich trage einen Anzug.
저는 티셔츠가 편해요. | T-shirts are comfortable for me. | T-Shirts finde ich bequem.
날씨가 추워서 오늘은 코트를 입었어요. | It's cold, so I wore a coat today. | Es ist kalt, heute trage ich einen Mantel.
이 바지는 작아서 더 큰 사이즈로 바꾸고 싶어요. | These pants are small; I'd like a bigger size. | Die Hose ist zu klein, ich möchte eine größere Größe.
이 디자인으로 다른 색 원피스를 보고 싶어요. | I'd like to see this dress design in another color. | Ich möchte dieses Kleid in einer anderen Farbe sehen.
겨울에는 두꺼운 옷을 입어요. | In winter I wear thick clothes. | Im Winter trage ich dicke Kleidung.
한국은 집 안에서 신발을 벗어요. | In Korea you take off your shoes inside the house. | In Korea zieht man im Haus die Schuhe aus.
오늘은 예쁜 신발을 신었어요. | Today I wore pretty shoes. | Heute habe ich schöne Schuhe an.
리사 씨는 노래를 정말 잘하네요. | Lisa sings really well. | Lisa singt aber gut.
맞아요. 꼭 가수처럼 노래를 하네요. | Right. She sings just like a singer. | Stimmt, sie singt wie eine Sängerin.
지훈 씨는 요리사처럼 요리를 잘해요. | Jihoon cooks as well as a chef. | Jihoon kocht wie ein Koch.
이 원피스를 입어 봐도 돼요? | May I try on this dress? | Darf ich dieses Kleid anprobieren?
네, 탈의실은 저쪽에 있어요. | Yes, the fitting room is over there. | Ja, die Umkleide ist dort drüben.
여기에서 사진을 찍어도 돼요? | May I take pictures here? | Darf ich hier fotografieren?
들어가도 돼요? | May I come in? | Darf ich reinkommen?
`,grammar:[{title:`N처럼 – wie (Vergleich, Ähnlichkeit)`,explanation:`
**처럼** = „**wie** …“ (so ähnlich wie / genauso wie). Steht direkt am Nomen:
- 가수**처럼** 노래해요. = Sie singt wie eine Sängerin.
- 요리사**처럼** 요리를 잘해요. = Er kocht wie ein Koch.
- Mit **꼭** (genau): 꼭 아이**처럼** 웃어요. (Sie lacht genau wie ein Kind.)
Ähnlich: **같이** (3A, 10과) – 가수**같이** 노래해요.`,rules:`
nach Batchim und Vokal gleich | N처럼 | 선생님처럼 · 요리사처럼 · 가수처럼 · 꽃처럼`,examples:`
꼭 가수처럼 노래를 하네요. | She sings just like a singer. | Sie singt wie eine Sängerin.
지훈 씨는 요리사처럼 요리를 잘해요. | Jihoon cooks like a chef. | Jihoon kocht wie ein Koch.
동생은 아이처럼 웃어요. | My sibling laughs like a child. | Mein Geschwister lacht wie ein Kind.`,drills:`
꼭 가수___ 노래를 하네요. | 처럼 | 보다,만,같은 | Sie singt genau wie eine Sängerin.
지훈 씨는 요리사___ 요리를 잘해요. | 처럼 | 보다,부터,에게 | Jihoon kocht wie ein Koch.
선생님___ 한국어를 잘하고 싶어요. | 처럼 | 보다는,의,께 | Ich möchte so gut Koreanisch können wie die Lehrerin.`,mistakes:`
가수처럼이 노래해요 | 가수처럼 노래해요 | 처럼 ohne weitere Partikel`},{title:`-아/어도 되다 – dürfen (Erlaubnis)`,explanation:`
**-아/어도 되다** = „darf man …?“, „du darfst …“ – um **Erlaubnis** fragen oder sie geben:
- 입어 봐**도 돼요**? = Darf ich es anprobieren?
- 네, 앉**아도 돼요**. = Ja, Sie dürfen sich setzen.

Gebildet aus der -아/어-Form + **도 되다**: 가**도**, 먹어**도**, 해**도**.
Gleich gut: **-아/어도 괜찮다**, **-아/어도 좋다**.
Gegenteil „nicht dürfen“: **-으면 안 되다** (3A, 1과).`,rules:`
ㅏ / ㅗ | -아도 되다 | 가다 → 가도 돼요 · 앉다 → 앉아도 돼요 · 보다 → 봐도 돼요
andere Vokale | -어도 되다 | 먹다 → 먹어도 돼요 · 입다 → 입어도 돼요 · 찍다 → 찍어도 돼요
하다 | 해도 되다 | 하다 → 해도 돼요 · 사용하다 → 사용해도 돼요`,examples:`
이 원피스를 입어 봐도 돼요? | May I try on this dress? | Darf ich dieses Kleid anprobieren?
여기에서 사진을 찍어도 돼요? | May I take pictures here? | Darf ich hier fotografieren?
네, 들어와도 돼요. | Yes, you may come in. | Ja, du darfst reinkommen.`,drills:`
이 원피스를 입어 ___? | 봐도 돼요 | 봐도 되요,보도 돼요,봐서 돼요 | Darf ich dieses Kleid anprobieren?
여기에서 사진을 ___? (찍다) | 찍어도 돼요 | 찍아도 돼요,찍도 돼요,찍어도 되요 | Darf ich hier fotografieren?
여기에 ___? (앉다) | 앉아도 돼요 | 앉어도 돼요,앉도 돼요,앉아서 돼요 | Darf ich mich hierhin setzen?
이 컴퓨터를 사용___ 돼요? | 해도 | 하도,해서,하면 | Darf ich diesen Computer benutzen?`,mistakes:`
봐도 되요 | 봐도 돼요 | 되 + 어요 = 돼요
먹도 돼요 | 먹어도 돼요 | -아/어-Form + 도`}]}),m({id:`k2-17`,number:17,book:i,title:`저는 시간이 있을 때 요리해요`,titleDe:`Wenn ich Zeit habe, koche ich`,goal:`Hobbys, Sport und Instrumente; sagen wann man etwas tut und wie es dazu kam. Grammatik: -을 때 (wenn, als), -게 되다 (dazu kommen, werden), 에게로 (zu jemandem hin).`,pages:`S. 221–232`,words:`
스키 | ski | Ski
스케이트 | skating | Schlittschuh
테니스 | tennis | Tennis
배드민턴 | badminton | Badminton
바이올린 | violin | Geige
기타 | guitar | Gitarre
치다 | to play (tennis, piano, guitar) | spielen (Tennis, Klavier, Gitarre)
켜다 | to play (violin, cello) | spielen (Geige, Cello)
관심사 | interest | Interessengebiet
요리책 | cookbook | Kochbuch
기분이 좋다 | to be in a good mood | gut gelaunt sein
유학 | studying abroad | Auslandsstudium
`,phrases:`
겨울에는 친구들과 스키를 타요. | In winter I go skiing with friends. | Im Winter fahre ich mit Freunden Ski.
지난 방학에 친구와 스케이트를 탔어요. | Last vacation I went skating with a friend. | In den letzten Ferien war ich mit einem Freund Schlittschuh laufen.
오후에 동생과 테니스를 쳤어요. | I played tennis with my sibling this afternoon. | Nachmittags habe ich mit meinem Geschwister Tennis gespielt.
오늘 오빠와 배드민턴을 칠 거예요. | I'll play badminton with my brother today. | Heute spiele ich mit meinem Bruder Badminton.
저는 피아노를 치는 것을 좋아해요. | I like playing the piano. | Ich spiele gern Klavier.
저는 10살 때부터 바이올린을 켰어요. | I've played the violin since I was 10. | Ich spiele seit ich 10 bin Geige.
저는 어제 기타를 쳤어요. | I played the guitar yesterday. | Gestern habe ich Gitarre gespielt.
시간이 있을 때 뭘 해요? | What do you do when you have time? | Was machst du, wenn du Zeit hast?
저는 주로 영화를 봐요. | I usually watch movies. | Meistens schaue ich Filme.
수지 씨는 언제 기분이 좋아요? | When are you in a good mood, Suji? | Suji, wann bist du gut gelaunt?
저는 쇼핑을 할 때 기분이 좋아요. | I'm in a good mood when I shop. | Beim Einkaufen bin ich gut gelaunt.
학교에 갈 때 자전거를 타요. | I ride my bike when I go to school. | Zur Schule fahre ich mit dem Rad.
공부를 할 때 음악을 들어요. | I listen to music when I study. | Beim Lernen höre ich Musik.
음식을 만들 때 요리책을 봐요. | I look at a cookbook when I cook. | Beim Kochen schaue ich ins Kochbuch.
날씨가 추울 때 따뜻한 차를 마셔요. | When it's cold I drink warm tea. | Wenn es kalt ist, trinke ich warmen Tee.
나타샤 씨, 어떻게 한국에 오게 됐어요? | Natasha, how did you come to Korea? | Natascha, wie kam es, dass du nach Korea gekommen bist?
한국 드라마를 좋아해서 한국어를 공부하게 됐어요. | I liked Korean dramas, so I came to study Korean. | Weil ich koreanische Serien mag, habe ich angefangen Koreanisch zu lernen.
친구에게로 편지를 보냈어요. | I sent a letter to my friend. | Ich habe einen Brief an meinen Freund geschickt.
`,grammar:[{title:`-을 때 / -ㄹ 때 – wenn, als (Zeitpunkt)`,explanation:`
**-을 때** = „**wenn** …“, „**als** …“, „**beim** …“ – der Zeitpunkt oder Zeitraum, in dem etwas passiert:
- 시간이 있**을 때** 요리해요. = Wenn ich Zeit habe, koche ich.
- 공부를 **할 때** 음악을 들어요. = Beim Lernen höre ich Musik.
- Vergangenheit: **-았/었을 때**: 한국에 **왔을 때** (als ich nach Korea kam).
- Mit Nomen: **N 때**: 방학 **때**, 10살 **때**, 어렸을 **때**. (Nicht bei 오늘, 어제: ✗ 오늘 때)

Form: mit Batchim **-을 때**, ohne **-ㄹ 때**, Stamm auf ㄹ: **때** (살 때). Unregelmäßig: 춥다 → **추울 때**, 듣다 → **들을 때**.`,rules:`
mit Batchim | -을 때 | 먹다 → 먹을 때 · 좋다 → 좋을 때 · 있다 → 있을 때
ohne Batchim | -ㄹ 때 | 가다 → 갈 때 · 하다 → 할 때 · 조용하다 → 조용할 때
Stamm auf ㄹ | 때 | 살다 → 살 때 · 만들다 → 만들 때
unregelmäßig | ㅂ → 울 · ㄷ → 을 | 춥다 → 추울 때 · 듣다 → 들을 때
Nomen | N 때 | 방학 때 · 10살 때 · 점심 때`,examples:`
저는 시간이 있을 때 요리해요. | When I have time, I cook. | Wenn ich Zeit habe, koche ich.
저는 쇼핑을 할 때 기분이 좋아요. | I'm in a good mood when I shop. | Beim Einkaufen bin ich gut gelaunt.
저는 10살 때부터 바이올린을 켰어요. | I've played the violin since I was 10. | Seit ich 10 bin, spiele ich Geige.`,drills:`
지훈 씨는 시간이 있___ 축구를 해요. | 을 때 | ㄹ 때,는 때,을 떼 | Wenn Jihoon Zeit hat, spielt er Fußball.
학교에 ___ 자전거를 타요. (가다) | 갈 때 | 가을 때,가는 때,갔 때 | Zur Schule fahre ich mit dem Rad.
음식을 ___ 요리책을 봐요. (만들다) | 만들 때 | 만들을 때,만드는 때,만든 때 | Beim Kochen schaue ich ins Kochbuch.
날씨가 ___ 따뜻한 차를 마셔요. (춥다) | 추울 때 | 춥을 때,추운 때,추워 때 | Wenn es kalt ist, trinke ich warmen Tee.
처음 한국에 ___ 한국어를 몰랐어요. (왔다) | 왔을 때 | 올 때었,온 때,오을 때 | Als ich nach Korea kam, konnte ich kein Koreanisch.`,mistakes:`
추운 때 | 추울 때 | „wenn“ → -을 때
오늘 때 | 오늘 | 오늘, 어제, 내일 ohne 때`},{title:`-게 되다 – dazu kommen, werden (ohne eigenen Plan)`,explanation:`
**-게 되다** beschreibt eine **Veränderung**, die durch Umstände entsteht – nicht durch die eigene Absicht: „es kam so, dass …“, „schließlich …“, „wird …“.
- 한국어를 공부하**게 됐어요**. = So kam es, dass ich Koreanisch lerne.
- 어떻게 한국에 오**게 됐어요**? = Wie kam es, dass du nach Korea gekommen bist?
- 김치를 좋아하**게 됐어요**. = Ich habe Kimchi lieben gelernt.
Meist in der Vergangenheit **-게 됐어요**. Form: Stamm + **게 되다**.`,rules:`
alle Stämme gleich | -게 되다 | 오다 → 오게 됐어요 · 좋아하다 → 좋아하게 됐어요 · 먹다 → 먹게 됐어요`,examples:`
나타샤 씨, 어떻게 한국에 오게 됐어요? | Natasha, how did you come to Korea? | Natascha, wie kam es, dass du nach Korea gekommen bist?
한국 드라마를 좋아해서 한국어를 공부하게 됐어요. | I liked Korean dramas, so I came to study Korean. | Weil ich K-Dramen mag, lerne ich jetzt Koreanisch.
처음에는 김치를 못 먹었는데 지금은 좋아하게 됐어요. | At first I couldn't eat kimchi, now I've come to like it. | Anfangs konnte ich keinen Kimchi essen, jetzt mag ich ihn.`,drills:`
어떻게 한국에 오___ 됐어요? | 게 | 기,고,도록 | Wie kam es, dass du nach Korea gekommen bist?
한국 드라마를 좋아해서 한국어를 ___ 됐어요. (공부하다) | 공부하게 | 공부해게,공부하기,공부하고 | Weil ich K-Dramen mag, lerne ich jetzt Koreanisch.
지금은 김치를 좋아하게 ___. | 됐어요 | 했어요,되요,됬어요 | Jetzt mag ich Kimchi.
회사 일 때문에 부산에서 살게 ___. | 됐어요 | 했어요,돼어요,되었요 | Wegen der Arbeit wohne ich jetzt in Busan.`,mistakes:`
됬어요 | 됐어요 | 되 + 었 = 됐
공부하기 됐어요 | 공부하게 됐어요 | -게 되다`},{title:`N에게로 / N한테로 – zu jemandem hin`,explanation:`
**에게로** betont die **Richtung zu einer Person**: „zu …“, „an … (hin)“. Es ist 에게 (an jemanden) + 로 (Richtung).
- 친구**에게로** 편지를 보냈어요. = Ich habe einen Brief an meinen Freund geschickt.
- 아이가 엄마**에게로** 달려갔어요. = Das Kind rannte zur Mutter.
Im Alltag reicht oft **에게/한테**; 에게로 klingt etwas schriftlicher.`,rules:`
Person (schriftlich) | 에게로 | 친구에게로 · 엄마에게로
Person (Gespräch) | 한테로 | 동생한테로`,examples:`
친구에게로 편지를 보냈어요. | I sent a letter to my friend. | Ich habe einen Brief an meinen Freund geschickt.
아이가 엄마에게로 달려갔어요. | The child ran to its mother. | Das Kind rannte zur Mutter.
그 이메일을 저에게로 보내 주세요. | Please send that email to me. | Bitte schick die E-Mail an mich.`,drills:`
친구___ 편지를 보냈어요. | 에게로 | 에게서,에서로,으로게 | Ich habe einen Brief an meinen Freund geschickt.
아이가 엄마___ 달려갔어요. | 에게로 | 에게서,께서,에로 | Das Kind rannte zur Mutter.
그 이메일을 저___ 보내 주세요. | 에게로 | 에서,에게서,로에게 | Bitte schick die E-Mail an mich.`,mistakes:`
친구에게서 편지를 보냈어요 | 친구에게(로) 편지를 보냈어요 | 에게서 = von, 에게로 = zu`}]}),m({id:`k2-18`,number:18,book:i,title:`대한 씨 딸이 태어난 지 벌써 1년이 됐어요?`,titleDe:`Ist Daehans Tochter schon ein Jahr alt?`,goal:`Feiern und Einladungen, Gefühle ausdrücken, Zeitspannen und Zustände beschreiben. Grammatik: -은 지 (seit), -아/어 있다 (Zustand), -는군요 (ach so!).`,pages:`S. 233–244`,words:`
가족 모임 | family gathering | Familientreffen
생신 | birthday (honorific) | Geburtstag (höflich)
모이다 | to gather | sich versammeln
기쁘다 | to be glad | froh sein
행복하다 | to be happy | glücklich sein
슬프다 | to be sad | traurig sein
외롭다 | to be lonely | einsam sein
섭섭하다 | to be sad, disappointed (at parting) | traurig (beim Abschied) sein
혼자 | alone | allein
초대를 받다 | to be invited | eingeladen werden
태어나다 | to be born | geboren werden
지나다 | to pass | vergehen
돌잔치 | first birthday party | Feier zum 1. Geburtstag
준비되다 | to be ready | bereit sein
열리다 | to be open | offen sein
`,phrases:`
친구들과 생일 파티를 했어요. | I had a birthday party with friends. | Ich habe mit Freunden Geburtstag gefeiert.
오늘은 제 생일이에요. | Today is my birthday. | Heute ist mein Geburtstag.
오늘 어머니 생신이라서 가족 모임이 있어요. | It's my mother's birthday, so we have a family gathering. | Meine Mutter hat heute Geburtstag, deshalb gibt es ein Familientreffen.
친구들을 초대해서 집들이를 했어요. | I invited friends and had a housewarming. | Ich habe Freunde eingeladen und Einweihung gefeiert.
오늘은 집들이를 하는 날이라서 친구들이 모두 모였어요. | It's the housewarming today, so all my friends gathered. | Heute ist Einweihung, alle Freunde sind gekommen.
제 동생이 태어나서 아주 기뻐요. | I'm so glad my younger sibling was born. | Ich freue mich sehr, dass mein Geschwister geboren wurde.
친구들과 모여서 정말 행복한 시간을 보냈어요. | I spent a really happy time with friends. | Mit Freunden hatte ich eine glückliche Zeit.
친구가 아파서 슬퍼요. | I'm sad because my friend is sick. | Ich bin traurig, weil mein Freund krank ist.
오늘은 집에 혼자 있어서 너무 외로워요. | I'm alone at home today, so I'm very lonely. | Heute bin ich allein zu Hause und sehr einsam.
친구가 고향에 돌아가야 돼서 섭섭해요. | I'm sad my friend has to go back home. | Schade, dass mein Freund nach Hause zurück muss.
친구 결혼식에 초대를 받았어요. | I was invited to a friend's wedding. | Ich wurde zur Hochzeit eines Freundes eingeladen.
한국에 온 지 얼마나 됐어요? | How long has it been since you came to Korea? | Wie lange bist du schon in Korea?
한국에 온 지 6개월이 됐어요. | It's been 6 months since I came to Korea. | Ich bin seit 6 Monaten in Korea.
한국어를 배운 지 1년이 됐어요. | It's been a year since I started learning Korean. | Ich lerne seit einem Jahr Koreanisch.
밥을 먹은 지 6시간이 지났어요. | Six hours have passed since I ate. | Seit dem Essen sind sechs Stunden vergangen.
대한 씨 딸이 태어난 지 벌써 1년이 됐어요? | Has it already been a year since Daehan's daughter was born? | Ist Daehans Tochter schon ein Jahr alt?
친구들이 어디에 있어요? – 저기에 다 모여 있어요. | Where are the friends? – They're all gathered over there. | Wo sind die Freunde? – Alle sind dort versammelt.
파티 준비가 다 되어 있어요. | The party is all set. | Die Party ist fertig vorbereitet.
아이가 벌써 말을 하는군요. | Oh, the child already talks! | Ach, das Kind spricht ja schon!
집이 정말 깨끗하고 넓군요. | Your house is so clean and spacious! | Deine Wohnung ist aber sauber und groß!
`,grammar:[{title:`-은 지 … 되다/지나다 – seit (Zeitspanne)`,explanation:`
**-은 지 + Zeit + 되다/지나다** = „es ist … her, seit …“, „seit … (Zeitraum)“:
- 한국에 **온 지** 6개월이 됐어요. = Ich bin seit 6 Monaten in Korea.
- 밥을 **먹은 지** 6시간이 지났어요. = Seit dem Essen sind 6 Stunden vergangen.
- Frage: **-은 지 얼마나 됐어요?** = Wie lange ist es her, dass …?

Form wie Vergangenheit vor Nomen: mit Batchim **-은 지**, ohne **-ㄴ 지**, Stamm auf ㄹ: ㄹ fällt weg (살다 → **산 지**).
Achtung Schreibweise: **지** mit Leerzeichen (온 지), anders als -는지/-은지 (ob).`,rules:`
mit Batchim | -은 지 | 먹다 → 먹은 지 · 읽다 → 읽은 지
ohne Batchim | -ㄴ 지 | 가다 → 간 지 · 오다 → 온 지 · 배우다 → 배운 지
Stamm auf ㄹ | ㄹ weg + ㄴ 지 | 살다 → 산 지 · 만들다 → 만든 지`,examples:`
한국에 온 지 6개월이 됐어요. | It's been 6 months since I came to Korea. | Ich bin seit 6 Monaten in Korea.
한국어를 배운 지 1년이 됐어요. | I've been learning Korean for a year. | Ich lerne seit einem Jahr Koreanisch.
대한 씨 딸이 태어난 지 벌써 1년이 됐어요? | Is Daehan's daughter already a year old? | Ist Daehans Tochter schon ein Jahr alt?`,drills:`
한국어를 ___ 지 1년이 됐어요. (배우다) | 배운 | 배우는,배울,배우은 | Ich lerne seit einem Jahr Koreanisch.
밥을 ___ 지 6시간이 지났어요. (먹다) | 먹은 | 먹는,먹을,먹ㄴ | Seit dem Essen sind 6 Stunden vergangen.
아기가 ___ 지 100일이 됐어요. (태어나다) | 태어난 | 태어나는,태어날,태어나은 | Das Baby ist seit 100 Tagen auf der Welt.
서울에 ___ 지 3개월 됐어요. (살다) | 산 | 살은,사는,살ㄴ | Ich wohne seit 3 Monaten in Seoul.`,mistakes:`
오는 지 1년 | 온 지 1년 | Zeitspanne seit → 은/ㄴ 지
살은 지 | 산 지 | ㄹ fällt weg`},{title:`-아/어 있다 – Zustand nach einer Handlung`,explanation:`
**-아/어 있다** beschreibt einen **Zustand, der nach einer abgeschlossenen Handlung andauert**: „ist …(geöffnet / gesetzt / versammelt)“.
- 친구들이 다 모**여 있어요**. = Die Freunde sind alle versammelt.
- 문이 열**려 있어요**. = Die Tür steht offen.
- 의자에 앉**아 있어요**. = Er sitzt auf dem Stuhl.

Unterschied zu **-고 있다** (gerade tun): 앉**고 있어요** = setzt sich gerade hin, 앉**아 있어요** = sitzt (Zustand).
Meist mit Verben ohne Objekt: 앉다, 서다, 모이다, 열리다, 닫히다, 준비되다, 들어 있다.`,rules:`
ㅏ / ㅗ | -아 있다 | 앉다 → 앉아 있어요 · 남다 → 남아 있어요
andere Vokale | -어 있다 | 서다 → 서 있어요 · 모이다 → 모여 있어요 · 열리다 → 열려 있어요
되다 | 되어 있다 | 준비되다 → 준비되어 있어요`,examples:`
저기에 다 모여 있어요. | They're all gathered over there. | Alle sind dort drüben versammelt.
파티 준비가 다 되어 있어요. | The party is all set. | Die Party ist fertig vorbereitet.
문이 열려 있어요. | The door is open. | Die Tür steht offen.`,drills:`
친구들이 저기에 다 ___ 있어요. (모이다) | 모여 | 모이고,모아,모인 | Alle Freunde sind dort versammelt.
파티 준비가 다 ___ 있어요. (되다) | 되어 | 되고,돼서,된 | Die Party ist fertig vorbereitet.
문이 ___ 있어요. (열리다) | 열려 | 열리고,열어,열린 | Die Tür steht offen.
할머니께서 의자에 ___ 계세요. (앉다) | 앉아 | 앉고,앉어,앉은 | Großmutter sitzt auf dem Stuhl.`,mistakes:`
문이 열고 있어요 (Zustand) | 문이 열려 있어요 | Zustand → -아/어 있다
앉고 있어요 (= sitzt) | 앉아 있어요 | -고 있다 = gerade dabei`},{title:`-는군요 / -군요 – ach so! (Erkenntnis, Staunen)`,explanation:`
**-는군요** drückt aus, dass man etwas **gerade erkennt oder bestaunt**: „Ach, …!“, „… ja!“ – ähnlich wie -네요 (1과), klingt etwas nachdenklicher.
- 아이가 벌써 말을 하**는군요**. = Ach, das Kind spricht ja schon!
- 집이 넓**군요**. = Die Wohnung ist ja groß!
Form: **Verb + 는군요**, **Adjektiv / 있다 / Vergangenheit + 군요**, Nomen + **이군요**. Unter Freunden: **-는군 / -군**.`,rules:`
Verb | -는군요 | 가다 → 가는군요 · 읽다 → 읽는군요 · 잘하다 → 잘하는군요
Adjektiv | -군요 | 크다 → 크군요 · 넓다 → 넓군요 · 많다 → 많군요
Vergangenheit | -았/었군요 | 왔군요 · 했군요
Nomen | 이군요 | 학생이군요`,examples:`
아이가 벌써 말을 하는군요. | Oh, the child already talks! | Ach, das Kind spricht ja schon!
집이 정말 깨끗하고 넓군요. | Your house is so clean and spacious! | Deine Wohnung ist aber sauber und groß!
와, 사람이 정말 많군요. | Wow, there are so many people! | Oh, hier sind aber viele Leute!`,drills:`
나타샤 씨는 정말 한국말을 잘하___. | 는군요 | 군요는,네군요,는구요 | Natascha spricht ja wirklich gut Koreanisch!
집이 정말 깨끗하고 ___. (넓다) | 넓군요 | 넓는군요,넓으군요,널군요 | Die Wohnung ist aber sauber und groß!
와, 사람이 정말 ___. (많다) | 많군요 | 많는군요,많으군요,만군요 | Oh, hier sind aber viele Leute!
아, 고향에 가___. 너무 섭섭해요. | 는군요 | 군요는,겠는군요요,는구나요 | Ach, du fährst nach Hause. Wie schade.`,mistakes:`
넓는군요 | 넓군요 | Adjektiv → 군요
가군요 | 가는군요 | Verb → 는군요`}]}),m({id:`k2-19`,number:19,book:i,title:`저도 학교 근처로 이사할까 봐요`,titleDe:`Ich ziehe vielleicht auch in die Nähe der Uni`,goal:`Wohnformen und Zimmer beschreiben, Alternativen nennen, vage Pläne äußern. Grammatik: -거나 (oder – Verben), 이나 (oder – Nomen), -을까 보다 (vielleicht …).`,pages:`S. 245–256`,words:`
원룸 | studio apartment | Einzimmerwohnung
하숙집 | boarding house | Pension (mit Verpflegung)
아줌마 | middle-aged woman, landlady | Frau (mittleren Alters), Vermieterin
부엌 | kitchen | Küche
소파 | sofa | Sofa
좁다 | to be narrow, small | eng, klein sein
살기 편하다 | to be comfortable to live | sich gut leben lassen
경주 | Gyeongju | Gyeongju
소설 | novel | Roman
유학하다 | to study abroad | im Ausland studieren
이사 | moving | Umzug
주거 환경 | living environment | Wohnumfeld
`,phrases:`
저는 가족들과 아파트에 살았어요. | I lived in an apartment with my family. | Ich habe mit meiner Familie in einer Wohnung gelebt.
한국에서 유학을 하는 동안 원룸에 살 거예요. | While studying in Korea I'll live in a studio. | Während meines Studiums in Korea wohne ich in einer Einzimmerwohnung.
매일 아침 하숙집 아줌마가 한국 음식을 만들어 줘요. | Every morning the landlady makes Korean food for me. | Jeden Morgen kocht mir die Vermieterin koreanisches Essen.
화장실이 방 옆에 있어요. | The bathroom is next to the room. | Das Bad ist neben dem Zimmer.
거실에는 텔레비전과 소파가 있어요. | There's a TV and a sofa in the living room. | Im Wohnzimmer gibt es einen Fernseher und ein Sofa.
이 집은 부엌이 넓어서 좋아요. | I like this house because the kitchen is big. | Mir gefällt die Wohnung, weil die Küche groß ist.
제 방은 넓고 깨끗해요. | My room is spacious and clean. | Mein Zimmer ist groß und sauber.
학교에서 집까지 거리가 멀어요. | It's far from school to home. | Von der Uni nach Hause ist es weit.
우리 동네는 살기 편해요. | My neighborhood is comfortable to live in. | In meinem Viertel lebt es sich gut.
방학에 좋은 곳으로 여행을 가고 싶어요. | I want to travel somewhere nice during vacation. | In den Ferien möchte ich an einen schönen Ort reisen.
그러면 제주도로 가거나 경주로 가세요. | Then go to Jeju or Gyeongju. | Dann fahr nach Jeju oder Gyeongju.
집에 갈 때 버스나 지하철을 타요. | I take the bus or subway home. | Nach Hause nehme ich den Bus oder die U-Bahn.
한국 소설을 읽거나 드라마를 보면서 배웠어요. | I learned by reading Korean novels or watching dramas. | Ich habe mit koreanischen Romanen oder Serien gelernt.
기숙사에서 살거나 학교 근처 하숙집에서 살아요. | They live in the dorm or a boarding house near school. | Sie wohnen im Wohnheim oder in einer Pension nahe der Uni.
슬프거나 힘들 때 어떻게 해요? | What do you do when you're sad or having a hard time? | Was machst du, wenn du traurig bist oder es dir schlecht geht?
저는 화장품이나 꽃을 사려고 해요. | I'm thinking of buying cosmetics or flowers. | Ich will Kosmetik oder Blumen kaufen.
학교가 멀어서 저도 학교 근처로 이사할까 봐요. | School is far, so maybe I'll move near it too. | Die Uni ist weit, ich ziehe vielleicht auch in die Nähe.
오늘은 피곤해서 일찍 잘까 봐요. | I'm tired, so I think I'll go to bed early. | Ich bin müde, ich gehe heute wohl früh schlafen.
`,grammar:[{title:`-거나 – oder (bei Verben/Adjektiven)`,explanation:`
**Stamm + 거나** = „… **oder** …“ zwischen zwei Handlungen oder Zuständen (Auswahl):
- 제주도로 가**거나** 경주로 가세요. = Fahr nach Jeju oder Gyeongju.
- 슬프**거나** 힘들 때 = wenn man traurig ist oder es schwer hat
Form: Stamm + **거나**, gleich nach Batchim und Vokal. Vergangenheit: **-았/었거나**.
Bei **Nomen** nimmt man **이나** (nächster Punkt).`,rules:`
alle Stämme gleich | -거나 | 앉다 → 앉거나 · 가다 → 가거나 · 크다 → 크거나 · 읽다 → 읽거나`,examples:`
그러면 제주도로 가거나 경주로 가세요. | Then go to Jeju or Gyeongju. | Dann fahr nach Jeju oder Gyeongju.
한국 소설을 읽거나 드라마를 보면서 배웠어요. | I learned by reading novels or watching dramas. | Ich habe mit Romanen oder Serien gelernt.
슬프거나 힘들 때 부모님께 전화해요. | When I'm sad or it's hard, I call my parents. | Wenn ich traurig bin oder es schwer ist, rufe ich meine Eltern an.`,drills:`
제주도로 가___ 경주로 가세요. | 거나 | 이나,고,지만 | Fahr nach Jeju oder Gyeongju.
한국 소설을 ___ 드라마를 봐요. (읽다) | 읽거나 | 읽이나,읽고나,읽어나 | Ich lese koreanische Romane oder schaue Serien.
기숙사에서 ___ 하숙집에서 살아요. (살다) | 살거나 | 사거나,살이나,살고나 | Sie wohnen im Wohnheim oder in einer Pension.
슬프___ 힘들 때 어떻게 해요? | 거나 | 이나,고나,지만 | Was machst du, wenn du traurig bist oder es schwer hast?`,mistakes:`
버스거나 지하철 | 버스나 지하철 | Nomen → (이)나
사거나 (von 살다) | 살거나 | vor 거 bleibt ㄹ`},{title:`N이나 / N나 – oder (bei Nomen)`,explanation:`
**이나/나** zwischen zwei Nomen = „A **oder** B“:
- 버스**나** 지하철 = Bus oder U-Bahn
- 화장품**이나** 꽃 = Kosmetik oder Blumen
Nach Batchim **이나**, nach Vokal **나**.
Weitere Bedeutung: „**ungefähr / sogar**“ bei Mengen: 세 시간**이나** 기다렸어요 (ganze drei Stunden!).`,rules:`
nach Batchim | 이나 | 지하철이나 · 화장품이나 · 빵이나
nach Vokal | 나 | 버스나 · 커피나 · 차나`,examples:`
집에 갈 때 버스나 지하철을 타요. | I take the bus or subway home. | Nach Hause nehme ich Bus oder U-Bahn.
저는 화장품이나 꽃을 사려고 해요. | I'm going to buy cosmetics or flowers. | Ich will Kosmetik oder Blumen kaufen.
커피나 차를 마실까요? | Shall we drink coffee or tea? | Sollen wir Kaffee oder Tee trinken?`,drills:`
집에 갈 때 버스___ 지하철을 타요. | 나 | 이나,거나,와 | Nach Hause nehme ich den Bus oder die U-Bahn.
저는 화장품___ 꽃을 사려고 해요. | 이나 | 나,거나,과 | Ich will Kosmetik oder Blumen kaufen.
커피___ 차를 마실까요? | 나 | 이나,거나,도 | Sollen wir Kaffee oder Tee trinken?
빵___ 과자를 사 오세요. | 이나 | 나,거나,에 | Bring bitte Brot oder Kekse mit.`,mistakes:`
버스이나 | 버스나 | nach Vokal → 나
빵나 | 빵이나 | nach Batchim → 이나`},{title:`-을까 보다 – ich glaube, ich … (vager Plan)`,explanation:`
**-을까 봐요** = ein **noch unsicherer Plan**: „Ich glaube, ich werde …“, „Vielleicht …“.
- 학교 근처로 이사할**까 봐요**. = Vielleicht ziehe ich in die Nähe der Uni.
- 오늘은 일찍 잘**까 봐요**. = Ich glaube, ich gehe heute früh schlafen.
Nur für **ich** (eigene Pläne), meist im Präsens **-을까 봐요**. Gleichbedeutend: **-을까 해요**.
Form wie -을까요?: 먹**을까** 봐요, **갈까** 봐요, 만들**까** 봐요.`,rules:`
mit Batchim | -을까 봐요 | 먹다 → 먹을까 봐요 · 읽다 → 읽을까 봐요
ohne Batchim | -ㄹ까 봐요 | 가다 → 갈까 봐요 · 이사하다 → 이사할까 봐요
Stamm auf ㄹ | -까 봐요 | 만들다 → 만들까 봐요`,examples:`
저도 학교 근처로 이사할까 봐요. | Maybe I'll move near the school too. | Vielleicht ziehe ich auch in die Nähe der Uni.
오늘은 피곤해서 일찍 잘까 봐요. | I'm tired, so I think I'll go to bed early. | Ich bin müde, ich gehe wohl früh schlafen.
주말에 집에서 쉴까 봐요. | I think I'll rest at home this weekend. | Am Wochenende ruhe ich mich wohl zu Hause aus.`,drills:`
학교가 멀어서 학교 근처로 ___. (이사하다) | 이사할까 봐요 | 이사할까 봐서요,이사하을까 봐요,이사할 봐요 | Die Uni ist weit, vielleicht ziehe ich in die Nähe.
오늘은 피곤해서 일찍 ___. (자다) | 잘까 봐요 | 자을까 봐요,잘까 보아요요,잘 봐요 | Ich bin müde, ich gehe wohl früh schlafen.
주말에 김치찌개를 ___. (만들다) | 만들까 봐요 | 만들을까 봐요,만드까 봐요,만들 봐요 | Am Wochenende koche ich vielleicht Kimchi-Eintopf.
점심에 비빔밥을 ___. (먹다) | 먹을까 봐요 | 먹ㄹ까 봐요,먹까 봐요,먹을 봐요 | Mittags esse ich vielleicht Bibimbap.`,mistakes:`
친구가 이사할까 봐요 (Plan des Freundes) | 친구가 이사할 것 같아요 | -을까 보다 nur für eigene Pläne`}]}),m({id:`k2-20`,number:20,book:i,title:`이번 일요일은 좀 어려울 것 같아요`,titleDe:`Diesen Sonntag wird es wohl schwierig`,goal:`Verabredungen absagen, Bitten höflich ablehnen, Vermutungen äußern. Grammatik: -을 (Zukunft vor Nomen), -을 것 같다 (wohl, ich glaube).`,pages:`S. 257–268`,words:`
계획 | plan | Plan
연극 | play (theater) | Theaterstück
초대권 | complimentary ticket | Freikarte
거절하다 | to refuse | ablehnen
부탁하다 | to ask a favor | um etwas bitten
일이 생기다 | something comes up | etwas dazwischenkommen
구하다 | to look for, get | suchen, besorgen
아직 | yet, still | noch (nicht)
다음 달 | next month | nächsten Monat
그건 | that (thing) | das
미안하다 | to be sorry | leid tun
약속을 취소하다 | to cancel an appointment | eine Verabredung absagen
`,phrases:`
이번 방학에 특별한 계획이 있어요. | I have special plans this vacation. | Diese Ferien habe ich besondere Pläne.
이번 주말에는 친구와 연극 공연을 볼 거예요. | This weekend I'll see a play with a friend. | Am Wochenende sehe ich mit einem Freund ein Theaterstück.
우리 오늘 같이 꽃을 구경하러 갈래요? | Do you want to go see the flowers today? | Wollen wir heute zusammen die Blumen anschauen?
친구에게 받은 초대권으로 공연을 봤어요. | I saw the show with a free ticket from a friend. | Mit der Freikarte von einem Freund habe ich die Aufführung gesehen.
친구가 저의 부탁을 거절해서 섭섭했어요. | My friend refused my request, so I was disappointed. | Mein Freund hat meine Bitte abgelehnt, das war schade.
친구에게 부탁했어요. | I asked a friend for a favor. | Ich habe einen Freund um einen Gefallen gebeten.
내일은 시간이 없지만 오늘은 시간이 있어요. | I don't have time tomorrow, but I do today. | Morgen habe ich keine Zeit, aber heute schon.
일이 생겨서 약속 시간을 바꾸었어요. | Something came up, so I changed the appointment time. | Es ist etwas dazwischengekommen, deshalb habe ich die Zeit verschoben.
수요일에 시험이 있는데 우리 주말에 놀까요? | I have an exam on Wednesday – shall we hang out on the weekend? | Mittwoch habe ich eine Prüfung – sollen wir am Wochenende etwas machen?
토요일에 친구와 약속이 있어요. | I have plans with a friend on Saturday. | Am Samstag bin ich mit einem Freund verabredet.
이번 주말에 볼 영화를 예매했어요? | Did you book the movie we'll see this weekend? | Hast du den Film für dieses Wochenende gebucht?
네. 토요일 4시 영화로 예매했어요. | Yes. I booked the 4 o'clock movie on Saturday. | Ja, für Samstag 16 Uhr.
다음 달에 이사 갈 집을 구했어요? | Have you found the house you'll move to next month? | Hast du die Wohnung für den Umzug nächsten Monat gefunden?
아니요. 좋은 집이 없어서 아직 못 구했어요. | No. There were no good houses, so I haven't found one yet. | Nein, es gab nichts Gutes, ich habe noch keine gefunden.
이번 일요일은 좀 어려울 것 같아요. | This Sunday will probably be difficult. | Diesen Sonntag wird es wohl schwierig.
내일 비가 올 것 같아요. | I think it will rain tomorrow. | Morgen regnet es wohl.
미안해요. 그날은 약속이 있어서 못 갈 것 같아요. | Sorry, I have plans that day, so I probably can't go. | Tut mir leid, an dem Tag bin ich verabredet und kann wohl nicht.
`,grammar:[{title:`-을 / -ㄹ vor Nomen – Zukunft (der/die/das ich … werde)`,explanation:`
Für **Zukünftiges oder Geplantes** vor einem Nomen nimmst du **-을/ㄹ**:
- 이번 주말에 **볼** 영화 = der Film, den wir am Wochenende sehen werden
- 이사 **갈** 집 = die Wohnung, in die ich ziehen werde
- **할** 일이 많아요 = Ich habe viel zu tun („viel Arbeit, die zu tun ist“)

Überblick für Verben vor Nomen: **본** (gesehen) · **보는** (sehe gerade) · **볼** (werde sehen).
Form: mit Batchim **-을**, ohne **-ㄹ**, Stamm auf ㄹ: bleibt (살 집, 만들 음식).`,rules:`
mit Batchim | -을 | 먹다 → 먹을 · 읽다 → 읽을 책
ohne Batchim | -ㄹ | 만나다 → 만날 · 보다 → 볼 영화 · 하다 → 할 일
Stamm auf ㄹ | ㄹ | 살다 → 살 집 · 만들다 → 만들 음식
Vergleich | 본 · 보는 · 볼 | gesehen · sehe gerade · werde sehen`,examples:`
이번 주말에 볼 영화를 예매했어요? | Did you book the movie for this weekend? | Hast du den Film fürs Wochenende gebucht?
다음 달에 이사 갈 집을 구했어요? | Have you found the house you'll move into? | Hast du die neue Wohnung gefunden?
오늘은 할 일이 많아요. | I have a lot to do today. | Heute habe ich viel zu tun.`,drills:`
이번 주말에 ___ 영화를 예매했어요. (보다) | 볼 | 본,보는,봤을 | Ich habe den Film fürs Wochenende gebucht.
다음 달에 이사 ___ 집을 구했어요? (가다) | 갈 | 간,가는,가을 | Hast du die Wohnung für nächsten Monat gefunden?
오늘은 ___ 일이 많아요. (하다) | 할 | 한,하는,하을 | Heute habe ich viel zu tun.
내일 파티에서 ___ 음식을 샀어요. (먹다) | 먹을 | 먹은,먹는,먹ㄹ | Ich habe das Essen für die Party morgen gekauft.`,mistakes:`
내일 보는 영화 (Plan) | 내일 볼 영화 | Zukunft → 을/ㄹ
살을 집 | 살 집 | ㄹ-Stamm bleibt`},{title:`-을 것 같다 – wohl, wahrscheinlich, ich glaube`,explanation:`
**-을 것 같다** = **Vermutung**: „wird wohl …“, „ich glaube, …“ – und eine **höfliche, weiche Art**, Nein zu sagen:
- 내일 비가 올 **것 같아요**. = Morgen regnet es wohl.
- 이번 일요일은 좀 어려울 **것 같아요**. = Diesen Sonntag wird es wohl schwierig. (= höfliche Absage)

Zeitformen der Vermutung:
- **-은 것 같다**: Vergangenheit (Verb) – 비가 온 것 같아요 (es hat wohl geregnet)
- **-는 것 같다**: jetzt (Verb) – 비가 오는 것 같아요 (es regnet wohl gerade)
- **-을 것 같다**: Zukunft / allgemeine Vermutung – 비가 올 것 같아요
Unregelmäßig: 어렵다 → **어려울** 것 같아요.`,rules:`
mit Batchim | -을 것 같다 | 먹다 → 먹을 것 같아요 · 많다 → 많을 것 같아요
ohne Batchim | -ㄹ 것 같다 | 오다 → 올 것 같아요 · 가다 → 갈 것 같아요
ㅂ-unregelmäßig | -울 것 같다 | 어렵다 → 어려울 것 같아요 · 춥다 → 추울 것 같아요
jetzt / vorbei (Verb) | -는 / -은 것 같다 | 오는 것 같아요 · 온 것 같아요`,examples:`
이번 일요일은 좀 어려울 것 같아요. | This Sunday will probably be difficult. | Diesen Sonntag wird es wohl schwierig.
내일 비가 올 것 같아요. | I think it will rain tomorrow. | Morgen regnet es wohl.
그날은 약속이 있어서 못 갈 것 같아요. | I have plans that day, so I probably can't go. | An dem Tag bin ich verabredet und kann wohl nicht.`,drills:`
이번 일요일은 좀 ___ 것 같아요. (어렵다) | 어려울 | 어렵을,어려운,어려워 | Diesen Sonntag wird es wohl schwierig.
하늘이 흐려요. 내일 비가 ___ 것 같아요. (오다) | 올 | 오을,온,와 | Der Himmel ist grau. Morgen regnet es wohl.
그날은 약속이 있어서 못 ___ 같아요. | 갈 것 | 가는 것,갈 거,가을 것 | An dem Tag kann ich wohl nicht.
이 음식은 좀 ___ 것 같아요. (맵다) | 매울 | 맵을,매운것,매워 | Das Essen ist wohl etwas scharf.`,mistakes:`
어렵을 것 같아요 | 어려울 것 같아요 | ㅂ → 우
안 가요 (direkte Absage) | 못 갈 것 같아요 | höflicher mit -을 것 같다`}]})],_=[m({id:`k3-01`,number:1,book:a,title:`약속 시간에 늦으면 안 돼요`,titleDe:`Man darf nicht zu spät kommen`,goal:`Vereine und Treffen: beitreten, Regeln verstehen, Treffen ankündigen. Grammatik: -으려면 (wenn man … will), -으면 되다 / 안 되다 (es reicht / man darf nicht), 으로부터 (von).`,pages:`3A, S. 19–38`,words:`
동아리 | club (school) | AG, Uni-Club
동창회 | alumni reunion | Klassentreffen
동호회 | hobby club | Verein, Hobbygruppe
송별회 | farewell party | Abschiedsfeier
신입 회원 | new member | neues Mitglied
환영회 | welcome party | Willkommensfeier
회장 | president (of a club) | Vorsitzende/r
가입하다 | to join | beitreten
각자 | each person | jeder (für sich)
명단 | list (of names) | Namensliste
공지하다 | to announce | bekanntgeben
출발하다 | to depart | losfahren, aufbrechen
모집하다 | to recruit | anwerben, suchen
신청서 | application form | Antragsformular
정기적 | regular | regelmäßig
활동 | activity | Aktivität
회비 | membership fee | Mitgliedsbeitrag
참여하다 | to participate | teilnehmen
연락처 | contact information | Kontaktdaten
환불하다 | to refund | (Geld) zurückgeben
영수증 | receipt | Quittung
짐 | luggage | Gepäck
떠들다 | to make noise | Lärm machen
`,phrases:`
우리 동아리는 한국 전통 노래를 배우는 동아리예요. | Our club learns traditional Korean songs. | Unser Club lernt traditionelle koreanische Lieder.
고등학교 동창회에서 오랜만에 선생님을 만났어요. | I met my teacher at my high school reunion after a long time. | Beim Klassentreffen habe ich nach langer Zeit meinen Lehrer getroffen.
요즘 주말마다 스키 동호회 사람들과 스키를 타요. | These days I ski with my ski club every weekend. | Zurzeit fahre ich jedes Wochenende mit meinem Skiverein Ski.
다음 달에 고향에 돌아가는 친구에게 송별회를 해 줬어요. | We had a farewell party for a friend going home next month. | Wir haben eine Abschiedsfeier für einen Freund gemacht, der nächsten Monat nach Hause geht.
우리는 동창회 회장으로 정우를 뽑았어요. | We chose Jeongu as reunion president. | Wir haben Jeongu zum Vorsitzenden gewählt.
이 모임에 가입을 하려면 어떻게 해야 해요? | What do I have to do to join this group? | Was muss ich tun, um dieser Gruppe beizutreten?
내일 점심 식사는 각자 준비해서 오세요. | Bring your own lunch tomorrow. | Bringt morgen jeder sein eigenes Mittagessen mit.
동아리 회원 명단에서 자신의 이름을 확인하세요. | Check your name on the member list. | Prüft euren Namen auf der Mitgliederliste.
선생님께서 시험 일정을 공지해 주셨어요. | The teacher announced the exam schedule. | Die Lehrerin hat den Prüfungsplan bekanntgegeben.
동아리에 들어오고 싶은 분은 신청서에 이름과 연락처를 써 주세요. | If you want to join, write your name and contact info on the form. | Wer mitmachen will, trägt Namen und Kontakt ins Formular ein.
우리 동아리는 한 달에 한 번 정기적으로 모임을 해요. | Our club meets regularly once a month. | Unser Club trifft sich regelmäßig einmal im Monat.
앞으로 동호회 활동에 열심히 참여해 주세요. | Please take an active part in club activities. | Macht bitte fleißig bei den Vereinsaktivitäten mit.
우리 모임의 회비는 30,000원입니다. | Our membership fee is 30,000 won. | Der Mitgliedsbeitrag beträgt 30.000 Won.
수업 시간에 지각하지 않으려면 7시에 일어나야 해요. | To not be late for class, I have to get up at 7. | Um nicht zu spät zu kommen, muss ich um 7 aufstehen.
옷을 환불하려면 영수증을 가지고 오세요. | To get a refund, bring the receipt. | Für eine Rückerstattung bringen Sie bitte die Quittung mit.
숙제는 이메일로 보내면 돼요. | You can just send the homework by email. | Die Hausaufgabe kannst du einfach per Mail schicken.
쓰레기는 저쪽에 있는 쓰레기장에 버리시면 됩니다. | Just throw the trash in the bin over there. | Den Müll einfach dort drüben wegwerfen.
약속 시간에 늦으면 안 돼요. | You mustn't be late for appointments. | Man darf nicht zu spät kommen.
여기는 공부를 하는 곳이니까 떠들면 안 됩니다. | This is a place to study, so no noise. | Hier wird gelernt, also bitte keinen Lärm.
친구로부터 편지를 받았어요. | I received a letter from a friend. | Ich habe einen Brief von einem Freund bekommen.
`,grammar:[{title:`-으려면 / -려면 – wenn man … will`,explanation:`
**-으려면** = „**wenn** man … **will/möchte**“: Der erste Teil nennt ein Ziel, der zweite, was dafür nötig ist.
- 가입하**려면** 어떻게 해야 해요? = Was muss ich tun, wenn ich beitreten will?
- 지각하지 않**으려면** 7시에 일어나야 해요. = Um nicht zu spät zu kommen, muss ich um 7 aufstehen.

Danach kommt oft **-아/어야 하다/되다** (müssen), eine Aufforderung (-으세요) oder **필요하다**.
Aufbau: -으려고 (Absicht, Band 1) + -면 (wenn). Form: mit Batchim **-으려면**, ohne/ㄹ **-려면** (살려면).`,rules:`
mit Batchim | -으려면 | 먹다 → 먹으려면 · 찾다 → 찾으려면
ohne Batchim | -려면 | 오다 → 오려면 · 가입하다 → 가입하려면 · 환불하다 → 환불하려면
Stamm auf ㄹ | -려면 | 살다 → 살려면 · 만들다 → 만들려면`,examples:`
이 모임에 가입을 하려면 어떻게 해야 해요? | What do I have to do to join this group? | Was muss ich tun, um beizutreten?
수업 시간에 지각하지 않으려면 7시에 일어나야 해요. | To not be late I have to get up at 7. | Um nicht zu spät zu kommen, muss ich um 7 aufstehen.
다른 사람들과 함께 살려면 규칙을 잘 지켜야 합니다. | To live with others you have to keep the rules. | Wer mit anderen zusammenlebt, muss sich an Regeln halten.`,drills:`
옷을 ___ 영수증을 가지고 오세요. (환불하다) | 환불하려면 | 환불하으려면,환불하면,환불하려고 | Für eine Rückerstattung bringen Sie die Quittung mit.
여기 있는 짐을 모두 ___ 큰 가방이 필요해요. (담다) | 담으려면 | 담려면,담으면,담으려고 | Um das ganze Gepäck einzupacken, braucht man eine große Tasche.
약속 시간에 늦지 ___ 지금 출발해야 해요. | 않으려면 | 않려면,않으면,말려면 | Um nicht zu spät zu kommen, müssen wir jetzt los.
다른 사람들과 함께 ___ 규칙을 지켜야 합니다. (살다) | 살려면 | 살으려면,사려면,살면 | Wer mit anderen lebt, muss Regeln einhalten.`,mistakes:`
담려면 | 담으려면 | mit Batchim → 으려면
가입하려면 갈 거예요 | 가입하려면 신청서를 써야 해요 | danach: was nötig ist`},{title:`-으면 되다 / -으면 안 되다 – es reicht, wenn … / man darf nicht`,explanation:`
Zwei sehr häufige Ausdrücke:
- **-으면 되다** = „es reicht / man muss nur …“ (Lösung, Erlaubnis): 이메일로 보내**면 돼요**. = Schick es einfach per Mail.
- **-으면 안 되다** = „man darf nicht …“ (Verbot): 늦**으면 안 돼요**. = Man darf nicht zu spät kommen.

Form wie -으면: mit Batchim **-으면**, ohne/ㄹ **-면**. Gegenstück zu -으면 안 되다 ist **-아/어도 되다** (Band 2, 16과).`,rules:`
mit Batchim | -으면 되다/안 되다 | 먹다 → 먹으면 돼요 · 늦다 → 늦으면 안 돼요
ohne Batchim | -면 되다/안 되다 | 보내다 → 보내면 돼요 · 떠들다 → 떠들면 안 돼요
höflich | -으시면 됩니다 | 버리시면 됩니다 · 오시면 됩니다`,examples:`
숙제는 이메일로 보내면 돼요. | Just send the homework by email. | Die Hausaufgabe einfach per Mail schicken.
약속 시간에 늦으면 안 돼요. | You mustn't be late. | Man darf nicht zu spät kommen.
여기는 공부를 하는 곳이니까 떠들면 안 됩니다. | No noise here – it's for studying. | Hier wird gelernt, also kein Lärm.`,drills:`
숙제는 이메일로 ___. (보내다) | 보내면 돼요 | 보내도 돼요요,보내면 되요,보내으면 돼요 | Die Hausaufgabe einfach per Mail schicken.
약속 시간에 늦___ 안 돼요. | 으면 | 면,어도,고 | Man darf nicht zu spät kommen.
여기는 도서관이니까 떠들___ 안 됩니다. | 면 | 으면,어도,고 | Hier ist die Bibliothek, kein Lärm.
쓰레기는 저쪽에 버리시___ 됩니다. | 면 | 으면,어서,고 | Den Müll einfach dort drüben wegwerfen.
수업 시간에 휴대폰을 ___ 안 돼요. (쓰다) | 쓰면 | 써면,쓰으면,써도 | Im Unterricht darf man das Handy nicht benutzen.`,mistakes:`
늦어도 안 돼요 | 늦으면 안 돼요 | Verbot = -으면 안 되다
보내면 되요 | 보내면 돼요 | 되 + 어요 = 돼요`},{title:`N으로부터 / N로부터 – von (Herkunft, schriftlich)`,explanation:`
**(으)로부터** = „**von** …“ – Herkunft oder Ausgangspunkt, eher **schriftlich**:
- 친구**로부터** 편지를 받았어요. = Ich habe einen Brief von einem Freund bekommen.
- 회사**로부터** 연락이 왔어요. = Die Firma hat sich gemeldet.
Im Gespräch sagt man meist **한테서/에게서** (Personen) oder **에서** (Orte).
Form: nach Batchim **으로부터**, nach Vokal und ㄹ **로부터**.`,rules:`
nach Batchim | 으로부터 | 선생님으로부터 · 정부로부터
nach Vokal / ㄹ | 로부터 | 친구로부터 · 회사로부터 · 서울로부터`,examples:`
친구로부터 편지를 받았어요. | I received a letter from a friend. | Ich habe einen Brief von einem Freund bekommen.
회사로부터 연락이 왔어요. | I heard from the company. | Die Firma hat sich gemeldet.
선생님으로부터 칭찬을 들었어요. | I was praised by the teacher. | Die Lehrerin hat mich gelobt.`,drills:`
친구___ 편지를 받았어요. | 로부터 | 으로부터,에게로,부터로 | Ich habe einen Brief von einem Freund bekommen.
선생님___ 칭찬을 들었어요. | 으로부터 | 로부터,께로,에게로 | Die Lehrerin hat mich gelobt.
회사___ 연락이 왔어요. | 로부터 | 으로부터,에게로,한테로 | Die Firma hat sich gemeldet.`,mistakes:`
친구으로부터 | 친구로부터 | nach Vokal → 로부터`}]}),m({id:`k3-02`,number:2,book:a,title:`어제 친구를 우연히 기차역에서 만났어요`,titleDe:`Gestern habe ich zufällig einen Freund am Bahnhof getroffen`,goal:`Begegnungen und Erinnerungen erzählen. Grammatik: -어도 (auch wenn), -잖아요 (… doch!), -고 싶어 하다 (er/sie möchte).`,pages:`3A, S. 39–58`,words:`
만남 | meeting, encounter | Begegnung
소개팅 | blind date | Blind Date
첫인상 | first impression | erster Eindruck
우연히 | by chance | zufällig
실수하다 | to make a mistake | einen Fehler machen
고생하다 | to have a hard time | sich abmühen, schwere Zeiten haben
기념하다 | to commemorate | feiern, gedenken
담기다 | to be contained | enthalten sein
떠오르다 | to come to mind | einfallen, auftauchen
똑똑히 | clearly | deutlich, genau
소중하다 | to be precious | kostbar sein
순간 | moment | Moment
영원히 | forever | für immer
우정 | friendship | Freundschaft
인생 | life | Leben
반하다 | to fall for | sich verlieben
당황하다 | to be flustered | verlegen, durcheinander sein
첫눈에 | at first sight | auf den ersten Blick
연인 | lovers, couple | Liebespaar
선풍기 | electric fan | Ventilator
공휴일 | public holiday | Feiertag
`,phrases:`
대한 씨와 미카 씨는 3년 전에 결혼했어요. | Daehan and Mika married three years ago. | Daehan und Mika haben vor drei Jahren geheiratet.
저는 리사와의 첫 만남을 잊을 수 없어요. | I can't forget my first meeting with Lisa. | Ich kann meine erste Begegnung mit Lisa nicht vergessen.
저는 소개팅에서 지금의 여자 친구를 만났어요. | I met my current girlfriend on a blind date. | Ich habe meine jetzige Freundin bei einem Blind Date kennengelernt.
첫인상이 좋아서 더 만나 보려고 해요. | The first impression was good, so I'll meet her again. | Der erste Eindruck war gut, ich will sie wiedersehen.
어제 친구를 우연히 기차역에서 만났어요. | Yesterday I met a friend by chance at the station. | Gestern habe ich zufällig einen Freund am Bahnhof getroffen.
우리 부모님께서는 젊었을 때 고생을 많이 하셨어요. | My parents had a hard time when they were young. | Meine Eltern hatten es in jungen Jahren schwer.
결혼 10주년 기념으로 여행을 다녀왔어요. | We traveled to celebrate our 10th anniversary. | Zum 10. Hochzeitstag haben wir eine Reise gemacht.
추억이 담긴 물건은 버리기가 어려워요. | It's hard to throw away things full of memories. | Dinge voller Erinnerungen wirft man schwer weg.
오랜만에 학교에 오니까 고등학교 때 추억들이 떠오르네요. | Coming back to school brings back high school memories. | Zurück an der Schule kommen Erinnerungen an die Oberschulzeit hoch.
저는 그 말을 아직도 똑똑히 기억하고 있어요. | I still remember those words clearly. | Ich erinnere mich noch genau an diese Worte.
이 사진에는 우리 가족의 소중한 기억이 담겨 있어요. | This photo holds precious family memories. | In diesem Foto stecken wertvolle Familienerinnerungen.
우리의 아름다운 추억을 영원히 기억할게요. | I'll remember our beautiful memories forever. | Ich werde unsere schönen Erinnerungen nie vergessen.
친구들과의 우정은 무엇보다도 소중한 거예요. | Friendship is more precious than anything. | Freundschaft ist wertvoller als alles andere.
그 사람에게 첫눈에 반해서 전화번호를 물어봤어요. | I fell for him at first sight and asked for his number. | Ich habe mich auf den ersten Blick verliebt und nach der Nummer gefragt.
오랜 시간이 지나도 여자 친구를 처음 만난 순간은 똑똑히 기억나요. | Even after a long time I clearly remember the moment I met her. | Auch nach langer Zeit erinnere ich mich genau an unser erstes Treffen.
선풍기를 틀어도 시원하지 않아요. | Even with the fan on, it isn't cool. | Selbst mit Ventilator ist es nicht kühl.
이 시간에는 길이 많이 막히잖아. 지하철을 타는 게 좋겠어. | Traffic is bad at this hour, you know. Better take the subway. | Um diese Zeit ist doch Stau. Nimm lieber die U-Bahn.
오늘은 주말이잖아요. | It's the weekend today, you know. | Heute ist doch Wochenende.
사비나 씨는 한국 전통문화를 체험하고 싶어 해요. | Sabina wants to experience traditional Korean culture. | Sabina möchte die traditionelle koreanische Kultur erleben.
대한 씨가 야구를 보고 싶어 해서 야구장에 같이 갈 거예요. | Daehan wants to see baseball, so we'll go to the stadium. | Daehan will Baseball sehen, also gehen wir ins Stadion.
`,grammar:[{title:`-아/어도 – auch wenn, selbst wenn`,explanation:`
**-아/어도** = „**auch wenn** …“, „**selbst wenn** …“, „obwohl …“: Das Ergebnis tritt **trotzdem** (nicht) ein.
- 선풍기를 틀**어도** 시원하지 않아요. = Selbst mit Ventilator ist es nicht kühl.
- 오랜 시간이 지나**도** 기억나요. = Auch nach langer Zeit erinnere ich mich.
- Verstärkt mit **아무리** (wie sehr auch): **아무리** 비싸**도** 살 거예요.

Form = -아/어-Form + **도**: 가**도**, 먹어**도**, 해**도**, 추워**도**. Nomen: **이어도/여도** (학생이어도), im Gespräch oft **이라도**.`,rules:`
ㅏ / ㅗ | -아도 | 많다 → 많아도 · 가다 → 가도 · 오다 → 와도
andere Vokale | -어도 | 먹다 → 먹어도 · 틀다 → 틀어도 · 지나다 → 지나도
하다 | 해도 | 공부하다 → 공부해도 · 운동하다 → 운동해도
mit 아무리 | 아무리 … -아/어도 | 아무리 비싸도 · 아무리 바빠도`,examples:`
선풍기를 틀어도 시원하지 않아요. | Even with the fan on, it isn't cool. | Selbst mit Ventilator ist es nicht kühl.
오랜 시간이 지나도 그 순간은 똑똑히 기억나요. | Even after a long time I clearly remember that moment. | Auch nach langer Zeit erinnere ich mich genau.
아무리 비싸도 그 카메라를 살 거예요. | No matter how expensive, I'll buy that camera. | Egal wie teuer, ich kaufe die Kamera.`,drills:`
선풍기를 ___ 시원하지 않아요. (틀다) | 틀어도 | 틀아도,틀도,틀면 | Selbst mit Ventilator ist es nicht kühl.
오랜 시간이 ___ 그 순간은 기억나요. (지나다) | 지나도 | 지나어도,지난도,지나서 | Auch nach langer Zeit erinnere ich mich an den Moment.
아무리 ___ 그 카메라를 살 거예요. (비싸다) | 비싸도 | 비싸어도,비쌌도,비싸면 | Egal wie teuer, ich kaufe die Kamera.
지금은 빨리 ___ 늦을 것 같아요. (뛰어가다) | 뛰어가도 | 뛰어가어도,뛰어갔도,뛰어가면 | Auch wenn wir jetzt rennen, kommen wir wohl zu spät.`,mistakes:`
틀으도 | 틀어도 | -아/어-Form + 도
아무리 비싸면 | 아무리 비싸도 | 아무리 → -아/어도`},{title:`-잖아요 – … doch (bekannte Tatsache)`,explanation:`
**-잖아요** erinnert den anderen an etwas, das er **eigentlich weiß** – oder korrigiert ihn sanft: „… doch!“, „du weißt doch, …“.
- 오늘은 주말이**잖아요**. = Heute ist doch Wochenende.
- 다음 주에 시험이 있**잖아요**. = Nächste Woche ist doch Prüfung.
- Unter Freunden: **-잖아**.
Vorsicht: Gegenüber Höhergestellten kann es belehrend klingen.
Form: Stamm + **잖아요**; Nomen + **이잖아요**; Vergangenheit **-았/었잖아요**.`,rules:`
Verb / Adjektiv | -잖아요 | 막히다 → 막히잖아요 · 있다 → 있잖아요
Nomen | 이잖아요 / 잖아요 | 주말이잖아요 · 친구잖아요
Vergangenheit | -았/었잖아요 | 말했잖아요 · 갔잖아요`,examples:`
이 시간에는 길이 많이 막히잖아. 지하철을 타는 게 좋겠어. | Traffic is bad at this hour, you know. | Um diese Zeit ist doch Stau.
네. 다음 주에 시험이 있잖아요. | Yes, there's an exam next week, you know. | Ja, nächste Woche ist doch Prüfung.
오늘은 주말이잖아요. 놀러 나왔겠죠. | It's the weekend, after all. They must be out. | Es ist doch Wochenende. Die sind sicher unterwegs.`,drills:`
이 시간에는 길이 많이 막히___. | 잖아요 | 지요요,네요잖,잖아서 | Um diese Zeit ist doch Stau.
다음 주에 시험이 있___. | 잖아요 | 이잖아요,었잖아요요,지마요 | Nächste Woche ist doch Prüfung.
오늘은 주말___. | 이잖아요 | 잖아요이,이잔아요,이었잖요 | Heute ist doch Wochenende.
제가 어제 말___. | 했잖아요 | 하잖았어요,했잔아요,해잖아요었 | Ich habe es dir doch gestern gesagt.`,mistakes:`
주말잖아요 | 주말이잖아요 | nach Batchim → 이잖아요
있잔아요 | 있잖아요 | Schreibweise: 잖`},{title:`-고 싶어 하다 – er/sie möchte`,explanation:`
**-고 싶다** (Band 1) gilt nur für **ich** und **du**. Für **andere Personen** (er, sie, die Eltern …) sagt man **-고 싶어 하다** – weil man ihre Gefühle nur von außen sieht.
- 사비나 씨는 한국 문화를 체험하**고 싶어 해요**. = Sabina möchte die Kultur erleben.
- Genauso bei Gefühlsadjektiven: 좋다 → **좋아하다**, 싫다 → **싫어하다**, 부럽다 → **부러워하다**.`,rules:`
andere Personen | -고 싶어 하다 | 배우다 → 배우고 싶어 해요 · 오다 → 오고 싶어 해요
Vergangenheit | -고 싶어 했어요 | 보고 싶어 했어요`,examples:`
사비나 씨는 한국 전통문화를 체험하고 싶어 해요. | Sabina wants to experience Korean culture. | Sabina möchte die koreanische Kultur erleben.
대한 씨가 야구를 보고 싶어 해서 야구장에 같이 갈 거예요. | Daehan wants to see baseball, so we'll go together. | Daehan will Baseball sehen, also gehen wir mit.
동생이 강아지를 갖고 싶어 해요. | My sibling wants a puppy. | Mein Geschwister will einen Welpen.`,drills:`
사비나 씨가 한국 요리를 배우고 ___. | 싶어 해요 | 싶어요,싶다 해요,싶어 하요 | Sabina möchte koreanisch kochen lernen.
대한 씨가 야구를 ___ 싶어 해요. | 보고 | 봐,보는,볼 | Daehan möchte Baseball sehen.
동생이 강아지를 ___. (갖다) | 갖고 싶어 해요 | 갖고 싶어요요,갖아 싶어 해요,갖고 싶다 해요 | Mein Geschwister will einen Welpen.
부모님께서 한국에 오고 싶어 ___. | 하세요 | 해요세,하시어요,싶으세요 | Meine Eltern möchten nach Korea kommen.`,mistakes:`
친구가 가고 싶어요 | 친구가 가고 싶어 해요 | andere Person → -고 싶어 하다`}]}),m({id:`k3-03`,number:3,book:a,title:`열심히 노력해야 목표를 이룰 수 있어요`,titleDe:`Nur mit Fleiß erreicht man sein Ziel`,goal:`Pläne, Wünsche und Träume; Bedingungen und Gegensätze. Grammatik: -으나 (aber – schriftlich), -아/어야 (nur wenn).`,pages:`3A, S. 59–78`,words:`
규칙적 | regular | regelmäßig
미루다 | to postpone | aufschieben
예정 | plan, schedule | Plan, Vorhaben
짜다 | to make (a plan) | (Plan) aufstellen
기대하다 | to look forward to | sich freuen auf, erwarten
기도하다 | to pray | beten
바라다 | to wish, hope | wünschen, hoffen
빌다 | to wish, pray | wünschen
소원 | wish | Wunsch
이루다 | to achieve | erreichen, verwirklichen
이루어지다 | to come true | in Erfüllung gehen
장래 | future | Zukunft
후회하다 | to regret | bereuen
희망 | hope | Hoffnung
목표 | goal | Ziel
노력하다 | to make an effort | sich bemühen
결과 | result | Ergebnis
일정 | schedule | Zeitplan
우승 | victory, championship | Sieg, Meisterschaft
버릇 | habit | Angewohnheit
고치다 | to fix | ändern, reparieren
놀이 기구 | ride (amusement park) | Fahrgeschäft
`,phrases:`
앞으로는 좀 더 규칙적으로 생활을 하려고 합니다. | From now on I'll live a more regular life. | Ab jetzt will ich regelmäßiger leben.
일을 나중으로 미루는 버릇은 고치는 것이 좋습니다. | It's good to fix the habit of putting things off. | Die Angewohnheit, Dinge aufzuschieben, sollte man ablegen.
후안 씨는 자신이 세운 계획을 잘 지켜요. | Juan sticks to the plans he makes. | Juan hält sich an seine Pläne.
다음 달에 휴가를 떠날 예정이에요. | I'm planning to go on vacation next month. | Nächsten Monat fahre ich in den Urlaub.
휴가 계획은 다 짰어요? | Have you made your vacation plans? | Hast du deinen Urlaub fertig geplant?
이번 시험의 결과가 정말 기대돼요. | I'm really looking forward to the exam results. | Ich bin gespannt auf die Prüfungsergebnisse.
친구가 하루 빨리 낫기를 기도했어요. | I prayed my friend would recover soon. | Ich habe gebetet, dass mein Freund bald gesund wird.
가족들과 행복하게 사는 것이 저의 가장 큰 바람입니다. | My greatest wish is to live happily with my family. | Mein größter Wunsch ist ein glückliches Leben mit der Familie.
올해에는 모두가 건강하시기를 빌어요. | I wish everyone good health this year. | Ich wünsche allen dieses Jahr Gesundheit.
배를 타고 여행을 하는 것이 제 소원이에요. | My wish is to travel by ship. | Mein Wunsch ist eine Schiffsreise.
어려워도 계속 노력하면 소원이 이루어질 거예요. | Even if it's hard, your wish will come true if you keep trying. | Auch wenn es schwer ist – wer dranbleibt, dessen Wunsch geht in Erfüllung.
이번에는 꼭 취직을 하면 좋겠습니다. | I hope I get a job this time. | Diesmal möchte ich unbedingt eine Stelle finden.
나중에 후회하고 싶지 않아서 열심히 노력하고 있어요. | I'm working hard because I don't want regrets later. | Ich strenge mich an, weil ich später nichts bereuen will.
어려운 상황에서는 희망을 잃지 않는 용기가 필요해요. | In hard times you need the courage not to lose hope. | In schweren Zeiten braucht man Mut, die Hoffnung nicht zu verlieren.
우리 팀은 우승을 목표로 연습을 하고 있어요. | Our team is training to win the championship. | Unser Team trainiert mit dem Ziel, Meister zu werden.
도서관에 일찍 가야 좋은 자리를 잡을 수 있어요. | You have to go early to get a good seat in the library. | Nur wer früh kommt, bekommt einen guten Platz in der Bibliothek.
아침을 먹어야 수업 시간에 열심히 공부할 수 있어요. | Only if you eat breakfast can you study well in class. | Nur mit Frühstück kann man im Unterricht gut lernen.
열심히 노력해야 목표를 이룰 수 있어요. | Only with hard work can you reach your goal. | Nur mit Fleiß erreicht man sein Ziel.
이 놀이 기구는 키가 130cm 이상이어야 탈 수 있어요. | You must be at least 130 cm to ride this. | Für dieses Fahrgeschäft muss man mindestens 130 cm groß sein.
노력했으나 결과가 좋지 않았다. | I tried, but the result wasn't good. | Ich habe mich bemüht, aber das Ergebnis war nicht gut.
`,grammar:[{title:`-으나 / -나 – aber (schriftlich, förmlich)`,explanation:`
**-으나** = „**aber**“, „jedoch“ – wie **-지만**, aber **schriftlicher und förmlicher** (Texte, Berichte, Reden).
- 노력했**으나** 결과가 좋지 않았다. = Ich habe mich bemüht, doch das Ergebnis war nicht gut.
- 비가 오**나** 경기는 계속됩니다. = Es regnet, doch das Spiel geht weiter.
Form: mit Batchim **-으나**, ohne Batchim und ㄹ **-나** (가나, 사나). Vergangenheit: **-았/었으나**.`,rules:`
mit Batchim | -으나 | 먹다 → 먹으나 · 좋다 → 좋으나 · 있다 → 있으나
ohne Batchim / ㄹ | -나 | 오다 → 오나 · 비싸다 → 비싸나 · 살다 → 사나
Vergangenheit | -았/었으나 | 했으나 · 노력했으나`,examples:`
노력했으나 결과가 좋지 않았다. | I tried, but the result wasn't good. | Ich habe mich bemüht, doch das Ergebnis war nicht gut.
이 식당은 음식이 맛있으나 가격이 비싸다. | The food is good but expensive. | Das Essen hier ist gut, aber teuer.
비가 오나 경기는 계속됩니다. | It's raining, but the game continues. | Es regnet, doch das Spiel geht weiter.`,drills:`
열심히 ___ 결과가 좋지 않았다. (노력했다) | 노력했으나 | 노력했나,노력하으나,노력했지만으나 | Ich habe mich bemüht, aber das Ergebnis war nicht gut.
이 식당은 음식이 맛있___ 가격이 비싸다. | 으나 | 나,어도,고 | Das Essen ist gut, aber teuer.
비가 오___ 경기는 계속됩니다. | 나 | 으나,아서,니까 | Es regnet, doch das Spiel geht weiter.
그 방법은 좋___ 시간이 많이 걸린다. | 으나 | 나,은데요,아서 | Die Methode ist gut, kostet aber viel Zeit.`,mistakes:`
오으나 | 오나 | ohne Batchim → 나
(im lockeren Gespräch) 맛있으나 비싸요 | 맛있지만 비싸요 | im Gespräch lieber -지만`},{title:`-아/어야 – nur wenn, erst wenn`,explanation:`
**-아/어야** = „**nur wenn** …“, „**erst wenn** …“: Der erste Teil ist eine **notwendige Bedingung**.
- 열심히 노력**해야** 목표를 이룰 수 있어요. = Nur wer sich anstrengt, erreicht sein Ziel.
- 일찍 가**야** 좋은 자리를 잡을 수 있어요. = Nur wer früh geht, bekommt einen guten Platz.
Oft danach **-을 수 있다**. Nomen: **이어야/여야** (130cm 이상**이어야**).
Verwandt: **-아/어야 하다/되다** (müssen, Band 1).`,rules:`
ㅏ / ㅗ | -아야 | 가다 → 가야 · 오다 → 와야
andere Vokale | -어야 | 먹다 → 먹어야 · 있다 → 있어야
하다 | 해야 | 공부하다 → 공부해야 · 노력하다 → 노력해야
Nomen | 이어야 / 여야 | 이상이어야 · 학생이어야`,examples:`
열심히 노력해야 목표를 이룰 수 있어요. | Only with hard work can you reach your goal. | Nur mit Fleiß erreicht man sein Ziel.
아침을 먹어야 수업 시간에 열심히 공부할 수 있어요. | Only with breakfast can you study well. | Nur mit Frühstück kann man gut lernen.
키가 130cm 이상이어야 탈 수 있어요. | You must be at least 130 cm to ride. | Man muss mindestens 130 cm groß sein.`,drills:`
열심히 ___ 목표를 이룰 수 있어요. (노력하다) | 노력해야 | 노력하야,노력하면야,노력해서 | Nur wer sich anstrengt, erreicht sein Ziel.
도서관에 일찍 ___ 좋은 자리를 잡을 수 있어요. (가다) | 가야 | 가어야,가서,가면 | Nur wer früh geht, bekommt einen guten Platz.
아침을 ___ 수업 시간에 공부할 수 있어요. (먹다) | 먹어야 | 먹아야,먹으면,먹어서 | Nur mit Frühstück kann man im Unterricht gut lernen.
키가 130cm 이상___ 탈 수 있어요. | 이어야 | 여야,이야,해야 | Man muss mindestens 130 cm groß sein.`,mistakes:`
노력하면 목표를 이룰 수 있어요 (Bedingung betonen) | 노력해야 목표를 이룰 수 있어요 | „nur wenn“ → -아/어야`}]}),m({id:`k3-04`,number:4,book:a,title:`꾸준히 운동을 하면 건강해져요`,titleDe:`Wer regelmäßig Sport macht, wird gesund`,goal:`Sich weiterbilden, Fähigkeiten und Veränderungen beschreiben, im Schreibstil (반말 der Schriftsprache) schreiben. Grammatik: -는다 (Schriftsprache), -아/어지다 (werden).`,pages:`3A, S. 79–98`,words:`
자기 계발 | self-improvement | Selbstverbesserung
익숙하다 | to be used to | vertraut sein, gewohnt sein
전문적 | professional | professionell, fachlich
직접 | directly, oneself | selbst, direkt
비누 | soap | Seife
취향 | taste, preference | Geschmack, Vorliebe
특기 | special skill | besondere Fähigkeit
살리다 | to make use of | nutzen, zur Geltung bringen
결심하다 | to decide, resolve | sich vornehmen
실력 | ability, skill | Können, Fähigkeiten
동영상 | video | Video
익히다 | to learn, master | sich aneignen
부러워하다 | to envy | beneiden
쌓다 | to build up | aufbauen, sammeln
정확하다 | to be accurate | genau sein
발음 | pronunciation | Aussprache
꾸준히 | steadily | beständig, regelmäßig
멀미 | motion sickness | Reiseübelkeit
심하다 | to be severe | heftig, schlimm sein
끝내다 | to finish | beenden
`,phrases:`
후안 씨는 아직 운전에 익숙하지 않아요. | Juan isn't used to driving yet. | Juan ist das Autofahren noch nicht gewohnt.
리사 씨는 사진을 전문적으로 배우고 있어요. | Lisa is learning photography professionally. | Lisa lernt professionell Fotografie.
이건 제가 직접 만든 비누예요. 한번 써 보세요. | I made this soap myself. Try it. | Diese Seife habe ich selbst gemacht. Probier sie mal.
친구와 취향이 비슷해서 쉽게 친해졌어요. | We have similar tastes, so we became close quickly. | Wir haben einen ähnlichen Geschmack und wurden schnell Freunde.
선미는 노래를 잘하는 특기를 살려서 가수가 됐어요. | Seonmi used her singing talent and became a singer. | Seonmi hat ihr Gesangstalent genutzt und ist Sängerin geworden.
매일 자기 전에 30분씩 책을 읽기로 결심했어요. | I resolved to read 30 minutes every night before bed. | Ich habe mir vorgenommen, jeden Abend 30 Minuten zu lesen.
여름 방학에도 학원에 다니면서 외국어 실력을 쌓았어요. | I built my language skills at a language school over summer. | Im Sommer habe ich in der Sprachschule meine Fremdsprachenkenntnisse ausgebaut.
리사는 매일 한국 뉴스를 따라 하면서 정확한 한국어 발음을 익혔어요. | Lisa mastered accurate Korean pronunciation by shadowing the news daily. | Lisa hat durch tägliches Nachsprechen der Nachrichten eine genaue Aussprache gelernt.
미카 씨는 한국에 오래 살아서 한국어로 말하는 것이 익숙해요. | Mika lived in Korea long, so she's used to speaking Korean. | Mika hat lange in Korea gelebt und ist ans Koreanischsprechen gewöhnt.
나는 주말에 인터넷으로 수업을 듣는다. | I take classes online on weekends. | Am Wochenende nehme ich online an Kursen teil.
그 배우는 연기를 잘해서 인기가 많다. | That actor acts well, so he's popular. | Der Schauspieler spielt gut und ist beliebt.
지난 주말에 도서관에서 공부를 했다. | Last weekend I studied in the library. | Letztes Wochenende habe ich in der Bibliothek gelernt.
방학을 하면 부산으로 여행을 갈 것이다. | When vacation starts I'll travel to Busan. | In den Ferien werde ich nach Busan reisen.
동생은 멀미가 심해서 배를 잘 타지 않는다. | My sibling gets bad motion sickness and rarely takes boats. | Mein Geschwister wird leicht seekrank und fährt kaum Schiff.
꾸준히 운동을 하면 건강해져요. | If you exercise regularly, you become healthy. | Wer regelmäßig Sport macht, wird gesund.
한국어 실력이 많이 좋아졌어요. | My Korean has improved a lot. | Mein Koreanisch ist viel besser geworden.
날씨가 점점 따뜻해져요. | The weather is getting warmer. | Es wird immer wärmer.
`,grammar:[{title:`-는다 / -ㄴ다 / -다 – Schriftsprache und Tagebuch (반말-Grundform)`,explanation:`
Diese Endung brauchst du für **Texte**: Tagebuch, Aufsätze, Zeitungen – und für den **TOPIK-II-Schreibteil**! Sie ist neutral (nicht unhöflich), weil sie keinen bestimmten Leser anspricht. Im Gespräch klingt sie dagegen sehr herablassend.

**Präsens**:
- **Verb** mit Batchim **-는다**: 먹**는다**; ohne Batchim **-ㄴ다**: 간다, 온다; ㄹ fällt weg: 살다 → **산다**
- **Adjektiv**: Grundform **-다**: 크**다**, 바쁘**다**
- **Nomen**: **이다** (학생이다, 의사다)
**Vergangenheit**: **-았/었다** (했다, 먹었다). **Zukunft**: **-을 것이다** (갈 것이다).
**Verneinung**: Verb **-지 않는다**, Adjektiv **-지 않다**.`,rules:`
Verb mit Batchim | -는다 | 먹다 → 먹는다 · 읽다 → 읽는다 · 듣다 → 듣는다
Verb ohne Batchim | -ㄴ다 | 오다 → 온다 · 가다 → 간다 · 하다 → 한다
Verb auf ㄹ | ㄹ weg + ㄴ다 | 살다 → 산다 · 만들다 → 만든다
Adjektiv | -다 | 작다 → 작다 · 크다 → 크다 · 바쁘다 → 바쁘다
Vergangenheit / Zukunft | -았/었다 · -을 것이다 | 했다 · 먹었다 · 갈 것이다`,examples:`
나는 주말에 인터넷으로 수업을 듣는다. | I take classes online on weekends. | Am Wochenende nehme ich online an Kursen teil.
지난 주말에 도서관에서 공부를 했다. | Last weekend I studied in the library. | Letztes Wochenende habe ich in der Bibliothek gelernt.
방학을 하면 부산으로 여행을 갈 것이다. | When vacation starts I'll travel to Busan. | In den Ferien werde ich nach Busan reisen.`,drills:`
나는 주말에 인터넷으로 수업을 ___. (듣다) | 듣는다 | 듣다,들는다,듣ㄴ다 | Am Wochenende nehme ich online an Kursen teil.
그 배우는 연기를 잘해서 인기가 ___. (많다) | 많다 | 많는다,만다,많ㄴ다 | Der Schauspieler ist beliebt.
나는 서울에 ___. (살다) | 산다 | 살는다,살ㄴ다,사는다 | Ich wohne in Seoul.
동생은 배를 잘 타지 ___. | 않는다 | 않다,않ㄴ다,안는다 | Mein Geschwister fährt kaum Schiff.
어제는 미카의 생일___. | 이었다 | 였다,이다었,이었어 | Gestern war Mikas Geburtstag.`,mistakes:`
크는다 | 크다 | Adjektiv: Grundform -다
가는다 | 간다 | Verb ohne Batchim → ㄴ다
(im Gespräch zu Älteren) 간다 | 가요 | -는다 nur schriftlich oder sehr vertraut`},{title:`-아/어지다 – werden (Veränderung)`,explanation:`
**Adjektiv + -아/어지다** = „**… werden**“ – eine **Veränderung**:
- 건강하다 → 건강**해져요** (wird gesund)
- 따뜻하다 → 따뜻**해져요** (wird warm)
- 좋다 → 좋**아졌어요** (ist besser geworden)
Oft mit **점점** (immer mehr) oder **많이**.
Form = -아/어-Form + **지다**: 커지다, 많아지다, 예뻐지다, 추워지다.
(Bei Verben bildet -아/어지다 das Passiv – das kommt später.)`,rules:`
ㅏ / ㅗ | -아지다 | 좋다 → 좋아지다 · 많다 → 많아지다 · 작다 → 작아지다
andere Vokale | -어지다 | 길다 → 길어지다 · 예쁘다 → 예뻐지다 · 크다 → 커지다
하다 | 해지다 | 건강하다 → 건강해지다 · 따뜻하다 → 따뜻해지다 · 친하다 → 친해지다
ㅂ-unregelmäßig | -워지다 | 춥다 → 추워지다 · 쉽다 → 쉬워지다`,examples:`
꾸준히 운동을 하면 건강해져요. | If you exercise regularly, you become healthy. | Wer regelmäßig Sport macht, wird gesund.
한국어 실력이 많이 좋아졌어요. | My Korean has improved a lot. | Mein Koreanisch ist viel besser geworden.
친구와 취향이 비슷해서 쉽게 친해졌어요. | We have similar tastes, so we became close quickly. | Wir wurden schnell Freunde.`,drills:`
꾸준히 운동을 하면 ___. (건강하다) | 건강해져요 | 건강하져요,건강해지어요요,건강하게 돼요요 | Wer regelmäßig Sport macht, wird gesund.
한국어 실력이 많이 ___. (좋다) | 좋아졌어요 | 좋어졌어요,좋아지었요,좋졌어요 | Mein Koreanisch ist viel besser geworden.
날씨가 점점 ___. (춥다) | 추워져요 | 춥어져요,추와져요,춥져요 | Es wird immer kälter.
친구와 금방 ___. (친하다) | 친해졌어요 | 친하졌어요,친해지었어요요,친했어졌어요 | Ich habe mich schnell mit ihm angefreundet.`,mistakes:`
좋게 됐어요 (Adjektiv) | 좋아졌어요 | Adjektiv werden → -아/어지다
건강하져요 | 건강해져요 | 하다 → 해지다`}]}),m({id:`k3-05`,number:5,book:a,title:`우리 팀이 이겨서 정말 신나더라`,titleDe:`Unser Team hat gewonnen, das war super`,goal:`Aufführungen und Spiele: Eindrücke schildern, mit Freunden locker (반말) reden. Grammatik: -니?, -어라, -자 (Plain-Style), -는구나 (ach so!), -더라 / -더군요 (ich habe erlebt, dass …).`,pages:`3A, S. 99–118`,words:`
감상 | appreciation | Betrachten, Genießen
무용 | dance (art) | Tanz (Kunst)
뮤지컬 | musical | Musical
신나다 | to be excited | begeistert sein
실망하다 | to be disappointed | enttäuscht sein
아깝다 | to be a waste | schade (verschwendet) sein
품질 | quality | Qualität
졸다 | to doze | einnicken
졸리다 | to be sleepy | schläfrig sein
주제 | theme, topic | Thema
클래식 | classical music | Klassik
환상적 | fantastic | fantastisch
흥미롭다 | to be interesting | interessant sein
장면 | scene | Szene
관람하다 | to watch (a show) | besuchen, ansehen
분위기 | atmosphere | Stimmung, Atmosphäre
놀이공원 | amusement park | Freizeitpark
눈물 | tears | Tränen
이기다 | to win | gewinnen
응원하다 | to cheer | anfeuern
친척 | relative | Verwandte/r
공포 영화 | horror movie | Horrorfilm
`,phrases:`
한국 전통 무용 공연은 춤뿐만 아니라 아름다운 한복을 볼 수 있어서 좋았어요. | The traditional dance show was great – not just the dance but the beautiful hanbok too. | Die traditionelle Tanzaufführung war toll – nicht nur der Tanz, auch die schönen Hanboks.
뮤지컬 배우는 노래도 잘하고 춤도 잘 춰야 합니다. | Musical actors must sing and dance well. | Musicaldarsteller müssen gut singen und tanzen.
좋아하는 가수의 공연이 취소되어 리사 씨가 크게 실망했다. | Lisa was very disappointed that her favorite singer's concert was canceled. | Lisa war sehr enttäuscht, dass das Konzert ihres Lieblingssängers abgesagt wurde.
새로 산 구두의 품질이 나빠서 돈이 아까웠다. | The new shoes were poor quality – a waste of money. | Die neuen Schuhe waren schlecht – schade ums Geld.
너무 피곤해서 수업 시간에 졸았어요. | I was so tired I dozed off in class. | Ich war so müde, dass ich im Unterricht eingenickt bin.
어제 잠을 제대로 못 자서 지금 너무 졸려요. | I didn't sleep well last night, so I'm very sleepy. | Ich habe schlecht geschlafen und bin sehr müde.
이 영화의 주제는 가족들의 사랑입니다. | The theme of this movie is family love. | Das Thema des Films ist Familienliebe.
나는 조용한 클래식 음악을 들으면 잠이 온다. | Quiet classical music makes me sleepy. | Bei ruhiger Klassik werde ich müde.
무대는 물론이고 배우들의 노래와 춤도 정말 환상적이었다. | The stage, the singing and dancing were all fantastic. | Die Bühne und auch Gesang und Tanz waren fantastisch.
책의 내용이 흥미로워서 밤을 새워 다 읽었다. | The book was so interesting I read it all night. | Das Buch war so spannend, dass ich die Nacht durchgelesen habe.
영화가 너무 지루해서 보는 내내 졸았어요. | The movie was so boring I dozed the whole time. | Der Film war so langweilig, dass ich die ganze Zeit eingenickt bin.
엄마가 잃어버린 아이를 찾는 장면을 보고 눈물이 났다. | I cried at the scene where the mother finds her lost child. | Bei der Szene, in der die Mutter ihr Kind findet, musste ich weinen.
너는 공포 영화를 잘 보니? | Do you watch horror movies well? | Kannst du gut Horrorfilme schauen?
오늘 집에 친척들이 오니까 일찍 들어와라. | Relatives are coming today, so come home early. | Heute kommen Verwandte, komm früh nach Hause.
넘어지니까 뛰지 마라. | Don't run, you'll fall. | Renn nicht, sonst fällst du.
저녁에 학교 앞 식당에 가서 불고기를 먹자. | Let's go eat bulgogi at the restaurant in front of school tonight. | Lass uns heute Abend vor der Uni Bulgogi essen.
리사는 다양한 책을 참 많이 보는구나. | Wow, Lisa reads lots of different books. | Lisa liest ja wirklich viele verschiedene Bücher.
주말이라서 백화점에 사람이 많구나. | It's the weekend, so the department store is crowded. | Ach, Wochenende – deshalb ist das Kaufhaus so voll.
어제 축구 경기 봤어? 우리 팀이 이겨서 정말 신나더라. | Did you see the game yesterday? Our team won, it was so exciting. | Hast du das Spiel gestern gesehen? Unser Team hat gewonnen – das war super.
그 식당 음식이 정말 맛있더군요. | The food at that restaurant was really good (I found). | Das Essen in dem Restaurant war wirklich gut.
`,grammar:[{title:`-니? / -어라 / -자 – Fragen, Befehle, Vorschläge im Plain-Style`,explanation:`
Im **Plain-Style (해라체)** – unter engen Freunden, zu Kindern, in Schriftsprache und Zitaten – gibt es eigene Formen:
- **Frage -니?**: 너는 공포 영화를 잘 보**니**? (Verb, Adjektiv, Nomen + 이니)
- **Befehl -아/어라**: 일찍 들어**와라**! 먹**어라**! (Verbot: **-지 마라**)
- **Vorschlag -자**: 불고기를 먹**자**! (Lass uns …) Verbot: **-지 말자**

Ältere Personen zu Jüngeren, Eltern zu Kindern, unter Freunden – **nie** zu Höhergestellten!`,rules:`
Frage | -니? | 먹다 → 먹니? · 오다 → 오니? · 살다 → 사니? · 학생이니?
Befehl | -아/어라 | 오다 → 와라 · 먹다 → 먹어라 · 하다 → 해라
Verbot | -지 마라 | 뛰지 마라 · 가지 마라
Vorschlag | -자 / -지 말자 | 먹자 · 가자 · 하지 말자`,examples:`
너는 공포 영화를 잘 보니? | Do you watch horror movies well? | Kannst du gut Horrorfilme schauen?
오늘 집에 친척들이 오니까 일찍 들어와라. | Relatives are coming, so come home early. | Heute kommen Verwandte, komm früh nach Hause.
주말에 시간이 있으면 같이 공연을 보러 가자. | If you have time on the weekend, let's go see a show. | Wenn du am Wochenende Zeit hast, lass uns eine Aufführung ansehen.`,drills:`
너는 공포 영화를 잘 보___? | 니 | 냐요,니까,세요 | Kannst du gut Horrorfilme schauen?
오늘은 일찍 ___. (들어오다) | 들어와라 | 들어오라,들어와자,들어와니 | Komm heute früh nach Hause.
넘어지니까 뛰지 ___. | 마라 | 말아라,않아라,마자 | Renn nicht, sonst fällst du.
저녁에 같이 불고기를 ___. (먹다) | 먹자 | 먹어자,먹니,먹어라자 | Lass uns heute Abend zusammen Bulgogi essen.
날씨가 추우니까 오늘은 산책을 하지 ___. | 말자 | 마자,않자,말아자 | Es ist kalt, lass uns heute nicht spazieren gehen.`,mistakes:`
(zum Lehrer) 같이 가자 | 같이 가요 / 같이 가시죠 | Plain-Style nie zu Höhergestellten
뛰지 않아라 | 뛰지 마라 | Verbot → -지 마라`},{title:`-는구나 / -구나 – ach so!, … ja (Plain-Style)`,explanation:`
**-는구나** ist die **Plain-Style-Form von -는군요** (Band 2, 18과): Man erkennt oder bemerkt gerade etwas – oft im Selbstgespräch: „Ach, …“, „… ja!“
- 리사는 책을 많이 보**는구나**. = Lisa liest ja viel!
- 주말이라서 사람이 많**구나**. = Ach, Wochenende – deshalb ist es voll.
Form: **Verb -는구나**, **Adjektiv / Vergangenheit -구나**, **Nomen 이구나**.`,rules:`
Verb | -는구나 | 보다 → 보는구나 · 먹다 → 먹는구나
Adjektiv | -구나 | 많다 → 많구나 · 예쁘다 → 예쁘구나
Vergangenheit | -았/었구나 | 왔구나 · 끝났구나
Nomen | 이구나 / 구나 | 주말이구나 · 친구구나`,examples:`
리사는 다양한 책을 참 많이 보는구나. | Lisa reads lots of books! | Lisa liest ja wirklich viele Bücher.
주말이라서 백화점에 사람이 많구나. | It's the weekend, so it's crowded. | Ach, Wochenende, deshalb ist es so voll.
벌써 봄이 왔구나. | Spring has already come! | Ach, der Frühling ist schon da.`,drills:`
리사는 책을 참 많이 보___. | 는구나 | 구나는,는군나,니구나 | Lisa liest ja wirklich viele Bücher!
주말이라서 사람이 ___. (많다) | 많구나 | 많는구나,많으구나,만구나 | Ach, Wochenende, deshalb ist es so voll.
벌써 봄이 ___. (왔다) | 왔구나 | 오는구나었,왔는구나,와구나 | Ach, der Frühling ist schon da.
너도 그 가수를 좋아하___. | 는구나 | 구나요,니구나,군요나 | Du magst den Sänger also auch!`,mistakes:`
많는구나 | 많구나 | Adjektiv → 구나`},{title:`-더라 / -더군요 – ich habe erlebt, dass … (Rückblick)`,explanation:`
**-더-** berichtet etwas, das man **selbst gesehen, gehört oder erlebt** hat – als Rückblick: „Ich habe gemerkt / erlebt, dass …“.
- 우리 팀이 이겨서 정말 신나**더라**. = Unser Team hat gewonnen – das war (für mich) super.
- 그 식당 음식이 맛있**더군요**. = Das Essen dort war (wie ich festgestellt habe) gut.
- **-더라** (Freunde), **-더라고요** (höflich, sehr häufig!), **-더군요** (höflich, etwas gehoben).

Wichtig: Für **eigene Gefühle** nur bei Erlebnissen in der Vergangenheit; das Subjekt ist meist **nicht ich**, außer bei Gefühlen/Wahrnehmungen.
Form: Stamm + **더라/더군요/더라고요**.`,rules:`
alle Stämme | -더라 / -더라고요 / -더군요 | 맛있다 → 맛있더라 · 많다 → 많더라고요 · 신나다 → 신나더군요
Nomen | 이더라 | 학생이더라 · 주말이더라고요
Vergangenheit davor | -았/었더라 | 벌써 끝났더라 (war schon vorbei)`,examples:`
우리 팀이 이겨서 정말 신나더라. | Our team won, it was so exciting. | Unser Team hat gewonnen – das war super.
그 식당 음식이 정말 맛있더군요. | The food at that restaurant was really good. | Das Essen in dem Restaurant war wirklich gut.
명동에 갔는데 사람이 정말 많더라고요. | I went to Myeongdong and there were so many people. | Ich war in Myeongdong – da waren richtig viele Leute.`,drills:`
어제 축구 경기 봤어? 우리 팀이 이겨서 정말 신나___. | 더라 | 더구나요,던데요라,었더 | Unser Team hat gewonnen – das war super.
그 식당 음식이 정말 맛있___. | 더군요 | 던군요,더구요,었군요더 | Das Essen in dem Restaurant war wirklich gut.
명동에 갔는데 사람이 정말 ___. (많다) | 많더라고요 | 많던라고요,많더라요고,많으더라고요 | In Myeongdong waren richtig viele Leute.
그 영화를 봤는데 정말 ___. (재미있다) | 재미있더라 | 재미있던라,재미있다더라,재미있었더 | Ich habe den Film gesehen – der war echt gut.`,mistakes:`
(eigene Handlung) 제가 어제 공부하더라고요 | 제가 어제 공부했어요 | -더- nicht für eigene Handlungen`}]}),m({id:`k3-06`,number:6,book:a,title:`오랜만에 영화를 보니 정말 재미있었어요`,titleDe:`Nach langer Zeit mal wieder ein Film – toll`,goal:`Hobbys beschreiben, aus Beobachtungen schließen, Erlebnisse begründen. Grammatik: -나 보다 / -는가 보다 (anscheinend), -으니 (als …, da …).`,pages:`3A, S. 119–138`,words:`
드라이브 | drive | Spazierfahrt
시외 | outside the city | außerhalb der Stadt
수집하다 | to collect | sammeln
외우다 | to memorize | auswendig lernen
시 | poem | Gedicht
체육관 | gym | Turnhalle
에어로빅 | aerobics | Aerobic
요가 | yoga | Yoga
문화 센터 | cultural center | Kulturzentrum
시청하다 | to watch (TV) | (fern)sehen
스스로 | by oneself | selbst, von sich aus
여가 시간 | free time | Freizeit
자격증 | certificate, license | Zertifikat
전문가 | expert | Experte
제작하다 | to produce | herstellen
촬영하다 | to film | filmen
헬스클럽 | fitness club | Fitnessstudio
탁구 | table tennis | Tischtennis
잡지 | magazine | Zeitschrift
체험하다 | to experience | erleben, ausprobieren
시골 | countryside | Land (nicht Stadt)
불합격하다 | to fail (an exam) | durchfallen
감동적이다 | to be moving | ergreifend sein
주인공 | main character | Hauptfigur
`,phrases:`
요즘 휴대 전화로 게임을 하는 사람들이 많아요. | Many people play games on their phones these days. | Heute spielen viele Leute am Handy.
주말에 가족들과 함께 시외로 드라이브를 다녀왔어요. | On the weekend I went for a drive out of town with my family. | Am Wochenende haben wir einen Ausflug aufs Land gemacht.
우리 아버지는 취미로 우표를 수집해요. | My father collects stamps as a hobby. | Mein Vater sammelt Briefmarken.
우리 언니는 외우고 있는 시가 많아요. | My sister knows many poems by heart. | Meine Schwester kann viele Gedichte auswendig.
저희 어머니는 아침마다 체육관에서 에어로빅을 배우세요. | My mother learns aerobics at the gym every morning. | Meine Mutter macht jeden Morgen Aerobic in der Turnhalle.
요가를 하면 몸과 마음이 모두 건강해져요. | Yoga makes both body and mind healthy. | Yoga macht Körper und Geist gesund.
어제 아이와 문화 센터에 가서 떡 만들기를 체험했어요. | Yesterday I made rice cakes with my child at the cultural center. | Gestern haben wir im Kulturzentrum Reiskuchen gemacht.
우리 가족은 저녁 식사 후에 거실에서 드라마를 시청해요. | My family watches dramas in the living room after dinner. | Nach dem Essen schauen wir im Wohnzimmer Serien.
자신의 일을 남에게 미루지 말고 스스로 해라. | Don't push your work onto others – do it yourself. | Schieb deine Arbeit nicht auf andere, mach sie selbst.
여가 시간에는 책을 읽거나 음악을 들어요. | In my free time I read or listen to music. | In der Freizeit lese ich oder höre Musik.
커피가 좋아서 공부를 시작했다가 바리스타 자격증까지 땄어요. | I liked coffee, started studying it and even got a barista certificate. | Aus Liebe zum Kaffee habe ich sogar ein Barista-Zertifikat gemacht.
이 영상은 내가 직접 촬영한 거야. | I filmed this video myself. | Das Video habe ich selbst gedreht.
리사 씨가 짐을 싸고 있네요. 여행을 가나 봐요. | Lisa is packing. She must be going on a trip. | Lisa packt – sie verreist wohl.
나타샤 씨는 커피를 좋아하나 봐요. 커피를 자주 마시네요. | Natasha must like coffee – she drinks it often. | Natascha mag wohl Kaffee, sie trinkt oft welchen.
불합격한 사람이 많네요. 이번 시험이 많이 어려웠나 봐요. | Many failed – the exam must have been hard. | Viele sind durchgefallen, die Prüfung war wohl schwer.
대한 씨가 많이 아픈가 봐요. 오늘도 회사에 못 왔네요. | Daehan must be really sick. He didn't come to work today either. | Daehan ist wohl sehr krank, er war heute auch nicht in der Firma.
코랑 귀가 빨갛네요. 밖이 많이 추운가 봐요. | Your nose and ears are red. It must be cold outside. | Deine Nase und Ohren sind rot – draußen ist es wohl kalt.
오랜만에 영화를 보니 정말 재미있었어요. | Watching a movie after a long time was really fun. | Nach langer Zeit mal wieder ein Film – das war toll.
집에 오니 아무도 없었어요. | When I got home, nobody was there. | Als ich nach Hause kam, war niemand da.
`,grammar:[{title:`-나 보다 / -은가 보다 – anscheinend, wohl (Schluss aus Beobachtung)`,explanation:`
Damit **schließt** du aus dem, was du **siehst oder hörst**: „anscheinend …“, „… wohl“.
- 짐을 싸고 있네요. 여행을 가**나 봐요**. = Sie packt – sie verreist wohl.
- 코가 빨갛네요. 밖이 추**운가 봐요**. = Deine Nase ist rot – draußen ist es wohl kalt.

Form:
- **Verb / 있다 / 없다**: **-나 보다** (가나 봐요, 먹나 봐요, 재미있나 봐요)
- **Adjektiv**: mit Batchim **-은가 보다**, ohne **-ㄴ가 보다** (좋은가, 아픈가, 바쁜가)
- **Nomen**: **인가 보다**
- **Vergangenheit**: **-았/었나 보다** (어려웠나 봐요)
Nicht für eigene Erlebnisse – nur für Vermutungen über andere/Situationen.`,rules:`
Verb / 있다 / 없다 | -나 보다 | 가다 → 가나 봐요 · 좋아하다 → 좋아하나 봐요 · 재미있다 → 재미있나 봐요
Adjektiv mit Batchim | -은가 보다 | 좋다 → 좋은가 봐요 · 많다 → 많은가 봐요
Adjektiv ohne Batchim | -ㄴ가 보다 | 아프다 → 아픈가 봐요 · 바쁘다 → 바쁜가 봐요 · 춥다 → 추운가 봐요
Vergangenheit | -았/었나 보다 | 어려웠나 봐요 · 잊어버렸나 봐요
Nomen | 인가 보다 | 학생인가 봐요`,examples:`
리사 씨가 짐을 싸고 있네요. 여행을 가나 봐요. | Lisa is packing. She must be traveling. | Lisa packt – sie verreist wohl.
이번 시험이 많이 어려웠나 봐요. | The exam must have been very hard. | Die Prüfung war wohl sehr schwer.
대한 씨가 많이 아픈가 봐요. | Daehan must be very sick. | Daehan ist wohl sehr krank.`,drills:`
리사 씨가 짐을 싸고 있네요. 여행을 ___. (가다) | 가나 봐요 | 간가 봐요,가는가 봐요요,갈나 봐요 | Lisa packt – sie verreist wohl.
나타샤 씨는 커피를 ___. (좋아하다) | 좋아하나 봐요 | 좋아한가 봐요,좋아하은가 봐요,좋아할나 봐요 | Natascha mag wohl Kaffee.
지연 씨가 계속 웃고 있네요. 기분이 ___. (좋다) | 좋은가 봐요 | 좋나 봐요,좋는가 봐요,좋아나 봐요 | Jiyeon lacht die ganze Zeit – sie ist wohl gut gelaunt.
불합격한 사람이 많네요. 시험이 ___. (어려웠다) | 어려웠나 봐요 | 어려운가 봤어요,어렵었나 봐요,어려웠은가 봐요 | Viele sind durchgefallen – die Prüfung war wohl schwer.
코랑 귀가 빨갛네요. 밖이 많이 ___. (춥다) | 추운가 봐요 | 춥나 봐요,추웠나요 봐,춥은가 봐요 | Draußen ist es wohl sehr kalt.`,mistakes:`
좋나 봐요 | 좋은가 봐요 | Adjektiv → -은가 보다
(über sich) 제가 피곤한가 봐요 | 제가 피곤해요 | eigene Gefühle nicht vermuten`},{title:`-으니 / -니 – als …, (stellte ich fest); da …`,explanation:`
**-으니** hat zwei Bedeutungen:
1. **Entdeckung**: Nach einer Handlung merkt man etwas: „als ich …, (merkte ich, dass) …“.
   - 오랜만에 영화를 보**니** 정말 재미있었어요. = Als ich nach langer Zeit einen Film sah, war es richtig toll.
   - 집에 오**니** 아무도 없었어요. = Als ich heimkam, war niemand da.
2. **Grund** (= -으니까, etwas schriftlicher): 비가 오**니** 우산을 가져가세요.
Form: mit Batchim **-으니**, ohne/ㄹ **-니** (ㄹ fällt weg: 살다 → 사니).`,rules:`
mit Batchim | -으니 | 먹다 → 먹으니 · 읽다 → 읽으니 · 듣다 → 들으니
ohne Batchim | -니 | 보다 → 보니 · 오다 → 오니 · 가다 → 가니
Stamm auf ㄹ | ㄹ weg + 니 | 살다 → 사니 · 열다 → 여니`,examples:`
오랜만에 영화를 보니 정말 재미있었어요. | Watching a movie after so long was really fun. | Nach langer Zeit mal wieder ein Film – das war toll.
집에 오니 아무도 없었어요. | When I got home, nobody was there. | Als ich heimkam, war niemand da.
창문을 여니 시원한 바람이 들어왔어요. | When I opened the window, a cool breeze came in. | Als ich das Fenster öffnete, kam ein kühler Wind herein.`,drills:`
오랜만에 영화를 ___ 정말 재미있었어요. (보다) | 보니 | 보으니,봐니,보면 | Nach langer Zeit mal wieder ein Film – das war toll.
집에 ___ 아무도 없었어요. (오다) | 오니 | 와니,오으니,오면 | Als ich heimkam, war niemand da.
창문을 ___ 시원한 바람이 들어왔어요. (열다) | 여니 | 열으니,열니,열어니 | Als ich das Fenster öffnete, kam ein kühler Wind herein.
그 노래를 ___ 고향 생각이 났어요. (듣다) | 들으니 | 듣으니,듣니,들니 | Als ich das Lied hörte, dachte ich an zu Hause.`,mistakes:`
열으니 | 여니 | ㄹ fällt weg
보니까 (Entdeckung, geht auch) | 보니 | im Text klingt -으니 natürlicher`}]}),m({id:`k3-07`,number:7,book:a,title:`여행을 가는 대신에 집에서 쉬는 것이 좋겠네요`,titleDe:`Statt zu verreisen, lieber zu Hause ausruhen`,goal:`Erholung, Schlaf und Stress, Rat geben und suchen. Grammatik: -느라고 (weil ich mit … beschäftigt war), -자마자 (sobald), -는 대신에 (statt), -아/어야지 (ich muss unbedingt).`,pages:`3A, S. 139–158`,words:`
휴식 | rest | Erholung
긴장되다 | to be nervous | nervös sein
늦잠을 자다 | to oversleep | verschlafen
마음대로 | as one likes | nach Belieben
상쾌하다 | to be refreshed | erfrischt sein
불안하다 | to be anxious | unruhig, ängstlich sein
가스레인지 | gas stove | Gasherd
끄다 | to turn off | ausschalten
상담 | counseling | Beratung
수다를 떨다 | to chat | quatschen
피서 | summer getaway | Sommerfrische
즐기다 | to enjoy | genießen
축제 | festival | Festival
구경거리 | sight, attraction | Sehenswürdigkeit
바닷가 | beach | Strand, Küste
도시 | city | Stadt
수면 | sleep | Schlaf
우울하다 | to be depressed | niedergeschlagen sein
등록금 | tuition | Studiengebühren
고민 | worry | Sorge
조언 | advice | Rat, Ratschlag
대신에 | instead | stattdessen
`,phrases:`
말하기 시험을 볼 때 너무 긴장이 되어 제대로 대답하지 못했다. | I was so nervous in the speaking exam I couldn't answer properly. | Bei der mündlichen Prüfung war ich so nervös, dass ich nicht richtig antworten konnte.
오늘 아침에 늦잠을 자서 수업에 지각했다. | I overslept this morning and was late for class. | Heute Morgen habe ich verschlafen und kam zu spät.
뷔페에 가면 음식을 마음대로 골라 먹을 수 있다. | At a buffet you can choose whatever food you like. | Am Buffet kann man nach Belieben essen.
따뜻한 물로 목욕을 해서 기분이 상쾌하다. | I took a warm bath and feel refreshed. | Nach dem warmen Bad fühle ich mich erfrischt.
집에 가스레인지를 끄지 않고 나온 것 같아 지금 매우 불안해요. | I think I left the stove on, so I'm very anxious. | Ich habe wohl den Herd angelassen und bin sehr unruhig.
나는 선생님께 상담을 받으려고 시간 약속을 했다. | I made an appointment to get advice from the teacher. | Ich habe einen Termin zur Beratung bei der Lehrerin gemacht.
스트레스를 받았을 때 친구와 수다를 떨면 기분이 좋아진다. | When I'm stressed, chatting with friends cheers me up. | Wenn ich gestresst bin, hilft Quatschen mit Freunden.
이번 여름에는 조용한 바닷가에서 휴가를 즐기고 싶다. | This summer I want to enjoy my vacation at a quiet beach. | Diesen Sommer will ich an einem ruhigen Strand Urlaub machen.
이번 주말에는 도시를 떠나 산으로 피서를 갈 예정이다. | This weekend I plan to escape the city to the mountains. | Am Wochenende fahre ich zur Abkühlung in die Berge.
이 축제에는 재미있는 구경거리가 많네요. | This festival has lots of fun things to see. | Auf dem Festival gibt es viel zu sehen.
시험 공부를 하느라고 친구를 못 만났어요. | I couldn't meet my friend because I was studying for exams. | Wegen der Prüfungsvorbereitung konnte ich meinen Freund nicht treffen.
아르바이트를 하느라고 너무 바빠요. | I'm so busy with my part-time job. | Ich bin wegen des Nebenjobs sehr beschäftigt.
아침에 일어나자마자 아르바이트를 하러 가요. | As soon as I get up, I go to my part-time job. | Sobald ich aufstehe, gehe ich zur Arbeit.
집에 도착하자마자 잠이 들었어요. | I fell asleep as soon as I got home. | Kaum zu Hause, bin ich eingeschlafen.
여행을 가는 대신에 집에서 쉬는 것이 좋겠네요. | It would be better to rest at home instead of traveling. | Statt zu verreisen, ruhst du dich besser zu Hause aus.
커피 대신에 차를 마셔요. | I drink tea instead of coffee. | Ich trinke Tee statt Kaffee.
피곤하니까 오늘은 일찍 자야지. | I'm tired, so I must go to bed early today. | Ich bin müde, heute gehe ich auf jeden Fall früh schlafen.
`,grammar:[{title:`-느라고 – weil ich mit … beschäftigt war (deshalb nicht …)`,explanation:`
**-느라고** = „**weil ich damit beschäftigt war**, … zu tun“ – deshalb konnte man etwas anderes **nicht** tun, oder es war anstrengend. Fast immer mit negativem Ergebnis (못, 늦다, 바쁘다, 힘들다).
- 시험 공부를 하**느라고** 친구를 못 만났어요. = Weil ich für die Prüfung gelernt habe, konnte ich meinen Freund nicht treffen.
- 아르바이트를 하**느라고** 바빠요. = Ich bin wegen des Nebenjobs beschäftigt.

Regeln: nur **Verben** (keine Adjektive), **gleiches Subjekt**, **keine Vergangenheit** vor -느라고, **kein Befehl/Vorschlag** danach. Stamm auf ㄹ: ㄹ fällt weg (놀다 → **노느라고**).`,rules:`
Verb | -느라고 | 공부하다 → 공부하느라고 · 자다 → 자느라고 · 찾다 → 찾느라고
Stamm auf ㄹ | ㄹ weg + 느라고 | 놀다 → 노느라고 · 만들다 → 만드느라고`,examples:`
시험 공부를 하느라고 친구를 못 만났어요. | I couldn't meet my friend because I was studying. | Wegen der Prüfungsvorbereitung konnte ich meinen Freund nicht treffen.
아르바이트를 하느라고 너무 바빠요. | I'm so busy with my part-time job. | Ich bin wegen des Nebenjobs sehr beschäftigt.
게임을 하느라고 숙제를 못 했어요. | I couldn't do my homework because I was gaming. | Wegen Computerspielen habe ich die Hausaufgaben nicht gemacht.`,drills:`
시험 공부를 하___ 친구를 못 만났어요. | 느라고 | 느라서,니까,아서 | Wegen der Prüfungsvorbereitung konnte ich meinen Freund nicht treffen.
아르바이트를 ___ 너무 바빠요. (하다) | 하느라고 | 했느라고,해서느라,하느라서 | Ich bin wegen des Nebenjobs sehr beschäftigt.
친구들과 ___ 숙제를 못 했어요. (놀다) | 노느라고 | 놀느라고,놀아서느라,놀으느라고 | Weil ich mit Freunden unterwegs war, habe ich die Hausaufgaben nicht gemacht.
늦잠을 ___ 수업에 늦었어요. (자다) | 자느라고 | 잤느라고,자서느라,자으느라고 | Weil ich verschlafen habe, kam ich zu spät.`,mistakes:`
공부했느라고 | 공부하느라고 | keine Vergangenheit vor -느라고
바쁘느라고 | 바빠서 | -느라고 nur mit Verben
공부하느라고 같이 갑시다 | 공부해야 해서 같이 못 가요 | kein Vorschlag danach`},{title:`-자마자 – sobald, kaum dass`,explanation:`
**-자마자** = „**sobald** …“, „gleich nachdem …“: Die zweite Handlung folgt **unmittelbar**.
- 일어나**자마자** 아르바이트를 하러 가요. = Sobald ich aufstehe, gehe ich zur Arbeit.
- 집에 도착하**자마자** 잠이 들었어요. = Kaum zu Hause, bin ich eingeschlafen.
Form: Verbstamm + **자마자**, keine Vergangenheit davor.`,rules:`
alle Verben gleich | -자마자 | 일어나다 → 일어나자마자 · 도착하다 → 도착하자마자 · 먹다 → 먹자마자`,examples:`
아침에 일어나자마자 아르바이트를 하러 가요. | As soon as I get up I go to work. | Sobald ich aufstehe, gehe ich zur Arbeit.
집에 도착하자마자 잠이 들었어요. | I fell asleep as soon as I got home. | Kaum zu Hause, bin ich eingeschlafen.
수업이 끝나자마자 집에 갔어요. | I went home right after class. | Direkt nach dem Unterricht bin ich heim.`,drills:`
아침에 일어나___ 아르바이트를 하러 가요. | 자마자 | 자마저,고나서,면서 | Sobald ich aufstehe, gehe ich zur Arbeit.
집에 ___ 잠이 들었어요. (도착하다) | 도착하자마자 | 도착했자마자,도착하자말자,도착하마자 | Kaum zu Hause, bin ich eingeschlafen.
수업이 ___ 집에 갔어요. (끝나다) | 끝나자마자 | 끝났자마자,끝나마자,끝나자말자 | Direkt nach dem Unterricht bin ich heimgegangen.`,mistakes:`
끝났자마자 | 끝나자마자 | keine Vergangenheit vor -자마자`},{title:`-는 대신에 / N 대신에 – statt, anstelle`,explanation:`
**-는 대신에** = „**statt** zu …“: 여행을 가**는 대신에** 집에서 쉬어요. (Statt zu verreisen, ruhe ich mich zu Hause aus.)
- Mit Nomen: **N 대신(에)**: 커피 **대신에** 차, 친구 **대신** (anstelle des Freundes).
- Auch „dafür (als Ausgleich)“: 이 집은 좁은 **대신에** 싸요. (Die Wohnung ist eng, dafür günstig.) – mit Adjektiv **-은 대신에**.`,rules:`
Verb | -는 대신에 | 가다 → 가는 대신에 · 먹다 → 먹는 대신에
Adjektiv (dafür) | -은/ㄴ 대신에 | 좁다 → 좁은 대신에 · 비싸다 → 비싼 대신에
Nomen | N 대신(에) | 커피 대신에 · 친구 대신`,examples:`
여행을 가는 대신에 집에서 쉬는 것이 좋겠네요. | Better to rest at home instead of traveling. | Statt zu verreisen, ruhst du dich besser zu Hause aus.
커피 대신에 차를 마셔요. | I drink tea instead of coffee. | Ich trinke Tee statt Kaffee.
이 집은 좁은 대신에 가격이 싸요. | This house is small, but cheap in return. | Die Wohnung ist eng, dafür günstig.`,drills:`
여행을 가___ 대신에 집에서 쉬어요. | 는 | 은,기,을 | Statt zu verreisen, ruhe ich mich zu Hause aus.
커피 ___ 차를 마셔요. | 대신에 | 는 대신에,보다,처럼 | Ich trinke Tee statt Kaffee.
이 집은 ___ 대신에 가격이 싸요. (좁다) | 좁은 | 좁는,좁기,좁을 | Die Wohnung ist eng, dafür günstig.
오늘은 밖에서 먹___ 대신에 집에서 요리했어요. | 는 | 은,을,기 | Statt auswärts zu essen, habe ich heute zu Hause gekocht.`,mistakes:`
커피는 대신에 | 커피 대신에 | Nomen + 대신에
가기 대신에 | 가는 대신에 | Verb + 는 대신에`},{title:`-아/어야지 – ich muss / sollte unbedingt (Vorsatz)`,explanation:`
**-아/어야지** (Zusatzgrammatik) drückt einen **festen Vorsatz** aus („ich muss unbedingt …“) – oft im Selbstgespräch – oder dass jemand etwas **tun sollte**:
- 오늘은 일찍 자**야지**. = Heute gehe ich auf jeden Fall früh schlafen.
- 아프면 병원에 가**야지**. = Wenn du krank bist, musst du zum Arzt.
Höflich: **-아/어야지요** (-아/어야죠).`,rules:`
ㅏ / ㅗ | -아야지 | 가다 → 가야지 · 자다 → 자야지
andere Vokale | -어야지 | 먹다 → 먹어야지 · 쉬다 → 쉬어야지
하다 | 해야지 | 공부하다 → 공부해야지`,examples:`
피곤하니까 오늘은 일찍 자야지. | I'm tired, so I must go to bed early. | Ich bin müde – heute gehe ich auf jeden Fall früh schlafen.
내일부터는 운동을 꼭 해야지. | Starting tomorrow I'll definitely exercise. | Ab morgen mache ich auf jeden Fall Sport.
아프면 병원에 가야지요. | If you're sick you should see a doctor. | Wenn du krank bist, musst du zum Arzt.`,drills:`
피곤하니까 오늘은 일찍 ___. (자다) | 자야지 | 자어야지,잘야지,자야지요요 | Ich bin müde, heute gehe ich früh schlafen.
내일부터는 운동을 꼭 ___. (하다) | 해야지 | 하야지,해어야지,할야지 | Ab morgen mache ich auf jeden Fall Sport.
아프면 병원에 ___. (가다) | 가야지요 | 가어야지요,갈야지요,가지야요 | Wenn du krank bist, musst du zum Arzt.`,mistakes:`
자어야지 | 자야지 | 자 + 아 → 자`}]}),m({id:`k3-08`,number:8,book:a,title:`궁금한 것은 인터넷 게시판에 댓글로 남겨 주세요`,titleDe:`Fragen bitte als Kommentar im Forum`,goal:`Internet und Computer, Apps bewerten, Vorsätze und Annahmen ausdrücken. Grammatik: -아/어야겠- (ich sollte wohl), -을 텐데 (es wäre doch …).`,pages:`3A, S. 159–178`,words:`
온라인 | online | online
교재 | textbook, teaching material | Lehrbuch, Lernmaterial
자료실 | archive, resources | Materialbereich
다운로드하다 | to download | herunterladen
댓글 | comment | Kommentar
남기다 | to leave | hinterlassen
회원 등록 | member registration | Registrierung
과학 | science | Wissenschaft
발전 | development | Entwicklung
알리다 | to inform | mitteilen
저장하다 | to save | speichern
고장 나다 | to break down | kaputtgehen
피시방 | PC room, internet café | PC-Bang (Internetcafé)
기록하다 | to record | aufzeichnen
영상 | video | Video
삭제하다 | to delete | löschen
파일 | file | Datei
영상 통화 | video call | Videoanruf
덕분에 | thanks to | dank
떨어지다 | to be apart | getrennt sein, entfernt sein
애플리케이션 | application (app) | App
기능 | function | Funktion
아쉽다 | to be a pity | schade sein
추천하다 | to recommend | empfehlen
방송 | broadcast | Sendung
`,phrases:`
온라인 수업 교재는 자료실에서 다운로드해 주세요. | Please download the online course materials from the archive. | Die Materialien zum Onlinekurs bitte im Downloadbereich herunterladen.
궁금한 것은 인터넷 게시판에 댓글로 남겨 주세요. | Leave your questions as comments on the bulletin board. | Fragen bitte als Kommentar im Forum hinterlassen.
인터넷 카페에서 활동하려면 먼저 회원 등록을 해야 합니다. | To use the online community you must register first. | Um in der Online-Community aktiv zu sein, musst du dich zuerst registrieren.
내가 지금 전화를 못 받으니까 휴대 전화로 메시지를 보내 줘. | I can't answer the phone now, so send me a message. | Ich kann gerade nicht rangehen, schreib mir eine Nachricht.
과학의 발전으로 사람들의 생활이 편리해졌어요. | Thanks to scientific progress, life has become convenient. | Durch den wissenschaftlichen Fortschritt ist das Leben bequemer geworden.
선생님이 학생들에게 시험 일정을 알려 주었다. | The teacher told the students the exam schedule. | Die Lehrerin hat den Studenten den Prüfungsplan mitgeteilt.
어제부터 컴퓨터가 고장 나서 인터넷이 안 돼요. | My computer broke yesterday, so I have no internet. | Seit gestern ist mein Computer kaputt, ich habe kein Internet.
친구들과 함께 피시방에서 게임을 했어요. | I played games with friends at a PC room. | Ich habe mit Freunden im PC-Bang gespielt.
필요 없는 파일들은 컴퓨터에서 삭제하는 것이 좋다. | It's good to delete unnecessary files. | Unnötige Dateien löscht man am besten.
엄마하고 컴퓨터로 영상 통화했어요. | I had a video call with my mom. | Ich habe mit meiner Mutter per Video telefoniert.
인터넷 덕분에 멀리 떨어져 있는 가족들과 이야기할 수 있어서 좋아요. | Thanks to the internet I can talk with family far away. | Dank Internet kann ich mit meiner weit entfernten Familie reden.
부모님께 한참 동안 연락을 못 드렸네요. 얼른 전화해 봐야겠어요. | I haven't contacted my parents in a while. I should call them now. | Ich habe mich lange nicht bei meinen Eltern gemeldet. Ich sollte sie gleich anrufen.
외국에 있으면 부모님 생각이 많이 날 텐데 영상 통화를 하면 좋을 것 같아요. | You must miss your parents abroad – video calls must be nice. | Im Ausland vermisst man die Eltern sicher – Videoanrufe sind bestimmt schön.
제가 이 애플리케이션을 선택한 이유는 다른 사람들의 평가가 좋았기 때문입니다. | I chose this app because others rated it well. | Ich habe die App gewählt, weil andere sie gut bewertet haben.
저장 기능이 없어서 불편했습니다. | It was inconvenient because there's no save function. | Es war umständlich, weil es keine Speicherfunktion gibt.
이것만 있으면 여행 계획을 세울 때 훨씬 편할 텐데 지금은 없어서 아쉽습니다. | If it had this, planning trips would be much easier – it's a pity. | Damit wäre die Reiseplanung viel einfacher – schade, dass es fehlt.
다른 사람들에게도 많이 추천하겠습니다. | I'll recommend it to others too. | Ich werde sie anderen auch empfehlen.
`,grammar:[{title:`-아/어야겠- – ich sollte wohl, ich muss (Entschluss)`,explanation:`
**-아/어야겠어요** = „ich sollte (jetzt) wohl …“, „ich muss …“ – ein **Entschluss**, der aus der Situation entsteht. Es kombiniert -아/어야 (nur wenn, müssen) + -겠- (Absicht).
- 얼른 전화해 봐**야겠어요**. = Ich sollte sie gleich anrufen.
- 비가 오네요. 우산을 사**야겠어요**. = Es regnet – ich muss wohl einen Schirm kaufen.
Meist für **ich**. Form: -아/어-Form + **야겠어요**.`,rules:`
ㅏ / ㅗ | -아야겠다 | 가다 → 가야겠어요 · 사다 → 사야겠어요
andere Vokale | -어야겠다 | 먹다 → 먹어야겠어요 · 쉬다 → 쉬어야겠어요
하다 | 해야겠다 | 전화하다 → 전화해야겠어요 · 운동하다 → 운동해야겠어요`,examples:`
얼른 전화해 봐야겠어요. | I should call right away. | Ich sollte gleich anrufen.
비가 오네요. 우산을 사야겠어요. | It's raining – I'd better buy an umbrella. | Es regnet – ich muss wohl einen Schirm kaufen.
요즘 살이 쪘어요. 운동을 해야겠어요. | I've gained weight. I should exercise. | Ich habe zugenommen, ich sollte Sport machen.`,drills:`
부모님께 연락을 못 드렸네요. 얼른 전화해 ___. | 봐야겠어요 | 봐야겠요,보아겠어요,봐겠야요 | Ich habe mich lange nicht gemeldet. Ich sollte gleich anrufen.
비가 오네요. 우산을 ___. (사다) | 사야겠어요 | 사어야겠어요,살야겠어요,사겠야요 | Es regnet – ich muss wohl einen Schirm kaufen.
요즘 살이 쪘어요. 운동을 ___. (하다) | 해야겠어요 | 하야겠어요,해겠어요,해야겠다요 | Ich habe zugenommen, ich sollte Sport machen.
너무 피곤해서 좀 ___. (쉬다) | 쉬어야겠어요 | 쉬야겠어요,쉬겠어야요,쉴야겠어요 | Ich bin so müde, ich muss mich ausruhen.`,mistakes:`
하야겠어요 | 해야겠어요 | 하다 → 해야겠다`},{title:`-을 텐데 / -ㄹ 텐데 – es wäre doch …, sicher … (Annahme)`,explanation:`
**-을 텐데** äußert eine **starke Annahme** und leitet über zu einem Vorschlag, einer Sorge oder einem Bedauern: „…, da …“, „sicher …, deshalb …“.
- 부모님 생각이 많이 **날 텐데** 영상 통화를 하면 좋겠어요. = Du vermisst deine Eltern sicher – Videoanrufe wären gut.
- 이것만 있으면 훨씬 편**할 텐데** 없어서 아쉬워요. = Damit wäre es viel einfacher – schade, dass es fehlt.
- Am Satzende **-을 텐데요**: Sorge/Bedauern („… das wäre doch …“).
Form: mit Batchim **-을 텐데**, ohne **-ㄹ 텐데**; Vergangenheit **-았/었을 텐데**.`,rules:`
mit Batchim | -을 텐데 | 많다 → 많을 텐데 · 있다 → 있을 텐데
ohne Batchim | -ㄹ 텐데 | 나다 → 날 텐데 · 편하다 → 편할 텐데 · 바쁘다 → 바쁠 텐데
Vergangenheit | -았/었을 텐데 | 힘들었을 텐데 · 고민했을 텐데`,examples:`
외국에 있으면 부모님 생각이 많이 날 텐데 영상 통화를 하면 좋을 것 같아요. | Abroad you must miss your parents – video calls would be nice. | Im Ausland vermisst man die Eltern sicher – Videoanrufe sind bestimmt schön.
이것만 있으면 훨씬 편할 텐데 지금은 없어서 아쉽습니다. | With this it would be much easier – it's a pity. | Damit wäre es viel einfacher – schade, dass es fehlt.
다른 친구들도 고민하고 있을 텐데 빨리 추천해야겠어요. | Others must be wondering too – I should recommend it quickly. | Andere überlegen sicher auch – ich sollte es schnell empfehlen.`,drills:`
부모님 생각이 많이 ___ 영상 통화를 해 보세요. (나다) | 날 텐데 | 나는 텐데,날 테데,난 텐데 | Du vermisst deine Eltern sicher – probier mal einen Videoanruf.
이 기능만 있으면 훨씬 ___ 없어서 아쉬워요. (편하다) | 편할 텐데 | 편한 텐데,편하을 텐데,편할 테니 | Mit dieser Funktion wäre es viel einfacher – schade.
지금 많이 ___ 나중에 전화할게요. (바쁘다) | 바쁠 텐데 | 바쁜 텐데,바쁘을 텐데,바빠 텐데 | Du bist sicher gerade beschäftigt – ich rufe später an.
혼자 이사하느라 ___. (힘들었다) | 힘들었을 텐데요 | 힘들 텐데었어요,힘든 텐데요,힘들었는 텐데요 | Allein umzuziehen war sicher anstrengend.`,mistakes:`
바쁜 텐데 | 바쁠 텐데 | -을/ㄹ 텐데
날 테데 | 날 텐데 | Schreibweise: 텐데`}]}),m({id:`k3-09`,number:9,book:a,title:`제 친구는 성격이 활발해요`,titleDe:`Mein Freund ist sehr lebhaft`,goal:`Charakter und Aussehen beschreiben, Eindrücke und frühere Zustände, Gründe nachschieben. Grammatik: -았/었었- (früher einmal), -아/어 보이다 (aussehen), -거든요 (weißt du, …).`,pages:`3A, S. 179–198`,words:`
내성적 | introverted | introvertiert
외향적 | extroverted | extrovertiert
농담 | joke | Witz, Scherz
밝다 | to be bright, cheerful | fröhlich, hell sein
사교적 | sociable | gesellig
적극적 | active, proactive | aktiv, engagiert
활발하다 | to be lively | lebhaft sein
유머가 있다 | to have a sense of humor | Humor haben
차갑다 | to be cold | kalt, kühl sein
실제로 | in reality | in Wirklichkeit
힘이 되다 | to be an encouragement | Kraft geben
위로 | comfort | Trost
둘도 없다 | to be second to none | einzigartig sein
젊다 | to be young | jung sein
날씬하다 | to be slim | schlank sein
뚱뚱하다 | to be fat | dick sein
손목시계 | wristwatch | Armbanduhr
아끼다 | to cherish, save | schätzen, sparsam umgehen
중학교 | middle school | Mittelschule
`,phrases:`
저는 내성적이어서 다른 사람들 앞에서 말을 잘 못해요. | I'm introverted, so I can't speak well in front of others. | Ich bin introvertiert und rede ungern vor anderen.
반 친구들은 쯔엉의 농담을 듣고 크게 웃었다. | The classmates laughed hard at Truong's joke. | Die Klasse hat laut über Truongs Witz gelacht.
미카 씨는 성격이 밝아서 같이 있으면 기분이 좋아져요. | Mika is cheerful, so being with her lifts your mood. | Mika ist fröhlich, mit ihr ist man gut gelaunt.
지연 씨는 사교적이어서 어디에서나 친구를 잘 사귀어요. | Jiyeon is sociable and makes friends anywhere. | Jiyeon ist gesellig und findet überall Freunde.
나타샤는 어려운 친구가 있으면 적극적으로 도와준다. | Natasha actively helps friends in trouble. | Natascha hilft Freunden in Not tatkräftig.
제 친구는 조용한 성격이지만 저랑 있을 때는 말을 많이 해요. | My friend is quiet, but talks a lot with me. | Mein Freund ist ruhig, mit mir redet er aber viel.
제 친구는 성격이 활발해서 친구들에게 인기가 많다. | My friend is lively and popular. | Mein Freund ist lebhaft und sehr beliebt.
민국 씨는 유머가 있어서 재미있는 이야기를 잘해요. | Minguk has a sense of humor and tells funny stories. | Minguk hat Humor und erzählt lustige Geschichten.
미라의 첫인상은 조금 차가워 보였었다. | Mira's first impression seemed a little cold. | Mira wirkte beim ersten Eindruck etwas kühl.
그런데 실제로는 친절하고 밝은 성격이다. | But in reality she's kind and cheerful. | In Wirklichkeit ist sie aber freundlich und fröhlich.
나도 미라에게 위로를 많이 받았다. | Mira comforted me a lot too. | Auch mir hat Mira oft Trost gespendet.
미라는 나에게 정말 둘도 없는 좋은 친구이다. | Mira is a friend like no other. | Mira ist für mich eine einzigartige Freundin.
저는 중학교 때 성격이 내성적이었었어요. | In middle school I used to be introverted. | In der Mittelschule war ich (damals) introvertiert.
작년에 이 식당에 왔었어요. | I came to this restaurant last year (once). | Letztes Jahr war ich schon mal in diesem Restaurant.
오늘 기분이 좋아 보여요. | You look like you're in a good mood today. | Du siehst heute gut gelaunt aus.
그 옷을 입으니까 젊어 보여요. | You look young in those clothes. | In dem Outfit siehst du jung aus.
이 손목시계를 아껴요. 아버지께서 주신 선물이거든요. | I cherish this watch. It was a gift from my father, you see. | Ich halte die Uhr in Ehren – sie ist nämlich ein Geschenk meines Vaters.
오늘은 일찍 갈게요. 내일 시험이 있거든요. | I'll leave early today. I have an exam tomorrow, you see. | Ich gehe heute früh – ich habe nämlich morgen eine Prüfung.
`,grammar:[{title:`-았/었었- – früher einmal (jetzt nicht mehr)`,explanation:`
**-았/었었-** (doppelte Vergangenheit) beschreibt etwas, das **früher so war** oder **einmal passiert ist**, aber **jetzt nicht mehr gilt** oder abgeschlossen ist.
- 중학교 때 내성적이**었었어요**. = Früher war ich introvertiert (jetzt nicht mehr).
- 작년에 이 식당에 **왔었어요**. = Ich war letztes Jahr schon mal hier.
- Unterschied: 부산에 **갔어요** (bin nach Busan gefahren – evtl. noch dort) / 부산에 **갔었어요** (war in Busan – bin zurück).
Form: Vergangenheit + **었**: 갔었어요, 먹었었어요, 했었어요.`,rules:`
ㅏ / ㅗ | -았었- | 가다 → 갔었어요 · 오다 → 왔었어요 · 많다 → 많았었어요
andere Vokale | -었었- | 먹다 → 먹었었어요 · 길다 → 길었었어요
하다 | 했었- | 하다 → 했었어요 · 날씬하다 → 날씬했었어요
Nomen | 이었었- / 였었- | 내성적이었었어요 · 가수였었어요`,examples:`
저는 중학교 때 성격이 내성적이었었어요. | In middle school I used to be introverted. | In der Mittelschule war ich introvertiert.
작년에 이 식당에 왔었어요. | I came here last year. | Letztes Jahr war ich schon mal hier.
어렸을 때는 머리가 길었었어요. | I had long hair when I was young. | Als Kind hatte ich lange Haare.`,drills:`
저는 중학교 때 내성적이___. | 었었어요 | 었어었요,였었어요요,이었어요었 | In der Mittelschule war ich introvertiert.
작년에 이 식당에 ___. (왔다 – jetzt nicht mehr dort) | 왔었어요 | 오았었어요,왔어었요,와었어요 | Letztes Jahr war ich schon mal in diesem Restaurant.
어렸을 때는 머리가 ___. (길다) | 길었었어요 | 길었어었요,길었었요,기었었어요 | Als Kind hatte ich lange Haare.
대학교 때 그 동아리에서 활동___. | 했었어요 | 하었었어요,했어었어요,했었요 | Im Studium war ich in dem Club aktiv.`,mistakes:`
(gilt noch) 지금도 서울에 살았었어요 | 지금도 서울에 살아요 | -었었- = jetzt nicht mehr`},{title:`-아/어 보이다 – aussehen, wirken`,explanation:`
**Adjektiv + -아/어 보이다** = „**sieht … aus**“, „**wirkt …**“ – ein Eindruck von außen:
- 기분이 좋**아 보여요**. = Du siehst gut gelaunt aus.
- 차가**워 보였어요**. = Sie wirkte kühl.
- 젊**어 보여요**. = Sie sieht jung aus.
Mit Nomen: **N처럼 보이다** / **N 같아 보이다** (학생처럼 보여요).
Form = -아/어-Form + **보이다**.`,rules:`
ㅏ / ㅗ | -아 보이다 | 좋다 → 좋아 보여요 · 작다 → 작아 보여요
andere Vokale | -어 보이다 | 젊다 → 젊어 보여요 · 크다 → 커 보여요 · 예쁘다 → 예뻐 보여요
하다 | 해 보이다 | 피곤하다 → 피곤해 보여요 · 날씬하다 → 날씬해 보여요
ㅂ-unregelmäßig | -워 보이다 | 차갑다 → 차가워 보여요 · 어렵다 → 어려워 보여요`,examples:`
오늘 기분이 좋아 보여요. | You look like you're in a good mood. | Du siehst heute gut gelaunt aus.
미라의 첫인상은 조금 차가워 보였어요. | Mira seemed a bit cold at first. | Mira wirkte anfangs etwas kühl.
그 옷을 입으니까 젊어 보여요. | You look young in those clothes. | In dem Outfit siehst du jung aus.`,drills:`
오늘 기분이 ___. (좋다) | 좋아 보여요 | 좋어 보여요,좋게 보여요,좋아 봐요 | Du siehst heute gut gelaunt aus.
얼굴이 ___. 어제 못 잤어요? (피곤하다) | 피곤해 보여요 | 피곤하 보여요,피곤하게 보여요,피곤해 봐요 | Du siehst müde aus. Nicht geschlafen?
첫인상이 조금 ___. (차갑다) | 차가워 보였어요 | 차갑어 보였어요,차갑게 보였어요,차가와 보였어요 | Der erste Eindruck war etwas kühl.
그 옷을 입으니까 ___. (젊다) | 젊어 보여요 | 젊아 보여요,젊게 보여요,젊어 봐요 | In dem Outfit siehst du jung aus.`,mistakes:`
좋게 보여요 | 좋아 보여요 | Eindruck → -아/어 보이다`},{title:`-거든요 – weißt du, …; nämlich (Grund nachschieben)`,explanation:`
**-거든요** liefert einen **Grund oder Hintergrund**, den der andere **noch nicht kennt** – nachgeschoben, im Gespräch: „…, weißt du“, „… nämlich“.
- 일찍 갈게요. 내일 시험이 있**거든요**. = Ich gehe früh. Ich habe nämlich morgen eine Prüfung.
- Auch als Einleitung einer Geschichte: 제가 어제 명동에 갔**거든요**. 그런데 … (Ich war gestern in Myeongdong, und …)
Nicht mit bekannten Tatsachen – dafür **-잖아요** (2과).
Form: Stamm + **거든요**; Nomen **이거든요**; Vergangenheit **-았/었거든요**.`,rules:`
Verb / Adjektiv | -거든요 | 있다 → 있거든요 · 바쁘다 → 바쁘거든요
Nomen | 이거든요 / 거든요 | 선물이거든요 · 친구거든요
Vergangenheit | -았/었거든요 | 갔거든요 · 못 잤거든요`,examples:`
오늘은 일찍 갈게요. 내일 시험이 있거든요. | I'll leave early. I have an exam tomorrow. | Ich gehe früh – ich habe nämlich morgen Prüfung.
이 시계를 아껴요. 아버지께서 주신 선물이거든요. | I cherish this watch – it's a gift from my father. | Ich halte die Uhr in Ehren – sie ist nämlich von meinem Vater.
피곤해요. 어제 잠을 못 잤거든요. | I'm tired. I couldn't sleep last night. | Ich bin müde – ich konnte nämlich nicht schlafen.`,drills:`
오늘은 일찍 갈게요. 내일 시험이 있___. | 거든요 | 잖아요거든,거던요,든요거 | Ich gehe früh – ich habe nämlich morgen Prüfung.
이 시계를 아껴요. 아버지께서 주신 ___. | 선물이거든요 | 선물거든요,선물이건든요,선물이었든요 | Die Uhr ist nämlich ein Geschenk meines Vaters.
피곤해요. 어제 잠을 못 ___. | 잤거든요 | 자거든요었,잤거던요,잔거든요 | Ich bin müde – ich konnte nämlich nicht schlafen.
요즘 좀 ___. 회사 일이 많거든요. (바쁘다) | 바빠요 | 바쁘거든요요,바빠거든,바쁜요 | Ich bin zurzeit beschäftigt – es gibt viel Arbeit.`,mistakes:`
선물거든요 | 선물이거든요 | nach Batchim → 이거든요`}]}),m({id:`k3-10`,number:10,book:a,title:`공부면 공부, 운동이면 운동 정말 못하는 게 없는 것 같아요`,titleDe:`Ob Lernen oder Sport – er kann einfach alles`,goal:`Fähigkeiten und Ruf beschreiben, Tendenzen ausdrücken, vergleichen. Grammatik: -는 편이다 (eher), 같이 (wie), N이면 N (ob … oder …).`,pages:`3A, S. 199–218`,words:`
능력 | ability | Fähigkeit
평판 | reputation | Ruf, Ansehen
관찰력 | power of observation | Beobachtungsgabe
기억력 | memory | Gedächtnis
다루다 | to handle, play (instrument) | umgehen mit, spielen
재능 | talent | Talent
집중하다 | to concentrate | sich konzentrieren
호기심 | curiosity | Neugier
뛰어나다 | to be outstanding | hervorragend sein
칭찬하다 | to praise | loben
소문 | rumor | Gerücht
인정받다 | to be recognized | anerkannt werden
솜씨 | skill, craftsmanship | Geschick
눈치가 빠르다 | to be quick-witted (socially) | ein feines Gespür haben
성실하다 | to be sincere, diligent | gewissenhaft sein
꼼꼼하다 | to be meticulous | sorgfältig sein
`,phrases:`
지연 씨는 한 번에 두 가지 일을 하는 능력이 있어요. | Jiyeon can do two things at once. | Jiyeon kann zwei Dinge gleichzeitig erledigen.
민국 씨는 관찰력이 좋아서 그림을 잘 그려요. | Minguk is observant, so he draws well. | Minguk hat eine gute Beobachtungsgabe und zeichnet gut.
저는 기억력이 나빠서 중요한 일을 자주 잊어버려요. | My memory is bad, so I often forget important things. | Ich habe ein schlechtes Gedächtnis und vergesse oft Wichtiges.
나타샤 씨는 무슨 악기를 다룰 수 있어요? | What instruments can Natasha play? | Welche Instrumente spielt Natascha?
지훈 씨는 외국어에 재능이 있어서 여러 나라의 말을 해요. | Jihoon has a talent for languages and speaks several. | Jihoon ist sprachbegabt und spricht mehrere Sprachen.
저는 공부를 할 때 주변이 시끄러우면 집중이 안 돼요. | I can't concentrate when it's noisy while studying. | Beim Lernen kann ich mich bei Lärm nicht konzentrieren.
가영 씨는 호기심이 많아서 질문이 많아요. | Gayoung is curious and asks lots of questions. | Gayoung ist neugierig und stellt viele Fragen.
그 사람은 일을 잘해서 회사에서 인정받고 있어요. | He works well and is recognized at the company. | Er arbeitet gut und ist in der Firma anerkannt.
어머니는 요리 솜씨가 뛰어나세요. | My mother's cooking skills are outstanding. | Meine Mutter kocht hervorragend.
저는 매운 음식을 잘 먹는 편이에요. | I'm pretty good at eating spicy food. | Scharfes Essen vertrage ich eher gut.
제 동생은 키가 큰 편이에요. | My sibling is fairly tall. | Mein Geschwister ist eher groß.
우리 반 친구들은 다 성실한 편이에요. | My classmates are all quite diligent. | Meine Klassenkameraden sind alle eher fleißig.
민수 씨는 가수같이 노래를 잘해요. | Minsu sings like a singer. | Minsu singt wie ein Sänger.
오늘은 봄날같이 따뜻하네요. | Today is as warm as a spring day. | Heute ist es warm wie an einem Frühlingstag.
공부면 공부, 운동이면 운동 정말 못하는 게 없는 것 같아요. | Studying or sports – he seems to be good at everything. | Ob Lernen oder Sport – er kann einfach alles.
노래면 노래, 춤이면 춤 다 잘해요. | Singing or dancing, she's good at both. | Ob Singen oder Tanzen – sie kann alles.
`,grammar:[{title:`-는 편이다 – eher, ziemlich (Tendenz)`,explanation:`
**-는 편이다** = „**eher** …“, „**ziemlich** …“, „gehört zu denen, die …“: eine **Tendenz** statt einer absoluten Aussage – sehr typisch und höflich-zurückhaltend im Koreanischen.
- 매운 음식을 잘 먹**는 편이에요**. = Scharfes vertrage ich eher gut.
- 키가 **큰 편이에요**. = Er ist eher groß.
Form:
- **Verb**: **-는 편이다** (먹는 편, 자는 편) – oft mit Adverb (잘, 많이, 자주, 일찍)
- **Adjektiv**: **-은/ㄴ 편이다** (큰 편, 성실한 편, 많은 편)
- Vergangenheit (Verb): **-은 편이었다**`,rules:`
Verb | -는 편이다 | 먹다 → 잘 먹는 편이에요 · 자다 → 일찍 자는 편이에요
Adjektiv mit Batchim | -은 편이다 | 많다 → 많은 편이에요 · 작다 → 작은 편이에요
Adjektiv ohne Batchim | -ㄴ 편이다 | 크다 → 큰 편이에요 · 성실하다 → 성실한 편이에요`,examples:`
저는 매운 음식을 잘 먹는 편이에요. | I'm pretty good with spicy food. | Scharfes Essen vertrage ich eher gut.
제 동생은 키가 큰 편이에요. | My sibling is fairly tall. | Mein Geschwister ist eher groß.
우리 반 친구들은 다 성실한 편이에요. | My classmates are all quite diligent. | Meine Klassenkameraden sind alle eher fleißig.`,drills:`
저는 매운 음식을 잘 먹___ 편이에요. | 는 | 은,을,기 | Scharfes Essen vertrage ich eher gut.
제 동생은 키가 ___ 편이에요. (크다) | 큰 | 크는,클,커 | Mein Geschwister ist eher groß.
저는 아침에 일찍 ___ 편이에요. (일어나다) | 일어나는 | 일어난,일어날,일어나기 | Ich stehe eher früh auf.
우리 반 친구들은 다 ___ 편이에요. (성실하다) | 성실한 | 성실하는,성실할,성실해 | Meine Klassenkameraden sind alle eher fleißig.`,mistakes:`
크는 편 | 큰 편 | Adjektiv → 은/ㄴ 편
먹은 편이에요 (Gewohnheit jetzt) | 먹는 편이에요 | Verb Gegenwart → 는 편`},{title:`N같이 – wie (Vergleich)`,explanation:`
**같이** direkt am Nomen = „**wie** …“ (gleich wie **처럼**, Band 2, 16과):
- 가수**같이** 노래를 잘해요. = Er singt wie ein Sänger.
- 봄날**같이** 따뜻해요. = Warm wie an einem Frühlingstag.
Achtung: **같이** mit Leerzeichen nach einem Nomen + 와/과/하고 heißt „zusammen“: 친구와 **같이** 가요 (mit einem Freund zusammen).
Verwandt: **N 같은** + Nomen: 가수 **같은** 사람 (ein Mensch wie ein Sänger).`,rules:`
direkt am Nomen | N같이 = N처럼 | 가수같이 · 봄날같이 · 아이같이
vor Nomen | N 같은 + Nomen | 꿈 같은 이야기 · 가수 같은 목소리
„zusammen“ | N와/과/하고 같이 | 친구와 같이 · 가족하고 같이`,examples:`
민수 씨는 가수같이 노래를 잘해요. | Minsu sings like a singer. | Minsu singt wie ein Sänger.
오늘은 봄날같이 따뜻하네요. | Today is warm like a spring day. | Heute ist es warm wie an einem Frühlingstag.
아이같이 웃어요. | She laughs like a child. | Sie lacht wie ein Kind.`,drills:`
민수 씨는 가수___ 노래를 잘해요. | 같이 | 같은,보다,하고 | Minsu singt wie ein Sänger.
오늘은 봄날___ 따뜻하네요. | 같이 | 같은,보다,만큼이 | Heute ist es warm wie an einem Frühlingstag.
꿈 ___ 이야기예요. | 같은 | 같이,처럼,보다 | Das ist eine Geschichte wie ein Traum.`,mistakes:`
가수같은 노래해요 | 가수같이 노래해요 | vor Verb → 같이`},{title:`N이면 N – ob … oder … (in allem gut)`,explanation:`
**N이면 N, N이면 N** (Zusatzgrammatik) betont, dass jemand **in jedem genannten Bereich** gut ist: „ob A oder B – (er kann alles)“.
- 공부**면** 공부, 운동**이면** 운동 못하는 게 없어요. = Ob Lernen oder Sport – er kann alles.
- 노래**면** 노래, 춤**이면** 춤 다 잘해요.
Form: nach Batchim **이면**, nach Vokal **면**.`,rules:`
nach Batchim | N이면 N | 운동이면 운동 · 춤이면 춤 · 음식이면 음식
nach Vokal | N면 N | 공부면 공부 · 노래면 노래 · 요리면 요리`,examples:`
공부면 공부, 운동이면 운동 정말 못하는 게 없는 것 같아요. | Studying or sports – he's good at everything. | Ob Lernen oder Sport – er kann einfach alles.
노래면 노래, 춤이면 춤 다 잘해요. | Singing or dancing – she does it all well. | Ob Singen oder Tanzen – sie kann alles.
요리면 요리, 청소면 청소 우리 엄마는 다 잘하세요. | Cooking or cleaning – my mom is great at all of it. | Ob Kochen oder Putzen – meine Mutter kann alles.`,drills:`
공부___ 공부, 운동이면 운동 못하는 게 없어요. | 면 | 이면,는,도 | Ob Lernen oder Sport – er kann alles.
노래면 노래, 춤___ 춤 다 잘해요. | 이면 | 면,은,이나 | Ob Singen oder Tanzen – sie kann alles.
요리면 요리, 청소___ 청소 다 잘하세요. | 면 | 이면,는,나 | Ob Kochen oder Putzen – sie kann alles.`,mistakes:`
운동면 운동 | 운동이면 운동 | nach Batchim → 이면`}]}),m({id:`k3-11`,number:11,book:o,title:`채소를 사려거든 시장에 가세요`,titleDe:`Wenn du Gemüse kaufen willst, geh auf den Markt`,goal:`Lebensmittel, Obst, Gemüse und Meeresfrüchte; Zweck und Bedingung ausdrücken. Grammatik: -기 위해 (um zu), -거든 (wenn – mit Aufforderung).`,pages:`3B, S. 19–38`,words:`
식품 | food products | Lebensmittel
채소 | vegetables | Gemüse
고구마 | sweet potato | Süßkartoffel
당근 | carrot | Karotte
마늘 | garlic | Knoblauch
레몬 | lemon | Zitrone
수박 | watermelon | Wassermelone
복숭아 | peach | Pfirsich
익다 | to ripen | reif werden
오이 | cucumber | Gurke
파 | green onion | Frühlingszwiebel
호박 | pumpkin | Kürbis
죽 | porridge | Brei
조개 | clam | Muschel
국물 | broth | Brühe
해물 | seafood | Meeresfrüchte
오징어 | squid | Tintenfisch
새우 | shrimp | Garnele
배추 | napa cabbage | Chinakohl
고추 | chili pepper | Chili
효능 | effect, benefit | Wirkung
모으다 | to collect, save | sammeln, sparen
안다 | to hold, hug | umarmen, im Arm halten
점수 | score | Punktzahl
`,phrases:`
고구마는 달고 맛있어요. | Sweet potatoes are sweet and tasty. | Süßkartoffeln sind süß und lecker.
어머니는 매일 아침에 당근 주스를 드세요. | My mother drinks carrot juice every morning. | Meine Mutter trinkt jeden Morgen Karottensaft.
고기는 마늘과 같이 먹으면 더 맛있어요. | Meat tastes better with garlic. | Fleisch schmeckt mit Knoblauch besser.
감기에 걸렸을 때 따뜻한 물에 레몬을 잘라서 넣어 마시면 좋다. | With a cold, it's good to drink warm water with lemon. | Bei Erkältung hilft warmes Wasser mit Zitrone.
날씨가 더우니까 시원한 수박을 먹읍시다. | It's hot, so let's eat cool watermelon. | Es ist heiß, lass uns kühle Wassermelone essen.
요즘 복숭아가 잘 익어서 아주 달아요. | Peaches are ripe now and very sweet. | Die Pfirsiche sind jetzt reif und sehr süß.
오이는 물이 많아요. | Cucumbers are watery. | Gurken haben viel Wasser.
라면에 파를 넣어서 먹으면 더 맛있어요. | Ramyeon tastes better with green onions. | Ramyeon schmeckt mit Frühlingszwiebeln besser.
노란 호박으로 죽을 만들어 먹었어요. | I made porridge with yellow pumpkin. | Ich habe Kürbisbrei gekocht.
칼국수에 조개를 넣으면 국물이 시원해요. | Clams make the noodle broth refreshing. | Muscheln machen die Nudelbrühe frisch.
바닷가에 가면 해물을 먹고 싶어요. | When I go to the sea I want seafood. | Am Meer will ich Meeresfrüchte essen.
오징어는 다리가 10개입니다. | A squid has ten legs. | Ein Tintenfisch hat zehn Arme.
제 동생은 새우가 들어간 음식은 다 좋아해요. | My sibling loves any food with shrimp. | Mein Geschwister mag alles mit Garnelen.
친구와 같이 점심을 먹기 위해 친구가 올 때까지 기다렸어요. | I waited for my friend to have lunch together. | Ich habe gewartet, um mit meinem Freund zu essen.
한국어를 배우기 위해 세종학당에 다녀요. | I attend the King Sejong Institute to learn Korean. | Um Koreanisch zu lernen, gehe ich zum Sejong-Institut.
내년에 집을 사기 위해 돈을 모으고 있어요. | I'm saving money to buy a house next year. | Ich spare, um nächstes Jahr eine Wohnung zu kaufen.
시험에서 좋은 점수를 받기 위해 열심히 공부하고 있어요. | I'm studying hard to get a good score. | Ich lerne fleißig, um eine gute Punktzahl zu bekommen.
집에 도착하거든 전화해 주세요. | Call me when you get home. | Ruf mich an, wenn du zu Hause bist.
내일 날씨가 좋거든 산책을 갑시다. | If the weather is nice tomorrow, let's take a walk. | Wenn morgen schönes Wetter ist, gehen wir spazieren.
부산에 빨리 가려거든 KTX를 타세요. | If you want to get to Busan fast, take the KTX. | Wenn du schnell nach Busan willst, nimm den KTX.
채소를 사려거든 시장에 가세요. | If you want to buy vegetables, go to the market. | Wenn du Gemüse kaufen willst, geh auf den Markt.
`,grammar:[{title:`-기 위해(서) / N을 위해(서) – um zu, für`,explanation:`
**-기 위해(서)** nennt den **Zweck** – klarer und formeller als -으려고: „**um** … **zu**“.
- 한국어를 배우**기 위해** 세종학당에 다녀요. = Um Koreanisch zu lernen, gehe ich zum Sejong-Institut.
- Mit Nomen: **N을/를 위해(서)** = „für“: 건강**을 위해** 운동해요. 가족**을 위해서** 일해요.
- Vor Nomen: **-기 위한** + Nomen (돈을 모으기 위한 방법).
Nur mit **Verben**; Subjekt in beiden Teilen gleich.`,rules:`
Verb | -기 위해(서) | 배우다 → 배우기 위해 · 사다 → 사기 위해서 · 받다 → 받기 위해
Nomen | N을/를 위해(서) | 건강을 위해 · 가족을 위해서 · 미래를 위해
vor Nomen | -기 위한 / N을 위한 | 살을 빼기 위한 운동 · 아이들을 위한 책`,examples:`
한국어를 배우기 위해 세종학당에 다녀요. | I attend the institute to learn Korean. | Um Koreanisch zu lernen, gehe ich zum Sejong-Institut.
내년에 집을 사기 위해 돈을 모으고 있어요. | I'm saving to buy a house next year. | Ich spare für eine Wohnung nächstes Jahr.
건강을 위해 매일 운동해요. | I exercise every day for my health. | Für meine Gesundheit mache ich jeden Tag Sport.`,drills:`
한국어를 배우___ 세종학당에 다녀요. | 기 위해 | 기 위한,려고서,는 위해 | Um Koreanisch zu lernen, gehe ich zum Sejong-Institut.
해물 스파게티를 ___ 요리법을 찾아봤어요. (만들다) | 만들기 위해 | 만들기 위한,만드는 위해,만들어 위해 | Um Meeresfrüchte-Spaghetti zu kochen, habe ich ein Rezept gesucht.
한국 문화를 ___ 한국 영화를 보고 있어요. (이해하다) | 이해하기 위해 | 이해하기 위한,이해해 위해,이해할 위해 | Um die Kultur zu verstehen, schaue ich koreanische Filme.
건강___ 위해 매일 운동해요. | 을 | 를,이,기 | Für meine Gesundheit mache ich jeden Tag Sport.`,mistakes:`
건강하기 위해 (geht) / 건강을 위해 | 건강을 위해 | mit Nomen: N을 위해
사기 위한 돈을 모아요 | 사기 위해 돈을 모아요 | vor Verb: 위해, vor Nomen: 위한`},{title:`-거든 – wenn (mit Aufforderung / Vorschlag)`,explanation:`
**-거든** = „**wenn** …“ – wie -으면, aber danach kommt **immer** eine **Aufforderung, Bitte, ein Vorschlag oder Vorsatz** (-으세요, -읍시다, -을게요, -을래요).
- 집에 도착하**거든** 전화해 주세요. = Ruf an, wenn du zu Hause bist.
- 내일 날씨가 좋**거든** 산책을 갑시다. = Wenn das Wetter morgen schön ist, gehen wir spazieren.
- Häufig: **-으려거든** = „wenn du … willst“: 채소를 사**려거든** 시장에 가세요.
Achtung: Nicht verwechseln mit **-거든요** (9과, „nämlich“) am Satzende.`,rules:`
Verb / Adjektiv | -거든 | 오다 → 오거든 · 좋다 → 좋거든 · 도착하다 → 도착하거든
„wenn du … willst“ | -(으)려거든 | 사다 → 사려거든 · 가다 → 가려거든 · 먹다 → 먹으려거든`,examples:`
집에 도착하거든 전화해 주세요. | Call me when you get home. | Ruf an, wenn du zu Hause bist.
내일 날씨가 좋거든 산책을 갑시다. | If the weather is nice, let's walk. | Wenn das Wetter schön ist, gehen wir spazieren.
채소를 사려거든 시장에 가세요. | If you want vegetables, go to the market. | Wenn du Gemüse kaufen willst, geh auf den Markt.`,drills:`
집에 도착하___ 전화해 주세요. | 거든 | 거든요,니까요,아서 | Ruf an, wenn du zu Hause bist.
내일 날씨가 좋___ 산책을 갑시다. | 거든 | 아서,기 때문에,거든요 | Wenn das Wetter schön ist, gehen wir spazieren.
부산에 빨리 ___ KTX를 타세요. (가다) | 가려거든 | 가거든려,가려고든,갈려거든 | Wenn du schnell nach Busan willst, nimm den KTX.
아기를 ___ 손을 씻고 오세요. (안다) | 안으려거든 | 안려거든,안거든려,안으려고든 | Wenn du das Baby halten willst, wasch dir die Hände.`,mistakes:`
비가 오거든 길이 막혀요 | 비가 오면 길이 막혀요 | nach -거든 kommt Aufforderung/Vorschlag
가거든요 (wenn) | 가거든 | -거든요 = nämlich`}]}),m({id:`k3-12`,number:12,book:o,title:`오늘은 제가 점심을 살 테니 새로 생긴 한식당에 가요`,titleDe:`Ich lade zum Mittagessen ein – lass uns ins neue koreanische Restaurant`,goal:`Restaurants empfehlen und bewerten, einladen. Grammatik: -을 테니(까) (ich werde …, also …), -도록 (damit, so dass).`,pages:`3B, S. 39–58`,words:`
외식 | eating out | auswärts essen
레스토랑 | restaurant (Western) | Restaurant
분식집 | snack bar | Imbiss
분점 | branch | Filiale
본점 | main store | Hauptgeschäft
체인점 | chain store | Kette, Filiale
뷔페 | buffet | Buffet
한식당 | Korean restaurant | koreanisches Restaurant
붐비다 | to be crowded | überfüllt sein
저렴하다 | to be inexpensive | günstig sein
지저분하다 | to be messy | unordentlich sein
깔끔하다 | to be neat | ordentlich, sauber sein
쾌적하다 | to be pleasant | angenehm sein
부담스럽다 | to be burdensome | belastend, zu viel sein
불친절하다 | to be unkind | unfreundlich sein
한산하다 | to be quiet, not busy | ruhig, leer sein
실내 | indoors | innen
홍보하다 | to promote | werben
회식 | staff dinner | Firmenessen
반드시 | surely, without fail | unbedingt, sicher
`,phrases:`
이 건물 1층에는 스파게티가 맛있는 레스토랑이 있어요. | There's a restaurant with great spaghetti on the 1st floor. | Im Erdgeschoss gibt es ein Restaurant mit leckeren Spaghetti.
가영 씨는 떡볶이와 김밥을 좋아해서 분식집에 자주 가요. | Gayoung loves tteokbokki and gimbap, so she often goes to snack bars. | Gayoung mag Tteokbokki und Gimbap und geht oft in den Imbiss.
대전에서 제일 유명한 빵집의 분점이 서울에도 생겼다. | The most famous bakery in Daejeon opened a branch in Seoul. | Die berühmteste Bäckerei aus Daejeon hat eine Filiale in Seoul eröffnet.
뷔페에는 여러 종류의 음식이 다양하게 있어요. | Buffets have many kinds of food. | Am Buffet gibt es viele verschiedene Gerichte.
요즘은 외국에도 한국 음식을 파는 한식당이 많이 생겼어요. | Many Korean restaurants have opened abroad these days. | Im Ausland gibt es jetzt viele koreanische Restaurants.
주말에는 도로가 차들로 붐벼요. | On weekends the roads are crowded with cars. | Am Wochenende sind die Straßen voller Autos.
이 식당은 음식 가격이 저렴해서 학생들에게 인기가 많아요. | This restaurant is cheap and popular with students. | Das Restaurant ist günstig und bei Studenten beliebt.
며칠 동안 청소를 못 해서 방이 지저분해요. | I couldn't clean for days, so my room is messy. | Ich konnte tagelang nicht putzen, mein Zimmer ist unordentlich.
식당이 깔끔하고 넓어서 쾌적한 분위기에서 식사할 수 있어요. | The restaurant is neat and spacious – a pleasant place to eat. | Das Restaurant ist sauber und groß, man isst in angenehmer Atmosphäre.
콘서트 표 가격이 비싸서 좀 부담스러웠지만 공연은 좋았어요. | The ticket was a bit pricey, but the concert was good. | Die Karte war etwas teuer, aber das Konzert war gut.
마트에 다녀올 테니 동생 잘 보고 있어. | I'll go to the store, so watch your sibling. | Ich gehe kurz einkaufen, pass auf dein Geschwister auf.
제가 점심을 준비할 테니 민수 씨는 설거지를 해 주세요. | I'll make lunch, so Minsu, please do the dishes. | Ich koche, Minsu, du spülst bitte ab.
경찰이 반드시 범인을 잡을 테니 걱정하지 마세요. | The police will surely catch the culprit, so don't worry. | Die Polizei wird den Täter sicher fassen, keine Sorge.
거기는 비쌀 테니 우리가 늘 가는 가게에 가요. | That place must be expensive – let's go to our usual spot. | Dort ist es sicher teuer, gehen wir in unseren Stammladen.
지금은 길이 막힐 테니 지하철로 가요. | The roads will be jammed now, so let's take the subway. | Jetzt ist sicher Stau, nehmen wir die U-Bahn.
오늘은 제가 점심을 살 테니 새로 생긴 한식당에 가요. | I'll treat you to lunch today, so let's go to the new Korean restaurant. | Heute lade ich ein – gehen wir ins neue koreanische Restaurant.
감기에 걸리지 않도록 옷을 따뜻하게 입으세요. | Dress warmly so you don't catch a cold. | Zieh dich warm an, damit du dich nicht erkältest.
늦지 않도록 일찍 출발합시다. | Let's leave early so we're not late. | Lass uns früh losgehen, damit wir nicht zu spät kommen.
`,grammar:[{title:`-을 테니(까) – ich werde …, also … / sicher …, also …`,explanation:`
**-을 테니(까)** hat zwei Seiten:
1. **Eigene Absicht → Bitte an den anderen**: „Ich (werde) …, also (tu du) …“
   - 제가 점심을 **살 테니** 한식당에 가요. = Ich lade ein, also gehen wir ins Restaurant.
   - 제가 준비**할 테니** 설거지를 해 주세요.
2. **Starke Vermutung → Rat**: „… ist sicher so, also …“
   - 길이 막**힐 테니** 지하철로 가요. = Es ist sicher Stau, nimm die U-Bahn.
Danach steht typischerweise eine **Aufforderung oder ein Vorschlag**.
Form: mit Batchim **-을 테니**, ohne **-ㄹ 테니**.`,rules:`
mit Batchim | -을 테니(까) | 먹다 → 먹을 테니 · 잡다 → 잡을 테니
ohne Batchim | -ㄹ 테니(까) | 사다 → 살 테니 · 준비하다 → 준비할 테니 · 비싸다 → 비쌀 테니
Stamm auf ㄹ | ㄹ 테니 | 만들다 → 만들 테니`,examples:`
오늘은 제가 점심을 살 테니 새로 생긴 한식당에 가요. | I'll treat you, so let's go to the new restaurant. | Heute lade ich ein – gehen wir ins neue Restaurant.
제가 점심을 준비할 테니 민수 씨는 설거지를 해 주세요. | I'll make lunch, you do the dishes. | Ich koche, du spülst ab.
지금은 길이 막힐 테니 지하철로 가요. | The roads will be jammed – take the subway. | Jetzt ist sicher Stau, nehmen wir die U-Bahn.`,drills:`
오늘은 제가 점심을 ___ 한식당에 가요. (사다) | 살 테니 | 사을 테니,산 테니,살 텐데니 | Heute lade ich ein, gehen wir ins koreanische Restaurant.
제가 점심을 ___ 설거지를 해 주세요. (준비하다) | 준비할 테니 | 준비한 테니,준비하을 테니,준비할 텐니 | Ich koche, spül du bitte ab.
거기는 ___ 늘 가는 가게에 가요. (비싸다) | 비쌀 테니 | 비싼 테니,비싸을 테니,비쌀 테데 | Dort ist es sicher teuer, gehen wir in den Stammladen.
경찰이 반드시 범인을 ___ 걱정하지 마세요. (잡다) | 잡을 테니 | 잡ㄹ 테니,잡은 테니,잡을 테데 | Die Polizei fasst den Täter sicher, keine Sorge.`,mistakes:`
살 테니 점심이 맛있어요 | 살 테니 같이 가요 | danach: Aufforderung/Vorschlag
산 테니 | 살 테니 | -을/ㄹ 테니`},{title:`-도록 – damit, so dass`,explanation:`
**-도록** = „**damit** …“, „**so dass** …“ – Ziel oder gewünschtes Ergebnis der Handlung:
- 감기에 걸리지 않**도록** 옷을 따뜻하게 입으세요. = Zieh dich warm an, damit du dich nicht erkältest.
- 늦지 않**도록** 일찍 출발합시다.
- Auch „bis (zu einem Grad)“: 밤새**도록** 이야기했어요 (bis tief in die Nacht).
Ähnlich wie **-게** (Band 2, 7과), aber etwas förmlicher. Form: Stamm + **도록**.`,rules:`
alle Stämme | -도록 | 걸리다 → 걸리지 않도록 · 늦다 → 늦지 않도록 · 볼 수 있다 → 볼 수 있도록
Grad / Zeit | -도록 | 밤새도록 · 목이 아프도록`,examples:`
감기에 걸리지 않도록 옷을 따뜻하게 입으세요. | Dress warmly so you don't catch a cold. | Zieh dich warm an, damit du dich nicht erkältest.
늦지 않도록 일찍 출발합시다. | Let's leave early so we're not late. | Lass uns früh losgehen, damit wir nicht zu spät kommen.
모두 잘 볼 수 있도록 글씨를 크게 썼어요. | I wrote big so everyone can see. | Ich habe groß geschrieben, damit alle es sehen können.`,drills:`
감기에 걸리지 않___ 옷을 따뜻하게 입으세요. | 도록 | 려고,아서,니까 | Zieh dich warm an, damit du dich nicht erkältest.
늦지 ___ 일찍 출발합시다. | 않도록 | 말도록,않게도록,않아도록 | Lass uns früh losgehen, damit wir nicht zu spät kommen.
모두 잘 볼 수 있___ 크게 썼어요. | 도록 | 어서,으려고,기에 | Ich habe groß geschrieben, damit alle es sehen können.`,mistakes:`
늦지 말도록 | 늦지 않도록 | „damit nicht“ = -지 않도록`}]}),m({id:`k3-13`,number:13,book:o,title:`고기를 양념에 넣고 나서 30분 기다립니다`,titleDe:`Fleisch marinieren, dann 30 Minuten warten`,goal:`Kochen: Zubereitungsarten und Rezepte erklären. Grammatik: -는 만큼 / N만큼 (so viel wie), -고 나다 (nachdem … fertig).`,pages:`3B, S. 59–78`,words:`
요리 방법 | cooking method | Zubereitungsart
볶다 | to stir-fry | anbraten
굽다 | to grill, bake | grillen, backen
찌다 | to steam | dämpfen
삶다 | to boil | kochen (in Wasser)
끓이다 | to boil (soup) | (auf)kochen
튀김 | fried food | Frittiertes
바삭하다 | to be crispy | knusprig sein
옥수수 | corn | Mais
감자 | potato | Kartoffel
간식 | snack | Snack, Zwischenmahlzeit
명절 | traditional holiday | traditioneller Feiertag
전 | Korean pancake | Jeon (koreanischer Pfannkuchen)
부치다 | to pan-fry | in der Pfanne braten
불리다 | to soak | einweichen
다듬다 | to trim (vegetables) | putzen (Gemüse)
데치다 | to blanch | blanchieren
섞다 | to mix | mischen
썰다 | to slice | schneiden
월급 | salary | Gehalt
보람 | reward, satisfaction | Erfüllung, Lohn der Mühe
`,phrases:`
어머니는 갈비를 먹기 좋게 잘라서 주셨어요. | My mother cut the ribs into bite-size pieces. | Meine Mutter hat die Rippchen mundgerecht geschnitten.
여름에는 간식으로 옥수수나 감자를 쪄 먹습니다. | In summer we steam corn or potatoes as a snack. | Im Sommer dämpfen wir Mais oder Kartoffeln als Snack.
튀김은 바삭하게 튀겨야 맛있습니다. | Fried food must be crispy to taste good. | Frittiertes muss knusprig sein.
밥을 짓기 전에 쌀을 물에 불려야 더 맛이 좋아요. | Soak the rice before cooking for better taste. | Reis schmeckt besser, wenn man ihn vorher einweicht.
명절에 여러 종류의 전을 부쳐서 먹는다. | On holidays we fry many kinds of jeon. | An Feiertagen brät man verschiedene Jeon.
물이 끓으면 채소를 넣고 데치세요. | When the water boils, blanch the vegetables. | Wenn das Wasser kocht, die Gemüse blanchieren.
아는 만큼 보인다. | You see as much as you know. | Man sieht so viel, wie man weiß.
누구나 일한 만큼 월급을 받아야 해요. | Everyone should be paid for as much as they work. | Jeder sollte so viel verdienen, wie er arbeitet.
기대가 높은 만큼 실망도 컸다. | The disappointment was as great as the expectation. | Die Enttäuschung war so groß wie die Erwartung.
리사 씨가 기쁜 만큼 저도 기뻐요. | I'm as happy as Lisa is. | Ich freue mich genauso wie Lisa.
먹을 만큼 드세요. 다 안 드셔도 돼요. | Eat as much as you like. You don't have to finish. | Nimm so viel du magst, du musst nicht alles essen.
힘든 만큼 보람도 커요. | It's hard, but just as rewarding. | Es ist anstrengend, aber genauso erfüllend.
요즘은 주말도 평일만큼 바빠요. | These days weekends are as busy as weekdays. | Zurzeit ist das Wochenende so stressig wie die Woche.
먼저 영화를 보고 나서 쇼핑을 합시다. | Let's watch the movie first, then shop. | Erst schauen wir den Film, dann gehen wir einkaufen.
노래를 부르고 나니 배가 고파요. | After singing I'm hungry. | Nach dem Singen habe ich Hunger.
고기를 양념에 넣고 나서 30분 기다립니다. | Put the meat in the marinade, then wait 30 minutes. | Fleisch marinieren, dann 30 Minuten warten.
`,grammar:[{title:`-는 만큼 / N만큼 – so viel wie, in dem Maß wie`,explanation:`
**만큼** drückt **gleiches Maß** aus: „so (viel) wie …“.
- Mit Nomen: **N만큼**: 평일**만큼** 바빠요 (so beschäftigt wie unter der Woche), 저**만큼** (so wie ich).
- Mit Verb/Adjektiv: **-는/은/을 만큼**:
  - Verb jetzt **-는 만큼** (아는 만큼), vergangen **-은 만큼** (일한 만큼), Zukunft/Menge **-을 만큼** (먹을 만큼)
  - Adjektiv **-은 만큼** (높은 만큼, 기쁜 만큼)
- Auch als Grund („da …“): 기대가 높**은 만큼** 실망도 컸다.`,rules:`
Nomen | N만큼 | 평일만큼 · 저만큼 · 가수만큼
Verb (jetzt) | -는 만큼 | 알다 → 아는 만큼 · 먹다 → 먹는 만큼
Verb (vorbei) | -은/ㄴ 만큼 | 일하다 → 일한 만큼 · 노력하다 → 노력한 만큼
Verb (Menge, Zukunft) | -을/ㄹ 만큼 | 먹다 → 먹을 만큼
Adjektiv | -은/ㄴ 만큼 | 높다 → 높은 만큼 · 힘들다 → 힘든 만큼`,examples:`
아는 만큼 보인다. | You see as much as you know. | Man sieht so viel, wie man weiß.
누구나 일한 만큼 월급을 받아야 해요. | Everyone should earn according to their work. | Jeder sollte so viel verdienen, wie er arbeitet.
요즘은 주말도 평일만큼 바빠요. | Weekends are as busy as weekdays. | Das Wochenende ist so stressig wie die Woche.`,drills:`
먹을 ___ 드세요. 다 안 드셔도 돼요. | 만큼 | 처럼,보다,대로만 | Nimm so viel du magst.
힘든 ___ 보람도 커요. | 만큼 | 처럼,보다,대신 | Es ist anstrengend, aber genauso erfüllend.
요즘은 주말도 평일___ 바빠요. | 만큼 | 보다는,처럼이,만 | Das Wochenende ist so stressig wie die Woche.
누구나 ___ 만큼 월급을 받아야 해요. (일했다) | 일한 | 일하는,일할,일했는 | Jeder sollte so viel verdienen, wie er gearbeitet hat.
노력___ 만큼 좋은 결과가 있을 거예요. | 한 | 하는,할,했은 | Du wirst so gute Ergebnisse haben, wie du dich bemüht hast.`,mistakes:`
평일 만큼 (Leerzeichen bei Nomen) | 평일만큼 | N만큼 zusammen
아는만큼 (bei Verb zusammen) | 아는 만큼 | nach Verbform mit Leerzeichen`},{title:`-고 나다 – nachdem … (fertig), erst … dann`,explanation:`
**-고 나다** betont, dass eine Handlung **ganz abgeschlossen** ist, bevor die nächste beginnt: „nachdem … (fertig war)“.
- 양념에 넣**고 나서** 30분 기다립니다. = Erst marinieren, dann 30 Minuten warten.
- 영화를 보**고 나서** 쇼핑을 합시다. = Erst den Film, dann einkaufen.
- **-고 나니(까)**: nach dem Fertigsein merkt man etwas: 노래를 부르**고 나니** 배가 고파요.
- **-고 나면**: wenn … erst fertig ist: 시험이 끝나**고 나면** 여행을 갈 거예요.`,rules:`
danach | -고 나서 | 넣다 → 넣고 나서 · 보다 → 보고 나서
und dann merkte ich | -고 나니(까) | 부르다 → 부르고 나니 · 먹다 → 먹고 나니
wenn fertig | -고 나면 | 끝나다 → 끝나고 나면`,examples:`
고기를 양념에 넣고 나서 30분 기다립니다. | Marinate the meat, then wait 30 minutes. | Fleisch marinieren, dann 30 Minuten warten.
먼저 영화를 보고 나서 쇼핑을 합시다. | Let's watch the movie first, then shop. | Erst schauen wir den Film, dann gehen wir einkaufen.
노래를 부르고 나니 배가 고파요. | After singing I'm hungry. | Nach dem Singen habe ich Hunger.`,drills:`
고기를 양념에 넣___ 30분 기다립니다. | 고 나서 | 고 나니,어서 나서,기 전에 | Fleisch marinieren, dann 30 Minuten warten.
먼저 영화를 보___ 쇼핑을 합시다. | 고 나서 | 아서 나서,고서 나,기 후에 | Erst schauen wir den Film, dann gehen wir einkaufen.
노래를 부르고 ___ 배가 고파요. | 나니 | 나서니,난니,나면서 | Nach dem Singen habe ich Hunger.
청소를 하고 ___ 방이 깨끗해졌어요. | 나니 | 나서니,나면,나도 | Nach dem Putzen ist das Zimmer sauber.`,mistakes:`
넣어 나서 | 넣고 나서 | -고 나다`}]}),m({id:`k3-14`,number:14,book:o,title:`휴가철이 다 되어 가는데 휴가 계획은 세웠어요?`,titleDe:`Bald ist Urlaubszeit – hast du schon Pläne?`,goal:`Termine und Pläne, Veränderungen über die Zeit, Gründe und Absichten anderer. Grammatik: -아/어 가다 / 오다 (fortlaufend), -는다고 (weil / um – Grund).`,pages:`3B, S. 79–98`,words:`
휴가철 | vacation season | Urlaubszeit
여름철 | summertime | Sommerzeit
겨울철 | wintertime | Winterzeit
비수기 | off-season | Nebensaison
성수기 | peak season | Hochsaison
교통편 | transportation | Verkehrsverbindung
변경하다 | to change | ändern
추가되다 | to be added | hinzukommen
연기하다 | to postpone | verschieben
비교하다 | to compare | vergleichen
용돈 | pocket money | Taschengeld
나뭇잎 | leaf | Blatt
닮다 | to resemble | ähneln
돌보다 | to look after | sich kümmern um
봉사 | volunteering | ehrenamtliche Arbeit
꺼내다 | to take out | herausnehmen
옷장 | wardrobe | Kleiderschrank
`,phrases:`
방학이 다 끝나 가요. | Vacation is almost over. | Die Ferien sind fast vorbei.
제가 한국에 온 지도 3년이 다 되어 가요. | It's almost been three years since I came to Korea. | Ich bin bald drei Jahre in Korea.
가을이 되어서 나뭇잎이 빨갛게 변해 가요. | It's autumn and the leaves are turning red. | Es ist Herbst, die Blätter färben sich rot.
해외여행을 가고 싶어서 작년부터 용돈을 모아 왔어요. | I've been saving my pocket money since last year for a trip abroad. | Ich spare seit letztem Jahr Taschengeld für eine Auslandsreise.
선생님은 10년 전부터 지금까지 계속 한국어를 가르쳐 오셨어요. | The teacher has been teaching Korean for ten years. | Die Lehrerin unterrichtet seit zehn Jahren Koreanisch.
피아노 대회를 위해서 1년 전부터 준비해 왔어요. | I've been preparing for the piano contest for a year. | Ich bereite mich seit einem Jahr auf den Klavierwettbewerb vor.
이제부터 돈을 조금씩 모아 가야지요. | From now on I'll save a little at a time. | Ab jetzt spare ich nach und nach.
한국어로 할 수 있는 말이 늘어 가니까 더 재미있어요. | It's more fun as I can say more in Korean. | Es macht mehr Spaß, je mehr ich auf Koreanisch sagen kann.
클수록 저를 닮아 가네요. | The older she gets, the more she looks like me. | Je älter sie wird, desto mehr ähnelt sie mir.
어렸을 때부터 매일 운동을 해 온 덕분인 것 같아요. | It's probably thanks to exercising daily since I was young. | Das liegt wohl daran, dass ich seit der Kindheit täglich Sport mache.
그렇게 오랫동안 어려운 아이들을 돌봐 오셨잖아요. | She's looked after children in need for so long. | Sie kümmert sich doch schon so lange um bedürftige Kinder.
여름철에는 비수기보다 숙소가 비싸요. | Lodging is pricier in summer than off-season. | Im Sommer sind Unterkünfte teurer als in der Nebensaison.
일정을 변경해야 돼요. | I have to change the schedule. | Ich muss den Termin ändern.
쯔엉 씨가 책을 빌린다고 도서관에 갔어요. | Truong went to the library to borrow a book. | Truong ist in die Bibliothek gegangen, um ein Buch auszuleihen.
동생이 춥다고 옷장에서 두꺼운 옷을 꺼냈어요. | My sibling took out thick clothes because it was cold. | Mein Geschwister hat dicke Sachen rausgeholt, weil ihm kalt war.
한국 사람이라고 한국에 대해 다 아는 것은 아니에요. | Being Korean doesn't mean you know everything about Korea. | Nur weil man Koreaner ist, weiß man nicht alles über Korea.
휴가철이 다 되어 가는데 휴가 계획은 세웠어요? | Vacation season is coming – have you made plans? | Bald ist Urlaubszeit – hast du schon Pläne?
`,grammar:[{title:`-아/어 가다 / -아/어 오다 – fortlaufend (weiter / bis jetzt)`,explanation:`
Diese Formen beschreiben einen **Vorgang über die Zeit**:
- **-아/어 가다**: geht **weiter in die Zukunft** / nähert sich einem Ende: 끝나 **가요** (geht zu Ende), 3년이 되어 **가요** (wird bald drei Jahre), 변해 **가요** (verändert sich nach und nach).
- **-아/어 오다**: **von früher bis jetzt** fortgesetzt: 모아 **왔어요** (habe bis jetzt gespart), 가르쳐 **오셨어요** (unterrichtet seit Jahren).
Merkhilfe: 가다 = von jetzt weg, 오다 = bis zu mir (jetzt) her.`,rules:`
Zukunft / Ende hin | -아/어 가다 | 끝나다 → 끝나 가요 · 되다 → 되어 가요 · 변하다 → 변해 가요
von früher bis jetzt | -아/어 오다 | 모으다 → 모아 왔어요 · 가르치다 → 가르쳐 왔어요 · 준비하다 → 준비해 왔어요`,examples:`
방학이 다 끝나 가요. | Vacation is almost over. | Die Ferien sind fast vorbei.
해외여행을 가고 싶어서 작년부터 용돈을 모아 왔어요. | I've been saving since last year. | Ich spare seit letztem Jahr.
선생님은 10년 동안 한국어를 가르쳐 오셨어요. | The teacher has taught Korean for ten years. | Die Lehrerin unterrichtet seit zehn Jahren Koreanisch.`,drills:`
방학이 다 끝___ 가요. | 나 | 나서,나고,난 | Die Ferien sind fast vorbei.
해외여행을 가고 싶어서 작년부터 용돈을 모아 ___. | 왔어요 | 갔어요,있어요,봤어요 | Ich spare seit letztem Jahr Taschengeld.
제가 한국에 온 지도 3년이 다 되어 ___. | 가요 | 와요,봐요,있어요 | Ich bin bald drei Jahre in Korea.
피아노 대회를 위해서 1년 전부터 ___ 왔어요. (준비하다) | 준비해 | 준비하고,준비하여서,준비한 | Ich bereite mich seit einem Jahr vor.
가을이 되어서 나뭇잎이 빨갛게 ___ 가요. (변하다) | 변해 | 변하고,변한,변해서 | Im Herbst färben sich die Blätter rot.`,mistakes:`
(seit Jahren bis jetzt) 모아 가요 | 모아 왔어요 | bis jetzt → -아/어 오다`},{title:`-는다고 – weil (man sagt) / um zu (Grund, Absicht)`,explanation:`
**-는다고** nennt einen **Grund oder eine Absicht**, oft so, wie die Person es selbst sagen würde: „weil …“, „um …“.
- 쯔엉 씨가 책을 빌린**다고** 도서관에 갔어요. = Truong ging in die Bibliothek, um ein Buch auszuleihen.
- 동생이 춥**다고** 두꺼운 옷을 꺼냈어요. = Mein Geschwister holte dicke Sachen, weil ihm kalt war.
- **N이라고 … 는 것은 아니다**: 한국 사람이**라고** 다 아는 것은 아니에요. (Nur weil man Koreaner ist …)
Form wie die Schriftsprache-Endung (4과): Verb **-는다고/-ㄴ다고**, Adjektiv **-다고**, Nomen **이라고**.
Die gleiche Form dient der **indirekten Rede** (15과).`,rules:`
Verb mit Batchim | -는다고 | 먹다 → 먹는다고 · 찾다 → 찾는다고
Verb ohne Batchim | -ㄴ다고 | 빌리다 → 빌린다고 · 오다 → 온다고 · 살다 → 산다고
Adjektiv | -다고 | 춥다 → 춥다고 · 바쁘다 → 바쁘다고
Nomen | 이라고 / 라고 | 한국 사람이라고 · 주말이라고 · 친구라고`,examples:`
쯔엉 씨가 책을 빌린다고 도서관에 갔어요. | Truong went to the library to borrow a book. | Truong ging in die Bibliothek, um ein Buch auszuleihen.
동생이 춥다고 옷장에서 두꺼운 옷을 꺼냈어요. | My sibling took out thick clothes, saying it was cold. | Mein Geschwister holte dicke Sachen, weil ihm kalt war.
한국 사람이라고 한국에 대해 다 아는 것은 아니에요. | Being Korean doesn't mean knowing everything. | Nur weil man Koreaner ist, weiß man nicht alles.`,drills:`
쯔엉 씨가 책을 ___ 도서관에 갔어요. (빌리다) | 빌린다고 | 빌리다고,빌린는다고,빌리는다고 | Truong ging in die Bibliothek, um ein Buch auszuleihen.
동생이 ___ 두꺼운 옷을 꺼냈어요. (춥다) | 춥다고 | 춥는다고,추운다고,춥ㄴ다고 | Mein Geschwister holte dicke Sachen, weil ihm kalt war.
한국 사람___ 한국에 대해 다 아는 것은 아니에요. | 이라고 | 다고,는다고,이다고 | Nur weil man Koreaner ist, weiß man nicht alles.
키가 작다고 굽이 높은 구두만 ___. (신다) | 신는다 | 신다,신ㄴ다,신은다 | Weil sie klein ist, trägt sie nur hohe Absätze.`,mistakes:`
춥는다고 | 춥다고 | Adjektiv → -다고
빌리다고 | 빌린다고 | Verb ohne Batchim → -ㄴ다고`}]}),m({id:`k3-15`,number:15,book:o,title:`여행을 가려고 인터넷에서 숙소를 찾는 중이에요`,titleDe:`Ich suche gerade online eine Unterkunft`,goal:`Unterkünfte buchen und vergleichen, Gesagtes wiedergeben. Grammatik: -는 중이다 (gerade dabei), -는다고 하다 (indirekte Rede: er sagt, dass …).`,pages:`3B, S. 99–118`,words:`
체크아웃 | check-out | Check-out
체크인 | check-in | Check-in
객실 | guest room | Gästezimmer
최고급 | top-class | erstklassig
콘도 | condo | Ferienwohnung
펜션 | pension (holiday cottage) | Ferienhaus
숲 | forest | Wald
현대적 | modern | modern
꾸미다 | to decorate | einrichten, schmücken
머물다 | to stay | sich aufhalten, bleiben
혜택 | benefit | Vergünstigung
하룻밤 | one night | eine Nacht
묵다 | to stay (overnight) | übernachten
숙박비 | lodging fee | Übernachtungskosten
민박집 | guesthouse | Privatpension
게스트하우스 | guesthouse | Gästehaus
시설 | facilities | Einrichtungen
청결하다 | to be clean | sauber sein
장기간 | long period | lange Zeit
`,phrases:`
오전에 호텔에서 체크아웃을 한 다음 택시를 타고 공항에 갔다. | After checking out in the morning, I took a taxi to the airport. | Nach dem Check-out am Morgen bin ich mit dem Taxi zum Flughafen.
숙소에 도착해서 제일 먼저 체크인을 하고 객실 열쇠를 받았다. | At the lodging I checked in first and got the room key. | In der Unterkunft habe ich zuerst eingecheckt und den Schlüssel bekommen.
이번 휴가는 콘도에서 직접 음식을 해 먹으면서 지낼 거예요. | This vacation I'll stay at a condo and cook myself. | Diesen Urlaub wohne ich in einer Ferienwohnung und koche selbst.
우리 가족은 지난 여름에 숲속에 있는 펜션에서 휴가를 보냈어요. | Last summer my family vacationed at a pension in the forest. | Letzten Sommer waren wir in einem Ferienhaus im Wald.
이 호텔은 객실을 현대적으로 꾸며서 젊은 사람들에게 인기가 많아요. | This hotel's rooms are modern, so it's popular with young people. | Das Hotel ist modern eingerichtet und bei jungen Leuten beliebt.
이번 여름휴가에는 시골에 있는 외할머니 댁에서 며칠 머물 거예요. | This summer I'll stay a few days at my grandma's in the countryside. | Im Sommer bleibe ich ein paar Tage bei meiner Oma auf dem Land.
여행 비수기에는 호텔에서 다양한 할인 혜택이 있어요. | In the off-season hotels offer various discounts. | In der Nebensaison bieten Hotels viele Rabatte.
너무 늦어서 친구 집에서 하룻밤을 묵었어요. | It was too late, so I stayed one night at a friend's. | Es war zu spät, ich habe bei einem Freund übernachtet.
휴가철이라서 숙박비가 비싸다. | It's vacation season, so lodging is expensive. | Es ist Urlaubszeit, die Übernachtung ist teuer.
숙박비를 아끼려고 게스트하우스에 묵었어요. | I stayed at a guesthouse to save on lodging. | Um zu sparen, habe ich im Gästehaus übernachtet.
이 호텔은 수영장, 영화관, 헬스장 등의 시설을 갖추고 있어서 편리하다. | This hotel has a pool, cinema and gym – convenient. | Das Hotel hat Pool, Kino und Fitnessraum – praktisch.
객실이 깔끔하고 청결해 보이네요. 여기로 예약해요. | The room looks neat and clean. Let's book here. | Das Zimmer sieht sauber aus. Buchen wir hier.
한국 드라마를 보면서 한국어를 공부하는 중이에요. | I'm studying Korean by watching dramas. | Ich lerne gerade Koreanisch mit Serien.
아니요. 책 읽는 중이에요. 뭐 도와 드릴까요? | No, I'm reading. Can I help you? | Nein, ich lese gerade. Kann ich helfen?
여행을 가려고 인터넷에서 숙소를 찾는 중이에요. | I'm looking for lodging online for a trip. | Ich suche gerade online eine Unterkunft.
친구가 내일 비가 온다고 했어요. | My friend said it will rain tomorrow. | Mein Freund hat gesagt, dass es morgen regnet.
리사 씨가 이 호텔이 아주 깨끗하다고 했어요. | Lisa said this hotel is very clean. | Lisa sagt, das Hotel sei sehr sauber.
`,grammar:[{title:`-는 중이다 / N 중이다 – gerade dabei sein`,explanation:`
**-는 중이다** = „**gerade dabei sein**, … zu tun“ – ähnlich wie -고 있다 (Band 1), betont aber den **laufenden Vorgang** (oft im Sinne „beschäftigt“).
- 숙소를 찾**는 중이에요**. = Ich suche gerade eine Unterkunft.
- Mit Nomen: **N 중이다**: 회의 **중**, 수업 **중**, 통화 **중** (im Gespräch, besetzt).
- Nur mit **Verben** (nicht mit Adjektiven); Stamm auf ㄹ: ㄹ fällt weg (사는 중).`,rules:`
Verb | -는 중이다 | 찾다 → 찾는 중이에요 · 공부하다 → 공부하는 중이에요 · 살다 → 사는 중이에요
Nomen | N 중이다 | 회의 중이에요 · 수업 중이에요 · 통화 중이에요`,examples:`
여행을 가려고 인터넷에서 숙소를 찾는 중이에요. | I'm looking for lodging online. | Ich suche gerade online eine Unterkunft.
한국 드라마를 보면서 한국어를 공부하는 중이에요. | I'm studying Korean with dramas. | Ich lerne gerade Koreanisch mit Serien.
지금 사장님은 회의 중이세요. | The president is in a meeting now. | Der Chef ist gerade in einer Besprechung.`,drills:`
인터넷에서 숙소를 찾___ 중이에요. | 는 | 은,을,고 | Ich suche gerade online eine Unterkunft.
지금 책 ___ 중이에요. (읽다) | 읽는 | 읽은,읽을,읽고 | Ich lese gerade.
지금 사장님은 회의 ___. | 중이세요 | 하는 중세요,중이에요세,중에요 | Der Chef ist gerade in einer Besprechung.
음악을 ___ 중이에요. (듣다) | 듣는 | 들은,들는,듣은 | Ich höre gerade Musik.`,mistakes:`
바쁜 중이에요 | 바빠요 | -는 중이다 nur mit Verben`},{title:`-는다고 하다 – indirekte Rede (er/sie sagt, dass …)`,explanation:`
Mit **-는다고 하다** gibst du wieder, **was jemand gesagt hat** (indirekte Aussage):
- 친구가 내일 비가 온**다고 했어요**. = Mein Freund hat gesagt, dass es morgen regnet.
- 리사 씨가 호텔이 깨끗하**다고 했어요**. = Lisa sagt, das Hotel sei sauber.
Form = Schriftsprache-Form (4과) + **고 하다**:
- Verb: **-는다고 / -ㄴ다고** (먹는다고, 온다고)
- Adjektiv: **-다고** (깨끗하다고)
- Nomen: **이라고 / 라고** (학생이라고)
- Vergangenheit: **-았/었다고** (갔다고)
Im Gespräch oft verkürzt: **-는대요** (온대요 = 온다고 해요).
Fragen, Befehle, Vorschläge haben eigene Formen (-냐고, -으라고, -자고).`,rules:`
Verb | -는다고 / -ㄴ다고 하다 | 먹다 → 먹는다고 했어요 · 오다 → 온다고 했어요
Adjektiv | -다고 하다 | 깨끗하다 → 깨끗하다고 했어요 · 바쁘다 → 바쁘다고 했어요
Nomen | 이라고 / 라고 하다 | 학생이라고 · 의사라고
Vergangenheit | -았/었다고 하다 | 갔다고 · 먹었다고
kurz | -는대요 / -대요 | 온대요 · 깨끗하대요`,examples:`
친구가 내일 비가 온다고 했어요. | My friend said it'll rain tomorrow. | Mein Freund hat gesagt, dass es morgen regnet.
리사 씨가 이 호텔이 아주 깨끗하다고 했어요. | Lisa said this hotel is very clean. | Lisa sagt, das Hotel sei sehr sauber.
민수 씨는 어제 부산에 갔다고 했어요. | Minsu said he went to Busan yesterday. | Minsu hat gesagt, er sei gestern in Busan gewesen.`,drills:`
친구가 내일 비가 ___ 했어요. (오다) | 온다고 | 오다고,오는다고,올다고 | Mein Freund hat gesagt, dass es morgen regnet.
리사 씨가 이 호텔이 아주 ___ 했어요. (깨끗하다) | 깨끗하다고 | 깨끗한다고,깨끗하는다고,깨끗하라고 | Lisa sagt, das Hotel sei sehr sauber.
민수 씨는 어제 부산에 ___ 했어요. (갔다) | 갔다고 | 간다고었,가었다고,갔는다고 | Minsu hat gesagt, er sei gestern in Busan gewesen.
그 사람이 자기가 ___ 했어요. (의사이다) | 의사라고 | 의사이다고,의사다고요,의사이라고 | Er hat gesagt, er sei Arzt.
지훈 씨가 매일 운동___ 했어요. | 한다고 | 하다고,하는다고,했는다고 | Jihoon sagt, er macht jeden Tag Sport.`,mistakes:`
깨끗한다고 | 깨끗하다고 | Adjektiv → -다고
의사이다고 | 의사라고 | Nomen nach Vokal → 라고`}]}),m({id:`k3-16`,number:16,book:o,title:`여행 가방을 잃어버리지 않도록 가방에 이름표를 달았어요`,titleDe:`Damit der Koffer nicht verloren geht, habe ich ein Namensschild drangemacht`,goal:`Reisevorbereitung, Packen, Verlust melden. Grammatik: -아/어 가지고 (weil / und dann), -던데요 (ich habe bemerkt, dass …).`,pages:`3B, S. 119–138`,words:`
여행 준비 | trip preparation | Reisevorbereitung
짐을 싸다 | to pack | packen
짐을 풀다 | to unpack | auspacken
이름표 | name tag | Namensschild
달다 | to attach | anbringen
비자 | visa | Visum
대사관 | embassy | Botschaft
신청하다 | to apply | beantragen
손잡이 | handle | Griff
승객 | passenger | Fahrgast
승무원 | flight attendant | Flugbegleiter/in
귀국하다 | to return home (country) | in die Heimat zurückkehren
출국하다 | to leave the country | ausreisen
깨지다 | to break | zerbrechen
떨어뜨리다 | to drop | fallen lassen
바퀴 | wheel | Rad
배낭 | backpack | Rucksack
비상금 | emergency money | Notgroschen
챙기다 | to pack, take care of | einpacken, an etwas denken
겉옷 | outerwear | Jacke, Überkleidung
세면도구 | toiletries | Waschzeug
보상 | compensation | Entschädigung
`,phrases:`
여행을 가기 위해 한국 대사관에 가서 비자를 신청했어요. | I went to the Korean embassy and applied for a visa. | Für die Reise habe ich bei der koreanischen Botschaft ein Visum beantragt.
달리는 버스 안에서는 넘어지지 않도록 손잡이를 꽉 잡으세요. | Hold the handle tightly on a moving bus so you don't fall. | Im fahrenden Bus gut festhalten, damit man nicht fällt.
승객 여러분, 이 비행기는 곧 인천국제공항에 도착합니다. | Passengers, this plane will soon arrive at Incheon Airport. | Liebe Fluggäste, wir landen in Kürze in Incheon.
언니가 10년간의 유학 생활을 마치고 내일 귀국해요. | My sister returns home tomorrow after 10 years abroad. | Meine Schwester kehrt morgen nach zehn Jahren Studium im Ausland zurück.
바람이 너무 세게 불어 가지고 창문이 깨졌어요. | The wind was so strong the window broke. | Der Wind war so stark, dass das Fenster zerbrochen ist.
여행 가방을 잃어버리지 않도록 가방에 이름표를 달았어요. | I put a name tag on my suitcase so it wouldn't get lost. | Damit der Koffer nicht verloren geht, habe ich ein Namensschild drangemacht.
계단에서 여행 가방을 떨어뜨려서 바퀴가 고장 났어요. | I dropped my suitcase on the stairs and broke a wheel. | Ich habe den Koffer auf der Treppe fallen lassen, jetzt ist ein Rad kaputt.
호텔에 도착해서 짐을 풀었어요. | I unpacked after arriving at the hotel. | Im Hotel habe ich ausgepackt.
밤에 추울까 봐 겉옷을 하나 넣었어요. | I packed a jacket in case it's cold at night. | Ich habe eine Jacke eingepackt, falls es nachts kalt wird.
큰 배낭에 짐을 가득 넣고 여행을 떠났어요. | I filled a big backpack and set off. | Ich habe den großen Rucksack vollgepackt und bin losgereist.
비상금도 챙겼어요? | Did you pack emergency money too? | Hast du auch Notgeld eingepackt?
졸아 가지고 급하게 내리다가 기차에 서류 가방을 놓고 내렸어요. | I dozed off, got off in a hurry and left my briefcase on the train. | Ich bin eingenickt, hastig ausgestiegen und habe meine Aktentasche im Zug liegen lassen.
돈을 모아 가지고 노트북을 샀어요. | I saved money and bought a laptop. | Ich habe gespart und mir einen Laptop gekauft.
그 민박집에는 세면도구나 수건 같은 것이 다 있다고 해요. | They say the guesthouse has toiletries and towels. | Die Pension hat angeblich Waschzeug und Handtücher.
어제 본 영화 정말 재미있던데요. | The movie I saw yesterday was really good (I found). | Der Film gestern war echt gut.
민수 씨가 노래를 잘하던데요. | Minsu sings well, I noticed. | Minsu singt ja gut, habe ich gemerkt.
`,grammar:[{title:`-아/어 가지고 – weil (umgangssprachlich); … und dann (damit)`,explanation:`
**-아/어 가지고** ist **umgangssprachlich** und hat zwei Bedeutungen:
1. **Grund** (= -아서): 바람이 세게 불**어 가지고** 창문이 깨졌어요. (Weil der Wind so stark war …)
2. **Handlung, deren Ergebnis man weiter nutzt** (= -아서): 돈을 모**아 가지고** 노트북을 샀어요. (Ich habe Geld gespart und damit …)
Wie -아서: keine Vergangenheit davor, kein Befehl danach (bei „weil“).
In Schrifttexten lieber **-아서**.`,rules:`
ㅏ / ㅗ | -아 가지고 | 모으다 → 모아 가지고 · 놀라다 → 놀라 가지고
andere Vokale | -어 가지고 | 먹다 → 먹어 가지고 · 불다 → 불어 가지고
하다 | 해 가지고 | 피곤하다 → 피곤해 가지고 · 청소하다 → 청소해 가지고`,examples:`
바람이 너무 세게 불어 가지고 창문이 깨졌어요. | The wind was so strong the window broke. | Der Wind war so stark, das Fenster ist zerbrochen.
돈을 모아 가지고 노트북을 샀어요. | I saved money and bought a laptop. | Ich habe gespart und mir einen Laptop gekauft.
졸아 가지고 기차에 가방을 놓고 내렸어요. | I dozed off and left my bag on the train. | Ich bin eingenickt und habe die Tasche im Zug vergessen.`,drills:`
바람이 너무 세게 ___ 창문이 깨졌어요. (불다) | 불어 가지고 | 불아 가지고,불고 가지고,불었어 가지고 | Der Wind war so stark, das Fenster ist zerbrochen.
돈을 ___ 노트북을 샀어요. (모으다) | 모아 가지고 | 모으어 가지고,모으고 가지고,모어 가지고 | Ich habe gespart und mir einen Laptop gekauft.
너무 ___ 일찍 잤어요. (피곤하다) | 피곤해 가지고 | 피곤하 가지고,피곤했어 가지고,피곤하고 가지고 | Ich war so müde, dass ich früh geschlafen habe.
음식을 많이 ___ 배가 아파요. (먹다) | 먹어 가지고 | 먹아 가지고,먹었어 가지고,먹고 가지고 | Ich habe zu viel gegessen, jetzt tut mir der Bauch weh.`,mistakes:`
먹었어 가지고 | 먹어 가지고 | keine Vergangenheit davor`},{title:`-던데요 – ich habe bemerkt, dass … (Erlebnis, offen)`,explanation:`
**-던데요** berichtet etwas, das man **selbst erlebt/beobachtet** hat (wie -더-, 3A 5과) – und lässt das Gespräch **offen** für eine Reaktion: „…, habe ich gemerkt“, „… war ja …“.
- 그 영화 정말 재미있**던데요**. = Der Film war echt gut (fand ich).
- 민수 씨가 노래를 잘하**던데요**. = Minsu singt ja gut, habe ich gemerkt.
Auch als Einwand: 가: 그 식당 비싸요? 나: 아니요, 싸**던데요**. (Nein, der war doch günstig.)
Form: Stamm + **던데요**; Nomen **이던데요**.`,rules:`
Verb / Adjektiv | -던데요 | 재미있다 → 재미있던데요 · 잘하다 → 잘하던데요 · 싸다 → 싸던데요
Nomen | 이던데요 | 학생이던데요
schon vorbei beobachtet | -았/었던데요 | 벌써 갔던데요`,examples:`
어제 본 영화 정말 재미있던데요. | The movie yesterday was really good. | Der Film gestern war echt gut.
민수 씨가 노래를 잘하던데요. | Minsu sings well, I noticed. | Minsu singt ja gut.
그 식당은 생각보다 싸던데요. | That restaurant was cheaper than I thought. | Das Restaurant war günstiger als gedacht.`,drills:`
어제 본 영화 정말 재미있___. | 던데요 | 든데요,던대요,더데요 | Der Film gestern war echt gut.
민수 씨가 노래를 잘하___. | 던데요 | 더라데요,던대요,든데요 | Minsu singt ja gut.
가: 그 식당 비싸요? 나: 아니요, ___. (싸다) | 싸던데요 | 싼던데요,싸든데요,쌌던대요 | Ist das Restaurant teuer? – Nein, es war doch günstig.
아까 보니까 리사 씨가 많이 ___. (바쁘다) | 바쁘던데요 | 바빴던대요,바쁜던데요,바쁘든데요 | Lisa war vorhin sehr beschäftigt, habe ich gesehen.`,mistakes:`
재미있든데요 | 재미있던데요 | Schreibweise: 던`}]}),m({id:`k3-17`,number:17,book:o,title:`흰색 셔츠가 청바지와 잘 어울려요`,titleDe:`Das weiße Hemd passt gut zur Jeans`,goal:`Mode und Stil beschreiben, Komplimente bescheiden abwehren, Wünsche äußern. Grammatik: -기는(요) (ach was …), -으면 좋겠다 (es wäre schön, wenn).`,pages:`3B, S. 139–158`,words:`
셔츠 | shirt | Hemd
청바지 | jeans | Jeans
헐렁하다 | to be loose | weit, locker sein
딱 붙다 | to be tight | eng anliegen
세련되다 | to be stylish | stilvoll sein
촌스럽다 | to be unfashionable | altmodisch, provinziell sein
화려하다 | to be fancy, flashy | prächtig, auffällig sein
고급스럽다 | to look luxurious | edel wirken
유행하다 | to be in fashion | in Mode sein
체크무늬 | check pattern | kariert
꽃무늬 | floral pattern | geblümt
줄무늬 | stripes | gestreift
끈을 묶다 | to tie a string | (Schnür)band binden
진하다 | to be dark (color) | kräftig, dunkel (Farbe)
연하다 | to be light (color) | hell, zart (Farbe)
연예인 | celebrity | Promi
요새 | these days | heutzutage
`,phrases:`
흰색 셔츠가 청바지와 잘 어울려요. | The white shirt goes well with jeans. | Das weiße Hemd passt gut zur Jeans.
70년대에 유행한 옷들이 다시 유행하고 있습니다. | Clothes from the 70s are in fashion again. | Kleidung aus den 70ern ist wieder in Mode.
촌스럽지 않냐고요? 촌스럽기는요. | Unfashionable? Not at all. | Altmodisch? Ach was.
요새 유명한 연예인들은 다 이런 옷을 입습니다. | Famous celebrities all wear clothes like this these days. | Heutzutage tragen alle Promis solche Kleidung.
아빠가 젊을 때 입은 체크무늬 셔츠나 엄마가 대학생 때 입은 꽃무늬 원피스를 찾아 입어 보세요. | Try on Dad's old checked shirt or Mom's floral dress. | Probier Papas karierte Hemden oder Mamas geblümte Kleider von früher an.
옛날 옷들이 세련되게 보일 거예요. | The old clothes will look stylish. | Die alten Sachen werden stilvoll aussehen.
헐렁한 바지보다 딱 붙는 바지가 유행이에요. | Tight pants are more in fashion than loose ones. | Enge Hosen sind mehr in Mode als weite.
색깔이 좀 진하네요. 연한 색은 없어요? | The color is a bit dark. Is there a lighter one? | Die Farbe ist etwas kräftig. Gibt es das heller?
가: 한국어를 정말 잘하시네요. 나: 잘하기는요. 아직 멀었어요. | You speak Korean so well. – Not at all, I have a long way to go. | Du sprichst toll Koreanisch. – Ach was, ich habe noch viel vor mir.
가: 나한테 좀 커 보이지 않아? 나: 크긴. 너한테 잘 어울려. | Doesn't it look big on me? – Big? No, it suits you. | Sieht das nicht zu groß aus? – Ach was, steht dir gut.
글씨가 너무 작아서 잘 안 보여. 크게 좀 써 줄래? | The writing is too small. Can you write it bigger? | Die Schrift ist zu klein, schreibst du größer?
이번 주말에는 날씨가 좋으면 좋겠어요. | I hope the weather is nice this weekend. | Hoffentlich ist am Wochenende schönes Wetter.
빨리 배달이 오면 좋겠다. | I hope the delivery comes soon. | Hoffentlich kommt die Lieferung bald.
키가 좀 더 크면 좋겠어요. | I wish I were a bit taller. | Ich wäre gern etwas größer.
`,grammar:[{title:`-기는(요) – ach was, … doch nicht (bescheidene Abwehr)`,explanation:`
Mit **-기는요** wehrt man ein **Kompliment bescheiden ab** oder **widerspricht** sanft: „Ach was, …!“, „Ich und …? Nein.“
- 가: 한국어를 잘하시네요. 나: 잘하**기는요**. = Ach was, gut bin ich nicht.
- 가: 촌스럽지 않아요? 나: 촌스럽**기는요**. = Altmodisch? Gar nicht.
Unter Freunden: **-기는** / kurz **-긴**: 크**긴**!
Form: Stamm (Verb oder Adjektiv) + **기는요**.`,rules:`
Verb / Adjektiv | -기는요 | 잘하다 → 잘하기는요 · 예쁘다 → 예쁘기는요 · 크다 → 크기는요
unter Freunden | -기는 / -긴 | 크긴 · 비싸긴`,examples:`
한국어를 정말 잘하시네요. – 잘하기는요. 아직 멀었어요. | You speak well. – Not at all. | Du sprichst toll. – Ach was.
촌스럽지 않냐고요? 촌스럽기는요. | Unfashionable? Not at all. | Altmodisch? Ach was.
나한테 커 보이지 않아? – 크긴. 잘 어울려. | Doesn't it look big? – Big? No. | Sieht das zu groß aus? – Ach was, steht dir.`,drills:`
가: 한국어를 정말 잘하시네요. 나: 잘하___. 아직 멀었어요. | 기는요 | 긴데요,기도요,는군요 | Du sprichst toll Koreanisch. – Ach was.
가: 이 옷 촌스럽지 않아요? 나: 촌스럽___. 아주 세련됐어요. | 기는요 | 거든요,잖아요,기도요 | Ist das nicht altmodisch? – Ach was, sehr stilvoll.
가: 집이 정말 깨끗하네요. 나: 깨끗하___. 어제 청소를 못 했어요. | 기는요 | 군요,던데요,잖아요 | Deine Wohnung ist so sauber. – Ach was, ich habe gestern nicht geputzt.`,mistakes:`
잘했기는요 | 잘하기는요 | Stamm + 기는요`},{title:`-으면 좋겠다 – es wäre schön, wenn …; ich hoffe, dass …`,explanation:`
**-으면 좋겠다** drückt einen **Wunsch oder eine Hoffnung** aus: „Ich hoffe, dass …“, „Es wäre schön, wenn …“.
- 날씨가 좋**으면 좋겠어요**. = Hoffentlich ist das Wetter schön.
- 빨리 배달이 오**면 좋겠다**. = Hoffentlich kommt die Lieferung bald.
- Für Unwirkliches: **-았/었으면 좋겠다** (stärker): 키가 컸**으면 좋겠어요** (Ich wünschte, ich wäre größer).
Form wie -으면 + 좋겠다.`,rules:`
mit Batchim | -으면 좋겠다 | 좋다 → 좋으면 좋겠어요 · 많다 → 많으면 좋겠어요
ohne Batchim | -면 좋겠다 | 오다 → 오면 좋겠어요 · 크다 → 크면 좋겠어요
stärker / irreal | -았/었으면 좋겠다 | 컸으면 좋겠어요 · 합격했으면 좋겠어요`,examples:`
이번 주말에는 날씨가 좋으면 좋겠어요. | I hope the weather is nice this weekend. | Hoffentlich ist am Wochenende schönes Wetter.
빨리 배달이 오면 좋겠다. | I hope the delivery comes soon. | Hoffentlich kommt die Lieferung bald.
이번 시험에 꼭 합격했으면 좋겠어요. | I really hope I pass this exam. | Ich hoffe sehr, dass ich die Prüfung bestehe.`,drills:`
이번 주말에는 날씨가 ___ 좋겠어요. (좋다) | 좋으면 | 좋면,좋아면,좋고 | Hoffentlich ist am Wochenende schönes Wetter.
빨리 배달이 ___ 좋겠다. (오다) | 오면 | 오으면,와면,올면 | Hoffentlich kommt die Lieferung bald.
이번 시험에 꼭 ___ 좋겠어요. (합격하다 – stark) | 합격했으면 | 합격하으면,합격했면,합격해으면 | Ich hoffe sehr, dass ich bestehe.
키가 좀 더 ___ 좋겠어요. (크다) | 크면 | 크으면,커면,큰면 | Ich wäre gern etwas größer.`,mistakes:`
좋면 좋겠어요 | 좋으면 좋겠어요 | mit Batchim → 으면`}]}),m({id:`k3-18`,number:18,book:o,title:`중고 소파를 사려다가 새 제품을 샀어요`,titleDe:`Statt des gebrauchten Sofas habe ich ein neues gekauft`,goal:`Möbel, Haushaltsgeräte, Gebrauchtwaren verkaufen. Grammatik: -으려다가 (wollte …, aber dann), -고 말다 (am Ende doch), -는 반면 (dagegen).`,pages:`3B, S. 159–178`,words:`
가구 | furniture | Möbel
가전제품 | home appliances | Haushaltsgeräte
책장 | bookshelf | Bücherregal
탁자 | table | Tisch
가습기 | humidifier | Luftbefeuchter
건조하다 | to be dry | trocken sein
냉장고 | refrigerator | Kühlschrank
상하다 | to go bad | verderben
불을 줄이다 | to turn down the heat | die Hitze herunterdrehen
중고 | secondhand | gebraucht
제품 | product | Produkt
신제품 | new product | neues Produkt
대형 | large size | groß, Großformat
흔하다 | to be common | häufig, gewöhnlich sein
할인되다 | to be discounted | reduziert sein
판매하다 | to sell | verkaufen
쇼핑몰 | shopping mall | Einkaufszentrum, Onlineshop
다행이다 | to be fortunate | zum Glück
`,phrases:`
밥이 끓으면 가스레인지의 불을 줄이세요. | When the rice boils, turn down the heat. | Wenn der Reis kocht, die Hitze herunterdrehen.
겨울에는 방이 건조해서 가습기를 켜야 해요. | In winter the room is dry, so you need a humidifier. | Im Winter ist die Luft trocken, man braucht einen Luftbefeuchter.
텔레비전, 세탁기 같은 가전제품은 오래돼서 이사할 때 버렸어요. | I threw out old appliances like the TV and washer when I moved. | Alte Geräte wie Fernseher und Waschmaschine habe ich beim Umzug entsorgt.
냉장고가 고장 나서 음식이 모두 상했어요. | The fridge broke and all the food went bad. | Der Kühlschrank ist kaputt, alles Essen ist verdorben.
저녁 식사 후에 온 가족이 소파에 앉아 텔레비전을 봐요. | After dinner the whole family watches TV on the sofa. | Nach dem Abendessen sitzt die Familie auf dem Sofa und schaut fern.
2년 정도 사용한 중고 소파와 탁자를 싼 가격에 판매합니다. | Selling a sofa and table used for about two years, cheap. | Verkaufe günstig Sofa und Tisch, ca. zwei Jahre alt.
필요한 분이 계실까 봐 게시판에 글을 올립니다. | I'm posting in case someone needs them. | Ich poste, falls jemand Bedarf hat.
처음 보는 코트네. 새로 샀어? | I haven't seen that coat. Did you buy it? | Den Mantel kenne ich noch nicht. Neu gekauft?
중고로 사려다가 인터넷 쇼핑몰에 저렴한 청소기가 있어서 얼른 주문했어. | I was going to buy used, but found a cheap vacuum online and ordered it. | Ich wollte gebraucht kaufen, habe dann aber einen günstigen Staubsauger online bestellt.
중고 소파를 사려다가 새 제품을 샀어요. | I was going to buy a used sofa but bought a new one. | Statt des gebrauchten Sofas habe ich ein neues gekauft.
드라마가 재미있어지려다가 끝났어요. | Just as the drama was getting interesting, it ended. | Gerade als die Serie spannend wurde, war sie vorbei.
열심히 공부했는데 시험에 떨어지고 말았어요. | I studied hard but ended up failing. | Ich habe fleißig gelernt und bin am Ende doch durchgefallen.
화를 참으려고 했는데 결국 화를 내고 말았어요. | I tried to hold back but lost my temper. | Ich wollte mich beherrschen, bin dann aber doch wütend geworden.
새 제품은 가격이 조금 비싼 반면에 믿을 수 있어서 좋지. | New products cost a bit more, but you can trust them. | Neuware ist etwas teurer, dafür kann man sich darauf verlassen.
이 동네는 교통이 편리한 반면 집값이 비싸요. | This area has good transport, but housing is expensive. | Das Viertel ist gut angebunden, dafür sind die Mieten hoch.
`,grammar:[{title:`-으려다가 – wollte gerade …, (aber dann)`,explanation:`
**-으려다가** = „ich **wollte** gerade …, **aber dann** (anders)“: Eine Absicht wird **aufgegeben oder unterbrochen**.
- 중고 소파를 사**려다가** 새 제품을 샀어요. = Ich wollte ein gebrauchtes Sofa kaufen, habe dann aber ein neues gekauft.
- 드라마가 재미있어지**려다가** 끝났어요. = Gerade als es spannend werden wollte, war es vorbei.
Aufbau: -으려고 (Absicht) + -다가 (Unterbrechung, Band 2 11과). Form: mit Batchim **-으려다가**, sonst **-려다가**.`,rules:`
mit Batchim | -으려다가 | 찾다 → 찾으려다가 · 먹다 → 먹으려다가
ohne Batchim / ㄹ | -려다가 | 사다 → 사려다가 · 가다 → 가려다가 · 만들다 → 만들려다가`,examples:`
중고 소파를 사려다가 새 제품을 샀어요. | I was going to buy a used sofa, but bought new. | Ich wollte ein gebrauchtes Sofa, habe dann aber ein neues gekauft.
집에서 쉬려다가 친구가 불러서 나갔어요. | I was going to rest at home, but a friend called me out. | Ich wollte mich ausruhen, aber ein Freund hat mich rausgeholt.
드라마가 재미있어지려다가 끝났어요. | Just as it got interesting, it ended. | Gerade als es spannend wurde, war es vorbei.`,drills:`
중고 소파를 ___ 새 제품을 샀어요. (사다) | 사려다가 | 사으려다가,살려다가,사려고다가 | Ich wollte ein gebrauchtes Sofa kaufen, habe aber ein neues genommen.
책을 ___ 못 찾아서 그냥 왔어요. (찾다) | 찾으려다가 | 찾려다가,찾으려고다,찾다가려 | Ich wollte das Buch suchen, fand es nicht und kam so zurück.
케이크를 ___ 시간이 없어서 샀어요. (만들다) | 만들려다가 | 만들으려다가,만드려다가,만들다가려 | Ich wollte einen Kuchen backen, hatte keine Zeit und habe einen gekauft.
집에서 ___ 친구가 불러서 나갔어요. (쉬다) | 쉬려다가 | 쉬으려다가,쉴려다가,쉬다가려 | Ich wollte mich zu Hause ausruhen, aber ein Freund rief mich raus.`,mistakes:`
찾려다가 | 찾으려다가 | mit Batchim → 으려다가`},{title:`-고 말다 – am Ende (doch, leider) …`,explanation:`
**-고 말다** = „**am Ende (doch)** …“ – ein **ungewolltes oder bedauertes Ergebnis** trotz Bemühung:
- 시험에 떨어지**고 말았어요**. = Ich bin am Ende doch durchgefallen.
- 결국 화를 내**고 말았어요**. = Schließlich bin ich doch wütend geworden.
Oft mit **결국** (schließlich). Mit Willen (Zukunft) heißt **-고 말겠다**: „ich werde es auf jeden Fall …“: 꼭 합격하**고 말겠어요**.`,rules:`
Vergangenheit (Bedauern) | -고 말았다 | 떨어지다 → 떨어지고 말았어요 · 내다 → 내고 말았어요
fester Wille | -고 말겠다 | 합격하다 → 합격하고 말겠어요`,examples:`
열심히 공부했는데 시험에 떨어지고 말았어요. | I studied hard but failed in the end. | Ich habe fleißig gelernt und bin doch durchgefallen.
화를 참으려고 했는데 결국 화를 내고 말았어요. | I tried to hold back but got angry. | Ich wollte mich beherrschen, bin dann aber doch wütend geworden.
이번에는 꼭 합격하고 말겠어요. | This time I'll definitely pass. | Diesmal bestehe ich auf jeden Fall.`,drills:`
열심히 공부했는데 시험에 떨어지고 ___. | 말았어요 | 말었어요,맜어요,마셨어요 | Ich habe fleißig gelernt und bin doch durchgefallen.
화를 참으려고 했는데 결국 화를 ___ 말았어요. (내다) | 내고 | 내서,내어,냈고 | Ich bin am Ende doch wütend geworden.
책을 읽다가 ___ 말았어요. (잠들다) | 잠들고 | 잠들어,잠든,잠들어서 | Beim Lesen bin ich am Ende doch eingeschlafen.
이번에는 꼭 ___ 말겠어요. (합격하다) | 합격하고 | 합격해서,합격하어,합격한 | Diesmal bestehe ich auf jeden Fall.`,mistakes:`
떨어져 말았어요 | 떨어지고 말았어요 | -고 말다`},{title:`-는 반면(에) – dagegen, während (Gegensatz)`,explanation:`
**-는 반면(에)** stellt zwei **gegensätzliche Seiten** derselben Sache gegenüber: „…, **dagegen** …“, „**während** …“ – typisch für Vergleiche und Bewertungen (auch TOPIK-Schreiben!).
- 새 제품은 비**싼 반면에** 믿을 수 있어요. = Neuware ist teurer, dafür zuverlässig.
- 교통이 편리**한 반면** 집값이 비싸요.
Form: **Verb -는 반면**, **Adjektiv -은/ㄴ 반면**, **Nomen 인 반면**, Vergangenheit (Verb) **-은 반면**.`,rules:`
Verb / 있다 / 없다 | -는 반면 | 잘하다 → 잘하는 반면 · 있다 → 있는 반면
Adjektiv mit Batchim | -은 반면 | 좋다 → 좋은 반면 · 작다 → 작은 반면
Adjektiv ohne Batchim | -ㄴ 반면 | 비싸다 → 비싼 반면 · 편리하다 → 편리한 반면
Nomen | 인 반면 | 학생인 반면`,examples:`
새 제품은 가격이 조금 비싼 반면에 믿을 수 있어요. | New products cost more but are reliable. | Neuware ist teurer, dafür zuverlässig.
이 동네는 교통이 편리한 반면 집값이 비싸요. | Good transport, but expensive housing. | Gut angebunden, aber teure Mieten.
형은 운동을 잘하는 반면 동생은 공부를 잘해요. | The older brother is good at sports, the younger at studying. | Der Ältere ist sportlich, der Jüngere dagegen gut in der Schule.`,drills:`
새 제품은 가격이 조금 ___ 반면에 믿을 수 있어요. (비싸다) | 비싼 | 비싸는,비쌀,비쌌는 | Neuware ist teurer, dafür zuverlässig.
이 동네는 교통이 ___ 반면 집값이 비싸요. (편리하다) | 편리한 | 편리하는,편리할,편리해 | Das Viertel ist gut angebunden, dafür teuer.
형은 운동을 잘하___ 반면 동생은 공부를 잘해요. | 는 | 은,ㄴ,을 | Der Ältere ist sportlich, der Jüngere gut in der Schule.
이 방은 ___ 반면 햇빛이 잘 들어와요. (작다) | 작은 | 작는,작을,작아 | Das Zimmer ist klein, dafür hell.`,mistakes:`
비싸는 반면 | 비싼 반면 | Adjektiv → 은/ㄴ 반면`}]}),m({id:`k3-19`,number:19,book:o,title:`한국 예절에 대하여 조언해 주세요`,titleDe:`Gib mir Tipps zur koreanischen Etikette`,goal:`Umgangsformen und Beziehungen, Rat erbitten, höflich an Höhergestellte schreiben. Grammatik: -던 (früher, unvollendet), -는 탓에 (wegen – negativ), 에 대하여 (über).`,pages:`3B, S. 179–198`,words:`
인간관계 | human relationships | zwischenmenschliche Beziehungen
예절 | etiquette | Etikette, Umgangsformen
공손하다 | to be polite | höflich, respektvoll sein
피해를 주다 | to cause harm | Schaden zufügen, stören
상대방 | the other person | Gegenüber
조언하다 | to advise | raten
혼나다 | to get scolded | ausgeschimpft werden
말을 놓다 | to speak informally | duzen
윗사람 | superior, elder | Ältere, Vorgesetzte
아랫사람 | junior | Jüngere, Untergebene
교수님 | professor | Professor/in
학기 | semester | Semester
개학 | start of school | Semesterbeginn
나이 | age | Alter
높임말 | honorific speech | Höflichkeitssprache
반말 | casual speech | lockere Sprache (Du-Form)
실수 | mistake | Fehler
급하다 | to be in a hurry | eilig sein
긴장하다 | to be nervous | nervös sein
귀찮다 | to be a hassle | lästig sein
`,phrases:`
윗사람에게는 공손하게 말해야 해요. | You should speak politely to elders. | Mit Älteren spricht man respektvoll.
다른 사람에게 피해를 줄 수 있으니까 조심하세요. | Be careful, you could bother others. | Pass auf, du könntest andere stören.
처음 만난 사람에게 말을 놓으면 안 돼요. | Don't speak casually to someone you just met. | Jemanden, den man gerade kennengelernt hat, duzt man nicht.
늦게 들어가서 부모님께 혼났어요. | I came home late and got scolded by my parents. | Ich kam spät heim und wurde von den Eltern ausgeschimpft.
교수님, 안녕하세요. 저는 지난 학기에 교수님 수업을 늘 앞자리에서 듣던 가영입니다. | Hello professor, I'm Gayoung, who always sat in the front row of your class last semester. | Guten Tag, ich bin Gayoung, die letztes Semester immer vorne in Ihrem Kurs saß.
오랜만에 연락드리네요. | It's been a while since I contacted you. | Ich melde mich nach langer Zeit.
저는 요즘 개학 준비로 매일 바쁘게 지내고 있습니다. | I'm busy preparing for the new semester. | Ich bin zurzeit mit der Semestervorbereitung beschäftigt.
바쁘실 텐데 이런 메일 보내게 되어 죄송합니다. | I'm sorry to send this when you must be busy. | Entschuldigen Sie, dass ich Ihnen schreibe, obwohl Sie sicher viel zu tun haben.
이건 제가 어렸을 때 읽던 책이에요. | This is a book I used to read as a child. | Das ist ein Buch, das ich als Kind gelesen habe.
먹던 빵이 어디 갔지? | Where did the bread I was eating go? | Wo ist das Brot hin, das ich gerade gegessen habe?
제가 다니던 학교가 없어졌어요. | The school I used to attend is gone. | Die Schule, auf die ich ging, gibt es nicht mehr.
긴장한 탓에 발표할 때 실수를 했어요. | I made a mistake in my presentation because I was nervous. | Wegen meiner Nervosität habe ich mich beim Vortrag vertan.
어젯밤 늦게까지 영화를 본 탓에 늦게 잤어요. | I watched a movie late, so I went to bed late. | Weil ich gestern lange Filme geschaut habe, bin ich spät ins Bett.
한국 예절에 대하여 조언해 주세요. | Please give me advice on Korean etiquette. | Gib mir bitte Tipps zur koreanischen Etikette.
한국의 나이 문화에 대해서 알고 싶어요. | I'd like to know about Korean age culture. | Ich möchte etwas über die koreanische Alterskultur wissen.
`,grammar:[{title:`-던 + Nomen – früher (gewohnt), unvollendet`,explanation:`
**-던** vor einem Nomen beschreibt etwas, das man **früher regelmäßig getan hat** oder das **unterbrochen/nicht abgeschlossen** wurde:
- 어렸을 때 읽**던** 책 = das Buch, das ich als Kind (immer wieder) gelesen habe
- 먹**던** 빵 = das Brot, das ich gerade (angefangen) gegessen habe
- 다니**던** 학교 = die Schule, auf die ich (früher) ging
Unterschied: 읽**은** 책 = gelesen (abgeschlossen); 읽**던** 책 = früher/angefangen gelesen.
Form: Stamm + **던** (gleich nach Batchim und Vokal). Für Abgeschlossenes in der Vergangenheit auch **-았/었던** (갔던 곳 = ein Ort, an dem ich mal war).`,rules:`
alle Stämme | -던 + Nomen | 읽다 → 읽던 책 · 먹다 → 먹던 빵 · 다니다 → 다니던 학교
abgeschlossen / einmal | -았/었던 + Nomen | 갔던 곳 · 만났던 사람`,examples:`
이건 제가 어렸을 때 읽던 책이에요. | This is a book I used to read as a child. | Das Buch habe ich als Kind gelesen.
제가 다니던 학교가 없어졌어요. | The school I used to attend is gone. | Meine alte Schule gibt es nicht mehr.
저는 교수님 수업을 늘 앞자리에서 듣던 가영입니다. | I'm Gayoung, who always sat in front in your class. | Ich bin Gayoung, die immer vorne in Ihrem Kurs saß.`,drills:`
이건 제가 어렸을 때 ___ 책이에요. (읽다) | 읽던 | 읽는,읽을,읽든 | Das Buch habe ich als Kind gelesen.
제가 ___ 학교가 없어졌어요. (다니다) | 다니던 | 다니는,다닐,다니든 | Meine alte Schule gibt es nicht mehr.
제가 ___ 빵이 어디 갔지? (먹다) | 먹던 | 먹은,먹을,먹든 | Wo ist das Brot, das ich gerade gegessen habe?
작년에 ___ 곳에 다시 가고 싶어요. (갔다) | 갔던 | 가던었,간던,갔든 | Ich möchte wieder an den Ort, an dem ich letztes Jahr war.`,mistakes:`
읽든 책 | 읽던 책 | Schreibweise: 던`},{title:`-는 탓에 / N 탓에 – wegen (mit negativem Ergebnis)`,explanation:`
**-는 탓에** nennt einen **Grund für etwas Schlechtes** – mit Unterton von „schuld daran ist …“:
- 긴장**한 탓에** 실수를 했어요. = Weil ich nervös war, habe ich Fehler gemacht.
- 늦게까지 영화를 **본 탓에** 늦게 잤어요.
- Mit Nomen: **N 탓에** / N 탓이다: 날씨 **탓에** (wegen des Wetters), 네 **탓**이야 (Es ist deine Schuld).
Für positive Gründe nimmt man **-는 덕분에** (dank).
Form: Verb jetzt **-는 탓에**, Verb vorbei **-은 탓에**, Adjektiv **-은/ㄴ 탓에**.`,rules:`
Verb (jetzt) | -는 탓에 | 먹다 → 먹는 탓에 · 오다 → 오는 탓에
Verb (vorbei) | -은/ㄴ 탓에 | 긴장하다 → 긴장한 탓에 · 보다 → 본 탓에
Adjektiv | -은/ㄴ 탓에 | 급하다 → 급한 탓에 · 어렵다 → 어려운 탓에
Nomen | N 탓에 | 날씨 탓에 · 감기 탓에`,examples:`
긴장한 탓에 발표할 때 실수를 했어요. | I made a mistake because I was nervous. | Wegen meiner Nervosität habe ich mich vertan.
비가 자주 오는 탓에 귀찮지만 우산을 매일 들고 다녀요. | It rains often, so I carry an umbrella every day. | Weil es oft regnet, trage ich lästigerweise jeden Tag einen Schirm.
급한 탓에 지갑을 놓고 나왔어요. | I left my wallet behind because I was in a hurry. | In der Eile habe ich mein Portemonnaie vergessen.`,drills:`
___ 탓에 발표할 때 실수를 했어요. (긴장했다) | 긴장한 | 긴장하는,긴장할,긴장했는 | Wegen meiner Nervosität habe ich mich beim Vortrag vertan.
어젯밤 늦게까지 영화를 ___ 탓에 늦게 잤어요. (봤다) | 본 | 보는,볼,봤는 | Weil ich lange Filme geschaut habe, bin ich spät ins Bett.
매운 음식을 많이 ___ 탓에 배가 아파요. (먹었다) | 먹은 | 먹는,먹을,먹었은 | Weil ich viel Scharfes gegessen habe, tut mir der Bauch weh.
급___ 탓에 지갑을 놓고 나왔어요. | 한 | 하는,할,해서 | In der Eile habe ich mein Portemonnaie vergessen.`,mistakes:`
열심히 공부한 탓에 합격했어요 | 열심히 공부한 덕분에 합격했어요 | positiv → 덕분에`},{title:`N에 대하여 / N에 대해(서) – über, bezüglich`,explanation:`
**에 대하여 / 에 대해(서)** = „**über** …“, „bezüglich …“ (Thema): 
- 한국 예절**에 대하여** 조언해 주세요. = Gib mir Tipps zur koreanischen Etikette.
- 나이 문화**에 대해서** 알고 싶어요.
- Vor Nomen: **N에 대한** + Nomen: 한국 문화**에 대한** 책 (ein Buch über koreanische Kultur).
에 대하여 ist schriftlicher, 에 대해(서) im Gespräch üblich.`,rules:`
vor Verb | N에 대해(서) / 에 대하여 | 예절에 대해 · 문화에 대해서 · 계획에 대하여
vor Nomen | N에 대한 + Nomen | 한국에 대한 책 · 여행에 대한 이야기`,examples:`
한국 예절에 대하여 조언해 주세요. | Please advise me on Korean etiquette. | Gib mir Tipps zur koreanischen Etikette.
한국의 나이 문화에 대해서 알고 싶어요. | I want to learn about Korean age culture. | Ich möchte etwas über die koreanische Alterskultur wissen.
한국 문화에 대한 책을 읽었어요. | I read a book about Korean culture. | Ich habe ein Buch über koreanische Kultur gelesen.`,drills:`
한국 예절에 ___ 조언해 주세요. | 대하여 | 대한,대해서는요,관해서의 | Gib mir Tipps zur koreanischen Etikette.
한국 문화에 ___ 책을 읽었어요. | 대한 | 대해,대하여,대해서 | Ich habe ein Buch über koreanische Kultur gelesen.
회사 생활___ 대해서 선배에게 물어봤어요. | 에 | 을,의,에서 | Ich habe einen Kollegen nach dem Arbeitsleben gefragt.`,mistakes:`
한국 문화에 대해 책 | 한국 문화에 대한 책 | vor Nomen → 에 대한`}]}),m({id:`k3-20`,number:20,book:o,title:`내일 회의 준비는 다 됐어요?`,titleDe:`Ist die Besprechung morgen vorbereitet?`,goal:`Berufsleben: Kollegen, Besprechungen, Protokolle, Anweisungen. Grammatik: -는다거나 (zum Beispiel …), -게 하다 (lassen, bringen zu).`,pages:`3B, S. 199–218`,words:`
직장 | workplace | Arbeitsplatz
동료 | colleague | Kollege, Kollegin
상사 | boss, superior | Vorgesetzte/r
부하 직원 | subordinate | Mitarbeiter/in (unterstellt)
대리 | assistant manager | stellvertretende/r Abteilungsleiter/in
부장 | department head | Abteilungsleiter/in
신입 사원 | new employee | neue/r Mitarbeiter/in
참고하다 | to refer to | sich beziehen auf, nachschlagen
프로젝트 | project | Projekt
협력하다 | to cooperate | zusammenarbeiten
완성하다 | to complete | fertigstellen
화상 회의 | video conference | Videokonferenz
발표 | presentation | Präsentation
회의록 | meeting minutes | Protokoll
의견을 모으다 | to gather opinions | Meinungen sammeln
결정하다 | to decide | entscheiden
조언을 구하다 | to ask for advice | um Rat bitten
작성하다 | to write up | verfassen
보고서 | report | Bericht
`,phrases:`
3년 동안 같은 직장에서 함께 일하면서 동료들과 가까워졌어요. | Working together for 3 years, I became close to my colleagues. | Nach drei Jahren am selben Arbeitsplatz bin ich meinen Kollegen nahegekommen.
김 대리는 상사인 이 부장과 5년 동안 함께 일했다. | Assistant manager Kim worked with his boss Lee for five years. | Herr Kim hat fünf Jahre mit seinem Chef Lee gearbeitet.
올해 우리 회사에 신입 사원이 5명 들어왔어요. | Five new employees joined our company this year. | Dieses Jahr haben fünf neue Mitarbeiter angefangen.
작년 자료를 참고해서 올해 신입 사원 교육을 준비했다. | I prepared this year's training based on last year's materials. | Ich habe die Schulung anhand der Unterlagen vom Vorjahr vorbereitet.
이번 프로젝트는 여러 회사가 협력하여 완성했다. | Several companies cooperated to complete this project. | Mehrere Firmen haben das Projekt gemeinsam abgeschlossen.
요즘은 외국 회사와 주로 화상 회의를 한다. | These days we mostly have video conferences with foreign companies. | Mit ausländischen Firmen machen wir meist Videokonferenzen.
오늘 회의 때 제가 발표를 할 테니 김 대리는 회의록을 써 주세요. | I'll present at the meeting today, so Mr. Kim, please take the minutes. | Ich präsentiere heute, Herr Kim, schreiben Sie bitte das Protokoll.
여러 사람의 의견을 모아서 모임 날짜를 결정했다. | We gathered everyone's opinions and decided the date. | Wir haben die Meinungen gesammelt und den Termin festgelegt.
후배가 선배에게 회사 생활에 대해 조언을 구했다. | A junior asked a senior for advice on working life. | Ein jüngerer Kollege hat einen älteren um Rat zum Arbeitsleben gebeten.
내일 회의 준비는 다 됐어요? | Is everything ready for tomorrow's meeting? | Ist die Besprechung morgen vorbereitet?
보고서를 작성했어요. | I wrote the report. | Ich habe den Bericht verfasst.
스트레스를 받으면 운동을 한다거나 친구를 만나요. | When stressed I exercise or meet friends, for example. | Bei Stress mache ich zum Beispiel Sport oder treffe Freunde.
음식이 이상한 냄새가 난다거나 맛이 변했으면 먹지 마세요. | Don't eat food that smells strange or tastes off. | Iss nichts, das z. B. komisch riecht oder schlecht schmeckt.
아이의 웃음이 저를 기쁘게 해요. | The child's laughter makes me happy. | Das Lachen des Kindes macht mich froh.
선생님께서 학생들에게 매일 한국 신문을 읽게 하셨어요. | The teacher had the students read a Korean newspaper every day. | Die Lehrerin ließ die Studenten jeden Tag Zeitung lesen.
아침 7시가 되면 엄마가 저를 깨워서 일어나게 해요. | At 7 my mom wakes me and makes me get up. | Um 7 weckt mich meine Mutter und lässt mich aufstehen.
`,grammar:[{title:`-는다거나 – zum Beispiel (… oder …)`,explanation:`
**-는다거나** zählt **Beispiele** auf – „zum Beispiel …, oder …“ –, ohne die Liste abzuschließen:
- 스트레스를 받으면 운동을 **한다거나** 친구를 만나요. = Bei Stress mache ich z. B. Sport oder treffe Freunde.
- 냄새가 이상하**다거나** 맛이 변했으면 … = wenn es z. B. komisch riecht oder schlecht schmeckt …
Form wie die Schriftsprache-Endung (3A 4과) + **거나**: Verb **-는다거나/-ㄴ다거나**, Adjektiv **-다거나**, Nomen **(이)라거나**.`,rules:`
Verb mit Batchim | -는다거나 | 먹다 → 먹는다거나
Verb ohne Batchim | -ㄴ다거나 | 하다 → 한다거나 · 나다 → 난다거나
Adjektiv | -다거나 | 힘들다 → 힘들다거나 · 이상하다 → 이상하다거나
Nomen | 이라거나 / 라거나 | 단어라거나 · 문법이라거나`,examples:`
스트레스를 받으면 운동을 한다거나 친구를 만나요. | When stressed I exercise or meet friends. | Bei Stress mache ich z. B. Sport oder treffe Freunde.
음식이 이상한 냄새가 난다거나 맛이 변했으면 먹지 마세요. | If food smells strange or tastes off, don't eat it. | Iss nichts, das z. B. komisch riecht oder schlecht schmeckt.
단어라거나 문법이라거나 모르는 것이 있으면 물어보세요. | Ask if there's anything you don't know, like words or grammar. | Frag, wenn du etwas nicht weißt, z. B. Wörter oder Grammatik.`,drills:`
스트레스를 받으면 운동을 ___ 친구를 만나요. (하다) | 한다거나 | 하다거나,하는다거나,했다거나 | Bei Stress mache ich z. B. Sport oder treffe Freunde.
회사 생활이 ___ 고민이 있으면 말해 주세요. (힘들다) | 힘들다거나 | 힘든다거나,힘들는다거나,힘들거나다 | Wenn das Arbeitsleben z. B. schwer ist, sag Bescheid.
매운 음식을 ___ 운동을 하면 스트레스가 풀려요. (먹다) | 먹는다거나 | 먹다거나,먹ㄴ다거나,먹었다거나 | Scharf essen oder Sport machen baut Stress ab.
단어___ 문법이라거나 모르는 것이 있으면 물어보세요. | 라거나 | 이라거나,다거나,는다거나 | Frag, wenn du z. B. Wörter oder Grammatik nicht verstehst.`,mistakes:`
힘든다거나 | 힘들다거나 | Adjektiv → -다거나`},{title:`-게 하다 – lassen, veranlassen, machen dass`,explanation:`
**-게 하다** = jemanden etwas **tun lassen** oder einen **Zustand bewirken**:
- 학생들에게 신문을 읽**게 하셨어요**. = Sie ließ die Studenten Zeitung lesen.
- 아이의 웃음이 저를 기쁘**게 해요**. = Das Lachen des Kindes macht mich froh.
- 엄마가 저를 일어나**게 해요**. = Mama lässt mich aufstehen.
Die Person, die handelt, bekommt **에게/한테** (bei Handlungen mit Objekt) oder **을/를**.
Form: Stamm + **게 하다**.`,rules:`
alle Stämme | -게 하다 | 읽다 → 읽게 하다 · 기쁘다 → 기쁘게 하다 · 일어나다 → 일어나게 하다
Person, die handelt | N에게/한테 … -게 하다 | 학생들에게 읽게 하다 · 동생에게 청소하게 하다`,examples:`
아이의 웃음이 저를 기쁘게 해요. | The child's laughter makes me happy. | Das Lachen des Kindes macht mich froh.
선생님께서 학생들에게 매일 한국 신문을 읽게 하셨어요. | The teacher made the students read a newspaper daily. | Die Lehrerin ließ die Studenten täglich Zeitung lesen.
엄마가 저를 깨워서 일어나게 해요. | Mom wakes me up and makes me get up. | Mama weckt mich und lässt mich aufstehen.`,drills:`
아이의 웃음이 저를 ___ 해요. (기쁘다) | 기쁘게 | 기뻐게,기쁜,기쁘고 | Das Lachen des Kindes macht mich froh.
선생님께서 학생들에게 신문을 ___ 하셨어요. (읽다) | 읽게 | 읽어,읽고,읽기 | Die Lehrerin ließ die Studenten Zeitung lesen.
주변이 시끄러워서 전화할 때 목소리를 크___ 했어요. | 게 | 고,어,기 | Es war laut, deshalb habe ich lauter gesprochen.
어릴 때부터 부모님께서 음식을 골고루 먹___ 하셨어요. | 게 | 도록이,기,어 | Meine Eltern ließen mich von klein auf alles essen.`,mistakes:`
기뻐게 해요 | 기쁘게 해요 | Stamm + 게`}]})],v=e=>s.find(t=>t.id===e),y={"k1-01":[`b12-p02`,`b12-p07`,`b12-p08`],"k1-04":[`b11-p16`,`b11-p18`,`b11-p19`,`b11-p20`,`b11-p23`,`b11-p25`],"k1-05":[`b11-p12`],"k1-06":[`b12-p11`,`b12-p14`,`b12-p15`,`b12-p18`,`b12-p19`,`b12-p27`,`b12-p29`],"k1-08":[`b11-p14`,`b12-p24`],"k1-11":[`b12-p20`,`b12-p21`,`b12-p22`,`b12-p23`],"k1-15":[`b11-p01`,`b11-p02`,`b11-p03`,`b11-p04`,`b11-p05`,`b11-p06`,`b11-p07`,`b11-p08`,`b11-p09`,`b11-p10`,`b11-p11`,`b11-p15`],"k2-01":[`b11-p21`,`b11-p22`,`b11-p24`]},b={"k1-02":[`k1-06-w@만나서 반갑습니다`],"k1-04":[`k1-12-w@가방`,`k2-03-w@귀엽다`,`k1-09-w@하지만`],"k1-05":[`k1-08-w@주말`],"k1-06":[`k2-20-w@미안하다`,`k1-14-w@서울`,`k1-07-w@어디`,`k1-07-w@회사`],"k1-08":[`k1-13-w@바쁘다`,`k1-15-w@수업`,`k1-09-w@어제`,`k1-09-w@잘하다`,`k1-18-w@콘서트`],"k1-09":[`k1-10-w@아침`],"k1-11":[`k1-14-w@제주도`],"k1-12":[`k2-02-w@명동`],"k1-14":[`k1-19-w@근처`],"k1-15":[`k1-20-w@말하다`],"k1-18":[`k2-01-w@우산`,`k2-06-w@휴가`],"k2-01":[`k2-02-w@귀걸이`,`k2-02-w@알겠어요`],"k2-04":[`k2-15-w@치킨`],"k2-06":[`k2-20-w@계획`],"k2-07":[`k2-10-w@안내문`],"k2-08":[`k2-11-w@휴대폰`],"k3-01":[`k3-03-w@일정`,`k3-10-w@칭찬하다`],"k3-02":[`k3-06-w@체험하다`],"k3-06":[`k3-08-w@영상`],"k3-07":[`k3-19-w@긴장하다`,`k3-12-w@뷔페`],"k3-16":[`k3-19-w@급하다`]},x=[...s,...h,...g,..._];function S(e){let t=e.indexOf(`-w@`),n=t>0?(e=>x.find(t=>t.id===e)?.sections.flatMap(e=>e.items)??[])(e.slice(0,t)).find(n=>n.kind===`word`&&n.ko===e.slice(t+3)):x.flatMap(e=>e.sections.flatMap(e=>e.items)).find(t=>t.id===e);if(!n)throw Error(`Verschobener Eintrag nicht gefunden: ${e}`);return n}var C=[...Object.entries(y).flatMap(([e,t])=>t.map(t=>({to:e,item:S(t),intro:!0}))),...Object.entries(b).flatMap(([e,t])=>t.map(t=>({to:e,item:S(t),intro:!1})))],w=new Set(C.filter(e=>!e.intro).map(e=>e.item.id));function T(e){if(!e)return e;let t=C.filter(t=>t.to===e.id),n=e.sections.map(e=>({...e,items:e.items.filter(e=>!w.has(e.id)||t.some(t=>t.item.id===e.id))}));if(t.length===0)return{...e,sections:n};let r=t.map(({item:e,intro:t})=>{if(!t)return e;let n=e.id.startsWith(`b11`)?`Unterrichtsausdruck`:`Alltagsausdruck`;return{...e,note:e.note?`${e.note} · ${n}`:n}}),i=Math.max(0,n.findIndex(e=>e.items.some(e=>e.kind===`word`))),a=n.length-1,o=e=>r.filter(t=>(t.kind===`word`?i:a)===e&&!n[e].items.some(e=>e.id===t.id));return{...e,sections:n.map((e,t)=>({...e,items:[...e.items,...o(t)]}))}}function E(e,t,n,r){return n.map(([n,i,a,o,s,c])=>{let l=`${t}-${String(n).padStart(2,`0`)}`;return{id:l,bookId:e,number:n,label:`${n}과`,title:i,titleDe:a,theme:o,themeDe:s,grammar:c,content:T(v(l)??r.find(e=>e.id===l))}})}var D=[[1,`저는 한국 사람이에요`,`Ich bin Koreaner/in`,`자기소개`,`Sich vorstellen`,[`이다`,`은/는`]],[2,`회사원이 아니에요`,`Ich bin kein Büroangestellter`,`가족`,`Familie`,[`이/가`,`이/가 아니다`]],[3,`저도 드라마를 좋아합니다`,`Ich mag auch Dramen`,`일상생활`,`Alltag`,[`-습니다/-ㅂ니다`,`-습니까?`,`을/를`,`도`]],[4,`여기가 지훈 씨의 학교입니까?`,`Ist das hier Jihoons Schule?`,`학교`,`Schule`,[`과/와, 하고`,`의`]],[5,`날씨가 좋지 않아요`,`Das Wetter ist nicht gut`,`날씨`,`Wetter`,[`-아요/어요`,`-지 않다`]],[6,`친구한테 편지를 써요`,`Ich schreibe einem Freund einen Brief`,`친구`,`Freunde`,[`에게, 한테`,`만`]],[7,`지금 어디에 있어요?`,`Wo bist du gerade?`,`위치`,`Ort und Lage`,[`(장소)에`,`에서`]],[8,`토요일에 친구를 만났어요`,`Am Samstag habe ich einen Freund getroffen`,`날짜`,`Datum`,[`-았/었-`,`(시간)에`]],[9,`저는 수영을 못해요`,`Ich kann nicht schwimmen`,`운동`,`Sport`,[`부터`,`-지 못하다 / 못`]],[10,`같이 점심을 먹을까요?`,`Sollen wir zusammen zu Mittag essen?`,`약속`,`Verabredung`,[`-을까요?`,`-읍시다`,`-고`]],[11,`떡볶이는 매워서 잘 못 먹어요`,`Tteokbokki ist zu scharf, ich kann es kaum essen`,`음식`,`Essen`,[`-아서/어서`,`-고 싶다`]],[12,`운동화를 좀 보고 싶어요`,`Ich möchte mir Turnschuhe ansehen`,`쇼핑`,`Einkaufen`,[`-지만`,`보다 (Vergleich)`]],[13,`케이 팝 댄스를 출 수 있어요?`,`Kannst du K-Pop-Dance tanzen?`,`취미`,`Hobbys`,[`-을 수 있다/없다`,`-고 있다`]],[14,`고향에 가기 전에 여행을 할 거예요`,`Bevor ich nach Hause fliege, mache ich eine Reise`,`여행`,`Reisen`,[`-기 전에`,`-으려고`]],[15,`약을 먹은 후에 푹 쉬세요`,`Ruh dich gut aus, nachdem du die Medizin genommen hast`,`건강`,`Gesundheit`,[`-은 후에`,`-으세요`]],[16,`여기에서 서울역까지 어떻게 가요?`,`Wie komme ich von hier zum Bahnhof Seoul?`,`교통`,`Verkehr`,[`에서 … 까지`,`-으십시오`]],[17,`집들이에 뭘 사 가야 돼요?`,`Was muss ich zur Einweihungsparty mitbringen?`,`집들이`,`Einweihungsparty`,[`-어야 되다`,`-고요`]],[18,`길이 막히니까 공연장까지 지하철로 갑시다`,`Es ist Stau, lass uns mit der U-Bahn zur Konzerthalle fahren`,`여가`,`Freizeit`,[`(으)로`,`-으니까`]],[19,`저랑 같이 사러 가요`,`Komm mit mir einkaufen`,`길 찾기`,`Wege finden`,[`-으러`,`이랑/랑`]],[20,`어머니께서 꽃을 좋아하세요`,`Meine Mutter mag Blumen`,`방문`,`Besuch`,[`께서`,`-으시-`]]],O=[[1,`비가 너무 많이 오네요`,`Es regnet aber sehr viel`,`날씨`,`Wetter`,[`-겠-`,`-네요`]],[2,`동대문에 가 보세요`,`Geh doch mal nach Dongdaemun`,`쇼핑`,`Einkaufen`,[`에게서/한테서`,`-아/어 보다`]],[3,`엄마 친구는 어떻게 생겼어요?`,`Wie sieht die Freundin deiner Mutter aus?`,`외모`,`Aussehen`,[`-은/-는 (vor Nomen)`,`께`]],[4,`불고기를 해 먹는 게 어때요?`,`Wie wäre es, Bulgogi selbst zu kochen?`,`장보기`,`Lebensmittel einkaufen`,[`-는데 ①`,`-는 것`]],[5,`주문할게요`,`Ich bestelle`,`주문`,`Bestellen`,[`-을게요`,`-기`]],[6,`휴가를 어떻게 보내기로 했어요?`,`Wie willst du deinen Urlaub verbringen?`,`휴가`,`Urlaub`,[`-은 적이 있다`,`-기로 하다`]],[7,`찬 음식을 너무 많이 먹지 마세요`,`Iss nicht zu viel kaltes Essen`,`건강`,`Gesundheit`,[`-게`,`-지 말다`]],[8,`오늘 저녁에 뭐 할래요?`,`Was willst du heute Abend machen?`,`영화`,`Kino`,[`-을래요`,`밖에`]],[9,`주말마다 산에 가요`,`Jedes Wochenende gehe ich in die Berge`,`휴일`,`Freie Tage`,[`-는데 ②`,`마다`]],[10,`밤 10시 이후로는 조용히 할 것`,`Nach 22 Uhr Ruhe halten`,`학교생활`,`Studentenleben`,[`-을 것`,`-을 수밖에 없다`]],[11,`약속 장소에 가다가 돌아왔어요`,`Auf dem Weg zum Treffpunkt bin ich umgekehrt`,`공공서비스`,`Öffentliche Dienste`,[`-다가`,`에서부터`]],[12,`사비나 씨는 어떤 사람을 좋아해요?`,`Was für Menschen mag Sabina?`,`대인 관계`,`Beziehungen`,[`-은 (Vergangenheit)`,`-아/어 주다`]],[13,`집안일을 나눠서 하는 게 어때?`,`Wie wäre es, die Hausarbeit aufzuteilen?`,`가정생활`,`Familienleben`,[`-는 동안에`,`-으면서`]],[14,`한국에서 찜질방은 처음인데요`,`Im Jjimjilbang bin ich in Korea zum ersten Mal`,`생활 편의시설`,`Einrichtungen`,[`-지요?`,`-기 때문에`,`-음`]],[15,`치킨 두 마리를 주문하려고 해요`,`Ich will zwei Hähnchen bestellen`,`배달`,`Lieferdienst`,[`에다가`,`-으면`]],[16,`이 원피스를 입어 봐도 돼요?`,`Darf ich dieses Kleid anprobieren?`,`의복`,`Kleidung`,[`처럼`,`-아도/어도 되다`]],[17,`저는 시간이 있을 때 요리해요`,`Wenn ich Zeit habe, koche ich`,`취미`,`Hobbys`,[`-을 때`,`-게 되다`,`에게로`]],[18,`대한 씨 딸이 태어난 지 벌써 1년이 됐어요?`,`Ist Daehans Tochter schon ein Jahr alt?`,`모임`,`Feiern`,[`-은 지`,`-아/어 있다`,`-는군요`]],[19,`저도 학교 근처로 이사할까 봐요`,`Ich ziehe vielleicht auch in die Nähe der Uni`,`집`,`Wohnen`,[`-거나`,`이나`,`-을까 보다`]],[20,`이번 일요일은 좀 어려울 것 같아요`,`Diesen Sonntag wird es wohl schwierig`,`약속`,`Verabredungen`,[`-을 (Zukunft)`,`-을 것 같다`]]],k=[[1,`약속 시간에 늦으면 안 돼요`,`Man darf nicht zu spät kommen`,`모임`,`Treffen`,[`-으려면`,`-으면 되다 / 안 되다`]],[2,`어제 친구를 우연히 기차역에서 만났어요`,`Gestern habe ich zufällig einen Freund am Bahnhof getroffen`,`만남과 추억`,`Begegnungen`,[`-어도`,`-잖아요`,`-고 싶어 하다`]],[3,`열심히 노력해야 목표를 이룰 수 있어요`,`Nur mit Fleiß erreicht man sein Ziel`,`계획과 바람`,`Pläne und Wünsche`,[`-으나`,`-어야`]],[4,`꾸준히 운동을 하면 건강해져요`,`Wer regelmäßig Sport macht, wird gesund`,`자기 계발`,`Sich verbessern`,[`-는다 (Schriftsprache)`,`-어지다`]],[5,`우리 팀이 이겨서 정말 신나더라`,`Unser Team hat gewonnen, das war super`,`관람과 감상`,`Zuschauen`,[`-니?, -어라, -자`,`-는구나`,`-더라, -더군요`]],[6,`오랜만에 영화를 보니 정말 재미있었어요`,`Nach langer Zeit mal wieder ein Film – toll`,`취미`,`Hobbys`,[`-나 보다, -는가 보다`,`-으니`]],[7,`여행을 가는 대신에 집에서 쉬는 것이 좋겠네요`,`Statt zu verreisen, lieber zu Hause ausruhen`,`휴식과 휴가`,`Erholung`,[`-느라고`,`-자마자`,`-는 대신에`]],[8,`궁금한 것은 인터넷 게시판에 댓글로 남겨 주세요`,`Fragen bitte als Kommentar im Forum`,`인터넷과 컴퓨터`,`Internet`,[`-어야겠-`,`-을 텐데`]],[9,`제 친구는 성격이 활발해요`,`Mein Freund ist sehr lebhaft`,`성격과 외모`,`Charakter`,[`-었었-`,`-어 보이다`,`-거든요`]],[10,`공부면 공부, 운동이면 운동 정말 못하는 게 없는 것 같아요`,`Ob Lernen oder Sport – er kann einfach alles`,`능력과 평판`,`Fähigkeiten`,[`-는 편이다`,`같이`]],[11,`채소를 사려거든 시장에 가세요`,`Wenn du Gemüse kaufen willst, geh auf den Markt`,`식품`,`Lebensmittel`,[`-기 위해`,`-거든 (wenn)`]],[12,`오늘은 제가 점심을 살 테니 새로 생긴 한식당에 가요`,`Ich lade zum Mittagessen ein`,`외식`,`Auswärts essen`,[`-을 테니`,`-도록`]],[13,`고기를 양념에 넣고 나서 30분 기다립니다`,`Fleisch marinieren, dann 30 Minuten warten`,`요리`,`Kochen`,[`-는 만큼, 만큼`,`-고 나다`]],[14,`휴가철이 다 되어 가는데 휴가 계획은 세웠어요?`,`Bald ist Urlaubszeit – schon Pläne?`,`일정`,`Termine`,[`-어 가다/오다`,`-는다고 (weil)`]],[15,`여행을 가려고 인터넷에서 숙소를 찾는 중이에요`,`Ich suche gerade online eine Unterkunft`,`숙소`,`Unterkunft`,[`-는 중이다`,`-는다고 (indirekte Rede)`]],[16,`여행 가방을 잃어버리지 않도록 가방에 이름표를 달았어요`,`Damit der Koffer nicht verloren geht`,`여행 준비`,`Reisevorbereitung`,[`-어 가지고`,`-던데요`]],[17,`흰색 셔츠가 청바지와 잘 어울려요`,`Das weiße Hemd passt gut zur Jeans`,`의복`,`Kleidung`,[`-기는요`,`-으면 좋겠다`]],[18,`중고 소파를 사려다가 새 제품을 샀어요`,`Statt des gebrauchten Sofas ein neues gekauft`,`생활용품`,`Haushaltswaren`,[`-으려다가`,`-고 말다`,`-는 반면`]],[19,`한국 예절에 대하여 조언해 주세요`,`Gib mir Tipps zur koreanischen Etikette`,`인간관계와 예절`,`Umgangsformen`,[`-던`,`-는 탓에`,`에 대하여`]],[20,`내일 회의 준비는 다 됐어요?`,`Ist die Besprechung morgen vorbereitet?`,`사회생활`,`Berufsleben`,[`-는다거나`,`-게 하다`]]],A=[{id:`k1`,title:r,short:`Band 1`,level:`Anfänger 1 · A1`,daysPerChapter:1.5,reviewDays:4,chapters:E(`k1`,`k1`,D,h),milestone:{id:`topik1-1`,title:`TOPIK I · Stufe 1`,short:`TOPIK 1급`,detail:`ab 80 von 200 Punkten – Vorstellen, Einkaufen, Bestellen, einfache Alltagsthemen`}},{id:`k2`,title:i,short:`Band 2`,level:`Anfänger 2 · A2`,daysPerChapter:1.75,reviewDays:5,chapters:E(`k2`,`k2`,O,g),milestone:{id:`topik1-2`,title:`TOPIK I · Stufe 2`,short:`TOPIK 2급`,detail:`ab 140 von 200 Punkten – Telefonieren, um etwas bitten, Behörden und Alltag meistern`}},{id:`k3a`,title:a,short:`3A`,level:`Mittelstufe 1 · B1`,daysPerChapter:2.5,reviewDays:2,chapters:E(`k3a`,`k3`,k.slice(0,10),_)},{id:`k3b`,title:o,short:`3B`,level:`Mittelstufe 1 · B1`,daysPerChapter:2.5,reviewDays:7,chapters:E(`k3b`,`k3`,k.slice(10),_),milestone:{id:`topik2-3`,title:`TOPIK II · Stufe 3`,short:`TOPIK 3급`,detail:`ab 120 von 300 Punkten – mit Schreibteil; Voraussetzung für viele Studiengänge`}}],j=A.flatMap(e=>e.chapters),M=new Map(j.map((e,t)=>[e.id,t])),N=e=>M.get(e)??2**53-1,P=(e,t)=>N(e)<=N(t),F=e=>j.find(t=>t.id===e),I=e=>A.find(t=>t.id===e),L=j.flatMap(e=>e.content?[e.content]:[]);export{F as a,r as c,o as d,c as f,I as i,i as l,j as n,P as o,L as r,n as s,A as t,a as u};