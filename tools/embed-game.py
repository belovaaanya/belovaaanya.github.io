"""Fits the game «Дожить до пятницы» into friday/. Run: python3 tools/embed-game.py <index.html of the game> friday/play/index.html (its cats/ go to friday/play/cats/)."""
import sys
src, dst = sys.argv[1:]
s = open(src, encoding="utf-8").read()
def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a)
    s = s.replace(a, b)
i = s.index('<meta name="claude:search"'); s = s[:i] + s[s.index(">", i) + 1:]
sub(":root{color-scheme:light;--night:#1d1b15;", ":root{color-scheme:dark;--night:#070708;")
sub("background:var(--night);color:var(--cream);font:16px", "background:transparent;color:var(--cream);font:16px")
sub("max-width:440px;margin:auto;padding:var(--s4) var(--s4) 0;display:flex", "max-width:500px;margin:auto;padding:var(--s4) var(--s4) 0;display:flex")
sub("touch-action:none;cursor:grab", "touch-action:pan-y;cursor:grab")
sub('#veil::before,#veil::after{content:"";position:absolute;inset:-56px -16px -24px}', '#veil::before,#veil::after{content:"";position:absolute;inset:-56px -100vw -24px}')
sub("background:rgb(20 18 13/.84)", "background:rgb(7 7 8/.88)")
sub("background:rgb(14 13 9/.94)", "background:rgb(7 7 8/.94)")
sub("0 0 0 var(--s4) #14120d,0 var(--s6) 0 var(--s4) #14120d", "0 0 0 var(--s4) #070708,0 var(--s6) 0 var(--s4) #070708")
sub("&&!store('dp-seen')&&!$('rules').open)$('rules').showModal()", "&&0)$('rules').showModal()")
sub("</style></head>", "body.hush{background:radial-gradient(closest-side,#12122a 40%,transparent)}</style></head>")
sub("window.claude?.hot", "null")
# The site is public, so its copy goes without the jokes about customer data, the church and swearing. The game keeps them.
def cut(start):
    global s
    assert s.count("\n" + start) == 1, (s.count("\n" + start), start)
    i = s.index("\n" + start); s = s[:i] + s[s.index("\n", i + 1):]
for text, answer in [
    ("['mark','На записи слышно, как ты после звонка", "Отправить целиком"),
    ("['boss','Я с дачи. То, что вы сейчас слышали", "А про квартал?"),
    ("['hr','На выходном интервью 40 минут", "Да, с таймкодами"),
    ("['kos','Я поставил свечку за релиз", "За здравие"),
    ("['it','Вчера батюшка освятил серверную", "Оформить на полставки"),
    ("['bor','Вижу, вы обезличили данные", "Обезличить ещё раз"),
    ("['bor','В компании нашлось семнадцать", "Провести аудит"),
]:
    cut(text); cut("'" + answer + "':[")
for scene in ["x1", "x2", "x3", "w1", "w2", "w3", "r23"]: cut(scene + ":{who:")
sub("x1:S=>S.g>1,w1:S=>S.g>1,", "")
sub("'За здравие':'r23',", "")
cut("['wax','Покровитель релизов'"); cut("['Обет молчания'")
sub("Вы отправили в нейросеть базу клиентов и попросили никому её не рассказывать. Я правильно понял?", "Ваш пароль висит на мониторе. Пароль от сейфа тоже на стикере?")
sub("Вы отправили в нейросеть базу клиентов и попросили никому не рассказывать. Я правильно понял?','Правильно'", "Ваш пароль висит на мониторе. Пароль от сейфа тоже на стикере?','Снять стикер'")
sub("Вы написали, что данные никуда не передаются. А куда они передаются на самом деле?", "Вы написали, что пароль никто не видел. А кто его видел на самом деле?")
# The cats of the whole deck are megabytes, so they load after the first touch of the game.
i = s.index("for(const w in LOOK)for(const m of['',...MOODS])new Image()"); j = s.index("\n", i)
s = s[:i] + "const warm=()=>{" + s[i:j].rstrip(";") + "};for(const e of['pointerdown','keydown'])addEventListener(e,warm,{once:true});" + s[j:]
open(dst, "w", encoding="utf-8").write(s)
