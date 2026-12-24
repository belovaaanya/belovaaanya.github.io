"""Fits the game «Дожить до пятницы» into friday/. Run: python3 tools/embed-game.py <index.html of the game> friday/play/index.html (its cats/ go to friday/play/cats/)."""
import os
import sys
src, dst = sys.argv[1:]
if os.path.exists(dst) and "english.js" in open(dst, encoding="utf-8").read():
    sys.exit("The site copy has English and its own fixes, it is edited by hand now (see CLAUDE.md).")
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
# The ending with the goats is out for now: the happy face next to a screaming goat reads wrong.
if "['Двенадцать коз'," in s:
    cut("['Двенадцать коз',")
if "['goat','lighthouse','garden'].every" in s:
    sub("['goat','lighthouse','garden'].every", "['pottery','lighthouse','garden'].every")
# The team chat piles up unread messages as the career goes on; skipped once the game itself counts them.
if "const unread=" not in s:
    sub("[n,job]=k.as||PEOPLE[k.who],", "[n,job]=k.as||(k.who=='bird'?[PEOPLE.bird[0],unread(S.wk)]:PEOPLE[k.who]),")
    sub("function draw(){store(", "const unread=m=>{const n=Math.floor(3*1.12**m);return n>9999?'9999+ непрочитанных':n.toLocaleString('ru')+(n%10==1&&n%100!=11?' непрочитанное':' непрочитанных')}\nfunction draw(){store(")
# The swipe from the ceramic version of the game: the badge tilts in perspective, its paper goes deeper, the cat slides and the ribbon shifts in the slot.
sub("#stage{flex:1", "#stage{perspective:850px;perspective-origin:50% 46%;flex:1")
sub("#card{position:absolute;inset:0;", "#card{transform-style:preserve-3d;position:absolute;inset:0;")
i = s.index(".tape{position:absolute;"); s = s[:i] + r""".tape{position:absolute;left:50%;width:72px;top:-134px;height:180px;transform-style:preserve-3d;transform-origin:50% 100%;margin-left:-36px;transform:translateX(var(--slip,0px)) rotateZ(var(--sling,0deg)) rotateX(var(--returnPitch,0deg));pointer-events:none}
.tape span{width:100%;position:absolute;left:0;transform-origin:50% 0;display:block;background:var(--ribbon) url(cats/tape.webp) 50% var(--offset,0px)/72px auto repeat-y;background-blend-mode:hard-light;}
.tape span:after{content:"";position:absolute;inset:0;background:transparent}
.tape .strap{height:181px;mask:linear-gradient(transparent 28px,rgb(0 0 0/.35) 70px,#000 128px);transform:translateZ(6px)}
.tape .lining{height:181px;transform-origin:50% 180px;transform:translateZ(-6px) skewX(var(--fan,8deg)) rotateX(8deg);filter:brightness(.68);mask:linear-gradient(transparent 32px,#000 122px);--offset:21px}
.tape .seam{width:2px;height:181px;transform:translateZ(6px) rotateY(90deg);background:#602d25;transform-origin:left;mask:linear-gradient(transparent 35px,#000 128px)}
.tape .seam.end{left:100%}
.badge .art{margin:0;border-radius:28px 28px 24px 24px;background-image:none;perspective:850px;perspective-origin:calc(50% + var(--viewX,0px)) calc(50% + var(--viewY,0px))}
.art .paperPlane{pointer-events:none;position:absolute;inset:-30px;background:inherit;background-image:url(cats/paper.webp);background-size:cover;background-blend-mode:hard-light;opacity:.60;transform:translateZ(-344px) scale(1.40471)}
.badge .art img{transform:translate(var(--slide,0px),var(--sink,0px))}
.board{position:absolute;inset:28px 0 0;border-radius:28px;pointer-events:none;background:var(--card);backface-visibility:hidden;mask:linear-gradient(#000 0 0) 50% 9px/104px 25px no-repeat,linear-gradient(#000 0 0);mask-composite:exclude}
.board:nth-of-type(1){transform:translateZ(-1px);background:#e4d5b7}
.board:nth-of-type(2){transform:translateZ(-2px);background:#cbbba1}
.board:nth-of-type(3){transform:translateZ(-3px);background:#aa9270}
.hush .board{background:#4b487b}""" + s[s.index("\n", i):]
sub("box-shadow:inset 0 0 0 1.5px rgb(243 230 200/.85),inset 0 -4px 1px -1px rgb(120 88 48/.42)}", "border:1.5px solid #ffefd4}")
sub(".hush .badge::after{box-shadow:inset 0 0 0 1.5px rgb(207 211 255/.35)}", ".hush .badge::after{border-color:rgb(207 211 255/.35)}")
sub("const pose=(x,y=0)=>`translate(${x*.2}px,${y}px) rotate(${-x*.065}deg)`,soft=d=>Math.sign(d)*26*(1-Math.exp(-Math.abs(d)/80));", r"""const sweep=x=>still.matches?0:Math.tanh(x/89)
const dragScale=.38
let grip=.5
// Finger height increases the lever arm. The ribbon slides inside a 92px slot.
const pullAngle=()=>1.1+1.3*grip
function hang(phase,pitch){
  const t=card.querySelector('.tape')
  if(!t)return
  t.style.setProperty('--slip',-5.6*phase+'px')
  t.style.setProperty('--sling',-3.8*phase+'deg')
  t.style.setProperty('--returnPitch',-.67*pitch+'deg')
  t.style.setProperty('--fan',8+phase*3+'deg')
}
const pose=(x,y=0)=>`translate3d(${x*dragScale}px,${y}px,0px) rotateZ(${-sweep(x)*3.7}deg) rotateX(${pullAngle()*Math.abs(sweep(x))}deg)`,soft=d=>Math.sign(d)*5*(1-Math.exp(-Math.abs(d)/80));
let turnFrame=0
function shiftCat(x){
 cancelAnimationFrame(turnFrame)
 const amount=sweep(x)
 const from=Number(card.dataset.view||0),target=amount,start=performance.now()
 const duration=drag||still.matches?0:x?280:420
 function frame(now){
  const t=duration?clamp((now-start)/duration,0,1):1
  const phase=target+(from-target)*Math.pow(1-t,3)
  card.dataset.view=phase
  // A front-facing figurine slides within the badge. Only the paper recedes.
  const travel=Math.abs(phase)
  hang(phase,travel*pullAngle())
  card.style.setProperty('--viewX',-27*phase+'px')
  card.style.setProperty('--slide',17*phase+'px')
  card.style.setProperty('--sink',travel*(13+5*grip)+'px')
  if(t<1)turnFrame=requestAnimationFrame(frame)
 }
 if(duration&&Math.abs(target-from)>.001)turnFrame=requestAnimationFrame(frame)
 else frame(start+duration)
}
// Half-cylinder of fabric looping through the slot. Back edge is behind the board.
const ribbonBend=Array.from({length:10},(_,i)=>{
 const a=i*Math.PI/10, y=180+6*Math.sin(a), z=6*Math.cos(a)
 return '<span style="top:'+y+'px;height:2.27px;--offset:-'+(180+i*1.88)+'px;transform:translateZ('+z+'px) rotateX('+(-9-18*i)+'deg);filter:brightness('+(1.06-.64*i/9)+')"></span>'
}).join('')""")
sub("function lean(x){const dir", "function lean(x){shiftCat(x);const dir")
sub("function peek(dir){card", "function peek(dir){if(dir)grip=.5;card")
sub("function draw(){store(", "function draw(){cancelAnimationFrame(turnFrame);grip=.5;card.dataset.view='0';store(")
sub('<div class="tape" style="background-color:${tape}"></div><div class="badge">', '<div class="tape" style="--ribbon:${tape}" aria-hidden="true"><span class="lining"></span><span class="seam"></span><span class="seam end"></span><span class="strap"></span>${ribbonBend}</div><i class="board"></i><i class="board"></i><i class="board"></i><div class="badge">')
sub('--x:${x}%"><img src="${face(', '--x:${x}%"><div class="paperPlane"></div><img src="${face(')
sub("card.style.transform=pose(s*64);const b=", "card.style.transform=pose(s*64);shiftCat(s*64);const b=")
sub("rotate(${-s*24}deg)", "rotate(${-s*4}deg)")
sub("x0=m.m41/.2,y0=m.m42;", "x0=m.m41/dragScale,y0=m.m42,r=card.querySelector('.badge').getBoundingClientRect();grip=clamp((e.clientY-r.top)/Math.max(1,r.height),0,1);")
# A cat on the badge is a 3D model from friday/cats3d.js: it faces you and turns after the card. Its still picture is shot from the model by tools/shoot-cats.mjs.
sub(".board{position:absolute;", """.art .cat3d{position:absolute;left:50%;bottom:0;width:min(74cqw,88cqh);translate:calc(-50% + var(--x)) 7%;rotate:var(--a);transform:translate(var(--slide,0px),var(--sink,0px));transform-origin:50% 100%;transition:scale .28s var(--out),translate .28s var(--out);pointer-events:none;visibility:hidden}
.cat3d canvas{position:absolute;aspect-ratio:1}
.art.is-3d .cat3d{visibility:visible}
.art.is-3d img{visibility:hidden}
.board{position:absolute;""")
sub("let turnFrame=0", """const MODEL={bird:'26',hr:'02',it:'03',sale:'04',boss:'05',mark:'06',kos:'07',rob:'08',kla:'09',asya:'10',bor:'11',ele:'12',acc:'13',vip:'14',mar:'15',mish:'16',aud:'17',gen:'18',gad:'19',rec:'20',tol:'21',kol:'22',zoya:'23',bot:'24',net:'25'}
let cats3d=null,solid=null
import('../cats3d.js').then(m=>{cats3d=m.createCats3D({still});embody()}).catch(()=>{})
async function embody(){
 solid=null
 const art=card.querySelector('.art'),img=art?.querySelector('img'),who=S&&cast(S.cur),id=MODEL[who],src='cats/'+who+'.webp'
 if(!cats3d||!id||art.querySelector('.cat3d')||img.getAttribute('src')!=src)return
 const body=document.createElement('div'),c=document.createElement('canvas');body.className='cat3d';body.dataset.src=src;body.append(c);art.append(body)
 const drop=()=>{art.classList.remove('is-3d');body.remove();if(solid?.canvas===c)solid=null}
 try{
  const cat=await cats3d.hold(c,id,drop)
  if(img.getAttribute('src')!=src)return drop()
  const{x,bottom,w,h}=cat.box
  body.style.aspectRatio=w/h
  Object.assign(c.style,{width:100/w+'%',left:50-100*x/w+'%',bottom:-100*bottom/h+'%'})
  solid={...cat,canvas:c}
  if(!sharpen())return drop()
  art.classList.add('is-3d');follow(img)
 }catch{drop()}
}
// The model takes the place the game gives to the picture. A drawn face has no model.
function follow(img){
 const art=img.parentNode,body=art.querySelector('.cat3d')
 if(!body)return
 body.style.scale=img.style.scale;body.style.translate=img.style.translate
 if(img.getAttribute('src')!=body.dataset.src)art.classList.remove('is-3d')
}
function sharpen(){
 const c=solid?.canvas,side=c&&Math.min(1200,Math.round(c.offsetWidth*Math.min(devicePixelRatio,2)))
 if(!side)return false
 if(c.width!=side)c.width=c.height=side
 turnCat(Number(card.dataset.view||0))
 return true
}
addEventListener('resize',sharpen)
const turnCat=phase=>solid?.turn(.36*phase,.05*Math.abs(phase))
let turnFrame=0""")
sub("  card.style.setProperty('--viewX',-27*phase+'px')", "  turnCat(phase)\n  card.style.setProperty('--viewX',-27*phase+'px')")
sub("${y*a}px)`}p.style.opacity=a", "${y*a}px)`;follow(cat)}p.style.opacity=a")
sub("${y}px`;cat.style.scale=z}}", "${y}px`;cat.style.scale=z;follow(cat)}}")
sub("side0='';lean(0)}", "side0='';lean(0);embody()}")
# The cats of the whole deck are megabytes: after the first touch their usual faces load one by one, the other faces only for the card on the table.
i = s.index("for(const w in LOOK)for(const m of['',...MOODS])new Image()"); j = s.index("\n", i)
s = s[:i] + """let touched=false
const bring=src=>new Promise(done=>{const i=new Image();i.onload=i.onerror=done;i.src=src})
const faces=()=>{const w=cast(S.cur);if(touched&&DREW.has(w))for(const m of MOODS)bring(face(w,m))}
const warm=async()=>{if(touched)return;touched=true;faces();for(const w in LOOK)await bring(face(w,''))};for(const e of['pointerdown','keydown'])addEventListener(e,warm,{once:true});""" + s[j:]
sub("lean(0);embody()}", "lean(0);embody();faces()}")
sub("choose(S,dir);collect()", "choose(S,dir);faces();collect()")
# Anna renamed the head of security. The lines can go when the game itself has the new name.
for old, new in [("Борис Семёнович", "Семён Семёнович"), ("Бориса Семёновича", "Семёна Семёновича")]:
    s = s.replace(old, new)
open(dst, "w", encoding="utf-8").write(s)
