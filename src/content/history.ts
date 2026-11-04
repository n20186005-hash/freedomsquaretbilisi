/**
 * კლასტერი „ისტორია და მნიშვნელობა“ (history) — 8 გვერდი.
 *
 * თითოეული გვერდი შეიცავს სამივე ენის ტექსტს (ka / en / ru) და
 * ეყრდნობა მხოლოდ გადამოწმებულ ფაქტებს: სახელების ცვლილება,
 * საბჭოთა პერიოდი, ვარდების რევოლუცია და მონუმენტის დეტალები.
 */
import type { PageDef } from './types';

const history: PageDef[] = [
  {
    slug: 'history',
    cluster: 'history',
    related: ['freedom-monument', 'former-names', 'soviet-era', 'architecture'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედნის ისტორია — მთავარი ფაქტები',
        description:
          'თავისუფლების მოედნის ისტორია: სახელის ცვლილებები 1828 წლიდან, საბჭოთა პერიოდი, 2003 წლის ვარდების რევოლუცია და 2006 წელს აღმართული თავისუფლების მონუმენტი.',
        h1: 'რა ისტორია აქვს თავისუფლების მოედანს?',
        kicker: 'ისტორიის მიმოხილვა',
        lede: 'თავისუფლების მოედანი თბილისის მთავარი საზეიმო და საპროტესტო სივრცეა — მან რამდენჯერმე შეიცვალა სახელი და 2003 წელს ვარდების რევოლუციის ცენტრი გახდა.',
        sections: [
          {
            h: 'სად მდებარეობს და რას წარმოადგენს',
            p: [
              'მოედანი <strong>რუსთაველის გამზირის სამხრეთ ბოლოშია</strong>, სადაც გამზირი ძველ თბილისს უერთდება. მოედანს თბილისის მერია უყურებს.',
              'ისტორიულად ეს ადგილი ქალაქის მთავარი შეკრების წერტილი იყო — აქ იმართებოდა საზეიმო ღონისძიებები და აქ იწყებოდა მასობრივი პროტესტებიც.',
            ],
          },
          {
            h: 'სახელების ცვლილება',
            p: [
              '1828 წელს მოედანს გრაფ ივან პასკევიჩ-ერივანსკის სახელი მიენიჭა. 1918 წელს მას თავისუფლების მოედანი ეწოდა, 1938 წელს — ბერიას მოედანი, 1953 წელს კი ლენინის მოედანი.',
              '1990/1991 წლებში მოედანს კვლავ თავისუფლების სახელი დაუბრუნდა.',
            ],
            ul: [
              '1828 — პასკევიჩ-ერივანსკის მოედანი',
              '1918 — თავისუფლების მოედანი',
              '1938 — ბერიას მოედანი',
              '1953 — ლენინის მოედანი',
            ],
          },
          {
            h: 'მოედანი დღეს',
            p: [
              'დღეს მოედნის ცენტრში 2006 წელს აღმართული თავისუფლების მონუმენტი დგას — გრანიტის სვეტი წმინდა გიორგის ქანდაკებით.',
              'მოედანზე გამოდის მეტროს სადგური „თავისუფლების მოედანი“, ამიტომ ის ქალაქის ერთ-ერთი ყველაზე ხელმისაწვდომი ადგილია.',
            ],
          },
        ],
        faq: [
          { q: 'სად მდებარეობს თავისუფლების მოედანი?', a: 'რუსთაველის გამზირის სამხრეთ ბოლოში, ძველი თბილისის დასაწყისთან.' },
          { q: 'რამდენჯერ შეიცვალა მოედნის სახელი?', a: 'ოთხჯერ: პასკევიჩ-ერივანსკის, თავისუფლების, ბერიას და ლენინის სახელები.' },
          { q: 'როდის აღმართეს თავისუფლების მონუმენტი?', a: '2006 წლის 23 ნოემბერს.' },
          { q: 'რა მოხდა მოედანზე 2003 წელს?', a: 'ვარდების რევოლუციის დროს აქ მასობრივი პროტესტები გაიმართა.' },
        ],
      },
      en: {
        title: 'History of Freedom Square in Tbilisi',
        description:
          'The history of Freedom Square in Tbilisi: how its name changed from 1828, the Soviet era, the 2003 Rose Revolution and the monument unveiled in 2006.',
        h1: 'What is the history of Freedom Square?',
        kicker: 'History overview',
        lede: 'Freedom Square is Tbilisi’s main space for both ceremonies and protests — it changed names several times and became the centre of the 2003 Rose Revolution.',
        sections: [
          {
            h: 'Where it is and what it is',
            p: [
              'The square lies at the <strong>southern end of Rustaveli Avenue</strong>, where the avenue meets Old Tbilisi. Tbilisi City Hall faces the square.',
              'Historically this was the city’s main gathering point — official ceremonies took place here, and mass protests often started here too.',
            ],
          },
          {
            h: 'How the name changed',
            p: [
              'In 1828 the square was named after Count Ivan Paskevich-Erivansky. In 1918 it was renamed Freedom Square, in 1938 Beria Square, and in 1953 Lenin Square.',
              'In 1990/1991 the name Freedom Square was restored.',
            ],
            ul: [
              '1828 — Paskevich-Erivansky Square',
              '1918 — Freedom Square',
              '1938 — Beria Square',
              '1953 — Lenin Square',
            ],
          },
          {
            h: 'The square today',
            p: [
              'Today the middle of the square is occupied by the Freedom Monument, unveiled in 2006 — a granite column topped by a statue of St George.',
              'Liberty Square metro station opens onto the square, making it one of the most accessible places in the city.',
            ],
          },
        ],
        faq: [
          { q: 'Where is Freedom Square?', a: 'At the southern end of Rustaveli Avenue, where the avenue meets Old Tbilisi.' },
          { q: 'How many times did the square change its name?', a: 'Four names: Paskevich-Erivansky, Freedom, Beria and Lenin.' },
          { q: 'When was the Freedom Monument erected?', a: 'On 23 November 2006.' },
          { q: 'What happened at the square in 2003?', a: 'Mass protests of the Rose Revolution were held here.' },
        ],
      },
      ru: {
        title: 'История Площади Свободы в Тбилиси',
        description:
          'История Площади Свободы в Тбилиси: смена названий с 1828 года, советский период, Революция роз 2003 года и монумент, открытый в 2006 году.',
        h1: 'Какова история Площади Свободы?',
        kicker: 'Обзор истории',
        lede: 'Площадь Свободы — главная церемониальная и протестная площадка Тбилиси: она несколько раз меняла название и стала центром Революции роз в 2003 году.',
        sections: [
          {
            h: 'Где она находится и чем является',
            p: [
              'Площадь расположена в <strong>южном конце проспекта Руставели</strong>, там где проспект переходит в Старый Тбилиси. На площадь выходит мэрия Тбилиси.',
              'Исторически это было главное место сбора в городе — здесь проходили официальные церемонии и отсюда же часто начинались массовые протесты.',
            ],
          },
          {
            h: 'Как менялось название',
            p: [
              'В 1828 году площадь назвали в честь графа Ивана Паскевича-Эриванского. В 1918 году её переименовали в Площадь Свободы, в 1938-м — в Площадь Берия, а в 1953-м — в Площадь Ленина.',
              'В 1990/1991 годах площади вернули название Площадь Свободы.',
            ],
            ul: [
              '1828 — Площадь Паскевича-Эриванского',
              '1918 — Площадь Свободы',
              '1938 — Площадь Берия',
              '1953 — Площадь Ленина',
            ],
          },
          {
            h: 'Площадь сегодня',
            p: [
              'Сегодня в центре площади стоит Монумент Свободы, открытый в 2006 году — гранитная колонна со статуей святого Георгия.',
              'На площадь выходит станция метро «Площадь Свободы», поэтому это одно из самых доступных мест города.',
            ],
          },
        ],
        faq: [
          { q: 'Где находится Площадь Свободы?', a: 'В южном конце проспекта Руставели, у начала Старого Тбилиси.' },
          { q: 'Сколько раз площадь меняла название?', a: 'Четыре названия: Паскевича-Эриванского, Свободы, Берия и Ленина.' },
          { q: 'Когда установили Монумент Свободы?', a: '23 ноября 2006 года.' },
          { q: 'Что произошло на площади в 2003 году?', a: 'Здесь проходили массовые протесты Революции роз.' },
        ],
      },
    },
  },
  {
    slug: 'freedom-monument',
    cluster: 'history',
    related: ['history', 'tsereteli-monument', 'architecture', 'rose-revolution'],
    copy: {
      ka: {
        title: 'თავისუფლების მონუმენტი — წმინდა გიორგის სვეტი',
        description:
          'თავისუფლების მონუმენტი თბილისში: 35 მეტრიანი გრანიტის სვეტი წმინდა გიორგის ქანდაკებით, რომელიც 2006 წლის 23 ნოემბერს გაიხსნა.',
        h1: 'რა არის თავისუფლების მონუმენტი?',
        kicker: 'მონუმენტი',
        lede: 'თავისუფლების მონუმენტი 35 მეტრის სიმაღლის გრანიტის სვეტია, რომლის თავზე 5.6 მეტრიანი მოოქრული ბრინჯაოს წმინდა გიორგი დგას. ის 2006 წლის 23 ნოემბერს გაიხსნა.',
        sections: [
          {
            h: 'რას წარმოადგენს მონუმენტი',
            p: [
              'მონუმენტი მოედნის ცენტრში, მაღალ კვარცხლბეკზე დგას. ის გრანიტის სვეტია, რომლის თავზე წმინდა გიორგი გველეშაპს კლავს.',
              'ქანდაკება მოოქრული ბრინჯაოსგანაა და სიმაღლით <strong>5.6 მეტრია</strong>, სვეტი კი <strong>35 მეტრია</strong>.',
            ],
            ul: [
              'სვეტი: 35 მეტრი, გრანიტი',
              'ქანდაკება: 5.6 მეტრი, მოოქრული ბრინჯაო',
              'ავტორი: ზურაბ წერეთელი',
              'გახსნა: 2006 წლის 23 ნოემბერი',
            ],
          },
          {
            h: 'სიმბოლიკა',
            p: [
              'წმინდა გიორგი საქართველოს ერთ-ერთი ყველაზე პატივსაცემი წმინდანია, ამიტომ მისი ფიგურა თავისუფლებისა და გამარჯვების სიმბოლოდ აღიქმება.',
              'მოოქრული ბრინჯაო მზის შუქზე კაშკაშებს და მონუმენტი მოედნის მთავარ ვიზუალურ ორიენტირად რჩება.',
            ],
          },
          {
            h: 'როგორ ვნახოთ',
            p: [
              'მონუმენტი მოედნის ცენტრში, მეტროს სადგურიდან რამდენიმე ნაბიჯშია, ამიტომ მას ვერ გამოტოვებთ.',
              'საუკეთესო ხედი იხსნება რუსთაველის გამზირიდან მოედნისკენ მოსიარულეებისთვის.',
            ],
          },
        ],
        faq: [
          { q: 'რა სიმაღლისაა თავისუფლების მონუმენტი?', a: 'სვეტი 35 მეტრია, წმინდა გიორგის ქანდაკება კი 5.6 მეტრი.' },
          { q: 'რისგანაა დამზადებული ქანდაკება?', a: 'მოოქრული ბრინჯაოსგან.' },
          { q: 'როდის გაიხსნა მონუმენტი?', a: '2006 წლის 23 ნოემბერს.' },
          { q: 'ვინ არის გამოსახული მონუმენტზე?', a: 'წმინდა გიორგი, რომელიც გველეშაპს კლავს.' },
        ],
      },
      en: {
        title: 'Freedom Monument Tbilisi: St George Column',
        description:
          'The Freedom Monument in Tbilisi: a 35 m granite column topped by a 5.6 m gilded bronze statue of St George, unveiled on 23 November 2006.',
        h1: 'What is the Freedom Monument?',
        kicker: 'The monument',
        lede: 'The Freedom Monument is a 35 m granite column topped by a 5.6 m gilded bronze statue of St George slaying the dragon. It was unveiled on 23 November 2006.',
        sections: [
          {
            h: 'What the monument is',
            p: [
              'The monument stands on a tall pedestal in the middle of the square. It is a granite column crowned by St George killing the dragon.',
              'The statue is cast in gilded bronze and is <strong>5.6 m tall</strong>, while the column itself reaches <strong>35 m</strong>.',
            ],
            ul: [
              'Column: 35 m, granite',
              'Statue: 5.6 m, gilded bronze',
              'Sculptor: Zurab Tsereteli',
              'Unveiled: 23 November 2006',
            ],
          },
          {
            h: 'Symbolism',
            p: [
              'St George is one of the most venerated saints in Georgia, so his figure is read as a symbol of freedom and victory.',
              'The gilded bronze catches the sunlight and makes the monument the square’s main visual landmark.',
            ],
          },
          {
            h: 'How to see it',
            p: [
              'The monument stands in the centre of the square, a few steps from the metro exit, so it is impossible to miss.',
              'The best view opens up as you walk down Rustaveli Avenue towards the square.',
            ],
          },
        ],
        faq: [
          { q: 'How tall is the Freedom Monument?', a: 'The column is 35 m tall and the statue of St George is 5.6 m.' },
          { q: 'What is the statue made of?', a: 'Gilded bronze.' },
          { q: 'When was the monument unveiled?', a: 'On 23 November 2006.' },
          { q: 'Who is depicted on the monument?', a: 'St George, slaying the dragon.' },
        ],
      },
      ru: {
        title: 'Монумент Свободы в Тбилиси: колонна святого Георгия',
        description:
          'Монумент Свободы в Тбилиси: 35-метровая гранитная колонна со статуей святого Георгия высотой 5,6 м из позолоченной бронзы, открытая 23 ноября 2006 года.',
        h1: 'Что такое Монумент Свободы?',
        kicker: 'Монумент',
        lede: 'Монумент Свободы — это гранитная колонна высотой 35 м, увенчанная статуей святого Георгия высотой 5,6 м из позолоченной бронзы. Его открыли 23 ноября 2006 года.',
        sections: [
          {
            h: 'Что представляет собой монумент',
            p: [
              'Монумент стоит на высоком постаменте в центре площади. Это гранитная колонна, увенчанная святым Георгием, поражающим дракона.',
              'Статуя выполнена из позолоченной бронзы и имеет высоту <strong>5,6 м</strong>, а сама колонна достигает <strong>35 м</strong>.',
            ],
            ul: [
              'Колонна: 35 м, гранит',
              'Статуя: 5,6 м, позолоченная бронза',
              'Автор: Зураб Церетели',
              'Открытие: 23 ноября 2006 года',
            ],
          },
          {
            h: 'Символика',
            p: [
              'Святой Георгий — один из самых почитаемых святых в Грузии, поэтому его фигура воспринимается как символ свободы и победы.',
              'Позолоченная бронза блестит на солнце, и монумент остаётся главным визуальным ориентиром площади.',
            ],
          },
          {
            h: 'Как его увидеть',
            p: [
              'Монумент стоит в центре площади, в нескольких шагах от выхода метро, поэтому его невозможно пропустить.',
              'Лучший вид открывается, когда идёшь по проспекту Руставели в сторону площади.',
            ],
          },
        ],
        faq: [
          { q: 'Какова высота Монумента Свободы?', a: 'Колонна — 35 м, статуя святого Георгия — 5,6 м.' },
          { q: 'Из чего сделана статуя?', a: 'Из позолоченной бронзы.' },
          { q: 'Когда открыли монумент?', a: '23 ноября 2006 года.' },
          { q: 'Кто изображён на монументе?', a: 'Святой Георгий, поражающий дракона.' },
        ],
      },
    },
  },
  {
    slug: 'lenin-square',
    cluster: 'history',
    related: ['former-names', 'soviet-era', 'history', 'rose-revolution'],
    copy: {
      ka: {
        title: 'ლენინის მოედანი — სახელი და პერიოდი',
        description:
          'ლენინის მოედანი: რატომ ეწოდა თავისუფლების მოედანს ლენინის სახელი 1953 წელს, რას ნიშნავდა ეს და როდის დაუბრუნდა მოედანს ძველი სახელი.',
        h1: 'რატომ ერქვა მოედანს ლენინის მოედანი?',
        kicker: 'ლენინის მოედანი',
        lede: '1953 წლიდან მოედანს ლენინის სახელი ერქვა; საბჭოთა პერიოდის ბოლოს, 1990/1991 წლებში, მას კვლავ თავისუფლების მოედანი დაუბრუნდა.',
        sections: [
          {
            h: 'სახელი 1953 წლიდან',
            p: [
              '1953 წლის შემდეგ მოედანს ლენინის მოედანი ეწოდა. მანამდე, 1938 წლიდან, ის ბერიას მოედნის სახელს ატარებდა.',
              'ლენინის სახელი მოედანს <strong>საბჭოთა კავშირის პერიოდში</strong>, სახელმწიფო იდეოლოგიის ნაწილად მიენიჭა.',
            ],
            ul: [
              '1938 — ბერიას მოედანი',
              '1953 — ლენინის მოედანი',
              '1990/1991 — კვლავ თავისუფლების მოედანი',
            ],
          },
          {
            h: 'რა ხდებოდა მოედანზე',
            p: [
              'საბჭოთა წლებში მოედანი საზეიმო აღლუმებისა და სახალხო ღონისძიებების ადგილი იყო.',
              'მოედანზე მეტროს სადგურიც ფუნქციონირებდა: ის 1967 წლის 6 ნოემბერს გაიხსნა და მოგვიანებით, 2006 წელს განახლდა.',
            ],
          },
          {
            h: 'სახელის შეცვლა',
            p: [
              'საბჭოთა კავშირის დაშლის წლებში, 1990/1991 წლებში, მოედანს კვლავ თავისუფლების სახელი დაუბრუნდა.',
              'დღეს ლენინის მოედნის სახელი მხოლოდ ისტორიულ ცნობებში გვხვდება.',
            ],
          },
        ],
        faq: [
          { q: 'როდის ერქვა მოედანს ლენინის მოედანი?', a: '1953 წლიდან 1990/1991 წლებამდე.' },
          { q: 'რა ერქვა მოედანს ლენინამდე?', a: '1938 წლიდან ბერიას მოედანი.' },
          { q: 'როდის დაუბრუნდა ძველი სახელი?', a: '1990/1991 წლებში — კვლავ თავისუფლების მოედანი.' },
        ],
      },
      en: {
        title: 'Lenin Square: The Square’s Soviet Name',
        description:
          'Lenin Square: why Freedom Square was called Lenin Square from 1953, what the name meant in the Soviet era and when the old name was restored.',
        h1: 'Why was the square called Lenin Square?',
        kicker: 'Lenin Square',
        lede: 'From 1953 the square was named after Lenin. At the end of the Soviet period, in 1990/1991, the name Freedom Square was restored.',
        sections: [
          {
            h: 'The name from 1953',
            p: [
              'In 1953 the square was renamed Lenin Square. Before that, from 1938, it had carried the name Beria Square.',
              'The Lenin name was given as part of <strong>Soviet state ideology</strong> during the USSR period.',
            ],
            ul: [
              '1938 — Beria Square',
              '1953 — Lenin Square',
              '1990/1991 — Freedom Square again',
            ],
          },
          {
            h: 'What happened on the square',
            p: [
              'In Soviet years the square hosted official parades and public events.',
              'A metro station also operated here: it opened on 6 November 1967 and was later renovated in 2006.',
            ],
          },
          {
            h: 'The change of name',
            p: [
              'In the years of the break-up of the Soviet Union, in 1990/1991, the square was again given the name Freedom Square.',
              'Today “Lenin Square” survives only in historical records.',
            ],
          },
        ],
        faq: [
          { q: 'When was the square called Lenin Square?', a: 'From 1953 until 1990/1991.' },
          { q: 'What was the square called before Lenin?', a: 'Beria Square, from 1938.' },
          { q: 'When was the old name restored?', a: 'In 1990/1991, when it became Freedom Square again.' },
        ],
      },
      ru: {
        title: 'Площадь Ленина: советское название площади',
        description:
          'Площадь Ленина: почему Площадь Свободы называлась так с 1953 года, что означало это имя в советскую эпоху и когда вернули прежнее название.',
        h1: 'Почему площадь называлась Площадью Ленина?',
        kicker: 'Площадь Ленина',
        lede: 'С 1953 года площадь носила имя Ленина. В конце советского периода, в 1990/1991 годах, ей вернули название Площадь Свободы.',
        sections: [
          {
            h: 'Название с 1953 года',
            p: [
              'В 1953 году площадь переименовали в Площадь Ленина. До этого, с 1938 года, она носила название Площадь Берия.',
              'Имя Ленина было присвоено в рамках <strong>советской государственной идеологии</strong>.',
            ],
            ul: [
              '1938 — Площадь Берия',
              '1953 — Площадь Ленина',
              '1990/1991 — снова Площадь Свободы',
            ],
          },
          {
            h: 'Что происходило на площади',
            p: [
              'В советские годы на площади проходили официальные парады и массовые мероприятия.',
              'Здесь же работала станция метро: она открылась 6 ноября 1967 года и позже была обновлена в 2006 году.',
            ],
          },
          {
            h: 'Смена названия',
            p: [
              'В годы распада Советского Союза, в 1990/1991 годах, площади снова вернули название Площадь Свободы.',
              'Сегодня название «Площадь Ленина» встречается только в исторических источниках.',
            ],
          },
        ],
        faq: [
          { q: 'Когда площадь называлась Площадью Ленина?', a: 'С 1953 года до 1990/1991 года.' },
          { q: 'Как называлась площадь до Ленина?', a: 'Площадь Берия, с 1938 года.' },
          { q: 'Когда вернули прежнее название?', a: 'В 1990/1991 годах — снова Площадь Свободы.' },
        ],
      },
    },
  },
  {
    slug: 'former-names',
    cluster: 'history',
    related: ['lenin-square', 'soviet-era', 'history', 'freedom-monument'],
    copy: {
      ka: {
        title: 'მოედნის ძველი სახელები და გადარქმევები',
        description:
          'თავისუფლების მოედნის ყველა ძველი სახელი: 1828 წლიდან დღემდე — პასკევიჩ-ერივანსკის, ბერიასა და ლენინის მოედნის გადარქმევების ისტორია.',
        h1: 'რა სახელები ჰქონდა მოედანს ადრე?',
        kicker: 'ძველი სახელები',
        lede: 'მოედანს ისტორიის განმავლობაში ოთხი სხვადასხვა სახელი ჰქონდა: პასკევიჩ-ერივანსკის (1828), თავისუფლების (1918), ბერიას (1938) და ლენინის (1953); 1990/1991 წლებში დაუბრუნდა თავისუფლების სახელი.',
        sections: [
          {
            h: 'სახელების ქრონოლოგია',
            p: [
              '1828 წელს მოედანს გრაფ ივან პასკევიჩ-ერივანსკის სახელი მიენიჭა.',
              '1918 წელს მას თავისუფლების მოედანი ეწოდა, 1938 წელს — ბერიას მოედანი, ხოლო 1953 წელს — ლენინის მოედანი.',
            ],
            ul: [
              '1828 — პასკევიჩ-ერივანსკის მოედანი',
              '1918 — თავისუფლების მოედანი',
              '1938 — ბერიას მოედანი',
              '1953 — ლენინის მოედანი',
            ],
          },
          {
            h: 'რას ნიშნავდა გადარქმევები',
            p: [
              'თითოეული გადარქმევა იმ პერიოდის პოლიტიკურ ცვლილებებს უკავშირდებოდა: ჯერ იმპერიულ, შემდეგ საბჭოთა ხელისუფლებას.',
              'სახელის დაბრუნება 1990/1991 წლებში დამოუკიდებლობის აღდგენის პროცესს დაემთხვა.',
            ],
          },
          {
            h: 'სახელი დღეს',
            p: [
              'დღეს მოედანს თავისუფლების მოედანი ჰქვია. ინგლისურად მას Freedom Square ან Liberty Square უწოდებენ.',
              'ქართულად სახელი „თავისუფლების მოედანი“ იწერება <strong>მხედრული ანბანით</strong>.',
            ],
          },
        ],
        faq: [
          { q: 'რა ჰქვია მოედანს დღეს?', a: 'თავისუფლების მოედანი (ინგლისურად Freedom Square).' },
          { q: 'რამდენი ძველი სახელი აქვს მოედანს?', a: 'სამი: პასკევიჩ-ერივანსკის, ბერიას და ლენინის.' },
          { q: 'როდის დაუბრუნდა თავისუფლების სახელი?', a: '1990/1991 წლებში.' },
          { q: 'რომელ წელს ეწოდა მოედანს პირველად თავისუფლების სახელი?', a: '1918 წელს.' },
        ],
      },
      en: {
        title: 'Freedom Square’s Former Names & Renamings',
        description:
          'Every former name of Freedom Square in Tbilisi: Paskevich-Erivansky, Beria and Lenin Square, and how the square was renamed between 1828 and today.',
        h1: 'What names did the square have before?',
        kicker: 'Former names',
        lede: 'The square has had four different names over time: Paskevich-Erivansky (1828), Freedom (1918), Beria (1938) and Lenin (1953); in 1990/1991 the name Freedom Square was restored.',
        sections: [
          {
            h: 'Timeline of names',
            p: [
              'In 1828 the square was named after Count Ivan Paskevich-Erivansky.',
              'In 1918 it was renamed Freedom Square, in 1938 Beria Square, and in 1953 Lenin Square.',
            ],
            ul: [
              '1828 — Paskevich-Erivansky Square',
              '1918 — Freedom Square',
              '1938 — Beria Square',
              '1953 — Lenin Square',
            ],
          },
          {
            h: 'What the renamings reflected',
            p: [
              'Each renaming followed the political changes of its time: first imperial rule, then Soviet power.',
              'The return of the name in 1990/1991 coincided with the process of regaining independence.',
            ],
          },
          {
            h: 'The name today',
            p: [
              'Today the square is called Freedom Square. In English it is also known as Liberty Square.',
              'The Georgian name, თავისუფლების მოედანი, is written in the <strong>Mkhedruli script</strong>.',
            ],
          },
        ],
        faq: [
          { q: 'What is the square called today?', a: 'Freedom Square (also Liberty Square).' },
          { q: 'How many former names did it have?', a: 'Three: Paskevich-Erivansky, Beria and Lenin.' },
          { q: 'When was the name Freedom Square restored?', a: 'In 1990/1991.' },
          { q: 'When was it first named Freedom Square?', a: 'In 1918.' },
        ],
      },
      ru: {
        title: 'Прежние названия Площади Свободы',
        description:
          'Все прежние названия Площади Свободы в Тбилиси: Паскевича-Эриванского, Берия и Ленина, и как площадь переименовывали с 1828 года до наших дней.',
        h1: 'Какие названия были у площади раньше?',
        kicker: 'Прежние названия',
        lede: 'За свою историю площадь носила четыре разных названия: Паскевича-Эриванского (1828), Свободы (1918), Берия (1938) и Ленина (1953); в 1990/1991 годах вернули название Площадь Свободы.',
        sections: [
          {
            h: 'Хронология названий',
            p: [
              'В 1828 году площадь назвали в честь графа Ивана Паскевича-Эриванского.',
              'В 1918 году её переименовали в Площадь Свободы, в 1938-м — в Площадь Берия, а в 1953-м — в Площадь Ленина.',
            ],
            ul: [
              '1828 — Площадь Паскевича-Эриванского',
              '1918 — Площадь Свободы',
              '1938 — Площадь Берия',
              '1953 — Площадь Ленина',
            ],
          },
          {
            h: 'Что отражали переименования',
            p: [
              'Каждое переименование следовало за политическими переменами своего времени: сначала имперская власть, затем советская.',
              'Возвращение названия в 1990/1991 годах совпало с процессом восстановления независимости.',
            ],
          },
          {
            h: 'Название сегодня',
            p: [
              'Сегодня площадь называется Площадью Свободы. По-английски её также называют Liberty Square.',
              'Грузинское название, თავისუფლების მოედანი, записывается <strong>грузинским письмом мхедрули</strong>.',
            ],
          },
        ],
        faq: [
          { q: 'Как площадь называется сегодня?', a: 'Площадь Свободы (также Liberty Square).' },
          { q: 'Сколько прежних названий было у площади?', a: 'Три: Паскевича-Эриванского, Берия и Ленина.' },
          { q: 'Когда вернули название Площадь Свободы?', a: 'В 1990/1991 годах.' },
          { q: 'Когда площадь впервые назвали Площадью Свободы?', a: 'В 1918 году.' },
        ],
      },
    },
  },
  {
    slug: 'rose-revolution',
    cluster: 'history',
    related: ['history', 'soviet-era', 'former-names', 'freedom-monument'],
    copy: {
      ka: {
        title: 'ვარდების რევოლუცია და თავისუფლების მოედანი',
        description:
          '2003 წლის ვარდების რევოლუცია: მასობრივი პროტესტი თავისუფლების მოედანზე და პარლამენტთან, შევარდნაძის გადადგომა და სააკაშვილის ხელისუფლებაში მოსვლა.',
        h1: 'რა მოხდა თავისუფლების მოედანზე 2003 წელს?',
        kicker: 'ვარდების რევოლუცია',
        lede: '2003 წლის ნოემბერში, სადავო საპარლამენტო არჩევნების შემდეგ, თავისუფლების მოედანზე მასობრივი პროტესტი გაიმართა; პრეზიდენტი ედუარდ შევარდნაძე გადადგა და ხელისუფლებაში მიხეილ სააკაშვილი მოვიდა.',
        sections: [
          {
            h: 'რა მოხდა',
            p: [
              '2003 წლის ნოემბერში სადავო საპარლამენტო არჩევნების შემდეგ ქვეყანაში მასობრივი პროტესტი დაიწყო.',
              'პროტესტის ცენტრი <strong>თავისუფლების მოედანი</strong> და რუსთაველის გამზირზე, პარლამენტის მიმდებარე ტერიტორია იყო.',
            ],
          },
          {
            h: 'შედეგი',
            p: [
              'პრეზიდენტი ედუარდ შევარდნაძე გადადგა, ხოლო ხელისუფლებაში მიხეილ სააკაშვილი მოვიდა.',
              'მოვლენებმა სახელი „ვარდების რევოლუცია“ მიიღო და მას შემდეგ მოედანი ხშირად პოლიტიკური შეკრებების ადგილად რჩება.',
            ],
          },
          {
            h: 'მოედანი დღეს',
            p: [
              'დღეს მოედანი ჩვეულებრივი სატრანსპორტო და საზეიმო სივრცეა, მაგრამ ის კვლავ რჩება ქალაქის მთავარ საჯარო შეკრების ადგილად.',
              'მოედნის ცენტრში მდგარი თავისუფლების მონუმენტი 2006 წელს გაიხსნა.',
            ],
          },
        ],
        faq: [
          { q: 'როდის მოხდა ვარდების რევოლუცია?', a: '2003 წლის ნოემბერში.' },
          { q: 'სად მიმდინარეობდა პროტესტი?', a: 'თავისუფლების მოედანზე და პარლამენტთან, რუსთაველის გამზირზე.' },
          { q: 'ვინ გადადგა?', a: 'პრეზიდენტი ედუარდ შევარდნაძე.' },
          { q: 'ვინ მოვიდა ხელისუფლებაში?', a: 'მიხეილ სააკაშვილი.' },
        ],
      },
      en: {
        title: 'Rose Revolution 2003 at Freedom Square',
        description:
          'The 2003 Rose Revolution: mass protests on Freedom Square and near Parliament, the resignation of Eduard Shevardnadze and Mikheil Saakashvili’s rise to power.',
        h1: 'What happened at Freedom Square in 2003?',
        kicker: 'Rose Revolution',
        lede: 'In November 2003 mass protests followed disputed parliamentary elections; President Eduard Shevardnadze resigned and Mikheil Saakashvili came to power.',
        sections: [
          {
            h: 'What happened',
            p: [
              'In November 2003 mass protests broke out across the country after disputed parliamentary elections.',
              'The protests centred on <strong>Freedom Square</strong> and on the area around Parliament on Rustaveli Avenue.',
            ],
          },
          {
            h: 'The outcome',
            p: [
              'President Eduard Shevardnadze resigned, and Mikheil Saakashvili came to power.',
              'The events became known as the Rose Revolution, and the square has remained a frequent site of political gatherings since.',
            ],
          },
          {
            h: 'The square today',
            p: [
              'Today the square is an ordinary transport and ceremonial space, but it remains the city’s main public gathering point.',
              'The Freedom Monument at its centre was unveiled in 2006.',
            ],
          },
        ],
        faq: [
          { q: 'When did the Rose Revolution happen?', a: 'In November 2003.' },
          { q: 'Where were the protests?', a: 'On Freedom Square and near Parliament on Rustaveli Avenue.' },
          { q: 'Who resigned?', a: 'President Eduard Shevardnadze.' },
          { q: 'Who came to power?', a: 'Mikheil Saakashvili.' },
        ],
      },
      ru: {
        title: 'Революция роз 2003 года на Площади Свободы',
        description:
          'Революция роз 2003 года: массовые протесты на Площади Свободы и у парламента, отставка Эдуарда Шеварднадзе и приход к власти Михаила Саакашвили.',
        h1: 'Что произошло на Площади Свободы в 2003 году?',
        kicker: 'Революция роз',
        lede: 'В ноябре 2003 года после спорных парламентских выборов вспыхнули массовые протесты; президент Эдуард Шеварднадзе ушёл в отставку, а к власти пришёл Михаил Саакашвили.',
        sections: [
          {
            h: 'Что произошло',
            p: [
              'В ноябре 2003 года после спорных парламентских выборов по всей стране начались массовые протесты.',
              'Центром протестов стали <strong>Площадь Свободы</strong> и территория у парламента на проспекте Руставели.',
            ],
          },
          {
            h: 'Результат',
            p: [
              'Президент Эдуард Шеварднадзе ушёл в отставку, а к власти пришёл Михаил Саакашвили.',
              'События получили название «Революция роз», и с тех пор площадь остаётся частым местом политических собраний.',
            ],
          },
          {
            h: 'Площадь сегодня',
            p: [
              'Сегодня площадь — обычное транспортное и церемониальное пространство, но она остаётся главным местом публичных собраний города.',
              'Монумент Свободы в её центре был открыт в 2006 году.',
            ],
          },
        ],
        faq: [
          { q: 'Когда произошла Революция роз?', a: 'В ноябре 2003 года.' },
          { q: 'Где проходили протесты?', a: 'На Площади Свободы и у парламента на проспекте Руставели.' },
          { q: 'Кто ушёл в отставку?', a: 'Президент Эдуард Шеварднадзе.' },
          { q: 'Кто пришёл к власти?', a: 'Михаил Саакашвили.' },
        ],
      },
    },
  },
  {
    slug: 'tsereteli-monument',
    cluster: 'history',
    related: ['freedom-monument', 'history', 'architecture', 'soviet-era'],
    copy: {
      ka: {
        title: 'ზურაბ წერეთელი — თავისუფლების მონუმენტის ავტორი',
        description:
          'ზურაბ წერეთელი — თავისუფლების მონუმენტის ავტორი: 35 მეტრიანი გრანიტის სვეტი წმინდა გიორგის მოოქრული ქანდაკებით, რომელიც 2006 წელს გაიხსნა.',
        h1: 'ვინ შექმნა თავისუფლების მონუმენტი?',
        kicker: 'ზურაბ წერეთელი',
        lede: 'თავისუფლების მონუმენტის ავტორი ქართველი მოქანდაკე ზურაბ წერეთელია. მონუმენტი 2006 წლის 23 ნოემბერს გაიხსნა.',
        sections: [
          {
            h: 'ავტორი',
            p: [
              'თავისუფლების მონუმენტი შექმნა ქართველმა მოქანდაკემ <strong>ზურაბ წერეთელმა</strong>.',
              'მანვე შეასრულა მონუმენტის ცენტრალური ფიგურა — წმინდა გიორგი გველეშაპის მკვლელი, რომელიც მოოქრული ბრინჯაოსგანაა და 5.6 მეტრია.',
            ],
          },
          {
            h: 'მონუმენტის აღწერა',
            p: [
              'მონუმენტი მოედნის ცენტრში დგას და 35 მეტრის სიმაღლის გრანიტის სვეტს წარმოადგენს.',
              'სვეტის თავზე განთავსებულია წმინდა გიორგის ქანდაკება, რომელიც მოედნის მთავარი ორიენტირია.',
            ],
            ul: [
              'ავტორი: ზურაბ წერეთელი',
              'სვეტი: 35 მეტრი, გრანიტი',
              'ქანდაკება: 5.6 მეტრი, მოოქრული ბრინჯაო',
              'გახსნა: 23 ნოემბერი, 2006',
            ],
          },
          {
            h: 'როგორ ვუყუროთ',
            p: [
              'მონუმენტი უნდა ნახოთ ორივე მხრიდან — ფიგურა მოოქრული ბრინჯაოსგანაა და დღის განმავლობაში სხვადასხვანაირად ბრწყინავს.',
              'უახლოესი მეტროს სადგურია „თავისუფლების მოედანი“, რომელიც პირდაპირ მოედანზე გამოდის.',
            ],
          },
        ],
        faq: [
          { q: 'ვინ შექმნა თავისუფლების მონუმენტი?', a: 'მოქანდაკე ზურაბ წერეთელი.' },
          { q: 'როდის გაიხსნა მონუმენტი?', a: '2006 წლის 23 ნოემბერს.' },
          { q: 'რა არის გამოსახული მონუმენტზე?', a: 'წმინდა გიორგი გველეშაპის მკვლელი.' },
          { q: 'რა მასალაა გამოყენებული?', a: 'გრანიტის სვეტი და მოოქრული ბრინჯაოს ქანდაკება.' },
        ],
      },
      en: {
        title: 'Zurab Tsereteli & the Freedom Monument',
        description:
          'Zurab Tsereteli sculpted the Freedom Monument in Tbilisi: a 35 m granite column topped by a gilded bronze statue of St George, unveiled in November 2006.',
        h1: 'Who created the Freedom Monument?',
        kicker: 'Zurab Tsereteli',
        lede: 'The Freedom Monument was created by the Georgian sculptor Zurab Tsereteli. It was unveiled on 23 November 2006.',
        sections: [
          {
            h: 'The sculptor',
            p: [
              'The Freedom Monument was made by the Georgian sculptor <strong>Zurab Tsereteli</strong>.',
              'He also created the monument’s central figure — St George slaying the dragon, cast in gilded bronze and 5.6 m tall.',
            ],
          },
          {
            h: 'The monument',
            p: [
              'The monument stands in the middle of the square and consists of a 35 m granite column.',
              'On top of the column is the statue of St George, the square’s main landmark.',
            ],
            ul: [
              'Sculptor: Zurab Tsereteli',
              'Column: 35 m, granite',
              'Statue: 5.6 m, gilded bronze',
              'Unveiled: 23 November 2006',
            ],
          },
          {
            h: 'How to view it',
            p: [
              'Look at the monument from both sides — the figure is gilded bronze and gleams differently through the day.',
              'The nearest metro station is Liberty Square, which opens directly onto the square.',
            ],
          },
        ],
        faq: [
          { q: 'Who created the Freedom Monument?', a: 'The sculptor Zurab Tsereteli.' },
          { q: 'When was it unveiled?', a: 'On 23 November 2006.' },
          { q: 'What does the monument depict?', a: 'St George slaying the dragon.' },
          { q: 'What materials were used?', a: 'A granite column and a gilded bronze statue.' },
        ],
      },
      ru: {
        title: 'Зураб Церетели и Монумент Свободы',
        description:
          'Зураб Церетели создал Монумент Свободы в Тбилиси: гранитная колонна 35 м со статуей святого Георгия из позолоченной бронзы, открытая в ноябре 2006 года.',
        h1: 'Кто создал Монумент Свободы?',
        kicker: 'Зураб Церетели',
        lede: 'Монумент Свободы создал грузинский скульптор Зураб Церетели. Его открыли 23 ноября 2006 года.',
        sections: [
          {
            h: 'Скульптор',
            p: [
              'Монумент Свободы выполнил грузинский скульптор <strong>Зураб Церетели</strong>.',
              'Он же создал центральную фигуру монумента — святого Георгия, поражающего дракона, из позолоченной бронзы высотой 5,6 м.',
            ],
          },
          {
            h: 'Монумент',
            p: [
              'Монумент стоит в центре площади и представляет собой гранитную колонну высотой 35 м.',
              'На вершине колонны установлена статуя святого Георгия — главный ориентир площади.',
            ],
            ul: [
              'Автор: Зураб Церетели',
              'Колонна: 35 м, гранит',
              'Статуя: 5,6 м, позолоченная бронза',
              'Открытие: 23 ноября 2006 года',
            ],
          },
          {
            h: 'Как смотреть',
            p: [
              'Монумент стоит осмотреть с обеих сторон — фигура из позолоченной бронзы по-разному блестит в течение дня.',
              'Ближайшая станция метро — «Площадь Свободы», она выходит прямо на площадь.',
            ],
          },
        ],
        faq: [
          { q: 'Кто создал Монумент Свободы?', a: 'Скульптор Зураб Церетели.' },
          { q: 'Когда его открыли?', a: '23 ноября 2006 года.' },
          { q: 'Что изображено на монументе?', a: 'Святой Георгий, поражающий дракона.' },
          { q: 'Какие материалы использованы?', a: 'Гранитная колонна и статуя из позолоченной бронзы.' },
        ],
      },
    },
  },
  {
    slug: 'soviet-era',
    cluster: 'history',
    related: ['lenin-square', 'former-names', 'rose-revolution', 'history'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედანი საბჭოთა პერიოდში',
        description:
          'თავისუფლების მოედანი საბჭოთა პერიოდში: საქართველო სსრკ-ის შემადგენლობაში 1921–1991 წლებში, მოედნის სახელები და მეტროს გახსნა 1967 წელს.',
        h1: 'როგორ გამოიყურებოდა მოედანი საბჭოთა დროს?',
        kicker: 'საბჭოთა პერიოდი',
        lede: '1921–1991 წლებში საქართველო საბჭოთა კავშირის შემადგენლობაში იყო; ამ წლებში მოედანმა ჯერ ბერიას, შემდეგ კი ლენინის სახელი მიიღო.',
        sections: [
          {
            h: 'საქართველო სსრკ-ში',
            p: [
              '1921 წლიდან 1991 წლამდე საქართველო საბჭოთა კავშირის შემადგენლობაში შედიოდა.',
              'ამ პერიოდში მოედნის სახელი ორჯერ შეიცვალა: 1938 წელს მას ბერიას მოედანი, 1953 წელს კი ლენინის მოედანი ეწოდა.',
            ],
          },
          {
            h: 'მოედნის ცხოვრება',
            p: [
              'საბჭოთა წლებში მოედანი <strong>ოფიციალური აღლუმებისა და სახალხო ღონისძიებების</strong> ადგილი იყო.',
              '1967 წლის 6 ნოემბერს მოედანზე მეტროს სადგური გაიხსნა, რამაც ცენტრთან კავშირი გაამარტივა.',
            ],
            ul: [
              '1921 — საქართველო სსრკ-ში',
              '1938 — ბერიას მოედანი',
              '1953 — ლენინის მოედანი',
              '1967 — მეტროს სადგური',
            ],
          },
          {
            h: 'პერიოდის დასასრული',
            p: [
              '1990/1991 წლებში საქართველომ დამოუკიდებლობა აღიდგინა და მოედანს კვლავ თავისუფლების სახელი დაუბრუნდა.',
              'ამით დასრულდა მოედნის საბჭოთა თავი და დაიწყო მისი ახალი, დამოუკიდებელი ისტორია.',
            ],
          },
        ],
        faq: [
          { q: 'როდის იყო საქართველო სსრკ-ში?', a: '1921 წლიდან 1991 წლამდე.' },
          { q: 'რა ერქვა მოედანს საბჭოთა დროს?', a: 'ჯერ ბერიას, შემდეგ ლენინის მოედანი.' },
          { q: 'როდის გაიხსნა მეტროს სადგური?', a: '1967 წლის 6 ნოემბერს.' },
          { q: 'როდის დაუბრუნდა მოედანს თავისუფლების სახელი?', a: '1990/1991 წლებში.' },
        ],
      },
      en: {
        title: 'Freedom Square in the Soviet Era',
        description:
          'Freedom Square in the Soviet era: Georgia was part of the USSR from 1921 to 1991, the square was renamed and its metro station opened in 1967.',
        h1: 'What was the square like in the Soviet era?',
        kicker: 'Soviet era',
        lede: 'From 1921 to 1991 Georgia was part of the Soviet Union; during those years the square took the names Beria and then Lenin.',
        sections: [
          {
            h: 'Georgia in the USSR',
            p: [
              'From 1921 to 1991 Georgia was part of the Soviet Union.',
              'In this period the square was renamed twice: in 1938 it became Beria Square, and in 1953 Lenin Square.',
            ],
          },
          {
            h: 'Life on the square',
            p: [
              'In Soviet years the square was a venue for <strong>official parades and public events</strong>.',
              'On 6 November 1967 a metro station opened at the square, making the centre easier to reach.',
            ],
            ul: [
              '1921 — Georgia enters the USSR',
              '1938 — Beria Square',
              '1953 — Lenin Square',
              '1967 — metro station opens',
            ],
          },
          {
            h: 'The end of the period',
            p: [
              'In 1990/1991 Georgia regained independence and the square was once again named Freedom Square.',
              'That closed the square’s Soviet chapter and opened its modern, independent history.',
            ],
          },
        ],
        faq: [
          { q: 'When was Georgia in the USSR?', a: 'From 1921 to 1991.' },
          { q: 'What was the square called in Soviet times?', a: 'First Beria Square, then Lenin Square.' },
          { q: 'When did the metro station open?', a: 'On 6 November 1967.' },
          { q: 'When was the name Freedom Square restored?', a: 'In 1990/1991.' },
        ],
      },
      ru: {
        title: 'Площадь Свободы в советскую эпоху',
        description:
          'Площадь Свободы в советскую эпоху: Грузия входила в СССР с 1921 по 1991 год, площадь переименовывали, а станция метро открылась в 1967 году.',
        h1: 'Какой была площадь в советское время?',
        kicker: 'Советская эпоха',
        lede: 'С 1921 по 1991 год Грузия входила в состав Советского Союза; в эти годы площадь носила названия Берия, а затем Ленина.',
        sections: [
          {
            h: 'Грузия в СССР',
            p: [
              'С 1921 по 1991 год Грузия входила в состав Советского Союза.',
              'За это время площадь переименовывали дважды: в 1938 году она стала Площадью Берия, а в 1953-м — Площадью Ленина.',
            ],
          },
          {
            h: 'Жизнь на площади',
            p: [
              'В советские годы площадь была местом <strong>официальных парадов и массовых мероприятий</strong>.',
              '6 ноября 1967 года на площади открылась станция метро, что облегчило связь с центром.',
            ],
            ul: [
              '1921 — Грузия в составе СССР',
              '1938 — Площадь Берия',
              '1953 — Площадь Ленина',
              '1967 — открытие станции метро',
            ],
          },
          {
            h: 'Конец периода',
            p: [
              'В 1990/1991 годах Грузия вернула независимость, и площади вновь вернули название Площадь Свободы.',
              'Так завершилась советская глава истории площади и началась её новая, независимая история.',
            ],
          },
        ],
        faq: [
          { q: 'Когда Грузия была в составе СССР?', a: 'С 1921 по 1991 год.' },
          { q: 'Как называлась площадь в советское время?', a: 'Сначала Площадь Берия, затем Площадь Ленина.' },
          { q: 'Когда открылась станция метро?', a: '6 ноября 1967 года.' },
          { q: 'Когда вернули название Площадь Свободы?', a: 'В 1990/1991 годах.' },
        ],
      },
    },
  },
  {
    slug: 'architecture',
    cluster: 'history',
    related: ['history', 'freedom-monument', 'to-old-tbilisi', 'rustaveli-avenue'],
    copy: {
      ka: {
        title: 'თავისუფლების მოედნის არქიტექტურა და განლაგება',
        description:
          'თავისუფლების მოედნის არქიტექტურა და ურბანული განლაგება: ღია სივრცე, მერიის შენობა, რუსთაველის გამზირთან კავშირი და მონუმენტის როლი.',
        h1: 'როგორია თავისუფლების მოედნის არქიტექტურა?',
        kicker: 'არქიტექტურა და განლაგება',
        lede: 'თავისუფლების მოედანი ღია, მოწყობილი სივრცეა, რომელიც რუსთაველის გამზირს ძველ თბილისს უკავშირებს; მოედანს თბილისის მერია უყურებს.',
        sections: [
          {
            h: 'სივრცის განლაგება',
            p: [
              'მოედანი ღიაა და მასზე რამდენიმე ქუჩა იყრის თავს — მათ შორის <strong>რუსთაველის გამზირი</strong>, რომელიც ჩრდილოეთით მიემართება.',
              'მოედანზე მდებარეობს თბილისის მერია, ამიტომ ტერიტორია მოწყობილი და განათებულია.',
            ],
          },
          {
            h: 'მონუმენტი როგორც ღერძი',
            p: [
              'მოედნის ცენტრში მდგარი თავისუფლების მონუმენტი სივრცეს აკავშირებს და მთავარ ვიზუალურ ღერძს ქმნის.',
              'გრანიტის 35 მეტრიანი სვეტი შორიდანაც ჩანს და მოედანს ორიენტირს აძლევს.',
            ],
          },
          {
            h: 'კავშირი ძველ თბილისთან',
            p: [
              'მოედნის სამხრეთით იწყება ძველი თბილისის ქუჩები — სოლოლაკი და აბანოთუბანი.',
              'ამ განლაგების გამო მოედანი ბუნებრივი გარდამავალი წერტილია ახალ და ძველ ქალაქს შორის.',
            ],
          },
        ],
        faq: [
          { q: 'რა არის მოედნის მთავარი ორიენტირი?', a: 'ცენტრში მდგარი თავისუფლების მონუმენტი.' },
          { q: 'რომელი შენობა უყურებს მოედანს?', a: 'თბილისის მერია.' },
          { q: 'სად იწყება ძველი თბილისი?', a: 'მოედნის სამხრეთით — სოლოლაკი და აბანოთუბანი.' },
          { q: 'რომელი ქუჩა უკავშირდება მოედანს?', a: 'რუსთაველის გამზირი, რომელიც ჩრდილოეთით მიემართება.' },
        ],
      },
      en: {
        title: 'Freedom Square Architecture & Layout',
        description:
          'The architecture and urban layout of Freedom Square in Tbilisi: the open space, City Hall, its link to Rustaveli Avenue and the role of the monument.',
        h1: 'What is the architecture of Freedom Square like?',
        kicker: 'Architecture & layout',
        lede: 'Freedom Square is an open, well-maintained space that links Rustaveli Avenue to Old Tbilisi; Tbilisi City Hall faces the square.',
        sections: [
          {
            h: 'How the space is laid out',
            p: [
              'The square is open and several streets converge on it — among them <strong>Rustaveli Avenue</strong>, which runs north.',
              'Tbilisi City Hall stands on the square, so the area is well maintained and lit.',
            ],
          },
          {
            h: 'The monument as an axis',
            p: [
              'The Freedom Monument in the middle ties the space together and forms its main visual axis.',
              'The 35 m granite column is visible from a distance and gives the square a clear orientation point.',
            ],
          },
          {
            h: 'The link to Old Tbilisi',
            p: [
              'To the south of the square the streets of Old Tbilisi begin — Sololaki and Abanotubani.',
              'Because of this layout the square is a natural transition point between the new and the old city.',
            ],
          },
        ],
        faq: [
          { q: 'What is the square’s main landmark?', a: 'The Freedom Monument in its centre.' },
          { q: 'Which building faces the square?', a: 'Tbilisi City Hall.' },
          { q: 'Where does Old Tbilisi begin?', a: 'To the south of the square — Sololaki and Abanotubani.' },
          { q: 'Which avenue meets the square?', a: 'Rustaveli Avenue, which runs north.' },
        ],
      },
      ru: {
        title: 'Архитектура и планировка Площади Свободы',
        description:
          'Архитектура и городская планировка Площади Свободы в Тбилиси: открытое пространство, здание мэрии, связь с проспектом Руставели и роль монумента.',
        h1: 'Какова архитектура Площади Свободы?',
        kicker: 'Архитектура и планировка',
        lede: 'Площадь Свободы — открытое, обустроенное пространство, которое связывает проспект Руставели со Старым Тбилиси; на площадь выходит мэрия Тбилиси.',
        sections: [
          {
            h: 'Как устроено пространство',
            p: [
              'Площадь открыта, и на неё сходятся несколько улиц — среди них <strong>проспект Руставели</strong>, идущий на север.',
              'На площади находится мэрия Тбилиси, поэтому территория обустроена и освещена.',
            ],
          },
          {
            h: 'Монумент как ось',
            p: [
              'Монумент Свободы в центре объединяет пространство и образует его главную визуальную ось.',
              'Гранитная колонна высотой 35 м видна издалека и задаёт площади чёткий ориентир.',
            ],
          },
          {
            h: 'Связь со Старым Тбилиси',
            p: [
              'К югу от площади начинаются улицы Старого Тбилиси — Сололаки и Абанотубани.',
              'Благодаря такой планировке площадь является естественной точкой перехода между новым и старым городом.',
            ],
          },
        ],
        faq: [
          { q: 'Главный ориентир площади?', a: 'Монумент Свободы в её центре.' },
          { q: 'Какое здание выходит на площадь?', a: 'Мэрия Тбилиси.' },
          { q: 'Где начинается Старый Тбилиси?', a: 'К югу от площади — Сололаки и Абанотубани.' },
          { q: 'Какой проспект подходит к площади?', a: 'Проспект Руставели, идущий на север.' },
        ],
      },
    },
  },
];

export default history;
