const fridayOffice = new URLSearchParams(location.search).get('office')==='1' ? [
 [
  "bor",
  "Кто залил мой пропуск желе, зайдите ко мне. Точнее, выйдите. Я снаружи.",
  [
   "Спросить, какое",
   [
    4,
    -5,
    0,
    2,
    0
   ],
   "«Вишнёвое. А почему вы… Сколько их там?»"
  ],
  [
   "Приложить желе",
   [
    -5,
    6,
    0,
    4,
    0
   ],
   "По табелю желе пришло в 8:57. Семён Семёнович опоздал."
  ]
 ],
 [
  "kos",
  "Моя мышка в автомате со снеками. В ячейке B4. А в B5 батарейка. Мне оба чека сохранять?",
  [
   "Провести как обед",
   [
    0,
    4,
    -4,
    3,
    0
   ],
   "Наталья просит пояснить, почему у мышки 430 калорий."
  ],
  [
   "Купить мышку",
   [
    -6,
    0,
    6,
    4,
    0
   ],
   "Мышка застряла. Стасик двигает автомат. Курсор шевелится."
  ]
 ],
 [
  "bot",
  "Жанна попросила поздравить Зою без лишних эмоций. «Сегодня твой день рождения.» Отправить?",
  [
   "Добавить тепла",
   [
    0,
    5,
    -5,
    4,
    0
   ],
   "«Сегодня твой день рождения. Обнимаю по поручению отдела кадров»."
  ],
  [
   "Оставить точку",
   [
    0,
    -4,
    6,
    2,
    0
   ],
   "Зоя прислала ответ. «Спасибо.» Жанна распечатала."
  ]
 ],
 [
  "it",
  "Письмо от меня из будущего. «Не выкатывай в пятницу». Кто-то шутит. Хотя совет дельный.",
  [
   "Проверить отправителя",
   [
    -6,
    6,
    0,
    4,
    0
   ],
   "Отложенная отправка. В прошлую пятницу Тимур решил, что себе-то он поверит."
  ],
  [
   "Перенести релиз",
   [
    6,
    -6,
    0,
    2,
    0
   ],
   "Второе письмо. «Спасибо. И разморозь курицу». Тимур побледнел."
  ]
 ],
 [
  "sale",
  "Брат, я всю ночь варил чили на весь отдел. Можно с камеры у лифта первые пять секунд стереть?",
  [
   "Посмотреть запись",
   [
    5,
    0,
    -4,
    2,
    0
   ],
   "Первые пять секунд Глеб гордо стоит с кастрюлей. Стирать надо шестую."
  ],
  [
   "Принести швабру",
   [
    -7,
    0,
    6,
    5,
    0
   ],
   "Сидите вдвоём на полу. Глеб достаёт две булочки. «Эти в пакете были»."
  ]
 ],
 [
  "bird",
  "— Семён отключил интернет. Учебная тревога. Ждёт, когда мы включим резервный. — Зоя, ты где? — Это был резервный.",
  [
   "Найти основной",
   [
    -5,
    5,
    0,
    4,
    0
   ],
   "Наталья удивилась. «Мы за него с марта не платим. А что?»"
  ],
  [
   "Пойти к Семёну",
   [
    0,
    -5,
    5,
    3,
    0
   ],
   "Впервые за всё время он предлагает поговорить без протокола."
  ]
 ]
] : null;
if(fridayOffice) Object.assign(FridayEnglish,{
 "Кто залил мой пропуск желе, зайдите ко мне. Точнее, выйдите. Я снаружи.": "Whoever put my badge in Jell‑O, come to my office. Actually, come outside. I can’t get in.",
 "Спросить, какое": "Ask what flavor",
 "«Вишнёвое. А почему вы… Сколько их там?»": "“Cherry. Why would you… How many are there?”",
 "Приложить желе": "Scan the Jell‑O",
 "По табелю желе пришло в 8:57. Семён Семёнович опоздал.": "The Jell‑O clocked in at 8:57. Mr. Briggs was late.",
 "Моя мышка в автомате со снеками. В ячейке B4. А в B5 батарейка. Мне оба чека сохранять?": "My mouse is in the vending machine. B4. The battery’s in B5. Do I need to keep both receipts?",
 "Провести как обед": "Expense it as lunch",
 "Наталья просит пояснить, почему у мышки 430 калорий.": "Natalie wants to know why a mouse has 430 calories.",
 "Купить мышку": "Buy it back",
 "Мышка застряла. Стасик двигает автомат. Курсор шевелится.": "The mouse gets stuck. Ollie shakes the machine. The cursor moves.",
 "Жанна попросила поздравить Зою без лишних эмоций. «Сегодня твой день рождения.» Отправить?": "Joy asked me to keep it low-key for Zoe. “Today is your birthday.” With a period. Send?",
 "Добавить тепла": "Make it warmer",
 "«Сегодня твой день рождения. Обнимаю по поручению отдела кадров».": "“Today is your birthday. Hugs on behalf of Human Resources.”",
 "Оставить точку": "Keep the period",
 "Зоя прислала ответ. «Спасибо.» Жанна распечатала.": "Zoe replies, “Thanks.” Joy prints it out.",
 "Письмо от меня из будущего. «Не выкатывай в пятницу». Кто-то шутит. Хотя совет дельный.": "Email from Future Me. “Don’t deploy on Friday.” Someone’s messing with me. Solid advice, though.",
 "Проверить отправителя": "Check the sender",
 "Отложенная отправка. В прошлую пятницу Тимур решил, что себе-то он поверит.": "Scheduled last Friday. Tim figured there was one guy he’d listen to.",
 "Перенести релиз": "Push it to Monday",
 "Второе письмо. «Спасибо. И разморозь курицу». Тимур побледнел.": "Another email. “Thanks. Take the chicken out of the freezer.” Tim goes pale.",
 "Брат, я всю ночь варил чили на весь отдел. Можно с камеры у лифта первые пять секунд стереть?": "Buddy, I was up all night making chili for the whole team. Can you erase the first five seconds of the elevator footage?",
 "Посмотреть запись": "Watch the footage",
 "Первые пять секунд Глеб гордо стоит с кастрюлей. Стирать надо шестую.": "For five seconds Blake stands there, beaming, pot in hand. It’s the sixth you need to delete.",
 "Принести швабру": "Grab a mop",
 "Сидите вдвоём на полу. Глеб достаёт две булочки. «Эти в пакете были».": "You sit on the floor together. Blake pulls out two rolls. “These were in a bag.”",
 "— Семён отключил интернет. Учебная тревога. Ждёт, когда мы включим резервный. — Зоя, ты где? — Это был резервный.": "“Mr. Briggs cut the internet. It’s a drill. He’s waiting for us to switch to the backup.” “Zoe? You there?” “That was the backup.”",
 "Найти основной": "Find the main line",
 "Наталья удивилась. «Мы за него с марта не платим. А что?»": "Natalie looks puzzled. “We stopped paying for that in March. Why?”",
 "Пойти к Семёну": "Go tell Mr. Briggs",
 "Впервые за всё время он предлагает поговорить без протокола.": "For the first time ever, Mr. Briggs asks if you can talk off the record."
});
