/* ==========================================================================
   ВЕСЬ КОНТЕНТ САЙТА ЗДЕСЬ. Меняйте текст в кавычках, остальное не трогайте.

   Как добавить картинку или видео:
   1. Положите файл в папку media/
   2. В нужной плитке напишите image:'media/имя.jpg' или video:'media/имя.mp4'
   Пока картинки нет, плитка показывает цветное гранёное стекло.

   Плитка:  {size:'full'}  вся ширина
            {size:'half'}  половина ширины
            kicker и title — подпись на плитке, их можно не писать
            alt — описание картинки для незрячих и поисковиков
   Рядом с каждым видео лежит .jpg с тем же именем: он виден, пока видео грузится.
   ========================================================================== */

const SITE = {
  name: 'Olga Manousaridou',
  email: 'krasna.devica.ola@gmail.com',
};

/* Разделы: по одному на грань кубика, ровно шесть.
   У раздела может быть список projects. Каждый проект — отдельная картинка при листании и своя страница.
   Проект:
     year     показывается внизу справа
     behance  ссылка на проект, появляется рядом с названием
     hero     обложка: image или video (video — это лёгкая копия гифки без звука)
              play — фильм со звуком, открывается по клику на обложку; нет play — откроется сама картинка
     tiles    что идёт дальше при пролистывании: size 'full' во всю ширину, 'half' в половину */
const SECTIONS = [
  {
    name: 'Motion Design',
    projects: [
      {
        name: 'Stuart Motion Design',
        about: 'Three episodes on how Stuart’s retail and food delivery solutions work with order management systems. Motion design, 2D design and elements of 3D, all based on Stuart’s brand book.',
        meta: { Year: '2023', Client: 'Stuart', Country: 'France' },
        behance: 'https://www.behance.net/gallery/190704221/Stuart-Motion-Design-I-2023',
        hero: { video: 'media/motion/stuart/cover.mp4', play: 'media/motion/stuart/film-1.mp4', label: 'Play episode 1', alt: 'Stuart animation in progress' },
        tiles: [
          { size: 'full', video: 'media/motion/stuart/01.mp4', alt: 'Stuart title screen' },
          { size: 'half', video: 'media/motion/stuart/ep2-loop.mp4', play: 'media/motion/stuart/film-2.mp4', kicker: 'Episode 2', title: 'Own delivery channel' },
          { size: 'half', video: 'media/motion/stuart/ep3-loop.mp4', play: 'media/motion/stuart/film-3.mp4', kicker: 'Episode 3', title: 'Same day from store' },
          { size: 'full', video: 'media/motion/stuart/09.mp4', alt: 'Animation paths of a helmet and a coin' },
          { size: 'half', video: 'media/motion/stuart/06.mp4', alt: 'Browser windows with animation controls' },
          { size: 'half', video: 'media/motion/stuart/08.mp4', alt: 'Interface animation with controls' },
          { size: 'full', video: 'media/motion/stuart/05.mp4', ratio: '1920 / 1970', alt: 'Storyboard and 3D elements' },
          { size: 'full', video: 'media/motion/stuart/11.mp4', alt: 'Project credits' },
        ],
      },
      {
        name: 'PomeloGrants Season 2',
        about: 'An animated video for PomeloGrants Season 2 and its $888,888.88 matching pool, with a lucky red tiger at the slot machine.',
        meta: { Year: '2022', Client: 'PomeloGrants' },
        behance: 'https://www.behance.net/gallery/140494699/PomeloGrants-Season-2',
        hero: { image: 'media/motion/pomelogrants/cover.jpg', alt: 'Red tiger among pink clouds and gold stars' },
        tiles: [
          { size: 'full', image: 'media/motion/pomelogrants/02.jpg', alt: 'Laughing tiger holding the slot machine lever' },
          { size: 'half', image: 'media/motion/pomelogrants/03.jpg', alt: 'Slot machine with fruit symbols' },
          { size: 'half', image: 'media/motion/pomelogrants/04.jpg', alt: 'Slot machine with matching symbols' },
          { size: 'half', image: 'media/motion/pomelogrants/06.jpg', alt: 'Tiger with flames in its eyes' },
          { size: 'half', image: 'media/motion/pomelogrants/07.jpg', alt: 'Gold sum of $888,888.88' },
        ],
      },
      {
        name: 'Win What U Buy',
        about: 'An animated video for WWUB: how to use the site and become a happy owner of discounts in restaurants and cafes.',
        meta: { Year: '2021', Client: 'WWUB', Country: 'England' },
        behance: 'https://www.behance.net/gallery/116247277/Win-What-U-Buy',
        hero: { video: 'media/motion/wwub/cover.mp4', play: 'media/motion/wwub/film.mp4', label: 'Play film', pos: '34% 50%', alt: 'Character doing the splits with the WWUB logo' },
        tiles: [
          { size: 'full', video: 'media/motion/wwub/17.mp4', alt: 'Hand tossing a win or free cube' },
          { size: 'half', video: 'media/motion/wwub/18.mp4', alt: 'Food served on a tray' },
          { size: 'half', video: 'media/motion/wwub/19.mp4', alt: 'Spinning wheel' },
          { size: 'full', video: 'media/motion/wwub/20.mp4', alt: 'Waiter and a guest at a table' },
          { size: 'half', video: 'media/motion/wwub/21.mp4', alt: 'The word win with falling coins' },
          { size: 'half', video: 'media/motion/wwub/22.mp4', alt: 'The word lose' },
        ],
      },
      {
        name: 'Toxiguard',
        about: 'An animated video for Feed&Food: what mycotoxins do to livestock, how specialists created the product, and what Toxiguard does to the toxins. The message: don’t mess with Toxiguard.',
        meta: { Year: '2021', Client: 'Feed&Food', Country: 'Belarus', Created: 'Nikolai Krivets', 'Illustrated and animated': 'Ola Manusharova' },
        behance: 'https://www.behance.net/gallery/111233369/Toxiguard',
        hero: { video: 'media/motion/toxiguard/cover.mp4', play: 'media/motion/toxiguard/film.mp4', label: 'Play film', pos: '62% 50%', alt: 'Bright farm with a yellow house, hens and a pig' },
        tiles: [
          { size: 'full', video: 'media/motion/toxiguard/19.mp4', alt: 'Toxiguard robot powering up' },
          { size: 'half', video: 'media/motion/toxiguard/14.mp4', alt: 'Engineer looking at chemical elements' },
          { size: 'half', video: 'media/motion/toxiguard/15.mp4', alt: 'Hands and a cell with a formula' },
          { size: 'full', video: 'media/motion/toxiguard/18.mp4', alt: 'Two engineers in a laboratory' },
          { size: 'half', video: 'media/motion/toxiguard/20.mp4', alt: 'Flying robot' },
          { size: 'half', video: 'media/motion/toxiguard/21.mp4', alt: 'Toxin hit by rays of light' },
          { size: 'full', video: 'media/motion/toxiguard/13.mp4', alt: 'Kaleidoscope of coloured squares' },
          { size: 'half', video: 'media/motion/toxiguard/22.mp4', alt: 'Sword cutting a toxin' },
          { size: 'half', video: 'media/motion/toxiguard/23.mp4', alt: 'Toxins dissolving' },
        ],
      },
      {
        name: 'Motion Covers for AdBanners',
        about: 'A set of looping motion covers for AdBanners.',
        meta: { Year: '2020', Client: 'Vondel', Country: 'Estonia' },
        behance: 'https://www.behance.net/gallery/102739191/Motion-cover-for-AdBanners',
        hero: { video: 'media/motion/adbanners/cover.mp4', play: 'media/motion/adbanners/film.mp4', label: 'Play film', alt: 'Girl with two buns looking around' },
        tiles: [
          { size: 'full', video: 'media/motion/adbanners/02.mp4', alt: 'Stream of coloured drops over a red grid' },
          { size: 'half', video: 'media/motion/adbanners/01.mp4', alt: 'Hands with geometric shapes' },
          { size: 'half', video: 'media/motion/adbanners/09.mp4', alt: 'Vinyl record on a turntable' },
          { size: 'full', video: 'media/motion/adbanners/10.mp4', alt: 'The word wow in liquid glass' },
          { size: 'half', video: 'media/motion/adbanners/05.mp4', alt: 'The word fantastic melting' },
          { size: 'half', video: 'media/motion/adbanners/08.mp4', alt: 'Eye behind a magnifying glass' },
          { size: 'full', video: 'media/motion/adbanners/06.mp4', alt: 'Purple building blocks' },
          { size: 'half', video: 'media/motion/adbanners/04.mp4', alt: 'Red liquid sphere' },
          { size: 'half', video: 'media/motion/adbanners/07.mp4', alt: 'Words web, social media, banners through a lens' },
        ],
      },
    ],
  },
  {
    name: 'Illustration',
    about: 'Characters, worlds and editorial pictures, drawn by hand and digitally.',
    label: 'Lorem ipsum',                      // пока проектов нет
    meta: { Year: 'Lorem', Client: 'Lorem ipsum' },
    hero: { video: 'media/crowd-loop.mp4' },
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Ipsum dolor' },
      { size: 'half' },
      { size: 'full', kicker: 'Sit amet', title: 'Consectetur elit' },
    ],
  },
  {
    name: 'AI',
    about: 'Experiments with generative tools as part of the craft.',
    label: 'Lorem ipsum',                      // пока проектов нет
    meta: { Year: 'Lorem', Client: 'Lorem ipsum' },
    hero: {},
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Ipsum dolor' },
      { size: 'half' },
      { size: 'full', kicker: 'Sit amet', title: 'Consectetur elit' },
    ],
  },
  {
    name: 'Storytelling',
    about: 'Turning ideas into stories people remember.',
    label: 'Lorem ipsum',                      // пока проектов нет
    meta: { Year: 'Lorem', Client: 'Lorem ipsum' },
    hero: {},
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Ipsum dolor' },
      { size: 'half' },
      { size: 'full', kicker: 'Sit amet', title: 'Consectetur elit' },
    ],
  },
  {
    name: 'Graphic Design',
    about: 'Identities, layouts and type with a clear, quiet voice.',
    label: 'Lorem ipsum',                      // пока проектов нет
    meta: { Year: 'Lorem', Client: 'Lorem ipsum' },
    hero: {},
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Ipsum dolor' },
      { size: 'half' },
      { size: 'full', kicker: 'Sit amet', title: 'Consectetur elit' },
    ],
  },
  {
    name: 'Mindset',
    about: 'How I think, work and stay curious.',
    label: 'Lorem ipsum',                      // пока проектов нет
    meta: { Year: 'Lorem', Client: 'Lorem ipsum' },
    hero: {},
    tiles: [
      { size: 'half', kicker: 'Lorem', title: 'Ipsum dolor' },
      { size: 'half' },
      { size: 'full', kicker: 'Sit amet', title: 'Consectetur elit' },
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
