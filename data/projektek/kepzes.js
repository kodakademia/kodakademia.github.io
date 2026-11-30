(() => {
  const ka = window.KA;
  const levels = ['Kezdő', 'Középhaladó', 'Haladó'];
  ka.lessonAliases = {};
  ka.practice = {};
  const topics = {
  "alapok": [
    {
      "title": "Érték és mértékegység",
      "intro": "Az érték jelentését a mértékegység is meghatározza. Egy időtartam tárolásánál a változó neve jelezheti, hogy a szám percet vagy másodpercet jelent.",
      "code": "mp = perc * 60",
      "note": "A szorzás egységet vált. Két perc így 120 másodpercként kerülhet az időzítőbe."
    },
    {
      "title": "Előfeltétel és eredmény",
      "intro": "Egy művelet szerződése leírja, milyen adatra működik és mit ad vissza. Az átlag például csak legalább egy mérésre értelmezett.",
      "code": "átlag = összeg / darabszám",
      "note": "Pozitív darabszám mellett az osztás értelmezett. Üres bemenethez a hívónak külön viselkedésre van szüksége."
    },
    {
      "title": "Ciklusinvariáns",
      "intro": "Az invariáns minden ismétlés határán igaz állítás. Segít megérteni, hogy egy ciklus részleges eredménye pontosan mely elemeket tartalmazza.",
      "code": "összeg = összeg + következő_érték",
      "note": "Nulláról indulva az összeg minden lépés után a már feldolgozott elemek összege. A ciklus végén ez az egész sorozatra igaz."
    }
  ],
  "html": [
    {
      "title": "Az oldal nyelve",
      "intro": "A lang attribútumból a felolvasó megtudja, milyen kiejtési szabályt használjon. A gyökérelemen megadott nyelvet a gyermekelemek öröklik.",
      "code": "<html lang=\"hu\">",
      "note": "A magyar oldalon belül egy angol idézet saját lang=\"en\" attribútumot kaphat."
    },
    {
      "title": "Űrlapmező címkézése",
      "intro": "A label for attribútuma egy mező egyedi id értékére mutat. A címke a mező nevét akkor is megadja, amikor már van benne szöveg.",
      "code": "<label for=\"varos\">Város</label><input id=\"varos\" name=\"varos\">",
      "note": "A címkére kattintva a mező fókuszt kap. A beküldött adat kulcsát a name adja."
    },
    {
      "title": "Reszponzív képforrások",
      "intro": "A srcset képfájlokat és azok tényleges szélességét társítja. A sizes azt írja le, mekkora helyet fog kapni a kép az elrendezésben.",
      "code": "<img src=\"kis.jpg\" srcset=\"kis.jpg 400w, nagy.jpg 800w\" sizes=\"50vw\" alt=\"A műhely bejárata\">",
      "note": "A böngésző a kijelző pixelsűrűségét is figyelembe veszi, amikor forrást választ."
    }
  ],
  "css": [
    {
      "title": "Belméret és dobozméret",
      "intro": "A padding a tartalom és a keret közötti hely. A box-sizing szabja meg, hogy a megadott szélesség ebbe a helybe beleértendő-e.",
      "code": ".kartya { width: 20rem; padding: 1rem; box-sizing: border-box; }",
      "note": "A kártya külső keretének szélessége 20rem marad. A margó ezen kívül helyezkedik el."
    },
    {
      "title": "Rugalmas rácsoszlopok",
      "intro": "Az auto-fit a rendelkezésre álló hely alapján osztja oszlopokra a rácsot. A minmax alsó korlátot és növekedési lehetőséget ad.",
      "code": ".lista { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); }",
      "note": "A kártyák keskeny kijelzőn egy oszlopba kerülnek, szélesebb helyen megosztoznak a soron."
    },
    {
      "title": "Komponensméret szerinti töréspont",
      "intro": "Egy újrahasznált kártya oldalsávban és főhasábban más szélességet kaphat. A container query a kijelölt szülő méretét figyeli.",
      "code": ".panel { container-type: inline-size; } @container (min-width: 32rem) { .kartya { display: flex; } }",
      "note": "A panelen belüli kártya csak akkor vált vízszintes elrendezésre, ha maga a panel elég széles."
    }
  ],
  "javascript": [
    {
      "title": "Hiányzó érték alapértelmezése",
      "intro": "A null és az undefined egy érték hiányát jelezheti. A nulla vagy az üres szöveg viszont érvényes felhasználói adat is lehet.",
      "code": "const darab = beallitas.darab ?? 1;",
      "note": "Ha a darab értéke nulla, az eredmény nulla marad. Hiányzó mezőnél az alapérték egy."
    },
    {
      "title": "Események delegálása",
      "intro": "A kattintás a belső elemtől a szülők felé terjed. A közös lista eseménykezelője a később hozzáadott sorok eseményeit is megkapja.",
      "code": "const gomb = event.target.closest('button[data-id]');",
      "note": "A kezelő így akkor is felismeri a gombot, ha annak ikonjára kattintottak. Találat hiányában a closest null értéket ad."
    },
    {
      "title": "Megszakítható lekérés",
      "intro": "A keresési találatok lekérése fölöslegessé válhat, amikor közben új keresés indul. Az AbortController jele a hozzá kötött kérés megszakítására szolgál.",
      "code": "const kereses = fetch(url, { signal: vezerlo.signal });",
      "note": "A vezérlő abort() hívása megszakíthatja a lekérést. A várakozó kódnak a megszakítás miatti elutasítást is kezelnie kell."
    }
  ],
  "typescript": [
    {
      "title": "Unió típusú mező",
      "intro": "A literáltípusok megadják egy állapot megengedett értékeit. Az elgépelések már a típusellenőrzésben feltűnnek.",
      "code": "type Allapot = \"uj\" | \"kesz\";",
      "note": "A fordító a két megadott szövegen kívüli értéket visszautasítja."
    },
    {
      "title": "Típusszűkítés feltétellel",
      "intro": "Az ismeretlen típusú érték használata előtt futási időben megvizsgálható. A typeof eredménye az ágon belül a fordító számára is információ.",
      "code": "if (typeof adat === \"string\") adat.trim();",
      "note": "A trim csak azon az ágon fut, amelyen az adat szöveg."
    },
    {
      "title": "Típusfüggő mezőnév",
      "intro": "A keyof az objektumtípus ismert kulcsait jelöli. Generikus függvénynél összeköti a kiválasztott kulcsot az adott objektummal.",
      "code": "function mezo<T, K extends keyof T>(sor: T, kulcs: K) { return sor[kulcs]; }",
      "note": "A visszatérési típus az adott mező típusa lesz, így egy számot tároló mező olvasása után számként folytatható a feldolgozás."
    }
  ],
  "jsx": [
    {
      "title": "Szöveg és kifejezés",
      "intro": "A kapcsos zárójel JavaScript-kifejezés értékét illeszti a jelölésbe. A körülötte álló egyszerű szöveg változatlanul jelenik meg.",
      "code": "<p>Raktáron: {darab} db</p>",
      "note": "Ha a darab értéke 3, a bekezdés szövege „Raktáron: 3 db”."
    },
    {
      "title": "Feltételes tartalom null értékkel",
      "intro": "Egy JSX-kifejezés null eredménye üres helyet jelent az elemfában. Ezzel a hiányzó állapot tudatosan megadható.",
      "code": "{hiba ? <p role=\"alert\">{hiba}</p> : null}",
      "note": "Hiba esetén megjelenik az üzenet. Üres hibaértéknél a bekezdés kimarad."
    },
    {
      "title": "Testvérelemek azonosítása",
      "intro": "A key segít összekötni a listaelem korábbi és új előfordulását. A tartós rekordazonosító rendezéskor is az adatnál marad.",
      "code": "{sorok.map(s => <li key={s.id}>{s.nev}</li>)}",
      "note": "A lista átrendezésekor a megjelenítő felismeri, melyik sor helye változott meg."
    }
  ],
  "react": [
    {
      "title": "Adatátadás komponensnek",
      "intro": "A szülő props formájában adja át az adatot. Ugyanaz a komponens így különböző rekordokkal is megjeleníthető.",
      "code": "<ArCimke osszeg={1200} />",
      "note": "A gyermek az osszeg mezőben számot kap. A megjelenítés módjáról maga az ArCimke dönt."
    },
    {
      "title": "Állapotfrissítés az előző értékből",
      "intro": "Az egymás után érkező frissítések sorba kerülhetnek. A frissítő függvény a sorban előtte álló eredményt kapja.",
      "code": "setDarab(elozo => elozo + 1);",
      "note": "Két ilyen frissítés kettővel növeli a darabszámot ugyanazon eseménykezelőn belül is."
    },
    {
      "title": "Előfizetés élettartama",
      "intro": "A külső adatforrás figyelését a komponens életciklusához kell kötni. Az effect visszatérési függvénye leállítja a korábbi figyelést.",
      "code": "useEffect(() => { const leiratkozas = figyel(id); return leiratkozas; }, [id]);",
      "note": "Az id változásakor React először lezárja a régi előfizetést. Eltávolításkor az utolsó előfizetést is lezárja."
    }
  ],
  "python": [
    {
      "title": "Szelet és felső határ",
      "intro": "A szelet kezdőindexe része az eredménynek, a záróindex már kívül esik rajta. A hiányzó kezdőindex nullát jelent.",
      "code": "hetkoznapok = napok[:5]",
      "note": "A hétfőtől induló hét első öt eleme kerül az új listába. Az eredeti lista megmarad."
    },
    {
      "title": "Párosítás eltérő hosszúságnál",
      "intro": "A zip egymás mellé rendeli két sorozat elemeit. A strict beállítás észrevehetővé teszi az eltérő hosszt.",
      "code": "parok = list(zip(nevek, pontok, strict=True))",
      "note": "Python 3.10-től a feldolgozás ValueError kivételt ad, ha egy névhez hiányzik a pontszám vagy fordítva."
    },
    {
      "title": "Lusta adatfeldolgozás",
      "intro": "A generátorkifejezés csak kérésre állítja elő a következő elemet. Így nagy fájlt is összegezhetsz külön eredménylista felépítése nélkül.",
      "code": "osszeg = sum(int(sor) for sor in fajl if sor.strip())",
      "note": "Az üres sorok kimaradnak. Az összegzés egyszer járja végig a megnyitott fájlt."
    }
  ],
  "php": [
    {
      "title": "Űrlapmező hiánya",
      "intro": "Az opcionális mező kimaradhat a beküldött adatokból. A null-egyesítő operátor alapértékkel egészíti ki a hiányzó adatot.",
      "code": "$nev = $_POST['nev'] ?? '';",
      "note": "A mező meglétét és a tartalom helyességét külön érdemes kezelni. Az üres név már ellenőrizhető érték."
    },
    {
      "title": "Érték szerinti tömbszűrés",
      "intro": "Az array_filter megtartja a feltételnek megfelelő elemeket és az eredeti kulcsaikat. Ezt a későbbi feldolgozásnál figyelembe kell venni.",
      "code": "$elerheto = array_filter($keszlet, fn($db) => $db > 0);",
      "note": "Cikkszámmal kulcsolt tömbnél a pozitív darabszám továbbra is a hozzá tartozó cikkszámmal érhető el."
    },
    {
      "title": "Kivételek és felszabadítás",
      "intro": "A finally ág a try blokk elhagyásakor fut le. Megnyitott erőforrás lezárását így hiba esetén is ugyanott kezelheted.",
      "code": "try { feldolgoz($fajl); } finally { fclose($fajl); }",
      "note": "A már megnyitott fájlt a feldolgozás után bezárja, akkor is, ha a feldolgoz függvény kivételt dob."
    }
  ],
  "csharp": [
    {
      "title": "Opcionális egész szám",
      "intro": "Az int? olyan egész szám, amelynek még hiányozhat az értéke. Ez például egy befejezetlen mérésnél különbözteti meg a hiányt a nullától.",
      "code": "int? meres = null;",
      "note": "A meres.HasValue megmutatja, érkezett-e adat. A nulla érvényes mérésként megőrizhető."
    },
    {
      "title": "Rendezési kulcs kiválasztása",
      "intro": "Az OrderBy a megadott kulcs alapján rendezi az elemeket. Az eredeti gyűjtemény sorrendjét megőrzi.",
      "code": "var sorrend = termekek.OrderBy(t => t.Ar).ThenBy(t => t.Nev);",
      "note": "Azonos árnál a név dönt. A lekérdezés bejáráskor állítja elő a rendezett elemeket."
    },
    {
      "title": "Aszinkron művelet lemondása",
      "intro": "A CancellationToken a hívó leállítási szándékát viszi tovább. A hosszabb művelet az őt támogató függvényeknek is átadhatja.",
      "code": "await Task.Delay(1000, token);",
      "note": "A várakozás a határidő előtt befejeződhet lemondással. A hívó ezt meg tudja különböztetni a sikeres befejezéstől."
    }
  ],
  "console": [
    {
      "title": "Bemeneti folyam vége",
      "intro": "A ReadLine null értéke a bemenet végét jelenti. Az üres sor viszont beolvasott, nulla hosszúságú szöveg.",
      "code": "string? sor = Console.ReadLine();",
      "note": "Fájlból átirányított adatnál a null jelzi, mikor fejeződjön be a sorok olvasása."
    },
    {
      "title": "Hibakimenet elkülönítése",
      "intro": "A konzolprogram rendes kimenete és diagnosztikai kimenete külön adatfolyam. A géppel feldolgozható eredmény így tiszta marad.",
      "code": "Console.Error.WriteLine(\"Hiányzó fájlnév\");",
      "note": "Ha az eredményt fájlba irányítják, a hibajelzés ettől még megjelenhet a terminálon."
    },
    {
      "title": "Kilépési állapot",
      "intro": "A kilépési kódot a programot indító folyamat olvassa. A nulla általában sikert, a többi kód a programban dokumentált hibát jelez.",
      "code": "Environment.ExitCode = 2;",
      "note": "A környező parancsfájl a szöveges üzenet nyelvétől függetlenül dönthet az újrapróbálásról."
    }
  ],
  "wpf": [
    {
      "title": "Automatikus sormagasság",
      "intro": "A Grid külön méretezi a sorait. Az Auto a tartalom helyigényét követi, a csillagos méret a megmaradt hely egy részét kapja.",
      "code": "<RowDefinition Height=\"Auto\" />",
      "note": "Egy eszköztár sora a feliratok méretéhez igazodhat, miközben a lista kitölti az ablak többi részét."
    },
    {
      "title": "Kétirányú adatkötés",
      "intro": "A TwoWay kötésben a nézet változásai visszaírhatók az adatforrásba. Az UpdateSourceTrigger választja meg a visszaírás idejét.",
      "code": "<TextBox Text=\"{Binding Nev, Mode=TwoWay, UpdateSourceTrigger=PropertyChanged}\" />",
      "note": "Gépelés közben a Nev tulajdonság frissül, így a nézetmodell az aktuális szöveget ellenőrizheti."
    },
    {
      "title": "Hosszú listák virtualizálása",
      "intro": "A látható sorokhoz létrehozott vezérlők újrahasználhatók görgetéskor. Nagy listánál ez csökkenti a vizuális elemek létrehozását.",
      "code": "<ListBox ItemsSource=\"{Binding Sorok}\" VirtualizingPanel.VirtualizationMode=\"Recycling\" />",
      "note": "A vezérlők újrahasználata miatt egy sor tartós állapotának az adatmodellben van a helye."
    }
  ],
  "security": [
    {
      "title": "Adatok osztályozása",
      "intro": "Egy alkalmazás eltérő célból kezel nyilvános címeket és belső azonosítókat. A besorolás segít meghatározni, melyik mező kerülhet a naplóba.",
      "code": "naplómezők = [időpont, eseménytípus, kérésazonosító]",
      "note": "A hibakereséshez a kérés eseményei összekapcsolhatók a jelszó vagy a munkamenet-adatok rögzítése nélkül."
    },
    {
      "title": "Szerepkör és művelet",
      "intro": "A jogosultsági mátrix külön sorban kezeli a szereplőket és külön oszlopban a műveleteket. Ez láthatóvá teszi, hol szükséges jóváhagyás.",
      "code": "olvasó → megtekintés; szerkesztő → módosítás",
      "note": "A szerveren a kért műveletet és az érintett rekordot együtt kell ellenőrizni."
    },
    {
      "title": "Visszaállítási célok",
      "intro": "Az RPO a még elfogadható adatvesztés időablaka. Az RTO a szolgáltatás helyreállítására rendelkezésre álló idő.",
      "code": "RPO = 15 perc; RTO = 2 óra",
      "note": "A mentések gyakorisága az első célhoz kapcsolódik, az időre végrehajtott próba a másodikról ad visszajelzést."
    }
  ],
  "terminal": [
    {
      "title": "Idézőjelek a fájlneveknél",
      "intro": "A Bash a szóközt elválasztóként értelmezheti. A változó kettős idézőjelezésével a fájlnév egyetlen argumentum marad.",
      "code": "wc -l \"mai naplo.txt\"",
      "note": "A wc egy fájl sorait számolja meg akkor is, ha a fájlnév két szóból áll."
    },
    {
      "title": "Szabványos bemenet átirányítása",
      "intro": "A kisebb-jel egy fájlt kapcsol a parancs szabványos bemenetére. Ez jól használható olyan eszközöknél, amelyek egyébként begépelt adatot várnak.",
      "code": "sort < nevek.txt",
      "note": "A sort a fájl sorait olvassa, a rendezett eredmény pedig a szabványos kimenetre kerül."
    },
    {
      "title": "Csővezeték hibajelzése",
      "intro": "Bash alatt alapértelmezésben a csővezeték utolsó parancsa adja a kilépési állapotot. A pipefail korábbi lépések hibáját is észlelhetővé teszi.",
      "code": "set -o pipefail",
      "note": "Ha az olvasás elbukik, egy sikeresen befejezett utófeldolgozó sem rejti el a lánc hibáját."
    }
  ],
  "nodejs": [
    {
      "title": "A szerver portja konfigurációból",
      "intro": "A process.env mezői szövegként érkeznek. Egy hiányzó porthoz adható alapérték, a megadott értéket átalakítás után ellenőrizni kell.",
      "code": "const port = Number(process.env.PORT ?? \"3000\");",
      "note": "A szerver indítása előtt egész szám és érvényes porttartomány vizsgálatával különíthető el a hibás konfiguráció."
    },
    {
      "title": "URL és lekérdezési paraméter",
      "intro": "A Node HTTP-kérés útvonala relatív lehet. Az URL konstruktor egy alapcímmel együtt képes különválasztani az útvonalat és a keresési mezőket.",
      "code": "const oldal = new URL(req.url, \"http://localhost\").searchParams.get(\"oldal\");",
      "note": "A GET /hirek?oldal=2 kérésnél a mező értéke szöveges 2, hiányzó paraméternél null."
    },
    {
      "title": "Adatfolyamok összekapcsolása",
      "intro": "A pipeline a forrást egy célhoz kapcsolja, és követi a feldolgozás sikerét vagy hibáját. Nagy állománynál a teljes tartalmat nem kell előre memóriába olvasni.",
      "code": "await pipeline(olvaso, iro);",
      "note": "A node:stream/promises modul pipeline függvényével a hívó megvárhatja az írás befejezését."
    }
  ],
  "xampp": [
    {
      "title": "Adatbázis kiválasztása",
      "intro": "A MySQL vagy MariaDB kapcsolat egy alapértelmezett adatbázist használhat. Ez határozza meg, hogy sémanév nélkül mely táblákra vonatkoznak a parancsok.",
      "code": "SELECT DATABASE();",
      "note": "A phpMyAdmin SQL lapján az eredmény mutatja az aktív adatbázist. A NULL azt jelzi, hogy még nincs kiválasztva egy sem."
    },
    {
      "title": "Hiányzó kapcsolatok megőrzése",
      "intro": "A LEFT JOIN megtartja a bal oldali tábla sorait akkor is, ha nincs hozzájuk jobb oldali találat.",
      "code": "SELECT u.nev, r.id FROM ugyfel u LEFT JOIN rendeles r ON r.ugyfel_id = u.id;",
      "note": "A rendelés nélküli ügyfél neve mellett NULL rendelésazonosító jelenik meg."
    },
    {
      "title": "Összetett index sorrendje",
      "intro": "A többoszlopos index az első oszlop szerint csoportosít, azon belül a következő szerint rendez. A szűrés sorrendjéhez illő index rövidítheti a keresést.",
      "code": "CREATE INDEX ix_ugyfel_datum ON rendeles (ugyfel_id, datum);",
      "note": "Az index például egy ügyfél adott időszakba eső rendeléseinél lehet hasznos. Az EXPLAIN mutatja a választott végrehajtási tervet."
    }
  ],
  "python-web": [
    {
      "title": "Útvonalparaméter típusa",
      "intro": "A Flask útvonalváltozója a címből érkezik. Az int konverter csak megfelelő útvonalat illeszt és a nézetnek egész számot ad.",
      "code": "@app.get(\"/termek/<int:azonosito>\")",
      "note": "A /termek/42 illeszkedik. A /termek/alma ehhez a nézethez nem jut el."
    },
    {
      "title": "JSON válasz állapotkóddal",
      "intro": "Az API válaszának törzse az eredményt, HTTP-státusza a művelet kimenetelét írja le. Új erőforrás létrehozásakor a 201 jelzi a sikert.",
      "code": "return jsonify(id=uj_id), 201",
      "note": "A kliens a státuszból és a kapott azonosítóból tudja, hogy megnyithatja az új rekordot."
    },
    {
      "title": "Kéréshez kötött erőforrás",
      "intro": "A Flask g objektuma az aktuális alkalmazáskörnyezethez tartozik. Egy szokásos kérésen belül megosztható rajta a megnyitott kapcsolat.",
      "code": "g.db = kapcsolat",
      "note": "A teardown_appcontext kezelő lezárhatja a kapcsolatot a kérés végén, hibás feldolgozás után is."
    }
  ],
  "php-api": [
    {
      "title": "Kérés metódusának olvasása",
      "intro": "Az azonos útvonalra küldött GET és POST eltérő műveleteket jelölhet. A PHP a metódust a szerverkörnyezetben adja át.",
      "code": "$metodus = $_SERVER['REQUEST_METHOD'];",
      "note": "A végpont a metódus alapján választhat olvasást vagy létrehozást, és az ismeretlen műveletre 405 választ adhat."
    },
    {
      "title": "Hibás JSON elkülönítése",
      "intro": "A JSON_THROW_ON_ERROR lehetővé teszi, hogy a szintaktikailag hibás kérés külön hibaágra kerüljön.",
      "code": "$adat = json_decode($torzs, true, 512, JSON_THROW_ON_ERROR);",
      "note": "A JsonException kezelője 400 státuszt küldhet. A sikeres dekódolás után még a mezők típusát is ellenőrizni kell."
    },
    {
      "title": "Paraméterezett adatlekérés",
      "intro": "A PDO előkészített lekérdezése külön továbbítja az SQL szerkezetét és a keresett értéket. Az értéket ugyanazon a helyen később másik azonosítóra cserélheted.",
      "code": "$q = $pdo->prepare('SELECT nev FROM ugyfel WHERE id = ?'); $q->execute([$id]);",
      "note": "A helyőrző adatértékhez használható. A lekérdezett tábla neve a lekérdezés rögzített része."
    }
  ],
  "security-lab": [
    {
      "title": "Mintaadat eredete",
      "intro": "Egy védelmi ellenőrzés eredménye csak akkor ismételhető meg, ha ismert a bemenet. Helyi, mesterséges adathoz elég egy verzióazonosító.",
      "code": "minta = {\"verzio\": 1, \"azonosito\": \"teszt-01\"}",
      "note": "A jelentésben a minta verziója összeköti a megfigyelést a használt bemenettel."
    },
    {
      "title": "Elfogadási és elutasítási pár",
      "intro": "Ugyanazt a védelmi szabályt két oldalról vizsgálhatod. Ha a minták csak egy mezőben térnek el, a döntés oka jól elkülöníthető.",
      "code": "megengedett = [\"olvasas\"]; kert = \"iras\"",
      "note": "A vizsgált művelet hiányzik az engedélyezett listából. Az olvasásra módosított minta az ellenkező kimenetet ellenőrzi."
    },
    {
      "title": "Visszaállított adat épsége",
      "intro": "A helyreállítás ellenőrzéséhez korábban, megbízhatóan rögzített ellenőrző érték szükséges. Egy frissen kiszámított kivonat önmagában csak az aktuális állapotot írja le.",
      "code": "egyezik = visszaallitott_kivonat == vart_kivonat",
      "note": "Az egyezés az adott bájtokra vonatkozik. Az alkalmazás működését külön megnyitási próbával lehet ellenőrizni."
    }
  ],
  "c": [
    {
      "title": "Karakterlánc lezárása",
      "intro": "C-ben a karakterláncot nulla értékű bájt zárja. A tároláshoz ennek is helyet kell hagyni.",
      "code": "char kod[] = \"ABC\";",
      "note": "A tömb négy bájtos. A három látható karakter után a lezáró bájt áll."
    },
    {
      "title": "Tömbhossz és függvényparaméter",
      "intro": "A tömb elemeinek száma ott számolható ki a sizeof alapján, ahol maga a tömb látható. A függvény tömbparamétere már mutatóként viselkedik.",
      "code": "size_t darab = sizeof ertekek / sizeof ertekek[0];",
      "note": "A tényleges tömb mellett kiszámolt darabszámot külön paraméterként lehet átadni a feldolgozó függvénynek."
    },
    {
      "title": "Dinamikus memória tulajdonosa",
      "intro": "Dinamikus tömbnél a tároló a létrehozó blokk végétől függetlenül él. A tulajdonos felel azért, hogy az utolsó használat után egyszer felszabadítsa.",
      "code": "int *meres = malloc(10 * sizeof *meres);",
      "note": "A stdlib.h függvénye sikertelenségkor nullmutatót ad. Siker esetén az elemeket olvasás előtt inicializálni kell, végül free(meres) zárja az élettartamot."
    }
  ],
  "java": [
    {
      "title": "Szöveg tartalmának összehasonlítása",
      "intro": "A String objektumoknál az equals a karakterek tartalmát hasonlítja össze. A referenciaazonosság más kérdés.",
      "code": "boolean kesz = \"kész\".equals(allapot);",
      "note": "A kifejezés akkor is biztonságosan hamisat ad, ha az allapot null."
    },
    {
      "title": "Változtathatatlan lista",
      "intro": "A List.of olyan listát hoz létre, amelynek a szerkezete utólag nem módosítható. Rövid, állandó választék tárolására alkalmas.",
      "code": "var napok = List.of(\"hétfő\", \"kedd\");",
      "note": "A meglévő lista olvasható és bejárható. A hozzáadás ezen a listán UnsupportedOperationException kivételt okoz."
    },
    {
      "title": "Erőforrás lezárása kivételnél",
      "intro": "A try-with-resources automatikusan lezárja az AutoCloseable erőforrást. Ez nagy fájl folyamatos olvasásánál is alkalmazható.",
      "code": "try (var sorok = Files.lines(utvonal)) { darab = sorok.count(); }",
      "note": "A stream a blokk végén akkor is bezárul, ha a számlálás közben hiba lép fel."
    }
  ]
};

  const excerpts = {
  "html-1": {
    "0": "<h1>Szia, világ!</h1>\n<p>Most tanulok HTML-t.</p>"
  },
  "html-b-1": {
    "0": "<head>\n  <meta charset=\"utf-8\">\n  <title>Oldal</title>\n</head>"
  },
  "nodejs-2": {
    "0": "res.writeHead(200, { \"Content-Type\": \"application/json; charset=utf-8\" });\nres.end(JSON.stringify({ uzenet: \"Szia!\" }));"
  },
  "nodejs-6": {
    "0": "app.get(\"/api/leckek\", (req, res) => {\n  res.json([{ id: 1, cim: \"Első lecke\" }]);\n});"
  },
  "nodejs-api-1": {
    "1": "app.get(\"/api/leckek\", (req, res) => res.json(leckek));"
  },
  "nodejs-api-3": {
    "2": "const leckek = require(\"./routes/leckek\");\napp.use(\"/api/leckek\", leckek);"
  },
  "nodejs-api-4": {
    "1": "const port = Number(process.env.PORT ?? 3000);\nif (!Number.isInteger(port) || port < 1 || port > 65535) {\n  throw new Error(\"Érvénytelen port\");\n}"
  },
  "c-1": {
    "0": "printf(\"Szia!\\n\");"
  },
  "c-2": {
    "0": "int darab = 3;\nint ar = 250;\nint osszeg = darab * ar;\nprintf(\"%d\\n\", osszeg);"
  },
  "c-3": {
    "0": "int fok = 30;\nif (fok >= 30) {\n    printf(\"Meleg\\n\");\n} else {\n    printf(\"Rendben\\n\");\n}"
  },
  "c-4": {
    "0": "for (int i = 1; i <= 3; i++) {\n    printf(\"%d.\\n\", i);\n}"
  },
  "c-5": {
    "0": "int meres[3] = {18, 21, 24};\nint osszeg = 0;\nfor (int i = 0; i < 3; i++) {\n    osszeg += meres[i];\n}\nprintf(\"%d\\n\", osszeg);"
  },
  "c-6": {
    "0": "int nagyobb(int a, int b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}"
  },
  "c-muhely-20261125": {
    "0": "char s[] = \"alma\";\nint i = 0;\nwhile (s[i] != 0) {\n    i++;\n}\nprintf(\"%d\\n\", i);"
  },
  "java-1": {
    "0": "System.out.println(\"Eredmények\");\nSystem.out.println(\"Első forduló\");"
  },
  "java-2": {
    "0": "int elso = 8;\nint masodik = 9;\ndouble atlag = (elso + masodik) / 2.0;\nSystem.out.println(atlag);"
  },
  "java-3": {
    "0": "int pont = 10;\nif (pont >= 10) {\n    System.out.println(\"Döntős\");\n} else {\n    System.out.println(\"Selejtező\");\n}"
  },
  "java-4": {
    "0": "int[] fordulok = {8, 9, 10};\nint osszeg = 0;\nfor (int pont : fordulok) {\n    osszeg += pont;\n}\nSystem.out.println(osszeg);"
  },
  "java-5": {
    "0": "static int jutalom(int pont) {\n    return pont >= 10 ? pont + 2 : pont;\n}"
  },
  "java-6": {
    "0": "java.util.ArrayList<String> nevek = new java.util.ArrayList<>();\nnevek.add(\"Anna\");\nnevek.add(\"Bori\");\nSystem.out.println(nevek.get(0));\nSystem.out.println(nevek.size());"
  },
  "java-7": {
    "0": "static class Jatekos {\n    final String nev;\n    int pont;\n    Jatekos(String nev) { this.nev = nev; }\n    void szerez(int mennyi) { pont += mennyi; }\n}"
  }
};
  function shortenExamples(lessons) {
    for (const l of lessons) {
      const edits = excerpts[l.id];
      if (!edits) continue;
      const snippets = l.snippets?.length ? l.snippets : [{code: l.code}];
      l.snippets = snippets.map((snippet, index) => edits[index] ? {
        ...snippet, label: 'Példarészlet', code: edits[index]
      } : snippet);
      l.code = l.snippets[0].code;
    }
  }
  for (const course of [...window.COURSES, ...Object.values(ka.extraCourses)]) shortenExamples(course.lessons);
  for (const lessons of Object.values(ka.extraLessons)) shortenExamples(lessons);

  function brief(slug, row, index) {
    const [title, goal, fields, , unit, trial] = row;
    if (slug === 'terminal') {
      const [title, , expected] = ka.parancsProjektek[index];
      return {title, goal: 'Írj Bash-parancsfájlt egy saját, üres gyakorlómappában.', checks: [expected]};
    }
    if (['html', 'css'].includes(slug) && ka.feluletiProjektek[index]) {
      const [title, goal, , , check] = ka.feluletiProjektek[index];
      return {title, goal, checks: [check, 'A felület keskeny ablakban is olvasható és kezelhető legyen.']};
    }
    if (['security', 'security-lab'].includes(slug)) {
      const {title, field, accepted, rejected} = ka.vedelmiMintak[index];
      return {title, goal: 'Írj helyi ellenőrzést a következő mezőhöz: ' + field + '.',
        checks: ['Elfogadott minta: ' + accepted, 'Elutasított minta: ' + rejected]};
    }
    const [value, expected] = trial.split(',');
    return {title, goal, checks: ['Kiinduló adatok: ' + fields.split(',').join(', ') + '.',
      'Ha ' + fields.split('=')[0] + ' = ' + value + ', a többi adat pedig változatlan, a várt eredmény ' + expected + ' ' + unit + '.']};
  }
  for (const [slug, rows] of Object.entries(topics)) {
    const all = ka.extraLessons[slug];
    const old = all.filter(l => /-(adat|felulet|nezet|jelentes|folyam|kontroll)-\d+-\d+$/.test(l.id));
    const projects = ka.projektSorok.map((row, i) => ({
      ...brief(slug, row, i), id: slug + '-program-' + (i + 1), level: levels[Math.floor(i / 30)]
    }));
    for (let i = 0; i < old.length; i += 10) {
      const batch = old.slice(i, i + 10), first = batch[0];
      const title = first.title.split(' – ')[0];
      projects.push({id: first.id, level: levels[2], title,
        goal: first.overview, checks: batch.map(l => l.title.slice(title.length + 3) + ' — ' + l.exercise.at(-1))});
      for (const l of batch) ka.lessonAliases[slug + '/' + l.id] = slug + '/' + first.id;
    }
    ka.practice[slug] = projects;
    const lessons = all.filter(l => !old.includes(l)).concat(rows.map((t, i) => ({
      id: slug + '-fogalom-' + (i + 1), title: t.title, level: levels[i], minutes: 5,
      overview: t.intro, concepts: [], code: t.code,
      snippets: [{label: 'Példarészlet', code: t.code, usage: t.note}], exercise: []
    })));
    ka.extraLessons[slug] = levels.flatMap(level => lessons.filter(l => l.level === level));
  }
})();
