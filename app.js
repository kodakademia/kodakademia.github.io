(()=>{
'use strict';
const COURSES=window.COURSES||[];
const KA=window.KA||{tracks:[],courseTrack:{},extraLessons:{},extraCourses:{}};
const mergeExtras=c=>{const extra=KA.extraLessons&&KA.extraLessons[c.slug];if(extra)extra.forEach(l=>{if(!c.lessons.some(x=>x.id===l.id))c.lessons.push(l)})};
COURSES.forEach(mergeExtras);
Object.values(KA.extraCourses||{}).forEach(c=>{if(!COURSES.some(x=>x.slug===c.slug))COURSES.push(c)});
COURSES.forEach(mergeExtras);
const levelOrder = ['Kezdő','Középhaladó','Haladó'];
const grades = ['9. osztály','10. osztály','11. osztály','12. osztály','Egyetemi szint'];
const curriculum = {
  "alapok": {"years": [["alapok-1", "alapok-2", "alapok-7", "alapok-b-1", "alapok-b-2", "alapok-b-3", "alapok-b-4", "alapok-fogalom-1", "alapok-3"], ["alapok-4", "alapok-b-5", "alapok-b-6", "alapok-b-7"], ["alapok-b-8", "alapok-b-9", "alapok-b-10", "alapok-muhely-20261125"], ["alapok-fogalom-2", "alapok-5", "alapok-6"], ["alapok-fogalom-3"]], "seminar": ["Felezéses keresés költsége", "Rendezett tömbben a középső elem összehasonlítása után a keresési tartomány egyik fele elhagyható. Az invariáns szerint ha a keresett elem létezik, akkor a megmaradt tartományban van.", "közép = bal + (jobb − bal) div 2", "1024 elemnél tíz felezés egy elemre szűkíti a tartományt. A futásidő így O(log n), de minden lépés a rendezésre támaszkodik."]},
  "html": {"years": [["html-1", "html-b-1", "html-b-2", "html-b-3", "html-2", "html-b-4", "html-fogalom-1", "html-b-5"], ["html-3", "html-b-6", "html-4", "html-b-12", "html-7", "html-b-7", "html-muhely-1", "html-muhely-2"], ["html-b-8", "html-b-9", "html-b-10", "html-fogalom-2", "html-5", "html-muhely-20261125", "html-b-14"], ["html-8", "html-9", "html-6", "html-b-11", "html-b-13", "html-b-15", "html-b-16", "html-b-17", "html-fogalom-3"], []], "seminar": ["Az akadálymentességi fa és a vezérlő neve", "A böngésző a dokumentumból szerepeket, neveket és állapotokat tartalmazó fát is képez. Egy ikon látványa önmagában nem ad nevet a hozzá tartozó gombnak.", "<button aria-labelledby=\"muvelet\"><span id=\"muvelet\">Mentés</span></button>", "A név a hivatkozott szövegből származik. Az akadálymentességi fában a gomb szerepét és nevét külön lehet vizsgálni a vizuális elrendezéstől."]},
  "css": {"years": [["css-1", "css-2", "css-fogalom-1", "css-b-2", "css-b-3", "css-b-6", "css-b-7", "css-b-8"], ["css-b-1", "css-b-4", "css-3", "css-4", "css-b-9", "css-5"], ["css-7", "css-8", "css-b-5", "css-b-10", "css-muhely-20261125", "css-fogalom-2", "css-6", "css-b-12", "css-b-13"], ["css-9", "css-b-11", "css-fogalom-3"], []], "seminar": ["Méretkorlátozás és elrendezési függőség", "A konténer szélessége függhet a tartalmától, a tartalom stílusa pedig a konténer szélességétől. Az inline irányú méretizoláció megszakítja ezt a körkörös függést.", ".panel { container-type: inline-size; }", "A szülő elrendezése adjon használható szélességet a panelnek. A leszármazottak már erre a szélességre reagálhatnak anélkül, hogy ugyanazt a méretet a tartalmukkal újraszámoltatnák."]},
  "javascript": {"years": [["javascript-1", "javascript-2", "js-b-1", "js-b-2", "js-b-3", "javascript-fogalom-1", "js-b-17"], ["javascript-3", "javascript-4", "js-b-4", "js-b-5", "js-b-6", "js-b-7", "js-b-8", "js-b-16"], ["js-b-9", "javascript-5", "js-b-10", "javascript-fogalom-2", "js-b-11", "js-b-12", "javascript-muhely-20261125", "js-b-18", "js-b-19"], ["javascript-7", "javascript-8", "javascript-10", "js-b-13", "js-b-14", "javascript-6", "js-b-15", "javascript-9", "js-b-21", "js-b-22", "js-b-23"], ["js-b-20", "javascript-fogalom-3"]], "seminar": ["Mikrofeladatok sorrendje", "A szinkron kód végigfut, majd a környezet kiüríti a mikrofeladatok sorát, mielőtt a következő feladatba kezdene.", "queueMicrotask(() => console.log(\"B\")); console.log(\"A\");", "A kimenet A, majd B. Egy folyton új mikrofeladatot ütemező feldolgozás késleltetheti a következő időzítőt és a kirajzolást."]},
  "typescript": {"years": [["typescript-1", "ts-b-1", "typescript-fogalom-1"], ["typescript-2", "ts-b-2", "ts-b-3", "ts-b-4", "typescript-3", "typescript-fogalom-2"], ["typescript-7", "ts-b-6", "ts-b-7", "ts-b-8", "ts-b-10", "ts-b-12"], ["typescript-4", "ts-b-5", "ts-b-9", "typescript-muhely-20261125", "typescript-5", "typescript-6", "typescript-fogalom-3"], ["ts-b-11"]], "seminar": ["Kimerítő esetvizsgálat never típussal", "Egy diszkriminált unió tagjai az állapotjelző alapján különíthetők el. Ha mindegyik lehetséges ágból visszatérünk, a fennmaradó érték típusa never.", "const kimaradt: never = allapot;", "Az értékadást a switch után elhelyezve az új uniótag fordítási hibát okoz, amíg annak feldolgozása is el nem készül."]},
  "jsx": {"years": [["jsx-1", "jsx-b-1", "jsx-b-2", "jsx-fogalom-1"], ["jsx-2", "jsx-b-4", "jsx-4", "jsx-fogalom-2", "jsx-b-5"], ["jsx-b-3", "jsx-3", "jsx-b-6", "jsx-b-7", "jsx-b-8", "jsx-b-9"], ["jsx-b-10", "jsx-muhely-20261125", "jsx-5", "jsx-6", "jsx-fogalom-3"], []], "seminar": ["Kulcs, elemtípus és komponensazonosság", "A megjelenítő a testvérek között a kulcsot és az elemtípust használja az azonosság követésére. A kulcs szándékos cseréje új példányt eredményez.", "<Szerkeszto key={dokumentum.id} adat={dokumentum} />", "Dokumentumváltáskor az előző példány helyi állapota megszűnik. Véletlenszerű kulcs viszont minden újrarajzoláskor elveszíthetné a folyamatban lévő bevitelt."]},
  "react": {"years": [["react-1", "react-b-1", "react-fogalom-1"], ["react-2", "react-b-2", "react-3", "react-b-6", "react-fogalom-2"], ["react-4", "react-b-5", "react-muhely-20261125", "react-8", "react-b-3", "react-b-4", "react-5"], ["react-b-7", "react-b-8", "react-b-10", "react-6", "react-7", "react-b-11", "react-b-12"], ["react-b-9", "react-fogalom-3"]], "seminar": ["Külső állapot konzisztens olvasása", "Külső tároló esetén az előfizetés és a pillanatkép olvasása két külön művelet. React a pillanatkép azonosságával követheti, hogy közben történt-e változás.", "const adat = useSyncExternalStore(feliratkozas, pillanatkep);", "Változatlan tárolónál a pillanatkép ugyanazt az értéket adja vissza. Minden híváskor létrehozott új objektum megsértené ezt a feltételt."]},
  "python": {"years": [["py-b-1", "py-b-2", "python-1", "py-b-3", "python-2", "py-b-4", "python-7"], ["python-3", "py-b-5", "python-fogalom-1", "py-b-6", "py-b-7", "py-b-8", "python-4", "py-b-9", "python-muhely-2", "python-muhely-20261125", "python-muhely-1", "py-b-16", "py-b-17"], ["python-9", "py-b-13", "py-b-19", "py-b-10", "py-b-11", "python-11", "python-5", "py-b-12", "python-fogalom-2", "py-b-14", "py-b-15", "python-10"], ["python-6", "python-12", "python-13", "python-14", "python-15", "python-16", "py-b-18", "py-b-20", "py-b-21", "py-b-22"], ["python-8", "python-fogalom-3"]], "seminar": ["Iterátorok memóriaigénye", "Egy generátor állapota két elem előállítása között megmarad. Egyetlen bejárásos összegzésnél a részösszeg mellett egyszerre egy rekordot kell tárolni.", "osszeg = sum(int(sor) for sor in forras)", "Rögzített méretű rekordokat feltételezve a beolvasott rekordok többlettára O(1). A listába gyűjtés ezzel szemben n rekordot tartana meg, és újra bejárható eredményt adna."]},
  "php": {"years": [["php-7", "php-b-1", "php-1", "php-8", "php-b-2", "php-b-3", "php-b-6"], ["php-9", "php-b-4", "php-b-5", "php-2", "php-b-7", "php-fogalom-1", "php-muhely-20261125", "php-fogalom-2"], ["php-3", "php-12", "php-10", "php-b-8", "php-muhely-1", "php-b-12", "php-muhely-2", "php-11", "php-b-17"], ["php-4", "php-14", "php-b-15", "php-13", "php-b-10", "php-b-9", "php-5", "php-6", "php-15", "php-b-11", "php-b-13", "php-b-14", "php-b-16", "php-b-18"], ["php-fogalom-3"]], "seminar": ["Generátor mint egyszer bejárható adatforrás", "A yield felfüggeszti a függvény végrehajtását. A hívó a következő elem kérésekor folytatja az olvasást, így nagy állomány sem igényel előre felépített tömböt.", "while (($sor = fgets($fajl)) !== false) { yield $sor; }", "Ez egy generátorfüggvény törzsének részlete. A fájlnak a bejárás teljes ideje alatt nyitva kell maradnia, ezért az erőforrás élettartama a fogyasztóhoz is kötődik."]},
  "csharp": {"years": [["csharp-1", "csharp-b-1", "csharp-2", "csharp-b-10"], ["csharp-3", "csharp-b-3", "csharp-fogalom-1", "csharp-b-2", "csharp-b-9"], ["csharp-4", "csharp-b-5", "csharp-8", "csharp-b-6", "csharp-muhely-20261125", "csharp-7", "csharp-b-4", "csharp-fogalom-2"], ["csharp-b-8", "csharp-5", "csharp-b-7", "csharp-6", "csharp-b-11"], ["csharp-fogalom-3"]], "seminar": ["Párhuzamos feladatok találkozási pontja", "A már elindított feladatokból a WhenAll közös befejezési pontot képez. A teljes időt az átfedő munkák és a rendelkezésre álló erőforrások határozzák meg.", "await Task.WhenAll(olvasasA, olvasasB);", "A közös feladat csak mindkét művelet befejezése után zárul le. A két lekérés csak akkor szervezhető így, ha egyik eredménye sem előfeltétele a másiknak."]},
  "console": {"years": [["console-1", "console-b-1", "console-b-3", "console-fogalom-1"], ["console-b-2", "console-2", "konzol-muhely-1", "console-muhely-20261125"], ["console-b-4", "console-4", "console-b-6", "console-fogalom-2", "console-fogalom-3"], ["console-3", "console-b-5", "konzol-muhely-2", "console-5", "console-6"], []], "seminar": ["Folyamatos feldolgozás korlátos memóriával", "A parancssori szűrő soronként dolgozhat akkor is, ha a bemenet mérete ismeretlen. A memóriaigényt a leghosszabb sor és a megtartott állapot szabja meg.", "while (Console.ReadLine() is string sor) { darab += sor.Length > 0 ? 1 : 0; }", "A nem üres sorok számlálásához nincs szükség a már feldolgozott sorokra. Kimenet csak a bemenet végén adható, ha a fogyasztó végösszeget vár."]},
  "wpf": {"years": [["wpf-1", "wpf-b-1", "wpf-2"], ["wpf-b-2", "wpf-fogalom-1", "wpf-muhely-20261125", "wpf-3"], ["wpf-b-3", "wpf-7", "wpf-b-4", "wpf-b-5", "wpf-b-6", "wpf-fogalom-2"], ["wpf-4", "wpf-5", "wpf-6", "wpf-8"], ["wpf-fogalom-3"]], "seminar": ["Felületi szál és kötegelt frissítés", "A WPF-vezérlők a létrehozó szálukhoz tartoznak. A háttérszálon előállított adatot a Dispatcher sorába helyezett művelet veheti át.", "await Dispatcher.InvokeAsync(() => Lista.ItemsSource = pillanatkep);", "Egy kész pillanatkép átadása kevesebb sorba állított felületi műveletet igényelhet, mint elemenként frissíteni. A pillanatképet az átadás után már ne módosítsa a háttérszál."]},
  "security": {"years": [["security-1", "sec-b-10", "sec-b-1", "security-fogalom-1"], ["security-2", "sec-b-2", "sec-b-3", "vedelem-muhely-1", "vedelem-muhely-2", "sec-b-9"], ["sec-b-4", "security-3", "sec-b-5", "security-fogalom-2", "security-muhely-20261125"], ["security-4", "sec-b-6", "sec-b-7", "sec-b-8", "security-5", "security-6", "security-fogalom-3"], []], "seminar": ["Jogosultsági szabály mint invariáns", "Több ügyfelet kiszolgáló alkalmazásban az engedélyezéshez a szerepkör önmagában kevés. Az ügyfélhez tartozásnak minden rekordelérésnél teljesülnie kell.", "enged = azonos_ugyfel es muvelet_megengedett", "A két feltétel négy kombinációja döntési táblát alkot. A szabály kizárólag akkor enged, ha mindkettő igaz, ezért egy új hozzáférési útvonalat is ehhez a táblához lehet ellenőrizni."]},
  "terminal": {"years": [["terminal-1", "terminal-2", "terminal-3", "terminal-4", "terminal-b-1", "terminal-fogalom-1"], ["terminal-b-2", "terminal-fogalom-2", "terminal-b-4", "terminal-5", "terminal-8"], ["terminal-b-3", "terminal-6", "terminal-b-6", "terminal-7", "terminal-b-5", "terminal-muhely-20261125"], ["terminal-b-7", "terminal-b-8", "terminal-fogalom-3"], []], "seminar": ["Fájlleírók és az átirányítás sorrendje", "A parancsértelmező balról jobbra állítja be az átirányításokat. Egy leíró megkettőzése a másik leíró pillanatnyi célját veszi át.", "program > eredmeny.log 2>&1", "A szabványos kimenet először fájlhoz kötődik, majd a hibakimenet is ezt a célt kapja. Fordított sorrendben a hibakimenet a korábbi célhoz kötődne."]},
  "nodejs": {"years": [["nodejs-1", "nodejs-api-2"], ["nodejs-2", "nodejs-fogalom-1", "nodejs-3", "nodejs-fogalom-2", "nodejs-muhely-20261125"], ["nodejs-4", "nodejs-5", "nodejs-6", "nodejs-7", "nodejs-8"], ["nodejs-api-3", "nodejs-api-4", "nodejs-api-1", "nodejs-9", "nodejs-api-5", "nodejs-10"], ["nodejs-fogalom-3"]], "seminar": ["Visszanyomás adatfolyamoknál", "Ha egy író lassabb a termelőnél, a korlátlan pufferelés növeli a memóriaigényt. A write visszatérési értéke jelzi, mikor szükséges szüneteltetni a további írást.", "if (!cel.write(adat)) await once(cel, \"drain\");", "A részlet a node:events once függvényével várakozik. A hamis eredmény már átvett adatot jelez, ezért ugyanazt a darabot a drain után nem szabad újraküldeni."]},
  "xampp": {"years": [["xampp-1"], ["xampp-fogalom-1", "xampp-2"], ["xampp-3", "xampp-4"], ["xampp-muhely-20261125", "xampp-fogalom-2"], ["xampp-fogalom-3"]], "seminar": ["Tranzakcióhatárok és láthatóság", "InnoDB esetén egy tranzakció több módosítását egyetlen egységként lehet véglegesíteni. Ez külön kérdés attól, hogy egy másik kapcsolat mikor látja az új állapotot.", "START TRANSACTION; UPDATE keszlet SET darab = darab - 1 WHERE id = 7 AND darab > 0;", "Az érintett sorok száma jelzi, sikerült-e a foglalás. A kapcsolódó rendelés rögzítése ugyanabban a tranzakcióban történhet, majd COMMIT vagy hiba esetén ROLLBACK következik."]},
  "python-web": {"years": [["python-web-1", "pyweb-b-2"], ["python-web-fogalom-1", "pyweb-b-3", "python-web-2", "pyweb-b-4"], ["python-web-3", "pyweb-b-1", "python-web-4", "pyweb-b-7", "pyweb-b-6", "pyweb-b-8", "python-web-fogalom-2"], ["pyweb-b-5", "python-web-5", "pyweb-b-9", "pyweb-b-10", "python-web-6", "python-web-muhely-20261125"], ["python-web-fogalom-3"]], "seminar": ["WSGI mint alkalmazási szerződés", "A WSGI-kiszolgáló környezeti adatokat és válaszindító függvényt ad az alkalmazásnak. Az alkalmazás bájtsorozatokat szolgáltató iterálható objektumot ad vissza.", "start_response(\"200 OK\", [(\"Content-Type\", \"text/plain\")])", "A státusz és a fejlécek a válasz törzsétől elkülönülnek. A kiszolgáló a törzset darabokban is továbbíthatja, így a teljes választ nem kell egyszerre előállítani."]},
  "php-api": {"years": [["php-api-1", "phpapi-b-2"], ["phpapi-b-1", "php-api-fogalom-1", "phpapi-b-3", "php-api-2"], ["phpapi-b-4", "php-api-3", "phpapi-b-6", "php-api-muhely-20261125", "php-api-fogalom-2"], ["phpapi-b-7", "phpapi-b-8", "php-api-fogalom-3", "phpapi-b-5", "php-api-4", "php-api-5", "phpapi-b-9", "php-api-6"], []], "seminar": ["Lapozás stabil kurzorral", "Változó adathalmaznál az eltolásos lapozás ismétlést vagy kihagyást okozhat. Egy egyedi és változatlan rendezési kulcs az előző oldal határát rögzíti.", "SELECT id, nev FROM ugyfel WHERE id > :utolso ORDER BY id LIMIT 20", "A következő kérés az utolsó visszakapott azonosítót adja át. Ez hatékonyan indexelhető, de az egymást követő kérések ettől még nem alkotnak közös adatbázis-pillanatképet."]},
  "security-lab": {"years": [["security-lab-1", "seclab-b-9", "security-lab-2", "security-lab-fogalom-1"], ["seclab-b-2", "seclab-b-3", "security-lab-3", "seclab-b-1", "security-lab-6"], ["seclab-b-4", "security-lab-4", "security-lab-5", "seclab-b-5", "security-lab-muhely-20261125", "security-lab-fogalom-2", "seclab-b-6"], ["seclab-b-7", "seclab-b-8", "security-lab-7", "security-lab-8", "security-lab-9", "security-lab-10", "security-lab-fogalom-3"], []], "seminar": ["Téves riasztások és az alapgyakoriság", "Egy riasztás értékelésénél a vizsgált események gyakorisága is számít. A találatok pontosságának nevezőjében minden kiváltott riasztás szerepel.", "pontosság = valódi pozitív / (valódi pozitív + téves pozitív)", "Ha 10 valódi és 90 téves riasztás érkezik, a pontosság 10%. A kihagyott események száma ezzel a mutatóval önmagában nem határozható meg."]},
  "c": {"years": [["c-1", "c-2"], ["c-3", "c-4", "c-5"], ["c-fogalom-1", "c-6", "c-muhely-20261125"], ["c-fogalom-2"], ["c-fogalom-3"]], "seminar": ["Amortizált költség dinamikus tömbnél", "Ha a megtelt tároló kapacitása megduplázódik, a korábbi elemek másolásának költsége mértani sort alkot. Egyetlen bővítés drága lehet, miközben sok beszúrás együttes költsége lineáris.", "1 + 2 + 4 + … + 2^k = 2^(k+1) − 1", "A 8-ról 16-ra növelés nyolc elem másolását igényelheti. A következő nyolc hely kitöltésekor ez a költség eloszlik, így a végére beszúrás amortizált költsége O(1)."]},
  "java": {"years": [["java-1", "java-2"], ["java-3", "java-fogalom-1", "java-4"], ["java-5", "java-6", "java-7"], ["java-fogalom-2", "java-fogalom-3"], []], "seminar": ["Láthatóság és atomosság a memóriamodellben", "A volatile mező írása és későbbi olvasása láthatósági kapcsolatot ad a szálak között. A több lépésből álló számlálónövelés ettől még elveszíthet egy frissítést.", "int ujErtek = szamlalo.incrementAndGet();", "Az AtomicInteger művelete egyetlen atomi frissítésként növeli az értéket. Két párhuzamos növelés után a számláló kettővel nagyobb, ha egyéb írás nem történik."]}
};
for (const course of COURSES) {
  const {years, seminar} = curriculum[course.slug];
  const lessons = new Map(course.lessons.map(l => [l.id,l]));
  course.lessons = years.flatMap((ids,index) => ids.map(id => ({
    ...lessons.get(id), level: grades[index]
  })));
  const [title,overview,code,usage] = seminar;
  course.lessons.push({id:course.slug+'-egyetem-1',title,level:grades[4],minutes:12,
    overview,code,concepts:[],exercise:[],snippets:[{label:'Példarészlet',code,usage}]});
  KA.tanleckek[course.slug].forEach(([key,title,overview,code,usage], i) => {
    const level = grades[Math.floor(i / 2)];
    course.lessons.push({id:course.slug+'-tema-'+key,title,level,minutes:5,
      overview,code,concepts:[],exercise:[],snippets:[{label:'Példarészlet',code,usage}]});
  });
  course.lessons.sort((a,b)=>grades.indexOf(a.level)-grades.indexOf(b.level));
}
const TRACKS=KA.tracks||[];
const trackOf=c=>(KA.courseTrack&&KA.courseTrack[c.slug])||'web';
const trackInfo=id=>TRACKS.find(t=>t.id===id)||{id,title:id,icon:'•',desc:'',tagline:''};
const courseTitle=c=>c.slug==='security'?'Kiberbiztonság alapok':c.slug==='security-lab'?'Biztonsági labor':c.slug==='php-api'?'PHP REST API':c.slug==='python-web'?'Python web (Flask)':c.title;
const $=s=>document.querySelector(s);
const key='kodakademia-standalone-v2';
let state={done:[],bookmarks:[],quiz:{},last:null};
try{state={...state,...JSON.parse(localStorage.getItem('kodakademia-standalone-v1')||'{}'),...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
// A korábbi JavaScript-kurzus Node-leckéinek haladását és könyvjelzőit megőrizzük.
const movedLesson=k=>KA.lessonAliases?.[k] || (typeof k==='string'?k.replace(/^javascript\/(nodejs-\d+)$/,'nodejs/$1'):k);
state.done=[...new Set((state.done||[]).map(movedLesson))];
state.bookmarks=[...new Set((state.bookmarks||[]).map(movedLesson))];
state.last=movedLesson(state.last);
state.quiz=Object.fromEntries(Object.entries(state.quiz||{}).map(([k,v])=>[movedLesson(k),v]));
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{};updateSidebar()};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const courseOf=s=>COURSES.find(c=>c.slug===s);
const lkey=(c,l)=>`${c.slug}/${l.id}`;
const total=()=>COURSES.reduce((n,c)=>n+c.lessons.length,0);
const pct=c=>c.lessons.length?Math.round(100*c.lessons.filter(l=>state.done.includes(lkey(c,l))).length/c.lessons.length):0;
const nav=n=>{document.querySelectorAll('[data-nav]').forEach(el=>el.classList.toggle('active',el.dataset.nav===n))};
const meter=v=>`<div class="meter"><span style="width:${Math.max(0,Math.min(100,v))}%"></span></div>`;
const breadcrumb=s=>$('#breadcrumb').textContent=s;
const app=$('#app');
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2100)}
function updateSidebar(){let n=COURSES.reduce((sum,c)=>sum+c.lessons.filter(l=>state.done.includes(lkey(c,l))).length,0);let p=Math.round(n/total()*100)||0;$('#globalPercent').textContent=p+'%';$('#globalBar').style.width=p+'%'}
function courseCard(c){const t=trackInfo(trackOf(c));return `<a class="course-card" href="#/course/${c.slug}"><span class="course-icon">${c.icon}</span><h3>${esc(courseTitle(c))}</h3><p>${esc(c.description)}</p><span class="meta">${t.icon} ${esc(t.title)} • ${c.lessons.length} lecke • ${pct(c)}% kész</span>${meter(pct(c))}</a>`}
function home(){nav('home');breadcrumb('Áttekintés');let done=COURSES.reduce((n,c)=>n+c.lessons.filter(l=>state.done.includes(lkey(c,l))).length,0);let track=COURSES.filter(c=>c.lessons.some(l=>state.done.includes(lkey(c,l)))).length;let resume=state.last?`<a href="#/lesson/${state.last}" class="btn btn-outline">↗ Folytatás, ahol abbahagytad</a>`:'';
app.innerHTML=`<section class="hero"><p class="eyebrow">✦ A tudás itt kezdődik</p><h1>Tanulj <span class="gradient">programozni</span> magyarul. A nulláról a saját projektjeidig.</h1><p>${total()} részletes, lépésről lépésre magyarázott lecke öt tanulási ágban. Kódpéldák, szintenkénti projektfeladatok, mentett haladás és egy belső tanulótárs, amely a tananyagból válaszol. Előfizetés és regisztráció nélkül.</p><div class="actions"><a class="btn btn-primary" href="#/course/alapok">🚀 Kezdd a nulláról</a><a class="btn btn-ghost" href="#/courses">Összes tananyag →</a><a class="btn btn-outline" href="#/ai">🤖 Kérdezz az AI-tól</a>${resume}</div></section>
<div class="stats"><div class="stat"><strong>${COURSES.length}</strong><span>Kurzus ${TRACKS.length} ágban</span></div><div class="stat"><strong>${total()}</strong><span>Részletes lecke</span></div><div class="stat"><strong>${done}</strong><span>Elvégzett lecke · ${track} kurzus érintve</span></div></div>
<div class="section-head"><div><h2>Így indulj el</h2><p>Teljesen kezdőként ezt a sorrendet ajánljuk.</p></div><a href="#/path">Teljes útvonal →</a></div>
<div class="grid-courses">${['alapok','html','css','javascript','python','csharp'].map(s=>courseOf(s)).filter(Boolean).map(courseCard).join('')}</div>
<div class="section-head"><div><h2>Válassz irányt</h2><p>Öt ág, saját kurzusoldallal: webfejlesztés, Python, PHP, etikus hackelés és asztali alkalmazások.</p></div><a href="#/courses">Felfedezés →</a></div>
<div class="branch-grid">${TRACKS.map(t=>{let list=COURSES.filter(c=>trackOf(c)===t.id);return `<a class="branch-card" href="#/track/${t.id}"><span class="branch-ico">${t.icon}</span><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><span class="meta">${list.length} kurzus • ${list.reduce((n,c)=>n+c.lessons.length,0)} lecke</span></a>`}).join('')}</div>
<div class="info-box"><h3>💡 Hogyan működik a tanulás?</h3>A leckékben fogalmakat és kódrészleteket találsz. A kurzusoldalon minden szinthez külön gyakorlás tartozik, ahol saját programot írhatsz. A <strong>„Lecke teljesítve”</strong> gombbal mentheted az eredményt. A HTML/CSS/JavaScript kódokat a Kódjátszótérben kipróbálhatod. Elakadsz? Nyisd meg az <a href="#/ai" style="color:var(--cyan)">AI tanulótársat</a>, és kérdezz a tananyagból.</div>`;}

let filter='Mind',search='',trackFilter='';
const CATS=['Mind','Alapok','Webfejlesztés','Backend','Programozás','Asztali alkalmazások','Kiberbiztonság'];
function catalog(){nav('courses');breadcrumb('Tananyagok');
let chips=[{id:'all',title:'Minden ág',icon:'✳️'}].concat(TRACKS);
app.innerHTML=`<p class="eyebrow">TANANYAGTÁR</p><h1 class="page-title">Minden kurzus egy helyen</h1><p class="muted">${COURSES.length} kurzus, ${total()} lecke ${TRACKS.length} ágban, kezdőtől haladó szintig.</p><div class="branch-row">${chips.map(b=>`<button class="branch-chip ${((b.id==='all'&&!trackFilter)||b.id===trackFilter)?'active':''}" data-branch="${b.id}"><span>${b.icon}</span>${esc(b.title)} <em>${b.id==='all'?COURSES.length:COURSES.filter(c=>trackOf(c)===b.id).length}</em></button>`).join('')}</div><div class="toolbar"><input class="search" id="courseSearch" value="${esc(search)}" placeholder="🔎 Keress kurzust, leckét vagy témát…" aria-label="Kurzus keresése" /><div id="filters">${CATS.map(x=>`<button class="filter ${x===filter?'active':''}" data-filter="${x}">${x}</button>`).join('')}</div></div><div id="branchInfo"></div><div id="catalogResults" class="grid-courses"></div>`;
$('#courseSearch').addEventListener('input',e=>{search=e.target.value;renderFiltered()});
$('#filters').addEventListener('click',e=>{let b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;$('#filters').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));renderFiltered()}});
$('.branch-row').addEventListener('click',e=>{let b=e.target.closest('[data-branch]');if(!b)return;trackFilter=b.dataset.branch==='all'?'':b.dataset.branch;document.querySelectorAll('[data-branch]').forEach(x=>x.classList.toggle('active',x===b));renderFiltered()});
renderFiltered();}
function renderFiltered(){let q=norm(search);let arr=COURSES.filter(c=>(filter==='Mind'||c.category===filter)&&(!trackFilter||trackOf(c)===trackFilter)&&(!q||norm(c.title+' '+c.description+' '+c.lessons.map(l=>l.title+' '+l.overview).join(' ')).includes(q)));let bi=trackFilter?trackInfo(trackFilter):null;
$('#branchInfo').innerHTML=bi?`<div class="branch-intro"><span>${bi.icon}</span><div><strong>${esc(bi.title)}</strong><p>${esc(bi.desc)}</p></div><a class="btn btn-ghost small" href="#/track/${bi.id}">Ág oldala →</a></div>`:'';
$('#catalogResults').innerHTML=arr.length?arr.map(courseCard).join(''):'<p class="muted">Nincs találat. Próbálj másik keresést, vagy nyisd meg az AI tanulótársat.</p>'}

/* ---------- Ág (track) oldal ---------- */
function trackPage(id){const t=trackInfo(id);nav('track-'+id);breadcrumb(t.title);if(!TRACKS.some(x=>x.id===id))return notFound();
const list=COURSES.filter(c=>trackOf(c)===id).sort((a,b)=>t.courses.indexOf(a.slug)-t.courses.indexOf(b.slug));
const lessons=list.reduce((n,c)=>n+c.lessons.length,0);
const doneCount=list.reduce((n,c)=>n+c.lessons.filter(l=>state.done.includes(lkey(c,l))).length,0);
app.innerHTML=`<div class="breadcrumbs"><a href="#/courses">Tananyagok</a> / ${esc(t.title)}</div>
<section class="detail-head"><span class="course-icon">${t.icon}</span><div><span class="pill">Kurzuság • ${list.length} kurzus • ${lessons} lecke</span><h1>${esc(t.title)}</h1><p class="muted" style="margin:0">${esc(t.tagline||t.desc)}</p><p class="muted" style="margin:9px 0">${doneCount} / ${lessons} lecke elvégezve</p>${meter(lessons?Math.round(100*doneCount/lessons):0)}</div></section>
<div class="setup-box"><h3>🧭 Hogyan tanulj ebben az ágban?</h3><p>${esc(t.desc)}</p><p class="muted">Haladj a kurzusok sorrendjében, és minden leckénél oldd meg a gyakorlatot. Az ág kurzusaiból bármikor kérdezhetsz az <a href="#/ai" style="color:var(--cyan)">AI tanulótársnál</a>.</p></div>
<div class="section-head"><div><h2>Kurzusok ebben az ágban</h2><p>Kattints a kurzusra a teljes leckesorhoz.</p></div></div>
${id==='web'?`<div class="section-head"><h2>Frontend</h2></div><div class="grid-courses">${list.filter(c=>!['nodejs','xampp'].includes(c.slug)).map(courseCard).join('')}</div><div class="section-head"><div><h2>Backend</h2><p>A Node.js server.js fájlt futtat, a PHP-t XAMPP alatt az Apache szolgálja ki. Mindkettőnek saját API-leckéi vannak.</p></div></div><div class="grid-courses">${list.filter(c=>['nodejs','xampp'].includes(c.slug)).map(courseCard).join('')}</div>`:`<div class="grid-courses">${list.map(courseCard).join('')}</div>`}
<div class="section-head"><div><h2>Leckék sorrendben</h2><p>Ez a javasolt haladási sorrend az ágon belül.</p></div></div>
<div class="modules">${list.map(c=>`<section class="module"><div class="module-header"><h3>${c.icon} ${esc(courseTitle(c))}</h3><span class="pill">${c.lessons.length} lecke • ${pct(c)}%</span></div>${c.lessons.slice(0,8).map(l=>`<a class="lesson-link" href="#/lesson/${c.slug}/${l.id}"><span class="tick ${state.done.includes(lkey(c,l))?'done':''}">${state.done.includes(lkey(c,l))?'✓':'○'}</span><span>${esc(l.title)}</span><small>◷ ${l.minutes} perc</small></a>`).join('')}${c.lessons.length>8?`<a class="lesson-link" href="#/course/${c.slug}"><span class="tick">…</span><span>Még ${c.lessons.length-8} lecke a kurzusban</span><small>Megnyitás →</small></a>`:''}</section>`).join('')}</div>`;}

function detail(slug){const c=courseOf(slug);if(!c)return notFound();nav(slug);breadcrumb(courseTitle(c));
const prereqs=c.prereqs.length?c.prereqs.map(s=>`<a href="#/course/${s}" style="color:var(--cyan)">${esc(courseOf(s)?courseTitle(courseOf(s)):s)}</a>`).join(' → '):'Nincs előfeltétel';
app.innerHTML=`<div class="breadcrumbs"><a href="#/courses">Tananyagok</a> / <a href="#/track/${trackOf(c)}">${esc(trackInfo(trackOf(c)).title)}</a> / ${esc(courseTitle(c))}</div><section class="detail-head"><span class="course-icon">${c.icon}</span><div><span class="pill">${esc(c.category)}</span><h1>${esc(courseTitle(c))}</h1><p class="muted" style="margin:0">${esc(c.description)}</p><p class="muted" style="margin:9px 0">${c.lessons.length} lecke • ${pct(c)}% elkészült • Előfeltétel: ${prereqs}</p>${meter(pct(c))}</div></section>
<div class="setup-box"><h3>🧰 Hogyan kezdj hozzá?</h3><p>${esc(c.setup)}</p>${c.runtime==='local'?'<p class="muted">A programot a saját gépeden futtathatod. A böngészős felület itt csak a példákat és a magyarázatokat mutatja.</p>':''}${(c.slug==='security'||c.slug==='security-lab')?'<p class="warning">Csak saját vagy kifejezetten engedélyezett laborrendszeren végezz biztonsági teszteket.</p>':''}</div>
<div class="section-head"><div><h2>Tananyag évfolyamonként</h2><p>A javasolt sorrend a 9. osztálytól az egyetemi témákig vezet.</p></div><a href="#/lesson/${slug}/${c.lessons[0].id}">Első lecke →</a></div><div class="modules">${grades.map(level=>{let ls=c.lessons.filter(l=>l.level===level);if(!ls.length)return '';return `<section class="module"><div class="module-header"><h3>${level}</h3><span class="pill">${ls.length} lecke</span></div>${ls.map(l=>`<a class="lesson-link" href="#/lesson/${slug}/${l.id}"><span class="tick ${state.done.includes(lkey(c,l))?'done':''}">${state.done.includes(lkey(c,l))?'✓':'○'}</span><span>${esc(l.title)}</span><small>◷ ${l.minutes} perc</small></a>`).join('')}</section>`}).join('')}</div><div class="section-head"><h2>Önálló programozási gyakorlatok</h2></div><section class="module">${levelOrder.map(level=>`<a class="lesson-link" href="#/practice/${slug}/${level}">${level} gyakorlás →</a>`).join('')}</section>`}

const levels = levelOrder;
function practice(slug, level, id) {
  const c = courseOf(slug);
  if (!c || !levels.includes(level)) return notFound();
  const projects = KA.practice[slug].filter(p => p.level === level);
  const root = '#/practice/' + slug + '/' + level;
  const p = id && projects.find(item => item.id === id);
  if (id && !p) return notFound();
  nav(slug);
  breadcrumb(courseTitle(c) + ' / ' + level + ' gyakorlás');
  const back = '<a href="#/course/' + slug + '">' + esc(courseTitle(c)) + '</a>';
  const requirements = {
    'Kezdő': 'Valósítsd meg a leírt működést a mintaadatokkal. Hasonlítsd össze a saját eredményedet az elvárással.',
    'Középhaladó': 'A bemenet legyen cserélhető. Próbáld ki a megadott esetet, majd egy másik értéket vagy tartalmat is.',
    'Haladó': 'Különítsd el a feldolgozást a megjelenítéstől. Készíts megismételhető ellenőrzést egy szokásos és egy szélső esetre.'
  };
  if (!p) {
    app.innerHTML = `<div class="breadcrumbs">${back} / Gyakorlás</div><h1 class="page-title">${level} gyakorlás</h1><p>${requirements[level]}</p><section class="module">${projects.map(item => `<a class="lesson-link" href="${root}/${item.id}"><span>${esc(item.title)}</span></a>`).join('')}</section>`;
    return;
  }
  const key = slug + '/' + id;
  state.last = key;
  save();
  app.innerHTML = `<div class="breadcrumbs">${back} / <a href="${root}">${level} gyakorlás</a></div><article class="lesson-content"><h1>${esc(p.title)}</h1><p class="lead">${esc(p.goal)}</p><h2>A saját megoldásod</h2><p>${requirements[level]}</p><h2>Ellenőrzési feltételek</h2><ul>${p.checks.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="actions"><a class="btn btn-outline" href="#/playground">Kódjátszótér</a><button class="btn btn-primary" id="practiceDone">${state.done.includes(key) ? '✓ Gyakorlat teljesítve · Visszavonás' : 'Gyakorlat teljesítve'}</button><button class="btn btn-ghost" id="practiceBookmark">${state.bookmarks.includes(key) ? '★ Könyvjelzőzve' : '☆ Könyvjelző'}</button></div></article>`;
  $('#practiceDone').addEventListener('click', () => {
    state.done = state.done.includes(key) ? state.done.filter(k => k !== key) : [...state.done, key];
    practice(slug, level, id);
  });
  $('#practiceBookmark').addEventListener('click', () => {
    state.bookmarks = state.bookmarks.includes(key) ? state.bookmarks.filter(k => k !== key) : [...state.bookmarks, key];
    practice(slug, level, id);
  });
}
function lessonSnippets(l) {
  return l.snippets?.length ? l.snippets : [{label:'Példakód',code:l.code}];
}
function snippetMode(course, snippet) {
  const code = snippet.code.trim(), label = snippet.label || '';
  if (['security','security-lab'].includes(course)) return 'notes';
  if (/^\.env\b|szerkezet|projektmappa/i.test(label) || /^(?:[A-Z_]+=|GET |POST |HTTP\/|htdocs\/)/.test(code)) return 'notes';
  if (/^(?:npm |node |pip |python -m |git |curl |mysql |cd |dotnet )/m.test(code.split('\n')[0])) return 'bash';
  if (/^(?:SELECT|WITH|INSERT|CREATE TABLE|UPDATE|DELETE FROM|PRAGMA)\s/i.test(code)) {
    return /AUTO_INCREMENT|DATABASE\(\)|:utolso|\bENGINE=/i.test(code) ? 'mysql' : 'sql';
  }
  if (/^<\?php|^\$\w+\s*=/.test(code) || /\.php\b/i.test(label)) return 'php';
  if (/^<!doctype html|^<(?:html|form|label|input|section|div|table|p|button)\b/i.test(code) && !['jsx','react'].includes(course)) return 'html';
  if (/\.js\b|Node\.js/i.test(label) || /^(?:const |let |require\().*(?:require\(|process\.env)/m.test(code)) return course==='javascript' && !/require\(|process\.env/.test(code) ? 'javascript' : 'node';
  if (/\.py\b|^Python/i.test(label)) return 'python';
  if (course==='wpf') return /^</.test(code) ? 'xaml' : 'csharp';
  if (course==='xampp') return /^(?:DESCRIBE|EXPLAIN|START TRANSACTION|FOREIGN KEY|UNIQUE|id INT)/i.test(code) ? 'mysql' : 'notes';
  return ({alapok:'notes',html:'html',css:'css',javascript:'javascript',typescript:'typescript',jsx:'react',react:'react',python:'python','python-web':'python',php:'php','php-api':'php',csharp:'csharp',console:'csharp',terminal:'bash',nodejs:'node',c:'c',java:'java'})[course] || 'notes';
}
const linuxCommands = [
  ['pwd','Tájékozódás','Az aktuális könyvtár teljes útvonala.','pwd'],
  ['ls','Tájékozódás','Fájlok felsorolása részletes adatokkal.','ls -lh'],
  ['cd','Tájékozódás','Belépés egy mappába.','mkdir -p jegyzetek\ncd jegyzetek\npwd'],
  ['mkdir','Fájlok','Egymásba ágyazott könyvtárak létrehozása.','mkdir -p kurzus/kepek\nls kurzus'],
  ['touch','Fájlok','Üres fájl létrehozása.','touch naplo.txt\nls -l naplo.txt'],
  ['cp','Fájlok','Fájl másolása új néven.','cp nevek.txt masolat.txt\ncat masolat.txt'],
  ['cat','Olvasás','A fájl teljes tartalmának kiírása.','cat nevek.txt'],
  ['head','Olvasás','Az első két sor kiolvasása.','head -n 2 nevek.txt'],
  ['tail','Olvasás','Az utolsó sor kiolvasása.','tail -n 1 nevek.txt'],
  ['wc','Feldolgozás','A sorok számának megállapítása.','wc -l < nevek.txt'],
  ['grep','Feldolgozás','Az Anna szöveget tartalmazó sorok kiválasztása.','grep -F Anna nevek.txt'],
  ['sort','Feldolgozás','A sorok rendezése.','sort nevek.txt'],
  ['uniq','Feldolgozás','Azonos sorok előfordulásainak megszámolása.','sort nevek.txt | uniq -c'],
  ['find','Feldolgozás','Szövegfájlok keresése az aktuális mappa alatt.','find . -type f -name "*.txt"'],
  ["basename", "Tájékozódás", "Az útvonal utolsó elemét adja vissza. A példában a fájlnév nevek.txt.", "basename \"$PWD/nevek.txt\""],
  ["dirname", "Tájékozódás", "Leválasztja a fájlnevet az útvonalról. Az eredmény a gyakorlómappa elérési útja.", "dirname \"$PWD/nevek.txt\""],
  ["realpath", "Tájékozódás", "Feloldja a relatív útvonalat. A kiírt teljes útvonal az aktuális gyakorlómappára mutat.", "realpath ./nevek.txt"],
  ["mv", "Fájlok", "Új nevet ad a mintafájlnak. A tartalmat már az új néven olvassuk vissza.", "mv nevek.txt nevsor.txt\ncat nevsor.txt"],
  ["rmdir", "Fájlok", "Üres könyvtárat töröl. A példa létrehoz egy mappát, eltávolítja, majd ellenőrzi az eredményt.", "mkdir ures\nrmdir ures\ntest ! -d ures && echo \"Az üres mappa megszűnt.\""],
  ["ln", "Fájlok", "Szimbolikus hivatkozást hoz létre. A hivatkozáson keresztül ugyanaz a névsor olvasható.", "ln -s nevek.txt lista.txt\ncat lista.txt"],
  ["readlink", "Fájlok", "Kiírja, melyik útvonalra mutat a szimbolikus hivatkozás.", "ln -s nevek.txt lista.txt\nreadlink lista.txt"],
  ["stat", "Fájlok", "Fájlnevet és méretet kérdez le. A három név a sortörésekkel együtt 15 bájt.", "stat -c \"%n: %s bájt\" nevek.txt"],
  ["mktemp", "Fájlok", "Egyedi nevű ideiglenes fájlt készít. A kapott nevet változó őrzi meg a következő lépésekhez.", "jegyzet=$(mktemp ./jegyzet.XXXXXX)\nprintf \"%s\\n\" \"Első bejegyzés\" > \"$jegyzet\"\ncat \"$jegyzet\""],
  ["nl", "Olvasás", "Sorszámmal együtt írja ki a neveket. A -ba az üres sorokat is számozza.", "nl -ba nevek.txt"],
  ["tac", "Olvasás", "Alulról felfelé olvassa a sorokat. A hozzáfűzött utolsó név kerül legfelülre.", "printf \"%s\\n\" Dori >> nevek.txt\ntac nevek.txt"],
  ["od", "Olvasás", "A fájl bájtjait hexadecimálisan mutatja. A 0a érték a sor végét jelzi.", "od -An -tx1 nevek.txt"],
  ["cut", "Feldolgozás", "A kettősponttal tagolt sorok második mezőjét választja ki. A kimenet 8 és 5.", "printf \"%s\\n\" \"Anna:8\" \"Bori:5\" | cut -d: -f2"],
  ["tr", "Feldolgozás", "Karaktereket cserél az adatfolyamban. A minta minden neve nagybetűs lesz.", "LC_ALL=C tr \"[:lower:]\" \"[:upper:]\" < nevek.txt"],
  ["sed", "Feldolgozás", "A kimenetben minden Anna sort Anita sorra cserél. Az eredeti névsor megmarad.", "sed \"s/^Anna$/Anita/\" nevek.txt"],
  ["awk", "Feldolgozás", "Mezőkre bontja a bemenetet, majd összegzi a pontokat. A két rekord összege 13.", "printf \"%s\\n\" \"Anna:8\" \"Bori:5\" | awk -F: '{osszeg += $2} END {print osszeg}'"],
  ["paste", "Feldolgozás", "Az egymásnak megfelelő sorokat összepárosítja a két fájlban.", "printf \"%s\\n\" 8 5 9 > pontok.txt\npaste -d: nevek.txt pontok.txt"],
  ["tee", "Feldolgozás", "Ugyanazt az eredményt a képernyőre és fájlba is írja.", "sort nevek.txt | tee rendezett.txt"],
  ["comm", "Összehasonlítás", "Két rendezett listából a közös sorokat választja ki. Itt csak Bori szerepel mindkettőben.", "export LC_ALL=C\nsort -u nevek.txt > elso.txt\nprintf \"%s\\n\" Bori Dori > masodik.txt\ncomm -12 elso.txt masodik.txt"],
  ["diff", "Összehasonlítás", "Megjelöli a két névsor közötti eltéréseket. A hozzáadott sor előtt pluszjel áll. Az 1-es visszatérési kód talált eltérést jelent.", "cp nevek.txt uj.txt\nprintf \"%s\\n\" Dori >> uj.txt\ndiff -u nevek.txt uj.txt || test \"$?\" -eq 1"],
  ["cmp", "Összehasonlítás", "Bájtonként hasonlítja össze a két fájlt. Az azonos másolatnál megjelenik az egyezést jelző felirat.", "cp nevek.txt masolat.txt\ncmp -s nevek.txt masolat.txt && echo \"Azonos tartalom\""],
  ["sha256sum", "Összehasonlítás", "Elmenti a fájl SHA-256 kivonatát, majd ellenőrzi, egyezik-e még a tartalom.", "sha256sum nevek.txt > ellenorzes.txt\nsha256sum -c ellenorzes.txt"],
  ["tar", "Archiválás", "Egy csomagba menti a névsort, majd kilistázza a csomagban szereplő fájlokat.", "tar -czf nevsor.tar.gz nevek.txt\ntar -tzf nevsor.tar.gz"],
  ["gzip", "Archiválás", "Tömörített másolatot készít, majd kiírja annak kicsomagolt tartalmát.", "gzip -c nevek.txt > nevek.txt.gz\ngzip -dc nevek.txt.gz"],
  ["date", "Rendszerinformáció", "Az aktuális időt UTC szerint, év-hónap-nap sorrendben írja ki.", "date -u \"+%Y-%m-%d %H:%M UTC\""],
  ["uname", "Rendszerinformáció", "A futtatókörnyezet kernelének nevét és a gép architektúráját mutatja.", "uname -s -m"],
  ["df", "Rendszerinformáció", "Az aktuális mappát tartalmazó fájlrendszer teljes és szabad területét mutatja.", "df -h ."],
  ["du", "Rendszerinformáció", "A gyakorlómappa által lefoglalt lemezterületet összesíti.", "du -sh ."],
  ["printf", "Bash-eszközök", "Formátum alapján igazítja az oszlopokat. A név balra, a pontszám jobbra kerül.", "printf \"%-8s %3d\\n\" Anna 8 Bori 15"],
  ["test", "Bash-eszközök", "Megvizsgálja, létezik-e a névsor és tartalmaz-e legalább egy bájtot.", "if test -s nevek.txt; then echo \"Van beolvasható adat.\"; fi"],
  ["read", "Bash-eszközök", "Egyenként beolvassa a sorokat. Az IFS és a -r megtartja a szóközöket és a fordított perjeleket.", "while IFS= read -r nev; do printf \"Szia, %s!\\n\" \"$nev\"; done < nevek.txt"],
  ["seq", "Bash-eszközök", "Számsorozatot ír ki kezdőérték, lépésköz és végérték alapján. A példa eredménye 2, 4 és 6.", "seq 2 2 6"]
];
function linuxPage() {
  nav('linux'); breadcrumb('Linux-parancsok');
  app.innerHTML = '<h1 class="page-title">Linux-parancsok</h1><p>A példák saját ideiglenes mappában futnak. A nevek.txt három sora: Anna, Bori, Anna.</p>' +
    [...new Set(linuxCommands.map(cmd=>cmd[1]))].map(group=>`<section class="module"><h2>${esc(group)}</h2>${linuxCommands.filter(cmd=>cmd[1]===group).map(([name,,description,code])=>`<div class="code-wrap"><h3>${name}</h3><p>${esc(description)}</p><pre><code>${esc(code)}</code></pre><a class="btn btn-outline" href="#/playground/linux/${name}/0">Kipróbálom Bashban</a></div>`).join('')}</section>`).join('');
}
function projectFor(l) { return KA.programFiles[KA.programLinks[l.id]]; }
function projectMarkup(l,slug) {
  const p = projectFor(l);
  return `<section><h2>Teljes mintaprogram</h2><h3>${esc(p.title)}</h3><p>${esc(p.run)}</p>
    <div class="actions">${Object.keys(p.files).map((name,i)=>`<button class="btn btn-outline small" data-program-file="${i}" aria-pressed="${i===0}">${esc(name)}</button>`).join('')}</div>
    <pre class="code-wrap"><code id="programFileContent">${esc(Object.values(p.files)[0])}</code></pre>
    <a class="btn btn-primary" href="#/project/${slug}/${l.id}">Teljes program megnyitása a játszótéren</a></section>`;
}
function projectPage(slug,id) {
  const l = courseOf(slug)?.lessons.find(item=>item.id===id);
  if (!l) return notFound();
  const project = projectFor(l), files = {...project.files}, names = Object.keys(files);
  const web = !!files['index.html'] && !files['package.json'] && !files['app.py'] && !files['index.php'];
  const local = names.length === 1 && ({'main.py':'python','main.c':'c'})[names[0]];
  nav('playground'); breadcrumb('Teljes program');
  app.innerHTML = `<a href="#/lesson/${slug}/${id}">← Vissza a leckéhez</a><h1>${esc(project.title)}</h1><p>${esc(project.run)}</p>
    <div class="actions">${names.map((name,i)=>`<button class="btn btn-outline" data-file="${i}">${esc(name)}</button>`).join('')}</div>
    <section class="editor-panel"><h3><label for="projectCode" id="fileName"></label></h3><textarea id="projectCode" spellcheck="false"></textarea></section>
    <div class="actions"><button id="copyFile" class="btn btn-ghost">Fájl másolása</button>${web||local?'<button id="runProject" class="btn btn-primary">Futtatás</button>':''}</div>
    ${web?'<iframe id="projectFrame" sandbox="allow-scripts" title="Program előnézete" style="width:100%;height:22rem;background:white"></iframe>':local?'<label for="projectInput">Bemenet (soronként)</label><textarea id="projectInput"></textarea><pre id="projectOut" role="status"></pre>':'<p>A teljes projekt a fenti indítási paranccsal futtatható a saját gépeden.</p>'}`;
  let current = names[0], worker, timer;
  const editor = $('#projectCode');
  const select = name => {
    current=name; editor.value=files[name]; $('#fileName').textContent=name;
    document.querySelectorAll('[data-file]').forEach((b,i)=>b.setAttribute('aria-pressed',String(names[i]===name)));
  };
  document.querySelectorAll('[data-file]').forEach((b,i)=>b.onclick=()=>select(names[i]));
  editor.oninput=()=>{files[current]=editor.value;};
  $('#copyFile').onclick=()=>copy(editor.value);
  select(slug==='css' && files['styles.css'] ? 'styles.css' : current);
  if (web) {
    const preview=()=>{
      const doc=new DOMParser().parseFromString(files['index.html'],'text/html');
      const resources = {css:'text/css',js:'text/javascript',svg:'image/svg+xml',txt:'text/plain'};
      doc.querySelectorAll('[src],[href]').forEach(el=>{
        const attr=el.hasAttribute('src')?'src':'href', path=el.getAttribute(attr).replace(/^\.\//,'');
        if (Object.hasOwn(files,path) && resources[path.split('.').pop()]) {
          el.setAttribute(attr,'data:'+resources[path.split('.').pop()]+';charset=utf-8,'+encodeURIComponent(files[path]));
        }
      });
      $('#projectFrame').srcdoc='<!doctype html>'+doc.documentElement.outerHTML;
    };
    $('#runProject').onclick=preview; preview();
  } else if (local) {
    const stop=()=>{clearTimeout(timer);worker?.terminate();};
    stopPlayground=stop;
    $('#runProject').onclick=()=>{
      stop(); const out=$('#projectOut');out.textContent='Betöltés…';
      worker=new Worker('language-worker.js?v=1');
      const limit=ms=>{clearTimeout(timer);timer=setTimeout(()=>{stop();out.textContent='Lejárt a futási idő.';},ms);};
      worker.onmessage=({data})=>{if(data.ready){out.textContent='Futás…';limit(5000);}else{out.textContent=data.result||'A program befejeződött.';stop();}};
      worker.onerror=()=>{out.textContent='A futtatókörnyezet nem elérhető.';stop();};
      limit(45000);worker.postMessage({language:local,code:files[names[0]],input:$('#projectInput').value});
    };
  }
}
function blocks(c,l){const list=lessonSnippets(l);return list.map((s,i)=>`<div class="code-wrap"><div class="code-head"><span>${esc(s.label||('Példakód '+(i+1)))} • ${esc(c.title)}</span><button class="copy-btn" data-copy="snippet" data-i="${i}">Másolás</button></div><pre><code>${esc(s.code)}</code></pre><a class="btn btn-outline small" href="#/playground/${c.slug}/${l.id}/${i}">Kipróbálom →</a></div><p><strong>Mikor használod, és mire jó?</strong> ${esc(s.usage || KA.snippetNotes?.[c.slug+'/'+l.id]?.[i] || l.overview)}</p>`).join('')}
function figures(l){if(!l.figures||!l.figures.length)return '';return l.figures.map(f=>`<figure class="fig"><img src="${esc(f.src)}" alt="${esc(f.alt)}" width="${f.w||720}" height="${f.h||300}" loading="lazy"><figcaption>${esc(f.caption||f.alt)}</figcaption></figure>`).join('')}
function lesson(slug,id){const target=movedLesson(slug+'/'+id);if(target!==slug+'/'+id){location.replace('#/lesson/'+target);return;}let c=courseOf(slug),l=c&&c.lessons.find(x=>x.id===id);if(!l){const p=KA.practice[slug]?.find(item=>item.id===id);if(p)return practice(slug,p.level,id);return notFound();}nav(slug);breadcrumb(courseTitle(c)+' / '+l.title);let k=lkey(c,l);state.last=k;save();let index=c.lessons.indexOf(l);let before=c.lessons[index-1],next=c.lessons[index+1];
app.innerHTML=`<div class="breadcrumbs"><a href="#/courses">Tananyagok</a> / <a href="#/track/${trackOf(c)}">${esc(trackInfo(trackOf(c)).title)}</a> / <a href="#/course/${slug}">${esc(courseTitle(c))}</a> / ${esc(l.title)}</div><div class="lesson-layout"><div class="lesson-body"><article class="lesson-content"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="pill">${l.level} • ◷ ${l.minutes} perc</span><button class="btn btn-ghost small" id="bookmarkBtn">${state.bookmarks.includes(k)?'★ Könyvjelzőzve':'☆ Könyvjelző'}</button></div><h1>${esc(l.title)}</h1><p class="lead">${esc(l.overview)}</p>${l.concepts.length?'<h2>Amit értened kell</h2>':''}${l.concepts.map((s,i)=>`<div class="concept"><strong>${i+1}.</strong> ${esc(s)}</div>`).join('')}<h2>Kódpélda és értelmezés</h2>${blocks(c,l)}${figures(l)}${projectMarkup(l,slug)}</article><div class="lesson-bottom"><a class="btn btn-ghost" href="${before?'#/lesson/'+slug+'/'+before.id:'#/course/'+slug}">← ${before?'Előző lecke':'Kurzus'}</a><button class="btn ${state.done.includes(k)?'btn-ghost':'btn-primary'}" id="completeBtn">${state.done.includes(k)?'✓ Teljesítve • Visszavonás':'✓ Lecke teljesítve'}</button>${next?`<a class="btn btn-outline" href="#/lesson/${slug}/${next.id}">Következő →</a>`:`<a class="btn btn-outline" href="#/course/${slug}">Kurzus vége →</a>`}</div></div><aside class="lesson-side"><h3>${c.icon} ${esc(courseTitle(c))}</h3><p class="muted" style="font-size:12px;margin-top:0">${pct(c)}% kész</p>${meter(pct(c))}<div style="margin-top:13px">${c.lessons.map(x=>`<a class="lesson-link ${x.id===id?'current':''}" href="#/lesson/${slug}/${x.id}"><span class="tick ${state.done.includes(lkey(c,x))?'done':''}">${state.done.includes(lkey(c,x))?'✓':'○'}</span><span>${esc(x.title)}</span></a>`).join('')}</div></aside></div>`;
document.querySelectorAll('[data-program-file]').forEach(b=>b.onclick=()=>{
  $('#programFileContent').textContent=Object.values(projectFor(l).files)[Number(b.dataset.programFile)];
  document.querySelectorAll('[data-program-file]').forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
});
$('#bookmarkBtn').addEventListener('click',()=>{state.bookmarks=state.bookmarks.includes(k)?state.bookmarks.filter(x=>x!==k):[...state.bookmarks,k];save();$('#bookmarkBtn').textContent=state.bookmarks.includes(k)?'★ Könyvjelzőzve':'☆ Könyvjelző';toast('Könyvjelző mentve')});
$('#completeBtn').addEventListener('click',()=>{state.done=state.done.includes(k)?state.done.filter(x=>x!==k):[...state.done,k];save();toast(state.done.includes(k)?'Lecke teljesítve! 🎉':'Teljesítés visszavonva');lesson(slug,id)});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>{const list=(l.snippets&&l.snippets.length)?l.snippets:[{code:l.code}];copy(list[Number(b.dataset.i||0)].code)}));}

function path(){nav('path');breadcrumb('Tanulási útvonal');let plans=[['Webfejlesztés',['alapok','terminal','html','css','javascript','typescript','jsx','react']],['Python ág',['alapok','terminal','python','python-web']],['PHP ág',['alapok','terminal','html','php','php-api']],['Etikus hackelés és védelem',['alapok','terminal','html','javascript','python','security','security-lab']],['Java programozás',['alapok','java']],['C programozás',['alapok','c']],['Windowsos alkalmazások',['alapok','csharp','console','wpf']]];app.innerHTML=`<p class="eyebrow">MERRE INDULJ?</p><h1 class="page-title">Tanulási útvonalak</h1><p class="muted">Nem kell mindent egyszerre megtanulnod. Válassz célt, és építsd fel a tudást lépésről lépésre.</p>${plans.map(([title,slugs])=>`<div class="section-head"><div><h2>${esc(title)}</h2><p>A javasolt sorrend a fontos előfeltételekre épül.</p></div></div>${slugs.map((slug,i)=>{let c=courseOf(slug);if(!c)return '';return `<div class="path-item"><span class="path-num">${i+1}</span><div><h3>${c.icon} ${esc(courseTitle(c))} <span class="pill">${pct(c)}%</span></h3><p>${esc(c.description)}</p>${meter(pct(c))}</div><a class="btn btn-ghost small" href="#/course/${slug}">Megnyitás →</a></div>`}).join('')}`).join('')}`;}

function bookmarks(){nav('bookmarks');breadcrumb('Könyvjelzők');let links=state.bookmarks.flatMap(k=>{let [slug,id]=k.split('/');let c=courseOf(slug),l=c&&(c.lessons.find(x=>x.id===id)||KA.practice[slug]?.find(x=>x.id===id));return l?[`<a class="lesson-link" href="#/lesson/${slug}/${id}"><span class="tick">★</span><span>${esc(courseTitle(c))} / ${esc(l.title)}</span><small>Megnyitás →</small></a>`]:[]});app.innerHTML=`<p class="eyebrow">MENTETT LECKÉK</p><h1 class="page-title">Könyvjelzők</h1><p class="muted">Azokat a leckéket találod itt, amelyeket későbbre elmentettél.</p><section class="module">${links.length?links.join(''):'<p class="muted" style="padding:20px">Még nincs könyvjelződ. Egy leckén belül kattints a csillagra.</p>'}</section>`;}

const templates={html:'<h1>Helló, KódAkadémia!</h1>\n<p>Írd át a szöveget, és nézd meg a változást.</p>\n<button id="gomb">Kattints!</button>\n<p id="eredmeny"></p>',css:'body { font-family: system-ui; padding: 24px; color: #223; }\nh1 { color: rebeccapurple; }\nbutton { background: #754ced; border: 0; color: white; border-radius: 8px; padding: 12px 18px; cursor: pointer; }',js:'document.querySelector("#gomb").addEventListener("click", () => {\n  document.querySelector("#eredmeny").textContent = "Sikerült! 🎉";\n});'};
const consoleTemplates = {
  python: 'for nev in ["Anna", "Bence"]:\n    print("Szia,", nev)',
  c: '#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        printf("%d\\n", i);\n    }\n    return 0;\n}'
};
let stopPlayground = () => {};
function playground(slug, id, index) {
  let example;
  if (slug === 'linux') {
    const cmd=linuxCommands.find(item=>item[0]===id);
    if(!cmd || index!=='0') return notFound();
    const setup = '#!/usr/bin/env bash\nset -eu\nmunka=$(mktemp -d)\ntrap \'rm -rf -- "$munka"\' EXIT\ncd "$munka"\nprintf "%s\\n" Anna Bori Anna > nevek.txt\n';
    example={mode:'bash',code:setup+cmd[3]+'\n',title:'Linux · '+cmd[0],label:cmd[2],back:'#/linux'};
  } else if (slug || id || index !== undefined) {
    const lesson = courseOf(slug)?.lessons.find(item => item.id === id);
    const snippet = lesson && /^\d+$/.test(index) && lessonSnippets(lesson)[Number(index)];
    if (!snippet) return notFound();
    example = {mode:snippetMode(slug, snippet), code:snippet.code, title:lesson.title,
      label:snippet.label, back:'#/lesson/'+slug+'/'+id};
  }
  nav('playground');
  breadcrumb('Kódjátszótér');
  const drafts = {...templates, ...consoleTemplates};
  const inputs = {python: '', c: ''};
  const webExample = example && ['html','css'].includes(example.mode);
  if (webExample) {
    Object.assign(drafts, {html:'', css:'', js:''});
    if (example.mode === 'css') {
      const lesson=courseOf(slug).lessons.find(item=>item.id===id);
      const html=projectFor(lesson).files['index.html'];
      drafts.html=html ? html.replace('<link rel="stylesheet" href="styles.css">','') : '<article class="kartya"><h2>Cím</h2><p>Mintaszöveg</p></article>';
    }
    drafts[example.mode] = example.code;
  }
  if (example && ['python','c'].includes(example.mode)) drafts[example.mode] = example.code;
  const initialDrafts = {...drafts};
  app.innerHTML = `<h1 class="page-title">Kódjátszótér</h1>
    ${example ? `<p><a href="${esc(example.back)}">${slug==='linux'?'← Linux-parancsok':'← Vissza a leckéhez'}</a></p><h2>${esc(example.title)}</h2><p>${esc(example.label || 'Példarészlet')} · A részleteket szükség szerint egészítsd ki bemenettel, importtal vagy a környező programmal.</p>` : ''}
    <label for="playLanguage">Nyelv</label>
    <select id="playLanguage" class="btn btn-ghost">
      <option value="web">Web (HTML, CSS, JavaScript)</option>
      <option value="python">Python 3</option><option value="c">C (alapok)</option>
    </select>
    <p id="playHint" class="muted"></p>
    <div class="actions"><button class="btn btn-primary" id="runBtn">▶ Futtatás</button>
    <button class="btn btn-ghost" id="stopBtn" hidden>Leállítás</button>
    <button class="btn btn-ghost" id="resetEditor">Példa visszaállítása</button></div>
    <div id="workspace"></div>`;
  const selector = $('#playLanguage');
  const labs = createPracticeLabs(selector, example);
  const labHost = document.createElement('div');
  $('#workspace').after(labHost);
  const editors = {html:'editorHtml', css:'editorCss', js:'editorJs'};
  let language = example && !webExample ? example.mode : 'web', worker, timer;
  selector.value = language;
  function stop() {
    labs.stop();
    clearTimeout(timer);
    if (worker) worker.terminate();
    worker = null;
    $('#stopBtn').hidden = true;
  }
  stopPlayground = stop;
  function draw() {
    const lab = labs.has(language);
    $('#runBtn').parentElement.hidden = lab;
    $('#runBtn').parentElement.style.display = lab ? 'none' : '';
    $('#workspace').hidden = lab;
    labHost.hidden = !lab;
    if (lab) {
      $('#playHint').textContent = '';
      labs.show(language, labHost);
      return;
    }
    if (language === 'web') {
      $('#playHint').textContent = 'Szerkeszd a három fájlt, majd futtasd az oldalt az elkülönített előnézetben.';
      $('#workspace').innerHTML = `<div class="editor-grid"><div class="playgrid"><section class="editor-panel"><h3>🌐 HTML</h3><textarea spellcheck="false" id="editorHtml" aria-label="HTML kód"></textarea></section><section class="editor-panel"><h3>🎨 CSS</h3><textarea spellcheck="false" id="editorCss" aria-label="CSS kód"></textarea></section><section class="editor-panel"><h3>⚡ JavaScript</h3><textarea spellcheck="false" id="editorJs" aria-label="JavaScript kód"></textarea></section></div><section class="editor-panel"><h3>👁 Élő előnézet</h3><iframe id="previewFrame" sandbox="allow-scripts" title="A HTML CSS JavaScript kód előnézete"></iframe></section></div>`;
      for (const [key,id] of Object.entries(editors)) $('#'+id).value = drafts[key];
      const picker=document.createElement('div');picker.className='actions';
      let selected=webExample?example.mode:'html';
      const choose=key=>{
        selected=key;
        for(const [name,id] of Object.entries(editors)){
          const panel=$('#'+id).closest('section');
          panel.hidden=name!==key;panel.style.display=panel.hidden?'none':'';
          picker.querySelector('[data-editor="'+name+'"]').setAttribute('aria-pressed',String(name===key));
        }
      };
      for(const [name,label] of Object.entries({html:'HTML',css:'CSS',js:'JavaScript'})){
        const button=document.createElement('button');button.textContent=label;button.dataset.editor=name;button.className='btn btn-outline';
        button.onclick=()=>choose(name);picker.append(button);
      }
      const grid=$('#editorHtml').closest('.playgrid');grid.style.display='block';grid.before(picker);choose(selected);
      if (!example) run();
    } else {
      const python = language === 'python';
      $('#playHint').textContent = python ? 'Python 3 alapgyakorlatok Skulpt értelmezővel. Az input() soronként olvas a bemenetből.' : 'C alapgyakorlatok JSCPP értelmezővel. A teljes C szabvány és a külső könyvtárak helyi fordítót igényelnek.';
      $('#workspace').innerHTML = `<div class="editor-grid"><section class="editor-panel"><h3><label for="sourceCode">${python?'main.py':'main.c'}</label></h3>
      <textarea id="sourceCode" spellcheck="false"></textarea><h3><label for="programInput">Bemenet</label></h3><textarea id="programInput" rows="3"></textarea></section>
      <section class="editor-panel"><h3>Kimenet</h3><pre id="programOutput" role="status" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></section></div>`;
      $('#sourceCode').value = drafts[language];
      $('#programInput').value = inputs[language];
    }
  }
  function run() {
    if (language === 'web') {
      const html = $('#editorHtml').value, css = $('#editorCss').value, js = $('#editorJs').value;
      $('#previewFrame').srcdoc = '<!doctype html><meta charset="utf-8"><style>'+css.replace(/<\/style/gi,'<\\/style')+'</style>'+html+'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>';
      return;
    }
    stop();
    const output = $('#programOutput');
    output.textContent = 'Értelmező betöltése…';
    $('#stopBtn').hidden = false;
    worker = new Worker('language-worker.js?v=1');
    timer = setTimeout(() => {stop(); output.textContent = 'A betöltés túllépte az időkeretet.'}, 45000);
    worker.onmessage = ({data}) => {
      if (data.ready) {
        clearTimeout(timer);
        output.textContent = 'Futás…';
        timer = setTimeout(() => {stop(); output.textContent = 'A program túllépte az 5 másodperces futásidőt.'}, 5000);
      } else {
        output.textContent = data.result || 'A program kimenet nélkül fejeződött be.';
        stop();
      }
    };
    worker.onerror = () => {stop(); output.textContent = 'Az értelmező betöltése vagy futtatása sikertelen.'};
    worker.postMessage({language, code:$('#sourceCode').value, input:$('#programInput').value});
  }
  selector.onchange = () => {
    stop();
    if (language === 'web') {
      for (const [key,id] of Object.entries(editors)) drafts[key] = $('#'+id).value;
    } else if (!labs.has(language)) {
      drafts[language] = $('#sourceCode').value;
      inputs[language] = $('#programInput').value;
    }
    language = selector.value;
    draw();
  };
  $('#runBtn').onclick = run;
  $('#stopBtn').onclick = () => {stop(); $('#programOutput').textContent = 'Leállítva.'};
  $('#resetEditor').onclick = () => {
    stop();
    if (language === 'web') Object.assign(drafts, {html:initialDrafts.html, css:initialDrafts.css, js:initialDrafts.js});
    else {drafts[language] = initialDrafts[language]; inputs[language] = ''}
    draw();
  };
  draw();
}

/* ---------------- AI tanulótárs ---------------- */
const STOP=new Set('a az egy és vagy de hogy nem is van vannak volt lesz mit mi miert hogyan hogyan kell kellene tud szamit nem nekem neki ez ezt ezek olyan mint nagyon mert akkor ha akar csak meg tudom tudok legyen lehessen valami valamit hozza ki be fel le el ra rol tol ig kezd kezdeni kezdd tanul tanulni tanulok magyar programozas programozni segitseg kerdes valasz mit csinal mit jelent'.split(' '));
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}
function words(s){return norm(s).replace(/[^a-z0-9+#._\-\s]/g,' ').split(/\s+/).filter(w=>w.length>=3&&!STOP.has(w))}
const AI_INDEX=(()=>{const idx=[];COURSES.forEach(c=>c.lessons.forEach(l=>{const hay={t:norm(l.title),o:norm(l.overview),c:norm((l.concepts||[]).join(' ')),x:norm((l.exercise||[]).join(' ')),k:norm(l.code).slice(0,1200),g:norm((l.tags||[]).join(' '))};idx.push({c,l,hay})}));return idx})();
function aiSearch(q){const ws=words(q);if(!ws.length)return [];const out=[];AI_INDEX.forEach(e=>{let s=0;ws.forEach(w=>{if(e.hay.t.includes(w))s+=9;if(e.hay.g.includes(w))s+=5;if(e.hay.c.includes(w))s+=4;if(e.hay.o.includes(w))s+=3;if(e.hay.x.includes(w))s+=2;if(e.hay.k.includes(w))s+=1});if(s>0)out.push({...e,s})});out.sort((a,b)=>b.s-a.s);return out.slice(0,5)}
function aiAnswer(q){
const qn=norm(q);const hits=aiSearch(q);const ws=words(q);
if(!qn)return {html:'<p>Írj be egy kérdést, és a tananyagból keresek rá választ.</p>',chips:[]};
if(/^(szia|hello|halo|hi|udv|jo napot|koszi|koszonom)/.test(qn))return {html:'<p>Szia! 👋 Kérdezz bátran a kurzusok anyagából. Például: „Mi az a változó?”, „Hogyan kezdjem a Pythont?”, „Mi a különbség a map és a filter között?”</p>',chips:['Hogyan kezdjem a Pythont?','Mi az a változó?','Mi a különbség a map és a filter között?']};
if(/hogyan kezd|hol kezd|mivel kezd|kezdeni/.test(qn)){
  let focus=TRACKS.find(t=>qn.includes(norm(t.id))||qn.includes(norm(t.title).split(' ')[0]))||null;
  if(!focus){if(/python/.test(qn))focus=trackInfo('python');else if(/php/.test(qn))focus=trackInfo('php');else if(/hack|biztonsag|security/.test(qn))focus=trackInfo('security');else if(/c#|csharp|asztali|wpf/.test(qn))focus=trackInfo('desktop');else focus=trackInfo('web')}
  const cs=COURSES.filter(c=>trackOf(c)===focus.id);
  return {html:`<p><strong>${esc(focus.title)}:</strong> ezt a sorrendet ajánlom.</p><ol class="ai-list">${cs.map(c=>`<li><a href="#/course/${c.slug}">${esc(courseTitle(c))}</a> – ${esc(c.description)} <span class="ai-meta">${c.lessons.length} lecke</span></li>`).join('')}</ol><p>Kezdd az első kurzus első leckéjével, és naponta 1-2 leckét vegyél. Ha elakadsz, itt kérdezz tovább.</p>`,chips:[`Mutasd a ${focus.title} első leckéjét`,'Milyen sorrendben tanuljak?','Mi az a változó?']};
}
if(!hits.length){const tops=COURSES.slice(0,4);
 return {html:`<p>Erre a kérdésre nem találtam egyértelmű leckét a tananyagban. Próbáld meg konkrétabban, például egy fogalom nevével (ciklus, tömb, .env, API, SQL, flex).</p><p>Addig ezekből indulhatsz ki:</p><ul class="ai-list">${tops.map(c=>`<li><a href="#/course/${c.slug}">${esc(courseTitle(c))}</a> <span class="ai-meta">${c.lessons.length} lecke</span></li>`).join('')}</ul>`,chips:['Mi az a ciklus?','Mi az a .env fájl?','Hogyan működik egy API?']};
}
let best=hits[0];
const concept=best.l.concepts.find(k=>ws.some(w=>norm(k).includes(w)))||best.l.concepts[0];
const concept2=best.l.concepts.find(k=>k!==concept)||'';
const rel=hits.slice(1,4).map(h=>`<li><a href="#/lesson/${h.c.slug}/${h.l.id}">${esc(h.l.title)}</a> <span class="ai-meta">${esc(courseTitle(h.c))}</span></li>`).join('');
const code=(best.l.code||'').split('\n').slice(0,12).join('\n');
let html=`<p><strong>${esc(best.l.title)}</strong> (${esc(courseTitle(best.c))}, ${esc(best.l.level)}) leckében ezt találod:</p><p>${esc(best.l.overview)}</p>`;
if(concept)html+=`<ul class="ai-list"><li>${esc(concept)}</li>${concept2?`<li>${esc(concept2)}</li>`:''}</ul>`;
if(code)html+=`<div class="ai-code"><div class="ai-code-head">Példa • ${esc(best.c.title)}</div><pre>${esc(code)}</pre></div>`;
html+=`<p><a class="btn btn-ghost small" href="#/lesson/${best.c.slug}/${best.l.id}">Megnyitom a leckét →</a></p>`;
if(rel)html+=`<p class="ai-meta" style="margin-top:10px">Kapcsolódó leckék:</p><ul class="ai-list">${rel}</ul>`;
return {html,chips:[`Magyarázd el egyszerűbben: ${best.l.title}`,`Mutass példát: ${best.l.title}`,`Mi a következő lépés a ${courseTitle(best.c)} kurzusban?`]};
}
let aiLog=[];
function ai(){nav('ai');breadcrumb('AI tanulótárs');
app.innerHTML=`<p class="eyebrow">BELSŐ TANULÓTÁRS</p><h1 class="page-title">Kérdezz a tananyagból</h1><p class="muted" style="max-width:760px">Ez a tanulótárs a kurzusok ${total()} leckéjéből dolgozik: megkeresi a kérdésedhez illő leckét, és onnan ad magyarázatot, példát és linket. Nincs szükség regisztrációra, és azonnal válaszol.</p>
<div class="ai-shell"><div class="ai-chat" id="aiChat" aria-live="polite"></div><div class="ai-suggest" id="aiSuggest"></div><form class="ai-form" id="aiForm"><input id="aiInput" class="search" placeholder="Írd be a kérdésed… pl. Mi az a tömb?" aria-label="Kérdés az AI tanulótársnak" autocomplete="off"><button class="btn btn-primary" type="submit">Kérdezek →</button></form><p class="ai-meta">A válaszok a tananyagból származnak, nem külső AI-szolgáltatásból. Tanuláshoz használd, és mindig ellenőrizd a megnyitott leckében.</p></div>`;
const chat=$('#aiChat'),suggest=$('#aiSuggest');
function bubble(role,html){const el=document.createElement('div');el.className='ai-msg '+role;el.innerHTML=html;chat.appendChild(el);chat.scrollTop=chat.scrollHeight;return el}
function chips(list){suggest.innerHTML=list.map(t=>`<button type="button" class="ai-chip">${esc(t)}</button>`).join('');suggest.querySelectorAll('.ai-chip').forEach(b=>b.addEventListener('click',()=>ask(b.textContent)))}
function ask(q){q=String(q||'').trim();if(!q)return;bubble('user',esc(q));const a=aiAnswer(q);bubble('bot',a.html);if(a.chips&&a.chips.length)chips(a.chips);$('#aiInput').value='';}
bubble('bot','<p>Szia! 👋 Én vagyok a belső tanulótárs. Kérdezz a tananyagról: fogalmakról, kódról, sorrendről vagy hibákról.</p>');
chips(['Hogyan kezdjem a Pythont?','Mi az a változó?','Mi a különbség a map és a filter között?','Mi az a .env fájl?','Hogyan működik egy API?']);
$('#aiForm').addEventListener('submit',e=>{e.preventDefault();ask($('#aiInput').value)});
const seed=window.KA_AI_SEED;if(seed){window.KA_AI_SEED='';setTimeout(()=>ask(seed),60)}
}

function notFound(){nav('');breadcrumb('Nem található');app.innerHTML='<h1 class="page-title">Ez az oldal nem található</h1><a class="btn btn-primary" href="#/">Vissza a főoldalra</a>'}
function copy(t){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(()=>toast('Kód kimásolva')).catch(()=>fallbackCopy(t))}else fallbackCopy(t)}
function fallbackCopy(t){let el=document.createElement('textarea');el.value=t;document.body.appendChild(el);el.select();try{document.execCommand('copy');toast('Kód kimásolva')}catch{toast('Jelöld ki és másold a kódot!')}el.remove()}
function route(){stopPlayground();stopPlayground=()=>{};let parts=decodeURIComponent(location.hash.replace(/^#\/?/,'')).split('/').filter(Boolean);if(parts[0]==='lesson'&&parts[1]==='javascript'&&/^nodejs-\d+$/.test(parts[2]||'')){location.replace('#/lesson/nodejs/'+parts[2]);return}if(!parts.length)home();else if(parts[0]==='courses')catalog();else if(parts[0]==='track')trackPage(parts[1]);else if(parts[0]==='course')detail(parts[1]);else if(parts[0]==='lesson')lesson(parts[1],parts[2]);else if(parts[0]==='practice')practice(parts[1],parts[2],parts[3]);else if(parts[0]==='path')path();else if(parts[0]==='bookmarks')bookmarks();else if(parts[0]==='linux')linuxPage();else if(parts[0]==='project')projectPage(parts[1],parts[2]);else if(parts[0]==='playground')playground(...parts.slice(1));else if(parts[0]==='ai')ai();else notFound();window.scrollTo({top:0,behavior:'instant'});$('#sidebar').classList.remove('open');}
$('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
document.addEventListener('click',e=>{const a=e.target.closest('[data-ask]');if(a){e.preventDefault();window.KA_AI_SEED=a.dataset.ask;if(location.hash==='#/ai')ai();else location.hash='#/ai'}});
document.addEventListener('click',e=>{let b=e.target.closest('[data-open-branch]');if(!b)return;e.preventDefault();trackFilter=b.dataset.openBranch;if(location.hash==='#/courses')catalog();else location.hash='#/courses';});
$('#sidebar').addEventListener('click',e=>{if(e.target.closest('a'))$('#sidebar').classList.remove('open')});
$('#exportBtn').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),...state},null,2)],{type:'application/json'});let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kodakademia-haladas.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Haladás exportálva')});
window.addEventListener('hashchange',route);updateSidebar();route();
})();
