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
    'Hello! I’m Ola, a passionate designer with a knack for transforming ideas into visually captivating realities. With a rich background in graphic design, I specialize in creating dynamic and engaging designs that communicate clear, compelling messages.',
    'My journey in design began with a fascination for art and technology, which evolved into a career dedicated to crafting innovative solutions for diverse clients. Whether it’s motion design, branding, or illustration, I thrive on turning complex concepts into beautiful designs.',
    'I believe in the power of collaboration and the magic that happens when creative minds come together. I am always open to new opportunities, be it exciting projects, consultation work, or speaking engagements. Let’s create something amazing together!',
  ],
  photo: { image: 'media/olga.jpg', alt: 'Portrait of Ola Manousaridou, smiling, with long wavy hair' },
  // Списки. Ссылка пишется так: { text:'Instagram', url:'https://…' }
  // Место работы: { year:'2022–2024', text:'Компания', note:'чем занималась', place:'страна' }
  lists: {
    Experience: [
      { year: '2024–now', text: 'Sword', note: 'Motion design, AI content', place: 'Portugal' },
      { year: '2023–2024', text: 'Freelance', note: 'SaaS illustrations', place: 'France' },
      { year: '2022–2024', text: 'Stuart', note: 'Brand design, motion design, art direction', place: 'France' },
      { year: '2018–2022', text: 'Vondel / Hepta', note: 'Key visuals, motion design, illustrations', place: 'Estonia' },
      { year: '2017–2018', text: 'Design Studio Gifter', note: 'Graphic design, motion design, illustrations', place: 'Belarus' },
      { year: '2016–2017', text: 'Freelance', note: 'Graphic design', place: 'Worldwide' },
    ],
    // Награды: впишите свои и уберите две косые черты в начале строки, раздел появится на сайте.
    // Recognition: ['Награда, год', 'Награда, год'],
    'Worked with': ['Sword', 'Stuart', 'Algolia', 'Vondel', 'Hepta', 'Gifter', 'PomeloGrants', 'RITM Media Agency'],
    Capabilities: ['Graphic Design', 'Motion Design', 'Art Direction', '3D Design', 'AI', 'UI Motion Design', 'Sound Design', 'Illustration'],
    Elsewhere: [
      { text: 'Behance', url: 'https://www.behance.net/utilla' },
      { text: 'LinkedIn', url: 'https://www.linkedin.com/in/ola-manusharova' },
      { text: 'Instagram', url: 'https://www.instagram.com/my_name_is_utilla/' },
    ],
  },
  talk: 'I welcome new opportunities and collaborative projects, as well as individual work and speaking engagements. For any inquiries, please reach out to me.',
};
