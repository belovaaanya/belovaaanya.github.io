import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { SIZE, AREA_SIZE, SCREENS, DEMO } from "./screens.js";
import { caseCover, caseAbout, caseTone, caseTakeaway, moreCases, sectionLabel } from "../js/components.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";
import { livePin, liveNotes, playPortions } from "../js/portions.js";
import { runModels } from "../js/model.js";

const APP = "https://squeven.app/";
const IMG = "../assets/squeven/";

// Screens are drawn for the case and are not in the app yet; names and amounts on them are made up
const T = {
  ru: {
    back: "Портфолио", title: "Спроектировала приложение", accent: "для общих трат",
    lead: "Сервисам для сплита не хватало пары с общим бюджетом. Мы с мужем-разработчиком сделали Squeven для себя, и в нём пара считается одним участником",
    open: "Открыть squeven.app", note: "Это новый вид экранов, в самом приложении его пока нет. Имена и суммы вымышленные",
    kitten: "Котик, один из персонажей для аватарки",
    demoLabel: "Короткий сценарий, от расхода до закрытого долга", pause: "Пауза", play: "Смотреть",
    demo: [["Группа", "Сразу видно, сколько мне должны"], ["Новый расход", "Лари пересчитаны в евро"], ["Балансы", "Аня и Дима считаются вместе"], ["Переводы", "Хватит трёх, чтобы всё закрыть"], ["Готово", "Долг Кати закрыт"]],
    labels: { about: "О проекте", process: "Процесс", solution: "Решение", result: "Результат" },
    phrase: "Расход делится по людям, а рассчитывается пара как один участник. Ни один из семи сервисов в сравнении так не умеет",
    facts: [["Задача", "В поездке платят по очереди. Сервисы считают каждого отдельно и показывают долги даже между людьми с общим бюджетом"], ["Моя роль", "Моя часть это идея считать пару вместе, описание функций, референсы и правки интерфейса. Каркас кода и вход через Google сделал муж"], ["Срок", ""], ["Результат", "Первая версия работает на squeven.app. Цифр использования и проверки на людях в кейсе пока нет"]],
    takeaway: "Общий бюджет включают один раз, и спрашивать о нём в каждом расходе не нужно",
    parts: [["Как пришли ", "к решению"], ["Сценарий ", "по шагам"], ["Когда всё идёт ", "не по плану"]],
    partLeads: ["Сравнение, правило расчёта и пример с числами", "Номера на экранах ведут к комментариям рядом", "Поведение взято из спецификаций проекта. Экраны нарисованы для кейса, это не снимки приложения"],
    scenes: [
      { title: "Записать расход за несколько секунд", lead: "Нужны только сумма и пара слов. Остальное уже заполнено", shots: [
        ["trips", "Поездки", "Список поездок, Грузия 2027, Узбекистан и Вьетнам, у каждой свои люди и итог", ["У каждой поездки свои люди, валюта и категории, поэтому они не мешают друг другу", "Итог виден прямо в списке, открывать поездку ради него не нужно"]],
        ["group", "Группа", "Экран группы «Грузия 2027», мне должны 41,20 €, рядом выбор валюты расчёта", ["Валюту, в которой считаются долги, меняют прямо здесь, стрелкой рядом с суммой. Каждый расход хранит свой курс", "Главная цифра стоит первой, и открывать список ради неё не нужно", "Ниже только последние расходы, видно, за что и кто платил", "Новый расход добавляют внизу, там, где лежит большой палец"]],
        ["add", "Новый расход", "Форма нового расхода, хинкали за 186 лари, около 64,10 €", ["Сумма сверху и сразу в евро, ошибку в валюте видно до сохранения", "Кто платил, на кого делим и дата уже подставлены. Их меняют, только если нужно", "Одна большая кнопка сразу под клавиатурой"]],
      ] },
      { title: "Узнавать своих с первого взгляда", lead: "В списке проще искать по картинке. Но загружать фото хочется не всем", shots: [
        ["avatar", "Фото или персонаж", "Выбор аватарки, кнопка «Загрузить фото» и девять 3D-персонажей, выбран хинкали", ["Можно просто загрузить своё фото, вырезать и подгонять ничего не нужно", "Кому не хочется, берёт персонажа. Одно нажатие, и аватарка готова"]],
        ["people", "Участники", "Пять участников, у Ани, Димы и Бориса фото, у Кати кот, у меня хинкали", ["Фото и персонажи стоят рядом на равных, размер и форма у всех одни", "Персонажа видно и в мелком списке, поэтому люди без фото не превращаются в одинаковые буквы"]],
      ] },
      { title: "Скидываться только за своё", lead: "Выбрать людей для одного расхода приложение уже умеет. Новая идея в том, что у каждой поездки свои категории и каждая помнит, кто в неё скидывается", shots: [
        ["category-new", "Новая категория", "Новая категория «Машина» в поездке Грузия 2027, отмечены все, кроме Бориса", ["Категория принадлежит поездке. В другой поездке на машину могут скидываться другие люди", "Людей отмечают один раз. Дальше при выборе категории они подставляются сами, и их можно поправить в самом расходе"]],
        ["categories", "Категории", "Категории поездки «Грузия 2027», на еду скидываются все, на машину все, кроме Бориса, на алкоголь трое", ["Категории лежат стопкой, как карточки. По лицам видно, кто в какой участвует", "Верхняя карточка раскрыта, и расход добавляют прямо из неё"]],
        ["add-part", "Расход на троих", "Вино за 45 €, скидываются Аня, я и Борис, по 15 €", ["Категория уже выбрана и подставила своих людей", "Сразу видно, сколько выйдет на каждого. Дима и Катя не пьют, поэтому их имена приглушены"]],
      ] },
      { title: "Делить не только поровну", lead: "Поровну и точными суммами приложение уже считает. Доли, проценты и несколько плательщиков запланированы", shots: [
        ["split-shares", "Долями", "Дом за 240 €, двенадцать ночей по 20 €, у Ани и Димы по три ночи, у остальных по две", ["Цену одной ночи видно сразу, так проще понять, откуда взялась сумма", "Дом делят по ночам. Кто приехал позже, платит меньше, и считать в уме ничего не нужно"]],
        ["split-exact", "Суммами", "Ужин за 90 €, у каждого своя сумма, осталось раскидать 12 €", ["Остаток стоит прямо под суммой, поэтому не нужно искать, где не сошлось", "Способ меняют одним нажатием, выходить из расхода не нужно. Пока остаток есть, кнопка «Готово» не работает"]],
        ["payers", "Платили двое", "Расход на 180 €, Аня заплатила 100 €, я 80 €", ["Под суммой написано, что всё сходится, пересчитывать за приложением не нужно", "Бывает, что на кассе платят двумя картами. Записываем один расход, а не два. Кто не платил, приглушён"]],
      ] },
      { title: "Считать пару вместе", lead: "Общий бюджет включают один раз, и спрашивать о нём в каждом расходе не нужно", shots: [
        ["pair-offer", "Предложение", "Аня предлагает считать пару вместе, кнопки «Согласиться» и «Отказаться»", ["Сначала написано, что изменится, и только потом просят согласиться", "Отказаться так же просто, как согласиться. Кнопки рядом и одного размера"]],
        ["balances", "Балансы", "Балансы, у Ани и Димы общая строка +184,60 €, ниже остальные участники", ["Аня и Дима это такая же строка, как у всех, только на ней двое. Долга между ними нет", "Плюс значит получит, минус значит отдаст. Цветом никого не выделяем", "Сначала сказано, сколько переводов нужно. Сам список открывается кнопкой"]],
      ] },
      { title: "Рассчитаться и увидеть, что всё ровно", lead: "Деньги переводят в банке, а здесь отмечают, что долг закрыт", shots: [
        ["transfers", "Переводы", "Три перевода, которые закрывают все долги", ["Число переводов вынесено в заголовок, понятно, сколько осталось сделать", "Кнопка стоит напротив каждого перевода, искать нужного человека не придётся"]],
        ["settled", "Долг закрыт", "Лаймовый экран «Катя в расчёте» с Катиным персонажем, котом, 163,50 € получила Аня", ["Итог написан словами, у Кати больше нет долга. Весь экран лаймовый только в этот момент", "Пара считается вместе, но деньги приходят одному, и здесь видно, кому"]],
        ["transfers-done", "Осталось два", "Список переводов, первый зачёркнут, осталось два", ["Число в заголовке само уменьшилось, сверять список не нужно", "Закрытый перевод зачёркнут от руки, как дело в блокноте. Он остаётся на месте, чтобы никто не перевёл второй раз"]],
      ] },
    ],
    edges: [
      { title: "Пропал интернет", lead: "В поездке это обычное дело, поэтому расход сохраняется на телефоне", shots: [
        ["edge-offline", "Расход без сети", "Группа без сети, расход на такси ждёт отправки", ["Сверху сказано, что записывать можно. Форму не блокируем", "Расход уже в списке, но с пометкой. После отправки у остальных он появится один раз"]],
        ["edge-rate", "Курс неизвестен", "Расход 240 лир без курса, в балансах пока не учтён", ["Курс не придумываем, его подставит синхронизация", "Прямо сказано, что в балансы расход пока не вошёл"]],
      ] },
      { title: "Долг закрыт не до конца", lead: "Радоваться рано, пока запись не дошла до остальных", shots: [
        ["edge-pending", "Перевод ждёт отправки", "Перевод 163,50 € записан без сети, ждёт отправки", ["Про связь сказано до суммы", "Перевод записан, но «в расчёте» не пишем и лаймовый экран не показываем, пока его не увидят остальные"]], 
      ] },
    ],
    end: ["Что ", "получилось"], endNotes: [["Готово", "Приложение для общих трат, в котором пара с общим бюджетом рассчитывается как один участник"], ["Что дальше", "Проверить на настоящей поездке, понятно ли людям, почему у пары один баланс"]],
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
    open: "Open squeven.app", note: "This is a new look, not in the app itself yet. Screens are in Russian, names and amounts are made up",
    kitten: "A kitten, one of the avatar characters",
    demoLabel: "A short walkthrough, from an expense to a cleared debt", pause: "Pause", play: "Play",
    demo: [["Group", "I see what I am owed right away"], ["New expense", "Lari converted to euros"], ["Balances", "Anya and Dima count as one"], ["Transfers", "Three are enough to clear it all"], ["Done", "Katya’s debt is cleared"]],
    labels: { about: "About", process: "Process", solution: "Solution", result: "Outcome" },
    phrase: "An expense is split by person, while a couple settles up as one member. None of the seven services we compared can do this",
    facts: [["Problem", "On a trip people take turns paying. Apps count everyone separately and show debts even between people who share a budget"], ["My role", "My part was the idea of counting a couple as one, the feature descriptions, the references and the interface edits. My husband built the code base and Google sign-in"], ["Timeline", ""], ["Outcome", "The first version is live at squeven.app. This case has no usage numbers or user testing yet"]],
    takeaway: "A shared budget is turned on once, with no need to ask about it on every expense",
    parts: [["How we got ", "to the solution"], ["The flow ", "step by step"], ["When things ", "go wrong"]],
    partLeads: ["A comparison, a rule for the maths and an example in numbers", "Numbers on the screens lead to the comments beside them", "The behaviour comes from the project specs. The screens were drawn for this case and are not app screenshots"],
    scenes: [
      { title: "Add an expense in seconds", lead: "It only needs an amount and a couple of words. The rest is filled in", shots: [
        ["trips", "Trips", "A list of trips, Georgia 2027, Uzbekistan and Vietnam, each with its own people and total", ["Every trip has its own people, currency and categories, so they don’t get in each other’s way", "The total shows right in the list, with no need to open the trip"]],
        ["group", "Group", "The “Georgia 2027” group screen, I am owed €41.20, with a picker for the settlement currency", ["The currency debts are counted in changes right here, with the arrow next to the total. Every expense keeps its own rate", "The main number comes first, so there is no need to open a list for it", "Below are only the latest expenses, with what they were for and who paid", "You add an expense at the bottom, where your thumb already is"]],
        ["add", "New expense", "New expense form, khinkali for 186 lari, about €64.10", ["The amount is on top and already in euros, so a wrong currency shows before saving", "Payer, split and date are filled in. You change them only when needed", "One large button right under the keypad"]],
      ] },
      { title: "Spot your people at a glance", lead: "A picture is easier to find in a list. But not everyone wants to upload a photo", shots: [
        ["avatar", "Photo or character", "Choosing an avatar, an “Upload a photo” button and nine 3D characters, khinkali is selected", ["You can simply upload a photo, with nothing to cut out or adjust", "Anyone who would rather not can take a character. One tap and the avatar is ready"]],
        ["people", "Members", "Five members, Anya, Dima and Boris have photos, Katya has a cat, I have a khinkali", ["Photos and characters stand side by side as equals, with one size and shape for all", "A character is clear even in a small list, so people without a photo don’t turn into identical letters"]],
      ] },
      { title: "Pay only for your part", lead: "The app can already split one expense between chosen people. The new idea is that every trip has its own categories and each remembers who chips in", shots: [
        ["category-new", "New category", "A new “Car” category in the Georgia 2027 trip, everyone but Boris is ticked", ["A category belongs to a trip. On another trip different people may chip in for a car", "People are ticked once. After that, picking the category fills them in, and they can still be changed in the expense"]],
        ["categories", "Categories", "The categories of the “Georgia 2027” trip, everyone chips in for food, all but Boris for the car, three people for alcohol", ["Categories lie in a pile, like cards. The faces show who takes part in each", "The top card is open, and you add an expense right from it"]],
        ["add-part", "An expense for three", "Wine for €45, shared by Anya, me and Boris, €15 each", ["The category is already chosen and has filled in its people", "You see each person’s part right away. Dima and Katya don’t drink, so their names are dimmed"]],
      ] },
      { title: "Split in more ways than equally", lead: "The app already splits equally and by exact amounts. Shares, percentages and several payers are planned", shots: [
        ["split-shares", "By shares", "A house for €240, twelve nights at €20, Anya and Dima stayed three nights, the others two", ["The price of one night is in plain view, so you can tell where each amount comes from", "The house is split by nights. Whoever came later pays less, with no maths to do in your head"]],
        ["split-exact", "By amounts", "A dinner for €90, everyone has their own amount, €12 is left to assign", ["What is left stands right under the total, so there is no hunting for the mismatch", "One tap changes the method, without leaving the expense. The Done button stays off while something is left"]],
        ["payers", "Two people paid", "An expense of €180, Anya paid €100 and I paid €80", ["The line under the total says it all adds up, so there is nothing to recount", "Sometimes a bill is paid with two cards. It is one expense, not two. Those who didn’t pay are dimmed"]],
      ] },
      { title: "Count a couple together", lead: "A shared budget is turned on once, with no need to ask about it on every expense", shots: [
        ["pair-offer", "Suggestion", "Anya suggests counting the couple as one, with Agree and Decline buttons", ["It says what will change first and asks for consent after that", "Declining is as easy as accepting. The buttons sit together and are the same size"]],
        ["balances", "Balances", "Balances, Anya and Dima share one line of +€184.60, other members below", ["Anya and Dima are a line like any other, just with two people on it. There is no debt between them", "Plus means they receive, minus means they pay. Nobody is singled out by colour", "First it says how many transfers are needed. A button opens the list itself"]],
      ] },
      { title: "Settle up and see that it’s even", lead: "The money moves in a bank app. Here you mark the debt as cleared", shots: [
        ["transfers", "Transfers", "Three transfers that clear every debt", ["The number of transfers is in the heading, so you know how much is left to do", "Each transfer has its own button, so there is no one to search for"]],
        ["settled", "Debt cleared", "A lime screen saying Katya is settled up, with her cat character, Anya received €163.50", ["The outcome is written in words, Katya owes nothing. The whole screen turns lime only at this moment", "A couple counts as one, but the money reaches one person, and you see who"]],
        ["transfers-done", "Two left", "The list of transfers, the first one is crossed out, two are left", ["The number in the heading goes down by itself, so there is no list to check", "A cleared transfer is scribbled out by hand, like a task in a notebook. It stays in place so that nobody pays twice"]],
      ] },
    ],
    edges: [
      { title: "The connection drops", lead: "This is normal on a trip, so the expense is saved on the phone", shots: [
        ["edge-offline", "Expense offline", "The group offline, a taxi expense is waiting to be sent", ["The top line says you can keep adding. The form is not blocked", "The expense is already listed, with a label. Once sent, others will see it exactly once"]],
        ["edge-rate", "Unknown rate", "An expense of 240 lira with no rate, not in the balances yet", ["We don’t make up a rate, it arrives with the sync", "It says plainly that the expense is not in the balances yet"]],
      ] },
      { title: "The debt isn’t quite cleared", lead: "It’s too early to celebrate until the others can see the record", shots: [
        ["edge-pending", "Transfer waiting", "A €163.50 transfer recorded offline, waiting to be sent", ["The connection is mentioned before the amount", "The transfer is recorded, but the lime “settled up” screen waits until others can see it"]], 
      ] },
    ],
    end: ["Where it ", "landed"], endNotes: [["Done", "An app for shared expenses where a couple with a shared budget settles up as one member"], ["What’s next", "Check on a real trip whether people understand why a couple has one balance"]],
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
const screen = (name, alt, eager) => img(name, ...SIZE, alt, eager);
const figure = (title, label, inside) => `<figure class="shot shot--phone"><figcaption>${label ? `<span>${label}</span>` : ""}<b>${nbsp(title)}</b></figcaption>${inside}</figure>`;

const portion = ({ title, lead, shots }) => {
  let n = 0;
  const figures = shots.map(([name, label, alt]) => {
    const inside = screen(name, alt) + SCREENS[name].pins.map((p, i) => livePin(p, SCREENS[name].areas[i], ++n, AREA_SIZE)).join("");
    return figure(label, "", `<div class="phone">${inside}</div>`);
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
      <button class="sq-play" type="button"><span>${t.pause}</span><span>${t.play}</span></button></div>
      <div class="sq-kitten" data-model="${IMG}kitten.glb">${img("kitten", 480, 480, t.kitten, true)}</div></div>`;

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
    ${caseCover("squeven", phones("balances", "group", "categories"))}
    <h1><span class="bio__name">${nbsp(t.title)}</span> <span class="bio__role">${nbsp(t.accent)}</span></h1>
    <p class="bio__text">${nbsp(t.lead)}</p>
  </header>
  ${caseAbout({ label: t.labels.about, phrase: t.phrase, facts: t.facts })}
  <section class="block">${demo(t)}
    <p class="sq-links"><a class="text-link text-link--out" href="${APP}" target="_blank" rel="noopener">${t.open}</a><span>${nbsp(t.note)}</span></p></section>
  <section class="case">${sectionLabel(t.labels.process)}${head(t.parts[0], t.partLeads[0])}
    ${artifact(t.market, t.marketLead, t.notes, t.marketNotes, market(t))}${artifact(t.split, t.splitLead, t.splitLabels, t.splitNotes, split(t.splitCases))}${artifact(t.picnic, t.picnicLead, t.splitLabels, t.picnicNotes, picnic(t, (n) => (lang === "en" ? `€${n}` : `${n} €`)))}</section>
  <section class="case">${sectionLabel(t.labels.solution)}${head(t.parts[1], t.partLeads[1])}${t.scenes.map(portion).join("")}</section>
  <section class="case">${head(t.parts[2], t.partLeads[2])}${t.edges.map(portion).join("")}</section>
  ${caseTakeaway(t.takeaway, phones("add", "pair-offer", "balances", "transfers", "settled"))}
  <section class="case">${sectionLabel(t.labels.result)}${head(t.end)}${why(t.endNotes.map(([l]) => l), t.endNotes.map(([, x]) => x))}</section>
  <footer class="footer"><h2 class="footer__title">${tr(bio.contactTitle)}</h2></footer>`;
  page.content.querySelector(".footer").before(moreCases("squeven", lang));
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

runDemo(app.querySelector(".sq-demo"));
runModels(app);
playPortions(app);

onLanguageLink(app, (lang) => {
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  swapLanguage(app, build(lang));
});
