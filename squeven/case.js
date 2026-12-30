import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { SIZE, AREA_SIZE, SCREENS, DEMO, PLAYS, WIDE, WIDE_SIZE, PANEL_SIZE } from "./screens.js";
import { caseCover, caseAbout, caseTone, caseTakeaway, sectionLabel } from "../js/components.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";
import { livePin, liveNotes, playPortions } from "../js/portions.js";

const APP = "https://squeven.app/";
const PLAY = "https://play.google.com/store/apps/details?id=app.squeven";
const IMG = "../assets/squeven/";

// Screens are shots of the real app with a made-up trip
const T = {
  ru: {
    back: "Портфолио", title: "Спроектировала приложение", accent: "для общих трат",
    lead: "Сервисам для сплита не хватало пары с общим бюджетом. Мы с мужем-разработчиком сделали Squeven для себя, и в нём пара считается одним участником",
    play: "Попробовать в Google Play", open: "Открыть в браузере", note: "Это экраны самого приложения. Поездка, имена и суммы вымышленные, а рукописные суммы, иконки, персонажи, а на большом экране шапка и форма поверх списка — моё предложение, в приложении их пока нет",
    demoLabel: "Короткий сценарий, от расхода до закрытого долга", pause: "Пауза", resume: "Смотреть",
    demo: [["Группа", "Сразу видно, сколько мне должны"], ["Новый расход", "Лари пересчитаны в евро"], ["Балансы", "Аня и Дима считаются вместе"], ["Перевод", "Сумма уже подставлена"], ["Готово", "Я в расчёте со всеми"]],
    labels: { about: "О проекте", process: "Процесс", solution: "Решение", result: "Результат" },
    phrase: "Расход делится по людям, а рассчитывается пара как один участник. Ни один из семи сервисов в сравнении так не умеет",
    facts: [["Задача", "В поездке платят по очереди. Сервисы считают каждого отдельно и показывают долги даже между людьми с общим бюджетом"], ["Моя роль", "Моя часть это идея считать пару вместе, описание функций, референсы и правки интерфейса. Каркас кода и вход через Google сделал муж"], ["Срок", ""], ["Результат", "Приложение работает в браузере, а с 29 декабря 2026 года есть в Google Play. Цифр использования и проверки на людях в кейсе пока нет"]],
    takeaway: "Общий бюджет включают один раз, и спрашивать о нём в каждом расходе не нужно",
    parts: [["Как пришли ", "к решению"], ["Сценарий ", "по шагам"], ["Когда всё идёт ", "не по плану"]],
    partLeads: ["Сравнение, правило расчёта и пример с числами", "Номера на экранах ведут к комментариям рядом", "Что приложение делает без сети и без курса валюты"],
    scenes: [
      { title: "Записать расход за несколько секунд", lead: "Нужны только сумма и пара слов. Остальное уже заполнено", shots: [
        ["trips", "Группы", "Список групп, Грузия крупно с суммой 34,93 €, ниже квартира и день рождения", ["Группа, в которой сейчас тратят, стоит первой и крупно. Сумму видно, не открывая её", "Остальные группы занимают по строке. Цвет группы сохраняется и внутри неё"]],
        ["group", "Группа", "Экран группы «Грузия», мне должны 34,93 €, ниже перевод от Бориса и расходы по дням", ["Главная цифра стоит первой, со словами «Тебе должны». Угадывать по знаку не нужно", "Кто вернёт деньги, видно сразу. Нажатие открывает готовый перевод", "Расходы идут по дням. На строке видно, кто платил и за что", "Новый расход добавляют внизу, там, где лежит большой палец"]],
        ["add", "Новый расход", "Форма нового расхода, хинкали за 186 лари, это 65,10 €, платит Дима", ["Под суммой сразу евро, поэтому ошибку в валюте видно до сохранения", "Все категории в одной строке, выбирают одним нажатием", "Плательщик, участники и дата уже подставлены. Их меняют, только если нужно"]],
      ] },
      { title: "Сказать расход вслух", lead: "Когда руки заняты, расход можно продиктовать одной фразой", shots: [
        ["voice", "Запись голоса", "Экран записи голоса, волна движется вместе с речью, над ней подсказка, что сказать", ["Подсказка перечисляет, что стоит назвать, поэтому заучивать команды не нужно", "Волна движется вместе с голосом, поэтому видно, что запись идёт. Ниже отсчёт секунд"]],
        ["voice-heard", "Форма из фразы", "Форма заполнена из фразы, вино за 45 лари, платил Борис, делим на троих", ["Фраза остаётся на экране, её можно сверить с формой или вернуть всё как было", "Под строками стоят слова, из которых они получились. Сохраняет расход всё равно человек"]],
      ] },
      { title: "Скидываться только за своё", lead: "Вино пьют не все, и ужин у каждого свой. Это решают на одном экране", shots: [
        ["split", "На троих", "Вино за 45 лари делят трое из пяти, по 15 лари, Дима и Катя приглушены", ["Сколько выйдет на каждого, видно сразу, пока выбираешь людей", "Участников выбирают по лицам. Дима и Катя не пьют, поэтому они приглушены"]],
        ["split-exact", "Точными суммами", "Ужин за 90 лари, у каждого своя сумма, осталось 12 лари", ["У каждого своя сумма, все поля на одном экране", "Остаток посчитан, и его можно разделить поровну одной кнопкой"]],
      ] },
      { title: "Считать пару вместе", lead: "Общий бюджет включают один раз, и спрашивать о нём в каждом расходе не нужно", shots: [
        ["pair-offer", "Предложение", "Аня предлагает считать пару вместе, кнопки «Согласиться» и «Отказаться»", ["Сначала написано, что изменится, и только потом просят согласиться", "Отказаться так же просто, как согласиться. Кнопки рядом и одного размера"]],
        ["balances", "Балансы", "Балансы, хватит трёх переводов, у Ани и Димы общая строка +112,21 €", ["Сначала сказано, сколько переводов нужно, и сразу весь список", "Аня и Дима это такая же строка, как у всех, только на ней двое. Долга между ними нет"]],
        ["balance-trace", "Из чего сложилось", "Баланс Ани и Димы, +112,21 €, вклад каждого и расходы, из которых он сложился", ["Внутри пары видно вклад каждого, хотя рассчитываются они вместе", "Любую сумму можно проверить по расходам: видно, кто платил, когда и сколько"]],
      ] },
      { title: "Рассчитаться и увидеть, что всё ровно", lead: "Деньги переводят в банке, а здесь отмечают, что долг закрыт", shots: [
        ["transfer", "Перевод", "Перевод от Бориса на 34,93 €, под суммой написано «весь долг»", ["Сумма уже подставлена, и сказано, что это весь долг", "Кто переводит и кто получает, написано словами. Остаётся нажать «Записать»"]],
        ["settled", "Всё ровно", "Экран в цвете группы, «Ты в расчёте»", ["Итог написан словами на весь экран в цвете группы. Он появляется один раз, после перевода, который закрыл мой баланс"]],
      ] },
    ],
    wide: { title: "То же самое на большом экране", lead: "Справа открывается та же форма, что и на телефоне, а список остаётся на своём месте. Привыкать заново не нужно", label: "Путь на большом экране, от группы до балансов", steps: [
      ["Группа", "Расходы слева, а сколько мне должны и кто вернёт, справа", "Широкое окно, группа «Грузия». Слева расходы по дням, справа кнопка «Расход» и сумма 47,95 €, которую мне должны"],
      ["Новый расход", "Форма выезжает справа поверх списка, а список под ней темнеет", "Поверх затемнённых расходов справа лежит форма «Новый расход»: хинкали за 186 лари, это 65,10 €, платит Дима"],
      ["Балансы", "Слева итог по людям, справа расходы, из которых он сложился", "Слева три перевода и итог по людям, выбраны Аня и Дима. Справа их +112,21 € и пять расходов"],
    ] },
    edges: [
      { title: "Пропал интернет", lead: "В поездке это обычное дело, поэтому расход сохраняется на телефоне", shots: [
        ["edge-offline", "Расход без сети", "Группа без сети, расход на такси ждёт отправки и уже учтён в сумме", ["Сверху сказано, что изменение отправится позже. Форму не блокируем", "Расход уже в списке и в сумме, но с пометкой «Ждёт отправки»"]],
        ["edge-rate", "Курс неизвестен", "Расход 240 лир, под суммой написано, что курс появится после отправки", ["Курс не придумываем и говорим, когда он появится. До этого расход в балансы не входит"]],
      ] },
    ],
    end: ["Что ", "получилось"], endNotes: [["Готово", "Приложение для общих трат вышло в Google Play. Пара с общим бюджетом рассчитывается в нём как один участник"], ["Что дальше", "Проверить на настоящей поездке, понятно ли людям, почему у пары один баланс. Потом добавить доли, проценты и несколько плательщиков"]],
    notes: ["Что узнали", "Что это изменило"],
    market: ["Семь сервисов ", "и одна пустая колонка"], marketLead: "Сравнение приложений для общих трат по открытым обзорам и страницам магазинов, декабрь 2026",
    marketCols: ["Сервис", "Без лимита расходов", "Главная валюта группы", "Пара как один участник"],
    marks: { y: "да", n: "нет", p: "частично или не проверено" },
    marketNotes: ["Пару одним участником не считает ни один из семи. Бесплатно, без лимита и с главной валютой группы уже умеют многие", "Общий бюджет пары стал главной идеей продукта. Остальное приняли за обязательный минимум"],
    split: ["Один ужин, ", "два способа посчитать"], splitLead: "Схема расчёта. Аня заплатила 90 € за троих, за себя, Диму и Бориса",
    splitCases: [["Каждый сам за себя", [["Дима → Аня", "30 €"], ["Борис → Аня", "30 €"]], "Дима должен Ане, хотя деньги у них общие"], ["Аня и Дима вместе", [["Борис → Аня и Дима", "30 €"]], "Внутри пары долга нет, остался один перевод"]],
    splitLabels: ["Как рассуждали", "Что решили"],
    splitNotes: ["Если в каждом расходе спрашивать, делить на людей или на пары, запись станет медленнее и появятся ошибки", "Расход всегда делится по людям. Пара влияет только на итоговый расчёт"],
    picnic: ["Шашлыки ", "на пятерых"], picnicLead: "Пример с вымышленными суммами. Еду едят все, Борис приехал сам, а Дима и Катя не пьют",
    picnicNotes: ["Аня и Дима это два человека, поэтому доля у каждого своя. Аня пьёт вино, Дима нет, и за алкоголь платит только она", "Бюджет у них общий, поэтому неважно, кто из двоих платил. Сложили обе оплаты и обе доли, получилась одна сумма"],
    picnicCols: ["Кто", "Еда", "Машина", "Алкоголь", "Доля"], picnicTotal: "Всего", people: ["Аня", "Дима", "Лена", "Борис", "Катя"], skip: "не скидывается",
    picnicCases: [["Кто сколько заплатил", [["Аня за еду", "100 €"], ["Дима за машину", "60 €"], ["Лена за алкоголь", "45 €"]], "Аня и Дима вместе заплатили 160 €, а их доли 50 и 35 €. Вернуть им нужно 75 €"], ["Кто кому переводит", [["Борис → Аня и Дима", "35 €"], ["Катя → Аня и Дима", "35 €"], ["Лена → Аня и Дима", "5 €"]], "Лена отдаёт только 5 €, ведь за алкоголь она уже заплатила"]],
  },
  en: {
    back: "Portfolio", title: "Designed an app", accent: "for shared expenses",
    lead: "Bill-splitting apps had no place for a couple with a shared budget. My husband, a developer, and I made Squeven for ourselves, and it counts a couple as one member",
    play: "Try it on Google Play", open: "Open in the browser", note: "These are screens of the app itself, in Russian. The trip, names and amounts are made up, and the handwritten sums, icons, characters and, on the large screen, the header and the form over the list are my proposal, not in the app yet",
    demoLabel: "A short walkthrough, from an expense to a cleared debt", pause: "Pause", resume: "Play",
    demo: [["Group", "I see what I am owed right away"], ["New expense", "Lari converted to euros"], ["Balances", "Anya and Dima count as one"], ["Transfer", "The amount is filled in"], ["Done", "I am even with everyone"]],
    labels: { about: "About", process: "Process", solution: "Solution", result: "Outcome" },
    phrase: "An expense is split by person, while a couple settles up as one member. None of the seven services we compared can do this",
    facts: [["Problem", "On a trip people take turns paying. Apps count everyone separately and show debts even between people who share a budget"], ["My role", "My part was the idea of counting a couple as one, the feature descriptions, the references and the interface edits. My husband built the code base and Google sign-in"], ["Timeline", ""], ["Outcome", "The app works in the browser and has been on Google Play since 29 December 2026. This case has no usage numbers or user testing yet"]],
    takeaway: "A shared budget is turned on once, with no need to ask about it on every expense",
    parts: [["How we got ", "to the solution"], ["The flow ", "step by step"], ["When things ", "go wrong"]],
    partLeads: ["A comparison, a rule for the maths and an example in numbers", "Numbers on the screens lead to the comments beside them", "What the app does without a connection or an exchange rate"],
    scenes: [
      { title: "Add an expense in seconds", lead: "It only needs an amount and a couple of words. The rest is filled in", shots: [
        ["trips", "Groups", "A list of groups, Georgia is large with €34.93, a flat and a birthday are below", ["The group in use comes first and large. The amount shows without opening it", "The other groups take one line each. A group keeps its colour inside"]],
        ["group", "Group", "The Georgia group, I am owed €34.93, below are a transfer from Boris and expenses by day", ["The main number comes first, with the words “You’re owed”. There is no sign to decode", "You see right away who pays you back. A tap opens the transfer, already filled in", "Expenses go by day. Each line says who paid and what for", "You add an expense at the bottom, where your thumb already is"]],
        ["add", "New expense", "New expense form, khinkali for 186 lari, which is €65.10, paid by Dima", ["Euros stand right under the amount, so a wrong currency shows before saving", "All categories fit in one line, and one tap picks one", "Payer, people and date are filled in. You change them only when needed"]],
      ] },
      { title: "Say an expense out loud", lead: "When your hands are full, one phrase is enough", shots: [
        ["voice", "Voice recording", "The voice screen, a wave moves with the speech, a hint above it lists what to say", ["The hint lists what to mention, so there are no commands to learn", "The wave moves with your voice, so you can tell it is recording. The seconds left are below"]],
        ["voice-heard", "Form from a phrase", "The form filled from a phrase, wine for 45 lari, Boris paid, split between three", ["The phrase stays on the screen, so you can compare it with the form or undo it", "Under the lines are the words they came from. A person still saves the expense"]],
      ] },
      { title: "Pay only for your part", lead: "Not everyone drinks wine, and everyone orders their own dinner. One screen handles both", shots: [
        ["split", "Between three", "Wine for 45 lari is split between three of five people, 15 lari each, Dima and Katya are dimmed", ["You see each person’s part while you are still choosing people", "You pick people by their faces. Dima and Katya don’t drink, so they are dimmed"]],
        ["split-exact", "By exact amounts", "A dinner for 90 lari, everyone has their own amount, 12 lari are left", ["Everyone has their own amount, and all the fields fit on one screen", "The app counts what is left, and one button splits it equally"]],
      ] },
      { title: "Count a couple together", lead: "A shared budget is turned on once, with no need to ask about it on every expense", shots: [
        ["pair-offer", "Suggestion", "Anya suggests counting the couple as one, with Agree and Decline buttons", ["It says what will change first and asks for consent after that", "Declining is as easy as accepting. The buttons sit together and are the same size"]],
        ["balances", "Balances", "Balances, three transfers are enough, Anya and Dima share one line of +€112.21", ["First it says how many transfers are needed, with the whole list right below", "Anya and Dima are a line like any other, just with two people on it. There is no debt between them"]],
        ["balance-trace", "What it’s made of", "The balance of Anya and Dima, +€112.21, each person’s part and the expenses behind it", ["You still see each person’s part, although the couple settles up as one", "Any amount can be checked against the expenses: who paid, when and how much"]],
      ] },
      { title: "Settle up and see that it’s even", lead: "The money moves in a bank app. Here you mark the debt as cleared", shots: [
        ["transfer", "Transfer", "A transfer of €34.93 from Boris, marked as the whole debt", ["The amount is filled in, and the screen says it is the whole debt", "Who sends and who receives is written in words. All that’s left is to press Record"]],
        ["settled", "All even", "A screen in the group’s colour saying “You are settled”", ["The outcome fills the screen in the group’s colour. It shows once, after the transfer that brings my balance to zero"]],
      ] },
    ],
    wide: { title: "The same on a large screen", lead: "The same form as on the phone opens on the right, and the list stays where it was. There is nothing to relearn", label: "The path on a large screen, from the group to the balances", steps: [
      ["Group", "Expenses on the left, what I am owed and who pays it back on the right", "A wide window with the Georgia group. Expenses by day on the left, the Expense button and €47.95 owed to me on the right"],
      ["New expense", "The form slides in from the right over the list, and the list goes dark", "The New expense form lies on the right over the dimmed expenses: khinkali for 186 lari, which is €65.10, paid by Dima"],
      ["Balances", "Everyone’s total on the left, the expenses behind it on the right", "Three transfers and everyone’s total on the left, Anya and Dima are chosen. Their +€112.21 and five expenses are on the right"],
    ] },
    edges: [
      { title: "The connection drops", lead: "This is normal on a trip, so the expense is saved on the phone", shots: [
        ["edge-offline", "Expense offline", "The group offline, a taxi expense waits to be sent and already counts in the total", ["The top line says the change will be sent later. The form is not blocked", "The expense is already in the list and in the total, labelled as waiting"]],
        ["edge-rate", "Unknown rate", "An expense of 240 lira, a line says the rate will appear once it is sent", ["We don’t make up a rate. The screen says when it will arrive, and until then the expense stays out of the balances"]],
      ] },
    ],
    end: ["Where it ", "landed"], endNotes: [["Done", "The app for shared expenses is out on Google Play. A couple with a shared budget settles up in it as one member"], ["What’s next", "Check on a real trip whether people understand why a couple has one balance. Then add shares, percentages and several payers"]],
    notes: ["What we learned", "What it changed"],
    market: ["Seven services ", "and one empty column"], marketLead: "A comparison of expense-splitting apps, based on public reviews and store pages, December 2026",
    marketCols: ["Service", "No cap on expenses", "Main group currency", "Couple as one member"],
    marks: { y: "yes", n: "no", p: "partly or not verified" },
    marketNotes: ["None of the seven counts a couple as one member. Free use without a cap and a main group currency are already common", "The couple’s shared budget became the main idea of the product. The rest was taken as the required minimum"],
    split: ["One dinner, ", "two ways to count it"], splitLead: "How the maths works. Anya paid €90 for three people, herself, Dima and Boris",
    splitCases: [["Everyone for themselves", [["Dima → Anya", "€30"], ["Boris → Anya", "€30"]], "Dima owes Anya, although they share their money"], ["Anya and Dima together", [["Boris → Anya and Dima", "€30"]], "No debt inside the couple, one transfer left"]],
    splitLabels: ["The reasoning", "The decision"],
    splitNotes: ["Asking on every expense whether to split by person or by couple would slow entry down and cause mistakes", "An expense is always split by person. The couple only affects the final settlement"],
    picnic: ["A barbecue ", "for five"], picnicLead: "An example with made-up sums. Everyone eats, Boris came on his own, Dima and Katya don’t drink",
    picnicNotes: ["Anya and Dima are two people, so each has their own part. Anya drinks wine and Dima doesn’t, so only she pays for alcohol", "Their budget is shared, so it doesn’t matter which of them paid. Both payments and both parts add up to one sum"],
    picnicCols: ["Who", "Food", "Car", "Alcohol", "Part"], picnicTotal: "Total", people: ["Anya", "Dima", "Lena", "Boris", "Katya"], skip: "not chipping in",
    picnicCases: [["Who paid what", [["Anya for food", "€100"], ["Dima for the car", "€60"], ["Lena for alcohol", "€45"]], "Anya and Dima paid €160 together, and their parts are €50 and €35. They get €75 back"], ["Who sends to whom", [["Boris → Anya and Dima", "€35"], ["Katya → Anya and Dima", "€35"], ["Lena → Anya and Dima", "€5"]], "Lena sends only €5, because she has already paid for the alcohol"]],
  },
};
// Columns follow marketCols: y = yes, n = no, p = partly or not verified
const MARKET = [["Splitwise", "npn"], ["Tricount", "yyn"], ["Settle Up", "yyn"], ["Splid", "yyn"], ["Splitser", "ypn"], ["Spliit", "yyn"], ["Revolut", "ypn"], ["Squeven", "yyy"]];
// Parts per person for food, car and alcohol, in the order of t.people; 0 = not chipping in
const PICNIC = [[20, 15, 15], [20, 15, 0], [20, 15, 15], [20, 0, 15], [20, 15, 0]];
const SIGN = { y: "✓", n: "✕", p: "≈" };
const head = ([a, b], lead) => `<h2 class="case__title">${nbsp(a)}<span class="accent">${nbsp(b)}</span></h2>${lead ? `<p class="case__summary">${nbsp(lead)}</p>` : ""}`;
const img = (name, w, h, alt, eager) => `<img src="${IMG}${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? "" : ' loading="lazy"'} decoding="async">`;
const at = ([x, y]) => `left:${x}%;top:${y}%`;
const PAIR = ["pair-anya", "pair-dima"].map((name) => `<i class="sq-card" aria-hidden="true">${img(name, 408, 408, "")}</i>`).join("");
const screen = (name, alt, eager) => name === "pair-offer" ? img("pair-offer-bare", ...SIZE, alt, eager) + PAIR : img(name, ...SIZE, alt, eager) + (name === "settled" ? `<i class="sq-debt" aria-hidden="true"></i>` : "");
const figure = (title, label, inside) => `<figure class="shot shot--phone"><figcaption>${label ? `<span>${label}</span>` : ""}<b>${nbsp(title)}</b></figcaption>${inside}</figure>`;

// The app's own wave over the still one of the shot. Levels are the loudness of an invented phrase.
const SPEECH = [0.3, 0.55, 0.85, 0.6, 0.35, 0.7, 1, 0.75, 0.4, 0.15, 0, 0.05, 0.4, 0.8, 0.55, 0.9, 0.65, 0.3, 0.1, 0, 0.35, 0.65, 0.45, 0.75, 0.5, 0.2, 0, 0.25, 0.7, 0.95, 0.6, 0.8, 0.45, 0.1];
const BARS = 25, SECONDS = 6;
const recording = `<span class="sq-wave" aria-hidden="true">${SPEECH.slice(0, BARS).map((level) => `<i style="--level:${level}"></i>`).join("")}</span><i class="sq-time" aria-hidden="true"></i>`;

// A short play goes over the shot: the screens before and after it, and a finger that presses.
const steps = (name) => {
  const play = PLAYS[name];
  if (!play) return "";
  return play.map(({ screen: next }) => (next === name ? "" : `<span class="sq-step" data-screen="${next}" aria-hidden="true">${screen(next, "")}</span>`)).join("") + `<i class="sq-finger" aria-hidden="true"></i>`;
};

const portion = ({ title, lead, shots }) => {
  let n = 0;
  const figures = shots.map(([name, label, alt]) => {
    const inside = screen(name, alt) + (name === "voice" ? recording : "") + SCREENS[name].pins.map((p, i) => livePin(p, SCREENS[name].areas[i], ++n, AREA_SIZE)).join("");
    return figure(label, "", `<div class="phone"${PLAYS[name] ? ` data-play="${name}"` : ""}>${inside}${steps(name)}</div>`);
  }).join("");
  return `<div class="portion portion--live"><div class="portion__claim"><h3>${nbsp(title)}</h3><p>${nbsp(lead)}</p></div>
      <div class="portion__screens scroll-x" tabindex="0" role="group" aria-label="${title}"><div class="shots">${figures}</div></div>
      <ol class="portion__notes">${liveNotes(shots.flatMap((s) => s[3]))}</ol></div>`;
};

const why = (labels, texts) => `<dl class="artifact__why">${labels.map((label, i) => `<div><dt>${label}</dt><dd>${nbsp(texts[i])}</dd></div>`).join("")}</dl>`;
const artifact = (title, lead, labels, texts, body) => `<div class="artifact"><h3>${nbsp(title.join(""))}</h3><p class="case__summary">${nbsp(lead)}</p>${why(labels, texts)}${body}</div>`;
const market = (t) => `<table class="sq-market"><thead><tr>${t.marketCols.map((c) => `<th scope="col">${nbsp(c)}</th>`).join("")}</tr></thead><tbody>${MARKET.map(([name, marks]) => `<tr${name === "Squeven" ? ' class="is-ours"' : ""}><th scope="row">${name}</th>${[...marks].map((m) => `<td class="is-${m}"><span role="img" aria-label="${t.marks[m]}">${SIGN[m]}</span></td>`).join("")}</tr>`).join("")}</tbody></table><p class="sq-legend">≈ ${t.marks.p}</p>`;
const split = (cases) => `<div class="sq-split">${cases.map(([title, lines, result]) => `<div class="sq-case"><h4>${title}</h4><ul>${lines.map(([label, sum]) => `<li><span>${label}</span><b>${sum}</b></li>`).join("")}</ul><p>${nbsp(result)}</p></div>`).join("")}</div>`;
const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);
const picnic = (t, money) => {
  const line = (name, parts, cls = "") => `<tr${cls}><th scope="row">${name}</th>${parts.map((n) => `<td>${n ? money(n) : `<span role="img" aria-label="${t.skip}">—</span>`}</td>`).join("")}<td><b>${money(sum(parts))}</b></td></tr>`;
  return `<table class="sq-market sq-picnic"><thead><tr>${t.picnicCols.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${PICNIC.map((parts, i) => line(t.people[i], parts)).join("")}${line(t.picnicTotal, PICNIC[0].map((_, c) => sum(PICNIC.map((p) => p[c]))), ' class="is-ours"')}</tbody></table>${split(t.picnicCases)}`;
};

const demo = (t) => `<div class="sq-demo reveal" style="--i:1" role="group" aria-label="${t.demoLabel}">
      <div class="phone">${DEMO.map((name, i) => `<span class="sq-frame${i ? "" : " is-on"}">${screen(name, t.demo[i].join(". "), true)}${SCREENS[name].tap ? `<i class="sq-tap" style="${at(SCREENS[name].tap)}"></i>` : ""}</span>`).join("")}</div>
      <div class="sq-side"><div class="sq-tabs">${t.demo.map(([name, text], i) => `<button class="sq-tab" type="button" aria-pressed="${!i}"><b>${name}</b><span>${nbsp(text)}</span></button>`).join("")}</div>
      <button class="sq-play" type="button"><span>${t.pause}</span><span>${t.resume}</span></button></div></div>`;

const wide = ({ title, lead, label, steps }, pause, resume) => `<div class="artifact"><h3>${nbsp(title)}</h3><p class="case__summary">${nbsp(lead)}</p>
      <div class="sq-demo sq-demo--wide" role="group" aria-label="${label}">
      <div class="sq-tabs">${steps.map(([name, text], i) => `<button class="sq-tab" type="button" aria-pressed="${!i}"><b>${i + 1}. ${name}</b><span>${nbsp(text)}</span></button>`).join("")}</div>
      <div class="sq-window scroll-x" tabindex="0" role="group" aria-label="${title}"><div class="sq-window__screen">${WIDE.map(({ name, panel, tap }, i) => `<span class="sq-frame${i ? "" : " is-on"}">${img(name, ...WIDE_SIZE, steps[i][2])}${panel ? `<i class="sq-dim"></i><span class="sq-panel">${img("wide-panel", ...PANEL_SIZE, "")}</span>` : ""}${tap ? `<i class="sq-tap" style="${at(tap)}"></i>` : ""}</span>`).join("")}</div></div>
      <button class="sq-play" type="button"><span>${pause}</span><span>${resume}</span></button></div></div>`;

const PLAY_ICON = '<svg class="sq-play-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#00a0ff" d="M3.6 1.9c-.3.3-.4.7-.4 1.200v17.800c0 .5.1.9.4 1.200L13.400 12z"/><path fill="#ffbc00" d="m16.700 8.700-3.300 3.300 3.300 3.300 3.900-2.200c1.100-.6 1.100-1.600 0-2.200z"/><path fill="#ff3a44" d="M13.400 12 3.600 22.100c.4.4 1 .4 1.700 0l11.400-6.800z"/><path fill="#00c853" d="M13.400 12 16.700 8.700 5.300 1.900c-.7-.4-1.300-.4-1.700 0z"/></svg>';
const tryIt = (t) => `<div class="sq-try"><a class="action action--primary" href="${PLAY}" target="_blank" rel="noopener">${PLAY_ICON}<span>${t.play}</span></a><a class="action action--ghost" href="${APP}" target="_blank" rel="noopener">${t.open}</a></div>`;

const phones = (...names) => names.map((name) => ({ as: "phone", src: `assets/squeven/${name}.webp`, size: SIZE }));

// The page in one language, as inert markup: images load only once it is on the page.
function build(lang) {
  const t = T[lang];
  const tr = (s) => (lang === "en" && EN[s]) || s;
  const page = document.createElement("template");
  page.innerHTML = `
  <header class="block case-top" style="${caseTone("squeven")}">
    <div class="actions sq-bar"><a class="action action--ghost" href="../">← ${t.back}</a><span class="sq-space"></span>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div></div>
    <h1><span class="bio__name">${nbsp(t.title)}</span> <span class="bio__role">${nbsp(t.accent)}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
    ${caseCover("squeven", phones("balances", "group", "split"))}
    ${tryIt(t)}
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts })}
  <section class="block">${demo(t)}
    <p class="sq-note">${nbsp(t.note)}</p></section>
  <section class="case">${sectionLabel(t.labels.process)}${head(t.parts[0], t.partLeads[0])}
    ${artifact(t.market, t.marketLead, t.notes, t.marketNotes, market(t))}${artifact(t.split, t.splitLead, t.splitLabels, t.splitNotes, split(t.splitCases))}${artifact(t.picnic, t.picnicLead, t.splitLabels, t.picnicNotes, picnic(t, (n) => (lang === "en" ? `€${n}` : `${n} €`)))}</section>
  <section class="case">${sectionLabel(t.labels.solution)}${head(t.parts[1], t.partLeads[1])}${t.scenes.map(portion).join("")}${wide(t.wide, t.pause, t.resume)}</section>
  <section class="case">${head(t.parts[2], t.partLeads[2])}${t.edges.map(portion).join("")}</section>
  ${caseTakeaway(t.takeaway, phones("add", "pair-offer", "balances", "transfer", "settled"))}
  <section class="case">${sectionLabel(t.labels.result)}${head(t.end)}${why(t.endNotes.map(([l]) => l), t.endNotes.map(([, x]) => x))}${tryIt(t)}</section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").append(caseActions(bio, tr, lang));
  return page.content;
}

const HOLD = 3600, TAP = 700;
// Plays only while on screen; with reduced motion it waits for a press.
function runDemo(box) {
  const frames = [...box.querySelectorAll(".sq-frame")], tabs = [...box.querySelectorAll(".sq-tab")];
  let now = 0, timer, seen = false, paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (i) => {
    now = i;
    frames.forEach((f, n) => { f.classList.toggle("is-on", n === i); f.classList.remove("is-tapped"); });
    tabs.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  };
  const plan = () => {
    clearTimeout(timer);
    frames[now].classList.remove("is-tapped");
    box.classList.toggle("is-paused", paused);
    if (paused || !seen || document.hidden) return;
    timer = setTimeout(() => {
      frames[now].classList.add("is-tapped");
      timer = setTimeout(() => { show((now + 1) % frames.length); plan(); }, TAP);
    }, HOLD - TAP);
  };
  tabs.forEach((b, i) => b.addEventListener("click", () => { show(i); paused = true; plan(); }));
  box.querySelector(".sq-play").addEventListener("click", () => { paused = !paused; plan(); });
  document.addEventListener("visibilitychange", plan);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; plan(); }, { threshold: 0.35 }).observe(box);
  plan();
}

const COMING = 700, PRESS = 260, BAR_MS = 80;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

// Plays while the phone is on screen and no comment is lit; the comments need the shot itself.
async function runPlay(phone) {
  const own = phone.dataset.play, play = PLAYS[own], finger = phone.querySelector(".sq-finger"), portion = phone.closest(".portion");
  let seen = false, now = play.findIndex((s) => s.screen === own);
  const busy = () => !seen || document.hidden || portion.classList.contains("is-lit");
  const show = (i) => {
    now = i;
    const { screen: name } = play[i];
    phone.classList.toggle("is-away", name !== own);
    phone.querySelectorAll(".sq-step").forEach((s) => s.classList.toggle("is-on", s.dataset.screen === name));
    phone.dispatchEvent(new CustomEvent("step", { detail: name === own }));
  };
  // False when the play was cut short.
  const hold = async (ms) => { for (let left = ms; left > 0; left -= 100) { if (busy()) return false; await wait(100); } return true; };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.6 }).observe(phone);
  if (own === "voice") runRecording(phone, () => seen);
  for (;;) {
    const { hold: ms, tap } = play[now];
    let whole = await hold(ms);
    if (whole && tap) {
      finger.style.cssText = at(tap);
      finger.classList.add("is-near");
      whole = await hold(COMING);
      if (whole) { finger.classList.add("is-down"); await wait(PRESS); }
    }
    finger.classList.remove("is-near", "is-down");
    if (whole) show((now + 1) % play.length);
    else {
      show(play.findIndex((s) => s.screen === own));
      while (busy()) await wait(200);
    }
  }
}

// As in the app: a new bar comes at the end and the others move to the left.
function runRecording(phone, seen) {
  const bars = [...phone.querySelectorAll(".sq-wave i")], time = phone.querySelector(".sq-time");
  let levels = SPEECH.slice(0, BARS), beat = BARS, from = performance.now();
  phone.addEventListener("step", (e) => { if (e.detail) { levels = levels.map(() => 0); beat = 0; from = performance.now(); } });
  setInterval(() => {
    if (!seen() || document.hidden) return;
    levels = [...levels.slice(1), SPEECH[beat++ % SPEECH.length]];
    bars.forEach((bar, i) => bar.style.setProperty("--level", levels[i]));
    time.style.setProperty("--second", Math.min(SECONDS - 1, Math.floor((performance.now() - from) / 1000)));
  }, BAR_MS);
}

function setLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `Squeven — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
const start = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
setLanguage(start);
app.append(build(start));
const toggle = document.getElementById("theme-toggle");
app.querySelector(".sq-bar").append(toggle);
initTheme();

document.documentElement.classList.add("js");
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
app.querySelectorAll(".block").forEach((b) => io.observe(b));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) app.querySelectorAll("[data-play]").forEach(runPlay);
app.querySelectorAll(".sq-demo").forEach(runDemo);
// On a phone the window is wider than the page, so it starts at its right side, where the thing opens.
const showPane = () => app.querySelectorAll(".sq-window").forEach((w) => { w.scrollLeft = w.scrollWidth; });
showPane();
const debts = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-seen", e.isIntersecting)), { threshold: 0.8 });
app.querySelectorAll(".phone:has(> :is(.sq-debt, .sq-card))").forEach((phone) => debts.observe(phone));
playPortions(app);

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});
