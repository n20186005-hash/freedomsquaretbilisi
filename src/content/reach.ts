/**
 * კლასტერი „მისვლა და ორიენტაცია“ (reach) — 10 გვერდი.
 *
 * თითოეული გვერდი შეიცავს სამივე ენის ტექსტს (ka / en / ru) და
 * ეყრდნობა მხოლოდ გადამოწმებულ ფაქტებს: მისამართი, Plus Code,
 * კოორდინატები, მეტროს ხაზი და ქალაქის ორიენტირები.
 */
import type { PageDef } from './types';

const reach: PageDef[] = [
  {
    slug: 'location',
    cluster: 'reach',
    related: ['address-map-point', 'metro-station', 'how-to-get-there', 'to-rustaveli-avenue'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედანი თბილისში — მდებარეობა და რუკა',
        description:
          'სად მდებარეობს თავისუფლების მოედანი: ზუსტი მისამართი (2 Freedom Square), Plus Code MRV2+8J, კოორდინატები და რუკაზე გახსნის გზა.',
        h1: 'სად მდებარეობს თავისუფლების მოედანი?',
        kicker: 'მდებარეობა და კოორდინატები',
        lede: 'თავისუფლების მოედანი რუსთაველის გამზირის სამხრეთ ბოლოშია, ძველი თბილისის დასაწყისთან. მისამართი: 2 Freedom Square, თბილისი.',
        sections: [
          {
            h: 'ზუსტი მისამართი და კოორდინატები',
            p: [
              'მოედანი ქალაქის ცენტრში მდებარეობს, იქ სადაც რუსთაველის გამზირი მთავრდება და იწყება ძველი თბილისის ქუჩები.',
              'Google Maps-ის საჯარო ჩანაწერში მითითებულია მისამართი <strong>2 Freedom Square, Tbilisi</strong>, Plus Code <strong>MRV2+8J</strong> და კოორდინატები <strong>41.6933186, 44.8015038</strong>.',
            ],
            ul: [
              'მისამართი: 2 Freedom Square, Tbilisi, საქართველო',
              'Plus Code: MRV2+8J',
              'კოორდინატები: 41.6933186, 44.8015038',
            ],
          },
          {
            h: 'როგორ იპოვოთ რუკაზე',
            p: [
              'ნავიგაციისთვის ყველაზე ზუსტი გზაა Plus Code-ის ან კოორდინატების ჩასმა — ისინი მიუთითებს თავად მოედანზე და არა მიმდებარე ქუჩაზე.',
              'მოედანზე გამოდის მეტროს სადგური „თავისუფლების მოედანი“, ასევე ავტობუსისა და ტაქსის მარშრუტები რუსთაველის გამზირიდან.',
            ],
          },
          {
            h: 'ორიენტირები ადგილზე',
            p: [
              'ყველაზე ადვილად ცნობადი ორიენტირია მოედნის ცენტრში მდგარი თავისუფლების მონუმენტი — მაღალი გრანიტის სვეტი წმინდა გიორგის ქანდაკებით.',
              'მოედანზე მდებარეობს თბილისის მერია, ამიტომ ტერიტორია მოწყობილი და განათებულია.',
            ],
          },
        ],
        faq: [
          { q: 'რა არის თავისუფლების მოედნის ზუსტი მისამართი?', a: '2 Freedom Square, Tbilisi, საქართველო. Plus Code — MRV2+8J.' },
          { q: 'რომელი მეტროს სადგურია ყველაზე ახლოს?', a: 'მეტროს სადგური „თავისუფლების მოედანი“ პირველ ხაზზე, მოედანზე გამოდის.' },
          { q: 'როგორ გავხსნა მოედანი რუკაზე?', a: 'გამოიყენეთ Plus Code MRV2+8J ან კოორდინატები 41.6933186, 44.8015038.' },
        ],
      },
      en: {
        title: 'Where Is Freedom Square in Tbilisi? Address & Map',
        description:
          'Freedom Square is at the southern end of Rustaveli Avenue in central Tbilisi. Exact address (2 Freedom Square), Plus Code MRV2+8J and how to open it on the map.',
        h1: 'Where is Freedom Square in Tbilisi?',
        kicker: 'Location & coordinates',
        lede: 'Freedom Square sits at the southern end of Rustaveli Avenue, where the avenue meets the edge of Old Tbilisi. Address: 2 Freedom Square, Tbilisi.',
        sections: [
          {
            h: 'Exact address and coordinates',
            p: [
              'The square is in the city centre, at the point where Rustaveli Avenue ends and the streets of Old Tbilisi begin.',
              'The public Google Maps listing gives the address <strong>2 Freedom Square, Tbilisi</strong>, Plus Code <strong>MRV2+8J</strong> and coordinates <strong>41.6933186, 44.8015038</strong>.',
            ],
            ul: [
              'Address: 2 Freedom Square, Tbilisi, Georgia',
              'Plus Code: MRV2+8J',
              'Coordinates: 41.6933186, 44.8015038',
            ],
          },
          {
            h: 'How to find it on the map',
            p: [
              'For navigation, the most reliable method is to paste the Plus Code or the coordinates — they point at the square itself rather than a neighbouring street.',
              'The square is served by the Liberty Square metro station and by bus and taxi routes running along Rustaveli Avenue.',
            ],
          },
          {
            h: 'Landmarks on the ground',
            p: [
              'The easiest landmark to look for is the Freedom Monument in the middle of the square — a tall granite column topped by a statue of St George.',
              'Tbilisi City Hall also faces the square, so the area around it is well maintained and lit.',
            ],
          },
        ],
        faq: [
          { q: 'What is the exact address of Freedom Square?', a: '2 Freedom Square, Tbilisi, Georgia. Plus Code MRV2+8J.' },
          { q: 'Which metro station is closest?', a: 'Liberty Square station on Line 1 opens directly onto the square.' },
          { q: 'How do I open the square on a map?', a: 'Use Plus Code MRV2+8J or the coordinates 41.6933186, 44.8015038.' },
        ],
      },
      ru: {
        title: 'Где находится Площадь Свободы в Тбилиси: адрес и карта',
        description:
          'Площадь Свободы расположена в южном конце проспекта Руставели в центре Тбилиси. Точный адрес (2 Freedom Square), Plus Code MRV2+8J и как открыть её на карте.',
        h1: 'Где находится Площадь Свободы в Тбилиси?',
        kicker: 'Расположение и координаты',
        lede: 'Площадь Свободы находится в южном конце проспекта Руставели, там где проспект переходит в улицы Старого Тбилиси. Адрес: 2 Freedom Square, Тбилиси.',
        sections: [
          {
            h: 'Точный адрес и координаты',
            p: [
              'Площадь расположена в центре города — там, где заканчивается проспект Руставели и начинаются улицы Старого Тбилиси.',
              'В публичной карточке Google Maps указаны адрес <strong>2 Freedom Square, Tbilisi</strong>, Plus Code <strong>MRV2+8J</strong> и координаты <strong>41.6933186, 44.8015038</strong>.',
            ],
            ul: [
              'Адрес: 2 Freedom Square, Тбилиси, Грузия',
              'Plus Code: MRV2+8J',
              'Координаты: 41.6933186, 44.8015038',
            ],
          },
          {
            h: 'Как найти её на карте',
            p: [
              'Для навигации надёжнее всего вставить Plus Code или координаты — они указывают на саму площадь, а не на соседнюю улицу.',
              'К площади выходит станция метро «Площадь Свободы», а также автобусные и таксомоторные маршруты по проспекту Руставели.',
            ],
          },
          {
            h: 'Ориентиры на месте',
            p: [
              'Самый заметный ориентир — Монумент Свободы в центре площади: высокая гранитная колонна со статуей святого Георгия.',
              'На площади находится мэрия Тбилиси, поэтому территория хорошо обустроена и освещена.',
            ],
          },
        ],
        faq: [
          { q: 'Какой точный адрес Площади Свободы?', a: '2 Freedom Square, Тбилиси, Грузия. Plus Code — MRV2+8J.' },
          { q: 'Какая станция метро ближе всего?', a: 'Станция «Площадь Свободы» на первой линии выходит прямо на площадь.' },
          { q: 'Как открыть площадь на карте?', a: 'Используйте Plus Code MRV2+8J или координаты 41.6933186, 44.8015038.' },
        ],
      },
    },
  },
  {
    slug: 'address-map-point',
    cluster: 'reach',
    related: ['location', 'metro-station', 'parking', 'how-to-get-there'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედნის მისამართი და Plus Code (MRV2+8J)',
        description:
          'მოედნის მისამართი, Plus Code MRV2+8J და რუკის წერტილი: როგორ ჩასვათ ნავიგაციაში, რომ ზუსტად მიხვიდეთ.',
        h1: 'მისამართი, Plus Code და რუკის წერტილი',
        kicker: 'მისამართი',
        lede: 'ნავიგაციისთვის გამოიყენეთ Plus Code MRV2+8J — ის ზუსტად მიუთითებს თავისუფლების მოედანს.',
        sections: [
          {
            h: 'რა უნდა ჩასვათ ნავიგაციაში',
            p: [
              'მისამართი „2 Freedom Square“ მუშაობს, მაგრამ ზოგიერთ აპში ის მიმდებარე ქუჩასაც აჩვენებს. Plus Code უფრო ზუსტია.',
              'ჩასვით <strong>MRV2+8J</strong> ან კოორდინატები <strong>41.6933186, 44.8015038</strong> და რუკა თავად მოედანს მოგცემთ.',
            ],
            ul: ['მისამართი: 2 Freedom Square, Tbilisi', 'Plus Code: MRV2+8J', 'კოორდინატები: 41.6933186, 44.8015038'],
          },
          {
            h: 'რატომ არის Plus Code მოსახერხებელი',
            p: [
              'Plus Code არის მოკლე კოდი, რომელიც კოორდინატებს ტექსტად გადმოსცემს. ის მუშაობს Google Maps-ში და სხვა რუკებშიც.',
              'თუ კოდი არ მუშაობს, ჩასვით სრული კოორდინატები — შედეგი იგივეა.',
            ],
          },
          {
            h: 'როგორ ამოიცნოთ ადგილი ჩასვლისას',
            p: [
              'თუ მიხვედით სწორ წერტილში, დაინახავთ ღია მოედანს გრანიტის სვეტით ცენტრში და მერიის შენობას.',
              'მეტროს გასასვლელიც პირდაპირ მოედანზეა, ასე რომ დეზორიენტაცია ძნელია.',
            ],
          },
        ],
        faq: [
          { q: 'რა არის მოედნის Plus Code?', a: 'MRV2+8J.' },
          { q: 'სჭირდება თუ არა მისამართის აკრეფა?', a: 'არა — Plus Code ან კოორდინატები უფრო ზუსტია.' },
          { q: 'რა კოორდინატები აქვს მოედანს?', a: '41.6933186 განედი, 44.8015038 გრძედი.' },
        ],
      },
      en: {
        title: 'Freedom Square Address & Plus Code (MRV2+8J)',
        description:
          'The address of Freedom Square, its Plus Code MRV2+8J and map pin, plus how to paste them into navigation so you arrive at the square itself.',
        h1: 'Address, Plus Code and map pin',
        kicker: 'Address',
        lede: 'For navigation, use Plus Code MRV2+8J — it points exactly at Freedom Square, not at a nearby street.',
        sections: [
          {
            h: 'What to paste into navigation',
            p: [
              'The address “2 Freedom Square” works, but some apps resolve it to a neighbouring street. The Plus Code is more precise.',
              'Paste <strong>MRV2+8J</strong> or the coordinates <strong>41.6933186, 44.8015038</strong> and the map will place you on the square itself.',
            ],
            ul: ['Address: 2 Freedom Square, Tbilisi', 'Plus Code: MRV2+8J', 'Coordinates: 41.6933186, 44.8015038'],
          },
          {
            h: 'Why the Plus Code helps',
            p: [
              'A Plus Code is a short text version of a coordinate. It works in Google Maps and in most other mapping tools.',
              'If the code is not recognised, fall back to the full coordinates — the result is the same point.',
            ],
          },
          {
            h: 'How to recognise the spot on arrival',
            p: [
              'If you have arrived at the right point you will see an open square with a granite column at its centre and the City Hall building alongside.',
              'The metro exit also opens onto the square, so it is hard to be in the wrong place.',
            ],
          },
        ],
        faq: [
          { q: 'What is the Plus Code for Freedom Square?', a: 'MRV2+8J.' },
          { q: 'Do I need to type the street address?', a: 'No — the Plus Code or coordinates are more precise.' },
          { q: 'What are the coordinates of the square?', a: 'Latitude 41.6933186, longitude 44.8015038.' },
        ],
      },
      ru: {
        title: 'Адрес Площади Свободы и Plus Code (MRV2+8J)',
        description:
          'Адрес Площади Свободы, её Plus Code MRV2+8J и точка на карте, а также как вставить их в навигатор, чтобы приехать именно на площадь.',
        h1: 'Адрес, Plus Code и точка на карте',
        kicker: 'Адрес',
        lede: 'Для навигации используйте Plus Code MRV2+8J — он указывает точно на Площадь Свободы, а не на соседнюю улицу.',
        sections: [
          {
            h: 'Что вставить в навигатор',
            p: [
              'Адрес «2 Freedom Square» работает, но в некоторых приложениях он определяется как соседняя улица. Plus Code точнее.',
              'Вставьте <strong>MRV2+8J</strong> или координаты <strong>41.6933186, 44.8015038</strong>, и карта поставит точку на самой площади.',
            ],
            ul: ['Адрес: 2 Freedom Square, Тбилиси', 'Plus Code: MRV2+8J', 'Координаты: 41.6933186, 44.8015038'],
          },
          {
            h: 'Почему удобен Plus Code',
            p: [
              'Plus Code — это короткий текстовый вариант координат. Он работает в Google Maps и в большинстве других карт.',
              'Если код не распознаётся, используйте полные координаты — результат тот же.',
            ],
          },
          {
            h: 'Как узнать место на месте',
            p: [
              'Если вы пришли в нужную точку, вы увидите открытую площадь с гранитной колонной в центре и зданием мэрии рядом.',
              'Выход метро также ведёт прямо на площадь, поэтому ошибиться сложно.',
            ],
          },
        ],
        faq: [
          { q: 'Какой Plus Code у Площади Свободы?', a: 'MRV2+8J.' },
          { q: 'Нужно ли вводить адрес улицы?', a: 'Нет — Plus Code или координаты точнее.' },
          { q: 'Какие координаты у площади?', a: 'Широта 41.6933186, долгота 44.8015038.' },
        ],
      },
    },
  },
  {
    slug: 'metro-station',
    cluster: 'reach',
    related: ['how-to-get-there', 'bus-taxi', 'location', 'accessibility'],
    copy: {
      ka: {
        title: 'მეტრო „თავისუფლების მოედანი“ — ხაზი და რჩევები',
        description:
          'მეტროს სადგური „თავისუფლების მოედანი“: რომელ ხაზზეა, სად არის გასასვლელი, როგორ გადაიხადოთ და როგორ მოხვდეთ მოედანზე.',
        h1: 'მეტროს სადგური „თავისუფლების მოედანი“',
        kicker: 'მეტრო',
        lede: 'სადგური პირველ (წითელ) ხაზზეა და პირდაპირ მოედანზე გამოდის — ყველაზე მარტივი გზა ქალაქის ცენტრში მისასვლელად.',
        sections: [
          {
            h: 'რომელ ხაზზეა სადგური',
            p: [
              '„თავისუფლების მოედანი“ პირველი ხაზის (Akhmeteli–Varketili) სადგურია, რუსთაველის გამზირის სამხრეთ ბოლოში.',
              'სადგური 1967 წელს გაიხსნა და 2006 წელს განახლდა — დღეს ის თანამედროვე და კარგად განათებულია.',
            ],
          },
          {
            h: 'როგორ გადაიხადოთ',
            p: [
              'მგზავრობა იხდის ერთჯერადი ბარათით ან Metromoney-ის ბარათით, რომელიც შეგიძლიათ სადგურის ავტომატებში შეავსოთ.',
              'ბარათი ერთდროულად მუშაობს მეტროში, ავტობუსში და სხვა საქალაქო ტრანსპორტში, ამიტომ ერთი ბარათი საკმარისია მთელი დღისთვის.',
            ],
          },
          {
            h: 'როგორ მოხვდეთ მოედანზე',
            p: [
              'გასასვლელი პირდაპირ მოედანზეა — ასვლისას დაინახავთ გრანიტის სვეტს და მერიის შენობას.',
              'თუ ძველ თბილისში მიდიხართ, სადგურიდან მარტივად ჩახვალთ ქვედა ქუჩებში ფეხით.',
            ],
          },
        ],
        faq: [
          { q: 'რომელ ხაზზეა მეტრო „თავისუფლების მოედანი“?', a: 'პირველ ხაზზე (Akhmeteli–Varketili).' },
          { q: 'როდის გაიხსნა სადგური?', a: '1967 წლის 6 ნოემბერს, ხოლო 2006 წელს განახლდა.' },
          { q: 'როგორ გადავიხადო მეტროში?', a: 'Metromoney-ის ბარათით ან ერთჯერადი ბილეთით, ავტომატებში შევსების შემდეგ.' },
          { q: 'სად არის გასასვლელი?', a: 'გასასვლელი პირდაპირ თავისუფლების მოედანზე გადის.' },
        ],
      },
      en: {
        title: 'Liberty Square Metro Station Tbilisi: Line & Tips',
        description:
          'Liberty Square metro station in Tbilisi: which line it is on, where the exit leads, how to pay your fare and how to reach the square from the platform.',
        h1: 'Liberty Square metro station',
        kicker: 'Metro',
        lede: 'The station is on Line 1 (the red line) and opens directly onto the square — the simplest way into the city centre.',
        sections: [
          {
            h: 'Which line the station is on',
            p: [
              'Liberty Square is a station on Line 1 (Akhmeteli–Varketili), at the southern end of Rustaveli Avenue.',
              'It opened in 1967 and was renovated in 2006 — today it is modern and well lit.',
            ],
          },
          {
            h: 'How to pay',
            p: [
              'Rides are paid with a single ticket or a rechargeable Metromoney card, which you can top up at machines in the station.',
              'The same card works on the metro, buses and other city transport, so one card covers a full day.',
            ],
          },
          {
            h: 'Getting up to the square',
            p: [
              'The exit opens straight onto the square — as you come up you will see the granite column and the City Hall building.',
              'If you are heading into Old Tbilisi, the lower streets are an easy walk downhill from the station.',
            ],
          },
        ],
        faq: [
          { q: 'Which metro line is Liberty Square on?', a: 'Line 1 (Akhmeteli–Varketili).' },
          { q: 'When did the station open?', a: 'It opened on 6 November 1967 and was renovated in 2006.' },
          { q: 'How do I pay for the metro?', a: 'With a Metromoney card or a single ticket, topped up at the station machines.' },
          { q: 'Where does the exit lead?', a: 'The exit leads directly onto Freedom Square.' },
        ],
      },
      ru: {
        title: 'Станция метро «Площадь Свободы» в Тбилиси',
        description:
          'Станция метро «Площадь Свободы»: на какой линии находится, куда ведёт выход, как оплатить проезд и как подняться на площадь.',
        h1: 'Станция метро «Площадь Свободы»',
        kicker: 'Метро',
        lede: 'Станция расположена на первой (красной) линии и выходит прямо на площадь — самый простой способ попасть в центр города.',
        sections: [
          {
            h: 'На какой линии станция',
            p: [
              '«Площадь Свободы» — станция первой линии (Akhmeteli–Varketili), в южном конце проспекта Руставели.',
              'Она открылась в 1967 году и была обновлена в 2006 году — сегодня это современная и хорошо освещённая станция.',
            ],
          },
          {
            h: 'Как оплатить проезд',
            p: [
              'Проезд оплачивается разовым билетом или картой Metromoney, которую можно пополнить в автоматах на станции.',
              'Одна и та же карта действует в метро, автобусах и другом городском транспорте, поэтому одной карты хватает на весь день.',
            ],
          },
          {
            h: 'Как подняться на площадь',
            p: [
              'Выход ведёт прямо на площадь — поднявшись, вы увидите гранитную колонну и здание мэрии.',
              'Если вы идёте в Старый Тбилиси, нижние улицы находятся в лёгкой пешей доступности от станции.',
            ],
          },
        ],
        faq: [
          { q: 'На какой линии метро «Площадь Свободы»?', a: 'На первой линии (Akhmeteli–Varketili).' },
          { q: 'Когда открылась станция?', a: '6 ноября 1967 года; в 2006 году была обновлена.' },
          { q: 'Как оплатить метро?', a: 'Картой Metromoney или разовым билетом, пополнив его в автоматах станции.' },
          { q: 'Куда ведёт выход?', a: 'Выход ведёт прямо на Площадь Свободы.' },
        ],
      },
    },
  },
  {
    slug: 'how-to-get-there',
    cluster: 'reach',
    related: ['metro-station', 'bus-taxi', 'from-airport-railway', 'location'],
    copy: {
      ka: {
        title: 'როგორ მივიდეთ თავისუფლების მოედანზე — მეტრო, ავტობუსი, ფეხით',
        description:
          'ყველა ვარიანტი თავისუფლების მოედანზე მისასვლელად: მეტრო, ავტობუსი, ტაქსი და ფეხით მარშრუტი ქალაქის ცენტრიდან.',
        h1: 'როგორ მივიდეთ თავისუფლების მოედანზე',
        kicker: 'მარშრუტები',
        lede: 'ყველაზე სწრაფი გზაა მეტრო (სადგური „თავისუფლების მოედანი“), ხოლო ცენტრში მყოფებისთვის — ფეხით რუსთაველის გამზირით.',
        sections: [
          {
            h: 'მეტროთი',
            p: [
              'მეტრო ყველაზე სწრაფი და პროგნოზირებადია: სადგური პირდაპირ მოედანზე გამოდის და ტრაფიკზე არ არის დამოკიდებული.',
              'ბილეთისთვის გამოიყენეთ Metromoney-ის ბარათი; ერთი ბარათი მუშაობს მთელ საქალაქო ტრანსპორტში.',
            ],
          },
          {
            h: 'ავტობუსით ან ტაქსით',
            p: [
              'ავტობუსები მოედანზე რუსთაველის გამზირიდან და მიმდებარე ქუჩებიდან მოდიან. ტაქსის აპებიდან გავრცელებულია Bolt, Yandex Go და Maxim.',
              'პიკის საათებში ტაქსი შეიძლება ტრაფიკში გაიჭედოს — ამ დროს მეტრო უფრო სწრაფია.',
            ],
          },
          {
            h: 'ფეხით ცენტრიდან',
            p: [
              'რუსთაველის გამზირის გავლით მოედანზე ფეხით მისვლა სასიამოვნოა: გზად გაივლით თეატრებს, მუზეუმებსა და კაფეებს.',
              'ძველი თბილისიდან მოედანზე ასვლა აღმართია, მაგრამ მანძილი მოკლეა.',
            ],
          },
        ],
        faq: [
          { q: 'რომელი ტრანსპორტია ყველაზე სწრაფი?', a: 'მეტრო — სადგური პირდაპირ მოედანზე გამოდის.' },
          { q: 'რომელი ტაქსის აპები მუშაობს თბილისში?', a: 'Bolt, Yandex Go და Maxim.' },
          { q: 'შეიძლება მოედანზე ფეხით მისვლა?', a: 'დიახ — ცენტრიდან რუსთაველის გამზირით ან ძველი თბილისიდან.' },
        ],
      },
      en: {
        title: 'How to Get to Freedom Square Tbilisi: Metro, Bus, Walk',
        description:
          'Every way to reach Freedom Square in Tbilisi: metro, bus, taxi and the walking route from the centre, with practical tips for traffic and payment.',
        h1: 'How to get to Freedom Square',
        kicker: 'Routes',
        lede: 'The fastest option is the metro (Liberty Square station); if you are already in the centre, walking down Rustaveli Avenue is easy.',
        sections: [
          {
            h: 'By metro',
            p: [
              'The metro is the fastest and most predictable option: the station opens directly onto the square and is unaffected by traffic.',
              'Pay with a Metromoney card — the same card works across the city transport network.',
            ],
          },
          {
            h: 'By bus or taxi',
            p: [
              'Buses reach the square from Rustaveli Avenue and the surrounding streets. The common taxi apps are Bolt, Yandex Go and Maxim.',
              'At peak hours a taxi can sit in traffic, so the metro is often quicker.',
            ],
          },
          {
            h: 'On foot from the centre',
            p: [
              'Walking down Rustaveli Avenue is pleasant — you pass theatres, museums and cafés on the way.',
              'Coming up from Old Tbilisi is a short but uphill walk.',
            ],
          },
        ],
        faq: [
          { q: 'What is the fastest way to get there?', a: 'The metro — the station opens directly onto the square.' },
          { q: 'Which taxi apps work in Tbilisi?', a: 'Bolt, Yandex Go and Maxim.' },
          { q: 'Can I walk to the square?', a: 'Yes — from the centre via Rustaveli Avenue or up from Old Tbilisi.' },
        ],
      },
      ru: {
        title: 'Как добраться до Площади Свободы в Тбилиси',
        description:
          'Все способы добраться до Площади Свободы: метро, автобус, такси и пеший маршрут из центра, с практическими советами по трафику и оплате.',
        h1: 'Как добраться до Площади Свободы',
        kicker: 'Маршруты',
        lede: 'Самый быстрый способ — метро (станция «Площадь Свободы»); если вы уже в центре, удобно пройтись по проспекту Руставели.',
        sections: [
          {
            h: 'На метро',
            p: [
              'Метро — самый быстрый и предсказуемый вариант: станция выходит прямо на площадь и не зависит от пробок.',
              'Оплачивайте картой Metromoney — одна карта действует во всём городском транспорте.',
            ],
          },
          {
            h: 'На автобусе или такси',
            p: [
              'Автобусы приходят на площадь с проспекта Руставели и соседних улиц. Популярные приложения такси — Bolt, Yandex Go и Maxim.',
              'В час пик такси может стоять в пробке, поэтому метро часто быстрее.',
            ],
          },
          {
            h: 'Пешком из центра',
            p: [
              'Прогулка по проспекту Руставели приятна: по пути вы проходите театры, музеи и кафе.',
              'Подъём из Старого Тбилиси короткий, но идёт в гору.',
            ],
          },
        ],
        faq: [
          { q: 'Как добраться быстрее всего?', a: 'На метро — станция выходит прямо на площадь.' },
          { q: 'Какие приложения такси работают в Тбилиси?', a: 'Bolt, Yandex Go и Maxim.' },
          { q: 'Можно ли дойти пешком?', a: 'Да — из центра по проспекту Руставели или поднявшись из Старого Тбилиси.' },
        ],
      },
    },
  },
  {
    slug: 'parking',
    cluster: 'reach',
    related: ['how-to-get-there', 'location', 'bus-taxi', 'at-night'],
    copy: {
      ka: {
        title: 'პარკინგი თავისუფლების მოედანთან — რას უნდა მოელოდეთ',
        description:
          'პარკინგი თავისუფლების მოედნის მიმდებარედ: სად დატოვოთ მანქანა, რა შეზღუდვებია და რატომ არის ხოლმე ტრანსპორტი უფრო მოსახერხებელი.',
        h1: 'პარკინგი მოედანთან',
        kicker: 'პარკინგი',
        lede: 'მოედანი ქალაქის ცენტრშია და ტერიტორია შეზღუდულია — ხშირად უფრო ადვილია საზოგადოებრივი ტრანსპორტით მისვლა.',
        sections: [
          {
            h: 'რა უნდა იცოდეთ წინასწარ',
            p: [
              'მოედანი და მიმდებარე ქუჩები დატვირთულია როგორც დღის, ისე საღამოს საათებში. თავისუფალი ადგილი ხშირად არ არის.',
              'ცენტრში პარკინგი ხშირად ფასიანია ან დროით შეზღუდული — ყოველთვის შეამოწმეთ ნიშნები.',
            ],
          },
          {
            h: 'ალტერნატივები',
            p: [
              'მიმდებარე ქუჩებში (მაგ. ძველი თბილისის მხარეს) პარკინგი შეიძლება უფრო ხელმისაწვდომი იყოს, თუმცა მერე მოედანზე ასვლა მოგიწევთ ფეხით.',
              'თუ მანქანით ჩამოსვლას გეგმავთ, უმჯობესია დატოვოთ ის ცენტრის გარეთ და ბოლო მონაკვეთი მეტროთი გაიაროთ.',
            ],
          },
          {
            h: 'პრაქტიკული რჩევა',
            p: [
              'მოკლე ვიზიტისთვის ყველაზე მოსახერხებელია მეტრო ან ტაქსი, რომელიც მოედანზე ჩამოგიშვებთ.',
              'თუ მაინც მანქანით მოხვედით, გაითვალისწინეთ, რომ საღამოს მოედანზე მოძრაობა უფრო ცოცხალია.',
            ],
          },
        ],
        faq: [
          { q: 'არის თუ არა პარკინგი მოედანზე?', a: 'მოედნის ტერიტორია შეზღუდულია და ადგილი ხშირად დაკავებულია; მიმდებარე ქუჩებში უფრო ადვილია.' },
          { q: 'ფასიანია პარკინგი?', a: 'ცენტრში ხშირად კი — შეამოწმეთ ნიშნები ადგილზე.' },
          { q: 'რა არის უკეთესი ალტერნატივა?', a: 'მეტრო ან ტაქსი, რომელიც მოედანზე ჩამოგიშვებთ.' },
        ],
      },
      en: {
        title: 'Parking Near Freedom Square Tbilisi: What to Expect',
        description:
          'Parking around Freedom Square in Tbilisi: where to leave a car, what restrictions apply and why public transport is often the simpler choice.',
        h1: 'Parking near the square',
        kicker: 'Parking',
        lede: 'The square is in the city centre and space is limited — arriving by public transport or taxi is usually easier than driving.',
        sections: [
          {
            h: 'What to know in advance',
            p: [
              'The square and the streets around it are busy during the day and into the evening, so a free space is not guaranteed.',
              'Central parking is often paid or time-limited — always read the signs before leaving the car.',
            ],
          },
          {
            h: 'Alternatives',
            p: [
              'Parking on the streets towards Old Tbilisi can be more available, but you will then walk uphill to the square.',
              'If you plan to drive, it is often better to leave the car outside the core and cover the last stretch by metro.',
            ],
          },
          {
            h: 'Practical tip',
            p: [
              'For a short visit, the metro or a taxi that drops you at the square is the least fuss.',
              'If you do drive in, expect livelier traffic around the square in the evening.',
            ],
          },
        ],
        faq: [
          { q: 'Is there parking at the square?', a: 'Space on the square is limited and often occupied; nearby streets are easier.' },
          { q: 'Is parking paid?', a: 'In the centre it often is — check the signs on the spot.' },
          { q: 'What is a better alternative?', a: 'The metro or a taxi that drops you directly at the square.' },
        ],
      },
      ru: {
        title: 'Парковка у Площади Свободы в Тбилиси',
        description:
          'Парковка рядом с Площадью Свободы: где оставить машину, какие ограничения действуют и почему общественный транспорт часто проще.',
        h1: 'Парковка у площади',
        kicker: 'Парковка',
        lede: 'Площадь находится в центре города, а места мало — добраться на транспорте или такси обычно проще, чем на машине.',
        sections: [
          {
            h: 'Что знать заранее',
            p: [
              'Площадь и прилегающие улицы загружены днём и вечером, поэтому свободное место не гарантировано.',
              'Парковка в центре часто платная или ограничена по времени — всегда проверяйте знаки перед тем, как оставить машину.',
            ],
          },
          {
            h: 'Альтернативы',
            p: [
              'На улицах в сторону Старого Тбилиси место найти проще, но затем придётся подниматься к площади пешком.',
              'Если вы всё же на машине, лучше оставить её за пределами центра, а последний отрезок проехать на метро.',
            ],
          },
          {
            h: 'Практический совет',
            p: [
              'Для короткого визита меньше всего хлопот с метро или такси, которое высадит вас у площади.',
              'Если вы приехали на машине, учтите, что вечером движение у площади оживлённее.',
            ],
          },
        ],
        faq: [
          { q: 'Есть ли парковка у площади?', a: 'Места на площади мало и они часто заняты; на соседних улицах проще.' },
          { q: 'Парковка платная?', a: 'В центре часто да — проверяйте знаки на месте.' },
          { q: 'Что удобнее?', a: 'Метро или такси, которое высадит вас прямо у площади.' },
        ],
      },
    },
  },
  {
    slug: 'to-rustaveli-avenue',
    cluster: 'reach',
    related: ['location', 'to-old-tbilisi', 'opera-house', 'national-museum'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედნიდან რუსთაველის გამზირამდე',
        description:
          'ფეხით მარშრუტი თავისუფლების მოედნიდან რუსთაველის გამზირამდე: რამდენი ხანი გრძელდება, რას ნახავთ გზად და როგორ დაგეგმოთ.',
        h1: 'მოედნიდან რუსთაველის გამზირზე',
        kicker: 'ფეხით მარშრუტი',
        lede: 'მოედანი რუსთაველის გამზირის სამხრეთ ბოლოშია — გამზირის გასწვრივ ფეხით სიარული ბუნებრივი გაგრძელებაა.',
        sections: [
          {
            h: 'მანძილი და დრო',
            p: [
              'მანძილი მოკლეა და მშვიდი ტემპით გავლა კომფორტულია; გზა ქალაქის მთავარი კულტურული ღერძია.',
              'გზად გაივლით თეატრებს, მუზეუმებს და მთავარ საზოგადოებრივ შენობებს.',
            ],
          },
          {
            h: 'რას ნახავთ გზად',
            p: [
              'რუსთაველის გამზირზე განლაგებულია ოპერისა და ბალეტის თეატრი, მუზეუმები და მრავალი კაფე.',
              'ეს არის ყველაზე მოხერხებული მარშრუტი, თუ გინდათ ერთ სიარულში ნახოთ ქალაქის ცენტრი.',
            ],
          },
          {
            h: 'რჩევები',
            p: [
              'დილით ან საღამოს სიარული უფრო სასიამოვნოა — შუადღეს ზაფხულში ცხელა.',
              'თუ უკან ბრუნდებით, მეტრო მოედანზე დაგაბრუნებთ ერთი გაჩერებით.',
            ],
          },
        ],
        faq: [
          { q: 'რამდენად შორს არის რუსთაველის გამზირი მოედნიდან?', a: 'გამზირი მოედნიდან იწყება — მანძილი მოკლე და ფეხით გასავლელია.' },
          { q: 'რას ვნახავ გზად?', a: 'თეატრებს, მუზეუმებს, კაფეებსა და მთავარ შენობებს.' },
          { q: 'დილით თუ საღამოს ჯობია?', a: 'დილით ან საღამოს — შუადღეს ზაფხულში ცხელა.' },
        ],
      },
      en: {
        title: 'Freedom Square to Rustaveli Avenue: Walking Route',
        description:
          'Walking from Freedom Square to Rustaveli Avenue in Tbilisi: how far it is, what you pass on the way and how to plan the stroll.',
        h1: 'From the square to Rustaveli Avenue',
        kicker: 'Walking route',
        lede: 'The square sits at the southern end of Rustaveli Avenue, so continuing along the avenue on foot is the natural next step.',
        sections: [
          {
            h: 'Distance and time',
            p: [
              'The distance is short and comfortable at a relaxed pace — this is the city’s main cultural axis.',
              'Along the way you pass theatres, museums and the main public buildings of central Tbilisi.',
            ],
          },
          {
            h: 'What you pass on the way',
            p: [
              'Rustaveli Avenue holds the Opera and Ballet Theatre, several museums and plenty of cafés.',
              'It is the most convenient route if you want to see the centre in a single walk.',
            ],
          },
          {
            h: 'Tips',
            p: [
              'Morning or evening is more pleasant — midday is hot in summer.',
              'To come back, the metro returns you to the square in one stop.',
            ],
          },
        ],
        faq: [
          { q: 'How far is Rustaveli Avenue from the square?', a: 'The avenue starts at the square — it is a short walk.' },
          { q: 'What will I see on the way?', a: 'Theatres, museums, cafés and the main central buildings.' },
          { q: 'Morning or evening?', a: 'Morning or evening — midday is hot in summer.' },
        ],
      },
      ru: {
        title: 'От Площади Свободы до проспекта Руставели',
        description:
          'Пешая прогулка от Площади Свободы до проспекта Руставели: расстояние, что по пути и как спланировать маршрут.',
        h1: 'От площади до проспекта Руставели',
        kicker: 'Пеший маршрут',
        lede: 'Площадь находится в южном конце проспекта Руставели, поэтому продолжить прогулку по проспекту — естественный шаг.',
        sections: [
          {
            h: 'Расстояние и время',
            p: [
              'Расстояние небольшое и комфортное при спокойном темпе — это главная культурная ось города.',
              'По пути вы проходите театры, музеи и главные общественные здания центра Тбилиси.',
            ],
          },
          {
            h: 'Что по пути',
            p: [
              'На проспекте Руставели находятся Оперный театр, несколько музеев и множество кафе.',
              'Это самый удобный маршрут, если хотите увидеть центр за одну прогулку.',
            ],
          },
          {
            h: 'Советы',
            p: [
              'Утро или вечер приятнее — в полдень летом жарко.',
              'Чтобы вернуться, метро довезёт вас до площади за одну остановку.',
            ],
          },
        ],
        faq: [
          { q: 'Далеко ли проспект Руставели от площади?', a: 'Проспект начинается у площади — это короткая прогулка.' },
          { q: 'Что я увижу по пути?', a: 'Театры, музеи, кафе и главные здания центра.' },
          { q: 'Утром или вечером?', a: 'Утром или вечером — в полдень летом жарко.' },
        ],
      },
    },
  },
  {
    slug: 'bus-taxi',
    cluster: 'reach',
    related: ['how-to-get-there', 'metro-station', 'from-airport-railway', 'parking'],
    copy: {
      ka: {
        title: 'ავტობუსი და ტაქსი თავისუფლების მოედანამდე',
        description:
          'საქალაქო ავტობუსი და ტაქსი თავისუფლების მოედანამდე: გადახდა, აპები, ტარიფის რჩევები და როგორ აირჩიოთ საუკეთესო ვარიანტი.',
        h1: 'ავტობუსი და ტაქსი მოედანამდე',
        kicker: 'საზოგადოებრივი ტრანსპორტი',
        lede: 'ავტობუსი მოედანზე რუსთაველის გამზირიდან მოდის, ხოლო ტაქსის აპები (Bolt, Yandex Go, Maxim) მოედანზე ჩამოგიშვებთ.',
        sections: [
          {
            h: 'ავტობუსი',
            p: [
              'საქალაქო ავტობუსები მოედანზე ცენტრალური ქუჩებიდან მოდის; გადახდა ხდება იგივე Metromoney-ის ბარათით, რაც მეტროში.',
              'ავტობუსი მოსახერხებელია, თუ გზად ქალაქის ნაწილის ნახვა გინდათ, მაგრამ ტრაფიკზეა დამოკიდებული.',
            ],
          },
          {
            h: 'ტაქსი',
            p: [
              'ტაქსის აპები ფასს წინასწარ აჩვენებს, ამიტომ უფრო პროგნოზირებადია ვიდრე ქუჩაში დაჭერილი მანქანა.',
              'მოკლე მანძილზე ტაქსი მოსახერხებელია, თუმცა პიკის საათებში შეიძლება გაჭიანურდეს.',
            ],
          },
          {
            h: 'რა აირჩიოთ',
            p: [
              'თუ დრო მნიშვნელოვანია — მეტრო. თუ ბარგი გაქვთ ან ღამით მოძრაობთ — ტაქსი.',
              'ორივე შემთხვევაში მოედანზე ჩასვლა მარტივია, რადგან ის ქალაქის ცენტრშია.',
            ],
          },
        ],
        faq: [
          { q: 'როგორ გადავიხადო ავტობუსში?', a: 'Metromoney-ის ბარათით ან ერთჯერადი ბილეთით.' },
          { q: 'რომელი ტაქსის აპია უკეთესი?', a: 'Bolt, Yandex Go და Maxim — სამივე ფასს წინასწარ აჩვენებს.' },
          { q: 'მეტრო თუ ტაქსი?', a: 'სწრაფად — მეტრო; ბარგით ან ღამით — ტაქსი.' },
        ],
      },
      en: {
        title: 'Buses & Taxis to Freedom Square Tbilisi',
        description:
          'City buses and taxis to Freedom Square in Tbilisi: how to pay, which taxi apps to use, fare tips and how to choose the best option.',
        h1: 'Buses and taxis to the square',
        kicker: 'Public transport',
        lede: 'Buses reach the square from Rustaveli Avenue, while taxi apps (Bolt, Yandex Go, Maxim) drop you right at the square.',
        sections: [
          {
            h: 'By bus',
            p: [
              'City buses arrive at the square from the main central streets; you pay with the same Metromoney card as on the metro.',
              'A bus is useful if you want to see part of the city en route, but it depends on traffic.',
            ],
          },
          {
            h: 'By taxi',
            p: [
              'Taxi apps show the price up front, which makes them more predictable than hailing a car in the street.',
              'For a short distance a taxi is convenient, although at peak hours it can take longer.',
            ],
          },
          {
            h: 'Which to choose',
            p: [
              'If time matters, take the metro. If you have luggage or are travelling at night, take a taxi.',
              'Either way, reaching the square is easy because it sits in the middle of the centre.',
            ],
          },
        ],
        faq: [
          { q: 'How do I pay on the bus?', a: 'With a Metromoney card or a single ticket.' },
          { q: 'Which taxi app is best?', a: 'Bolt, Yandex Go and Maxim — all show the price up front.' },
          { q: 'Metro or taxi?', a: 'For speed, the metro; with luggage or at night, a taxi.' },
        ],
      },
      ru: {
        title: 'Автобусы и такси до Площади Свободы в Тбилиси',
        description:
          'Городские автобусы и такси до Площади Свободы: как оплатить, какие приложения использовать и как выбрать лучший вариант.',
        h1: 'Автобусы и такси до площади',
        kicker: 'Общественный транспорт',
        lede: 'Автобусы приходят на площадь с проспекта Руставели, а приложения такси (Bolt, Yandex Go, Maxim) высаживают прямо у площади.',
        sections: [
          {
            h: 'На автобусе',
            p: [
              'Городские автобусы приходят на площадь с главных центральных улиц; оплата — той же картой Metromoney, что и в метро.',
              'Автобус удобен, если хотите увидеть часть города по пути, но он зависит от пробок.',
            ],
          },
          {
            h: 'На такси',
            p: [
              'Приложения такси показывают цену заранее, поэтому они предсказуемее, чем машина, пойманная на улице.',
              'На короткое расстояние такси удобно, хотя в час пик поездка может затянуться.',
            ],
          },
          {
            h: 'Что выбрать',
            p: [
              'Если важно время — метро. Если есть багаж или вы едете ночью — такси.',
              'В любом случае добраться до площади легко, потому что она в самом центре.',
            ],
          },
        ],
        faq: [
          { q: 'Как оплатить автобус?', a: 'Картой Metromoney или разовым билетом.' },
          { q: 'Какое приложение такси лучше?', a: 'Bolt, Yandex Go и Maxim — все показывают цену заранее.' },
          { q: 'Метро или такси?', a: 'Для скорости — метро; с багажом или ночью — такси.' },
        ],
      },
    },
  },
  {
    slug: 'from-airport-railway',
    cluster: 'reach',
    related: ['how-to-get-there', 'metro-station', 'bus-taxi', 'best-time-to-visit'],
    copy: {
      ka: {
        title: 'თბილისის აეროპორტიდან თავისუფლების მოედანამდე',
        description:
          'როგორ ჩამოხვიდეთ თბილისის აეროპორტიდან (TBS) თავისუფლების მოედანზე: ტაქსი, ავტობუსი, მატარებელი და დროის ორიენტირები.',
        h1: 'აეროპორტიდან მოედანამდე',
        kicker: 'აეროპორტი',
        lede: 'თბილისის საერთაშორისო აეროპორტი (TBS) ცენტრიდან რამდენიმე კილომეტრშია; ყველაზე მოსახერხებელია ტაქსი ან აეროპორტის მატარებელი.',
        sections: [
          {
            h: 'ტაქსით',
            p: [
              'ტაქსი კარიდან კარს არის ყველაზე პირდაპირი გზა — აპებით (Bolt, Yandex Go) ფასს წინასწარ იხილავთ.',
              'მგზავრობის დრო ტრაფიკზეა დამოკიდებული: ჩვეულებრივ უფრო სწრაფია დილით ადრე ან გვიან საღამოს.',
            ],
          },
          {
            h: 'მატარებლით',
            p: [
              'აეროპორტის მატარებელი ქალაქის ცენტრალურ სადგურამდე (Station Square) მიდის, საიდანაც მეტროთი მარტივად ჩახვალთ მოედანზე.',
              'მატარებელი იაფია, მაგრამ მოძრაობს განრიგით, ამიტომ წინასწარ შეამოწმეთ დრო.',
            ],
          },
          {
            h: 'ავტობუსით',
            p: [
              'საქალაქო ავტობუსი (მაგ. 337) აეროპორტს ცენტრალურ სადგურთან აკავშირებს; იქიდან მეტროთი მოედანზე ხვდებით.',
              'ეს ყველაზე იაფი ვარიანტია, თუ ბარგი ცოტა გაქვთ და დრო ხელს გიწყობთ.',
            ],
          },
        ],
        faq: [
          { q: 'რამდენად შორს არის აეროპორტი ცენტრიდან?', a: 'TBS ცენტრიდან რამდენიმე კილომეტრშია; მგზავრობის დრო ტრაფიკზეა დამოკიდებული.' },
          { q: 'არის თუ არა მატარებელი აეროპორტიდან?', a: 'დიახ — აეროპორტის მატარებელი ცენტრალურ სადგურამდე მიდის, იქიდან მეტროთი გააგრძელებთ.' },
          { q: 'რომელი ვარიანტია ყველაზე იაფი?', a: 'საქალაქო ავტობუსი ცენტრალურ სადგურამდე, შემდეგ მეტრო.' },
        ],
      },
      en: {
        title: 'From Tbilisi Airport to Freedom Square: Train, Bus, Taxi',
        description:
          'How to get from Tbilisi International Airport (TBS) to Freedom Square: taxi, airport train, bus and rough travel-time guidance.',
        h1: 'From the airport to the square',
        kicker: 'Airport',
        lede: 'Tbilisi International Airport (TBS) is a short distance from the centre; the most convenient options are a taxi or the airport train.',
        sections: [
          {
            h: 'By taxi',
            p: [
              'A taxi is the most direct door-to-door option — with apps such as Bolt or Yandex Go you see the price before you ride.',
              'Travel time depends on traffic and is usually quicker early in the morning or late in the evening.',
            ],
          },
          {
            h: 'By train',
            p: [
              'The airport train runs to the central station (Station Square), from where the metro takes you easily to the square.',
              'The train is cheap but runs to a timetable, so check the times in advance.',
            ],
          },
          {
            h: 'By bus',
            p: [
              'A city bus (for example route 337) links the airport to the central station; from there the metro reaches the square.',
              'This is the cheapest option if you have light luggage and time to spare.',
            ],
          },
        ],
        faq: [
          { q: 'How far is the airport from the centre?', a: 'TBS is a few kilometres from the centre; travel time depends on traffic.' },
          { q: 'Is there a train from the airport?', a: 'Yes — the airport train goes to the central station, then continue by metro.' },
          { q: 'Which option is cheapest?', a: 'The city bus to the central station, then the metro.' },
        ],
      },
      ru: {
        title: 'Из аэропорта Тбилиси до Площади Свободы',
        description:
          'Как добраться из аэропорта Тбилиси (TBS) до Площади Свободы: такси, поезд, автобус и ориентировочное время в пути.',
        h1: 'Из аэропорта до площади',
        kicker: 'Аэропорт',
        lede: 'Аэропорт Тбилиси (TBS) находится недалеко от центра; самый удобный вариант — такси или аэроэкспресс.',
        sections: [
          {
            h: 'На такси',
            p: [
              'Такси — самый прямой вариант «от двери до двери»: в приложениях Bolt или Yandex Go цена видна до поездки.',
              'Время в пути зависит от пробок и обычно меньше ранним утром или поздним вечером.',
            ],
          },
          {
            h: 'На поезде',
            p: [
              'Аэроэкспресс идёт до центрального вокзала (Station Square), откуда метро легко довезёт до площади.',
              'Поезд дешёвый, но ходит по расписанию — проверьте время заранее.',
            ],
          },
          {
            h: 'На автобусе',
            p: [
              'Городской автобус (например, маршрут 337) связывает аэропорт с центральным вокзалом; далее до площади — на метро.',
              'Это самый дешёвый вариант, если у вас немного багажа и есть время.',
            ],
          },
        ],
        faq: [
          { q: 'Далеко ли аэропорт от центра?', a: 'TBS в нескольких километрах от центра; время в пути зависит от пробок.' },
          { q: 'Есть ли поезд из аэропорта?', a: 'Да — аэроэкспресс идёт до центрального вокзала, далее на метро.' },
          { q: 'Какой вариант дешевле?', a: 'Городской автобус до вокзала, затем метро.' },
        ],
      },
    },
  },
  {
    slug: 'accessibility',
    cluster: 'reach',
    related: ['metro-station', 'with-kids', 'at-night', 'location'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედნის ხელმისაწვდომობა',
        description:
          'რამდენად ხელმისაწვდომია თავისუფლების მოედანი: ბრტყელი ზედაპირი, მეტროს გასასვლელები და პრაქტიკული რჩევები შეზღუდული მობილობისთვის.',
        h1: 'ხელმისაწვდომობა',
        kicker: 'ხელმისაწვდომობა',
        lede: 'მოედანი ღია, ბრტყელი სივრცეა, ამიტომ ძირითადი ტერიტორია მარტივად გადაადგილებადია; გასასვლელების დეტალები კი ადგილზე უნდა შემოწმდეს.',
        sections: [
          {
            h: 'ზედაპირი და სივრცე',
            p: [
              'მოედანი ბრტყელი და ღიაა, რაც აადვილებს გადაადგილებას ეტლით, ეტლით ბავშვთან ერთად ან ველოსიპედით.',
              'ბორდიურები და გადასასვლელები ტიპური ქალაქურია — ზოგან შეიძლება დახმარება დაგჭირდეთ.',
            ],
          },
          {
            h: 'მეტრო და გასასვლელები',
            p: [
              'მეტროს სადგურები თბილისში ღრმაა და ესკალატორებზეა დამოკიდებული; ლიფტის ხელმისაწვდომობა სადგურიდან სადგურამდე იცვლება.',
              'თუ ლიფტი საჭიროა, უმჯობესია წინასწარ შეამოწმოთ კონკრეტული სადგურის პირობები ან აირჩიოთ ზედაპირული ტრანსპორტი.',
            ],
          },
          {
            h: 'პრაქტიკული რჩევები',
            p: [
              'ავტობუსი ან ტაქსი მოედანზე ჩამოგიშვებთ და ესკალატორის საჭიროებას ამცირებს.',
              'მოედანზე დასვენების ადგილები და ჩრდილი შეზღუდულია — წყალი თან იქონიეთ ზაფხულში.',
            ],
          },
        ],
        faq: [
          { q: 'ხელმისაწვდომია მოედანი ეტლით?', a: 'მოედანი ბრტყელი და ღიაა, ამიტომ ძირითადი ტერიტორია ხელმისაწვდომია.' },
          { q: 'აქვს მეტროს ლიფტი?', a: 'სადგურები ღრმაა; ლიფტის ხელმისაწვდომობა სადგურიდან სადგურამდე იცვლება.' },
          { q: 'რა არის უკეთესი ვარიანტი შეზღუდული მობილობისთვის?', a: 'ავტობუსი ან ტაქსი, რომელიც მოედანზე ჩამოგიშვებთ.' },
        ],
      },
      en: {
        title: 'Freedom Square Accessibility: Surfaces & Routes',
        description:
          'How accessible Freedom Square is: flat open surfaces, metro exits and practical guidance for visitors with limited mobility.',
        h1: 'Accessibility',
        kicker: 'Accessibility',
        lede: 'The square is an open, flat space, so the main area is easy to move around; details of individual exits are best checked on site.',
        sections: [
          {
            h: 'Surfaces and space',
            p: [
              'The square is flat and open, which makes it easier to move around with a wheelchair, a pushchair or a bicycle.',
              'Kerb cuts and crossings are typical of the city centre, so a little help may be needed in places.',
            ],
          },
          {
            h: 'Metro and exits',
            p: [
              'Tbilisi metro stations are deep and rely on escalators; lift availability varies from station to station.',
              'If you need a lift, it is worth checking the specific station in advance or choosing surface transport instead.',
            ],
          },
          {
            h: 'Practical tips',
            p: [
              'A bus or taxi that drops you at the square reduces the need to use escalators.',
              'Seating and shade on the square are limited — carry water in summer.',
            ],
          },
        ],
        faq: [
          { q: 'Is the square wheelchair accessible?', a: 'The square is flat and open, so the main area is accessible.' },
          { q: 'Do metro stations have lifts?', a: 'Stations are deep; lift availability varies from station to station.' },
          { q: 'What is best for limited mobility?', a: 'A bus or taxi that drops you directly at the square.' },
        ],
      },
      ru: {
        title: 'Доступность Площади Свободы',
        description:
          'Насколько доступна Площадь Свободы: ровные открытые поверхности, выходы метро и практические советы для маломобильных посетителей.',
        h1: 'Доступность',
        kicker: 'Доступность',
        lede: 'Площадь — открытое ровное пространство, поэтому основная территория удобна для передвижения; детали отдельных выходов лучше уточнять на месте.',
        sections: [
          {
            h: 'Поверхности и пространство',
            p: [
              'Площадь ровная и открытая, что облегчает передвижение на коляске, с детской коляской или на велосипеде.',
              'Бордюры и переходы типичны для центра города, поэтому местами может понадобиться помощь.',
            ],
          },
          {
            h: 'Метро и выходы',
            p: [
              'Станции метро в Тбилиси глубокие и зависят от эскалаторов; наличие лифтов отличается от станции к станции.',
              'Если нужен лифт, стоит заранее проверить конкретную станцию или выбрать наземный транспорт.',
            ],
          },
          {
            h: 'Практические советы',
            p: [
              'Автобус или такси, которые высадят вас у площади, снижают необходимость пользоваться эскалаторами.',
              'Мест для отдыха и тени на площади мало — летом берите воду.',
            ],
          },
        ],
        faq: [
          { q: 'Доступна ли площадь для коляски?', a: 'Площадь ровная и открытая, основная территория доступна.' },
          { q: 'Есть ли лифты в метро?', a: 'Станции глубокие; наличие лифтов отличается от станции к станции.' },
          { q: 'Что лучше при ограниченной мобильности?', a: 'Автобус или такси, которые высадят вас прямо у площади.' },
        ],
      },
    },
  },
  {
    slug: 'at-night',
    cluster: 'reach',
    related: ['location', 'photography', 'how-to-get-there', 'cafes-nearby'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედანი ღამით — განათება და უსაფრთხოება',
        description:
          'თავისუფლების მოედანი ღამით: განათება, უსაფრთხოება, როგორ დაბრუნდეთ სასტუმროში და რა ღირს ნახვა სიბნელეში.',
        h1: 'მოედანი ღამით',
        kicker: 'საღამოს ვიზიტი',
        lede: 'მოედანი კარგად განათებულია და მერიის მიმდებარეობით ცოცხალია საღამოსაც; მთავარი საფრთხეები ჩვეულებრივი ქალაქურია.',
        sections: [
          {
            h: 'განათება და ატმოსფერო',
            p: [
              'მოედანი და მიმდებარე ქუჩები განათებულია, ამიტომ მარტივად ორიენტირდებით სიბნელეშიც.',
              'საღამოს მოედანზე ხალხი და ტრანსპორტი ცოცხლობს, რაც უსაფრთხოების განცდას ზრდის.',
            ],
          },
          {
            h: 'უსაფრთხოება',
            p: [
              'როგორც ნებისმიერ ცენტრში, ყურადღება მიაქციეთ პირად ნივთებს და მოერიდეთ ცარიელ ქუჩებს ღამით.',
              'ძველი თბილისის ვიწრო ქუჩები საღამოს უფრო მშვიდია — მარშრუტი გააგრძელეთ განათებული ქუჩებით.',
            ],
          },
          {
            h: 'როგორ დაბრუნდეთ',
            p: [
              'მეტრო ჩვეულებრივ გვიან საღამომდე მუშაობს, თუმცა ღამის ბოლო საათებში უკეთესია ტაქსი.',
              'ტაქსის აპები ფასს წინასწარ აჩვენებს, ამიტომ ღამით ეს უფრო მშვიდი ვარიანტია.',
            ],
          },
        ],
        faq: [
          { q: 'უსაფრთხოა მოედანი ღამით?', a: 'მოედანი განათებულია და ცენტრშია; მოერიდეთ ცარიელ ქუჩებს და უყურეთ პირად ნივთებს.' },
          { q: 'მუშაობს მეტრო ღამით?', a: 'მეტრო გვიან საღამომდე მუშაობს; ღამის ბოლო საათებში ტაქსი უფრო მოსახერხებელია.' },
          { q: 'ღირს თუ არა ღამით ვიზიტი?', a: 'დიახ — განათებული მოედანი საღამოს განსხვავებულ ატმოსფეროს იძლევა.' },
        ],
      },
      en: {
        title: 'Freedom Square at Night: Lighting & Safety',
        description:
          'Freedom Square at night: lighting, safety, how to get back to your hotel and what is worth seeing after dark in central Tbilisi.',
        h1: 'The square at night',
        kicker: 'Evening visit',
        lede: 'The square is well lit and stays lively in the evening thanks to City Hall and passing traffic; the usual risks are ordinary city ones.',
        sections: [
          {
            h: 'Lighting and atmosphere',
            p: [
              'The square and the surrounding streets are lit, so it is easy to orient yourself after dark.',
              'In the evening the square is active with people and traffic, which adds to the sense of safety.',
            ],
          },
          {
            h: 'Safety',
            p: [
              'As in any city centre, keep an eye on your belongings and avoid empty streets at night.',
              'The narrow streets of Old Tbilisi are quieter in the evening — continue along lit streets rather than side alleys.',
            ],
          },
          {
            h: 'Getting back',
            p: [
              'The metro runs until late evening, but in the small hours a taxi is the better option.',
              'Taxi apps show the price up front, which makes them the calmer choice at night.',
            ],
          },
        ],
        faq: [
          { q: 'Is the square safe at night?', a: 'It is lit and central; avoid empty streets and watch your belongings.' },
          { q: 'Does the metro run at night?', a: 'The metro runs until late evening; late at night a taxi is easier.' },
          { q: 'Is a night visit worth it?', a: 'Yes — the lit square has a different atmosphere in the evening.' },
        ],
      },
      ru: {
        title: 'Площадь Свободы ночью: освещение и безопасность',
        description:
          'Площадь Свободы ночью: освещение, безопасность, как вернуться в отель и что стоит увидеть в темноте в центре Тбилиси.',
        h1: 'Площадь ночью',
        kicker: 'Вечерний визит',
        lede: 'Площадь хорошо освещена и вечером остаётся оживлённой благодаря мэрии и транспорту; обычные риски — типично городские.',
        sections: [
          {
            h: 'Освещение и атмосфера',
            p: [
              'Площадь и окрестные улицы освещены, поэтому ориентироваться в темноте легко.',
              'Вечером на площади людно и есть движение, что добавляет ощущения безопасности.',
            ],
          },
          {
            h: 'Безопасность',
            p: [
              'Как в любом центре, следите за вещами и избегайте пустых улиц ночью.',
              'Узкие улицы Старого Тбилиси вечером тише — идите по освещённым улицам, а не по переулкам.',
            ],
          },
          {
            h: 'Как вернуться',
            p: [
              'Метро работает до позднего вечера, но глубокой ночью лучше взять такси.',
              'Приложения такси показывают цену заранее — это спокойнее ночью.',
            ],
          },
        ],
        faq: [
          { q: 'Безопасна ли площадь ночью?', a: 'Она освещена и в центре; избегайте пустых улиц и следите за вещами.' },
          { q: 'Работает ли метро ночью?', a: 'Метро работает до позднего вечера; поздно ночью удобнее такси.' },
          { q: 'Стоит ли идти ночью?', a: 'Да — освещённая площадь вечером выглядит иначе.' },
        ],
      },
    },
  },
];

export default reach;
