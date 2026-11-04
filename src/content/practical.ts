/**
 * კლასტერი „პრაქტიკული დაგეგმვა“ (practical) — 8 გვერდი.
 *
 * თითოეული გვერდი შეიცავს სამივე ენის ტექსტს (ka / en / ru) და
 * ეყრდნობა მხოლოდ გადამოწმებულ ფაქტებს: მოედანი ღიაა 24/7 და უფასოა,
 * სეზონები, მარშრუტები, ვალუტა (ლარი) და ტრანსპორტის ბარათი.
 * ფასები/განრიგი ცვალებადია — ტექსტში მითითებულია ადგილზე გადამოწმება.
 */
import type { PageDef } from './types';

const practical: PageDef[] = [
  {
    slug: 'best-time-to-visit',
    cluster: 'practical',
    related: ['at-night', 'photography', 'things-to-do-nearby', 'is-it-worth-visiting'],
    copy: {
      ka: {
        title: 'როდის არის საუკეთესო დრო თავისუფლების მოედნის მოსანახულებლად',
        description:
          'საუკეთესო სეზონი და საათები თავისუფლების მოედნისთვის: გაზაფხული (მაისი–ივნისი) და შემოდგომა (სექტემბერი–ოქტომბერი), დილის საათები და საღამოს განათება.',
        h1: 'როდის არის საუკეთესო დრო მოედნის მოსანახულებლად?',
        kicker: 'სეზონი და საათები',
        lede: 'თავისუფლების მოედანი ღიაა 24 საათი და უფასოა. ყველაზე სასიამოვნო დროა გაზაფხული (მაისი–ივნისი) და შემოდგომა (სექტემბერი–ოქტომბერი).',
        sections: [
          {
            h: 'საუკეთესო სეზონები',
            p: [
              'მოედანი ღია სივრცეა და ყველა სეზონზე მისაწვდომია, თუმცა ამინდი განსაზღვრავს, რამდენად კომფორტული იქნება სეირნობა.',
              'ყველაზე ხელსაყრელი პერიოდია <strong>მაისი–ივნისი</strong> და <strong>სექტემბერი–ოქტომბერი</strong> — ზომიერი ტემპერატურა და ნაკლები ხალხი.',
            ],
            ul: [
              'მაისი–ივნისი: ზომიერი სითბო, ხანგრძლივი დღე',
              'სექტემბერი–ოქტომბერი: სუფთა ცა და კომფორტული ტემპერატურა',
              'ივლისი–აგვისტო: ცხელია, უმჯობესია დილა ან საღამო',
              'დეკემბერი–თებერვალი: გრილია, ზოგჯერ თოვლი',
            ],
          },
          {
            h: 'დღის საუკეთესო საათები',
            p: [
              'დილის ადრეული საათები ყველაზე მშვიდია — ნაკლები ხალხი და უკეთესი შუქი ფოტოსთვის.',
              'საღამოს მონუმენტი განათებულია, რაც განსაკუთრებულ ატმოსფეროს ქმნის; ამ დროს მოედანი უფრო ცოცხალია.',
            ],
          },
          {
            h: 'რა გაითვალისწინოთ',
            p: [
              'მოედანი მთავარი სატრანსპორტო კვანძია, ამიტომ დღის განმავლობაში მოძრაობა ინტენსიურია. გზის გადაკვეთა მიწისქვეშა გადასასვლელებით ხდება.',
              'დიდი საჯარო ღონისძიებების დროს (აღლუმები, აქციები) ტერიტორია შეიძლება დროებით დაიკეტოს.',
            ],
          },
        ],
        faq: [
          { q: 'რომელი თვეა საუკეთესო თავისუფლების მოედნისთვის?', a: 'მაისი–ივნისი და სექტემბერი–ოქტომბერი — ზომიერი ამინდი და ნაკლები ხალხი.' },
          { q: 'სჭირდება თუ არა ბილეთი მოედანზე?', a: 'არა, მოედანი საჯარო და უფასოა, ღიაა 24 საათი.' },
          { q: 'როდის არის ყველაზე ცოტა ხალხი?', a: 'დილის ადრეულ საათებში, განსაკუთრებით სამუშაო დღეებში.' },
        ],
      },
      en: {
        title: 'Best Time to Visit Freedom Square in Tbilisi',
        description:
          'The best seasons and hours for Freedom Square in Tbilisi: spring (May–June) and autumn (September–October), early mornings and the illuminated evening monument.',
        h1: 'When is the best time to visit Freedom Square?',
        kicker: 'Season & hours',
        lede: 'Freedom Square is open 24 hours a day and free to visit. The most comfortable months are spring (May–June) and autumn (September–October).',
        sections: [
          {
            h: 'Best seasons',
            p: [
              'The square is an open public space and is accessible all year, but the weather decides how pleasant a walk there will be.',
              'The most favourable windows are <strong>May–June</strong> and <strong>September–October</strong>, with moderate temperatures and fewer crowds.',
            ],
            ul: [
              'May–June: mild warmth and long days',
              'September–October: clear skies and comfortable temperatures',
              'July–August: hot; go early morning or after sunset',
              'December–February: cool, with occasional snow',
            ],
          },
          {
            h: 'Best hours of the day',
            p: [
              'Early morning is the quietest time — fewer people and softer light for photos.',
              'In the evening the monument is floodlit, which gives the square a different character and a livelier atmosphere.',
            ],
          },
          {
            h: 'What to keep in mind',
            p: [
              'The square is a major traffic hub, so daytime movement around it is heavy. Crossings are made through underground passages rather than at street level.',
              'During large public events such as parades or rallies, parts of the area may be temporarily closed.',
            ],
          },
        ],
        faq: [
          { q: 'What is the best month to visit Freedom Square?', a: 'May–June and September–October offer moderate weather and fewer crowds.' },
          { q: 'Do I need a ticket for the square?', a: 'No. The square is a free public space open 24 hours a day.' },
          { q: 'When is it least crowded?', a: 'Early morning, especially on weekdays.' },
        ],
      },
      ru: {
        title: 'Когда лучше всего посетить Площадь Свободы в Тбилиси',
        description:
          'Лучшие сезоны и часы для Площади Свободы в Тбилиси: весна (май–июнь) и осень (сентябрь–октябрь), раннее утро и подсвеченный вечерний монумент.',
        h1: 'Когда лучше всего посетить Площадь Свободы?',
        kicker: 'Сезон и часы',
        lede: 'Площадь Свободы открыта круглосуточно и бесплатна для посещения. Самые комфортные месяцы — весна (май–июнь) и осень (сентябрь–октябрь).',
        sections: [
          {
            h: 'Лучшие сезоны',
            p: [
              'Площадь — открытое общественное пространство, доступное круглый год, но погода определяет, насколько приятной будет прогулка.',
              'Наиболее благоприятные периоды — <strong>май–июнь</strong> и <strong>сентябрь–октябрь</strong>: умеренная температура и меньше людей.',
            ],
            ul: [
              'Май–июнь: мягкое тепло и длинные дни',
              'Сентябрь–октябрь: ясное небо и комфортная температура',
              'Июль–август: жарко; лучше утром или после заката',
              'Декабрь–февраль: прохладно, иногда снег',
            ],
          },
          {
            h: 'Лучшие часы дня',
            p: [
              'Раннее утро — самое тихое время: меньше людей и мягкий свет для фотографий.',
              'Вечером монумент подсвечивается, что придаёт площади особую атмосферу и оживление.',
            ],
          },
          {
            h: 'Что стоит учесть',
            p: [
              'Площадь — крупный транспортный узел, поэтому днём движение вокруг неё интенсивное. Переходы сделаны через подземные переходы, а не на уровне улицы.',
              'Во время крупных публичных мероприятий — парадов или митингов — часть территории может временно закрываться.',
            ],
          },
        ],
        faq: [
          { q: 'В каком месяце лучше посещать Площадь Свободы?', a: 'Май–июнь и сентябрь–октябрь — умеренная погода и меньше людей.' },
          { q: 'Нужен ли билет на площадь?', a: 'Нет. Площадь — бесплатное общественное пространство, открытое круглосуточно.' },
          { q: 'Когда меньше всего людей?', a: 'Ранним утром, особенно в будние дни.' },
        ],
      },
    },
  },
  {
    slug: 'tbilisi-1-day-itinerary',
    cluster: 'practical',
    related: ['to-old-tbilisi', 'things-to-do-nearby', 'tbilisi-2-day-itinerary', 'how-to-get-there'],
    copy: {
      ka: {
        title: 'თბილისი ერთ დღეში: მარშრუტი თავისუფლების მოედნიდან',
        description:
          'ერთდღიანი მარშრუტი თავისუფლების მოედნიდან: რუსთაველის გამზირი, ძველი თბილისი, მშვიდობის ხიდი და ნარიყალა — ფეხით გასავლელი მანძილები.',
        h1: 'თბილისი ერთ დღეში — სად დავიწყოთ?',
        kicker: 'ერთდღიანი მარშრუტი',
        lede: 'თავისუფლების მოედანი იდეალური საწყისი წერტილია: აქედან ერთ დღეში ფეხით შეიძლება რუსთაველის გამზირის, ძველი თბილისისა და მშვიდობის ხიდის მონახულება.',
        sections: [
          {
            h: 'დილა: რუსთაველის გამზირი',
            p: [
              'დაიწყეთ მოედანზე — დაათვალიერეთ თავისუფლების მონუმენტი, შემდეგ ჩრდილოეთით აიღეთ რუსთაველის გამზირი.',
              'გამზირზე გზად შეხვდებით საქართველოს პარლამენტს, ოპერის თეატრსა და საქართველოს ეროვნულ მუზეუმს.',
            ],
          },
          {
            h: 'შუადღე: ძველი თბილისი',
            p: [
              'დაბრუნდით მოედანზე და სამხრეთით ჩადით ძველი თბილისის ქუჩებში — კოტე აბხაზის ქუჩა მიგიყვანთ სიონის ტაძრამდე.',
              'შემდეგ გადადით მშვიდობის ხიდზე და რიყის პარკში, საიდანაც ბაგირის გზა ნარიყალის ციხესთან ადის.',
            ],
            ul: [
              'კოტე აბხაზის ქუჩა — ძველი თბილისის მთავარი ტურისტული ქუჩა',
              'სიონის ტაძარი — ისტორიული ტაძარი მდინარის პირას',
              'მშვიდობის ხიდი — თანამედროვე ფეხით ხიდი',
              'რიყის პარკი და საბაგირო ნარიყალისკენ',
            ],
          },
          {
            h: 'საღამო: ნარიყალა და აბანოთუბანი',
            p: [
              'ნარიყალის ციხიდან იშლება ქალაქის ერთ-ერთი საუკეთესო ხედი — განსაკუთრებით მზის ჩასვლისას.',
              'ჩამოსვლის შემდეგ ეწვიეთ აბანოთუბნის გოგირდის აბანოებს, შემდეგ კი მოედანზე დაბრუნდით ვახშმისთვის.',
            ],
          },
        ],
        faq: [
          { q: 'რამდენი ხანი სჭირდება მოედნის დათვალიერებას?', a: 'თავად მოედანი 15–20 წუთს იკავებს; მთლიანი ცენტრის მარშრუტი — ნახევარ-მთელ დღეს.' },
          { q: 'შეიძლება თუ არა ყველაფრის ფეხით მონახულება?', a: 'დიახ, რუსთაველის გამზირი, ძველი თბილისი და მშვიდობის ხიდი ფეხით ახლოსაა.' },
          { q: 'რომელი სატრანსპორტო საშუალება დამჭირდება?', a: 'მხოლოდ საბაგირო ნარიყალისკენ; დანარჩენი ფეხითაა.' },
        ],
      },
      en: {
        title: 'Tbilisi in One Day: Itinerary from Freedom Square',
        description:
          'A one-day walking itinerary starting at Freedom Square: Rustaveli Avenue, Old Tbilisi, the Bridge of Peace and Narikala, with walkable distances between stops.',
        h1: 'Tbilisi in one day — where should you start?',
        kicker: 'One-day itinerary',
        lede: 'Freedom Square is an ideal starting point: from here you can cover Rustaveli Avenue, Old Tbilisi and the Bridge of Peace on foot in a single day.',
        sections: [
          {
            h: 'Morning: Rustaveli Avenue',
            p: [
              'Start at the square — look at the Freedom Monument, then head north up Rustaveli Avenue.',
              'Along the avenue you pass the Parliament of Georgia, the Opera House and the Georgian National Museum.',
            ],
          },
          {
            h: 'Afternoon: Old Tbilisi',
            p: [
              'Return to the square and walk south into the streets of Old Tbilisi — Kote Abkhazi Street leads down towards Sioni Cathedral.',
              'Then continue to the Bridge of Peace and Rike Park, from where a cable car climbs to Narikala Fortress.',
            ],
            ul: [
              'Kote Abkhazi Street — the main tourist street of Old Tbilisi',
              'Sioni Cathedral — historic cathedral near the river',
              'Bridge of Peace — the modern pedestrian bridge',
              'Rike Park and the cable car up to Narikala',
            ],
          },
          {
            h: 'Evening: Narikala and Abanotubani',
            p: [
              'From Narikala Fortress you get one of the best views over the city — especially at sunset.',
              'On the way down, visit the sulphur baths of Abanotubani, then return to the square for dinner.',
            ],
          },
        ],
        faq: [
          { q: 'How long do you need for the square itself?', a: 'The square takes 15–20 minutes; a full central itinerary fills half to a whole day.' },
          { q: 'Can everything be done on foot?', a: 'Yes. Rustaveli Avenue, Old Tbilisi and the Bridge of Peace are all close together and walkable.' },
          { q: 'Do I need any transport?', a: 'Only the cable car up to Narikala; the rest is on foot.' },
        ],
      },
      ru: {
        title: 'Тбилиси за один день: маршрут от Площади Свободы',
        description:
          'Однодневный пеший маршрут от Площади Свободы: проспект Руставели, Старый Тбилиси, Мост Мира и Нарикала — переходы между точками пешком.',
        h1: 'Тбилиси за один день — с чего начать?',
        kicker: 'Маршрут на один день',
        lede: 'Площадь Свободы — идеальная отправная точка: отсюда за один день пешком можно охватить проспект Руставели, Старый Тбилиси и Мост Мира.',
        sections: [
          {
            h: 'Утро: проспект Руставели',
            p: [
              'Начните на площади — осмотрите монумент Свободы, затем поднимитесь на север по проспекту Руставели.',
              'По пути вы увидите Парламент Грузии, Оперный театр и Национальный музей Грузии.',
            ],
          },
          {
            h: 'День: Старый Тбилиси',
            p: [
              'Вернитесь на площадь и спуститесь на юг в улицы Старого Тбилиси — улица Котэ Абхази ведёт к кафедральному собору Сиони.',
              'Затем перейдите к Мосту Мира и парку Рике, откуда канатная дорога поднимается к крепости Нарикала.',
            ],
            ul: [
              'Улица Котэ Абхази — главная туристическая улица Старого Тбилиси',
              'Собор Сиони — исторический собор у реки',
              'Мост Мира — современный пешеходный мост',
              'Парк Рике и канатная дорога к Нарикала',
            ],
          },
          {
            h: 'Вечер: Нарикала и Абанотубани',
            p: [
              'С крепости Нарикала открывается один из лучших видов на город — особенно на закате.',
              'Спускаясь, посетите серные бани Абанотубани, а затем вернитесь на площадь к ужину.',
            ],
          },
        ],
        faq: [
          { q: 'Сколько времени нужно на саму площадь?', a: 'Площадь занимает 15–20 минут; полный маршрут по центру — от половины до целого дня.' },
          { q: 'Можно ли всё обойти пешком?', a: 'Да. Проспект Руставели, Старый Тбилиси и Мост Мира находятся рядом.' },
          { q: 'Нужен ли транспорт?', a: 'Только канатная дорога к Нарикала; остальное — пешком.' },
        ],
      },
    },
  },
  {
    slug: 'photography',
    cluster: 'practical',
    related: ['freedom-monument', 'at-night', 'best-time-to-visit', 'bridge-of-peace'],
    copy: {
      ka: {
        title: 'ფოტოგრაფია თავისუფლების მოედანზე — რჩევები',
        description:
          'სად და როდის გადავიღოთ საუკეთესო ფოტოები თავისუფლების მოედანზე: ოქროს საათი, მონუმენტის კუთხეები, საღამოს განათება და პრაქტიკული რჩევები.',
        h1: 'როგორ გადავიღოთ თავისუფლების მოედანი?',
        kicker: 'ფოტოგრაფია',
        lede: 'მოედნის მთავარი ობიექტი თავისუფლების მონუმენტია — გრანიტის სვეტი წმინდა გიორგის ქანდაკებით. საუკეთესო შუქი დილით და მზის ჩასვლისასაა.',
        sections: [
          {
            h: 'საუკეთესო დრო და შუქი',
            p: [
              'ოქროს საათი (მზის ამოსვლიდან და ჩასვლამდე ერთი საათი) იძლევა თბილ, რბილ შუქს და გრძელ ჩრდილებს.',
              'საღამოს მონუმენტი განათებულია — შტატივი და ხანგრძლივი ექსპოზიცია დაგეხმარებათ სუფთა ღამის კადრისთვის.',
            ],
          },
          {
            h: 'საიდან გადავიღოთ',
            p: [
              'მონუმენტის სრული სიმაღლის კადრისთვის უკან უნდა გახვიდეთ — მოედნის პერიმეტრიდან ან რუსთაველის გამზირის დასაწყისიდან.',
              'ფართო კუთხით ჩანს მოედნის მთლიანი ანსამბლი, მათ შორის ქალაქის მერიის შენობა.',
            ],
            ul: [
              'მონუმენტი — მოედნის ცენტრალური ობიექტი',
              'რუსთაველის გამზირი — კადრი ქუჩის პერსპექტივით',
              'მერიის შენობა — არქიტექტურული დეტალები',
            ],
          },
          {
            h: 'პრაქტიკული რჩევები',
            p: [
              'მოედანი აქტიური სატრანსპორტო კვანძია — ფრთხილად იყავით და ფოტოები გადაიღეთ ტროტუარიდან, არა გზის სავალ ნაწილიდან.',
              'ადგილის პატივისცემა მნიშვნელოვანია: თუ ხალხს ახლოდან იღებთ, ჰკითხეთ ნებართვა.',
            ],
          },
        ],
        faq: [
          { q: 'როდის არის საუკეთესო შუქი ფოტოსთვის?', a: 'ოქროს საათში — მზის ამოსვლისა და ჩასვლის დროს; საღამოს მონუმენტი განათებულია.' },
          { q: 'სად დავდგე მონუმენტის სრული კადრისთვის?', a: 'მოედნის პერიმეტრზე ან რუსთაველის გამზირის დასაწყისში, საკმარისი მანძილით.' },
          { q: 'შეიძლება თუ არა შტატივის გამოყენება?', a: 'დიახ, თუმცა ხალხმრავალ დროს ტროტუარი არ უნდა დააბრკოლოთ.' },
        ],
      },
      en: {
        title: 'Photography at Freedom Square in Tbilisi: Tips',
        description:
          'Where and when to take the best photos at Freedom Square in Tbilisi: golden hour, angles on the monument, evening lighting and practical shooting tips.',
        h1: 'How do you photograph Freedom Square?',
        kicker: 'Photography',
        lede: 'The focal point of the square is the Freedom Monument — a granite column topped by a statue of St George. The best light is in the morning and around sunset.',
        sections: [
          {
            h: 'Best time and light',
            p: [
              'Golden hour — the hour after sunrise and before sunset — gives warm, soft light and long shadows.',
              'In the evening the monument is floodlit, so a tripod and a longer exposure help you get a clean night shot.',
            ],
          },
          {
            h: 'Where to shoot from',
            p: [
              'For a full-height shot of the monument, step back to the perimeter of the square or to the top of Rustaveli Avenue.',
              'A wide angle captures the whole square, including the City Hall building that faces it.',
            ],
            ul: [
              'The monument — the square\'s central subject',
              'Rustaveli Avenue — a framed street perspective',
              'The City Hall building — architectural details',
            ],
          },
          {
            h: 'Practical tips',
            p: [
              'The square is an active traffic hub — shoot from the pavement, not from the roadway, and stay aware of traffic.',
              'Be respectful of the place: if you photograph people close up, ask permission first.',
            ],
          },
        ],
        faq: [
          { q: 'When is the light best for photos?', a: 'During golden hour — around sunrise and sunset. In the evening the monument is floodlit.' },
          { q: 'Where should I stand for a full shot of the monument?', a: 'On the perimeter of the square or at the head of Rustaveli Avenue, with enough distance.' },
          { q: 'Can I use a tripod?', a: 'Yes, but do not block the pavement when it is busy.' },
        ],
      },
      ru: {
        title: 'Фотография на Площади Свободы в Тбилиси: советы',
        description:
          'Где и когда снимать лучшие кадры на Площади Свободы в Тбилиси: золотой час, ракурсы монумента, вечерняя подсветка и практические советы.',
        h1: 'Как фотографировать Площадь Свободы?',
        kicker: 'Фотография',
        lede: 'Главный объект площади — монумент Свободы: гранитная колонна с позолоченной статуей святого Георгия. Лучший свет — утром и на закате.',
        sections: [
          {
            h: 'Лучшее время и свет',
            p: [
              'Золотой час — час после восхода и час перед закатом — даёт тёплый мягкий свет и длинные тени.',
              'Вечером монумент подсвечивается, поэтому штатив и длинная выдержка помогут получить чистый ночной кадр.',
            ],
          },
          {
            h: 'Откуда снимать',
            p: [
              'Для кадра во весь рост монумента отойдите к периметру площади или к началу проспекта Руставели.',
              'Широкий угол охватывает всю площадь, включая здание мэрии.',
            ],
            ul: [
              'Монумент — центральный объект площади',
              'Проспект Руставели — улица в перспективе',
              'Здание мэрии — архитектурные детали',
            ],
          },
          {
            h: 'Практические советы',
            p: [
              'Площадь — оживлённый транспортный узел: снимайте с тротуара, а не с проезжей части, и следите за движением.',
              'Уважайте место: если снимаете людей крупным планом, спросите разрешение.',
            ],
          },
        ],
        faq: [
          { q: 'Когда лучший свет для фото?', a: 'В золотой час — на рассвете и на закате. Вечером монумент подсвечен.' },
          { q: 'Где встать для кадра монумента целиком?', a: 'На периметре площади или в начале проспекта Руставели, на достаточном расстоянии.' },
          { q: 'Можно ли использовать штатив?', a: 'Да, но не перекрывайте тротуар, когда на площади много людей.' },
        ],
      },
    },
  },
  {
    slug: 'tbilisi-2-day-itinerary',
    cluster: 'practical',
    related: ['tbilisi-1-day-itinerary', 'to-narikala', 'to-mtatsminda', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'თბილისი ორ დღეში: მარშრუტი თავისუფლების მოედნიდან',
        description:
          'ორდღიანი გეგმა თავისუფლების მოედნიდან: პირველი დღე — ისტორიული ცენტრი, მეორე დღე — მთაწმინდა, ფუნიკულიორი და ქალაქის ხედები.',
        h1: 'თბილისი ორ დღეში — როგორ დავგეგმოთ?',
        kicker: 'ორდღიანი მარშრუტი',
        lede: 'ორი დღე საშუალებას გაძლევთ, პირველ დღეს ცენტრი მშვიდად დაათვალიეროთ, მეორე დღეს კი ხედებისა და უბნებისკენ გაემართოთ.',
        sections: [
          {
            h: 'პირველი დღე: ისტორიული ცენტრი',
            p: [
              'დაიწყეთ თავისუფლების მოედნიდან, აიღეთ რუსთაველის გამზირი და ეწვიეთ ეროვნულ მუზეუმს.',
              'შუადღის შემდეგ ჩადით ძველ თბილისში, გაიარეთ მშვიდობის ხიდი და ნარიყალა, საღამო კი აბანოთუბანში გაატარეთ.',
            ],
          },
          {
            h: 'მეორე დღე: ხედები და უბნები',
            p: [
              'დილით აიარეთ ფუნიკულიორით მთაწმინდაზე — იქიდან ქალაქის პანორამა იშლება.',
              'დღის მეორე ნახევარში დაათვალიერეთ სოლოლაკის უბანი, შემდეგ კი დაბრუნდით ცენტრში ვახშმისთვის.',
            ],
            ul: [
              'ფუნიკულიორი — მთაწმინდის პარკი და ხედები',
              'სოლოლაკი — არქიტექტურა და კაფეები',
              'ნარიყალა — ციხე და პანორამა',
              'აბანოთუბანი — გოგირდის აბანოები',
            ],
          },
          {
            h: 'რჩევები დაგეგმვისთვის',
            p: [
              'მოედანი ორივე დღის საწყის წერტილად გამოდგება — მეტროც და სატრანსპორტო ბარათიც აქედან ხელმისაწვდომია.',
              'თუ დრო რჩება, განიხილეთ ერთდღიანი ექსკურსია მცხეთაში, თბილისიდან ახლოს.',
            ],
          },
        ],
        faq: [
          { q: 'საკმარისია თუ არა ორი დღე თბილისისთვის?', a: 'დიახ — ორ დღეში ცენტრი, ძველი თბილისი და მთაწმინდის ხედები მშვიდად იფარება.' },
          { q: 'რა ვნახო მეორე დღეს?', a: 'მთაწმინდა და ფუნიკულიორი, სოლოლაკის უბანი და ქალაქის პანორამები.' },
          { q: 'სად ვივახშმო?', a: 'ცენტრში, რუსთაველის გამზირისა და ძველი თბილისის უბნებში, სადაც ბევრი რესტორანია.' },
        ],
      },
      en: {
        title: 'Tbilisi in Two Days: Itinerary from Freedom Square',
        description:
          'A two-day plan starting at Freedom Square: day one for the historic centre, day two for Mtatsminda, the funicular and the best city views.',
        h1: 'Tbilisi in two days — how should you plan?',
        kicker: 'Two-day itinerary',
        lede: 'Two days let you take in the centre calmly on day one, then head for viewpoints and neighbourhoods on day two.',
        sections: [
          {
            h: 'Day one: the historic centre',
            p: [
              'Start at Freedom Square, walk up Rustaveli Avenue and visit the National Museum.',
              'In the afternoon head into Old Tbilisi, cross the Bridge of Peace and go up to Narikala, then spend the evening in Abanotubani.',
            ],
          },
          {
            h: 'Day two: views and neighbourhoods',
            p: [
              'In the morning take the funicular up to Mtatsminda, where the city panorama opens up.',
              'In the second half of the day explore the Sololaki district, then return to the centre for dinner.',
            ],
            ul: [
              'Funicular — Mtatsminda Park and its views',
              'Sololaki — architecture and cafés',
              'Narikala — the fortress and the panorama',
              'Abanotubani — the sulphur baths',
            ],
          },
          {
            h: 'Planning tips',
            p: [
              'The square works as the starting point on both days — the metro and the transport card are both available right there.',
              'If you have time left, consider a day trip to Mtskheta, which is close to Tbilisi.',
            ],
          },
        ],
        faq: [
          { q: 'Are two days enough for Tbilisi?', a: 'Yes — two days comfortably cover the centre, Old Tbilisi and the Mtatsminda views.' },
          { q: 'What should I see on day two?', a: 'Mtatsminda and the funicular, the Sololaki district and the city panoramas.' },
          { q: 'Where should I have dinner?', a: 'In the centre, around Rustaveli Avenue and the Old Tbilisi streets, where the choice of restaurants is greatest.' },
        ],
      },
      ru: {
        title: 'Тбилиси за два дня: маршрут от Площади Свободы',
        description:
          'План на два дня от Площади Свободы: первый день — исторический центр, второй — Мтацминда, фуникулёр и лучшие виды города.',
        h1: 'Тбилиси за два дня — как спланировать?',
        kicker: 'Маршрут на два дня',
        lede: 'Два дня позволяют спокойно осмотреть центр в первый день, а во второй отправиться к смотровым площадкам и в районы города.',
        sections: [
          {
            h: 'Первый день: исторический центр',
            p: [
              'Начните на Площади Свободы, поднимитесь по проспекту Руставели и посетите Национальный музей.',
              'После обеда спуститесь в Старый Тбилиси, перейдите Мост Мира и поднимитесь к Нарикала, а вечер проведите в Абанотубани.',
            ],
          },
          {
            h: 'Второй день: виды и районы',
            p: [
              'Утром поднимитесь на фуникулёре к Мтацминда — оттуда открывается панорама города.',
              'Во второй половине дня исследуйте район Сололаки, а затем вернитесь в центр к ужину.',
            ],
            ul: [
              'Фуникулёр — парк Мтацминда и виды',
              'Сололаки — архитектура и кафе',
              'Нарикала — крепость и панорама',
              'Абанотубани — серные бани',
            ],
          },
          {
            h: 'Советы по планированию',
            p: [
              'Площадь удобна как точка старта в оба дня — метро и транспортная карта доступны прямо здесь.',
              'Если останется время, рассмотрите однодневную поездку в Мцхету — она недалеко от Тбилиси.',
            ],
          },
        ],
        faq: [
          { q: 'Достаточно ли двух дней для Тбилиси?', a: 'Да — за два дня спокойно охватываются центр, Старый Тбилиси и виды Мтацминда.' },
          { q: 'Что посмотреть во второй день?', a: 'Мтацминда и фуникулёр, район Сололаки и панорамы города.' },
          { q: 'Где поужинать?', a: 'В центре, у проспекта Руставели и в улицах Старого Тбилиси, где больше всего ресторанов.' },
        ],
      },
    },
  },
  {
    slug: 'is-it-worth-visiting',
    cluster: 'practical',
    related: ['things-to-do-nearby', 'history', 'freedom-monument', 'how-to-get-there'],
    copy: {
      ka: {
        title: 'ღირს თუ არა თავისუფლების მოედნის მონახულება',
        description:
          'ღირს თუ არა თავისუფლების მოედნის ნახვა: უფასო საჯარო სივრცე, ქალაქის მთავარი სატრანსპორტო კვანძი და ძველი თბილისის კარიბჭე — ვისთვის და რატომ.',
        h1: 'ღირს თუ არა თავისუფლების მოედანზე მისვლა?',
        kicker: 'ღირს თუ არა',
        lede: 'დიახ — თუ ცენტრში ხართ, მოედანი ბუნებრივად შეხვდებათ გზაზე: ის უფასოა, ღიაა 24 საათი და ქალაქის მთავარი სატრანსპორტო კვანძია.',
        sections: [
          {
            h: 'რატომ ღირს ნახვა',
            p: [
              'მოედანი თბილისის ცენტრალური კვანძია: აქ იკვეთება მეტრო, რუსთაველის გამზირი და ძველი თბილისის ქუჩები.',
              'თავისუფლების მონუმენტი — მაღალი გრანიტის სვეტი წმინდა გიორგის ქანდაკებით — ქალაქის ერთ-ერთი ყველაზე ცნობადი ღირსშესანიშნაობაა.',
            ],
          },
          {
            h: 'რას ნახავთ და რამდენ ხანს',
            p: [
              'თავად მოედნის დათვალიერებას 15–20 წუთი სჭირდება; მთავარი ღირებულება ისაა, რომ აქედან იწყება მთელი ცენტრის მარშრუტი.',
              'მოედანზე გამოდის მეტროს სადგური, ასევე ავტობუსისა და ტაქსის მარშრუტები.',
            ],
          },
          {
            h: 'ვისთვის არ არის იდეალური',
            p: [
              'თუ ეძებთ მშვიდ, ბუნებრივ ადგილს, მოედანი ხმაურიანი და სატრანსპორტოა — ამისთვის უკეთესია რიყის პარკი ან მთაწმინდა.',
              'მოედანი თავისთავად ღირსშესანიშნაობა კი არა, საწყისი წერტილია — ღირებულება უფრო გარემოში და კავშირებშია.',
            ],
          },
        ],
        faq: [
          { q: 'ღირს თუ არა თავისუფლების მოედნის ნახვა?', a: 'დიახ, თუ ცენტრში ხართ — ის უფასო სატრანსპორტო კვანძია და ძველი თბილისის კარიბჭე.' },
          { q: 'სჭირდება თუ არა ფული?', a: 'არა, მოედნის მონახულება უფასოა.' },
          { q: 'რამდენი დრო დავხარჯო?', a: '15–20 წუთი მოედნისთვის; მეტი, თუ ცენტრის მარშრუტს გააგრძელებთ.' },
        ],
      },
      en: {
        title: 'Is Freedom Square Worth Visiting? An Honest Take',
        description:
          'Is Freedom Square worth visiting? It is a free public space, the city\'s main transport hub and the gateway to Old Tbilisi — who it suits and why.',
        h1: 'Is Freedom Square worth visiting?',
        kicker: 'Worth it?',
        lede: 'Yes — if you are in the centre you will pass through it anyway: it is free, open 24 hours and serves as the city\'s main transport hub.',
        sections: [
          {
            h: 'Why it is worth seeing',
            p: [
              'The square is Tbilisi\'s central node: the metro, Rustaveli Avenue and the streets of Old Tbilisi all meet here.',
              'The Freedom Monument — a tall granite column topped by a statue of St George — is one of the city\'s most recognisable landmarks.',
            ],
          },
          {
            h: 'What you see and how long it takes',
            p: [
              'The square itself takes 15–20 minutes to look around; its real value is that it is the starting point for the whole centre.',
              'The metro station opens directly onto the square, along with bus and taxi routes.',
            ],
          },
          {
            h: 'Who might skip it',
            p: [
              'If you are after somewhere quiet and green, the square is busy and traffic-heavy — Rike Park or Mtatsminda suit that better.',
              'The square is not a landmark in itself so much as a starting point; its value lies in its surroundings and connections.',
            ],
          },
        ],
        faq: [
          { q: 'Is Freedom Square worth visiting?', a: 'Yes, if you are in the centre — it is a free transport hub and the gateway to Old Tbilisi.' },
          { q: 'Does it cost anything?', a: 'No, visiting the square is free.' },
          { q: 'How much time should I allow?', a: '15–20 minutes for the square; more if you continue into the centre.' },
        ],
      },
      ru: {
        title: 'Стоит ли посещать Площадь Свободы в Тбилиси',
        description:
          'Стоит ли посещать Площадь Свободы: бесплатное общественное пространство, главный транспортный узел города и ворота Старого Тбилиси — кому подходит.',
        h1: 'Стоит ли посещать Площадь Свободы?',
        kicker: 'Стоит ли',
        lede: 'Да — если вы в центре, вы всё равно через неё пройдёте: она бесплатна, открыта круглосуточно и служит главным транспортным узлом города.',
        sections: [
          {
            h: 'Почему стоит увидеть',
            p: [
              'Площадь — центральный узел Тбилиси: здесь сходятся метро, проспект Руставели и улицы Старого Тбилиси.',
              'Монумент Свободы — высокая гранитная колонна со статуей святого Георгия — одна из самых узнаваемых достопримечательностей города.',
            ],
          },
          {
            h: 'Что вы увидите и сколько нужно времени',
            p: [
              'На саму площадь достаточно 15–20 минут; её главная ценность в том, что отсюда начинается маршрут по всему центру.',
              'Станция метро выходит прямо на площадь, сюда же идут автобусные и таксомоторные маршруты.',
            ],
          },
          {
            h: 'Кому может не подойти',
            p: [
              'Если вы ищете тихое зелёное место, площадь шумная и транспортная — для этого лучше парк Рике или Мтацминда.',
              'Площадь — не столько достопримечательность сама по себе, сколько отправная точка; её ценность в окружении и связях.',
            ],
          },
        ],
        faq: [
          { q: 'Стоит ли посещать Площадь Свободы?', a: 'Да, если вы в центре — это бесплатный транспортный узел и ворота Старого Тбилиси.' },
          { q: 'Нужно ли платить?', a: 'Нет, посещение площади бесплатно.' },
          { q: 'Сколько времени заложить?', a: '15–20 минут на площадь; больше, если продолжите маршрут по центру.' },
        ],
      },
    },
  },
  {
    slug: 'cafes-nearby',
    cluster: 'practical',
    related: ['rustaveli-avenue', 'sololaki', 'to-old-tbilisi', 'things-to-do-nearby'],
    copy: {
      ka: {
        title: 'კაფეები და რესტორნები თავისუფლების მოედანთან',
        description:
          'სად ვჭამოთ და ყავა დავლიოთ თავისუფლების მოედანთან: რუსთაველის გამზირი, სოლოლაკი და ძველი თბილისი — რომელი უბანი აირჩიოთ.',
        h1: 'სად ვჭამოთ თავისუფლების მოედანთან?',
        kicker: 'კაფეები და რესტორნები',
        lede: 'მოედნის გარშემო კვების ობიექტები კონცენტრირებულია რუსთაველის გამზირზე, სოლოლაკსა და ძველ თბილისში — ყველა ფეხით მისაღწევია.',
        sections: [
          {
            h: 'რომელი უბანი აირჩიოთ',
            p: [
              'რუსთაველის გამზირზე ბევრი კაფე და რესტორანია — კარგი არჩევანია სწრაფი ლანჩისთვის.',
              'სოლოლაკი და ძველი თბილისი უფრო ატმოსფერულია: ვიწრო ქუჩები, ტერასები და ადგილობრივი სამზარეულო.',
            ],
            ul: [
              'რუსთაველის გამზირი — კაფეები და რესტორნები ცენტრში',
              'სოლოლაკი — ატმოსფერული ტერასები',
              'ძველი თბილისი — ადგილობრივი სამზარეულო',
              'აბანოთუბანი — ახლოს, მდინარის მეორე მხარეს',
            ],
          },
          {
            h: 'რა გასინჯოთ',
            p: [
              'ქართული სამზარეულოს კლასიკა: ხინკალი, ხაჭაპური, მწვადი და ლობიო ქოთანში.',
              'ყავის კულტურა განვითარებულია — ცენტრში ბევრი სპეციალიზებული ყავის მაღაზიაა.',
            ],
          },
          {
            h: 'პრაქტიკული',
            p: [
              'სამუშაო საათები და ფასები იცვლება — სანამ წახვალთ, სჯობს ადგილზე ან ონლაინ დააზუსტოთ.',
              'ხალხმრავალ საათებში (საღამოს) პოპულარულ ადგილებში მაგიდის დაჯავშნა სასარგებლოა.',
            ],
          },
        ],
        faq: [
          { q: 'სად ვჭამო მოედანთან ახლოს?', a: 'რუსთაველის გამზირზე, სოლოლაკსა და ძველ თბილისში — ყველა ფეხით მისაღწევია.' },
          { q: 'რა ღირს სადილი?', a: 'ფასები იცვლება; ზუსტი ღირებულება ადგილზე უნდა გადაამოწმოთ.' },
          { q: 'სჭირდება თუ არა დაჯავშნა?', a: 'საღამოს პოპულარულ ადგილებში დაჯავშნა რეკომენდებულია.' },
        ],
      },
      en: {
        title: 'Cafés and Restaurants Near Freedom Square',
        description:
          'Where to eat and drink near Freedom Square in Tbilisi: Rustaveli Avenue, Sololaki and Old Tbilisi — which area to choose and what to order.',
        h1: 'Where should you eat near Freedom Square?',
        kicker: 'Cafés & restaurants',
        lede: 'Food and drink around the square cluster on Rustaveli Avenue, in Sololaki and in Old Tbilisi — all within walking distance.',
        sections: [
          {
            h: 'Which area to choose',
            p: [
              'Rustaveli Avenue has a dense run of cafés and restaurants — a good choice for a quick lunch.',
              'Sololaki and Old Tbilisi are more atmospheric: narrow streets, terraces and local cooking.',
            ],
            ul: [
              'Rustaveli Avenue — cafés and restaurants in the centre',
              'Sololaki — atmospheric terraces',
              'Old Tbilisi — local cuisine',
              'Abanotubani — close by, across the river',
            ],
          },
          {
            h: 'What to try',
            p: [
              'Georgian classics: khinkali dumplings, khachapuri, grilled meat (mtsvadi) and beans in a clay pot.',
              'Coffee culture is strong — the centre has plenty of specialty coffee shops.',
            ],
          },
          {
            h: 'Practical notes',
            p: [
              'Opening hours and prices change, so it is best to check on site or online before you go.',
              'At busy times, especially in the evening, booking a table at popular places helps.',
            ],
          },
        ],
        faq: [
          { q: 'Where can I eat near the square?', a: 'Rustaveli Avenue, Sololaki and Old Tbilisi — all walkable from the square.' },
          { q: 'How much does a meal cost?', a: 'Prices vary; check the current cost on site before ordering.' },
          { q: 'Do I need a reservation?', a: 'In the evening at popular places, booking ahead is recommended.' },
        ],
      },
      ru: {
        title: 'Кафе и рестораны рядом с Площадью Свободы',
        description:
          'Где поесть и выпить кофе рядом с Площадью Свободы в Тбилиси: проспект Руставели, Сололаки и Старый Тбилиси — какой район выбрать и что заказать.',
        h1: 'Где поесть рядом с Площадью Свободы?',
        kicker: 'Кафе и рестораны',
        lede: 'Заведения вокруг площади сосредоточены на проспекте Руставели, в Сололаки и в Старом Тбилиси — всё в пешей доступности.',
        sections: [
          {
            h: 'Какой район выбрать',
            p: [
              'На проспекте Руставели много кафе и ресторанов — хороший вариант для быстрого обеда.',
              'Сололаки и Старый Тбилиси более атмосферны: узкие улицы, террасы и местная кухня.',
            ],
            ul: [
              'Проспект Руставели — кафе и рестораны в центре',
              'Сололаки — атмосферные террасы',
              'Старый Тбилиси — местная кухня',
              'Абанотубани — рядом, на другом берегу реки',
            ],
          },
          {
            h: 'Что попробовать',
            p: [
              'Классика грузинской кухни: хинкали, хачапури, мцвади и лобио в глиняном горшочке.',
              'Кофейная культура развита — в центре много специализированных кофеен.',
            ],
          },
          {
            h: 'Практические замечания',
            p: [
              'Часы работы и цены меняются, поэтому лучше уточнить на месте или онлайн перед визитом.',
              'В часы пик, особенно вечером, в популярных местах стоит забронировать столик.',
            ],
          },
        ],
        faq: [
          { q: 'Где поесть рядом с площадью?', a: 'Проспект Руставели, Сололаки и Старый Тбилиси — всё в пешей доступности.' },
          { q: 'Сколько стоит обед?', a: 'Цены меняются; актуальную стоимость уточняйте на месте.' },
          { q: 'Нужно ли бронирование?', a: 'Вечером в популярных местах лучше бронировать заранее.' },
        ],
      },
    },
  },
  {
    slug: 'money-sim',
    cluster: 'practical',
    related: ['how-to-get-there', 'bus-taxi', 'from-airport-railway', 'accessibility'],
    copy: {
      ka: {
        title: 'ფული, ბარათები და SIM — პრაქტიკული ინფო მოედანთან',
        description:
          'ვალუტა, ბარათები, ბანკომატები და მობილური ინტერნეტი თბილისის ცენტრში: ქართული ლარი, Metromoney ბარათი და ოპერატორები.',
        h1: 'რა უნდა ვიცოდე ფულზე და კავშირზე?',
        kicker: 'ფული და კავშირი',
        lede: 'საქართველოს ვალუტაა ქართული ლარი (GEL, ₾). ცენტრში ბარათით გადახდა ფართოდ მიღებულია, ბანკომატები კი რუსთაველის გამზირსა და მოედანზეა.',
        sections: [
          {
            h: 'ვალუტა და გადახდა',
            p: [
              'ძირითადი ვალუტაა <strong>ქართული ლარი (GEL, ₾)</strong>. ბევრ ადგილას მიიღება ბარათი, მაგრამ მცირე ობიექტებში ნაღდი ფული მაინც სასარგებლოა.',
              'ვალუტის გადაცვლის პუნქტები და ბანკომატები კონცენტრირებულია რუსთაველის გამზირზე.',
            ],
            ul: [
              'ვალუტა: ქართული ლარი (GEL, ₾)',
              'ბარათები: ფართოდ მიღებულია ცენტრში',
              'ბანკომატები: რუსთაველის გამზირზე',
              'ნაღდი ფული: სასარგებლოა ბაზრებსა და პატარა კაფეებში',
            ],
          },
          {
            h: 'ტრანსპორტის ბარათი',
            p: [
              'მეტროსა და ავტობუსში მგზავრობისთვის გამოიყენება <strong>Metromoney</strong> ბარათი, რომელიც მოედნის მეტროს სადგურზე შეიძლება შეიძინოთ და შეავსოთ.',
              'ბარათი ერთნაირად მუშაობს როგორც მეტროში, ისე საქალაქო ავტობუსებში.',
            ],
          },
          {
            h: 'მობილური კავშირი',
            p: [
              'მობილური ინტერნეტისთვის ძირითადი ოპერატორებია Magti, Silknet და Cellfie; SIM ბარათი აიღებთ ოპერატორის ოფისებსა და აეროპორტში.',
              'ფასები და პაკეტები იცვლება — ზუსტი პირობები ადგილზე უნდა დააზუსტოთ ან ოპერატორის საიტზე.',
            ],
          },
        ],
        faq: [
          { q: 'რა ვალუტა გამოიყენება თბილისში?', a: 'ქართული ლარი (GEL, ₾). ბარათით გადახდა ცენტრში ფართოდ მიღებულია.' },
          { q: 'რომელი ბარათი მჭირდება ტრანსპორტისთვის?', a: 'Metromoney ბარათი, რომელსაც მეტროს სადგურებზე ყიდულობთ და ავსებთ.' },
          { q: 'სად ავიღო SIM ბარათი?', a: 'ოპერატორების — Magti, Silknet, Cellfie — ოფისებში ან აეროპორტში.' },
        ],
      },
      en: {
        title: 'Money, Cards and SIM Cards in Central Tbilisi',
        description:
          'Currency, cards, ATMs and mobile internet in central Tbilisi: the Georgian lari (GEL), the Metromoney transport card and the main mobile operators.',
        h1: 'What should you know about money and connectivity?',
        kicker: 'Money & connectivity',
        lede: 'Georgia\'s currency is the Georgian lari (GEL, ₾). Cards are widely accepted in the centre, and ATMs are concentrated on Rustaveli Avenue and around the square.',
        sections: [
          {
            h: 'Currency and payments',
            p: [
              'The local currency is the <strong>Georgian lari (GEL, ₾)</strong>. Cards are accepted in many places, but cash is still useful at small shops and cafés.',
              'Exchange offices and ATMs cluster along Rustaveli Avenue, a short walk from the square.',
            ],
            ul: [
              'Currency: Georgian lari (GEL, ₾)',
              'Cards: widely accepted in the centre',
              'ATMs: along Rustaveli Avenue',
              'Cash: useful at markets and small cafés',
            ],
          },
          {
            h: 'The transport card',
            p: [
              'Metro and city bus rides use the <strong>Metromoney</strong> card, which you can buy and top up at the Liberty Square metro station.',
              'The same card works on both the metro and city buses.',
            ],
          },
          {
            h: 'Mobile connectivity',
            p: [
              'The main mobile operators are Magti, Silknet and Cellfie; SIM cards are available at their offices and at the airport.',
              'Prices and data packages change, so confirm current terms on site or on the operator\'s website.',
            ],
          },
        ],
        faq: [
          { q: 'What currency is used in Tbilisi?', a: 'The Georgian lari (GEL, ₾). Cards are widely accepted in the centre.' },
          { q: 'Which card do I need for transport?', a: 'The Metromoney card, bought and topped up at metro stations.' },
          { q: 'Where can I get a SIM card?', a: 'At operator offices — Magti, Silknet or Cellfie — or at the airport.' },
        ],
      },
      ru: {
        title: 'Деньги, карты и SIM в центре Тбилиси',
        description:
          'Валюта, карты, банкоматы и мобильный интернет в центре Тбилиси: грузинский лари (GEL), транспортная карта Metromoney и основные мобильные операторы.',
        h1: 'Что нужно знать о деньгах и связи?',
        kicker: 'Деньги и связь',
        lede: 'Валюта Грузии — грузинский лари (GEL, ₾). В центре карты принимают широко, а банкоматы сосредоточены на проспекте Руставели и у площади.',
        sections: [
          {
            h: 'Валюта и оплата',
            p: [
              'Местная валюта — <strong>грузинский лари (GEL, ₾)</strong>. Карты принимают во многих местах, но наличные всё ещё полезны в небольших магазинах и кафе.',
              'Пункты обмена и банкоматы сосредоточены вдоль проспекта Руставели, в нескольких минутах от площади.',
            ],
            ul: [
              'Валюта: грузинский лари (GEL, ₾)',
              'Карты: широко принимают в центре',
              'Банкоматы: на проспекте Руставели',
              'Наличные: полезны на рынках и в маленьких кафе',
            ],
          },
          {
            h: 'Транспортная карта',
            p: [
              'Для проезда в метро и городских автобусах используется карта <strong>Metromoney</strong>, которую можно купить и пополнить на станции метро «Площадь Свободы».',
              'Одна и та же карта работает и в метро, и в городских автобусах.',
            ],
          },
          {
            h: 'Мобильная связь',
            p: [
              'Основные операторы — Magti, Silknet и Cellfie; SIM-карты продаются в их офисах и в аэропорту.',
              'Цены и пакеты меняются, поэтому уточняйте актуальные условия на месте или на сайте оператора.',
            ],
          },
        ],
        faq: [
          { q: 'Какая валюта в Тбилиси?', a: 'Грузинский лари (GEL, ₾). В центре карты принимают широко.' },
          { q: 'Какая карта нужна для транспорта?', a: 'Карта Metromoney, её покупают и пополняют на станциях метро.' },
          { q: 'Где купить SIM-карту?', a: 'В офисах операторов — Magti, Silknet, Cellfie — или в аэропорту.' },
        ],
      },
    },
  },
  {
    slug: 'with-kids',
    cluster: 'practical',
    related: ['things-to-do-nearby', 'to-narikala', 'to-mtatsminda', 'accessibility'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედანი ბავშვებთან ერთად',
        description:
          'როგორ დავგეგმოთ თავისუფლების მოედნის ვიზიტი ბავშვებთან: მიწისქვეშა გადასასვლელები, მოძრაობა და ახლომდებარე ადგილები — რიყის პარკი, საბაგირო.',
        h1: 'შეიძლება თუ არა მოედნის მონახულება ბავშვებთან?',
        kicker: 'ბავშვებთან ერთად',
        lede: 'მოედანი ღია და უფასოა, თუმცა აქტიური სატრანსპორტო კვანძია — ბავშვებთან ყურადღება და ხელი მნიშვნელოვანია. ახლომდებარე პარკები უფრო მშვიდ არჩევანს იძლევა.',
        sections: [
          {
            h: 'რაზე უნდა მიაქციოთ ყურადღება',
            p: [
              'მოედანი მთავარი სატრანსპორტო კვანძია, ამიტომ ბავშვებს ხელი უნდა უჭიროთ და გზას ტროტუარიდან გადაკვეთოთ მხოლოდ მიწისქვეშა გადასასვლელით.',
              'მიწისქვეშა გადასასვლელებში კიბეებია, ამიტომ ეტლით მგზავრობა დაგეგმვას მოითხოვს.',
            ],
          },
          {
            h: 'ახლომდებარე ადგილები ბავშვებისთვის',
            p: [
              'ფეხით მისაღწევია რიყის პარკი, სადაც ღია სივრცე და შადრევნებია — უფრო მშვიდი გარემო, ვიდრე თავად მოედანი.',
              'საბაგირო ნარიყალისკენ და ფუნიკულიორი მთაწმინდაზე ბავშვებისთვის საინტერესო გამოცდილებაა.',
            ],
            ul: [
              'რიყის პარკი — ღია სივრცე და შადრევნები',
              'საბაგირო ნარიყალისკენ — მოკლე მგზავრობა ხედებით',
              'ფუნიკულიორი — მთაწმინდის პარკი',
              'ეროვნული მუზეუმი — შიდა აქტივობები ცუდ ამინდში',
            ],
          },
          {
            h: 'პრაქტიკული რჩევები',
            p: [
              'უმჯობესია ვიზიტი დილით ან საღამოს, როცა ნაკლები ხალხი და ნაკლები მოძრაობაა.',
              'წყალი და მსუბუქი საკვები თან იქონიეთ — ცენტრში კაფეებიც ბევრია.',
            ],
          },
        ],
        faq: [
          { q: 'უსაფრთხოა თუ არა მოედანი ბავშვებთან?', a: 'ზოგადად დიახ, მაგრამ ტრანსპორტის გამო ხელი უნდა უჭიროთ და მიწისქვეშა გადასასვლელებით გადაკვეთოთ.' },
          { q: 'რა ვაკეთოთ ბავშვებთან ახლოს?', a: 'რიყის პარკი, საბაგირო ნარიყალისკენ და ფუნიკულიორი მთაწმინდაზე.' },
          { q: 'როდის ვიზიტი უკეთესია ბავშვებთან?', a: 'დილით ან საღამოს, როცა ნაკლები ხალხი და მოძრაობაა.' },
        ],
      },
      en: {
        title: 'Freedom Square with Kids: A Family Visit Guide',
        description:
          'How to plan a visit to Freedom Square with kids: underground crossings, traffic, and nearby family-friendly spots such as Rike Park and the cable car.',
        h1: 'Can you visit Freedom Square with kids?',
        kicker: 'With kids',
        lede: 'The square is open and free, but it is an active traffic hub, so attention and hand-holding matter with children. Nearby parks offer a calmer alternative.',
        sections: [
          {
            h: 'What to watch out for',
            p: [
              'The square is the city\'s main transport hub, so hold children\'s hands and cross only through the underground passages, not at street level.',
              'The passages involve stairs, so prams and strollers need a little planning.',
            ],
          },
          {
            h: 'Family-friendly places nearby',
            p: [
              'Rike Park is within walking distance, with open space and fountains — a calmer environment than the square itself.',
              'The cable car to Narikala and the funicular to Mtatsminda are both interesting for children.',
            ],
            ul: [
              'Rike Park — open space and fountains',
              'Cable car to Narikala — a short ride with views',
              'Funicular — Mtatsminda Park',
              'National Museum — indoor option for bad weather',
            ],
          },
          {
            h: 'Practical tips',
            p: [
              'It is better to visit in the morning or evening, when there are fewer people and less traffic.',
              'Bring water and a light snack — though there are plenty of cafés in the centre.',
            ],
          },
        ],
        faq: [
          { q: 'Is the square safe with children?', a: 'Generally yes, but given the traffic, hold hands and cross through the underground passages.' },
          { q: 'What can we do nearby with kids?', a: 'Rike Park, the cable car to Narikala and the funicular to Mtatsminda.' },
          { q: 'When is the best time with children?', a: 'Morning or evening, when there are fewer people and less traffic.' },
        ],
      },
      ru: {
        title: 'Площадь Свободы с детьми: семейный гид',
        description:
          'Как спланировать визит на Площадь Свободы с детьми: подземные переходы, движение и места рядом, подходящие семьям — парк Рике и канатная дорога.',
        h1: 'Можно ли посещать Площадь Свободы с детьми?',
        kicker: 'С детьми',
        lede: 'Площадь открыта и бесплатна, но это оживлённый транспортный узел, поэтому с детьми важны внимание и страховка за руку. Парки рядом — более спокойная альтернатива.',
        sections: [
          {
            h: 'На что обратить внимание',
            p: [
              'Площадь — главный транспортный узел города, поэтому держите детей за руку и переходите только через подземные переходы, а не на уровне улицы.',
              'В переходах есть лестницы, поэтому с коляской нужна небольшая подготовка.',
            ],
          },
          {
            h: 'Места рядом для детей',
            p: [
              'В пешей доступности парк Рике — открытое пространство и фонтаны, спокойнее, чем сама площадь.',
              'Канатная дорога к Нарикала и фуникулёр к Мтацминда интересны детям.',
            ],
            ul: [
              'Парк Рике — открытое пространство и фонтаны',
              'Канатная дорога к Нарикала — короткая поездка с видами',
              'Фуникулёр — парк Мтацминда',
              'Национальный музей — вариант для плохой погоды',
            ],
          },
          {
            h: 'Практические советы',
            p: [
              'Лучше посещать утром или вечером, когда меньше людей и меньше движения.',
              'Возьмите воду и лёгкий перекус — впрочем, кафе в центре много.',
            ],
          },
        ],
        faq: [
          { q: 'Безопасна ли площадь с детьми?', a: 'В целом да, но из-за движения держите за руку и переходите через подземные переходы.' },
          { q: 'Что делать рядом с детьми?', a: 'Парк Рике, канатная дорога к Нарикала и фуникулёр к Мтацминда.' },
          { q: 'Когда лучше идти с детьми?', a: 'Утром или вечером, когда меньше людей и движения.' },
        ],
      },
    },
  },
];

export default practical;
