import { MEDIA_ASSETS } from '../config/media';

export interface JourneyChapter {
  id: string;
  number: string;
  theme: 'dawn' | 'night' | 'ascent' | 'mist' | 'summit' | 'sunrise';
  imageSrc: string;
  imageCreditEn: string;
  imageCreditSi: string;
  titleEn: string;
  titleSi: string;
  bodyEn: string;
  bodySi: string;
  metricLabelEn: string;
  metricLabelSi: string;
  metricValue: string;
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    theme: 'dawn',
    imageSrc: MEDIA_ASSETS.sriPadaMountain.src!,
    imageCreditEn: MEDIA_ASSETS.sriPadaMountain.creditEn,
    imageCreditSi: MEDIA_ASSETS.sriPadaMountain.creditSi,
    titleEn: 'The Sacred Mountain',
    titleSi: 'පූජනීය සමනල ගිර',
    bodyEn:
      'Rising sharply above the Central Highlands of Sri Lanka to 2,243 meters, Sri Pada commands the horizon with an unmistakable conical silhouette visible across provinces.',
    bodySi:
      'මධ්‍යම කඳුකරයෙන් මීටර් 2,243 ක් ඉහළට නැඟෙන ශ්‍රී පාද කන්ද, පළාත් කිහිපයකටම දිස්වන සුවිශේෂී කේතු ආකාර හැඩයකින් යුක්තය.',
    metricLabelEn: 'Summit Elevation',
    metricLabelSi: 'මුදුනේ උස',
    metricValue: '2,243 m',
  },
  {
    id: 'chapter-02',
    number: '02',
    theme: 'night',
    imageSrc: MEDIA_ASSETS.nightPilgrimage.src!,
    imageCreditEn: MEDIA_ASSETS.nightPilgrimage.creditEn,
    imageCreditSi: MEDIA_ASSETS.nightPilgrimage.creditSi,
    titleEn: 'The Night Journey',
    titleSi: 'රාත්‍රී වන්දනා ගමන',
    bodyEn:
      'Most pilgrims begin the climb under starlight so they reach the summit terrace before daybreak. From valleys below, the illuminated stairway gleams like a golden thread up the mountainside.',
    bodySi:
      'හිරු උදාවට පෙර උඩමළුවට ළඟා වීම සඳහා බොහෝ වන්දනාකරුවෝ රාත්‍රී අඳුරේ ගමන් අරඹති. පහළ නිම්නවලට එය රන්වන් ආලෝක රේඛාවක් සේ දිස්වේ.',
    metricLabelEn: 'Traditional Season',
    metricLabelSi: 'වන්දනා සමය',
    metricValue: 'Dec – May',
  },
  {
    id: 'chapter-03',
    number: '03',
    theme: 'ascent',
    imageSrc: MEDIA_ASSETS.pilgrimageSteps.src!,
    imageCreditEn: MEDIA_ASSETS.pilgrimageSteps.creditEn,
    imageCreditSi: MEDIA_ASSETS.pilgrimageSteps.creditSi,
    titleEn: 'The Ascent',
    titleSi: 'ගල් පඩිපෙළ සහ දුෂ්කර නැග්ම',
    bodyEn:
      'Thousands of stone steps and historic iron chains guide climbers upward. Older pilgrims and first-timers (Kodukarayo) exchange words of encouragement—karunawai—at every landing.',
    bodySi:
      'දහස් ගණන් ගල් පඩිපෙළ සහ යකඩ දම්වැල් ඔස්සේ වන්දනාකරුවන් ඉහළට නඟිද්දී, "කරුණාවයි" යන ආශිර්වාද වදන සැමගේ සිත් ශක්තිමත් කරයි.',
    metricLabelEn: 'Historic Chains',
    metricLabelSi: 'ඓතිහාසික දම්වැල්',
    metricValue: '14th c.+',
  },
  {
    id: 'chapter-04',
    number: '04',
    theme: 'mist',
    imageSrc: MEDIA_ASSETS.cloudForest.src!,
    imageCreditEn: MEDIA_ASSETS.cloudForest.creditEn,
    imageCreditSi: MEDIA_ASSETS.cloudForest.creditSi,
    titleEn: 'The Mountain Mist',
    titleSi: 'මීදුම සහ වලාකුළු අඩවිය',
    bodyEn:
      'Above the tea estates, the trail enters the montane cloud forest of Peak Wilderness Sanctuary, where drifting mist cools the air and shrouds ancient gnarled trees.',
    bodySi:
      'තේ වතු පසුකර ඉහළට යත්ම මාර්ගය සමනල අඩවිය රක්ෂිතයේ මීදුමෙන් වැසුණු කඳුකර වනාන්තරයට පිවිසේ.',
    metricLabelEn: 'Sanctuary Status',
    metricLabelSi: 'රක්ෂිත තත්ත්වය',
    metricValue: 'UNESCO 2010',
  },
  {
    id: 'chapter-05',
    number: '05',
    theme: 'summit',
    imageSrc: MEDIA_ASSETS.summitCourtyard.src!,
    imageCreditEn: MEDIA_ASSETS.summitCourtyard.creditEn,
    imageCreditSi: MEDIA_ASSETS.summitCourtyard.creditSi,
    titleEn: 'The Sacred Summit',
    titleSi: 'පූජනීය උඩමළුව',
    bodyEn:
      'At the windswept crown stands the summit courtyard enclosing the sacred footprint shrine, sheltered beneath traditional Kandyan-style roofs and glowing brass oil lamps.',
    bodySi:
      'සුළඟ හමන කඳු මුදුනේ පූජනීය ශ්‍රී පාද පද්මය ආරක්ෂිතව වැඩ සිටින උඩමළුව සහ පිත්තල පහන් ආලෝකය දිස්වේ.',
    metricLabelEn: 'Coordinates',
    metricLabelSi: 'පිහිටීම',
    metricValue: '6.8096° N',
  },
  {
    id: 'chapter-06',
    number: '06',
    theme: 'sunrise',
    imageSrc: MEDIA_ASSETS.sunriseSummit.src!,
    imageCreditEn: MEDIA_ASSETS.sunriseSummit.creditEn,
    imageCreditSi: MEDIA_ASSETS.sunriseSummit.creditSi,
    titleEn: 'The Golden Sunrise',
    titleSi: 'අසිරිමත් හිරු උදාව',
    bodyEn:
      'As the sun crests the eastern horizon, warm amber light floods the cloud sea below—and on clear mornings, the mountain casts its crisp triangular shadow across the western sky.',
    bodySi:
      'නැගෙනහිර අහසින් හිරු නැඟෙත්ම පහළ වලාකුළු මුහුද රන්වන් වන අතර, පැහැදිලි උදෑසනක කන්දේ ත්‍රිකෝණාකාර සෙවනැල්ල බටහිර දෙසට දිස්වේ.',
    metricLabelEn: 'Peak Shadow',
    metricLabelSi: 'ත්‍රිකෝණ සෙවනැල්ල',
    metricValue: 'Ira Sewaya',
  },
];

export interface FaithTradition {
  id: string;
  traditionEn: string;
  traditionSi: string;
  sacredNameEn: string;
  sacredNameSi: string;
  descriptionEn: string;
  descriptionSi: string;
}

export const FAITH_TRADITIONS: FaithTradition[] = [
  {
    id: 'buddhist',
    traditionEn: 'Buddhism',
    traditionSi: 'බුදු දහම',
    sacredNameEn: 'Sri Pada · Samanala Kanda',
    sacredNameSi: 'ශ්‍රී පාදස්ථානය · සමනල ගිර',
    descriptionEn:
      'Revered according to Sri Lankan Buddhist chronicles as the sacred footprint left by Gautama Buddha during his third visit to the island, guarded by the deity Sumana Saman.',
    descriptionSi:
      'වංශකතා සම්ප්‍රදායට අනුව ගෞතම බුදුරජාණන් වහන්සේගේ තෙවන ලංකාගමනයේදී සුමන සමන් දෙවියන්ගේ ආරාධනයෙන් තැබූ ශ්‍රී පාද ලාංඡනය ලෙස වන්දනා කෙරේ.',
  },
  {
    id: 'hindu',
    traditionEn: 'Hinduism',
    traditionSi: 'හින්දු දහම',
    sacredNameEn: 'Sivanolipatham Malai',
    sacredNameSi: 'සිවනොලිපාදම් මලෙයි',
    descriptionEn:
      'Venerated in Tamil Hindu tradition as Sivanolipatham Malai—"Mountain of Shiva’s Light"—honoring the sacred footprint of Lord Shiva.',
    descriptionSi:
      'හින්දු බැතිමතුන් විසින් ශිව දෙවියන්ගේ ආලෝකයේ පාද සටහන හෙවත් "සිවනොලිපාදම් මලෙයි" ලෙස ගෞරවයෙන් වන්දනාමාන කරනු ලැබේ.',
  },
  {
    id: 'islamic',
    traditionEn: 'Islamic Tradition',
    traditionSi: 'ඉස්ලාම් සම්ප්‍රදාය',
    sacredNameEn: 'Jabal Adam · Al-Ruhun',
    sacredNameSi: 'ජබල් ආදම් (ආදම්ගේ කන්ද)',
    descriptionEn:
      'Known historically among Arab and Persian mariners and scholars such as Ibn Battuta as Jabal Adam, traditionally associated with Prophet Adam’s first footstep upon Earth.',
    descriptionSi:
      'ඉබන් බතූතා වැනි අරාබි දේශාටකයන් විසින් "ජබල් ආදම්" ලෙස හැඳින්වූ අතර, ආදම් නබිතුමා පොළොවට පා තැබූ ස්ථානය ලෙස ගෞරවයට පාත්‍ර වේ.',
  },
  {
    id: 'christian',
    traditionEn: 'Christian Accounts',
    traditionSi: 'ක්‍රිස්තියානි වාර්තා',
    sacredNameEn: 'Adam’s Peak · Pico de Adam',
    sacredNameSi: 'ඇඩම්ස් පීක්',
    descriptionEn:
      'Referred to by early European chroniclers as Pico de Adam, linking the mountain’s footprint tradition to Adam or St. Thomas in early colonial-era travel accounts.',
    descriptionSi:
      'පැරණි යුරෝපීය ලේඛනවල "පිකෝ ද ඇඩම්" ලෙස සඳහන් වන අතර, ආදම් හෝ ශාන්ත තෝමස් තුමා හා සම්බන්ධ සම්ප්‍රදායන් ලෙස සටහන් වී ඇත.',
  },
];

export interface HistoryMilestone {
  id: string;
  eraLabelEn: string;
  eraLabelSi: string;
  titleEn: string;
  titleSi: string;
  detailEn: string;
  detailSi: string;
  sourceNoteEn: string;
  sourceNoteSi: string;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    id: 'mahavamsa',
    eraLabelEn: 'c. 5th–6th Century CE (Chronicle Record)',
    eraLabelSi: 'ක්‍රි.ව. 5–6 සියවස් (වංශකතා සටහන්)',
    titleEn: 'Early Mention of Sumanakuta',
    titleSi: 'සුමනකූට පර්වතය පිළිබඳ මුල් සටහන්',
    detailEn:
      'The Pali chronicle Mahavamsa records the sacred tradition of Sumanakuta (Sumana’s Peak) in Sri Lanka’s central massif as a place of pilgrimage and reverence.',
    detailSi:
      'මහාවංශය ඇතුළු පැරණි පාලි වංශකතාවල සුමනකූට පර්වතය පූජනීය ස්ථානයක් ලෙස සඳහන් වේ.',
    sourceNoteEn: 'Historical Text · Mahavamsa',
    sourceNoteSi: 'මූලාශ්‍රය · මහාවංශය',
  },
  {
    id: 'vijayabahu',
    eraLabelEn: '1055–1110 CE',
    eraLabelSi: 'ක්‍රි.ව. 1055–1110',
    titleEn: 'Royal Patronage of King Vijayabahu I',
    titleSi: 'පළමුවන විජයබාහු රජුගේ අනුග්‍රහය',
    detailEn:
      'The Ambagamuwa rock inscription records King Vijayabahu I establishing land grants, resting halls (ambalams), and facilities for pilgrims ascending the summit.',
    detailSi:
      'අඹගමුව සෙල්ලිපියට අනුව පළමුවන විජයබාහු රජතුමා වන්දනාකරුවන්ගේ පහසුව උදෙසා අම්බලම්, දාන ශාලා සහ ගම්වර පූජා කළේය.',
    sourceNoteEn: 'Epigraphy · Ambagamuwa Rock Inscription',
    sourceNoteSi: 'සෙල්ලිපි · අඹගමුව සෙල්ලිපිය',
  },
  {
    id: 'nissankamalla',
    eraLabelEn: '1187–1196 CE',
    eraLabelSi: 'ක්‍රි.ව. 1187–1196',
    titleEn: 'Pilgrimage & Inscriptions of King Nissanka Malla',
    titleSi: 'නිශ්ශංකමල්ල රජුගේ සිරිපා වන්දනාව',
    detailEn:
      'King Nissanka Malla of Polonnaruwa ascended the peak and commemorated his royal pilgrimage in stone inscriptions including Bhagava Lena along the Ratnapura trail.',
    detailSi:
      'පොළොන්නරුවේ නිශ්ශංකමල්ල රජතුමා සිරිපා කරුණා කොට රත්නපුර මාර්ගයේ භගවා ලෙන ඇතුළු සෙල්ලිපිවල එය සටහන් තැබීය.',
    sourceNoteEn: 'Epigraphy · Bhagava Lena & Galpota',
    sourceNoteSi: 'සෙල්ලිපි · භගවා ලෙන සෙල්ලිපිය',
  },
  {
    id: 'ibn-battuta',
    eraLabelEn: 'c. 1344 CE',
    eraLabelSi: 'ක්‍රි.ව. 1344 පමණ',
    titleEn: 'Travel Account of Ibn Battuta',
    titleSi: 'ඉබන් බතූතාගේ දේශාටන වාර්තාව',
    detailEn:
      'Moroccan scholar Ibn Battuta climbed the mountain and documented the iron chains and stone steps riveted into the rock face to assist pilgrims along the steepest ledges.',
    detailSi:
      'මොරොක්කෝ ජාතික දේශාටක ඉබන් බතූතා සිරිපා නැඟ, දැඩි බෑවුම්වලදී වන්දනාකරුවන්ගේ ආරක්ෂාවට සවිකර තිබූ යකඩ දම්වැල් පිළිබඳව සිය වාර්තාවේ ලියා තැබීය.',
    sourceNoteEn: 'Travelogue · The Rihla',
    sourceNoteSi: 'දේශාටන වාර්තා · රිහ්ලා ග්‍රන්ථය',
  },
  {
    id: 'modern-sanctuary',
    eraLabelEn: '1940 & 2010 CE',
    eraLabelSi: 'ක්‍රි.ව. 1940 සහ 2010',
    titleEn: 'Peak Wilderness & UNESCO World Heritage',
    titleSi: 'සමනල අඩවිය රක්ෂිතය සහ ලෝක උරුමය',
    detailEn:
      'Designated the Peak Wilderness Sanctuary in 1940 and inscribed in 2010 as part of the Central Highlands of Sri Lanka UNESCO World Heritage Site for extraordinary biodiversity.',
    detailSi:
      '1940 දී සමනල අඩවිය වනජීවී රක්ෂිතය ලෙස ප්‍රකාශයට පත් කෙරුණු අතර 2010 දී මධ්‍යම කඳුකර යුනෙස්කෝ ලෝක උරුමයට ඇතුළත් විය.',
    sourceNoteEn: 'Conservation · UNESCO World Heritage',
    sourceNoteSi: 'සංරක්ෂණය · යුනෙස්කෝ ලෝක උරුමය',
  },
];

export interface PilgrimageRoute {
  id: 'nallathanniya' | 'palabaddala' | 'kuruwita' | 'murraywatte';
  nameEn: string;
  nameSi: string;
  startingPointEn: string;
  startingPointSi: string;
  distanceNoteEn: string;
  distanceNoteSi: string;
  durationNoteEn: string;
  durationNoteSi: string;
  overviewEn: string;
  overviewSi: string;
  terrainEn: string;
  terrainSi: string;
  weatherEn: string;
  weatherSi: string;
  safetyEn: string;
  safetySi: string;
  imageSrc: string | null;
  imageCreditEn: string;
  imageCreditSi: string;
  isPhotoPlaceholder: boolean;
  difficultyEn: string;
  difficultySi: string;
}

export const PILGRIMAGE_ROUTES: PilgrimageRoute[] = [
  {
    id: 'nallathanniya',
    nameEn: 'Nallathanniya / Hatton Route',
    nameSi: 'නල්ලතන්නිය / හැටන් මාර්ගය',
    startingPointEn: 'Nallathanniya (Maskeliya) · ~1,210 m',
    startingPointSi: 'නල්ලතන්නිය (මස්කෙළිය) · මීටර් ~1,210',
    distanceNoteEn: 'Approx. 7 km one way (shortest approach)',
    distanceNoteSi: 'ආසන්න වශයෙන් කි.මී. 7 (කෙටිම මාර්ගය)',
    durationNoteEn: '3–5+ hours ascending (varies significantly with pace & seasonal crowds)',
    durationNoteSi: 'පැය 3–5+ පමණ (ගමන් වේගය සහ ජන ඝනත්වය අනුව වෙනස් වේ)',
    overviewEn:
      'The most popular and well-illuminated pilgrimage route, passing Makara Thorana, Seetha Gangula, and Mahagiridambe toward the summit.',
    overviewSi:
      'මකර තොරණ, සීත ගඟුල සහ මහගිරිදඹේ පසුකරමින් වැඩිම වන්දනාකරුවන් පිරිසක් ගමන් ගන්නා විදුලි ආලෝකය සහිත ප්‍රධාන මාර්ගයයි.',
    terrainEn: 'Continuous stone and concrete steps with steep final ascent at Mahagiridambe.',
    terrainSi: 'දිගටම විහිදෙන ගල් සහ කොන්ක්‍රීට් පඩිපෙළ; මහගිරිදඹේ කොටසේ දැඩි බෑවුම.',
    weatherEn: 'Strong cold winds near Mahagiridambe and summit, especially 02:00–06:00.',
    weatherSi: 'විශේෂයෙන් අලුයම 2:00–6:00 අතර මහගිරිදඹේ සහ මළුව අවට දැඩි සීතල සහ සුළං පවතී.',
    safetyEn: 'Carry warm layers, stay hydrated, and expect slower queues during Poya weekends.',
    safetySi: 'උණුසුම් ඇඳුම් රැගෙන යන්න; පොහොය දිනවලදී තදබදය සඳහා සූදානම් වන්න.',
    imageSrc: MEDIA_ASSETS.hattonRoute.src,
    imageCreditEn: MEDIA_ASSETS.hattonRoute.creditEn,
    imageCreditSi: MEDIA_ASSETS.hattonRoute.creditSi,
    isPhotoPlaceholder: false,
    difficultyEn: 'Moderate–Steep · Illuminated in season',
    difficultySi: 'මධ්‍යම–දැඩි බෑවුම් · සමයේදී ආලෝකවත්',
  },
  {
    id: 'palabaddala',
    nameEn: 'Ratnapura / Palabaddala Route',
    nameSi: 'රත්නපුර / පලාබද්දල මාර්ගය',
    startingPointEn: 'Sri Palabaddala · ~420 m',
    startingPointSi: 'ශ්‍රී පලාබද්දල · මීටර් ~420',
    distanceNoteEn: 'Approx. 14–16 km one way from Palabaddala',
    distanceNoteSi: 'පලාබද්දල සිට ආසන්න වශයෙන් කි.මී. 14–16',
    durationNoteEn: '5–8+ hours ascending (depends on fitness and rest stops)',
    durationNoteSi: 'පැය 5–8+ පමණ (ශාරීරික යෝග්‍යතාවය සහ විවේක අනුව වෙනස් වේ)',
    overviewEn:
      'The ancient royal highway traversed by historical monarchs and chroniclers, winding past Bhagava Lena, Dharmaraja Gala, and Geththampana.',
    overviewSi:
      'පුරාණ රජවරුන් ගමන් ගත් ඓතිහාසික රජ මාවතයි. භගවා ලෙන, ධර්මරාජ ගල සහ ගෙත්තම්පාන පසුකර ඉහළට දිවේ.',
    terrainEn: 'Long forested river crossings, gradual lower climb, then steep stone staircases.',
    terrainSi: 'වනාන්තර මැදින් දිවෙන දිගු ගමන් මගක් සහ ඉහළ කොටසේ තියුණු ගල් පඩිපෙළ.',
    weatherEn: 'Humid lower forest transitioning rapidly into misty high-elevation chill.',
    weatherSi: 'පහළ වනාන්තරයේ උණුසුම් තෙත් ගතිය ඉහළදී සීතල මීදුමක් බවට පත්වේ.',
    safetyEn: 'Carry a reliable headlamp, leech protection in damp weather, and sufficient water.',
    safetySi: 'විදුලි පන්දමක්, ප්‍රමාණවත් ජලය සහ වැසි සමයේ කූඩැල්ලන්ගෙන් ආරක්ෂා වීමේ උපක්‍රම රැගෙන යන්න.',
    imageSrc: null,
    imageCreditEn: MEDIA_ASSETS.ratnapuraRoutePlaceholder.creditEn,
    imageCreditSi: MEDIA_ASSETS.ratnapuraRoutePlaceholder.creditSi,
    isPhotoPlaceholder: true,
    difficultyEn: 'Challenging · Historic Royal Trail',
    difficultySi: 'දුෂ්කර · ඓතිහාසික රජ මාවත',
  },
  {
    id: 'kuruwita',
    nameEn: 'Kuruwita / Erathna Route',
    nameSi: 'කුරුවිට / එරත්න මාර්ගය',
    startingPointEn: 'Erathna (via Kuruwita) · ~185 m',
    startingPointSi: 'එරත්න (කුරුවිට හරහා) · මීටර් ~185',
    distanceNoteEn: 'Approx. 12–14 km one way from Erathna trailhead',
    distanceNoteSi: 'එරත්න සිට ආසන්න වශයෙන් කි.මී. 12–14',
    durationNoteEn: '5–8+ hours ascending (merges with Palabaddala near Gangulathenna)',
    durationNoteSi: 'පැය 5–8+ පමණ (ගඟුලතැන්න අසලදී රත්නපුර මාර්ගයට එක්වේ)',
    overviewEn:
      'A serene wilderness approach through dense rainforest, waterfalls, and mountain streams before joining the Ratnapura trail above Gangulathenna.',
    overviewSi:
      'ඝන වැසි වනාන්තර, දිය ඇලි සහ දිය දහරා මැදින් ගමන් කර ගඟුලතැන්නේදී රත්නපුර මාර්ගයට සම්බන්ධ වන නිහඬ මාවතකි.',
    terrainEn: 'Natural forest paths, rocky roots, stream crossings, and stepped upper ridge.',
    terrainSi: 'ස්වාභාවික වනාන්තර මංපෙත්, ගල් මුල් සහ ඉහළ කොටසේ පඩිපෙළ.',
    weatherEn: 'Frequent afternoon showers and misty canopy; slippery rock steps after rain.',
    weatherSi: 'වැසි සහිත කාලගුණයේදී පඩිපෙළ ලිස්සන සුළු විය හැක.',
    safetyEn: 'Recommended for experienced hikers in daylight or well-equipped groups; less illuminated.',
    safetySi: 'පළපුරුදු වන්දනාකරුවන් සඳහා වඩාත් සුදුසුයි; රාත්‍රී ආලෝකය සීමිතය.',
    imageSrc: null,
    imageCreditEn: MEDIA_ASSETS.kuruwitaRoutePlaceholder.creditEn,
    imageCreditSi: MEDIA_ASSETS.kuruwitaRoutePlaceholder.creditSi,
    isPhotoPlaceholder: true,
    difficultyEn: 'Challenging · Wilderness Sanctuary',
    difficultySi: 'දුෂ්කර · වනාන්තර පරිසරය',
  },
  {
    id: 'murraywatte',
    nameEn: 'Murraywatte (Rajamally) Route',
    nameSi: 'මරේවත්ත (රාජමලේ) මාර්ගය',
    startingPointEn: 'Murraywatte Estate (Maskeliya)',
    startingPointSi: 'මරේවත්ත වතුයාය (මස්කෙළිය)',
    distanceNoteEn: 'Approx. 8–10 km one way (estate-side approach)',
    distanceNoteSi: 'ආසන්න වශයෙන් කි.මී. 8–10',
    durationNoteEn: '4–6+ hours ascending (depending on starting estate point)',
    durationNoteSi: 'පැය 4–6+ පමණ (ආරම්භක ස්ථානය අනුව වෙනස් වේ)',
    overviewEn:
      'A quieter highland trail ascending along tea estate ridges and mountain forest borders on the northern flank toward the Nallathanniya side.',
    overviewSi:
      'මස්කෙළිය උතුරු බෑවුමේ තේ වතු හා වන මායිම් ඔස්සේ ඉහළට දිවෙන නිස්කලංක වන්දනා මාර්ගයකි.',
    terrainEn: 'Estate footpaths transitioning into steep forest tracks and stepped ridge sections.',
    terrainSi: 'වතු මංපෙත් ඔස්සේ වනාන්තර මාර්ග සහ කඳු බෑවුම් වෙත පිවිසේ.',
    weatherEn: 'Exposed wind corridors on tea ridges and dense morning mist.',
    weatherSi: 'විවෘත කඳු වැටිවල සුළං සහ උදෑසන ඝන මීදුම පවතී.',
    safetyEn: 'Check local access permissions and avoid off-season solo treks without local guidance.',
    safetySi: 'ප්‍රාදේශීය ප්‍රවේශ අවසර විමසා බලා අවාරයේදී මඟ පෙන්වන්නෙකු සමඟ ගමන් කරන්න.',
    imageSrc: MEDIA_ASSETS.nallathanniya.src,
    imageCreditEn: MEDIA_ASSETS.nallathanniya.creditEn,
    imageCreditSi: MEDIA_ASSETS.nallathanniya.creditSi,
    isPhotoPlaceholder: false,
    difficultyEn: 'Moderate–Challenging · Quiet Trail',
    difficultySi: 'මධ්‍යම–දුෂ්කර · නිහඬ මාවත',
  },
];

export interface MapLocation {
  id: string;
  nameEn: string;
  nameSi: string;
  lat: number;
  lng: number;
  elevation: string;
  roleEn: string;
  roleSi: string;
  routeId?: 'nallathanniya' | 'palabaddala' | 'kuruwita' | 'murraywatte';
}

export const VERIFIED_MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'summit',
    nameEn: 'Sri Pada Summit (2,243 m)',
    nameSi: 'ශ්‍රී පාද උඩමළුව (මීටර් 2,243)',
    lat: 6.8096,
    lng: 80.4994,
    elevation: '2,243 m',
    roleEn: 'Sacred footprint shrine & summit terrace',
    roleSi: 'පූජනීය ශ්‍රී පාද පද්මය සහ උඩමළුව',
  },
  {
    id: 'nallathanniya',
    nameEn: 'Nallathanniya Trailhead',
    nameSi: 'නල්ලතන්නිය ආරම්භක ස්ථානය',
    lat: 6.8294,
    lng: 80.5242,
    elevation: '1,210 m',
    roleEn: 'Primary northern pilgrimage base',
    roleSi: 'ප්‍රධාන උතුරු වන්දනා කඳවුර',
    routeId: 'nallathanniya',
  },
  {
    id: 'hatton',
    nameEn: 'Hatton (Transport Hub)',
    nameSi: 'හැටන් (ප්‍රවාහන මධ්‍යස්ථානය)',
    lat: 6.8916,
    lng: 80.5955,
    elevation: '1,271 m',
    roleEn: 'Main railway & bus hub for Nallathanniya',
    roleSi: 'දුම්රිය සහ බස් ප්‍රවාහන මධ්‍යස්ථානය',
    routeId: 'nallathanniya',
  },
  {
    id: 'palabaddala',
    nameEn: 'Sri Palabaddala Trailhead',
    nameSi: 'ශ්‍රී පලාබද්දල ආරම්භක ස්ථානය',
    lat: 6.7875,
    lng: 80.4536,
    elevation: '420 m',
    roleEn: 'Historic Ratnapura royal route trailhead',
    roleSi: 'ඓතිහාසික රත්නපුර මාර්ගයේ ආරම්භය',
    routeId: 'palabaddala',
  },
  {
    id: 'ratnapura',
    nameEn: 'Ratnapura City',
    nameSi: 'රත්නපුර නගරය',
    lat: 6.6828,
    lng: 80.3992,
    elevation: '34 m',
    roleEn: 'Southern provincial gateway to Sri Pada',
    roleSi: 'දකුණු පිවිසුම් ප්‍රධාන නගරය',
    routeId: 'palabaddala',
  },
  {
    id: 'erathna',
    nameEn: 'Erathna / Kuruwita Trailhead',
    nameSi: 'එරත්න / කුරුවිට මාර්ගය',
    lat: 6.8142,
    lng: 80.3711,
    elevation: '185 m',
    roleEn: 'Wilderness western approach via Kuruwita',
    roleSi: 'වනාන්තර මැදින් වැටුණු බටහිර මාර්ගය',
    routeId: 'kuruwita',
  },
  {
    id: 'murraywatte',
    nameEn: 'Murraywatte Approach',
    nameSi: 'මරේවත්ත පිවිසුම',
    lat: 6.842,
    lng: 80.502,
    elevation: '1,340 m',
    roleEn: 'Northern estate ridge approach',
    roleSi: 'උතුරු තේ වතු කඳු වැටි මාර්ගය',
    routeId: 'murraywatte',
  },
];

export type GalleryCategory =
  | 'all'
  | 'mountain'
  | 'summit'
  | 'sunrise'
  | 'night'
  | 'steps'
  | 'shrine'
  | 'nallathanniya'
  | 'ratnapura'
  | 'forest';

export interface GalleryItem {
  id: string;
  categories: GalleryCategory[];
  src: string | null;
  isPlaceholder?: boolean;
  placeholderNoteEn?: string;
  placeholderNoteSi?: string;
  titleEn: string;
  titleSi: string;
  captionEn: string;
  captionSi: string;
  creditEn: string;
  creditSi: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-mountain',
    categories: ['mountain'],
    src: MEDIA_ASSETS.sriPadaMountain.src,
    titleEn: 'Sri Pada Conical Silhouette',
    titleSi: 'ශ්‍රී පාද කන්දේ කේතු ආකාර දසුන',
    captionEn:
      'Authentic view of Sri Pada (2,243 m) rising steeply from the Central Highlands of Sri Lanka.',
    captionSi: 'මධ්‍යම කඳුකරයෙන් මීටර් 2,243 ක් ඉහළට නැඟෙන ශ්‍රී පාද කන්දේ සැබෑ දසුන.',
    creditEn: MEDIA_ASSETS.sriPadaMountain.creditEn,
    creditSi: MEDIA_ASSETS.sriPadaMountain.creditSi,
  },
  {
    id: 'g-sunrise',
    categories: ['sunrise', 'summit', 'mountain'],
    src: MEDIA_ASSETS.sunriseSummit.src,
    titleEn: 'Sunrise Over the Highland Sea',
    titleSi: 'උඩමළුවෙන් දිස්වන හිරු උදාව',
    captionEn:
      'Early morning sunlight breaking across cloud-filled valleys as seen from the summit of Sri Pada.',
    captionSi: 'ශ්‍රී පාද මුදුනේ සිට පහළ වලාකුළු මුහුද මත උදාවන රන්වන් හිරු රැස්.',
    creditEn: MEDIA_ASSETS.sunriseSummit.creditEn,
    creditSi: MEDIA_ASSETS.sunriseSummit.creditSi,
  },
  {
    id: 'g-night',
    categories: ['night', 'nallathanniya', 'mountain'],
    src: MEDIA_ASSETS.nightPilgrimage.src,
    titleEn: 'Night Pilgrimage Trail of Light',
    titleSi: 'රාත්‍රී වන්දනාවේ ආලෝක රේඛාව',
    captionEn:
      'The lit pilgrimage corridor winding up the steep mountainside under cool highland night skies.',
    captionSi: 'රාත්‍රී අහස යට කඳු බෑවුම දිගේ ඉහළට දිවෙන ආලෝකවත් වන්දනා මාවත.',
    creditEn: MEDIA_ASSETS.nightPilgrimage.creditEn,
    creditSi: MEDIA_ASSETS.nightPilgrimage.creditSi,
  },
  {
    id: 'g-summit',
    categories: ['summit', 'shrine'],
    src: MEDIA_ASSETS.summitCourtyard.src,
    titleEn: 'Panoramic View From the Summit Terrace',
    titleSi: 'උඩමළුවේ සිට දිස්වන කඳුකර දර්ශනය',
    captionEn:
      'Sweeping highland ridges and reservoir valleys seen directly from the summit courtyard at 2,243 meters.',
    captionSi: 'මීටර් 2,243 ක් උස ශ්‍රී පාද උඩමළුවේ සිට දිස්වන මධ්‍යම කඳුකර සහ ජලාශ නිම්න දර්ශනය.',
    creditEn: MEDIA_ASSETS.summitCourtyard.creditEn,
    creditSi: MEDIA_ASSETS.summitCourtyard.creditSi,
  },
  {
    id: 'g-bell',
    categories: ['shrine', 'summit'],
    src: MEDIA_ASSETS.sacredShrineBell.src,
    titleEn: 'The Sacred Summit Bells',
    titleSi: 'උඩමළුවේ පූජනීය ඝණ්ටාර',
    captionEn:
      'Traditional brass bells on the summit terrace rung once for every completed Sri Pada pilgrimage.',
    captionSi: 'වන්දනා වාර ගණන සිහිපත් කරමින් නාද කරන උඩමළුවේ පිත්තල ඝණ්ටාර.',
    creditEn: MEDIA_ASSETS.sacredShrineBell.creditEn,
    creditSi: MEDIA_ASSETS.sacredShrineBell.creditSi,
  },
  {
    id: 'g-steps',
    categories: ['steps', 'nallathanniya'],
    src: MEDIA_ASSETS.pilgrimageSteps.src,
    titleEn: 'Pilgrimage Stone Steps & Handrails',
    titleSi: 'වන්දනා ගල් පඩිපෙළ සහ අත්වැල්',
    captionEn:
      'Granite and concrete steps climbing relentlessly along the mountainside toward the shrine.',
    captionSi: 'උඩමළුව දෙසට ඉහළට විහිදෙන ගල් පඩිපෙළ සහ ආරක්ෂිත අත්වැල්.',
    creditEn: MEDIA_ASSETS.pilgrimageSteps.creditEn,
    creditSi: MEDIA_ASSETS.pilgrimageSteps.creditSi,
  },
  {
    id: 'g-hatton',
    categories: ['steps', 'nallathanniya', 'shrine'],
    src: MEDIA_ASSETS.hattonRoute.src,
    titleEn: 'Wayside Buddha Shrine Along Hatton Route',
    titleSi: 'හැටන් මාර්ගයේ පිහිටි ලෙන් බුදු පිළිම වහන්සේ',
    captionEn:
      'A revered wayside reclining Buddha image sheltered beneath a mossy cliff along the Nallathanniya–Hatton climb.',
    captionSi: 'නල්ලතන්නිය–හැටන් වන්දනා මාර්ගය අද්දර ගල් ලෙනක වැඩ සිටින පූජනීය බුදු පිළිම වහන්සේ.',
    creditEn: MEDIA_ASSETS.hattonRoute.creditEn,
    creditSi: MEDIA_ASSETS.hattonRoute.creditSi,
  },
  {
    id: 'g-nallathanniya',
    categories: ['nallathanniya', 'mountain'],
    src: MEDIA_ASSETS.nallathanniya.src,
    titleEn: 'View From Nallathanniya Valley',
    titleSi: 'නල්ලතන්නිය නිම්නයෙන් දිස්වන සිරිපා කන්ද',
    captionEn:
      'Sri Pada towering behind Nallathanniya (Dalhousie), the northern trailhead town in Maskeliya.',
    captionSi: 'මස්කෙළිය නල්ලතන්නිය නගරයට පසුපසින් නැඟී සිටින සමනල ගිර.',
    creditEn: MEDIA_ASSETS.nallathanniya.creditEn,
    creditSi: MEDIA_ASSETS.nallathanniya.creditSi,
  },
  {
    id: 'g-night-sight',
    categories: ['night', 'steps'],
    src: MEDIA_ASSETS.nightSight.src,
    titleEn: 'Midnight Lantern Trail',
    titleSi: 'මධ්‍යම රාත්‍රී පහන් මාවත',
    captionEn:
      'Evening light illuminating the ascent path as pilgrims climb before dawn.',
    captionSi: 'අලුයම හිරු උදාවට පෙර මුදුනට ළඟා වීමට නඟින රාත්‍රී ආලෝකවත් මාවත.',
    creditEn: MEDIA_ASSETS.nightSight.creditEn,
    creditSi: MEDIA_ASSETS.nightSight.creditSi,
  },
  {
    id: 'g-forest',
    categories: ['forest', 'mountain'],
    src: MEDIA_ASSETS.cloudForest.src,
    titleEn: 'Peak Wilderness Cloud Forest',
    titleSi: 'සමනල අඩවිය වලාකුළු වනාන්තරය',
    captionEn:
      'Protected montane rainforest canopy inside the Peak Wilderness Sanctuary watershed.',
    captionSi: 'යුනෙස්කෝ ලෝක උරුම සමනල අඩවිය රක්ෂිතයේ සැබෑ කඳුකර වනාන්තර පද්ධතිය.',
    creditEn: MEDIA_ASSETS.cloudForest.creditEn,
    creditSi: MEDIA_ASSETS.cloudForest.creditSi,
  },
  {
    id: 'g-mist',
    categories: ['forest', 'sunrise'],
    src: MEDIA_ASSETS.sunriseMist.src,
    titleEn: 'Morning Mist & Sun Rays',
    titleSi: 'මීදුම සහ උදෑසන හිරු රැස්',
    captionEn:
      'Golden dawn beams sweeping through mountain fog along the upper Peak Wilderness ridges.',
    captionSi: 'සමනල අඩවිය ඉහළ කඳු වැටිවල මීදුම පසාරු කරමින් වැටෙන උදෑසන හිරු රැස්.',
    creditEn: MEDIA_ASSETS.sunriseMist.creditEn,
    creditSi: MEDIA_ASSETS.sunriseMist.creditSi,
  },
  {
    id: 'g-mist-trail',
    categories: ['forest', 'steps'],
    src: MEDIA_ASSETS.mistTrail.src,
    titleEn: 'Highland Slopes From the Footpath',
    titleSi: 'අඩිපාරෙන් දිස්වන මීදුම් කඳු වැටි',
    captionEn:
      'Distant highland ridges draped in mist viewed directly from the pilgrimage stairway.',
    captionSi: 'සිරිපා පඩිපෙළේ සිට දිස්වන මීදුමෙන් වැසුණු මධ්‍යම කඳුකර ශිඛර.',
    creditEn: MEDIA_ASSETS.mistTrail.creditEn,
    creditSi: MEDIA_ASSETS.mistTrail.creditSi,
  },
  {
    id: 'g-ratnapura-placeholder',
    categories: ['ratnapura', 'steps'],
    src: null,
    isPlaceholder: true,
    placeholderNoteEn:
      'Verified photograph needed for the Ratnapura / Sri Palabaddala route (Bhagava Lena & Geththampana). Replace `ratnapuraRoutePlaceholder.src` in `src/config/media.ts` with a real verified photo.',
    placeholderNoteSi:
      'රත්නපුර / ශ්‍රී පලාබද්දල මාර්ගය (භගවා ලෙන සහ ගෙත්තම්පාන) සඳහා සත්‍යාපිත ඡායාරූපයක් අවශ්‍යයි. `src/config/media.ts` හි සැබෑ ඡායාරූපයක් එක් කරන්න.',
    titleEn: 'Ratnapura / Sri Palabaddala Trail',
    titleSi: 'රත්නපුර / ශ්‍රී පලාබද්දල මාර්ගය',
    captionEn:
      'Reserved slot for an authentic, properly licensed photograph of the ancient Ratnapura royal pilgrimage path.',
    captionSi:
      'ඓතිහාසික රත්නපුර රජ මාවතේ සැබෑ, බලපත්‍රලත් ඡායාරූපයක් සඳහා වෙන් කළ ස්ථානය.',
    creditEn: MEDIA_ASSETS.ratnapuraRoutePlaceholder.creditEn,
    creditSi: MEDIA_ASSETS.ratnapuraRoutePlaceholder.creditSi,
  },
];

export interface NatureSpecies {
  id: string;
  scientificName: string;
  commonEn: string;
  commonSi: string;
  typeEn: string;
  typeSi: string;
  noteEn: string;
  noteSi: string;
}

export const NATURE_SPECIES: NatureSpecies[] = [
  {
    id: 'whistling-thrush',
    scientificName: 'Myophonus blighi',
    commonEn: 'Sri Lanka Whistling Thrush',
    commonSi: 'ලංකා අරංගයා',
    typeEn: 'Endemic Montane Bird',
    typeSi: 'ආවේණික කඳුකර පක්ෂියෙකි',
    noteEn:
      'A shy, cobalt-tinged bird of fast-flowing mist streams high within the Peak Wilderness forest.',
    noteSi: 'සමනල අඩවියේ සීතල දිය දහරා අසල වෙසෙන දුර්ලභ ආවේණික පක්ෂියෙකි.',
  },
  {
    id: 'maha-rath-mal',
    scientificName: 'Rhododendron arboreum zeylanicum',
    commonEn: 'Sri Lankan Mountain Rhododendron',
    commonSi: 'මහ රත් මල්',
    typeEn: 'Endemic Highland Flora',
    typeSi: 'ආවේණික කඳුකර ශාකයකි',
    noteEn:
      'Gnarled evergreen trees bursting with crimson blossoms across high windswept ridges above 1,500 meters.',
    noteSi: 'මීටර් 1,500 ට ඉහළ කඳු වැටිවල රතු පැහැති මල් පිපෙන සුවිශේෂී කඳුකර ශාකයකි.',
  },
  {
    id: 'purple-faced-langur',
    scientificName: 'Semnopithecus vetulus monticola',
    commonEn: 'Bear Monkey (Highland Purple-faced Langur)',
    commonSi: 'කළු වඳුරා (කඳුකර උප විශේෂය)',
    typeEn: 'Endemic Highland Primate',
    typeSi: 'ආවේණික කඳුකර වානරයෙකි',
    noteEn:
      'Thick-coated highland subspecies adapted to cold montane canopy habitats of the Central Highlands.',
    noteSi: 'මධ්‍යම කඳුකරයේ සීතල පරිසරයට හැඩගැසුණු ඝන ලොම් සහිත ආවේණික වඳුරු විශේෂයකි.',
  },
  {
    id: 'watershed',
    scientificName: 'Kelani · Kalu · Walawe · Mahaweli Basins',
    commonEn: 'Island Headwaters Sanctuary',
    commonSi: 'ශ්‍රී ලංකාවේ ප්‍රධාන ජල පෝෂක පද්ධතිය',
    typeEn: 'Hydrological Lifeline',
    typeSi: 'ජල විද්‍යාත්මක උරුමය',
    noteEn:
      'The cloud-catching moss forests of Peak Wilderness replenish major rivers flowing west, south, and east across Sri Lanka.',
    noteSi: 'මීදුමෙන් ජලය උරාගන්නා මෙම වනාන්තර දිවයිනේ මහා ගංගා කිහිපයකටම ජලය සපයයි.',
  },
];

export interface CulturalTradition {
  id: string;
  titleEn: string;
  titleSi: string;
  bodyEn: string;
  bodySi: string;
}

export const CULTURAL_TRADITIONS: CulturalTradition[] = [
  {
    id: 'karunawa',
    titleEn: 'The Language of Karunawa',
    titleSi: 'කරුණාවේ බස (සිරිපා වන්දනා ව්‍යවහාරය)',
    bodyEn:
      'Pilgrims traditionally avoid harsh speech on the mountain, greeting fellow climbers with "Karunawai" ("May compassion be with you") and encouraging one another upward.',
    bodySi:
      'සිරිපා අඩවියේදී සැර පරුෂ වචන බැහැර කර, හමුවන සැමට "කරුණාවයි" යනුවෙන් ආශිර්වාද කරමින් කට වරද්දා නොගෙන ගමන් කිරීම පැරණි සිරිතයි.',
  },
  {
    id: 'kodukarayo',
    titleEn: 'Kodukarayo & First-Time Rites',
    titleSi: 'කෝඩුකාරයෝ සහ පළමු වන්දනාව',
    bodyEn:
      'First-time climbers (Kirikodu) traditionally carry a white cloth bundle, tie a thread at Geththampana on the Ratnapura trail, and bathe at Seetha Gangula before the final climb.',
    bodySi:
      'පළමු වරට සිරිපා නඟින කෝඩුකාරයන් සීත ගඟුලෙන් ස්නානය කර, රත්නපුර මාර්ගයේ ගෙත්තම්පානේ නූල් බැඳ පිරිසිදු සිතින් උඩමළුවට පිවිසීම චාරිත්‍රයයි.',
  },
  {
    id: 'thunsarana',
    titleEn: 'Thunsarana Chants & the Summit Bell',
    titleSi: 'තුන්සරණ කවි සහ උඩමළුවේ ඝණ්ටාරය',
    bodyEn:
      'Poetic verses called Thunsarana echo softly across the ridges at night. At the summit, pilgrims ring the sacred bell once for each time they have completed the pilgrimage.',
    bodySi:
      'රාත්‍රී අඳුරේ ගයන තුන්සරණ කවි ගමන් වෙහෙස නිවයි. උඩමළුවේදී වන්දනාකරුවන් තමන් සිරිපා වැඳපුදා ගත් වාර ගණන සිහිපත් කරමින් ඝණ්ටාරය නාද කරති.',
  },
  {
    id: 'stewardship',
    titleEn: 'Environmental Stewardship',
    titleSi: 'පරිසරය සුරැකීමේ වගකීම',
    bodyEn:
      'Sacred respect includes protecting the fragile mountain watershed: carrying down all plastics, avoiding single-use polythene, and keeping streams pristine.',
    bodySi:
      'සමනල අඩවියේ දිය උල්පත් සහ වනාන්තර රැකගැනීම සඳහා ප්ලාස්ටික් හා පොලිතින් කසළ ආපසු රැගෙන ඒම සැබෑ වන්දනාකරුවන්ගේ යුතුකමයි.',
  },
];

export interface TravelGuideCard {
  id: string;
  titleEn: string;
  titleSi: string;
  pointsEn: string[];
  pointsSi: string[];
}

export const TRAVEL_GUIDE_CARDS: TravelGuideCard[] = [
  {
    id: 'season',
    titleEn: 'Pilgrimage Season & Timing',
    titleSi: 'වන්දනා සමය සහ සුදුසු කාලය',
    pointsEn: [
      'Traditional season runs from Unduvap Full Moon Poya (December) to Vesak Full Moon Poya (May).',
      'Off-season climbs (June–November) face heavy monsoon rains, mist, leeches, and unlit trails.',
      'Start night ascents around 01:00–02:00 from Nallathanniya (earlier for Ratnapura/Erathna) to witness sunrise.',
    ],
    pointsSi: [
      'සාම්ප්‍රදායික වන්දනා සමය උඳුවප් පොහොයේ (දෙසැම්බර්) සිට වෙසක් පොහොය (මැයි) දක්වා පවතී.',
      'අවාරයේදී (ජූනි–නොවැම්බර්) දැඩි මෝසම් වැසි, මීදුම සහ විදුලි ආලෝකය නොමැති වීම නිසා ගමන දුෂ්කරය.',
      'හිරු උදාව නැරඹීමට නල්ලතන්නියෙන් අලුයම 1:00–2:00 ට පමණ ගමන් ඇරඹීම සුලභය.',
    ],
  },
  {
    id: 'reaching',
    titleEn: 'Reaching the Trailheads',
    titleSi: 'ආරම්භක ස්ථාන වෙත ළඟා වීම',
    pointsEn: [
      'Nallathanniya side: Travel to Hatton via Colombo–Badulla railway or road, then seasonal buses or vans to Nallathanniya.',
      'Ratnapura side: Travel to Ratnapura town, then local transport toward Sri Palabaddala or Kuruwita–Erathna.',
      'Verify current train and seasonal bus schedules directly with Sri Lanka Railways / SLTB before travel.',
    ],
    pointsSi: [
      'නල්ලතන්නිය දෙසින්: කොළඹ–බදුල්ල දුම්රියෙන් හෝ බස් රථයෙන් හැටන් වෙත පැමිණ නල්ලතන්නිය බස් රථ ගත හැක.',
      'රත්නපුර දෙසින්: රත්නපුර නගරයට පැමිණ ශ්‍රී පලාබද්දල හෝ කුරුවිට–එරත්න දෙසට ගමන් කළ හැක.',
      'දුම්රිය හා බස් කාලසටහන් ගමනට පෙර නිල ආයතන හරහා තහවුරු කරගන්න.',
    ],
  },
  {
    id: 'packing',
    titleEn: 'Essential Preparation & Dress',
    titleSi: 'අත්‍යවශ්‍ය සූදානම සහ ඇඳුම්',
    pointsEn: [
      'Modest attire suitable for a sacred site; warm windproof jacket, beanie, and gloves for the summit chill.',
      'Supportive walking shoes with strong wet-stone grip, plus clean socks for the summit shrine area.',
      'Reusable water bottle, light snacks, personal medication, headlamp, and a bag to carry all waste back down.',
    ],
    pointsSi: [
      'පූජනීය ස්ථානයකට ගැළපෙන සංවර ඇඳුම්; මළුවේ දැඩි සීතලට ඔරොත්තු දෙන ජැකට් සහ හිස් වැසුම්.',
      'ලිස්සන සුළු ගල් පඩිවලට ගැළපෙන පාවහන් සහ උඩමළුවට යාමේදී භාවිතයට පිරිසිදු මේස්.',
      'නැවත භාවිත කළ හැකි ජල බෝතලයක්, අත්‍යවශ්‍ය ඖෂධ, විදුලි පන්දමක් සහ කසළ ආපසු ගෙන ඒමට බෑගයක්.',
    ],
  },
  {
    id: 'accessibility',
    titleEn: 'Accessibility & Safety Guidance',
    titleSi: 'ප්‍රවේශ්‍යතාව සහ ආරක්ෂාව',
    pointsEn: [
      'All routes involve thousands of steep stone steps with no vehicle or wheelchair access to the summit.',
      'Visitors with cardiac, respiratory, or severe knee conditions should consult a physician before climbing.',
      'Pace steadily, rest at wayside ambalams, and obey police/wildlife announcements during peak Poya crowds.',
    ],
    pointsSi: [
      'සියලු මාර්ගවල දහස් ගණන් දැඩි ගල් පඩි ඇති බැවින් මුදුනට වාහන හෝ රෝද පුටු ප්‍රවේශයක් නොමැත.',
      'හෘද රෝග, ශ්වසන අපහසුතා හෝ දණහිස් ආබාධ ඇති අය වෛද්‍ය උපදෙස් ලබාගැනීම අත්‍යවශ්‍ය වේ.',
      'විවේක ස්ථානවල මඳක් නතර වී සෙමින් ගමන් කරන්න; පොහොය තදබදයේදී ආරක්ෂක අංශ උපදෙස් පිළිපදින්න.',
    ],
  },
];
