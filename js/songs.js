// Мелодии для пианино в нотации ABC.
// rh — правая рука (скрипичный ключ), lh — левая (басовый ключ; если нет — паузы).
// Подписи «до-ре-ми» под нотами строятся автоматически, без диезов и бемолей.
// Повторы ×2 / ×3 — знаками репризы и подписью над нотой, как в тетради.

export const CATEGORIES = [
  { id: 'classic', name: 'Классика' },
  { id: 'screen', name: 'Кино, игры, мемы' },
  { id: 'hits', name: 'Зарубежные хиты' },
  { id: 'ru', name: 'Русские' },
  { id: 'holiday', name: 'Праздники' },
];

export const SONGS = [
  // ───────────── Русские ─────────────
  {
    id: 'dulo', title: 'Дуло', artist: 'MORGENSHTERN', cat: 'ru',
    M: '4/4', L: '1/8', K: 'Gm',
    parts: [
      { name: 'Тема', rh: 'G A B c d2 d2 | d2 d2 e2 d2 | G A B c d2 d2 | d2 B2 A2 G2 |' },
      { name: 'Продолжение', rh: 'G A B c d2 d2 | d2 d2 e2 d2 | G A B c c2 c2 | c2 B2 A2 G2 |]' },
    ],
  },
  {
    id: 'devyatka', title: 'Мальчик на девятке', artist: 'DEAD BLONDE', cat: 'ru',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      { name: 'Мотив', rh: 'D2 D2 D2 A,2 | A G F G F2 D2 | D2 F G A2 F2 | G F E F E4 |]' },
    ],
  },
  {
    id: 'roses', title: 'Миллион алых роз', artist: 'Р. Паулс · А. Пугачёва', cat: 'ru',
    M: '3/4', L: '1/4', K: 'C',
    parts: [
      {
        name: 'Припев',
        rh: `e e e | d d d | c c c | d e f | f f f | e e e | d d d | c d e |
             e e e | d d d | c c c | B c d | d d d | c c c | B B B | c B A |]`,
      },
    ],
  },
  {
    id: 'nikolay', title: 'Николай', artist: '55x55', cat: 'ru',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      { name: 'Мотив', rh: 'e e e z | A B e2 A4 | e e e e A B e ^f | =f4 z4 |]' },
    ],
  },
  {
    id: 'uleti', title: 'Улети', artist: 'T-Fest', cat: 'ru',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      { name: 'Мотив', rh: 'B2 e2 d2 | d d d d c2 B2 |]' },
    ],
  },

  // ───────────── Зарубежные хиты ─────────────
  {
    id: 'slave', title: 'I Wanna Be Your Slave', artist: 'Måneskin', cat: 'hits',
    M: '4/4', L: '1/8', K: 'E',
    parts: [
      {
        name: 'Тема',
        rh: '|: C c G G G G2 G | A G F G C2 "^×3"C2 :| C E E E E E2 E | F D D D E D C2 |]',
      },
    ],
  },
  {
    id: 'badguy', title: 'Bad Guy', artist: 'Billie Eilish', cat: 'hits',
    M: '4/4', L: '1/8', K: 'Gm',
    parts: [
      { name: 'Куплет', rh: '|: G2 G2 A2 G2 | G G G A G2 "^×2"F2 :| c2 c2 d2 c2 | c c c d c2 G2 |]' },
      { name: 'Рифф', rh: 'D D A D D D D D |]' },
      { name: 'Припев', rh: '|: G d G c d c "^×3"B2 :: c g c f g f "^×2"e2 :|' },
      { name: 'Рифф выше', rh: 'd a d f d d d d |]' },
    ],
  },
  {
    id: 'believer', title: 'Believer', artist: 'Imagine Dragons', cat: 'hits',
    M: '4/4', L: '1/8', K: 'D',
    parts: [
      { name: 'Припев', rh: '|: A3 F c c c2 | A2 c c c4 | A2 A2 c4 | c2 c2 "^×2"A4 :|' },
    ],
  },
  {
    id: 'moveit', title: 'I Like to Move It', artist: 'Reel 2 Real', cat: 'hits',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      {
        name: 'Тема',
        rh: '|: C2 C2 C2 C2 | G4 E2 E2 | D2 F2 D2 G2 | C2 C2 C2 C2 | G4 E2 "^×2"E2 :|',
        lh: '|: C,2 C,2 C,2 C,2 | [C,G,]4 [C,G,]4 | G,,2 G,,2 G,,2 G,,2 | C,2 C,2 C,2 C,2 | [C,G,]4 [C,G,]4 :|',
      },
    ],
  },
  {
    id: 'rickroll', title: 'Never Gonna Give You Up', artist: 'Rick Astley', cat: 'hits',
    M: '4/4', L: '1/16', K: 'C',
    parts: [
      {
        name: 'Припев',
        rh: `GAcA e3 e3 d6 | GAcA d3 d3 c3 B A2 | GAcA c3 d B3 A G2 z2 | z2 G2 d4 c8 |
             GAcA e3 e3 d6 | GAcA g4 B2 c3 B A2 | GAcA c3 d B3 A G2 z2 | z2 G2 d4 c8 |]`,
      },
    ],
  },
  {
    id: 'sna', title: 'Seven Nation Army', artist: 'The White Stripes', cat: 'hits',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      { name: 'Рифф', rh: 'E3 E G3/2 E3/2 D | C4 B,4 | E3 E G3/2 E3/2 D | C2 D C B,4 |]' },
    ],
  },
  {
    id: 'shape', title: 'Shape of You', artist: 'Ed Sheeran', cat: 'hits',
    M: '4/4', L: '1/8', K: 'C#m',
    parts: [
      { name: 'Вступление', rh: '|: c2 e2 c c e2 | c c e2 c _e c "^×2"B :|' },
      {
        name: 'Куплет',
        rh: `c2 e e e e e e | e e e e e e e e | g2 g2 g4 |
             B g g g g g g f | f f f f f e f f | f f e c4 z |
             c c g g g g g g | g g f g g g g g | g B g g f f e g | f4 z4 |
             e e e e B4 | g g g f f f f f | e f f f c4 |]`,
      },
    ],
  },
  {
    id: 'animals', title: 'Animals', artist: 'Martin Garrix', cat: 'hits',
    M: '4/4', L: '1/16', K: 'G',
    parts: [
      {
        name: 'Дроп',
        rh: '|: EEEEEEEE d2 d2 B4 | E2 E2 E2 E2 d2 d2 B4 | E4 F4 G4 F2 E2 | G4 F4 E8 | F4 G4 F4 E2 "^×2"D2 :|',
      },
    ],
  },
  {
    id: 'cantfeel', title: "Can't Feel My Face", artist: 'The Weeknd', cat: 'hits',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      { name: 'Куплет', rh: '|: C2 D2 E2 E2 | E2 G2 D2 D2 | D C D D C2 "^×3"A,2 :| C2 B,2 A,4 | C2 B,2 B,2 A,2 |]' },
      {
        name: 'Перед припевом', K: 'F',
        rh: 'A A A G B A G2 | E2 G2 A4 | A A A G B A G2 | A4 E4 | A A A G B A G2 | E2 G2 A4 |]',
      },
      {
        name: 'Припев', K: 'F',
        rh: '|: A A A G B A G2 | G G G A c2 e2 | e d c d d2 c2 | e d d e4 z | c2 d2 d2 A2 | c2 d2 d2 "^×2"A2 :|',
      },
    ],
  },

  // ───────────── Кино, игры, мемы ─────────────
  {
    id: 'dalyoko', title: 'Прекрасное далёко', artist: 'Е. Крылатов · «Гостья из будущего»', cat: 'screen',
    M: '4/4', L: '1/8', K: 'Am',
    parts: [
      {
        name: 'Куплет',
        rh: `C D E E E2 E2 | c E E E F2 D2 | B, C D D D2 D2 | F F E D C4 ||
             F G A A A2 A2 | G F E D F2 E2 | F G A A A2 A2 | A A ^G A A4 |]`,
      },
      {
        name: 'Припев',
        rh: '|: E c c c c c c B | B d d c B B c A | A A A G F E G c | e d e f "^×2"e4 :|',
      },
      { name: 'Концовка', rh: 'F2 E2 A2 c2 | F F ^G B ^G A3 |]' },
    ],
  },
  {
    id: 'gena', title: 'Пусть бегут неуклюже', artist: 'В. Шаинский · песенка крокодила Гены', cat: 'screen',
    M: '3/4', L: '1/8', K: 'Eb',
    parts: [
      {
        name: 'Вступление',
        rh: `G2 A2 G2 | C D E2 C2 | G2 A2 G2 | D E F2 D2 | G2 A2 G2 | D E F G A G |
             c2 d2 c2 | F G A2 F2 | c2 d2 c2 | F G A2 c2 | B2 A2 c2 | G2 E2 D2 | F2 E2 C2 ||`,
      },
      {
        name: 'Куплет',
        rh: 'C E E2 D2 | D F F2 E2 | E G G2 F2 | A2 G2 B2 | G B B2 A2 | F A A2 G2 | E G F G C2 |]',
      },
    ],
  },
  {
    id: 'fnaf', title: 'FNAF — шкатулка Фредди', artist: 'Ж. Бизе · «Куплеты Тореадора»', cat: 'screen',
    M: '4/4', L: '1/8', K: 'A',
    parts: [
      { name: 'Мелодия', rh: 'B3 c B2 G G | G3 F G2 A G | A3 F B2 G2 | E3 C F2 C2 |]' },
    ],
  },
  {
    id: 'bumer', title: 'Бумер', artist: 'Тема из фильма', cat: 'screen',
    M: '4/4', L: '1/8', K: 'C',
    parts: [
      { name: 'Рифф', rh: 'E2 G2 G2 E2 | A G A G A G A B |]' },
    ],
  },
  {
    id: 'brigada', title: 'Бригада — «Димон»', artist: 'А. Шелыгин · тема из сериала', cat: 'screen',
    M: '6/8', L: '1/8', K: 'Am',
    parts: [
      { name: 'Тема', rh: 'c B c c B c | c d e B A B | B A B A G A | A G A A B c | c3 B3 |]' },
    ],
  },
  {
    id: 'imperial', title: 'Imperial March', artist: 'Дж. Уильямс · «Звёздные войны»', cat: 'screen',
    M: '4/4', L: '1/8', K: 'Gm',
    parts: [
      { name: 'Тема', rh: 'G2 G2 G2 E3/2 B/ | G2 E3/2 B/ G4 | d2 d2 d2 e3/2 B/ | ^F2 E3/2 B/ G4 |' },
      {
        name: 'Вторая фраза',
        rh: '|: g2 G2 g2 ^f3/2 =f/ | =e/ _e/ =e z ^G ^c2 =c3/2 =B/ | _B/ A/ _B z _E ^F2 _E3/2 _B/ | G2 E3/2 B/ "^×2"G4 :|',
      },
    ],
  },
  {
    id: 'gravity', title: 'Gravity Falls', artist: 'Brad Breeck · заставка', cat: 'screen',
    M: '4/4', L: '1/8', K: 'Dm',
    parts: [
      { name: 'Вступление', rh: 'z2 D2 E2 F2 | A2 G2 A2 C2 | D E F E G A G F |' },
      {
        name: 'Тема',
        rh: `F F F2 A A G F | A A A2 G A G F | F F F2 A A G F |
             A A A2 c c c2 | F F F2 A A G F | B B B2 G c A c |`,
      },
      { name: 'Концовка', rh: 'F D F A E ^C E A | D8 |]' },
    ],
  },

  // ───────────── Классика ─────────────
  {
    id: 'elise', title: 'К Элизе', artist: 'Л. ван Бетховен · Für Elise', cat: 'classic',
    M: '3/8', L: '1/16', K: 'Am',
    parts: [
      {
        name: 'Тема',
        rh: `|: e^d | e^d e B =d c | A2 z C E A | B2 z E ^G B | c2 z E e^d |
             e^d e B =d c | A2 z C E A | B2 z E c B | "^×2"A4 :|`,
      },
      {
        name: 'Середина',
        rh: 'B c d | e3 G f e | d3 F e d | c3 E d c | B2 z E e z | z e e\' z z ^d | e z z ^d e ^d |',
      },
      {
        name: 'Тема и конец',
        rh: `e^d e B =d c | A2 z C E A | B2 z E ^G B | c2 z E e^d |
             e^d e B =d c | A2 z C E A | B2 z E c B | A6 |]`,
      },
    ],
  },
  {
    id: 'king', title: 'В пещере горного короля', artist: 'Э. Григ · «Пер Гюнт»', cat: 'classic',
    M: '4/4', L: '1/4', K: 'Bm',
    parts: [
      { name: 'Тема', rh: 'B, C D E | F D F2 | =F C =F2 | E =C E2 | B, C D E | F D F B | A F D F | A4 |' },
      { name: 'Тема октавой выше', rh: "B c d e | f d f2 | =f c =f2 | e =c e2 | B c d e | f d f b | a f d f | a4 |" },
      { name: 'Вторая половина', rh: 'F ^G ^A B | c ^A c2 | d ^A d2 | c ^A c2 | F ^G ^A B | c ^A c f | e c ^A c | e4 |]' },
    ],
  },
  {
    id: 'mozart', title: 'Маленькая ночная серенада', artist: 'В. А. Моцарт · Eine kleine Nachtmusik', cat: 'classic',
    M: '4/4', L: '1/8', K: 'G',
    parts: [
      {
        name: 'Начало',
        rh: `G2 z D G2 z D | G D G B d2 z2 | c2 z A c2 z A | c A F A D2 z2 |
             G4 G4 | B3/2 A/ G A/G/ F2 F2 | A c F A G2 G2 | B3/2 A/ G A/G/ F2 F2 |
             A c F2 G G G F | E F G G B A G A | B B d c B c d2 | [Bd]4 [ce]4 |]`,
      },
    ],
  },
  {
    id: 'sobachiy', title: 'Собачий вальс', artist: 'Народная мелодия', cat: 'classic',
    M: '3/4', L: '1/8', K: 'C', chords: 'low',
    parts: [
      { name: 'Тема', rh: '|: _e ^c ^F2 [_B_g] "^×2"[_B_g] :| _e ^c ^F2 [_B_g]2 | _E2 [_B_g]2 ^C2 | [_B_g]2 [_B_g]2 z2 |]' },
      {
        name: 'Вариант ниже',
        rh: '^F2 [_B_g]2 _E2 | [_B_g]2 ^C2 [_B_g]2 | [_B_g]2 ^C2 [_B_g]2 | _E2 [_B_g]2 ^F2 | [_B_g]2 [_B_g]2 z2 |]',
      },
    ],
  },

  {
    id: 'wittgenstein', title: 'Wittgenstein', artist: 'Витгенштейн', cat: 'classic',
    M: '4/4', L: '1/8', K: 'G',
    parts: [
      { name: 'Часть 1', rh: 'A,8 | C E A G A [EFc] [DGB]2 | z8 |' },
      { name: 'Часть 2', rh: 'A,8 | E F c e [df]2 [eg]2 | _A2 B2 c2 _A2 | _A2 B2 c2 _A2 |]' },
    ],
  },

  // ───────────── Праздники ─────────────
  {
    id: 'hbd', title: 'Happy Birthday', artist: 'С днём рождения', cat: 'holiday',
    M: '3/4', L: '1/8', K: 'C',
    parts: [
      {
        name: 'Мелодия',
        rh: 'G3/2 G/ | A2 G2 c2 | B4 G3/2 G/ | A2 G2 d2 | c4 G3/2 G/ | g2 e2 c2 | B2 A2 f3/2 f/ | e2 c2 d2 | c6 |]',
      },
    ],
  },
  {
    id: 'yolochka', title: 'Маленькой ёлочке холодно зимой', artist: 'М. Красев', cat: 'holiday',
    M: '2/4', L: '1/8', K: 'F',
    parts: [
      { name: 'Куплет', rh: 'c2 A A | c2 A A | c B A G | F4 | d2 f d | c2 A A | c B A G | F4 |]' },
    ],
  },
  {
    id: 'jingle', title: 'Jingle Bells', artist: 'Дж. Пьерпонт', cat: 'holiday',
    M: '4/4', L: '1/4', K: 'C',
    parts: [
      {
        name: 'Куплет',
        rh: `G e d c | G3 G/G/ | G e d c | A4 | A f e d | B4 | g g f d | e4 |
             G e d c | G4 | G e d c | A3 A | A f e d | g g g g | a g f d | c4 |]`,
      },
      {
        name: 'Припев',
        rh: `e e e2 | e e e2 | e g c3/2 d/ | e4 | f f f3/2 f/ | f e e e/e/ | e d d e | d2 g2 |
             e e e2 | e e e2 | e g c3/2 d/ | e4 | f f f f | f e e e/e/ | g g f d | c4 |]`,
      },
    ],
  },
  {
    id: 'shchedryk', title: 'Щедрик', artist: 'М. Леонтович · Carol of the Bells', cat: 'holiday',
    M: '3/4', L: '1/8', K: 'Gm',
    parts: [
      { name: 'Начало', rh: '|: B2 A B G2 | B2 A B G2 | B2 A B G2 | B2 A B "^×2"G2 :|' },
    ],
  },
  {
    id: 'hava', title: 'Hava Nagila', artist: 'Еврейская народная', cat: 'holiday',
    M: '4/4', L: '1/4', K: 'Gm',
    parts: [
      { name: 'Хава нагила', rh: 'D D ^F E | D2 ^F F | A G ^F2 | G G B A | G2 ^F E | D4 |' },
      { name: 'Хава неранена', rh: '^F ^F E D | D D E E | D C C C | C E D C | G ^F E D |]' },
    ],
  },
];
