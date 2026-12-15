const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./game-CdqfD2gz.js","./Hats-Bkncymow.js","./game-D_LkHUH3.css","./hats-HLk1xy4Y.js"])))=>i.map(i=>d[i]);
var Ue=Object.defineProperty;var Ze=(e,t,a)=>t in e?Ue(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var S=(e,t,a)=>Ze(e,typeof t!="symbol"?t+"":t,a);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=a(i);fetch(i.href,o)}})();const x=[];function H(e,t){switch(t){case"quad":return e*e;case"cubic":return e*e*e;case"sine":return 1-Math.cos(e*Math.PI/2);case"back":return 2.70158*e*e*e-1.70158*e*e;default:return e}}function ce(e,t,a){return e<=0?0:e>=1?1:a==="in"?H(e,t):a==="out"?1-H(1-e,t):e<.5?H(e*2,t)/2:1-H((1-e)*2,t)/2}function Ye(e,t){const[a,n]=Le(t),i=e[a];return n?i[n]:i}function de(e,t,a){const[n,i]=Le(t),o=e;i?o[n][i]=a:o[n]=a}function Le(e){const t=e.indexOf(":");return t<0?[e,null]:[e.slice(0,t),e.slice(t+1)]}function ue(e,t,a){if(typeof e=="number"&&typeof t=="number")return e+(t-e)*a;if(e&&t&&typeof e=="object"&&typeof t=="object"){const n=e,i=t,o={...n};for(const r of Object.keys(n))typeof n[r]=="number"&&typeof i[r]=="number"&&(o[r]=n[r]+(i[r]-n[r])*a);return o}return a>=1?t:e}class Xe{constructor(t){S(this,"steps",[]);S(this,"elapsed",0);S(this,"finished",!1);S(this,"killed",!1);S(this,"appendMode","seq");S(this,"lastStart",0);S(this,"lastEnd",0);this.owner=t,x.push(this)}chain(){return this.appendMode="seq",this}parallel(){return this.appendMode="parallel",this}to(t,a,n,i,o={}){const r=o.delay??0,c=this.appendMode==="parallel"?this.lastStart:this.lastEnd,h={kind:"prop",start:c+r,dur:i,delay:r,target:t,path:a,from:void 0,to:n,trans:o.trans??"linear",ease:o.ease??"in_out",applied:!1};return this.steps.push(h),this.lastStart=c+r,this.lastEnd=this.lastStart+i,this.appendMode="seq",this}call(t){const a=this.appendMode==="parallel"?this.lastStart:this.lastEnd;return this.steps.push({kind:"call",start:a,fn:t,done:!1}),this.lastStart=a,this.lastEnd=a,this.appendMode="seq",this}method(t,a,n={}){const i=this.appendMode==="parallel"?this.lastStart:this.lastEnd;return this.steps.push({kind:"method",start:i+(n.delay??0),dur:a,fn:t,trans:n.trans??"linear",ease:n.ease??"in_out",done:!1}),this.lastStart=i+(n.delay??0),this.lastEnd=this.lastStart+a,this.appendMode="seq",this}kill(){this.killed=!0;const t=x.indexOf(this);t>=0&&x.splice(t,1)}get isDone(){return this.finished||this.killed}update(t){if(this.killed||this.finished)return;this.elapsed+=t;let a=!0;for(const n of this.steps){if(n.kind==="call"){!n.done&&this.elapsed>=n.start&&(n.done=!0,n.fn());continue}if(n.kind==="method"){if(this.elapsed<n.start){a=!1;continue}const r=n.dur>0?Math.min((this.elapsed-n.start)/n.dur,1):1;n.fn(ce(r,n.trans,n.ease)),r<1?a=!1:n.done=!0;continue}if(this.elapsed<n.start){a=!1;continue}const i=n.dur>0?Math.min((this.elapsed-n.start)/n.dur,1):1;n.from===void 0&&(n.from=Ye(n.target,n.path));const o=ce(i,n.trans,n.ease);de(n.target,n.path,ue(n.from,n.to,o)),i<1?a=!1:n.applied||(n.applied=!0,de(n.target,n.path,ue(n.from,n.to,1)))}if(a&&this.elapsed>=this.lastEnd){this.finished=!0;const n=x.indexOf(this);n>=0&&x.splice(n,1)}}}function Jt(e){return new Xe(e)}function Je(e){for(const t of[...x])t.update(e)}function Qt(e){for(const t of[...x])t.owner===e&&t.kill()}function Qe(){return x.length}const De=16,pe=2,et=.04,_e={pieceBuy:{file:"PieceBuy.mp3",pitchMin:.9,pitchMax:1.15,volume:0},blockBreak:{file:"UIClick.mp3",pitchMin:.8,pitchMax:1.1,volume:-8},pawnHit:{file:"woodImpact.mp3",pitchMin:.95,pitchMax:1.15,volume:-6},kingHit:{file:"woodImpact.mp3",pitchMin:.6,pitchMax:.75,volume:-2},knightLand:{file:"StoneImpact.mp3",pitchMin:.9,pitchMax:1.1,volume:-4},rookCharge:{file:"StoneImpact.mp3",pitchMin:.55,pitchMax:.7,volume:-2},bishopShot:{file:"shot.mp3",pitchMin:.95,pitchMax:1.15,volume:-6},queenShot:{file:"shot.mp3",pitchMin:.7,pitchMax:.85,volume:-3},kingRay:{file:"shot.mp3",pitchMin:1.3,pitchMax:1.5,volume:-5},uiClick:{file:"chipBreaked.mp3",pitchMin:.95,pitchMax:1.05,volume:-7},hatCycle:{file:"chipBreaked.mp3",pitchMin:1.3,pitchMax:1.5,volume:-7},levelWin:{file:"Winned.mp3",pitchMin:1,pitchMax:1,volume:1,gap:.5},hatFound:{file:"Reward.mp3",pitchMin:1,pitchMax:1,volume:4}};let P=null;const G=new Map,$=new Array(De).fill(null);let J=0;const he={},fe={};let F=!1,me=1,be=null;const tt=1.5,nt=8,M={step:0,last:0};function at(e){if(M.last>0){const t=(e-M.last)/tt;M.step=Math.max(0,M.step-t)}return M.last=e,M.step=Math.min(M.step+1,nt),Math.pow(2,M.step/12)}const it=.3;let C=null,W=!1;function Q(){if(F||W){C==null||C.pause();return}if(!C){const e=new Audio("assets/audio/music.opus");e.loop=!0,e.volume=it,C=e}C.paused&&C.play().catch(()=>{})}function ot(e){return Math.pow(10,e/20)}function Re(){if(!P)try{P=new AudioContext}catch{return null}return P.state==="suspended"&&P.resume(),P}async function rt(){const e=Re();if(!e)return;const t=[...new Set(Object.values(_e).map(a=>a.file))];await Promise.all(t.map(async a=>{if(!G.has(a))try{const i=await(await fetch(`assets/audio/${a}`)).arrayBuffer();G.set(a,await e.decodeAudioData(i))}catch(n){console.warn("Sound: не удалось загрузить",a,n)}}))}function st(e,t,a){const n=(a-t)*.25;let i=t+Math.random()*(a-t);for(let o=0;o<5&&!(Math.abs(i-(he[e]??0))>=n);o++)i=t+Math.random()*(a-t);return he[e]=i,i}const T={init(){be||(be=rt()),Q()},play(e){const t=_e[e];if(!t){console.warn("DjManager: sonido desconocido "+e);return}if(F||W)return;const a=Re();if(!a)return;if(!G.has(t.file)){T.init();return}const n=performance.now()/1e3;if(n-(fe[e]??-1)<(t.gap??et))return;fe[e]=n;const i=J;J=(J+1)%De;const o=$[i];if(o)try{o.stop()}catch{}const r=a.createBufferSource();r.buffer=G.get(t.file);let c=st(e,t.pitchMin,t.pitchMax);e==="blockBreak"&&(c*=at(n)),r.playbackRate.value=c;const h=a.createGain(),k=-pe+Math.random()*pe;h.gain.value=ot(t.volume+k)*me,r.connect(h).connect(a.destination),r.onended=()=>{$[i]===r&&($[i]=null)},$[i]=r,r.start()},setMuted(e){F=e,Q()},setSuspended(e){W!==e&&(W=e,P&&(e?P.suspend():P.resume()).catch(()=>{}),Q())},setMasterVolume(e){me=e},isMuted(){return F}},lt=Object.freeze(Object.defineProperty({__proto__:null,Sound:T},Symbol.toStringTag,{value:"Module"})),ee=[{light:[243,218,178],dark:[184,92,74]},{light:[210,165,60],dark:[75,31,46]},{light:[159,139,68],dark:[94,60,35]},{light:[200,106,61],dark:[122,59,58]},{light:[107,142,78],dark:[75,31,46]},{light:[184,92,74],dark:[94,60,35]}],E={index:0,setDimension(e){E.index=e%ee.length},light(){return ee[E.index].light},dark(){return ee[E.index].dark}},g={wood:[184,92,74],woodDark:[122,59,58],woodLight:[200,106,61],woodDeep:[75,31,46],cream:[243,218,178],creamDim:[159,139,68],redLight:[200,106,61],green:[107,142,78],gold:[217,178,106],goldDark:[169,130,64]},ct=.7,dt=1.23,ut=.5,pt=.62;function en([e,t,a]){return`rgb(${e}, ${t}, ${a})`}function ht([e,t,a]){const n=i=>Math.min(255,Math.max(0,Math.round(i))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(a)}`}function j(e,t){return[Math.min(e[0]*t,255),Math.min(e[1]*t,255),Math.min(e[2]*t,255)]}const Ae={wood:g.wood,woodDark:g.woodDark,woodLight:g.woodLight,woodDeep:g.woodDeep,cream:g.cream,creamDim:g.creamDim,redLight:g.redLight,green:g.green,gold:g.gold,goldDark:g.goldDark},y={...Ae};function ft(){if(E.index===0)Object.assign(y,Ae);else{const t=E.dark(),a=E.light();y.wood=t,y.woodDark=j(t,ct),y.woodLight=j(t,dt),y.woodDeep=j(t,ut),y.cream=a,y.creamDim=j(a,pt),y.redLight=g.redLight}const e=document.documentElement;for(const t of Object.keys(y))e.style.setProperty(`--${mt(t)}`,ht(y[t]))}function mt(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}const bt={"menu.play":"Играть","menu.hatCollection":"Коллекция шляп","menu.leaderboard":"Лидерборд","menu.title.superIdle":"Шахматный","menu.title.chess":"Магнат","hud.board":"ДОСКА {board}   {percent}%","hud.shop":"МАГАЗИН","hud.pieces":"{current}/{max}","hud.extraIncome":"Бонусный доход +{value}%","hud.rebirthButton":"Перерождение ({value})","hud.hatFound":"Шляпа найдена!","hud.upgrades":"Апгрейды","hud.new":"НОВОЕ","hud.rewarded":"Реклама: +30с дохода","hud.teaserHint":"Следующая фигура: {price}","ui.close":"Закрыть","ui.back":"Назад","ui.max":"Макс.","ui.window.options":"Настройки","ui.window.rebirth":"Перерождение","ui.window.rebirthTree":"Дерево перерождения","piece.pawn.name":"Пешка","piece.knight.name":"Конь","piece.bishop.name":"Слон","piece.rook.name":"Ладья","piece.king.name":"Король","piece.queen.name":"Ферзь","piece.pawn.info":"Ходит на одну клетку и бьёт фишки по диагонали.","piece.knight.info":"Прыгает буквой Г. При приземлении бьёт фишку под собой и задевает соседние.","piece.bishop.info":"Скатывается по диагоналям и стреляет снарядами, которые пробивают фишки и отскакивают от стен.","piece.rook.info":"Разгоняется по прямой, задевая все фишки на пути.","piece.king.info":"Ходит на одну клетку в любом направлении и бьёт одну соседнюю фишку. Можно иметь только одного. Открывает активные умения.","piece.queen.info":"Скатывается в любом направлении, бьёт фишки и устраивает залп выстрелов вокруг себя.","piece.stat.power":"Сила","piece.stat.damageDone":"Нанесено урона","upgrade.click.name":"Клик","upgrade.label.damage":"Урон","upgrade.label.speed":"Скорость","upgrade.label.area":"Радиус","upgrade.label.pierce":"Пробитие","upgrade.label.skillPower":"Сила скиллов","upgrade.label.newSkill":"Новый скилл","upgrade.label.skillpower":"Сила скиллов","upgrade.label.newskill":"Новый скилл","upgrade.label.projectiles":"Снаряды","upgrade.delete":"Удалить x1","confirm.deletePiece.text":"Удалить фигуру? Вы получите {amount} (половина стоимости).","confirm.deletePiece.button":"Удалить","upgrade.valueMax":"{value} (Макс.)","skill.superKing.name":"Супер-Король","skill.superKing.desc":"Скорость и урон короля +{value}% на {seconds} с.","skill.midas.name":"Касание Мидаса","skill.midas.desc":"Бонусный доход +{value}% на {seconds} с.","skill.turbo.name":"Турбо-Восторг","skill.turbo.desc":"Скорость всех фигур +{value}% на {seconds} с.","skill.rainbow.name":"Радужное безумие","skill.rainbow.desc":"Радужные фишки могут появиться на любом уровне, их шанс повышается на {value}% на {seconds} с.","skill.ready":"ГОТОВ","rebirth.clickDamage.label":"Урон кликом","rebirth.damage.label":"Урон фигур","rebirth.ignoreBoardAnimation.label":"Без анимации доски","rebirth.speed.label":"Скорость","rebirth.startPieces.label":"Пешки на старте","rebirth.pieceDiscount.label":"Скидка","rebirth.blockHp.label":"Прочность фишек","rebirth.startKnights.label":"Конь на старте","rebirth.startBishops.label":"Слон на старте","rebirth.startRooks.label":"Ладья на старте","rebirth.startKings.label":"Король на старте","rebirth.skillDuration.label":"Длительность скилла","rebirth.maxPieces.label":"Макс. фигур","rebirth.earnings.label":"Бонусный доход","rebirth.rainbowChance.label":"Радужный шанс","rebirth.startLevel.label":"Стартовый уровень","rebirth.hatChance.label":"Шанс шляпы","rebirth.rainbowYield.label":"Радужные очки","rebirth.progress":"Прогресс   {value}%","rebirth.info":"Очки: {available} доступно (всего {total})   Доход: +{value}%","rebirth.confirm":"Подтвердить перерождение","rebirth.locked":`{label}
Заблокировано`,"rebirth.maxed":`{label}
{value} (Макс.)
Макс.`,"rebirth.card":`{label}
{current} >> {next}
Цена: {value}`,"rebirth.restart":"Сброс очков","options.autoZoom":"Авто-отдаление: {state}","options.sound":"Звук: {state}","options.damageNumbers":"Цифры урона: {state}","options.effects":"Эффекты: {state}","options.hatPopups":"Всплывающие шляпы: {state}","options.shake":"Тряска экрана: {state}","options.coins":"Монетки: {state}","options.language":"Язык: {state}","options.on":"Вкл","options.off":"Выкл","options.mainMenu":"Главное меню","options.export":"Экспорт данных","options.import":"Импорт данных","options.reset":"Сброс данных","data.export.title":"Экспорт данных","data.export.hint":"Скопируйте этот код, чтобы сохранить прогресс. Он также сохраняется в файл.","data.copy":"Копировать","data.paste":"Вставить","data.import.title":"Импорт данных","data.import.hint":"Вставьте код сюда или оставьте пустым, чтобы загрузить последний экспорт.","data.import.hintWeb":"Нажмите на поле и нажмите Ctrl+V или оставьте пустым, чтобы загрузить последний экспорт.","data.import.action":"Импорт","data.copied":"Скопировано в буфер обмена.","data.copyBlocked":"Копирование заблокировано. Нажмите на поле, затем Ctrl+A и Ctrl+C.","data.pasteBlocked":"Вставка заблокирована. Нажмите на поле и используйте Ctrl+V.","data.error.invalid":"Неверный код.","data.error.transition":"Дождитесь окончания смены уровня.","confirm.rebirth.text":`Накопленные очки: {pending}
Сохранённые очки: {saved}

Доска, фигуры и деньги будут сброшены. Продолжить?`,"confirm.rebirth.button":"Перерождение","confirm.reset.text":"Вы собираетесь сбросить все свои данные, вы уверены?","confirm.reset.button":"Удалить прогресс","confirm.cancel":"Отмена"},gt={"menu.play":"Play","menu.hatCollection":"Hat Collection","menu.leaderboard":"Leaderboard","menu.title.superIdle":"Chessboard","menu.title.chess":"Tycoon","hud.board":"BOARD {board}   {percent}%","hud.shop":"SHOP","hud.pieces":"{current}/{max}","hud.extraIncome":"Extra Income +{value}%","hud.rebirthButton":"Rebirth ({value})","hud.hatFound":"Hat Found!","hud.upgrades":"Upgrades","hud.new":"NEW","hud.rewarded":"Watch ad: +30s income","hud.teaserHint":"Next piece: {price}","ui.close":"Close","ui.back":"Back","ui.max":"MAX","ui.window.options":"Options","ui.window.rebirth":"Rebirth","ui.window.rebirthTree":"Rebirth Tree","piece.pawn.name":"Pawn","piece.knight.name":"Knight","piece.bishop.name":"Bishop","piece.rook.name":"Rook","piece.king.name":"King","piece.queen.name":"Queen","piece.pawn.info":"Moves one square at a time and hits chips on its diagonals.","piece.knight.info":"Jumps in an L shape. Its landing hits the chip below and splashes nearby ones.","piece.bishop.info":"Slides along diagonals and fires shots that pierce chips and bounce off walls.","piece.rook.info":"Charges along a straight line, hitting every chip on it.","piece.king.info":"Moves one square any direction and hits one adjacent chip. Only one can be owned. Unlocks active skills.","piece.queen.info":"Slides in any direction, hits chips and unleashes a nova of shots all around.","piece.stat.power":"Power","piece.stat.damageDone":"Damage Done","upgrade.click.name":"Click","upgrade.label.damage":"Damage","upgrade.label.speed":"Speed","upgrade.label.area":"Area","upgrade.label.pierce":"Pierce","upgrade.label.skillPower":"Skill Power","upgrade.label.newSkill":"New Skill","upgrade.label.skillpower":"Skill Power","upgrade.label.newskill":"New Skill","upgrade.label.projectiles":"Projectiles","upgrade.delete":"Delete x1","confirm.deletePiece.text":"Remove piece? You will get {amount} (half cost).","confirm.deletePiece.button":"Remove","upgrade.valueMax":"{value} (MAX)","skill.superKing.name":"Super King","skill.superKing.desc":"King speed and damage +{value}% for {seconds}s.","skill.midas.name":"Midas Touch","skill.midas.desc":"Extra Income +{value}% for {seconds}s.","skill.turbo.name":"Turbo-Tastic","skill.turbo.desc":"All pieces +{value}% speed for {seconds}s.","skill.rainbow.name":"Rainbow Madness","skill.rainbow.desc":"Rainbow chips can appear on any level and their chance rises by {value}% for {seconds}s.","skill.ready":"READY","rebirth.clickDamage.label":"Click Damage","rebirth.damage.label":"Piece Damage","rebirth.ignoreBoardAnimation.label":"No Board Anim","rebirth.speed.label":"Speed","rebirth.startPieces.label":"Start Pawns","rebirth.pieceDiscount.label":"Discount","rebirth.blockHp.label":"Chip HP","rebirth.startKnights.label":"Start Knight","rebirth.startBishops.label":"Start Bishop","rebirth.startRooks.label":"Start Rook","rebirth.startKings.label":"Start King","rebirth.skillDuration.label":"Skill Duration","rebirth.maxPieces.label":"Max Pieces","rebirth.earnings.label":"Extra Earnings","rebirth.rainbowChance.label":"Rainbow Chance","rebirth.startLevel.label":"Start Level","rebirth.hatChance.label":"Hat Chance","rebirth.rainbowYield.label":"Rainbow Pts","rebirth.progress":"Progress   {value}%","rebirth.info":"Points: {available} available ({total} total)   Earnings: +{value}%","rebirth.confirm":"Confirm Rebirth","rebirth.locked":`{label}
Locked`,"rebirth.maxed":`{label}
{value} (MAX)
MAX`,"rebirth.card":`{label}
{current} >> {next}
Cost: {value}`,"rebirth.restart":"Restart Points","options.autoZoom":"Auto Zoom Out: {state}","options.sound":"Sound: {state}","options.damageNumbers":"Damage Numbers: {state}","options.effects":"Effects: {state}","options.hatPopups":"Hat Popups: {state}","options.shake":"Screen Shake: {state}","options.coins":"Coins: {state}","options.language":"Language: {state}","options.on":"On","options.off":"Off","options.mainMenu":"Main Menu","options.export":"Export data","options.import":"Import data","options.reset":"Reset data","data.export.title":"Export data","data.export.hint":"Copy this code to back up your progress. It is also saved to a file.","data.copy":"Copy","data.paste":"Paste","data.import.title":"Import data","data.import.hint":"Paste your code here, or leave it empty to load your last export.","data.import.hintWeb":"Click the box and press Ctrl+V, or leave it empty to load your last export.","data.import.action":"Import","data.copied":"Copied to clipboard.","data.copyBlocked":"Copy blocked. Click the box, press Ctrl+A and Ctrl+C.","data.pasteBlocked":"Paste button blocked. Click the box and use Ctrl+V.","data.error.invalid":"Invalid code.","data.error.transition":"Wait for the level change to finish.","confirm.rebirth.text":`Pending points: {pending}
Saved points: {saved}

Your board, pieces and money will reset. Continue?`,"confirm.rebirth.button":"Rebirth","confirm.reset.text":"You are going to reset all your data, are you sure?","confirm.reset.button":"Delete progress","confirm.cancel":"Cancel"},ge={ru:bt,en:gt};let X="ru";const Ie=new Set;function wt(){return"ru"}function vt(){const e=typeof localStorage<"u"?localStorage.getItem("lang"):null;X=e==="ru"||e==="en"?e:wt()}function tn(){return X}function nn(e){X=e,typeof localStorage<"u"&&localStorage.setItem("lang",e),typeof document<"u"&&(document.documentElement.lang=e);for(const t of Ie)t()}function an(e){Ie.add(e)}function yt(e,t){let a=ge[X][e];if(a===void 0&&(a=ge.en[e],a===void 0))return e;if(t)for(const[n,i]of Object.entries(t))a=a.replaceAll(`{${n}}`,String(i));return a}const kt="modulepreload",St=function(e,t){return new URL(e,t).href},we={},I=function(t,a,n){let i=Promise.resolve();if(a&&a.length>0){let r=function(m){return Promise.all(m.map(w=>Promise.resolve(w).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const c=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),k=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));i=r(a.map(m=>{if(m=St(m,n),m in we)return;we[m]=!0;const w=m.endsWith(".css"),v=w?'[rel="stylesheet"]':"";if(!!n)for(let D=c.length-1;D>=0;D--){const B=c[D];if(B.href===m&&(!w||B.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${v}`))return;const f=document.createElement("link");if(f.rel=w?"stylesheet":kt,w||(f.as="script"),f.crossOrigin="",f.href=m,k&&f.setAttribute("nonce",k),document.head.appendChild(f),w)return new Promise((D,B)=>{f.addEventListener("load",D),f.addEventListener("error",()=>B(new Error(`Unable to preload CSS for ${m}`)))})}))}function o(r){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=r,window.dispatchEvent(c),!c.defaultPrevented)throw r}return i.then(r=>{for(const c of r||[])c.status==="rejected"&&o(c.reason);return t().catch(o)})},ve="settings",d={soundOn:!0,autoZoom:!0,damageNumbers:!0,effects:!0,hatPopups:!0,shake:!0,coins:!0,loaded:!1,load(){if(!d.loaded){d.loaded=!0;try{const e=localStorage.getItem(ve);if(e){const t=JSON.parse(e);d.soundOn=t.soundOn!==!1,d.autoZoom=t.autoZoom!==!1,d.damageNumbers=t.damageNumbers!==!1,d.effects=t.effects!==!1,d.hatPopups=t.hatPopups!==!1,d.shake=t.shake!==!1,d.coins=t.coins!==!1}}catch{}d.applySound()}},save(){localStorage.setItem(ve,JSON.stringify({soundOn:d.soundOn,autoZoom:d.autoZoom,damageNumbers:d.damageNumbers,effects:d.effects,hatPopups:d.hatPopups,shake:d.shake,coins:d.coins}))},applySound(){I(async()=>{const{Sound:e}=await Promise.resolve().then(()=>lt);return{Sound:e}},void 0,import.meta.url).then(({Sound:e})=>e.setMuted(!d.soundOn))}},O={},ne=new Map;function z(e){return new Promise((t,a)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>a(new Error(`Не удалось загрузить ${e}`)),n.src=e})}async function Mt(){const[e,t,a]=await Promise.all([z("assets/pieces/WhitePieces.png"),z("assets/block/checkers_topDown.png"),z("assets/cursor.png")]);O.pieces=e,O.block=t,O.cursor=a}async function on(e,t){const a=ne.get(e);if(a)return a;const n=await z(`assets/hats/${t}.png`);return ne.set(e,n),n}function rn(e){return ne.get(e)}const q=new Map;function sn(e,t,a,n,i,o,r,c,h,k,m){const w=`${i}x${o}:${m}`;let v=q.get(w);if(!v){const L=document.createElement("canvas");L.width=i,L.height=o;const f=L.getContext("2d");f.imageSmoothingEnabled=!1,f.drawImage(t,a,n,i,o,0,0,i,o),f.globalCompositeOperation="multiply",f.fillStyle=m,f.fillRect(0,0,i,o),f.globalCompositeOperation="destination-in",f.drawImage(t,a,n,i,o,0,0,i,o),v=L,q.size>512&&q.clear(),q.set(w,v)}e.save(),e.imageSmoothingEnabled=!1,e.drawImage(v,0,0,i,o,r,c,h,k),e.restore()}let s=null,K=!0;function ae(e){s==null||s.exit(),s=e,e.enter()}async function te(e,t=!1){if(K=!1,t){ae(await e());return}const{Transition:a}=await I(async()=>{const{Transition:n}=await Promise.resolve().then(()=>It);return{Transition:n}},void 0,import.meta.url);await a.cover(),ae(await e()),await a.reveal()}function Oe(e){s==null||s.update(e)}function Te(e){s==null||s.render(e)}const R={pointerDown(e,t,a,n){var i;(i=s==null?void 0:s.pointerDown)==null||i.call(s,e,t,a,n)},pointerMove(e,t){var a;(a=s==null?void 0:s.pointerMove)==null||a.call(s,e,t)},pointerUp(e){var t;(t=s==null?void 0:s.pointerUp)==null||t.call(s,e)},wheel(e,t,a){var n;(n=s==null?void 0:s.wheel)==null||n.call(s,e,t,a)}};let Be=null;function xt(e){Be=e}function V(){return Be}const He={showMenu(e=!1){te(()=>I(()=>import("./menu-BPXAL13C.js"),[],import.meta.url).then(t=>new t.MenuScene),e||K)},showGame(e=!1){te(async()=>{if(pikabuInitPromise)try{await pikabuInitPromise}catch{}return I(()=>import("./game-CdqfD2gz.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(t=>new t.GameScene)},e||K)},showHats(e=!1){te(()=>I(()=>import("./hats-HLk1xy4Y.js"),__vite__mapDeps([3,1]),import.meta.url).then(t=>new t.HatCollectionScene),e||K)}},ln=Object.freeze(Object.defineProperty({__proto__:null,currentLevel:V,dispatch:R,registerLevel:xt,render:Te,scenes:He,setScene:ae,tick:Oe},Symbol.toStringTag,{value:"Module"})),_=16,ye={x:8,y:9},Pt=3,Ct=1.1,Et=2.5,Lt=1.1,Dt=1.1,_t=1;let p=null,u=null,ie=0,A=!1,oe=!1;function Rt(){p||(p=document.createElement("canvas"),p.id="pawn-transition",p.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none;z-index:60",document.getElementById("app").appendChild(p),u=p.getContext("2d"))}function At(e,t){return Math.hypot(e,t)/2*Ct/Pt}function $e(e){if(!p||!u)return;const t=p.clientWidth,a=p.clientHeight;if(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.clearRect(0,0,t,a),u.fillStyle="#000",u.fillRect(0,0,t,a),e<=0)return;const n=O.pieces;if(!n)return;const o=At(t,a)*Math.pow(e,Et)*_;o<=.5||(u.save(),u.globalCompositeOperation="destination-out",u.translate(t/2,a/2),u.rotate(-ie),u.imageSmoothingEnabled=!1,u.drawImage(n,0,0,_,_,-o*(ye.x/_),-o*(ye.y/_),o,o),u.restore())}function ke(e,t,a){Rt(),A=!0,oe=!0,p&&(p.style.display="block");const n=ie,i=performance.now();return new Promise(o=>{const r=c=>{const h=Math.min((c-i)/(a*1e3),1),k=e+(t-e)*h;ie=n+Math.abs(k-e)*Math.PI*2*_t,$e(k),h<1?requestAnimationFrame(r):(oe=!1,o())};requestAnimationFrame(r)})}const je={cover(){return ke(1,0,Lt)},reveal(){return ke(0,1,Dt).then(()=>{A=!1,p&&(p.style.display="none",u==null||u.clearRect(0,0,p.clientWidth,p.clientHeight))})},render(){A&&!oe&&p&&u&&$e(0)},get visible(){return A},hide(){A=!1,p&&(p.style.display="none")}},It=Object.freeze(Object.defineProperty({__proto__:null,Transition:je},Symbol.toStringTag,{value:"Module"}));
const PIKABU_SAVE_KEY = "save";
const PIKABU_LEGACY_SAVE_KEY = "autosave";
const FULLSCREEN_INTERVAL_MS = 120000;
let sdk = null;
let platformReady = false;
let gameReadySent = false;
let gameplayStarted = false;
let adShowing = false;
let pausedByVisibility = false;
let lastFullscreenAt = -Infinity;
const platformReadyCallbacks = [];

function Ht(cb) {
  if (platformReady) { cb(!!sdk); return; }
  platformReadyCallbacks.push(cb);
}
function notifyPlatformReady(ok) {
  if (platformReady) return;
  platformReady = true;
  for (const cb of platformReadyCallbacks) try { cb(ok); } catch {}
}
function getPikabuSDK() { return sdk; }
function isPikabu() { return !!sdk; }
let pikabuInitPromise = null;

async function waitForPkbSDK(timeoutMs = 3000) {
  if (typeof window === "undefined") return null;
  if (window.PkbSDK && typeof window.PkbSDK.init === "function") return window.PkbSDK;
  if (window.__PkbSDKLoaded === -1) return null;
  return new Promise((resolve) => {
    const started = Date.now();
    const t = setInterval(() => {
      if (window.PkbSDK && typeof window.PkbSDK.init === "function") { clearInterval(t); resolve(window.PkbSDK); }
      else if (window.__PkbSDKLoaded === -1 || Date.now() - started >= timeoutMs) { clearInterval(t); resolve(null); }
    }, 50);
  });
}

async function initPikabu() {
  if (typeof window === "undefined") { notifyPlatformReady(false); return; }
  const Pkb = await waitForPkbSDK();
  if (!Pkb) { notifyPlatformReady(false); return; }
  try {
    sdk = await Promise.race([
      Pkb.init(),
      new Promise((_, rej) => setTimeout(() => rej(new Error("Pikabu SDK init timeout")), 2500))
    ]);
  } catch (e) {
    console.warn("Pikabu SDK init failed", e);
    sdk = null;
    notifyPlatformReady(false);
    return;
  }
  try { sdk.on("storageSaveError", (reason) => console.warn("Pikabu storage save error:", reason)); } catch {}
  try { sdk.on("userAuthorized", () => { /* storage reload handled by platform when needed */ }); } catch {}
  notifyPlatformReady(true);
  trySendGameStarted();
  flushPendingSaves();
}

function trySendGameStarted() {
  if (!sdk || !gameReadySent) return;
  try { sdk.gameStarted(); } catch (e) { console.warn('gameStarted error', e); }
}

function jt() { // first screen ready
  gameReadySent = true;
  trySendGameStarted();
}
function cn() { // gameplay started (no-op for Pikabu, kept for API compat)
  gameplayStarted = true;
}
function dn() { // gameplay stopped
  gameplayStarted = false;
}
function qt() { // is paused
  return adShowing || pausedByVisibility;
}

function pauseForAd() {
  adShowing = true;
  try { T.setSuspended(true); } catch {}
}
function resumeAfterAd() {
  adShowing = false;
  if (!pausedByVisibility) try { T.setSuspended(false); } catch {}
}

async function showFullscreenAd() {
  if (!sdk) return false;
  const now = Date.now();
  if (now - lastFullscreenAt < FULLSCREEN_INTERVAL_MS) return false;
  const ad = sdk.ads && sdk.ads.fullscreen;
  if (!ad || !ad.isSupported) return false;
  let can = false;
  try { can = await ad.canShow(); } catch { return false; }
  if (!can) return false;
  pauseForAd();
  let result = null;
  try { result = await ad.show(); } catch (e) { console.warn("Fullscreen ad error", e); }
  if (result && result.rendered) lastFullscreenAt = Date.now();
  resumeAfterAd();
  return !!(result && result.rendered);
}

function Wt() { // rewarded available
  return !!(sdk && sdk.ads && sdk.ads.rewarded && sdk.ads.rewarded.isSupported);
}
async function zt() { // show rewarded, returns true only when reward granted
  if (!sdk) return false;
  const ad = sdk.ads && sdk.ads.rewarded;
  if (!ad || !ad.isSupported) return false;
  let can = false;
  try { can = await ad.canShow(); } catch { return false; }
  if (!can) return false;
  pauseForAd();
  let result = null;
  try { result = await ad.show(); } catch (e) { console.warn("Rewarded ad error", e); }
  resumeAfterAd();
  return !!(result && result.reward === true);
}

function un() { // level up hook -> fullscreen opportunity
  showFullscreenAd();
}

function Kt() { return false; } // leaderboard disabled (no Pikabu equivalent)
function pn() {} // open leaderboard no-op
function hn() {} // score reporting no-op
function Ve() {} // sync no-op

function fn(parent, onReward) {
  const btn = document.createElement("button");
  btn.className = "btn hud-rewarded";
  btn.textContent = yt("hud.rewarded");
  btn.hidden = !Wt();
  parent.appendChild(btn);
  Ht(() => { btn.hidden = !Wt(); if (btn.hidden) btn.remove(); });
  btn.addEventListener("click", async () => {
    btn.disabled = true;
    try {
      const ok = await zt();
      if (ok) onReward();
    } finally {
      window.setTimeout(() => { if (btn.isConnected) btn.disabled = false; }, 1000);
    }
  });
  return btn;
}

// Storage: Pikabu cloud with localStorage migration/fallback
let pendingSaveStr = null;
let lastSavedStr = null;
function readLocalSave() {
  try { return localStorage.getItem(PIKABU_LEGACY_SAVE_KEY); } catch { return null; }
}
function writeLocalSave(str) {
  try { if (str == null) localStorage.removeItem(PIKABU_LEGACY_SAVE_KEY); else localStorage.setItem(PIKABU_LEGACY_SAVE_KEY, str); } catch {}
}
function readPikabuSave() {
  if (!sdk || !sdk.storage) return null;
  try {
    const v = sdk.storage.get(PIKABU_SAVE_KEY);
    return typeof v === "string" && v ? v : null;
  } catch { return null; }
}
function loadSaveString() {
  const cloud = readPikabuSave();
  if (cloud) {
    lastSavedStr = cloud;
    // keep local mirror for offline fallback
    writeLocalSave(cloud);
    return cloud;
  }
  const local = readLocalSave();
  if (local && sdk && sdk.storage) {
    // migrate legacy local save to cloud
    try { sdk.storage.set(PIKABU_SAVE_KEY, local); pendingSaveStr = local; flushPendingSaves(); } catch {}
  }
  lastSavedStr = local;
  return local;
}
function persistSaveString(str) {
  if (str === lastSavedStr) return;
  lastSavedStr = str;
  writeLocalSave(str); // local mirror/fallback
  if (sdk && sdk.storage) {
    try { sdk.storage.set(PIKABU_SAVE_KEY, str); pendingSaveStr = str; flushPendingSaves(); } catch { pendingSaveStr = str; }
  } else {
    pendingSaveStr = str; // will flush after init
  }
}
async function flushPendingSaves() {
  if (!sdk || !sdk.storage || !pendingSaveStr) return;
  const toSave = pendingSaveStr;
  try {
    const r = await sdk.storage.flush();
    if (r && r.success) { if (pendingSaveStr === toSave) pendingSaveStr = null; }
    else console.warn("Pikabu storage flush failed", r && r.reason);
  } catch (e) { console.warn("Pikabu storage flush error", e); }
}
function clearSaveStorage() {
  lastSavedStr = null;
  pendingSaveStr = null;
  writeLocalSave(null);
  if (sdk && sdk.storage) { try { sdk.storage.remove(PIKABU_SAVE_KEY); sdk.storage.flush().catch(() => {}); } catch {} }
}

if (typeof window !== "undefined") {
  window.__pikabuSave = { load: loadSaveString, save: persistSaveString, clear: clearSaveStorage, flush: flushPendingSaves, ready: initPikabu, getSdk: getPikabuSDK };
  document.addEventListener("visibilitychange", () => {
    pausedByVisibility = document.visibilityState === "hidden";
    if (pausedByVisibility) { try { T.setSuspended(true); } catch {} }
    else if (!adShowing) { try { T.setSuspended(false); } catch {} }
  });
  pikabuInitPromise = initPikabu();
}
let Y=1280,se=720,mn=56,bn=320,gn=320;const b=document.getElementById("game"),Vt=b.getContext("2d");function Nt(){document.documentElement.style.setProperty("--s","1")}function Gt(){const e=window.devicePixelRatio||1;b.width=Math.round(b.clientWidth*e);b.height=Math.round(b.clientHeight*e);const w=window.innerWidth,h=window.innerHeight;mn=Math.max(44,Math.min(56,h*0.08));const narrow=w<900;bn=narrow?Math.min(220,w*0.42):Math.min(320,w*0.25);gn=narrow?Math.min(260,w*0.46):Math.min(320,w*0.25);Y=w;se=h}function Ne(){Nt(),Gt()}window.addEventListener("resize",Ne);function Ut(){const e=O.cursor;if(!e)return;const t=a=>{const n=document.createElement("canvas");n.width=32;n.height=32;const i=n.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(e,a*16,0,16,16,0,0,32,32),n.toDataURL()};le=`url(${t(0)}) 14 4, auto`,Ge=`url(${t(2)}) 16 18, grabbing`;if(!matchMedia("(pointer: coarse)").matches)document.body.style.cursor=le}let le="auto",Ge="grabbing";function Zt(){const e=document.getElementById("float-bg");if(!e)return;const t=["♔","♕","♖","♗","♘","♙","♚","♛","♜","♝","♞","♟"];for(let a=0;a<40;a++){const n=document.createElement("div");n.className="piece",n.textContent=t[Math.random()*t.length|0],n.style.left=`${Math.random()*100}%`,n.style.fontSize=`${16+Math.random()*56}px`;const i=14+Math.random()*18;n.style.animationDuration=`${i}s`,n.style.animationDelay=`${-Math.random()*i}s`,e.appendChild(n)}}async function Yt(){vt(),d.load(),ft(),Ne(),await Mt(),Ut(),Zt(),He.showMenu(),jt();const e=i=>{const o=b.getBoundingClientRect(),r=o.width/(b.clientWidth||Y);return{x:(i.clientX-o.left)/r,y:(i.clientY-o.top)/r}};b.addEventListener("contextmenu",i=>i.preventDefault());
const pts=new Map();let touchDrag=false,touchLong=false,touchTimer=0,touchStart=null,touchLast=null,pinchDist=0;
const clearTouchTimer=()=>{if(touchTimer){clearTimeout(touchTimer);touchTimer=0;}};
const ptDist=()=>{const a=[...pts.values()];if(a.length<2)return 0;return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
const ptMid=()=>{const a=[...pts.values()];if(a.length<2)return a[0]||{x:0,y:0};return {x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}};
b.addEventListener("pointerdown",i=>{T.init();b.setPointerCapture(i.pointerId);const o=e(i);
 if(i.pointerType==="touch"){pts.set(i.pointerId,{x:o.x,y:o.y});if(pts.size===2){clearTouchTimer();touchLong=false;if(touchDrag){R.pointerUp(2);touchDrag=false;}pinchDist=ptDist();return;}if(pts.size===1){touchDrag=false;touchLong=false;touchStart={x:o.x,y:o.y};touchLast={x:o.x,y:o.y};clearTouchTimer();touchTimer=setTimeout(()=>{touchTimer=0;if(!touchDrag&&touchStart){touchLong=true;R.pointerDown(0,touchStart.x,touchStart.y,true);R.pointerUp(0);}},450);}return;}
 R.pointerDown(i.button,o.x,o.y,i.shiftKey)});
b.addEventListener("pointermove",i=>{var c;const o=e(i);
 if(i.pointerType==="touch"){if(!pts.has(i.pointerId))return;pts.set(i.pointerId,{x:o.x,y:o.y});if(pts.size>=2){const d=ptDist(),m=ptMid();if(pinchDist>0){const delta=d-pinchDist; if(Math.abs(delta)>1){R.wheel(m.x,m.y,delta<0?100:-100);} }pinchDist=d;R.pointerMove(m.x,m.y);return;}touchLast={x:o.x,y:o.y};if(touchStart&&!touchDrag&&!touchLong){const dx=o.x-touchStart.x,dy=o.y-touchStart.y;if(Math.hypot(dx,dy)>8){clearTouchTimer();touchDrag=true;R.pointerDown(2,touchStart.x,touchStart.y,false);}}if(touchDrag)R.pointerMove(o.x,o.y);return;}
 R.pointerMove(o.x,o.y);const r=(c=V())!=null&&c.dragging?Ge:le;if(!matchMedia("(pointer: coarse)").matches&&b.style.cursor!==r)b.style.cursor=r});
b.addEventListener("pointerup",i=>{const o=e(i);
 if(i.pointerType==="touch"){pts.delete(i.pointerId);clearTouchTimer();if(pts.size===0){if(touchDrag){R.pointerUp(2);touchDrag=false;}else if(!touchLong&&touchStart){R.pointerDown(0,touchStart.x,touchStart.y,false);R.pointerUp(0);}touchLong=false;touchStart=null;touchLast=null;pinchDist=0;}else if(pts.size===1){const p=[...pts.values()][0];touchStart={x:p.x,y:p.y};touchLast={x:p.x,y:p.y};touchDrag=false;pinchDist=0;}return;}
 R.pointerUp(i.button)});
b.addEventListener("pointercancel",i=>{if(i.pointerType==="touch"){pts.delete(i.pointerId);clearTouchTimer();if(touchDrag){R.pointerUp(2);touchDrag=false;}touchLong=false;touchStart=null;pinchDist=0;}});
b.addEventListener("wheel",i=>{i.preventDefault();const o=e(i);R.wheel(o.x,o.y,i.deltaY)},{passive:!1});const t=()=>{var i;return(i=V())==null?void 0:i.saveGame(!0)};window.addEventListener("beforeunload",t),window.addEventListener("pagehide",t),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&t()}),window.addEventListener("keydown",i=>{var o;i.key==="Escape"&&((o=V())==null||o.onMainMenu())});let a=performance.now();const n=i=>{const o=Math.min((i-a)/1e3,.1);a=i,qt()||(Je(o),Oe(o)),Te(Vt),je.render(),requestAnimationFrame(n)};requestAnimationFrame(n)}window.__tweenCount=Qe;Yt();export{se as A,dn as B,ln as C,bn as L,gn as R,T as S,Xe as T,I as _,d as a,mn as b,Y as c,sn as d,en as e,hn as f,un as g,rn as h,O as i,je as j,Qt as k,Kt as l,an as m,tn as n,pn as o,E as p,Jt as q,ft as r,He as s,yt as t,on as u,nn as v,Ht as w,xt as x,fn as y,cn as z};
