(() => {
'use strict';
const C = window.BEON_CONFIG;
/* на основном сайте общие файлы лежат в /beon/, а страницы в /ru/beon/ и /en/beon/: пути к картинкам и release.json идут через префикс */
const ASSET = v => (window.BEON_BASE || '') + v;
/* панель времени: только на своей машине и только с ?dbg в адресе. На сайте её включить нельзя. */
const DEBUG = /^(localhost|127[.]0[.]0[.]1)$/.test(location.hostname) && /[?&]dbg(=|&|$)/.test(location.search);

/* ---------- язык ---------- */
/* Русский – основной. В английской версии данные приходят уже переведёнными (data.en.js, tests_en.js),
   а надписи интерфейса меняются по словарю TR в готовой разметке: в ней тогда нет другой кириллицы. */
const LANG = window.BEON_LANG === 'en' ? 'en' : 'ru';
const EN = LANG === 'en';
const TR = {
  'Что почитать?': 'What to read?', 'Кто, Где, Когда': 'Who, Where, When', 'Поиск пользователей': 'Find users', 'В онлайне': 'Online now',
  'Сообщества': 'Communities', 'Случайный дневник': 'Random diary', 'Мой дневник': 'My diary', 'Тесты': 'Quizzes', 'Гороскоп': 'Horoscope',
  'Пользователи': 'Users', 'Привет, Гость': 'Hello, Guest', 'Привет, Гость!': 'Hello, Guest!', 'Эта функция еще не реализована.': 'This feature is not available yet.',
  'Вход': 'Log in', 'Войти': 'Log in', 'Регистрация': 'Sign up', 'Зарегистрироваться': 'Sign up', 'Забыли пароль?': 'Forgot your password?',
  'Получи свой дневник!': 'Get your own diary!', 'Перейти на страницу:': 'Go to page:', 'следующую »': 'next »', '« новее': '« newer', 'старее »': 'older »',
  'Последние добавленные записи на сайте': 'Latest entries on the site', 'Показать': 'Show', 'читать дальше »': 'read more »', 'читать дальше': 'read more',
  'Опции': 'Options', 'Добавить комментарий': 'Add a comment', 'Дoбавить кoммeнтарий': 'Add a comment', 'Добавить новый комментарий': 'Add a new comment',
  'Комментировать могут: только зарегистрированные пользователи.': 'Only registered users can comment.',
  'Комментарии': 'Comments', '– всего ответов:': '– replies:', 'Запись удалена автором': 'Entry deleted by the author', 'Запись удалена модератором': 'Entry deleted by a moderator',
  'Видеть запись могут только зарегистрированные пользователи. Вы можете': 'Only registered users can see this entry. You can',
  'или': 'or', 'запись для друзей': 'friends-only entry', 'запись для пользователей': 'members-only entry',
  'последняя запись': 'latest entry', 'закреплённая запись': 'pinned entry', 'картинка:': 'picture:',
  'Настроение:': 'Current mood:', 'Музыка:': 'Current music:', 'Хочется:': 'Wants:', 'Категории:': 'Categories:', 'Категории': 'Categories',
  'только что': 'just now', 'назад': 'ago', 'мин.': 'min.', 'Сегодня': 'Today', 'Вчера': 'Yesterday', 'Позавчера': 'Two days ago',
  'О себе': 'About me', 'О себе:': 'About me:', '&#9658; музыка дневника (скоро)': '&#9658; diary music (soon)', 'музыка дневника:': 'diary music:', '► музыка дневника (скоро)': '► diary music (soon)',
  'Мой фотоальбом...': 'My photo album...', 'Моё избранное...': 'My favourites...', 'Мой цитатник...': 'My quote book...', 'Мои дискуссии...': 'My discussions...',
  'Мои дискуссии': 'My discussions', 'Интервью': 'Interview', 'Записи и занятия друзей': 'Friends\' entries and activity', 'Мои комплименты': 'My compliments',
  'Записи моих друзей...': 'My friends\' entries...', 'Дни рождения друзей...': 'Friends\' birthdays...', 'Мои ссылки...': 'My links...', 'Мои желания...': 'My wishlist...',
  'ещё обо мне...': 'more about me...', 'Поиск по моему дневнику': 'Search my diary', 'Поиск по дневнику': 'Search the diary', 'Поиск по сообществу': 'Search the community',
  'Поиск': 'Search', 'Поиск доступен только зарегистрированным пользователям.': 'Search is available to registered users only.',
  'Выберите месяц': 'Choose a month', 'Архив записей доступен только зарегистрированным пользователям.': 'The archive is available to registered users only.',
  'Статус:': 'Status:', 'Статус': 'Status', 'Мои друзья:': 'My friends:', 'Друзья пользователя:': 'Friends:', 'Я читаю:': 'I read:', 'Меня читают:': 'My readers:',
  'Сообщество читают:': 'Community readers:', 'пока никто': 'nobody yet', 'Мои интересы:': 'My interests:', 'Интересы': 'Interests',
  'Последние комментарии:': 'Latest comments:', 'Последние комментарии': 'Latest comments', 'Топ комментаторы:': 'Top commenters:',
  'Состоит в сообществах': 'Member of', 'подробнее &gt;&gt;': 'more &gt;&gt;', 'подробнее &gt;': 'more &gt;',
  'Пользователь': 'User', 'Дневник пользователя': 'Diary of', 'Имя': 'Name', 'Город': 'City', 'Дата регистрации': 'Registered', 'Подпись': 'Signature',
  'Ранее известен как': 'Formerly known as',
  'О сообществе:': 'About the community:', 'Занятия участников сообщества...': 'What members are doing...', 'Занятия участников сообщества': 'What members are doing',
  'Вступить в сообщество...': 'Join the community...', 'Вступить в сообщество': 'Join the community', 'Модераторы сообщества:': 'Community moderators:',
  'Участники сообщества:': 'Community members:', 'и ещё': 'plus', 'участников': 'members', 'сообщество': 'community', 'В сообществе пока нет записей.': 'No entries in this community yet.',
  'В этом дневнике пока нет записей.': 'No entries in this diary yet.', 'модераторы:': 'moderators:', '· участников:': '· members:', '· новых записей:': '· new entries:',
  'все сообщества &gt;': 'all communities &gt;', 'Случайное сообщество': 'Random community', 'Рейтинг сообществ': 'Top communities', 'Рейтинг пользователей': 'Top users',
  'Как стать лидером?': 'How do I get to the top?', 'Новые пользователи': 'New users', 'Сегодня дни рождения у:': 'Birthdays today:',
  'Случайный тест': 'Random quiz', 'все тесты &gt;': 'all quizzes &gt;', 'все тесты': 'all quizzes', 'Случайный опрос': 'Random poll', 'Проголосовало:': 'Voted:',
  'голосовать': 'vote', 'все опросы &gt;': 'all polls &gt;', 'Случайная дуэль': 'Random duel', 'Голосов:': 'Votes:', 'Теги': 'Tags', 'все теги &gt;': 'all tags &gt;',
  'Форумы:': 'Forums:', 'Блог разработки BeOn': 'BeOn development blog', 'Последние обновления': 'Latest updates', 'Пишут': 'New entries', 'Обсуждают': 'Being discussed',
  'Сейчас на сайте': 'On the site now', 'кто, где, когда &gt;&gt;': 'who, where, when &gt;&gt;',
  'Пользователей онлайн за сутки': 'Users online in the last 24 hours:', 'Пользователей онлайн': 'Users online:', ', из них в инвизе': ', invisible:',
  'редактирует новую запись в': 'is writing a new entry in', 'добавил(а) запись': 'posted the entry', 'комментирует запись': 'is commenting on the entry',
  'читает запись': 'is reading the entry', 'просматривает ленту главной страницы BeOn': 'is browsing the BeOn front page', 'смотрит фотоальбом': 'is looking at the photo album of',
  'проходит тест': 'is taking the quiz', 'читает дневник': 'is reading the diary', 'в дневнике': 'in the diary', 'в сообществе': 'in the community',
  'дневнике': 'the diary', 'сообществе': 'the community', 'в': 'in', 'и': 'and', 'никого': 'nobody', 'Аноним': 'Anonymous', 'записи': 'entries',
  'BeOn &gt; Тесты': 'BeOn &gt; Quizzes', 'BeOn &gt; Гороскоп': 'BeOn &gt; Horoscope', 'все': 'all', 'автор:': 'by:', '· Прошли:': '· Taken:', '· Создан:': '· Created:',
  'Узнать результат': 'Get my result', 'ответь на все вопросы!!!': 'answer all the questions!!!', 'Ваш результат:': 'Your result:',
  'читать дневник &gt;&gt;': 'read the diary &gt;&gt;', 'Код для дневника (скопируй и вставь в запись):': 'Code for your diary (copy and paste into an entry):',
  'Пройти ещё раз': 'Take it again', 'Этот тест доступен только зарегистрированным пользователям.': 'This quiz is available to registered users only.',
  'Тест:': 'Quiz:', 'Результат:': 'Result:', '▶ смотреть кассету': '▶ watch the tape',
};
const PL_EN = { 'час': ['hour', 'hours'], 'день': ['day', 'days'], 'минуту': ['minute', 'minutes'], 'комментарий': ['comment', 'comments'],
  'пользователь': ['user', 'users'], 'новую запись': ['new entry', 'new entries'] };
const TR_RE = (() => {
  const keys = Object.keys(TR).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp('(^|[^А-Яа-яЁё])(' + keys.join('|') + ')(?![А-Яа-яЁё])', 'g');
})();
/* готовую разметку – на английский (в русской версии ничего не делает) */
const X = html => EN ? String(html).replace(TR_RE, (m, pre, k) => pre + TR[k]) : html;
function switchLang() {
  const other = EN ? 'ru' : 'en';
  try { localStorage.setItem('beon-lang', other); } catch (e) { /* без памяти */ }
  const m = location.pathname.match(/^(.*\/)(ru|en)(\/beon\/.*)$/);
  if (m) { location.href = m[1] + other + m[3] + location.search + location.hash; return; }
  const q = new URLSearchParams(location.search); q.set('lang', other);
  location.href = location.pathname + '?' + q.toString() + location.hash;
}
const HORO_SIGNS_EN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const HORO_KINDS_EN = { emo: 'Emo horoscope', glam: 'Glam', rock: 'For alt kids' };
const HORO_EN = [{
  emo: ['Your fringe will sit perfectly today. Shame nobody will see it: everyone is staring at the floor.',
    'The stars advise crying before class, not after. Your eyeliner will thank you.',
    'Someone will call you a poser. Do not argue, just slowly put on a second wristband.',
    'Mum will ask again why everything is black. "Because it is the same inside" does not work, we checked.',
    'A good day to change your ICQ status to something about pain. A bad day to explain it to your gran.',
    'There are already forty badges on your bag. The stars think the forty-first is one too many, but do not listen to them.',
    'Choice of the day: pink laces or black. Wear one of each, it is more honest.',
    'Someone will message you "dont be sad)))". Try not to kill anybody.',
    'Tonight the roof will call. Take your player and a jacket and leave the drama at home: it is windy up there.',
    'Today someone will understand you. Not for long and not the right people, but still.',
    'A poem about autumn will write itself. The stars ask you to leave the rhyme "heart – apart" alone.',
    'A day for a new avatar. One eye from under the fringe will do, the audience does not need the second.'],
  glam: ['Face control awaits you. Smile as if you are on the list, even if there is no list.',
    'A 70% discount will find you by itself. It will not be your size, but when has that ever stopped you.',
    'The rhinestones on your phone will come unstuck at the worst possible moment. Carry glue.',
    'Your new admirer will turn out to travel by marshrutka. The stars advise you to at least find out which one.',
    'Pink is your colour today. As it was yesterday and will be tomorrow.',
    'Your heel will snap by the metro. Act as if it was the plan and snap the other one.',
    'Your friend will buy the same bag. That is the end of the friendship, and of the bag.',
    'Skip the tanning salon today. Orange is not a tan any more, it is a diagnosis.',
    'You will be invited to a club "just for a minute". Come back by Monday.',
    'Dad will ask where the money went. Say "on education": a nail extension course is studying too.',
    'A magazine will say the fringe is out of fashion. Do not believe it, the emo kids wrote that out of spite.',
    'Friday. The stars cannot see a thing, they are in the VIP area themselves.'],
  rock: ['Your hair is fluffy today. Accept it, not even beer cures that.',
    'Someone in the underpass will play "Vsyo Idyot Po Planu". You will sing along, though you promised yourself you would not.',
    'Your leather jacket creaks across the whole lecture hall. The lecturer is jealous, keep it on.',
    'The gopniks by your block will ask what that music in your player is. Answer with confidence and on the run.',
    'The neighbour downstairs will bang on the radiator in time. At last you have a band.',
    'A string will snap at the most beautiful moment. They never snap at the ugly ones.',
    'The granny by your block will cross herself as you pass. The day was not wasted.',
    'You will find a pick in your pocket. You have no guitar, but it is a good sign.',
    'The gig flyer will not show a price. That means you cannot afford it.',
    'Your favourite band T-shirt got washed with the reds. Now you listen to something pink.',
    'You will be invited to a rehearsal in a garage. The only soundproofing there is shutting the doors.',
    'Someone will say "they used to play better". Today that someone is you.'],
}, {
  emo: ["Saturday. You could sleep in, but you will still wake up at six and suffer, this time on purpose.",
    "Someone will take your photo at the meetup. Only the fringe will come out, and it will be your best photo ever.",
    "The stars advise you not to reread yesterday's comments. You will reread them anyway.",
    "Mum will drag you to the dacha. Black sneakers in a vegetable bed are aesthetic too, if you shoot it right.",
    "Today you will finish the poem. The stars also ask you to leave the rhyme \"heart – apart\" alone.",
    "Your skull wristband will go missing. It will turn up in the washing machine along with your mum's mood.",
    "A good day to change your nick. Three x's on each side is a tradition by now.",
    "Someone will leave you a \"+1\" with no text. Do not think about it till morning. Fine, think about it.",
    "Chistye Prudy will be full of your people. Say hi, at least with a look from under the fringe.",
    "Your player will die on the third song. You will sing it in your head for the rest of the day, which is even sadder.",
    "A good day to do nothing. A bad day to write about it in your diary. You will write about it.",
    "You will want a pink streak. The stars say yes. Gran says no. Gran wins until Monday."],
  glam: ["Saturday is shopping day. The cash machine disagrees.",
    "Your new lip gloss will turn out sticky. Bear it, beauty demands sacrifice.",
    "Someone will take your picture at the club. You blinked, your friend did not. The friendship is tested.",
    "A tanning salon day. Just do not fall asleep in there like last time.",
    "You will wear everything pink at once. The stars applaud, mum stays silent.",
    "Your flip phone will not close because of the rhinestones. It is not broken, it is status.",
    "The party starts at eleven. You will arrive at one, as a star should.",
    "Your ex will message you on ICQ. Set your status to \"busy\" and smile at the screen.",
    "Someone will mistake you for a Dom-2 contestant. Do not argue, smile and fix your hair.",
    "The sale will end five minutes before you arrive. Buy something out of spite.",
    "Heels are a bad idea today: there will be a lot of walking. Wear them anyway.",
    "The morning after the club. The stars recommend bigger sunglasses and a quieter voice."],
  rock: ["Saturday. The gig at the community hall will start two hours late, as usual. Bring patience.",
    "At Gorbushka you will find the CD you have been hunting for six months. It will be scratched exactly on your favourite song.",
    "Someone on the commuter train will play pop music for the whole carriage. Headphones in, stare proudly out of the window.",
    "Mum will wash your leather jacket. Do not ask how. Just accept it.",
    "The stars advise you to finally learn three chords. You will not need a fourth, the punks checked.",
    "At the flat gig they will ask you to play \"Zvezda po imeni Solntse\". Everyone will sing along, nobody will admit it.",
    "Gopniks will ask you for a smoke. Hand over the pack and walk fast, the day is still good.",
    "Your sneakers will get soaked in the first puddle. That is not a problem, that is style.",
    "Your dorm neighbour will start learning the drums. Buy earplugs, or better, drumsticks.",
    "Someone will say punk is dead. Argue, then go and check for a pulse.",
    "A street musician on the Arbat will play your favourite song. Give him ten roubles, he earned it.",
    "Tonight they will invite you up on the roof. Take a jacket: it is cold up there, and leaving first is embarrassing."],
}];
const MIN = 60000, DAY = 86400000, MSK = 3 * 3600000;

/* ---------- данные ---------- */
/* текст в data.js сдвинут по кругу (build.py, ROT): латиница на 13, кириллица на 16, цифры на 5; сдвиг сам себе обратный */
function decode(s) {
  return JSON.parse(s.replace(/[a-zA-Z0-9\u0410-\u044f]/g, ch => {
    const c = ch.charCodeAt(0);
    if (c >= 97) return c >= 0x410 ? (c >= 0x430 ? String.fromCharCode(0x430 + (c - 0x430 + 16) % 32) : String.fromCharCode(0x410 + (c - 0x410 + 16) % 32))
      : String.fromCharCode(97 + (c - 97 + 13) % 26);
    if (c >= 65) return String.fromCharCode(65 + (c - 65 + 13) % 26);
    return String.fromCharCode(48 + (c - 48 + 5) % 10);
  }));
}
const D = decode(window.__BD);
const P = D.people;
const POSTS = D.posts;
const byId = Object.fromEntries(POSTS.map(p => [p.id, p]));
const COMMS = D.comms || {};
const READS = D.reads || {};
const CROWD = D.crowd || [];

const START = Date.parse(C.start);
const startMid = (() => { const t = START + MSK; return t - (t % DAY) - MSK; })();
const [fy, fm, fd] = C.fictionStart.split('-').map(Number);
const FIC0 = Date.UTC(fy, fm - 1, fd);

/* ---------- часы ---------- */
let offset = 0;                // сервер минус устройство
let dbg = null;                // { base, set, rate } когда крутим время в отладке
let dbgRelease = null;         // принудительный выход интро в отладке
let releaseFlag = null;        // из release.json
const now = () => dbg ? dbg.base + (Date.now() - dbg.set) * dbg.rate : Date.now() + offset;

async function syncClock() {
  try {
    const t0 = Date.now();
    const r = await fetch(location.pathname + '?t=' + t0, { method: 'HEAD', cache: 'no-store' });
    const d = Date.parse(r.headers.get('date'));
    if (d) offset = d + (Date.now() - t0) / 2 - Date.now();
  } catch (e) { /* остаёмся на часах устройства */ }
}
async function syncRelease() {
  try {
    const r = await fetch(ASSET('release.json') + '?t=' + Date.now(), { cache: 'no-store' });
    releaseFlag = await r.json();
  } catch (e) { /* нет файла – ничего */ }
}
function releaseT() {
  if (dbgRelease) return dbgRelease;
  if (C.releaseAt) return Date.parse(C.releaseAt);
  if (releaseFlag && releaseFlag.on && releaseFlag.at) return Date.parse(releaseFlag.at);
  return null;
}

/* ---------- время событий ---------- */
function tOf(w) {
  if (!w) return Infinity;
  if (w.o != null) return START + w.o * MIN;
  if (w.d != null) return startMid + w.d * DAY + w.hm * MIN;
  if (w.fd) {
    const [y, m, d] = w.fd.split('-').map(Number);
    return startMid + Math.round((Date.UTC(y, m - 1, d) - FIC0) / DAY) * DAY + w.hm * MIN;
  }
  if (w.r != null) { const r = releaseT(); return r == null ? Infinity : r + w.r * MIN; }
  return Infinity;
}
const postT = p => tOf(p.w);
const cmtT = (p, c) => c.w ? tOf(c.w) : postT(p) + c.off * MIN;

function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* дата сеттинга + московские часы */
const WD = EN ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
const MON = EN ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  : ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const YR = EN ? '' : ' г.';
function ficDate(T) { return new Date(FIC0 + Math.floor((T - startMid) / DAY) * DAY); }
const p2 = n => String(n).padStart(2, '0');
function dayLabel(T) { const d = ficDate(T); return `${WD[d.getUTCDay()]}, ${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}${YR}`; }
function shortDate(T) { const d = ficDate(T); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}${YR}`; }
function clock(T, salt) { const m = new Date(T + MSK); const s = salt ? hash(salt) % 60 : m.getUTCSeconds(); return `${p2(m.getUTCHours())}:${p2(m.getUTCMinutes())}:${p2(s)}`; }

/* ---------- состояние ---------- */
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = s => document.querySelector(s);
const seen = new Set();
let firstPaint = true;

function visiblePosts(T) { return POSTS.filter(p => postT(p) <= T); }
function visibleComments(p, T) { return p.cm.filter(c => cmtT(p, c) <= T).sort((a, b) => cmtT(p, a) - cmtT(p, b)); }
const isDeleted = (p, T) => p.del != null && T >= postT(p) + p.del * MIN;

function lastActivity(id, T) {
  let last = -Infinity;
  for (const p of POSTS) {
    const pt = postT(p);
    if (p.a === id && pt <= T && pt > last) last = pt;
    for (const c of p.cm) { const ct = cmtT(p, c); if (c.a === id && ct <= T && ct > last) last = ct; }
  }
  return last;
}
function inWindow(id, T) {
  const h = new Date(T + MSK).getUTCHours();
  return (P[id].active || []).some(([a, b]) => a <= b ? h >= a && h < b : h >= a || h < b);
}
const lead = (key, a, b) => (a + hash(key) % (b - a + 1)) * MIN;
const editLead = p => lead('e' + p.id, 2, 6);            /* за сколько до записи человек "редактирует новую запись" */
const cmtLead = (p, c) => lead('c' + p.id + p.cm.indexOf(c), 1, 3);
function busy(id, T) {
  for (const p of POSTS) {
    const pt = postT(p);
    if (p.a === id && T < pt && T >= pt - editLead(p)) return true;
    for (const c of p.cm) { if (c.a !== id) continue; const ct = cmtT(p, c); if (T < ct && T >= ct - cmtLead(p, c)) return true; }
  }
  return false;
}
function isOnline(id, T) {
  if (!P[id].active || !P[id].active.length) return false;
  if (T - lastActivity(id, T) < 25 * MIN || busy(id, T)) return true;
  if (!inWindow(id, T)) return false;
  return rng(hash(id + Math.floor(T / (15 * MIN))))() < 0.55;
}
function statusLine(id, T) {
  if (isOnline(id, T)) return '<span class="status-on">online</span>';
  const last = lastActivity(id, T);
  if (last === -Infinity) return 'offline';
  const m = Math.max(1, Math.round((T - last) / MIN));
  if (m < 60) return `offline ${m} мин.`;
  const h = Math.round(m / 60);
  if (h < 48) return `offline ${h} ${plural(h, 'час', 'часа', 'часов')}`;
  const d = Math.round(h / 24);
  return `offline ${d} ${plural(d, 'день', 'дня', 'дней')}`;
}
function plural(n, a, b, c) { if (EN && PL_EN[a]) return PL_EN[a][n === 1 ? 0 : 1]; const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c; }
function currentStatus(id, T) {
  let best = null, bt = -Infinity;
  for (const s of D.statuses) { const t = tOf(s.w); if (s.a === id && t <= T && t > bt) { best = s; bt = t; } }
  for (const p of POSTS) { const t = postT(p); if (p.a === id && t <= T && t > bt && (p.mood || p.music)) { best = p; bt = t; } }
  return best;
}

/* ---------- Кто, Где, Когда ---------- */
const SLOT = 80 * 1000;
function whoFeed(T, n) {
  const out = [];
  const alive = Object.keys(P).filter(id => P[id].active && P[id].active.length && id !== 'author');
  const vis = visiblePosts(T).filter(p => !isDeleted(p, T) && !p.access);
  // настоящие события
  const H3 = 3 * 3600000;
  for (const p of POSTS) {
    const pt = postT(p);
    if (pt === Infinity) continue;
    const where = p.comm ? `сообществе ${clink(p.comm)}` : `дневнике ${dlink(p.a)}`;
    const te = pt - editLead(p) + (hash('s' + p.id) % 55) * 1000;
    if (p.a !== 'author' && te <= T && T - te < H3) out.push({ t: te, h: `${nick(p.a)} редактирует новую запись в ${where}` });
    if (pt <= T && T - pt < H3) out.push({ t: pt, h: `${nick(p.a)} добавил(а) запись ${plink(p)}` });
    if (pt > T || p.access) continue;
    for (const c of p.cm) {
      if (c.a === 'anon') continue;
      const tc = cmtT(p, c) - cmtLead(p, c) + (hash('s' + p.id + p.cm.indexOf(c)) % 55) * 1000;
      if (tc <= T && T - tc < H3) out.push({ t: tc, h: `${nick(c.a)} комментирует запись ${plink(p)} в ${where}` });
    }
  }
  // фоновые
  const k0 = Math.floor(T / SLOT);
  for (let k = k0; k > k0 - n * 2; k--) {
    const r = rng(hash('slot' + k)), t = k * SLOT + Math.floor(r() * SLOT * 0.8);
    if (t > T) continue;
    const pool = alive.filter(id => inWindow(id, t)); const who = (pool.length ? pool : alive)[Math.floor(r() * (pool.length ? pool.length : alive.length))];
    const cand = vis.filter(p => postT(p) <= t).slice(-40); const tp = cand.length ? cand[Math.floor(r() * cand.length)] : null;
    const kind = r();
    let h;
    if (tp && kind < 0.45) h = `${nick(who)} читает запись ${plink(tp)} в дневнике ${dlink(tp.a)}`;
    else if (kind < 0.58) h = `${nick(who)} просматривает ленту главной страницы BeOn`;
    else if (tp && kind < 0.7) h = `${nick(who)} смотрит фотоальбом ${nick(tp.a)}`;
    else if (kind < 0.85) h = `${nick(who)} проходит тест "${esc(D.tests[Math.floor(r() * D.tests.length)])}"`;
    else if (tp) h = `${nick(who)} читает дневник ${dlink(tp.a)}`;
    else continue;
    out.push({ t, h });
  }
  return out.sort((a, b) => b.t - a.t).slice(0, n);
}

/* ---------- кусочки разметки ---------- */
function ttl(p) {
  if (p.access) return '...';
  if (p.title) return p.title;
  const first = (p.x || '').split('\n').map(l => l.trim()).find(l => l && !l.startsWith('[')) || '';
  return first.length > 45 ? first.slice(0, 45).replace(/\s+\S*$/, '') + '...' : first;
}
// основной каст: у ника цветок персонажа, чтобы игрок отличал героев от массовки (26.11)
const CAST_FLOWER = { wyatt: 'brugmansia', nikita: 'hyacinth', lev: 'chrysanthemum', seryoga: 'unbloomed', igor: 'aconite', ilya: 'lily',
  oleg: 'sweetpea', lenya: 'sunflower', tasya: 'thistle', dina: 'snapdragon', kara: 'crocus', bea: 'hellebore', slava: 'cosmos', yasen: 'lilac' };
const flower = id => CAST_FLOWER[id] ? `<img class="fl" src="${ASSET('img/flowers/' + CAST_FLOWER[id] + '.svg')}" alt="">` : '';
// цветок склеен с последней буквой ника (nowrap), чтобы не переезжал один на новую строку
const nickFl = id => { const f = flower(id), n = P[id].nick || ''; if (!f) return esc(n); const ch = Array.from(n), last = ch.pop() || ''; return `${esc(ch.join(''))}<span class="nb">${esc(last)}${f}</span>`; };
const nick = id => id === 'anon' ? '<span class="anon">Аноним</span>' : `<a href="#/u/${id}">${nickFl(id)}</a>`;
const plink = p => `<a href="#/p/${p.id}">"${esc(ttl(p))}"</a>`;
// ключ для алфавита: ник без значков по краям, без регистра
const abcKey = id => (P[id].nick || '').replace(/[^0-9a-zа-яё]+/gi, '').toLowerCase() || (P[id].nick || '');
const dlink = id => `<a href="#/u/${id}">${esc(P[id].diary || P[id].nick)}</a>`;
const dlinkFl = id => { const f = flower(id); if (!f) return dlink(id); const ch = Array.from(P[id].diary || P[id].nick || ''), last = ch.pop() || ''; return `<a href="#/u/${id}">${esc(ch.join(''))}<span class="nb">${esc(last)}${f}</span></a>`; };
const clink = id => `<a href="#/c/${id}">${esc(COMMS[id].name)}</a>`;
const ACCESS = { friends: 'запись для друзей', users: 'запись для пользователей' };
/* аватарки: у человека их может быть несколько (avas в cast.json).
   У поста своя (ava: N), иначе главная на тот момент (status ... ava: N), иначе первая. */
function mainAvaIdx(id, T) {
  let idx = 0, bt = -Infinity;
  for (const s of D.statuses) { const t = tOf(s.w); if (s.a === id && s.ava && t <= T && t > bt) { idx = Number(s.ava) - 1; bt = t; } }
  return idx;
}
function userStatus(id, T) {
  let txt = P[id] && P[id].status || '', bt = -Infinity;
  for (const s of D.statuses) { const t = tOf(s.w); if (s.a === id && s.status != null && t <= T && t > bt) { txt = s.status; bt = t; } }
  return txt;
}
function ava(id, small, T, pick) {
  const cls = 'ava' + (small ? ' s' : '');
  if (id === 'anon') return `<span class="${cls}" style="background:#444">?</span>`;
  const pp = P[id], list = pp.avas || [];
  let i = pick != null ? Number(pick) - 1 : mainAvaIdx(id, T == null ? now() : T);
  if (!(i >= 0)) i = 0;
  const src = list.length ? list[i % list.length] : null;
  if (src) return `<a href="#/u/${id}"><img class="${cls}" src="${esc(ASSET(src))}" alt="" loading="lazy" decoding="async"></a>`;
  return '';  // на беоне без аватарки не было ничего: ни буквы, ни серого квадрата
}
/* блок: аватарка + статус под ней */
function avaCol(id, small, T, pick) {
  const st = id === 'anon' ? '' : userStatus(id, now());
  const a = ava(id, small, T, pick);
  if (!a && !st) return '';
  return `<div class="avacol${small ? ' s' : ''}">${a}${st ? `<div class="ustat">${esc(st)}</div>` : ''}</div>`;
}
/* кат: строка [cut] в тексте – вручную; без неё длинный пост режется сам после ~450 знаков по границе строки.
   В ленте и в дневнике видно начало и "читать дальше", на странице записи – целиком. */
const CUT_AUTO = 900;
function cutText(x, full) {
  const lines = (x || '').split('\n');
  const mark = lines.findIndex(l => l.trim() === '[cut]');
  if (full) return { x: mark < 0 ? x : lines.filter((l, i) => i !== mark).join('\n'), more: false };
  if (mark >= 0) return { x: lines.slice(0, mark).join('\n').replace(/\s+$/, ''), more: true };
  if ((x || '').length <= CUT_AUTO) return { x, more: false };
  let n = 0, i = 0;
  while (i < lines.length && n < 450) n += lines[i++].length + 1;
  return { x: lines.slice(0, i).join('\n').replace(/\s+$/, ''), more: true };
}
function bodyHTML(t) {
  return esc(t).replace(/\[kasseta\]/g, `</span><a class="kbtn" href="${esc(C.kassetaUrl)}" target="_blank" rel="noopener">▶ смотреть кассету</a><span>`);
}
function postHTML(p, T, opts = {}) {
  const pt = postT(p), del = isDeleted(p, T);
  const cx = cutText(p.x, opts.full);
  const cms = visibleComments(p, T);
  const fresh = !firstPaint && !seen.has(p.id) ? ' fresh' : '';
  seen.add(p.id);
  const isNew = T - pt < 3 * MIN ? '<span class="new">только что</span>' : '';
  const meta = del ? '' : [
    p.music ? `<div>♪ <b>${esc(p.music)}</b></div>` : '',
    p.mood ? `<div>Настроение: <b>${esc(p.mood)}</b></div>` : '',
    p.want ? `<div>Хочется: <b>${esc(p.want)}</b></div>` : '',
    p.cats ? `<div>Категории: <b>${esc(p.cats)}</b></div>` : '',
  ].join('');
  const head = `<div class="ph">${avaCol(p.a, false, pt, p.ava)}<div class="who"><div class="nick">${nick(p.a)}</div>
      <div class="tm">${shortDate(pt)} ${clock(pt, p.id)}${p.comm ? ` в сообществе ${clink(p.comm)}` : ''}${isNew}</div>
      <div class="ttl">${del ? (p.delby === 'mod' ? 'Запись удалена модератором' : 'Запись удалена автором') : `<a href="#/p/${p.id}">${esc(ttl(p))}</a>`}</div></div></div>`;
  if (p.access && !del) return `<article class="post locked${fresh}">${head}<div class="body lockd">${ACCESS[p.access]}</div></article>`;
  return `<article class="post${fresh}${del ? ' deleted' : ''}${opts.pin ? ' pin' : ''}">
    ${opts.pin ? '<div class="pinlbl">последняя запись</div>' : ''}
    ${head}
    ${del ? '' : `<div class="body">${bodyWithPlayer(p, cx, opts.full)}${cx.more ? `<a class="cut" href="#/p/${p.id}">читать дальше »</a>` : ''}${imgsHTML(p)}</div>${meta ? `<div class="meta">${meta}</div>` : ''}`}
    ${del ? '' : `<div class="foot2"><a href="#" class="nyi">Опции</a> | <a href="#/p/${p.id}">${cms.length} ${plural(cms.length, 'комментарий', 'комментария', 'комментариев')}</a> | <a href="#/p/${p.id}" data-addc>Дoбавить кoммeнтарий</a></div>`}
  </article>`;
}
function commentHTML(p, c, T, n) {
  const ct = cmtT(p, c), key = p.id + '|' + p.cm.indexOf(c);
  const fresh = !firstPaint && !seen.has(key) ? ' fresh' : ''; seen.add(key);
  const sign = ''; // подписи над комментами убраны
  return `<div class="cmt${fresh}">${avaCol(c.a, true, ct)}<div class="c"><div class="re">RE: ${esc(ttl(p))}</div>
    <div>${nick(c.a)} <span class="tm" style="color:var(--mute);font-size:11px">${shortDate(ct)} ${clock(ct, key)}</span> <span class="num">{ ${n} }</span>${T - ct < 3 * MIN ? '<span class="new">только что</span>' : ''}</div>
    ${sign}<div class="x">${esc(c.x)}</div></div></div>`;
}

/* ---------- оформление ---------- */
const DEFAULT = { page: '#08070a', pat: 'dots', patc: '#ff4fa3', panel: '#141118', text: '#ece6f0', link: '#ff4fa3', head: '#b8186a', title: '#ffffff' };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
function glyphTile(ch, color, size) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><text x="${size / 4}" y="${size / 2.2}" font-size="${size / 3}" fill="${color}">${ch}</text><text x="${size * 0.7}" y="${size * 0.95}" font-size="${size / 4.5}" fill="${color}">${ch}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
function patCSS(d) {
  const a = rgba(d.patc, .22), b = rgba(d.patc, .09);
  switch (d.pat) {
    case 'dots': return [`radial-gradient(circle, ${a} 1px, transparent 1.6px)`, '16px 16px', '0 0'];
    case 'check': return [`conic-gradient(${b} 25%, transparent 0 50%, ${b} 0 75%, transparent 0)`, '28px 28px', '0 0'];
    case 'diamonds': { const c = rgba(d.patc, .08);
      return [`linear-gradient(135deg, ${c} 25%, transparent 25%), linear-gradient(225deg, ${c} 25%, transparent 25%), linear-gradient(315deg, ${c} 25%, transparent 25%), linear-gradient(45deg, ${c} 25%, transparent 25%)`, '44px 44px', '-22px 0, -22px 0, 0 0, 0 0']; }
    case 'stripes': return [`repeating-linear-gradient(90deg, ${b} 0 14px, transparent 14px 28px)`, 'auto', '0 0'];
    case 'grid': return [`linear-gradient(${b} 1px, transparent 1px), linear-gradient(90deg, ${b} 1px, transparent 1px)`, '24px 24px', '0 0'];
    case 'stars': return [glyphTile('★', rgba(d.patc, .5), 54), '54px 54px', '0 0'];
    case 'hearts': return [glyphTile('♥', rgba(d.patc, .35), 54), '54px 54px', '0 0'];
    default: return ['none', 'auto', '0 0'];
  }
}
function applyDesign(d) {
  d = d || DEFAULT;
  const s = document.documentElement.style;
  ['page', 'panel', 'text', 'link', 'head', 'title'].forEach(k => s.setProperty('--' + k, d[k]));
  s.setProperty('--on-link', lum(d.link) > 0.55 ? '#111111' : '#ffffff');
  s.setProperty('--on-head', lum(d.head) > 0.6 ? '#111111' : '#ffffff');
  const [img, size, pos] = patCSS(d);
  s.setProperty('--pat', img); s.setProperty('--pat-size', size); s.setProperty('--pat-pos', pos);
}

/* ---------- плеер: музыка дневника и треки в записях ----------
   Трек на весь сайт один: перерисовка раз в минуту его не обрывает. Ушёл со страницы, где стоит его плеер, – музыка
   замолкает (как в 2007-м, когда страница закрывалась). Сама не включается никогда (её решение 27.11), только по кнопке ►.
   Значение в данных: "audio/ilya/x.mp3|Исполнитель – Название|2:58" (длительность – чтобы показать до загрузки). */
const AUD = new Audio(); AUD.preload = 'none';
let audCur = null;
const mmss = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function playerHTML(v) {
  if (!v) return '';
  const [src, name, dur] = v.split('|').map(x => x.trim());
  return `<div class="mp3" data-src="${esc(src)}" data-dur="${esc(dur || '0:00')}"><button type="button" class="mp3-b" data-mp3 aria-label="play"></button>`
    + `<div class="mp3-m"><div class="mp3-n">${esc(name || src.split('/').pop())}</div><div class="mp3-bar" data-seek><s></s></div></div><span class="mp3-tm">${esc(dur || '0:00')}</span></div>`;
}
/* плеер в записи стоит там, где кат: в ленте – после видимой части, в самой записи – между текстом и тем, что под катом */
function bodyWithPlayer(p, cx, full) {
  const pl = playerHTML(p.audio);
  if (!pl) return `<span>${bodyHTML(cx.x)}</span>`;
  const L = (p.x || '').split('\n'), m = L.findIndex(l => l.trim() === '[cut]');
  if (full && m >= 0) return `<span>${bodyHTML(L.slice(0, m).join('\n').replace(/\s+$/, ''))}</span>${pl}<span>${bodyHTML(L.slice(m + 1).join('\n'))}</span>`;
  return `<span>${bodyHTML(cx.x)}</span>${pl}`;
}
function syncPlayers() {
  let here = false;
  document.querySelectorAll('.mp3').forEach(el => {
    const on = audCur === el.dataset.src, d = on && isFinite(AUD.duration) ? AUD.duration : 0;
    if (on) here = true;
    el.classList.toggle('on', on && !AUD.paused);
    el.querySelector('s').style.width = d ? (AUD.currentTime / d * 100).toFixed(2) + '%' : '0';
    el.querySelector('.mp3-tm').textContent = on && (AUD.currentTime > 0 || !AUD.paused) && !AUD.ended ? mmss(AUD.currentTime) : el.dataset.dur;
  });
  if (audCur && !here && !AUD.paused) AUD.pause();
}
function audPlay(src) {
  if (audCur !== src) { audCur = src; AUD.src = ASSET(src); }
  else if (AUD.ended) AUD.currentTime = 0;
  const pr = AUD.play();
  return pr && pr.catch ? pr.catch(() => syncPlayers()) : pr;
}
['play', 'pause', 'timeupdate', 'loadedmetadata', 'ended'].forEach(ev => AUD.addEventListener(ev, syncPlayers));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mp3]'), bar = !b && e.target.closest('[data-seek]');
  if (!b && !bar) return;
  e.preventDefault();
  const src = (b || bar).closest('.mp3').dataset.src;
  if (b) { if (audCur === src && !AUD.paused) AUD.pause(); else audPlay(src); return; }
  if (audCur !== src) { audPlay(src); return; }
  if (isFinite(AUD.duration)) { const r = bar.getBoundingClientRect(); AUD.currentTime = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)) * AUD.duration; }
});

/* картинки поста: несколько строк img: идут подряд */
function imgsHTML(p) {
  if (!p.img) return '';
  const list = p.img.split('\n');
  const html = list.map(v => /^TODO/i.test(v) ? (EN ? '<div class="imgtodo">picture coming soon</div>' : `<div class="imgtodo">картинка: ${esc(v.replace(/^TODO:?\s*/i, ''))}</div>`) : `<img src="${esc(ASSET(v))}" alt="" loading="lazy" decoding="async">`).join(' ');
  return list.length > 1 ? `<div class="pics">${html}</div>` : html;
}

/* картинки в постах: клик раскрывает на всю ширину записи, второй клик сворачивает (без всплывающих окон) */
document.addEventListener('click', e => {
  const im = e.target.closest('.b7-x img, .x img, .pics img');
  if (!im || im.closest('.b7-ava, .b7-pic, .ava')) return;
  e.preventDefault(); im.classList.toggle('zoom');
});

/* ---------- тесты (данные в tests.js) и гороскоп ---------- */
const TL = (typeof TESTS !== 'undefined') ? TESTS : [];
const T_BY = Object.fromEntries(TL.map(x => [x.id, x]));
const T_KEY = 'beon-tests';
let tStore = {};
try { tStore = JSON.parse(localStorage.getItem(T_KEY) || '{}'); } catch (e) { tStore = {}; }
const tPassed = x => x.passed + ((tStore.n || {})[x.id] || 0);
const T_MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11, Янв: 0, Фев: 1, Мар: 2, Апр: 3, Май: 4, Июн: 5, Июл: 6, Авг: 7, Сен: 8, Окт: 9, Ноя: 10, Дек: 11 };
const tWhen = x => { const m = x.made.match(/(\d+) (\S+)(?: (\d{4}))?/); return m ? new Date(Number(m[3] || 2007), T_MON[m[2]] || 0, Number(m[1])).getTime() : 0; };
TL.sort((a, b) => tWhen(b) - tWhen(a));
function randomTestHTML(slot) {
  const live = TL.filter(x => !x.stub);
  if (!live.length) return '';
  const x = live[hash('rt' + slot) % live.length];
  return `<div class="blk"><h3>Случайный тест</h3><div class="in"><a href="#/t/${x.id}">${esc(x.title)}</a><br><a href="#/tests">все тесты &gt;</a></div></div>`;
}
function testsListHTML(cat) {
  const cats = [...new Set(TL.flatMap(x => x.cats))];
  const rows = TL.filter(x => !cat || x.cats.includes(cat));
  return `<div class="crumb">BeOn &gt; Тесты${cat ? ' &gt; ' + esc(cat) : ''}</div>
    <div class="blk"><h3>Категории</h3><div class="in tl-cats"><a href="#/tests" class="${cat ? '' : 'on'}">все</a>${cats.map(c => `<a href="#/tests/${encodeURIComponent(c)}" class="${c === cat ? 'on' : ''}">${esc(c)}</a>`).join('')}</div></div>
    <div class="blk"><h3>Тесты</h3><div class="in"><table class="tlist">${rows.map(x => `<tr><td>
      <a class="tt" href="#/t/${x.id}">${esc(x.title)}</a><br>
      <span class="mute">автор: ${esc(x.author)} · Прошли: ${tPassed(x)} · Создан: ${esc(x.made)}<br>Категории: ${x.cats.map(esc).join(', ')}</span>
    </td></tr>`).join('')}</table></div></div>`;
}
function testHTML(x) {
  const crumb = `<div class="crumb">BeOn &gt; <a href="#/tests">Тесты</a> &gt; ${esc(x.title)}</div>`;
  const head = `<div class="mute">автор: ${esc(x.author)} · Прошли: ${tPassed(x)} · Создан: ${esc(x.made)}</div>`;
  if (x.stub) return `${crumb}<div class="blk"><h3>${esc(x.title)}</h3><div class="in">${head}
    <div class="stubmsg">Этот тест доступен только зарегистрированным пользователям. <a href="#" class="nyi">Регистрация</a></div></div></div>`;
  return `${crumb}<div class="blk"><h3>${esc(x.title)}</h3><div class="in">${head}
    <p>${esc(x.intro)}</p>
    <form id="tf" data-test="${x.id}">${x.q.map((q, i) => `<div class="tq" data-i="${i}"><b>${i + 1}. ${esc(q.q)}</b>${q.a.map((a, j) =>
      `<label><input type="radio" name="q${i}" value="${j}">${esc(a[0])}</label>`).join('')}</div>`).join('')}
      <button class="tbtn" type="submit">Узнать результат</button>
    </form><div id="tr"></div></div></div>`;
}
document.addEventListener('submit', e => {
  const f = e.target.closest('#tf'); if (!f) return;
  e.preventDefault();
  const x = T_BY[f.dataset.test]; if (!x) return;
  const picks = x.q.map((q, i) => { const r = f.querySelector(`input[name=q${i}]:checked`); return r ? Number(r.value) : null; });
  f.querySelectorAll('.tq').forEach((el, i) => el.classList.toggle('miss', picks[i] == null));
  const out = document.getElementById('tr');
  if (picks.includes(null)) { out.innerHTML = X('<div class="stubmsg">ответь на все вопросы!!!</div>'); return; }
  let r;
  if (x.type === 'pct') {
    const sum = picks.reduce((s, p, i) => s + x.q[i].a[p][1], 0);
    r = x.bands.find(b => sum <= b.max) || x.bands[x.bands.length - 1];
  } else {
    const score = {};
    picks.forEach((p, i) => x.q[i].a[p][1].split(' ').forEach(k => { score[k] = (score[k] || 0) + 1; }));
    const best = Math.max(...Object.values(score));
    const tied = Object.keys(score).filter(k => score[k] === best);
    r = x.res[tied[Math.floor(Math.random() * tied.length)]];
  }
  tStore.n = tStore.n || {}; tStore.n[x.id] = (tStore.n[x.id] || 0) + 1;
  try { localStorage.setItem(T_KEY, JSON.stringify(tStore)); } catch (err) { /* без счётчика */ }
  const code = `<b>Тест: <a href="http://beon.ru/tests/7-${x.id}.html">${x.title}</a></b><br>Результат: ${r.t}. "${r.d}"`;
  out.innerHTML = X(`<div class="tres"><div class="mute">Ваш результат:</div><div class="rt">${esc(r.t)}</div><div class="rd">${esc(r.d)}</div>
    ${r.u && P[r.u] ? `<p><a href="#/u/${r.u}">читать дневник &gt;&gt;</a></p>` : ''}</div>
    <div class="mute">Код для дневника (скопируй и вставь в запись):</div>
    <textarea class="tcode" readonly>${esc(code)}</textarea>
    <p><button class="tbtn ghost" type="button" data-again>Пройти ещё раз</button> <a href="#/tests">все тесты</a></p>`);
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.addEventListener('click', e => { if (e.target.closest('[data-again]')) { tick(true); window.scrollTo(0, 0); } });

const HORO_SIGNS = [['Овен', '21.03 – 20.04'], ['Телец', '21.04 – 21.05'], ['Близнецы', '22.05 – 21.06'], ['Рак', '22.06 – 22.07'], ['Лев', '23.07 – 23.08'], ['Дева', '24.08 – 23.09'],
  ['Весы', '24.09 – 23.10'], ['Скорпион', '24.10 – 22.11'], ['Стрелец', '23.11 – 21.12'], ['Козерог', '22.12 – 20.01'], ['Водолей', '21.01 – 19.02'], ['Рыбы', '20.02 – 20.03']];
const HORO_KINDS = [['emo', 'Эмо-гороскоп'], ['glam', 'Гламурный'], ['rock', 'Для неформалов']];
/* по дням ленты: 0 = пятница 14.09.2007 (27.11), 1 = суббота 15.09.2007 (28.11) */
const HORO = [{
  emo: ['Чёлка сегодня ляжет идеально. Жаль, оценить некому: все смотрят в пол.',
    'Звёзды советуют поплакать до пар, а не после. Подводка скажет спасибо.',
    'Тебя назовут позером. Не спорь, просто медленно надень второй напульсник.',
    'Мама опять спросит, почему всё чёрное. Ответ "потому что внутри так же" не сработает, проверено.',
    'Хороший день сменить статус в аське на что-нибудь про боль. Плохой день объяснять его бабушке.',
    'Значков на сумке уже сорок. Звёзды считают, что сорок первый лишний, но ты их не слушай.',
    'Выбор дня: розовые шнурки или чёрные. Возьми разные, так честнее.',
    'Кто-то напишет тебе "не грусти)))". Постарайся никого не убить.',
    'Вечером потянет на крышу. Возьми плеер и куртку, а пафос оставь дома: наверху дует.',
    'Сегодня тебя поймут. Ненадолго и не те, но всё-таки.',
    'Стих про осень напишется сам. Рифму "кровь – любовь" звёзды просят не трогать.',
    'День для новой аватарки. Глаз из-под чёлки подойдёт, второй зрителям ни к чему.'],
  glam: ['Тебя ждёт фейсконтроль. Улыбайся так, будто ты в списке, даже если списка нет.',
    'Скидка 70% найдёт тебя сама. Размер будет не твой, но разве это когда-то мешало.',
    'Стразы на телефоне отклеятся в самый важный момент. Носи с собой клей.',
    'Новый ухажёр окажется на маршрутке. Звёзды советуют хотя бы выяснить, на какой.',
    'Розовый сегодня твой цвет. Впрочем, как вчера и завтра.',
    'Каблук сломается у метро. Сделай вид, что так и задумано, и сломай второй.',
    'Подруга купит такую же сумку. Дружбе конец, сумке тоже.',
    'Солярий сегодня лишний. Оранжевый – это уже не загар, это диагноз.',
    'Тебя позовут в клуб "на минуточку". Возвращайся к понедельнику.',
    'Папа спросит, куда делись деньги. Скажи "в образование": курсы по наращиванию ногтей тоже учёба.',
    'В журнале напишут, что чёлка вышла из моды. Не верь, это писали эмо назло.',
    'Пятница. Звёзды ничего не видят, потому что сами в VIP-зоне.'],
  rock: ['Хаер сегодня пушится. Смирись, это не лечится даже пивом.',
    'В переходе сыграют "Всё идёт по плану". Подпоёшь, хоть и обещал себе не подпевать.',
    'Косуха скрипит на всю аудиторию. Препод завидует, не снимай.',
    'Гопники у подъезда спросят, чё за музыка в плеере. Отвечай уверенно и на бегу.',
    'Сосед снизу постучит по батарее в такт. Наконец-то у вас группа.',
    'Струна лопнет на самом красивом месте. На некрасивом они не лопаются.',
    'Бабушка у подъезда перекрестится тебе вслед. День прожит не зря.',
    'Найдёшь в кармане медиатор. Гитары у тебя нет, но знак хороший.',
    'На флаере концерта не будет цены. Значит, не хватит.',
    'Футболку любимой группы постирали с белым. Теперь ты слушаешь что-то розовое.',
    'Тебя позовут на репетицию в гараж. Звукоизоляция там одна: закрыть ворота.',
    'Кто-то скажет "раньше они играли лучше". Сегодня это будешь ты.'],
}, {
  emo: ["Суббота. Можно не вставать, но ты всё равно проснёшься в шесть и будешь страдать уже осознанно.",
    "На сходке тебя сфотографируют. Получится только чёлка, и это будет лучшая твоя фотка.",
    "Звёзды советуют не перечитывать вчерашние комменты. Ты всё равно перечитаешь.",
    "Мама позовёт на дачу. Чёрные кеды на грядке – тоже эстетика, если правильно снять.",
    "Сегодня допишешь стих. Рифму \"сердце – дверца\" звёзды тоже просят не трогать.",
    "Напульсник с черепами пропадёт. Найдётся в стиральной машине вместе с маминым настроением.",
    "Хороший день сменить ник. Три икса по бокам – это уже традиция.",
    "Кто-то оставит тебе \"+1\" без текста. Не думай над этим до утра. Ладно, думай.",
    "На Чистых будет полно своих. Поздоровайся хотя бы взглядом из-под чёлки.",
    "Плеер сядет на третьей песне. Остаток дня будешь петь её про себя, это ещё грустнее.",
    "Хороший день, чтобы ничего не делать. Плохой день, чтобы писать об этом в дневник. Напишешь.",
    "Захочется розовую прядь. Звёзды за. Бабушка против. Бабушка победит до понедельника."],
  glam: ["Суббота – день шопинга. Банкомат с тобой не согласен.",
    "Новый блеск для губ окажется липким. Терпи, красота требует.",
    "В клубе тебя сфотографируют. На фото ты моргнула, а подруга нет. Дружбе испытание.",
    "День для солярия. Только не засыпай там, как в прошлый раз.",
    "Ты наденешь всё розовое сразу. Звёзды аплодируют, мама молчит.",
    "Раскладушка не закроется из-за стразов. Это не поломка, это статус.",
    "Вечеринка начнётся в одиннадцать. Ты приедешь в час, как и положено звезде.",
    "Бывший напишет в аську. Поставь статус \"занята\" и улыбнись экрану.",
    "Тебя примут за кого-то из Дома-2. Не спорь, улыбайся и поправляй волосы.",
    "Распродажа закончится за пять минут до твоего прихода. Купи что-нибудь назло.",
    "Каблуки сегодня лишние: ходить придётся много. Надень всё равно.",
    "Утро после клуба. Звёзды советуют очки побольше и голос потише."],
  rock: ["Суббота. Концерт в ДК начнётся на два часа позже, как обычно. Возьми терпение.",
    "На Горбушке найдёшь диск, который искал полгода. Он будет поцарапан ровно на любимой песне.",
    "В электричке кто-то включит попсу на весь вагон. Наушники в уши и гордо в окно.",
    "Мама постирает косуху. Не спрашивай как. Просто прими.",
    "Звёзды советуют наконец выучить три аккорда. Четвёртый не нужен, панки проверили.",
    "На квартирнике тебя попросят сыграть \"Звезду по имени Солнце\". Подпоют все, признается никто.",
    "Гопники спросят закурить. Отдай пачку и иди быстро, день ещё хороший.",
    "Кеды промокнут в первой же луже. Это не беда, это стиль.",
    "Сосед по общаге начнёт учиться на барабанах. Купи беруши, а лучше палочки.",
    "Кто-то скажет, что панк умер. Поспорь, потом сходи проверь пульс.",
    "На Арбате уличный музыкант сыграет твою любимую песню. Дай ему десятку, он заслужил.",
    "Вечером позовут на крышу. Возьми куртку: наверху холодно, а уходить первым стыдно."],
}];
function horoHTML(kind, T) {
  const k = HORO_KINDS.some(x => x[0] === kind) ? kind : 'emo';
  const day = Math.max(0, Math.floor((T - startMid) / DAY));
  const set = (EN ? HORO_EN : HORO)[day];
  const tabs = `<div class="in tl-cats">${HORO_KINDS.map(x => `<a href="#/horo/${x[0]}" class="${x[0] === k ? 'on' : ''}">${EN ? HORO_KINDS_EN[x[0]] : x[1]}</a>`).join('')}</div>`;
  const body = set ? `<table class="tlist horo">${HORO_SIGNS.map((s, i) => `<tr><td class="hs"><b>${EN ? HORO_SIGNS_EN[i] : s[0]}</b><br><span class="mute">${s[1]}</span></td><td>${esc(set[k][i])}</td></tr>`).join('')}</table>`
    : `<div class="stubmsg">${EN ? 'Today\'s horoscope is still being written. The stars asked not to be rushed.' : 'Гороскоп на сегодня ещё составляется. Звёзды просили не торопить.'}</div>`;
  return `<div class="crumb">BeOn &gt; Гороскоп</div>
    <div class="blk"><h3>${EN ? 'Today\'s horoscope' : 'Гороскоп на сегодня'}: ${dayLabel(T)}</h3>${tabs}<div class="in">${body}</div></div>`;
}

/* ---------- страницы ---------- */
function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  const [path, q] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return { name: parts[0] || 'home', arg: parts[1], q: new URLSearchParams(q || '') };
}

/* ---------- счётчики и списки для боковых колонок ---------- */
const H36 = 36 * 3600000;
const ficKey = T => { const d = ficDate(T); return p2(d.getUTCDate()) + '.' + p2(d.getUTCMonth() + 1); };
const regT = id => { const m = /^(\d\d)\.(\d\d)\.(\d{4})$/.exec(P[id].reg || ''); return m ? Date.UTC(+m[3], +m[2] - 1, +m[1]) : 0; };
const pickN = (arr, n, seed) => { const r = rng(hash(seed)), a = arr.slice(), out = []; while (a.length && out.length < n) out.push(a.splice(Math.floor(r() * a.length), 1)[0]); return out; };
function ago(ms) {
  const m = Math.floor(ms / MIN);
  if (m < 1) return 'только что';
  if (m < 60) return `${m} ${plural(m, 'минуту', 'минуты', 'минут')} назад`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h} ${plural(h, 'час', 'часа', 'часов')} назад`;
  const d = Math.floor(h / 24);
  return `${d} ${plural(d, 'день', 'дня', 'дней')} назад`;
}
/* массовка: сайт большой, наши герои – его малая часть */
function crowdOnline(T) {
  const m = new Date(T + MSK), h = m.getUTCHours() + m.getUTCMinutes() / 60;
  const wave = 0.5 - 0.5 * Math.cos((h - 6) / 24 * 2 * Math.PI);
  return Math.round(160 + 640 * wave + rng(hash('crowd' + Math.floor(T / (5 * MIN))))() * 40);
}
function onlineStats(T) {
  const ours = Object.keys(P).filter(id => isOnline(id, T)).length;
  const total = crowdOnline(T) + ours;
  return { ours, total, invis: Math.round(total * 0.27), day: 5200 + hash('day' + ficKey(T)) % 700 };
}
function recentPosts(T) { const v = visiblePosts(T).filter(p => !isDeleted(p, T)); const r = v.filter(p => T - postT(p) < H36); return r.length >= 5 ? r : v; }

/* "Меня читают": настоящие комменты + тихие заходы (вес из extras.json reads, плюс кто здесь комментил) */
const commented = new Set();
for (const p of POSTS) for (const c of p.cm) if (c.a !== 'anon') commented.add(c.a + '>' + (p.comm ? 'c:' + p.comm : p.a));
function readW(r, key) {
  const m = READS[r] || {};
  const k = key.startsWith('c:') ? null : key;
  const w = k && m[k] != null ? m[k] : (m['*'] || 0);
  const member = key.startsWith('c:') && (COMMS[key.slice(2)].members || []).includes(r) ? 0.12 : 0;
  return Math.max(w, member, commented.has(r + '>' + key) ? 0.1 : 0);
}
function lastRead(r, key, posts, T) {
  let best = -Infinity;
  for (const p of posts) for (const c of p.cm) if (c.a === r) { const ct = cmtT(p, c); if (ct <= T && ct > best) best = ct; }
  const w = readW(r, key), B = 20 * MIN, k0 = Math.floor(T / B);
  for (let k = k0; k > k0 - 216; k--) {
    const t = k * B + (hash(r + key + k + 'm') % 20) * MIN;
    if (t > T) continue;
    if (t <= best) break;
    if (!inWindow(r, t)) continue;
    if (w > 0 && rng(hash(r + '>' + key + k))() < w) { best = t; break; }
  }
  return best;
}
function readers(key, posts, T, skip) {
  return Object.keys(P).filter(r => r !== skip && r !== 'author' && P[r].active && P[r].active.length)
    .map(r => ({ r, t: lastRead(r, key, posts, T) })).filter(x => x.t > -Infinity).sort((a, b) => b.t - a.t).slice(0, 10);
}
const readersHTML = (list, T) => list.length ? `<ul class="rd-l">${list.map(x => `<li><span class="t">${ago(T - x.t)}</span> ${nick(x.r)}</li>`).join('')}</ul>` : '<span class="mute">пока никто</span>';
/* "Я читаю": куда человек ходит чаще всего */
function reading(id) {
  const m = READS[id] || {};
  return Object.keys(P).filter(d => d !== id && d !== 'author').map(d => ({ d, w: (m[d] || 0) + (commented.has(id + '>' + d) ? 0.3 : 0) }))
    .filter(x => x.w > 0).sort((a, b) => b.w - a.w).slice(0, 8).map(x => x.d);
}
function friendsOf(id, T) {
  const n = {};
  for (const p of visiblePosts(T)) for (const c of visibleComments(p, T)) {
    if (c.a === 'anon') continue;
    if (p.a === id && c.a !== id) n[c.a] = (n[c.a] || 0) + 1;
    if (c.a === id && p.a !== id) n[p.a] = (n[p.a] || 0) + 1;
  }
  return Object.entries(n).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(x => x !== 'author');
}
function giftsOf(id, T) { return (P[id].gifts || []).filter(g => !g.w || tOf(g.w) <= T); }
const giftsHTML = list => `<div class="gifts">${list.map(g => `<div class="gift"><b>${esc(g.g)}</b><small>от ${nick(g.from)}</small></div>`).join('')}</div>`;
const commsOf = id => Object.keys(COMMS).filter(c => (COMMS[c].members || []).includes(id));
const inlineStub = (label) => `<a href="#" class="nyi">${label}</a>`;

function sideHome(T) {
  const st = onlineStats(T);
  const onIds = Object.keys(P).filter(id => isOnline(id, T));
  const onl = onIds.map(id => nick(id)).join(', ');
  const rec = recentPosts(T).filter(p => !p.access);
  const cc = p => visibleComments(p, T).length;
  /* рейтинги */
  const got = {}, wrote = {}, commScore = {};
  for (const p of recentPosts(T)) {
    const n = cc(p);
    if (p.a !== 'author') got[p.a] = (got[p.a] || 0) + 1 + n * 2;
    if (p.comm) commScore[p.comm] = (commScore[p.comm] || 0) + 1 + n;
    for (const c of visibleComments(p, T)) if (c.a !== 'anon') wrote[c.a] = (wrote[c.a] || 0) + 1;
  }
  const topU = Object.entries(got).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]);
  const topC = Object.entries(wrote).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const topComm = Object.keys(COMMS).sort((a, b) => (commScore[b] || 0) - (commScore[a] || 0));
  const hot = rec.filter(p => cc(p) > 0).sort((a, b) => cc(b) - cc(a)).slice(0, 5);
  const latest = rec.slice().sort((a, b) => postT(b) - postT(a)).slice(0, 5);
  const row = p => `<li><a href="#/p/${p.id}">${esc(ttl(p))}</a> <b class="cnt">${cc(p)}</b></li>`;
  /* новые, дни рождения, случайное */
  const dayKey = ficKey(T), ficNow = ficDate(T).getTime();
  const newbies = pickN(CROWD, 4, 'new' + dayKey).map(n => `<span class="crowd">${esc(n)}</span>`)
    .concat(Object.keys(P).filter(id => regT(id) && ficNow - regT(id) < 21 * DAY && regT(id) <= ficNow).sort((a, b) => regT(b) - regT(a)).map(nick));
  const bdays = Object.keys(P).filter(id => P[id].bday === dayKey).map(nick).concat(pickN(CROWD, 2, 'bd' + dayKey).map(n => `<span class="crowd">${esc(n)}</span>`));
  const slot = Math.floor(T / (10 * MIN));
  const cids = Object.keys(COMMS), rc = cids.length ? cids[hash('rc' + slot) % cids.length] : null;
  const test = D.tests.length ? D.tests[hash('rt' + slot) % D.tests.length] : null;
  const poll = D.polls.length ? D.polls[hash('rp' + slot) % D.polls.length] : null;
  let pollHTML = '';
  if (poll) {
    const ws = poll.a.map((a, i) => 10 + hash(poll.q + i) % 60), sum = ws.reduce((a, b) => a + b, 0);
    pollHTML = `<div class="blk"><h3>Случайный опрос</h3><div class="in poll"><b>${esc(poll.q)}</b>
      ${poll.a.map((a, i) => { const pc = i < ws.length - 1 ? Math.round(ws[i] / sum * 100) : 100 - ws.slice(0, -1).reduce((s, w) => s + Math.round(w / sum * 100), 0); return `<div class="opt"><span>${esc(a)}</span><i style="width:${pc}%"></i><em>${pc}%</em></div>`; }).join('')}
      <small>Проголосовало: ${300 + hash(poll.q) % 2400}</small> ${inlineStub('голосовать')} | ${inlineStub('все опросы &gt;')}</div></div>`;
  }
  /* случайная дуэль, теги, форумы, блог разработки */
  const duels = D.duels || [], duel = duels.length ? duels[hash('rd' + slot) % duels.length] : null;
  let duelHTML = '';
  if (duel) {
    const pa = 25 + hash(duel.q + duel.a) % 51, votes = 40 + hash(duel.q) % 900;
    duelHTML = `<div class="blk"><h3>Случайная дуэль</h3><div class="in poll"><b>${nick(duel.a)} vs ${nick(duel.b)}</b><div class="mute">${esc(duel.q)}</div>
      <div class="opt"><span>${esc(P[duel.a].nick)}${flower(duel.a)}</span><i style="width:${pa}%"></i><em>${pa}%</em></div>
      <div class="opt"><span>${esc(P[duel.b].nick)}${flower(duel.b)}</span><i style="width:${100 - pa}%"></i><em>${100 - pa}%</em></div>
      <small>Голосов: ${votes}</small> ${inlineStub('голосовать')} | ${inlineStub('подробнее &gt;')}</div></div>`;
  }
  const tags = pickN(D.tags || [], 12, 'tags' + Math.floor(T / (30 * MIN)));
  const tagsHTML = tags.length ? `<div class="blk"><h3>Теги</h3><div class="in tags">${tags.map(t => `<a href="#" class="nyi" style="font-size:${10 + hash(t) % 7}px">${esc(t)}</a>`).join(', ')}<div><a href="#" class="nyi">все теги &gt;</a></div></div></div>` : '';
  const forums = D.forums || [];
  const forumsHTML = forums.length ? `<div class="blk"><h3>Форумы:</h3><div class="in"><ul class="forum-l">${forums.map(f => `<li><a href="#" class="nyi">${esc(f)}</a></li>`).join('')}</ul></div></div>` : '';
  const news = D.news || [];
  const newsHTML = news.length ? `<div class="blk"><h3>Блог разработки BeOn</h3><div class="in"><div class="mute">Последние обновления</div><ul class="top-l">${news.map(n => `<li><span class="t mute">${esc(n.d)}</span> <a href="#" class="nyi">${esc(n.t)}</a></li>`).join('')}</ul></div></div>` : '';
  const who5 = whoFeed(T, 5).map(e => `<li><span class="t">${clock(e.t)}</span> ${e.h}</li>`).join('');
  /* порядок блоков как на беоне */
  return `<div class="blk greet"><div class="in"><b>Привет, Гость!</b><div>${inlineStub('Вход')} | ${inlineStub('Регистрация')} | ${inlineStub('Забыли пароль?')}</div></div></div>
    <div class="blk"><h3>Рейтинг пользователей</h3><div class="in">${topU.length ? `<ol class="rate">${topU.map((id, i) => `<li>${i === 0 ? ava(id, true, T) : ''}<span>${nick(id)}<small>${dlink(id)}</small></span></li>`).join('')}</ol>` : '–'}<a href="#" class="nyi">Как стать лидером?</a></div></div>
    ${topComm.length ? `<div class="blk"><h3>Рейтинг сообществ</h3><div class="in"><ol class="rate plain">${topComm.map(c => `<li><span>${clink(c)}</span></li>`).join('')}</ol><a href="#/comms">подробнее &gt;&gt;</a></div></div>` : ''}
    ${latest.length ? `<div class="blk"><h3>Пишут</h3><div class="in"><ul class="top-l">${latest.map(row).join('')}</ul></div></div>` : ''}
    ${hot.length ? `<div class="blk"><h3>Обсуждают</h3><div class="in"><ul class="top-l">${hot.map(row).join('')}</ul></div></div>` : ''}
    ${topC.length ? `<div class="blk"><h3>Топ комментаторы:</h3><div class="in"><ol class="rate plain">${topC.map(([id, n]) => `<li><span>${nick(id)}</span> <b class="cnt">${n}</b></li>`).join('')}</ol></div></div>` : ''}
    ${forumsHTML}
    <div class="blk"><h3>Сейчас на сайте</h3><div class="in"><div class="onl">${onl || ''}</div><div class="mute">${onIds.length ? 'и ещё ' : ''}${st.total - st.ours} ${plural(st.total - st.ours, 'пользователь', 'пользователя', 'пользователей')}</div>
      <ul class="who-l who-mini">${who5}</ul><a href="#/who">кто, где, когда &gt;&gt;</a></div></div>
    <div class="blk"><h3>Новые пользователи</h3><div class="in onl">${newbies.join(', ')}</div></div>
    <div class="blk"><h3>Сегодня дни рождения у:</h3><div class="in onl">${bdays.join(', ')}</div></div>
    ${rc ? `<div class="blk"><h3>Случайное сообщество</h3><div class="in"><b>${clink(rc)}</b><div class="mute">${esc(COMMS[rc].about)}</div><a href="#/comms">все сообщества &gt;</a></div></div>` : ''}
    ${randomTestHTML(slot)}
    ${pollHTML}
    ${duelHTML}
    ${tagsHTML}
    ${newsHTML}`;
}

/* боковая колонка дневника */
const MONN = EN ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
function monthsHTML(from, T) {
  const d = ficDate(T), out = [];
  let y = d.getUTCFullYear(), m = d.getUTCMonth();
  const f = new Date(from || d.getTime());
  for (let i = 0; i < 60; i++) {
    out.push(`<option>${MONN[m]} ${y}</option>`);
    if (y < f.getUTCFullYear() || (y === f.getUTCFullYear() && m <= f.getUTCMonth())) break;
    if (--m < 0) { m = 11; y--; }
  }
  return `<select class="arch" data-arch><option>Выберите месяц</option>${out.join('')}</select>`;
}
function lastComments(posts, T) {
  const all = [];
  for (const p of posts) if (!p.access && !isDeleted(p, T)) for (const c of visibleComments(p, T)) all.push({ p, c, t: cmtT(p, c) });
  return all.sort((a, b) => b.t - a.t).slice(0, 5).map(x => `<li><a href="#/p/${x.p.id}">Re: ${esc(ttl(x.p))}</a><div>${esc(x.c.x.length > 70 ? x.c.x.slice(0, 70) + '...' : x.c.x)}</div></li>`).join('');
}
function sideProfile(id, T) {
  const pp = P[id], st = currentStatus(id, T);
  const posts = POSTS.filter(p => p.a === id && postT(p) <= T);
  const gifts = giftsOf(id, T), rd = readers(id, posts, T, id), iread = reading(id), lc = lastComments(posts, T);
  return `<div class="blk"><h3>О себе</h3><div class="in prof">
      <div style="display:flex;gap:10px;align-items:flex-start">${avaCol(id, false, T)}<div><b>${esc(pp.nick)}</b>${flower(id)}<br>Статус: ${statusLine(id, T)}</div></div>
      ${st && st.mood ? `<dt>Настроение:</dt><dd>${esc(st.mood)}</dd>` : ''}
      ${st && st.music ? `<dt>♪</dt><dd>${esc(st.music)}</dd>` : ''}
      <div class="dlinks">${inlineStub('Мои дискуссии')} и ${inlineStub('Интервью')}<br>${inlineStub('Записи и занятия друзей')}<br>${inlineStub('Мои комплименты')}<br><a href="#/i/${id}">ещё обо мне...</a></div>
      <div class="dsearch"><input type="text" placeholder="Поиск по дневнику"><button data-search>Поиск</button></div>
      ${monthsHTML(regT(id), T)}
    </div></div>
    <div class="blk"><h3>Меня читают:</h3><div class="in">${readersHTML(rd, T)}</div></div>
    ${iread.length ? `<div class="blk"><h3>Я читаю:</h3><div class="in"><ul class="rd-l">${iread.map(d => `<li>${dlinkFl(d)}</li>`).join('')}</ul></div></div>` : ''}
    ${lc ? `<div class="blk"><h3>Последние комментарии</h3><div class="in"><ul class="lc-l">${lc}</ul></div></div>` : ''}`;
}
function sideComm(cid, T) {
  const c = COMMS[cid], posts = POSTS.filter(p => p.comm === cid && postT(p) <= T);
  const rd = readers('c:' + cid, posts, T, null), lc = lastComments(posts, T);
  return `<div class="blk"><h3>О сообществе:</h3><div class="in">${esc(c.about)}<div class="dlinks">${inlineStub('Занятия участников сообщества')}<br>${inlineStub('Вступить в сообщество')}</div>
      <div class="dsearch"><input type="text" placeholder="Поиск по сообществу"><button data-search>Поиск</button></div></div></div>
    <div class="blk"><h3>Модераторы сообщества:</h3><div class="in onl">${(c.mods || []).map(nick).join(', ')}</div></div>
    <div class="blk"><h3>Участники сообщества:</h3><div class="in onl">${(c.members || []).map(nick).join(', ')}</div><div class="in mute">и ещё ${40 + hash(cid) % 300} участников</div></div>
    <div class="blk"><h3>Сообщество читают:</h3><div class="in">${readersHTML(rd, T)}</div></div>
    ${lc ? `<div class="blk"><h3>Последние комментарии</h3><div class="in"><ul class="lc-l">${lc}</ul></div></div>` : ''}`;
}
/* страница "ещё обо мне" */
function profileHTML(id, T) {
  const pp = P[id], fr = friendsOf(id, T), gifts = giftsOf(id, T), cm = commsOf(id), iread = reading(id);
  const posts = POSTS.filter(p => p.a === id && postT(p) <= T);
  const rows = [
    ['Дневник пользователя', dlink(id)],
    ['Статус', statusLine(id, T)],
    ['Имя', esc(pp.name)], ['Город', esc(pp.city)],
    ['Дата регистрации', esc(pp.reg)],
    ['Ранее известен как', (pp.aka || []).map(esc).join(', ')],
    ['О себе', esc(pp.about)],
    ['Интересы', (pp.interests || []).map(esc).join(', ')],
    ['Подпись', esc(pp.sign)],
    ['Состоит в сообществах', cm.map(clink).join(', ')],
  ].filter(r => r[1]);
  return `<div class="blk"><h3>Пользователь ${esc(pp.nick)}${flower(id)}</h3><div class="in"><div class="pinfo">${avaCol(id, false, T)}<table>${rows.map(([k, v]) => `<tr><th>${k}:</th><td>${v}</td></tr>`).join('')}</table></div></div></div>
    ${fr.length ? `<div class="blk"><h3>Друзья пользователя:</h3><div class="in ppl">${fr.slice(0, 12).map(f => `<div class="pp">${ava(f, true, T)}<span>${nick(f)}<small>${statusLine(f, T)}</small></span></div>`).join('')}</div></div>` : ''}
    <div class="two">
      <div class="blk"><h3>Меня читают:</h3><div class="in">${readersHTML(readers(id, posts, T, id), T)}</div></div>
      <div class="blk"><h3>Я читаю:</h3><div class="in">${iread.length ? `<ul class="rd-l">${iread.map(d => `<li>${dlinkFl(d)}</li>`).join('')}</ul>` : '<span class="mute">никого</span>'}</div></div>
    </div>`;
}

function anketaHTML(id, T) {
  const pp = P[id];
  if (!pp.anketa) return '';
  return `<article class="post pin"><div class="pinlbl">закреплённая запись</div>
    <div class="ph">${avaCol(id, false, T)}<div class="who"><div class="nick">${nick(id)}</div><div class="ttl"><a href="#/i/${id}">О себе</a></div></div></div>
    <div class="body"><span>${esc(pp.anketa)}</span></div></article>`;
}
function oldPagesHTML(pages) {
  if (pages < 2) return '';
  const nums = [];
  for (let n = 2; n <= Math.min(pages, 3); n++) nums.push(`<a href="#" class="nyi">${n}</a>`);
  if (pages > 4) nums.push('…');
  if (pages > 3) nums.push(`<a href="#" class="nyi">${pages}</a>`);
  return `<div class="pager"><b>1</b> ${nums.join(' ')} <a href="#" class="nyi">старее »</a></div>`;
}
const homeLogo = `<span class="glitter">BeOn</span><small>Привет, Гость</small>`;
/* ---------- дневник в каркасе беона 2007 (beon2007.css) ---------- */
const DEF7 = { page: '#ffffff', hbox: '#ffffff', htext: '#000000', strip: '#ffffff', striptext: '#000000', day: '#ffffff', daytext: '#000000',
  side: '#ffffff', sidetext: '#333333', sidelink: '#1a4fb5', post: '#ffffff', text: '#000000', title: '#1a4fb5', link: '#1a4fb5', small: '#666666' };
const hex6 = c => /^#[0-9a-f]{3}$/i.test(c) ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c;
const skinOf = id => ({ ...DEF7, ...(P[id].skin || {}) });
/* у сообществ своих настроек нет: берём цвета из design */
function skinOfComm(d) {
  const on = lum(d.head) > 0.6 ? '#111111' : '#ffffff';
  return { page: d.page, hbox: d.head, htext: on, strip: d.panel, striptext: d.text, day: d.head, daytext: on,
    side: d.panel, sidetext: d.text, sidelink: d.link, post: d.panel, text: d.text, title: d.link, link: d.link, small: d.text };
}
function applySkin(sk) {
  for (const k in DEF7) document.body.style.setProperty('--' + k, sk[k]);
  /* старые переменные тоже подгоняем, чтобы блоки профиля и подсказки не выбивались */
  applyDesign({ page: hex6(sk.page), pat: 'none', patc: '#000000', panel: hex6(sk.post), text: hex6(sk.text), link: hex6(sk.link), head: '#f58220', title: hex6(sk.title) });
}
function clearSkin() { for (const k in DEF7) document.body.style.removeProperty('--' + k); }

function ava7(id, T, pick, big) {
  const cls = big ? 'b7-pic' : 'b7-ava';
  if (id === 'anon') return `<span class="${cls}">?</span>`;
  const pp = P[id], list = pp.avas || [];
  let i = pick != null ? Number(pick) - 1 : mainAvaIdx(id, T == null ? now() : T);
  if (!(i >= 0)) i = 0;
  const src = big && pp.photo ? pp.photo : list.length ? list[i % list.length] : null;
  if (!src) return '';  // на беоне без аватарки не было ничего
  return `<a href="#/u/${id}" class="${cls}"><img src="${esc(ASSET(src))}" alt="" loading="lazy" decoding="async"></a>`;
}
function avc7(id, T, pick) {
  const st = id === 'anon' ? '' : userStatus(id, now());
  const a = ava7(id, T, pick);
  if (!a && !st) return '';
  return `<div class="b7-avc">${a}${st ? `<div class="b7-cap">${esc(st)}</div>` : ''}</div>`;
}
function dayBar7(pt, T) {
  const idx = t => Math.floor((t - startMid) / DAY), diff = idx(T) - idx(pt);
  const w = ['Сегодня', 'Вчера', 'Позавчера'][diff];
  return w ? `<div class="b7-day"><b>${w}</b> – ${dayLabel(pt)}</div>` : `<div class="b7-day"><b>${dayLabel(pt)}</b></div>`;
}
function post7(p, T, opts = {}) {
  const pt = postT(p), del = isDeleted(p, T), cms = visibleComments(p, T);
  const fresh = !firstPaint && !seen.has(p.id) ? ' fresh' : '';
  seen.add(p.id);
  const who = `<small>${nick(p.a)} ${opts.full ? shortDate(pt) + ' ' : ''}${clock(pt, p.id)}${p.comm ? ` в сообществе ${clink(p.comm)}` : ''}${T - pt < 3 * MIN ? '<span class="new">только что</span>' : ''}</small>`;
  if (del) return `<div class="b7-post deleted${fresh}"><div class="b7-ttl">${p.delby === 'mod' ? 'Запись удалена модератором' : 'Запись удалена автором'} ${who}</div></div>`;
  if (p.access) return `<div class="b7-post locked${fresh}"><div class="b7-ttl">${who}</div>
    <div class="b7-lock">Видеть запись могут только зарегистрированные пользователи. Вы можете <a href="#" class="nyi">Зарегистрироваться</a> или <a href="#" class="nyi">Войти</a>.</div></div>`;
  const cx = cutText(p.x, opts.full);
  const meta = [p.music ? `♪ ${esc(p.music)}` : '', p.mood ? `Настроение: ${esc(p.mood)}` : '', p.want ? `Хочется: ${esc(p.want)}` : '', p.cats ? `Категории: ${esc(p.cats)}` : ''].filter(Boolean).join('<br>');
  const img = imgsHTML(p);
  return `<div class="b7-post${fresh}${opts.pin ? ' pin' : ''}"><div class="b7-ttl"><a href="#/p/${p.id}">${esc(ttl(p))}</a> ${who}</div>
    <div class="b7-body">${avc7(p.a, pt, p.ava)}<div class="b7-x">${bodyWithPlayer(p, cx, opts.full)}${cx.more ? `<a class="cut" href="#/p/${p.id}">читать дальше »</a>` : ''}${img}</div></div>
    ${meta ? `<div class="b7-meta">${meta}</div>` : ''}
    <div class="b7-foot"><a href="#" class="nyi">Опции</a><span><a href="#/p/${p.id}">${cms.length} ${plural(cms.length, 'комментарий', 'комментария', 'комментариев')}</a> | <a href="#/p/${p.id}" data-addc>Добавить комментарий</a></span></div></div>`;
}
function comment7(p, c, T, n) {
  const ct = cmtT(p, c), key = p.id + '|' + p.cm.indexOf(c);
  const fresh = !firstPaint && !seen.has(key) ? ' fresh' : ''; seen.add(key);
  const sign = ''; // подписи над комментами убраны
  return `<div class="b7-post b7-cmt${fresh}"><div class="b7-ttl"><small>${nick(c.a)} ${shortDate(ct)} ${clock(ct, key)} { ${n} }${T - ct < 3 * MIN ? '<span class="new">только что</span>' : ''}</small></div>
    <div class="b7-body">${avc7(c.a, ct)}<div class="b7-x">${sign}${esc(c.x)}</div></div></div>`;
}
function group7(posts, T) {
  let out = '', last = '';
  for (const p of posts) { const d = dayLabel(postT(p)); if (d !== last) { out += dayBar7(postT(p), T); last = d; } out += post7(p, T); }
  return out;
}
const blk7 = (title, inner, green) => `<div class="b7-blk"><div class="b7-h${green ? ' g' : ''}">${title}</div><div class="b7-in">${inner}</div></div>`;
const list7 = items => `<ul class="b7-list">${items.join('')}</ul>`;
function lastComments7(posts, T) {
  const all = [];
  for (const p of posts) if (!p.access && !isDeleted(p, T)) for (const c of visibleComments(p, T)) all.push({ p, c, t: cmtT(p, c) });
  return all.sort((a, b) => b.t - a.t).slice(0, 5).map(x => `<li><a href="#/p/${x.p.id}">Re: ${esc(ttl(x.p))}</a><div>${esc(x.c.x.length > 70 ? x.c.x.slice(0, 70) + '...' : x.c.x)}</div></li>`);
}
function side7(id, T) {
  const pp = P[id], st = currentStatus(id, T), cap = userStatus(id, T);
  const posts = POSTS.filter(p => p.a === id && postT(p) <= T);
  /* музыка дневника появляется вместе с записью, где он её выложил (если такая запись есть) */
  const songSrc = pp.song ? pp.song.split('|')[0].trim() : '', songPost = songSrc && POSTS.find(p => p.a === id && p.audio && p.audio.split('|')[0].trim() === songSrc);
  const song = songSrc && (!songPost || postT(songPost) <= T) ? pp.song : '';
  const fr = friendsOf(id, T).slice(0, 10), gifts = giftsOf(id, T), rd = readers(id, posts, T, id), iread = reading(id), lc = lastComments7(posts, T);
  const about = `${ava7(id, T, null, true)}${cap ? `<div class="b7-cap">${esc(cap)}</div>` : ''}
    ${pp.about ? `<div class="b7-about">${esc(pp.about)}</div>` : ''}
    ${pp.interests && pp.interests.length ? `<div class="b7-int">Мои интересы: ${pp.interests.map(x => `<a href="#" class="nyi">${esc(x)}</a>`).join(', ')}</div>` : ''}
    ${song ? `<div class="b7-player has"><div class="b7-pcap">музыка дневника:</div>${playerHTML(song)}</div>` : '<div class="b7-player">&#9658; музыка дневника (скоро)</div>'}
    <div class="b7-links"><a href="#" class="nyi">Мой фотоальбом...</a><a href="#" class="nyi">Моё избранное...</a><a href="#" class="nyi">Мой цитатник...</a><a href="#" class="nyi">Мои дискуссии...</a>
      <a href="#" class="nyi">Записи моих друзей...</a><a href="#" class="nyi">Дни рождения друзей...</a><a href="#" class="nyi">Мои ссылки...</a><a href="#" class="nyi">Мои желания...</a><a href="#/i/${id}">ещё обо мне...</a></div>
    <div class="dsearch"><input type="text" placeholder="Поиск по моему дневнику"><button data-search>Поиск</button></div>
    ${monthsHTML(regT(id), T)}
    <div class="b7-stat">Статус: ${statusLine(id, T)}</div>
    ${st && st.mood ? `<div class="b7-stat">Настроение: ${esc(st.mood)}</div>` : ''}${st && st.music ? `<div class="b7-stat">♪ ${esc(st.music)}</div>` : ''}
    <div class="b7-rss"><u>RSS 2.0</u><u>ATOM 0.3</u> записи</div>`;
  return blk7('О себе:', about)
    + (fr.length ? blk7('Мои друзья:', `<div class="b7-links">${fr.map(f => nick(f)).join('')}</div>`, true) : '')
    + blk7('Меня читают:', rd.length ? list7(rd.map(x => `<li><span class="t">${ago(T - x.t)}</span> ${nick(x.r)}</li>`)) : 'пока никто', true)
    + (iread.length ? blk7('Я читаю:', list7(iread.map(d => `<li>${dlinkFl(d)}</li>`)), true) : '')
    + (lc.length ? blk7('Последние комментарии:', list7(lc), true) : '');
}
function sideComm7(cid, T) {
  const c = COMMS[cid], posts = POSTS.filter(p => p.comm === cid && postT(p) <= T);
  const rd = readers('c:' + cid, posts, T, null), lc = lastComments7(posts, T);
  return blk7('О сообществе:', `<div class="b7-about">${esc(c.about)}</div><div class="b7-links"><a href="#" class="nyi">Занятия участников сообщества...</a><a href="#" class="nyi">Вступить в сообщество...</a></div>
      <div class="dsearch"><input type="text" placeholder="Поиск по сообществу"><button data-search>Поиск</button></div>`)
    + blk7('Модераторы сообщества:', `<div class="b7-links">${(c.mods || []).map(nick).join('')}</div>`, true)
    + blk7('Участники сообщества:', `<div class="b7-links">${(c.members || []).map(nick).join('')}</div>и ещё ${40 + hash(cid) % 300} участников`, true)
    + blk7('Сообщество читают:', rd.length ? list7(rd.map(x => `<li><span class="t">${ago(T - x.t)}</span> ${nick(x.r)}</li>`)) : 'пока никто', true)
    + (lc.length ? blk7('Последние комментарии:', list7(lc), true) : '');
}
function band7(name, total) {
  const pages = Math.max(1, Math.ceil(total / PAGE)), nums = [];
  for (let n = 2; n <= Math.min(pages, 5); n++) nums.push(`<a href="#" class="nyi">${n}</a>`);
  return `<div class="b7-get"><a href="#" class="nyi">Получи свой дневник!</a></div>
    <div class="b7-strip"><b>${esc(name)}</b>${pages > 1 ? `<span>Перейти на страницу: <b>1</b> | ${nums.join(' | ')} | <a href="#" class="nyi">следующую »</a></span>` : ''}</div>`;
}
function anketa7(id, T) {
  const pp = P[id];
  if (!pp.anketa) return '';
  return `<div class="b7-post"><div class="b7-ttl"><a href="#/i/${id}">О себе</a> <small>${nick(id)}</small></div>
    <div class="b7-body">${avc7(id, T)}<div class="b7-x">${esc(pp.anketa)}</div></div></div>`;
}
const box7 = (b, s) => `<b>${esc(b)}</b>${s ? `<span>${esc(s)}</span>` : ''}<small>Привет, Гость</small>`;

function render() {
  const T = now(), r = route();
  const y = window.scrollY;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r.name));
  let main = '', side = '', band = '', skin = null, xid = '';
  const logo = $('.logo');

  /* дневник, запись, профиль, сообщество: каркас беона 2007 со своими цветами */
  if (r.name === 'u' && P[r.arg]) {
    const id = r.arg, pp = P[id]; skin = skinOf(id); xid = id;
    logo.innerHTML = X(box7(pp.diary || pp.nick, pp.sub));
    const posts = POSTS.filter(p => p.a === id && postT(p) <= T).sort((a, b) => postT(b) - postT(a));
    band = band7(pp.diary || pp.nick, (pp.count || 0) + posts.length);
    main = anketa7(id, T) + (posts.length ? group7(posts, T) : '<div class="b7-post">В этом дневнике пока нет записей.</div>');
    side = side7(id, T);
  } else if (r.name === 'i' && P[r.arg]) {
    const id = r.arg, pp = P[id]; skin = skinOf(id); xid = id;
    logo.innerHTML = X(box7(pp.diary || pp.nick, pp.sub));
    band = band7(pp.diary || pp.nick, 0);
    main = profileHTML(id, T);
    side = side7(id, T);
  } else if (r.name === 'p' && byId[r.arg] && postT(byId[r.arg]) <= T) {
    const p = byId[r.arg], pp = P[p.a]; skin = skinOf(p.a); xid = p.a;
    logo.innerHTML = X(box7(pp.diary || pp.nick, pp.sub));
    band = band7(pp.diary || pp.nick, 0);
    const hidden = isDeleted(p, T) || p.access;
    const cms = hidden ? [] : visibleComments(p, T);
    const mine = POSTS.filter(q => q.a === p.a && postT(q) <= T).sort((a, b) => postT(a) - postT(b));
    const i = mine.indexOf(p), prev = mine[i - 1], next = mine[i + 1];
    main = post7(p, T, { full: true })
      + `<div class="b7-pn">${prev ? `<a href="#/p/${prev.id}">« ${esc(ttl(prev))}</a>` : '<span></span>'}${next ? `<a href="#/p/${next.id}">${esc(ttl(next))} »</a>` : '<span></span>'}</div>`
      + (p.access ? '' : `<div class="b7-day"><b>Комментарии</b> – всего ответов: ${cms.length}</div>` + cms.map((c, n) => comment7(p, c, T, n + 1)).join(''))
      + `<div class="b7-post"><a href="#" data-addc>Добавить новый комментарий</a></div>`;
    side = side7(p.a, T);
  } else if (r.name === 'c' && COMMS[r.arg]) {
    const cid = r.arg, c = COMMS[cid]; skin = skinOfComm(c.design); xid = 'c-' + cid;
    logo.innerHTML = X(box7(c.name, 'сообщество'));
    const posts = POSTS.filter(p => p.comm === cid && postT(p) <= T).sort((a, b) => postT(b) - postT(a));
    band = band7(c.name, 60 + hash(cid) % 400 + posts.length);
    main = posts.length ? group7(posts, T) : '<div class="b7-post">В сообществе пока нет записей.</div>';
    side = sideComm7(cid, T);
  } else if (r.name === 'comms') {
    logo.innerHTML = X(homeLogo);
    main = `<div class="blk"><h3>Сообщества</h3>${Object.keys(COMMS).map(cid => { const c = COMMS[cid]; const n = POSTS.filter(p => p.comm === cid && postT(p) <= T).length;
      return `<div class="in comm-row"><b>${clink(cid)}</b><div>${esc(c.about)}</div><small>модераторы: ${(c.mods || []).map(nick).join(', ')} · участников: ${(c.members || []).length + 40 + hash(cid) % 300} · новых записей: ${n}</small></div>`; }).join('')}</div>`;
    side = sideHome(T);
  } else if (r.name === 'who') {
    logo.innerHTML = X(homeLogo);
    const st = onlineStats(T);
    main = `<div class="blk"><h3>Кто, Где, Когда</h3><div class="in"><div class="who-stat">Пользователей онлайн ${st.total}, из них в инвизе ${st.invis}<br>Пользователей онлайн за сутки ${st.day}</div>
      <ul class="who-l">${whoFeed(T, 60).map(e => `<li><span class="t">${clock(e.t)}</span> ${e.h}</li>`).join('')}</ul></div></div>`;
    side = sideHome(T);
  } else if (r.name === 'tests') {
    logo.innerHTML = X(homeLogo);
    main = testsListHTML(r.arg ? decodeURIComponent(r.arg) : null);
    side = sideHome(T);
  } else if (r.name === 't' && T_BY[r.arg]) {
    logo.innerHTML = X(homeLogo);
    main = testHTML(T_BY[r.arg]);
    side = sideHome(T);
  } else if (r.name === 'horo') {
    logo.innerHTML = X(homeLogo);
    main = horoHTML(r.arg, T);
    side = sideHome(T);
  } else if (r.name === 'people') {
    logo.innerHTML = X(homeLogo);
    const onlyOn = r.q.get('online') === '1';
    const ids = Object.keys(P).filter(id => id !== 'author' || releaseT() != null && releaseT() <= T).filter(id => !onlyOn || isOnline(id, T))
      .sort((x, y) => abcKey(x).localeCompare(abcKey(y), 'ru'));
    main = `<div class="blk"><h3>${onlyOn ? 'В онлайне' : 'Пользователи'}</h3><div class="in ppl">${ids.map(id => `<div class="pp">${ava(id, true, T)}<span>${nick(id)}<small>${statusLine(id, T)}</small></span></div>`).join('') || 'никого'}</div></div>`;
    side = sideHome(T);
  } else {
    logo.innerHTML = X(homeLogo);
    /* лента как на беоне: по 20 на страницу, новые сами не вылезают – сверху плашка "показать N новых" */
    if (homeCut == null || homeCut > T) homeCut = T;
    const all = visiblePosts(T).sort((a, b) => postT(b) - postT(a));
    const shown = all.filter(p => postT(p) <= homeCut), fresh = all.length - shown.length;
    const pinned = shown.filter(p => p.pin);
    const rest = shown.filter(p => !p.pin);
    const pages = Math.max(1, Math.ceil(rest.length / PAGE));
    const page = Math.min(pages, Math.max(1, parseInt(r.q.get('page'), 10) || 1));
    const bar = fresh ? `<button class="newbar" data-new>Показать ${fresh} ${plural(fresh, 'новую запись', 'новые записи', 'новых записей')}</button>` : '';
    main = bar + `<div class="dhead">Последние добавленные записи на сайте</div>` + (page === 1 ? pinned.map(p => postHTML(p, T, { pin: true })).join('') : '')
      + groupByDay(rest.slice((page - 1) * PAGE, page * PAGE), T) + pagerHTML(page, pages);
    side = sideHome(T);
  }
  if (skin) { document.body.className = 'b7 x-' + xid; applySkin(skin); }
  else { document.body.className = ''; clearSkin(); applyDesign(null); }
  $('#band').innerHTML = X(band);
  $('#main').innerHTML = X(main);
  $('#side').innerHTML = X(side);
  firstPaint = false;
  syncPlayers();
  window.scrollTo(0, y);
}
const PAGE = 20;
let homeCut = null; /* до какого момента лента "загружена" */
function pagerHTML(page, pages) {
  if (pages < 2) return '';
  const a = n => n === page ? `<b>${n}</b>` : `<a href="#/?page=${n}">${n}</a>`;
  const nums = [];
  for (let n = 1; n <= pages; n++) {
    if (n === 1 || n === pages || Math.abs(n - page) <= 2) nums.push(a(n));
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  return `<div class="pager">${page > 1 ? `<a href="#/?page=${page - 1}">« новее</a>` : ''} ${nums.join(' ')} ${page < pages ? `<a href="#/?page=${page + 1}">старее »</a>` : ''}</div>`;
}
function groupByDay(posts, T) {
  let out = '', last = '';
  for (const p of posts) { const d = dayLabel(postT(p)); if (d !== last) { out += `<div class="day">${d}</div>`; last = d; } out += postHTML(p, T); }
  return out;
}

/* перерисовываем только когда что-то поменялось */
function signature(T) {
  const vis = visiblePosts(T);
  let s = vis.length + ':' + Math.floor(T / SLOT) + ':' + releaseT() + ':' + Math.floor(T / MIN);
  for (const p of vis) s += '|' + visibleComments(p, T).length + (isDeleted(p, T) ? 'd' : '');
  return s;
}
let lastSig = '';
function tick(force) {
  const sig = (route().name === 't' ? 't' : signature(now())) + location.hash;
  if (force || sig !== lastSig) { lastSig = sig; render(); }
  if (DEBUG) paintDbg();
}

/* ---------- клики ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('a, button');
  if (!a) return;
  if (a.classList.contains('nyi')) { e.preventDefault(); const m = $('#nyi'); m.hidden = false; clearTimeout(m._t); m._t = setTimeout(() => m.hidden = true, 2500); return; }
  if (a.hasAttribute('data-addc')) {
    e.preventDefault();
    if (!a.nextElementSibling || !a.nextElementSibling.classList.contains('inline-msg')) a.insertAdjacentHTML('afterend', X('<div class="inline-msg">Комментировать могут: только зарегистрированные пользователи. <a href="#" class="nyi">Регистрация</a></div>'));
    return;
  }
  if (a.hasAttribute('data-search')) { e.preventDefault(); inlineMsg(a.parentElement, 'Поиск доступен только зарегистрированным пользователям.'); return; }
  if (a.hasAttribute('data-new')) { homeCut = now(); if (route().name === 'home' && !route().q.get('page')) { tick(true); window.scrollTo(0, 0); } else location.hash = '#/'; return; }
  if (a.hasAttribute('data-random')) {
    e.preventDefault();
    const ids = Object.keys(P).filter(id => id !== 'author');
    location.hash = '#/u/' + ids[Math.floor(Math.random() * ids.length)];
  }
});
function inlineMsg(el, text) {
  if (el.nextElementSibling && el.nextElementSibling.classList.contains('inline-msg')) return;
  el.insertAdjacentHTML('afterend', X(`<div class="inline-msg">${text} <a href="#" class="nyi">Регистрация</a></div>`));
}
document.addEventListener('change', e => { if (e.target.matches('[data-arch]')) { inlineMsg(e.target, 'Архив записей доступен только зарегистрированным пользователям.'); e.target.selectedIndex = 0; } });
/* переход в ленту с другой страницы = как свежая загрузка; листание страниц ленту не обновляет */
let lastRoute = route().name;
window.addEventListener('hashchange', () => { const n = route().name; if (n === 'home' && lastRoute !== 'home') homeCut = null; lastRoute = n; tick(true); window.scrollTo(0, 0); });

/* ---------- отладка времени ---------- */
function paintDbg() {
  const el = $('#dbg'); el.hidden = false;
  const T = now(), rt = releaseT();
  const fromStart = Math.round((T - START) / MIN);
  const sign = fromStart < 0 ? '−' : '+';
  const a = Math.abs(fromStart);
  const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], dd = new Date(T + MSK);
  const line = `<b>СЕЙЧАС</b> ${WD[dd.getUTCDay()]} ${p2(dd.getUTCDate())}.${p2(dd.getUTCMonth() + 1)} ${p2(dd.getUTCHours())}:${p2(dd.getUTCMinutes())} МСК · от старта ${sign}${Math.floor(a / 60)}:${p2(a % 60)} · ${dayLabel(T)} · игра: ${rt == null ? 'не задана' : (rt <= T ? 'вышла' : 'ждёт')}`;
  if (el._line !== line) { const l = el.querySelector('.line'); if (l) l.innerHTML = line; el._line = line; }
}
/* только в отладке: конец суток, интро вышло в 08:00, видно всё, что написано */
function showAll(setT) {
  dbgRelease = C.releaseAt ? Date.parse(C.releaseAt) : START + 20 * 3600000;
  dbg = { base: START + 27 * 3600000, set: Date.now(), rate: 0 };
  homeCut = null;
  setT(dbg.base);
}
function buildDbg() {
  const el = $('#dbg');
  const min = START - 12 * 3600000, max = START + (C.hours + 1) * 3600000;
  const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const lab = T => { const d = new Date(T + MSK); return `${WD[d.getUTCDay()]} ${p2(d.getUTCDate())}.${p2(d.getUTCMonth() + 1)} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; };
  const rel = C.releaseAt ? Date.parse(C.releaseAt) : null;
  const marks = [
    [START - 12 * 3600000, 'выкладка сайта', 'k1'],
    [START, 'старт живой ленты', 'k2'],
    ...(rel ? [[rel, 'выходит игра (кассета)', 'k3']] : []),
    [START + 13 * 3600000, 'передача по ТВ', 'k4'],
    [START + C.hours * 3600000, 'конец ленты', 'k5'],
  ];
  const pct = T => ((T - min) / (max - min) * 100).toFixed(2);
  let ticks = '';
  for (let T = min; T <= max; T += 3600000) {
    const h = new Date(T + MSK).getUTCHours();
    ticks += `<i class="tk${h % 6 ? '' : ' big'}" style="left:${pct(T)}%">${h % 6 ? '' : `<span>${p2(h)}:00</span>`}</i>`;
  }
  const markHtml = marks.map(([T, t, k], i) => `<button class="mk ${k}" data-go="${T}" style="left:${pct(T)}%;--row:${i % 2}"><b>${lab(T)}</b><br>${t}</button>`).join('');
  el.innerHTML = `<div class="line"></div>
    <div class="row">
      <button data-j="-60">−1ч</button><button data-j="-10">−10м</button><button data-j="10">+10м</button><button data-j="60">+1ч</button>
      <button data-s="start">старт</button><button data-s="real">реальное время</button>
      <button data-rate="1" class="on">×1</button><button data-rate="60">×60</button><button data-rate="600">×600</button>
      <button data-rel>игра: выпустить сейчас</button>
      <button data-all>всё сразу</button>
    </div>
    <div class="tl"><input type="range" min="${min}" max="${max}" step="60000" value="${now()}">
      <div class="ticks">${ticks}${marks.map(([T, , k]) => `<i class="ln ${k}" style="left:${pct(T)}%"></i>`).join('')}</div>
      <div class="marks">${markHtml}</div></div>`;
  const setT = T => { dbg = { base: T, set: Date.now(), rate: dbg ? dbg.rate : 1 }; tick(true); el.querySelector('input').value = T; };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.j) setT(now() + Number(b.dataset.j) * MIN);
    if (b.dataset.s === 'start') setT(START);
    if (b.dataset.s === 'real') { dbg = null; tick(true); }
    if (b.dataset.rate) { const T = now(); dbg = { base: T, set: Date.now(), rate: Number(b.dataset.rate) }; el.querySelectorAll('[data-rate]').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.hasAttribute('data-rel')) { dbgRelease = now(); tick(true); }
    if (b.hasAttribute('data-all')) showAll(setT);
    if (b.dataset.go) setT(Number(b.dataset.go));
  });
  if (/[?&]all\b/.test(location.search)) showAll(setT);
  el.querySelector('input').addEventListener('input', e => setT(Number(e.target.value)));
}

/* ---------- старт ---------- */
(async () => {
  /* ссылка с основного сайта: /ru/beon/?u=wyatt открывает сразу дневник этого человека */
  const qu = new URLSearchParams(location.search).get('u');
  if (qu && P[qu] && (!location.hash || location.hash === '#' || location.hash === '#/')) history.replaceState(null, '', location.pathname + location.search + '#/u/' + qu);
  if (EN) {
    document.title = 'BeOn – diaries';
    for (const sel of ['#menu', '#nav', '#nyi']) { const el = $(sel); if (el) el.innerHTML = X(el.innerHTML); }
  }
  const sw = $('#langsw');
  const ts = $('#tosite'), tb = window.BEON_BASE || '';
  if (ts && /beon\/$/.test(tb)) { ts.href = tb.slice(0, -5) + LANG + '/'; ts.title = EN ? 'back to the Sacrament site' : 'обратно на сайт Sacrament'; ts.hidden = false; }
  if (sw) { sw.textContent = EN ? 'RU' : 'EN'; sw.title = EN ? 'по-русски' : 'in English'; sw.addEventListener('click', e => { e.preventDefault(); switchLang(); }); }
  await Promise.all([syncClock(), syncRelease()]);
  if (DEBUG) buildDbg();
  tick(true);
  setInterval(tick, 5000);
  setInterval(syncRelease, 60000);
  setInterval(syncClock, 10 * 60000);
})();
})();
