/* ==========================================================================
   ВЕСЬ КОНТЕНТ САЙТА ЗДЕСЬ. Меняйте текст в кавычках, остальное не трогайте.

   Как добавить картинку или видео:
   1. Положите файл в папку media/
   2. В нужной плитке напишите image:'media/имя.jpg' или video:'media/имя.mp4'
   Пока картинки нет, плитка показывает цветное гранёное стекло.

   Плитка:  {size:'full'}  вся ширина
            {size:'half'}  половина ширины
            {size:'third'} треть ширины, ставьте по три подряд
            ratio — пропорции плитки, например '1 / 1' для квадрата
            kicker и title — подпись на плитке, их можно не писать
            alt — описание картинки для незрячих и поисковиков
   Рядом с каждым видео лежит .jpg с тем же именем: он виден, пока видео грузится.
   ========================================================================== */

const SITE = {
  name: 'Olga Manousaridou',
  email: 'krasna.devica.ola@gmail.com',
};

/* Разделы: список слева на сайте, в этом же порядке.
   У раздела может быть список projects. Каждый проект — отдельная картинка при листании и своя страница.
   Проект:
     year     показывается внизу справа
     behance  ссылка на проект, появляется рядом с названием
     hero     обложка: image или video (video — это лёгкая копия гифки без звука)
              play — фильм со звуком, открывается по клику на обложку; нет play — откроется сама картинка
              bg — цвет фона картинки: она видна целиком, а поля вокруг этого цвета
              shade — насколько затемнить обложку при листании, от 0 до 1
     tiles    что идёт дальше при пролистывании: size 'full' во всю ширину, 'half' в половину, 'third' в треть */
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
    projects: [
      {
        name: 'My Magic UI',
        about: 'UI illustrations for making love and peace in your website. Made for ls.graphics.',
        meta: { Year: '2023', Client: 'ls.graphics' },
        behance: 'https://www.behance.net/gallery/166462089/My-magic-UI',
        hero: { image: 'media/illustration/magic-ui/cover.jpg', shade: 0.62, alt: 'Two characters standing back to back under pink clouds' },
        tiles: [
          { size: 'full', image: 'media/illustration/magic-ui/04.jpg', alt: 'Colour blocks with characters and the words bright, cool, be' },
          { size: 'half', image: 'media/illustration/magic-ui/02.jpg', alt: 'Character with a star instead of a face' },
          { size: 'half', image: 'media/illustration/magic-ui/06.jpg', alt: 'Character running through a percent sign' },
          { size: 'half', image: 'media/illustration/magic-ui/07.jpg', alt: 'Character running with a phone and a card' },
          { size: 'half', image: 'media/illustration/magic-ui/08.jpg', alt: 'Character hugging a big heart' },
          { size: 'full', image: 'media/illustration/magic-ui/09.jpg', alt: 'Character climbing out of a box' },
          { size: 'half', image: 'media/illustration/magic-ui/11.jpg', alt: 'Two characters whispering a secret' },
          { size: 'half', image: 'media/illustration/magic-ui/12.jpg', alt: 'Surprised character sitting on a folder' },
          { size: 'full', image: 'media/illustration/magic-ui/10.jpg', alt: 'Five characters with phones' },
          { size: 'half', image: 'media/illustration/magic-ui/13.jpg', alt: 'Character jumping with a document and a shield' },
          { size: 'half', image: 'media/illustration/magic-ui/14.jpg', alt: 'Character with a phone and a long receipt' },
          { size: 'half', image: 'media/illustration/magic-ui/15.jpg', alt: 'Character hugging a swim ring' },
          { size: 'half', image: 'media/illustration/magic-ui/16.jpg', alt: 'Character in a ring of buildings' },
          { size: 'full', image: 'media/illustration/magic-ui/17.jpg', alt: 'Character reaching for a star' },
        ],
      },
      {
        name: 'A Star',
        about: 'Thematic illustrations for Stack: getting featured in the App Store, ASO metrics and seasonal events.',
        meta: { Year: '2022', Client: 'Stack' },
        behance: 'https://www.behance.net/gallery/125240637/A-star',
        hero: { image: 'media/illustration/a-star/cover.jpg', alt: 'Hand holding a phone with star glasses above the clouds' },
        tiles: [
          { size: 'full', image: 'media/illustration/a-star/04.jpg', ratio: '2048 / 910', alt: 'Basketball player in front of charts' },
          { size: 'third', image: 'media/illustration/a-star/03.jpg', ratio: '1200 / 628', alt: 'Banner: getting featured in the App Store' },
          { size: 'third', image: 'media/illustration/a-star/05.jpg', ratio: '1200 / 628', alt: 'Banner: ASO metrics' },
          { size: 'third', image: 'media/illustration/a-star/07.jpg', ratio: '1200 / 628', alt: 'Banner: seasonal ASO' },
          { size: 'full', image: 'media/illustration/a-star/06.jpg', ratio: '2048 / 910', alt: 'Hand opening a zip with symbols of every season' },
          { size: 'full', image: 'media/illustration/a-star/08.jpg', ratio: '2048 / 910', alt: 'Archer hitting the target' },
        ],
      },
      {
        name: 'Illustration KIT',
        about: 'A kit of web illustrations for ls.graphics: characters for search, messages, music, maps, data and social media.',
        meta: { Year: '2021', Client: 'ls.graphics' },
        behance: 'https://www.behance.net/gallery/118089315/Illustration-KIT',
        hero: { image: 'media/illustration/kit/cover.jpg', bg: '#f9f9f9', shade: 0.66, alt: 'Character surfing on an open book' },
        tiles: [
          { size: 'full', image: 'media/illustration/kit/01.jpg', ratio: '4000 / 1892', alt: 'Web illustrations: title picture with all the characters' },
          { size: 'half', image: 'media/illustration/kit/02.jpg', ratio: '1 / 1', alt: 'Character running over a floating island' },
          { size: 'half', image: 'media/illustration/kit/03.jpg', ratio: '1 / 1', alt: 'Two characters carrying a target' },
          { size: 'third', image: 'media/illustration/kit/04.jpg', ratio: '1 / 1', alt: 'Character fixing a chart' },
          { size: 'third', image: 'media/illustration/kit/05.jpg', ratio: '1 / 1', alt: 'Character with a laptop in a bean bag' },
          { size: 'third', image: 'media/illustration/kit/06.jpg', ratio: '1 / 1', alt: 'Character juggling files' },
          { size: 'half', image: 'media/illustration/kit/07.jpg', ratio: '1 / 1', alt: 'Two characters with a puzzle of shapes' },
          { size: 'half', image: 'media/illustration/kit/08.jpg', ratio: '1 / 1', alt: 'Character dabbing in front of a photo' },
          { size: 'third', image: 'media/illustration/kit/09.jpg', ratio: '1 / 1', alt: 'Character hugging a city map' },
          { size: 'third', image: 'media/illustration/kit/10.jpg', ratio: '1 / 1', alt: 'Characters leaning out of a chat' },
          { size: 'third', image: 'media/illustration/kit/11.jpg', ratio: '1 / 1', alt: 'Character playing a horn full of notifications' },
          { size: 'half', image: 'media/illustration/kit/12.jpg', ratio: '1 / 1', alt: 'Character holding the globe' },
          { size: 'half', image: 'media/illustration/kit/13.jpg', ratio: '1 / 1', alt: 'Character with six arms and a guitar' },
          { size: 'third', image: 'media/illustration/kit/14.jpg', ratio: '1 / 1', alt: 'Character split between browser windows' },
          { size: 'third', image: 'media/illustration/kit/16.jpg', ratio: '1 / 1', alt: 'Character lighting a planet with a phone' },
          { size: 'third', image: 'media/illustration/kit/17.jpg', ratio: '1 / 1', alt: 'Character tied up in a giant pencil' },
          { size: 'half', image: 'media/illustration/kit/18.jpg', ratio: '1 / 1', alt: 'Video call inside phones' },
          { size: 'half', image: 'media/illustration/kit/19.jpg', ratio: '1 / 1', alt: 'Character walking with a magnifier and a bag' },
          { size: 'half', image: 'media/illustration/kit/20.jpg', ratio: '1 / 1', alt: 'Sun and rain in a weather app' },
          { size: 'half', image: 'media/illustration/kit/21.jpg', ratio: '1 / 1', alt: 'Character jumping between app buttons' },
        ],
      },
      {
        name: 'Web Illustrations v02',
        about: 'The second set of web illustrations for ls.graphics: line characters, bright accents and a few cats.',
        meta: { Year: '2021', Client: 'ls.graphics' },
        behance: 'https://www.behance.net/gallery/119763105/Web-illustrations-v02',
        hero: { image: 'media/illustration/web-v02/cover.jpg', bg: '#ffffff', shade: 0.66, alt: 'Tall line character with a layout and two cats' },
        tiles: [
          { size: 'full', image: 'media/illustration/web-v02/01.jpg', ratio: '1921 / 935', alt: 'Web illustrations v02: title picture' },
          { size: 'half', image: 'media/illustration/web-v02/02.jpg', ratio: '1 / 1', alt: 'Character working at a laptop with a cat' },
          { size: 'half', image: 'media/illustration/web-v02/03.jpg', ratio: '1 / 1', alt: 'Character reaching for a folder' },
          { size: 'third', image: 'media/illustration/web-v02/04.jpg', ratio: '1 / 1', alt: 'Character with a snowboard stepping out of a phone' },
          { size: 'third', image: 'media/illustration/web-v02/06.jpg', ratio: '1 / 1', alt: 'Character shopping online' },
          { size: 'third', image: 'media/illustration/web-v02/07.jpg', ratio: '1 / 1', alt: 'Character tied in a knot with a cat' },
          { size: 'half', image: 'media/illustration/web-v02/08.jpg', ratio: '1 / 1', alt: 'Character flying on a rocket window' },
          { size: 'half', image: 'media/illustration/web-v02/09.jpg', ratio: '1 / 1', alt: 'Character with a road for a leg' },
          { size: 'third', image: 'media/illustration/web-v02/10.jpg', ratio: '1 / 1', alt: 'Character jumping among envelopes' },
          { size: 'third', image: 'media/illustration/web-v02/11.jpg', ratio: '1 / 1', alt: 'Character asking for silence' },
          { size: 'third', image: 'media/illustration/web-v02/12.jpg', ratio: '1 / 1', alt: 'Character watering flowers under a clock' },
          { size: 'half', image: 'media/illustration/web-v02/13.jpg', ratio: '1 / 1', alt: 'Character thinking among charts' },
          { size: 'half', image: 'media/illustration/web-v02/14.jpg', ratio: '1 / 1', alt: 'Character watching a ufo take a cow' },
          { size: 'third', image: 'media/illustration/web-v02/15.jpg', ratio: '1 / 1', alt: 'Character diving into a phone' },
          { size: 'third', image: 'media/illustration/web-v02/16.jpg', ratio: '1 / 1', alt: 'Character looking through a magnifier' },
          { size: 'third', image: 'media/illustration/web-v02/17.jpg', ratio: '1 / 1', alt: 'Character running with a cat' },
          { size: 'half', image: 'media/illustration/web-v02/18.jpg', ratio: '1 / 1', alt: 'Character juggling objects and a cat' },
          { size: 'half', image: 'media/illustration/web-v02/19.jpg', ratio: '1 / 1', alt: 'Character with shopping bags' },
          { size: 'half', image: 'media/illustration/web-v02/20.jpg', ratio: '1 / 1', alt: 'Two characters giving a high five' },
          { size: 'half', image: 'media/illustration/web-v02/21.jpg', ratio: '1 / 1', alt: 'Character in the hand of a genie' },
        ],
      },
      {
        name: 'Algolia Web Illustrations',
        about: 'A new blue look for the Algolia website: app icons for web and e-commerce, graph paper grids and fluorescent colours, semi-abstract compositions inspired by modular constructivism.',
        meta: { Year: '2023', Client: 'Algolia', Country: 'France' },
        behance: 'https://www.behance.net/gallery/184604457/Algolia-web-illustrations',
        hero: { image: 'media/illustration/algolia/cover.jpg', bg: '#edf4fa', shade: 0.62, alt: 'Six blue interface illustrations' },
        tiles: [
          { size: 'full', image: 'media/illustration/algolia/01.jpg', ratio: '4472 / 3200', alt: 'UI illustrations for Algolia: title picture' },
          { size: 'half', image: 'media/illustration/algolia/03.jpg', ratio: '4472 / 6554', alt: 'Natural language, actionable UI, first-rate personalisation' },
          { size: 'half', image: 'media/illustration/algolia/05.jpg', ratio: '4472 / 6554', alt: 'Monitoring, eliminate problematic, searchandising' },
          { size: 'full', image: 'media/illustration/algolia/02.jpg', ratio: '4472 / 2806', alt: 'Colour palette' },
          { size: 'half', image: 'media/illustration/algolia/04.jpg', ratio: '4472 / 6688', alt: 'Illustrations for solutions pages' },
          { size: 'half', image: 'media/illustration/algolia/08.jpg', ratio: '4472 / 6688', alt: 'Illustrations for integration pages' },
          { size: 'half', image: 'media/illustration/algolia/07.jpg', ratio: '4472 / 6554', alt: 'Full-text search, transparency, streamline' },
          { size: 'half', image: 'media/illustration/algolia/09.jpg', ratio: '4472 / 6554', alt: 'Addressing, fast to implement, result' },
          { size: 'third', image: 'media/illustration/algolia/06a.jpg', ratio: '4472 / 5300', alt: 'Illustrations for product pages, part one' },
          { size: 'third', image: 'media/illustration/algolia/06b.jpg', ratio: '4472 / 5300', alt: 'Illustrations for product pages, part two' },
          { size: 'third', image: 'media/illustration/algolia/10.jpg', ratio: '4472 / 5300', alt: 'Illustrations for industry pages' },
        ],
      },
      {
        name: 'Stuart Isometric Illustrations',
        about: 'Isometric illustrations for Stuart: sustainability, delivery scenarios and the dashboard, with a guide to the style.',
        meta: { Year: '2024', Client: 'Stuart', Country: 'France' },
        behance: 'https://www.behance.net/gallery/198102515/Stuart-Isometric-illustrations',
        hero: { image: 'media/illustration/stuart-isometric/cover.jpg', alt: 'Isometric browser windows on a blue background' },
        tiles: [
          { size: 'full', image: 'media/illustration/stuart-isometric/01.jpg', ratio: '4240 / 3077', alt: 'Isometric delivery illustrations: title picture' },
          { size: 'full', image: 'media/illustration/stuart-isometric/15.jpg', ratio: '4240 / 2447', alt: 'Instant food delivery from A to B' },
          { size: 'third', image: 'media/illustration/stuart-isometric/04.jpg', ratio: '4240 / 2447', alt: 'Reducing emissions per package' },
          { size: 'third', image: 'media/illustration/stuart-isometric/05.jpg', ratio: '4240 / 2447', alt: 'Packaging waste reduction' },
          { size: 'third', image: 'media/illustration/stuart-isometric/06.jpg', ratio: '4240 / 2447', alt: 'Insurance' },
          { size: 'third', image: 'media/illustration/stuart-isometric/07.jpg', ratio: '4240 / 2447', alt: 'Net zero claim' },
          { size: 'third', image: 'media/illustration/stuart-isometric/08.jpg', ratio: '4240 / 2447', alt: 'Goals' },
          { size: 'third', image: 'media/illustration/stuart-isometric/09.jpg', ratio: '4240 / 2447', alt: 'Sustainable volume growth' },
          { size: 'third', image: 'media/illustration/stuart-isometric/10.jpg', ratio: '4240 / 2447', alt: 'Changing the mindset of expertise' },
          { size: 'third', image: 'media/illustration/stuart-isometric/11.jpg', ratio: '4240 / 2447', alt: 'Be the responsible platform' },
          { size: 'third', image: 'media/illustration/stuart-isometric/12.jpg', ratio: '4240 / 2447', alt: 'Unmatched couriers' },
          { size: 'full', image: 'media/illustration/stuart-isometric/02.jpg', ratio: '9555 / 4681', alt: 'Guide to the isometric style' },
          { size: 'half', image: 'media/illustration/stuart-isometric/16.jpg', ratio: '4240 / 2447', alt: 'Smart dispatch' },
          { size: 'half', image: 'media/illustration/stuart-isometric/17.jpg', ratio: '4240 / 2447', alt: 'API integration' },
          { size: 'third', image: 'media/illustration/stuart-isometric/19.jpg', ratio: '4240 / 2447', alt: 'Shopify integration' },
          { size: 'third', image: 'media/illustration/stuart-isometric/20.jpg', ratio: '4240 / 2447', alt: 'Product dashboard' },
          { size: 'third', image: 'media/illustration/stuart-isometric/21.jpg', ratio: '4240 / 2447', alt: 'Own channel' },
          { size: 'half', image: 'media/illustration/stuart-isometric/22.jpg', ratio: '4240 / 2447', alt: 'Delivery radius' },
          { size: 'half', image: 'media/illustration/stuart-isometric/23.jpg', ratio: '4240 / 2447', alt: 'Devices and a map' },
          { size: 'full', image: 'media/illustration/stuart-isometric/14.jpg', ratio: '4240 / 2447', alt: 'On-demand delivery' },
        ],
      },
      {
        name: 'The Red Book of Belarus',
        about: 'The illustrations are devoted to animals and plants found in the Red Book of Belarus.',
        meta: { Year: '2019', Type: 'Print', Country: 'Belarus' },
        behance: 'https://www.behance.net/gallery/84908821/The-Red-Book-of-Belarus',
        hero: { image: 'media/illustration/red-book/cover.jpg', bg: '#eaf1f7', shade: 0.6, alt: 'Flying squirrel in a red superhero cape' },
        tiles: [
          { size: 'half', image: 'media/illustration/red-book/02.jpg', ratio: '1 / 1', alt: 'Bison in a red sweater' },
          { size: 'half', image: 'media/illustration/red-book/05.jpg', ratio: '1 / 1', alt: 'Lynx in a denim jacket' },
          { size: 'third', image: 'media/illustration/red-book/03.jpg', ratio: '1 / 1', alt: 'Gopher with a pendant' },
          { size: 'third', image: 'media/illustration/red-book/04.jpg', ratio: '1 / 1', alt: 'Goose in a green hat' },
          { size: 'third', image: 'media/illustration/red-book/06.jpg', ratio: '1 / 1', alt: 'Owl in a blue scarf' },
          { size: 'half', image: 'media/illustration/red-book/10.jpg', ratio: '1 / 1', alt: 'White water lily' },
          { size: 'half', image: 'media/illustration/red-book/12.jpg', ratio: '1 / 1', alt: 'Pulsatilla' },
          { size: 'third', image: 'media/illustration/red-book/08.jpg', ratio: '1 / 1', alt: 'Fern' },
          { size: 'third', image: 'media/illustration/red-book/14.jpg', ratio: '1 / 1', alt: 'Yellow rhododendron' },
          { size: 'third', image: 'media/illustration/red-book/16.jpg', ratio: '1 / 1', alt: 'Royal fern' },
        ],
      },
      {
        name: 'Formes stupides, histoires vraies',
        label: 'Formes stupides',                    // коротко, для листания
        about: 'Stickers that reflect my everyday life at the office and remind me of funny moments at work. Bright colours and strange emotions help you look at a problem through humour.',
        meta: { Year: '2024', Type: 'Stickers', Country: 'France' },
        behance: 'https://www.behance.net/gallery/197219405/Formes-stupides-histoires-vraies',
        hero: { image: 'media/illustration/stickers/cover.jpg', alt: 'Sticker: crossed fingers and a character in blue glasses' },
        tiles: [
          { size: 'full', image: 'media/illustration/stickers/01.jpg', alt: 'I am working in IT: title picture' },
          { size: 'half', image: 'media/illustration/stickers/02.jpg', alt: 'Man pulling a cat out of a hat, with the story of the project' },
          { size: 'half', image: 'media/illustration/stickers/03.jpg', alt: 'All the stickers together' },
          { size: 'third', image: 'media/illustration/stickers/04.jpg', alt: 'Sticker Promotion' },
          { size: 'third', image: 'media/illustration/stickers/05.jpg', alt: 'Sticker J’en ai marre' },
          { size: 'third', image: 'media/illustration/stickers/06.jpg', alt: 'Sticker iOS est à la traîne' },
          { size: 'half', image: 'media/illustration/stickers/07.jpg', alt: 'Sticker Zoom' },
          { size: 'half', image: 'media/illustration/stickers/09.jpg', alt: 'Sticker A/B test' },
          { size: 'third', image: 'media/illustration/stickers/10.jpg', alt: 'Sticker Je suis épuisé' },
          { size: 'third', image: 'media/illustration/stickers/11.jpg', alt: 'Sticker Je rêve de travail' },
          { size: 'third', image: 'media/illustration/stickers/12.jpg', alt: 'Sticker C’est un désastre' },
          { size: 'half', image: 'media/illustration/stickers/13.jpg', alt: 'Sticker Appel urgent' },
          { size: 'half', image: 'media/illustration/stickers/14.jpg', alt: 'Sticker Procrastination' },
          { size: 'full', image: 'media/illustration/stickers/22.jpg', alt: 'Stickers on a sneaker and cards' },
          { size: 'third', image: 'media/illustration/stickers/15.jpg', alt: 'Sticker 5 tasses de café' },
          { size: 'third', image: 'media/illustration/stickers/16.jpg', alt: 'Sticker Ce n’est pas un bug' },
          { size: 'third', image: 'media/illustration/stickers/17.jpg', alt: 'Sticker Tu es mon amour' },
          { size: 'third', image: 'media/illustration/stickers/18.jpg', alt: 'Sticker Ça ne fera pas mal' },
          { size: 'third', image: 'media/illustration/stickers/19.jpg', alt: 'Sticker Travail sous surveillance' },
          { size: 'third', image: 'media/illustration/stickers/20.jpg', alt: 'Sticker Ça ne fonctionne pas' },
          { size: 'full', image: 'media/illustration/stickers/21.jpg', alt: 'Stickers on a t-shirt and a tag' },
          { size: 'half', image: 'media/illustration/stickers/23.jpg', alt: 'Bird saying hé toi' },
          { size: 'half', image: 'media/illustration/stickers/24.jpg', alt: 'Merci' },
        ],
      },
      {
        name: 'EOS Illustrations',
        about: 'Illustrations for a well-known cryptocurrency, EOS. It has been a pleasure to work with people who are open-minded and rush to a new wonderful world.',
        meta: { Year: '2023', Client: 'EOS' },
        behance: 'https://www.behance.net/gallery/160531307/EOS-illustrations',
        hero: { image: 'media/illustration/eos/cover.jpg', pos: '64% 50%', shade: 0.58, alt: 'Character floating with a laptop on a blue background' },
        tiles: [
          { size: 'full', image: 'media/illustration/eos/02.jpg', alt: 'Character pushing a button: action required' },
          { size: 'half', image: 'media/illustration/eos/05.jpg', alt: 'Hands reaching for a crystal: go EOS' },
          { size: 'half', image: 'media/illustration/eos/06.jpg', alt: 'Friends sharing a crystal: go EOS' },
          { size: 'full', image: 'media/illustration/eos/01.jpg', ratio: '2426 / 672', alt: 'Eye on a red background' },
          { size: 'half', image: 'media/illustration/eos/08.jpg', alt: 'Hand with a phone: major survey' },
          { size: 'half', image: 'media/illustration/eos/09.jpg', alt: 'Hands with signs: urgent' },
          { size: 'full', image: 'media/illustration/eos/10.jpg', ratio: '2380 / 968', alt: 'Eye on a blue background' },
          { size: 'half', image: 'media/illustration/eos/11.jpg', ratio: '1 / 1', alt: 'Crystal in a hand' },
          { size: 'half', image: 'media/illustration/eos/12.jpg', ratio: '1 / 1', alt: 'Character with a laptop, close up' },
        ],
      },
      {
        name: '3D UI Icons',
        about: 'A set of 3D icons: dialogue, pen, e-mail, search, world, design, person, music, wifi and flower. Minimalism with a touch of playful geometry, in soft pink, blue and yellow.',
        meta: { Year: '2024', 'Made in': 'Blender' },
        behance: 'https://www.behance.net/gallery/198464185/3D-UI-Icons',
        hero: { image: 'media/illustration/3d-icons/cover.jpg', shade: 0.6, alt: '3D flower icon in pink and blue' },
        tiles: [
          { size: 'half', image: 'media/illustration/3d-icons/03.jpg', ratio: '1 / 1', alt: 'Dialogue icon' },
          { size: 'half', image: 'media/illustration/3d-icons/08.jpg', ratio: '1 / 1', alt: 'Design icon' },
          { size: 'third', image: 'media/illustration/3d-icons/04.jpg', ratio: '1 / 1', alt: 'Search icon' },
          { size: 'third', image: 'media/illustration/3d-icons/05.jpg', ratio: '1 / 1', alt: 'E-mail icon' },
          { size: 'third', image: 'media/illustration/3d-icons/06.jpg', ratio: '1 / 1', alt: 'Music icon' },
          { size: 'half', image: 'media/illustration/3d-icons/07.jpg', ratio: '1 / 1', alt: 'World icon' },
          { size: 'half', image: 'media/illustration/3d-icons/11.jpg', ratio: '1 / 1', alt: 'Wifi icon' },
          { size: 'half', image: 'media/illustration/3d-icons/09.jpg', ratio: '1 / 1', alt: 'Pen icon' },
          { size: 'half', image: 'media/illustration/3d-icons/10.jpg', ratio: '1 / 1', alt: 'Person icon' },
        ],
      },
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
