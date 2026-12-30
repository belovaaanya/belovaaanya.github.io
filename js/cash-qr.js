import { darkenFrame } from "./dark-frame.js";
import { bio, en as EN } from "./data.js";
import { userFlow, checkFlow } from "./cash-qr-flow.js";
import { nbsp, caseActions, initTheme } from "./shared.js";
import { caseCover, caseAbout, caseTone, caseTakeaway, sectionLabel } from "./components.js";
import { livePin, liveNotes, playPortions } from "./portions.js";
import { swapLanguage, onLanguageLink } from "./lang-swap.js";

const T = {
  ru: {
    back: "Портфолио", name: "Снятие наличных без карты", title: "Спроектировала снятие наличных", accent: "без карты",
    lead: "QR вместо карты в приложении и банкомате Plata",
    devices: { phone: "Телефон", atm: "Банкомат" }, pause: "Остановить показ", play: "Продолжить показ",
    scene: ["На банкомате выбирают «No card? Use QR»", "Сканер под экраном читает QR с телефона", "Владелец подтверждает снятие по Face ID", "Банкомат выдаёт деньги", "Чек сразу приходит в приложение"],
    sceneAlt: ["Телефон с QR на $1,000", "Банкомат просит поднести QR к сканеру под экраном"],
    labels: { about: "О проекте", process: "Процесс", solution: "Решение", result: "Результат" },
    phrase: "Приложение создаёт QR на сумму, банкомат его сканирует, владелец подтверждает на телефоне",
    facts: [["Задача", "Карта дома, а нужны наличные. Выдать их можно только владельцу счёта"], ["Моя роль", "Разобрала 7 аналогов и собрала схему пути. Логику, правила и решения продумала сама, прототип собирали агенты Claude Code"], ["Срок", "2 рабочих дня на тестовое задание"], ["Результат", "Кликабельный прототип приложения и банкомата, 25 путей клиента и 50 компонентов в Figma. Запуска не было"]],
    takeaway: "Карта не нужна с первого экрана",
    tryIt: "Открыть прототип",
    process: ["Как пришла ", "к решению"], processLead: "Сначала посмотрела, как снимают деньги без карты у других, потом связала телефон и банкомат в одну схему",
    flowTitle: ["Сценарий ", "по шагам"], flowLead: "Номера на экранах ведут к комментариям рядом",
    edgeTitle: ["Если что-то ", "пошло не так"], edgeLead: "У каждого сбоя есть понятный следующий шаг",
    portions: [
      ["Точка входа", "Снятие лежит рядом с деньгами", ["home", "payments"], ["По условию задания снятие нельзя ставить рядом с Transfer и Deposit. Поэтому карточка стоит на главной над счетами", "Та же карточка есть в платежах, где её тоже ищут"]],
      ["Создание QR", "Условия видны до того, как появится QR", ["amount", "creating", "qr"], ["Счёт меняют здесь же, не уходя с экрана суммы", "Комиссия, итог и резерв стоят прямо над кнопкой", "Если ответ задержался, сумма всё равно резервируется один раз", "Срок QR идёт на самом экране, всего у клиента 24 часа"]],
      ["Где найти созданный QR", "Карточка лежит там же, где начиналось снятие", ["home-qr", "qr-list"], ["Карточка QR занимает место входа. Монета в углу QR говорит, что это наличные", "Зарезервированная сумма видна на счёте", "Несколько QR собраны в одном списке, первым стоит тот, что раньше истечёт"]],
      ["QR вне приложения", "Срок виден, даже когда Plata закрыта", ["lock-screen", "island"], ["QR открывается с экрана блокировки", "Остаток срока идёт в Dynamic Island"]],
      ["Ближайший банкомат", "Видно, где есть наличные, до того как идти", ["map", "atm-card"], ["Сразу сказано, что QR принимают только банкоматы Plata", "У каждого банкомата видно, есть ли в нём деньги", "Остаток, часы работы и купюры собраны под адресом", "Если денег мало, рядом предложен банкомат, где они есть"]],
      ["У банкомата", "Карта не нужна с первого экрана", ["atm-home", "atm-scan"], ["Вход по QR стоит рядом с обычным снятием", "Экран подсказывает, что сканер прямо под ним"]],
      ["Подтверждение", "Выдачу разрешает только владелец", ["confirm", "atm-code"], ["Банкомат, комиссия и итог видны до подтверждения", "«It wasn’t me» отменяет выдачу и блокирует QR", "Если на телефоне нет интернета, код приходит в SMS. Его набирают на экране банкомата"]],
      ["Выдача", "Деньги на руках, чек в приложении", ["atm-cash", "receipt"], ["Сумма и купюры, которые сейчас выйдут", "Предупреждение, что через 30 секунд банкомат заберёт деньги обратно", "В чеке видно, какими купюрами выданы деньги", "Отсюда сообщают о проблеме со снятием"]],
    ],
    edges: [
      ["Сумма больше доступной", "Экран говорит, сколько снять можно", ["amount-over", "amount-limit"], ["Не хватает денег на счёте. Одно нажатие ставит сумму, которой хватит вместе с комиссией", "Превышен дневной лимит. Видно, сколько осталось на сегодня, и лимит можно изменить"]],
      ["Пропал интернет", "Заполненное остаётся черновиком", ["draft-offline", "draft-home"], ["Сумма и счёт сохранены. Кнопка ждёт, пока вернётся связь", "Запрос ещё не ушёл, поэтому деньги не в резерве. Если связь пропадёт после нажатия, сначала проверяется, создан ли QR", "Связь вернулась, черновик ждёт на главной и открывает ту же сумму"], "Этих экранов нет в прототипе, они сделаны для портфолио"],
      ["Снимает не владелец", "Без подтверждения деньги не выходят", ["not-me", "atm-locked"], ["Снятие отменено, QR заблокирован, сумма снова доступна", "Можно написать в службу безопасности", "После трёх неверных кодов банкомат прямо говорит, что деньги не выданы"]],
      ["Деньги не забрали", "Сначала проверка, потом возврат", ["atm-checking", "refunded"], ["Пока идёт проверка, банкомат ничего не обещает и отправляет в приложение", "Пример, где часть денег забрали. Выданная и возвращённая суммы стоят отдельными строками"]],
    ],
    shots: { "home": "Главная", "payments": "Платежи", "amount": "Сумма", "creating": "Создание", "qr": "QR готов", "home-qr": "Главная с QR", "lock-screen": "Экран блокировки", "island": "Dynamic Island", "qr-list": "Все QR", "map": "Карта", "atm-card": "Карточка банкомата", "atm-home": "Начало", "atm-scan": "Скан", "confirm": "Face ID", "atm-code": "Нет интернета, код из SMS", "atm-cash": "Деньги", "receipt": "Чек", "amount-over": "Не хватает денег", "amount-limit": "Дневной лимит", "draft-offline": "Нет связи", "draft-home": "Черновик на главной", "not-me": "«Это не я»", "atm-locked": "Код не подошёл", "atm-checking": "Проверка", "refunded": "Возврат" },
    alts: { "home": "Главная приложения, карточка снятия по QR стоит над счетами", "payments": "Раздел платежей, внизу такая же карточка снятия по QR", "amount": "Сумма $1,000, счёт, комиссия и кнопка Create QR", "creating": "QR ещё собирается, под ним сказано, что сумма резервируется один раз", "qr": "Готовый QR на $1,000 с обратным отсчётом", "home-qr": "Главная, на месте карточки снятия лежит готовый QR", "lock-screen": "Экран блокировки с карточкой QR", "island": "Экран телефона вне приложения, в Dynamic Island сумма и остаток срока", "qr-list": "Шторка со всеми QR и ближайшими банкоматами", "map": "Карта банкоматов и список ближайших с отметкой о наличных", "atm-card": "Карточка банкомата с остатком денег, часами и соседним банкоматом", "atm-home": "Первый экран банкомата, кнопка для снятия по QR рядом с Withdraw", "atm-scan": "Банкомат просит поднести QR к сканеру под экраном", "confirm": "Телефон просит подтвердить снятие по Face ID", "atm-code": "Банкомат просит код из SMS, работает клавиатура", "atm-cash": "Банкомат выдал $1,000, купюры лежат в лотке", "receipt": "Чек на $1,000 с банкоматом, временем и купюрами", "amount-over": "Сумма $10,000 больше остатка, экран предлагает $5,000", "amount-limit": "Сумма $10,000 больше дневного лимита, рядом кнопка Change limit", "draft-offline": "Сумма на месте, сообщение No internet, кнопка Create QR не нажимается", "draft-home": "На главной карточка Finish your cash QR с кнопкой Continue", "not-me": "Снятие остановлено, QR заблокирован, резерв снят", "atm-locked": "Банкомат не подтвердил снятие и деньги не выдал", "atm-checking": "Банкомат проверяет снятие и отправляет в приложение", "refunded": "Возвращено $400, снято $600" },
    threatsHead: ["Что может случиться", "Что защищает деньги"],
    threats: [["Скриншот или фото QR", "Без подтверждения владельца деньги не выйдут"], ["Одна копия у двух банкоматов", "Первый скан закрепляет QR за одним банкоматом"], ["Чужой запрос на снятие", "«It wasn’t me» блокирует QR и снимает резерв"], ["Украли телефон", "Нужен Face ID владельца, пароль от телефона или приложения не подойдёт"], ["Вход с нового устройства", "Снятие по QR включается через 24 часа"], ["Просят показать QR", "Экран напоминает показывать его только банкомату"], ["Просят назвать код", "В SMS есть сумма и банкомат, и сказано, что Plata код не спрашивает"]],
    learned: "Что узнала", changed: "Что изменила",
    artifacts: {
      analogs: ["Разбор 7 аналогов", "У Т-Банка снятие по QR уже есть, но вход спрятан в платежах", "Поставила снятие на главную рядом с деньгами, а в списке банкоматов показала, где есть наличные"],
      path: ["Схема пути от приложения до наличных", "От QR до банкомата может пройти до 24 часов, а на месте телефон и банкомат работают вместе на трёх шагах", "В QR нет денег, сумма стоит в резерве. Сам QR ждёт клиента на главной и на экране блокировки"],
      threats: ["Копии QR мало, чтобы снять деньги", "QR легко выходит за пределы приложения: его можно сфотографировать, переслать или показать чужому", "Сам QR ничего не выдаёт. Последнее слово всегда за владельцем"],
      checks: ["Куда ведёт каждая проверка", "От скана до выдачи путь может прерваться в девяти местах", "У каждой проверки свой выход. Например, без интернета код из SMS вводят прямо на банкомате"],
    },
    analogsHead: ["Сервис", "Что увидела", "Что сделала"],
    analogs: [["Т-Банк", "Снятие по QR есть, вход спрятан в платежах", "Вход рядом с деньгами, а сумма, счёт и срок сказаны одной фразой"], ["BBVA México", "Снятие без карты по коду из приложения", "Код по SMS остаётся запасным путём без интернета"], ["Revolut", "Тёмная карта банкоматов со шторкой списка", "Взяла шторку «рядом» под картой"], ["Альфа-Банк", "Фильтры «Снять» и «Работает сейчас», часы у каждой точки", "У точки видно ещё и наличие денег"], ["Сбер", "В шторке карты видно наличие валют", "У каждого банкомата видно, есть ли наличные и какие купюры"], ["ВТБ", "Список точек в радиусе под картой", "В списке сразу видно, что QR принимают только банкоматы Plata"], ["Drinkit", "Карта меняет вид с масштабом, кнопка «Рядом со мной» всегда внизу", "Под картой сразу список ближайших"]],
    lanes: ["Телефон · приложение Plata", "Банкомат Plata"],
    flowLabels: ["отмена или прошло 24 часа, резерв снят", "нет", "пока обслуживает других"],
    flowNodes: ["*Раздел Cash|Главная, счёт|или Payments", "*Счёт|*и сумма", "*Хватает|*денег?", "Нажимает|*Create QR", "*QR готов|24 часа, сумма|в резерве", "*Подносит QR|*к банкомату", "*Ждёт клиента", "Нажимает|*«No card?|*Use QR»", "*Скан|4 проверки", "*Подтверждает|Face ID или|код из SMS", "*Выдача|списание,|затем деньги", "*Успех|*и чек", "*Ждёт|*следующего"],
    legend: ["основной путь", "назад или повтор", "с телефона на банкомат", "проверка", "шаг разобран ниже", "конец"], no: "нет",
    groups: [["Скан и проверка QR", ["*Сканер ждёт|QR", ["*QR читается?", "Подсказка про яркость|и 10–15 см"], ["*QR действует?", "Истёк или отменён,|«Create a new QR»"], ["*Не занят другим|*банкоматом?", "«This QR is|already in use»"], ["*Нет другого|*снятия?", "«Finish at the|other ATM first»"], "!*Закреплён|*за банкоматом"]],
      ["Подтверждение", ["*«Confirm on|*your phone»", ["*Телефон в сети?", "Код из SMS вводят|на банкомате"], ["*Это вы?", "«It wasn’t me», QR в|блоке, резерв снят"], "*Face ID 60 секунд,|код из SMS 2 минуты", ["*Успели вовремя?", "Денег нет,|QR остаётся активным"], "!*Подтверждено"]],
      ["Выдача", ["*Сервер разрешает|резерв → списание", "*«Take your cash»|30 секунд", ["*Вышли все деньги?", "Проверка, затем|чек или возврат"], ["*Забрали за 30 с?", "Купюры уходят назад,|деньги возвращаются"], "!*Чек в приложении|*Банкомат ждёт"]]],
    outcome: ["Что получилось ", "и что дальше"],
    outcomeText: ["Получился прототип, в котором телефон и банкомат отвечают друг другу. Его можно пройти самому",
      "Логику, правила и решения продумывала сама. Многие элементы отрисовала вручную, например монетки, градиенты и иконки для экрана успеха. Агенты Claude Code затем обновляли UI kit и собирали прототип",
      "На настоящем банкомате и с клиентами решение не проверялось. Ниже то, что я бы сделала дальше"],
    next: [["Проверить до запуска", "Дать прототип пяти людям: снять $500 без карты, найти вчерашний QR, отклонить чужой запрос"], ["Измерить после запуска", "Какая доля QR заканчивается выдачей денег, почему их отменяют и сколько обращений в поддержку"], ["Спросить у банка", "Передают ли банкоматы остаток денег сразу и сколько времени занимает возврат"]],
    note: "Нажимайте на экраны или Next. Интерфейс на английском, данные вымышленные", full: "Все сценарии на весь экран",
  },
  en: {
    back: "Portfolio", name: "Cash withdrawal without a card", title: "Designed cash withdrawal", accent: "without a card",
    lead: "A QR instead of a card in the Plata app and ATM",
    devices: { phone: "Phone", atm: "ATM" }, pause: "Pause the demo", play: "Resume the demo",
    scene: ["On the ATM the customer picks “No card? Use QR”", "The scanner below the screen reads the QR off the phone", "The owner confirms with Face ID", "The ATM gives out the cash", "The receipt lands in the app right away"],
    sceneAlt: ["A phone with a QR for $1,000", "The ATM asks to show the QR to the scanner below the screen"],
    labels: { about: "About", process: "Process", solution: "Solution", result: "Outcome" },
    phrase: "The app creates a QR for the amount, the ATM scans it, the owner confirms on the phone",
    facts: [["Problem", "The card is at home, but you need cash. Only the account owner may get it"], ["My role", "I reviewed 7 products and mapped the path. The logic, the rules and the decisions are mine, Claude Code agents built the prototype"], ["Timeline", "2 working days for a test assignment"], ["Outcome", "A clickable prototype of the app and the ATM, 25 customer paths and 50 Figma components. It was not launched"]],
    takeaway: "No card needed from the first screen",
    tryIt: "Open the prototype",
    process: ["How I got ", "to this solution"], processLead: "First I looked at how others give out cash without a card, then tied the phone and the ATM into one scheme",
    flowTitle: ["The flow, ", "step by step"], flowLead: "Numbers on the screens lead to the comments next to them",
    edgeTitle: ["When something ", "goes wrong"], edgeLead: "Every failure has a clear next step",
    portions: [
      ["Entry points", "Cash sits next to the money", ["home", "payments"], ["The brief ruled out a spot next to Transfer and Deposit, so the card sits on Home above the accounts", "The same card is in Payments, where people look for it too"]],
      ["Creating the QR", "The terms show up before the QR does", ["amount", "creating", "qr"], ["The account is changed right here, without leaving the amount", "The fee, the total and the hold sit right above the button", "If the answer is slow, the amount is still held only once", "The QR timer runs on the screen itself, the customer has 24 hours"]],
      ["Finding the QR later", "The card sits where the withdrawal began", ["home-qr", "qr-list"], ["The QR card takes the place of the entry. A coin in the corner of the QR says this is cash", "The amount on hold is visible on the account", "Several QRs live in one list, the first to expire comes first"]],
      ["The QR outside the app", "The time left is visible even when Plata is closed", ["lock-screen", "island"], ["The QR opens from the lock screen", "The time left runs in the Dynamic Island"]],
      ["The nearest ATM", "You see where there is cash before you go", ["map", "atm-card"], ["It says right away that only Plata ATMs accept the QR", "Every ATM shows whether it has cash", "Cash level, opening hours and bills sit under the address", "If cash is low, a nearby ATM that has it is offered"]],
      ["At the ATM", "No card needed from the first screen", ["atm-home", "atm-scan"], ["The QR entry sits next to the usual withdrawal", "The screen says the scanner is right below it"]],
      ["Confirmation", "Only the owner can release the cash", ["confirm", "atm-code"], ["The ATM, the fee and the total are visible before confirming", "“It wasn’t me” cancels the withdrawal and blocks the QR", "If the phone is offline, a code comes by SMS. It is typed on the ATM screen"]],
      ["Cash out", "Cash in hand, receipt in the app", ["atm-cash", "receipt"], ["The amount and the bills about to come out", "A warning that the ATM takes the bills back in 30 seconds", "The receipt shows which bills were given out", "A problem with the withdrawal is reported from here"]],
    ],
    edges: [
      ["The amount is too big", "The screen says how much is possible", ["amount-over", "amount-limit"], ["Not enough money on the account. One tap sets an amount that fits together with the fee", "Over the daily limit. What is left for today is visible, and the limit can be changed"]],
      ["The internet drops", "What was filled in stays as a draft", ["draft-offline", "draft-home"], ["The amount and the account are saved. The button waits for the connection", "The request has not been sent, so no money is on hold. If the connection drops after the tap, the app first checks whether the QR was created", "Back online, the draft waits on Home and opens the same amount"], "These screens are not in the prototype, they were made for the portfolio"],
      ["It isn’t the owner", "No confirmation, no cash", ["not-me", "atm-locked"], ["The withdrawal is cancelled, the QR is blocked, the amount is available again", "The customer can write to security", "After three wrong codes the ATM says plainly that no cash was given out"]],
      ["The cash was not taken", "First a check, then a refund", ["atm-checking", "refunded"], ["While the check runs, the ATM promises nothing and points to the app", "An example where part of the cash was taken. The withdrawn and the refunded amounts sit on separate lines"]],
    ],
    shots: { "home": "Home", "payments": "Payments", "amount": "Amount", "creating": "Creating", "qr": "QR ready", "home-qr": "Home with a QR", "lock-screen": "Lock screen", "island": "Dynamic Island", "qr-list": "All QRs", "map": "Map", "atm-card": "ATM details", "atm-home": "Start", "atm-scan": "Scan", "confirm": "Face ID", "atm-code": "No internet, a code by SMS", "atm-cash": "Cash", "receipt": "Receipt", "amount-over": "Not enough money", "amount-limit": "Daily limit", "draft-offline": "Offline", "draft-home": "Draft on Home", "not-me": "“It wasn’t me”", "atm-locked": "Wrong code", "atm-checking": "Checking", "refunded": "Refund" },
    alts: { "home": "App home, the cash QR card sits above the accounts", "payments": "Payments, the same cash QR card at the bottom", "amount": "Amount of $1,000, the account, the fee and the Create QR button", "creating": "The QR is being built, a line says the amount is held only once", "qr": "A ready QR for $1,000 with a countdown", "home-qr": "Home, the ready QR takes the place of the withdrawal card", "lock-screen": "Lock screen with the QR card", "island": "The phone outside the app, the amount and the time left in the Dynamic Island", "qr-list": "A sheet with all QRs and the nearest ATMs", "map": "ATM map and a list of the nearest ones with cash status", "atm-card": "ATM details with cash level, hours and a nearby ATM", "atm-home": "The ATM’s first screen, the QR button is next to Withdraw", "atm-scan": "The ATM asks to show the QR to the scanner below the screen", "confirm": "The phone asks to confirm the withdrawal with Face ID", "atm-code": "The ATM asks for the texted code, the keypad is active", "atm-cash": "The ATM gave out $1,000, the bills are in the tray", "receipt": "A $1,000 receipt with the ATM, the time and the bills", "amount-over": "$10,000 is more than the balance, the screen offers $5,000", "amount-limit": "$10,000 is over the daily limit, with a Change limit button", "draft-offline": "The amount is kept, a No internet message, Create QR is disabled", "draft-home": "Home with a Finish your cash QR card and a Continue button", "not-me": "The withdrawal is stopped, the QR is blocked, the hold is released", "atm-locked": "The ATM could not confirm the withdrawal and gave out no cash", "atm-checking": "The ATM is checking the withdrawal and points to the app", "refunded": "$400 refunded, $600 withdrawn" },
    threatsHead: ["What can happen", "What protects the money"],
    threats: [["A screenshot or photo of the QR", "No cash without the owner’s confirmation"], ["One copy, two ATMs", "The first scan locks the QR to one ATM"], ["Someone else’s request", "“It wasn’t me” blocks the QR and releases the hold"], ["A stolen phone", "It takes the owner’s Face ID, the phone or app passcode won’t do"], ["Sign-in on a new device", "Cash by QR turns on after 24 hours"], ["“Show me your QR”", "The screen reminds the customer to show it only to the ATM"], ["“Tell me your code”", "The SMS names the amount and the ATM, and says Plata never asks for the code"]],
    learned: "What I learned", changed: "What I changed",
    artifacts: {
      analogs: ["A review of 7 products", "T-Bank already has cash by QR, but the entry is buried in Payments", "I put cash on Home next to the money and showed in the ATM list where there is cash"],
      path: ["The path from the app to cash", "Up to 24 hours can pass between the QR and the ATM, and on the spot the phone and the ATM work together on three steps", "The QR holds no money, the amount stays on hold. The QR itself waits on Home and on the lock screen"],
      threats: ["A copy of the QR isn’t enough to get cash", "A QR easily leaves the app: people can photograph it, forward it or show it to a stranger", "The QR alone releases nothing. The owner always has the last word"],
      checks: ["Where each check leads", "From the scan to the cash the path can break in nine places", "Every check has its own way out. For example, without internet the texted code is typed right on the ATM"],
    },
    analogsHead: ["Product", "What I saw", "What I did"],
    analogs: [["T-Bank", "Cash by QR exists, the entry is buried in Payments", "The entry sits next to the money, and one sentence gives the amount, account and time"], ["BBVA México", "Cardless withdrawal by an in-app code", "An SMS code stays as the fallback without internet"], ["Revolut", "A dark ATM map with a list sheet", "Kept the “nearby” sheet under the map"], ["Alfa-Bank", "“Withdraw” and “Open now” filters, opening hours on every point", "Every point also shows whether there is cash"], ["Sber", "The map sheet shows which currencies are in stock", "Every ATM shows whether there is cash and which bills"], ["VTB", "A list of points within a radius under the map", "The list says right away that only Plata ATMs accept the QR"], ["Drinkit", "The map changes look with zoom, “Near me” always sits at the bottom", "The nearest ATMs are listed right under the map"]],
    lanes: ["Phone · Plata app", "Plata ATM"],
    flowLabels: ["cancelled, or 24 h passed, hold released", "no", "serves other customers meanwhile"],
    flowNodes: ["*Opens Cash|Home, account|or Payments", "*Picks account|*and amount", "*Enough|*money?", "Taps|*Create QR", "*QR ready|24 h, amount|on hold", "*At the ATM,|*shows the QR", "*Waits for|*a customer", "Taps|*“No card?|*Use QR”", "*Scan|4 checks", "*Confirm|Face ID or|one-time code", "*Cash out|charge, then|dispense", "*Success|*and receipt", "*Waits for|*the next one"],
    legend: ["main path", "back or retry", "phone to ATM", "decision", "step broken down below", "end"], no: "no",
    groups: [["Scan and QR check", ["*Scanner waits|for the QR", ["*Read the QR?", "Hint on brightness|and 10–15 cm"], ["*QR still valid?", "Expired or cancelled,|“Create a new QR”"], ["*Not in use at|*another ATM?", "“This QR is already|in use”"], ["*No other|*withdrawal?", "“Finish at the other|ATM first”"], "!*Locked to this ATM"]],
      ["Confirm", ["*“Confirm on|*your phone”", ["*Phone online?", "On the ATM “Text me|a code”, typed there"], ["*Is it you?", "“It wasn’t me”, QR|blocked, hold released"], "*Face ID 60 s,|one-time code 2 min", ["*Confirmed in time?", "No cash,|the QR stays active"], "!*Confirmed"]],
      ["Cash out", ["*Server allows it|hold becomes a charge", "*“Take your cash”|30 s to take it", ["*All cash out?", "A check, then a receipt|or a refund"], ["*Taken in 30 s?", "Bills retracted,|then a refund"], "!*Receipt in the app|*ATM waits again"]]],
    outcome: ["The outcome ", "and what is next"],
    outcomeText: ["The result is a prototype where the phone and the ATM respond to each other. You can walk through it yourself",
      "The logic, the rules and the decisions are mine. I drew many elements by hand, such as the coins, the gradients and the success screen icons. Claude Code agents then updated the UI kit and built the prototype",
      "It has not been tested on a real ATM or with customers. Below is what I would do next"],
    next: [["Test before launch", "Give the prototype to five people: withdraw $500 without a card, find yesterday’s QR, reject someone else’s request"], ["Measure after launch", "The share of QRs that end in cash, the reasons for cancellations and the number of support requests"], ["Ask the bank", "Whether ATMs report their cash level live, and how long a refund takes"]],
    note: "Tap the screens or Next. All data is fictional", full: "All scenarios full screen",
  },
};
// A number stays on one line with the word it counts.
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;

const isAtm = (name) => name.startsWith("atm-") && name !== "atm-card";
// Where a comment points on its screen, design px (phone 402 × 874, ATM 540 × 960), in the order of the portion's comments:
// the number [x, y], then the area that stays sharp [x, y, w, h].
const PINS = {
  "home": [[2, 349, 20, 292, 362, 100]], "payments": [[2, 713, 20, 658, 362, 98]],
  "amount": [[62, 295, 78, 277, 246, 36], [40, 727, 72, 704, 258, 46]], "creating": [[38, 584, 62, 528, 278, 74]], "qr": [[104, 528, 46, 526, 310, 56]],
  "home-qr": [[2, 349, 20, 306, 362, 86], [2, 667, 20, 624, 362, 86]], "qr-list": [[2, 413, 20, 396, 382, 88]], "lock-screen": [[2, 329, 20, 286, 362, 86]], "island": [[201, 120, 12, 11, 378, 92]],
  "map": [[74, 543, 108, 530, 184, 28], [2, 638, 20, 580, 362, 72]], "atm-card": [[50, 346, 72, 328, 260, 70], [150, 590, 18, 578, 366, 122]],
  "atm-home": [[326, 918, 344, 894, 166, 48]], "atm-scan": [[92, 850, 112, 624, 316, 244]], "confirm": [[2, 590, 20, 482, 362, 196], [2, 800, 20, 772, 362, 56]], "atm-code": [[58, 715, 104, 684, 340, 62]],
  "atm-cash": [[54, 739, 100, 716, 340, 50], [142, 799, 184, 788, 174, 24]], "receipt": [[2, 392, 20, 370, 362, 44], [50, 556, 76, 540, 250, 32]],
  "amount-over": [[2, 380, 20, 325, 362, 112]], "amount-limit": [[2, 380, 20, 325, 362, 112]], "draft-offline": [[2, 371, 20, 325, 362, 92], [106, 734, 128, 718, 146, 24]], "draft-home": [[2, 349, 20, 306, 362, 86]],
  "not-me": [[2, 478, 20, 397, 362, 178], [2, 724, 20, 696, 362, 56]], "atm-locked": [[108, 690, 44, 674, 452, 64]], "atm-checking": [[100, 752, 146, 674, 248, 92]], "refunded": [[2, 412, 20, 360, 362, 195]],
};
// Shot without a background: the page's silver moves under them.
const CLEAR = ["qr", "creating", "confirm", "confirmed"];
const image = (name, alt, cls = "") => {
  const [w, h] = isAtm(name) ? [540, 960] : [402, 874];
  return `<img${cls && ` class="${cls}"`} src="../assets/cash-qr/${name}${CLEAR.includes(name) ? "-clear" : ""}.webp" width="${w}" height="${h}" loading="lazy" alt="${alt}">`;
};
const phone = (inside) => `<div class="phone">${inside}</div>`;
// The ATM is cropped at the top: the screen's lower half, the reader and the cash slot carry the step.
const atm = (inside, step) => `<div class="atm" data-step="${step}"><div class="atm__screen"><div class="atm__view">${inside}</div></div>
  <div class="atm__deck" aria-hidden="true"><i class="atm__scanner"></i><i class="atm__tray"><i class="atm__cash"></i></i></div></div>`;

// One portion of the flow: a short claim, its screens and comments tied to numbers on the screens.
const portion = (t, [name, line, list, notes, origin]) => {
  let n = 0;
  const mixed = list.some(isAtm);
  const shots = list.map((id) => {
    const [w, h] = isAtm(id) ? [540, 960] : [402, 874];
    const inside = image(id, t.alts[id]) + PINS[id].map(([x, y, ...area]) => livePin([x / w * 100, y / h * 100], area, ++n, [w, h])).join("");
    return `<figure class="shot shot--${isAtm(id) ? "atm" : "phone"}"><figcaption>${mixed ? `<span>${t.devices[isAtm(id) ? "atm" : "phone"]}</span>` : ""}<b>${nbsp(t.shots[id])}</b></figcaption>${isAtm(id) ? atm(inside, id.slice(4)) : phone(inside)}</figure>`;
  }).join("");
  return `<div class="portion portion--live"><div class="portion__claim"><h3>${nbsp(name)}</h3><p>${nbsp(line)}</p>${origin ? `<p class="portion__origin">${nbsp(origin)}</p>` : ""}</div>
      <div class="portion__screens scroll-x" tabindex="0" role="group" aria-label="${name}"><div class="shots">${shots}</div></div>
      <ol class="portion__notes">${liveNotes(notes)}</ol></div>`;
};
const artifact = (t, key, body) => {
  const [name, learned, changed] = t.artifacts[key];
  return `<div class="artifact"><h3>${nbsp(name)}</h3>
      <dl class="artifact__why"><div><dt>${t.learned}</dt><dd>${nbsp(learned)}</dd></div><div><dt>${t.changed}</dt><dd>${nbsp(changed)}</dd></div></dl>${body}</div>`;
};

// The scene plays one withdrawal on both devices. STILL is the frame shown without motion.
const SCENE = [["qr", "atm-home"], ["qr", "atm-scan"], ["confirm", "atm-confirm"], ["confirmed", "atm-cash"], ["receipt", "atm-home"]];
const STILL = 1, STEP_MS = 2600;
const layers = (device, alt) => {
  const names = SCENE.map((pair) => pair[device]);
  return [...new Set(names)].map((name) => image(name, name === names[STILL] ? alt : "", name === names[STILL] ? "is-on" : "").replace("<img", `<img data-name="${name}"`).replace(' loading="lazy"', "")).join("");
};
const scene = (t) => `<div class="scene">
      <div class="scene__phone"><p class="scene__name">${t.devices.phone}</p>${phone(layers(0, t.sceneAlt[0]))}</div>
      <div class="scene__atm"><p class="scene__name">${t.devices.atm}</p>${atm(layers(1, t.sceneAlt[1]), SCENE[STILL][1].slice(4))}</div>
      <div class="scene__bar"><p class="scene__line">${t.scene.map((x, i) => `<span${i === STILL ? ' class="is-on"' : ""}>${nbsp(x)}</span>`).join("")}</p></div>
    </div>`;

const still = (name) => ({ as: isAtm(name) ? "atm" : "phone", src: `assets/cash-qr/${name}.webp`, size: isAtm(name) ? [1080, 1920] : [804, 1748] });
// An ATM screen from y down: the picture on its top half says nothing about the step.
const lower = (name, y) => ({ ...still(name), crop: [0, y, 1080, 1920 - y] });

// The page in one language, as inert markup: images and the prototype load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  const analogs = `<table class="analogs"><thead><tr>${t.analogsHead.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead>
    <tbody>${t.analogs.map(([n, saw, did]) => `<tr><th scope="row">${n}</th><td>${nbsp(saw)}</td><td>${nbsp(did)}</td></tr>`).join("")}</tbody></table>`;
  const threats = `<table class="analogs analogs--pair"><thead><tr>${t.threatsHead.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead>
    <tbody>${t.threats.map(([risk, guard]) => `<tr><th scope="row">${nbsp(risk)}</th><td>${nbsp(guard)}</td></tr>`).join("")}</tbody></table>`;
  const path = `<div class="scroll-x" tabindex="0" role="group" aria-label="${t.artifacts.path[0]}">${userFlow({ ...t, flow: [t.artifacts.path[0]] })}</div>
    <ul class="legend">${t.legend.map((x, i) => `<li><i class="key key--${["main", "back", "qr", "ask", "step", "end"][i]}"></i>${x}</li>`).join("")}</ul>`;
  const checks = `<div class="checks">${t.groups.map(([n, rows], i) => `<div class="card"><h4><i>${i + 1}</i>${n}</h4>${checkFlow(rows, t.no, n)}</div>`).join("")}</div>`;
  const portions = t.portions.map((x) => portion(t, x));
  page.innerHTML = `
  <header class="case-top" style="${caseTone("qr")}">
    <div class="actions qr-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="qr-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1>${t.title} <span class="bio__role">${t.accent}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    ${caseCover("qr", [still("qr"), lower("atm-scan", 800), still("confirm")])}
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts, action: `<a class="action action--primary" href="#prototype">${t.tryIt}</a>` })}
  <section>${scene(t)}</section>
  <section class="case">${sectionLabel(t.labels.process)}${head(t.process, t.processLead)}
    ${artifact(t, "analogs", analogs)}${artifact(t, "path", path)}</section>
  <section class="case">${sectionLabel(t.labels.solution)}${head(t.flowTitle, t.flowLead)}
    ${portions.join("")}</section>
  <section class="case">${head(t.edgeTitle, t.edgeLead)}
    ${t.edges.map((x) => portion(t, x)).join("")}${artifact(t, "threats", threats)}${artifact(t, "checks", checks)}</section>
  ${caseTakeaway(t.takeaway, [still("qr"), [lower("atm-home", 1230), lower("atm-scan", 1230)], still("receipt")])}
  <section class="case">${sectionLabel(t.labels.result)}${head(t.outcome)}
    <div class="case__summary">${t.outcomeText.map((x) => `<p>${nbsp(x)}</p>`).join("")}</div>
    <dl class="facts">${t.next.map(([name, text]) => `<div><dt>${name}</dt><dd>${nbsp(text)}</dd></div>`).join("")}</dl>
    <iframe class="qr-proto" id="prototype" src="app/?embed&lang=${lang}" loading="lazy" title="${t.name}"></iframe>
    <p class="qr-note">${nbsp(t.note)}</p>
    <div class="case__links"><a class="text-link text-link--out" href="full/" target="_blank" rel="noopener">${t.full}</a></div></section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(caseActions(bio, tr, lang));
  return page.content;
}

// Plays the scene while it is in view; the button stops it for good until pressed again.
function playScene(root) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "scene__toggle";
  button.dataset.live = "";
  root.querySelector(".scene__bar").append(button);
  let step = STILL, timer = 0, stopped = false, seen = false;
  const show = (i) => {
    step = i;
    root.querySelectorAll(".phone img, .atm img").forEach((img) => img.classList.toggle("is-on", SCENE[i].includes(img.dataset.name)));
    root.querySelector(".atm").dataset.step = SCENE[i][1].slice(4);
    root.querySelectorAll(".scene__line span").forEach((line, n) => line.classList.toggle("is-on", n === i));
  };
  const label = () => {
    const t = T[document.documentElement.lang];
    button.setAttribute("aria-label", stopped ? t.play : t.pause);
    button.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="${stopped ? "M8 5v14l11-7z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"}"/></svg>`;
  };
  const sync = () => {
    clearInterval(timer);
    root.classList.toggle("is-playing", seen && !stopped && !calm.matches);
    button.hidden = calm.matches;
    if (calm.matches) show(STILL);
    else if (seen && !stopped && !document.hidden) timer = setInterval(() => show((step + 1) % SCENE.length), STEP_MS);
  };
  button.addEventListener("click", () => { stopped = !stopped; label(); sync(); });
  button.addEventListener("langchange", label);
  new IntersectionObserver((entries) => { seen = entries.at(-1).isIntersecting; sync(); }, { threshold: 0.25 }).observe(root);
  document.addEventListener("visibilitychange", sync);
  calm.addEventListener("change", sync);
  label();
  sync();
  return button;
}

function setLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `${T[lang].name} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
const start = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
setLanguage(start);
app.append(build(start));
app.addEventListener("load", ({ target }) => {
  if (target.matches?.(".qr-proto")) darkenFrame(target);
}, true);

const toggle = document.getElementById("theme-toggle");
app.querySelector(".qr-bar").append(toggle);
initTheme();
playPortions(app);
const sceneToggle = playScene(app.querySelector(".scene"));

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  sceneToggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});
