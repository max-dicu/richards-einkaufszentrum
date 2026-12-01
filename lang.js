'use strict';
// Richards Einkaufszentrum: Sprachen + Sprachwahl als Preisschilder im flackernden Supermarkt (VHS-Look)
(function () {
  if (!window.LangKit) return;
  const data = `· GEÖFFNET SEIT 1998 · GESCHLOSSEN NIE ·|· OPEN SINCE 1998 · CLOSED NEVER ·|· DESCHIS DIN 1998 · ÎNCHIS NICIODATĂ ·|· ОТВОРЕНО ОТ 1998 · ЗАТВОРЕНО НИКОГА ·|· 1998'DEN BERİ AÇIK · ASLA KAPANMAZ ·|· ОТКРЫТО С 1998 · ЗАКРЫТО НИКОГДА ·
LEICHT|EASY|UȘOR|ЛЕСНО|KOLAY|ЛЕГКО
NORMAL|NORMAL|NORMAL|НОРМАЛНО|NORMAL|НОРМАЛЬНО
SCHWER|HARD|GREU|ТРУДНО|ZOR|СЛОЖНО
ALBTRAUM|NIGHTMARE|COȘMAR|КОШМАР|KABUS|КОШМАР
ENDLOS|ENDLESS|INFINIT|БЕЗКРАЙНО|SONSUZ|БЕСКОНЕЧНО
6 Minuten Schicht. Ruslan schläft anfangs. Abteilungen werden angezeigt.|6-minute shift. Ruslan sleeps at first. Departments are shown.|Tură de 6 minute. Ruslan doarme la început. Raioanele sunt afișate.|6-минутна смяна. Руслан първо спи. Отделите се показват.|6 dakikalık vardiya. Ruslan başta uyuyor. Reyonlar gösterilir.|Смена 6 минут. Руслан сначала спит. Отделы подписаны.
8 Minuten. Ruslan ist wach. Die wahre Carolina hört dich. Bernhard hat Hunger.|8 minutes. Ruslan is awake. The True Carolina hears you. Bernhard is hungry.|8 minute. Ruslan e treaz. Adevărata Carolina te aude. Bernhard e flămând.|8 минути. Руслан е буден. Истинската Каролина те чува. Бернхард е гладен.|8 dakika. Ruslan uyanık. Gerçek Carolina seni duyuyor. Bernhard aç.|8 минут. Руслан не спит. Настоящая Каролина слышит тебя. Бернхард голоден.
10 Minuten. Wütende Kunden schlagen zu. Carolina hört besser.|10 minutes. Angry customers hit back. Carolina hears better.|10 minute. Clienții furioși lovesc. Carolina aude mai bine.|10 минути. Ядосаните клиенти удрят. Каролина чува по-добре.|10 dakika. Kızgın müşteriler vuruyor. Carolina daha iyi duyuyor.|10 минут. Злые покупатели бьют. Каролина слышит лучше.
12 Minuten. Zwei Puppen. Bernhard kommt früh. Kein Erbarmen.|12 minutes. Two dolls. Bernhard comes early. No mercy.|12 minute. Două păpuși. Bernhard vine devreme. Fără milă.|12 минути. Две кукли. Бернхард идва рано. Без милост.|12 dakika. İki manken. Bernhard erken geliyor. Merhamet yok.|12 минут. Две куклы. Бернхард приходит рано. Без пощады.
Kein Ende. Es wird immer schlimmer. Wie lange überlebst du?|No end. It keeps getting worse. How long will you survive?|Fără sfârșit. Devine tot mai rău. Cât rezişti?|Без край. Става все по-зле. Колко ще оцелееш?|Sonu yok. Gittikçe kötüleşiyor. Ne kadar dayanırsın?|Конца нет. Становится всё хуже. Сколько ты продержишься?
Geschafft ✓|Done ✓|Reușit ✓|Готово ✓|Başarıldı ✓|Пройдено ✓
Bestzeit|Best time|Cel mai bun timp|Най-добро време|En iyi süre|Лучшее время
Rekord|Record|Record|Рекорд|Rekor|Рекорд
Pkt|pts|pct|т.|puan|очк.
PKT|PTS|PCT|Т.|PUAN|ОЧК.
eingeräumt|stocked|aranjate|подредени|dizildi|разложено
MITARBEITERAKTE #0001 – RICHARD|EMPLOYEE FILE #0001 – RICHARD|DOSAR ANGAJAT #0001 – RICHARD|ДОСИЕ НА СЛУЖИТЕЛ #0001 – РИЧАРД|ÇALIŞAN DOSYASI #0001 – RICHARD|ЛИЧНОЕ ДЕЛО #0001 – РИЧАРД
Herkunft: halb Ukrainer, halb Israeli|Origin: half Ukrainian, half Israeli|Origine: jumătate ucrainean, jumătate israelian|Произход: наполовина украинец, наполовина израелец|Köken: yarı Ukraynalı, yarı İsrailli|Происхождение: наполовину украинец, наполовину израильтянин
Mag: Borschtsch, Hummus und Netanjahu|Likes: borscht, hummus and Netanyahu|Îi place: borș, humus și Netanyahu|Харесва: борш, хумус и Нетаняху|Sever: borş, humus ve Netanyahu|Любит: борщ, хумус и Нетаньяху
Position: Nachtschicht, Regale einräumen · seit 1998|Position: night shift, stocking shelves · since 1998|Funcție: tura de noapte, aranjat rafturi · din 1998|Длъжност: нощна смяна, подреждане на рафтове · от 1998|Görev: gece vardiyası, raf dizme · 1998'den beri|Должность: ночная смена, раскладка товара · с 1998
Er erinnert sich nicht an 1999.|He doesn't remember 1999.|Nu-și amintește de 1999.|Не помни 1999.|1999'u hatırlamıyor.|Он не помнит 1999-й.
Vermerk: Mitarbeiter darf die Filiale nicht verlassen.|Note: employee may not leave the store.|Notă: angajatul nu are voie să părăsească magazinul.|Бележка: служителят не може да напуска магазина.|Not: çalışan mağazadan ayrılamaz.|Пометка: сотруднику запрещено покидать магазин.
WASD laufen · Maus umsehen · SHIFT rennen · E benutzen (gedrückt halten) · Q ablegen · F Taschenlampe · Kartons von der Palette holen und ins leere Regal räumen · An Kasse 2 bist du kurz sicher · Kopfhörer empfohlen.|WASD walk · mouse look · SHIFT run · E use (hold) · Q drop · F flashlight · take boxes from the pallet and fill the empty shelf · at checkout 2 you are safe for a while · headphones recommended.|WASD mers · mouse privire · SHIFT alergare · E folosește (ține apăsat) · Q lasă jos · F lanternă · ia cutii de pe palet și umple raftul gol · la casa 2 ești în siguranță puțin · se recomandă căști.|WASD ходене · мишка оглеждане · SHIFT бягане · E използвай (задръж) · Q остави · F фенер · вземи кашони от палета и напълни празния рафт · на каса 2 си в безопасност за малко · препоръчват се слушалки.|WASD yürü · fare bak · SHIFT koş · E kullan (basılı tut) · Q bırak · F fener · paletten koli al ve boş rafı doldur · 2 numaralı kasada kısa süre güvendesin · kulaklık önerilir.|WASD ходьба · мышь обзор · SHIFT бег · E использовать (удерживать) · Q бросить · F фонарик · бери коробки с палеты и заполняй пустую полку · у кассы 2 ты ненадолго в безопасности · лучше в наушниках.
VERSTAND|SANITY|MINTE|РАЗУМ|AKIL|РАССУДОК
AUSDAUER|STAMINA|REZISTENȚĂ|ИЗДРЪЖЛИВОСТ|DAYANIKLILIK|ВЫНОСЛИВОСТЬ
TASCHENLAMPE|FLASHLIGHT|LANTERNĂ|ФЕНЕР|FENER|ФОНАРИК
LEICHT|EASY|UȘOR|ЛЕСНО|KOLAY|ЛЕГКО
PAUSE|PAUSE|PAUZĂ|ПАУЗА|DURAKLATILDI|ПАУЗА
Klicken zum Weiterspielen|Click to continue|Click pentru a continua|Кликни, за да продължиш|Devam etmek için tıkla|Нажми, чтобы продолжить
WEITER|CONTINUE|CONTINUĂ|НАПРЕД|DEVAM|ДАЛЬШЕ
MENÜ|MENU|MENIU|МЕНЮ|MENÜ|МЕНЮ
NOCHMAL|AGAIN|DIN NOU|ОТНОВО|TEKRAR|ЕЩЁ РАЗ
22:00 Uhr. Nachtschicht.|10 p.m. Night shift.|Ora 22:00. Tura de noapte.|22:00 ч. Нощна смяна.|Saat 22:00. Gece vardiyası.|22:00. Ночная смена.
Die Türen schließen sich hinter dir, Richard.|The doors close behind you, Richard.|Ușile se închid în urma ta, Richard.|Вратите се затварят зад теб, Ричард.|Kapılar arkandan kapanıyor, Richard.|Двери закрываются за тобой, Ричард.
Räum die Regale ein. Der Laden ist größer, als er sein dürfte.|Stock the shelves. The store is bigger than it should be.|Aranjează rafturile. Magazinul e mai mare decât ar trebui.|Подреди рафтовете. Магазинът е по-голям, отколкото трябва.|Rafları doldur. Mağaza olması gerekenden büyük.|Разложи товар. Магазин больше, чем должен быть.
An Kasse 2 bist du sicher. Eine Weile.|At checkout 2 you are safe. For a while.|La casa 2 ești în siguranță. O vreme.|На каса 2 си в безопасност. За известно време.|2 numaralı kasada güvendesin. Bir süre.|У кассы 2 ты в безопасности. Какое-то время.
Und wenn Ruslan lächelt —|And when Ruslan smiles —|Și când Ruslan zâmbește —|И когато Руслан се усмихне —|Ve Ruslan gülümsediğinde —|А когда Руслан улыбнётся —
LAUF.|RUN.|FUGI.|БЯГАЙ.|KOŞ.|БЕГИ.
Aufheben|Pick up|Ridică|Вдигни|Al|Поднять
Karton nehmen|Take box|Ia cutia|Вземи кашон|Koli al|Взять коробку
Einräumen|Stock|Aranjează|Подреди|Diz|Разложить
Einsortieren|Sort in|Sortează|Сортирай|Yerleştir|Разложить
Sicherungen wechseln (halten)|Change fuses (hold)|Schimbă siguranțele (ține)|Смени бушоните (задръж)|Sigortaları değiştir (basılı tut)|Заменить предохранители (удерживать)
Kühlraum-Tür schließen (halten)|Close cold room door (hold)|Închide ușa camerei frigorifice (ține)|Затвори вратата на хладилната камера (задръж)|Soğuk oda kapısını kapat (basılı tut)|Закрыть дверь холодильника (удерживать)
Telefon abheben|Answer phone|Răspunde la telefon|Вдигни телефона|Telefonu aç|Ответить на звонок
Pusha antworten|Answer Pusha|Răspunde-i lui Pusha|Отговори на Пуша|Pusha'ya cevap ver|Ответить Пуше
Kind ansprechen|Talk to the child|Vorbește cu copilul|Заговори детето|Çocukla konuş|Заговорить с ребёнком
Blut aufwischen (halten)|Mop up blood (hold)|Șterge sângele (ține)|Избърши кръвта (задръж)|Kanı sil (basılı tut)|Вытереть кровь (удерживать)
Kaffee trinken (halten)|Drink coffee (hold)|Bea cafea (ține)|Пий кафе (задръж)|Kahve iç (basılı tut)|Выпить кофе (удерживать)
Batterien wechseln (halten)|Change batteries (hold)|Schimbă bateriile (ține)|Смени батериите (задръж)|Pilleri değiştir (basılı tut)|Заменить батарейки (удерживать)
Ausgang|Exit|Ieșire|Изход|Çıkış|Выход
Gang|Aisle|Culoar|Пътека|Koridor|Проход
Abschnitt|Section|Secțiunea|Секция|Bölüm|Секция
WARE HOLEN · PALETTE|GET STOCK · PALLET|IA MARFĂ · PALET|ВЗЕМИ СТОКА · ПАЛЕТ|MAL AL · PALET|ВЗЯТЬ ТОВАР · ПАЛЕТА
GANG|AISLE|CULOAR|ПЪТЕКА|KORİDOR|ПРОХОД
ABSCHNITT|SECTION|SECȚIUNEA|СЕКЦИЯ|BÖLÜM|СЕКЦИЯ
[Q] ablegen|[Q] drop|[Q] lasă|[Q] остави|[Q] bırak|[Q] бросить
KONSERVEN|CANNED FOOD|CONSERVE|КОНСЕРВИ|KONSERVE|КОНСЕРВЫ
FLEISCH|MEAT|CARNE|МЕСО|ET|МЯСО
MILCHPRODUKTE|DAIRY|LACTATE|МЛЕЧНИ|SÜT ÜRÜNLERİ|МОЛОЧНОЕ
SPIELWAREN|TOYS|JUCĂRII|ИГРАЧКИ|OYUNCAK|ИГРУШКИ
DROGERIE|DRUGSTORE|DROGHERIE|ДРОГЕРИЯ|KOZMETİK|БЫТОВАЯ ХИМИЯ
TIEFKÜHL|FROZEN|CONGELATE|ЗАМРАЗЕНИ|DONDURULMUŞ|ЗАМОРОЗКА
BERNHARD SAUGT – brich die Sicht! LAUF!|BERNHARD IS SUCKING – break line of sight! RUN!|BERNHARD SUGE – rupe linia vizuală! FUGI!|БЕРНХАРД СМУЧЕ – прекъсни видимостта! БЯГАЙ!|BERNHARD EMİYOR – görüşü kes! KOŞ!|БЕРНХАРД ВСАСЫВАЕТ – уйди из виду! БЕГИ!
Bernhard der Verschlucker ist in der Nähe|Bernhard the Swallower is nearby|Bernhard Înghițitorul e aproape|Бернхард Поглъщача е наблизо|Yutucu Bernhard yakında|Бернхард Глотатель рядом
Die wahre Carolina hört dich – NICHT RENNEN|The True Carolina hears you – DON'T RUN|Adevărata Carolina te aude – NU ALERGA|Истинската Каролина те чува – НЕ ТИЧАЙ|Gerçek Carolina seni duyuyor – KOŞMA|Настоящая Каролина слышит тебя – НЕ БЕГИ
Masik verrät dich an Ruslan – leuchte ihn an!|Masik is betraying you to Ruslan – shine your light on him!|Masik te trădează lui Ruslan – luminează-l!|Масик те издава на Руслан – освети го!|Masik seni Ruslan'a ele veriyor – ona ışık tut!|Масик выдаёт тебя Руслану – посвети на него!
STROMAUSFALL – Sicherungskasten im Lager|POWER CUT – fuse box in the storeroom|PANĂ DE CURENT – tabloul electric din depozit|ТОКЪТ СПРЯ – таблото е в склада|ELEKTRİK KESİNTİSİ – sigorta kutusu depoda|ОТКЛЮЧЕНИЕ – щиток на складе
Nina kehrt – geh ihr aus dem Weg|Nina is sweeping – get out of her way|Nina mătură – ferește-te din calea ei|Нина мете – махни се от пътя ѝ|Nina süpürüyor – yolundan çekil|Нина подметает – уйди с дороги
Batterien holen – Gang 5 hinten|Get batteries – back of aisle 5|Ia baterii – capătul culoarului 5|Вземи батерии – в дъното на пътека 5|Pil al – 5. koridorun sonu|Взять батарейки – конец прохода 5
Kaffee im Lager trinken|Drink coffee in the storeroom|Bea cafea în depozit|Пий кафе в склада|Depoda kahve iç|Выпить кофе на складе
Verlorenes Kind finden|Find the lost child|Găsește copilul pierdut|Намери изгубеното дете|Kayıp çocuğu bul|Найти потерявшегося ребёнка
Auf dem roten Kreuz stillstehen|Stand still on the red cross|Stai nemișcat pe crucea roșie|Стой неподвижно на червения кръст|Kırmızı çarpının üstünde kıpırdama|Стой неподвижно на красном кресте
Herumliegende Ware einräumen|Put away loose goods|Aranjează marfa împrăștiată|Подреди разпилената стока|Etrafta kalan malları yerleştir|Разложить валяющийся товар
Blut aufwischen|Mop up blood|Șterge sângele|Избърши кръвта|Kanı sil|Вытереть кровь
Regale auffüllen:|Fill shelves:|Umple rafturile:|Напълни рафтовете:|Rafları doldur:|Заполнить полки:
leer|empty|goale|празни|boş|пустых
Karton zu|box to|cutie la|кашон до|koli:|коробку в
Karton von einer Palette holen|get a box from a pallet|ia o cutie de pe un palet|вземи кашон от палет|bir paletten koli al|возьми коробку с палеты
Kühlraum-Tür schließen (Lager)|Close the cold room door (storeroom)|Închide ușa camerei frigorifice (depozit)|Затвори вратата на хладилната камера (склад)|Soğuk oda kapısını kapat (depo)|Закрыть дверь холодильника (склад)
Telefon klingelt – Information|Phone ringing – information desk|Sună telefonul – informații|Телефонът звъни – информация|Telefon çalıyor – danışma|Звонит телефон – справочная
Pusha hat Fragen – Information|Pusha has questions – information desk|Pusha are întrebări – informații|Пуша има въпроси – информация|Pusha'nın soruları var – danışma|У Пуши вопросы – справочная
SICHER an Kasse 2 – noch|SAFE at checkout 2 –|ÎN SIGURANȚĂ la casa 2 – încă|В БЕЗОПАСНОСТ на каса 2 – още|2. kasada GÜVENDE – kalan|В БЕЗОПАСНОСТИ у кассы 2 – ещё
Die Kasse schützt dich nicht mehr|The checkout no longer protects you|Casa nu te mai protejează|Касата вече не те пази|Kasa artık seni korumuyor|Касса больше тебя не защищает
DIE KASSE SCHÜTZT NICHT MEHR|THE CHECKOUT NO LONGER PROTECTS YOU|CASA NU TE MAI PROTEJEAZĂ|КАСАТА ВЕЧЕ НЕ ТЕ ПАЗИ|KASA ARTIK KORUMUYOR|КАССА БОЛЬШЕ НЕ ЗАЩИЩАЕТ
ES HAT DICH GEFUNDEN|IT FOUND YOU|TE-A GĂSIT|НАМЕРИ ТЕ|SENİ BULDU|ОНО НАШЛО ТЕБЯ
ETWAS IST HERAUSGEKOMMEN|SOMETHING GOT OUT|CEVA A IEȘIT|НЕЩО ИЗЛЕЗЕ|BİR ŞEY DIŞARI ÇIKTI|ЧТО-ТО ВЫБРАЛОСЬ
FALSCH|WRONG|GREȘIT|ГРЕШНО|YANLIŞ|НЕВЕРНО
FALSCHE ABTEILUNG|WRONG DEPARTMENT|RAION GREȘIT|ГРЕШЕН ОТДЕЛ|YANLIŞ REYON|НЕ ТОТ ОТДЕЛ
MASIK SCHÜTZT DICH|MASIK PROTECTS YOU|MASIK TE PROTEJEAZĂ|МАСИК ТЕ ПАЗИ|MASIK SENİ KORUYOR|МАСИК ЗАЩИЩАЕТ ТЕБЯ
MASIKS SCHUTZ|MASIK'S PROTECTION|PROTECȚIA LUI MASIK|ЗАЩИТАТА НА МАСИК|MASIK'İN KORUMASI|ЗАЩИТА МАСИКА
STROM WIEDER DA|POWER IS BACK|CURENTUL A REVENIT|ТОКЪТ СЕ ВЪРНА|ELEKTRİK GELDİ|СВЕТ ВЕРНУЛСЯ
STROMAUSFALL|POWER CUT|PANĂ DE CURENT|ТОКЪТ СПРЯ|ELEKTRİK KESİNTİSİ|ОТКЛЮЧЕНИЕ СВЕТА
EINGERÄUMT|STOCKED|ARANJAT|ПОДРЕДЕНО|DİZİLDİ|РАЗЛОЖЕНО
Durchsage|Announcement|Anunț|Съобщение|Anons|Объявление
Telefon|Phone|Telefon|Телефон|Telefon|Телефон
Kunde|Customer|Client|Клиент|Müşteri|Покупатель
Kind|Child|Copil|Дете|Çocuk|Ребёнок
Aus Bernhards Bauch|From Bernhard's belly|Din burta lui Bernhard|От корема на Бернхард|Bernhard'ın karnından|Из живота Бернхарда
Willkommen zur Nachtschicht, Richard. Die Filiale schließt nie.|Welcome to the night shift, Richard. The store never closes.|Bun venit la tura de noapte, Richard. Magazinul nu se închide niciodată.|Добре дошъл на нощната смяна, Ричард. Магазинът никога не затваря.|Gece vardiyasına hoş geldin, Richard. Mağaza asla kapanmaz.|Добро пожаловать в ночную смену, Ричард. Магазин никогда не закрывается.
Achtung. Bernhard der Verschlucker hat wieder Hunger. Bitte halten Sie Abstand zu seinem Bauch.|Attention. Bernhard the Swallower is hungry again. Please keep away from his belly.|Atenție. Bernhard Înghițitorul e iar flămând. Vă rugăm, păstrați distanța de burta lui.|Внимание. Бернхард Поглъщача отново е гладен. Моля, пазете разстояние от корема му.|Dikkat. Yutucu Bernhard yine aç. Lütfen karnından uzak durun.|Внимание. Бернхард Глотатель снова голоден. Держитесь подальше от его живота.
Etwas Riesiges atmet EIN.|Something huge breathes IN.|Ceva uriaș INSPIRĂ.|Нещо огромно ВДИШВА.|Devasa bir şey nefes ALIYOR.|Что-то огромное ВДЫХАЕТ.
Irgendwo atmet etwas sehr Großes ein.|Somewhere, something very big breathes in.|Undeva, ceva foarte mare inspiră.|Някъде нещо много голямо вдишва.|Bir yerde çok büyük bir şey nefes alıyor.|Где-то вдыхает что-то очень большое.
Die Batterie ist leer.|The battery is empty.|Bateria e descărcată.|Батерията е празна.|Pil bitti.|Батарейка села.
Richard bekommt keine Luft mehr.|Richard is out of breath.|Richard nu mai are aer.|Ричард остана без дъх.|Richard nefes alamıyor.|Ричард задыхается.
Irgendwo im Lager quietscht eine schwere Tür.|Somewhere in the storeroom a heavy door creaks.|Undeva în depozit scârțâie o ușă grea.|Някъде в склада скърца тежка врата.|Depoda bir yerde ağır bir kapı gıcırdıyor.|Где-то на складе скрипит тяжёлая дверь.
Du hörst etwas Nasses auf die Fliesen tropfen.|You hear something wet dripping onto the tiles.|Auzi ceva ud picurând pe gresie.|Чуваш нещо мокро да капе по плочките.|Fayanslara ıslak bir şeyin damladığını duyuyorsun.|Ты слышишь, как что-то мокрое капает на плитку.
Verschlossen. Von außen klopft jemand. Im Takt deines Herzens.|Locked. Someone is knocking outside. In time with your heart.|Încuiat. Cineva bate din afară. În ritmul inimii tale.|Заключено. Някой чука отвън. В ритъма на сърцето ти.|Kilitli. Dışarıdan biri kapıyı çalıyor. Kalbinin ritminde.|Заперто. Снаружи кто-то стучит. В такт твоему сердцу.
PUSHA FRAGT|PUSHA ASKS|PUSHA ÎNTREABĂ|ПУША ПИТА|PUSHA SORUYOR|ПУША СПРАШИВАЕТ
Antworte mit 1, 2 oder 3|Answer with 1, 2 or 3|Răspunde cu 1, 2 sau 3|Отговори с 1, 2 или 3|1, 2 veya 3 ile cevap ver|Отвечай 1, 2 или 3
DU BIST GESTORBEN|YOU DIED|AI MURIT|ТИ УМРЯ|ÖLDÜN|ТЫ УМЕР
BERNHARD HAT DICH VERSCHLUCKT|BERNHARD SWALLOWED YOU|BERNHARD TE-A ÎNGHIȚIT|БЕРНХАРД ТЕ ПОГЛЪЩНА|BERNHARD SENİ YUTTU|БЕРНХАРД ПРОГЛОТИЛ ТЕБЯ
RUSLAN HAT DICH GEFUNDEN|RUSLAN FOUND YOU|RUSLAN TE-A GĂSIT|РУСЛАН ТЕ НАМЕРИ|RUSLAN SENİ BULDU|РУСЛАН НАШЁЛ ТЕБЯ
DIE WAHRE CAROLINA HAT DICH GEHÖRT|THE TRUE CAROLINA HEARD YOU|ADEVĂRATA CAROLINA TE-A AUZIT|ИСТИНСКАТА КАРОЛИНА ТЕ ЧУ|GERÇEK CAROLINA SENİ DUYDU|НАСТОЯЩАЯ КАРОЛИНА УСЛЫШАЛА ТЕБЯ
DEIN VERSTAND IST ZERBROCHEN|YOUR MIND HAS BROKEN|MINTEA TA S-A FRÂNT|РАЗУМЪТ ТИ СЕ СЧУПИ|AKLIN PARAMPARÇA OLDU|ТВОЙ РАССУДОК СЛОМАЛСЯ
06:00 – SCHICHT BEENDET|06:00 – SHIFT OVER|06:00 – TURĂ ÎNCHEIATĂ|06:00 – СМЯНАТА СВЪРШИ|06:00 – VARDİYA BİTTİ|06:00 – СМЕНА ОКОНЧЕНА
Überlebt:|Survived:|Supraviețuit:|Оцеля:|Hayatta kalma:|Выжил:
Eingeräumt:|Stocked:|Aranjat:|Подредени:|Dizildi:|Разложено:
Punkte:|Points:|Puncte:|Точки:|Puan:|Очки:
Kartons|boxes|cutii|кашона|koli|коробок
BRING ES HIN|TAKE IT TO|DU-L LA|ЗАНЕСИ ГО|ŞURAYA GÖTÜR|ОТНЕСИ В
FLIEH ZU KASSE 2|RUN TO CHECKOUT 2|FUGI LA CASA 2|БЯГАЙ КЪМ КАСА 2|KASA 2'YE KAÇ|БЕГИ К КАССЕ 2
INFORMATION · PUSHA|INFORMATION · PUSHA|INFORMAȚII · PUSHA|ИНФОРМАЦИЯ · ПУША|DANIŞMA · PUSHA|ИНФОРМАЦИЯ · ПУША
KASSE 2 · KUNDE WARTET|CHECKOUT 2 · CUSTOMER WAITING|CASA 2 · UN CLIENT AȘTEAPTĂ|КАСА 2 · КЛИЕНТ ЧАКА|KASA 2 · MÜŞTERİ BEKLİYOR|КАССА 2 · ЖДЁТ ПОКУПАТЕЛЬ
PUSHA JAGT DICH – lauf zu Kasse 2!|PUSHA IS HUNTING YOU – run to checkout 2!|PUSHA TE VÂNEAZĂ – fugi la casa 2!|ПУША ТЕ ЛОВИ – бягай към каса 2!|PUSHA SENİ AVLIYOR – kasa 2'ye koş!|ПУША ОХОТИТСЯ НА ТЕБЯ – беги к кассе 2!
PUSHA JAGT DICH|PUSHA IS HUNTING YOU|PUSHA TE VÂNEAZĂ|ПУША ТЕ ЛОВИ|PUSHA SENİ AVLIYOR|ПУША ОХОТИТСЯ НА ТЕБЯ
Du hast Pusha warten lassen. Lauf zu Kasse 2!|You kept Pusha waiting. Run to checkout 2!|L-ai lăsat pe Pusha să aștepte. Fugi la casa 2!|Остави Пуша да чака. Бягай към каса 2!|Pusha'yı beklettin. Kasa 2'ye koş!|Ты заставил Пушу ждать. Беги к кассе 2!
Pusha trottet zurück zur Information.|Pusha trots back to the information desk.|Pusha se întoarce la informații.|Пуша се връща на информацията.|Pusha danışmaya geri dönüyor.|Пуша плетётся обратно к информации.
Ruslan verliert das Interesse. Für den Moment.|Ruslan loses interest. For now.|Ruslan își pierde interesul. Deocamdată.|Руслан губи интерес. Засега.|Ruslan ilgisini kaybediyor. Şimdilik.|Руслан теряет интерес. Пока что.
TIPP: Lauf um eine Ecke! Sieht Ruslan dich 2 Sekunden nicht, verliert er dich.|TIP: Run around a corner! If Ruslan can't see you for 2 seconds, he loses you.|SFAT: Fugi după un colț! Dacă Ruslan nu te vede 2 secunde, te pierde.|СЪВЕТ: Завий зад ъгъл! Ако Руслан не те вижда 2 секунди, те губи.|İPUCU: Bir köşeyi dön! Ruslan seni 2 saniye görmezse kaybeder.|СОВЕТ: Сверни за угол! Если Руслан не видит тебя 2 секунды, он тебя теряет.
Irgendwo wacht noch eine Carolina auf.|Somewhere another Carolina wakes up.|Undeva se mai trezește o Carolina.|Някъде се събужда още една Каролина.|Bir yerlerde bir Carolina daha uyanıyor.|Где-то просыпается ещё одна Каролина.
NINAS KEHREN|NINAS ARE SWEEPING|NINE MĂTURĂ|НИНИ МЕТАТ|NINA'LAR SÜPÜRÜYOR|НИНЫ ПОДМЕТАЮТ
💀 ALLE TODE ANSEHEN|💀 WATCH ALL DEATHS|💀 VEZI TOATE MORȚILE|💀 ВИЖ ВСИЧКИ СМЪРТИ|💀 TÜM ÖLÜMLERİ İZLE|💀 СМОТРЕТЬ ВСЕ СМЕРТИ
⚠ WARNUNG ⚠|⚠ WARNING ⚠|⚠ AVERTISMENT ⚠|⚠ ПРЕДУПРЕЖДЕНИЕ ⚠|⚠ UYARI ⚠|⚠ ПРЕДУПРЕЖДЕНИЕ ⚠
Dies ist ein HORROR-SPIEL.|This is a HORROR GAME.|Acesta este un JOC HORROR.|Това е ХОРЪР ИГРА.|Bu bir KORKU OYUNUDUR.|Это ХОРРОР-ИГРА.
Es enthält plötzliche Jumpscares, laute Schreie, Blut und gruselige Todesszenen.|It contains sudden jumpscares, loud screams, blood and creepy death scenes.|Conține jumpscare-uri bruște, țipete puternice, sânge și scene de moarte înfricoșătoare.|Съдържа внезапни jumpscare-и, силни писъци, кръв и страшни сцени на смърт.|Ani jumpscare'ler, yüksek çığlıklar, kan ve ürkütücü ölüm sahneleri içerir.|Содержит внезапные скримеры, громкие крики, кровь и жуткие сцены смерти.
Nicht für kleine Kinder. Nicht spielen, wenn du dich leicht erschreckst.|Not for small children. Don't play if you scare easily.|Nu este pentru copii mici. Nu juca dacă te sperii ușor.|Не е за малки деца. Не играй, ако се плашиш лесно.|Küçük çocuklar için değildir. Kolay korkuyorsan oynama.|Не для маленьких детей. Не играй, если легко пугаешься.
Tipp: Lautstärke am Anfang etwas leiser stellen.|Tip: turn the volume down a little at first.|Sfat: dă volumul puțin mai încet la început.|Съвет: намали малко звука в началото.|İpucu: başta sesi biraz kıs.|Совет: сначала немного убавь громкость.
ICH HAB VERSTANDEN|I UNDERSTAND|AM ÎNȚELES|РАЗБРАХ|ANLADIM|ПОНЯТНО
ESC / Klick = Überspringen · alle Tode nacheinander|ESC / click = skip · all deaths in a row|ESC / click = sari · toate morțile la rând|ESC / клик = пропусни · всички смърти поред|ESC / tıkla = atla · tüm ölümler sırayla|ESC / клик = пропустить · все смерти подряд`;
  const msgs = [
    [/^\+(\d+) EINGERÄUMT$/, ['+$1 STOCKED', '+$1 ARANJAT', '+$1 ПОДРЕДЕНО', '+$1 DİZİLDİ', '+$1 РАЗЛОЖЕНО']]
  ];
  const css = `.lk-root{background:#050604;font-family:'VT323',monospace;color:#c8d8a0;flex-direction:column;padding:16px;transition:opacity .4s}
.lk-root.lk-out{opacity:0}
.lk-root::before{content:'';position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0 2px,transparent 2px 4px),radial-gradient(ellipse at 50% 20%,rgba(200,230,160,.12),transparent 60%);animation:lkFl 3s steps(2) infinite}
@keyframes lkFl{0%,80%,100%{opacity:1}82%,86%{opacity:.4}}
.lk-root .lk-h{position:relative;font-size:clamp(28px,6vw,54px);color:#c9b98a;letter-spacing:3px;text-shadow:3px 3px 0 #300,0 0 20px #600;text-align:center;line-height:.95}
.lk-root .lk-s{position:relative;font-size:22px;color:#8a6;letter-spacing:4px;margin:8px 0 20px;min-height:24px}
.lk-root .lk-g{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,190px));gap:16px 18px}
.lk-root button{position:relative;font-family:'VT323',monospace;font-size:26px;color:#111;background:#ffe14a;border:0;padding:10px 12px 8px 26px;text-align:left;cursor:pointer;box-shadow:3px 4px 0 rgba(0,0,0,.6);clip-path:polygon(14px 0,100% 0,100% 100%,14px 100%,0 50%);transition:transform .1s}
.lk-root button::before{content:'';position:absolute;left:10px;top:50%;width:7px;height:7px;margin-top:-3px;border-radius:50%;background:#050604}
.lk-root button small{display:block;font-size:16px;color:#b01818;letter-spacing:1px}
.lk-root button:nth-child(3n+2){transform:rotate(-2deg)}.lk-root button:nth-child(3n){transform:rotate(1.5deg)}
.lk-root button:hover,.lk-root button:focus-visible{transform:scale(1.07);outline:none;background:#fff06a}
.lk-root button.lk-cur{background:#ff5a4a;color:#fff}.lk-root button.lk-cur small{color:#fff}
@media (max-width:640px){.lk-root .lk-g{grid-template-columns:repeat(2,minmax(0,1fr));width:100%}}
@media (max-height:460px){.lk-root .lk-h{font-size:28px}.lk-root .lk-s{margin:4px 0 8px}.lk-root button{font-size:20px;padding:6px 8px 4px 24px}.lk-root button small{font-size:13px}}`;
  const HEAD = ['SPRACHE WÄHLEN', 'CHOOSE LANGUAGE', 'ALEGE LIMBA', 'ИЗБЕРИ ЕЗИК', 'DİL SEÇ', 'ВЫБЕРИ ЯЗЫК'];
  const PRICE = ['0,99 €', '0,98 €', '1,19 €', '0,89 €', '0,79 €', '1,98 €'];
  window.LANG = LangKit.create({
    key: 'richard', data, msgs, css,
    onDone() { if (window.richWarn) setTimeout(window.richWarn, 300); },
    render(root, LANGS, cur, choose) {
      root.insertAdjacentHTML('beforeend', '<div class="lk-h">RICHARDS<br>EINKAUFSZENTRUM</div><div class="lk-s"></div><div class="lk-g"></div>');
      const g = root.querySelector('.lk-g'), s = root.querySelector('.lk-s');
      let k = 0; s.textContent = '▸ ' + HEAD[0]; const iv = setInterval(() => { if (!root.isConnected) return clearInterval(iv); k = (k + 1) % HEAD.length; s.textContent = '▸ ' + HEAD[k]; }, 1300);
      LANGS.forEach(([id, name, flag], i) => { const b = document.createElement('button'); if (id === cur) b.className = 'lk-cur'; b.innerHTML = `${flag} ${name}<small>SONDERANGEBOT ${PRICE[i]}</small>`; b.onclick = () => choose(id); g.appendChild(b); });
    },
    button() { const m = document.getElementById('menu'); if (!m) return null; const b = document.createElement('button'); b.textContent = '🌍 Sprache'; b.style.cssText = 'position:absolute;top:10px;right:10px;font-family:VT323,monospace;font-size:20px;background:rgba(15,10,6,.85);color:#e8d8a8;border:2px solid #4a3a2a;padding:4px 10px;cursor:pointer;z-index:2'; m.appendChild(b); return b; }
  });
})();
