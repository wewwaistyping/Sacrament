const TESTS = [
{
  id: 'emo', title: 'How emo are you?', author: 'xXx_Emo_Kid_xXx', cats: ['Emo', 'For everyone'], made: '17 Mar 2006', passed: 48173,
  intro: 'find out how emo u r... be honest tho. posers get spotted right away((',
  type: 'pct',
  q: [
    { q: 'wat color is ur fringe?', a: [['dont have a fringe))', 0], ['natural, light brown', 1], ['black', 2], ['black with a pink streak and over 1 eye...', 3]] },
    { q: 'u crie...', a: [['hardly ever, and then its from onions XD', 0], ['at the movies', 1], ['when no one can see', 2], ['every night to MCR((((', 3]] },
    { q: 'whats on ur belt?', a: [['no belt my pants have elastic', 0], ['a normal buckle', 1], ['pyramid studs!!', 2], ['pyramid studs and a pin with a broken heart <3', 3]] },
    { q: 'someone called u names in the coments. u...', a: [['laugh and forget it', 0], ['answer back)', 1], ['write a post about how nobody understands me', 2], ['delete my diary forever (till tonight)', 3]] },
    { q: 'fave band', a: [['Ruki Vverh!!! ^^', 0], ['Linkin Park', 1], ['Tokio Hotel', 2], ['My Chemical Romance...', 3]] },
    { q: 'ur fave word', a: [['lol', 0], ['whatever', 1], ['sadnez', 2], ['...', 3]] },
  ],
  bands: [
    { max: 4, t: '3%', d: 'you\'re cheerful and you like everything, go play outside' },
    { max: 9, t: '34%', d: 'you\'re not emo, you just like pink' },
    { max: 14, t: '67%', d: 'you\'re emo, but sometimes you laugh. watch yourself...' },
    { max: 99, t: '100%', d: 'you\'re a real emo. welcome... it\'s ok to cry here((' },
  ],
},
{
  id: 'tru', title: 'How tr00 are you?', author: 'Sk8er_Boy_91', cats: ['Punk', 'For guys'], made: '2 Oct 2006', passed: 21406,
  intro: 'check if ur tr00 or a poser. posers keep out (jk go ahead its for like everybody))',
  type: 'pct',
  q: [
    { q: 'where do u get ur musik?', a: [['off the radio))', 0], ['download it', 1], ['at gorbushka', 2], ['record gigs on a dictaphone and swap casettes', 3]] },
    { q: 'ur clothes', a: [['from the mall', 0], ['from cherkizovo market', 1], ['altered them myself', 2], ['sewed them myself, made the safety pins myself too', 3]] },
    { q: 'at a gig ur', a: [['at the bar', 0], ['in the middle', 1], ['by the stage', 2], ['on the stage, they throw me off it XD', 3]] },
    { q: 'fave channel', a: [['muz-tv', 0], ['mtv', 1], ['a-one', 2], ['no tv', 3]] },
    { q: 'someone called u a poser. so wat do u do?', a: [['get upset(', 0], ['proov im not', 1], ['no u', 2], ['i dont care what ppl write in the coments', 3]] },
  ],
  bands: [
    { max: 3, t: '3%', d: 'you\'re a poser. no potential' },
    { max: 6, t: '18%', d: 'you\'re a poser, and you have braids like a first-grader' },
    { max: 10, t: '34%', d: 'you\'re a poser, but with potential' },
    { max: 99, t: '100%', d: 'you\'re tr00. or you\'re lying on the quiz, and that\'s not tr00))' },
  ],
},
{
  id: 'subcult', title: 'What subculture are you?', author: 'Rock_Babe', cats: ['For everyone', 'Emo', 'Goths', 'Punk'], made: '23 Jan 2007', passed: 15692,
  intro: 'emo, goth, punk or r u like totally scene?? 6 questions, answer how it really is not how u wish it was!!! :)',
  type: 'key',
  q: [
    { q: 'what r u wearing rite now?', a: [
      ['pink and black and a pyramid stud belt', 'emo scene'], ['all black, lace or velvet', 'goth'],
      ['a leather jacket with safety pins', 'punk metal'], ['a plaid shirt and sneakers', 'indie'],
      ['an anime t-shirt ^^', 'anime'], ['corduroy pants and a cloak', 'tolkien'], ['a tracksuit', 'gop'] ] },
    { q: 'where r u on saturday?', a: [
      ['at pushka by the mcdonalds', 'emo anime scene'], ['at Vvedenskoye cemetery (in the daytime, with a thermos)', 'goth'],
      ['at a gig in a basement', 'punk metal'], ['at a flat gig', 'indie punk'],
      ['in the woods at a field LARP game', 'tolkien'], ['squatting in the courtyard', 'gop'] ] },
    { q: 'whats on ur mp3 player?', a: [
      ['MCR, Fall Out Boy', 'emo'], ['Lacrimosa, Within Temptation', 'goth'], ['Gr.Ob., Sex Pistols', 'punk'],
      ['Aria, Metallica!!!', 'metal'], ['Melnitsa, Troll Gnyot Yel', 'tolkien'], ['bands nobody has heard of)', 'indie'],
      ['anime openings', 'anime'], ['whatever the block is playing', 'gop'], ['Tokio Hotel and Avril', 'scene emo'] ] },
    { q: 'ur hair', a: [
      ['fringe over 1 eye', 'emo'], ['teased up to the sky with bright streaks', 'scene'], ['a mohawk or shaved sides', 'punk'],
      ['long and lose', 'metal goth tolkien'], ['does a cosplay wig count? XD', 'anime'], ['shaved to zero', 'gop'], ['however it turned out', 'indie'] ] },
    { q: 'someone called u a "poser". u:', a: [
      ['cry in my diary', 'emo'], ['stay silent with contempt', 'goth'], ['say i dont care, wich is true', 'punk indie'],
      ['send him a pic of me in leopard print', 'scene'], ['challenge him to a duel with woodden swords', 'tolkien'], ['ask "wat did u say?"', 'gop metal'] ] },
    { q: 'what r u affraid of?', a: [
      ['that nobody will ever understand me', 'emo'], ['the sun', 'goth'], ['turning out like everybody else', 'punk indie'],
      ['running out of hairspray', 'scene'], ['that the new episode wont come out', 'anime'], ['rain at a field LARP game', 'tolkien'],
      ['nothing', 'gop metal'] ] },
  ],
  res: {
    emo: { t: 'EMO', d: 'a fringe over one eye, pink and black, pyramid studs, MCR. you care, and you\'re not ashamed of it. look for your people at Pushka by the McDonalds' },
    scene: { t: 'SCENE', d: 'teased hair, bright streaks, leopard print and Hello Kitty, photos taken from above. you are NOT emo, it\'s different!!! emos suffer, scene kids party' },
    goth: { t: 'GOTH', d: 'black, lace, velvet, Lacrimosa. you love silence and old cemeteries. goths hang out at Vvedenskoye and don\'t like being mixed up with emos' },
    punk: { t: 'PUNK', d: 'safety pins, a leather jacket, Letov and Sex Pistols. you make everything yourself, and you don\'t give a damn what anyone writes about you. look for your people in basements and at flat gigs' },
    metal: { t: 'METALHEAD', d: 'a leather jacket, hair down to your waist, Aria and patches from Gorbushka. on the Arbat by the Tsoi wall they will always let you sit down' },
    indie: { t: 'INDIE KID', d: 'sneakers, a plaid shirt and headphones. you listened to this band before anyone else, and now you\'re a little sad that everyone listens to it' },
    anime: { t: 'OTAKU', d: 'Naruto, Death Note, discs from Gorbushka and cosplay. on Sunday at Pushka you dance the Haruhi dance, and you\'re not embarrassed ^^' },
    tolkien: { t: 'TOLKIENIST', d: 'a cloak, a wooden sword and Melnitsa. on weekends you\'re an elf somewhere near Tver, and on Monday it\'s back to class' },
    gop: { t: 'YOU ARE NOT A SUBCULTURE', d: 'a tracksuit and sunflower seeds. you\'re the one all the alt kids steer around by the metro. but since you take quizzes on BeOn, maybe all is not lost :)' },
  },
},
{
  id: 'naruto', title: 'Which Naruto character are you?', author: 'Nastena_17', cats: ['Naruto', 'Anime'], made: '8 Jul 2006', passed: 63381,
  intro: 'find out who u r from naruto!!! dattebayo!!! XD',
  type: 'key',
  q: [
    { q: 'how do u get up in the mornin?', a: [['yell "GOOD MORNING" so the whole flat hears', 'naruto jiraiya'], ['get up in silence', 'sasuke itachi'], ['at 5 and straight to my workout!!!', 'lee'], ['lie there for ages thinking about him...', 'sakura hinata']] },
    { q: 'ur dream', a: [['to be number one!!!', 'naruto'], ['revenge', 'sasuke'], ['for him to notice me <3', 'sakura hinata'], ['to get strong with no special powers at all', 'lee'], ['to finish my book ;)', 'jiraiya'], ['not telling anyone', 'itachi']] },
    { q: 'ur color', a: [['orange', 'naruto'], ['blue', 'sasuke'], ['pink', 'sakura'], ['green', 'lee'], ['lilac', 'hinata'], ['black and red', 'itachi jiraiya']] },
    { q: 'someone yelled at u. u...', a: [['yell back!!!', 'naruto'], ['walk away in silence', 'sasuke itachi'], ['cry and then hit back', 'sakura'], ['blush and faint >_<', 'hinata'], ['go do 500 push-ups', 'lee'], ['write it down in my little notebook, might come in handy XD', 'jiraiya']] },
    { q: 'ur friend left the village', a: [['i search till i find him!!!', 'naruto sakura'], ['im the one who left', 'sasuke'], ['wait at his door', 'hinata lee'], ['write a novel about it', 'jiraiya'], ['i know why he left...', 'itachi']] },
  ],
  res: {
    naruto: { t: 'Naruto Uzumaki', d: 'you\'re loud, cheerful and you never give up. at first everybody laughs, and then they follow you' },
    sasuke: { t: 'Sasuke Uchiha', d: 'you\'re lonely and cool, and half the class is crying over you. stop leaving the village at night!!!' },
    sakura: { t: 'Sakura Haruno', d: 'you\'re stronger than you think, and you love one and only one' },
    hinata: { t: 'Hinata Hyuga', d: 'you\'re shy of everyone in the world, but for your own people you would tear anyone apart' },
    lee: { t: 'Rock Lee', d: 'You try harder than anyone, you have kind eyes and a terrible haircut.' },
    jiraiya: { t: 'Jiraiya', d: 'loud, cheerful and writes books that kids are better off not reading' },
    itachi: { t: 'Itachi Uchiha', d: 'you know everything and you tell no one. everyone thinks you\'re evil. they are wrong (probably)' },
  },
},
{
  id: 'anime-girl', title: 'Which anime girl are you?', author: 'Princess_Of_Pain', cats: ['Anime', 'For girls'], made: '30 Nov 2006', passed: 31274,
  intro: 'only 4 girls!!! boys take it if ur brave enuf ~_~',
  type: 'key',
  q: [
    { q: 'at the disco u...', a: [['stand by the wall', 'hinata'], ['dance alone in the middle of the floor!', 'haruhi'], ['look around for him', 'misa'], ['cry in the bathroom, then rescue my friend', 'usagi']] },
    { q: 'ur fave thing to do', a: [['drawing bunnies in the margins ^^', 'rukia hinata'], ['bossing everyone around', 'haruhi'], ['taking pics of myself', 'misa'], ['eating and sleeping XD', 'usagi']] },
    { q: 'someone told u he loves u!!!', a: [['faint', 'hinata'], ['say "boring"', 'haruhi'], ['i told him first, ages ago', 'misa'], ['bawl with happiness ((((', 'usagi'], ['pretend i didnt hear', 'rukia']] },
    { q: 'how tall r u?', a: [['short', 'rukia usagi'], ['average', 'hinata'], ['tall, and even taller in heels', 'misa'], ['who cares?!', 'haruhi']] },
    { q: 'ur biggest secret', a: [['im really strong but nobody knows', 'hinata rukia'], ['im always bored', 'haruhi'], ['id do anything for him', 'misa'], ['im always running late ^^"', 'usagi']] },
  ],
  res: {
    hinata: { t: 'Hinata', d: 'you\'re quiet, but there is a fire inside you' },
    haruhi: { t: 'Haruhi Suzumiya', d: 'you boss everyone around, you\'re always bored, and the whole world revolves around you (you just don\'t know it)' },
    misa: { t: 'Misa Amane', d: 'you fall in love so hard it scares everyone around you. careful with notebooks' },
    usagi: { t: 'Sailor Moon', d: 'you\'re a crybaby and a sleepyhead, but at the right moment you will save everyone' },
    rukia: { t: 'Rukia Kuchiki', d: 'small, serious and you draw bunnies. nobody believes you\'re the strongest of all' },
  },
},
{
  id: 'th', title: 'Which Tokio Hotel song are you?', author: '^_Ksusha_^', cats: ['Tokio Hotel'], made: '14 Apr 2007', passed: 89541,
  intro: 'for every1 who loves TH!!!! haters keep walking!!!! Billy <3<3<3',
  type: 'key',
  q: [
    { q: 'ur at a TH concert!!!', a: [['screaming louder than any1!!!!', 'schrei'], ['crying in the front row', 'rette'], ['holding up a sign for Bill <3', 'monsun'], ['holding my friend so she dont get squished', 'spring']] },
    { q: 'ur Kaulitz', a: [['Bill!!!', 'monsun rette'], ['Tom ;)', 'schrei'], ['both!!!', 'spring'], ['Georg, nobody loves him but i do', 'spring']] },
    { q: 'ur room', a: [['walls covered in posters from Bravo', 'monsun'], ['dark, with speakers', 'schrei'], ['a blanket, tea and a pillow', 'rette'], ['someone is always sleeping over', 'spring']] },
    { q: 'when u feel bad', a: [['turn it up all the way', 'schrei'], ['write in my diary', 'rette'], ['look out the window and wait...', 'monsun'], ['call my friend', 'spring']] },
    { q: 'a hater wrote "TH is for little kids"', a: [['KG/AM, go bash ur hed on teh wall!!!', 'schrei'], ['cry(((', 'rette'], ['i dont care, Bill is the best', 'monsun'], ['write him a long reply so he gets it', 'spring']] },
  ],
  res: {
    schrei: { t: 'Schrei', d: 'you\'re loud, you drive the neighbors crazy, you don\'t care' },
    rette: { t: 'Rette mich', d: 'you\'re fragile, and you need saving' },
    monsun: { t: 'Durch den Monsun', d: 'you\'re waiting for your person and you will get them, even if half the world is between you!!!' },
    spring: { t: 'Spring nicht', d: 'you hold your friends by the hand when things get really bad. they wouldn\'t have made it without you' },
  },
},
{
  id: 'bill4', title: 'Your Bill... part 4 (the story continues!!!)', author: '^_Ksusha_^', cats: ['Tokio Hotel', 'Love', 'Story quizzes'], made: '2 Jun 2007', passed: 11318,
  intro: 'if u didnt read parts 1-3 its ok, u can follow it anyway)) Bill has come to Moscow!!! u choose what happens next. write in the coments which ending u got!!!',
  type: 'key',
  q: [
    { q: 'u and ur friend r standing outside the hotel where TH r staying. its been 4 hours already, its cold, ur friends phone is dead. and suddenly the door opens and out comes... HIM!!! *____* what do u do?', a: [
      ['run up and scream BILL!!!', 'fan'], ['stand there all shy, my legs wont move', 'shy'], ['act like i dont care', 'cool']] },
    { q: 'Bill looks right at u!!! and says "hallo". and at school u only take english((( u say:', a: [
      ['"helloo!!! ai lav yu!!!"', 'fan'], ['nothing, i just hold out a friendship bracelet to him', 'shy'], ['"ich liebe dich" (learned it from the dictionary last night)', 'cool fan']] },
    { q: 'the bodyguard says its time to go. Bill is already getting in the car. u...', a: [
      ['grab his sleeve!!!', 'fan'], ['shout my ICQ number after him', 'cool'], ['cry and wave', 'shy']] },
  ],
  res: {
    fan: { t: 'ending 1', d: 'Bill turned around, smiled and signed your arm with a marker. you don\'t wash it for a week!!! to be continued in part 5 <3' },
    shy: { t: 'ending 2', d: 'Bill came over himself and asked what your name was. you told him. he said it back. WITH AN ACCENT!!!! to be continued in part 5 <3' },
    cool: { t: 'ending 3', d: 'Bill noticed that you didn\'t care, and he got curious... he\'s not used to that!!! wait for part 5, there will be a kiss (probably)' },
  },
},
{
  id: 'sasuke', title: 'Sasuke and you (story quiz) part 2', author: 'Nastena_17', cats: ['Naruto', 'Love', 'Story quizzes'], made: '19 Feb 2007', passed: 7310,
  intro: 'the story continues!!! in part 1 u became a genin in Konoha and got put on team 7. now its mission time!!! ^^',
  type: 'key',
  q: [
    { q: 'ur in the forest. Kakashi is late again, Naruto is yelling, Sakura is staring at Sasuke. Sasuke is sitting on a branch alone. u:', a: [
      ['climb up on the branch next to him', 'brave'], ['sit down by Naruto, hes fun', 'friend'], ['train on my own', 'strong']] },
    { q: 'Sound ninja attack u!!! Sasuke shields u with his body. u...', a: [
      ['push him away and fight for myself', 'strong'], ['say "thank you" and blush', 'brave'], ['call Naruto for help', 'friend']] },
    { q: 'that night by the campfire Sasuke suddenly asks: "why did you become a ninja?" u answer:', a: [
      ['"to be near you"', 'brave'], ['"to protect my friends"', 'friend strong'], ['"none of your business" (like he always says XD)', 'strong']] },
  ],
  res: {
    brave: { t: 'the "hn" ending', d: 'Sasuke looked at you and said "hn". it\'s the first time he ever said more than one word to you!!! (it is one word, but with feeling) part 3 coming soon!!!' },
    friend: { t: 'the "team" ending', d: 'Naruto called you his best friend, and Sasuke smiled for the first time. well, almost. Sakura is jealous XD' },
    strong: { t: 'the "rival" ending', d: 'Sasuke said he wants to fight you. for Sasuke that\'s practically a declaration of love ^^' },
  },
},
{
  id: 'winx', title: 'who r u from Winx?', author: 'Zayka_Moya', cats: ['Winx', 'For girls'], made: '11 Dec 2005', passed: 52288,
  intro: 'find out wich fairy u r!!!!!! )))) this quiz is for girls, boys go away)))',
  type: 'key',
  q: [
    { q: 'ur favorite color', a: [['red and light blue', 'bloom'], ['yellow and anything sparkly!!!', 'stella'], ['green and pink', 'flora'], ['purple', 'tecna'], ['blue))', 'musa'], ['orange', 'layla']] },
    { q: 'wat do u like doing?', a: [['saving everyone', 'bloom'], ['shopping)))', 'stella'], ['watering my flowers', 'flora'], ['being on the computer', 'tecna'], ['singing and listening to music', 'musa'], ['dancing and swimming', 'layla']] },
    { q: 'ur biggest flaw', a: [['i have a temper', 'bloom'], ['im late cause im doing my makeup', 'stella'], ['too kind', 'flora'], ['i dont get jokes', 'tecna'], ['i get sad for no reason', 'musa'], ['stubborn', 'layla']] },
    { q: 'ur favorite place', a: [['home with my parents', 'bloom'], ['the mall', 'stella'], ['the garden', 'flora'], ['the lab', 'tecna'], ['a concert', 'musa'], ['the sea', 'layla']] },
  ],
  res: {
    bloom: { t: 'Bloom', d: 'you\'re the main fairy, you have the dragon flame and you save everyone)))) but don\'t get mad so often!!!' },
    stella: { t: 'Stella', d: 'you\'re a ray of sunshine, a fashionista and you\'re late everywhere. but you have the best boots)))' },
    flora: { t: 'Flora', d: 'you\'re the kindest one, you love flowers and you can\'t say "no" to anyone' },
    tecna: { t: 'Tecna', d: 'you\'re smart, you know everything about computers and you don\'t understand why everyone is laughing' },
    musa: { t: 'Musa', d: 'you love music, sometimes you get sad for no reason, and that\'s ok' },
    layla: { t: 'Layla', d: 'you\'re strong, stubborn and you love water. better not to argue with you)))' },
  },
},
{
  id: 'dom2', title: 'Who are you from Dom-2?', author: 'Zayka_Moya', cats: ['For everyone', 'TV'], made: '6 Aug 2005', passed: 54109,
  intro: 'find out who u would be on the project!!! but be honest))))',
  type: 'key',
  q: [
    { q: 'they ask u to help out on the building site', a: [['i give the orders)))', 'host'], ['pose for pics in front of it', 'star'], ['i build, thats wat i came here for', 'builder'], ['cry, i broke a nail(((', 'cry'], ['dont know where to go', 'new']] },
    { q: 'u got dumped on live tv!!!', a: [['ask him a question in front of everyone', 'host'], ['a week later ive got a new one)))', 'star'], ['go to the execution spot to bawl', 'cry'], ['pack my stuff', 'new'], ['go back to building', 'builder']] },
    { q: 'ur wardrobe', a: [['a smart dress', 'host'], ['everything sparkles!!!', 'star'], ['work overalls', 'builder'], ['whatever they gave me', 'new'], ['pink and wet with tears', 'cry']] },
    { q: 'best place on the project', a: [['the studio', 'host'], ['wherever the camera is)))', 'star'], ['the execution spot', 'cry'], ['the building site', 'builder'], ['the exit', 'new']] },
  ],
  res: {
    host: { t: 'the host', d: 'you boss everyone around and ask questions that make people blush' },
    star: { t: 'star of the project', d: 'you\'re the star of the project. everybody knows you, and you know it' },
    builder: { t: 'the only one who builds', d: 'you came to build your love, but you\'re building a house. third year running)))' },
    cry: { t: 'queen of the execution spot', d: 'you cry at every vote, and the whole country cries with you' },
    new: { t: 'the new guy', d: 'you will get kicked out at the first vote. but hey, you\'ll be on tv)))' },
  },
},
{
  id: 'aura', title: 'Your aura', author: '~LiSeNoK~', cats: ['Magic', 'For everyone'], made: '31 Oct 2005', passed: 38761,
  intro: '~find out what color ur aura is~ the quiz is based on a book!!! =)',
  type: 'key',
  q: [
    { q: 'ur time of day', a: [['morning', 'orange pink'], ['daytime', 'green'], ['evening', 'violet'], ['the dead of night ~', 'black violet']] },
    { q: 'what do u feal in a crowd?', a: [['joy!', 'orange pink'], ['nothing, im calm', 'green'], ['like everyone is looking at me', 'violet'], ['i want to go home', 'black']] },
    { q: 'ur element', a: [['fire', 'orange'], ['earth', 'green'], ['water', 'pink violet'], ['air', 'violet'], ['the void...', 'black']] },
    { q: 'u had a dream. what was it?', a: [['that im flying', 'violet'], ['that im home and everything is ok =)', 'green pink'], ['that im running late', 'orange'], ['i dont have dreams', 'black']] },
    { q: 'ur friends say ur', a: [['sunshine', 'pink'], ['calm', 'green'], ['weird', 'violet'], ['fire', 'orange'], ['tired', 'black']] },
  ],
  res: {
    green: { t: 'green', d: 'you\'re calm and harmonious, nothing can throw you off' },
    pink: { t: 'pink', d: 'pink. you\'re sunshine and you love everyone' },
    violet: { t: 'violet', d: 'you notice things that other people don\'t see, and so you\'re often sad ~' },
    orange: { t: 'orange', d: 'you\'re fire. nobody gets bored around you, but sometimes they need a rest' },
    black: { t: 'black', d: 'a black aura doesn\'t mean evil. you\'re just very tired. get some sleep =)' },
  },
},
{
  id: 'flower', title: 'Which flower are you?', author: 'Gothic_Doll', cats: ['For everyone'], made: '9 May 2006', passed: 27412,
  intro: '!!! this is NOT about blooming, if you bloom for real, go see Eva at Dorofeevka !!! this is just which flower you are by personality...',
  type: 'key',
  q: [
    { q: 'you got invited to a party', a: [['i go and hug everyone', 'daisy'], ['i go, but i stand in the corner in black...', 'rose'], ['no, i have things to do', 'cactus'], ['better come over to my place, i have tea', 'violet']] },
    { q: 'your room', a: [['bright and everything in its place', 'daisy'], ['candles and dark curtains', 'rose'], ['a mess, but i can find everything', 'cactus'], ['flowers on the windowsill and a cat', 'violet tulip']] },
    { q: 'you feel sad. you', a: [['smile anyway', 'daisy'], ['write poems...', 'rose'], ['tell no one', 'cactus'], ['call my mom', 'violet'], ['go for a walk', 'tulip']] },
    { q: 'your season', a: [['summer', 'daisy'], ['late autumn', 'rose'], ['winter', 'cactus'], ['spring', 'tulip violet']] },
  ],
  res: {
    daisy: { t: 'daisy', d: 'daisy. you\'re sunny, simple, and everybody loves you' },
    rose: { t: 'black rose', d: 'you\'re dark and beautiful, and nobody understands you. but you understand everyone...' },
    cactus: { t: 'cactus', d: 'prickly on the outside, soft on the inside. you take some getting used to' },
    violet: { t: 'violet', d: 'quiet and homey. it\'s good to be silent with you' },
    tulip: { t: 'tulip', d: 'you\'re always waiting for spring and you know how to enjoy the little things' },
  },
},
{
  id: 'pokemon', title: 'Which Pokemon are you?', author: 'Pozitiv4ik', cats: ['Anime', 'For girls'], made: '15 Feb 2006', passed: 73022,
  intro: 'nyaaa pokemon!!! ^__^ who r u???',
  type: 'key',
  q: [
    { q: 'in the morning u', a: [['already woke everybody up!!!', 'pikachu'], ['dont understand anything, my head hurts', 'psyduck'], ['am already up to something ^^', 'meowth'], ['am asleep', 'snorlax'], ['dont no what to wear, who to be', 'eevee']] },
    { q: 'ur superpower', a: [['i charge everybody up', 'pikachu'], ['when im mad better stay away', 'psyduck'], ['i talk nonstop', 'meowth'], ['i can sleep anywhere', 'snorlax'], ['i can become anyone', 'eevee']] },
    { q: 'fave food', a: [['ketchup!!!', 'pikachu'], ['a headache pill', 'psyduck'], ['whatever isnt nailed down XD', 'meowth'], ['everything, all at once', 'snorlax'], ['havent decided yet', 'eevee']] },
    { q: 'ur friends say ur', a: [['small and bright', 'pikachu'], ['always confuzed', 'psyduck'], ['sneaky', 'meowth'], ['lazy', 'snorlax'], ['unpredictable', 'eevee']] },
  ],
  res: {
    pikachu: { t: 'Pikachu', d: 'You are small, bright and you charge everyone up with energy' },
    psyduck: { t: 'Psyduck', d: 'you\'re always a little confused and your head hurts, but when you get angry, watch out' },
    meowth: { t: 'Meowth', d: 'talkative and always up to something' },
    snorlax: { t: 'Snorlax', d: 'you sleep, eat and sleep again. and you feel great, and everybody envies you ^__^' },
    eevee: { t: 'Eevee', d: 'you can become anyone, you just haven\'t decided who yet' },
  },
},
{
  id: 'neko', title: 'Which neko-chan are you?', author: 'Ne_Angel', cats: ['Anime', 'For girls'], made: '3 Mar 2007', passed: 18930,
  intro: 'nya!!! =^.^= find out which kitty u r',
  type: 'key',
  q: [
    { q: 'someone pets u. u', a: [['purr =^.^=', 'white'], ['bite, but with love', 'bully'], ['go up on top of the wardrobe', 'black'], ['show my tummy and ask for food', 'ginger']] },
    { q: 'ur fave spot', a: [['in someones arms ^^', 'white'], ['on the fence', 'bully'], ['on the roof at night', 'black'], ['by the fridge', 'ginger']] },
    { q: 'whats around ur neck?', a: [['a bow', 'white'], ['a band-aid XD', 'bully'], ['a collar', 'black'], ['crumbs', 'ginger']] },
    { q: 'u c a mousie!!!', a: [['squeak and hide', 'white'], ['chase it all over the flat', 'bully'], ['stare at it for a long time', 'black'], ['wait for someone to bring it to me', 'ginger']] },
  ],
  res: {
    white: { t: 'White neko with a bow', d: 'you\'re gentle, fluffy, and everyone wants to glomp you' },
    bully: { t: 'troublemaker neko', d: 'scratches, but with love' },
    black: { t: 'black neko with a collar', d: 'you\'re mysterious and you walk by yourself. people are drawn to you, but they\'re scared' },
    ginger: { t: 'chubby ginger neko', d: 'you love eating and sleeping, and everybody adores you for it =^.^=' },
  },
},
{
  id: 'olymp', title: 'Which goddess of Olympus are you?', author: 'MuRka', cats: ['For girls'], made: '20 Sep 2006', passed: 6402,
  intro: 'ancient greece!!! find out which goddess u r purr)) (i made the quiz myself, from the cartoon and the textbook)',
  type: 'key',
  q: [
    { q: 'ur fave subject', a: [['history', 'minerva'], ['PE', 'artemis'], ['art', 'aphrodite'], ['biology', 'persephone'], ['im the class monitor)))', 'hera']] },
    { q: 'u didnt get invited to the party', a: [['i dont care im reading', 'minerva'], ['ill go to the woods', 'artemis'], ['ill come anyway and be the prettiest one there', 'aphrodite'], ['ill come and curse everybody!!!', 'hera persephone']] },
    { q: 'ur flower', a: [['olive', 'minerva'], ['none, im in the woods', 'artemis'], ['rose', 'aphrodite'], ['pomegranate', 'persephone'], ['a peacock isnt a flower but im a peacock', 'hera']] },
    { q: 'boys to u r', a: [['a distraction from studying', 'minerva'], ['not needed', 'artemis'], ['all mine purr', 'aphrodite'], ['just one but for a long time', 'hera'], ['better from the underworld XD', 'persephone']] },
  ],
  res: {
    minerva: { t: 'Minerva', d: 'you\'re smart, and everyone comes to you for advice' },
    aphrodite: { t: 'Aphrodite', d: 'you\'re beautiful, and everyone falls in love with you, even when you don\'t want them to' },
    artemis: { t: 'Artemis', d: 'you\'re free and you can\'t stand being told what to do' },
    persephone: { t: 'Persephone', d: 'you\'re gentle, but you have a dark side. half the year you\'re sunshine, half the year you\'re not' },
    hera: { t: 'Hera', d: 'you\'re in charge, and everybody knows it. especially your boyfriend' },
  },
},
{
  id: 'half', title: 'Your other half', author: 'kotenok_gav', cats: ['Love', 'For girls'], made: '14 Feb 2006', passed: 91207,
  intro: 'find out what hes like!!! :* this quiz comes true, tested on my friends <3',
  type: 'key',
  q: [
    { q: 'where r u most offen?', a: [['on the metro', 'near'], ['on ICQ :)', 'icq'], ['at my grandmas dacha', 'far'], ['at art school', 'artist']] },
    { q: 'ur fave color', a: [['pink', 'near'], ['blue', 'icq'], ['green', 'far'], ['black', 'artist']] },
    { q: 'wat present do u want?', a: [['a teddy bear!!!', 'near'], ['a text at 00:00', 'icq'], ['a letter', 'far'], ['a drawing', 'artist']] },
    { q: 'do u believe in love at first sight?', a: [['yes!!! <3', 'near'], ['at first message', 'icq'], ['at first summer', 'far'], ['at first drawing', 'artist']] },
  ],
  res: {
    near: { t: 'he is closer than you think', d: 'he is closer than you think' },
    icq: { t: 'he is on your contact list', d: 'you already know each other from ICQ, but he is too shy to message first :*' },
    far: { t: 'he is from another city', d: 'you will meet in the summer, and it will all be like in the movies' },
    artist: { t: 'he draws', d: 'he draws and always has headphones on. you have already seen him, you just don\'t remember' },
  },
},
{
  id: 'mybol', title: 'Which "My Pain" character are you?', author: '~KoShEcHkA_V_ChErNoM~', cats: ['Fanfics', 'Quizzes by moi'], made: '15 Sep 00:40', passed: 37,
  intro: 'made it myself ^^ answer honestly!!! *trembles with excitement*',
  type: 'key',
  q: [
    { q: 'you cry:', a: [['in the rain', 'a'], ['into my pillow', 'b'], ['i don\'t cry', 'c']] },
    { q: 'your color:', a: [['black', 'a'], ['pink', 'b'], ['i don\'t care', 'c']] },
    { q: 'you got dumped. you:', a: [['write a poem', 'a'], ['eat a cookie', 'b'], ['dumped by who? i\'m the one who left', 'c']] },
  ],
  res: {
    a: { t: 'The Dark Prince', d: 'you suffer beautifully' },
    b: { t: 'Angel Without Wings', d: 'you need saving ((((' },
    c: { t: 'The Rain', d: 'yes, in chapter eight the rain is a character too' },
  },
},
{
  id: 'beon', title: 'Who are you from BeOn? (our crowd!!!)', author: '~KoShEcHkA_V_ChErNoM~', cats: ['Quizzes by moi', 'For everyone'], made: '12 Sep 23:58', passed: 214,
  intro: '*smiles mysteriously* find out which one of us you are!!! if you get someone you don\'t know, go read their diary ^^',
  type: 'key',
  q: [
    { q: '*thoughtfully* your friday night:', a: [
      ['a flat gig in a basement', 'kaori tasya slava'], ['Diaghilev ;)', 'nikita mi'], ['at home with tea and my diary', 'rys dina slava'],
      ['a meetup or people over, feeding everyone', 'eva lenya'], ['walking the city alone at night', 'lev wyatt izya'] ] },
    { q: 'what\'s in your headphones?', a: [
      ['punk', 'tasya kaori'], ['MCR and everything sad ((((', 'slava mi'], ['industrial or trance', 'lev izya'],
      ['Melnitsa', 'rys'], ['R\'n\'B', 'nikita'], ['no headphones, i do the singing myself!!!', 'lenya wyatt eva'], ['silence', 'dina lev'] ] },
    { q: 'someone was mean to you in the coments:', a: [
      ['answer straight', 'tasya dina'], ['write a poem or delete my diary (((', 'slava mi'], ['politely, but so that he cries', 'rys nikita'],
      ['laugh and film something about it', 'wyatt lenya'], ['say nothing', 'lev izya kaori'], ['hug whoever got hurt ^^', 'eva'] ] },
    { q: 'who lives on your windowsill?', a: [
      ['a rat', 'tasya'], ['a dachshund (doesn\'t fit on the windowsill)', 'eva'], ['nobody, but i feed the strays', 'rys lev'],
      ['a video camera', 'wyatt'], ['a cactus i forget to water', 'kaori izya dina'], ['a mirror ^^', 'nikita mi'], ['someone else\'s guitar', 'lenya slava'] ] },
    { q: 'your favorite word (the most important question!!!):', a: [
      ['dude', 'kaori'], ['mew', 'slava'], ['preved', 'wyatt'], ['kitten', 'rys'], ['noted.', 'dina'], ['kitty', 'eva'],
      ['YOU DONT GET IT!!!!', 'lenya'], ['mwah', 'nikita'], ['...', 'lev'], ['welll', 'izya'], ['((((((', 'mi'], ['so-so)', 'tasya'] ] },
  ],
  res: {
    tasya: { t: 'Tasya', u: 'tasya', d: '*hides* you\'re Tasya!!! punk, Tofu the rat on the windowsill, you say it straight. everyone is scared of you, but you\'re kind ^^' },
    slava: { t: 'Slava', u: 'slava', d: 'you\'re Slavochka!!! you suffer beautifully, write poems and delete your diary once a week (((( we love you' },
    eva: { t: 'Eva', u: 'eva', d: 'you\'re Eva!!! everyone\'s mom, Lasagna the dachshund, meetups and buckwheat. everyone comes to you to cry ^^' },
    lenya: { t: 'Lyonya', u: 'lenya', d: 'you\'re Lyonya!!! you yell, KVN, a guitar (someone else\'s again) and you\'re late even though you leave early ^^' },
    dina: { t: 'Dina', u: 'dina', d: '*is scared* you\'re Dina. you write everything down, count everyone and don\'t smile. but if something happens, you\'re the first to show up' },
    wyatt: { t: 'Wyatt', u: 'wyatt', d: 'you\'re Wyatt!!! the jester, you film everything and write in lolspeak. preved monkeyz ^^' },
    kaori: { t: 'Kaori', u: 'kaori', d: 'you\'re Kaori. guitar, the piano you hate, and flat gigs till morning. dude ^^' },
    lev: { t: 'Lev', u: 'lev', d: '*whispers* you\'re Lev... you keep silent, all in black, industrial in your headphones. you know more about this city than anyone' },
    rys: { t: 'Lynx', u: 'rys', d: 'you\'re Lynx!!! you sew cloaks out of curtains, play the balalaika and call everyone kitten ^^' },
    mi: { t: 'Mi', u: 'mi', d: '*squeals* you\'re ME!!! emo in the morning, glam in the evening, i write fanfics and cry into my pillow ((((( ^^' },
    nikita: { t: 'Nikita', u: 'nikita', d: '*blushes* you\'re Nikita. Diaghilev, a table, everyone knows you. mwah' },
    izya: { t: 'Izya', u: 'izya', d: 'you\'re Izya. psytrance, open-airs, a computer and calm. welll, all good ^^' },
  },
},
];
