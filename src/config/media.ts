/**
 * Centralized Verified Photography & Video Registry for Sri Pada – Sacred Mountain.
 *
 * Authentic Creative Commons Sri Pada photographs stored in /src/assets/photos/
 * carry full photographer & license attribution. Slots marked `isPlaceholder: true`
 * have no verified local photo yet and render a clear replacement notice for the website owner.
 */

export interface MediaAsset {
  id: string;
  src: string | null;
  altEn: string;
  altSi: string;
  creditEn: string;
  creditSi: string;
  licenseUrl?: string;
  isPlaceholder: boolean;
  placeholderLabelEn?: string;
  placeholderLabelSi?: string;
}

export interface VideoMediaConfig {
  id: string;
  category:
    | 'sunrise'
    | 'night'
    | 'documentary'
    | 'summit'
    | 'nature'
    | 'culture'
    | 'aerial';
  posterSrc: string;
  mp4Url?: string;
  youtubeEmbedUrl?: string;
  durationLabel: string;
  titleEn: string;
  titleSi: string;
  descriptionEn: string;
  descriptionSi: string;
  attributionEn: string;
  attributionSi: string;
}

export const MEDIA_ASSETS = {
  sriPadaMountain: {
    id: 'sri-pada-mountain',
    src: '/src/assets/photos/sri_pada_mountain.jpg',
    altEn: 'Real view of the conical summit of Sri Pada (Adam’s Peak) above Sri Lanka’s highlands',
    altSi: 'ශ්‍රී ලංකාවේ මධ්‍යම කඳුකරයෙන් ඉහළට නැඟෙන ශ්‍රී පාද කන්දේ සැබෑ දසුන',
    creditEn: 'Photo: Bernard Gagnon · CC BY-SA 3.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Bernard Gagnon · CC BY-SA 3.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Pada_04.jpg',
    isPlaceholder: false,
  },
  sunriseSummit: {
    id: 'sunrise-summit',
    src: '/src/assets/photos/sri_pada_sunrise_summit.jpg',
    altEn: 'Real golden sunrise above the mountain ridges photographed from Sri Pada summit',
    altSi: 'ශ්‍රී පාද උඩමළුවේ සිට දිස්වන සැබෑ රන්වන් හිරු උදාව',
    creditEn: 'Photo: Ravindu Prabasha Balasooriya · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Ravindu Prabasha Balasooriya · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:A_view_of_the_sunrise.jpg',
    isPlaceholder: false,
  },
  sunriseMist: {
    id: 'sunrise-mist',
    src: '/src/assets/photos/sri_pada_sunrise_mist.jpg',
    altEn: 'Real morning sunlight breaking across dense mist around the upper ridges of Sri Pada',
    altSi: 'සමනල ගිර අවට ඝන මීදුම අතරින් විහිදෙන උදෑසන හිරු රැස්',
    creditEn: 'Photo: Kalablink · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Kalablink · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl:
      'https://commons.wikimedia.org/wiki/File:Dense_fog_spreads_throughout_whole_atmosphere_near_to_top_of_mountains_beyond_the_sun_rays.jpg',
    isPlaceholder: false,
  },
  nightPilgrimage: {
    id: 'night-pilgrimage',
    src: '/src/assets/photos/sri_pada_night_pilgrimage.jpg',
    altEn: 'Real night photograph of Sri Pada mountain with the illuminated pilgrimage path glowing up the slope',
    altSi: 'රාත්‍රී අන්ධකාරය මැද ආලෝකවත් වූ ශ්‍රී පාද වන්දනා මාර්ගයේ සැබෑ දසුන',
    creditEn: 'Photo: Lasitha Sandeepa Kurukula Arachchi · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Lasitha Sandeepa Kurukula Arachchi · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Siripada.jpg',
    isPlaceholder: false,
  },
  nightSight: {
    id: 'night-sight',
    src: '/src/assets/photos/sri_pada_night_sight.jpg',
    altEn: 'Real night pilgrimage view toward the lit Sri Pada ridge and steps',
    altSi: 'රාත්‍රී වන්දනා ගමනේදී ආලෝකවත් වූ ශ්‍රී පාද කඳු මාවත',
    creditEn: 'Photo: Nisal Senanayaka · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Nisal Senanayaka · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Sri_Pada_-_Adam's_Peak_night_sight.jpg",
    isPlaceholder: false,
  },
  summitCourtyard: {
    id: 'summit-courtyard',
    src: '/src/assets/photos/sri_pada_summit_courtyard.jpg',
    altEn: 'Real photograph of the sacred Sri Pada summit courtyard and shrine above surrounding peaks',
    altSi: 'ශ්‍රී පාද උඩමළුව සහ පූජනීය විහාර මන්දිරයේ සැබෑ ඡායාරූපය',
    creditEn: 'Photo: MichaelJames2468 · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: MichaelJames2468 · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Adam's_peak_summit_view.jpg",
    isPlaceholder: false,
  },
  sacredShrineBell: {
    id: 'sacred-shrine-bell',
    src: '/src/assets/photos/sri_pada_sacred_shrine_bell.jpg',
    altEn: 'Real photograph of the sacred pilgrimage bells at the Sri Pada summit shrine',
    altSi: 'ශ්‍රී පාද උඩමළුවේ පිහිටි පූජනීය ඝණ්ටාරවල සැබෑ දසුන',
    creditEn: 'Photo: Lasitha Sandeepa Kurukula Arachchi · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Lasitha Sandeepa Kurukula Arachchi · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Bells-sripada.jpg',
    isPlaceholder: false,
  },
  pilgrimageSteps: {
    id: 'pilgrimage-steps',
    src: '/src/assets/photos/sri_pada_pilgrimage_steps.jpg',
    altEn: 'Real photograph of steep stone pilgrimage steps climbing toward the Sri Pada summit',
    altSi: 'ශ්‍රී පාද උඩමළුව දෙසට ඉහළ නඟින සැබෑ ගල් පඩිපෙළ',
    creditEn: 'Photo: Nisal Senanayaka · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Nisal Senanayaka · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Way_to_Sri_Pada_,_Adam's_Peak.jpg",
    isPlaceholder: false,
  },
  hattonRoute: {
    id: 'hatton-route',
    src: '/src/assets/photos/sri_pada_hatton_route.jpg',
    altEn: 'Real photograph along the Hatton–Nallathanniya pilgrimage approach to Sri Pada',
    altSi: 'හැටන්–නල්ලතන්නිය සිරිපා වන්දනා මාර්ගයේ සැබෑ දසුන',
    creditEn: 'Photo: Saqib Qayyum · CC BY-SA 3.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Saqib Qayyum · CC BY-SA 3.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Along_the_way_to_Sri_Pada.JPG',
    isPlaceholder: false,
  },
  nallathanniya: {
    id: 'nallathanniya',
    src: '/src/assets/photos/sri_pada_nallathanniya.jpg',
    altEn: 'Real photograph of Sri Pada rising above Nallathanniya (Dalhousie) valley',
    altSi: 'නල්ලතන්නිය (ඩල්හවුසි) නිම්නයේ සිට දිස්වන ශ්‍රී පාද කන්ද',
    creditEn: 'Photo: Z thomas · CC BY-SA 3.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Z thomas · CC BY-SA 3.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Dalhousie_Sri_Lanka_2017-10-21_-_3.jpg',
    isPlaceholder: false,
  },
  cloudForest: {
    id: 'cloud-forest',
    src: '/src/assets/photos/sri_pada_cloud_forest.jpg',
    altEn: 'Real photograph of Peak Wilderness Sanctuary montane forest surrounding Sri Pada',
    altSi: 'සමනල අඩවිය රක්ෂිතයේ සැබෑ කඳුකර වනාන්තර දසුන',
    creditEn: 'Photo: Nisal Senanayaka · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Nisal Senanayaka · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Adams_peak_-_wild_senctury.jpg',
    isPlaceholder: false,
  },
  mistTrail: {
    id: 'mist-trail',
    src: '/src/assets/photos/sri_pada_mist_trail.jpg',
    altEn: 'Real photograph looking across misty mountain slopes from the Sri Pada footpath',
    altSi: 'සිරිපා අඩිපාරේ සිට මීදුමෙන් වැසුණු කඳු වැටි දිස්වන සැබෑ ඡායාරූපය',
    creditEn: 'Photo: Alexey Komarov · CC BY-SA 4.0 (Wikimedia Commons)',
    creditSi: 'ඡායාරූපය: Alexey Komarov · CC BY-SA 4.0 (Wikimedia Commons)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:A_view_from_Sri_Pada_Foot-path_2023-05-07-2.jpg',
    isPlaceholder: false,
  },
  ratnapuraRoutePlaceholder: {
    id: 'ratnapura-route-placeholder',
    src: null,
    altEn: 'Verified photograph placeholder for Ratnapura / Sri Palabaddala pilgrimage route',
    altSi: 'රත්නපුර / ශ්‍රී පලාබද්දල වන්දනා මාර්ගය සඳහා සත්‍යාපිත ඡායාරූප ස්ථානගත කිරීම',
    creditEn: 'Media Placeholder · Add verified Ratnapura / Palabaddala photo in src/config/media.ts',
    creditSi: 'මාධ්‍ය ස්ථානය · රත්නපුර / පලාබද්දල සැබෑ ඡායාරූපයක් src/config/media.ts හි එක් කරන්න',
    isPlaceholder: true,
    placeholderLabelEn: 'Ratnapura / Palabaddala Pilgrimage Route',
    placeholderLabelSi: 'රත්නපුර / ශ්‍රී පලාබද්දල වන්දනා මාර්ගය',
  },
  kuruwitaRoutePlaceholder: {
    id: 'kuruwita-route-placeholder',
    src: null,
    altEn: 'Verified photograph placeholder for Kuruwita / Erathna wilderness pilgrimage route',
    altSi: 'කුරුවිට / එරත්න වනාන්තර වන්දනා මාර්ගය සඳහා සත්‍යාපිත ඡායාරූප ස්ථානගත කිරීම',
    creditEn: 'Media Placeholder · Add verified Kuruwita / Erathna photo in src/config/media.ts',
    creditSi: 'මාධ්‍ය ස්ථානය · කුරුවිට / එරත්න සැබෑ ඡායාරූපයක් src/config/media.ts හි එක් කරන්න',
    isPlaceholder: true,
    placeholderLabelEn: 'Kuruwita / Erathna Wilderness Route',
    placeholderLabelSi: 'කුරුවිට / එරත්න වනාන්තර මාර්ගය',
  },
} as const satisfies Record<string, MediaAsset>;

/**
 * Optional licensed Hero background MP4 URL.
 * Always plays muted. Leave `mp4Url` undefined to display the authentic Sri Pada sunrise panorama.
 */
export const HERO_VIDEO_CONFIG = {
  mp4Url: undefined as string | undefined,
  posterSrc: MEDIA_ASSETS.sunriseSummit.src!,
  fallbackNightSrc: MEDIA_ASSETS.nightPilgrimage.src!,
};

/**
 * Video Theatre catalogue.
 * Add authorized `mp4Url` or `youtubeEmbedUrl` values here when ready.
 * Audio stays off until a visitor manually plays & unmutes a film inside the Theatre player.
 */
export const VIDEO_THEATRE_ITEMS: VideoMediaConfig[] = [
  {
    id: 'film-sunrise-summit',
    category: 'sunrise',
    posterSrc: MEDIA_ASSETS.sunriseSummit.src!,
    durationLabel: '03:45',
    titleEn: 'First Light Over Samanala Kanda',
    titleSi: 'සමනල ගිර මත පළමු හිරු රැස්',
    descriptionEn:
      'Witness morning light breaking above the Central Highlands and casting Sri Pada’s triangular shadow across the western sky.',
    descriptionSi:
      'අලුයම මීදුම මතින් නැඟෙන හිරු රැස් සහ බටහිර අහසේ දිස්වන සමනල කන්දේ ත්‍රිකෝණාකාර සෙවනැල්ල.',
    attributionEn: 'Film slot ready · Add licensed MP4 or YouTube embed in src/config/media.ts',
    attributionSi: 'චිත්‍රපට ස්ථානය සූදානම් · බලපත්‍රලත් MP4 හෝ YouTube සබැඳියක් media.ts හි එක් කරන්න',
  },
  {
    id: 'film-night-ascent',
    category: 'night',
    posterSrc: MEDIA_ASSETS.nightPilgrimage.src!,
    durationLabel: '04:20',
    titleEn: 'The Illuminated Ribbon of Faith',
    titleSi: 'රාත්‍රී අන්ධකාරය මැද ආලෝකවත් වූ කරුණාවේ මාවත',
    descriptionEn:
      'Ascending under night skies along lantern-lit steps from Nallathanniya as pilgrims chant traditional Thunsarana verses.',
    descriptionSi:
      'නල්ලතන්නිය මාර්ගයේ සිට රාත්‍රී සීතල මැද ආලෝකවත් වූ පඩිපෙළ ඔස්සේ තුන්සරණය ගයමින් සිදු කරන වන්දනා ගමන.',
    attributionEn: 'Film slot ready · Add licensed MP4 or YouTube embed in src/config/media.ts',
    attributionSi: 'චිත්‍රපට ස්ථානය සූදානම් · බලපත්‍රලත් MP4 හෝ YouTube සබැඳියක් media.ts හි එක් කරන්න',
  },
  {
    id: 'film-summit-shrine',
    category: 'summit',
    posterSrc: MEDIA_ASSETS.summitCourtyard.src!,
    durationLabel: '03:10',
    titleEn: 'Sanctuary Above the Clouds',
    titleSi: 'වලාකුළු මතින් පිහිටි පූජනීය උඩමළුව',
    descriptionEn:
      'A study of the summit terrace, the sacred bell rung once for each completed ascent, and dawn devotion above the highlands.',
    descriptionSi:
      'උඩමළුව, වන්දනා වාර ගණන සිහිපත් කරමින් නාද කරන ඝණ්ටාරය සහ උදෑසන පහන් පූජාව පිළිබඳ වාර්තාමය දසුන.',
    attributionEn: 'Film slot ready · Add licensed MP4 or YouTube embed in src/config/media.ts',
    attributionSi: 'චිත්‍රපට ස්ථානය සූදානම් · බලපත්‍රලත් MP4 හෝ YouTube සබැඳියක් media.ts හි එක් කරන්න',
  },
  {
    id: 'film-cloud-forest',
    category: 'nature',
    posterSrc: MEDIA_ASSETS.cloudForest.src!,
    durationLabel: '04:05',
    titleEn: 'Peak Wilderness Cloud Forest',
    titleSi: 'සමනල අඩවියේ වලාකුළු වනාන්තර පරිසරය',
    descriptionEn:
      'Exploring the UNESCO-recognized Central Highlands watershed nurturing Sri Lanka’s great rivers through montane forest mist.',
    descriptionSi:
      'ශ්‍රී ලංකාවේ ප්‍රධාන ගංගාවන්ට ජල උල්පත් සපයන යුනෙස්කෝ ලෝක උරුම මධ්‍යම කඳුකරයේ පාරිසරික අසිරිය.',
    attributionEn: 'Film slot ready · Add licensed MP4 or YouTube embed in src/config/media.ts',
    attributionSi: 'චිත්‍රපට ස්ථානය සූදානම් · බලපත්‍රලත් MP4 හෝ YouTube සබැඳියක් media.ts හි එක් කරන්න',
  },
];
