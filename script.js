const $ = id => document.getElementById(id);
const P = s => s.split(";").map(x => x.split("|"));
const V = {
    Japanese: {
        Beginner: P("こんにちは|konnichiwa|Hello;ありがとう|arigatou|Thank you;水|mizu|Water;本|hon|Book;猫|neko|Cat;犬|inu|Dog;学校|gakkou|School;先生|sensei|Teacher;りんご|ringo|Apple;母|haha|Mother;父|chichi|Father;朝|asa|Morning;夜|yoru|Night;山|yama|Mountain;花|hana|Flower;車|kuruma|Car;名前|namae|Name;今日|kyou|Today;大きい|ookii|Big;小さい|chiisai|Small"),
        Intermediate: P("勉強|benkyou|Study;友達|tomodachi|Friend;旅行|ryokou|Travel;天気|tenki|Weather;仕事|shigoto|Work;電車|densha|Train;買い物|kaimono|Shopping;家族|kazoku|Family;病院|byouin|Hospital;空港|kuukou|Airport;料理|ryouri|Cooking;音楽|ongaku|Music;映画|eiga|Movie;部屋|heya|Room;忙しい|isogashii|Busy;楽しい|tanoshii|Fun;質問|shitsumon|Question;返事|henji|Reply;季節|kisetsu|Season;値段|nedan|Price"),
        Advanced: P("経験|keiken|Experience;環境|kankyou|Environment;努力|doryoku|Effort;約束|yakusoku|Promise;社会|shakai|Society;文化|bunka|Culture;目標|mokuhyou|Goal;責任|sekinin|Responsibility;意見|iken|Opinion;歴史|rekishi|History;経済|keizai|Economy;政治|seiji|Politics;技術|gijutsu|Technology;習慣|shuukan|Habit;関係|kankei|Relationship;結果|kekka|Result;影響|eikyou|Influence;成長|seichou|Growth;条件|jouken|Condition;自由|jiyuu|Freedom")},
    Korean: {
        Beginner: P("안녕하세요|annyeonghaseyo|Hello;감사합니다|gamsahamnida|Thank you;물|mul|Water;책|chaek|Book;고양이|goyangi|Cat;개|gae|Dog;학교|hakgyo|School;선생님|seonsaengnim|Teacher;사과|sagwa|Apple;어머니|eomeoni|Mother;아버지|abeoji|Father;아침|achim|Morning;밤|bam|Night;산|san|Mountain;꽃|kkot|Flower;차|cha|Car;이름|ireum|Name;오늘|oneul|Today;크다|keuda|Big;작다|jakda|Small"),
        Intermediate: P("공부|gongbu|Study;친구|chingu|Friend;여행|yeohaeng|Travel;날씨|nalssi|Weather;일|il|Work;기차|gicha|Train;쇼핑|syoping|Shopping;가족|gajok|Family;병원|byeongwon|Hospital;공항|gonghang|Airport;요리|yori|Cooking;음악|eumak|Music;영화|yeonghwa|Movie;방|bang|Room;바쁘다|bappeuda|Busy;즐겁다|jeulgeopda|Fun;질문|jilmun|Question;대답|daedap|Reply;계절|gyejeol|Season;가격|gagyeok|Price"),
        Advanced: P("경험|gyeongheom|Experience;환경|hwangyeong|Environment;노력|noryeok|Effort;약속|yaksok|Promise;사회|sahoe|Society;문화|munhwa|Culture;목표|mokpyo|Goal;책임|chaegim|Responsibility;의견|uigyeon|Opinion;역사|yeoksa|History;경제|gyeongje|Economy;정치|jeongchi|Politics;기술|gisul|Technology;습관|seupgwan|Habit;관계|gwangye|Relationship;결과|gyeolgwa|Result;영향|yeonghyang|Influence;성장|seongjang|Growth;조건|jogeon|Condition;자유|jayu|Freedom")},
    French: {
        Beginner: P("Bonjour||Hello;Merci||Thank you;Eau||Water;Livre||Book;Chat||Cat;Chien||Dog;École||School;Professeur||Teacher;Pomme||Apple;Mère||Mother;Père||Father;Matin||Morning;Nuit||Night;Montagne||Mountain;Fleur||Flower;Voiture||Car;Nom||Name;Aujourd'hui||Today;Grand||Big;Petit||Small"),
        Intermediate: P("Étudier||Study;Ami||Friend;Voyage||Travel;Météo||Weather;Travail||Work;Gare||Train station;Courses||Shopping;Famille||Family;Hôpital||Hospital;Aéroport||Airport;Cuisine||Cooking;Musique||Music;Film||Movie;Chambre||Room;Occupé||Busy;Amusant||Fun;Réponse||Reply;Saison||Season;Prix||Price;Rendez-vous||Appointment"),
        Advanced: P("Expérience||Experience;Environnement||Environment;Promesse||Promise;Défi||Challenge;Société||Society;Patrimoine||Heritage;Objectif||Goal;Responsabilité||Responsibility;Avis||Opinion;Histoire||History;Économie||Economy;Politique||Politics;Technologie||Technology;Habitude||Habit;Rapport||Relationship;Résultat||Result;Effet||Effect;Croissance||Growth;Liberté||Freedom;Exigence||Requirement")},
    Spanish: {
        Beginner: P("Hola||Hello;Gracias||Thank you;Agua||Water;Libro||Book;Gato||Cat;Perro||Dog;Escuela||School;Maestro||Teacher;Manzana||Apple;Madre||Mother;Padre||Father;Mañana||Morning;Noche||Night;Montaña||Mountain;Flor||Flower;Coche||Car;Nombre||Name;Hoy||Today;Grande||Big;Pequeño||Small"),
        Intermediate: P("Estudiar||Study;Amigo||Friend;Viaje||Travel;Clima||Weather;Trabajo||Work;Estación||Station;Compras||Shopping;Familia||Family;Médico||Doctor;Aeropuerto||Airport;Cocina||Kitchen;Música||Music;Película||Movie;Habitación||Room;Ocupado||Busy;Divertido||Fun;Respuesta||Reply;Temporada||Season;Precio||Price;Cita||Appointment"),
        Advanced: P("Experiencia||Experience;Medio ambiente||Environment;Promesa||Promise;Desafío||Challenge;Sociedad||Society;Cultura||Culture;Meta||Goal;Responsabilidad||Responsibility;Opinión||Opinion;Historia||History;Economía||Economy;Política||Politics;Tecnología||Technology;Hábito||Habit;Relación||Relationship;Resultado||Result;Efecto||Effect;Crecimiento||Growth;Libertad||Freedom;Requisito||Requirement") } };
const G = {
    Japanese: {
        Beginner: P("Watashi ___ gakusei desu.|wa|topic particle|I am a student.;Mizu ___ nomimasu.|o|object particle|I drink water.;Neko ___ imasu.|ga|subject particle|There is a cat.;Kore wa hon ___.|desu|is (polite)|This is a book.;Sensei desu ___?|ka|question particle|Is (this person) a teacher?;Watashi ___ hon.|no|possessive (my)|My book."),
        Intermediate: P("Toshokan ___ benkyou shimasu.|de|place of action|I study at the library.;Tokyo ___ ikimasu.|e|direction|I go to Tokyo.;Tomodachi ___ asobimasu.|to|with|I play with a friend.;Tabe___.|mashita|ate (past polite)|I ate.;Iki___.|masen|do not go|I do not go.;Kyou wa ame ___ furimasu.|ga|subject particle|It will rain today."),
        Advanced: P("Tabe___ desu.|tai|want to eat|I want to eat.;Ikanakereba ___.|narimasen|must go|I must go.;Tabe___.|rareru|can eat (potential)|I can eat.;Ik___.|ou|let's go (volitional)|Let's go.;Ame ga furu ___ ikimasen.|nara|if|If it rains, I won't go.;Kaite ___.|imasu|is writing|I am writing.")},
    Korean: {
        Beginner: P("저는 학생___.|입니다|polite 'am'|I am a student.;물___ 마셔요.|을|object particle|I drink water.;고양이___ 있어요.|가|subject particle|There is a cat.;저___ 학생이에요.|는|topic particle|I am a student.;커피___ 마셔요.|를|object after vowel|I drink coffee.;나는 학교___ 갑니다.|에|to|I go to school."),
        Intermediate: P("도서관___ 공부해요.|에서|place of action|I study at the library.;친구___ 같이 가요.|와|with|I go together with a friend.;한국어___ 공부해요.|를|object after vowel|I study Korean.;어제 학교에 갔___.|어요|past polite|I went to school yesterday.;친구___ 선물을 줬어요.|에게|to (a person)|I gave a present to a friend.;서울___ 왔어요.|에서|from|I came from Seoul."),
        Advanced: P("먹___ 싶어요.|고|want to eat|I want to eat.;비가 오___ 우산을 가져가세요.|면|if|If it rains, take an umbrella.;공부하___ 있어요.|고|is studying|I am studying.;비가 오기 때문___ 안 가요.|에|because|I'm not going because it is raining.;한국어를 잘하___ 위해서 노력해요.|기|in order to|I work hard in order to speak Korean well.;먹어도 ___?|돼요|may I|May I eat?")},
    French: {
        Beginner: P("Je ___ étudiant.|suis|être|I am a student.;Tu ___ un livre.|as|avoir|You have a book.;Elle ___ française.|est|être|She is French.;Nous ___ un chat.|avons|avoir|We have a cat.;Ils ___ à l'école.|sont|être|They are at school.;Vous ___ un livre.|avez|avoir|You (formal or plural) have a book."),
        Intermediate: P("Nous ___ à Paris.|allons|aller|We are going to Paris.;Elle ___ du café.|boit|boire|She drinks coffee.;Je ___ au marché.|vais|aller|I am going to the market.;Tu ___ de l'eau.|bois|boire|You drink water.;Ils ___ à Lyon.|vont|aller|They are going to Lyon.;Nous ___ du lait.|buvons|boire|We drink milk."),
        Advanced: P("Si j'___ le temps, je voyagerais.|avais|avoir, imparfait|If I had time, I would travel.;Il faut que tu ___ ici.|sois|être, subjonctif|You must be here.;Petit, je ___ souvent.|jouais|jouer, imparfait|As a child, I often played.;Il faut que nous ___ là-bas.|allions|aller, subjonctif|We have to go there.;Si tu ___ , tu réussirais.|travaillais|travailler, imparfait|If you worked, you would succeed.;Il faut que je le ___.|fasse|faire, subjonctif|I have to do it.")},
    Spanish: {
        Beginner: P("Yo ___ estudiante.|soy|ser|I am a student.;Ella ___ de India.|es|ser|She is from India.;Tú ___ mi amigo.|eres|ser|You are my friend.;Nosotros ___ de México.|somos|ser|We are from Mexico.;Ellos ___ estudiantes.|son|ser|They are students.;Yo ___ un libro.|tengo|tener|I have a book."),
        Intermediate: P("Ayer yo ___ al mercado.|fui|ir, pretérito|Yesterday I went to the market.;Nosotros ___ español.|hablamos|hablar|We speak Spanish.;Ella ___ en casa.|está|estar|She is at home.;Tú ___ pan.|comes|comer|You eat bread.;Ayer ella ___ al cine.|fue|ir, pretérito|Yesterday she went to the cinema.;Yo ___ la tarea ayer.|hice|hacer, pretérito|I did the homework yesterday."),
        Advanced: P("Espero que tú ___ pronto.|vengas|venir, subjuntivo|I hope you come soon.;Si tuviera tiempo, ___.|viajaría|viajar (yo)|If I had time, I would travel.;Ojalá ___ buen tiempo.|haga|hacer, subjuntivo|I hope the weather is nice.;Si yo fuera rico, ___ una casa.|compraría|comprar, condicional|If I were rich, I would buy a house.;Es importante que ellos ___.|estudien|estudiar, subjuntivo|It is important that they study.;Cuando ___ niño, jugaba.|era|ser, imperfecto|When I was a child, I played.")} };
const langs = Object.keys(V);
const levels = ["Beginner", "Intermediate", "Advanced"];
try {
    if (localStorage.getItem("ww") === "night") {
        document.body.classList.add("night");
    }
} catch (e) {}
$("themeBtn").onclick = () => {
    document.body.classList.toggle("night");
    try {
        localStorage.setItem("ww", document.body.classList.contains("night") ? "night" : "day");
    } catch (e) {}};
if ($("wotd")) {
    const pool = [];
    langs.forEach(l => {
        levels.forEach(lv => {
            V[l][lv].forEach(w => pool.push([l, lv, w]));
        }); });
    const t = new Date();
    const day = Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5);
    const [l, lv, w] = pool[(day * 61) % pool.length];
    $("wotd").innerHTML = `<small>${t.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</small><br><strong>${l}</strong> · ${lv}<br><span class="big">${w[0]}</span> ${w[1] ? `(${w[1]})` : ""} — <em>${w[2]}</em>`;
    $("ctaBtn").onmouseenter = () => {
        $("ctaBtn").textContent = "🌸 Let's begin!";};
    $("ctaBtn").onmouseleave = () => {
        $("ctaBtn").textContent = "✨ Register today";}; }
if ($("langGrid")) {
    const emoji = { Japanese: "🗾", Korean: "🌸", French: "🥐", Spanish: "💃" };
    langs.forEach(l => {
        const c = document.createElement("article");
        c.className = "card";
        c.innerHTML = `<h3>${emoji[l]} ${l}</h3>`;
        levels.forEach(lv => {
            const q = `?lang=${l}&level=${lv}`;
            const d = document.createElement("div");
            d.className = "lv";
            d.innerHTML = `<strong>${lv}</strong><br><a href="vocabulary.html${q}">Vocabulary Lessons</a><a href="grammar.html${q}">Grammar Exercises</a><a href="quizzes.html${q}">Quizzes</a>`;
            c.appendChild(d);});
        $("langGrid").appendChild(c);}); }
const qp = new URLSearchParams(location.search);
const cur = {
    lang: langs.includes(qp.get("lang")) ? qp.get("lang") : "Japanese",
    level: levels.includes(qp.get("level")) ? qp.get("level") : "Beginner"};
function picker(cb, label) {
    const box = $("picker");
    const draw = () => {
        box.innerHTML = "";
        [["Language", langs, "lang"], ["Level", levels, "level"]].forEach(([t, arr, k]) => {
            const g = document.createElement("div");
            g.className = "pills";
            g.innerHTML = `<strong>${t}:</strong>`;
            arr.forEach(v => {
                const b = document.createElement("button");
                b.type = "button";
                b.textContent = v;
                b.className = "pill" + (cur[k] === v ? " on" : "");
                b.onclick = () => {
                    cur[k] = v;
                    draw();
                    cb();};
                g.appendChild(b);});
            box.appendChild(g);});
        $("pageTitle").textContent = `${label}: ${cur.lang} · ${cur.level}`;};
    draw();
    cb();}
if ($("flash")) {
    let i = 0;
    let front = true;
    let seen = new Set();
    const show = () => {
        const w = V[cur.lang][cur.level][i];
        seen.add(i);
        $("flash").innerHTML = front
            ? `${w[0]}${w[1] ? `<small>${w[1]}</small>` : ""}`
            : w[2];
        $("learned").textContent = seen.size;
        $("total").textContent = V[cur.lang][cur.level].length;
        $("pos").textContent = i + 1;};
    const reset = () => {
        i = 0;
        front = true;
        seen = new Set();
        show();};
    const move = d => {
        const n = V[cur.lang][cur.level].length;
        i = (i + d + n) % n;
        front = true;
        show();};
    $("nextBtn").onclick = () => move(1);
    $("prevBtn").onclick = () => move(-1);
    $("flipBtn").onclick = $("flash").onclick = () => {
        front = !front;
        show();};
    picker(reset, "Vocabulary Lessons");}
if ($("grammarForm")) {
    let pg = 0;
    let ans = {};
    let res = {};
    const PER = 2;
    const items = () => G[cur.lang][cur.level];
    const pages = () => Math.ceil(items().length / PER);
    const blank = e => e[0].replace("___", Array.from(e[1]).map(() => "_").join(" "));
    const mark = i => {
        const f = $("f" + i);
        const e = items()[i];
        f.innerHTML = `${res[i] ? "✅ Correct!" : "❌ Answer: <strong>" + e[1] + "</strong>"}<span class="tr">${e[0].replace("___", e[1])} = “${e[3]}”</span>`;
        f.style.color = res[i] ? "green" : "crimson";};
    const build = () => {
        $("exercises").innerHTML = "";
        const it = items();
        for (let i = pg * PER; i < Math.min(it.length, (pg + 1) * PER); i++) {
            const p = document.createElement("p");
            p.innerHTML = `<label for="g${i}">${i + 1}. ${blank(it[i])} <em>(${it[i][2]})</em></label><input id="g${i}" type="text" autocomplete="off"><span class="fb" id="f${i}"></span>`;
            $("exercises").appendChild(p);
            const inp = $("g" + i);
            inp.value = ans[i] || "";
            inp.oninput = () => {
                ans[i] = inp.value;};
            if (res[i] !== undefined) {
                mark(i);} }
        $("pgInfo").textContent = `Page ${pg + 1} of ${pages()}`;
        $("prevPg").disabled = pg === 0;
        $("nextPg").disabled = pg === pages() - 1;};
    const reset = () => {
        pg = 0;
        ans = {};
        res = {};
        $("grammarResult").innerHTML = "";
        build();};
    $("prevPg").onclick = () => {
        pg--;
        build();};
    $("nextPg").onclick = () => {
        pg++;
        build();};
    $("grammarForm").onsubmit = e => {
        e.preventDefault();
        let s = 0;
        items().forEach((q, i) => {
            res[i] = (ans[i] || "").trim().toLowerCase() === q[1].toLowerCase();
            if (res[i]) {
                s++;
            } });
        build();
        $("grammarResult").innerHTML = `<div class="msg${s === items().length ? "" : " bad"}">You scored ${s}/${items().length} across all pages.</div>`;};
    picker(reset, "Grammar Exercises");}
if ($("quizBox")) {
    let qs;
    let q;
    let score;
    let no = 1;
    const disp = x => x[0] + (x[1] ? ` (${x[1]})` : "");
    const make = () => {
        const w = V[cur.lang][cur.level];
        const rev = no > 2;
        return [0, 1, 2, 3, 4].map(j => {
            const k = j * 4 + no - 1;
            const c = [0, 1, 3, 5].map(d => w[(k + d) % w.length]);
            const o = c.map(x => rev ? disp(x) : x[2]);
            const rot = o.map((_, m) => o[(m + j) % 4]);
            return {
                t: rev ? `Which word means "${c[0][2]}"?` : `What does "${disp(c[0])}" mean?`,
                o: rot,
                a: rot.indexOf(o[0])}; }); };
    const pills = () => {
        const b = $("quizPick");
        b.innerHTML = "<strong>Quiz:</strong>";
        [1, 2, 3, 4].forEach(n => {
            const x = document.createElement("button");
            x.type = "button";
            x.textContent = "Quiz " + n;
            x.className = "pill" + (no === n ? " on" : "");
            x.onclick = () => {
                no = n;
                start();};
            b.appendChild(x);}); };
    const start = () => {
        q = 0;
        score = 0;
        qs = make();
        $("score").textContent = "";
        $("progress").style.width = "0";
        $("pageTitle").textContent = `Quizzes: ${cur.lang} · ${cur.level} · Quiz ${no}`;
        pills();
        render();};
    const render = () => {
        const Q = qs[q];
        $("quizNext").hidden = true;
        $("quizBox").innerHTML = `<h3>Q${q + 1}. ${Q.t}</h3>`;
        delete $("quizBox").dataset.done;
        Q.o.forEach((t, i) => {
            const d = document.createElement("div");
            d.className = "opt";
            d.textContent = t;
            d.onclick = () => {
                if ($("quizBox").dataset.done) return;
                $("quizBox").dataset.done = 1;
                if (i === Q.a) {
                    score++;
                    d.classList.add("right");}
                     else {
                    d.classList.add("wrong");
                    $("quizBox").children[Q.a + 1].classList.add("right");}
                $("progress").style.width = ((q + 1) / qs.length * 100) + "%";
                $("quizNext").hidden = false;
                $("quizNext").textContent = q === qs.length - 1 ? "Finish" : "Next";
            };
            $("quizBox").appendChild(d);}); };
    $("quizNext").onclick = () => {
        q++;
        if (q < qs.length) {
            render();
        } else {
            $("quizBox").innerHTML = "<h3>Quiz complete! 🎉</h3>";
            $("quizNext").hidden = true;
            $("score").textContent = `Final score: ${score}/${qs.length}. Try another quiz above!`;} };
    picker(start, "Quizzes");}
if ($("regForm")) {
    langs.forEach(l => {
        const o = document.createElement("option");
        o.value = o.textContent = l;
        $("course").appendChild(o);});
    const set = (id, m) => {
        $("e-" + id).textContent = m;
        return !m; };
    $("regForm").onsubmit = e => {
        e.preventDefault();
        const n = $("name").value.trim();
        let ok = true;
        ok &= set("name", n.length < 3 ? "Name must be at least 3 characters." : "");
        ok &= set("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("email").value.trim()) ? "" : "Enter a valid email.");
        ok &= set("contact", /^(\+91[\s-]?)?[6-9]\d{9}$/.test($("contact").value.trim()) ? "" : "Enter a valid 10-digit contact number.");
        ok &= set("course", $("course").value ? "" : "Please choose a language.");
        ok &= set("level", document.querySelector("input[name=level]:checked") ? "" : "Please choose a level.");
        const m = $("regMsg");
        m.innerHTML = "";
        if (ok) {
            const d = document.createElement("div");
            d.className = "msg";
            d.textContent = `🌸 Welcome to WordWise Academy, ${n}!`;
            m.appendChild(d);
            $("regForm").reset();} }; }