/* Съдържание на Мезинска ТВ — v2 (04.12.2026)
   Източници: „Инструкции за настаняване“, отговорите на Николай във Viber и Airbnb (74 разговора),
   списъкът за снимки (номерата №… в коментарите = коя снимка от къщата ще влезе тук).
   img: null → стъпките се показват без снимка, с по-едър текст. */
window.MEZ_DATA = {
  ui: {
    bg: {
      welcome: "Добре дошли", welcomeHome: "Добре дошли", welcomeSub: "в Спа Вила Мезинска", place: "Широка лъка · Родопите",
      wifi: "Wi‑Fi", wifiScan: "Насочете камерата на телефона към кода", network: "Мрежа", password: "Парола",
      back: "Назад", ok: "Избор", menuHint: "Изберете със стрелките и натиснете OK",
      today: "Днес", now: "Сега", idle: "Натиснете който и да е бутон",
      days: ["Неделя", "Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък", "Събота"],
      months: ["януари","февруари","март","април","май","юни","юли","август","септември","октомври","ноември","декември"],
      scanMap: "Маршрут в Google Maps", km: "км", min: "мин пеша", car: "мин с кола", weatherOff: "Прогнозата се зарежда, когато има интернет",
      langName: "English"
    },
    en: {
      welcome: "Welcome", welcomeHome: "Welcome", welcomeSub: "to Spa Villa Mezinska", place: "Shiroka Laka · Rhodope Mountains",
      wifi: "Wi‑Fi", wifiScan: "Point your phone camera at the code", network: "Network", password: "Password",
      back: "Back", ok: "Select", menuHint: "Use the arrows and press OK",
      today: "Today", now: "Now", idle: "Press any button",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
      scanMap: "Directions in Google Maps", km: "km", min: "min walk", car: "min by car", weatherOff: "The forecast loads when the internet is on",
      langName: "Български"
    }
  },

  menu: [
    { id: "spa",     img: "img/dzhakuzi-vecher.jpg",    bg: "Спа",       en: "Spa",       icon: "spa" },
    { id: "yard",    img: "img/13-veranda.jpg",         bg: "Двор",      en: "Garden",    icon: "grill" },
    { id: "house",   img: "img/06-hol-kamina.jpg",      bg: "Къщата",    en: "House",     icon: "home" },
    { id: "kitchen", img: "img/10-kuhnya.jpg",          bg: "Кухня",     en: "Kitchen",   icon: "coffee" },
    { id: "help",                                       bg: "Аварии",    en: "Emergencies", icon: "help" },
    { id: "around",  img: "img/DJI_0870.jpg",           bg: "Наоколо",   en: "Around",    icon: "pin" },
    { id: "info",    img: "img/07-hol-trapezaria.jpg",  bg: "Важно",     en: "Info",      icon: "info" },
    { id: "again",   img: "img/vecher-hd.jpg",          bg: "Елате пак", en: "Come back", icon: "heart" }
  ],

  sections: {
    house: {
      title: { bg: "Къщата", en: "The house" },
      kicker: { bg: "Как работи всичко", en: "How everything works" },
      items: [
        { tile: "icon", ic: "sofa", img: "img/divan.jpg", /* 09.12 IMG_3465/3468/3471 */
          bg: { t: "Разтегателен диван", s: "Диван легло", steps: [
            "Хванете дивана отдолу, отпред, с две ръце и го издърпайте към себе си",
            "Преди това проверете дали зад дивана има достатъчно място, за да се отвори",
            "В дивана ще намерите халати, хавлии и спално бельо"],
            note: "Моля ви, разтягайте дивана само когато сте повече гости." },
          en: { t: "Sofa bed", s: "Sofa bed", steps: [
            "Grab the sofa underneath at the front with both hands and pull it towards you",
            "First make sure there is enough space behind the sofa for it to open",
            "Inside the sofa you will find robes, towels and bed linen"],
            note: "Please open the sofa bed only when there are more guests." } },
        { tile: "icon", ic: "armchair", img: "img/fotyoyl.jpg", /* 09.12 IMG_3504/3510/3513 */
          bg: { t: "Разтегателни фотьойли", s: "Фотьойл легло", steps: [
            "Хванете фотьойла отдолу, отпред, и го издърпайте към себе си",
            "Фотьойлът се разтяга на легло за един човек",
            "Завивки, чаршафи и хавлии — в шкафа над пералнята, 2-ри етаж. Във всяко отделение — комплект за един гост",
            "Високо е? Ползвайте малката дървена стълбичка в коридора"],
            note: "Моля ви, ползвайте фотьойлите и допълнителното бельо само когато сте повече гости." },
          en: { t: "Pull-out armchairs", s: "Armchair bed", steps: [
            "Grab the armchair underneath at the front and pull it towards you",
            "The armchair opens into a bed for one person",
            "Duvets, sheets and towels — in the cupboard above the washing machine, 2nd floor. Each compartment holds a set for one guest",
            "Too high? Use the small wooden step stool in the hallway"],
            note: "Please use the armchairs and the extra linen only when there are more guests." } },
        { ic: "wifi", img: null, wifiQr: true, /* №15 рутерът */
          bg: { t: "Wi‑Fi и интернет", s: "Wi‑Fi", steps: [
            "Мрежа: A1_4283 · Парола: 4C6ACD2562",
            "Най-лесно — насочете камерата на телефона към кода и се свържете",
            "Не се свързвате? Белият рутер е в спалнята — името и паролата са и отдолу",
            "Няма интернет? Изключете рутера от контакта за минута и пак включете",
            "Интернетът е бърз — става за работа и видео разговори"] },
          en: { t: "Wi‑Fi and internet", s: "Wi‑Fi", steps: [
            "Network: A1_4283 · Password: 4C6ACD2562",
            "Easiest — point your phone camera at the code and connect",
            "Can’t connect? The white router is in the bedroom — name and password are underneath",
            "No internet? Unplug the router for a minute and plug it back in",
            "Fast internet — good for work and video calls"] } },
        { tile: "icon", ic: "thermo", img: "img/otoplenie.jpg", /* 08.12 IMG_3267: панел ENGO над кафемашината */
          bg: { t: "Отопление и охлаждане", s: "Отопление", big: "22–24 °C", steps: [
            "Панелът за отопление и охлаждане е над кафемашината",
            "С бутоните − и + (1) изберете температурата",
            "Потвърдете с бутона ✓ (2)",
            "Горе в спалните има конвектори — пускате ги, ако ви е хладно",
            "Твърде топло или студено? Пишете на Ники — оправяме го от разстояние"] },
          en: { t: "Heating and cooling", s: "Heating", big: "22–24 °C", steps: [
            "The heating and cooling panel is above the coffee machine",
            "Use the − and + buttons (1) to choose the temperature",
            "Confirm with the ✓ button (2)",
            "The upstairs bedrooms have convector heaters — turn them on if you feel cold",
            "Too warm or too cold? Message Nicky — we fix it remotely"] } },
        { tile: "icon", ic: "drop", img: "img/boyler.jpg", /* №8 таблото на бойлера — снимки IMG_3241/3242/3246 (07.12) */
          bg: { t: "Топла вода", steps: [
            "Таблото на бойлера е на 2-ри етаж — вляво от вратата на банята",
            "Свети червено — бойлерът работи. Свети синьо — спрян е",
            "Това не е ключ за лампа — моля, не го изключвайте",
            "Водата е студена и свети синьо? Натиснете дисплея — светва червено и водата се затопля за около 20 минути"] },
          en: { t: "Hot water", steps: [
            "The water heater panel is on the 2nd floor — left of the bathroom door",
            "Red light — the heater is on. Blue light — it is off",
            "It is not a light switch — please leave it on",
            "Cold water and a blue light? Press the display — it turns red and the water is hot again in about 20 minutes"] } },
        { tile: "warn", ic: "drop", img: "img/boyler.jpg",
          bg: { t: "Няма топла вода?", s: "Няма топла вода?", steps: [
            "Таблото на бойлера е на 2-ри етаж — вляво от вратата на банята",
            "Свети синьо? Натиснете дисплея — светва червено",
            "Водата ще е топла след около 20 минути",
            "Пак е студена? Пишете на Ники"] },
          en: { t: "No hot water?", s: "No hot water?", steps: [
            "The water heater panel is on the 2nd floor — left of the bathroom door",
            "Blue light? Press the display — it turns red",
            "The water will be hot in about 20 minutes",
            "Still cold? Message Nicky"] } },
        { ic: "bulb", thumb: "img/osvetlenie-stalbishte.jpg", img: "img/osvetlenie-stalbi.jpg", /* 08.12 IMG_3268/3269: бутоните под стълбите до алармата */
          bg: { t: "Осветление", steps: [
            "Лампите на стълбището: трите бутона под стълбите — над панела на алармата",
            "Всеки бутон пуска и спира една от трите лампи",
            "Осветлението на двора се пуска само, автоматично",
            "Искате тъмно, за да гледате звездите? Пишете на Ники — ще го спрем"] },
          en: { t: "Lights", steps: [
            "Staircase lamps: the three buttons under the stairs — above the alarm panel",
            "Each button switches one of the three lamps on and off",
            "The garden lights switch on automatically",
            "Want darkness to watch the stars? Message Nicky — we turn them off"] } },
        { ic: "tv", thumb: "img/07-hol-trapezaria.jpg", img: "img/tv-dnevna-upatvane.jpg", /* №25; 09.12 IMG_3540 лентата Home на Samsung */
          bg: { t: "Телевизия в дневната", steps: [
            "Каналите — приложението „A1 Xplore TV“: над 100 канала. Бутона Home на дистанционното → лентата долу",
            "HBO Max и SkyShowtime — безплатно",
            "Всичко за къщата е в приложението „Спа Вила Мезинска“ — иконата „M“"],
            note: "Netflix не е включен — може да влезете със свой акаунт." },
          en: { t: "TV in the living room", steps: [
            "Channels — the “A1 Xplore TV” app: over 100 channels. Home button on the remote → the bar at the bottom",
            "HBO Max and SkyShowtime — free of charge",
            "Everything about the house is in the “Spa Villa Mezinska” app — the “M” icon"],
            note: "Netflix is not included — you can sign in with your own account." } },
        { tile: "icon", ic: "tv", img: "img/tv-spalnya-upatvane.jpg", /* №29; 09.12 IMG_3520/3526/3531; ТВ: Power on behavior = Last used input */
          bg: { t: "Телевизия в спалните", s: "ТВ в спалните", steps: [
            "Включете телевизора — отваря се екранът на A1. „A1 Xplore TV“ — над 200 канала, предаванията се връщат назад",
            "HBO Max и SkyShowtime — безплатно, на същия екран",
            "Всичко за къщата — в приложението „Спа Вила Мезинска“: бутона Home на дистанционното на телевизора → иконата „Mezinska“",
            "Обратно към A1: бутона за вход на дистанционното на телевизора → „HDMI 1 • A1 Smart box“",
            "Черен екран? Кутийката A1 е на стената под телевизора — проверете дали е включена"],
            note: "Не става? Пишете на Ники." },
          en: { t: "TV in the bedrooms", s: "Bedroom TV", steps: [
            "Turn on the TV — the A1 screen opens. “A1 Xplore TV” — over 200 channels, shows can be rewound",
            "HBO Max and SkyShowtime — free of charge, on the same screen",
            "Everything about the house — in the “Spa Villa Mezinska” app: the Home button on the TV remote → the “Mezinska” icon",
            "Back to A1: the input button on the TV remote → “HDMI 1 • A1 Smart box”",
            "Black screen? The A1 box is on the wall under the TV — check that it is on"],
            note: "Not working? Message Nicky." } },
        { ic: "fire", img: "img/06-hol-kamina.jpg", /* №27 */
          bg: { t: "Камината", steps: [
            "Слагайте само по 2–3 цепеници наведнъж",
            "Не оставяйте огъня без надзор",
            "Пепелта се изхвърля само напълно изстинала"],
            warn: "Много важно: твърде много дърва нагряват стената — телевизорът над камината може да се повреди." },
          en: { t: "The fireplace", steps: [
            "Only 2–3 logs at a time",
            "Never leave the fire unattended",
            "Empty the ash only when it is completely cold"],
            warn: "Very important: too much wood overheats the wall — the TV above the fireplace can be damaged." } },
        { ic: "bed", img: "img/08-spalnya.jpg",
          bg: { t: "Спални и легла", s: "Спални", steps: [
            "Две отделни спални с двойни легла",
            "В спалните има и разтегателни фотьойли",
            "В дневната на първия етаж — разтегателен диван"] },
          en: { t: "Bedrooms and beds", s: "Bedrooms", steps: [
            "Two separate bedrooms with double beds",
            "Pull-out armchairs in the bedrooms",
            "A sofa bed in the living room on the ground floor"] } },
        { ic: "washer", img: null, /* №32 */
          bg: { t: "Пералня и сушилня", s: "Пералня", steps: [
            "На 2-ри етаж — до вратата на банята",
            "Прахът за пране е долу в гардероба вляво от пералнята",
            "Препоръчваме пране на 60 °C",
            "Сушилнята: изпразвайте резервоара за вода след всяко сушене"],
            warn: "Задължително: центрофуга най-много 800 оборота.",
            ask: "Моля, не пускайте пералнята и сушилнята едновременно. Първо изперете, после преместете дрехите в сушилнята." },
          en: { t: "Washer and dryer", s: "Laundry", steps: [
            "On the 2nd floor — next to the bathroom door",
            "Detergent is in the bottom of the wardrobe to the left of the washer",
            "We recommend washing at 60 °C",
            "Dryer: empty the water tank after every use"],
            warn: "A must: spin speed 800 rpm maximum.",
            ask: "Please do not run the washer and the dryer at the same time. Wash first, then move the clothes to the dryer." } }
      ]
    },

    kitchen: {
      title: { bg: "Кухня", en: "Kitchen" },
      kicker: { bg: "Кафе, продукти, вода", en: "Coffee, supplies, water" },
      items: [
        { ic: "coffee", clip: "video/kafemashina.mp4", video: "qr/video-kafe.svg", img: "img/kafemashina.jpg", /* De'Longhi Magnifica S ECAM 22.110 */
          bg: { t: "Кафемашината", steps: [
            "Сложете чаша, включете и изчакайте бутоните да светнат зелено",
            "Вляво — едно или две къси кафета, вдясно — едно или две дълги",
            "Кафето на зърна е от нас — в долното чекмедже вляво от фурната",
            "Сипвайте зърната в контейнера отгоре. Не въртете кръглото копче"] },
          en: { t: "Coffee machine", steps: [
            "Place a cup, switch it on and wait for the green lights",
            "Left — one or two short coffees, right — one or two long ones",
            "Coffee beans are on us — in the bottom drawer left of the oven",
            "Pour beans into the container on top. Do not turn the round knob"] } },
        { tile: "warn", ic: "coffee", clip: "video/kafe-miga.mp4", video: "qr/video-kafe-miga.svg", img: "img/kafemashina.jpg",
          bg: { t: "Кафемашината мига?", s: "Кафемашината не работи?", steps: [
            "Издърпайте тавичката с контейнера и изхвърлете утайката",
            "Изпразвайте я винаги, когато вадите тавичката — дори да е почти празна",
            "Още мига? Напълнете резервоара отдясно с вода до MAX",
            "Не помага? Изключете я от контакта за минута или пишете на Ники"] },
          en: { t: "Coffee machine flashing?", s: "Coffee machine not working?", steps: [
            "Pull out the drip tray with the container and empty the grounds",
            "Empty it every time you pull out the tray — even if it is almost empty",
            "Still flashing? Fill the water tank on the right up to MAX",
            "Still not working? Unplug it for a minute or message Nicky"] } },
        { tile: "warn", ic: "coffee", clip: "video/kafe-triagalnik.mp4", img: "img/kafe-shtipka.jpg", /* 08.12 IMG_3287 + видео 06 (clip: след „идеално“) */
          bg: { t: "Червен триъгълник?", s: "Червен триъгълник", steps: [
            "Изключете кафемашината от контакта за минута и я включете пак",
            "Не помага? Изключете я от бутона и извадете резервоара за вода",
            "Отворете капака отстрани, стиснете двата червени бутона и извадете частта бавно",
            "Измийте я под чешмата — само с вода, без препарат",
            "Върнете я и натиснете PUSH, докато щракне. Затворете капака и върнете резервоара"],
            warn: "Не излиза? Стиснете с пръсти сивата щипка вдясно (снимката). Не дърпайте насила — ако пак не става, пишете на Ники." },
          en: { t: "Red triangle?", s: "Red triangle", steps: [
            "Unplug the coffee machine for a minute, then plug it back in",
            "Still on? Switch it off with the button and take out the water tank",
            "Open the side door, squeeze both red buttons and slide the unit out slowly",
            "Rinse it under the tap — water only, no detergent",
            "Put it back and press PUSH until it clicks. Close the door and put the tank back"],
            warn: "Stuck? Pinch the grey clip on the right (see photo). Never force it — if it still won't come out, message Nicky." } },
        { ic: "drop", img: "img/10-kuhnya.jpg",
          bg: { t: "Вода за пиене", steps: [
            "Чешмяната вода в Широка лъка е чудесна — няма нужда да купувате",
            "Газирана минерална вода — от извора в Михалково, по пътя"] },
          en: { t: "Drinking water", steps: [
            "Tap water in Shiroka Laka is excellent — no need to buy any",
            "Sparkling mineral water — from the spring in Mihalkovo, on the way"] } },
        { ic: "washer", img: "img/sadomialna.jpg", /* 08.12 IMG_3297: бутоните отгоре на вратата */
          bg: { t: "Съдомиялната", s: "Съдомиялна", steps: [
            "Отворете вратата — бутоните са отгоре, на ръба на вратата",
            "Бутон 1 — включване",
            "Бутон 2 — изберете програма; избраната светва в синьо (3)",
            "Затворете вратата — съдомиялната тръгва сама"],
            note: "Съвет: сложете таблетката направо вътре в съдомиялната, а не в отделението за таблетка — така съдовете се измиват по-добре." },
          en: { t: "Dishwasher", steps: [
            "Open the door — the buttons are on top, on the edge of the door",
            "Button 1 — power on",
            "Button 2 — choose a programme; the selected one lights up blue (3)",
            "Close the door — the dishwasher starts by itself"],
            note: "Tip: put the tablet straight inside the dishwasher, not in the tablet compartment — the dishes come out cleaner." } },
        { ic: "pantry", img: null, /* №20 съдомиялна, №21 шкафът с продуктите, №31 гардеробът */
          bg: { t: "Какво има в кухнята", s: "Какво има", steps: [
            "Сол, захар, олио, гъби, парцали и салфетки — в кухнята",
            "Таблетки за съдомиялната — в кухненския шкаф",
            "Големи чували за боклук — до пералнята",
            "Прахосмукачката — в шкафа под стълбите",
            "Може да пуснете съдомиялната и на тръгване"] },
          en: { t: "What the kitchen has", steps: [
            "Salt, sugar, oil, sponges, cloths and napkins — in the kitchen",
            "Dishwasher tablets — in the kitchen cupboard",
            "Large rubbish bags — next to the washing machine",
            "The vacuum cleaner — in the cupboard under the stairs",
            "You can start the dishwasher when you leave"] } }
      ]
    },
    spa: {
      title: { bg: "Спа", en: "Spa" },
      kicker: { bg: "Джакузи и сауна", en: "Hot tub and sauna" },
      items: [
        { flag: true, ic: "cover", clip: "video/pokrivalo.mp4", video: "qr/video-cover.svg", img: "img/dzhakuzi-vecher.jpg", /* №35 видео покривалото: youtu.be/YfN-lQ4TfXY */
          bg: { t: "Как да отворите джакузито", s: "Отваряне на джакузи", steps: [
            "Повдигнете покривалото и го сгънете на две",
            "Натиснете стойката с крак, повдигнете с ръка и го оставете изправено на стойката",
            "Най-лесно е с двама — по един от всяка страна"],
            ask: "Пазете покривалото и го затваряйте винаги, когато не ползвате джакузито — така водата остава топла и чиста. За кратко време се наложи да купим няколко нови покривала." },
          en: { t: "How to open the hot tub", s: "Opening the hot tub", steps: [
            "Lift the cover and fold it in half",
            "Press the lifter with your foot, lift with your hand and leave it upright on the lifter",
            "Easiest with two people — one on each side"],
            ask: "Please take care of the cover and close it whenever you are not using the hot tub — the water stays warm and clean. We have had to replace several covers recently." } },
        { ic: "tub", img: "img/pult-dzhakuzi.jpg", /* пултът Arctic Spas, бутоните отбелязани */
          bg: { t: "Управление на джакузито", s: "Джакузи", big: "38 °C", steps: [
            "Бутон 1 — пуска дюзите на по-слаб режим",
            "Бутонът с мехурчетата — всички дюзи на силен режим",
            "Бутонът със слънцето — осветлението",
            "Стрелките — желаната температура; джакузито я поддържа и е винаги топло"],
            ask: "Моля, не натискайте бутоните, задраскани в червено — те са за специални настройки." },
          en: { t: "Hot tub controls", big: "38 °C", steps: [
            "Button 1 — jets on the gentle setting",
            "The bubbles button — all jets on the strong setting",
            "The sun button — the lights",
            "The arrows — your preferred temperature; the hot tub keeps it and is always warm"],
            ask: "Please do not press the buttons crossed out in red — they are for special settings." } },
        { ic: "sauna", thumb: "img/05-sauna.jpg", img: "img/sauna-tablo.jpg", /* 08.12 IMG_3271/3273: таблото Harvia вдясно от вратата */
          bg: { t: "Финландска сауна", s: "Сауна", big: "75 °C", steps: [
            "Таблото е вдясно от вратата на сауната",
            "Бутон 1 включва и изключва сауната, бутон 2 — осветлението",
            "Сауната тръгва на 75 °C — препоръчваме я. Друга температура: бутоните − и +",
            "Горе (3) се вижда температурата в момента. Загрява за около 40 минути",
            "Без обувки и джапанки вътре, седнете на суха кърпа"],
            ask: "Моля, изключвайте сауната след всяко ползване." },
          en: { t: "Finnish sauna", big: "75 °C", steps: [
            "The panel is to the right of the sauna door",
            "Button 1 turns the sauna on and off, button 2 — the light",
            "The sauna starts at 75 °C — our recommendation. Another temperature: the − and + buttons",
            "At the top (3) you see the current temperature. It heats up in about 40 minutes",
            "No shoes or flip-flops inside, sit on a dry towel"],
            ask: "Please switch the sauna off after every use." } },
        { ic: "star", img: "img/03-dzhakuzi-zima.jpg", /* 08.12 Николай: зимната снимка */
          bg: { t: "Жокер от Ники", steps: [
            "Най-хубаво е в студените дни — колкото по-студено е навън, толкова по-приятно е в джакузито",
            "Водата е около 40 °C, каквото и да е времето навън",
            "Нощем, под звездите, е страхотно — най-хубавото във вилата",
            "Децата — винаги с възрастен до джакузито",
            "Пийте вода — топлата вода и сауната обезводняват"] },
          en: { t: "Nicky’s tip", steps: [
            "It is best on cold days — the colder it is outside, the better it feels in the hot tub",
            "The water is about 40 °C, whatever the weather outside",
            "At night, under the stars, it is amazing — the best thing here",
            "Children — always with an adult near the hot tub",
            "Drink water — hot water and the sauna dehydrate you"] } }
      ]
    },

    yard: {
      title: { bg: "Двор", en: "Garden" },
      kicker: { bg: "Барбекю и веранда", en: "Barbecue and veranda" },
      items: [
        { flag: true, ic: "grill", clip: "video/barbekyu.mp4", video: "qr/video-bbq.svg", img: "img/barbekyu.jpg", /* №38 газовият вентил, №39 резервната бутилка */
          bg: { t: "Газово барбекю", steps: [
            "Преди готвене намажете леко скарата с мазнина — приборите са в шкафа в кухнята",
            "Гответе на по-слаб огън — на силен пламък капе мазнина и храната изгаря",
            "Веднага след готвене почистете скарата с телената четка, докато е топла",
            "Накрая затворете всички копчета и крана на бутилката"],
            note: "Бутонът за запалване не работи надеждно — ползвайте запалка. Някой винаги да наблюдава барбекюто." },
          en: { t: "Gas barbecue", steps: [
            "Before cooking, lightly grease the grill — the utensils are in the kitchen cupboard",
            "Cook on a lower flame — on high, fat drips and the food burns",
            "Right after cooking, clean the grill with the wire brush while it is still warm",
            "At the end, turn off all the knobs and close the valve on the gas bottle"],
            note: "The ignition button is unreliable — use a lighter. Someone should always watch the barbecue." } },
        { ic: "awning", clip: "video/tenti.mp4", video: "qr/video-tenti.svg", img: "img/tenti.jpg", /* №26 тентите */
          bg: { t: "Тенти на верандата", s: "Тенти", steps: [
            "Дистанционните са на стената до телевизора и камината — всяко е за една тента",
            "Стрелката нагоре отваря, надолу прибира, точката спира",
            "Бутонът с крушката пали и гаси светлините на тентата",
            "При дъжд, сняг или силен вятър — приберете ги. И след ползване"],
            warn: "Когато на покрива има сняг, не разпъвайте тентите — снегът може да се плъзне върху тях и да ги счупи." },
          en: { t: "Veranda awnings", s: "Awnings", steps: [
            "The remotes are on the wall by the TV and fireplace — one per awning",
            "Up arrow opens, down arrow closes, the dot stops",
            "The bulb button turns the awning lights on and off",
            "In rain, snow or strong wind — close them. And after use"],
            warn: "When there is snow on the roof, do not open the awnings — the snow can slide onto them and break them." } },
        { ic: "umbrella", img: "img/12-dvor-dzhakuzi.jpg", /* №41 чадърът */
          bg: { t: "Чадърът в двора", s: "Чадър", steps: [
            "Отваряйте и затваряйте чадъра внимателно",
            "При силен вятър задължително го свийте — пазите себе си и околните"] },
          en: { t: "Garden umbrella", s: "Umbrella", steps: [
            "Open and close the umbrella carefully",
            "Always close it in strong wind — for your safety and others’"] } },
        { ic: "cushion", img: "img/11-veranda-gledka.jpg", /* №40 сандъците */
          bg: { t: "Меки части и шалтета", s: "Шалтета", steps: [
            "Дивана на верандата — меките части са под балкона, до верандата",
            "Столовете при барбекюто — възглавничките са в черните сандъци до барбекюто",
            "Шезлонгите — шалтетата са в черния сандък, където стоят и шезлонгите"] },
          en: { t: "Cushions and pads", s: "Cushions", steps: [
            "Veranda sofa — the cushions are under the balcony, next to the veranda",
            "Barbecue chairs — the seat pads are in the black chests by the barbecue",
            "Sun loungers — the pads are in the black chest where the loungers are kept"] } },
        { ic: "snow", img: "img/zima-sneg.jpg", /* №43 — 08.12 снимка от Николай */
          bg: { t: "Зима и сняг", s: "Сняг", steps: [
            "През зимата може да навали сняг през нощта",
            "Лопати за сняг има на всички площадки",
            "Стълбите и площадките — внимавайте, може да е хлъзгаво",
            "Зимно паркирайте под къщата, на основния път"] },
          en: { t: "Winter and snow", s: "Snow", steps: [
            "In winter it can snow overnight",
            "There are snow shovels on every terrace",
            "Steps and terraces can be slippery — take care",
            "In winter park below the house, on the main road"] } }
      ]
    },
    around: {
      title: { bg: "Наоколо", en: "Around" },
      kicker: { bg: "Времето и препоръките на Ники", en: "Weather and Nicky’s tips" },
      items: [
        { ic: "sun", kind: "weather",
          bg: { t: "Времето", steps: [], note: "Широка лъка има два сезона — зима и почти зима. Вземете си връхни дрехи!" },
          en: { t: "Weather", steps: [], note: "Shiroka Laka has two seasons — winter and almost winter. Bring a warm jacket!" } },
        { ic: "food", dist: "3", unit: "min", map: "qr/map-rodopchani.svg",
          bg: { t: "Ресторант „Родопчани“", s: "Родопчани", steps: [
            "Един от най-добрите ресторанти в Родопите",
            "Може да поръчате храна и за вкъщи"] },
          en: { t: "Rodopchani restaurant", steps: [
            "One of the best restaurants in the Rhodopes",
            "You can also order food to take home"] } },
        { ic: "shop", dist: "5", unit: "min", map: "qr/map-shop.svg",
          bg: { t: "Магазин на площада", steps: [
            "Тръгнете наляво по главния път до централния площад",
            "Добре зареден, има и лед. Наблизо — пекарна"] },
          en: { t: "Village shop", steps: [
            "Walk left along the main road to the central square",
            "Well stocked, even ice. A bakery is nearby"] } },
        { ic: "village", dist: "3", unit: "min", map: "qr/map-village.svg",
          bg: { t: "Архитектурният резерват", s: "Старото село", steps: [
            "Старите родопски къщи, мостчетата и църквата",
            "Кафенета и разходки покрай реката"] },
          en: { t: "The old village", steps: [
            "Old Rhodope houses, stone bridges and the church",
            "Cafés and walks along the river"] } },
        { ic: "gondola", dist: "10", unit: "car", map: "qr/map-lift.svg",
          bg: { t: "Кабинков лифт Стойките", s: "Лифт Стойките", steps: [
            "Най-новият лифт на Пампорово — 5 км",
            "Ски и сноуборд през зимата, гледки през лятото"] },
          en: { t: "Stoykite gondola", steps: [
            "The newest gondola of Pamporovo — 5 km",
            "Skiing in winter, views in summer"] } },
        { ic: "cave", dist: "30", unit: "km", map: "qr/map-throat.svg",
          bg: { t: "Дяволското гърло", steps: [
            "Пещера с подземен водопад",
            "Една от най-известните пещери в България"] },
          en: { t: "Devil’s Throat Cave", steps: [
            "A cave with an underground waterfall",
            "One of the best-known caves in Bulgaria"] } },
        { ic: "cave", dist: "30", unit: "km", map: "qr/map-yagodina.svg",
          bg: { t: "Ягодинската пещера", steps: [
            "Пещера с богата украса от сталактити",
            "Посещението е с екскурзовод"] },
          en: { t: "Yagodina Cave", steps: [
            "A cave rich in stalactites",
            "Visits are guided"] } },
        { ic: "cart", img: "img/DJI_0870.jpg",
          bg: { t: "Голямо пазаруване", s: "Пазаруване", steps: [
            "Големи магазини — в Девин и Смолян",
            "Месо и зеленчуци за барбекюто — най-добре по пътя",
            "Пътувате от Пловдив? Ягодите преди Кричим са чудесни"] },
          en: { t: "Big shopping", steps: [
            "Supermarkets — in Devin and Smolyan",
            "Meat and vegetables for the barbecue — best bought on the way",
            "Driving from Plovdiv? Try the strawberries before Krichim"] } }
      ]
    },

    help: {
      title: { bg: "Аварии", en: "Emergencies" },
      kicker: { bg: "Ако нещо не работи", en: "If something does not work" },
      items: [
        { ic: "phone", kind: "contact",
          bg: { t: "Пишете на Ники", steps: [] },
          en: { t: "Message Nicky", steps: [] } },
        { tile: "icon", ic: "leak", img: "img/spirane-voda.jpg", /* 07.12 снимки IMG_3212–3219: крановете зад чекмеджето под мивката */
          bg: { t: "Теч? Спрете водата", s: "Тече вода в кухнята", steps: [
            "Отворете чекмеджето под мивката",
            "Хванете го с двете ръце отстрани, издърпайте го докрай и го повдигнете нагоре — така излиза",
            "Отзад вляво са двата крана — червеният е за топлата вода, синият за студената",
            "Завъртете двете дръжки напреки на тръбата — водата спира. После пишете на Ники"] },
          en: { t: "Leak? Shut off the water", s: "Kitchen leak", steps: [
            "Open the drawer under the sink",
            "Hold it with both hands at the sides, pull it all the way out, then lift it up — it comes out",
            "At the back on the left are the two valves — red for hot water, blue for cold",
            "Turn both handles across the pipe — the water stops. Then message Nicky"] } },
        { tile: "icon", ic: "leak", img: "img/kran-peralnya.jpg", /* 08.12 снимки IMG_3250/3253/3254 */
          bg: { t: "Тече вода при пералнята?", s: "Тече вода при пералнята", steps: [
            "Пералнята и сушилнята са на 2-ри етаж — до вратата на банята",
            "Кранът е зад тях — отдясно, в процепа между пералнята и сушилнята",
            "Завъртете дръжката напреки на тръбата — водата спира",
            "После пишете на Ники"] },
          en: { t: "Leak at the washing machine?", s: "Leak at the washer", steps: [
            "The washer and dryer are on the 2nd floor — next to the bathroom door",
            "The valve is behind them — on the right, in the gap between the washer and the dryer",
            "Turn the handle across the pipe — the water stops",
            "Then message Nicky"] } },
        { tile: "icon", ic: "leak", img: "img/kran-glaven.jpg", /* 09.12 IMG_3350–3356: шахтата вдясно от входната врата */
          bg: { t: "Главен спирателен кран", s: "Главен кран", steps: [
            "Шахтата с крана е вдясно от входната врата на къщата",
            "Капакът е лек — подпъхнете под ръба му предмет от кухнята, например ножица",
            "Повдигнете капака и го махнете",
            "Завъртете дръжката на крана напреки на тръбата — водата в къщата спира"],
            note: "Ползвайте го, когато тече вода и не спира. После пишете на Ники." },
          en: { t: "Main water shut-off valve", s: "Main valve", steps: [
            "The valve is in the small pit to the right of the front door",
            "The cover is light — slide something from the kitchen, like scissors, under its edge",
            "Lift the cover and put it aside",
            "Turn the valve handle across the pipe — the water to the house stops"],
            note: "Use it when water is leaking and will not stop. Then message Nicky." } },
        { tile: "icon", ic: "bolt", img: "img/tablo-tok.jpg", /* 08.12 снимки IMG_3264–3266: главното табло в дневната */
          bg: { t: "Няма ток? Проверете таблото", s: "Няма ток?", steps: [
            "Няма ток в цялото село? Изчакайте — обикновено е за кратко",
            "Само в къщата? Таблото е в дневната — вляво от входната врата, над дивана",
            "Отворете капака — всички прекъсвачи трябва да са нагоре",
            "Има ли някой надолу? Вдигнете го нагоре — токът се връща",
            "Пада пак веднага? Изключете уреда, пуснат последен, и пишете на Ники"] },
          en: { t: "No power? Check the fuse box", s: "No power?", steps: [
            "No power in the whole village? Wait — it is usually short",
            "Only the house? The fuse box is in the living room — left of the front door, above the sofa",
            "Open the cover — all switches should be up",
            "Is one of them down? Push it back up — the power comes back",
            "Trips again straight away? Unplug the last appliance and message Nicky"] } },
        { ic: "tubx", img: null,
          bg: { t: "Джакузито не грее", steps: [
            "Не пипайте таблото и кабелите",
            "Пишете на Ники — пускаме го от разстояние"] },
          en: { t: "Hot tub not heating", steps: [
            "Do not touch the control panel or cables",
            "Message Nicky — we restart it remotely"] } },
        { ic: "gas", img: null,
          bg: { t: "Мирише на газ", steps: [
            "Затворете крана на газовата бутилка",
            "Отворете прозорците, без огън и без ключове за ток",
            "Излезте навън и звънете на 112"] },
          en: { t: "Smell of gas", steps: [
            "Close the valve on the gas bottle",
            "Open the windows; no flames, do not touch light switches",
            "Go outside and call 112"] } },
        { ic: "extinguisher", img: null, /* №16 */
          bg: { t: "Пожарогасител и аптечка", s: "Пожарогасител, аптечка", steps: [
            "Пожарогасителят е до барбекюто",
            "Аптечката е в шкафа до пералнята",
            "При пожар — излезте навън и звънете на 112"] },
          en: { t: "Fire extinguisher and first aid", s: "Extinguisher, first aid", steps: [
            "The fire extinguisher is next to the barbecue",
            "The first-aid kit is in the cupboard next to the washing machine",
            "In case of fire — get outside and call 112"] } },
        { ic: "sos", kind: "emergency",
          bg: { t: "Спешни случаи", steps: [
            "Линейка, пожарна, полиция: 112"] },
          en: { t: "Emergency", steps: [
            "Ambulance, fire, police: 112"] } }
      ]
    },

    info: {
      title: { bg: "Важно", en: "Good to know" },
      kicker: { bg: "Правила и тръгване", en: "Rules and check-out" },
      items: [
        { ic: "crown", img: "img/12-dvor-dzhakuzi.jpg",
          bg: { t: "Вие сте господарят на къщата", s: "Къщата е ваша", steps: [
            "Вилата е само за вас — без персонал",
            "Създадохме я с много любов — грижете се за нея така, както бихме ние",
            "Грижете се за децата край двора и джакузито"] },
          en: { t: "The house is all yours", steps: [
            "The villa is just for you — no staff",
            "We built it with love — please care for it as we would",
            "Keep an eye on children around the garden and hot tub"] } },
        { ic: "clock", img: null,
          bg: { t: "Настаняване и освобождаване", s: "Часовете", big: "15:00 · 11:00", steps: [
            "Настаняване след 15:00",
            "Освобождаване до 11:00 — за да подготвим вилата за следващите гости",
            "По-рано или по-късно? Възможно е, ако няма резервация след вас — срещу доплащане и след уговорка с Ники"] },
          en: { t: "Check-in and check-out", s: "Times", big: "15:00 · 11:00", steps: [
            "Check-in from 15:00",
            "Check-out by 11:00 — so we can prepare the villa for the next guests",
            "Earlier or later? Possible if there is no booking after you — for an extra charge, agreed with Nicky in advance"] } },
        { ic: "info", img: null, /* 08.12 от сайта: Правила на къщата */
          bg: { t: "Правила на къщата", s: "Правила", steps: [
            "Без домашни любимци",
            "Пушенето е разрешено само на верандите и в двора — вътре има датчици за дим",
            "Децата — винаги под надзор край джакузито, стълбите и верандите",
            "Камерите са само в двора, за охрана. Вътре няма камери"] },
          en: { t: "House rules", s: "Rules", steps: [
            "No pets",
            "Smoking only on the verandas and in the garden — there are smoke detectors inside",
            "Children — always supervised near the hot tub, stairs and verandas",
            "Cameras are only in the garden, for security. There are none inside"] } },
        { ic: "car", img: "img/parking.jpg", /* 08.12: 1 = под къщата IMG_7173, 2 = дронът от instr3, 3 = пред къщата на улицата IMG_3707 */
          bg: { t: "Паркиране", steps: [
            "Паркирайте под къщата — на около 10 метра от вилата, така багажът лесно се пренася на ръка (снимка 1)",
            "Може на самия тротоар, успоредно на пътя, или с колата качена на калдъръмената улица — и в двата случая не пречите на никого (снимка 2)",
            "Няма място? Паркирайте на разклона точно преди къщата — на малкия площад, там също е добре (снимка 3)"] },
          en: { t: "Parking", steps: [
            "Park below the house — about 10 metres from the villa, so luggage is easy to carry by hand (photo 1)",
            "You can park on the pavement, parallel to the road, or with the car up on the cobbled lane — either way you do not block anyone (photo 2)",
            "No space? Park at the turn just before the house — on the small square, that is fine too (photo 3)"] } },
        { ic: "trash", img: null, /* №22 кошчетата */
          bg: { t: "Боклукът", steps: [
            "Контейнерът е долу, на улицата",
            "Не ви се слиза? Оставете завързаните чували в кухнята — ние ще ги изхвърлим",
            "Големи чували има до пералнята"] },
          en: { t: "Rubbish", steps: [
            "The rubbish bin is down on the street",
            "Rather not? Leave the tied bags in the kitchen — we will take them out",
            "Large bags are next to the washing machine"] } },
        { id: "leave", ic: "key", img: null, /* №44 кутията с ключа */
          bg: { t: "Преди да тръгнете", big: "11:00", steps: [
            "Поставете покривалото на джакузито",
            "Приберете тентите и възглавниците, затворете газта на барбекюто",
            "Може да пуснете съдомиялната на тръгване",
            "Заключете и върнете ключа в кутията",
            "Искате да останете по-дълго? Възможно е, ако няма резервация след вас — срещу доплащане, след уговорка с Ники"] },
          en: { t: "Before you leave", big: "11:00", steps: [
            "Put the cover on the hot tub",
            "Close the awnings, bring in the cushions, close the barbecue gas",
            "You can start the dishwasher as you leave",
            "Lock up and put the key back in the key box",
            "Want to stay longer? Possible if there is no booking after you — for an extra charge, agreed with Nicky"] } }
      ]
    }
  },

  // Режим „камина“ — снимки, които се сменят, когато никой не ползва дистанционното
  idleImages: ["img/DJI_0886.jpg", "img/03-dzhakuzi-zima.jpg", "img/05-sauna.jpg", "img/08-spalnya.jpg", "img/10-kuhnya.jpg"],

  // Фон за всеки раздел
  backgrounds: {
    home: "img/vecher-hd.jpg", house: "img/06-hol-kamina.jpg", spa: "img/dzhakuzi-vecher.jpg",
    kitchen: "img/10-kuhnya.jpg", yard: "img/13-veranda.jpg", around: "img/DJI_0870.jpg", weather: "img/veranda-zalez.jpg", help: "img/08-spalnya.jpg",
    info: "img/07-hol-trapezaria.jpg", again: "img/vecher-hd.jpg"
  },

  place: { lat: 41.6799, lon: 24.5801 }
};
