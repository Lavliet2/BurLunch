window.BUILD_REGISTRY = {
  'dread-claws': {
    id: 'dread-claws',
    title: 'Чернокнижник — «Когти ужаса»',
    titleAccent: '«Когти ужаса»',
    subtitle: 'Dread Claws Warlock · Raxxanterax · локальная RU-шпаргалка',
    sourceUrl: 'https://mobalytics.gg/diablo-4/builds/dread-claws-warlock-endgame-build-guide',
    badges: ['Starter 900', 'Эпохальный Endgame', 'RU Client'],
    charmSetName: 'Тень Хараша',
    charmSetEn: "Harash's Shadow",
    starter: [
      { slot: 'Шлем', slotIcon: 'helm', ru: 'Аспект коагуляции', en: 'Aspect of Coagulation', type: 'legendary', sockets: 'Сапфир ×2', note: 'Защитный аспект. Ищи хорошую легендарную базу 900.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы / наложение аспекта.' },
      { slot: 'Нагрудник', slotIcon: 'chest', ru: 'Аспект защитника', en: 'Aspect of the Protector', type: 'legendary', sockets: 'Цир + Кве', note: 'Вторая рунная пара: барьер.', sourceIcon: 'rune', source: 'Легендарная база 900 + аспект + рунное слово.' },
      { slot: 'Перчатки', slotIcon: 'gloves', ru: 'Аспект непроглядной тьмы', en: 'Aspect of Fathomless Dark', type: 'legendary', sockets: '—', note: 'Ключевой атакующий аспект для «Бездны».', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Ножная броня', slotIcon: 'pants', ru: 'Аспект сгущающейся тени', en: 'Aspect of Deeper Shadows', type: 'legendary', sockets: 'Нагу + Прид', note: 'Пара №1: автоматически применяет «Темную тюрьму».', sourceIcon: 'rune', source: 'Легендарная база 900 + аспект + главное рунное слово.' },
      { slot: 'Обувь', slotIcon: 'boots', ru: 'Аспект вредности', en: 'Aspect of Malevolence', type: 'legendary', sockets: '—', note: 'Временные сапоги до «Шагов угасающего мира».', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Амулет', slotIcon: 'amulet', ru: 'Аспект – демонический', en: 'Demonic Aspect', type: 'legendary', sockets: 'Алмаз', note: 'Атакующий аспект; на амулете особенно ценен хороший ролл.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Кольцо 1', slotIcon: 'ring', ru: 'Аспект – коварный', en: 'Insidious Aspect', type: 'legendary', sockets: 'Алмаз', note: 'Атакующий слот.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Кольцо 2', slotIcon: 'ring', itemIcon: 'lurid-pact', ru: 'Мрачный пакт', en: 'Lurid Pact', type: 'unique', sockets: 'Алмаз', note: 'Целевая уникалка Starter.', sourceIcon: 'boss', source: 'Лучший целевой фарм: Мясник. Куб — тоже вариант через кольцо/трофей босса.' },
      { slot: 'Оружие', slotIcon: 'dagger', itemIcon: 'litany-of-sable', ru: 'Литания сабель', en: 'Litany of Sable', type: 'unique', sockets: 'Аметист', note: 'Главный кинжал. Нужен +к рангам «Когтей ужаса».', sourceIcon: 'cube', source: 'ЛУЧШЕ: белый кинжал 900 → Куб → «Улучшить до уникального». Альтернатива: Астарот.' },
      { slot: 'Левая рука', slotIcon: 'focus', ru: 'Аспект бедствия', en: 'Aspect of Calamity', type: 'legendary', sockets: 'Аметист', note: 'Фокус / предмет для левой руки.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' }
    ],
    endgame: [
      { slot: 'Шлем', slotIcon: 'helm', itemIcon: 'harlequin-crest', ru: 'Шутовской гребень', en: 'Harlequin Crest', type: 'mythic', sockets: 'Сапфир ×2', note: 'Финальный шлем Raxx: +6 ко всем умениям.', sourceIcon: 'rupture', source: 'Оскверненная жница / боссы логов. Куб: эпохальный шлем из Unique 850+ за 4 осколка Пандемония.' },
      { slot: 'Нагрудник', slotIcon: 'chest', itemIcon: 'tyraels-might', ru: 'Мощь Тираэля', en: "Tyrael's Might", type: 'mythic', sockets: 'Цир + Кве', note: 'Сильнейшая защита на высоком Истязании.', sourceIcon: 'rupture', source: 'Оскверненная жница / боссы логов. Куб: эпохальный нагрудник из Unique 850+ за 4 осколка.' },
      { slot: 'Перчатки', slotIcon: 'gloves', ru: 'Аспект непроглядной тьмы', en: 'Aspect of Fathomless Dark', type: 'legendary', sockets: '—', note: 'Остаются легендарными.', sourceIcon: 'salvage', source: 'Хорошая база + Кодекс силы.' },
      { slot: 'Ножная броня', slotIcon: 'pants', ru: 'Аспект сгущающейся тени', en: 'Aspect of Deeper Shadows', type: 'legendary', sockets: 'Нагу + Прид', note: 'Главное рунное слово сохраняется.', sourceIcon: 'rune', source: 'Хорошая база + Кодекс + Nagu/Prid.' },
      { slot: 'Обувь', slotIcon: 'boots', itemIcon: 'footfalls-waning-world', ru: 'Шаги угасающего мира', en: 'Footfalls of the Waning World', type: 'unique', sockets: '—', note: 'Evade → Nether Step. Ищи «атаки сокращают перезарядку уклонения».', sourceIcon: 'boss', source: 'Астарот / Куб из сапог. Ключевой предмет для постоянного Nether Step.' },
      { slot: 'Амулет', slotIcon: 'amulet', ru: 'Аспект – демонический', en: 'Demonic Aspect', type: 'legendary', sockets: 'Алмаз', note: 'Остаётся легендарным.', sourceIcon: 'salvage', source: 'Хорошая база + Кодекс силы.' },
      { slot: 'Кольцо 1', slotIcon: 'ring', ru: 'Аспект – коварный', en: 'Insidious Aspect', type: 'legendary', sockets: 'Алмаз', note: 'Остаётся легендарным.', sourceIcon: 'salvage', source: 'Хорошая база + Кодекс силы.' },
      { slot: 'Кольцо 2', slotIcon: 'ring', itemIcon: 'ring-of-starless-skies', ru: 'Кольцо беззвездных небес', en: 'Ring of Starless Skies', type: 'mythic', sockets: 'Алмаз', note: 'Урон + удешевление «Когтей ужаса».', sourceIcon: 'rupture', source: 'Оскверненная жница / боссы логов; Куб может создать эпохальное кольцо того же слота, но результат случайный.' },
      { slot: 'Оружие', slotIcon: 'dagger', itemIcon: 'litany-of-sable', ru: 'Литания сабель → эпохальная', en: 'Litany of Sable → Mythic', type: 'mythic-target', sockets: 'Аметист', note: 'Raxx прямо рекомендует улучшить Литанию до эпохальной.', sourceIcon: 'cube', source: 'Сначала обычная Литания; затем Куб → «Изготовить эпохальный» за 4 осколка Пандемония.' },
      { slot: 'Левая рука', slotIcon: 'focus', ru: 'Аспект бедствия', en: 'Aspect of Calamity', type: 'legendary', sockets: 'Аметист', note: 'Остаётся легендарным.', sourceIcon: 'salvage', source: 'Хорошая база + Кодекс силы.' }
    ],
    seal: {
      priority: [
        { rank: 1, ru: '6 ячеек оберегов', en: '6 Charm Slots', grade: 'S', note: 'Главная цель — 5 частей «Тени Хараша» + дополнительный оберег.' },
        { rank: 2, ru: 'Сильный атакующий множитель', en: 'Useful damage multiplier', grade: 'S', note: 'Если есть 6 слотов — дальше выбирай полезный урон.' },
        { rank: 3, ru: 'Полезная защита', en: 'Defensive affix', grade: 'A', note: 'Нормальная временная печать, если выживаемость проседает.' }
      ],
      caveat: 'Печатям важнее всего число открытых ячеек. Не пытайся «улучшить» конкретную редкую печать до легендарной — лучше фармить/создавать новые.',
      acquire: 'ФАРМ: печати выпадают в любом контенте, качество растёт на Истязании. ЦЕЛЕВОЙ ФАРМ: Подземный город с «Великим подношением хорадримов» гарантирует хорадримские обереги и печать. КУБ: печати можно создавать за насыщенную хорадримскую смолу; смола получается при разборе ненужных печатей и оберегов.'
    },
    charms: {
      pieces: ['Фер тени Хараша', 'Фоба тени Хараша', 'Млор тени Хараша', 'Линта тени Хараша', 'Беру тени Хараша'],
      setup: 'Нужны 5 комплектных оберегов «Тени Хараша». При 6 ячейках шестой слот можно использовать под отдельный сильный оберег.',
      priority: [
        { rank: 1, ru: '+ к рангам умений категории «Бездна»', en: '+ Ranks to Abyss Skills', grade: 'S' },
        { rank: 1, ru: '+ к рангам умений категории «Демонология»', en: '+ Ranks to Demonology Skills', grade: 'S' },
        { rank: 2, ru: 'Максимальный запас здоровья', en: 'Maximum Life', grade: 'A' },
        { rank: 2, ru: 'Броня', en: 'Armor', grade: 'A' },
        { rank: 2, ru: 'Сопротивление всем стихиям', en: 'All Resistance', grade: 'A' }
      ],
      cube: 'Дубликаты «Тени Хараша» не пылим сразу: рецепт «Заменить оберег комплекта» в Кубе превращает его в другой оберег ТОГО ЖЕ комплекта. Так закрываем недостающие части и потом ловим хорошие статы.',
      acquire: 'ФАРМ: классовые комплектные обереги появляются на уровнях «Истязание». ЦЕЛЕВОЙ ФАРМ: «Подношение хорадримов» в Подземном городе гарантирует обереги; «Великое подношение» дополнительно гарантирует печать. КУБ: дубликаты Хараша перекручивать внутри сета.'
    },
    runes: [
      { name: 'Нагу', en: 'Nagu', pair: 'Прид', pairEn: 'Prid', priority: 1, title: 'Главная пара — Темная тюрьма', effect: 'Нагу генерирует подношения от активных призванных существ. Прид автоматически применяет «Темную тюрьму» и при избытке продлевает её.', farm: 'Обе нужные руны — не легендарные, поэтому целевой рецепт Куба для них не нужен. Лучший фарм: Подземный город с Подношением гармонии; также мировые боссы, сундуки Адского натиска, тайники Шепота и сезонные награды.', icon: 'rune' },
      { name: 'Цир', en: 'Cir', pair: 'Кве', pairEn: 'Que', priority: 2, title: 'Вторая пара — Барьер', effect: 'Цир даёт 300 подношений после 5 применённых умений, затем вызывает изнеможение. Кве применяет «Земляной бастион» друида и даёт барьер.', farm: 'Фарм тот же: Подземный город с Подношением гармонии — самый понятный целевой вариант. Лишние одинаковые руны можно перерабатывать у ювелира в случайные руны.', icon: 'rune' }
    ],
    runeFarm: 'ПРИОРИТЕТ: сначала Нагу + Прид. Если не хватает конкретной руны, запускай Подземный город Кураста с «Малым подношением гармонии» / «Подношением гармонии»: при ранге связи 1+ такие заходы гарантируют руны. Дополнительно руны падают с мировых боссов, из сундуков Адского натиска, тайников Шепота и сезонных наград. Три одинаковые лишние руны можно объединять у ювелира в случайную руну.',
    gems: [
      { slot: 'Шлем', gem: 'Сапфир ×2', en: 'Sapphire ×2' },
      { slot: 'Нагрудник', gem: 'Цир + Кве', en: 'Cir + Que' },
      { slot: 'Ножная броня', gem: 'Нагу + Прид', en: 'Nagu + Prid' },
      { slot: 'Амулет', gem: 'Алмаз', en: 'Diamond' },
      { slot: 'Кольцо 1', gem: 'Алмаз', en: 'Diamond' },
      { slot: 'Кольцо 2', gem: 'Алмаз', en: 'Diamond' },
      { slot: 'Литания сабель', gem: 'Аметист', en: 'Amethyst' },
      { slot: 'Левая рука', gem: 'Аметист', en: 'Amethyst' }
    ],
    farmActivities: [
      { id: 'cube', name: 'Хорадримский куб', en: 'Horadric Cube', icon: 'cube' },
      { id: 'boss', name: 'Боссы в логовах', en: 'Lair Bosses', icon: 'boss' },
      { id: 'undercity', name: 'Подземный город', en: 'Kurast Undercity', icon: 'undercity' },
      { id: 'helltide', name: 'Адский натиск', en: 'Helltide', icon: 'helltide' },
      { id: 'whisper', name: 'Шепчущее древо', en: 'Tree of Whispers', icon: 'whisper' },
      { id: 'rupture', name: 'Разрывы Пандемония', en: 'Pandemonium Ruptures', icon: 'rupture' },
      { id: 'warplan', name: 'Военные планы', en: 'War Plans', icon: 'warplan' },
      { id: 'jeweler', name: 'Ювелир', en: 'Jeweler', icon: 'jeweler' }
    ],
    farm: [
      { title: 'Литания сабель', en: 'Litany of Sable', icon: 'cube', methods: ['best', 'cube', 'drop'], labels: ['ЛУЧШИЙ СПОСОБ', 'КУБ', 'АЛЬТЕРНАТИВА'], lines: ['Возьми <b>белый кинжал 900</b>.', 'В Кубе используй <b>«Улучшить до уникального»</b>. Результат остаётся кинжалом, поэтому это лучший способ целиться в Литанию.', 'Если хочешь фармить босса: <b>Астарот</b> имеет Литанию в своём пуле. Трофеи босса в Кубе тоже позволяют целиться в его сокровищницу.'], tip: 'Для тебя: Куб > Астарот. 850-ю Литанию носи временно, но следующую делай из базы 900.', sources: [['Raxx', 'https://mobalytics.gg/diablo-4/builds/dread-claws-warlock-endgame-build-guide'], ['Wowhead', 'https://www.wowhead.com/diablo-4/ru/guide/gear/warlock-unique-items']] },
      { title: 'Шаги угасающего мира', en: 'Footfalls of the Waning World', icon: 'boss', methods: ['best', 'cube'], labels: ['ЛУЧШИЙ ФАРМ', 'КУБ'], lines: ['Целевой босс: <b>Астарот</b> — сапоги в его пуле.', 'Альтернатива: белые сапоги 900 → «Улучшить до уникального» в Кубе.', 'Ищи аффикс <b>«атаки сокращают перезарядку уклонения»</b> — это ключ к постоянному Nether Step.'], tip: 'Это must-have для финальной версии билда, не оставайся на аспекте вредности.', sources: [['Wowhead', 'https://www.wowhead.com/diablo-4/item/footfalls-of-the-waning-world-2549170']] },
      { title: 'Мрачный пакт', en: 'Lurid Pact', icon: 'boss', methods: ['best', 'cube'], labels: ['ЛУЧШИЙ ФАРМ', 'КУБ МОЖНО'], lines: ['Целевой босс: <b>Мясник</b> — его логово находится в The Broiler, Геа-Куль.', 'Для открытия сокровищницы нужен <b>Ключ от великого логова</b>.', 'Альтернатива: обычное кольцо → «Улучшить до уникального» либо <b>Свежее мясо</b> как трофей Мясника для трансмутации предметов его сокровищницы.'], tip: 'Если есть ключи — Мясник очень понятный таргет-фарм. Если накопились материалы Куба — крути кольца параллельно.', sources: [['Wowhead S14', 'https://www.wowhead.com/diablo-4/ru/guide/target-farming-uniques-bosses']] },
      { title: 'Тень Хараша ×5', en: "Harash's Shadow Set Charms", icon: 'undercity', methods: ['best', 'cube'], labels: ['ЛУЧШИЙ ФАРМ', 'КУБ ДЛЯ ДУБЛЕЙ'], lines: ['Классовые комплектные обереги фармятся на <b>Истязании</b>.', 'Запускай <b>Подземный город</b> с «Подношением хорадримов»: оно гарантирует хорадримские обереги; великое подношение ещё и печать.', 'Дубликаты Хараша → Куб → <b>«Заменить оберег комплекта»</b>; получишь другой оберег из того же набора.'], tip: 'Чужие зелёные сеты можно пылить. Дубли Хараша сначала используй для закрытия всех 5 частей.', sources: [['Blizzard', 'https://news.blizzard.com/ru-ru/article/24267729/gotovtes-k-sudnomu-dnyu-vladyka-nenavisti-vse-blizhe'], ['Wowhead', 'https://www.wowhead.com/diablo-4/guide/systems/talisman']] },
      { title: 'Печать на 6 ячеек', en: '6-slot Horadric Seal', icon: 'seal', methods: ['best', 'cube'], labels: ['ФАРМ', 'КРАФТ В КУБЕ'], lines: ['Печати падают <b>во всех типах контента</b>, а качество растёт вместе со сложностью.', 'Самый целевой маршрут: <b>Великое подношение хорадримов</b> в Подземном городе — на 1-м ранге связи даёт обереги и печать.', 'Ненужные печати/обереги разбирай: получишь <b>насыщенную хорадримскую смолу</b>, которая используется в Кубе для создания печатей и оберегов.'], tip: 'Не пытайся апгрейдить конкретную жёлтую печать. Генерируй новые, пока не увидишь 6 ячеек.', sources: [['Blizzard', 'https://news.blizzard.com/ru-ru/article/24267729/gotovtes-k-sudnomu-dnyu-vladyka-nenavisti-vse-blizhe']] },
      { title: 'Нагу + Прид', en: 'Nagu + Prid', icon: 'rune', methods: ['best', 'drop'], labels: ['ПРИОРИТЕТ №1', 'ФАРМ РУН'], lines: ['Это главное рунное слово билда: <b>автокаст «Темной тюрьмы»</b>.', 'Лучший целевой фарм рун: <b>Подземный город с Подношением гармонии</b>, где руны гарантируются при успешном прохождении с рангом связи 1+.', 'Дополнительно: мировые боссы, сундуки Адского натиска, тайники Шепота, сезонные награды.'], tip: 'Эти руны редкая + магическая, поэтому не жди отдельного «легендарного рецепта» Куба — фарми их напрямую.', sources: [['Runes guide', 'https://www.wowhead.com/diablo-4/guide/gear/runes-runewords']] },
      { title: 'Цир + Кве', en: 'Cir + Que', icon: 'rune', methods: ['best', 'drop'], labels: ['ПРИОРИТЕТ №2', 'ФАРМ РУН'], lines: ['Вторая пара даёт <b>барьер</b> через «Земляной бастион».', 'Фарми тем же способом: Подземный город + Подношение гармонии.', 'Лишние одинаковые руны не продавай: <b>3 одинаковые</b> можно объединять у ювелира в случайную руну.'], tip: 'Сначала Nagu + Prid, затем Cir + Que. В финальном билде нужны обе пары одновременно.', sources: [['Cir', 'https://www.wowhead.com/diablo-4/ru/item/2060618'], ['Que', 'https://www.wowhead.com/diablo-4/ru/item/2004805']] },
      { title: 'Эпохальные предметы', en: 'Mythic / Iconic Mythic', icon: 'rupture', methods: ['best', 'cube'], labels: ['ЛУЧШИЙ ФАРМ S14', 'КУБ'], lines: ['В сезоне 14 официальный лучший источник эпохальных предметов и осколков — <b>Оскверненная жница</b>. Для её сокровищницы нужны ключи от высшего логова.', 'Куб: любой <b>Unique 850+</b> нужного слота → «Изготовить эпохальный». После патча 3.1.1 стоимость — <b>4 осколка Пандемония</b>.', 'Результат остаётся в том же слоте, но конкретный эпохальный предмет выбирается случайно. Одновременно можно носить только один эпохальный предмет, изготовленный таким способом.'], tip: 'Осколки Пандемония береги. Для Dread Claws особенно разумно улучшать Литанию, когда Starter уже собран.', sources: [['Blizzard S14', 'https://news.blizzard.com/ru-ru/article/24268702/ostanovite-kovarnyj-kult-v-sezone-probuzhdeniya-smerti'], ['Patch 3.1.1', 'https://news.blizzard.com/ru-ru/article/24287406/opisanie-obnovleniya-diablo-iv']] },
      { title: 'Осколки Пандемония', en: 'Pandemonium Fragments', icon: 'rupture', methods: ['best', 'drop'], labels: ['ФАРМ S14', 'ВАЛЮТА КУБА'], lines: ['Оскверненная жница теперь может давать <b>до 2 осколков</b> в зависимости от уровня Истязания.', 'Повторяемая награда репутации за <b>Проблески надежды</b> гарантирует осколок.', 'Также они встречаются в сезонной репутации и великолепных сундуках.'], tip: '4 осколка = одна попытка изготовления эпохального предмета в Кубе.', sources: [['Patch 3.1.1', 'https://news.blizzard.com/ru-ru/article/24287406/opisanie-obnovleniya-diablo-iv']] },
      { title: 'Ключи от логов', en: 'Lair Keys / Greater Lair Keys', icon: 'warplan', methods: ['best', 'drop'], labels: ['ВОЕННЫЕ ПЛАНЫ', 'ЭНДГЕЙМ'], lines: ['Обычные ключи логов падают из <b>Военных планов</b>, Истерзанных даров Адского натиска, мировых боссов/легионов, Шепота и Подземного города.', 'Ключи от высшего логова хорошо фармятся в <b>Могильном чертоге</b>; на высоком Истязании он гарантирует минимум один такой ключ.', 'Их тратим на сокровищницы сильных боссов и Оскверненной жницы.'], tip: 'Если цель — Mythic, цепочка «Разрыв → Могильный чертог → ключ → Оскверненная жница» очень эффективна.', sources: [['Lair key', 'https://www.wowhead.com/diablo-4/ru/item/2556388'], ['Greater key', 'https://www.wowhead.com/diablo-4/ru/item/2558255']] }
    ],
    farmRoute: [
      { icon: 'rune', title: '1. Руны', note: 'Undercity + Подношение гармонии → сначала Nagu/Prid.' },
      { icon: 'undercity', title: '2. Хараш', note: 'Undercity + хорадримские подношения → 5 оберегов.' },
      { icon: 'seal', title: '3. Печать', note: 'Там же ловим 6 ячеек; мусор разбираем на смолу.' },
      { icon: 'cube', title: '4. Литания', note: 'Белый кинжал 900 → Upgrade to Unique.' },
      { icon: 'boss', title: '5. Сапоги + пакт', note: 'Астарот (сапоги) + Мясник (кольцо).' },
      { icon: 'rupture', title: '6. Эпохальный', note: 'Разрывы → ключи → Оскверненная жница → 4 осколка на Куб.' }
    ],
    progression: [
      'Нагу + Прид → автоматическая «Темная тюрьма»',
      'Литания сабель 900 через Куб',
      'Мрачный пакт — Мясник / Куб',
      'Цир + Кве → добавить барьер',
      'Собрать 5 частей «Тени Хараша»',
      'Найти/создать печать на 6 ячеек',
      'Довести легендарные базы Starter до 900',
      'Шаги угасающего мира с аффиксом уклонения',
      'Фармить Оскверненную жницу и осколки Пандемония',
      'Переходить в эпохальный вариант: Шутовской гребень → Мощь Тираэля → Кольцо беззвездных небес → эпохальная Литания'
    ],
    keep: [
      '«Тень Хараша», включая дубликаты до завершения набора и хороших роллов',
      'Легендарные/наследные печати на 6 ячеек',
      'Нужные руны: Нагу, Прид, Цир, Кве',
      'Литания сабель, Мрачный пакт и Шаги угасающего мира',
      'Любые эпохальные уникальные предметы',
      'Хорошие базы 900 и предметы с сильными великими аффиксами',
      'Осколки Пандемония и ключи от высшего логова'
    ],
    salvage: [
      'Слабые предметы, которые точно не войдут в Starter/Endgame',
      'Зелёные комплектные обереги чужих наборов, если другой билд не собирается',
      'Слабые печати после получения лучшей — их разбор даёт хорадримскую смолу',
      'Уникальные предметы, не нужные билду/Кубу/альтернативной сборке — но перед разбором проверь, не нужен ли слот для эпохального крафта'
    ]
  },

  'evade-hammerdin': {
    id: 'evade-hammerdin',
    title: 'Паладин — Evade Hammerdin',
    titleAccent: 'Evade Hammerdin',
    subtitle: 'MrRonit · Blessed Hammer + Arbiter · Season 14',
    sourceUrl: 'https://mobalytics.gg/diablo-4/builds/evade-hammerdin-destroys-endgame',
    badges: ['Argent Veil → Push', 'Torment 12', 'RU Client'],
    sections: {
      starterKicker: 'ARGENT VEIL',
      starterTitle: 'Endgame (Argent Veil) — вход в Torment',
      starterDesc: 'Вариант MrRonit для первого Torment: Argent Veil на кольце, Evade кастует Blessed Hammer. Руны на нагруднике: Igni+Mot и Cem+Que.',
      endgameKicker: 'PUSH',
      endgameTitle: 'Endgame (Push) — без Argent Veil',
      endgameDesc: 'Основной пуш-вариант: 100% блок + 100% крит, Redirected Force, Ring of Starless Skies. Argent Veil снят — вместо него Aspect of Celestial Strife.'
    },
    charmSetName: 'Прозрение Света',
    charmSetEn: "Light's Epiphany",
    starter: [
      { slot: 'Шлем', slotIcon: 'helm', itemIcon: 'crown-of-lucion', ru: 'Корона Люциона', en: 'Crown of Lucion', type: 'unique', sockets: 'Рубин', note: 'Стаки урона за трату Faith от Blessed Hammer. Альтернатива при нехватке ресурса: Шутовской гребень.', sourceIcon: 'boss', source: 'Астарот + общий пул уникалок.' },
      { slot: 'Нагрудник', slotIcon: 'chest', ru: 'Аспект ангельской мастерской', en: 'Aspect of Angelic Masterwork', type: 'legendary', sockets: 'Цем + Кве', note: 'Starter-нагрудник Argent Veil-варианта.', sourceIcon: 'rune', source: 'Легендарная база + аспект + Cem/Que (барьер).' },
      { slot: 'Перчатки', slotIcon: 'gloves', ru: 'Аспект вознесения', en: 'Aspect of Ascension', type: 'legendary', sockets: '—', note: 'Мультипликативный урон в форме арбитра — держи 10 стаков.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Ножная броня', slotIcon: 'pants', ru: 'Аспект ученика', en: 'Aspect of the Disciple', type: 'legendary', sockets: 'Рубин', note: 'Усиливает Blessed Hammer / Wing Strike.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Обувь', slotIcon: 'boots', ru: 'Аспект зефира арбитра', en: "Aspect of the Arbiter's Zephyr", type: 'legendary', sockets: '—', note: 'ОБЯЗАТЕЛЬНО. + «атаки сокращают перезарядку уклонения».', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Амулет', slotIcon: 'amulet', ru: 'Аспект небесной распри', en: 'Aspect of Celestial Strife', type: 'legendary', sockets: 'Изумруд', note: 'Vulnerable-урон в Arbiter form.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Кольцо 1', slotIcon: 'ring', ru: 'Аспект святого наказания', en: 'Aspect of Holy Punishment', type: 'legendary', sockets: 'Топаз', note: 'Урон Blessed Hammer и Wing Strike.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Кольцо 2', slotIcon: 'ring', itemIcon: 'argent-veil', ru: 'Серебряная вуаль', en: 'Argent Veil', type: 'unique', sockets: 'Рубин', note: 'Evade арбитра кастует Blessed Hammer. Фарм: Андарiel / Куб.', sourceIcon: 'boss', source: 'Кольцо 900 → «Улучшить до уникального» или дроп с Андариель.' },
      { slot: 'Оружие', slotIcon: 'mace', itemIcon: 'heralds-morningstar', ru: 'Утреняя звезда вестника', en: "Herald's Morningstar", type: 'unique', sockets: 'Рубин', note: 'Главное оружие. Целевой босс: Уривар (Urivar).', sourceIcon: 'cube', source: 'Белая булава 900 → Куб → «Улучшить до уникального».' },
      { slot: 'Левая рука', slotIcon: 'focus', ru: 'Аспект суверенитета Лагеры', en: "Aspect of Lagera's Sovereignty", type: 'legendary', sockets: 'Рубин', note: 'Disciple-урон → Blessed Hammer и Wing Strikes.', sourceIcon: 'salvage', source: 'Оффхенд с аспектом. Легендарный дроп → Кодекс силы.' }
    ],
    endgame: [
      { slot: 'Шлем', slotIcon: 'helm', itemIcon: 'crown-of-lucion', ru: 'Корона Люциона → эпохальная', en: 'Crown of Lucion → Mythic', type: 'mythic-target', sockets: 'Рубин', note: 'Главный шлем Push (~58.5% на 6 стаках mythic). При нехватке Faith — Шутовской гребень.', sourceIcon: 'rupture', source: 'Астарот / Оскверненная жница. Куб: Unique 850+ шлем → 4 осколка.' },
      { slot: 'Нагрудник', slotIcon: 'chest', ru: 'Аспект непобедимости', en: 'Aspect of the Indomitable', type: 'legendary', sockets: 'Игни + Мот', note: 'DR и резисты от % блока. Темпер: шанс блока / жизнь.', sourceIcon: 'rune', source: 'Легендарная база + Igni/Mot (Dark Shroud).' },
      { slot: 'Перчатки', slotIcon: 'gloves', ru: 'Аспект вознесения', en: 'Aspect of Ascension', type: 'legendary', sockets: '—', note: '10 стаков в Arbiter — огромный мультипликатор.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' },
      { slot: 'Ножная броня', slotIcon: 'pants', ru: 'Аспект бастиона', en: "Bulwark's Aspect", type: 'legendary', sockets: 'Рубин', note: '+15% блок. С Aegis и Shield Bearer → 100% блок.', sourceIcon: 'salvage', source: 'Трансфигурация на штаны — нормально.' },
      { slot: 'Обувь', slotIcon: 'boots', ru: 'Аспект зефира арбитра', en: "Aspect of the Arbiter's Zephyr", type: 'legendary', sockets: '—', note: 'ОБЯЗАТЕЛЬНО + Attacks Reduce Evade Cooldown.', sourceIcon: 'salvage', source: 'Движение без Argent Veil: Hammer → Evade.' },
      { slot: 'Амулет', slotIcon: 'amulet', ru: 'Аспект перенаправленной силы', en: 'Aspect of Redirected Force', type: 'legendary', sockets: 'Изумруд', note: 'При 100% блоке + 100% крите — до ×1.8 крит. урона (×3.6 при блоке).', sourceIcon: 'salvage', source: 'Ключевой offensive аспект Push.' },
      { slot: 'Кольцо 1', slotIcon: 'ring', itemIcon: 'ring-of-starless-skies', ru: 'Кольцо беззвездных небес', en: 'Ring of Starless Skies', type: 'mythic', sockets: 'Топаз', note: 'Крит, скорость атаки, +50% урона от механики. Ключ к 100% криту.', sourceIcon: 'rupture', source: 'Эпохальное кольцо — Оскверненная жница / боссы.' },
      { slot: 'Кольцо 2', slotIcon: 'ring', ru: 'Аспект небесной распри', en: 'Aspect of Celestial Strife', type: 'legendary', sockets: 'Рубин', note: 'Заменяет Argent Veil — больше урона, чем +5–15% core от Veil.', sourceIcon: 'salvage', source: 'MrRonit снимает Argent Veil в Push.' },
      { slot: 'Оружие', slotIcon: 'mace', itemIcon: 'heralds-morningstar', ru: 'Утреняя звезда вестника → эпохальная', en: "Herald's Morningstar → Mythic", type: 'mythic-target', sockets: 'Рубин', note: 'После 100% крита — темпер крит. урона.', sourceIcon: 'cube', source: 'Unique 850+ булава → «Изготовить эпохальный» за 4 осколка.' },
      { slot: 'Левая рука', slotIcon: 'focus', ru: 'Аспект суверенитета Лагеры', en: "Aspect of Lagera's Sovereignty", type: 'legendary', sockets: 'Рубин', note: 'Disciple-урон на оффхенде.', sourceIcon: 'salvage', source: 'Легендарный дроп → Кодекс силы.' }
    ],
    seal: {
      priority: [
        { rank: 1, ru: '+1 ячейка оберегов', en: '+1 Charm Slot', grade: 'S', note: 'Обязательно: 5× «Прозрение Света» + Griswold\'s Opus в 6-м слоте.' },
        { rank: 2, ru: '% критического урона', en: '% Critical Strike Damage', grade: 'S', note: 'На печати — мультипликативный буст!' },
        { rank: 3, ru: 'Шанс критического удара', en: 'Critical Strike Chance', grade: 'A', note: 'Если ещё не капнул 100% крит.' },
        { rank: 4, ru: '% силы / снижение перезарядки', en: '% Strength / CDR', grade: 'A' }
      ],
      caveat: 'Сначала +1 слот и комплект «Прозрение Света», затем крути печать на крит. урон.',
      acquire: 'ФАРМ: печати на Истязании. Undercity + хорадримские подношения. КУБ: смола от разбора лишних печатей/оберегов.'
    },
    charms: {
      pieces: ['Фер прозрения Света', 'Фоба прозрения Света', 'Млор прозрения Света', 'Линта прозрения Света', 'Беру прозрения Света'],
      setup: '5× «Прозрение Света» = ×5 Disciple-урон в Arbiter + CD Arbiter от Blessed Hammer. 6-й слот: Griswold\'s Opus.',
      priority: [
        { rank: 1, ru: '+3 к умениям ученика', en: '+3 Ranks to Disciple Skills', grade: 'S', note: 'На КАЖДОМ из 5 оберегов → до +15 рангов Blessed Hammer (+20 с GA +4).' },
        { rank: 2, ru: 'Lucky Hit: восстановление Faith', en: 'Lucky Hit: Restore Primary Resource', grade: 'S', note: 'Темпер на бижутерии — решает нехватку Faith.' },
        { rank: 3, ru: 'Защитные статы', en: 'Life / Armor / Res', grade: 'A' }
      ],
      cube: 'Дубликаты «Прозрения Света» → Куб → «Заменить оберег комплекта» → перекрутка +3 Disciple.',
      acquire: 'ФАРМ: классовые обереги паладина на Истязании. ЦЕЛЕВОЙ: Undercity + подношения хорадримов.'
    },
    runes: [
      { name: 'Игни', en: 'Igni', pair: 'Мот', pairEn: 'Mot', priority: 1, title: 'Dark Shroud — резисты + DR', effect: 'Igni + Mot призывают «Тёмный саван»: все резисты и снижение урона. На нагруднике Push-варианта.', farm: 'Undercity + Подношение гармонии.', icon: 'rune' },
      { name: 'Цир', en: 'Cir', pair: 'Кве', pairEn: 'Que', priority: 2, title: 'Push: барьер Earthen Bulwark', effect: 'Cir + Que → «Земляной бастион» и барьер. Вторая пара на нагруднике Push.', farm: 'Undercity + гармония.', icon: 'rune' }
    ],
    runeFarm: 'PUSH: Igni+Mot + Cir+Que на нагруднике. ARGENT VEIL: Igni+Mot + Cem+Que на нагруднике. Фарм: Undercity + Подношение гармонии (ранг связи 1+).',
    gems: [
      { slot: 'Броня', gem: 'Рубин', en: 'Ruby (Strength)' },
      { slot: 'Оружие + оффхенд', gem: 'Рубин', en: 'Ruby (Holy damage mult.)' },
      { slot: 'Амулет', gem: 'Изумруд', en: 'Emerald (Poison res.)' },
      { slot: 'Кольцо 1', gem: 'Топаз', en: 'Topaz (Lightning res.)' },
      { slot: 'Кольцо 2', gem: 'Рубин', en: 'Ruby (Fire res.)' },
      { slot: 'Нагрудник Push', gem: 'Игни + Мот', en: 'Igni + Mot (+ Cir/Que в слотах)' },
      { slot: 'Нагрудник Argent', gem: 'Цем + Кве', en: 'Cem + Que' }
    ],
    farmActivities: [
      { id: 'cube', name: 'Хорадримский куб', en: 'Horadric Cube', icon: 'cube' },
      { id: 'boss', name: 'Боссы в логовах', en: 'Lair Bosses', icon: 'boss' },
      { id: 'undercity', name: 'Подземный город', en: 'Kurast Undercity', icon: 'undercity' },
      { id: 'helltide', name: 'Адский натиск', en: 'Helltide', icon: 'helltide' },
      { id: 'rupture', name: 'Разрывы Пандемония', en: 'Pandemonium Ruptures', icon: 'rupture' },
      { id: 'warplan', name: 'Военные планы', en: 'War Plans', icon: 'warplan' },
      { id: 'jeweler', name: 'Ювелир', en: 'Jeweler', icon: 'jeweler' }
    ],
    farm: [
      { title: 'Утреняя звезда вестника', en: "Herald's Morningstar", icon: 'cube', methods: ['best', 'cube', 'drop'], labels: ['ЛУЧШИЙ', 'КУБ', 'БОСС'], lines: ['<b>Белая булава 900</b> → «Улучшить до уникального».', 'Целевой босс: <b>Уривар</b> (Urivar).', 'Эпохальная — приоритет после Push-сборки.'], tip: 'Темпер: крит. урон. Трансфиг: Gem Strength на Morningstar.', sources: [['MrRonit', 'https://mobalytics.gg/diablo-4/builds/evade-hammerdin-destroys-endgame']] },
      { title: 'Корона Люциона', en: 'Crown of Lucion', icon: 'boss', methods: ['best', 'drop'], labels: ['АСТАРОТ', 'ДРОП'], lines: ['Падает с <b>Астарота</b> и из общего пула.', 'Эпохальная: до ~58.5% урона на 6 стаках.', 'Если не хватает Faith — <b>Шутовской гребень</b>.'], tip: 'Ключевой шлем обоих вариантов MrRonit.', sources: [['Wowhead', 'https://www.wowhead.com/diablo-4/item/crown-of-lucion-1944475']] },
      { title: 'Серебряная вуаль', en: 'Argent Veil', icon: 'boss', methods: ['best', 'cube'], labels: ['ARGENT VEIL', 'КУБ'], lines: ['Только для варианта <b>Argent Veil</b>.', 'Дроп: <b>Андарiel</b>. Куб: кольцо 900 → Unique.', 'В <b>Push</b> снимается → Celestial Strife.'], tip: 'Не вкладывай ресурсы, если цель — Push.', sources: [['Wowhead', 'https://www.wowhead.com/diablo-4/item/argent-veil-2429563']] },
      { title: 'Кольцо беззвездных небес', en: 'Ring of Starless Skies', icon: 'rupture', methods: ['best', 'cube'], labels: ['MYTHIC', 'КУБ'], lines: ['Push: обязательное эпохальное кольцо.', 'Крит + скорость атаки + механика −cost/+damage.', 'Помогает закрыть 100% crit cap.'], tip: 'Iconic Mythic приоритет для Push.', sources: [['Wowhead', 'https://www.wowhead.com/diablo-4/item/ring-of-starless-skies-1306338']] },
      { title: 'Прозрение Света ×5', en: "Light's Epiphany", icon: 'undercity', methods: ['best', 'cube'], labels: ['ОБЕРЕГИ', 'КУБ'], lines: ['5 частей комплекта на Истязании.', 'Undercity + хорадримские подношения.', 'Перекрутка дубликатов → +3 Disciple на каждом.'], tip: '6-й слот: Griswold\'s Opus.', sources: [['MrRonit', 'https://mobalytics.gg/diablo-4/builds/evade-hammerdin-destroys-endgame']] },
      { title: '100% блок + 100% крит', en: 'Key thresholds', icon: 'jeweler', methods: ['best', 'drop'], labels: ['БЛОК', 'КРИТ'], lines: ['<b>62–66% блок</b> (Bulwark, темпер нагрудник/штаны) + <b>Aegis</b> по КД → 100%.', '<b>100% крит</b>: перчатки, амулет, Morningstar, Starless Skies, печать.', 'После капов — темпер/MW <b>крит. урона</b>.'], tip: 'Paragon: Castle 9%, Beacon 11%, Shield Bearer 17.5%.', sources: [['MrRonit FAQ', 'https://mobalytics.gg/diablo-4/builds/evade-hammerdin-destroys-endgame']] },
      { title: 'Игни + Мот / рунные пары', en: 'Runewords', icon: 'rune', methods: ['best', 'drop'], labels: ['PUSH', 'ARGENT'], lines: ['Push: <b>Igni+Mot</b> + <b>Cir+Que</b> на нагруднике.', 'Argent Veil: <b>Igni+Mot</b> + <b>Cem+Que</b>.', 'Фарм: Undercity + гармония.'], tip: 'Не путай пары между вариантами!', sources: [['Runes', 'https://www.wowhead.com/diablo-4/guide/gear/runes-runewords']] }
    ],
    farmRoute: [
      { icon: 'cube', title: '1. Morningstar', note: 'Булава 900 → Upgrade to Unique (Urivar).' },
      { icon: 'boss', title: '2. Корона', note: 'Astaroth → Crown of Lucion.' },
      { icon: 'undercity', title: '3. Прозрение', note: '5 оберегов +3 Disciple + Griswold Opus.' },
      { icon: 'boss', title: '4. Argent Veil', note: 'Только Argent-вариант (Andariel).' },
      { icon: 'rune', title: '5. Руны', note: 'Igni/Mot + Cir/Que (Push) или Cem/Que (Argent).' },
      { icon: 'rupture', title: '6. Mythic', note: 'Starless Skies → Crown → Morningstar.' }
    ],
    progression: [
      'Blessed Hammer + Arbiter of Justice',
      'Утреняя звезда вестника (Urivar / Куб)',
      'Корона Люциона (Astaroth)',
      'Aspect of the Arbiter\'s Zephyr + Attacks Reduce Evade CD',
      '5× «Прозрение Света» +3 Disciple + Griswold\'s Opus',
      'Печать +1 слот оберегов',
      'Argent Veil-вариант: Angelic Masterwork, Disciple, Cem+Que',
      'Переход на Push: Indomitable, Bulwark, Redirected Force',
      '100% блок (Aegis + Shield Bearer) + 100% крит',
      'Снять Argent Veil → Starless Skies + Celestial Strife',
      'Эпохальные: Crown of Lucion → Ring of Starless Skies → Morningstar'
    ],
    keep: [
      '«Прозрение Света» и дубликаты для +3 Disciple',
      'Griswold\'s Opus',
      'Печать +1 слот / с крит. уроном',
      'Утреняя звезда вестника и Корона Люциона',
      'Argent Veil — пока играешь Argent-вариант',
      'Руны Igni, Mot, Cir, Que, Cem',
      'Предметы с блоком, критом, Lucky Hit Faith',
      'Осколки Пандемония'
    ],
    salvage: [
      'Argent Veil после перехода на Push',
      'Легендарки без нужных аспектов',
      'Чужие комплектные обереги',
      'Слабые печати после +1 слота и крит. урона'
    ]
  }
};
