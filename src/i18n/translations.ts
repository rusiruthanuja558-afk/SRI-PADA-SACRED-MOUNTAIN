export type Language = 'en' | 'si';

export interface TranslationDictionary {
  brandShort: string;
  brandFull: string;
  brandSinhala: string;
  presents: string;
  skipIntro: string;

  // Navigation
  navHome: string;
  navGallery: string;
  navAbout: string;
  navHistory: string;
  navRoutes: string;
  navExplore: string;
  navFilms: string;
  navGame: string;
  navNature: string;
  navCulture: string;
  navGuide: string;
  navMap: string;

  // Hero
  heroTitle: string;
  heroSubtitle: string;
  heroTagline: string;
  heroBtnJourney: string;
  heroBtnExplore: string;
  heroBtnFilm: string;
  heroBtnGame: string;
  heroScrollHint: string;

  // Journey Chapters
  journeyEyebrow: string;
  journeyHeading: string;
  journeyChapterLabel: string;
  sunriseBannerTitle: string;
  sunriseBannerSubtitle: string;

  // About
  aboutEyebrow: string;
  aboutTitle: string;
  aboutLead: string;
  aboutDistinctionNote: string;
  aboutTraditionsHeading: string;

  // History
  historyEyebrow: string;
  historyTitle: string;
  historyLead: string;

  // Routes & Map
  routesEyebrow: string;
  routesTitle: string;
  routesLead: string;
  routesDistanceLabel: string;
  routesDurationLabel: string;
  routesStartLabel: string;
  routesTerrainLabel: string;
  routesWeatherLabel: string;
  routesSafetyLabel: string;
  routesOfficialNotice: string;

  mapEyebrow: string;
  mapTitle: string;
  mapListToggle: string;
  mapViewToggle: string;
  mapTileNote: string;

  // Sri Pada 1600 Dedicated Play Page & Showcase
  gameEyebrow: string;
  gameTitle: string;
  gameSubtitle: string;
  gameIntro: string;
  gameOpenPageBtn: string;
  gamePlayBtn: string;
  gameOpenOriginalBtn: string;
  gameFullscreenBtn: string;
  gameExitFullscreenBtn: string;
  gameBackBtn: string;
  gameLoadingText: string;
  gameControlsHeading: string;
  gameKeyboardTitle: string;
  gameTouchTitle: string;
  gameKeyboardNote: string;
  gameTouchNote: string;
  gameCreatorCredit: string;
  gameEmbedNotice: string;
  gameReadyBadge: string;

  // Real Sri Pada Photography Gallery
  galleryEyebrow: string;
  galleryTitle: string;
  galleryLead: string;
  galleryAll: string;
  galleryPrev: string;
  galleryNext: string;
  galleryClose: string;
  photoPlaceholderBadge: string;
  photoPlaceholderHint: string;

  // Video Theatre
  theatreEyebrow: string;
  theatreTitle: string;
  theatreLead: string;
  theatrePlayBtn: string;
  theatreWatchSequence: string;
  theatreClosePlayer: string;
  theatreEnableSound: string;
  theatreMuteSound: string;
  theatreMediaNote: string;

  // Nature
  natureEyebrow: string;
  natureTitle: string;
  natureLead: string;

  // Culture
  cultureEyebrow: string;
  cultureTitle: string;
  cultureLead: string;

  // Travel Guide
  guideEyebrow: string;
  guideTitle: string;
  guideLead: string;
  guideDynamicNotice: string;
  guideOfficialLinksHeading: string;

  // Footer
  footerTitle: string;
  footerSub: string;
  footerCredit: string;
  footerAttributionNote: string;
  footerBackToTop: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandShort: 'SRI PADA',
    brandFull: 'SRI PADA – SACRED MOUNTAIN',
    brandSinhala: 'ශ්‍රී පාදස්ථානය – සිරිපාදේ',
    presents: 'PRESENTS',
    skipIntro: 'Skip Intro',

    navHome: 'Home',
    navGallery: 'Photography',
    navAbout: 'About',
    navHistory: 'History',
    navRoutes: 'Routes',
    navExplore: 'Explore',
    navFilms: 'Cinematic Films',
    navGame: 'Sri Pada 1600',
    navNature: 'Living Mountain',
    navCulture: 'Traditions',
    navGuide: 'Travel Guide',
    navMap: 'Location Map',

    heroTitle: 'SRI PADA',
    heroSubtitle: 'SACRED MOUNTAIN',
    heroTagline: 'A Journey Through Faith, Nature and Heritage',
    heroBtnJourney: 'Begin the Journey',
    heroBtnExplore: 'Explore Photography',
    heroBtnFilm: 'Watch Cinematic Film',
    heroBtnGame: 'Play Sri Pada 1600',
    heroScrollHint: 'Scroll to ascend from midnight to first light',

    journeyEyebrow: 'Digital Pilgrimage Exhibition',
    journeyHeading: 'From Midnight Darkness to Golden Sunrise',
    journeyChapterLabel: 'Chapter',
    sunriseBannerTitle: 'THE FIRST LIGHT OF THE SACRED MOUNTAIN',
    sunriseBannerSubtitle: 'Where the triangular shadow of Samanala Kanda meets the morning clouds',

    aboutEyebrow: 'The Sacred Mountain',
    aboutTitle: 'A Peak Revered Across Four Traditions',
    aboutLead:
      'Rising 2,243 meters in Sri Lanka’s Central Highlands, Sri Pada—also called Samanala Kanda—stands at the meeting point of ancient faith, biodiversity, and island geography.',
    aboutDistinctionNote:
      'Note on scholarship: Religious traditions shared below reflect centuries of lived devotion across communities and are presented distinctly from epigraphic and historical records.',
    aboutTraditionsHeading: 'Sacred Significance Across Faiths',

    historyEyebrow: 'Sacred History Timeline',
    historyTitle: 'The Legacy of Sri Pada',
    historyLead:
      'From early Pali chronicles and medieval royal endowments to travelers’ accounts across the Indian Ocean world.',

    routesEyebrow: 'Pilgrimage Route Explorer',
    routesTitle: 'Paths to the Sacred Summit',
    routesLead:
      'Four principal mountain trails converge toward the summit sanctuary, each offering distinct terrain, forest ecology, and heritage.',
    routesDistanceLabel: 'Approximate Distance',
    routesDurationLabel: 'Estimated Ascent',
    routesStartLabel: 'Trailhead',
    routesTerrainLabel: 'Terrain Profile',
    routesWeatherLabel: 'Weather Advisory',
    routesSafetyLabel: 'Safety Guidance',
    routesOfficialNotice:
      'Trail conditions, lighting hours, and weather advisories change seasonally. Always verify current guidance with local authorities and Nallathanniya / Ratnapura police checkpoints before departing.',

    mapEyebrow: 'Geographic Orientation',
    mapTitle: 'Sacred Peak & Trailhead Map',
    mapListToggle: 'Accessible List View',
    mapViewToggle: 'Interactive Map View',
    mapTileNote:
      'Verified WGS84 geographic coordinates with custom topographic contour grid and OpenStreetMap attribution.',

    gameEyebrow: 'Dedicated Interactive Game Page',
    gameTitle: 'SRI PADA 1600 – PLAY GAME',
    gameSubtitle: 'Step into the 1600 CE night pilgrimage of Punchirala at sripada1600.online',
    gameIntro:
      'Sri Pada 1600 is an interactive browser pilgrimage game created by independent Sri Lankan developer pasi-lk. Open the dedicated game player below—the game loads directly from sripada1600.online only when you press Play Game.',
    gameOpenPageBtn: 'Open Play Game Page',
    gamePlayBtn: 'Play Game',
    gameOpenOriginalBtn: 'Open Original Game',
    gameFullscreenBtn: 'Fullscreen',
    gameExitFullscreenBtn: 'Exit Fullscreen',
    gameBackBtn: 'Back to Website',
    gameLoadingText: 'Loading Sri Pada 1600 from sripada1600.online…',
    gameControlsHeading: 'Authentic Game Controls (sripada1600.online)',
    gameKeyboardTitle: 'Keyboard Controls',
    gameTouchTitle: 'Mobile Touch Controls (Supported)',
    gameKeyboardNote:
      'W A S D / Arrow Keys: Move & climb · Shift: Run · Space: Jump & Hold Chains Tight · A / D: Left & Right Hand Chain Grip · E: Interact / Torch',
    gameTouchNote:
      'Native on-screen mobile buttons included in the original game: Jump, Run, Torch, Rest, and Left / Right hand chain grips.',
    gameCreatorCredit:
      'Original Game Creator: pasi-lk (https://sripada1600.online/) · Embedded with attribution by RIXORA STUDIO',
    gameEmbedNotice:
      'If your browser blocks cross-origin framing or if an authorized self-hosted build is preferred, click Open Original Game to launch sripada1600.online directly in a new tab.',
    gameReadyBadge: 'Iframe Embedding Supported · Ready on Click',

    galleryEyebrow: 'Authentic Archival Collection',
    galleryTitle: 'Real Sri Pada Photography Gallery',
    galleryLead:
      'Explore genuine, properly licensed photographs of Samanala Kanda, the sacred summit, dawn above the clouds, night pilgrimages, stone steps, and Peak Wilderness forests. Categories awaiting verified photos display an honest media placeholder.',
    galleryAll: 'All Photographs',
    galleryPrev: 'Previous photograph',
    galleryNext: 'Next photograph',
    galleryClose: 'Close fullscreen viewer',
    photoPlaceholderBadge: 'Verified Photo Placeholder',
    photoPlaceholderHint: 'Owner action: add a verified real photograph in src/config/media.ts',

    theatreEyebrow: 'Sri Pada Cinematic Theatre',
    theatreTitle: 'Documentary Film Slots',
    theatreLead:
      'Background footage remains muted across the site. Open any film frame below to watch configured documentaries and manually enable or mute sound.',
    theatrePlayBtn: 'Open Film Player',
    theatreWatchSequence: 'Opening Cinema Frame',
    theatreClosePlayer: 'Close Theatre Player',
    theatreEnableSound: 'Enable Sound',
    theatreMuteSound: 'Mute Sound',
    theatreMediaNote:
      'Film slot awaiting licensed MP4 or YouTube URL in src/config/media.ts. Website audio remains silent unless a real video with sound is enabled here.',

    natureEyebrow: 'The Living Mountain',
    natureTitle: 'Peak Wilderness Sanctuary',
    natureLead:
      'Surrounding the sacred cone lies a UNESCO-inscribed montane cloud forest that feeds Sri Lanka’s major river basins and shelters rare highland species.',

    cultureEyebrow: 'Traditions of the Pilgrimage',
    cultureTitle: 'Living Customs of Karunawa',
    cultureLead:
      'For centuries, pilgrims of all backgrounds have climbed with mutual respect, poetic chants, and a shared code of humility toward the mountain.',

    guideEyebrow: 'Practical Preparation',
    guideTitle: 'Pilgrim & Visitor Travel Guide',
    guideLead:
      'Essential preparation for navigating the traditional December–May pilgrimage season safely and sustainably.',
    guideDynamicNotice:
      'Transport timetables, weather forecasts, and seasonal temple schedules vary by date and lunar calendar. Consult official Sri Lankan meteorological and transport agencies prior to travel.',
    guideOfficialLinksHeading: 'Official Reference Sources',

    footerTitle: 'SRI PADA – SACRED MOUNTAIN',
    footerSub: 'ශ්‍රී පාදස්ථානය – සිරිපාදේ',
    footerCredit: 'Designed & Developed by RIXORA STUDIO',
    footerAttributionNote:
      'Real Sri Pada photography licensed under Creative Commons on Wikimedia Commons with photographer attribution; unverified route slots mark owner media placeholders; Sri Pada 1600 credits pasi-lk (sripada1600.online).',
    footerBackToTop: 'Back to Summit Top',
  },
  si: {
    brandShort: 'ශ්‍රී පාදය',
    brandFull: 'ශ්‍රී පාදස්ථානය – සිරිපාදේ',
    brandSinhala: 'SRI PADA – SACRED MOUNTAIN',
    presents: 'ඉදිරිපත් කිරීමකි',
    skipIntro: 'හැඳින්වීම මඟහරින්න',

    navHome: 'මුල් පිටුව',
    navGallery: 'ඡායාරූප',
    navAbout: 'හැඳින්වීම',
    navHistory: 'ඉතිහාසය',
    navRoutes: 'මාර්ග',
    navExplore: 'තවත්',
    navFilms: 'සිනමා අත්දැකීම',
    navGame: 'සිරිපාදේ 1600',
    navNature: 'සොබාදහම',
    navCulture: 'සම්ප්‍රදායන්',
    navGuide: 'සංචාරක මාර්ගෝපදේශය',
    navMap: 'ස්ථාන සිතියම',

    heroTitle: 'ශ්‍රී පාදස්ථානය',
    heroSubtitle: 'සිරිපාදේ · සමනල ගිර',
    heroTagline: 'ශ්‍රද්ධාව, සොබාදහම සහ උරුමය හරහා සිරිපා වන්දනා ගමනක්',
    heroBtnJourney: 'වන්දනා ගමන අරඹන්න',
    heroBtnExplore: 'සැබෑ ඡායාරූප බලන්න',
    heroBtnFilm: 'සිනමා දැක්ම නරඹන්න',
    heroBtnGame: 'සිරිපාදේ 1600 ක්‍රීඩා කරන්න',
    heroScrollHint: 'රාත්‍රී අඳුරේ සිට අරුණෝදය දක්වා ඉහළට ගමන් කිරීමට පහළට යන්න',

    journeyEyebrow: 'ඩිජිටල් වන්දනා ප්‍රදර්ශනය',
    journeyHeading: 'රාත්‍රී අන්ධකාරයේ සිට රන්වන් අරුණෝදය දක්වා',
    journeyChapterLabel: 'පරිච්ඡේදය',
    sunriseBannerTitle: 'සමනල ගිර මත උදාවන අසිරිමත් හිරු',
    sunriseBannerSubtitle: 'සමනල කන්දේ අද්විතීය සෙවනැල්ල උදෑසන වලාකුළු මත සිතුවම් වන මොහොත',

    aboutEyebrow: 'ශ්‍රී පාදස්ථානය පිළිබඳව',
    aboutTitle: 'සිව් මහා ආගමික උරුමයන් හමුවන පුණ්‍ය භූමිය',
    aboutLead:
      'ශ්‍රී ලංකාවේ මධ්‍යම කඳුකරයේ මීටර් 2,243 ක් උසින් පිහිටි ශ්‍රී පාද කන්ද හෙවත් සමනල ගිර ශ්‍රද්ධාව, ජෛව විවිධත්වය සහ දිවයිනේ භූගෝලීය උරුමය එකට එක් කරන මුදුන් මල්කඩකි.',
    aboutDistinctionNote:
      'විද්වත් සටහන: මෙහි දැක්වෙන ආගමික විශ්වාසයන් සහ සම්ප්‍රදායන් ඓතිහාසික සෙල්ලිපි හා ලේඛනගත ඉතිහාසයෙන් පැහැදිලිව වෙන්කොට ගෞරවනීය ලෙස ඉදිරිපත් කර ඇත.',
    aboutTraditionsHeading: 'ආගමික හා සංස්කෘතික වැදගත්කම',

    historyEyebrow: 'ශ්‍රී පාදයේ ඓතිහාසික උරුමය',
    historyTitle: 'ශතවර්ෂ ගණනාවක උරුමය',
    historyLead:
      'පුරාණ පාලි වංශකතා සහ රාජකීය සෙල්ලිපිවල සිට ඉන්දියන් සාගරයේ දේශාටකයන්ගේ වාර්තා දක්වා විහිදෙන ඓතිහාසික ගමන් මග.',

    routesEyebrow: 'සිරිපා වන්දනා මාර්ග',
    routesTitle: 'පූජනීය උඩමළුව වෙත දිවෙන මංපෙත්',
    routesLead:
      'විවිධ භූ විෂමතා, වනාන්තර පරිසර සහ ඓතිහාසික උරුමයන්ගෙන් යුත් ප්‍රධාන වන්දනා මාර්ග හතර උඩමළුවේදී එකට හමු වේ.',
    routesDistanceLabel: 'ආසන්න දුර',
    routesDurationLabel: 'ගතවන කාලය',
    routesStartLabel: 'ආරම්භක ස්ථානය',
    routesTerrainLabel: 'භූමි ස්වභාවය',
    routesWeatherLabel: 'කාලගුණික උපදෙස්',
    routesSafetyLabel: 'ආරක්ෂක උපදෙස්',
    routesOfficialNotice:
      'මාර්ග තත්ත්වයන්, විදුලි ආලෝකය සහ කාලගුණය සෘතු අනුව වෙනස් වේ. ගමන ආරම්භ කිරීමට පෙර නිල බලධාරීන්ගේ සහ ප්‍රාදේශීය පොලිස් මුරපොළවල උපදෙස් විමසන්න.',

    mapEyebrow: 'භූගෝලීය පිහිටීම',
    mapTitle: 'සිරිපා කන්ද සහ ආරම්භක ස්ථාන සිතියම',
    mapListToggle: 'ලැයිස්තු දසුන',
    mapViewToggle: 'සිතියම් දසුන',
    mapTileNote:
      'සත්‍යාපිත WGS84 භූගෝලීය ඛණ්ඩාංක සහ භූ ලක්ෂණ ජාලය සමඟ OpenStreetMap දත්ත.',

    gameEyebrow: 'විශේෂ ක්‍රීඩා පිටුව',
    gameTitle: 'සිරිපාදේ 1600 – ක්‍රීඩා කරන්න',
    gameSubtitle: '1600 වසරේ පුංචිරාල සමඟ සිදු කරන ඓතිහාසික සිරිපා වන්දනා ගමන (sripada1600.online)',
    gameIntro:
      'සිරිපාදේ 1600 යනු ශ්‍රී ලාංකික නිර්මාණකරු pasi-lk විසින් ගොඩනඟන ලද සජීවී බ්‍රවුසර ක්‍රීඩාවකි. පහතින් ක්‍රීඩා පිටුව විවෘත කර "ක්‍රීඩාව අරඹන්න" එබූ විට පමණක් ක්‍රීඩාව පූරණය වේ.',
    gameOpenPageBtn: 'ක්‍රීඩා පිටුව විවෘත කරන්න',
    gamePlayBtn: 'ක්‍රීඩාව අරඹන්න',
    gameOpenOriginalBtn: 'මුල් ක්‍රීඩාව විවෘත කරන්න',
    gameFullscreenBtn: 'පූර්ණ තිරය',
    gameExitFullscreenBtn: 'පූර්ණ තිරයෙන් ඉවත්වන්න',
    gameBackBtn: 'වෙබ් අඩවියට ආපසු',
    gameLoadingText: 'sripada1600.online වෙතින් ක්‍රීඩාව පූරණය වෙමින් පවතී…',
    gameControlsHeading: 'මුල් ක්‍රීඩාවේ පාලන උපදෙස් (sripada1600.online)',
    gameKeyboardTitle: 'යතුරුපුවරු පාලන',
    gameTouchTitle: 'ජංගම ස්පර්ශ පාලන (සහාය දක්වයි)',
    gameKeyboardNote:
      'W A S D / ඊතල යතුරු: ගමන් කිරීම · Shift: දුවන්න · Space: පනින්න / දම්වැල් තදින් අල්ලගන්න · A / D: වම් සහ දකුණු අත ග්‍රහණය · E: පන්දම / ක්‍රියා',
    gameTouchNote:
      'මුල් ක්‍රීඩාවේ ජංගම උපාංග සඳහා ස්පර්ශ බොත්තම් (පනින්න, දුවන්න, පන්දම, විවේක සහ අත් ග්‍රහණ) ඇතුළත් වේ.',
    gameCreatorCredit:
      'මුල් නිර්මාණකරු: pasi-lk (https://sripada1600.online/) · RIXORA STUDIO ගෞරවනීය දායකත්වය',
    gameEmbedNotice:
      'ඔබගේ බ්‍රවුසරය බාහිර iframe සීමා කරන්නේ නම් හෝ වෙනම ටැබ් එකකින් ක්‍රීඩා කිරීමට අවශ්‍ය නම් "මුල් ක්‍රීඩාව විවෘත කරන්න" බොත්තම ඔබන්න.',
    gameReadyBadge: 'සජීවී Iframe සහාය ඇත · ක්ලික් කළ විට පූරණය වේ',

    galleryEyebrow: 'සැබෑ ඡායාරූප එකතුව',
    galleryTitle: 'සත්‍ය ශ්‍රී පාද ඡායාරූප ගැලරිය',
    galleryLead:
      'සමනල කන්ද, පූජනීය උඩමළුව, හිරු උදාව, රාත්‍රී වන්දනාව, ගල් පඩිපෙළ සහ වලාකුළු වනාන්තරවල සැබෑ බලපත්‍රලත් ඡායාරූප නරඹන්න. සත්‍ය ඡායාරූප නොමැති මාර්ග සඳහා පැහැදිලි මාධ්‍ය ස්ථාන දක්වා ඇත.',
    galleryAll: 'සියලු ඡායාරූප',
    galleryPrev: 'පෙර ඡායාරූපය',
    galleryNext: 'ඊළඟ ඡායාරූපය',
    galleryClose: 'වසන්න',
    photoPlaceholderBadge: 'සත්‍යාපිත ඡායාරූප ස්ථානය',
    photoPlaceholderHint: 'වෙබ් හිමිකරු සඳහා: src/config/media.ts හි සැබෑ ඡායාරූපයක් එක් කරන්න',

    theatreEyebrow: 'ශ්‍රී පාදයේ සිනමා අත්දැකීම',
    theatreTitle: 'වාර්තාමය චිත්‍රපට අංශය',
    theatreLead:
      'වෙබ් අඩවියේ පසුබිම් දසුන් නිහඬව පවතී. පහත සිනමා පෙට්ටිය විවෘත කර බලපත්‍රලත් වීඩියෝ සඳහා ශබ්දය සක්‍රීය කිරීමට හෝ නිහඬ කිරීමට හැකිය.',
    theatrePlayBtn: 'චිත්‍රපට තිරය විවෘත කරන්න',
    theatreWatchSequence: 'සිනමා රාමුව විවෘත වේ',
    theatreClosePlayer: 'සිනමා තිරය වසන්න',
    theatreEnableSound: 'ශබ්දය සක්‍රීය කරන්න',
    theatreMuteSound: 'ශබ්දය නිහඬ කරන්න',
    theatreMediaNote:
      'src/config/media.ts හි බලපත්‍රලත් MP4 හෝ YouTube සබැඳියක් එක් කරන තෙක් මෙම චිත්‍රපට ස්ථානය නිහඬව පවතී.',

    natureEyebrow: 'සමනල ගිරේ සොබාදහම',
    natureTitle: 'සමනල අඩවිය ජෛව විවිධත්ව උරුමය',
    natureLead:
      'පූජනීය කඳු මුදුන වටා පිහිටි යුනෙස්කෝ ලෝක උරුම වලාකුළු වනාන්තරය ශ්‍රී ලංකාවේ ප්‍රධාන ගංගාවන්හි ජල පෝෂක කලාපයයි.',

    cultureEyebrow: 'සිරිපා වන්දනා සම්ප්‍රදායන්',
    cultureTitle: 'කරුණාවේ සංස්කෘතික සම්ප්‍රදාය',
    cultureLead:
      'සියලු ජන කොටස් අතර අන්‍යෝන්‍ය ගෞරවය, තුන්සරණ කවි සහ පරිසරයට ඇති කරුණාව පෙරදැරි කරගත් සිරිපා වන්දනා සංස්කෘතිය.',

    guideEyebrow: 'වන්දනා පෙර සූදානම',
    guideTitle: 'සංචාරක සහ වන්දනා මාර්ගෝපදේශය',
    guideLead:
      'සාම්ප්‍රදායික උඳුවප් සිට වෙසක් පොහොය දක්වා වූ වන්දනා සමයේදී ආරක්ෂිතව සහ පරිසර හිතකාමීව ගමන් කිරීමට උපදෙස්.',
    guideDynamicNotice:
      'ප්‍රවාහන කාලසටහන්, කාලගුණ වාර්තා සහ වන්දනා සමයේ වේලාවන් දිනෙන් දින වෙනස් විය හැක. ගමනට පෙර නිල රාජ්‍ය ආයතන මඟින් තොරතුරු තහවුරු කරගන්න.',
    guideOfficialLinksHeading: 'නිල තොරතුරු මූලාශ්‍ර',

    footerTitle: 'ශ්‍රී පාදස්ථානය – සිරිපාදේ',
    footerSub: 'SRI PADA – SACRED MOUNTAIN',
    footerCredit: 'නිර්මාණය සහ සංවර්ධනය: RIXORA STUDIO',
    footerAttributionNote:
      'සැබෑ ශ්‍රී පාද ඡායාරූප Wikimedia Commons Creative Commons බලපත්‍ර යටතේ ඡායාරූප ශිල්පීන්ගේ නාමයන් සමඟ ඉදිරිපත් කෙරේ; සිරිපාදේ 1600 මුල් ක්‍රීඩාව pasi-lk (sripada1600.online) සතුය.',
    footerBackToTop: 'ඉහළට යන්න',
  },
};
