import type { ArchiveDocument, QuizQuestion } from '../types';

export const ARCHIVE_DOCUMENTS: ArchiveDocument[] = [
  {
    id: 'doc-11-aug-1947',
    refCode: 'NAP-CA-1947-0811',
    title: 'Address to the First Constituent Assembly of Pakistan',
    date: '11 August 1947',
    category: 'Constituent Assembly',
    institution: 'National Assembly of Pakistan',
    description:
      'Official legislative transcript of Muhammad Ali Jinnah’s presidential address delivered upon his election as President of Pakistan’s First Constituent Assembly in Karachi.',
    significance:
      'Primary constitutional record articulating equal citizenship, religious freedom, rule of law, and opposition to corruption and nepotism.',
    originalUrl: 'https://www.na.gov.pk/en/content.php?id=74',
    downloadAvailable: false,
    citationText:
      'Jinnah, Muhammad Ali. "Presidential Address to the Constituent Assembly of Pakistan." 11 August 1947. National Assembly of Pakistan Official Record. https://www.na.gov.pk/en/content.php?id=74',
    sourceIds: ['SPEECH-001', 'DOC-002'],
  },
  {
    id: 'doc-quaid-papers',
    refCode: 'NAP-QAP-1892-1948',
    title: 'Quaid-i-Azam Papers Collection (1892–1948)',
    date: '1892–1948',
    category: 'Political Correspondence',
    institution: 'National Archives of Pakistan (NAP), Islamabad',
    description:
      'Over 1,365 archival folders and volumes holding personal, legal, and political correspondence between Jinnah, the All-India Muslim League, the Indian National Congress, and British officials.',
    significance:
      'The single most authoritative primary-source repository documenting the constitutional and political struggle for Pakistan.',
    originalUrl: 'https://www.archives.gov.pk/',
    downloadAvailable: false,
    citationText:
      'National Archives of Pakistan. Quaid-i-Azam Papers Collection (1892–1948). Cabinet Division, Government of Pakistan, Islamabad. https://www.archives.gov.pk/',
    sourceIds: ['TIME-002', 'DOC-001'],
  },
  {
    id: 'doc-iqbal-letters-1937',
    refCode: 'NA-CORR-1937-IQ',
    title: 'Letters of Allama Iqbal to M. A. Jinnah (1937)',
    date: '1937',
    category: 'Historical Letters',
    institution: 'National Assembly of Pakistan Library / Columbia University Archive',
    description:
      'Historic correspondence written during a crucial transition in South Asian politics, urging the reorganization of the Muslim League to address the socio-economic and constitutional concerns of Indian Muslims.',
    significance:
      'Illuminates the intellectual dialogue between Pakistan’s philosopher-poet and its founding political statesman.',
    originalUrl: 'https://www.na.gov.pk/',
    downloadAvailable: false,
    citationText:
      'Iqbal, Muhammad. Letters of Iqbal to Jinnah (1937). Archived via National Assembly of Pakistan Library & Columbia University South Asian History Archive.',
    sourceIds: ['TIME-003'],
  },
  {
    id: 'doc-fourteen-points-1929',
    refCode: 'AIML-DEL-1929-0328',
    title: 'The Fourteen Points of Muhammad Ali Jinnah',
    date: '28 March 1929',
    category: 'Pakistan Movement',
    institution: 'All-India Muslim League Council Records, Delhi',
    description:
      'Constitutional fourteen-point manifesto presented by Jinnah in Delhi in response to the 1928 Nehru Report, establishing principles of federalism, provincial autonomy, religious liberty, and minority safeguards.',
    significance:
      'Considered the foundational constitutional charter shaping Muslim political demands in the two decades before independence.',
    originalUrl: 'https://www.constitutionofindia.net/',
    downloadAvailable: false,
    citationText:
      'Jinnah, Muhammad Ali. "Fourteen Points." All-India Muslim League Council Meeting, Delhi, 28 March 1929. Historical Constitutional Documents Collection.',
    sourceIds: ['TIME-001'],
  },
  {
    id: 'doc-lahore-resolution-1940',
    refCode: 'AIML-LHR-1940-0323',
    title: 'Lahore Resolution & Presidential Address Record',
    date: '22–24 March 1940',
    category: 'Pakistan Movement',
    institution: 'Columbia University South Asian Archive / AIML Proceedings',
    description:
      'Presidential address delivered on 22 March 1940 alongside the historic resolution moved at Minto Park, Lahore, demanding sovereign states in the Muslim-majority north-western and eastern zones of India.',
    significance:
      'Decisive document of the Pakistan Movement, commemorated annually as Pakistan Day (23 March).',
    originalUrl: 'https://franpritchett.com/00islamlinks/txt_jinnah_1940.html',
    downloadAvailable: false,
    citationText:
      'Jinnah, Muhammad Ali. "Presidential Address at the 27th Annual Session of the All-India Muslim League, Lahore." 22–24 March 1940. Columbia University South Asian History Archive.',
    sourceIds: ['SPEECH-002'],
  },
  {
    id: 'doc-bl-ior-neg',
    refCode: 'BL-IOR-NEG-1936-1948',
    title: 'India Office Records — Jinnah Papers Microfilms',
    date: '1936–1948',
    category: 'Official Publications',
    institution: 'The British Library, London',
    description:
      'Complementary microfilm records exchanged with Pakistan’s National Documentation Centre, mapping Muslim League leadership, constitutional correspondence, and final negotiations leading to independence.',
    significance:
      'Enables international scholars to cross-verify Pakistan Movement documents across independent archival repositories.',
    originalUrl: 'https://www.bl.uk/',
    downloadAvailable: false,
    citationText:
      'The British Library. India Office Records: Microfilms of the Jinnah Papers (1936–1948). London. https://www.bl.uk/',
    sourceIds: ['TIME-004'],
  },
  {
    id: 'doc-edu-conf-1947',
    refCode: 'GOP-EDU-1947-1127',
    title: 'Message to the All-Pakistan Educational Conference',
    date: '27 November 1947',
    category: 'Historical Speeches',
    institution: 'Government of Pakistan Official Speeches Collection',
    description:
      'Policy message setting the founding priorities for Pakistan’s educational reform—scientific and technical competence, commerce, industry, and character-building.',
    significance:
      'Primary reference for Pakistan’s national education vision during its inaugural year.',
    originalUrl: 'https://www.jinnahsociety.org.pk/',
    downloadAvailable: false,
    citationText:
      'Jinnah, Muhammad Ali. "Message to the All-Pakistan Educational Conference." Karachi, 27 November 1947. Government of Pakistan Speeches & Statements.',
    sourceIds: ['SPEECH-004'],
  },
  {
    id: 'doc-sbp-1948',
    refCode: 'SBP-KHI-1948-0701',
    title: 'Inaugural Address — State Bank of Pakistan',
    date: '1 July 1948',
    category: 'Official Publications',
    institution: 'State Bank of Pakistan (SBP)',
    description:
      'Official record of Quaid-e-Azam’s final major public address delivered at the opening ceremony of Pakistan’s central bank in Karachi.',
    significance:
      'Documents the founding Governor-General’s vision for economic sovereignty rooted in human equality and social justice.',
    originalUrl: 'https://www.sbp.org.pk/',
    downloadAvailable: false,
    citationText:
      'Jinnah, Muhammad Ali. "Speech on the Opening Ceremony of the State Bank of Pakistan." Karachi, 1 July 1948. State Bank of Pakistan. https://www.sbp.org.pk/',
    sourceIds: ['SPEECH-010'],
  },
  {
    id: 'doc-lincolns-inn',
    refCode: 'LI-ADM-1893-1896',
    title: 'Lincoln’s Inn Admission & Call to the Bar Entry',
    date: '1893–1896',
    category: 'Official Publications',
    institution: 'The Honourable Society of Lincoln’s Inn, London',
    description:
      'Official register documenting Muhammad Ali Jinnah’s admission to Lincoln’s Inn on 5 June 1893 and his Call to the Bar on 29 April 1896.',
    significance:
      'Primary institutional proof of Jinnah’s legal education dates in London, resolving common secondary-source discrepancies.',
    originalUrl: 'https://www.lincolnsinn.org.uk/',
    downloadAvailable: false,
    citationText:
      'The Honourable Society of Lincoln’s Inn. Admission Registers and Call to the Bar Record: Muhammad Ali Jinnah (Admitted 5 June 1893; Called 29 April 1896). London.',
    sourceIds: ['BIO-003'],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'qz-1',
    topic: 'Early Life',
    question: 'On which exact date was Muhammad Ali Jinnah born in Karachi?',
    options: ['14 August 1876', '25 December 1876', '25 December 1878', '11 September 1876'],
    correctIndex: 1,
    explanation:
      'Muhammad Ali Jinnah was born on 25 December 1876. Wazir Mansion in Kharadar, Karachi, is officially preserved by the Government of Pakistan as the Quaid-e-Azam Birthplace Museum.',
    sourceId: 'BIO-002',
  },
  {
    id: 'qz-2',
    topic: 'Education',
    question: 'According to the official registers of Lincoln’s Inn, when was Jinnah called to the Bar in London?',
    options: ['29 April 1896', '5 June 1893', '14 August 1895', '25 December 1896'],
    correctIndex: 0,
    explanation:
      'Lincoln’s Inn official admission records verify that Jinnah was admitted on 5 June 1893 and called to the Bar on 29 April 1896.',
    sourceId: 'BIO-003',
  },
  {
    id: 'qz-3',
    topic: 'Constitutional History',
    question: 'What was the immediate political document that prompted Jinnah to present his Fourteen Points on 28 March 1929?',
    options: ['The Lahore Resolution', 'The Nehru Report (1928)', 'The Cripps Mission', 'The Simla Conference'],
    correctIndex: 1,
    explanation:
      'Jinnah formulated the Fourteen Points in Delhi on 28 March 1929 as a constitutional response to the August 1928 Nehru Report after his proposed safeguards were rejected at the Calcutta All-Parties Convention.',
    sourceId: 'TIME-001',
  },
  {
    id: 'qz-4',
    topic: 'Pakistan Movement',
    question: 'Where was the historic 27th Annual Session of the All-India Muslim League held on 22–24 March 1940?',
    options: ['Lucknow', 'Delhi', 'Minto Park, Lahore', 'Dhaka'],
    correctIndex: 2,
    explanation:
      'The 1940 session took place at Minto Park, Lahore, where Jinnah delivered his presidential address on 22 March ahead of the Lahore Resolution.',
    sourceId: 'SPEECH-002',
  },
  {
    id: 'qz-5',
    topic: 'Speeches',
    question: 'On which date did Jinnah deliver his historic address affirming equal citizenship and religious freedom to the First Constituent Assembly?',
    options: ['11 August 1947', '14 August 1947', '15 August 1947', '27 November 1947'],
    correctIndex: 0,
    explanation:
      'Jinnah delivered this landmark address on 11 August 1947 in Karachi, three days before the formal transfer of power. The verbatim text is published by the National Assembly of Pakistan.',
    sourceId: 'SPEECH-001',
  },
  {
    id: 'qz-6',
    topic: 'Education',
    question: 'In his 27 November 1947 message to the All-Pakistan Educational Conference, which areas of study did Jinnah highlight as urgently needed?',
    options: [
      'Purely classical literature',
      'Scientific and technical education, commerce, trade, and industry',
      'Military tactics exclusively',
      'Colonial administrative law only',
    ],
    correctIndex: 1,
    explanation:
      'Jinnah called for scientific and technical education, alongside commerce, trade, well-planned industries, and character-building grounded in honor and integrity.',
    sourceId: 'SPEECH-004',
  },
  {
    id: 'qz-7',
    topic: 'Constitutionalism',
    question: 'Which military institution did Jinnah address on 14 June 1948 to remind officers of their solemn oath to the Constitution?',
    options: [
      'Pakistan Military Academy, Kakul',
      'Command and Staff College, Quetta',
      'Royal Pakistan Air Force Base, Mauripur',
      'Naval Headquarters, Karachi',
    ],
    correctIndex: 1,
    explanation:
      'On 14 June 1948, Jinnah addressed officers at the Command and Staff College in Quetta, urging them to study the Constitution and remember that executive authority flows from the lawful government.',
    sourceId: 'SPEECH-009',
  },
  {
    id: 'qz-8',
    topic: 'Nation-Building',
    question: 'What was Quaid-e-Azam Muhammad Ali Jinnah’s final major public address on 1 July 1948?',
    options: [
      'Inauguration of the State Bank of Pakistan in Karachi',
      'Independence Day anniversary rally in Lahore',
      'Dhaka University Special Convocation',
      'Sibi Durbar Address',
    ],
    correctIndex: 0,
    explanation:
      'Despite severe illness, Jinnah inaugurated the State Bank of Pakistan in Karachi on 1 July 1948, advocating an economic system centered on human equality and social justice.',
    sourceId: 'SPEECH-010',
  },
];

export const FOURTEEN_POINTS: Array<{ number: number; title: string; summary: string }> = [
  { number: 1, title: 'Federal Constitution', summary: 'The future constitution should be federal, with residuary powers vested in the provinces.' },
  { number: 2, title: 'Provincial Autonomy', summary: 'A uniform measure of autonomy shall be granted to all provinces.' },
  { number: 3, title: 'Adequate Representation', summary: 'All legislatures and elected bodies shall ensure effective minority representation without reducing any majority to a minority or equality.' },
  { number: 4, title: 'Central Legislature Share', summary: 'In the Central Legislature, Muslim representation shall not be less than one-third (33%).' },
  { number: 5, title: 'Separate Electorates', summary: 'Communal groups shall be represented through separate electorates, with an option for any community to adopt joint electorates later.' },
  { number: 6, title: 'Territorial Integrity', summary: 'Any territorial redistribution shall not affect the Muslim majority in Punjab, Bengal, and the North-West Frontier Province.' },
  { number: 7, title: 'Full Religious Liberty', summary: 'Freedom of belief, worship, observance, propaganda, association, and education shall be guaranteed to all communities.' },
  { number: 8, title: 'Minority Safeguard Clause', summary: 'No bill or resolution shall pass in any legislature if three-fourths of any community’s members oppose it as injurious to their interests.' },
  { number: 9, title: 'Separation of Sindh', summary: 'Sindh should be formally separated from the Bombay Presidency.' },
  { number: 10, title: 'Reforms in Frontier & Balochistan', summary: 'Constitutional reforms shall be introduced in the NWFP and Balochistan on the same footing as other provinces.' },
  { number: 11, title: 'Share in Public Services', summary: 'Muslims shall receive an adequate share in all services of the state, maintaining standards of efficiency.' },
  { number: 12, title: 'Cultural & Personal Law Protection', summary: 'The constitution should safeguard Muslim culture, education, language, religion, personal laws, and charitable institutions with equitable grants.' },
  { number: 13, title: 'Cabinet Representation', summary: 'No central or provincial cabinet should be formed without a proportion of Muslim ministers.' },
  { number: 14, title: 'Constitutional Amendments', summary: 'No constitutional change shall be made by the Central Legislature without the concurrence of the federating states.' },
];
