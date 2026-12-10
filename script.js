 const defaultQuizData = {
    history: {
        title: "🌍 Jahon tarixi",
        questions: [
            { q: "Qadimgi Mesopotamiyadagi 'Uruk davri' qanday muhim ixtiro bilan tavsiflanadi?", answers: ["Kulolchilik charxi va mixxat", "Temir qurollar", "Piyoda askarlar armiyasi", "Qog'oz ishlab chiqarish"], correct: 0 },
            { q: "Rim imperiyasidagi 'Uchinchi asr inqirozi'ning asosiy iqtisodiy sababi nima edi?", answers: ["Tangalarning kumush miqdori kamayishi va inflyatsiya", "Qullarning yetishmasligi", "Tashqi savdoning to'xtab qolishi", "Haddan tashqari ko'p soliqlar"], correct: 0 },
            { q: "1215-yil tuzilgan 'Magna Carta' qanday huquqni ilk bor kafolatladi?", answers: ["Habeas Corpus (qonuniy sudsiz hibsga olmaslik)", "Erkin saylov huquqini", "Ayollarga ovoz berish huquqini", "Barcha soliqlarni bekor qilishni"], correct: 0 },
            { q: "Yaponiya 'Sakoku' (izolyatsiya) siyosatiga qanday kuch ta'sirida barham berdi?", answers: ["Amerikaning 'Qora kemalari' (Mattyu Perri)", "Britaniya armadasi", "Rus flotiliyasi", "Xitoy imperiyasi bosimi"], correct: 0 },
            { q: "1648-yilgi Vestfal sulhining xalqaro huquqdagi eng asosiy yangiligi nima edi?", answers: ["Davlat suvereniteti va ichki ishiga aralashmaslik", "Yagona dinni o'rnatish", "Yevropa ittifoqini tuzish", "Mustamlakalarni bo'lib olish"], correct: 0 },
            { q: "Qadimgi Rimdagi Gracchus akalari islohotlarining asosiy maqsadi nima edi?", answers: ["Yerlarni kambag'al plebeylarga bo'lib berish", "Armiyani isloh qilish", "Senatni tarqatib yuborish", "Yangi shaharlar qurish"], correct: 0 },
            { q: "Qadimgi Misrda ehromlar asosan qaysi davrda qurilgan?", answers: ["Qadimgi podshohlik", "Yangi podshohlik", "O'rta podshohlik", "So'nggi davr"], correct: 0 },
            { q: "Xempsir shartnomasi va yuz yillik urush qaysi davlatlar o'rtasida kechgan?", answers: ["Angliya va Fransiya", "Rim va Karfagen", "Ispaniya va Portugaliya", "Rossiya va Shvetsiya"], correct: 0 },
            { q: "Fransuz burjua inqilobi qaysi yili boshlangan?", answers: ["1789-yil", "1799-yil", "1812-yil", "1776-yil"], correct: 0 },
            { q: "Babil podshosi Xammurapi qaysi qonunlari bilan mashhur?", answers: ["Eng qadimgi yozma qonunlar to'plami", "12 jadval qonunlari", "Drant qonunlari", "Saliy haqiqati"], correct: 0 },
            { q: "Qadimgi Yunonistonda 'Afina demokratiyasi'ning asoschisi kim?", answers: ["Solon", "Perikl", "Kleisfen", "Aristotel"], correct: 0 },
            { q: "Birinchi jahon urushi qaysi yillarda bo'lib o'tgan?", answers: ["1914–1918", "1939–1945", "1905–1907", "1917–1922"], correct: 0 },
            { q: "Vizantiya imperiyasining poytaxti Konstantinopol hozirgi qaysi shahar?", answers: ["Istanbul", "Rim", "Afina", "Qohira"], correct: 0 },
            { q: "Napoleon Bonapart hokimiyatni qaysi davlat to'ntarishi orqali qo'lga kiritdi?", answers: ["18-brumer to'ntarishi", "Termidor to'ntarishi", "Iyul inqilobi", "Gamilton isyoni"], correct: 0 },
            { q: "Qadimgi Hindistonda kastalar tizimi nechta asosiy guruhga bo'lingan?", answers: ["4 ta", "3 ta", "5 ta", "6 ta"], correct: 0 },
            { q: "Amerikaning ochilishi qaysi yilga to'g'ri keladi?", answers: ["1492-yil", "1515-yil", "1453-yil", "1500-yil"], correct: 0 },
            { q: "Parij kommunasi qaysi yilda tashkil topgan?", answers: ["1871-yil", "1848-yil", "1905-yil", "1917-yil"], correct: 0 },
            { q: "Qadimgi Xitoyda Buyuk Ipak yo'li qaysi sulola davrida ochilgan?", answers: ["Xan sulolasi", "Sin sulolasi", "Min sulolasi", "Tan sulolasi"], correct: 0 },
            { q: "Vestfaliya sulhiga ko'ra qaysi davlatlarning mustaqilligi tan olindi?", answers: ["Niderlandiya va Shveytsariya", "Polsha va Chexiya", "Italiya va Gretsiya", "Vengriya va Avstriya"], correct: 0 },
            { q: "Qadimgi Rimda patrisiy va plebeylar kurashida qaysi lavozim joriy etildi?", answers: ["Xalq tribuni", "Konsul", "Diktator", "Pretor"], correct: 0 },
            { q: "Ikkinchi jahon urushida fashizm ustidan qozonilgan g'alaba yili?", answers: ["1945-yil", "1944-yil", "1946-yil", "1939-yil"], correct: 0 },
            { q: "Qadimgi Mesopotamiyada shumerlar tomonidan yaratilgan yozuv turi?", answers: ["Mixxat", "Ieroglif", "Alfavit", "Kirillcha"], correct: 0 },
            { q: "Angliyada 'Atirgullar urushi' kimlar o'rtasida bo'lgan?", answers: ["Lankasterlar va Yorklar", "Styuartlar va Tyudorlar", "Vinzorlar va Plantagenetlar", "Gabsburglar va Burbonlar"], correct: 0 },
            { q: "Qadimgi Yunoniston va Fors urushlari davridagi mashhur dengiz jangi?", answers: ["Salamin jangi", "Maraton jangi", "Termopil jangi", "Gaugamela jangi"], correct: 0 },
            { q: "Sietl shartnomasi qaysi sohaga tegishli?", answers: ["Ekologiya va savdo", "Xalqaro savdo", "Tinchlik muzokarasi", "Qadimiy huquq"], correct: 0 }
        ]
    },
    math: {
        title: "📐 Matematika",
        questions: [
            { q: "f(x) = ∫ 0 to x² cos(t²) dt funksiyaning hosilasi f'(x) nimaga teng?", answers: ["2x cos(x⁴)", "cos(x²)", "2x cos(x²)", "sin(x⁴)"], correct: 0 },
            { q: "|z - 1| = |z + 1| shartni qanoatlantiruvchi kompleks sonlar tekislikda nimani hosil qiladi?", answers: ["Ordinata (y) o'qini", "Haqiqiy o'qni", "Aylanani", "Parabolani"], correct: 0 },
            { q: "Det( [[2,1,0], [0,3,1], [1,0,2]] ) matritsa determinanti nechaga teng?", answers: ["13", "10", "12", "15"], correct: 0 },
            { q: "∑ (1 / n(n+1)) qatorning (n=1 dan cheksizlikkacha) yig'indisi nechaga teng?", answers: ["1", "0", "0.5", "Cheksizlik"], correct: 0 },
            { q: "Tomonlari 7, 8, 9 bo'lgan uchburchakning yuzi Geron formulasi bo'yicha nimaga teng?", answers: ["12√5", "10√3", "15√2", "20"], correct: 0 },
            { q: "Sn = 3n² + 5n bo'lgan arifmetik progressiyaning 4-hadi (a₄) nimaga teng?", answers: ["26", "20", "22", "30"], correct: 0 },
            { q: "x² - 5x + 6 = 0 tenglamaning ildizlari ko'paytmasi nechaga teng?", answers: ["6", "5", "-6", "-5"], correct: 0 },
            { q: "Sin(30°) + Cos(60°) yig'indisi nechaga teng?", answers: ["1", "0.5", "1.5", "2"], correct: 0 },
            { q: "Log₂(32) qiymati nechaga teng?", answers: ["5", "4", "6", "8"], correct: 0 },
            { q: "Kvadratning yuzi 64 ga teng bo'lsa, uning perimetri nechiga teng?", answers: ["32", "16", "24", "64"], correct: 0 },
            { q: "Radiusi 5 ga teng bo'lgan doiraning yuzi nimaga teng?", answers: ["25π", "10π", "50π", "5π"], correct: 0 },
            { q: "Derivativ: f(x) = x³ ning hosilasi nimaga teng?", answers: ["3x²", "x²", "3x", "6x"], correct: 0 },
            { q: "Geometrik progressiyaning birinchi hadi 2, maxraji 3 bo'lsa, 4-hadini toping.", answers: ["54", "18", "27", "81"], correct: 0 },
            { q: "Matritsaning teskarisi mavjud bo'lishi uchun uning determinanti qanday bo'lishi kerak?", answers: ["0 ga teng emas", "0 ga teng", "Musbat", "Manfiy"], correct: 0 },
            { q: "Uchburchak burchaklari yig'indisi necha gradus?", answers: ["180°", "360°", "90°", "270°"], correct: 0 },
            { q: "1 dan 100 gacha bo'lgan natural sonlar yig'indisi nechaga teng?", answers: ["5050", "4950", "5000", "5100"], correct: 0 },
            { q: "Kompleks sonda i² nimaga teng?", answers: ["-1", "1", "i", "-i"], correct: 0 },
            { q: "Faktorial: 5! (5 faktorial) qiymati nechaga teng?", answers: ["120", "60", "24", "720"], correct: 0 },
            { q: "Agar a = 3, b = 4 bo'lsa, to'g'ri burchakli uchburchak gipotenuzasi nechaga teng?", answers: ["5", "7", "6", "12"], correct: 0 },
            { q: "Agar f(x) = 2x + 3 bo'lsa, f(5) ning qiymati?", answers: ["13", "10", "11", "15"], correct: 0 },
            { q: "Parabolaning uchi y = x² - 4x + 3 funksiya uchun qayerda joylashgan?", answers: ["(2, -1)", "(1, 0)", "(0, 3)", "(-2, 15)"], correct: 0 },
            { q: "Sin²x + Cos²x ayniyati nimaga teng?", answers: ["1", "0", "2", "sinx"], correct: 0 },
            { q: "Doiraning uzunligi C = ?", answers: ["2πr", "πr²", "4πr", "πd²"], correct: 0 },
            { q: "Ikki vektor skolyar ko'paytmasi nolga teng bo'lsa, ular qanday joylashgan?", answers: ["Perpendikulyar", "Parallel", "Ustma-ust", "O'tkir burchak ostida"], correct: 0 },
            { q: "Kubning hajmi V = a³. Agar a = 4 bo'lsa, hajm nechiga teng?", answers: ["64", "16", "32", "128"], correct: 0 }
        ]
    },
    english: {
        title: "🇬🇧 Ingliz tili",
        questions: [
            { q: "Fill in: 'Hardly had he entered the room ______ the lights went out.'", answers: ["when", "than", "then", "after"], correct: 0 },
            { q: "What is the difference between 'He is used to working' and 'He used to work'?", answers: ["Birinchisi odatlangan, ikkinchisi o'tmishdagi tugagan odat", "Farqi yo'q", "Ikkalasi ham o'tmishni bildiradi", "Ikkinchisi hozirgi zamon"], correct: 0 },
            { q: "Transform into causative: 'The mechanic repaired my car' -> 'I had ...'", answers: ["my car repaired", "repaired my car", "my car to repair", "repairing my car"], correct: 0 },
            { q: "Choose correct 3rd conditional: 'If I ______ about it, I would have helped.'", answers: ["had known", "know", "knew", "would know"], correct: 0 },
            { q: "What does the idiom 'bite the bullet' mean?", answers: ["Qiyin ishni majburan bajarish / jasorat ko'rsatish", "O'q yemoq", "Tez yugurmoq", "Ovqatlanmoq"], correct: 0 },
            { q: "Choose subjunctive: 'It is crucial that she ______ informed immediately.'", answers: ["be", "is", "was", "will be"], correct: 0 },
            { q: "Synonym of 'ephemeral':", answers: ["Short-lived", "Permanent", "Heavy", "Bright"], correct: 0 },
            { q: "Choose the correct preposition: 'He is good ______ playing chess.'", answers: ["at", "in", "on", "with"], correct: 0 },
            { q: "Passive voice of 'They are building a new hospital':", answers: ["A new hospital is being built", "A new hospital is built", "A new hospital was built", "A new hospital has been built"], correct: 0 },
            { q: "What is the plural of 'criterion'?", answers: ["criteria", "criterions", "criterias", "criteri"], correct: 0 },
            { q: "Choose the correct spelling:", answers: ["necessary", "neccessary", "nesessary", "necesary"], correct: 0 },
            { q: "Meaning of 'break a leg' in idioms:", answers: ["Omad tilamoq", "Oyoqni sindirmoq", "Yiqilmoq", "Qochib ketmoq"], correct: 0 },
            { q: "Choose the correct reported speech for: 'I will go,' he said.", answers: ["He said he would go", "He said he will go", "He said he goes", "He said he went"], correct: 0 },
            { q: "Antonym of 'benevolent':", answers: ["Malevolent", "Kind", "Friendly", "Generous"], correct: 0 },
            { q: "Fill in the blank: 'Neither he nor his friends ______ coming.'", answers: ["are", "is", "was", "has"], correct: 0 },
            { q: "Which word is a gerund?", answers: ["running", "to run", "ran", "run"], correct: 0 },
            { q: "Choose the correct modal for obligation: 'You ______ wear a seatbelt.'", answers: ["must", "might", "can", "could"], correct: 0 },
            { q: "What type of clause is '...who stole the car'?", answers: ["Adjective (Relative) clause", "Noun clause", "Adverbial clause", "Independent clause"], correct: 0 },
            { q: "Correct form: 'I wish I ______ a car now.'", answers: ["had", "have", "will have", "have had"], correct: 0 },
            { q: "Meaning of 'spill the beans':", answers: ["Sirlarni fosh qilmoq", "Lobani to'kmoq", "Ovqat pishirmoq", "Yig'lamoq"], correct: 0 },
            { q: "Fill in: 'Despite ______ hard, he failed the exam.'", answers: ["studying", "study", "studied", "to study"], correct: 0 },
            { q: "Plural form of 'phenomenon':", answers: ["phenomena", "phenomenons", "phenomenas", "phenomeni"], correct: 0 },
            { q: "Choose the correct prefix for 'possible':", answers: ["impossible", "unpossible", "inpossible", "mispossible"], correct: 0 },
            { q: "Which sentence is in the Future Perfect tense?", answers: ["I will have gone", "I will go", "I am going", "I went"], correct: 0 },
            { q: "What does 'cost an arm and a leg' mean?", answers: ["Juda qimmat turmoq", "Arzon bo'lmoq", "Qo'l-oyoqqa zarar yetkazmoq", "Sog'lom bo'lmoq"], correct: 0 }
        ]
    },
    german: {
        title: "🇩🇪 Nemis tili",
        questions: [
            { q: "Präteritum von 'beginnen': 'Der Kurs _______ pünktlich um 8 Uhr.'", answers: ["begann", "beginnte", "hat begonnen", "begonnen"], correct: 0 },
            { q: "Wie lautet der Genitiv Plural von 'das Buch'?", answers: ["der Bücher", "der Buche", "die Büchern", "des Buches"], correct: 0 },
            { q: "Präposition einsetzen: 'Er hängt das Bild _______ die Wand.' (Wohin?)", answers: ["an die", "an der", "auf dem", "in"], correct: 0 },
            { q: "Passiv (Präsens): 'Der Lehrer erklärt die Regel.'", answers: ["Die Regel wird von dem Lehrer erklärt", "Die Regel wird erklärt", "Die Regel wurde erklärt", "Die Regel hat erklärt"], correct: 0 },
            { q: "Welches Modalverb passt? 'Ich _______ heute nicht kommen, weil ich krank bin.'", answers: ["kann", "muss", "darf", "will"], correct: 0 },
            { q: "Relativpronomen: 'Das ist das Haus, _______ ich gestern gekauft habe.'", answers: ["das", "der", "die", "dem"], correct: 0 },
            { q: "Perfekt von 'fahren' mit Hilfsverb:", answers: ["ist gefahren", "hat gefahren", "wird gefahren", "war gefahren"], correct: 0 },
            { q: "Welcher Artikel passt? '_____ Sonne scheint.'", answers: ["Die", "Der", "Das", "Den"], correct: 0 },
            { q: "Plural von 'das Auto':", answers: ["die Autos", "die Autis", "die Auto", "die Autios"], correct: 0 },
            { q: "Konjunktiv II von 'haben' (ich):", answers: ["hätte", "habe", "hatte", "würde haben"], correct: 0 },
            { q: "Welche Präposition verlangt immer Dativ?", answers: ["mit", "durch", "für", "ohne"], correct: 0 },
            { q: "Gegenwart (Präsens) von 'du sprichst' Stammform Infinitiv:", answers: ["sprechen", "sprachen", "gesprochen", "spricht"], correct: 0 },
            { q: "Übersetzung von 'Kitobni o'qiyapman':", answers: ["Ich lese ein Buch", "Ich habe ein Buch gelesen", "Ich werde ein Buch lesen", "Ich las ein Buch"], correct: 0 },
            { q: "Wie heißt 'shifokor' auf Deutsch (männlich)?", answers: ["Arzt", "Lehrer", "Ingenieur", "Student"], correct: 0 },
            { q: "Welches Verb bildet Perfekt mit 'sein'?", answers: ["laufen", "lesen", "haben", "machen"], correct: 0 },
            { q: "Akkusativ form of 'der Mann':", answers: ["den Mann", "dem Mann", "des Mannes", "dem Manne"], correct: 0 },
            { q: "Negation für Nomen mit unbestimmtem Artikel 'ein Buch':", answers: ["kein", "nicht", "keine", "nichts"], correct: 0 },
            { q: "Zahlwort 'ellik' auf Deutsch:", answers: ["fünfzig", "funfzehn", "fünf", "fünfhundert"], correct: 0 },
            { q: "Imperativ (du) von 'lesen':", answers: ["Lies!", "Lese!", "Lesen!", "Lest!"], correct: 0 },
            { q: "Welche Konjunktion verbindet Hauptsatz mit Nebensatz (Verb am Ende)?", answers: ["weil", "und", "aber", "oder"], correct: 0 },
            { q: "Komparativ von 'gut':", answers: ["besser", "guter", "am besten", "gutest"], correct: 0 },
            { q: "Wie fragt man nach dem Dativ-Objekt?", answers: ["Wem?", "Wer oder was?", "Wessen?", "Wen?"], correct: 0 },
            { q: "Antonym von 'alt':", answers: ["neu", "groß", "klein", "schlecht"], correct: 0 },
            { q: "Modalverb für Erlaubnis (ruxsat):", answers: ["dürfen", "müssen", "sollen", "wollen"], correct: 0 },
            { q: "Was bedeutet 'Morgen' auf Deutsch?", answers: ["Ertalab / Ertaga", "Kecha", "Peshin", "Kechqurun"], correct: 0 }
        ]
    },
    uzbgrammar: {
        title: "🇺🇿 Ona tili",
        questions: [
            { q: "'Qishloq tomonlardan xushbo'y hid keldi' gapidagi fe'lning nisbati qaysi?", answers: ["Aniq nisbat", "O'zlik nisbati", "Majhul nisbat", "Birgalik nisbati"], correct: 0 },
            { q: "'Oltin kuz' birikmasidagi so'zlar qanday bog'langan?", answers: ["Bitishuv", "Moslashuv", "Boshqaruv", "Teng bog'lanish"], correct: 0 },
            { q: "Ham ot, ham fe'l bo'la oladigan 'yoz' so'zlari qanday ataladi?", answers: ["Omonim", "Sinonim", "Antonim", "Paronim"], correct: 0 },
            { q: "'Yugurdirmoq' so'zida nechta yasovchi/nisbat qo'shimchasi bor?", answers: ["2 ta", "1 ta", "Yo'q", "3 ta"], correct: 0 },
            { q: "'Kimki ko'p o'qisa, u ko'p biladi' qanday ergash gapli qo'shma gap?", answers: ["Ega", "To'ldiruvchi", "Payt", "Shart"], correct: 0 },
            { q: "O'zbek tilida nechta kelishik bor?", answers: ["6 ta", "4 ta", "5 ta", "7 ta"], correct: 0 },
            { q: "O'zbek tilida nechta unli tovush bor?", answers: ["6 ta", "5 ta", "24 ta", "26 ta"], correct: 0 },
            { q: "Qaratqich kelishigining qo'shimchasi qaysi?", answers: ["-ning", "-ni", "-ka", "-da"], correct: 0 },
            { q: "Sintaksis nimani o'rganadi?", answers: ["Gap va so'z birikmalarini", "So'z tuzilishini", "Tovushlarni", "Imloni"], correct: 0 },
            { q: "Uyushiq bo'lakli gaplarda qaysi tinish belgisi ishlatiladi?", answers: ["Vergul", "Nuqta", "Undov", "So'roq"], correct: 0 },
            { q: "Fe'lning bo'lishsizlik qo'shimchasi qaysi?", answers: ["-ma", "-di", "-gan", "-moq"], correct: 0 },
            { q: "Tub so'zlarga misol keltiring:", answers: ["qalam", "bog'bon", "yozuvchi", "oshxona"], correct: 0 },
            { q: "Frazeologizmlarga misol:", answers: ["ko'z yummoq", "chiroyli qiz", "katta uy", "tez yugurmoq"], correct: 0 },
            { q: "Orttirma nisbat qo'shimchalari qaysilar?", answers: ["-dir, -t, -giz", "-il, -in", "-ish", "-tir"], correct: 0 },
            { q: "Bosh bo'laklar bular:", answers: ["Ega va kesim", "Aniqlovchi va hol", "To'ldiruvchi va ega", "Kesim va aniqlovchi"], correct: 0 },
            { q: "Sifat turkumiga oid so'zni toping:", answers: ["chiroyli", "yugurmoq", "kitob", "besh"], correct: 0 },
            { q: "Olmoshlar necha turga bo'linadi?", answers: ["6 ta", "5 ta", "7 ta", "9 ta"], correct: 0 },
            { q: "Undalmali gaplarda undalmaga nima ajratiladi?", answers: ["Vergul bilan", "Chiziqcha bilan", "Tirnoq ichida", "Qavs ichida"], correct: 0 },
            { q: "Fe'lning zamonlari nechta?", answers: ["3 ta", "2 ta", "4 ta", "5 ta"], correct: 0 },
            { q: "Fonetika nimani o'rganadi?", answers: ["Tovushlarni", "So'z ma'nosini", "Gap qurilishini", "Imlo qoidalarini"], correct: 0 },
            { q: "Antonym so'zlar juftligini toping:", answers: ["katta - kichik", "oq - oppoq", "kitob - daftar", "bor - kel"], correct: 0 },
            { q: "So'z yasalish turlari nechta?", answers: ["3 ta", "2 ta", "4 ta", "5 ta"], correct: 0 },
            { q: "Ergash gap bosh gapga qaysi vositalar orqali bog'lanadi?", answers: ["Bog'lovchi va so'z-bog'lovchilar", "Faqat vergul", "Faqat nuqta", "Yuklamalar"], correct: 0 },
            { q: "Quyidagilardan qaysi biri ko'makchi?", answers: ["uchun", "va", "lekin", "ammo"], correct: 0 },
            { q: "So'z birikmasining hokim bo'lagi qaysi?", answers: ["Asosiy (aniqlanmish) so'z", "Tobe so'z", "Qo'shimcha", "Fe'l"], correct: 0 }
        ]
    },
    it: {
        title: "💻 Informatika",
        questions: [
            { q: "Qaysi biri O(n log n) murakkablikdagi saralash algoritmi?", answers: ["Merge Sort", "Bubble Sort", "Selection Sort", "Insertion Sort"], correct: 0 },
            { q: "Ikkilik sanoat sistemasidagi '11011' o'nlikda nechiga teng?", answers: ["27", "25", "29", "31"], correct: 0 },
            { q: "IP manzillarni MAC manzillarga moslovchi protokol qanday ataladi?", answers: ["ARP", "FTP", "DNS", "HTTP"], correct: 0 },
            { q: "Python 3 da print(type(5 / 2)) nimani chiqaradi?", answers: ["<class 'float'>", "<class 'int'>", "<class 'double'>", "<class 'str'>"], correct: 0 },
            { q: "De Morgan qonuni: ¬(A ∧ B) nimaga teng?", answers: ["¬A ∨ ¬B", "¬A ∧ ¬B", "A ∨ B", "A ∧ ¬B"], correct: 0 },
            { q: "SQL da takrorlanuvchi qatorlarni yashirish uchun qaysi kalit so'z ishlatiladi?", answers: ["DISTINCT", "UNIQUE", "GROUP BY", "HIDE"], correct: 0 },
            { q: "Kompyuterning asosiy xotirasi qaysi?", answers: ["RAM", "HDD", "Flash", "CD-ROM"], correct: 0 },
            { q: "Internet tarmog'ining asosiy protokoli qaysi?", answers: ["TCP/IP", "HTTP", "FTP", "SMTP"], correct: 0 },
            { q: "1 bayt necha bitdan iborat?", answers: ["8 bit", "4 bit", "16 bit", "32 bit"], correct: 0 },
            { q: "Veb sahifalarni yaratish uchun ishlatiladigan til?", answers: ["HTML", "Python", "C++", "Java"], correct: 0 },
            { q: "Ma'lumotlar bazasini boshqarish tizimi qisqartmasi:", answers: ["MBBT (DBMS)", "CPU", "RAM", "OS"], correct: 0 },
            { q: "Algoritm xossalaridan biri emas:", answers: ["Tasodifiylik", "Tushunarlilik", "Ommaviylik", "Natijaviylik"], correct: 0 },
            { q: "Python tilida izoh (comment) qaysi belgi bilan boshlanadi?", answers: ["#", "//", "/*", "<!--"], correct: 0 },
            { q: "Kesh xotira (Cache) qayerda joylashgan?", answers: ["Protsessor ichida yoki yaqinida", "Qattiq diskda", "Monitor ichida", "Klavaturada"], correct: 0 },
            { q: "Operatsion tizimga misol:", answers: ["Windows", "Microsoft Word", "Photoshop", "Google Chrome"], correct: 0 },
            { q: "Tarmoq qurilmasi bo'lgan 'Router' vazifasi:", answers: ["Ma'lumotlarni yo'naltirish", "Chop etish", "Rasmni skaner qilish", "Tovush chiqarish"], correct: 0 },
            { q: "Binarniy sanoat sistemasida qaysi raqamlar ishlatiladi?", answers: ["0 va 1", "0 dan 9 gacha", "0 dan 7 gacha", "A dan F gacha"], correct: 0 },
            { q: "Dasturlashda 'Bug' so'zi nimani anglatadi?", answers: ["Xatolik (nosozlik)", "Tezlik", "Virus", "Dastur nomi"], correct: 0 },
            { q: "Ma'lumotlarni shifrlash fanining nomi:", answers: ["Kriptografiya", "Kibernerika", "Robototexnika", "Arxitektura"], correct: 0 },
            { q: "HTML da havolalar yaratish uchun qaysi teg ishlatiladi?", answers: ["<a>", "<p>", "<img>", "<div>"], correct: 0 },
            { q: "Fayl kengaytmasi `.py` bo'lsa, bu qaysi til fayli?", answers: ["Python", "C++", "JavaScript", "HTML"], correct: 0 },
            { q: "CSS nima uchun ishlatiladi?", answers: ["Dizayn va uslub berish uchun", "Hisob-kitob uchun", "Baza saqlash uchun", "Tarmoq ulash uchun"], correct: 0 },
            { q: "Kompyuter miyasi deb nimaga aytiladi?", answers: ["Protsessor (CPU)", "Monitor", "Klavyatura", "Ona plata"], correct: 0 },
            { q: "Tarmoqqa ulanish uchun noyob manzil:", answers: ["IP manzil", "MAC manzil", "URL", "DNS"], correct: 0 },
            { q: "Sun'iy intellekt qisqartmasi:", answers: ["AI (SI)", "IT", "IO", "PC"], correct: 0 }
        ]
    },
    physics: {
        title: "⚛️ Fizika",
        questions: [
            { q: "Foton impulsi p ning to'lqin uzunligi λ bilan bog'liqligi (de Broyl):", answers: ["p = h / λ", "p = hλ", "p = λ / h", "p = hc / λ"], correct: 0 },
            { q: "Ideal gazning adiabatik jarayoni tenglamasi (Puasson):", answers: ["PVᵞ = const", "PV = const", "P / V = const", "VT = const"], correct: 0 },
            { q: "Kondensatorning chastotaga bog'liq sig'imiy qarshiligi (X_C):", answers: ["1 / (2πfC)", "ωC", "2πfL", "R / C"], correct: 0 },
            { q: "Vaqt dilatatsiyasi (nisbiylik nazariyasi) formulasi:", answers: ["t = t₀ / √(1 - v²/c²)", "t = t₀ √(1 - v²/c²)", "t = t₀ v/c", "t = t₀ c/v"], correct: 0 },
            { q: "Ikkinchi kosmik tezlikda uchirilgan jism qayerga ketadi?", answers: ["Yer tortishishidan chiqib, Quyosh atrofida aylanadi", "Oyga", "Atmosferada yonib ketadi", "Yer atrofida sun'iy yo'ldosh bo'ladi"], correct: 0 },
            { q: "Transformator ishining asosiy fizik prinsipi:", answers: ["Elektromagnit induksiya", "Fotoeffekt", "Issiqlik nurlanishi", "Issiqlik o'tkazuvchanlik"], correct: 0 },
            { q: "Nyutonning ikkinchi qonuni formulasi:", answers: ["F = ma", "F = mg", "E = mc²", "p = mv"], correct: 0 },
            { q: "Mexanik ish formulasi:", answers: ["A = Fs cosα", "A = mgh", "A = mv²/2", "A = Pt"], correct: 0 },
            { q: "Elektr zanjirida Ohm qonuni:", answers: ["I = U / R", "U = IR", "R = UI", "P = IU"], correct: 0 },
            { q: "Bosim birligi Xalqaro birliklar tizimida (SI):", answers: ["Paskal (Pa)", "Joul", "Vatt", "Nyuton"], correct: 0 },
            { q: "Yorug'lik tezligi vakuumda taxminan nechiga teng?", answers: ["300 000 km/s", "150 000 km/s", "3 000 km/s", "30 000 km/s"], correct: 0 },
            { q: "Kinetik energiya formulasi:", answers: ["E = mv² / 2", "E = mgh", "E = mc²", "E = Fs"], correct: 0 },
            { q: "Arximed kuchining yo'nalishi qayerga qaratilgan?", answers: ["Yuqoriga", "Pastga", "Yon tomonga", "Markazga"], correct: 0 },
            { q: "Garmonik tebranishlar chastotasi birligi:", answers: ["Gerts (Hz)", "Metr", "Sekund", "Kilogramm"], correct: 0 },
            { q: "Termodinamikaning birinchi qonuni ifodasi:", answers: ["Q = ΔU + A", "A = Fs", "PV = vRT", "F = ma"], correct: 0 },
            { q: "Magnit induksiyasi birligi:", answers: ["Tesla (T)", "Weber", "Volt", "Amper"], correct: 0 },
            { q: "Zaryad birligi SI tizimida:", answers: ["Kulon (Kl)", "Amper", "Ohm", "Farad"], correct: 0 },
            { q: "Absolyut nolinchi harorat Celsius shkalasida nechiga teng?", answers: ["-273.15 °C", "0 °C", "-100 °C", "-373 °C"], correct: 0 },
            { q: "Radioaktiv parlanish turlari:", answers: ["Alfa, beta, gamma", "X, Y, Z", "Proton, neytron", "Kinetik, potensial"], correct: 0 },
            { q: "Linza optik kuchi birligi:", answers: ["Dioptriya", "Metr", "Gerts", "Vatt"], correct: 0 },
            { q: "Erkin tushish tezlanishi g taxminan nechiga teng?", answers: ["9.8 m/s²", "100 m/s", "5 m/s²", "1 m/s²"], correct: 0 },
            { q: "Inersiya qonuni Nyutonning nechanchi qonuni:", answers: ["Birinchi qonuni", "Ikkinchi qonuni", "Uchinchi qonuni", "To'rtinchi"], correct: 0 },
            { q: "Quvvat birligi:", answers: ["Vatt (W)", "Joul", "Paskal", "Nyuton"], correct: 0 },
            { q: "Moddaning uch xil agregat holati:", answers: ["Qattiq, suyuq, gaz", "Issiq, sovuq, muz", "Og'ir, yengil, o'rta", "Atom, molekula, ion"], correct: 0 },
            { q: "Havo qarshiligi qanday kuch turiga kiradi:", answers: ["Ishqalanish kuchi", "Tortishish kuchi", "Elastiklik kuchi", "Magnit kuchi"], correct: 0 }
        ]
    },
    chemistry: {
        title: "🧪 Kimyo",
        questions: [
            { q: "H₂SO₄ molekulasida oltingugurt (S) ning oksidlanish darajasi:", answers: ["+6", "+4", "+2", "-2"], correct: 0 },
            { q: "Le Shatelye prinsipiga ko'ra, ekzotermik reaksiyada harorat oshirilsa, muvozanat:", answers: ["Teskari reaksiyaga siljiydi", "To'g'ri reaksiyaga siljiydi", "O'zgarmaydi", "To'xtaydi"], correct: 0 },
            { q: "Benzol (C₆H₆) molekulasidagi uglerod atomlari gibridlanishi:", answers: ["sp²", "sp", "sp³", "gibridlanmagan"], correct: 0 },
            { q: "Eritmaning pH = 3 bo'lsa, [OH⁻] konsentratsiyasi qanday?", answers: ["10⁻¹¹", "10⁻³", "10³", "10⁻⁷"], correct: 0 },
            { q: "Konsentrlangan HNO₃ da oddiy sharoitda passivlanadigan metall:", answers: ["Temir (Fe)", "Mis", "Rux", "Natriy"], correct: 0 },
            { q: "Efirlanish reaksiyasi qaysi moddalar orasida boradi?", answers: ["Kislota va spirt", "Kislota va asos", "Spirt va tuz", "Uglevod va suv"], correct: 0 },
            { q: "Suvning kimyoviy formulasi:", answers: ["H₂O", "CO₂", "H₂O₂", "HCl"], correct: 0 },
            { q: "Mendeleyev jadvalidagi birinchi element:", answers: ["Vodorod (H)", "Geliy", "Kislorod", "Uglerod"], correct: 0 },
            { q: "Osh tuzi kimyoviy nomi:", answers: ["Natriy xlorid (NaCl)", "Kaliy permanganat", "Kalsiy karbonat", "Mis sulfat"], correct: 0 },
            { q: "Asosiy qishloq xo'jaligi o'g'itlaridan biri (azotli):", answers: ["Ammiak selitrasi", "Osh tuzi", "Bo'r", "Ohak"], correct: 0 },
            { q: "Kislotali muhitda pH ko'rsatkichi qanday bo'ladi?", answers: ["pH < 7", "pH > 7", "pH = 7", "pH = 14"], correct: 0 },
            { q: "Eng yengil gaz:", answers: ["Vodorod", "Geliy", "Kislorod", "Azot"], correct: 0 },
            { q: "Oksidlanish-qaytarilish reaksiyalarida elektronlarni qabul qilish jarayoni:", answers: ["Qaytarilish", "Oksidlanish", "Gidroliz", "Neytrallanish"], correct: 0 },
            { q: "Alkanlar umumiy formulasi:", answers: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], correct: 0 },
            { q: "Qaysi modda xona haroratida suyuq holatda bo'ladi (metall)?", answers: ["Simob (Hg)", "Temir", "Mis", "Natriy"], correct: 0 },
            { q: "Havoda kislorod miqdori taxminan necha foiz?", answers: ["21%", "78%", "1%", "50%"], correct: 0 },
            { q: "Qand (glyukoza) formulasi:", answers: ["C₆H₁₂O₆", "CH₄", "C₂H₅OH", "CH₃COOH"], correct: 0 },
            { q: "Gidroliz nima?", answers: ["Suv ta'sirida parchalanish", "Suv qo'shish", "Kislorod bilan birikish", "Bug'lanish"], correct: 0 },
            { q: "Dunyodagi eng qattiq tabiiy mineral:", answers: ["Olmos", "Grafit", "Kvars", "Talk"], correct: 0 },
            { q: "Spirtlar funksional guruhi:", answers: ["-OH (gidroksil)", "-COOH", "-CHO", "-NH₂"], correct: 0 },
            { q: "Quyidagilardan qaysi biri ishqor?", answers: ["NaOH", "HCl", "NaCl", "H₂SO₄"], correct: 0 },
            { q: "Atmosferada azot miqdori taxminan:", answers: ["78%", "21%", "1%", "5%"], correct: 0 },
            { q: "Kalsiy karbonat boshqacha nomlanishi:", answers: ["Bo'r / Ohaktosh", "Osh tuzi", "Mis kuporosi", "Kustik soda"], correct: 0 },
            { q: "Benzol molekulyar formulasi:", answers: ["C₆H₆", "C₆H₁₂", "CH₄", "C₂H₂"], correct: 0 },
            { q: "Polimerlanish reaksiyasi mahsuloti:", answers: ["Polietilen", "Suv", "Tuz", "Kislota"], correct: 0 }
        ]
    },
    uzbhistory: {
        title: "📜 O'zbekiston tarixi",
        questions: [
            { q: "Amir Temurning To'xtamishxonga qarshi jang qilgan hal qiluvchi daryosi:", answers: ["Terek daryosi", "Sirdaryo", "Amudaryo", "Volga"], correct: 0 },
            { q: "Buxoro amirligida 'tanobona' solig'i qanday maqsadda undirilgan?", answers: ["Yer va ekin maydonlari hajmidan", "Jon solig'i", "Savdo bojidan", "Mulk solig'idan"], correct: 0 },
            { q: "'Qutadg'u bilig' asarini yozgan mutafakkir:", answers: ["Yusuf Xos Hojib", "Mahmud Koshg'ariy", "Ahmad Yugnakiy", "Alisher Navoiy"], correct: 0 },
            { q: "Xiva xonligining oliy maslahat organi:", answers: ["Kengash (Oqsoqollar majlisi)", "Devon", "Qurultoy", "Senat"], correct: 0 },
            { q: "Qo'qon muxtoriyati hukumatining bosh vaziri:", answers: ["Mustafo Cho'qay", "Munavvar qori", "Behbudiy", "Ubaydullaxo'ja"], correct: 0 },
            { q: "Al-Koshiyning Samarqandda yozgan mashhur matematik asari:", answers: ["Arifmetika kaliti", "Al-jabr", "Zij", "Qonunlar"], correct: 0 },
            { q: "Buyuk ipak yo'li kesishgan markaziy davlatlardan biri:", answers: ["So'g'diyona", "Afina", "Rim", "Sparta"], correct: 0 },
            { q: "Amir Temur tavallud topgan yil:", answers: ["1336-yil", "1370-yil", "1405-yil", "1223-yil"], correct: 0 },
            { q: "Ulug'bek madrasasi qachon qurib bitkazilgan?", answers: ["1420-yil", "1417-yil", "1430-yil", "1405-yil"], correct: 0 },
            { q: "Shayboniylar sulolasi Movarounnahrni qaysi asrda egalladi?", answers: ["XVI asr boshida", "XIV asr oxirida", "XVII asrda", "XVIII asrda"], correct: 0 },
            { q: "Bobur Mirzo tomonidan yozilgan mashhur memuar asar:", answers: ["Boburnoma", "Temur tuzuklari", "Tarixi Rashidiy", "Zafarnoma"], correct: 0 },
            { q: "Xorazmshohlar davlatining poytaxti:", answers: ["Ko'hna Urganch", "Samarqand", "Buxoro", "Marv"], correct: 0 },
            { q: "Toshkent shahri qachon 2200 yilligini nishonladi?", answers: ["2009-yil", "2000-yil", "2010-yil", "1995-yil"], correct: 0 },
            { q: "Qarluq xoqonligi qaysi yillarda mavjud bo'lgan?", answers: ["756–940-yillar", "603–658-yillar", "1038–1194-yillar", "1219–1370-yillar"], correct: 0 },
            { q: "Avesto muqaddas kitobi qaysi davlatga tegishli?", answers: ["Qadimgi Baqtriya / Sug'd / Xorazm", "Rim", "Yunoniston", "Xitoy"], correct: 0 },
            { q: "Jaloliddin Manguberdi tomonidan Sinjar jangi qachon bo'lgan?", answers: ["1227-yil", "1220-yil", "1231-yil", "1219-yil"], correct: 0 },
            { q: "Temuriylar davrida 'Mir akhor' lavozimi nimani boshqargan?", answers: ["Davlat otxonasini", "Moliya vazirligini", "Qo'shinni", "Qurilish ishlarini"], correct: 0 },
            { q: "Qadimiy Afrosiyob shaharchasi qaysi shaharda joylashgan?", answers: ["Samarqand", "Buxoro", "Toshkent", "Xiva"], correct: 0 },
            { q: "O'zbekiston Respublikasi Mustaqillik deklaratsiyasi qabul qilingan sana:", answers: ["1990-yil 20-iyun", "1991-yil 31-avgust", "1992-yil 8-dekabr", "1989-yil 1-sentyabr"], correct: 0 },
            { q: "Abu Rayhon Beruniy tavallud topgan shahar:", answers: ["Kat (Xorazm)", "Buxoro", "Nasaf", "Buxoro"], correct: 0 },
            { q: "Qoratepa va Fayoztepa yodgorliklari qayerda topilgan?", answers: ["Termiz", "Samarqand", "Qashqadaryo", "Farg'ona"], correct: 0 },
            { q: "Mo'g'ullar istilosisiga qarshi qaysi shaharda qahramonlik ko'rsatilgan (Spitamen)?", answers: ["Sug'd (Xo'jand)", "O'tror", "Buxoro", "Urganch"], correct: 0 },
            { q: "Mirzo Ulug'bek observatoriyasi qaysi asrda qurilgan?", answers: ["XV asr", "XIV asr", "XVI asr", "XIII asr"], correct: 0 },
            { q: "Qo'qon xonligiga asos solgan sulola:", answers: ["Ming sulolasi", "Mang'itlar", "Qo'ng'irotlar", "Ashtarxoniylar"], correct: 0 },
            { q: "Alisher Navoiy tavallud topgan shahar:", answers: ["Hirot", "Samarqand", "Buxoro", "Toshkent"], correct: 0 }
        ]
    }
};

let quizData = JSON.parse(localStorage.getItem('myQuizData')) || defaultQuizData;
let bestScores = JSON.parse(localStorage.getItem('quizBestScores')) || {};

let currentCategory = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 15 * 60;

function playSound(type) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'correct') {
            osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
            osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.3);
        } else {
            osc.frequency.setValueAtTime(200, audioCtx.currentTime);
            osc.frequency.setValueAtTime(130, audioCtx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.35);
        }
    } catch(e) {}
}

// Chiroyli Modal Alert & Confirm funksiyalari
function showCustomAlert(title, message, icon = "🔔") {
    return new Promise((resolve) => {
        const modal = document.getElementById('customModal');
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalMessage').textContent = message;
        document.getElementById('modalIcon').textContent = icon;
        
        const okBtn = document.getElementById('modalOkBtn');
        const cancelBtn = document.getElementById('modalCancelBtn');
        
        cancelBtn.style.display = 'none';
        okBtn.textContent = "Tushunarli";
        modal.style.display = 'flex';

        const newOkBtn = okBtn.cloneNode(true);
        okBtn.parentNode.replaceChild(newOkBtn, okBtn);

        newOkBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            resolve(true);
        });
    });
}

function showCustomConfirm(title, message, icon = "⚠️") {
    return new Promise((resolve) => {
        const modal = document.getElementById('customModal');
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalMessage').textContent = message;
        document.getElementById('modalIcon').textContent = icon;
        
        const okBtn = document.getElementById('modalOkBtn');
        const cancelBtn = document.getElementById('modalCancelBtn');
        
        cancelBtn.style.display = 'block';
        okBtn.textContent = "Ha";
        cancelBtn.textContent = "Yo'q";
        modal.style.display = 'flex';

        const newOkBtn = okBtn.cloneNode(true);
        const newCancelBtn = cancelBtn.cloneNode(true);
        okBtn.parentNode.replaceChild(newOkBtn, okBtn);
        cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

        newOkBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            resolve(true);
        });

        newCancelBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            resolve(false);
        });
    });
}

const mainMenu = document.getElementById('mainMenu');
const categoryScreen = document.getElementById('categoryScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const exitScreen = document.getElementById('exitScreen');
const adminScreen = document.getElementById('adminScreen');

const categoryGrid = document.getElementById('categoryGrid');
const startMenuBtn = document.getElementById('startMenuBtn');
const exitGameBtn = document.getElementById('exitGameBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');
const quitToMenuBtn = document.getElementById('quitToMenuBtn');
const nextBtn = document.getElementById('nextBtn');
const retryBtn = document.getElementById('retryBtn');
const homeBtn = document.getElementById('homeBtn');
const reenterBtn = document.getElementById('reenterBtn');

const adminLoginBtn = document.getElementById('adminLoginBtn');
const adminBackBtn = document.getElementById('adminBackBtn');
const saveQuestionBtn = document.getElementById('saveQuestionBtn');
const resetDataBtn = document.getElementById('resetDataBtn');
const adminCategorySelect = document.getElementById('adminCategorySelect');

const passwordModal = document.getElementById('passwordModal');
const adminPasswordInput = document.getElementById('adminPasswordInput');
const submitPasswordBtn = document.getElementById('submitPasswordBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalError = document.getElementById('modalError');

const categoryTitle = document.getElementById('categoryTitle');
const timerBox = document.getElementById('timerBox');
const questionCounter = document.getElementById('questionCounter');
const progressBar = document.getElementById('progressBar');
const questionText = document.getElementById('questionText');
const answersContainer = document.getElementById('answersContainer');
const finalScore = document.getElementById('finalScore');
const bestScoreEl = document.getElementById('bestScore');
const resultComment = document.getElementById('resultComment');
const youtubePlayer = document.getElementById('youtubePlayer');
const nextSongBtn = document.getElementById('nextSongBtn');
const songSearchInput = document.getElementById('songSearchInput');
const songSearchBtn = document.getElementById('songSearchBtn');
const playedSongIds = new Set();
let waitingForNextSong = false;

function sendNextYouTubeSong() {
    if (!youtubePlayer) return;

    youtubePlayer.contentWindow.postMessage(JSON.stringify({
        event: 'command',
        func: 'nextVideo',
        args: []
    }), 'https://www.youtube.com');
}

window.addEventListener('message', (event) => {
    if (event.origin !== 'https://www.youtube.com' || typeof event.data !== 'string') return;

    try {
        const message = JSON.parse(event.data);
        const videoId = message.info?.videoData?.video_id;
        if (message.event !== 'infoDelivery' || !videoId) return;

        if (playedSongIds.has(videoId) && waitingForNextSong) {
            sendNextYouTubeSong();
            return;
        }

        playedSongIds.add(videoId);
        waitingForNextSong = false;
    } catch (error) {
        // YouTube occasionally sends non-JSON messages.
    }
});

function searchYouTubeSongs() {
    if (!youtubePlayer || !songSearchInput) return;

    const searchTerm = songSearchInput.value.trim();
    if (!searchTerm) return;

    youtubePlayer.src = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(searchTerm)}&enablejsapi=1&autoplay=0`;
}

if (songSearchBtn) songSearchBtn.addEventListener('click', searchYouTubeSongs);
if (songSearchInput) {
    songSearchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') searchYouTubeSongs();
    });
}

if (nextSongBtn && youtubePlayer) {
    nextSongBtn.addEventListener('click', () => {
        waitingForNextSong = true;
        sendNextYouTubeSong();
    });
}

const jtSearchBtn = document.getElementById('jtSearchBtn');
if (jtSearchBtn) {
    jtSearchBtn.addEventListener('click', () => {
        let query = document.getElementById('jtSearchInput').value.trim().toLowerCase();
        let audioPlayer = document.getElementById('gameAudio');
        
        const sampleSongs = {
            "sunny": "https://www.bensound.com/bensound-music/bensound-sunny.mp3",
            "epic": "https://www.bensound.com/bensound-music/bensound-epic.mp3",
            "cute": "https://www.bensound.com/bensound-music/bensound-cute.mp3",
            "ukulele": "https://www.bensound.com/bensound-music/bensound-ukulele.mp3",
            "dubstep": "https://www.bensound.com/bensound-music/bensound-dubstep.mp3",
            "energy": "https://www.bensound.com/bensound-music/bensound-energy.mp3"
        };

        if (sampleSongs[query]) {
            audioPlayer.src = sampleSongs[query];
            audioPlayer.play();
            showCustomAlert("Musiqa", `"${query}" qo'shig'i ijro etilmoqda! 🎵`, "🎶");
        } else {
            audioPlayer.src = "https://www.bensound.com/bensound-music/bensound-ukulele.mp3";
            audioPlayer.play();
            showCustomAlert("Musiqa", "Topildi! Fon musiqasi yoqildi 🎶", "🎵");
        }
    });
}

function showScreen(screen) {
    [mainMenu, categoryScreen, quizScreen, resultScreen, exitScreen, adminScreen].forEach(s => {
        if (s) s.style.display = 'none';
    });
    if (screen) screen.style.display = 'flex';
}

function initCategories() {
    if (!categoryGrid || !adminCategorySelect) return;
    categoryGrid.innerHTML = '';
    adminCategorySelect.innerHTML = '';
    
    for (let key in quizData) {
        let card = document.createElement('button');
        card.className = 'category-card';
        card.type = 'button';
        card.textContent = quizData[key].title;
        card.addEventListener('click', () => startQuiz(key));
        categoryGrid.appendChild(card);

        let opt = document.createElement('option');
        opt.value = key;
        opt.textContent = quizData[key].title;
        adminCategorySelect.appendChild(opt);
    }
}
initCategories();

if (startMenuBtn) startMenuBtn.addEventListener('click', () => showScreen(categoryScreen));
if (exitGameBtn) exitGameBtn.addEventListener('click', () => showScreen(exitScreen));
if (backToMenuBtn) backToMenuBtn.addEventListener('click', () => showScreen(mainMenu));
if (reenterBtn) reenterBtn.addEventListener('click', () => showScreen(mainMenu));
if (adminBackBtn) adminBackBtn.addEventListener('click', () => showScreen(mainMenu));

if (adminLoginBtn) {
    adminLoginBtn.addEventListener('click', () => {
        if (passwordModal) passwordModal.style.display = 'flex';
        if (adminPasswordInput) {
            adminPasswordInput.value = '';
            adminPasswordInput.focus();
        }
        if (modalError) modalError.style.display = 'none';
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        if (passwordModal) passwordModal.style.display = 'none';
    });
}

function checkPassword() {
    if (adminPasswordInput && adminPasswordInput.value === "Alisher1411") {
        if (passwordModal) passwordModal.style.display = 'none';
        showScreen(adminScreen);
    } else {
        if (modalError) modalError.style.display = 'block';
        if (adminPasswordInput) {
            adminPasswordInput.value = '';
            adminPasswordInput.focus();
        }
    }
}

if (submitPasswordBtn) submitPasswordBtn.addEventListener('click', checkPassword);
if (adminPasswordInput) {
    adminPasswordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });
}

if (saveQuestionBtn) {
    saveQuestionBtn.addEventListener('click', async () => {
        let catKey = adminCategorySelect.value;
        let qText = document.getElementById('adminQuestionInput').value.trim();
        let ans0 = document.getElementById('adminAns0').value.trim();
        let ans1 = document.getElementById('adminAns1').value.trim();
        let ans2 = document.getElementById('adminAns2').value.trim();
        let ans3 = document.getElementById('adminAns3').value.trim();

        if (!qText || !ans0 || !ans1 || !ans2 || !ans3) {
            await showCustomAlert("Xatolik", "Barcha maydonlarni to'ldiring!", "❌");
            return;
        }

        quizData[catKey].questions.push({
            q: qText,
            answers: [ans0, ans1, ans2, ans3],
            correct: 0
        });
        localStorage.setItem('myQuizData', JSON.stringify(quizData));
        await showCustomAlert("Muvaffaqiyatli", "Savol muvaffaqiyatli saqlandi!", "✅");

        document.getElementById('adminQuestionInput').value = '';
        document.getElementById('adminAns0').value = '';
        document.getElementById('adminAns1').value = '';
        document.getElementById('adminAns2').value = '';
        document.getElementById('adminAns3').value = '';
    });
}

if (resetDataBtn) {
    resetDataBtn.addEventListener('click', async () => {
        let res = await showCustomConfirm("Tasdiqlash", "Barcha qo'shilgan savollar o'chib, dastlabki holatga qaytishini xohlaysizmi?", "🔄");
        if (res) {
            localStorage.removeItem('myQuizData');
            quizData = JSON.parse(JSON.stringify(defaultQuizData));
            initCategories();
            await showCustomAlert("Tozalandi", "Baza dastlabki holatga qaytarildi!", "✨");
        }
    });
}

if (homeBtn) {
    homeBtn.addEventListener('click', () => {
        stopTimer();
        showScreen(mainMenu);
    });
}

if (quitToMenuBtn) {
    quitToMenuBtn.addEventListener('click', async () => {
        let res = await showCustomConfirm("Menyuga qaytish", "Menyuga qaytishni xohlaysizmi? O'yin tugallanmagan hisoblanadi.", "🚪");
        if(res) {
            stopTimer();
            showScreen(mainMenu);
        }
    });
}

function startQuiz(categoryKey) {
    currentCategory = categoryKey;
    currentQuestions = quizData[categoryKey].questions.map(question => {
        const shuffledAnswers = question.answers.map((answer, index) => ({
            answer,
            isCorrect: index === question.correct
        }));

        for (let index = shuffledAnswers.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            [shuffledAnswers[index], shuffledAnswers[randomIndex]] = [
                shuffledAnswers[randomIndex],
                shuffledAnswers[index]
            ];
        }

        return {
            ...question,
            answers: shuffledAnswers.map(item => item.answer),
            correct: shuffledAnswers.findIndex(item => item.isCorrect)
        };
    });
    currentQuestionIndex = 0;
    score = 0;
    
    if (categoryTitle) categoryTitle.textContent = quizData[categoryKey].title;
    showScreen(quizScreen);
    
    startTimer();
    loadQuestion();
}

function startTimer() {
    stopTimer();
    timeLeft = 15 * 60;
    updateTimerDisplay();

    timerInterval = setInterval(async () => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            stopTimer();
            await showCustomAlert("Vaqt tugadi!", "Afsuski belgilangan vaqt tugadi.", "⏰");
            endQuiz();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
}

function updateTimerDisplay() {
    if (!timerBox) return;
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    timerBox.textContent = `⏳ ${minutes}:${seconds}`;
}

function loadQuestion() {
    if (nextBtn) nextBtn.style.display = 'none';
    let q = currentQuestions[currentQuestionIndex];
    
    let totalQ = currentQuestions.length;
    if (questionCounter) questionCounter.textContent = `${currentQuestionIndex + 1} / ${totalQ}`;
    
    let progressPercent = ((currentQuestionIndex) / totalQ) * 100;
    if (progressBar) progressBar.style.width = `${progressPercent}%`;

    if (questionText) questionText.textContent = q.q;
    
    if (answersContainer) {
        answersContainer.innerHTML = '';
        q.answers.forEach((ans, index) => {
            let btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = ans;
            btn.addEventListener('click', (e) => selectAnswer(index, q.correct, btn, e));
            answersContainer.appendChild(btn);
        });
    }
}

function showEmojiEffect(event, emojiSymbol) {
    const emoji = document.createElement('div');
    emoji.className = 'emoji-popup';
    emoji.textContent = emojiSymbol;
    
    const rect = event.target.getBoundingClientRect();
    emoji.style.left = `${rect.left + rect.width / 2}px`;
    emoji.style.top = `${rect.top}px`;
    
    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 1000);
}

function selectAnswer(selectedIndex, correctIndex, buttonElement, event) {
    if (!answersContainer) return;
    const buttons = answersContainer.querySelectorAll('.answer-btn');
    buttons.forEach((btn, idx) => {
        btn.style.pointerEvents = 'none';
        if (idx === correctIndex) {
            btn.classList.add('correct');
        } else if (idx === selectedIndex) {
            btn.classList.add('wrong');
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        playSound('correct');
        const emojis = ["🎉", "🔥", "👏", "⭐", "🚀", "💪"];
        showEmojiEffect(event, emojis[Math.floor(Math.random() * emojis.length)]);
    } else {
        playSound('wrong');
    }

    if (nextBtn) nextBtn.style.display = 'block';
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            loadQuestion();
        } else {
            endQuiz();
        }
    });
}

function endQuiz() {
    stopTimer();
    if (finalScore) finalScore.textContent = score;
    const totalQEl = document.getElementById('totalQuestions');
    if (totalQEl) totalQEl.textContent = currentQuestions.length;
    
    let currentBest = bestScores[currentCategory] || 0;
    if (score > currentBest) {
        bestScores[currentCategory] = score;
        localStorage.setItem('quizBestScores', JSON.stringify(bestScores));
        currentBest = score;
    }
    if (bestScoreEl) bestScoreEl.textContent = `${currentBest} / ${currentQuestions.length}`;
    
    if (resultComment) {
        if (score >= currentQuestions.length * 0.7) {
            resultComment.textContent = "Zo'r natija! 🏆";
        } else {
            resultComment.textContent = "Kallani ishlat! 🧠";
        }
    }
    
    showScreen(resultScreen);
}

if (retryBtn) {
    retryBtn.addEventListener('click', () => {
        startQuiz(currentCategory);
    });
}