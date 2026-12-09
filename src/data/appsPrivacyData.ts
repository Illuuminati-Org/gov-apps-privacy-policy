export type AuthIdentifierType = 'email' | 'username' | 'displayName_email';

export interface AppPrivacySpec {
  slug: string;
  folderSlug: string;
  name: string;
  packageId: string;
  version: string;
  tagline: string;
  bundledDataSummary: string;
  authIdentifier: AuthIdentifierType;
  usesSharedPreferences: boolean;
  persistenceNote: string;
  usesUrlLauncher: boolean;
  externalLinksNote: string;
  usesLiveHttp: boolean;
  liveNetworkNote: string;
  repoUrl: string;
}

export const EFFECTIVE_DATE = 'December 9, 2026';
export const PUBLISHER_NAME = 'Illuuminati Org';
export const PUBLISHER_EMAIL = 'privacy@illuuminati.org';
export const GITHUB_ORG_URL = 'https://github.com/Illuuminati-Org';

export const APPS_PRIVACY_DATA: AppPrivacySpec[] = [
  {
    slug: 'busify',
    folderSlug: 'busify-app',
    name: 'Busify Nepal',
    packageId: 'com.illuuminati.busify',
    version: '1.0.1+1',
    tagline:
      'Verified directory of bus routes, bus parks, stations, and departure times across Nepal.',
    bundledDataSummary:
      '778 bus routes, 374 stations across 73 districts, 30 verified bus-park photos, 28 board places, 28 official transport news items, and historical road-transport records.',
    authIdentifier: 'email',
    usesSharedPreferences: true,
    persistenceNote:
      'Account credentials (salted PBKDF2 hash), lockout state, and saved favourite routes, stations, and bus operators are stored locally on your device using SharedPreferences.',
    usesUrlLauncher: true,
    externalLinksNote:
      'Tapping verified operator booking phone numbers (tel:) or official transport source URLs opens your device phone dialer or system browser via url_launcher.',
    usesLiveHttp: false,
    liveNetworkNote:
      'No background API calls are made; all route, station, fare, and newsfeed records are bundled offline.',
    repoUrl: 'https://github.com/Illuuminati-Org/busify-app',
  },
  {
    slug: 'election-nepal',
    folderSlug: 'election-nepal-app',
    name: 'Election Nepal',
    packageId: 'com.illuuminati.electionnepal',
    version: '1.0.1+1',
    tagline:
      'Verified Nepal election records from 1959 to 2026 covering results, candidates, parties, and constituencies.',
    bundledDataSummary:
      'Historical and recent party results, candidate and MP records, election officers, province/constituency geometry, election calendar events, and official Election Commission newsfeed snapshots.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Local account sessions and salted PBKDF2 credentials are kept in device memory during your active session only and are cleared when the app closes.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official Election Commission source URLs are displayed as selectable reference text on mobile (and open in a new tab on web builds).',
    usesLiveHttp: false,
    liveNetworkNote:
      'Operates completely offline using bundled election datasets with no background network requests.',
    repoUrl: 'https://github.com/Illuuminati-Org/election-nepal-app',
  },
  {
    slug: 'hydropower-nepal',
    folderSlug: 'hydropower-nepal-app',
    name: 'Hydropower Nepal',
    packageId: 'com.illuuminati.hydropowernepal',
    version: '1.0.1+1',
    tagline:
      "Comprehensive tracker of Nepal's hydropower projects, river basins, developers, and capacity statistics.",
    bundledDataSummary:
      'Hydropower project registers, 84 verified project thumbnail photos, river basins, rivers, developer profiles, province statistics, generation history, and official sector news.',
    authIdentifier: 'email',
    usesSharedPreferences: true,
    persistenceNote:
      'Local account records (salted PBKDF2 hash), saved hydropower projects, and unit/appearance preferences are persisted locally on your device via SharedPreferences.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Source citations and photo credits are displayed directly inside project detail sheets without automatic outbound requests.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Operates offline using bundled hydropower datasets with no background telemetry or API polling.',
    repoUrl: 'https://github.com/Illuuminati-Org/hydropower-nepal-app',
  },
  {
    slug: 'ministries-offices',
    folderSlug: 'ministries-offices-app',
    name: 'Ministries & Offices Nepal',
    packageId: 'com.illuuminati.ministriesoffices',
    version: '1.0.1+1',
    tagline:
      "Verified directory of Nepal's federal ministries, government departments, and district-level public offices.",
    bundledDataSummary:
      'Federal ministries, departments, district and provincial public offices, audit reports, ministry events, and official government news items.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Account credentials (salted PBKDF2 hash) are held in memory during the current session only and are not written to persistent storage or remote servers.',
    usesUrlLauncher: true,
    externalLinksNote:
      'Tapping an official ministry website or source URL opens the link in your device default browser via url_launcher.',
    usesLiveHttp: false,
    liveNetworkNote:
      'All directory listings and news snapshots are bundled offline; external connections occur only when you explicitly open a source link.',
    repoUrl: 'https://github.com/Illuuminati-Org/ministries-offices-app',
  },
  {
    slug: 'mp-nepal',
    folderSlug: 'mp-nepal-app',
    name: 'MP Nepal Insights',
    packageId: 'com.illuuminati.mpnepal',
    version: '1.0.1+1',
    tagline:
      "Complete tracker for Nepal's 275 House of Representatives members across FPTP and proportional seats.",
    bundledDataSummary:
      '275 House of Representatives members (165 FPTP + 110 PR), political parties, parliamentary history, tracked news streams, feed sources, and official newsfeed snapshots.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Optional local sign-in state and salted PBKDF2 password hashes remain in device memory only for the duration of your session.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official parliamentary and news source URLs are displayed as copyable reference text on mobile.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Runs fully offline from bundled datasets with no background server communication.',
    repoUrl: 'https://github.com/Illuuminati-Org/mp-nepal-app',
  },
  {
    slug: 'municipalities-nepal',
    folderSlug: 'municipalities-nepal-app',
    name: 'Municipalities Nepal',
    packageId: 'com.illuuminati.municipalitiesnepal',
    version: '1.0.1+1',
    tagline:
      "Directory of all 753 local levels, 77 districts, and 6,743 wards across Nepal's seven provinces.",
    bundledDataSummary:
      '753 municipalities and rural municipalities, 77 districts, 6,743 wards, Nepal map geometry, municipal citizen service guides, and official local-government notices.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Local account data (salted PBKDF2 hash) and session state are stored in memory only during active use.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official municipal source citations are shown as selectable text within detail sheets.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Operates offline from bundled datasets without sending user queries or location data to external servers.',
    repoUrl: 'https://github.com/Illuuminati-Org/municipalities-nepal-app',
  },
  {
    slug: 'nepal-airspace',
    folderSlug: 'nepal-airspace-app',
    name: 'Nepal Airspace',
    packageId: 'com.illuuminati.nepalairspace',
    version: '1.0.1+1',
    tagline:
      "Aviation tracker covering Nepal's airports, domestic flight routes, airlines, and airspace snapshots.",
    bundledDataSummary:
      'Nepal airports, verified airport photographs, airlines, domestic flight schedules, aviation history, and airspace tracker snapshots.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Account credentials (salted PBKDF2 hash) are stored in memory only during your active session.',
    usesUrlLauncher: false,
    externalLinksNote:
      'External aviation references are displayed as plain source citations within the app.',
    usesLiveHttp: true,
    liveNetworkNote:
      'Makes read-only HTTPS requests via the http package to the public Open-Meteo API solely to fetch current weather conditions for Nepal airports (no user identifiers or device telemetry are sent).',
    repoUrl: 'https://github.com/Illuuminati-Org/nepal-airspace-app',
  },
  {
    slug: 'nepal-constitution-laws',
    folderSlug: 'nepal-constitution-laws-app',
    name: 'Nepal Constitution & Laws',
    packageId: 'com.illuuminati.nepalconstitutionlaws',
    version: '1.0.1+1',
    tagline:
      'Offline reader for the Constitution of Nepal across all 35 parts, 308 articles, 9 schedules, and fundamental rights.',
    bundledDataSummary:
      'Full Constitution of Nepal (35 parts, 308 articles, 9 schedules, 33 rights/duties entries), 24 major Nepali laws with 3,220 sections, a 347-Act catalogue, and constitutional history.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Optional local account credentials (salted PBKDF2 hash) are held in memory only while the app is running.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official legal gazette and PDF URLs are presented as selectable text so you can copy and open them at your discretion.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Completely offline legal reference; search and reading occur locally on your device.',
    repoUrl: 'https://github.com/Illuuminati-Org/nepal-constitution-laws-app',
  },
  {
    slug: 'nepal-gov-details',
    folderSlug: 'nepal-gov-details-app',
    name: 'Nepal Gov Details',
    packageId: 'com.illuuminati.nepalgovdetails',
    version: '1.0.1+1',
    tagline:
      'Unified civic reference covering public officials, government bodies, wards, elections, and public services.',
    bundledDataSummary:
      'Public officials directory, government bodies, ward records, election summaries, citizen service categories, governance ratings, and official newsfeed items.',
    authIdentifier: 'username',
    usesSharedPreferences: false,
    persistenceNote:
      'Local username accounts (salted PBKDF2 hash) and saved bookmarks are kept in device memory for the active session only.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official government URLs are shown as selectable reference text without automatic tracking redirects.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Operates offline from bundled civic datasets with zero remote data collection.',
    repoUrl: 'https://github.com/Illuuminati-Org/nepal-gov-details-app',
  },
  {
    slug: 'nepal-minister-council-tracker',
    folderSlug: 'nepal-minister-council-tracker-app',
    name: 'Nepal Ministry 2083',
    packageId: 'com.illuuminati.nepalministercounciltracker',
    version: '1.0.1+1',
    tagline:
      "Tracker for Nepal's Council of Ministers, cabinet portfolios, tenure timelines, and public events.",
    bundledDataSummary:
      'Council of Ministers profiles, cabinet portfolios, day-by-day tenure timeline, public events, feed items, and official government notices.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Optional local account credentials (salted PBKDF2 hash) are stored in memory during your active session only.',
    usesUrlLauncher: true,
    externalLinksNote:
      'Tapping source links on story cards or official notices opens the target page in your system browser via url_launcher.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Uses bundled verified datasets offline; network activity occurs only when you choose to open an external source link.',
    repoUrl:
      'https://github.com/Illuuminati-Org/nepal-minister-council-tracker-app',
  },
  {
    slug: 'nepal-parliament',
    folderSlug: 'nepal-parliament-app',
    name: 'Nepal Parliament',
    packageId: 'com.illuuminati.nepalparliament',
    version: '1.0.1+1',
    tagline:
      'Federal Parliament of Nepal companion covering the House of Representatives and National Assembly.',
    bundledDataSummary:
      'Members of Parliament, parliamentary parties, committees, legislative bills, parliamentary sessions, officers, historical records, and official parliament news.',
    authIdentifier: 'username',
    usesSharedPreferences: true,
    persistenceNote:
      'Local username accounts (salted PBKDF2 hash), language/onboarding preferences, and saved items are stored locally on your device via SharedPreferences.',
    usesUrlLauncher: true,
    externalLinksNote:
      'Tapping official parliament or bill source links opens them in your device browser via url_launcher.',
    usesLiveHttp: false,
    liveNetworkNote:
      'All legislative records are bundled offline; external connections occur only when you explicitly open a reference link.',
    repoUrl: 'https://github.com/Illuuminati-Org/nepal-parliament-app',
  },
  {
    slug: 'nepal-programs-hub',
    folderSlug: 'nepal-programs-hub-app',
    name: 'Avsar Nepal',
    packageId: 'com.illuuminati.nepalprogramshub',
    version: '1.0.1+1',
    tagline:
      'Hub of Nepal government programs, ministry notices, hackathons, community events, and international representation.',
    bundledDataSummary:
      'Verified government programs, ministry notices, hackathons, community and international events, and metadata bundled offline.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Account credentials (salted PBKDF2 hash) and session state are kept in memory during the active session only.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Program and event source URLs are displayed as selectable reference text on mobile.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Runs offline from bundled program and event datasets with no background tracking.',
    repoUrl: 'https://github.com/Illuuminati-Org/nepal-programs-hub-app',
  },
  {
    slug: 'pm-balen',
    folderSlug: 'pm-balen-app',
    name: 'PM Balen Insights',
    packageId: 'com.illuuminati.pmbalen',
    version: '1.0.1+1',
    tagline:
      'Verified public activity record for Prime Minister Balendra Shah covering decisions, timelines, and news coverage.',
    bundledDataSummary:
      '1,336 verified public activity records (1,051 news items and 285 government decisions), official newsfeed snapshots, and portrait assets.',
    authIdentifier: 'username',
    usesSharedPreferences: false,
    persistenceNote:
      'Local username accounts (salted PBKDF2 hash), saved posts, and reading history are held in device memory during your active session only.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official PMO and publisher source URLs are shown as selectable text on mobile.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Operates completely offline using bundled verified activity records with zero remote tracking.',
    repoUrl: 'https://github.com/Illuuminati-Org/pm-balen-app',
  },
  {
    slug: 'pm-tracking-nepal',
    folderSlug: 'pm-tracking-nepal-app',
    name: 'PM Tracking Nepal',
    packageId: 'com.illuuminati.pmtrackingnepal',
    version: '1.0.1+1',
    tagline:
      'Historical register of every Prime Minister and head of government of Nepal from 1776 to the present.',
    bundledDataSummary:
      '39 numbered Prime Ministers, 49 distinct heads of government, 81 tenures across 7 historical eras, verified portraits, cabinet records, and election context.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Optional local account credentials (salted PBKDF2 hash) are kept in memory for the current session only.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Historical source citations and URLs are displayed as selectable reference text on mobile.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Runs completely offline from bundled historical datasets with no external network requests.',
    repoUrl: 'https://github.com/Illuuminati-Org/pm-tracking-nepal-app',
  },
  {
    slug: 'statistics-nepal',
    folderSlug: 'statistics-nepal-app',
    name: 'Statistics Nepal',
    packageId: 'com.illuuminati.statisticsnepal',
    version: '1.0.1+1',
    tagline:
      'Verified socio-economic and Census 2021 data explorer covering population, literacy, households, and urbanization.',
    bundledDataSummary:
      'Census 2021 counts, 1911–2021 historical census series, province and district statistics, literacy/household/urbanization series, Nepal map geometry, and NSO/NRB reports.',
    authIdentifier: 'displayName_email',
    usesSharedPreferences: false,
    persistenceNote:
      'Local account creation (display name, email, and salted PBKDF2 password hash) and saved datasets are kept in memory during the active session only.',
    usesUrlLauncher: true,
    externalLinksNote:
      'Tapping official NSO or NRB report links opens them in your system browser via url_launcher.',
    usesLiveHttp: false,
    liveNetworkNote:
      'All statistical datasets are bundled offline; network calls occur only when you open an external report link.',
    repoUrl: 'https://github.com/Illuuminati-Org/statistics-nepal-app',
  },
  {
    slug: 'tourism-index-nepal',
    folderSlug: 'tourism-index-nepal-app',
    name: 'Tourism Index Nepal',
    packageId: 'com.illuuminati.tourismindexnepal',
    version: '1.0.1+1',
    tagline:
      "Analytics dashboard tracking Nepal's international tourist arrivals, source markets, stay durations, and revenue.",
    bundledDataSummary:
      'Monthly and yearly tourist arrivals, country-level arrival breakdowns, stay duration, fiscal revenue, outbound statistics, places, hospitality categories, and sector news.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Optional local account credentials (salted PBKDF2 hash) are kept in memory for your active session only.',
    usesUrlLauncher: true,
    externalLinksNote:
      'Tapping "Read on the official page" on newsfeed cards opens the official source URL in your device browser via url_launcher.',
    usesLiveHttp: false,
    liveNetworkNote:
      'All tourism indicators are bundled offline; external connections occur only when you tap an official news link.',
    repoUrl: 'https://github.com/Illuuminati-Org/tourism-index-nepal-app',
  },
  {
    slug: 'wards-nepal',
    folderSlug: 'wards-nepal-app',
    name: 'Wards Nepal',
    packageId: 'com.illuuminati.wardsnepal',
    version: '1.0.1+1',
    tagline:
      "Civic explorer covering Nepal's 7 provinces, 77 districts, 753 local levels, 6,743 wards, and 33,715 seats.",
    bundledDataSummary:
      '7 provinces, 77 districts, 753 local levels, 6,743 wards, 33,715 seats, elected officials, ward offices, local-government rows, and citizen service guides.',
    authIdentifier: 'email',
    usesSharedPreferences: false,
    persistenceNote:
      'Local account credentials (salted PBKDF2 hash) and selected home ward preferences are kept in memory during the active session only.',
    usesUrlLauncher: false,
    externalLinksNote:
      'Official MoFAGA and municipality source URLs are displayed as selectable reference text on mobile.',
    usesLiveHttp: false,
    liveNetworkNote:
      'Operates offline from bundled civic datasets with zero remote data collection or location tracking.',
    repoUrl: 'https://github.com/Illuuminati-Org/wards-nepal-app',
  },
];

export function findAppBySlug(slug: string): AppPrivacySpec | undefined {
  const normalized = slug.toLowerCase().trim();
  return APPS_PRIVACY_DATA.find(
    (app) => app.slug === normalized || app.folderSlug === normalized,
  );
}
