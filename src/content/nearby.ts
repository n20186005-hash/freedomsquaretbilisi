/**
 * კლასტერი „ახლომდებარე ადგილები“ (nearby) — 10 გვერდი.
 *
 * თითოეული გვერდი შეიცავს სამივე ენის ტექსტს (ka / en / ru) და
 * ეყრდნობა მხოლოდ გადამოწმებულ ფაქტებს: მოედნის მდებარეობა,
 * ახლომდებარე უბნები, ღირსშესანიშნაობები და მათზე მისვლის გზები.
 */
import type { PageDef } from './types';

const nearby: PageDef[] = [
  {
    slug: 'things-to-do-nearby',
    cluster: 'nearby',
    related: ['rustaveli-avenue', 'to-old-tbilisi', 'bridge-of-peace', 'to-narikala'],
    copy: {
      ka: {
        title: 'რა ვაკეთოთ თავისუფლების მოედანთან ახლოს',
        description:
          'რა ვაკეთოთ თავისუფლების მოედანთან ახლოს: ძველი თბილისი, რუსთაველის გამზირი, მშვიდობის ხიდი, ნარიყალა და მთაწმინდა — უმეტესად ფეხით მისადგომი.',
        h1: 'რა ვაკეთოთ თავისუფლების მოედანთან ახლოს?',
        kicker: 'ახლომდებარე ადგილები',
        lede: 'მოედნიდან ფეხით მისადგომია ძველი თბილისი, რუსთაველის გამზირი და მშვიდობის ხიდი; ნარიყალასა და მთაწმინდაზე ასვლა ბაგირგზით ან ფუნიკულიორით უფრო იოლია.',
        sections: [
          {
            h: 'რა არის ფეხით მისადგომი',
            p: [
              'მოედანი რუსთაველის გამზირის სამხრეთ ბოლოშია, სადაც იწყება ძველი თბილისის ქუჩები. ამიტომ რამდენიმე მთავარი ადგილი ფეხით რამდენიმე წუთშია.',
              'ძველი თბილისი, სოლოლაკი და აბანოთუბანი მოედნის ქვემოთ იწყება, რუსთაველის გამზირი კი ჩრდილოეთით მიემართება.',
            ],
            ul: [
              'ძველი თბილისი — ქუჩები მოედნის ქვემოთ',
              'რუსთაველის გამზირი — გამზირი მოედნიდან',
              'მშვიდობის ხიდი — ფეხით მდინარისკენ',
            ],
          },
          {
            h: 'რაც ასვლას მოითხოვს',
            p: [
              'ნარიყალა ძველი თბილისის ზემოთ მაღლობზეა, მთაწმინდა კი ცენტრის ზემოთ. ორივეზე ასვლა ფეხითაც შეიძლება, მაგრამ უფრო იოლია ბაგირგზით (რიყის პარკიდან) ან ფუნიკულიორით.',
            ],
          },
          {
            h: 'როგორ დაგეგმოთ ნახევარი დღე',
            p: [
              'სტანდარტული მარშრუტი: მოედანი → რუსთაველის გამზირი → ძველი თბილისი → მშვიდობის ხიდი → ნარიყალა.',
              'ხანგრძლივობა დამოკიდებულია ტემპსა და შესვენებებზე, ამიტომ ზუსტ დროს ვერ დავასახელებთ.',
            ],
          },
        ],
        faq: [
          { q: 'რა არის მოედანთან ყველაზე ახლოს?', a: 'ძველი თბილისის ქუჩები და რუსთაველის გამზირი — ფეხით რამდენიმე წუთში.' },
          { q: 'სჭირდება თუ არა ტრანსპორტი?', a: 'უმეტესობისთვის არა; ნარიყალასა და მთაწმინდაზე ასვლა ბაგირგზით ან ფუნიკულიორით უფრო იოლია.' },
          { q: 'რამდენი დრო სჭირდება?', a: 'დამოკიდებულია მარშრუტსა და ტემპზე — ნახევარი დღე საკმარისია რამდენიმე ადგილისთვის.' },
          { q: 'სად ვიჭამო ახლოს?', a: 'რუსთაველის გამზირზე და ძველ თბილისში ბევრი კაფეა.' },
        ],
      },
      en: {
        title: 'Things to Do Near Freedom Square in Tbilisi',
        description:
          'Things to do near Freedom Square: Old Tbilisi, Rustaveli Avenue, the Bridge of Peace, Narikala and Mtatsminda, most of them within walking distance.',
        h1: 'What is there to do near Freedom Square?',
        kicker: 'Nearby highlights',
        lede: 'From the square you can walk to Old Tbilisi, Rustaveli Avenue and the Bridge of Peace; for Narikala and Mtatsminda the cable car or funicular makes the climb easier.',
        sections: [
          {
            h: 'What is within walking distance',
            p: [
              'The square sits at the southern end of Rustaveli Avenue, where the streets of Old Tbilisi begin, so several major sights are only minutes away on foot.',
              'Old Tbilisi, Sololaki and Abanotubani start just below the square, while Rustaveli Avenue runs north from it.',
            ],
            ul: [
              'Old Tbilisi — streets just below the square',
              'Rustaveli Avenue — starts at the square',
              'Bridge of Peace — a walk toward the river',
            ],
          },
          {
            h: 'What requires a climb',
            p: [
              'Narikala sits on the hill above Old Tbilisi and Mtatsminda rises above the centre. Both can be climbed on foot, but the cable car (from Rike Park) or the funicular makes it far easier.',
            ],
          },
          {
            h: 'How to plan half a day',
            p: [
              'A standard route runs: the square → Rustaveli Avenue → Old Tbilisi → the Bridge of Peace → Narikala.',
              'How long it takes depends on your pace and how often you stop, so we do not give an exact time.',
            ],
          },
        ],
        faq: [
          { q: 'What is closest to the square?', a: 'The streets of Old Tbilisi and Rustaveli Avenue, both minutes away on foot.' },
          { q: 'Do I need transport?', a: 'For most sights, no; Narikala and Mtatsminda are easier by cable car or funicular.' },
          { q: 'How long should I allow?', a: 'It depends on your route and pace — half a day covers several of these sights.' },
          { q: 'Where can I eat nearby?', a: 'Rustaveli Avenue and Old Tbilisi both have plenty of cafés.' },
        ],
      },
      ru: {
        title: 'Что делать рядом с Площадью Свободы',
        description:
          'Что делать рядом с Площадью Свободы: Старый Тбилиси, проспект Руставели, Мост Мира, Нарикала и Мтацминда — большинство в пешей доступности.',
        h1: 'Что делать рядом с Площадью Свободы?',
        kicker: 'Рядом с площадью',
        lede: 'С площади можно дойти пешком до Старого Тбилиси, проспекта Руставели и Моста Мира; на Нарикалу и Мтацминду подъём легче на канатной дороге или фуникулёре.',
        sections: [
          {
            h: 'Что в пешей доступности',
            p: [
              'Площадь находится в южном конце проспекта Руставели, там где начинаются улицы Старого Тбилиси, поэтому несколько главных мест всего в нескольких минутах ходьбы.',
              'Старый Тбилиси, Сололаки и Абанотубани начинаются прямо под площадью, а проспект Руставели идёт от неё на север.',
            ],
            ul: [
              'Старый Тбилиси — улицы прямо под площадью',
              'Проспект Руставели — начинается у площади',
              'Мост Мира — прогулка к реке',
            ],
          },
          {
            h: 'Куда нужно подниматься',
            p: [
              'Нарикала стоит на холме над Старым Тбилиси, а Мтацминда возвышается над центром. Подняться можно и пешком, но на канатной дороге (из парка Рике) или на фуникулёре гораздо легче.',
            ],
          },
          {
            h: 'Как спланировать полдня',
            p: [
              'Обычный маршрут: площадь → проспект Руставели → Старый Тбилиси → Мост Мира → Нарикала.',
              'Сколько это займёт — зависит от темпа и остановок, поэтому точное время мы не называем.',
            ],
          },
        ],
        faq: [
          { q: 'Что ближе всего к площади?', a: 'Улицы Старого Тбилиси и проспект Руставели — в нескольких минутах пешком.' },
          { q: 'Нужен ли транспорт?', a: 'Для большинства мест нет; на Нарикалу и Мтацминду легче на канатной дороге или фуникулёре.' },
          { q: 'Сколько нужно времени?', a: 'Зависит от маршрута и темпа — полдня хватит на несколько мест.' },
          { q: 'Где поесть рядом?', a: 'На проспекте Руставели и в Старом Тбилиси много кафе.' },
        ],
      },
    },
  },
  {
    slug: 'to-old-tbilisi',
    cluster: 'nearby',
    related: ['sololaki', 'abanotubani', 'bridge-of-peace', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'ფეხით ძველ თბილისამდე თავისუფლების მოედნიდან',
        description:
          'ძველი თბილისი თავისუფლების მოედნის ქვემოთვე იწყება: ფეხით მისადგომი მარშრუტი, ქუჩები გზად, დაღმართი და ის, რაც დაბლა გელოდებათ.',
        h1: 'როგორ მივიდეთ ფეხით ძველ თბილისამდე?',
        kicker: 'ძველი თბილისი',
        lede: 'ძველი თბილისის ქუჩები თავისუფლების მოედნის ქვემოთვე იწყება — მანძილი მოკლეა და მთელი მარშრუტი ფეხით გადის.',
        sections: [
          {
            h: 'მარშრუტი მოედნიდან',
            p: [
              'მოედნიდან ქვევით იწყება ძველი თბილისის ქუჩები. გზა დაღმავალია, ამიტომ მოედნიდან ქვევით ჩასვლა იოლია.',
              'სწორედ აქ, მოედნის ქვემოთ, იწყება ისტორიული უბნები — სოლოლაკი და აბანოთუბანი მათ შორის.',
            ],
          },
          {
            h: 'რა შეგხვდებათ გზად',
            p: [
              'გზად გაივლით ვიწრო ქუჩებს, კაფეებსა და ისტორიულ შენობებს. ეს ძველი თბილისის ყოველდღიური ნაწილია.',
            ],
            ul: [
              'სოლოლაკი — ისტორიული უბანი მოედნის სამხრეთ-დასავლეთით',
              'აბანოთუბანი — გოგირდის აბანოების უბანი',
              'მშვიდობის ხიდი — მდინარე მტკვარზე',
            ],
          },
          {
            h: 'რჩევები',
            p: [
              'ფეხსაცმელი მოხერხებული უნდა იყოს — ქუჩები ქვაფენილიანი და ზოგან დახრილია.',
              'თუ უკან დაბრუნება გინდათ, მეტრო „თავისუფლების მოედანი“ ახლოსაა.',
            ],
          },
        ],
        faq: [
          { q: 'შორს არის ძველი თბილისი მოედნიდან?', a: 'არა — მისი ქუჩები მოედნის ქვემოთვე იწყება.' },
          { q: 'ფეხით თუ ტრანსპორტით?', a: 'ფეხით — მანძილი მოკლეა.' },
          { q: 'რას ვნახავ გზად?', a: 'ისტორიულ ქუჩებს, კაფეებსა და ძველი თბილისის უბნებს.' },
        ],
      },
      en: {
        title: 'Walking to Old Tbilisi from Freedom Square',
        description:
          'Old Tbilisi begins just below Freedom Square: the walking route, the streets you pass on the way down and what to expect en route.',
        h1: 'How do I walk to Old Tbilisi from the square?',
        kicker: 'Old Tbilisi',
        lede: 'The streets of Old Tbilisi start right below Freedom Square, so the walk is short and entirely on foot.',
        sections: [
          {
            h: 'The route from the square',
            p: [
              'The streets of Old Tbilisi begin just below the square. The way runs downhill, so heading down from the square is easy.',
              'It is here, just below the square, that the historic districts begin — Sololaki and Abanotubani among them.',
            ],
          },
          {
            h: 'What you pass on the way',
            p: [
              'On the way you pass narrow streets, cafés and historic buildings. This is everyday Old Tbilisi rather than a single sight.',
            ],
            ul: [
              'Sololaki — a historic district southwest of the square',
              'Abanotubani — the sulfur-bath district',
              'Bridge of Peace — over the Mtkvari river',
            ],
          },
          {
            h: 'Practical tips',
            p: [
              'Wear comfortable shoes — the streets are cobbled and in places steep.',
              'If you want to head back up, the Liberty Square metro station is close by.',
            ],
          },
        ],
        faq: [
          { q: 'Is Old Tbilisi far from the square?', a: 'No — its streets begin just below the square.' },
          { q: 'On foot or by transport?', a: 'On foot — the distance is short and downhill from the square.' },
          { q: 'What will I see on the way?', a: 'Historic streets, cafés and the districts of Old Tbilisi.' },
        ],
      },
      ru: {
        title: 'Пешком в Старый Тбилиси с Площади Свободы',
        description:
          'Старый Тбилиси начинается чуть ниже Площади Свободы: пеший маршрут, улицы по пути, спуск и то, что ждёт вас вниз по склону. Расстояние короткое.',
        h1: 'Как дойти пешком до Старого Тбилиси?',
        kicker: 'Старый Тбилиси',
        lede: 'Улицы Старого Тбилиси начинаются сразу под Площадью Свободы, поэтому путь короткий и целиком пеший.',
        sections: [
          {
            h: 'Маршрут от площади',
            p: [
              'Улицы Старого Тбилиси начинаются чуть ниже площади. Дорога идёт под уклон, поэтому спуск от площади лёгкий.',
              'Именно здесь, под площадью, начинаются исторические районы — среди них Сололаки и Абанотубани.',
            ],
          },
          {
            h: 'Что вы встретите по пути',
            p: [
              'По пути вы пройдёте узкие улицы, кафе и исторические здания. Это повседневный Старый Тбилиси, а не одна достопримечательность.',
            ],
            ul: [
              'Сололаки — исторический район юго-западнее площади',
              'Абанотубани — район серных бань',
              'Мост Мира — через реку Мтквари',
            ],
          },
          {
            h: 'Полезные советы',
            p: [
              'Наденьте удобную обувь — улицы мощёные и местами крутые.',
              'Если хотите вернуться наверх, станция метро «Площадь Свободы» рядом.',
            ],
          },
        ],
        faq: [
          { q: 'Далеко ли Старый Тбилиси от площади?', a: 'Нет — его улицы начинаются сразу под площадью.' },
          { q: 'Пешком или на транспорте?', a: 'Пешком — расстояние короткое и вниз от площади.' },
          { q: 'Что я увижу по пути?', a: 'Исторические улицы, кафе и районы Старого Тбилиси.' },
        ],
      },
    },
  },
  {
    slug: 'rustaveli-avenue',
    cluster: 'nearby',
    related: ['opera-house', 'national-museum', 'to-rustaveli-avenue', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'რუსთაველის გამზირი — რა არის მასზე',
        description:
          'რუსთაველის გამზირი მოედნიდან იწყება: ოპერისა და ბალეტის თეატრი, საქართველოს ეროვნული მუზეუმი და ბევრი კაფე გამზირის გასწვრივ.',
        h1: 'რა არის რუსთაველის გამზირზე?',
        kicker: 'რუსთაველის გამზირი',
        lede: 'რუსთაველის გამზირი ცენტრალური თბილისის მთავარი გამზირია, რომელიც თავისუფლების მოედნიდან იწყება.',
        sections: [
          {
            h: 'რა არის გამზირზე',
            p: [
              'გამზირზე მდებარეობს ოპერისა და ბალეტის თეატრი და საქართველოს ეროვნული მუზეუმი.',
              'გამზირზე ასევე ბევრი კაფე და მაღაზიაა.',
            ],
            ul: [
              'ოპერისა და ბალეტის თეატრი',
              'საქართველოს ეროვნული მუზეუმი',
              'კაფეები და მაღაზიები',
            ],
          },
          {
            h: 'სად იწყება',
            p: [
              'გამზირი თავისუფლების მოედნიდან იწყება და ჩრდილოეთით მიემართება. მოედანი მის სამხრეთ ბოლოშია.',
            ],
          },
          {
            h: 'როგორ გავიაროთ',
            p: [
              'გამზირი ფეხით გასავლელია და მოედნიდან მარტივად იწყება.',
              'მეტროს შემდეგი სადგურებიც გამზირზე მდებარეობს, ამიტომ ავტობუსი ან ტაქსი სავალდებულო არ არის.',
            ],
          },
        ],
        faq: [
          { q: 'სად იწყება რუსთაველის გამზირი?', a: 'თავისუფლების მოედანზე — მოედანი გამზირის სამხრეთ ბოლოშია.' },
          { q: 'რა არის გამზირზე?', a: 'ოპერისა და ბალეტის თეატრი, ეროვნული მუზეუმი და კაფეები.' },
          { q: 'ფეხით შორს არის?', a: 'არა — გამზირი მოედნიდანვე იწყება.' },
        ],
      },
      en: {
        title: 'Rustaveli Avenue in Tbilisi — What Is On It',
        description:
          'Rustaveli Avenue starts at Freedom Square and holds the Opera and Ballet Theatre, the Georgian National Museum and many cafés.',
        h1: 'What is on Rustaveli Avenue?',
        kicker: 'Rustaveli Avenue',
        lede: 'Rustaveli Avenue is the main avenue of central Tbilisi, and it begins at Freedom Square.',
        sections: [
          {
            h: 'What is on the avenue',
            p: [
              'The avenue holds the Tbilisi Opera and Ballet Theatre and the Georgian National Museum.',
              'It also has plenty of cafés and shops along its length.',
            ],
            ul: [
              'Tbilisi Opera and Ballet Theatre',
              'Georgian National Museum',
              'Cafés and shops',
            ],
          },
          {
            h: 'Where it begins',
            p: [
              'The avenue starts at Freedom Square and runs north from there. The square is at its southern end.',
            ],
          },
          {
            h: 'How to walk it',
            p: [
              'The avenue is easy to walk and starts right at the square.',
              'The next metro stations also sit along the avenue, so a bus or taxi is not required.',
            ],
          },
        ],
        faq: [
          { q: 'Where does Rustaveli Avenue start?', a: 'At Freedom Square — the square is at its southern end.' },
          { q: 'What is on the avenue?', a: 'The Opera and Ballet Theatre, the National Museum and many cafés.' },
          { q: 'Is it far on foot?', a: 'No — the avenue begins right at the square.' },
        ],
      },
      ru: {
        title: 'Проспект Руставели — что на нём',
        description:
          'Проспект Руставели начинается у Площади Свободы: на нём Театр оперы и балета, Национальный музей Грузии и множество кафе.',
        h1: 'Что находится на проспекте Руставели?',
        kicker: 'Проспект Руставели',
        lede: 'Проспект Руставели — главный проспект центра Тбилиси, и он начинается у Площади Свободы.',
        sections: [
          {
            h: 'Что есть на проспекте',
            p: [
              'На проспекте находятся Тбилисский театр оперы и балета и Национальный музей Грузии.',
              'Вдоль него также много кафе и магазинов.',
            ],
            ul: [
              'Театр оперы и балета',
              'Национальный музей Грузии',
              'Кафе и магазины',
            ],
          },
          {
            h: 'Где он начинается',
            p: [
              'Проспект начинается у Площади Свободы и идёт от неё на север. Площадь находится в его южном конце.',
            ],
          },
          {
            h: 'Как его пройти',
            p: [
              'Проспект удобно проходить пешком, и он начинается прямо у площади.',
              'Следующие станции метро тоже расположены вдоль проспекта, так что автобус или такси не обязательны.',
            ],
          },
        ],
        faq: [
          { q: 'Где начинается проспект Руставели?', a: 'У Площади Свободы — площадь в его южном конце.' },
          { q: 'Что есть на проспекте?', a: 'Театр оперы и балета, Национальный музей и много кафе.' },
          { q: 'Далеко ли пешком?', a: 'Нет — проспект начинается прямо у площади.' },
        ],
      },
    },
  },
  {
    slug: 'bridge-of-peace',
    cluster: 'nearby',
    related: ['to-narikala', 'to-old-tbilisi', 'abanotubani', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'მშვიდობის ხიდი — ფეხით მისვლა',
        description:
          'მშვიდობის ხიდი მდინარე მტკვარზე, ძველი თბილისის მხარისა და რიყის პარკის დამაკავშირებელი, 2010 წელს გახსნილი. ფეხით მისადგომია მოედნიდან.',
        h1: 'რა არის მშვიდობის ხიდი?',
        kicker: 'მშვიდობის ხიდი',
        lede: 'მშვიდობის ხიდი საფეხმავლო ხიდია მდინარე მტკვარზე, რომელიც ძველი თბილისის მხარეს რიყის პარკს აკავშირებს.',
        sections: [
          {
            h: 'რა არის ეს',
            p: [
              'მშვიდობის ხიდი საფეხმავლო ხიდია მდინარე მტკვარზე. ის 2010 წელს გაიხსნა.',
              'ხიდი ძველი თბილისის მხარეს რიყის პარკს აკავშირებს.',
            ],
          },
          {
            h: 'როგორ მივიდეთ',
            p: [
              'ხიდი მოედნიდან ფეხით მისადგომია — ძველი თბილისის გავლით მდინარისკენ.',
            ],
          },
          {
            h: 'რა არის ახლოს',
            p: [
              'ხიდის მეორე მხარეს რიყის პარკია, საიდანაც ნარიყალაზე ბაგირგზა მიდის.',
              'ამიტომ ხიდი მოსახერხებელი გაჩერებაა ძველი თბილისისა და ნარიყალის მარშრუტზე.',
            ],
          },
        ],
        faq: [
          { q: 'რა არის მშვიდობის ხიდი?', a: 'საფეხმავლო ხიდი მდინარე მტკვარზე, გახსნილი 2010 წელს.' },
          { q: 'სად მდებარეობს?', a: 'ძველი თბილისის მხარეს, რიყის პარკთან.' },
          { q: 'ფეხით მისადგომია?', a: 'დიახ — მოედნიდან ფეხით მისვლა შესაძლებელია.' },
          { q: 'რა არის ხიდის გვერდით?', a: 'რიყის პარკი, საიდანაც ნარიყალაზე ბაგირგზა მიდის.' },
        ],
      },
      en: {
        title: 'The Bridge of Peace in Tbilisi — Visit Guide',
        description:
          'The Bridge of Peace is a pedestrian bridge over the Mtkvari river, opened in 2010, linking the Old Tbilisi side with Rike Park.',
        h1: 'What is the Bridge of Peace?',
        kicker: 'Bridge of Peace',
        lede: 'The Bridge of Peace is a pedestrian bridge over the Mtkvari (Kura) river, connecting the Old Tbilisi side with Rike Park.',
        sections: [
          {
            h: 'What it is',
            p: [
              'The Bridge of Peace is a pedestrian bridge over the Mtkvari river. It opened in 2010.',
              'It links the Old Tbilisi side with Rike Park.',
            ],
          },
          {
            h: 'How to get there',
            p: [
              'The bridge is within walking distance of the square — head through Old Tbilisi toward the river.',
            ],
          },
          {
            h: 'What is nearby',
            p: [
              'On the far side of the bridge is Rike Park, from where the cable car runs up to Narikala.',
              'The bridge therefore makes a convenient stop on a route through Old Tbilisi and up to Narikala.',
            ],
          },
        ],
        faq: [
          { q: 'What is the Bridge of Peace?', a: 'A pedestrian bridge over the Mtkvari river, opened in 2010.' },
          { q: 'Where is it?', a: 'On the Old Tbilisi side, next to Rike Park.' },
          { q: 'Is it walkable from the square?', a: 'Yes — it is within walking distance.' },
          { q: 'What is next to the bridge?', a: 'Rike Park, from where the cable car runs up to Narikala.' },
        ],
      },
      ru: {
        title: 'Мост Мира в Тбилиси — как дойти',
        description:
          'Мост Мира — пешеходный мост через реку Мтквари, открытый в 2010 году, соединяющий сторону Старого Тбилиси и парк Рике. До него можно дойти пешком.',
        h1: 'Что такое Мост Мира?',
        kicker: 'Мост Мира',
        lede: 'Мост Мира — пешеходный мост через реку Мтквари (Куру), соединяющий сторону Старого Тбилиси с парком Рике.',
        sections: [
          {
            h: 'Что это такое',
            p: [
              'Мост Мира — пешеходный мост через реку Мтквари. Он открылся в 2010 году.',
              'Мост соединяет сторону Старого Тбилиси с парком Рике.',
            ],
          },
          {
            h: 'Как добраться',
            p: [
              'До моста можно дойти пешком от площади — идите через Старый Тбилиси в сторону реки.',
            ],
          },
          {
            h: 'Что рядом',
            p: [
              'На другой стороне моста находится парк Рике, откуда канатная дорога идёт к Нарикале.',
              'Поэтому мост — удобная остановка на маршруте через Старый Тбилиси к Нарикале.',
            ],
          },
        ],
        faq: [
          { q: 'Что такое Мост Мира?', a: 'Пешеходный мост через реку Мтквари, открытый в 2010 году.' },
          { q: 'Где он находится?', a: 'На стороне Старого Тбилиси, рядом с парком Рике.' },
          { q: 'До него можно дойти от площади?', a: 'Да — это в пешей доступности.' },
          { q: 'Что рядом с мостом?', a: 'Парк Рике, откуда канатная дорога идёт к Нарикале.' },
        ],
      },
    },
  },
  {
    slug: 'sololaki',
    cluster: 'nearby',
    related: ['to-old-tbilisi', 'abanotubani', 'cafes-nearby', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'სოლოლაკი — ისტორიული უბანი',
        description:
          'სოლოლაკი მოედნის სამხრეთ-დასავლეთით მდებარე ისტორიული უბანია, ცნობილი XIX საუკუნის სახლებით, კაფეებითა და ბარებით. ფეხით მისადგომია.',
        h1: 'რა არის სოლოლაკი?',
        kicker: 'სოლოლაკი',
        lede: 'სოლოლაკი ისტორიული უბანია თავისუფლების მოედნის სამხრეთ-დასავლეთით, ცნობილი XIX საუკუნის სახლებით, კაფეებითა და ბარებით.',
        sections: [
          {
            h: 'სად მდებარეობს',
            p: [
              'სოლოლაკი მოედნის სამხრეთ-დასავლეთით, ძველი თბილისის ნაწილში მდებარეობს.',
            ],
          },
          {
            h: 'რით არის ცნობილი',
            p: [
              'უბანი ცნობილია XIX საუკუნის სახლებით, კაფეებითა და ბარებით.',
            ],
          },
          {
            h: 'როგორ მივიდეთ',
            p: [
              'მოედნიდან ფეხით მისადგომია — უბანი ძველი თბილისის გავლით იწყება.',
            ],
          },
        ],
        faq: [
          { q: 'სად არის სოლოლაკი?', a: 'მოედნის სამხრეთ-დასავლეთით, ძველი თბილისის ნაწილში.' },
          { q: 'რით არის ცნობილი?', a: 'XIX საუკუნის სახლებით, კაფეებითა და ბარებით.' },
          { q: 'ფეხით მისადგომია?', a: 'დიახ — მოედნიდან ფეხით.' },
        ],
      },
      en: {
        title: 'Sololaki Neighbourhood in Tbilisi',
        description:
          'Sololaki is a historic neighbourhood just southwest of Freedom Square, known for its 19th-century houses, cafés and bars.',
        h1: 'What is Sololaki?',
        kicker: 'Sololaki',
        lede: 'Sololaki is a historic neighbourhood just southwest of Freedom Square, known for its 19th-century houses, cafés and bars.',
        sections: [
          {
            h: 'Where it is',
            p: [
              'Sololaki lies southwest of the square, within the area of Old Tbilisi.',
            ],
          },
          {
            h: 'What it is known for',
            p: [
              'The neighbourhood is known for its 19th-century houses, cafés and bars.',
            ],
          },
          {
            h: 'How to get there',
            p: [
              'It is within walking distance of the square — the district begins through Old Tbilisi.',
            ],
          },
        ],
        faq: [
          { q: 'Where is Sololaki?', a: 'Southwest of the square, within the area of Old Tbilisi.' },
          { q: 'What is it known for?', a: '19th-century houses, cafés and bars.' },
          { q: 'Is it walkable from the square?', a: 'Yes — it is a walk from the square.' },
        ],
      },
      ru: {
        title: 'Район Сололаки в Тбилиси',
        description:
          'Сололаки — исторический район к юго-западу от Площади Свободы, известный домами XIX века, кафе и барами. До него легко дойти пешком.',
        h1: 'Что такое Сололаки?',
        kicker: 'Сололаки',
        lede: 'Сололаки — исторический район чуть юго-западнее Площади Свободы, известный домами XIX века, кафе и барами.',
        sections: [
          {
            h: 'Где он находится',
            p: [
              'Сололаки расположен юго-западнее площади, в пределах Старого Тбилиси.',
            ],
          },
          {
            h: 'Чем известен',
            p: [
              'Район известен домами XIX века, кафе и барами.',
            ],
          },
          {
            h: 'Как добраться',
            p: [
              'До него можно дойти пешком от площади — район начинается через Старый Тбилиси.',
            ],
          },
        ],
        faq: [
          { q: 'Где находится Сололаки?', a: 'Юго-западнее площади, в пределах Старого Тбилиси.' },
          { q: 'Чем он известен?', a: 'Домами XIX века, кафе и барами.' },
          { q: 'До него можно дойти пешком?', a: 'Да — это прогулка от площади.' },
        ],
      },
    },
  },
  {
    slug: 'national-museum',
    cluster: 'nearby',
    related: ['rustaveli-avenue', 'opera-house', 'things-to-do-nearby', 'to-rustaveli-avenue'],
    copy: {
      ka: {
        title: 'საქართველოს ეროვნული მუზეუმი',
        description:
          'საქართველოს ეროვნული მუზეუმი რუსთაველის გამზირზეა, თავისუფლების მოედნიდან ფეხით ხანმოკლე მანძილზე. დეტალები მუზეუმის საიტზე.',
        h1: 'სად არის საქართველოს ეროვნული მუზეუმი?',
        kicker: 'ეროვნული მუზეუმი',
        lede: 'საქართველოს ეროვნული მუზეუმი რუსთაველის გამზირზეა — თავისუფლების მოედნიდან ფეხით ხანმოკლე მანძილზე.',
        sections: [
          {
            h: 'სად მდებარეობს',
            p: [
              'მუზეუმი რუსთაველის გამზირზე მდებარეობს, მოედნიდან ფეხით ხანმოკლე მანძილზე.',
            ],
          },
          {
            h: 'როგორ მივიდეთ',
            p: [
              'მოედნიდან გამზირის გასწვრივ ჩრდილოეთით უნდა იაროთ; ფეხით მისვლა მარტივია.',
              'ოფიციალური ინფორმაცია მუზეუმის საიტზეა: <a href="https://museum.ge">museum.ge</a>.',
            ],
          },
          {
            h: 'რას ნახავთ',
            p: [
              'ეს ქვეყნის მთავარი მუზეუმია, რუსთაველის გამზირზე. ზუსტი საათები და ბილეთები მუზეუმის საიტზე უნდა შეამოწმოთ.',
            ],
          },
        ],
        faq: [
          { q: 'სად არის ეროვნული მუზეუმი?', a: 'რუსთაველის გამზირზე, მოედნიდან ფეხით ხანმოკლე მანძილზე.' },
          { q: 'ფეხით რამდენ ხანს?', a: 'ხანმოკლე მანძილია — ფეხით მისვლა იოლია.' },
          { q: 'სად ვნახო დეტალები?', a: 'მუზეუმის საიტზე museum.ge.' },
        ],
      },
      en: {
        title: 'Georgian National Museum on Rustaveli Avenue',
        description:
          'The Georgian National Museum is on Rustaveli Avenue, a short walk from Freedom Square, and is the country’s main museum.',
        h1: 'Where is the Georgian National Museum?',
        kicker: 'National Museum',
        lede: 'The Georgian National Museum is on Rustaveli Avenue, a short walk from Freedom Square.',
        sections: [
          {
            h: 'Where it is',
            p: [
              'The museum stands on Rustaveli Avenue, a short walk from the square.',
            ],
          },
          {
            h: 'How to get there',
            p: [
              'Walk north along the avenue from the square; the museum is on Rustaveli Avenue and easy to reach on foot.',
              'Official information is on the museum’s own site: <a href="https://museum.ge">museum.ge</a>.',
            ],
          },
          {
            h: 'What to expect',
            p: [
              'This is the country’s main museum, on Rustaveli Avenue. Check exact opening hours and tickets on the museum’s website.',
            ],
          },
        ],
        faq: [
          { q: 'Where is the National Museum?', a: 'On Rustaveli Avenue, a short walk from the square.' },
          { q: 'How long is the walk?', a: 'It is a short distance and an easy walk from the square.' },
          { q: 'Where can I find details?', a: 'On the museum’s site, museum.ge.' },
        ],
      },
      ru: {
        title: 'Национальный музей Грузии на Руставели',
        description:
          'Национальный музей Грузии находится на проспекте Руставели, в короткой пешей прогулке от Площади Свободы, и это главный музей страны.',
        h1: 'Где находится Национальный музей Грузии?',
        kicker: 'Национальный музей',
        lede: 'Национальный музей Грузии находится на проспекте Руставели, в короткой пешей прогулке от Площади Свободы.',
        sections: [
          {
            h: 'Где он находится',
            p: [
              'Музей расположен на проспекте Руставели, в короткой пешей прогулке от площади.',
            ],
          },
          {
            h: 'Как добраться',
            p: [
              'Идите от площади на север вдоль проспекта; музей на проспекте Руставели, дойти пешком легко.',
              'Официальная информация на сайте музея: <a href="https://museum.ge">museum.ge</a>.',
            ],
          },
          {
            h: 'Чего ожидать',
            p: [
              'Это главный музей страны, на проспекте Руставели. Точные часы работы и билеты проверяйте на сайте музея.',
            ],
          },
        ],
        faq: [
          { q: 'Где находится Национальный музей?', a: 'На проспекте Руставели, в короткой пешей прогулке от площади.' },
          { q: 'Сколько идти пешком?', a: 'Расстояние короткое, от площади дойти легко.' },
          { q: 'Где найти детали?', a: 'На сайте музея, museum.ge.' },
        ],
      },
    },
  },
  {
    slug: 'to-narikala',
    cluster: 'nearby',
    related: ['bridge-of-peace', 'to-old-tbilisi', 'abanotubani', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'ნარიყალა — როგორ ავიდეთ',
        description:
          'ნარიყალა ძველი თბილისის ზემოთ მდებარე ძველი ციხესიმაგრეა; ასვლა ფეხით ან რიყის პარკიდან ბაგირგზით შეიძლება. ფეხით ასვლა ციცაბოა, ბაგირგზა იოლია.',
        h1: 'როგორ ავიდეთ ნარიყალაზე?',
        kicker: 'ნარიყალა',
        lede: 'ნარიყალა ძველი თბილისის ზემოთ მდებარე ძველი ციხესიმაგრეა; მასზე ასვლა ფეხით ან რიყის პარკიდან ბაგირგზით შეიძლება.',
        sections: [
          {
            h: 'სად არის',
            p: [
              'ნარიყალა ძველი თბილისის ზემოთ, მაღლობზე მდებარეობს.',
            ],
          },
          {
            h: 'როგორ ავიდეთ',
            p: [
              'ასვლა ფეხით, ციცაბო ქუჩებით შეიძლება, მაგრამ უფრო იოლია ბაგირგზა, რომელიც რიყის პარკიდან მიდის.',
            ],
            ul: [
              'ფეხით — ციცაბო ქუჩებით',
              'ბაგირგზით — რიყის პარკიდან',
            ],
          },
          {
            h: 'რა გაითვალისწინოთ',
            p: [
              'ასვლა მაღლობზეა, ამიტომ მოხერხებული ფეხსაცმელი კარგია.',
              'ხედი ქალაქზე ზემოდან იშლება; ხანგრძლივობა ტემპზეა დამოკიდებული.',
            ],
          },
        ],
        faq: [
          { q: 'როგორ ავიდე ნარიყალაზე?', a: 'ფეხით ან რიყის პარკიდან ბაგირგზით.' },
          { q: 'შორს არის მოედნიდან?', a: 'არა — ძველი თბილისის ზემოთ, ახლოსაა.' },
          { q: 'ფეხით რთულია?', a: 'ასვლა ციცაბოა; ბაგირგზა უფრო იოლია.' },
          { q: 'რა არის ნარიყალა?', a: 'ძველი ციხესიმაგრე ძველი თბილისის ზემოთ.' },
        ],
      },
      en: {
        title: 'How to Reach Narikala Fortress in Tbilisi',
        description:
          'Narikala is an ancient fortress on the hill above Old Tbilisi; reach it on foot uphill or by the aerial cable car from Rike Park.',
        h1: 'How do I reach Narikala Fortress?',
        kicker: 'Narikala',
        lede: 'Narikala is an ancient fortress on the hill above Old Tbilisi; you can reach it on foot uphill or by the aerial cable car from Rike Park.',
        sections: [
          {
            h: 'Where it is',
            p: [
              'Narikala stands on the hill above Old Tbilisi.',
            ],
          },
          {
            h: 'How to get up there',
            p: [
              'You can climb on foot up the steep streets, but the cable car from Rike Park makes it much easier.',
            ],
            ul: [
              'On foot — up the steep streets',
              'By cable car — from Rike Park',
            ],
          },
          {
            h: 'What to keep in mind',
            p: [
              'The route climbs a hill, so comfortable shoes help.',
              'The viewpoint opens over the city; how long it takes depends on your pace.',
            ],
          },
        ],
        faq: [
          { q: 'How do I get up to Narikala?', a: 'On foot or by the cable car from Rike Park.' },
          { q: 'Is it far from the square?', a: 'No — it is above Old Tbilisi, close by.' },
          { q: 'Is the walk hard?', a: 'The climb is steep; the cable car is easier.' },
          { q: 'What is Narikala?', a: 'An ancient fortress on the hill above Old Tbilisi.' },
        ],
      },
      ru: {
        title: 'Как подняться к крепости Нарикала',
        description:
          'Нарикала — древняя крепость на холме над Старым Тбилиси; подняться можно пешком в гору или на канатной дороге из парка Рике.',
        h1: 'Как подняться к крепости Нарикала?',
        kicker: 'Нарикала',
        lede: 'Нарикала — древняя крепость на холме над Старым Тбилиси; подняться можно пешком в гору или на канатной дороге из парка Рике.',
        sections: [
          {
            h: 'Где она находится',
            p: [
              'Нарикала стоит на холме над Старым Тбилиси.',
            ],
          },
          {
            h: 'Как подняться',
            p: [
              'Можно подняться пешком по крутым улицам, но на канатной дороге из парка Рике это гораздо легче.',
            ],
            ul: [
              'Пешком — по крутым улицам',
              'На канатной дороге — из парка Рике',
            ],
          },
          {
            h: 'Что учесть',
            p: [
              'Подъём идёт на холм, поэтому удобная обувь пригодится.',
              'Сверху открывается вид на город; сколько это займёт — зависит от темпа.',
            ],
          },
        ],
        faq: [
          { q: 'Как подняться к Нарикале?', a: 'Пешком или на канатной дороге из парка Рике.' },
          { q: 'Далеко ли от площади?', a: 'Нет — это над Старым Тбилиси, рядом.' },
          { q: 'Пешком тяжело?', a: 'Подъём крутой; на канатной дороге легче.' },
          { q: 'Что такое Нарикала?', a: 'Древняя крепость на холме над Старым Тбилиси.' },
        ],
      },
    },
  },
  {
    slug: 'opera-house',
    cluster: 'nearby',
    related: ['rustaveli-avenue', 'national-museum', 'tbilisi-1-day-itinerary', 'to-rustaveli-avenue'],
    copy: {
      ka: {
        title: 'ოპერისა და ბალეტის თეატრი თბილისში',
        description:
          'ოპერისა და ბალეტის თეატრი რუსთაველის გამზირზეა, თავისუფლების მოედნიდან ცოტა მაღლა ფეხით. რეპერტუარი და ბილეთები თეატრთან უნდა შემოწმდეს.',
        h1: 'სად არის ოპერისა და ბალეტის თეატრი?',
        kicker: 'ოპერის თეატრი',
        lede: 'ოპერისა და ბალეტის თეატრი რუსთაველის გამზირზეა, თავისუფლების მოედნიდან ცოტა მაღლა ფეხით.',
        sections: [
          {
            h: 'სად მდებარეობს',
            p: [
              'თეატრი რუსთაველის გამზირზეა, მოედნიდან გამზირის გასწვრივ ცოტა ზემოთ.',
            ],
          },
          {
            h: 'როგორ მივიდეთ',
            p: [
              'მოედნიდან გამზირის გასწვრივ ჩრდილოეთით უნდა იაროთ; ფეხით მისვლა იოლია.',
            ],
          },
          {
            h: 'რა უნდა იცოდეთ',
            p: [
              'ეს არის ოპერისა და ბალეტის თეატრი რუსთაველის გამზირზე. რეპერტუარი და ბილეთები თეატრთან უნდა შეამოწმოთ.',
            ],
          },
        ],
        faq: [
          { q: 'სად არის ოპერის თეატრი?', a: 'რუსთაველის გამზირზე, მოედნიდან ცოტა მაღლა.' },
          { q: 'ფეხით შორს არის?', a: 'არა — მოედნიდან ფეხით მისადგომია.' },
          { q: 'როგორ გავიგო რეპერტუარი?', a: 'ბილეთები და რეპერტუარი თეატრთან უნდა შემოწმდეს.' },
        ],
      },
      en: {
        title: 'Tbilisi Opera and Ballet Theatre',
        description:
          'Tbilisi Opera and Ballet Theatre is on Rustaveli Avenue, a short walk up from Freedom Square, along the main avenue from the square.',
        h1: 'Where is the Tbilisi Opera and Ballet Theatre?',
        kicker: 'Opera house',
        lede: 'The Tbilisi Opera and Ballet Theatre is on Rustaveli Avenue, a short walk up from Freedom Square.',
        sections: [
          {
            h: 'Where it is',
            p: [
              'The theatre is on Rustaveli Avenue, a little way up the avenue from the square.',
            ],
          },
          {
            h: 'How to get there',
            p: [
              'Walk north along the avenue from the square; it is an easy walk on foot.',
            ],
          },
          {
            h: 'What to know',
            p: [
              'This is the Opera and Ballet Theatre on Rustaveli Avenue. Check the programme and tickets with the theatre directly.',
            ],
          },
        ],
        faq: [
          { q: 'Where is the Opera house?', a: 'On Rustaveli Avenue, a little way up from the square.' },
          { q: 'Is it far on foot?', a: 'No — it is within walking distance of the square.' },
          { q: 'How do I check the programme?', a: 'Tickets and the programme should be checked with the theatre.' },
        ],
      },
      ru: {
        title: 'Театр оперы и балета в Тбилиси',
        description:
          'Тбилисский театр оперы и балета находится на проспекте Руставели, в короткой пешей прогулке вверх от Площади Свободы. Репертуар уточняйте у театра.',
        h1: 'Где находится Театр оперы и балета Тбилиси?',
        kicker: 'Оперный театр',
        lede: 'Тбилисский театр оперы и балета находится на проспекте Руставели, в короткой пешей прогулке вверх от Площади Свободы.',
        sections: [
          {
            h: 'Где он находится',
            p: [
              'Театр расположен на проспекте Руставели, немного вверх по проспекту от площади.',
            ],
          },
          {
            h: 'Как добраться',
            p: [
              'Идите от площади на север вдоль проспекта; дойти пешком легко.',
            ],
          },
          {
            h: 'Что важно знать',
            p: [
              'Это Театр оперы и балета на проспекте Руставели. Репертуар и билеты уточняйте у самого театра.',
            ],
          },
        ],
        faq: [
          { q: 'Где находится оперный театр?', a: 'На проспекте Руставели, немного вверх от площади.' },
          { q: 'Далеко ли пешком?', a: 'Нет — это в пешей доступности от площади.' },
          { q: 'Как узнать репертуар?', a: 'Билеты и репертуар уточняйте у театра.' },
        ],
      },
    },
  },
  {
    slug: 'abanotubani',
    cluster: 'nearby',
    related: ['to-old-tbilisi', 'sololaki', 'bridge-of-peace', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'აბანოთუბანი — გოგირდის აბანოები',
        description:
          'აბანოთუბანი ძველი თბილისის ისტორიული გოგირდის აბანოების უბანია, ცნობილი დამახასიათებელი გუმბათიანი აბანოებით. ფეხით მისადგომია მოედნიდან.',
        h1: 'რა არის აბანოთუბანი?',
        kicker: 'აბანოთუბანი',
        lede: 'აბანოთუბანი ძველი თბილისის ისტორიული გოგირდის აბანოების უბანია, ცნობილი გუმბათიანი აბანოებით.',
        sections: [
          {
            h: 'სად მდებარეობს',
            p: [
              'აბანოთუბანი ძველ თბილისში, თავისუფლების მოედნის ქვემოთ მდებარეობს.',
            ],
          },
          {
            h: 'რით არის ცნობილი',
            p: [
              'უბანი ცნობილია გოგირდის აბანოებითა და მათი დამახასიათებელი გუმბათებით.',
            ],
            ul: [
              'გოგირდის აბანოები',
              'გუმბათიანი სახურავები',
              'ძველი თბილისის ქუჩები',
            ],
          },
          {
            h: 'როგორ მივიდეთ',
            p: [
              'მოედნიდან ქვევით, ძველი თბილისის გავლით ფეხით მისადგომია.',
            ],
          },
        ],
        faq: [
          { q: 'რა არის აბანოთუბანი?', a: 'ისტორიული გოგირდის აბანოების უბანი ძველ თბილისში.' },
          { q: 'რით არის ცნობილი?', a: 'გუმბათიანი გოგირდის აბანოებით.' },
          { q: 'ფეხით მისადგომია?', a: 'დიახ — მოედნიდან ქვევით, ფეხით.' },
        ],
      },
      en: {
        title: 'Abanotubani Sulfur Baths District, Tbilisi',
        description:
          'Abanotubani is the historic sulfur-bath district in Old Tbilisi, known for its domed bathhouses, a short walk below the square.',
        h1: 'What is Abanotubani?',
        kicker: 'Abanotubani',
        lede: 'Abanotubani is the historic sulfur-bath district in Old Tbilisi, known for its domed bathhouses.',
        sections: [
          {
            h: 'Where it is',
            p: [
              'Abanotubani lies in Old Tbilisi, just below Freedom Square.',
            ],
          },
          {
            h: 'What it is known for',
            p: [
              'The district is known for its sulfur baths and their distinctive domes.',
            ],
            ul: [
              'Sulfur baths',
              'Domed roofs',
              'The streets of Old Tbilisi',
            ],
          },
          {
            h: 'How to get there',
            p: [
              'It is within walking distance of the square — head down through Old Tbilisi.',
            ],
          },
        ],
        faq: [
          { q: 'What is Abanotubani?', a: 'The historic sulfur-bath district in Old Tbilisi.' },
          { q: 'What is it known for?', a: 'Its domed sulfur bathhouses.' },
          { q: 'Is it walkable from the square?', a: 'Yes — it is a walk downhill from the square.' },
        ],
      },
      ru: {
        title: 'Абанотубани — серные бани Тбилиси',
        description:
          'Абанотубани — исторический район серных бань в Старом Тбилиси, известный купольными банями, чуть ниже Площади Свободы. Легко дойти пешком.',
        h1: 'Что такое Абанотубани?',
        kicker: 'Абанотубани',
        lede: 'Абанотубани — исторический район серных бань в Старом Тбилиси, известный купольными банями.',
        sections: [
          {
            h: 'Где он находится',
            p: [
              'Абанотубани расположен в Старом Тбилиси, чуть ниже Площади Свободы.',
            ],
          },
          {
            h: 'Чем известен',
            p: [
              'Район известен серными банями и их характерными куполами.',
            ],
            ul: [
              'Серные бани',
              'Купольные крыши',
              'Улицы Старого Тбилиси',
            ],
          },
          {
            h: 'Как добраться',
            p: [
              'До него можно дойти пешком от площади — идите вниз через Старый Тбилиси.',
            ],
          },
        ],
        faq: [
          { q: 'Что такое Абанотубани?', a: 'Исторический район серных бань в Старом Тбилиси.' },
          { q: 'Чем он известен?', a: 'Купольными серными банями.' },
          { q: 'До него можно дойти пешком?', a: 'Да — это спуск пешком от площади.' },
        ],
      },
    },
  },
  {
    slug: 'to-mtatsminda',
    cluster: 'nearby',
    related: ['rustaveli-avenue', 'to-narikala', 'things-to-do-nearby', 'tbilisi-2-day-itinerary'],
    copy: {
      ka: {
        title: 'მთაწმინდა და ფუნიკულიორი — ასვლა',
        description:
          'მთაწმინდა ცენტრის ზემოთ მდებარე მაღლობია ფუნიკულიორითა და ფართო ხედით; ფუნიკულიორი რუსთაველის გამზირთან იწყება. ასვლა ფუნიკულიორით იოლია.',
        h1: 'როგორ ავიდეთ მთაწმინდაზე?',
        kicker: 'მთაწმინდა',
        lede: 'მთაწმინდა ცენტრის ზემოთ მდებარე მაღლობია ფუნიკულიორითა და ფართო ხედით; ფუნიკულიორი რუსთაველის გამზირთან იწყება.',
        sections: [
          {
            h: 'სად არის',
            p: [
              'მთაწმინდა ქალაქის ცენტრის ზემოთ მდებარე მაღლობია.',
            ],
          },
          {
            h: 'როგორ ავიდეთ',
            p: [
              'მთაწმინდაზე ასვლა ფუნიკულიორით შეიძლება; ფუნიკულიორი რუსთაველის გამზირთან იწყება, მოედნიდან ფეხით ხანმოკლე მანძილზე.',
            ],
          },
          {
            h: 'რა გაითვალისწინოთ',
            p: [
              'მაღლობიდან ქალაქის ფართო ხედი იშლება.',
              'ასვლა ფუნიკულიორით უფრო იოლია, ვიდრე ფეხით.',
            ],
          },
        ],
        faq: [
          { q: 'როგორ ავიდე მთაწმინდაზე?', a: 'ფუნიკულიორით, რომელიც რუსთაველის გამზირთან იწყება.' },
          { q: 'შორს არის მოედნიდან?', a: 'არა — ფუნიკულიორის საწყისი გამზირთან, ფეხით ხანმოკლე მანძილზეა.' },
          { q: 'რას ვნახავ ზემოდან?', a: 'ფართო ხედს ქალაქზე.' },
          { q: 'რა არის ფუნიკულიორი?', a: 'მთაწმინდაზე ასასვლელი რკინიგზა, რომელიც გამზირთან იწყება.' },
        ],
      },
      en: {
        title: 'How to Reach Mtatsminda Hill & Funicular',
        description:
          'Mtatsminda is the hill above the city centre with a funicular railway and a wide city view; the funicular starts near Rustaveli Avenue.',
        h1: 'How do I reach Mtatsminda hill?',
        kicker: 'Mtatsminda',
        lede: 'Mtatsminda is the hill above the city centre with a funicular railway and a wide city view; the funicular starts near Rustaveli Avenue.',
        sections: [
          {
            h: 'Where it is',
            p: [
              'Mtatsminda is the hill rising above the city centre.',
            ],
          },
          {
            h: 'How to get up',
            p: [
              'You reach Mtatsminda by funicular; it starts near Rustaveli Avenue, a short walk from the square.',
            ],
          },
          {
            h: 'What to keep in mind',
            p: [
              'From the top a broad view opens over the city.',
              'Going up by funicular is easier than walking.',
            ],
          },
        ],
        faq: [
          { q: 'How do I get up Mtatsminda?', a: 'By funicular, which starts near Rustaveli Avenue.' },
          { q: 'Is it far from the square?', a: 'No — the funicular starts near the avenue, a short walk away.' },
          { q: 'What will I see from the top?', a: 'A wide view over the city.' },
          { q: 'What is the funicular?', a: 'The railway that climbs Mtatsminda, starting near Rustaveli Avenue.' },
        ],
      },
      ru: {
        title: 'Как подняться на Мтацминду и фуникулёр',
        description:
          'Мтацминда — холм над центром города с фуникулёром и широким видом на город; фуникулёр начинается рядом с проспектом Руставели.',
        h1: 'Как подняться на гору Мтацминда?',
        kicker: 'Мтацминда',
        lede: 'Мтацминда — холм над центром города с фуникулёром и широким видом на город; фуникулёр начинается рядом с проспектом Руставели.',
        sections: [
          {
            h: 'Где она находится',
            p: [
              'Мтацминда — холм, возвышающийся над центром города.',
            ],
          },
          {
            h: 'Как подняться',
            p: [
              'На Мтацминду поднимаются на фуникулёре; он начинается рядом с проспектом Руставели, в короткой пешей прогулке от площади.',
            ],
          },
          {
            h: 'Что учесть',
            p: [
              'Сверху открывается широкий вид на город.',
              'Подниматься на фуникулёре легче, чем пешком.',
            ],
          },
        ],
        faq: [
          { q: 'Как подняться на Мтацминду?', a: 'На фуникулёре, который начинается рядом с проспектом Руставели.' },
          { q: 'Далеко ли от площади?', a: 'Нет — фуникулёр начинается у проспекта, в короткой пешей прогулке.' },
          { q: 'Что видно сверху?', a: 'Широкий вид на город.' },
          { q: 'Что такое фуникулёр?', a: 'Дорога, поднимающаяся на Мтацминду, начинается у проспекта Руставели.' },
        ],
      },
    },
  },
];

export default nearby;
