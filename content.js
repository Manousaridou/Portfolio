/* ==========================================================================
   ВЕСЬ КОНТЕНТ САЙТА ЗДЕСЬ. Меняйте текст в кавычках, остальное не трогайте.

   Как добавить картинку или видео:
   1. Положите файл в папку media/
   2. В нужной плитке напишите image:'media/имя.jpg' или video:'media/имя.mp4'
   Пока картинки нет, плитка показывает цветное гранёное стекло.

   Плитка:  {size:'half'}  половина ширины, вертикальная 4:5
            {size:'full'}  вся ширина, горизонтальная 4:3
            kicker и title — подпись на плитке, их можно удалить
            alt — описание картинки для незрячих и поисковиков
   Плиток может быть сколько угодно: копируйте строку целиком.
   ========================================================================== */

const SITE = {
  name: 'Olga Manousaridou',
  email: 'krasna.devica.ola@gmail.com',
};

const CHAPTERS = [
  {
    name: 'Illustration',
    about: 'Characters, worlds and editorial pictures, drawn by hand and digitally.',
    // Строки таблицы слева. Можно добавлять, удалять и переименовывать.
    // Category и Year также видны на главной.
    meta: { Year: 'Lorem', Category: 'Lorem ipsum', Client: 'Dolor sit amet', Industry: 'Consectetur, adipiscing' },
    c: '#1a3f4c', on: '#ffffff',               // цвет главы и цвет текста на нём
    hero: { video: 'media/crowd-loop.mp4' },   // обложка: image или video
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Ipsum dolor' },
      { size: 'half' },
      { size: 'full', kicker: 'Sit amet', title: 'Consectetur elit' },
      { size: 'half' },
      { size: 'half', kicker: 'Tempor', title: 'Ut labore' },
      { size: 'full' },
    ],
  },
  {
    name: 'Motion Design',
    about: 'Animation that gives ideas rhythm, weight and timing.',
    meta: { Year: 'Lorem', Category: 'Dolor sit', Client: 'Lorem ipsum', Industry: 'Sed do, eiusmod' },
    c: '#1f6549', on: '#ffffff',
    hero: {},
    tiles: [
      { size: 'half' },
      { size: 'half', kicker: 'Lorem', title: 'Magna aliqua' },
      { size: 'full', kicker: 'Dolor', title: 'Enim ad minim' },
      { size: 'half', kicker: 'Quis', title: 'Nostrud' },
      { size: 'half' },
      { size: 'full' },
    ],
  },
  {
    name: 'AI',
    about: 'Experiments with generative tools as part of the craft.',
    meta: { Year: 'Lorem', Category: 'Consectetur', Client: 'Lorem ipsum', Industry: 'Tempor, incididunt' },
    c: '#8cbd3e', on: '#14211f',
    hero: {},
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Exercitation' },
      { size: 'half' },
      { size: 'full', kicker: 'Ullamco', title: 'Laboris nisi' },
      { size: 'half' },
      { size: 'half', kicker: 'Aliquip', title: 'Ex ea' },
      { size: 'full' },
    ],
  },
  {
    name: 'Storytelling',
    about: 'Turning ideas into stories people remember.',
    meta: { Year: 'Lorem', Category: 'Adipiscing', Client: 'Lorem ipsum', Industry: 'Ut enim, ad minim' },
    c: '#d6d24a', on: '#14211f',
    hero: {},
    tiles: [
      { size: 'half' },
      { size: 'half', kicker: 'Lorem', title: 'Duis aute' },
      { size: 'full', kicker: 'Irure', title: 'Dolor in voluptate' },
      { size: 'half', kicker: 'Velit', title: 'Esse cillum' },
      { size: 'half' },
      { size: 'full' },
    ],
  },
  {
    name: 'Graphic Design',
    about: 'Identities, layouts and type with a clear, quiet voice.',
    meta: { Year: 'Lorem', Category: 'Sed eiusmod', Client: 'Lorem ipsum', Industry: 'Quis nostrud, ullamco' },
    c: '#ffb698', on: '#14211f',
    hero: {},
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Fugiat nulla' },
      { size: 'half' },
      { size: 'full', kicker: 'Pariatur', title: 'Excepteur sint' },
      { size: 'half' },
      { size: 'half', kicker: 'Occaecat', title: 'Cupidatat' },
      { size: 'full' },
    ],
  },
  {
    name: 'Mindset',
    about: 'How I think, work and stay curious.',
    meta: { Year: 'Lorem', Category: 'Tempor', Client: 'Lorem ipsum', Industry: 'Duis aute, irure' },
    c: '#8cc6f2', on: '#14211f',
    hero: {},
    tiles: [
      { size: 'half' },
      { size: 'half', kicker: 'Lorem', title: 'Non proident' },
      { size: 'full', kicker: 'Sunt in', title: 'Culpa qui officia' },
      { size: 'half', kicker: 'Mollit', title: 'Anim id est' },
      { size: 'half' },
      { size: 'full' },
    ],
  },
];

const ABOUT = {
  title: 'Pictures, motion and stories.',
  text: [
    'I’m Olga Manousaridou. I work across illustration, motion design, graphic design and storytelling, with AI as part of the craft.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  ],
  photo: {},   // ваше фото: { image:'media/olga.jpg', alt:'Olga Manousaridou' }
  // Списки. Ссылка пишется так: { text:'Instagram', url:'https://…' }
  lists: {
    Experience: ['Lorem ipsum dolor', 'Sit amet consectetur', 'Adipiscing elit'],
    Recognition: ['Lorem ipsum (1)', 'Dolor sit amet (2)', 'Consectetur (1)'],
    'Worked with': ['Lorem', 'Ipsum', 'Dolor', 'Sit amet', 'Consectetur', 'Adipiscing', 'Eiusmod', 'Tempor'],
    Capabilities: ['Illustration', 'Motion Design', 'AI', 'Storytelling', 'Graphic Design'],
    Elsewhere: ['Lorem ipsum', 'Dolor sit'],
  },
};
