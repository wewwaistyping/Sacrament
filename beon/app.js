(() => {
'use strict';
const C = window.BEON_CONFIG;
const ASSET = v => (window.BEON_BASE || '') + v;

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
  'последняя запись': 'latest entry', 'объявление администрации': 'administration notice', 'закреплённая запись': 'pinned entry', 'картинка:': 'picture:',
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
  'Тест:': 'Quiz:', 'Результат:': 'Result:', '▼ скачать film_2007_CAMRip_cd1.avi': '▼ download film_2007_CAMRip_cd1.avi',
};
const PL_EN = { 'час': ['hour', 'hours'], 'день': ['day', 'days'], 'минуту': ['minute', 'minutes'], 'комментарий': ['comment', 'comments'],
  'пользователь': ['user', 'users'], 'новую запись': ['new entry', 'new entries'] };
const TR_RE = (() => {
  const keys = Object.keys(TR).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp('(^|[^А-Яа-яЁё])(' + keys.join('|') + ')(?![А-Яа-яЁё])', 'g');
})();
const X = html => EN ? String(html).replace(TR_RE, (m, pre, k) => pre + TR[k]) : html;
function switchLang() {
  const other = EN ? 'ru' : 'en';
  try { localStorage.setItem('beon-lang', other); } catch (e) {   }
  const m = location.pathname.match(/^(.*\/)(ru|en)(\/beon\/.*)$/);
  if (m) { location.href = m[1] + other + m[3] + location.search + location.hash; return; }
  const q = new URLSearchParams(location.search); q.set('lang', other);
  location.href = location.pathname + '?' + q.toString() + location.hash;
}
const HORO_SIGNS_EN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const HORO_KINDS_EN = { emo: 'Emo horoscope', glam: 'Glam', rock: 'For alt kids', rap: 'Rap' };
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
}, null, {
  glam: ["Monday. Start the week with a manicure, everything else can wait till Wednesday.",
    "The stars see a new bag in your hands. The stars do not see what money paid for it.",
    "Sit by the window in class: the light is working for you today, and the lecturer is staring at the register anyway.",
    "You will be invited to Rublyovka. Check whether that means a dacha or a minibus stop.",
    "Today you are the main character. Make sure the next lecture hall knows it too.",
    "Your pink flip phone will fall in a puddle. You will buy a new pink flip phone. Case closed.",
    "Your birthday is in a week. Start dropping hints today: presents do not choose themselves.",
    "A friend will ask if you are a natural blonde. Smile: the question is indecent, and so is the answer.",
    "Your lip gloss will run out on the metro. The stars advise carrying two and never lending them to friends.",
    "A day for serious decisions: false lashes or your own. Your own will not cope today.",
    "Do not go clubbing today. It is Monday, the place is empty, only the barman will see you.",
    "An unknown number will message you. Do not answer straight away: let it wait, the way you waited."]},
{
  rap: ["Yo, Tuesday is yours: the beat bangs, the lecturer does not. Keep the flow going till the long break.",
    "Your trousers will sag lower than usual today. That is not a problem, bro, that is a level.",
    "Someone will call you out to a battle. The rhyme \"Tuesday – news day\" is taken, come up with your own.",
    "Mum will call your flat-peak cap \"that thing of yours\". Respect to mum, she is trying.",
    "Say \"yo\" as you walk into the lecture hall and see who answers. Those are your people.",
    "Your headphones will tangle in your pocket. Untangle them to the beat, it goes quicker.",
    "Someone will say Detsl is not what he used to be. Do not argue, just remember where you were in 2000.",
    "You will find your tag on the garages. You did not paint it. Respect to the unknown.",
    "The stars advise recording a freestyle on your dictaphone. They do not advise listening to it tomorrow.",
    "Your white sneakers will meet the first September puddle. Carry them if you must, but carry them with dignity.",
    "Your neighbour will ask you to dub 50 Cent onto a tape. Do it, but put something of yours at the start.",
    "A day for a wide T-shirt. Wider, bro. Wider still. There, now you look grown up."]},
  null, null, null, null, null, null,
{
  emo: ["Tuesday. No tragedy happened, which is a tragedy in its own way.",
    "Your eyeliner will run in PE. Say it was meant to look like that, and they will almost believe you.",
    "Your player batteries will die right on the chorus. Finish it in your head, a whisper hurts more anyway.",
    "Someone on the minibus will ask if you are a boy or a girl. The stars advise a mysterious silence.",
    "Your black nail polish will chip on three fingers. Leave it: it shows you have been through a lot.",
    "A day for a sad status. Everyone has \"emptiness\" today, take \"draught\" instead.",
    "Someone will write \"why so sad\". Save the answer \"I am not sad, this is my face\" to drafts, you will need it again.",
    "Your fringe has grown over both eyes. Walking is harder, but the world finally looks right.",
    "You will find an old notebook of poems. Too scary to reread, too precious to bin. Put it back.",
    "You will put on two different leg warmers by accident. Everyone will think it is fashion and copy you tomorrow.",
    "Today you will be misunderstood three times: at home, at uni and in the comments. The comments hurt most.",
    "Tonight you will want to write a post three screens long. Write it. In the morning you will lock it, as usual."],
  rock: ["Tuesday. Friday is as far away as Vladivostok, but your player is charged, and that is half the battle.",
    "Your band hoodie shrank in the wash. Now it looks like you have been a fan since childhood.",
    "You will buy a patch in the underpass. You will sew it on yourself, crooked and proud.",
    "A lecturer will ask what it says on your backpack. Translate politely and not all of it.",
    "Your roommate will ask for \"something heavier\". Test him on three songs before you trust him with a CD.",
    "The chain on your jeans will catch on the turnstile. The metro reminds you: there are different kinds of metal.",
    "A button on your player will jam and one song will play nine times. By the ninth you will finally get it.",
    "Someone will call your music noise. Nod: it is noise, just the good kind.",
    "You will see a \"drummer wanted\" notice at the bus stop. You have no drums, but sticks are cheap.",
    "Your army boots will rub by the second kilometre. Bear it: beauty takes sacrifice, so does looking tough.",
    "A day for CD shopping. You have money for one and eyes for six.",
    "Tonight someone in the yard will pull out a guitar. If they ask for the song everybody knows, pretend you were just passing."]},
{
  glam: ["Wednesday. Two days till Friday and already nothing to wear. The stars call it a crisis and sympathise.",
    "A nail will break, the one with the design. Declare mourning till lunch and book your nail lady.",
    "Someone will give you their seat on the minibus. Not out of manners: twelve-centimetre heels are visible from afar.",
    "Everyone will love your new perfume except the one at the next desk. Her opinion is out of fashion today.",
    "Someone will give you a soft toy. Clip it to your bag: a bag without a charm is a cake without a cherry.",
    "The stars see you on a cover. For now it is an economics notebook, but it is a start.",
    "Your birthday is near. Write a wish list and accidentally leave it somewhere visible.",
    "Your phone credit will run out mid-conversation. Let him call back, if it really is that important.",
    "The club cloakroom will mix up the tags. The other jacket will be nicer than yours, but you are above that. Almost.",
    "Your friend's chihuahua will nip your finger. Smile: a scene with a small dog suits nobody right now.",
    "Your fake tan will come out in stripes. Say that is how they wear it in Milan, nobody will check.",
    "Today you will buy nothing. The stars do not believe it either, but that is what it says."],
  rap: ["Yo, Wednesday, middle of the week, middle of the verse. Do not slow down, the hook is close.",
    "Your bro will ask you to hear his new track. The track is eleven minutes long. Hang in there, you are his friend.",
    "The chain on your neck will turn green after the rain. That is gold for you, especially gold from the underpass.",
    "In class you will write four lines in the margin. By evening they will seem genius, by morning it will pass.",
    "Grandma will call your hoodie a sack. Grandma knows her stuff: it is a sack, but what a sack.",
    "Someone will take your bench in the yard. Stay cool, spit them a verse, and the bench will free itself.",
    "Someone will send you an instrumental over Bluetooth. Your phone will think for twenty minutes and say \"transfer failed\".",
    "Today you rhyme everything, even the timetable. Your classmates put up with it, respect them for that.",
    "Someone will ask why the cap stays on indoors. Because under it there is a haircut that does not exist.",
    "You can record a demo on a karaoke mic too. All the greats started with bad sound.",
    "Mum will find your lyrics notebook and read it aloud to Dad. That is your first show, keep a straight face.",
    "Do not tie your laces today, tuck them in. You will fall once, but in style."]},
{
  emo: ["Thursday. The week is nearly over and you still have not opened up to anyone. Keep it up.",
    "There is a stranger in the mirror today. Look closer: it is you, you just combed your fringe to the wrong side.",
    "Someone will call you a goth. Explain the difference calmly, with examples, for about forty minutes.",
    "A badge will come off and get lost. The favourite one. The other thirty-nine will not make up for it.",
    "Someone on ICQ will send you a rose smiley. Do not look for meaning in it. The stars know you will.",
    "It will start raining the moment you leave without an umbrella. Walk slowly, this is your weather.",
    "Your skinny jeans got even skinnier in the wash. Hard to breathe, but at least the suffering shows.",
    "Forty people with identical avatars will add you as a friend. Lonely in a crowd, just as you wanted.",
    "You will want a lip piercing. The stars advise surviving the talk with your mum first, that hurts more.",
    "Your favourite band will put out a new video. You will not like it, and you will watch it twelve times.",
    "Today you will smile in public. Nobody will notice, but the aftertaste will stay.",
    "Tonight, in the \"mood\" field, write \"none\". It has never let you down."],
  glam: ["Thursday is a little Friday. The shoes can go out tonight, let them get used to it.",
    "Your nail lady is off sick. The stars are as horrified as you are and advise you not to touch the file yourself.",
    "Someone will take your photo on a point-and-shoot with flash. Pass the red eyes off as new lenses.",
    "Your new rhinestone jeans will not let you sit down. Stand beautifully, today that is your job.",
    "A stranger with a nickname made of hearts will message you on ICQ. Check the profile, then the age, then delete.",
    "A friend will say blonde suited you better. You are still blonde. Change the friend.",
    "Libra, today you can do anything. Tomorrow too. In fact do not hold back until the twenty-third.",
    "A magazine will advise the natural look. Spend no more than two hours on it.",
    "The umbrella will not fit in your handbag. Umbrella or make-up bag: the stars will not even discuss it.",
    "Someone will step on your white boots. Remember the face, the shoes and the minibus number.",
    "A false eyelash will fall off in class. Take off the other one and say you are into minimalism today.",
    "Someone will invite you to the back row of the cinema. Ask which film first: you might have to watch it."]},
{
  rock: ["Friday. A gig in a basement, a hundred roubles at the door, sound like it is coming out of a bucket. Best night of the week.",
    "You will lose a sneaker in the mosh. You will find someone else's, a left one, a size too big. Fair trade.",
    "The bassist will be an hour late. The stars remind you: bassists are always late, that is what holds the rhythm.",
    "At the door they will ask you to take off the spiked bracelet. Take it off: the music is the same without spikes, and the bouncer feels better.",
    "You will buy a T-shirt at the gig. Only XXL is left. You will sleep in it until graduation.",
    "Someone in the crowd will spill beer on you. Consider yourself initiated.",
    "The singer will jump into the crowd. Catch him even if the band is so-so: the man was counting on you.",
    "Your ears will ring until Sunday. It is not an illness, it is an aftertaste.",
    "You will beg a drumstick off the drummer. It is broken, but on your shelf it will look whole.",
    "The metro will close before the encore ends. Choose with your heart, you can walk home.",
    "Today someone will say \"you seem normal, why do you need all this\". You will think of a brilliant answer on Saturday.",
    "The guitarist will snap a string and finish on five. Remember this night: that is what character looks like."],
  rap: ["Yo, Friday. The block is waiting, the speakers are wheezing, the upstairs neighbour is already banging. All on schedule.",
    "At the party they will ask you to spit something. Start confident, the words will come. If they do not, nod your head.",
    "Wear the new sneakers right away, do not save them. Nobody respects sneakers in a box.",
    "The DJ will play your favourite track and cut it off in the second verse. Forgive him, he is learning.",
    "Someone will turn up in the same hoodie. Shake his hand: the man has taste.",
    "The spray can will run out on the last letter. Say an unfinished tag is your signature style.",
    "The breakdancers will take the whole floor. Stand by the wall looking serious, that is part of the culture too.",
    "Someone will let you hold the mic. Do not give it back until you have said \"one-two\". That is sacred.",
    "Someone will ask what your rap is about. \"About life\" will do, if you say it gazing into the distance.",
    "Today the beat will find you by itself: on a minibus, out of a stranger's phone, with no bass. Nod to that one too.",
    "Your older brother will say real rap ended in ninety-eight. Nod, you respect your elders.",
    "You will get home near dawn. Take the cap off in the stairwell: Mum tells the time by the visor."]},
{
  emo: ["Saturday. Everyone went out without you. You said no yourself, but that does not stop the suffering.",
    "At the meetup by the monument there will be someone with the same fringe. You will look at each other and say nothing. That is friendship.",
    "Mum will start cleaning and find your diary. The paper one. She does not know about the online one yet, hold on.",
    "A good day to dye a streak. A bad day to dye it over your mum's towel.",
    "Your checkered sneakers will tear at the crease. Tape them with a plaster cross, it looks even better.",
    "Someone will take your photo from above, at arm's length. It will come out well on the twenty-third try.",
    "Someone will give you a friendship bracelet. Black and pink, crooked. Wear it: only strangers give you straight ones.",
    "In the park a fallen leaf will get to you. It is yellow, beautiful and owes nobody anything any more. Envy it in silence.",
    "A day for a photo shoot by the garages. Rust suits everyone, especially in black and white.",
    "A friend will drag you to a comedy at the cinema. Go. You do not have to laugh, you can just sit in the dark.",
    "Today you will reread your old posts. That person did not understand you, but wrote quite well.",
    "You cannot sleep tonight. It is not insomnia, it is Saturday: on Saturday night nobody on beon sleeps."],
  glam: ["Saturday. Club, taxi, glitter on your collarbones. The stars leave the order up to you.",
    "The bouncer will look at your shoes, then at you. The shoes get in first.",
    "A cocktail will spill on white. Say it is a designer print and go dance.",
    "Someone will buy you a drink. Smile, say thanks and go back to your friends: one cocktail is not an introduction.",
    "The DJ will play that song. You may squeal, the stars are squealing tonight too.",
    "The queue for the club mirror is longer than the one for the dance floor. Get in early and hold a spot for your friend.",
    "Libra, tonight you will be carried in someone's arms. If nobody volunteers, hint again.",
    "Your ex will show up at the same club with a new one. She is wearing last season. You are avenged.",
    "Your phone will die at midnight. Write the new guy's number on your hand in lipstick, like in the movies.",
    "Your heel will get stuck in the grate by the entrance. Pull with dignity, the queue is watching.",
    "Home at six in the morning, barefoot, shoes in hand. The street sweeper will say hello. You two go way back.",
    "In the morning you will find someone else's lighter, three business cards and none of your own lipsticks in your bag. The night was a success."]},
{
  rock: ["Sunday. Yesterday's gig in your head, dumplings in the fridge. Life is looking up.",
    "Dad will ask you to turn it down. Do it. Then he will leave and you will put it back.",
    "A day to change strings. One will prick your finger, another will whip your hand. The guitar hates Sundays too.",
    "You will find an unlabelled cassette under the bed. It is either the best album in the world or your mum's aerobics.",
    "Time to air the leather jacket. Hang it on the balcony: let the neighbours know who lives here.",
    "Grandma will call and ask what those skulls on your T-shirt are. Tell her you are eating well, and she will calm down.",
    "You will sit down to learn a solo. By evening you will know the first four notes, but oh, how you will know them.",
    "The CD stall in the underpass is closed. Even pirates get a Sunday.",
    "A friend will lend you a CD \"just for the evening\". You will return it in a year, scratched. That is how friendship works.",
    "Time to wash the hair. The stars understand it takes half a day and plan nothing else for you.",
    "Tomorrow is Monday. Thinking about that today is forbidden, turn it up.",
    "Tonight you will write song lyrics. About the road, the wind and freedom. Your third this month, and all three are good."],
  emo: ["Sunday. The saddest day of the week, and you waited six days for it.",
    "Rain outside, rain in your headphones, rain in your status. At last everything lines up.",
    "Your parents will call the whole family to lunch. You do not have to smile, but finish your soup.",
    "Today you will delete your profile. An hour later you will restore it. Nobody will notice, and that hurts most.",
    "You have not done the homework for tomorrow. Add it to the list of reasons the world is unfair.",
    "You will find a dried-up fly on the windowsill. Do not write a poem about it. Fine, four lines.",
    "Your black eyeliner will run out. Mum's pencil is brown. The stars share your pain.",
    "One of your friends will cheer up and take off the wristbands. Do not judge: everyone has weak moments.",
    "Your tea will go cold while you stare out of the window. Drink it cold, it is more honest.",
    "You will repaint your nails from black to black. Nobody else can tell, but you know.",
    "Tonight the one you were waiting for will write. One word: \"hi\". Think about your reply till Monday.",
    "Falling asleep, you will decide to start a new life tomorrow. The stars advise starting with the alarm clock."]},
{
  glam: ["Monday, the first of October. New month, new lipstick. Keep the old one, let it be jealous.",
    "The autumn collection is already in the shops. Your grant is not. The stars smell a conspiracy.",
    "You will wear dark glasses to the first class. Nobody will ask why: everyone saw the weekend.",
    "Your stiletto boots will meet the first slush. Walk along the kerb, that is a catwalk too.",
    "Someone will pay you a compliment in the lift. The lift will get stuck. He has compliments for forty minutes.",
    "Go on a diet today. Come off it by lunch: Monday is hard enough.",
    "Libra, gifts are still being accepted. Whoever was late with the wishes can make up for it in size.",
    "Your pink top turned peach in the wash. Say peach is the colour of the season. As of today it is.",
    "A lecturer will ask you to put your phone away. Put it in your bag, take out a mirror. Technically you obeyed.",
    "A friend will come back from Turkey with a tan. Yours from the tanning salon is more even. Tell her so, gently.",
    "The minibus will pull away right in front of you. Do not run: people only run in heels in the movies.",
    "Tonight you will stay in with a face mask on. The stars will not tell anyone what you look like."],
  rap: ["Yo, Monday, the first. A new month is like a new album: the first track is always heavy.",
    "Your alarm will rap at you at six a.m. Its flow is so-so, but the delivery hits.",
    "A lecturer will call you to the board. Walk up slow and loose: you will remember the answer on the way.",
    "Your baggy jeans will be soaked to the knee. The puddle is not to blame, it is your wingspan.",
    "A friend will say he quit rap and listens to rock now. Let him go, bro. He will be back by Friday.",
    "You will find a hundred roubles in your jacket from last spring. That is not luck, that is a royalty from the universe.",
    "Your player will run out of memory. Nothing to delete, it is all essential. Live with what is on there, that is called a discography.",
    "Someone on the minibus will play your favourite track off their phone. Nod at him. He will nod back. No more words needed.",
    "You will write a verse about Monday. The stars give you the rhyme \"Monday – one day\" for free.",
    "The wind will take your cap and it will leave on a minibus without you. Go after it, but do not rush.",
    "A classmate will ask you to burn her a CD of \"something normal\". Burn your own. Nothing is more normal.",
    "Tonight you will sit down to make a beat on the old PC. The PC will freeze while saving. Rap was always about struggle."]}];
const MIN = 60000, DAY = 86400000, MSK = 3 * 3600000;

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

let offset = 0;
let dbg = null;
let dbgRelease = null;
let releaseFlag = null;
const now = () => dbg ? dbg.base + (Date.now() - dbg.set) * dbg.rate : Date.now() + offset;

async function syncClock() {
  try {
    const t0 = Date.now();
    const r = await fetch(location.pathname + '?t=' + t0, { method: 'HEAD', cache: 'no-store' });
    const d = Date.parse(r.headers.get('date'));
    if (d) offset = d + (Date.now() - t0) / 2 - Date.now();
  } catch (e) {   }
}
async function syncRelease() {
  try {
    const r = await fetch(ASSET('release.json') + '?t=' + Date.now(), { cache: 'no-store' });
    releaseFlag = await r.json();
  } catch (e) {   }
}
function releaseT() {
  if (dbgRelease) return dbgRelease;
  if (C.releaseAt) return Date.parse(C.releaseAt);
  if (releaseFlag && releaseFlag.on && releaseFlag.at) return Date.parse(releaseFlag.at);
  return null;
}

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

const WD = EN ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
const MON = EN ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  : ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const YR = EN ? '' : ' г.';
function ficDate(T) { return new Date(FIC0 + Math.floor((T - startMid) / DAY) * DAY); }
const p2 = n => String(n).padStart(2, '0');
function dayLabel(T) { const d = ficDate(T); return `${WD[d.getUTCDay()]}, ${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}${YR}`; }
function shortDate(T) { const d = ficDate(T); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}${YR}`; }
function clock(T, salt) { const m = new Date(T + MSK); const s = salt ? hash(salt) % 60 : m.getUTCSeconds(); return `${p2(m.getUTCHours())}:${p2(m.getUTCMinutes())}:${p2(s)}`; }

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
const editLead = p => lead('e' + p.id, 2, 6);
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

const SLOT = 80 * 1000;
function whoFeed(T, n) {
  const out = [];
  const alive = Object.keys(P).filter(id => P[id].active && P[id].active.length && id !== 'author');
  const vis = visiblePosts(T).filter(p => !isDeleted(p, T) && !p.access);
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

function ttl(p) {
  if (p.access) return '...';
  if (p.title) return p.title;
  const first = (p.x || '').split('\n').map(l => l.trim()).find(l => l && !l.startsWith('[')) || '';
  return first.length > 45 ? first.slice(0, 45).replace(/\s+\S*$/, '') + '...' : first;
}
const CAST_FLOWER = { wyatt: 'brugmansia', nikita: 'hyacinth', lev: 'chrysanthemum', seryoga: 'unbloomed', igor: 'aconite', ilya: 'lily',
  oleg: 'sweetpea', lenya: 'sunflower', tasya: 'thistle', dina: 'snapdragon', kara: 'crocus', bea: 'hellebore', slava: 'cosmos', yasen: 'lilac' };
const flower = id => CAST_FLOWER[id] ? `<img class="fl" src="${ASSET('img/flowers/' + CAST_FLOWER[id] + '.svg')}" alt="">` : '';
const nickFl = id => { const f = flower(id), n = P[id].nick || ''; if (!f) return esc(n); const ch = Array.from(n), last = ch.pop() || ''; return `${esc(ch.join(''))}<span class="nb">${esc(last)}${f}</span>`; };
const nick = id => id === 'anon' ? '<span class="anon">Аноним</span>' : `<a href="#/u/${id}">${nickFl(id)}</a>`;
const plink = p => `<a href="#/p/${p.id}">"${esc(ttl(p))}"</a>`;
const abcKey = id => (P[id].nick || '').replace(/[^0-9a-zа-яё]+/gi, '').toLowerCase() || (P[id].nick || '');
const dlink = id => `<a href="#/u/${id}">${esc(P[id].diary || P[id].nick)}</a>`;
const dlinkFl = id => { const f = flower(id); if (!f) return dlink(id); const ch = Array.from(P[id].diary || P[id].nick || ''), last = ch.pop() || ''; return `<a href="#/u/${id}">${esc(ch.join(''))}<span class="nb">${esc(last)}${f}</span></a>`; };
const clink = id => `<a href="#/c/${id}">${esc(COMMS[id].name)}</a>`;
const ACCESS = { friends: 'запись для друзей', users: 'запись для пользователей' };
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
  return '';
}
function avaCol(id, small, T, pick) {
  const st = id === 'anon' ? '' : userStatus(id, now());
  const a = ava(id, small, T, pick);
  if (!a && !st) return '';
  return `<div class="avacol${small ? ' s' : ''}">${a}${st ? `<div class="ustat">${esc(st)}</div>` : ''}</div>`;
}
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
const SMILES = ['angel', 'angry', 'grin', 'confused', 'crazy', 'cry', 'cunning', 'devil', 'kiss', 'sad', 'shhh', 'shocked', 'smile', 'cool', 'surprised', 'thinking', 'down', 'up', 'tired', 'tongue', 'blush', 'undecided', 'upset', 'wink'];
const smi = h => h.replace(/:([a-z]+):/g, (m, k) => SMILES.includes(k) ? `<img class="smi" src="${ASSET('img/smiles/' + k + '.png')}" alt=":${k}:">` : m);
function bodyHTML(t) {
  return smi(esc(t)).replace(/\[kasseta\]/g, `</span><a class="kbtn" href="${esc(C.kassetaUrl)}" target="_blank" rel="noopener">▼ скачать film_2007_CAMRip_cd1.avi</a><span>`);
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
  return `<article class="post${fresh}${del ? ' deleted' : ''}${opts.pin ? ' pin' : ''}${p.notice ? ' notice' : ''}">
    ${opts.pin ? '<div class="pinlbl">последняя запись</div>' : ''}${p.notice ? '<div class="ntclbl">! объявление администрации</div>' : ''}
    ${head}
    ${del ? '' : `<div class="body">${bodyWithPlayer(p, cx, opts.full)}${cx.more ? `<a class="cut" href="#/p/${p.id}">читать дальше »</a>` : ''}${imgsHTML(p)}</div>${meta ? `<div class="meta">${meta}</div>` : ''}`}
    ${del ? '' : `<div class="foot2"><a href="#" class="nyi">Опции</a> | <a href="#/p/${p.id}">${cms.length} ${plural(cms.length, 'комментарий', 'комментария', 'комментариев')}</a> | <a href="#/p/${p.id}" data-addc>Дoбавить кoммeнтарий</a></div>`}
  </article>`;
}
function commentHTML(p, c, T, n) {
  const ct = cmtT(p, c), key = p.id + '|' + p.cm.indexOf(c);
  const fresh = !firstPaint && !seen.has(key) ? ' fresh' : ''; seen.add(key);
  const sign = '';
  return `<div class="cmt${fresh}">${avaCol(c.a, true, ct)}<div class="c"><div class="re">RE: ${esc(ttl(p))}</div>
    <div>${nick(c.a)} <span class="tm" style="color:var(--mute);font-size:11px">${shortDate(ct)} ${clock(ct, key)}</span> <span class="num">{ ${n} }</span>${T - ct < 3 * MIN ? '<span class="new">только что</span>' : ''}</div>
    ${sign}<div class="x">${smi(esc(c.x))}</div></div></div>`;
}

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

const AUD = new Audio(); AUD.preload = 'none';
let audCur = null;
const mmss = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function playerHTML(v) {
  if (!v) return '';
  const [src, name, dur] = v.split('|').map(x => x.trim());
  return `<div class="mp3" data-src="${esc(src)}" data-dur="${esc(dur || '0:00')}"><button type="button" class="mp3-b" data-mp3 aria-label="play"></button>`
    + `<div class="mp3-m"><div class="mp3-n">${esc(name || src.split('/').pop())}</div><div class="mp3-bar" data-seek><s></s></div></div><span class="mp3-tm">${esc(dur || '0:00')}</span></div>`;
}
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

function imgsHTML(p) {
  if (!p.img) return '';
  const list = p.img.split('\n');
  const html = list.map(v => /^TODO/i.test(v) ? (EN ? '<div class="imgtodo">picture coming soon</div>' : `<div class="imgtodo">картинка: ${esc(v.replace(/^TODO:?\s*/i, ''))}</div>`) : `<img src="${esc(ASSET(v))}" alt="" loading="lazy" decoding="async">`).join(' ');
  return list.length > 1 ? `<div class="pics">${html}</div>` : html;
}

document.addEventListener('click', e => {
  const im = e.target.closest('.b7-x img, .x img, .pics img');
  if (!im || im.classList.contains('smi') || im.closest('.b7-ava, .b7-pic, .ava')) return;
  e.preventDefault(); im.classList.toggle('zoom');
});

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
  try { localStorage.setItem(T_KEY, JSON.stringify(tStore)); } catch (err) {   }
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
const HORO_KINDS = [['emo', 'Эмо-гороскоп'], ['glam', 'Гламурный'], ['rock', 'Для неформалов'], ['rap', 'Рэперский']];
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
}, null, {
  glam: ["Понедельник. Начни неделю с маникюра, остальное подождёт до среды.",
    "Звёзды видят у тебя в руках новую сумку. Звёзды не видят, на какие деньги.",
    "На паре садись у окна: свет сегодня работает на тебя, а препод всё равно смотрит в журнал.",
    "Тебя позовут на Рублёвку. Уточни, это дача или остановка маршрутки.",
    "Сегодня ты главная героиня. Сделай так, чтобы об этом знали и в соседней аудитории.",
    "Розовая раскладушка упадёт в лужу. Купишь новую розовую раскладушку. Вопрос закрыт.",
    "Через неделю твой день рождения. Начинай намекать сегодня: подарки сами себя не выберут.",
    "Подруга спросит, натуральная ли ты блондинка. Улыбнись: вопрос неприличный, ответ тоже.",
    "Блеск для губ кончится в метро. Звёзды советуют носить с собой два и не давать подругам.",
    "День серьёзных решений: ресницы накладные или свои. Свои сегодня не справятся.",
    "В клуб сегодня не ходи. Понедельник, там пусто, тебя увидит только бармен.",
    "Тебе напишет незнакомый номер. Не отвечай сразу: пусть подождёт, как ждала ты."]},
{
  rap: ["Йоу, вторник твой: бит качает, препод нет. Держи флоу до большой перемены.",
    "Штаны сегодня сползут ниже обычного. Это не беда, братуха, это уровень.",
    "Тебя вызовут на баттл. Рифма \"вторник – дворник\" уже занята, придумай свою.",
    "Кепку с прямым козырьком мама назовёт \"эта твоя\". Респект маме, она старается.",
    "Скажи \"йоу\" на входе в аудиторию и посмотри, кто ответит. Это твои люди.",
    "Наушники запутаются в кармане. Распутывай под бит, так быстрее.",
    "Кто-то скажет, что Децл уже не тот. Не спорь, просто вспомни, где был ты в двухтысячном.",
    "Найдёшь на гаражах свой тег. Ты его не рисовал. Респект неизвестному.",
    "Звёзды советуют записать фристайл на диктофон. Слушать завтра не советуют.",
    "Белые кроссы встретят первую сентябрьскую лужу. Если надо, неси в руках, но неси с достоинством.",
    "Сосед попросит переписать 50 Cent на кассету. Перепиши, но в начало поставь своё.",
    "День для широкой футболки. Шире, братуха. Ещё шире. Вот, теперь по-взрослому."]},
  null, null, null, null, null, null,
{
  emo: ["Вторник. Трагедии не случилось, и это по-своему трагедия.",
    "Подводка потечёт на физре. Скажешь, что так и было задумано, и тебе почти поверят.",
    "В плеере сядут батарейки ровно на припеве. Допевай про себя, шёпотом даже больнее.",
    "Кто-то в маршрутке спросит, мальчик ты или девочка. Звёзды советуют загадочно промолчать.",
    "Чёрный лак облупится на трёх пальцах. Не подкрашивай: так видно, что ты много пережил.",
    "День для грустного статуса. Слово \"пустота\" сегодня у всех, возьми \"сквозняк\".",
    "Тебе напишут \"ты чего такой грустный\". Ответ \"я не грустный, я такой\" сохрани в черновики, пригодится.",
    "Чёлка отросла и закрыла оба глаза. Ходить труднее, зато мир наконец выглядит как надо.",
    "Найдёшь старую тетрадь со стихами. Перечитывать страшно, выкинуть жалко. Положи обратно.",
    "Гетры наденешь разного цвета случайно. Все решат, что это мода, и завтра придут так же.",
    "Сегодня тебя не поймут трижды: дома, в универе и в комментах. Комменты обиднее всего.",
    "Вечером захочется написать пост на три экрана. Напиши. Утром закроешь под замок, как обычно."],
  rock: ["Вторник. До пятницы как до Владивостока, но плеер заряжен, и это уже полдела.",
    "Балахон с любимой группой сел после стирки. Теперь он выглядит так, будто ты фанат с детства.",
    "В переходе купишь нашивку. Пришивать будешь сам, криво и с гордостью.",
    "Препод спросит, что написано у тебя на рюкзаке. Переведи вежливо и не всё.",
    "Сосед по комнате попросит \"что-нибудь потяжелее\". Проверь его на трёх песнях, прежде чем доверять диск.",
    "Цепь на джинсах зацепится за турникет. Метро напоминает: металл бывает разный.",
    "В плеере заест кнопка, и одна песня проиграет девять раз. К девятому ты поймёшь её до конца.",
    "Кто-то назовёт твою музыку шумом. Кивни: это и есть шум, просто хороший.",
    "Найдёшь на остановке объявление \"ищем барабанщика\". Барабанов у тебя нет, но палочки стоят недорого.",
    "Берцы натрут ногу на втором километре. Терпи: красота требует жертв, суровость тоже.",
    "День для похода за дисками. Денег хватит на один, глаза разбегутся на шесть.",
    "Вечером во дворе кто-то достанет гитару. Если попросят \"Батарейку\", сделай вид, что просто шёл мимо."]},
{
  glam: ["Среда. До пятницы два дня, а надеть уже нечего. Звёзды называют это кризисом и сочувствуют.",
    "Сломается ноготь, тот самый, с рисунком. Объяви траур до обеда и запишись к мастеру.",
    "В маршрутке тебе уступят место. Не из вежливости: каблуки двенадцать сантиметров видно издалека.",
    "Новые духи понравятся всем, кроме соседки по парте. Её мнение сегодня не в моде.",
    "Тебе подарят мягкую игрушку. Прицепи к сумке: сумка без брелока как торт без вишенки.",
    "Звёзды видят тебя на обложке. Пока что это тетрадь по экономике, но начало положено.",
    "День рождения близко. Составь список желаний и случайно забудь его на видном месте.",
    "На телефоне кончатся деньги посреди важного разговора. Пусть перезванивает, если правда важный.",
    "В гардеробе клуба перепутают номерки. Чужая куртка окажется лучше твоей, но ты выше этого. Почти.",
    "Чихуахуа подруги цапнет тебя за палец. Улыбайся: скандал с собачкой сейчас никому не идёт.",
    "Автозагар ляжет полосами. Скажи, что так носят в Милане, никто не проверит.",
    "Сегодня ты ничего не купишь. Звёзды сами не верят, но так написано."],
  rap: ["Йоу, среда, середина недели, середина куплета. Не сбавляй, припев уже близко.",
    "Братуха попросит послушать его новый трек. Трек на одиннадцать минут. Держись, ты ему друг.",
    "Цепь на шее позеленеет после дождя. Золото оно такое, особенно из перехода.",
    "На паре запишешь на полях четыре строчки. К вечеру они покажутся гениальными, к утру пройдёт.",
    "Бабушка назовёт твою толстовку мешком. Бабуля шарит: мешок и есть, зато какой.",
    "Во дворе займут твою лавочку. Не кипятись, зачитай им что-нибудь, и лавочка освободится сама.",
    "Тебе скинут минус по блютузу. Телефон подумает двадцать минут и скажет \"ошибка передачи\".",
    "Сегодня ты рифмуешь всё подряд, даже расписание. Одногруппники терпят, уважай их за это.",
    "Кто-то спросит, почему кепка не снимается в помещении. Потому что под ней причёска, которой нет.",
    "На микрофон от караоке тоже можно записать демо. Все великие начинали с плохого звука.",
    "Мама найдёт тетрадь с текстами и прочитает вслух отцу. Это твой первый концерт, держи лицо.",
    "Шнурки сегодня не завязывай, заправь внутрь. Упадёшь один раз, зато красиво."]},
{
  emo: ["Четверг. Неделя почти кончилась, а ты всё ещё никому не открылся. Так держать.",
    "В зеркале сегодня чужой человек. Присмотрись: это ты, просто чёлку зачесал не на ту сторону.",
    "Кто-то назовёт тебя готом. Объясняй разницу спокойно, с примерами, минут сорок.",
    "Значок отколется и потеряется. Именно тот, любимый. Остальные тридцать девять его не заменят.",
    "В аське тебе пришлют смайлик с розой. Не ищи в нём смысла. Звёзды знают, что будешь.",
    "Дождь пойдёт ровно тогда, когда ты выйдешь без зонта. Иди медленно, это твоя погода.",
    "Узкие джинсы после стирки стали ещё уже. Дышать трудно, зато сразу видно, что ты страдаешь.",
    "Тебя добавят в друзья сорок человек с одинаковыми аватарками. Одиночество в толпе, как ты и хотел.",
    "Захочется проколоть губу. Звёзды советуют сначала пережить разговор с мамой, это больнее.",
    "Любимая группа выпустит новый клип. Он тебе не понравится, и ты пересмотришь его двенадцать раз.",
    "Сегодня ты улыбнёшься на людях. Никто не заметит, но осадок останется.",
    "Вечером в графе \"настроение\" напиши \"никакое\". Оно тебя ещё ни разу не подвело."],
  glam: ["Четверг – маленькая пятница. Туфли можно выгулять уже сегодня, пусть привыкают.",
    "Мастер по ногтям заболела. Звёзды в ужасе вместе с тобой и советуют не трогать пилочку самой.",
    "Тебя сфотографируют на мыльницу со вспышкой. Красные глаза можно выдать за новые линзы.",
    "Новые джинсы со стразами не дадут сесть. Стой красиво, сегодня это твоя работа.",
    "В аську постучится незнакомец с ником из одних сердечек. Проверь анкету, потом возраст, потом удали.",
    "Подруга скажет, что блондинкой тебе было лучше. Ты и сейчас блондинка. Смени подругу.",
    "Весы, сегодня тебе можно всё. Завтра тоже. Вообще до двадцать третьего числа не стесняйся.",
    "Журнал посоветует естественность. Потрать на неё не больше двух часов.",
    "В сумочку не влезет зонт. Выбор между зонтом и косметичкой звёзды даже не обсуждают.",
    "Кто-то наступит на твои белые сапоги. Запомни лицо, обувь и номер маршрутки.",
    "На паре отвалится накладная ресница. Сними вторую и скажи, что сегодня ты за минимализм.",
    "Тебя позовут в кино на последний ряд. Узнай сначала, какой фильм: вдруг придётся смотреть."]},
{
  rock: ["Пятница. Концерт в подвале, вход сто рублей, звук как из ведра. Лучший вечер недели.",
    "В слэме потеряешь кед. Найдёшь чужой, левый, на размер больше. Обмен честный.",
    "Басист опоздает на час. Звёзды напоминают: басисты опаздывают всегда, на этом держится ритм.",
    "На входе попросят снять браслет с шипами. Сними: музыка без шипов та же, а охраннику спокойнее.",
    "Купишь футболку с концерта. Остался только размер XXL. Будешь спать в ней до выпуска.",
    "Кто-то в толпе прольёт на тебя пиво. Считай, посвятили.",
    "Вокалист прыгнет в зал. Лови, даже если группа так себе: человек понадеялся.",
    "После концерта будет звенеть в ушах до воскресенья. Это не болезнь, это послевкусие.",
    "Выпросишь у барабанщика палочку. Она сломанная, но на полке будет лежать как целая.",
    "Метро закроется раньше, чем кончится бис. Выбирай сердцем, домой дойдёшь пешком.",
    "Сегодня тебе скажут \"ты же нормальный, зачем тебе это\". Ответ придумаешь в субботу, блестящий.",
    "Гитарист порвёт струну и доиграет на пяти. Запомни этот вечер: так выглядит характер."],
  rap: ["Йоу, пятница. Район ждёт, колонки хрипят, сосед сверху уже стучит. Всё по расписанию.",
    "На тусе попросят зачитать. Начни уверенно, слова сами найдутся. А не найдутся, качай головой.",
    "Новые кроссы надень сразу, не береги. Кроссы в коробке никто не уважает.",
    "Диджей поставит твой любимый трек и перебьёт его на втором куплете. Прости его, он учится.",
    "Кто-то придёт в такой же толстовке. Пожми руку: у человека вкус.",
    "Баллончик кончится на последней букве. Скажи, что недописанный тег – это авторский стиль.",
    "Брейкеры займут весь пол. Постой у стенки с серьёзным лицом, это тоже элемент культуры.",
    "Тебе дадут подержать микрофон. Не отдавай, пока не скажешь \"раз-раз\". Это святое.",
    "Тебя спросят, о чём твой рэп. Ответ \"о жизни\" подойдёт, если сказать его глядя вдаль.",
    "Бит сегодня найдёт тебя сам: в маршрутке, из чужого телефона, без баса. Качай и под такой.",
    "Старший брат скажет, что настоящий рэп кончился в девяносто восьмом. Кивни, старших уважают.",
    "Домой придёшь под утро. Кепку сними в подъезде: мама по козырьку определяет время."]},
{
  emo: ["Суббота. Все ушли гулять без тебя. Ты сам отказался, но страдать это не мешает.",
    "На сходке у памятника будет человек с такой же чёлкой. Вы посмотрите друг на друга и ничего не скажете. Это дружба.",
    "Мама затеет уборку и найдёт твой дневник. Бумажный. Про сетевой она пока не знает, держись.",
    "Хороший день покрасить прядь. Плохой день красить её над маминым полотенцем.",
    "Кеды в шашечку порвутся на сгибе. Заклей пластырем крест-накрест, так даже лучше.",
    "Тебя сфотографируют сверху, с вытянутой руки. Получится хорошо с двадцать третьей попытки.",
    "Кто-то подарит тебе фенечку. Чёрно-розовую, кривую. Носи: ровные дарят чужие.",
    "В парке расстроишься над опавшим листом. Он жёлтый, красивый и уже никому ничего не должен. Завидуй молча.",
    "День для фотосессии у гаражей. Ржавчина идёт всем, особенно в чёрно-белом.",
    "Подруга позовёт в кино на комедию. Сходи. Смеяться необязательно, можно просто посидеть в темноте.",
    "Сегодня ты перечитаешь свои старые посты. Тот человек тебя не понимал, но писал неплохо.",
    "Ночью не спится. Это не бессонница, это суббота: ночью в субботу не спит весь беон."],
  glam: ["Суббота. Клуб, такси, блёстки на ключицах. Порядок действий звёзды оставляют на твой вкус.",
    "Охранник на входе посмотрит на туфли, потом на тебя. Туфли пройдут первыми.",
    "Коктейль прольётся на белое. Скажи, что это дизайнерский принт, и иди танцевать.",
    "Тебя угостят. Улыбнись, скажи спасибо и вернись к подругам: один коктейль ещё не знакомство.",
    "Диджей поставит ту самую песню. Визжать можно, звёзды сегодня тоже визжат.",
    "Очередь к зеркалу в клубе длиннее, чем на танцпол. Займи заранее и держи место подруге.",
    "Весы, сегодня тебя будут носить на руках. Если никто не вызовется, намекни ещё раз.",
    "Бывший придёт в тот же клуб с новой. Она в прошлогоднем. Ты отомщена.",
    "Телефон сядет в полночь. Номер нового знакомого запиши помадой на руке, как в кино.",
    "Каблук застрянет в решётке у входа. Дёргай с достоинством, на тебя смотрит очередь.",
    "Домой в шесть утра босиком, туфли в руке. Дворник поздоровается. Вы давно знакомы.",
    "Утром найдёшь в сумочке чужую зажигалку, три визитки и ни одной своей помады. Вечер удался."]},
{
  rock: ["Воскресенье. В голове вчерашний концерт, в холодильнике пельмени. Жизнь налаживается.",
    "Отец попросит сделать потише. Сделай. Потом он уйдёт, и ты вернёшь как было.",
    "День менять струны. Одна уколет палец, вторая хлестнёт по руке. Гитара тоже не любит воскресенья.",
    "Найдёшь под кроватью кассету без подписи. Там или лучший альбом на свете, или мамина аэробика.",
    "Косуху пора проветрить. Повесь на балкон: пусть соседи знают, кто тут живёт.",
    "Позвонит бабушка и спросит, что за черепа у тебя на футболке. Скажи, что ешь хорошо, и она успокоится.",
    "Сядешь учить соло. К вечеру выучишь первые четыре ноты, зато как.",
    "Ларёк с дисками в переходе закрыт. Воскресенье бывает даже у пиратов.",
    "Друг принесёт диск \"послушать на вечер\". Вернёшь через год, поцарапанный. Так устроена дружба.",
    "Хаер пора мыть. Звёзды понимают, что это на полдня, и больше ничего на сегодня не планируют.",
    "Завтра понедельник. Сегодня об этом думать нельзя, сделай погромче.",
    "Вечером напишешь текст песни. Про дорогу, ветер и свободу. Третий за месяц, и все три хорошие."],
  emo: ["Воскресенье. Самый грустный день недели, и ты ждал его шесть дней.",
    "За окном дождь, в наушниках дождь, в статусе дождь. Наконец-то всё сходится.",
    "Родители позовут обедать всей семьёй. Улыбаться не обязательно, но суп доешь.",
    "Сегодня ты удалишь анкету. Через час восстановишь. Никто не заметит, и это обиднее всего.",
    "Домашку на завтра ты не сделал. Запиши это в список причин, по которым мир несправедлив.",
    "Найдёшь на подоконнике засохшую муху. Не пиши о ней стих. Ладно, четыре строчки можно.",
    "Чёрная подводка кончится. Мамин карандаш коричневый. Звёзды разделяют твою боль.",
    "Кто-то из друзей повеселеет и снимет напульсники. Не суди: у всех бывают слабости.",
    "Чай остынет, пока ты смотришь в окно. Допей холодным, так честнее.",
    "Перекрасишь ногти из чёрного в чёрный. Со стороны разницы нет, но ты-то знаешь.",
    "Вечером тебе напишет тот, от кого ты ждал. Одно слово: \"привет\". Думай над ответом до понедельника.",
    "Засыпая, решишь с завтрашнего дня начать новую жизнь. Звёзды советуют начать с будильника."]},
{
  glam: ["Понедельник, первое октября. Новый месяц, новая помада. Старую не выбрасывай, пусть ревнует.",
    "Осенняя коллекция уже в магазинах. Стипендии ещё нет. Звёзды видят в этом заговор.",
    "На первой паре ты будешь в тёмных очках. Никто не спросит почему: выходные видели все.",
    "Сапоги на шпильке встретят первую слякоть. Иди по бордюру, это тоже подиум.",
    "Тебе сделают комплимент в лифте. Лифт застрянет. Комплиментов хватит на сорок минут.",
    "Сегодня сядь на диету. К обеду слезь: понедельник и так тяжёлый.",
    "Весы, подарки ещё принимаются. Кто не успел поздравить, пусть компенсирует размером.",
    "Розовая кофточка после стирки стала персиковой. Скажи, что персиковый – цвет сезона. С сегодняшнего дня так и есть.",
    "Преподаватель попросит убрать телефон. Убери в сумочку, достань зеркальце. Формально ты послушалась.",
    "Подруга вернётся из Турции с загаром. Твой из солярия ровнее. Скажи ей об этом ласково.",
    "Маршрутка уедет из-под носа. Не беги: на каблуках бегают только в кино.",
    "Вечером останешься дома с маской на лице. Звёзды никому не расскажут, как ты выглядишь."],
  rap: ["Йоу, понедельник, первое число. Новый месяц как новый альбом: первый трек всегда тяжёлый.",
    "Будильник зачитает тебе в шесть утра. Флоу у него так себе, зато подача.",
    "На паре препод вызовет к доске. Иди вразвалочку: пока идёшь, вспомнишь ответ.",
    "Широкие штаны намокнут до колена. Лужа тут ни при чём, это твой размах.",
    "Друг скажет, что завязал с рэпом и теперь слушает рок. Отпусти его, братуха. К пятнице вернётся.",
    "Найдёшь в куртке сто рублей с прошлой весны. Это не удача, это гонорар от вселенной.",
    "В плеере кончится память. Удалять нечего, там всё нужное. Ходи с тем, что есть, это называется дискография.",
    "Кто-то в маршрутке включит твой любимый трек с телефона. Кивни ему. Он кивнёт в ответ. Больше слов не надо.",
    "Напишешь куплет про понедельник. Рифму \"понедельник – бездельник\" звёзды отдают тебе даром.",
    "Кепку сдует ветром, и она уедет на маршрутке без тебя. Догоняй, но без суеты.",
    "Одногруппница попросит записать ей диск \"чего-нибудь нормального\". Запиши своё. Нормальнее нет.",
    "Вечером сядешь делать бит на старом компе. Комп зависнет на сохранении. Рэп всегда был про борьбу."]}];
function horoHTML(kind, T) {
  const day = Math.max(0, Math.floor((T - startMid) / DAY));
  const set = (EN ? HORO_EN : HORO)[day];
  const kinds = set ? HORO_KINDS.filter(x => set[x[0]]) : HORO_KINDS.slice(0, 3);
  const k = kinds.some(x => x[0] === kind) ? kind : kinds[0][0];
  const tabs = `<div class="in tl-cats">${kinds.map(x => `<a href="#/horo/${x[0]}" class="${x[0] === k ? 'on' : ''}">${EN ? HORO_KINDS_EN[x[0]] : x[1]}</a>`).join('')}</div>`;
  const body = set ? `<table class="tlist horo">${HORO_SIGNS.map((s, i) => `<tr><td class="hs"><b>${EN ? HORO_SIGNS_EN[i] : s[0]}</b><br><span class="mute">${s[1]}</span></td><td>${esc(set[k][i])}</td></tr>`).join('')}</table>`
    : `<div class="stubmsg">${EN ? 'Today\'s horoscope is still being written. The stars asked not to be rushed.' : 'Гороскоп на сегодня ещё составляется. Звёзды просили не торопить.'}</div>`;
  return `<div class="crumb">BeOn &gt; Гороскоп</div>
    <div class="blk"><h3>${EN ? 'Today\'s horoscope' : 'Гороскоп на сегодня'}: ${dayLabel(T)}</h3>${tabs}<div class="in">${body}</div></div>`;
}

function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  const [path, q] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return { name: parts[0] || 'home', arg: parts[1], q: new URLSearchParams(q || '') };
}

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
  return all.sort((a, b) => b.t - a.t).slice(0, 5).map(x => `<li><a href="#/p/${x.p.id}">Re: ${esc(ttl(x.p))}</a><div>${smi(esc(x.c.x.length > 70 ? x.c.x.slice(0, 70) + '...' : x.c.x))}</div></li>`).join('');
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
const DEF7 = { page: '#ffffff', hbox: '#ffffff', htext: '#000000', strip: '#ffffff', striptext: '#000000', day: '#ffffff', daytext: '#000000',
  side: '#ffffff', sidetext: '#333333', sidelink: '#1a4fb5', post: '#ffffff', text: '#000000', title: '#1a4fb5', link: '#1a4fb5', small: '#666666' };
const hex6 = c => /^#[0-9a-f]{3}$/i.test(c) ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c;
const skinOf = id => ({ ...DEF7, ...(P[id].skin || {}) });
function skinOfComm(d) {
  const on = lum(d.head) > 0.6 ? '#111111' : '#ffffff';
  return { page: d.page, hbox: d.head, htext: on, strip: d.panel, striptext: d.text, day: d.head, daytext: on,
    side: d.panel, sidetext: d.text, sidelink: d.link, post: d.panel, text: d.text, title: d.link, link: d.link, small: d.text };
}
function applySkin(sk) {
  for (const k in DEF7) document.body.style.setProperty('--' + k, sk[k]);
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
  if (!src) return '';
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
  const sign = '';
  return `<div class="b7-post b7-cmt${fresh}"><div class="b7-ttl"><small>${nick(c.a)} ${shortDate(ct)} ${clock(ct, key)} { ${n} }${T - ct < 3 * MIN ? '<span class="new">только что</span>' : ''}</small></div>
    <div class="b7-body">${avc7(c.a, ct)}<div class="b7-x">${sign}${smi(esc(c.x))}</div></div></div>`;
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
  return all.sort((a, b) => b.t - a.t).slice(0, 5).map(x => `<li><a href="#/p/${x.p.id}">Re: ${esc(ttl(x.p))}</a><div>${smi(esc(x.c.x.length > 70 ? x.c.x.slice(0, 70) + '...' : x.c.x))}</div></li>`);
}
function side7(id, T) {
  const pp = P[id], st = currentStatus(id, T), cap = userStatus(id, T);
  const posts = POSTS.filter(p => p.a === id && postT(p) <= T);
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
let homeCut = null;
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
}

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
let lastRoute = route().name;
window.addEventListener('hashchange', () => { const n = route().name; if (n === 'home' && lastRoute !== 'home') homeCut = null; lastRoute = n; tick(true); window.scrollTo(0, 0); });

(async () => {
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
  tick(true);
  setInterval(tick, 5000);
  setInterval(syncRelease, 60000);
  setInterval(syncClock, 10 * 60000);
})();
})();
