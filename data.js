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
    { id: "info",    img: "img/07-hol-trapezaria.jpg",  bg: "Важно",     en: "Info",      icon: "info" },
    { id: "kitchen", img: "img/10-kuhnya.jpg",          bg: "Кухня",     en: "Kitchen",   icon: "coffee" },
    { id: "around",  img: "img/DJI_0870.jpg",           bg: "Наоколо",   en: "Around",    icon: "pin" },
    { id: "help",                                       bg: "Помощ",     en: "Help",      icon: "help" },
    { id: "again",   img: "img/vecher-hd.jpg",          bg: "Елате пак", en: "Come back", icon: "heart" }
  ],

  sections: {
    house: {
      title: { bg: "Къщата", en: "The house" },
      kicker: { bg: "Как работи всичко", en: "How everything works" },
      items: [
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
        { ic: "thermo", img: null, /* №12 дисплеят над кафемашината, №13 конвекторите */
          bg: { t: "Топло и уютно", s: "Отопление", big: "22–24 °C", steps: [
            "Температурата се сменя от дисплея над кафемашината",
            "Подовото отопление пускаме ние — още преди да пристигнете",
            "Горе в спалните има конвектори — пускате ги, ако ви е хладно",
            "Твърде топло или студено? Пишете на Ники — оправяме го от разстояние"] },
          en: { t: "Warm and cosy", s: "Heating", big: "22–24 °C", steps: [
            "Change the temperature on the display above the coffee machine",
            "We switch the floor heating on before you arrive",
            "The upstairs bedrooms have convector heaters — turn them on if you feel cold",
            "Too warm or too cold? Message Nicky — we fix it remotely"] } },
        { ic: "drop", img: null, /* №8 таблото на бойлера */
          bg: { t: "Топла вода", steps: [
            "Бойлерът има табло на 2-ри етаж — вляво от вратата на банята",
            "Това не е ключ за лампа — моля, не го изключвайте",
            "Ако водата изстине: проверете дали таблото е включено",
            "След включване водата се затопля за около 20 минути"] },
          en: { t: "Hot water", steps: [
            "The water heater has a switch panel on the 2nd floor, left of the bathroom door",
            "It is not a light switch — please leave it on",
            "If the water goes cold, check that the panel is on",
            "After switching on, the water is hot again in about 20 minutes"] } },
        { ic: "tv", img: "img/07-hol-trapezaria.jpg", /* №25 */
          bg: { t: "Телевизия в дневната", steps: [
            "Каналите са в приложенията на телевизора — над 100 канала в A1",
            "Има HBO Max, Netflix и SkyShowtime — безплатно",
            "Към този наръчник — иконата „Мезинска“"] },
          en: { t: "TV in the living room", steps: [
            "Channels are in the TV apps — over 100 channels in A1",
            "HBO Max, Netflix and SkyShowtime — free of charge",
            "Back to this guide — the “Mezinska” icon"] } },
        { ic: "tv", img: "img/08-spalnya.jpg", /* №29 */
          bg: { t: "Телевизия в спалните", s: "ТВ в спалните", steps: [
            "Включете телевизора с първото дистанционно",
            "Включете устройството A1 с второто дистанционно",
            "Превключете телевизора на HDMI"] },
          en: { t: "TV in the bedrooms", s: "Bedroom TV", steps: [
            "Turn on the TV with the first remote",
            "Turn on the A1 box with the second remote",
            "Switch the TV to HDMI"] } },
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
        { ic: "sofa", img: null, /* №28 видео разтягане — TODO: как се разтяга */
          bg: { t: "Разтегателен диван", s: "Диван легло", steps: [
            "Диванът в дневната се разтяга за още двама гости",
            "Спално бельо, хавлии и халати за тях — в двете ракли под дивана",
            "Във всяка ракла — комплект за един човек"],
            note: "Моля ви, разтягайте дивана само когато сте повече гости." },
          en: { t: "Sofa bed", steps: [
            "The living-room sofa opens into a bed for two more guests",
            "Linen, towels and robes for them — in the two chests under the sofa",
            "Each chest holds a set for one person"],
            note: "Please open the sofa bed only when there are more guests." } },
        { ic: "armchair", img: null, /* №30 видео фотьойла — TODO: как се разтяга */
          bg: { t: "Разтегателни фотьойли", s: "Фотьойл легло", steps: [
            "В спалните има фотьойли, които стават на легло",
            "Завивки, чаршафи, хавлии и халати за тях — в гардероба над пералнята и сушилнята"],
            note: "Моля ви, ползвайте фотьойлите и допълнителното бельо само когато сте повече гости." },
          en: { t: "Pull-out armchairs", s: "Armchair bed", steps: [
            "The bedrooms have armchairs that turn into beds",
            "Blankets, sheets, towels and robes for them — in the cupboard above the washer and dryer"],
            note: "Please use the armchairs and extra linen only when there are more guests." } },
        { ic: "washer", img: null, /* №32 */
          bg: { t: "Пералня и сушилня", s: "Пералня", steps: [
            "Пералнята е за вас — прахът за пране е до нея",
            "Препоръчваме пране на 60 °C",
            "Сушилнята: преди пускане проверете резервоара за вода да не е пълен, а след това го изпразнете"],
            warn: "Задължително: центрофуга най-много 800 оборота." },
          en: { t: "Washer and dryer", s: "Laundry", steps: [
            "Feel free to use the washing machine — detergent is next to it",
            "We recommend washing at 60 °C",
            "Dryer: check the water tank is not full before you start, and empty it afterwards"],
            warn: "A must: spin speed 800 rpm maximum." } }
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
        { ic: "coffee", clip: "video/kafe-miga.mp4", video: "qr/video-kafe-miga.svg", img: "img/kafemashina.jpg",
          bg: { t: "Кафемашината мига?", s: "Мига?", steps: [
            "Издърпайте тавичката с контейнера и изхвърлете утайката",
            "Изпразвайте я винаги, когато вадите тавичката — дори да е почти празна",
            "Още мига? Напълнете резервоара отдясно с вода до MAX",
            "Не помага? Изключете я от контакта за минута или пишете на Ники"] },
          en: { t: "Coffee machine flashing?", s: "Flashing?", steps: [
            "Pull out the drip tray with the container and empty the grounds",
            "Empty it every time you pull out the tray — even if it is almost empty",
            "Still flashing? Fill the water tank on the right up to MAX",
            "Still not working? Unplug it for a minute or message Nicky"] } },
        { ic: "drop", img: "img/10-kuhnya.jpg",
          bg: { t: "Вода за пиене", steps: [
            "Чешмяната вода в Широка лъка е чудесна — няма нужда да купувате",
            "Газирана минерална вода — от извора в Михалково, по пътя"] },
          en: { t: "Drinking water", steps: [
            "Tap water in Shiroka Laka is excellent — no need to buy any",
            "Sparkling mineral water — from the spring in Mihalkovo, on the way"] } },
        { ic: "pantry", img: null, /* №20 съдомиялна, №21 шкафът с продуктите, №31 гардеробът */
          bg: { t: "Какво има в кухнята", s: "Какво има", steps: [
            "Сол, захар, олио, гъби, парцали и салфетки — в кухнята",
            "Таблетки за съдомиялната — в кухненския шкаф",
            "Големи чували за боклук — до пералнята",
            "Може да пуснете съдомиялната и на тръгване"] },
          en: { t: "What the kitchen has", steps: [
            "Salt, sugar, oil, sponges, cloths and napkins — in the kitchen",
            "Dishwasher tablets — in the kitchen cupboard",
            "Large rubbish bags — next to the washing machine",
            "You can start the dishwasher when you leave"] } }
      ]
    },
    spa: {
      title: { bg: "Спа", en: "Spa" },
      kicker: { bg: "Джакузи и сауна", en: "Hot tub and sauna" },
      items: [
        { flag: true, ic: "cover", clip: "video/pokrivalo.mp4", video: "qr/video-cover.svg", img: "img/12-dvor-dzhakuzi.jpg", /* №35 видео покривалото: youtu.be/YfN-lQ4TfXY */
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
        { ic: "sauna", img: "img/05-sauna.jpg", /* №36 видео сауната */
          bg: { t: "Финландска сауна", s: "Сауна", big: "75 °C", steps: [
            "Таблото е вляво от вратата: единият бутон включва сауната, другият — светлината",
            "Загрява бързо — за около 40 минути",
            "Температурата се регулира със стрелките на таблото — препоръчваме около 75 °C",
            "Осветлението на сауната е добре да остане включено",
            "Без обувки и джапанки вътре, седнете на суха кърпа"],
            ask: "Моля, изключвайте сауната след всяко ползване." },
          en: { t: "Finnish sauna", big: "75 °C", steps: [
            "The panel is left of the door: one button turns on the sauna, the other the light",
            "It heats up quickly — in about 40 minutes",
            "Set the temperature with the arrows on the panel — we recommend about 75 °C",
            "It is best to leave the sauna light on",
            "No shoes or flip-flops inside, sit on a dry towel"],
            ask: "Please switch the sauna off after every use." } },
        { ic: "star", img: "img/dzhakuzi-vecher.jpg",
          bg: { t: "Жокер от Ники", steps: [
            "Джакузито нощем, под звездите — най-хубавото във вилата",
            "Децата — винаги с възрастен до джакузито",
            "Пийте вода — топлата вода и сауната обезводняват"] },
          en: { t: "Nicky’s tip", steps: [
            "The hot tub at night, under the stars — the best thing here",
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
            "При дъжд, сняг или силен вятър — приберете ги. И след ползване"] },
          en: { t: "Veranda awnings", s: "Awnings", steps: [
            "The remotes are on the wall by the TV and fireplace — one per awning",
            "Up arrow opens, down arrow closes, the dot stops",
            "The bulb button turns the awning lights on and off",
            "In rain, snow or strong wind — close them. And after use"] } },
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
        { ic: "bulb", img: "img/dzhakuzi-vecher.jpg", /* №42 ключовете */
          bg: { t: "Осветление на двора", s: "Осветление", steps: [
            "Дежурното осветление на двора се пуска само, автоматично",
            "Искате тъмно, за да гледате звездите? Пишете на Ники — ще го спрем"] },
          en: { t: "Garden lights", s: "Lights", steps: [
            "The garden lights switch on automatically",
            "Want darkness to watch the stars? Message Nicky — we turn them off"] } },
        { ic: "snow", img: null, /* №43 */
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
      title: { bg: "Помощ", en: "Help" },
      kicker: { bg: "Ако нещо не работи", en: "If something does not work" },
      items: [
        { ic: "phone", kind: "contact",
          bg: { t: "Пишете на Ники", steps: [] },
          en: { t: "Message Nicky", steps: [] } },
        { ic: "drop", img: null,
          bg: { t: "Няма топла вода", steps: [
            "Таблото на бойлера: 2-ри етаж, вляво от вратата на банята",
            "Включете го, ако е изключено",
            "Водата ще е топла след около 20 минути",
            "Пак е студена? Пишете на Ники"] },
          en: { t: "No hot water", steps: [
            "Water heater panel: 2nd floor, left of the bathroom door",
            "Switch it on if it is off",
            "The water will be hot in about 20 minutes",
            "Still cold? Message Nicky"] } },
        { ic: "bolt", img: null, /* №6–7 главното табло */
          bg: { t: "Спря токът", steps: [
            "Ако е в цялото село — изчакайте, обикновено е за кратко",
            "Само в къщата? Проверете главното табло за паднал предпазител",
            "След спиране на тока бойлерът и джакузито може да останат изключени — пишете на Ники"] },
          en: { t: "Power cut", steps: [
            "If the whole village is dark — wait, it is usually short",
            "Only the house? Check the main panel for a tripped switch",
            "After a power cut the water heater and hot tub may stay off — message Nicky"] } },
        { ic: "leak", img: null, /* №9–10 крановете */
          bg: { t: "Тече вода", steps: [
            "Затворете малкото кранче под мивката или тоалетната",
            "Не спира? Затворете главния кран на водата",
            "Обадете се веднага на Ники"] },
          en: { t: "Water leak", steps: [
            "Close the small valve under the sink or toilet",
            "Still leaking? Close the main water valve",
            "Call Nicky straight away"] } },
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
            "По-рано или по-късно? Ако е свободно, Ники ще ви каже предварително"] },
          en: { t: "Check-in and check-out", s: "Times", big: "15:00 · 11:00", steps: [
            "Check-in from 15:00",
            "Check-out by 11:00 — so we can prepare the villa for the next guests",
            "Earlier or later? If the house is free, Nicky will let you know"] } },
        { ic: "car", img: "img/instr3.jpg", /* №1 паркирането */
          bg: { t: "Паркиране", steps: [
            "На тротоара до калдъръмената улица под къщата",
            "В Широка лъка паркирането на тротоара е разрешено",
            "До вилата са около 10 метра пеша"] },
          en: { t: "Parking", steps: [
            "On the pavement by the cobbled lane below the house",
            "In Shiroka Laka parking on the pavement is allowed",
            "The villa is about 10 metres on foot"] } },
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
            "Изгасете лампите; може да пуснете съдомиялната",
            "Заключете и върнете ключа в кутията",
            "Искате да останете по-дълго? Питайте Ники — ако няма гости след вас, става"] },
          en: { t: "Before you leave", big: "11:00", steps: [
            "Put the cover on the hot tub",
            "Close the awnings, bring in the cushions, close the barbecue gas",
            "Switch off the lights; you can start the dishwasher",
            "Lock up and put the key back in the key box",
            "Want to stay longer? Ask Nicky — if no one is arriving, it is fine"] } }
      ]
    }
  },

  // Режим „камина“ — снимки, които се сменят, когато никой не ползва дистанционното
  idleImages: ["img/06-hol-kamina.jpg", "img/dzhakuzi-vecher.jpg", "img/vecher-hd.jpg", "img/03-dzhakuzi-zima.jpg", "img/05-sauna.jpg", "img/07-hol-trapezaria.jpg"],

  // Фон за всеки раздел
  backgrounds: {
    home: "img/vecher-hd.jpg", house: "img/06-hol-kamina.jpg", spa: "img/dzhakuzi-vecher.jpg",
    kitchen: "img/10-kuhnya.jpg", yard: "img/13-veranda.jpg", around: "img/DJI_0870.jpg", weather: "img/veranda-zalez.jpg", help: "img/08-spalnya.jpg",
    info: "img/07-hol-trapezaria.jpg", again: "img/vecher-hd.jpg"
  },

  place: { lat: 41.6799, lon: 24.5801 }
};
