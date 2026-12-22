'use strict';
// Музыкальные и совмещённые квизы WHITEQUIZ: хиты по десятилетиям, русская сцена, Евровидение, кино, мультфильмы, города, сериалы, мемы, обложки.
// Музыка подбирается сервером по полю s (поиск 30-секундных превью), обложки — по полю w (Википедия).
module.exports = {
 "mq_80s": {
  "title": "Хиты 80-х",
  "emoji": "📼",
  "desc": "4 раунда по 8 вопросов: мировые хиты 1980-х. Угадайте исполнителя и название по отрывку.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Queen",
       "Europe",
       "Michael Jackson",
       "Alphaville"
      ],
      "c": 2,
      "s": "Michael Jackson Thriller",
      "i": "Michael Jackson — «Thriller».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "thriller"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Beat It",
       "Hungry Like the Wolf",
       "Just Can't Get Enough",
       "I Want to Break Free"
      ],
      "c": 3,
      "s": "Queen I Want to Break Free",
      "i": "Queen — «I Want to Break Free».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "break"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Modern Talking",
       "Alphaville",
       "Billy Idol",
       "Whitney Houston"
      ],
      "c": 1,
      "s": "Alphaville Forever Young",
      "i": "Alphaville — «Forever Young».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "forever"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Careless Whisper",
       "Purple Rain",
       "Hello",
       "Money for Nothing"
      ],
      "c": 3,
      "s": "Dire Straits Money for Nothing",
      "i": "Dire Straits — «Money for Nothing».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "nothing"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "The Police",
       "Kim Wilde",
       "Madonna",
       "Pet Shop Boys"
      ],
      "c": 2,
      "s": "Madonna La Isla Bonita",
      "i": "Madonna — «La Isla Bonita».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "bonita"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Total Eclipse of the Heart",
       "Just Can't Get Enough",
       "West End Girls",
       "Rock Me Amadeus"
      ],
      "c": 0,
      "s": "Bonnie Tyler Total Eclipse of the Heart",
      "i": "Bonnie Tyler — «Total Eclipse of the Heart».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "eclipse"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Pet Shop Boys",
       "Wham!",
       "Modern Talking",
       "Europe"
      ],
      "c": 1,
      "s": "Wham! Last Christmas",
      "i": "Wham! — «Last Christmas».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "christmas"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Just Can't Get Enough",
       "Take On Me",
       "Livin' on a Prayer",
       "Money for Nothing"
      ],
      "c": 1,
      "s": "A-ha Take On Me",
      "i": "A-ha — «Take On Me».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "take"
      ]
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Toto",
       "Scorpions",
       "Guns N' Roses",
       "AC/DC"
      ],
      "c": 2,
      "s": "Guns N' Roses Sweet Child o' Mine",
      "i": "Guns N' Roses — «Sweet Child o' Mine».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "sweet"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Sweet Dreams (Are Made of This)",
       "In the Air Tonight",
       "La Isla Bonita",
       "Kiss"
      ],
      "c": 0,
      "s": "Eurythmics Sweet Dreams (Are Made of This)",
      "i": "Eurythmics — «Sweet Dreams (Are Made of This)».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "dreams"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "U2",
       "Toto",
       "Rick Astley",
       "Lionel Richie"
      ],
      "c": 3,
      "s": "Lionel Richie Hello",
      "i": "Lionel Richie — «Hello».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hello"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Time After Time",
       "La Isla Bonita",
       "Hello",
       "White Wedding"
      ],
      "c": 0,
      "s": "Cyndi Lauper Time After Time",
      "i": "Cyndi Lauper — «Time After Time».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "after"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Rick Astley",
       "Duran Duran",
       "Europe",
       "A-ha"
      ],
      "c": 0,
      "s": "Rick Astley Never Gonna Give You Up",
      "i": "Rick Astley — «Never Gonna Give You Up».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "never"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Every Breath You Take",
       "Last Christmas",
       "Hello",
       "Money for Nothing"
      ],
      "c": 0,
      "s": "The Police Every Breath You Take",
      "i": "The Police — «Every Breath You Take».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "breath"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Alphaville",
       "Tina Turner",
       "Journey",
       "AC/DC"
      ],
      "c": 2,
      "s": "Journey Don't Stop Believin'",
      "i": "Journey — «Don't Stop Believin'».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "believin"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "West End Girls",
       "Take On Me",
       "Like a Virgin",
       "Don't Stop Believin'"
      ],
      "c": 0,
      "s": "Pet Shop Boys West End Girls",
      "i": "Pet Shop Boys — «West End Girls».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "girls"
      ]
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Billy Idol",
       "Prince",
       "Soft Cell",
       "Duran Duran"
      ],
      "c": 3,
      "s": "Duran Duran Hungry Like the Wolf",
      "i": "Duran Duran — «Hungry Like the Wolf».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hungry"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "What's Love Got to Do with It",
       "Forever Young",
       "I Wanna Dance with Somebody",
       "Beat It"
      ],
      "c": 2,
      "s": "Whitney Houston I Wanna Dance with Somebody",
      "i": "Whitney Houston — «I Wanna Dance with Somebody».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "somebody"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Scorpions",
       "Bon Jovi",
       "Survivor",
       "Pet Shop Boys"
      ],
      "c": 2,
      "s": "Survivor Eye of the Tiger",
      "i": "Survivor — «Eye of the Tiger».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tiger"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Never Gonna Give You Up",
       "Radio Ga Ga",
       "Billie Jean",
       "White Wedding"
      ],
      "c": 1,
      "s": "Queen Radio Ga Ga",
      "i": "Queen — «Radio Ga Ga».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "radio"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Michael Jackson",
       "Kim Wilde",
       "Alphaville",
       "Tina Turner"
      ],
      "c": 0,
      "s": "Michael Jackson Smooth Criminal",
      "i": "Michael Jackson — «Smooth Criminal».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "criminal"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Karma Chameleon",
       "Thriller",
       "Every Breath You Take",
       "Smooth Criminal"
      ],
      "c": 0,
      "s": "Culture Club Karma Chameleon",
      "i": "Culture Club — «Karma Chameleon».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "chameleon"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "AC/DC",
       "Cyndi Lauper",
       "Kim Wilde",
       "Depeche Mode"
      ],
      "c": 2,
      "s": "Kim Wilde Kids in America",
      "i": "Kim Wilde — «Kids in America».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "america"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "What's Love Got to Do with It",
       "I Wanna Dance with Somebody",
       "Tainted Love",
       "Thriller"
      ],
      "c": 2,
      "s": "Soft Cell Tainted Love",
      "i": "Soft Cell — «Tainted Love».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tainted"
      ]
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Rick Astley",
       "George Michael",
       "Modern Talking",
       "Soft Cell"
      ],
      "c": 1,
      "s": "George Michael Careless Whisper",
      "i": "George Michael — «Careless Whisper».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "careless"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Last Christmas",
       "Still Loving You",
       "Beat It",
       "Livin' on a Prayer"
      ],
      "c": 3,
      "s": "Bon Jovi Livin' on a Prayer",
      "i": "Bon Jovi — «Livin' on a Prayer».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "prayer"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Cyndi Lauper",
       "Michael Jackson",
       "The Police",
       "Rick Astley"
      ],
      "c": 1,
      "s": "Michael Jackson Billie Jean",
      "i": "Michael Jackson — «Billie Jean».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "billie"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "You're My Heart, You're My Soul",
       "Money for Nothing",
       "Careless Whisper",
       "White Wedding"
      ],
      "c": 3,
      "s": "Billy Idol White Wedding",
      "i": "Billy Idol — «White Wedding».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "wedding"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Lionel Richie",
       "Eurythmics",
       "Madonna",
       "U2"
      ],
      "c": 3,
      "s": "U2 With or Without You",
      "i": "U2 — «With or Without You».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "without"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Smooth Criminal",
       "La Isla Bonita",
       "Thriller",
       "Girls Just Want to Have Fun"
      ],
      "c": 3,
      "s": "Cyndi Lauper Girls Just Want to Have Fun",
      "i": "Cyndi Lauper — «Girls Just Want to Have Fun».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "girls"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Phil Collins",
       "Whitney Houston",
       "Dire Straits",
       "Falco"
      ],
      "c": 0,
      "s": "Phil Collins In the Air Tonight",
      "i": "Phil Collins — «In the Air Tonight».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tonight"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "The Final Countdown",
       "Billie Jean",
       "Back in Black",
       "Every Breath You Take"
      ],
      "c": 2,
      "s": "AC/DC Back in Black",
      "i": "AC/DC — «Back in Black».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "black"
      ]
     }
    ]
   }
  ]
 },
 "mq_90s": {
  "title": "Хиты 90-х",
  "emoji": "💿",
  "desc": "4 раунда по 8 вопросов: мировые хиты 1990-х — гранж, эйфория, евродэнс и поп.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Backstreet Boys",
       "2 Unlimited",
       "2Pac",
       "Los del Río"
      ],
      "c": 3,
      "s": "Los del Río Macarena",
      "i": "Los del Río — «Macarena».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "macarena"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Wannabe",
       "Nothing Else Matters",
       "Song 2",
       "The Rhythm of the Night"
      ],
      "c": 0,
      "s": "Spice Girls Wannabe",
      "i": "Spice Girls — «Wannabe».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "wannabe"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Guns N' Roses",
       "La Bouche",
       "Scorpions",
       "Corona"
      ],
      "c": 1,
      "s": "La Bouche Be My Lover",
      "i": "La Bouche — «Be My Lover».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "lover"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Children",
       "Firestarter",
       "Sadeness",
       "You Oughta Know"
      ],
      "c": 0,
      "s": "Robert Miles Children",
      "i": "Robert Miles — «Children».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "children"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Britney Spears",
       "Guns N' Roses",
       "Ace of Base",
       "Sixpence None the Richer"
      ],
      "c": 1,
      "s": "Guns N' Roses November Rain",
      "i": "Guns N' Roses — «November Rain».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "november"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "I Want It That Way",
       "I Don't Want to Miss a Thing",
       "The Sign",
       "Blue (Da Ba Dee)"
      ],
      "c": 3,
      "s": "Eiffel 65 Blue (Da Ba Dee)",
      "i": "Eiffel 65 — «Blue (Da Ba Dee)».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "blue"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Aerosmith",
       "Soundgarden",
       "2 Unlimited",
       "Red Hot Chili Peppers"
      ],
      "c": 3,
      "s": "Red Hot Chili Peppers Under the Bridge",
      "i": "Red Hot Chili Peppers — «Under the Bridge».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "bridge"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Smells Like Teen Spirit",
       "Wonderwall",
       "I Want It That Way",
       "Wind of Change"
      ],
      "c": 3,
      "s": "Scorpions Wind of Change",
      "i": "Scorpions — «Wind of Change».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "change"
      ]
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Enigma",
       "R.E.M.",
       "Lenny Kravitz",
       "Coolio"
      ],
      "c": 3,
      "s": "Coolio Gangsta's Paradise",
      "i": "Coolio — «Gangsta's Paradise».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "gangstas"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Bitter Sweet Symphony",
       "My Heart Will Go On",
       "The Rhythm of the Night",
       "Smells Like Teen Spirit"
      ],
      "c": 2,
      "s": "Corona The Rhythm of the Night",
      "i": "Corona — «The Rhythm of the Night».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "rhythm"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "2 Unlimited",
       "Spice Girls",
       "Sixpence None the Richer",
       "Snap!"
      ],
      "c": 3,
      "s": "Snap! Rhythm Is a Dancer",
      "i": "Snap! — «Rhythm Is a Dancer».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "rhythm"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "What Is Love",
       "Blue (Da Ba Dee)",
       "Children",
       "Firestarter"
      ],
      "c": 0,
      "s": "Haddaway What Is Love",
      "i": "Haddaway — «What Is Love».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "what"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Oasis",
       "2 Unlimited",
       "Fugees",
       "Green Day"
      ],
      "c": 3,
      "s": "Green Day Basket Case",
      "i": "Green Day — «Basket Case».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "basket"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Wonderwall",
       "You Oughta Know",
       "Blue (Da Ba Dee)",
       "November Rain"
      ],
      "c": 1,
      "s": "Alanis Morissette You Oughta Know",
      "i": "Alanis Morissette — «You Oughta Know».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "oughta"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "La Bouche",
       "Scorpions",
       "Savage Garden",
       "Eiffel 65"
      ],
      "c": 2,
      "s": "Savage Garden Truly Madly Deeply",
      "i": "Savage Garden — «Truly Madly Deeply».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "deeply"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Wannabe",
       "I Don't Want to Miss a Thing",
       "Du Hast",
       "Bitter Sweet Symphony"
      ],
      "c": 1,
      "s": "Aerosmith I Don't Want to Miss a Thing",
      "i": "Aerosmith — «I Don't Want to Miss a Thing».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "thing"
      ]
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Snap!",
       "Nirvana",
       "Ace of Base",
       "Rammstein"
      ],
      "c": 3,
      "s": "Rammstein Du Hast",
      "i": "Rammstein — «Du Hast».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hast"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Alive",
       "No Limit",
       "I Don't Want to Miss a Thing",
       "Black Hole Sun"
      ],
      "c": 3,
      "s": "Soundgarden Black Hole Sun",
      "i": "Soundgarden — «Black Hole Sun».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "black"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Enigma",
       "2Pac",
       "Los del Río",
       "The Prodigy"
      ],
      "c": 3,
      "s": "The Prodigy Firestarter",
      "i": "The Prodigy — «Firestarter».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "firestarter"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "I Will Always Love You",
       "Man! I Feel Like a Woman!",
       "Wannabe",
       "I Don't Want to Miss a Thing"
      ],
      "c": 1,
      "s": "Shania Twain Man! I Feel Like a Woman!",
      "i": "Shania Twain — «Man! I Feel Like a Woman!».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "woman"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Whitney Houston",
       "2Pac",
       "Shania Twain",
       "Soundgarden"
      ],
      "c": 0,
      "s": "Whitney Houston I Will Always Love You",
      "i": "Whitney Houston — «I Will Always Love You».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "always"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Black Hole Sun",
       "Song 2",
       "Sadeness",
       "Bitter Sweet Symphony"
      ],
      "c": 3,
      "s": "The Verve Bitter Sweet Symphony",
      "i": "The Verve — «Bitter Sweet Symphony».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "symphony"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Mariah Carey",
       "TLC",
       "Fugees",
       "Ricky Martin"
      ],
      "c": 2,
      "s": "Fugees Killing Me Softly",
      "i": "Fugees — «Killing Me Softly».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "killing"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "...Baby One More Time",
       "Alive",
       "Basket Case",
       "My Heart Will Go On"
      ],
      "c": 3,
      "s": "Celine Dion My Heart Will Go On",
      "i": "Celine Dion — «My Heart Will Go On».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "heart"
      ]
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Spice Girls",
       "The Prodigy",
       "Whitney Houston",
       "Nirvana"
      ],
      "c": 3,
      "s": "Nirvana Smells Like Teen Spirit",
      "i": "Nirvana — «Smells Like Teen Spirit».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "smells"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Basket Case",
       "Be My Lover",
       "Creep",
       "Wonderwall"
      ],
      "c": 3,
      "s": "Oasis Wonderwall",
      "i": "Oasis — «Wonderwall».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "wonderwall"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Backstreet Boys",
       "Whitney Houston",
       "Radiohead",
       "Enigma"
      ],
      "c": 0,
      "s": "Backstreet Boys I Want It That Way",
      "i": "Backstreet Boys — «I Want It That Way».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "want"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Song 2",
       "Livin' la Vida Loca",
       "Sadeness",
       "Macarena"
      ],
      "c": 1,
      "s": "Ricky Martin Livin' la Vida Loca",
      "i": "Ricky Martin — «Livin' la Vida Loca».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "livin"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Green Day",
       "TLC",
       "Aerosmith",
       "Alanis Morissette"
      ],
      "c": 1,
      "s": "TLC No Scrubs",
      "i": "TLC — «No Scrubs».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "scrubs"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "No Scrubs",
       "Fly Away",
       "Wannabe",
       "Wind of Change"
      ],
      "c": 1,
      "s": "Lenny Kravitz Fly Away",
      "i": "Lenny Kravitz — «Fly Away».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "away"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ace of Base",
       "Fugees",
       "Corona",
       "Shania Twain"
      ],
      "c": 0,
      "s": "Ace of Base The Sign",
      "i": "Ace of Base — «The Sign».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "sign"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Hero",
       "Man! I Feel Like a Woman!",
       "Alive",
       "Killing Me Softly"
      ],
      "c": 2,
      "s": "Pearl Jam Alive",
      "i": "Pearl Jam — «Alive».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "alive"
      ]
     }
    ]
   }
  ]
 },
 "mq_00s": {
  "title": "Хиты 2000-х",
  "emoji": "📱",
  "desc": "4 раунда по 8 вопросов: мировые хиты нулевых.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Black Eyed Peas",
       "Rihanna",
       "Shakira",
       "Usher"
      ],
      "c": 0,
      "s": "Black Eyed Peas I Gotta Feeling",
      "i": "Black Eyed Peas — «I Gotta Feeling».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "feeling"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Dani California",
       "Clocks",
       "Umbrella",
       "I Gotta Feeling"
      ],
      "c": 1,
      "s": "Coldplay Clocks",
      "i": "Coldplay — «Clocks».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "clocks"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Amy Winehouse",
       "Katy Perry",
       "The Killers",
       "Beyoncé"
      ],
      "c": 3,
      "s": "Beyoncé Crazy in Love",
      "i": "Beyoncé — «Crazy in Love».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "crazy"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Toxic",
       "Cry Me a River",
       "How to Save a Life",
       "Dani California"
      ],
      "c": 2,
      "s": "The Fray How to Save a Life",
      "i": "The Fray — «How to Save a Life».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "save"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "50 Cent",
       "Eminem",
       "OutKast",
       "Franz Ferdinand"
      ],
      "c": 1,
      "s": "Eminem Without Me",
      "i": "Eminem — «Without Me».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "without"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Mr. Brightside",
       "Crazy",
       "I'm Yours",
       "Crazy in Love"
      ],
      "c": 0,
      "s": "The Killers Mr. Brightside",
      "i": "The Killers — «Mr. Brightside».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "brightside"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Maroon 5",
       "Kanye West",
       "Rihanna",
       "Shakira"
      ],
      "c": 0,
      "s": "Maroon 5 This Love",
      "i": "Maroon 5 — «This Love».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "this"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Single Ladies (Put a Ring on It)",
       "How to Save a Life",
       "How You Remind Me",
       "Boulevard of Broken Dreams"
      ],
      "c": 3,
      "s": "Green Day Boulevard of Broken Dreams",
      "i": "Green Day — «Boulevard of Broken Dreams».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "boulevard"
      ]
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Shakira",
       "Alicia Keys",
       "Gnarls Barkley",
       "Franz Ferdinand"
      ],
      "c": 2,
      "s": "Gnarls Barkley Crazy",
      "i": "Gnarls Barkley — «Crazy».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "crazy"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Seven Nation Army",
       "Toxic",
       "It's My Life",
       "Dani California"
      ],
      "c": 2,
      "s": "Bon Jovi It's My Life",
      "i": "Bon Jovi — «It's My Life».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "life"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "P!nk",
       "Evanescence",
       "Avril Lavigne",
       "50 Cent"
      ],
      "c": 1,
      "s": "Evanescence Bring Me to Life",
      "i": "Evanescence — «Bring Me to Life».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "bring"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Take Me Out",
       "Clocks",
       "Lose Yourself",
       "Numb"
      ],
      "c": 2,
      "s": "Eminem Lose Yourself",
      "i": "Eminem — «Lose Yourself».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "yourself"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Mika",
       "Gorillaz",
       "Linkin Park",
       "Bon Jovi"
      ],
      "c": 2,
      "s": "Linkin Park Numb",
      "i": "Linkin Park — «Numb».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "numb"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Dani California",
       "One More Time",
       "Cry Me a River",
       "In the End"
      ],
      "c": 2,
      "s": "Justin Timberlake Cry Me a River",
      "i": "Justin Timberlake — «Cry Me a River».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "river"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "The White Stripes",
       "Alicia Keys",
       "Eminem",
       "Kelly Clarkson"
      ],
      "c": 0,
      "s": "The White Stripes Seven Nation Army",
      "i": "The White Stripes — «Seven Nation Army».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "nation"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Gold Digger",
       "Bring Me to Life",
       "I Kissed a Girl",
       "Complicated"
      ],
      "c": 2,
      "s": "Katy Perry I Kissed a Girl",
      "i": "Katy Perry — «I Kissed a Girl».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "kissed"
      ]
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Beyoncé",
       "Avril Lavigne",
       "Katy Perry",
       "Daft Punk"
      ],
      "c": 1,
      "s": "Avril Lavigne Complicated",
      "i": "Avril Lavigne — «Complicated».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "complicated"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Supermassive Black Hole",
       "Feel Good Inc.",
       "Crazy",
       "Hey Ya!"
      ],
      "c": 3,
      "s": "OutKast Hey Ya!",
      "i": "OutKast — «Hey Ya!».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Shakira",
       "Justin Timberlake",
       "Green Day",
       "Muse"
      ],
      "c": 0,
      "s": "Shakira Hips Don't Lie",
      "i": "Shakira — «Hips Don't Lie».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hips"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Mr. Brightside",
       "One More Time",
       "Lose Yourself",
       "Fallin'"
      ],
      "c": 1,
      "s": "Daft Punk One More Time",
      "i": "Daft Punk — «One More Time».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "more"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Gorillaz",
       "Coldplay",
       "Nickelback",
       "Gnarls Barkley"
      ],
      "c": 2,
      "s": "Nickelback How You Remind Me",
      "i": "Nickelback — «How You Remind Me».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "remind"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Where Is the Love?",
       "Single Ladies (Put a Ring on It)",
       "Clocks",
       "Feel Good Inc."
      ],
      "c": 0,
      "s": "Black Eyed Peas Where Is the Love?",
      "i": "Black Eyed Peas — «Where Is the Love?».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "where"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "The Killers",
       "Kanye West",
       "Coldplay",
       "Jason Mraz"
      ],
      "c": 2,
      "s": "Coldplay Yellow",
      "i": "Coldplay — «Yellow».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "yellow"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Without Me",
       "Fallin'",
       "I'm Yours",
       "This Love"
      ],
      "c": 1,
      "s": "Alicia Keys Fallin'",
      "i": "Alicia Keys — «Fallin'».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "fallin"
      ]
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "P!nk",
       "The White Stripes",
       "Red Hot Chili Peppers",
       "Usher"
      ],
      "c": 3,
      "s": "Usher Yeah!",
      "i": "Usher — «Yeah!».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "yeah"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Single Ladies (Put a Ring on It)",
       "Grace Kelly",
       "I Kissed a Girl",
       "Bring Me to Life"
      ],
      "c": 0,
      "s": "Beyoncé Single Ladies (Put a Ring on It)",
      "i": "Beyoncé — «Single Ladies (Put a Ring on It)».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "single"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Daft Punk",
       "Kelly Clarkson",
       "Franz Ferdinand",
       "Jason Mraz"
      ],
      "c": 3,
      "s": "Jason Mraz I'm Yours",
      "i": "Jason Mraz — «I'm Yours».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "yours"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "So What",
       "In da Club",
       "Dani California",
       "Poker Face"
      ],
      "c": 3,
      "s": "Lady Gaga Poker Face",
      "i": "Lady Gaga — «Poker Face».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "poker"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Black Eyed Peas",
       "Lady Gaga",
       "Rihanna",
       "Muse"
      ],
      "c": 2,
      "s": "Rihanna Umbrella",
      "i": "Rihanna — «Umbrella».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "umbrella"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Lose Yourself",
       "Toxic",
       "Poker Face",
       "How You Remind Me"
      ],
      "c": 1,
      "s": "Britney Spears Toxic",
      "i": "Britney Spears — «Toxic».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "toxic"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Jason Mraz",
       "Coldplay",
       "Amy Winehouse",
       "Kelly Clarkson"
      ],
      "c": 2,
      "s": "Amy Winehouse Rehab",
      "i": "Amy Winehouse — «Rehab».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "rehab"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Yeah!",
       "Take Me Out",
       "It's My Life",
       "Crazy in Love"
      ],
      "c": 1,
      "s": "Franz Ferdinand Take Me Out",
      "i": "Franz Ferdinand — «Take Me Out».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "take"
      ]
     }
    ]
   }
  ]
 },
 "mq_10s": {
  "title": "Хиты 2010-х",
  "emoji": "🎧",
  "desc": "4 раунда по 8 вопросов: мировые хиты 2010-х.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Post Malone",
       "Imagine Dragons",
       "Sam Smith",
       "Lorde"
      ],
      "c": 0,
      "s": "Post Malone Circles",
      "i": "Post Malone — «Circles».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "circles"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Somebody That I Used to Know",
       "New Rules",
       "Gangnam Style",
       "What Makes You Beautiful"
      ],
      "c": 1,
      "s": "Dua Lipa New Rules",
      "i": "Dua Lipa — «New Rules».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "rules"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Cardi B",
       "Sam Smith",
       "Shawn Mendes",
       "Gotye"
      ],
      "c": 2,
      "s": "Shawn Mendes Treat You Better",
      "i": "Shawn Mendes — «Treat You Better».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "better"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Call Me Maybe",
       "Treat You Better",
       "Lean On",
       "HUMBLE."
      ],
      "c": 0,
      "s": "Carly Rae Jepsen Call Me Maybe",
      "i": "Carly Rae Jepsen — «Call Me Maybe».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "maybe"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Justin Bieber",
       "Sia",
       "Pharrell Williams",
       "Calvin Harris"
      ],
      "c": 3,
      "s": "Calvin Harris This Is What You Came For",
      "i": "Calvin Harris — «This Is What You Came For».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "this"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "What Makes You Beautiful",
       "Roar",
       "Call Me Maybe",
       "Rolling in the Deep"
      ],
      "c": 0,
      "s": "One Direction What Makes You Beautiful",
      "i": "One Direction — «What Makes You Beautiful».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beautiful"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Avicii",
       "Major Lazer",
       "Sia",
       "fun."
      ],
      "c": 0,
      "s": "Avicii Wake Me Up",
      "i": "Avicii — «Wake Me Up».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "wake"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Diamonds",
       "Believer",
       "Shake It Off",
       "Royals"
      ],
      "c": 3,
      "s": "Lorde Royals",
      "i": "Lorde — «Royals».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "royals"
      ]
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ariana Grande",
       "Ed Sheeran",
       "Taylor Swift",
       "Billie Eilish"
      ],
      "c": 1,
      "s": "Ed Sheeran Shape of You",
      "i": "Ed Sheeran — «Shape of You».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shape"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "New Rules",
       "Roar",
       "Stay with Me",
       "Diamonds"
      ],
      "c": 2,
      "s": "Sam Smith Stay with Me",
      "i": "Sam Smith — «Stay with Me».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "stay"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Gotye",
       "Luis Fonsi",
       "Imagine Dragons",
       "Billie Eilish"
      ],
      "c": 1,
      "s": "Luis Fonsi Despacito",
      "i": "Luis Fonsi — «Despacito».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "despacito"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Chandelier",
       "Rolling in the Deep",
       "HUMBLE.",
       "We Found Love"
      ],
      "c": 3,
      "s": "Rihanna We Found Love",
      "i": "Rihanna — «We Found Love».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "found"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Dua Lipa",
       "Ariana Grande",
       "Taylor Swift",
       "Kendrick Lamar"
      ],
      "c": 1,
      "s": "Ariana Grande 7 rings",
      "i": "Ariana Grande — «7 rings».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "rings"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "New Rules",
       "Happy",
       "Shake It Off",
       "Radioactive"
      ],
      "c": 2,
      "s": "Taylor Swift Shake It Off",
      "i": "Taylor Swift — «Shake It Off».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shake"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Billie Eilish",
       "Taylor Swift",
       "Justin Bieber",
       "Kendrick Lamar"
      ],
      "c": 0,
      "s": "Billie Eilish bad guy",
      "i": "Billie Eilish — «bad guy».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Rolling in the Deep",
       "Shake It Off",
       "Circles",
       "I Like It"
      ],
      "c": 0,
      "s": "Adele Rolling in the Deep",
      "i": "Adele — «Rolling in the Deep».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "rolling"
      ]
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Imagine Dragons",
       "Rihanna",
       "fun.",
       "Pharrell Williams"
      ],
      "c": 2,
      "s": "fun. We Are Young",
      "i": "fun. — «We Are Young».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "young"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Havana",
       "Radioactive",
       "Hotline Bling",
       "Uptown Funk"
      ],
      "c": 2,
      "s": "Drake Hotline Bling",
      "i": "Drake — «Hotline Bling».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hotline"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ed Sheeran",
       "Drake",
       "Daft Punk",
       "Carly Rae Jepsen"
      ],
      "c": 0,
      "s": "Ed Sheeran Thinking Out Loud",
      "i": "Ed Sheeran — «Thinking Out Loud».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "thinking"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Call Me Maybe",
       "Blinding Lights",
       "We Found Love",
       "HUMBLE."
      ],
      "c": 3,
      "s": "Kendrick Lamar HUMBLE.",
      "i": "Kendrick Lamar — «HUMBLE.».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "humble"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Camila Cabello",
       "PSY",
       "Lil Nas X",
       "Katy Perry"
      ],
      "c": 1,
      "s": "PSY Gangnam Style",
      "i": "PSY — «Gangnam Style».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "gangnam"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Old Town Road",
       "Can't Hold Us",
       "Roar",
       "Thinking Out Loud"
      ],
      "c": 2,
      "s": "Katy Perry Roar",
      "i": "Katy Perry — «Roar».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "roar"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Lil Nas X",
       "Post Malone",
       "Drake",
       "Justin Bieber"
      ],
      "c": 0,
      "s": "Lil Nas X Old Town Road",
      "i": "Lil Nas X — «Old Town Road».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "town"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Thinking Out Loud",
       "We Found Love",
       "Sugar",
       "Radioactive"
      ],
      "c": 3,
      "s": "Imagine Dragons Radioactive",
      "i": "Imagine Dragons — «Radioactive».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "radioactive"
      ]
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Daft Punk",
       "One Direction",
       "Post Malone",
       "Lorde"
      ],
      "c": 0,
      "s": "Daft Punk Get Lucky",
      "i": "Daft Punk — «Get Lucky».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "lucky"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Thinking Out Loud",
       "We Are Young",
       "Diamonds",
       "Roar"
      ],
      "c": 2,
      "s": "Rihanna Diamonds",
      "i": "Rihanna — «Diamonds».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "diamonds"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ed Sheeran",
       "Ariana Grande",
       "One Direction",
       "Major Lazer"
      ],
      "c": 3,
      "s": "Major Lazer Lean On",
      "i": "Major Lazer — «Lean On».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "lean"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Can't Hold Us",
       "Havana",
       "This Is What You Came For",
       "Royals"
      ],
      "c": 0,
      "s": "Macklemore & Ryan Lewis Can't Hold Us",
      "i": "Macklemore & Ryan Lewis — «Can't Hold Us».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "cant"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Drake",
       "Cardi B",
       "One Direction",
       "PSY"
      ],
      "c": 1,
      "s": "Cardi B I Like It",
      "i": "Cardi B — «I Like It».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "like"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Chandelier",
       "This Is What You Came For",
       "Someone Like You",
       "Stay with Me"
      ],
      "c": 0,
      "s": "Sia Chandelier",
      "i": "Sia — «Chandelier».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "chandelier"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Lil Nas X",
       "The Weeknd",
       "Drake",
       "One Direction"
      ],
      "c": 1,
      "s": "The Weeknd Blinding Lights",
      "i": "The Weeknd — «Blinding Lights».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "blinding"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "We Found Love",
       "Circles",
       "Someone Like You",
       "Shape of You"
      ],
      "c": 2,
      "s": "Adele Someone Like You",
      "i": "Adele — «Someone Like You».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "someone"
      ]
     }
    ]
   }
  ]
 },
 "mq_rock": {
  "title": "Русский рок",
  "emoji": "🎸",
  "desc": "4 раунда по 8 вопросов: от легенд 80-х до рока нулевых.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Алиса",
       "Сплин",
       "Король и Шут",
       "Мумий Тролль"
      ],
      "c": 0,
      "s": "Алиса Трасса Е-95",
      "i": "Алиса — «Трасса Е-95».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Половинка",
       "Перемен",
       "Лирика",
       "Поворот"
      ],
      "c": 3,
      "s": "Машина времени Поворот",
      "i": "Машина времени — «Поворот».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Кино",
       "ДДТ",
       "Агата Кристи",
       "Би-2"
      ],
      "c": 1,
      "s": "ДДТ Что такое осень",
      "i": "ДДТ — «Что такое осень».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Лирика",
       "Родина",
       "Утекай",
       "Хочешь?"
      ],
      "c": 3,
      "s": "Земфира Хочешь?",
      "i": "Земфира — «Хочешь?».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Наутилус Помпилиус",
       "Кино",
       "Ленинград",
       "Агата Кристи"
      ],
      "c": 2,
      "s": "Ленинград Экспонат",
      "i": "Ленинград — «Экспонат».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Аргентина-Ямайка 5:0",
       "Комбат",
       "Владивосток 2000",
       "Хочешь?"
      ],
      "c": 0,
      "s": "Чайф Аргентина-Ямайка 5:0",
      "i": "Чайф — «Аргентина-Ямайка 5:0».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Би-2",
       "Сектор Газа",
       "Машина времени",
       "Агата Кристи"
      ],
      "c": 1,
      "s": "Сектор Газа Лирика",
      "i": "Сектор Газа — «Лирика».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Районы-кварталы",
       "Половинка",
       "Не со мной",
       "Звезда по имени Солнце"
      ],
      "c": 0,
      "s": "Звери Районы-кварталы",
      "i": "Звери — «Районы-кварталы».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Агата Кристи",
       "Чайф",
       "Сектор Газа",
       "Наутилус Помпилиус"
      ],
      "c": 1,
      "s": "Чайф Не со мной",
      "i": "Чайф — «Не со мной».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Трасса Е-95",
       "Аргентина-Ямайка 5:0",
       "Как на войне",
       "Кукушка"
      ],
      "c": 2,
      "s": "Агата Кристи Как на войне",
      "i": "Агата Кристи — «Как на войне».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Алиса",
       "Сектор Газа",
       "Би-2",
       "Машина времени"
      ],
      "c": 2,
      "s": "Би-2 Мой рок-н-ролл",
      "i": "Би-2 — «Мой рок-н-ролл».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Всё идёт по плану",
       "Кукла колдуна",
       "Группа крови",
       "Перемен"
      ],
      "c": 0,
      "s": "Гражданская оборона Всё идёт по плану",
      "i": "Гражданская оборона — «Всё идёт по плану».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ленинград",
       "Ночные снайперы",
       "Алиса",
       "Звери"
      ],
      "c": 1,
      "s": "Ночные снайперы 31 весна",
      "i": "Ночные снайперы — «31 весна».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Искала",
       "Герой асфальта",
       "Комбат",
       "Что такое осень"
      ],
      "c": 1,
      "s": "Ария Герой асфальта",
      "i": "Ария — «Герой асфальта».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ленинград",
       "Би-2",
       "Кино",
       "Мумий Тролль"
      ],
      "c": 2,
      "s": "Кино Кукушка",
      "i": "Кино — «Кукушка».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "За тех, кто в море",
       "Что такое осень",
       "Половинка",
       "Утекай"
      ],
      "c": 0,
      "s": "Машина времени За тех, кто в море",
      "i": "Машина времени — «За тех, кто в море».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "ДДТ",
       "Ночные снайперы",
       "Алиса",
       "Агата Кристи"
      ],
      "c": 0,
      "s": "ДДТ Родина",
      "i": "ДДТ — «Родина».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Опиум для никого",
       "За тех, кто в море",
       "Я хочу быть с тобой",
       "Что такое осень"
      ],
      "c": 2,
      "s": "Наутилус Помпилиус Я хочу быть с тобой",
      "i": "Наутилус Помпилиус — «Я хочу быть с тобой».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Би-2",
       "Сплин",
       "Гражданская оборона",
       "Земфира"
      ],
      "c": 0,
      "s": "Би-2 Полковнику никто не пишет",
      "i": "Би-2 — «Полковнику никто не пишет».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Лирика",
       "Кукушка",
       "Скованные одной цепью",
       "Всё идёт по плану"
      ],
      "c": 2,
      "s": "Наутилус Помпилиус Скованные одной цепью",
      "i": "Наутилус Помпилиус — «Скованные одной цепью».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Кино",
       "Ария",
       "Король и Шут",
       "Би-2"
      ],
      "c": 0,
      "s": "Кино Группа крови",
      "i": "Кино — «Группа крови».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Районы-кварталы",
       "Лесник",
       "Полковнику никто не пишет",
       "Утекай"
      ],
      "c": 1,
      "s": "Король и Шут Лесник",
      "i": "Король и Шут — «Лесник».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Звери",
       "Ночные снайперы",
       "Земфира",
       "Ленинград"
      ],
      "c": 2,
      "s": "Земфира Прости меня моя любовь",
      "i": "Земфира — «Прости меня моя любовь».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Небо славян",
       "Поворот",
       "Комбат",
       "Прости меня моя любовь"
      ],
      "c": 2,
      "s": "Любэ Комбат",
      "i": "Любэ — «Комбат».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ночные снайперы",
       "Звери",
       "Пикник",
       "Земфира"
      ],
      "c": 3,
      "s": "Земфира Искала",
      "i": "Земфира — «Искала».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Орбит без сахара",
       "До скорой встречи",
       "Половинка",
       "Прости меня моя любовь"
      ],
      "c": 0,
      "s": "Сплин Орбит без сахара",
      "i": "Сплин — «Орбит без сахара».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Кино",
       "Мумий Тролль",
       "Наутилус Помпилиус",
       "Пикник"
      ],
      "c": 2,
      "s": "Наутилус Помпилиус Крылья",
      "i": "Наутилус Помпилиус — «Крылья».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Аргентина-Ямайка 5:0",
       "Я хочу быть с тобой",
       "Кукла колдуна",
       "Половинка"
      ],
      "c": 2,
      "s": "Король и Шут Кукла колдуна",
      "i": "Король и Шут — «Кукла колдуна».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Пикник",
       "Земфира",
       "Ленинград",
       "Би-2"
      ],
      "c": 0,
      "s": "Пикник Иероглиф",
      "i": "Пикник — «Иероглиф».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Герой асфальта",
       "Экспонат",
       "Родина",
       "Выхода нет"
      ],
      "c": 3,
      "s": "Сплин Выхода нет",
      "i": "Сплин — «Выхода нет».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Алиса",
       "ДДТ",
       "Звери",
       "Любэ"
      ],
      "c": 2,
      "s": "Звери До скорой встречи",
      "i": "Звери — «До скорой встречи».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Утекай",
       "Я хочу быть с тобой",
       "Опиум для никого",
       "Районы-кварталы"
      ],
      "c": 2,
      "s": "Агата Кристи Опиум для никого",
      "i": "Агата Кристи — «Опиум для никого».",
      "tm": 25,
      "rv": 9
     }
    ]
   }
  ]
 },
 "mq_pop": {
  "title": "Русский поп",
  "emoji": "🎤",
  "desc": "4 раунда по 8 вопросов: от Пугачёвой до Zivert.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Игорь Николаев",
       "Ани Лорак",
       "Лолита",
       "Ласковый май"
      ],
      "c": 2,
      "s": "Лолита На лунной дорожке",
      "i": "Лолита — «На лунной дорожке».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Beverly Hills",
       "Спектакль окончен",
       "Твои глаза",
       "Мама Люба"
      ],
      "c": 0,
      "s": "Zivert Beverly Hills",
      "i": "Zivert — «Beverly Hills».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beverly"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Иванушки International",
       "Полина Гагарина",
       "Верка Сердючка",
       "Валерий Меладзе"
      ],
      "c": 2,
      "s": "Верка Сердючка Всё будет хорошо",
      "i": "Верка Сердючка — «Всё будет хорошо».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Арлекино",
       "Угонщица",
       "Нажми на кнопку",
       "Беспечный ангел"
      ],
      "c": 2,
      "s": "Технология Нажми на кнопку",
      "i": "Технология — «Нажми на кнопку».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "t.A.T.u.",
       "Serebro",
       "Hi-Fi",
       "Loboda"
      ],
      "c": 0,
      "s": "t.A.T.u. Нас не догонят",
      "i": "t.A.T.u. — «Нас не догонят».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Малыши",
       "Жёлтые тюльпаны",
       "Я сошла с ума",
       "Сэра"
      ],
      "c": 0,
      "s": "Дискотека Авария Малыши",
      "i": "Дискотека Авария — «Малыши».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ани Лорак",
       "Градусы",
       "Валерий Меладзе",
       "Алла Пугачёва"
      ],
      "c": 0,
      "s": "Ани Лорак Солнце",
      "i": "Ани Лорак — «Солнце».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Кукушка",
       "Выпьем за любовь",
       "Спектакль окончен",
       "Крошка моя"
      ],
      "c": 3,
      "s": "Руки Вверх! Крошка моя",
      "i": "Руки Вверх! — «Крошка моя».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Наташа Королёва",
       "Валерия",
       "Дмитрий Маликов",
       "Валерий Меладзе"
      ],
      "c": 1,
      "s": "Валерия Часики",
      "i": "Валерия — «Часики».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Сэра",
       "Крошка моя",
       "Я ночной хулиган",
       "Мама Люба"
      ],
      "c": 2,
      "s": "Дима Билан Я ночной хулиган",
      "i": "Дима Билан — «Я ночной хулиган».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "t.A.T.u.",
       "Zivert",
       "Loboda",
       "Serebro"
      ],
      "c": 0,
      "s": "t.A.T.u. Я сошла с ума",
      "i": "t.A.T.u. — «Я сошла с ума».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Арлекино",
       "Твои глаза",
       "Пей пиво",
       "Сэра"
      ],
      "c": 0,
      "s": "Алла Пугачёва Арлекино",
      "i": "Алла Пугачёва — «Арлекино».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Глюкоза",
       "Мираж",
       "Ирина Аллегрова",
       "Валерий Меладзе"
      ],
      "c": 2,
      "s": "Ирина Аллегрова Угонщица",
      "i": "Ирина Аллегрова — «Угонщица».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Song #1",
       "Life",
       "Нажми на кнопку",
       "Я сошла с ума"
      ],
      "c": 1,
      "s": "Zivert Life",
      "i": "Zivert — «Life».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "life"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "t.A.T.u.",
       "Hi-Fi",
       "Artik & Asti",
       "Zivert"
      ],
      "c": 1,
      "s": "Hi-Fi Беспечный ангел",
      "i": "Hi-Fi — «Беспечный ангел».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Беспечный ангел",
       "Сэра",
       "Кукла",
       "Седая ночь"
      ],
      "c": 1,
      "s": "Валерий Меладзе Сэра",
      "i": "Валерий Меладзе — «Сэра».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Наташа Королёва",
       "Ёлка",
       "Юрий Шатунов",
       "Полина Гагарина"
      ],
      "c": 2,
      "s": "Юрий Шатунов Седая ночь",
      "i": "Юрий Шатунов — «Седая ночь».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Сэра",
       "Грустный дэнс",
       "Нажми на кнопку",
       "Прованс"
      ],
      "c": 1,
      "s": "Artik & Asti Грустный дэнс",
      "i": "Artik & Asti — «Грустный дэнс».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Наташа Королёва",
       "Иванушки International",
       "Филипп Киркоров",
       "Дискотека Авария"
      ],
      "c": 3,
      "s": "Дискотека Авария Пей пиво",
      "i": "Дискотека Авария — «Пей пиво».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Миллион алых роз",
       "Малыши",
       "Седая ночь",
       "Цвет настроения синий"
      ],
      "c": 3,
      "s": "Филипп Киркоров Цвет настроения синий",
      "i": "Филипп Киркоров — «Цвет настроения синий».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ёлка",
       "Ани Лорак",
       "Макс Барских",
       "Филипп Киркоров"
      ],
      "c": 2,
      "s": "Макс Барских Туманы",
      "i": "Макс Барских — «Туманы».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "На лунной дорожке",
       "Арлекино",
       "Прованс",
       "Голая"
      ],
      "c": 2,
      "s": "Ёлка Прованс",
      "i": "Ёлка — «Прованс».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Верка Сердючка",
       "Иванушки International",
       "Ласковый май",
       "Дима Билан"
      ],
      "c": 3,
      "s": "Дима Билан Never Let You Go",
      "i": "Дима Билан — «Never Let You Go».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "never"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Солнце",
       "Туманы",
       "Выпьем за любовь",
       "Кукушка"
      ],
      "c": 2,
      "s": "Игорь Николаев Выпьем за любовь",
      "i": "Игорь Николаев — «Выпьем за любовь».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Иванушки International",
       "Технология",
       "Ласковый май",
       "Валерия"
      ],
      "c": 2,
      "s": "Ласковый май Белые розы",
      "i": "Ласковый май — «Белые розы».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Грустный дэнс",
       "Седая ночь",
       "Цвет настроения синий",
       "Музыка нас связала"
      ],
      "c": 3,
      "s": "Мираж Музыка нас связала",
      "i": "Мираж — «Музыка нас связала».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ласковый май",
       "Верка Сердючка",
       "Полина Гагарина",
       "Дискотека Авария"
      ],
      "c": 2,
      "s": "Полина Гагарина Спектакль окончен",
      "i": "Полина Гагарина — «Спектакль окончен».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Беспечный ангел",
       "Всё будет хорошо",
       "Твои глаза",
       "18 мне уже"
      ],
      "c": 3,
      "s": "Руки Вверх! 18 мне уже",
      "i": "Руки Вверх! — «18 мне уже».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Loboda",
       "Serebro",
       "t.A.T.u.",
       "Artik & Asti"
      ],
      "c": 0,
      "s": "Loboda Твои глаза",
      "i": "Loboda — «Твои глаза».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Голая",
       "Музыка нас связала",
       "Часики",
       "Жёлтые тюльпаны"
      ],
      "c": 0,
      "s": "Градусы Голая",
      "i": "Градусы — «Голая».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Иванушки International",
       "Руки Вверх!",
       "Лолита",
       "Ёлка"
      ],
      "c": 0,
      "s": "Иванушки International Кукла",
      "i": "Иванушки International — «Кукла».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Невеста",
       "Прованс",
       "Мама Люба",
       "Солнце"
      ],
      "c": 0,
      "s": "Глюкоза Невеста",
      "i": "Глюкоза — «Невеста».",
      "tm": 25,
      "rv": 9
     }
    ]
   }
  ]
 },
 "mq_rap": {
  "title": "Рэп и хип-хоп",
  "emoji": "🎙️",
  "desc": "4 раунда по 8 вопросов: русский рэп и хип-хоп от нулевых до сегодня.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ноггано",
       "Мот",
       "Серёга",
       "Скриптонит"
      ],
      "c": 2,
      "s": "Серёга Чёрный бумер",
      "i": "Серёга — «Чёрный бумер».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Minor",
       "Ice Baby",
       "Cadillac",
       "Captain"
      ],
      "c": 1,
      "s": "Guf Ice Baby",
      "i": "Guf — «Ice Baby».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "baby"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Тима Белорусских",
       "Каста",
       "Макс Корж",
       "Miyagi & Эндшпиль"
      ],
      "c": 3,
      "s": "Miyagi & Эндшпиль Minor",
      "i": "Miyagi & Эндшпиль — «Minor».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "minor"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Мокрые кроссы",
       "Я русский",
       "Новая Мерседес",
       "Улыбайте меня"
      ],
      "c": 1,
      "s": "Ноггано Я русский",
      "i": "Ноггано — «Я русский».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Баста",
       "Ноггано",
       "Мот",
       "Каста"
      ],
      "c": 0,
      "s": "Баста Выпускной (Медлячок)",
      "i": "Баста — «Выпускной (Медлячок)».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Новая Мерседес",
       "Капли",
       "Где нас нет",
       "Минимал"
      ],
      "c": 2,
      "s": "Oxxxymiron Где нас нет",
      "i": "Oxxxymiron — «Где нас нет».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Face",
       "Oxxxymiron",
       "Noize MC",
       "Morgenshtern"
      ],
      "c": 2,
      "s": "Noize MC Жвачка",
      "i": "Noize MC — «Жвачка».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Город под подошвой",
       "Малый повзрослел",
       "Мокрые кроссы",
       "Минимал"
      ],
      "c": 3,
      "s": "Элджей Минимал",
      "i": "Элджей — «Минимал».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Монеточка",
       "Баста",
       "Мот",
       "Макс Корж"
      ],
      "c": 1,
      "s": "Баста Сансара",
      "i": "Баста — «Сансара».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Моя игра",
       "Комета",
       "Каждый раз",
       "Новая Мерседес"
      ],
      "c": 2,
      "s": "Монеточка Каждый раз",
      "i": "Монеточка — «Каждый раз».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Каста",
       "Макс Корж",
       "Монеточка",
       "Тима Белорусских"
      ],
      "c": 0,
      "s": "Каста Вокруг шум",
      "i": "Каста — «Вокруг шум».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Captain",
       "Cadillac",
       "90",
       "Minor"
      ],
      "c": 2,
      "s": "Монеточка 90",
      "i": "Монеточка — «90».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Серёга",
       "Элджей",
       "Баста",
       "Miyagi & Эндшпиль"
      ],
      "c": 1,
      "s": "Элджей Sayonara детка",
      "i": "Элджей — «Sayonara детка».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Чёрный бумер",
       "Выпускной (Медлячок)",
       "Хлопья летят наверх",
       "Город под подошвой"
      ],
      "c": 2,
      "s": "Feduk Хлопья летят наверх",
      "i": "Feduk — «Хлопья летят наверх».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Guf",
       "Jony",
       "Oxxxymiron",
       "Face"
      ],
      "c": 3,
      "s": "Face Юморист",
      "i": "Face — «Юморист».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Каждый раз",
       "Жить в кайф",
       "Устрой дестрой",
       "Где нас нет"
      ],
      "c": 1,
      "s": "Макс Корж Жить в кайф",
      "i": "Макс Корж — «Жить в кайф».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Jah Khalib",
       "Guf",
       "Morgenshtern",
       "Jony"
      ],
      "c": 2,
      "s": "Morgenshtern Cadillac",
      "i": "Morgenshtern — «Cadillac».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "cadillac"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Жвачка",
       "Сансара",
       "Улыбайте меня",
       "Это любовь"
      ],
      "c": 2,
      "s": "T-Fest Улыбайте меня",
      "i": "T-Fest — «Улыбайте меня».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "T-Fest",
       "Noize MC",
       "Feduk",
       "Oxxxymiron"
      ],
      "c": 1,
      "s": "Noize MC Устрой дестрой",
      "i": "Noize MC — «Устрой дестрой».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Комета",
       "Улыбайте меня",
       "Небо поможет нам",
       "Лейла"
      ],
      "c": 3,
      "s": "Jah Khalib Лейла",
      "i": "Jah Khalib — «Лейла».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Oxxxymiron",
       "Morgenshtern",
       "Jony",
       "Noize MC"
      ],
      "c": 1,
      "s": "Morgenshtern Новая Мерседес",
      "i": "Morgenshtern — «Новая Мерседес».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Ice Baby",
       "90",
       "Captain",
       "Cadillac"
      ],
      "c": 2,
      "s": "Miyagi & Эндшпиль Captain",
      "i": "Miyagi & Эндшпиль — «Captain».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "captain"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Каста",
       "Miyagi & Эндшпиль",
       "Ноггано",
       "Макс Корж"
      ],
      "c": 3,
      "s": "Макс Корж Мотылёк",
      "i": "Макс Корж — «Мотылёк».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Моя игра",
       "Хлопья летят наверх",
       "Положение",
       "Где нас нет"
      ],
      "c": 2,
      "s": "Скриптонит Положение",
      "i": "Скриптонит — «Положение».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Jony",
       "Feduk",
       "Morgenshtern",
       "Face"
      ],
      "c": 0,
      "s": "Jony Комета",
      "i": "Jony — «Комета».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Небо поможет нам",
       "Это любовь",
       "Юморист",
       "Мотылёк"
      ],
      "c": 1,
      "s": "Скриптонит Это любовь",
      "i": "Скриптонит — «Это любовь».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Серёга",
       "Монеточка",
       "Баста",
       "Скриптонит"
      ],
      "c": 2,
      "s": "Баста Моя игра",
      "i": "Баста — «Моя игра».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Город под подошвой",
       "Каждый раз",
       "Выпускной (Медлячок)",
       "Небо поможет нам"
      ],
      "c": 3,
      "s": "Макс Корж Небо поможет нам",
      "i": "Макс Корж — «Небо поможет нам».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Макс Корж",
       "Мот",
       "Каста",
       "Miyagi & Эндшпиль"
      ],
      "c": 0,
      "s": "Макс Корж Малый повзрослел",
      "i": "Макс Корж — «Малый повзрослел».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Я русский",
       "Город под подошвой",
       "Сансара",
       "Устрой дестрой"
      ],
      "c": 1,
      "s": "Oxxxymiron Город под подошвой",
      "i": "Oxxxymiron — «Город под подошвой».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ноггано",
       "Элджей",
       "Тима Белорусских",
       "Серёга"
      ],
      "c": 2,
      "s": "Тима Белорусских Мокрые кроссы",
      "i": "Тима Белорусских — «Мокрые кроссы».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Юморист",
       "Небо поможет нам",
       "Капли",
       "Я русский"
      ],
      "c": 2,
      "s": "Мот Капли",
      "i": "Мот — «Капли».",
      "tm": 25,
      "rv": 9
     }
    ]
   }
  ]
 },
 "mq_est": {
  "title": "Эстрада и шансон",
  "emoji": "🪕",
  "desc": "4 раунда по 8 вопросов: советская эстрада, песни из кино и мультфильмов, шансон и хиты 90-х.",
  "rounds": [
   {
    "title": "Разогрев",
    "desc": "Узнайте песни по отрывкам. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Татьяна Буланова",
       "Алсу",
       "Лев Лещенко",
       "Александр Буйнов"
      ],
      "c": 2,
      "s": "Лев Лещенко День Победы",
      "i": "Лев Лещенко — «День Победы».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Лаванда",
       "Кольщик",
       "Зимний сад",
       "Песня о зайцах"
      ],
      "c": 1,
      "s": "Михаил Круг Кольщик",
      "i": "Михаил Круг — «Кольщик».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Любовь Успенская",
       "Николай Носков",
       "Иосиф Кобзон",
       "Людмила Гурченко"
      ],
      "c": 0,
      "s": "Любовь Успенская Кабриолет",
      "i": "Любовь Успенская — «Кабриолет».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Всё для тебя",
       "Курю",
       "Зима-холода",
       "Эскадрон"
      ],
      "c": 3,
      "s": "Олег Газманов Эскадрон",
      "i": "Олег Газманов — «Эскадрон».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Валерий Меладзе",
       "Алсу",
       "Михаил Круг",
       "Лариса Долина"
      ],
      "c": 0,
      "s": "Валерий Меладзе Небеса",
      "i": "Валерий Меладзе — «Небеса».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Берега",
       "Остров невезения",
       "Как же так",
       "Вальс-бостон"
      ],
      "c": 1,
      "s": "Андрей Миронов Остров невезения",
      "i": "Андрей Миронов — «Остров невезения».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Андрей Губин",
       "Лариса Долина",
       "Александр Малинин",
       "Алсу"
      ],
      "c": 1,
      "s": "Лариса Долина Погода в доме",
      "i": "Лариса Долина — «Погода в доме».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Широка река",
       "Надежда",
       "День Победы",
       "Песня о зайцах"
      ],
      "c": 0,
      "s": "Надежда Кадышева Широка река",
      "i": "Надежда Кадышева — «Широка река».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Хит-парад",
    "desc": "Хиты, которые знают все. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Юрий Антонов",
       "Катя Лель",
       "Александр Буйнов",
       "Лариса Долина"
      ],
      "c": 0,
      "s": "Юрий Антонов Не говорите мне прощай",
      "i": "Юрий Антонов — «Не говорите мне прощай».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Берега",
       "Зимний сад",
       "Погода в доме",
       "Город, которого нет"
      ],
      "c": 1,
      "s": "Алексей Глызин Зимний сад",
      "i": "Алексей Глызин — «Зимний сад».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Игорь Корнелюк",
       "Эдуард Хиль",
       "Юрий Никулин",
       "Юрий Антонов"
      ],
      "c": 2,
      "s": "Юрий Никулин Песня о зайцах",
      "i": "Юрий Никулин — «Песня о зайцах».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Погода в доме",
       "Кабы не было зимы",
       "Лаванда",
       "Скрипач на крыше"
      ],
      "c": 3,
      "s": "Игорь Саруханов Скрипач на крыше",
      "i": "Игорь Саруханов — «Скрипач на крыше».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Михаил Круг",
       "Иосиф Кобзон",
       "Алсу",
       "Андрей Губин"
      ],
      "c": 1,
      "s": "Иосиф Кобзон Мгновения",
      "i": "Иосиф Кобзон — «Мгновения».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Кабы не было зимы",
       "Погода в доме",
       "Дельтаплан",
       "Курю"
      ],
      "c": 2,
      "s": "Валерий Леонтьев Дельтаплан",
      "i": "Валерий Леонтьев — «Дельтаплан».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Муслим Магомаев",
       "Стас Михайлов",
       "Надежда Кадышева",
       "Татьяна Буланова"
      ],
      "c": 0,
      "s": "Муслим Магомаев Королева красоты",
      "i": "Муслим Магомаев — «Королева красоты».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Кабы не было зимы",
       "Берега",
       "Погода в доме",
       "Пять минут"
      ],
      "c": 3,
      "s": "Людмила Гурченко Пять минут",
      "i": "Людмила Гурченко — «Пять минут».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Золотой фонд",
    "desc": "Песни, без которых не обходится ни одна вечеринка. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Татьяна Буланова",
       "Алексей Глызин",
       "Вячеслав Добрынин",
       "Николай Носков"
      ],
      "c": 0,
      "s": "Татьяна Буланова Не плачь",
      "i": "Татьяна Буланова — «Не плачь».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Берега",
       "Зимний сад",
       "Всё для тебя",
       "Зимний сон"
      ],
      "c": 3,
      "s": "Алсу Зимний сон",
      "i": "Алсу — «Зимний сон».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Александр Серов",
       "Алсу",
       "Игорь Корнелюк",
       "Лариса Долина"
      ],
      "c": 2,
      "s": "Игорь Корнелюк Город, которого нет",
      "i": "Игорь Корнелюк — «Город, которого нет».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Надежда",
       "Город, которого нет",
       "Я люблю тебя до слёз",
       "Остров невезения"
      ],
      "c": 0,
      "s": "Анна Герман Надежда",
      "i": "Анна Герман — «Надежда».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "София Ротару",
       "Надежда Кадышева",
       "Андрей Губин",
       "Валерий Леонтьев"
      ],
      "c": 2,
      "s": "Андрей Губин Зима-холода",
      "i": "Андрей Губин — «Зима-холода».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Не говорите мне прощай",
       "Синий туман",
       "Надежда",
       "Мой мармеладный"
      ],
      "c": 1,
      "s": "Вячеслав Добрынин Синий туман",
      "i": "Вячеслав Добрынин — «Синий туман».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Муслим Магомаев",
       "Михаил Круг",
       "Александр Малинин",
       "Игорь Саруханов"
      ],
      "c": 2,
      "s": "Александр Малинин Берега",
      "i": "Александр Малинин — «Берега».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Кабы не было зимы",
       "День Победы",
       "Трололо",
       "Остров невезения"
      ],
      "c": 2,
      "s": "Эдуард Хиль Трололо",
      "i": "Эдуард Хиль — «Трололо».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Финальный аккорд",
    "desc": "Самые сложные отрывки. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Алексей Глызин",
       "Вячеслав Добрынин",
       "Катя Лель",
       "Стас Михайлов"
      ],
      "c": 2,
      "s": "Катя Лель Мой мармеладный",
      "i": "Катя Лель — «Мой мармеладный».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Зимний сад",
       "Эскадрон",
       "Не плачь",
       "Кабы не было зимы"
      ],
      "c": 3,
      "s": "Ольга Зарубина Кабы не было зимы",
      "i": "Ольга Зарубина — «Кабы не было зимы».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Александр Серов",
       "Ваенга",
       "Юрий Никулин",
       "Михаил Круг"
      ],
      "c": 0,
      "s": "Александр Серов Я люблю тебя до слёз",
      "i": "Александр Серов — «Я люблю тебя до слёз».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Дельтаплан",
       "Курю",
       "Как же так",
       "Трололо"
      ],
      "c": 2,
      "s": "Александр Буйнов Как же так",
      "i": "Александр Буйнов — «Как же так».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ваенга",
       "Татьяна Буланова",
       "Алсу",
       "Вячеслав Добрынин"
      ],
      "c": 0,
      "s": "Ваенга Курю",
      "i": "Ваенга — «Курю».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Курю",
       "Небеса",
       "Пять минут",
       "Вальс-бостон"
      ],
      "c": 3,
      "s": "Александр Розенбаум Вальс-бостон",
      "i": "Александр Розенбаум — «Вальс-бостон».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "София Ротару",
       "Игорь Саруханов",
       "Людмила Гурченко",
       "Эдуард Хиль"
      ],
      "c": 0,
      "s": "София Ротару Лаванда",
      "i": "София Ротару — «Лаванда».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Синий туман",
       "Хуторянка",
       "Пять минут",
       "Кабриолет"
      ],
      "c": 1,
      "s": "София Ротару Хуторянка",
      "i": "София Ротару — «Хуторянка».",
      "tm": 25,
      "rv": 9
     }
    ]
   }
  ]
 },
 "mq_euro": {
  "title": "Евровидение",
  "emoji": "🏆",
  "desc": "4 раунда по 8 вопросов: победители и участники конкурса, включая российские номера.",
  "rounds": [
   {
    "title": "Победители прошлых лет",
    "desc": "От ABBA до Лорин",
    "questions": [
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Helena Paparizou",
       "Julia Savicheva",
       "ABBA",
       "Marija Šerifović"
      ],
      "c": 2,
      "s": "ABBA Waterloo",
      "i": "ABBA — «Waterloo», Евровидение-1974 (Швеция), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "waterloo"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Buranovskiye Babushki",
       "Jamala",
       "Céline Dion",
       "Serebro"
      ],
      "c": 2,
      "s": "Céline Dion Ne partez pas sans moi",
      "i": "Céline Dion — «Ne partez pas sans moi», Евровидение-1988 (Швейцария), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "partez"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Johnny Logan",
       "Duncan Laurence",
       "Loreen",
       "Ell & Nikki"
      ],
      "c": 0,
      "s": "Johnny Logan What's Another Year",
      "i": "Johnny Logan — «What's Another Year», Евровидение-1980 (Ирландия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "another"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Serebro",
       "Emmelie de Forest",
       "Bucks Fizz",
       "Buranovskiye Babushki"
      ],
      "c": 2,
      "s": "Bucks Fizz Making Your Mind Up",
      "i": "Bucks Fizz — «Making Your Mind Up», Евровидение-1981 (Великобритания), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "making"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Katrina and the Waves",
       "Lordi",
       "Conchita Wurst",
       "Buranovskiye Babushki"
      ],
      "c": 0,
      "s": "Katrina and the Waves Love Shine a Light",
      "i": "Katrina and the Waves — «Love Shine a Light», Евровидение-1997 (Великобритания), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shine"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Ruslana",
       "Salvador Sobral",
       "Céline Dion",
       "Helena Paparizou"
      ],
      "c": 0,
      "s": "Ruslana Wild Dances",
      "i": "Ruslana — «Wild Dances», Евровидение-2004 (Украина), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "dances"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Dima Bilan",
       "Helena Paparizou",
       "Johnny Logan",
       "Polina Gagarina"
      ],
      "c": 1,
      "s": "Helena Paparizou My Number One",
      "i": "Helena Paparizou — «My Number One», Евровидение-2005 (Греция), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "number"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Lordi",
       "Marija Šerifović",
       "Katrina and the Waves",
       "Måns Zelmerlöw"
      ],
      "c": 0,
      "s": "Lordi Hard Rock Hallelujah",
      "i": "Lordi — «Hard Rock Hallelujah», Евровидение-2006 (Финляндия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hallelujah"
      ]
     }
    ]
   },
   {
    "title": "Победители 2009–2018",
    "desc": "Сказка, Феникс и «Евфория»",
    "questions": [
     {
      "t": "В каком году прозвучала эта песня на Евровидении?",
      "o": [
       "2006",
       "2009",
       "2003",
       "2024"
      ],
      "c": 1,
      "s": "Alexander Rybak Fairytale",
      "i": "Alexander Rybak — «Fairytale», Евровидение-2009 (Норвегия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "fairytale"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Alexander Rybak",
       "Conchita Wurst",
       "JJ",
       "Lena"
      ],
      "c": 3,
      "s": "Lena Satellite",
      "i": "Lena — «Satellite», Евровидение-2010 (Германия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "satellite"
      ]
     },
     {
      "t": "В каком году прозвучала эта песня на Евровидении?",
      "o": [
       "1988",
       "2011",
       "2025",
       "2021"
      ],
      "c": 1,
      "s": "Ell & Nikki Running Scared",
      "i": "Ell & Nikki — «Running Scared», Евровидение-2011 (Азербайджан), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "running"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Loreen",
       "Nemo",
       "Emmelie de Forest",
       "Netta"
      ],
      "c": 0,
      "s": "Loreen Euphoria",
      "i": "Loreen — «Euphoria», Евровидение-2012 (Швеция), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "euphoria"
      ]
     },
     {
      "t": "В каком году прозвучала эта песня на Евровидении?",
      "o": [
       "2014",
       "2022",
       "2013",
       "2007"
      ],
      "c": 2,
      "s": "Emmelie de Forest Only Teardrops",
      "i": "Emmelie de Forest — «Only Teardrops», Евровидение-2013 (Дания), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "teardrops"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Serebro",
       "Conchita Wurst",
       "Nemo",
       "Netta"
      ],
      "c": 1,
      "s": "Conchita Wurst Rise Like a Phoenix",
      "i": "Conchita Wurst — «Rise Like a Phoenix», Евровидение-2014 (Австрия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "phoenix"
      ]
     },
     {
      "t": "В каком году прозвучала эта песня на Евровидении?",
      "o": [
       "2021",
       "2015",
       "1981",
       "2003"
      ],
      "c": 1,
      "s": "Måns Zelmerlöw Heroes",
      "i": "Måns Zelmerlöw — «Heroes», Евровидение-2015 (Швеция), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "heroes"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "JJ",
       "Jamala",
       "Céline Dion",
       "Sergey Lazarev"
      ],
      "c": 1,
      "s": "Jamala 1944",
      "i": "Jamala — «1944», Евровидение-2016 (Украина), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "1944"
      ]
     }
    ]
   },
   {
    "title": "Новая эра",
    "desc": "Победители 2019–2025 и классика",
    "questions": [
     {
      "t": "Какую страну представлял исполнитель этой песни?",
      "o": [
       "Нидерланды",
       "Португалия",
       "Великобритания",
       "Ирландия"
      ],
      "c": 0,
      "s": "Duncan Laurence Arcade",
      "i": "Duncan Laurence — «Arcade», Евровидение-2019 (Нидерланды), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "arcade"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Ell & Nikki",
       "Ruslana",
       "Måneskin",
       "t.A.T.u."
      ],
      "c": 2,
      "s": "Måneskin Zitti e buoni",
      "i": "Måneskin — «Zitti e buoni», Евровидение-2021 (Италия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "zitti"
      ]
     },
     {
      "t": "Какую страну представлял исполнитель этой песни?",
      "o": [
       "Украина",
       "Великобритания",
       "Израиль",
       "Ирландия"
      ],
      "c": 0,
      "s": "Kalush Orchestra Stefania",
      "i": "Kalush Orchestra — «Stefania», Евровидение-2022 (Украина), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "stefania"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Nemo",
       "Måneskin",
       "Ruslana",
       "Loreen"
      ],
      "c": 3,
      "s": "Loreen Tattoo",
      "i": "Loreen — «Tattoo», Евровидение-2023 (Швеция), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tattoo"
      ]
     },
     {
      "t": "Какую страну представлял исполнитель этой песни?",
      "o": [
       "Германия",
       "Швейцария",
       "Украина",
       "Норвегия"
      ],
      "c": 1,
      "s": "Nemo The Code",
      "i": "Nemo — «The Code», Евровидение-2024 (Швейцария), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "code"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "JJ",
       "Kalush Orchestra",
       "Ell & Nikki",
       "Polina Gagarina"
      ],
      "c": 0,
      "s": "JJ Wasted Love",
      "i": "JJ — «Wasted Love», Евровидение-2025 (Австрия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "wasted"
      ]
     },
     {
      "t": "Какую страну представлял исполнитель этой песни?",
      "o": [
       "Финляндия",
       "Украина",
       "Сербия",
       "Дания"
      ],
      "c": 2,
      "s": "Marija Šerifović Molitva",
      "i": "Marija Šerifović — «Molitva», Евровидение-2007 (Сербия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "molitva"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Helena Paparizou",
       "Dima Bilan",
       "Katrina and the Waves",
       "Conchita Wurst"
      ],
      "c": 1,
      "s": "Dima Bilan Believe",
      "i": "Dima Bilan — «Believe», Евровидение-2008 (Россия), 1-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "believe"
      ]
     }
    ]
   },
   {
    "title": "Россия на Евровидении",
    "desc": "Места и участники",
    "questions": [
     {
      "t": "Какое место заняла эта песня на Евровидении?",
      "o": [
       "11-е",
       "15-е",
       "3-е",
       "2-е"
      ],
      "c": 3,
      "s": "Buranovskiye Babushki Party for Everybody",
      "i": "Buranovskiye Babushki — «Party for Everybody», Евровидение-2012 (Россия), 2-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "everybody"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Ruslana",
       "Sergey Lazarev",
       "t.A.T.u.",
       "Netta"
      ],
      "c": 1,
      "s": "Sergey Lazarev You Are the Only One",
      "i": "Sergey Lazarev — «You Are the Only One», Евровидение-2016 (Россия), 3-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "only"
      ]
     },
     {
      "t": "Какое место заняла эта песня на Евровидении?",
      "o": [
       "2-е",
       "11-е",
       "7-е",
       "1-е"
      ],
      "c": 0,
      "s": "Polina Gagarina A Million Voices",
      "i": "Polina Gagarina — «A Million Voices», Евровидение-2015 (Россия), 2-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "million"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Ell & Nikki",
       "Måneskin",
       "Serebro",
       "Dima Bilan"
      ],
      "c": 3,
      "s": "Dima Bilan Never Let You Go",
      "i": "Dima Bilan — «Never Let You Go», Евровидение-2006 (Россия), 2-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "never"
      ]
     },
     {
      "t": "Какое место заняла эта песня на Евровидении?",
      "o": [
       "3-е",
       "7-е",
       "1-е",
       "15-е"
      ],
      "c": 0,
      "s": "t.A.T.u. Ne ver, ne boysia",
      "i": "t.A.T.u. — «Ne ver, ne boysia», Евровидение-2003 (Россия), 3-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "boysia"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Tolmachevy Sisters",
       "ABBA",
       "Polina Gagarina",
       "Dima Bilan"
      ],
      "c": 0,
      "s": "Tolmachevy Sisters Shine",
      "i": "Tolmachevy Sisters — «Shine», Евровидение-2014 (Россия), 7-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shine"
      ]
     },
     {
      "t": "Какое место заняла эта песня на Евровидении?",
      "o": [
       "3-е",
       "11-е",
       "1-е",
       "7-е"
      ],
      "c": 0,
      "s": "Serebro Song #1",
      "i": "Serebro — «Song #1», Евровидение-2011 (Россия), 3-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "song"
      ]
     },
     {
      "t": "Кто исполнил эту песню на Евровидении?",
      "o": [
       "Alexander Rybak",
       "Emmelie de Forest",
       "Julia Savicheva",
       "Céline Dion"
      ],
      "c": 2,
      "s": "Julia Savicheva Believe Me",
      "i": "Julia Savicheva — «Believe Me», Евровидение-2004 (Россия), 11-е место.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "believe"
      ]
     }
    ]
   }
  ]
 },
 "mq_speed": {
  "title": "Ускоренная и замедленная мелодия",
  "emoji": "⏩",
  "desc": "4 раунда по 8 вопросов: узнайте песню, когда её ускорили или замедлили.",
  "rounds": [
   {
    "title": "Чуть быстрее",
    "desc": "Мелодия ускорена в 1,25 раза. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню? (скорость ×1.25)",
      "o": [
       "Николай Носков",
       "Мумий Тролль",
       "Юрий Антонов",
       "София Ротару"
      ],
      "c": 3,
      "s": "София Ротару Лаванда",
      "i": "София Ротару — «Лаванда».",
      "tm": 25,
      "rv": 9,
      "rate": 1.25
     },
     {
      "t": "Как называется эта песня? (скорость ×1.25)",
      "o": [
       "Toxic",
       "Cry Me a River",
       "West End Girls",
       "Thinking Out Loud"
      ],
      "c": 3,
      "s": "Ed Sheeran Thinking Out Loud",
      "i": "Ed Sheeran — «Thinking Out Loud».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "thinking"
      ],
      "rate": 1.25
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×1.25)",
      "o": [
       "Soundgarden",
       "Spice Girls",
       "Beyoncé",
       "Backstreet Boys"
      ],
      "c": 0,
      "s": "Soundgarden Black Hole Sun",
      "i": "Soundgarden — «Black Hole Sun».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "black"
      ],
      "rate": 1.25
     },
     {
      "t": "Как называется эта песня? (скорость ×1.25)",
      "o": [
       "Вальс-бостон",
       "Не говорите мне прощай",
       "Цвет настроения синий",
       "Зима-холода"
      ],
      "c": 0,
      "s": "Александр Розенбаум Вальс-бостон",
      "i": "Александр Розенбаум — «Вальс-бостон».",
      "tm": 25,
      "rv": 9,
      "rate": 1.25
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×1.25)",
      "o": [
       "Shania Twain",
       "R.E.M.",
       "Lady Gaga",
       "Muse"
      ],
      "c": 0,
      "s": "Shania Twain Man! I Feel Like a Woman!",
      "i": "Shania Twain — «Man! I Feel Like a Woman!».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "woman"
      ],
      "rate": 1.25
     },
     {
      "t": "Как называется эта песня? (скорость ×1.25)",
      "o": [
       "Take Me Out",
       "What Is Love",
       "Every Breath You Take",
       "Beat It"
      ],
      "c": 3,
      "s": "Michael Jackson Beat It",
      "i": "Michael Jackson — «Beat It».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beat"
      ],
      "rate": 1.25
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×1.25)",
      "o": [
       "Игорь Корнелюк",
       "Валерия",
       "Юрий Шатунов",
       "Технология"
      ],
      "c": 3,
      "s": "Технология Нажми на кнопку",
      "i": "Технология — «Нажми на кнопку».",
      "tm": 25,
      "rv": 9,
      "rate": 1.25
     },
     {
      "t": "Как называется эта песня? (скорость ×1.25)",
      "o": [
       "In the End",
       "La Isla Bonita",
       "Sorry",
       "Sweet Dreams (Are Made of This)"
      ],
      "c": 2,
      "s": "Justin Bieber Sorry",
      "i": "Justin Bieber — «Sorry».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "sorry"
      ],
      "rate": 1.25
     }
    ]
   },
   {
    "title": "Ускоренная мелодия",
    "desc": "Мелодия ускорена в 1,5 раза. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню? (скорость ×1.5)",
      "o": [
       "Алексей Глызин",
       "Чайф",
       "Ваенга",
       "Лолита"
      ],
      "c": 2,
      "s": "Ваенга Курю",
      "i": "Ваенга — «Курю».",
      "tm": 25,
      "rv": 9,
      "rate": 1.5
     },
     {
      "t": "Как называется эта песня? (скорость ×1.5)",
      "o": [
       "What Is Love",
       "Africa",
       "Take Me Out",
       "You're My Heart, You're My Soul"
      ],
      "c": 0,
      "s": "Haddaway What Is Love",
      "i": "Haddaway — «What Is Love».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "what"
      ],
      "rate": 1.5
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×1.5)",
      "o": [
       "Стас Михайлов",
       "Лариса Долина",
       "ДДТ",
       "Машина времени"
      ],
      "c": 3,
      "s": "Машина времени За тех, кто в море",
      "i": "Машина времени — «За тех, кто в море».",
      "tm": 25,
      "rv": 9,
      "rate": 1.5
     },
     {
      "t": "Как называется эта песня? (скорость ×1.5)",
      "o": [
       "Rock Me Amadeus",
       "Beverly Hills",
       "Hey Ya!",
       "Tainted Love"
      ],
      "c": 1,
      "s": "Zivert Beverly Hills",
      "i": "Zivert — «Beverly Hills».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beverly"
      ],
      "rate": 1.5
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×1.5)",
      "o": [
       "Gotye",
       "PSY",
       "Queen",
       "Culture Club"
      ],
      "c": 2,
      "s": "Queen Another One Bites the Dust",
      "i": "Queen — «Another One Bites the Dust».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "another"
      ],
      "rate": 1.5
     },
     {
      "t": "Как называется эта песня? (скорость ×1.5)",
      "o": [
       "Radioactive",
       "Thriller",
       "Crazy",
       "Just the Way You Are"
      ],
      "c": 0,
      "s": "Imagine Dragons Radioactive",
      "i": "Imagine Dragons — «Radioactive».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "radioactive"
      ],
      "rate": 1.5
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×1.5)",
      "o": [
       "Наутилус Помпилиус",
       "Юрий Шатунов",
       "Наташа Королёва",
       "Ария"
      ],
      "c": 1,
      "s": "Юрий Шатунов Седая ночь",
      "i": "Юрий Шатунов — «Седая ночь».",
      "tm": 25,
      "rv": 9,
      "rate": 1.5
     },
     {
      "t": "Как называется эта песня? (скорость ×1.5)",
      "o": [
       "Happy",
       "Smooth Criminal",
       "Back in Black",
       "Clocks"
      ],
      "c": 2,
      "s": "AC/DC Back in Black",
      "i": "AC/DC — «Back in Black».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "black"
      ],
      "rate": 1.5
     }
    ]
   },
   {
    "title": "Замедленная мелодия",
    "desc": "Мелодия замедлена до 80%. 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню? (скорость ×0.8)",
      "o": [
       "The Prodigy",
       "Gorillaz",
       "The Cranberries",
       "AC/DC"
      ],
      "c": 0,
      "s": "The Prodigy Firestarter",
      "i": "The Prodigy — «Firestarter».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "firestarter"
      ],
      "rate": 0.8
     },
     {
      "t": "Как называется эта песня? (скорость ×0.8)",
      "o": [
       "Скрипач на крыше",
       "Часики",
       "Скованные одной цепью",
       "Солнце"
      ],
      "c": 2,
      "s": "Наутилус Помпилиус Скованные одной цепью",
      "i": "Наутилус Помпилиус — «Скованные одной цепью».",
      "tm": 25,
      "rv": 9,
      "rate": 0.8
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×0.8)",
      "o": [
       "Агата Кристи",
       "Филипп Киркоров",
       "Руки Вверх!",
       "Юрий Никулин"
      ],
      "c": 3,
      "s": "Юрий Никулин Песня о зайцах",
      "i": "Юрий Никулин — «Песня о зайцах».",
      "tm": 25,
      "rv": 9,
      "rate": 0.8
     },
     {
      "t": "Как называется эта песня? (скорость ×0.8)",
      "o": [
       "Я хочу быть с тобой",
       "Дельтаплан",
       "Владивосток 2000",
       "Надежда"
      ],
      "c": 1,
      "s": "Валерий Леонтьев Дельтаплан",
      "i": "Валерий Леонтьев — «Дельтаплан».",
      "tm": 25,
      "rv": 9,
      "rate": 0.8
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×0.8)",
      "o": [
       "Сплин",
       "Алсу",
       "Игорь Николаев",
       "Градусы"
      ],
      "c": 3,
      "s": "Градусы Голая",
      "i": "Градусы — «Голая».",
      "tm": 25,
      "rv": 9,
      "rate": 0.8
     },
     {
      "t": "Как называется эта песня? (скорость ×0.8)",
      "o": [
       "Stay with Me",
       "Take On Me",
       "Smooth Criminal",
       "Total Eclipse of the Heart"
      ],
      "c": 2,
      "s": "Michael Jackson Smooth Criminal",
      "i": "Michael Jackson — «Smooth Criminal».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "criminal"
      ],
      "rate": 0.8
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×0.8)",
      "o": [
       "Юрий Антонов",
       "Вячеслав Добрынин",
       "Руки Вверх!",
       "Александр Серов"
      ],
      "c": 2,
      "s": "Руки Вверх! 18 мне уже",
      "i": "Руки Вверх! — «18 мне уже».",
      "tm": 25,
      "rv": 9,
      "rate": 0.8
     },
     {
      "t": "Как называется эта песня? (скорость ×0.8)",
      "o": [
       "Without Me",
       "Diamonds",
       "I Will Always Love You",
       "What's Love Got to Do with It"
      ],
      "c": 3,
      "s": "Tina Turner What's Love Got to Do with It",
      "i": "Tina Turner — «What's Love Got to Do with It».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "whats"
      ],
      "rate": 0.8
     }
    ]
   },
   {
    "title": "Совсем медленно",
    "desc": "Мелодия замедлена до 65%. Голоса звучат непривычно! 8 вопросов.",
    "questions": [
     {
      "t": "Кто исполняет эту песню? (скорость ×0.65)",
      "o": [
       "Cyndi Lauper",
       "The Weeknd",
       "The Killers",
       "Lenny Kravitz"
      ],
      "c": 0,
      "s": "Cyndi Lauper Time After Time",
      "i": "Cyndi Lauper — «Time After Time».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "after"
      ],
      "rate": 0.65
     },
     {
      "t": "Как называется эта песня? (скорость ×0.65)",
      "o": [
       "I Don't Want to Miss a Thing",
       "Get Lucky",
       "Beat It",
       "Despacito"
      ],
      "c": 1,
      "s": "Daft Punk Get Lucky",
      "i": "Daft Punk — «Get Lucky».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "lucky"
      ],
      "rate": 0.65
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×0.65)",
      "o": [
       "Europe",
       "Eminem",
       "Usher",
       "Dire Straits"
      ],
      "c": 3,
      "s": "Dire Straits Money for Nothing",
      "i": "Dire Straits — «Money for Nothing».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "nothing"
      ],
      "rate": 0.65
     },
     {
      "t": "Как называется эта песня? (скорость ×0.65)",
      "o": [
       "Killing Me Softly",
       "Someone Like You",
       "Cry Me a River",
       "Kiss"
      ],
      "c": 0,
      "s": "Fugees Killing Me Softly",
      "i": "Fugees — «Killing Me Softly».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "killing"
      ],
      "rate": 0.65
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×0.65)",
      "o": [
       "Pet Shop Boys",
       "Ace of Base",
       "Taylor Swift",
       "Billy Idol"
      ],
      "c": 1,
      "s": "Ace of Base The Sign",
      "i": "Ace of Base — «The Sign».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "sign"
      ],
      "rate": 0.65
     },
     {
      "t": "Как называется эта песня? (скорость ×0.65)",
      "o": [
       "Я люблю тебя до слёз",
       "Искала",
       "Полковнику никто не пишет",
       "Беспечный ангел"
      ],
      "c": 0,
      "s": "Александр Серов Я люблю тебя до слёз",
      "i": "Александр Серов — «Я люблю тебя до слёз».",
      "tm": 25,
      "rv": 9,
      "rate": 0.65
     },
     {
      "t": "Кто исполняет эту песню? (скорость ×0.65)",
      "o": [
       "Red Hot Chili Peppers",
       "Ed Sheeran",
       "Ricky Martin",
       "Britney Spears"
      ],
      "c": 1,
      "s": "Ed Sheeran Shape of You",
      "i": "Ed Sheeran — «Shape of You».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shape"
      ],
      "rate": 0.65
     },
     {
      "t": "Как называется эта песня? (скорость ×0.65)",
      "o": [
       "Take Me Out",
       "White Wedding",
       "We Found Love",
       "Blue (Da Ba Dee)"
      ],
      "c": 0,
      "s": "Franz Ferdinand Take Me Out",
      "i": "Franz Ferdinand — «Take Me Out».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "take"
      ],
      "rate": 0.65
     }
    ]
   }
  ]
 },
 "mq_blitz": {
  "title": "Угадай мелодию за секунды",
  "emoji": "⚡",
  "desc": "4 раунда по 8 вопросов: времени на ответ всё меньше — от 12 до 6 секунд.",
  "rounds": [
   {
    "title": "12 секунд",
    "desc": "На ответ только 12 секунд. Успейте узнать песню!",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Kim Wilde",
       "Maroon 5",
       "Aqua",
       "The Verve"
      ],
      "c": 0,
      "s": "Kim Wilde Kids in America",
      "i": "Kim Wilde — «Kids in America».",
      "tm": 12,
      "rv": 9,
      "mu": [
       "america"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Hey Ya!",
       "I Don't Want to Miss a Thing",
       "I Gotta Feeling",
       "Life"
      ],
      "c": 0,
      "s": "OutKast Hey Ya!",
      "i": "OutKast — «Hey Ya!».",
      "tm": 12,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Artik & Asti",
       "Dua Lipa",
       "Maroon 5",
       "Robert Miles"
      ],
      "c": 0,
      "s": "Artik & Asti Грустный дэнс",
      "i": "Artik & Asti — «Грустный дэнс».",
      "tm": 12,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Угонщица",
       "Крылья",
       "Грустный дэнс",
       "Конь"
      ],
      "c": 1,
      "s": "Наутилус Помпилиус Крылья",
      "i": "Наутилус Помпилиус — «Крылья».",
      "tm": 12,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Иосиф Кобзон",
       "Кино",
       "Дима Билан",
       "Наутилус Помпилиус"
      ],
      "c": 2,
      "s": "Дима Билан Я ночной хулиган",
      "i": "Дима Билан — «Я ночной хулиган».",
      "tm": 12,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Перемен",
       "Не говорите мне прощай",
       "Остров невезения",
       "Владивосток 2000"
      ],
      "c": 2,
      "s": "Андрей Миронов Остров невезения",
      "i": "Андрей Миронов — «Остров невезения».",
      "tm": 12,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ирина Аллегрова",
       "Любэ",
       "Иосиф Кобзон",
       "Мумий Тролль"
      ],
      "c": 0,
      "s": "Ирина Аллегрова Угонщица",
      "i": "Ирина Аллегрова — «Угонщица».",
      "tm": 12,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "No Scrubs",
       "Hey Ya!",
       "Forever Young",
       "Just Can't Get Enough"
      ],
      "c": 2,
      "s": "Alphaville Forever Young",
      "i": "Alphaville — «Forever Young».",
      "tm": 12,
      "rv": 9,
      "mu": [
       "forever"
      ]
     }
    ]
   },
   {
    "title": "10 секунд",
    "desc": "На ответ только 10 секунд. Успейте узнать песню!",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Кино",
       "Юрий Антонов",
       "Дима Билан",
       "Любэ"
      ],
      "c": 1,
      "s": "Юрий Антонов Не говорите мне прощай",
      "i": "Юрий Антонов — «Не говорите мне прощай».",
      "tm": 10,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Эскадрон",
       "Угонщица",
       "Перемен",
       "Конь"
      ],
      "c": 0,
      "s": "Олег Газманов Эскадрон",
      "i": "Олег Газманов — «Эскадрон».",
      "tm": 10,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Ирина Аллегрова",
       "Иосиф Кобзон",
       "Юрий Антонов",
       "Мумий Тролль"
      ],
      "c": 3,
      "s": "Мумий Тролль Владивосток 2000",
      "i": "Мумий Тролль — «Владивосток 2000».",
      "tm": 10,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Life",
       "Children",
       "In da Club",
       "Hey Ya!"
      ],
      "c": 0,
      "s": "Zivert Life",
      "i": "Zivert — «Life».",
      "tm": 10,
      "rv": 9,
      "mu": [
       "life"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Depeche Mode",
       "Bon Jovi",
       "TLC",
       "50 Cent"
      ],
      "c": 3,
      "s": "50 Cent In da Club",
      "i": "50 Cent — «In da Club».",
      "tm": 10,
      "rv": 9,
      "mu": [
       "club"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "No Scrubs",
       "Children",
       "Kiss Me",
       "Livin' la Vida Loca"
      ],
      "c": 2,
      "s": "Sixpence None the Richer Kiss Me",
      "i": "Sixpence None the Richer — «Kiss Me».",
      "tm": 10,
      "rv": 9,
      "mu": [
       "kiss"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Bon Jovi",
       "Ricky Martin",
       "Sixpence None the Richer",
       "Depeche Mode"
      ],
      "c": 3,
      "s": "Depeche Mode Just Can't Get Enough",
      "i": "Depeche Mode — «Just Can't Get Enough».",
      "tm": 10,
      "rv": 9,
      "mu": [
       "enough"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "No Scrubs",
       "In da Club",
       "Bitter Sweet Symphony",
       "Hello"
      ],
      "c": 3,
      "s": "Lionel Richie Hello",
      "i": "Lionel Richie — «Hello».",
      "tm": 10,
      "rv": 9,
      "mu": [
       "hello"
      ]
     }
    ]
   },
   {
    "title": "8 секунд",
    "desc": "На ответ только 8 секунд. Успейте узнать песню!",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Aerosmith",
       "The Verve",
       "Alphaville",
       "Depeche Mode"
      ],
      "c": 1,
      "s": "The Verve Bitter Sweet Symphony",
      "i": "The Verve — «Bitter Sweet Symphony».",
      "tm": 8,
      "rv": 9,
      "mu": [
       "symphony"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Hey Ya!",
       "Children",
       "No Scrubs",
       "Hello"
      ],
      "c": 2,
      "s": "TLC No Scrubs",
      "i": "TLC — «No Scrubs».",
      "tm": 8,
      "rv": 9,
      "mu": [
       "scrubs"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Depeche Mode",
       "Whitney Houston",
       "Sixpence None the Richer",
       "OutKast"
      ],
      "c": 1,
      "s": "Whitney Houston I Will Always Love You",
      "i": "Whitney Houston — «I Will Always Love You».",
      "tm": 8,
      "rv": 9,
      "mu": [
       "always"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Children",
       "No Scrubs",
       "I Don't Want to Miss a Thing",
       "Barbie Girl"
      ],
      "c": 0,
      "s": "Robert Miles Children",
      "i": "Robert Miles — «Children».",
      "tm": 8,
      "rv": 9,
      "mu": [
       "children"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Иванушки International",
       "Любэ",
       "Наутилус Помпилиус",
       "Кино"
      ],
      "c": 0,
      "s": "Иванушки International Кукла",
      "i": "Иванушки International — «Кукла».",
      "tm": 8,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Владивосток 2000",
       "Перемен",
       "Конь",
       "Кукла"
      ],
      "c": 1,
      "s": "Кино Перемен",
      "i": "Кино — «Перемен».",
      "tm": 8,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Иосиф Кобзон",
       "Андрей Миронов",
       "Любэ",
       "Иванушки International"
      ],
      "c": 2,
      "s": "Любэ Конь",
      "i": "Любэ — «Конь».",
      "tm": 8,
      "rv": 9
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "New Rules",
       "Livin' on a Prayer",
       "I Don't Want to Miss a Thing",
       "In da Club"
      ],
      "c": 2,
      "s": "Aerosmith I Don't Want to Miss a Thing",
      "i": "Aerosmith — «I Don't Want to Miss a Thing».",
      "tm": 8,
      "rv": 9,
      "mu": [
       "thing"
      ]
     }
    ]
   },
   {
    "title": "6 секунд",
    "desc": "На ответ только 6 секунд. Успейте узнать песню!",
    "questions": [
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Bon Jovi",
       "Maroon 5",
       "Alphaville",
       "Ricky Martin"
      ],
      "c": 0,
      "s": "Bon Jovi Livin' on a Prayer",
      "i": "Bon Jovi — «Livin' on a Prayer».",
      "tm": 6,
      "rv": 9,
      "mu": [
       "prayer"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Утекай",
       "Я ночной хулиган",
       "Не говорите мне прощай",
       "Крылья"
      ],
      "c": 0,
      "s": "Мумий Тролль Утекай",
      "i": "Мумий Тролль — «Утекай».",
      "tm": 6,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Dua Lipa",
       "Artik & Asti",
       "Alphaville",
       "Black Eyed Peas"
      ],
      "c": 3,
      "s": "Black Eyed Peas I Gotta Feeling",
      "i": "Black Eyed Peas — «I Gotta Feeling».",
      "tm": 6,
      "rv": 9,
      "mu": [
       "feeling"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Livin' la Vida Loca",
       "This Love",
       "I Gotta Feeling",
       "Just Can't Get Enough"
      ],
      "c": 1,
      "s": "Maroon 5 This Love",
      "i": "Maroon 5 — «This Love».",
      "tm": 6,
      "rv": 9,
      "mu": [
       "this"
      ]
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Sixpence None the Richer",
       "Aqua",
       "50 Cent",
       "Zivert"
      ],
      "c": 1,
      "s": "Aqua Barbie Girl",
      "i": "Aqua — «Barbie Girl».",
      "tm": 6,
      "rv": 9,
      "mu": [
       "barbie"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "Утекай",
       "Крылья",
       "Конь",
       "Мгновения"
      ],
      "c": 3,
      "s": "Иосиф Кобзон Мгновения",
      "i": "Иосиф Кобзон — «Мгновения».",
      "tm": 6,
      "rv": 9
     },
     {
      "t": "Кто исполняет эту песню?",
      "o": [
       "Robert Miles",
       "Sixpence None the Richer",
       "Ricky Martin",
       "Depeche Mode"
      ],
      "c": 2,
      "s": "Ricky Martin Livin' la Vida Loca",
      "i": "Ricky Martin — «Livin' la Vida Loca».",
      "tm": 6,
      "rv": 9,
      "mu": [
       "livin"
      ]
     },
     {
      "t": "Как называется эта песня?",
      "o": [
       "I Will Always Love You",
       "Kids in America",
       "New Rules",
       "Hello"
      ],
      "c": 2,
      "s": "Dua Lipa New Rules",
      "i": "Dua Lipa — «New Rules».",
      "tm": 6,
      "rv": 9,
      "mu": [
       "rules"
      ]
     }
    ]
   }
  ]
 },
 "mq_logic": {
  "title": "Музыкальная логика",
  "emoji": "🧩",
  "desc": "4 раунда по 8 вопросов без отрывков: лишняя песня, хронология, «что общего» и музыкальная эрудиция.",
  "rounds": [
   {
    "title": "Лишнее",
    "desc": "Найдите песню из другой эпохи. 8 вопросов.",
    "questions": [
     {
      "t": "Три из этих песен — хиты 90-х, а одна из 2010-х. Какая лишняя?",
      "o": [
       "«...Baby One More Time» — Britney Spears",
       "«You Oughta Know» — Alanis Morissette",
       "«Royals» — Lorde",
       "«Basket Case» — Green Day"
      ],
      "c": 2,
      "i": "Лишняя — «Royals» — Lorde (хит 2010-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 2000-х, а одна из 2010-х. Какая лишняя?",
      "o": [
       "«Supermassive Black Hole» — Muse",
       "«Numb» — Linkin Park",
       "«In the End» — Linkin Park",
       "«Can't Hold Us» — Macklemore & Ryan Lewis"
      ],
      "c": 3,
      "i": "Лишняя — «Can't Hold Us» — Macklemore & Ryan Lewis (хит 2010-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 80-х, а одна из 2000-х. Какая лишняя?",
      "o": [
       "«Tainted Love» — Soft Cell",
       "«Still Loving You» — Scorpions",
       "«Take Me Out» — Franz Ferdinand",
       "«West End Girls» — Pet Shop Boys"
      ],
      "c": 2,
      "i": "Лишняя — «Take Me Out» — Franz Ferdinand (хит 2000-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 90-х, а одна из 2010-х. Какая лишняя?",
      "o": [
       "«bad guy» — Billie Eilish",
       "«Under the Bridge» — Red Hot Chili Peppers",
       "«Du Hast» — Rammstein",
       "«Zombie» — The Cranberries"
      ],
      "c": 0,
      "i": "Лишняя — «bad guy» — Billie Eilish (хит 2010-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 90-х, а одна из 80-х. Какая лишняя?",
      "o": [
       "«I Want to Break Free» — Queen",
       "«Truly Madly Deeply» — Savage Garden",
       "«My Heart Will Go On» — Celine Dion",
       "«Creep» — Radiohead"
      ],
      "c": 0,
      "i": "Лишняя — «I Want to Break Free» — Queen (хит 80-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 2010-х, а одна из 80-х. Какая лишняя?",
      "o": [
       "«What's Love Got to Do with It» — Tina Turner",
       "«Roar» — Katy Perry",
       "«New Rules» — Dua Lipa",
       "«Thinking Out Loud» — Ed Sheeran"
      ],
      "c": 0,
      "i": "Лишняя — «What's Love Got to Do with It» — Tina Turner (хит 80-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 2010-х, а одна из 80-х. Какая лишняя?",
      "o": [
       "«Someone Like You» — Adele",
       "«Diamonds» — Rihanna",
       "«Treat You Better» — Shawn Mendes",
       "«La Isla Bonita» — Madonna"
      ],
      "c": 3,
      "i": "Лишняя — «La Isla Bonita» — Madonna (хит 80-х).",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Три из этих песен — хиты 90-х, а одна из 80-х. Какая лишняя?",
      "o": [
       "«Losing My Religion» — R.E.M.",
       "«Fly Away» — Lenny Kravitz",
       "«Like a Virgin» — Madonna",
       "«California Love» — 2Pac"
      ],
      "c": 2,
      "i": "Лишняя — «Like a Virgin» — Madonna (хит 80-х).",
      "tm": 30,
      "rv": 8
     }
    ]
   },
   {
    "title": "Хронология",
    "desc": "Какая песня вышла раньше или позже. 8 вопросов.",
    "questions": [
     {
      "t": "Какая из этих песен вышла раньше всех?",
      "o": [
       "«Hotline Bling» — Drake",
       "«One More Time» — Daft Punk",
       "«Billie Jean» — Michael Jackson",
       "«Alive» — Pearl Jam"
      ],
      "c": 2,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «Billie Jean» — Michael Jackson → «Alive» — Pearl Jam → «One More Time» — Daft Punk → «Hotline Bling» — Drake.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла раньше всех?",
      "o": [
       "«November Rain» — Guns N' Roses",
       "«Back in Black» — AC/DC",
       "«Since U Been Gone» — Kelly Clarkson",
       "«Treat You Better» — Shawn Mendes"
      ],
      "c": 1,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «Back in Black» — AC/DC → «November Rain» — Guns N' Roses → «Since U Been Gone» — Kelly Clarkson → «Treat You Better» — Shawn Mendes.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла позже всех?",
      "o": [
       "«Complicated» — Avril Lavigne",
       "«Sweet Dreams (Are Made of This)» — Eurythmics",
       "«No Scrubs» — TLC",
       "«This Is What You Came For» — Calvin Harris"
      ],
      "c": 3,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «Sweet Dreams (Are Made of This)» — Eurythmics → «No Scrubs» — TLC → «Complicated» — Avril Lavigne → «This Is What You Came For» — Calvin Harris.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла раньше всех?",
      "o": [
       "«Forever Young» — Alphaville",
       "«bad guy» — Billie Eilish",
       "«The Sign» — Ace of Base",
       "«So What» — P!nk"
      ],
      "c": 0,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «Forever Young» — Alphaville → «The Sign» — Ace of Base → «So What» — P!nk → «bad guy» — Billie Eilish.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла раньше всех?",
      "o": [
       "«Circles» — Post Malone",
       "«Still Loving You» — Scorpions",
       "«Crazy» — Gnarls Barkley",
       "«You Oughta Know» — Alanis Morissette"
      ],
      "c": 1,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «Still Loving You» — Scorpions → «You Oughta Know» — Alanis Morissette → «Crazy» — Gnarls Barkley → «Circles» — Post Malone.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла позже всех?",
      "o": [
       "«Roar» — Katy Perry",
       "«Boulevard of Broken Dreams» — Green Day",
       "«Wake Me Up Before You Go-Go» — Wham!",
       "«Wonderwall» — Oasis"
      ],
      "c": 0,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «Wake Me Up Before You Go-Go» — Wham! → «Wonderwall» — Oasis → «Boulevard of Broken Dreams» — Green Day → «Roar» — Katy Perry.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла позже всех?",
      "o": [
       "«Basket Case» — Green Day",
       "«Somebody That I Used to Know» — Gotye",
       "«In the Air Tonight» — Phil Collins",
       "«How to Save a Life» — The Fray"
      ],
      "c": 1,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «In the Air Tonight» — Phil Collins → «Basket Case» — Green Day → «How to Save a Life» — The Fray → «Somebody That I Used to Know» — Gotye.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Какая из этих песен вышла раньше всех?",
      "o": [
       "«The Final Countdown» — Europe",
       "«Toxic» — Britney Spears",
       "«Kiss Me» — Sixpence None the Richer",
       "«Circles» — Post Malone"
      ],
      "c": 0,
      "i": "Хиты 80-х, 90-х, 2000-х и 2010-х по порядку: «The Final Countdown» — Europe → «Kiss Me» — Sixpence None the Richer → «Toxic» — Britney Spears → «Circles» — Post Malone.",
      "tm": 30,
      "rv": 8
     }
    ]
   },
   {
    "title": "Что общего",
    "desc": "Назовите исполнителя по трём песням. 8 вопросов.",
    "questions": [
     {
      "t": "Что общего у песен: «Billie Jean», «Beat It», «Thriller»? Назовите исполнителя.",
      "o": [
       "Ariana Grande",
       "The Weeknd",
       "Michael Jackson",
       "Muse"
      ],
      "c": 2,
      "i": "Все три — песни Майкла Джексона из альбома Thriller.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Zombie», «Linger», «Dreams»? Назовите исполнителя.",
      "o": [
       "The Cranberries",
       "Camila Cabello",
       "Drake",
       "Aqua"
      ],
      "c": 0,
      "i": "Это песни ирландской группы The Cranberries.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Hey Jude», «Let It Be», «Yesterday»? Назовите исполнителя.",
      "o": [
       "Beyoncé",
       "The Verve",
       "The Beatles",
       "The Police"
      ],
      "c": 2,
      "i": "Это песни The Beatles.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Smoke on the Water», «Highway Star», «Child in Time»? Назовите исполнителя.",
      "o": [
       "Haddaway",
       "Deep Purple",
       "Eurythmics",
       "Bruno Mars"
      ],
      "c": 1,
      "i": "Это песни Deep Purple.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Wonderwall», «Don't Look Back in Anger», «Champagne Supernova»? Назовите исполнителя.",
      "o": [
       "Rick Astley",
       "Scorpions",
       "Mika",
       "Oasis"
      ],
      "c": 3,
      "i": "Это песни Oasis.",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Группа крови», «Пачка сигарет», «Кукушка»? Назовите исполнителя.",
      "o": [
       "Ласковый май",
       "Алиса",
       "Юрий Никулин",
       "Кино"
      ],
      "c": 3,
      "i": "Это песни группы «Кино».",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Конь», «Атас», «Комбат»? Назовите исполнителя.",
      "o": [
       "Любэ",
       "Стас Михайлов",
       "Кино",
       "Иосиф Кобзон"
      ],
      "c": 0,
      "i": "Это песни группы «Любэ».",
      "tm": 30,
      "rv": 8
     },
     {
      "t": "Что общего у песен: «Smells Like Teen Spirit», «Lithium», «Come as You Are»? Назовите исполнителя.",
      "o": [
       "Guns N' Roses",
       "Savage Garden",
       "Nirvana",
       "Morgenshtern"
      ],
      "c": 2,
      "i": "Это песни Nirvana.",
      "tm": 30,
      "rv": 8
     }
    ]
   },
   {
    "title": "Блиц: музыкальная эрудиция",
    "desc": "Теория и история музыки. 8 вопросов.",
    "questions": [
     {
      "t": "Сколько струн у классической гитары?",
      "o": [
       "4",
       "5",
       "7",
       "6"
      ],
      "c": 3,
      "i": "Классическая гитара шестиструнная.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "Кто написал «Лунную сонату»?",
      "o": [
       "Бах",
       "Шопен",
       "Бетховен",
       "Моцарт"
      ],
      "c": 2,
      "i": "Соната № 14 Бетховена получила название «Лунная» уже после его смерти.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "Сколько музыкантов в квартете?",
      "o": [
       "3",
       "4",
       "5",
       "6"
      ],
      "c": 1,
      "i": "Квартет — ансамбль из четырёх исполнителей.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "Как называется медленный темп в музыке?",
      "o": [
       "Виваче",
       "Престо",
       "Аллегро",
       "Адажио"
      ],
      "c": 3,
      "i": "Адажио — медленно, аллегро и престо — быстро.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "В каком городе родился Моцарт?",
      "o": [
       "Мюнхен",
       "Прага",
       "Зальцбург",
       "Вена"
      ],
      "c": 2,
      "i": "Вольфганг Амадей Моцарт родился в Зальцбурге в 1756 году.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "Кто написал оперу «Кармен»?",
      "o": [
       "Рихард Вагнер",
       "Жорж Бизе",
       "Джакомо Пуччини",
       "Джузеппе Верди"
      ],
      "c": 1,
      "i": "Опера Бизе «Кармен» впервые прозвучала в 1875 году.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "Как называется человек, управляющий оркестром?",
      "o": [
       "Маэстро-солист",
       "Аранжировщик",
       "Концертмейстер",
       "Дирижёр"
      ],
      "c": 3,
      "i": "Дирижёр руководит оркестром жестами.",
      "tm": 25,
      "rv": 8
     },
     {
      "t": "Сколько клавиш на стандартном фортепиано?",
      "o": [
       "66",
       "76",
       "100",
       "88"
      ],
      "c": 3,
      "i": "У стандартного фортепиано 88 клавиш: 52 белые и 36 чёрных.",
      "tm": 25,
      "rv": 8
     }
    ]
   }
  ]
 },
 "mq_film": {
  "title": "Кино и музыка",
  "emoji": "🎬",
  "desc": "4 раунда по 8 вопросов: узнайте фильм по песне или саундтреку.",
  "rounds": [
   {
    "title": "Хиты из кино",
    "desc": "Песни, ставшие визитной карточкой фильмов. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Звёздные войны",
       "Footloose",
       "Титаник",
       "Список Шиндлера"
      ],
      "c": 2,
      "s": "Céline Dion My Heart Will Go On",
      "i": "«My Heart Will Go On» (Céline Dion) — фильм «Титаник».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "heart"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Тролли",
       "Танец-вспышка",
       "Начало",
       "Рокки III"
      ],
      "c": 3,
      "s": "Survivor Eye of the Tiger",
      "i": "«Eye of the Tiger» (Survivor) — фильм «Рокки III».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tiger"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Гарри Поттер и философский камень",
       "Назад в будущее",
       "Форсаж 7",
       "007: Координаты «Скайфолл»"
      ],
      "c": 3,
      "s": "Adele Skyfall",
      "i": "«Skyfall» (Adele) — фильм «007: Координаты «Скайфолл»».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "skyfall"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "8 миля",
       "Аватар",
       "Побег из Шоушенка",
       "Звезда родилась"
      ],
      "c": 0,
      "s": "Eminem Lose Yourself",
      "i": "«Lose Yourself» (Eminem) — фильм «8 миля».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "yourself"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Список Шиндлера",
       "Бриллиантовая рука",
       "Начало",
       "Телохранитель"
      ],
      "c": 3,
      "s": "Whitney Houston I Will Always Love You",
      "i": "«I Will Always Love You» (Whitney Houston) — фильм «Телохранитель».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "always"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Бриллиантовая рука",
       "Люди в чёрном",
       "Лучшие подруги",
       "Лихорадка субботним вечером"
      ],
      "c": 3,
      "s": "Bee Gees Stayin' Alive",
      "i": "«Stayin' Alive» (Bee Gees) — фильм «Лихорадка субботним вечером».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "stayin"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Лучшие подруги",
       "Танец-вспышка",
       "Грязные танцы",
       "Гарри Поттер и философский камень"
      ],
      "c": 0,
      "s": "Bette Midler Wind Beneath My Wings",
      "i": "«Wind Beneath My Wings» (Bette Midler) — фильм «Лучшие подруги».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beneath"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Робин Гуд: Принц воров",
       "Властелин колец",
       "Форрест Гамп",
       "Привидение"
      ],
      "c": 0,
      "s": "Bryan Adams (Everything I Do) I Do It for You",
      "i": "«(Everything I Do) I Do It for You» (Bryan Adams) — фильм «Робин Гуд: Принц воров».",
      "tm": 25,
      "rv": 9
     }
    ]
   },
   {
    "title": "Танцы и мелодрамы",
    "desc": "Танцевальные и романтические фильмы. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Танец-вспышка",
       "Криминальное чтиво",
       "Начало",
       "Бриллиантовая рука"
      ],
      "c": 1,
      "s": "Dick Dale Misirlou",
      "i": "«Misirlou» (Dick Dale) — фильм «Криминальное чтиво».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "misirlou"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Footloose",
       "Телохранитель",
       "Опасные мысли",
       "Люди в чёрном"
      ],
      "c": 0,
      "s": "Kenny Loggins Footloose",
      "i": "«Footloose» (Kenny Loggins) — фильм «Footloose».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "footloose"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Терминатор 2",
       "Звезда родилась",
       "Танец-вспышка",
       "007: Координаты «Скайфолл»"
      ],
      "c": 2,
      "s": "Irene Cara Flashdance... What a Feeling",
      "i": "«Flashdance... What a Feeling» (Irene Cara) — фильм «Танец-вспышка».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "flashdance"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Танец-вспышка",
       "8 миля",
       "Грязные танцы",
       "Пираты Карибского моря"
      ],
      "c": 2,
      "s": "Bill Medley (I've Had) The Time of My Life",
      "i": "«(I've Had) The Time of My Life» (Bill Medley) — фильм «Грязные танцы».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "time"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Выпускник",
       "Грязные танцы",
       "Титаник",
       "Иван Васильевич меняет профессию"
      ],
      "c": 0,
      "s": "Simon & Garfunkel Mrs. Robinson",
      "i": "«Mrs. Robinson» (Simon & Garfunkel) — фильм «Выпускник».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "robinson"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Привидение",
       "Форрест Гамп",
       "Властелин колец",
       "Иван Васильевич меняет профессию"
      ],
      "c": 0,
      "s": "The Righteous Brothers Unchained Melody",
      "i": "«Unchained Melody» (The Righteous Brothers) — фильм «Привидение».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "unchained"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Звезда родилась",
       "Пираты Карибского моря",
       "Гадкий я 2",
       "Бриллиантовая рука"
      ],
      "c": 0,
      "s": "Lady Gaga Shallow",
      "i": "«Shallow» (Lady Gaga) — фильм «Звезда родилась».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shallow"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Назад в будущее",
       "Звезда родилась",
       "Коктейль",
       "Лучшие подруги"
      ],
      "c": 2,
      "s": "Bobby McFerrin Don't Worry, Be Happy",
      "i": "«Don't Worry, Be Happy» (Bobby McFerrin) — фильм «Коктейль».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "worry"
      ]
     }
    ]
   },
   {
    "title": "Блокбастеры",
    "desc": "Боевики и семейное кино. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Люди в чёрном",
       "Тролли",
       "Бриллиантовая рука",
       "Рокки III"
      ],
      "c": 0,
      "s": "Will Smith Men in Black",
      "i": "«Men in Black» (Will Smith) — фильм «Люди в чёрном».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "black"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Лучшие подруги",
       "Матрица",
       "Охотники за привидениями",
       "Мальчишник в Вегасе"
      ],
      "c": 2,
      "s": "Ray Parker Jr. Ghostbusters",
      "i": "«Ghostbusters» (Ray Parker Jr.) — фильм «Охотники за привидениями».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "ghostbusters"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Хороший, плохой, злой",
       "Форсаж 7",
       "Охотники за привидениями",
       "Властелин колец"
      ],
      "c": 1,
      "s": "Wiz Khalifa See You Again",
      "i": "«See You Again» (Wiz Khalifa) — фильм «Форсаж 7».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "again"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Армагеддон",
       "Привидение",
       "Титаник",
       "Гадкий я 2"
      ],
      "c": 0,
      "s": "Aerosmith I Don't Want to Miss a Thing",
      "i": "«I Don't Want to Miss a Thing» (Aerosmith) — фильм «Армагеддон».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "thing"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Лучшие подруги",
       "Гладиатор",
       "Опасные мысли",
       "Лихорадка субботним вечером"
      ],
      "c": 2,
      "s": "Coolio Gangsta's Paradise",
      "i": "«Gangsta's Paradise» (Coolio) — фильм «Опасные мысли».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "gangstas"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Лучший стрелок",
       "Грязные танцы",
       "Форрест Гамп",
       "Коктейль"
      ],
      "c": 0,
      "s": "Kenny Loggins Danger Zone",
      "i": "«Danger Zone» (Kenny Loggins) — фильм «Лучший стрелок».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "danger"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Назад в будущее",
       "Привидение",
       "Тролли",
       "Рокки III"
      ],
      "c": 2,
      "s": "Justin Timberlake Can't Stop the Feeling!",
      "i": "«Can't Stop the Feeling!» (Justin Timberlake) — фильм «Тролли».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "feeling"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Криминальное чтиво",
       "Гадкий я 2",
       "Рокки III",
       "Терминатор 2"
      ],
      "c": 1,
      "s": "Pharrell Williams Happy",
      "i": "«Happy» (Pharrell Williams) — фильм «Гадкий я 2».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "happy"
      ]
     }
    ]
   },
   {
    "title": "Оркестровые темы",
    "desc": "Музыка великих композиторов кино. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Лучшие подруги",
       "Начало",
       "Форсаж 7",
       "Привидение"
      ],
      "c": 1,
      "s": "Hans Zimmer Time",
      "i": "«Time» (Hans Zimmer) — фильм «Начало».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "time"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Гладиатор",
       "Охотники за привидениями",
       "Пираты Карибского моря",
       "Бриллиантовая рука"
      ],
      "c": 2,
      "s": "Klaus Badelt He's a Pirate",
      "i": "«He's a Pirate» (Klaus Badelt) — фильм «Пираты Карибского моря».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "pirate"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Форсаж 7",
       "Гладиатор",
       "Лучшие подруги",
       "Пираты Карибского моря"
      ],
      "c": 1,
      "s": "Hans Zimmer Now We Are Free",
      "i": "«Now We Are Free» (Hans Zimmer) — фильм «Гладиатор».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "free"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Иван Васильевич меняет профессию",
       "Армагеддон",
       "Титаник",
       "Гарри Поттер и философский камень"
      ],
      "c": 3,
      "s": "John Williams Hedwig's Theme",
      "i": "«Hedwig's Theme» (John Williams) — фильм «Гарри Поттер и философский камень».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "hedwigs"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Лучшие подруги",
       "Хороший, плохой, злой",
       "Назад в будущее",
       "Звёздные войны"
      ],
      "c": 3,
      "s": "John Williams The Imperial March",
      "i": "«The Imperial March» (John Williams) — фильм «Звёздные войны».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "imperial"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Назад в будущее",
       "Интерстеллар",
       "Выпускник",
       "Аватар"
      ],
      "c": 1,
      "s": "Hans Zimmer Cornfield Chase",
      "i": "«Cornfield Chase» (Hans Zimmer) — фильм «Интерстеллар».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "cornfield"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Назад в будущее",
       "Матрица",
       "Опасные мысли",
       "Список Шиндлера"
      ],
      "c": 3,
      "s": "John Williams Theme from Schindler's List",
      "i": "«Theme from Schindler's List» (John Williams) — фильм «Список Шиндлера».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "schindlers"
      ]
     },
     {
      "t": "Из какого фильма эта музыка?",
      "o": [
       "Список Шиндлера",
       "Звёздные войны",
       "Хороший, плохой, злой",
       "Привидение"
      ],
      "c": 2,
      "s": "Ennio Morricone The Good, the Bad and the Ugly",
      "i": "«The Good, the Bad and the Ugly» (Ennio Morricone) — фильм «Хороший, плохой, злой».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "good"
      ]
     }
    ]
   }
  ]
 },
 "mq_cart": {
  "title": "Мультфильмы и песни",
  "emoji": "🧸",
  "desc": "3 раунда по 8 вопросов: узнайте мультфильм по песне — от Disney до «Союзмультфильма».",
  "rounds": [
   {
    "title": "Классика Disney",
    "desc": "Песни из золотой эры анимации. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Моана",
       "Покахонтас",
       "Красавица и чудовище",
       "Король Лев"
      ],
      "c": 3,
      "s": "Elton John Can You Feel the Love Tonight",
      "i": "«Can You Feel the Love Tonight» — мультфильм «Король Лев».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tonight"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Русалочка",
       "Покахонтас",
       "Ледниковый период",
       "Тарзан"
      ],
      "c": 0,
      "s": "Jodi Benson Part of Your World",
      "i": "«Part of Your World» — мультфильм «Русалочка».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "world"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Тарзан",
       "Аладдин",
       "Madagascar",
       "Мама для мамонтёнка"
      ],
      "c": 1,
      "s": "Peabo Bryson A Whole New World",
      "i": "«A Whole New World» — мультфильм «Аладдин».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "whole"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Маша и Медведь",
       "Книга джунглей",
       "История игрушек",
       "Мама для мамонтёнка"
      ],
      "c": 1,
      "s": "Louis Prima I Wan'na Be Like You",
      "i": "«I Wan'na Be Like You» — мультфильм «Книга джунглей».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "wanna"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Маша и Медведь",
       "Крошка Енот",
       "Холодное сердце",
       "Тарзан"
      ],
      "c": 3,
      "s": "Phil Collins You'll Be in My Heart",
      "i": "«You'll Be in My Heart» — мультфильм «Тарзан».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "youll"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Тайна Коко",
       "Красавица и чудовище",
       "История игрушек",
       "Винни-Пух"
      ],
      "c": 1,
      "s": "Celine Dion Beauty and the Beast",
      "i": "«Beauty and the Beast» — мультфильм «Красавица и чудовище».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beauty"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Король Лев",
       "Мастер Шифу",
       "Мулан",
       "Покахонтас"
      ],
      "c": 3,
      "s": "Judy Kuhn Colors of the Wind",
      "i": "«Colors of the Wind» — мультфильм «Покахонтас».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "colors"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Мулан",
       "Тайна Коко",
       "Madagascar",
       "Энканто"
      ],
      "c": 0,
      "s": "Lea Salonga Reflection",
      "i": "«Reflection» — мультфильм «Мулан».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "reflection"
      ]
     }
    ]
   },
   {
    "title": "Новая волна",
    "desc": "Песни из мультфильмов XXI века. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Холодное сердце",
       "Мама для мамонтёнка",
       "Красавица и чудовище",
       "Винни-Пух"
      ],
      "c": 0,
      "s": "Idina Menzel Let It Go",
      "i": "«Let It Go» — мультфильм «Холодное сердце».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Красавица и чудовище",
       "Малыш и Карлсон",
       "Моана",
       "Ну, погоди!"
      ],
      "c": 2,
      "s": "Auli'i Cravalho How Far I'll Go",
      "i": "«How Far I'll Go» — мультфильм «Моана».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Мулан",
       "Мастер Шифу",
       "История игрушек",
       "Тайна Коко"
      ],
      "c": 2,
      "s": "Randy Newman You've Got a Friend in Me",
      "i": "«You've Got a Friend in Me» — мультфильм «История игрушек».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "friend"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Как львёнок и черепаха пели песню",
       "Холодное сердце",
       "Шрек",
       "Книга джунглей"
      ],
      "c": 2,
      "s": "Smash Mouth All Star",
      "i": "«All Star» — мультфильм «Шрек».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "star"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Бременские музыканты",
       "Зверополис",
       "Винни-Пух",
       "Тайна Коко"
      ],
      "c": 3,
      "s": "Miguel Remember Me",
      "i": "«Remember Me» — мультфильм «Тайна Коко».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "remember"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Энканто",
       "Моана",
       "Крошка Енот",
       "Винни-Пух"
      ],
      "c": 0,
      "s": "Carolina Gaitán We Don't Talk About Bruno",
      "i": "«We Don't Talk About Bruno» — мультфильм «Энканто».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "about"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Madagascar",
       "Холодное сердце",
       "Зверополис",
       "Тайна Коко"
      ],
      "c": 2,
      "s": "Shakira Try Everything",
      "i": "«Try Everything» — мультфильм «Зверополис».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "everything"
      ]
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Рапунцель: Запутанная история",
       "Тарзан",
       "Покахонтас",
       "Книга джунглей"
      ],
      "c": 0,
      "s": "Mandy Moore I See the Light",
      "i": "«I See the Light» — мультфильм «Рапунцель: Запутанная история».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "light"
      ]
     }
    ]
   },
   {
    "title": "Наши мультфильмы",
    "desc": "Песни из любимых советских мультфильмов. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Как львёнок и черепаха пели песню",
       "Ледниковый период",
       "Крокодил Гена",
       "Холодное сердце"
      ],
      "c": 2,
      "s": "Владимир Ушаков Пусть бегут неуклюже",
      "i": "«Пусть бегут неуклюже» — мультфильм «Крокодил Гена».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Чебурашка",
       "Крокодил Гена",
       "Малыш и Карлсон",
       "Красавица и чудовище"
      ],
      "c": 0,
      "s": "Владимир Ушаков Голубой вагон",
      "i": "«Голубой вагон» — мультфильм «Чебурашка».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Холодное сердце",
       "Как львёнок и черепаха пели песню",
       "Бременские музыканты",
       "Красавица и чудовище"
      ],
      "c": 2,
      "s": "Олег Анофриев Ничего на свете лучше нету",
      "i": "«Ничего на свете лучше нету» — мультфильм «Бременские музыканты».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Зверополис",
       "Шрек",
       "Зима в Простоквашино",
       "Русалочка"
      ],
      "c": 2,
      "s": "Ольга Зарубина Кабы не было зимы",
      "i": "«Кабы не было зимы» — мультфильм «Зима в Простоквашино».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Красавица и чудовище",
       "Умка",
       "Вверх",
       "Как львёнок и черепаха пели песню"
      ],
      "c": 3,
      "s": "Герман Гаврилов Я на солнышке лежу",
      "i": "«Я на солнышке лежу» — мультфильм «Как львёнок и черепаха пели песню».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Холодное сердце",
       "Умка",
       "Русалочка",
       "Тарзан"
      ],
      "c": 1,
      "s": "Яна Поплавская Колыбельная медведицы",
      "i": "«Колыбельная медведицы» — мультфильм «Умка».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Тайна Коко",
       "История игрушек",
       "Мама для мамонтёнка",
       "Маша и Медведь"
      ],
      "c": 2,
      "s": "Татьяна Чижова По волнам моя качай",
      "i": "«По волнам моя качай» — мультфильм «Мама для мамонтёнка».",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Из какого мультфильма эта песня?",
      "o": [
       "Бременские музыканты",
       "Крошка Енот",
       "Малыш и Карлсон",
       "Тайна Коко"
      ],
      "c": 1,
      "s": "Ольга Рождественская Улыбка",
      "i": "«Улыбка» — мультфильм «Крошка Енот».",
      "tm": 25,
      "rv": 9
     }
    ]
   }
  ]
 },
 "mq_city": {
  "title": "Города и песни",
  "emoji": "🌆",
  "desc": "3 раунда по 8 вопросов: о каком городе поётся в песне.",
  "rounds": [
   {
    "title": "Америка",
    "desc": "Песни про американские города. 8 вопросов.",
    "questions": [
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Лас-Вегас",
       "Филадельфия",
       "Нью-Йорк",
       "Владивосток"
      ],
      "c": 2,
      "s": "Frank Sinatra New York, New York",
      "i": "Frank Sinatra — «New York, New York»: Нью-Йорк.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "york"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Рио-де-Жанейро",
       "Чикаго",
       "Нью-Йорк",
       "Стамбул"
      ],
      "c": 2,
      "s": "Alicia Keys Empire State of Mind",
      "i": "Alicia Keys — «Empire State of Mind»: Нью-Йорк.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "empire"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Одесса",
       "Мюнхен",
       "Нью-Йорк",
       "Санкт-Петербург"
      ],
      "c": 2,
      "s": "Sting Englishman in New York",
      "i": "Sting — «Englishman in New York»: Нью-Йорк.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "englishman"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Берлин",
       "Нью-Йорк",
       "Мадрид",
       "Лас-Вегас"
      ],
      "c": 1,
      "s": "Taylor Swift Welcome to New York",
      "i": "Taylor Swift — «Welcome to New York»: Нью-Йорк.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "welcome"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Чикаго",
       "Владивосток",
       "Мюнхен",
       "Нью-Йорк"
      ],
      "c": 0,
      "s": "Frank Sinatra Chicago",
      "i": "Frank Sinatra — «Chicago»: Чикаго.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "chicago"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Париж",
       "Вавилон",
       "Сидней",
       "Лас-Вегас"
      ],
      "c": 3,
      "s": "Elvis Presley Viva Las Vegas",
      "i": "Elvis Presley — «Viva Las Vegas»: Лас-Вегас.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "vegas"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Лос-Анджелес",
       "Владивосток",
       "Вавилон",
       "Рим"
      ],
      "c": 0,
      "s": "The Doors L.A. Woman",
      "i": "The Doors — «L.A. Woman»: Лос-Анджелес.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "woman"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Вавилон",
       "Филадельфия",
       "Ливерпуль",
       "Лос-Анджелес"
      ],
      "c": 1,
      "s": "Elton John Philadelphia Freedom",
      "i": "Elton John — «Philadelphia Freedom»: Филадельфия.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "philadelphia"
      ]
     }
    ]
   },
   {
    "title": "Европа и Рио",
    "desc": "Парижские бульвары и бразильские пляжи. 8 вопросов.",
    "questions": [
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Токио",
       "Мюнхен",
       "Прага",
       "Париж"
      ],
      "c": 3,
      "s": "Joe Dassin Les Champs-Élysées",
      "i": "Joe Dassin — «Les Champs-Élysées»: Париж.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "champs"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Одесса",
       "Рим",
       "Прага",
       "Париж"
      ],
      "c": 3,
      "s": "Édith Piaf Sous le ciel de Paris",
      "i": "Édith Piaf — «Sous le ciel de Paris»: Париж.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "paris"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Мадрид",
       "Рим",
       "Ливерпуль",
       "Сидней"
      ],
      "c": 1,
      "s": "Dean Martin On an Evening in Roma",
      "i": "Dean Martin — «On an Evening in Roma»: Рим.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "evening"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Лондон",
       "Прага",
       "Санкт-Петербург",
       "Ливерпуль"
      ],
      "c": 3,
      "s": "The Beatles Penny Lane",
      "i": "The Beatles — «Penny Lane»: Ливерпуль.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "penny"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Лас-Вегас",
       "Париж",
       "Берлин",
       "Лондон"
      ],
      "c": 3,
      "s": "Pet Shop Boys West End Girls",
      "i": "Pet Shop Boys — «West End Girls»: Лондон.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "girls"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Рио-де-Жанейро",
       "Сидней",
       "Москва",
       "Берлин"
      ],
      "c": 0,
      "s": "Duran Duran Rio",
      "i": "Duran Duran — «Rio»: Рио-де-Жанейро.",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Филадельфия",
       "Рио-де-Жанейро",
       "Одесса",
       "Мадрид"
      ],
      "c": 1,
      "s": "Barry Manilow Copacabana",
      "i": "Barry Manilow — «Copacabana»: Рио-де-Жанейро.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "copacabana"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Париж",
       "Стамбул",
       "Вавилон",
       "Лос-Анджелес"
      ],
      "c": 2,
      "s": "Boney M. Rivers of Babylon",
      "i": "Boney M. — «Rivers of Babylon»: Вавилон.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "babylon"
      ]
     }
    ]
   },
   {
    "title": "Москва, Питер и не только",
    "desc": "Столицы, северные города и мировые хиты. 8 вопросов.",
    "questions": [
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Токио",
       "Прага",
       "Москва",
       "Лос-Анджелес"
      ],
      "c": 2,
      "s": "Scorpions Wind of Change",
      "i": "Scorpions — «Wind of Change»: Москва.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "change"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Филадельфия",
       "Сидней",
       "Москва",
       "Лас-Вегас"
      ],
      "c": 2,
      "s": "Rammstein Moskau",
      "i": "Rammstein — «Moskau»: Москва.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "moskau"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Чикаго",
       "Владивосток",
       "Стамбул",
       "Сидней"
      ],
      "c": 1,
      "s": "Мумий Тролль Владивосток 2000",
      "i": "Мумий Тролль — «Владивосток 2000»: Владивосток.",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Филадельфия",
       "Санкт-Петербург",
       "Ливерпуль",
       "Мюнхен"
      ],
      "c": 1,
      "s": "Игорь Корнелюк Город, которого нет",
      "i": "Игорь Корнелюк — «Город, которого нет»: Санкт-Петербург.",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Москва",
       "Лас-Вегас",
       "Филадельфия",
       "Прага"
      ],
      "c": 2,
      "s": "Bruce Springsteen Streets of Philadelphia",
      "i": "Bruce Springsteen — «Streets of Philadelphia»: Филадельфия.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "philadelphia"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Буэнос-Айрес",
       "Санкт-Петербург",
       "Филадельфия",
       "Рим"
      ],
      "c": 0,
      "s": "Madonna Don't Cry for Me Argentina",
      "i": "Madonna — «Don't Cry for Me Argentina»: Буэнос-Айрес.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "argentina"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Санкт-Петербург",
       "Чикаго",
       "Лос-Анджелес",
       "Лондон"
      ],
      "c": 2,
      "s": "Red Hot Chili Peppers Under the Bridge",
      "i": "Red Hot Chili Peppers — «Under the Bridge»: Лос-Анджелес.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "bridge"
      ]
     },
     {
      "t": "О каком городе эта песня?",
      "o": [
       "Ливерпуль",
       "Нью-Йорк",
       "Лас-Вегас",
       "Рио-де-Жанейро"
      ],
      "c": 3,
      "s": "Antônio Carlos Jobim The Girl from Ipanema",
      "i": "Antônio Carlos Jobim — «The Girl from Ipanema»: Рио-де-Жанейро.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "ipanema"
      ]
     }
    ]
   }
  ]
 },
 "mq_tv": {
  "title": "ТВ и сериалы: заставки",
  "emoji": "📺",
  "desc": "3 раунда по 8 вопросов: узнайте сериал по музыке из заставки.",
  "rounds": [
   {
    "title": "Телевизионная классика",
    "desc": "Заставки, которые знает каждый. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Игра престолов",
       "Безумцы",
       "Наследники",
       "Пацаны"
      ],
      "c": 0,
      "s": "Ramin Djawadi Game of Thrones Main Title",
      "i": "«Game of Thrones Main Title» — Игра престолов.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "thrones"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Нарко",
       "Секретные материалы",
       "Друзья",
       "Настоящий детектив"
      ],
      "c": 2,
      "s": "The Rembrandts I'll Be There for You",
      "i": "«I'll Be There for You» — Друзья.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "there"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Острые козырьки",
       "Ходячие мертвецы",
       "Нарко",
       "Симпсоны"
      ],
      "c": 3,
      "s": "Danny Elfman The Simpsons Theme",
      "i": "«The Simpsons Theme» — Симпсоны.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "simpsons"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Твин Пикс",
       "Друзья",
       "Очень странные дела",
       "Ведьмак"
      ],
      "c": 2,
      "s": "Kyle Dixon & Michael Stein Stranger Things Main Title",
      "i": "«Stranger Things Main Title» — Очень странные дела.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "stranger"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Симпсоны",
       "Нарко",
       "Секретные материалы",
       "Клиника"
      ],
      "c": 2,
      "s": "Mark Snow The X-Files Theme",
      "i": "«The X-Files Theme» — Секретные материалы.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "files"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Пацаны",
       "Спасатели Малибу",
       "Клан Сопрано",
       "Настоящий детектив"
      ],
      "c": 2,
      "s": "Alabama 3 Woke Up This Morning",
      "i": "«Woke Up This Morning» — Клан Сопрано.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "morning"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Доктор Хаус",
       "Рик и Морти",
       "Мир Дикого Запада",
       "Шерлок"
      ],
      "c": 0,
      "s": "Massive Attack Teardrop",
      "i": "«Teardrop» — Доктор Хаус.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "teardrop"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Мандалорец",
       "Острые козырьки",
       "Симпсоны",
       "Спасатели Малибу"
      ],
      "c": 1,
      "s": "Nick Cave & The Bad Seeds Red Right Hand",
      "i": "«Red Right Hand» — Острые козырьки.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "right"
      ]
     }
    ]
   },
   {
    "title": "Комедии и драмы",
    "desc": "Мелодии из любимых сериалов. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Ходячие мертвецы",
       "Побег",
       "Теория большого взрыва",
       "Секретные материалы"
      ],
      "c": 2,
      "s": "Barenaked Ladies The History of Everything",
      "i": "«The History of Everything» — Теория большого взрыва.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "everything"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Корона",
       "Клиника",
       "Доктор Кто",
       "Как я встретил вашу маму"
      ],
      "c": 3,
      "s": "The Solids Hey Beautiful",
      "i": "«Hey Beautiful» — Как я встретил вашу маму.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beautiful"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Безумцы",
       "Как я встретил вашу маму",
       "Клиника",
       "Нарко"
      ],
      "c": 2,
      "s": "Lazlo Bane Superman",
      "i": "«Superman» — Клиника.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "superman"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Шерлок",
       "Нарко",
       "Весёлая компания",
       "Твин Пикс"
      ],
      "c": 3,
      "s": "Angelo Badalamenti Twin Peaks Theme",
      "i": "«Twin Peaks Theme» — Твин Пикс.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "peaks"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Розовая пантера",
       "Доктор Хаус",
       "Нарко",
       "Мир Дикого Запада"
      ],
      "c": 0,
      "s": "Henry Mancini The Pink Panther Theme",
      "i": "«The Pink Panther Theme» — Розовая пантера.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "panther"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Пацаны",
       "Нарко",
       "Мандалорец",
       "Спасатели Малибу"
      ],
      "c": 3,
      "s": "Jimi Jamison I'm Always Here",
      "i": "«I'm Always Here» — Спасатели Малибу.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "always"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Мир Дикого Запада",
       "Карточный домик",
       "Наследники",
       "Рик и Морти"
      ],
      "c": 2,
      "s": "Nicholas Britell Succession Main Title",
      "i": "«Succession Main Title» — Наследники.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "succession"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Игра престолов",
       "Побег",
       "Корона",
       "Ведьмак"
      ],
      "c": 3,
      "s": "Joey Batey Toss a Coin to Your Witcher",
      "i": "«Toss a Coin to Your Witcher» — Ведьмак.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "witcher"
      ]
     }
    ]
   },
   {
    "title": "Новая эпоха стриминга",
    "desc": "Музыка современных сериалов. 8 вопросов.",
    "questions": [
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Ходячие мертвецы",
       "Мир Дикого Запада",
       "Весёлая компания",
       "Пацаны"
      ],
      "c": 2,
      "s": "Gary Portnoy Where Everybody Knows Your Name",
      "i": "«Where Everybody Knows Your Name» — Весёлая компания.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "everybody"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Безумцы",
       "Доктор Кто",
       "Мир Дикого Запада",
       "Викинги"
      ],
      "c": 2,
      "s": "Ramin Djawadi Westworld Main Title",
      "i": "«Westworld Main Title» — Мир Дикого Запада.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "westworld"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Ведьмак",
       "Ходячие мертвецы",
       "Мандалорец",
       "Пацаны"
      ],
      "c": 2,
      "s": "Ludwig Göransson The Mandalorian",
      "i": "«The Mandalorian» — Мандалорец.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "mandalorian"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Доктор Кто",
       "Рик и Морти",
       "Побег",
       "Карточный домик"
      ],
      "c": 3,
      "s": "Jeff Beal House of Cards Main Title",
      "i": "«House of Cards Main Title» — Карточный домик.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "house"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Доктор Кто",
       "Рик и Морти",
       "Безумцы",
       "Мандалорец"
      ],
      "c": 2,
      "s": "RJD2 A Beautiful Mine",
      "i": "«A Beautiful Mine» — Безумцы.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "beautiful"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Побег",
       "Друзья",
       "Настоящий детектив",
       "Корона"
      ],
      "c": 2,
      "s": "The Handsome Family Far from Any Road",
      "i": "«Far from Any Road» — Настоящий детектив.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "from"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Острые козырьки",
       "Очень странные дела",
       "Как я встретил вашу маму",
       "Викинги"
      ],
      "c": 3,
      "s": "Fever Ray If I Had a Heart",
      "i": "«If I Had a Heart» — Викинги.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "heart"
      ]
     },
     {
      "t": "Из какого сериала эта музыка?",
      "o": [
       "Нарко",
       "Доктор Кто",
       "Настоящий детектив",
       "Розовая пантера"
      ],
      "c": 0,
      "s": "Rodrigo Amarante Tuyo",
      "i": "«Tuyo» — Нарко.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "tuyo"
      ]
     }
    ]
   }
  ]
 },
 "mq_meme": {
  "title": "Мемы и музыка",
  "emoji": "😂",
  "desc": "3 раунда по 8 вопросов: песни, ставшие интернет-мемами и вирусными трендами.",
  "rounds": [
   {
    "title": "Легенды интернета",
    "desc": "Песни, с которых начались мемы. 8 вопросов.",
    "questions": [
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Mr. Oizo",
       "Rick Astley",
       "Luis Fonsi",
       "Darude"
      ],
      "c": 1,
      "s": "Rick Astley Never Gonna Give You Up",
      "i": "Rick Astley — «Never Gonna Give You Up». Рикролл — главный «обман» интернета.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "never"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "O-Zone",
       "Baauer",
       "Smash Mouth",
       "Crazy Frog"
      ],
      "c": 0,
      "s": "O-Zone Dragostea din tei",
      "i": "O-Zone — «Dragostea din tei». Мем «Numa Numa» 2004 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "dragostea"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "PSY",
       "Mr. Oizo",
       "Little Big",
       "Rick Astley"
      ],
      "c": 0,
      "s": "PSY Gangnam Style",
      "i": "PSY — «Gangnam Style». Первое видео на YouTube, набравшее миллиард просмотров.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "gangnam"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Los del Río",
       "Little Big",
       "Darude",
       "Baauer"
      ],
      "c": 3,
      "s": "Baauer Harlem Shake",
      "i": "Baauer — «Harlem Shake». Танцевальный мем 2013 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "harlem"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Loituma",
       "Rick Astley",
       "Kate Bush",
       "Rebecca Black"
      ],
      "c": 3,
      "s": "Rebecca Black Friday",
      "i": "Rebecca Black — «Friday». Клип 2011 года, ставший одним из первых вирусных видео.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "friday"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Анна Герман",
       "Звери",
       "Валерий Меладзе",
       "Эдуард Хиль"
      ],
      "c": 3,
      "s": "Эдуард Хиль Трололо",
      "i": "Эдуард Хиль — «Трололо». «Мистер Трололо» — вирусный ролик 2009 года.",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "O-Zone",
       "Los del Río",
       "Crazy Frog",
       "Aqua"
      ],
      "c": 2,
      "s": "Crazy Frog Axel F",
      "i": "Crazy Frog — «Axel F». Рингтон «Crazy Frog» нулевых.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "axel"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Darude",
       "Little Big",
       "O-Zone",
       "Crazy Frog"
      ],
      "c": 0,
      "s": "Darude Sandstorm",
      "i": "Darude — «Sandstorm». Классический мем про «Darude — Sandstorm».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "sandstorm"
      ]
     }
    ]
   },
   {
    "title": "Танцы и челленджи",
    "desc": "Тренды, которые танцевал весь мир. 8 вопросов.",
    "questions": [
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Pinkfong",
       "Mr. Oizo",
       "Smash Mouth",
       "Drake"
      ],
      "c": 2,
      "s": "Smash Mouth All Star",
      "i": "Smash Mouth — «All Star». Мемы про «Шрека» и «All Star».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "star"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Loituma",
       "Drake",
       "Haddaway",
       "Doja Cat"
      ],
      "c": 0,
      "s": "Loituma Ievan Polkka",
      "i": "Loituma — «Ievan Polkka». Мем «Leekspin».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "polkka"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Lil Nas X",
       "Rednex",
       "Los del Río",
       "Ylvis"
      ],
      "c": 0,
      "s": "Lil Nas X Old Town Road",
      "i": "Lil Nas X — «Old Town Road». Хит и мем 2019 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "town"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Aqua",
       "Luis Fonsi",
       "Doja Cat",
       "Crazy Frog"
      ],
      "c": 1,
      "s": "Luis Fonsi Despacito",
      "i": "Luis Fonsi — «Despacito». Самое просматриваемое видео своего времени.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "despacito"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Little Big",
       "PSY",
       "Pinkfong",
       "Rebecca Black"
      ],
      "c": 0,
      "s": "Little Big Skibidi",
      "i": "Little Big — «Skibidi». Танцевальный челлендж 2018 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "skibidi"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Drake",
       "Mr. Oizo",
       "Doja Cat",
       "Kate Bush"
      ],
      "c": 0,
      "s": "Drake In My Feelings",
      "i": "Drake — «In My Feelings». Челлендж #InMyFeelings.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "feelings"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Luis Fonsi",
       "Smash Mouth",
       "Ylvis",
       "Pinkfong"
      ],
      "c": 2,
      "s": "Ylvis The Fox",
      "i": "Ylvis — «The Fox». «Что говорит лиса?» — вирусный хит 2013 года.",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Los del Río",
       "Loituma",
       "O-Zone",
       "Aqua"
      ],
      "c": 0,
      "s": "Los del Río Macarena",
      "i": "Los del Río — «Macarena». Танец «Макарена» 1996 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "macarena"
      ]
     }
    ]
   },
   {
    "title": "Вирусные хиты",
    "desc": "Хиты, прославленные соцсетями. 8 вопросов.",
    "questions": [
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Aqua",
       "Rednex",
       "Loituma",
       "Carly Rae Jepsen"
      ],
      "c": 3,
      "s": "Carly Rae Jepsen Call Me Maybe",
      "i": "Carly Rae Jepsen — «Call Me Maybe». Лип-синк мемы 2012 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "maybe"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "PSY",
       "Mr. Oizo",
       "Pinkfong",
       "Doja Cat"
      ],
      "c": 3,
      "s": "Doja Cat Say So",
      "i": "Doja Cat — «Say So». Танцевальный тренд TikTok.",
      "tm": 25,
      "rv": 9
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Doja Cat",
       "Aqua",
       "Mr. Oizo",
       "Luis Fonsi"
      ],
      "c": 2,
      "s": "Mr. Oizo Flat Beat",
      "i": "Mr. Oizo — «Flat Beat». Жёлтая марионетка Flat Eric из рекламы.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "flat"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Kate Bush",
       "Haddaway",
       "Pinkfong",
       "Loituma"
      ],
      "c": 2,
      "s": "Pinkfong Baby Shark",
      "i": "Pinkfong — «Baby Shark». Детская песня-челлендж 2018 года.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "shark"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Rednex",
       "Haddaway",
       "Carly Rae Jepsen",
       "Smash Mouth"
      ],
      "c": 0,
      "s": "Rednex Cotton Eye Joe",
      "i": "Rednex — «Cotton Eye Joe». Танцевальный хит 90-х и мем.",
      "tm": 25,
      "rv": 9,
      "mu": [
       "cotton"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Doja Cat",
       "Drake",
       "Carly Rae Jepsen",
       "Haddaway"
      ],
      "c": 3,
      "s": "Haddaway What Is Love",
      "i": "Haddaway — «What Is Love». Мем с кивающими головами из «Ночи в «Роксбери».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "what"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Aqua",
       "Baauer",
       "Little Big",
       "Loituma"
      ],
      "c": 0,
      "s": "Aqua Barbie Girl",
      "i": "Aqua — «Barbie Girl». Тренд после фильма «Барби».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "barbie"
      ]
     },
     {
      "t": "Эта песня стала интернет-мемом или вирусным трендом. Кто её исполняет?",
      "o": [
       "Smash Mouth",
       "Kate Bush",
       "Pinkfong",
       "Loituma"
      ],
      "c": 1,
      "s": "Kate Bush Running Up That Hill",
      "i": "Kate Bush — «Running Up That Hill». Вернулась в чарты благодаря «Очень странным делам».",
      "tm": 25,
      "rv": 9,
      "mu": [
       "running"
      ]
     }
    ]
   }
  ]
 },
 "mq_covers": {
  "title": "Обложки альбомов",
  "emoji": "🖼️",
  "desc": "4 раунда по 8 вопросов: узнайте альбом по размытой обложке — она постепенно проясняется.",
  "rounds": [
   {
    "title": "Классика рока",
    "desc": "Легендарные обложки 60-х и 70-х. 8 вопросов.",
    "questions": [
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "The Beatles — Abbey Road",
       "Oasis — (What's the Story) Morning Glory?",
       "Dua Lipa — Future Nostalgia",
       "AC/DC — Back in Black"
      ],
      "c": 0,
      "w": "Abbey Road",
      "m": "blur",
      "i": "The Beatles — Abbey Road.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Radiohead — OK Computer",
       "Dua Lipa — Future Nostalgia",
       "Fleetwood Mac — Rumours",
       "Pink Floyd — The Dark Side of the Moon"
      ],
      "c": 3,
      "w": "The Dark Side of the Moon",
      "m": "blur",
      "i": "Pink Floyd — The Dark Side of the Moon.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Nirvana — Nevermind",
       "Michael Jackson — Bad",
       "Bruce Springsteen — Born in the U.S.A.",
       "Daft Punk — Random Access Memories"
      ],
      "c": 0,
      "w": "Nevermind",
      "m": "blur",
      "i": "Nirvana — Nevermind.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Michael Jackson — Thriller",
       "Daft Punk — Random Access Memories",
       "Fleetwood Mac — Rumours",
       "Radiohead — OK Computer"
      ],
      "c": 0,
      "w": "Thriller (album)",
      "m": "blur",
      "i": "Michael Jackson — Thriller.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "The Beatles — Revolver",
       "AC/DC — Back in Black",
       "Prince — Purple Rain",
       "The Beatles — Abbey Road"
      ],
      "c": 1,
      "w": "Back in Black",
      "m": "blur",
      "i": "AC/DC — Back in Black.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Fleetwood Mac — Rumours",
       "Prince — Purple Rain",
       "U2 — The Joshua Tree",
       "Led Zeppelin — Led Zeppelin IV"
      ],
      "c": 0,
      "w": "Rumours (album)",
      "m": "blur",
      "i": "Fleetwood Mac — Rumours.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Prince — Purple Rain",
       "Dua Lipa — Future Nostalgia",
       "Green Day — American Idiot",
       "Eagles — Hotel California"
      ],
      "c": 3,
      "w": "Hotel California (album)",
      "m": "blur",
      "i": "Eagles — Hotel California.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Led Zeppelin — Led Zeppelin IV",
       "Dua Lipa — Future Nostalgia",
       "Amy Winehouse — Back to Black",
       "Madonna — Like a Prayer"
      ],
      "c": 0,
      "w": "Led Zeppelin IV",
      "m": "blur",
      "i": "Led Zeppelin — Led Zeppelin IV.",
      "tm": 30,
      "rv": 9
     }
    ]
   },
   {
    "title": "Рок 80-х–90-х",
    "desc": "Альбомы, изменившие рок. 8 вопросов.",
    "questions": [
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "AC/DC — Back in Black",
       "Pink Floyd — The Wall",
       "Beyoncé — Lemonade",
       "Pink Floyd — The Dark Side of the Moon"
      ],
      "c": 1,
      "w": "The Wall",
      "m": "blur",
      "i": "Pink Floyd — The Wall.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Fleetwood Mac — Rumours",
       "The Beatles — Sgt. Pepper's Lonely Hearts Club Band",
       "Beyoncé — Lemonade",
       "Dua Lipa — Future Nostalgia"
      ],
      "c": 1,
      "w": "Sgt. Pepper's Lonely Hearts Club Band",
      "m": "blur",
      "i": "The Beatles — Sgt. Pepper's Lonely Hearts Club Band.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Oasis — (What's the Story) Morning Glory?",
       "AC/DC — Back in Black",
       "Queen — A Night at the Opera",
       "Guns N' Roses — Appetite for Destruction"
      ],
      "c": 3,
      "w": "Appetite for Destruction",
      "m": "blur",
      "i": "Guns N' Roses — Appetite for Destruction.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Pink Floyd — The Dark Side of the Moon",
       "Queen — A Night at the Opera",
       "Led Zeppelin — Led Zeppelin IV",
       "Eagles — Hotel California"
      ],
      "c": 1,
      "w": "A Night at the Opera (Queen album)",
      "m": "blur",
      "i": "Queen — A Night at the Opera.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "AC/DC — Back in Black",
       "Pink Floyd — The Dark Side of the Moon",
       "Eminem — The Marshall Mathers LP",
       "Amy Winehouse — Back to Black"
      ],
      "c": 3,
      "w": "Back to Black",
      "m": "blur",
      "i": "Amy Winehouse — Back to Black.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Linkin Park — Hybrid Theory",
       "Adele — 21",
       "Pink Floyd — The Dark Side of the Moon",
       "Green Day — Dookie"
      ],
      "c": 1,
      "w": "21 (Adele album)",
      "m": "blur",
      "i": "Adele — 21.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "The Beatles — Abbey Road",
       "Daft Punk — Random Access Memories",
       "Guns N' Roses — Appetite for Destruction",
       "Eagles — Hotel California"
      ],
      "c": 1,
      "w": "Random Access Memories",
      "m": "blur",
      "i": "Daft Punk — Random Access Memories.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Bruce Springsteen — Born in the U.S.A.",
       "Eagles — Hotel California",
       "Prince — Purple Rain",
       "Eminem — The Marshall Mathers LP"
      ],
      "c": 2,
      "w": "Purple Rain (album)",
      "m": "blur",
      "i": "Prince — Purple Rain.",
      "tm": 30,
      "rv": 9
     }
    ]
   },
   {
    "title": "Поп и R&B",
    "desc": "Поп-классика и современность. 8 вопросов.",
    "questions": [
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Green Day — American Idiot",
       "Oasis — (What's the Story) Morning Glory?",
       "U2 — The Joshua Tree",
       "Green Day — Dookie"
      ],
      "c": 2,
      "w": "The Joshua Tree",
      "m": "blur",
      "i": "U2 — The Joshua Tree.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Pink Floyd — The Dark Side of the Moon",
       "Radiohead — OK Computer",
       "Madonna — Like a Prayer",
       "Daft Punk — Random Access Memories"
      ],
      "c": 1,
      "w": "OK Computer",
      "m": "blur",
      "i": "Radiohead — OK Computer.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Prince — Purple Rain",
       "The Beatles — Sgt. Pepper's Lonely Hearts Club Band",
       "AC/DC — Back in Black",
       "Oasis — (What's the Story) Morning Glory?"
      ],
      "c": 3,
      "w": "(What's the Story) Morning Glory?",
      "m": "blur",
      "i": "Oasis — (What's the Story) Morning Glory?.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Led Zeppelin — Led Zeppelin IV",
       "Linkin Park — Hybrid Theory",
       "Pink Floyd — The Dark Side of the Moon",
       "Michael Jackson — Thriller"
      ],
      "c": 1,
      "w": "Hybrid Theory",
      "m": "blur",
      "i": "Linkin Park — Hybrid Theory.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "U2 — The Joshua Tree",
       "Eminem — The Marshall Mathers LP",
       "Bruce Springsteen — Born in the U.S.A.",
       "AC/DC — Back in Black"
      ],
      "c": 1,
      "w": "The Marshall Mathers LP",
      "m": "blur",
      "i": "Eminem — The Marshall Mathers LP.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Michael Jackson — Thriller",
       "Fleetwood Mac — Rumours",
       "Prince — Purple Rain",
       "Green Day — Dookie"
      ],
      "c": 3,
      "w": "Dookie",
      "m": "blur",
      "i": "Green Day — Dookie.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Green Day — American Idiot",
       "Pearl Jam — Ten",
       "The Beatles — Sgt. Pepper's Lonely Hearts Club Band",
       "The Beatles — Abbey Road"
      ],
      "c": 0,
      "w": "American Idiot",
      "m": "blur",
      "i": "Green Day — American Idiot.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Red Hot Chili Peppers — Californication",
       "Eagles — Hotel California",
       "The Beatles — Sgt. Pepper's Lonely Hearts Club Band",
       "Madonna — Like a Prayer"
      ],
      "c": 0,
      "w": "Californication (album)",
      "m": "blur",
      "i": "Red Hot Chili Peppers — Californication.",
      "tm": 30,
      "rv": 9
     }
    ]
   },
   {
    "title": "Новые легенды",
    "desc": "Альбомы 90-х, 2000-х и 2010-х. 8 вопросов.",
    "questions": [
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Dua Lipa — Future Nostalgia",
       "Green Day — American Idiot",
       "The Beatles — Abbey Road",
       "Nirvana — Nevermind"
      ],
      "c": 0,
      "w": "Future Nostalgia",
      "m": "blur",
      "i": "Dua Lipa — Future Nostalgia.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Beyoncé — Lemonade",
       "Guns N' Roses — Appetite for Destruction",
       "Michael Jackson — Bad",
       "Green Day — Dookie"
      ],
      "c": 2,
      "w": "Bad (Michael Jackson album)",
      "m": "blur",
      "i": "Michael Jackson — Bad.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Prince — Purple Rain",
       "Green Day — Dookie",
       "Madonna — Like a Prayer",
       "Pearl Jam — Ten"
      ],
      "c": 2,
      "w": "Like a Prayer (album)",
      "m": "blur",
      "i": "Madonna — Like a Prayer.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Bruce Springsteen — Born in the U.S.A.",
       "Madonna — Like a Prayer",
       "Beyoncé — Lemonade",
       "The Beatles — Abbey Road"
      ],
      "c": 2,
      "w": "Lemonade (Beyoncé album)",
      "m": "blur",
      "i": "Beyoncé — Lemonade.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Linkin Park — Meteora",
       "Pink Floyd — The Dark Side of the Moon",
       "The Beatles — Revolver",
       "Nirvana — Nevermind"
      ],
      "c": 0,
      "w": "Meteora",
      "m": "blur",
      "i": "Linkin Park — Meteora.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "The Beatles — Revolver",
       "Guns N' Roses — Appetite for Destruction",
       "Bruce Springsteen — Born in the U.S.A.",
       "Pink Floyd — The Dark Side of the Moon"
      ],
      "c": 0,
      "w": "Revolver (Beatles album)",
      "m": "blur",
      "i": "The Beatles — Revolver.",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Dua Lipa — Future Nostalgia",
       "Linkin Park — Meteora",
       "Bruce Springsteen — Born in the U.S.A.",
       "Green Day — Dookie"
      ],
      "c": 2,
      "w": "Born in the U.S.A. (album)",
      "m": "blur",
      "i": "Bruce Springsteen — Born in the U.S.A..",
      "tm": 30,
      "rv": 9
     },
     {
      "t": "Чей это альбом? Обложка постепенно проясняется.",
      "o": [
       "Queen — A Night at the Opera",
       "Pearl Jam — Ten",
       "Daft Punk — Random Access Memories",
       "Linkin Park — Hybrid Theory"
      ],
      "c": 1,
      "w": "Ten (Pearl Jam album)",
      "m": "blur",
      "i": "Pearl Jam — Ten.",
      "tm": 30,
      "rv": 9
     }
    ]
   }
  ]
 }
};
