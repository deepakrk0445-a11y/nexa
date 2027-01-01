export type Lang = 'en' | 'mr';

export type CategoryId =
  | 'coloring'
  | 'letters'
  | 'handwriting'
  | 'maths'
  | 'brain'
  | 'matching'
  | 'bonus';

export type FooterModalKey =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refund';

export const CHECKOUT_URL =
  'https://superprofile.bio/vp/my-first-smart-learning---activity-bundle-🎨';

// Editable placeholders — replace with your actual live pricing & discount on SuperProfile.
export const PRICE_DISPLAY = '[INSERT ACTUAL PRICE]';
export const DISCOUNT_DISPLAY = '[INSERT ACTUAL DISCOUNT]';

export const COVER_IMAGE = '/assets/pages/page_1.jpg';

export interface BilingualText {
  en: string;
  mr: string;
}

export interface PreviewPage {
  id: string;
  pageNumber: number;
  src: string;
  category: CategoryId;
  title: BilingualText;
  caption: BilingualText;
}

export interface BundleSectionInfo {
  id: Exclude<CategoryId, 'bonus'>;
  letter: string;
  count: number;
  countLabel: BilingualText;
  pageRange: string;
  accent: string;
  softBg: string;
  borderColor: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  featuredPage: PreviewPage;
  extraPages: PreviewPage[];
}

export const ALL_PREVIEW_PAGES: PreviewPage[] = [
  {
    id: 'p-3',
    pageNumber: 3,
    src: '/assets/pages/page_3.jpg',
    category: 'bonus',
    title: { en: 'Contents Overview', mr: 'अनुक्रमणिका' },
    caption: {
      en: 'Six structured sections with page numbers plus a complete answer key.',
      mr: 'पृष्ठ क्रमांकांसह सहा विभाग आणि संपूर्ण उत्तरसूची.',
    },
  },
  // Coloring Fun
  {
    id: 'p-11',
    pageNumber: 11,
    src: '/assets/pages/page_11.jpg',
    category: 'coloring',
    title: { en: 'Color the Lion', mr: 'सिंह रंगवा' },
    caption: {
      en: 'Bold, kid-friendly animal outlines paired with English & Marathi names.',
      mr: 'इंग्रजी आणि मराठी नावांसह मुलांसाठी सोपी व ठळक प्राण्यांची चित्रे.',
    },
  },
  {
    id: 'p-23',
    pageNumber: 23,
    src: '/assets/pages/page_23.jpg',
    category: 'coloring',
    title: { en: 'Color the Butterfly', mr: 'फुलपाखरू रंगवा' },
    caption: {
      en: 'Symmetrical butterfly coloring sheet for joyful crayon practice.',
      mr: 'आनंदाने रंग भरण्यासाठी सुंदर फुलपाखराचे चित्र.',
    },
  },
  {
    id: 'p-57',
    pageNumber: 57,
    src: '/assets/pages/page_57.jpg',
    category: 'coloring',
    title: { en: 'A is for Apple', mr: 'A म्हणजे सफरचंद' },
    caption: {
      en: 'Alphabet coloring combining uppercase & lowercase letters with pictures.',
      mr: 'अक्षर ओळख आणि चित्र रंगभरण यांचा एकत्रित आनंद.',
    },
  },
  {
    id: 'p-87',
    pageNumber: 87,
    src: '/assets/pages/page_87.jpg',
    category: 'coloring',
    title: { en: 'Count & Color: 5', mr: 'मोजा आणि रंगवा: ५' },
    caption: {
      en: 'Learn English (5) and Marathi (५) numerals by counting and coloring balloons.',
      mr: 'फुगे मोजून व रंगवून इंग्रजी (5) आणि मराठी (५) अंक शिका.',
    },
  },
  // Letters & Numbers
  {
    id: 'p-104',
    pageNumber: 104,
    src: '/assets/pages/page_104.jpg',
    category: 'letters',
    title: { en: 'Letter Aa Tracing', mr: 'इंग्रजी अक्षर Aa' },
    caption: {
      en: 'Illustrated letter card with guided four-line uppercase and lowercase tracing.',
      mr: 'चित्रासह मोठ्या आणि लहान अक्षरांच्या गिरवण्याचा सराव.',
    },
  },
  {
    id: 'p-131',
    pageNumber: 131,
    src: '/assets/pages/page_131.jpg',
    category: 'letters',
    title: { en: 'Marathi Vowel: आ', mr: 'मराठी स्वर: आ (आंबा)' },
    caption: {
      en: 'Dedicated Devanagari vowel sheet with picture association and tracing rows.',
      mr: 'आंब्याच्या चित्रासह मराठी स्वराचे वाचन आणि गिरवण्याचा सराव.',
    },
  },
  {
    id: 'p-142',
    pageNumber: 142,
    src: '/assets/pages/page_142.jpg',
    category: 'letters',
    title: { en: 'Marathi Consonant: क', mr: 'मराठी व्यंजन: क (कप)' },
    caption: {
      en: 'Clear Marathi consonant tracing designed for neat early writing.',
      mr: 'सुरेख अक्षरासाठी मराठी व्यंजन गिरवण्याचा स्पष्ट सराव.',
    },
  },
  {
    id: 'p-183',
    pageNumber: 183,
    src: '/assets/pages/page_183.jpg',
    category: 'letters',
    title: { en: 'Number 6: Six (६)', mr: 'अंक ६: सहा' },
    caption: {
      en: 'Count six colourful butterflies and trace both 6 and ६ side by side.',
      mr: 'सहा रंगीत फुलपाखरे मोजा आणि 6 व ६ दोन्ही अंक गिरवा.',
    },
  },
  // Handwriting Practice
  {
    id: 'p-205',
    pageNumber: 205,
    src: '/assets/pages/page_205.jpg',
    category: 'handwriting',
    title: { en: 'Standing Lines', mr: 'उभ्या रेषा' },
    caption: {
      en: 'Start at the green dot and trace steady pre-writing strokes.',
      mr: 'हिरव्या ठिपक्यापासून सुरू करून सरळ रेषा गिरवा.',
    },
  },
  {
    id: 'p-217',
    pageNumber: 217,
    src: '/assets/pages/page_217.jpg',
    category: 'handwriting',
    title: { en: 'English Words 7', mr: 'इंग्रजी शब्द ७' },
    caption: {
      en: 'Trace and copy everyday words like butterfly, apple, and mango.',
      mr: 'butterfly, apple, mango यांसारखे सोपे शब्द गिरवा व लिहा.',
    },
  },
  {
    id: 'p-243',
    pageNumber: 243,
    src: '/assets/pages/page_243.jpg',
    category: 'handwriting',
    title: { en: 'Sentences 1', mr: 'वाक्ये १' },
    caption: {
      en: 'Bilingual sentence practice featuring "I am happy." and "मी आनंदी आहे."',
      mr: '"I am happy." आणि "मी आनंदी आहे." अशा दोन्ही भाषांतील वाक्ये.',
    },
  },
  // Maths Activities
  {
    id: 'p-256',
    pageNumber: 256,
    src: '/assets/pages/page_256.jpg',
    category: 'maths',
    title: { en: 'Count & Write 1', mr: 'मोजा आणि लिहा १' },
    caption: {
      en: 'Visual counting exercises with apples, mangoes, balloons, and fish.',
      mr: 'सफरचंद, आंबे, फुगे आणि मासे मोजून संख्या लिहिण्याचा सराव.',
    },
  },
  {
    id: 'p-261',
    pageNumber: 261,
    src: '/assets/pages/page_261.jpg',
    category: 'maths',
    title: { en: 'Picture Addition 1', mr: 'चित्रांची बेरीज १' },
    caption: {
      en: 'Bright illustrated sums that make early addition visual and intuitive.',
      mr: 'आकर्षक चित्रांच्या मदतीने सोपी व मजेशीर बेरीज.',
    },
  },
  {
    id: 'p-266',
    pageNumber: 266,
    src: '/assets/pages/page_266.jpg',
    category: 'maths',
    title: { en: 'Picture Subtraction 1', mr: 'चित्रांची वजाबाकी १' },
    caption: {
      en: 'Cross out pictures to see clearly how many objects are left.',
      mr: 'खोडलेली चित्रे मोजून उरलेल्या वस्तू सहज समजून घ्या.',
    },
  },
  {
    id: 'p-301',
    pageNumber: 301,
    src: '/assets/pages/page_301.jpg',
    category: 'maths',
    title: { en: 'Groups & Multiply 1', mr: 'गट आणि गुणाकार १' },
    caption: {
      en: 'Equal-group visuals that introduce multiplication gently for older kids.',
      mr: 'समान गटांच्या चित्रांद्वारे गुणाकाराची सोपी ओळख.',
    },
  },
  // Brain Games & Puzzles
  {
    id: 'p-307',
    pageNumber: 307,
    src: '/assets/pages/page_307.jpg',
    category: 'brain',
    title: { en: 'Maze 1: Rabbit to Carrot', mr: 'भूलभुलैया १' },
    caption: {
      en: 'Help the rabbit find the path to the carrot — boosts focus and planning.',
      mr: 'सशाला गाजरापर्यंतची वाट शोधायला मदत करा — एकाग्रता वाढवा.',
    },
  },
  {
    id: 'p-319',
    pageNumber: 319,
    src: '/assets/pages/page_319.jpg',
    category: 'brain',
    title: { en: 'Picture Sudoku 1', mr: 'चित्र सुडोकू १' },
    caption: {
      en: 'Kid-friendly 4×4 picture logic grid — every row, column, and box gets all 4.',
      mr: '४×४ चित्र सुडोकू — प्रत्येक ओळ, स्तंभ व चौकटीत ४ वेगळी चित्रे.',
    },
  },
  {
    id: 'p-327',
    pageNumber: 327,
    src: '/assets/pages/page_327.jpg',
    category: 'brain',
    title: { en: 'Odd One Out 1', mr: 'वेगळा ओळखा १' },
    caption: {
      en: 'Spot and circle the picture that does not belong in each colorful row.',
      mr: 'प्रत्येक ओळीतील वेगळ्या चित्राभोवती गोल करा.',
    },
  },
  {
    id: 'p-351',
    pageNumber: 351,
    src: '/assets/pages/page_351.jpg',
    category: 'brain',
    title: { en: 'Count the Shapes 1', mr: 'आकार मोजा १' },
    caption: {
      en: 'Count circles, squares, triangles, and stars across playful layouts.',
      mr: 'वर्तुळ, चौरस, त्रिकोण आणि तारा किती आहेत ते मोजा.',
    },
  },
  // Matching & Drawing
  {
    id: 'p-358',
    pageNumber: 358,
    src: '/assets/pages/page_358.jpg',
    category: 'matching',
    title: { en: 'Match the English Word 1', mr: 'इंग्रजी शब्द जुळवा १' },
    caption: {
      en: 'Connect cute animal illustrations to their matching English words.',
      mr: 'गोंडस प्राण्यांची चित्रे आणि त्यांची इंग्रजी नावे जोडा.',
    },
  },
  {
    id: 'p-371',
    pageNumber: 371,
    src: '/assets/pages/page_371.jpg',
    category: 'matching',
    title: { en: 'Match the Marathi Word 4', mr: 'मराठी शब्द जुळवा ४' },
    caption: {
      en: 'Match butterflies, fruits, and animals directly to Marathi Devanagari words.',
      mr: 'चित्रे आणि त्यांची मराठी नावे रेषेने जोडून शब्दसंग्रह वाढवा.',
    },
  },
  {
    id: 'p-384',
    pageNumber: 384,
    src: '/assets/pages/page_384.jpg',
    category: 'matching',
    title: { en: 'Match the Shadow 1', mr: 'सावली जुळवा १' },
    caption: {
      en: 'Sharpen visual recognition by matching colorful pictures to silhouettes.',
      mr: 'रंगीत चित्रांची त्यांच्या अचूक सावलीशी जोडी लावा.',
    },
  },
  {
    id: 'p-390',
    pageNumber: 390,
    src: '/assets/pages/page_390.jpg',
    category: 'matching',
    title: { en: 'Complete the Picture 1', mr: 'चित्र पूर्ण करा १' },
    caption: {
      en: 'Guided grid symmetry drawing — finish the other half of the butterfly.',
      mr: 'चौकटीच्या मदतीने फुलपाखराचे उरलेले अर्धे चित्र पूर्ण करा.',
    },
  },
  {
    id: 'p-406',
    pageNumber: 406,
    src: '/assets/pages/page_406.jpg',
    category: 'matching',
    title: { en: 'Copy the Drawing 7', mr: 'चित्र जसेच्या तसे काढा ७' },
    caption: {
      en: 'Dot-grid spatial drawing exercise featuring a classic five-point star.',
      mr: 'ठिपक्यांच्या आधारे तारा जसाच्या तसा काढण्याचा मजेदार सराव.',
    },
  },
  // Bonus Pages
  {
    id: 'p-411',
    pageNumber: 411,
    src: '/assets/pages/page_411.jpg',
    category: 'bonus',
    title: { en: 'Answer Key: Solved Mazes', mr: 'उत्तरसूची: भूलभुलैया उत्तरे' },
    caption: {
      en: 'Clear red-path maze solutions and answer keys included at the back.',
      mr: 'पालकांना तपासणी सोपी व्हावी म्हणून सर्व कोडींची अचूक उत्तरे.',
    },
  },
  {
    id: 'p-413',
    pageNumber: 413,
    src: '/assets/pages/page_413.jpg',
    category: 'bonus',
    title: { en: 'Certificate of Achievement', mr: 'कौतुक प्रमाणपत्र' },
    caption: {
      en: 'Printable completion certificate to celebrate your child’s milestone.',
      mr: 'अभ्यास पूर्ण केल्याबद्दल मुलांचे कौतुक करण्यासाठी खास प्रमाणपत्र.',
    },
  },
];

const byId = (id: string): PreviewPage =>
  ALL_PREVIEW_PAGES.find((p) => p.id === id) ?? ALL_PREVIEW_PAGES[0];

export const BUNDLE_SECTIONS: BundleSectionInfo[] = [
  {
    id: 'coloring',
    letter: 'A',
    count: 100,
    countLabel: { en: '100 Pages', mr: '१०० पाने' },
    pageRange: 'pp. 4–102',
    accent: '#EC4889',
    softBg: '#FDF2F8',
    borderColor: '#F9A8D4',
    title: { en: 'Coloring Fun', mr: 'रंगभरण' },
    subtitle: { en: 'Animals, Alphabet & Counting', mr: 'प्राणी, अक्षरे आणि मोजणी' },
    description: {
      en: 'Large, friendly outlines of lions, butterflies, fruits, vehicles, A–Z letters, and numbers 1–20 with English and Marathi labels.',
      mr: 'सिंह, फुलपाखरू, फळे, वाहने, A–Z अक्षरे आणि १–२० अंक यांची इंग्रजी व मराठी नावांसह मोठी व रंगवायला सोपी चित्रे.',
    },
    featuredPage: byId('p-11'),
    extraPages: [byId('p-23'), byId('p-57'), byId('p-87')],
  },
  {
    id: 'letters',
    letter: 'B',
    count: 100,
    countLabel: { en: '100 Pages', mr: '१०० पाने' },
    pageRange: 'pp. 103–203',
    accent: '#2E90D5',
    softBg: '#EFF8FF',
    borderColor: '#93C5FD',
    title: { en: 'Letters & Numbers', mr: 'अक्षरे आणि अंक' },
    subtitle: { en: 'English A–Z, मराठी स्वर-व्यंजन & 1–50', mr: 'इंग्रजी A–Z, मराठी स्वर-व्यंजन व १–५० अंक' },
    description: {
      en: 'Step-by-step tracing cards for English alphabets, Marathi vowels and consonants, and bilingual numerals with cute counting pictures.',
      mr: 'इंग्रजी अक्षरे, मराठी स्वर व व्यंजने आणि दोन्ही भाषांतील अंक गिरवण्यासाठी चित्रासह सुस्पष्ट अभ्यासपत्रिका.',
    },
    featuredPage: byId('p-104'),
    extraPages: [byId('p-131'), byId('p-142'), byId('p-183')],
  },
  {
    id: 'handwriting',
    letter: 'C',
    count: 50,
    countLabel: { en: '50 Pages', mr: '५० पाने' },
    pageRange: 'pp. 204–254',
    accent: '#28A765',
    softBg: '#ECFDF5',
    borderColor: '#6EE7B7',
    title: { en: 'Handwriting Practice', mr: 'हस्ताक्षर सराव' },
    subtitle: { en: 'Lines, Words & Sentences', mr: 'रेषा, शब्द आणि वाक्ये' },
    description: {
      en: 'Starts from green-dot standing, sleeping, and curved lines before building smoothly into English words, Marathi words, and simple sentences.',
      mr: 'उभ्या, आडव्या आणि वक्र रेषांपासून सुरू करून इंग्रजी शब्द, मराठी शब्द आणि साध्या वाक्यांपर्यंतचा सुंदर हस्ताक्षर सराव.',
    },
    featuredPage: byId('p-217'),
    extraPages: [byId('p-205'), byId('p-243')],
  },
  {
    id: 'maths',
    letter: 'D',
    count: 50,
    countLabel: { en: '50 Pages', mr: '५० पाने' },
    pageRange: 'pp. 255–305',
    accent: '#F7941D',
    softBg: '#FFF7ED',
    borderColor: '#FDBA74',
    title: { en: 'Maths Activities', mr: 'गणित कृती' },
    subtitle: { en: 'Count, Add, Subtract & Multiply', mr: 'मोजणी, बेरीज, वजाबाकी व गुणाकार' },
    description: {
      en: 'From picture counting, addition, and subtraction to bigger/smaller comparisons, missing numbers, tens & ones, and equal-group multiplication.',
      mr: 'चित्रांची मोजणी, बेरीज आणि वजाबाकीपासून लहान-मोठ्या संख्या, दशक-एकक आणि गट गुणाकारापर्यंतचे रंजक गणित.',
    },
    featuredPage: byId('p-261'),
    extraPages: [byId('p-256'), byId('p-266'), byId('p-301')],
  },
  {
    id: 'brain',
    letter: 'E',
    count: 50,
    countLabel: { en: '50 Pages', mr: '५० पाने' },
    pageRange: 'pp. 306–356',
    accent: '#7C5CD6',
    softBg: '#F5F3FF',
    borderColor: '#C4B5FD',
    title: { en: 'Brain Games & Puzzles', mr: 'बुद्धीचे खेळ आणि कोडी' },
    subtitle: { en: 'Mazes, Sudoku, Odd One Out & Shapes', mr: 'भूलभुलैया, सुडोकू, वेगळा ओळखा व आकार' },
    description: {
      en: 'Playful problem-solving sheets including mazes, 4×4 picture Sudoku, odd-one-out challenges, pattern sequences, word searches, and shape counts.',
      mr: 'भूलभुलैया, ४×४ चित्र सुडोकू, वेगळा ओळखा, क्रम पूर्ण करा, शब्द शोध आणि आकार मोजणी यांसारखी बुद्धीला चालना देणारी कोडी.',
    },
    featuredPage: byId('p-319'),
    extraPages: [byId('p-307'), byId('p-327'), byId('p-351')],
  },
  {
    id: 'matching',
    letter: 'F',
    count: 50,
    countLabel: { en: '50 Pages', mr: '५० पाने' },
    pageRange: 'pp. 357–407',
    accent: '#E34B4B',
    softBg: '#FEF2F2',
    borderColor: '#FCA5A5',
    title: { en: 'Matching & Drawing', mr: 'जोड्या जुळवा आणि चित्र काढा' },
    subtitle: { en: 'Words, Shadows, Symmetry & Dot Grid', mr: 'शब्द, सावल्या, सममिती आणि ठिपके चित्र' },
    description: {
      en: 'Connect English & Marathi words to pictures, match silhouettes, complete the other half on a grid, and copy drawings on dot templates.',
      mr: 'इंग्रजी व मराठी शब्दांच्या जोड्या, सावली ओळख, अर्धे चित्र पूर्ण करणे आणि ठिपक्यांवर चित्र काढण्याचा सर्जनशील सराव.',
    },
    featuredPage: byId('p-384'),
    extraPages: [byId('p-358'), byId('p-371'), byId('p-390'), byId('p-406')],
  },
];

export const BONUS_PAGES: PreviewPage[] = [
  byId('p-3'),
  byId('p-411'),
  byId('p-413'),
];

export const NAV_ITEMS = [
  { href: '#home', label: { en: 'Home', mr: 'मुख्यपृष्ठ' } },
  { href: '#whats-inside', label: { en: "What's Inside", mr: 'आत काय आहे' } },
  { href: '#benefits', label: { en: 'Benefits', mr: 'फायदे' } },
  { href: '#preview-gallery', label: { en: 'Book Preview', mr: 'पाने पहा' } },
  { href: '#faq', label: { en: 'FAQ', mr: 'प्रश्नोत्तरे' } },
];

export const HIGHLIGHTS = [
  {
    id: 'coloring',
    count: '100',
    accent: '#EC4889',
    softBg: '#FDF2F8',
    enTitle: '100 Coloring Pages',
    mrTitle: '१०० रंगभरण पाने',
    enSub: 'Animals, fruits, A–Z & 1–20',
    mrSub: 'प्राणी, फळे, A–Z आणि १–२०',
  },
  {
    id: 'letters',
    count: '100',
    accent: '#2E90D5',
    softBg: '#EFF8FF',
    enTitle: '100 Alphabet & Number Sheets',
    mrTitle: '१०० अक्षर आणि अंक पाने',
    enSub: 'English A–Z, मराठी & 1–50',
    mrSub: 'इंग्रजी, मराठी आणि १–५० अंक',
  },
  {
    id: 'handwriting',
    count: '50',
    accent: '#28A765',
    softBg: '#ECFDF5',
    enTitle: '50 Handwriting Pages',
    mrTitle: '५० हस्ताक्षर सराव पाने',
    enSub: 'Lines, words & sentences',
    mrSub: 'रेषा, शब्द आणि वाक्ये',
  },
  {
    id: 'maths',
    count: '50',
    accent: '#F7941D',
    softBg: '#FFF7ED',
    enTitle: '50 Maths Activities',
    mrTitle: '५० गणित कृती पाने',
    enSub: 'Count, add, subtract & multiply',
    mrSub: 'मोजणी, बेरीज, वजाबाकी, गुणाकार',
  },
  {
    id: 'brain',
    count: '50',
    accent: '#7C5CD6',
    softBg: '#F5F3FF',
    enTitle: '50 Brain Games & Puzzles',
    mrTitle: '५० बुद्धीचे खेळ आणि कोडी',
    enSub: 'Mazes, Sudoku & word search',
    mrSub: 'भूलभुलैया, सुडोकू, शब्द शोध',
  },
  {
    id: 'matching',
    count: '50',
    accent: '#E34B4B',
    softBg: '#FEF2F2',
    enTitle: '50 Matching & Drawing Activities',
    mrTitle: '५० जोड्या आणि चित्रकला पाने',
    enSub: 'Shadows, symmetry & dot grid',
    mrSub: 'सावल्या, सममिती आणि ठिपके',
  },
];

export const PARENT_BENEFITS = [
  {
    id: 'screen-free',
    accent: '#EC4889',
    softBg: '#FDF2F8',
    enTitle: 'Screen-Free Learning Time',
    mrTitle: 'स्क्रीन-फ्री अभ्यास वेळ',
    enDesc:
      'Replace mobile and tablet time with calm pencil-and-crayon activities kids genuinely enjoy doing at the study table.',
    mrDesc:
      'मोबाईल आणि टॅबलेटचा वेळ कमी करून मुलांना पेन्सिल व रंगांसह शांतपणे आणि आनंदाने शिकण्याची सवय लावा.',
  },
  {
    id: 'creative',
    accent: '#F7941D',
    softBg: '#FFF7ED',
    enTitle: 'Fun & Creative Play',
    mrTitle: 'मजेदार आणि सर्जनशील खेळ',
    enDesc:
      'Friendly lions, butterflies, rockets, and dot-grid drawings keep little hands curious from the very first page.',
    mrDesc:
      'सिंह, फुलपाखरे, रॉकेट आणि ठिपक्यांवर आधारित चित्रे पहिल्या पानापासूनच मुलांची उत्सुकता जागृत ठेवतात.',
  },
  {
    id: 'bilingual',
    accent: '#2E90D5',
    softBg: '#EFF8FF',
    enTitle: 'English + Marathi Foundations',
    mrTitle: 'इंग्रजी आणि मराठीचा भक्कम पाया',
    enDesc:
      'Every worksheet pairs clear English instructions with Marathi translations so children grow comfortable in both languages.',
    mrDesc:
      'प्रत्येक पानावर इंग्रजीसोबत मराठी सूचना दिल्यामुळे मुले दोन्ही भाषांतील अक्षरे, शब्द व अंक सहज शिकतात.',
  },
  {
    id: 'handwriting',
    accent: '#28A765',
    softBg: '#ECFDF5',
    enTitle: 'Steady Handwriting Growth',
    mrTitle: 'सुंदर हस्ताक्षराचा विकास',
    enDesc:
      'Progressive pre-writing strokes with green start dots help kids build pencil control before tracing words and sentences.',
    mrDesc:
      'हिरव्या ठिपक्यांपासून सुरू होणाऱ्या रेषांच्या सरावामुळे मुलांची पेन्सिलवरील पकड सुधारते आणि अक्षर वळणदार होते.',
  },
  {
    id: 'logic',
    accent: '#7C5CD6',
    softBg: '#F5F3FF',
    enTitle: 'Maths & Logical Thinking',
    mrTitle: 'गणित आणि तार्किक विचार',
    enDesc:
      'Picture sums, 4×4 Sudoku, mazes, and odd-one-out puzzles sharpen focus, pattern recognition, and early reasoning.',
    mrDesc:
      'चित्रांची गणिते, ४×४ सुडोकू, भूलभुलैया आणि वेगळा ओळखा यामुळे एकाग्रता व तर्कशक्तीचा नैसर्गिक विकास होतो.',
  },
  {
    id: 'printable',
    accent: '#E34B4B',
    softBg: '#FEF2F2',
    enTitle: 'Print Only What You Need',
    mrTitle: 'हवे तेव्हा, हवी ती पाने प्रिंट करा',
    enDesc:
      'Download once as a crisp PDF and print 2–3 sheets a day at home — or reprint favorite pages anytime for siblings.',
    mrDesc:
      'एकदाच PDF मिळवा आणि घरच्या घरी रोज २–३ पाने प्रिंट करा. हवी ती आवडती पाने पुन्हा प्रिंट करता येतात.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    accent: '#EC4889',
    softBg: '#FDF2F8',
    enTitle: 'Purchase the Bundle',
    mrTitle: 'बंडल खरेदी करा',
    enDesc:
      'Complete your purchase securely on our official SuperProfile checkout page.',
    mrDesc:
      'आमच्या अधिकृत SuperProfile पेजवरून सुरक्षितपणे ऑर्डर पूर्ण करा.',
  },
  {
    step: '02',
    accent: '#2E90D5',
    softBg: '#EFF8FF',
    enTitle: 'Receive Your Digital PDF',
    mrTitle: 'तुमची डिजिटल PDF मिळवा',
    enDesc:
      'Get instant digital access to the complete 413-page bilingual printable PDF file.',
    mrDesc:
      'संपूर्ण ४१३ पानांच्या इंग्रजी + मराठी डिजिटल PDF संचावर लगेच प्रवेश मिळवा.',
  },
  {
    step: '03',
    accent: '#28A765',
    softBg: '#ECFDF5',
    enTitle: 'Print & Start Learning',
    mrTitle: 'प्रिंट काढा आणि शिकायला सुरुवात करा',
    enDesc:
      'Print sheets on A4 paper, grab crayons or a pencil, and enjoy 2–3 fun pages every day.',
    mrDesc:
      'A4 कागदावर पाने प्रिंट काढा, पेन्सिल व रंग घ्या आणि दररोज २–३ मजेशीर पाने सोडवा.',
  },
];

export const FAQ_ITEMS = [
  {
    q: {
      en: 'What age group is this bundle best suited for?',
      mr: 'हा संच कोणत्या वयोगटातील मुलांसाठी योग्य आहे?',
    },
    a: {
      en: 'It is thoughtfully designed for children aged 4 to 10 years. Younger kids (4–6) can enjoy coloring, pre-writing strokes, alphabet/vowel tracing, and picture counting, while older kids (7–10) benefit from sentence writing, column sums, multiplication groups, mazes, and 4×4 picture Sudoku.',
      mr: 'हा संच ४ ते १० वर्षांच्या मुलांसाठी बनवला आहे. ४–६ वर्षांच्या मुलांसाठी रंगभरण, रेषांचा सराव, अक्षर ओळख व मोजणी तर ७–१० वर्षांच्या मुलांसाठी वाक्यलेखन, गणिते, गुणाकार, भूलभुलैया आणि ४×४ सुडोकू यांसारख्या कृती आहेत.',
    },
  },
  {
    q: {
      en: 'How many pages are included in the PDF?',
      mr: 'या PDF मध्ये एकूण किती पाने आहेत?',
    },
    a: {
      en: 'The complete PDF contains 413 pages: cover, ownership page, contents, 100 Coloring pages, 100 Letters & Numbers sheets, 50 Handwriting pages, 50 Maths activities, 50 Brain Games & Puzzles, 50 Matching & Drawing pages, Answer Keys for parents, and a printable Certificate of Achievement.',
      mr: 'संपूर्ण PDF मध्ये ४१३ पाने आहेत: मुखपृष्ठ, अनुक्रमणिका, १०० रंगभरण पाने, १०० अक्षरे व अंक पाने, ५० हस्ताक्षर पाने, ५० गणित कृती, ५० बुद्धीचे खेळ, ५० जोड्या व चित्रकला पाने, पालकांसाठी उत्तरसूची आणि एक कौतुक प्रमाणपत्र.',
    },
  },
  {
    q: {
      en: 'Is the entire bundle in both English and Marathi?',
      mr: 'संपूर्ण संच इंग्रजी आणि मराठी या दोन्ही भाषांमध्ये आहे का?',
    },
    a: {
      en: 'Yes. Instructions, picture labels, numbers, and activities include both English and Marathi Devanagari scripts side by side, plus dedicated sheets for Marathi vowels (अ–अः), consonants (क–ज्ञ), and Marathi word practice.',
      mr: 'होय. सूचना, चित्रांची नावे, अंक आणि कृती इंग्रजी व मराठी दोन्ही भाषांत एकत्र दिलेल्या आहेत. तसेच मराठी स्वर (अ–अः), व्यंजने (क–ज्ञ) आणि मराठी शब्दांच्या सरावासाठी स्वतंत्र पाने आहेत.',
    },
  },
  {
    q: {
      en: 'Is this a physical printed book or a digital PDF?',
      mr: 'हे छापील पुस्तक आहे की डिजिटल PDF?',
    },
    a: {
      en: 'This is a 100% digital, printable PDF ebook. You receive instant digital access after completing your purchase on SuperProfile. No shipping fees or delivery wait — print pages at home or at a local print shop whenever you need them.',
      mr: 'हे १००% डिजिटल आणि प्रिंट करण्यायोग्य PDF ई-बुक आहे. SuperProfile वर खरेदी पूर्ण करताच तुम्हाला लगेच डाउनलोड प्रवेश मिळतो. कोणताही डिलिव्हरी खर्च नाही — घरून किंवा जवळच्या प्रिंट शॉपमधून हवी तेव्हा प्रिंट काढा.',
    },
  },
  {
    q: {
      en: 'Are answer keys included for the Maths and puzzle pages?',
      mr: 'गणित आणि कोडींच्या पानांसाठी उत्तरसूची दिली आहे का?',
    },
    a: {
      en: 'Yes! Pages 408–412 include complete answer keys covering Maths worksheets, Odd One Out, Count the Shapes, Matching pairs, solved red-path Mazes, and solved Picture Sudoku grids.',
      mr: 'होय! पान ४०८–४१२ वर गणिताची उत्तरे, वेगळा ओळखा, आकार मोजणी, जोड्या जुळवा, सोडवलेले भूलभुलैया आणि चित्र सुडोकूची संपूर्ण उत्तरसूची दिली आहे.',
    },
  },
  {
    q: {
      en: 'How should parents purchase and access the bundle?',
      mr: 'पालकांनी हा संच कसा खरेदी करावा आणि कसा मिळवावा?',
    },
    a: {
      en: 'Click any Buy button on this page to open the official NexaDigital D45 checkout page on SuperProfile. Complete your payment there to receive instant digital access to the PDF.',
      mr: 'या पेजवरील कोणत्याही "आत्ताच खरेदी करा" बटणावर क्लिक करा आणि अधिकृत SuperProfile पेजवरून पेमेंट पूर्ण करा. पेमेंटनंतर तुम्हाला PDF वर लगेच प्रवेश मिळेल.',
    },
  },
];

export const FOOTER_MODAL_CONTENT: Record<
  FooterModalKey,
  { title: BilingualText; body: BilingualText[] }
> = {
  about: {
    title: { en: 'About the Product', mr: 'बंडलविषयी माहिती' },
    body: [
      {
        en: 'My First Smart Learning & Activity Bundle is created by NexaDigital D45 to give Indian parents a joyful, bilingual, screen-free learning companion for children aged 4–10 years.',
        mr: 'माझा पहिला स्मार्ट अभ्यास आणि खेळ संच हा NexaDigital D45 ने ४ ते १० वर्षांच्या मुलांसाठी बनवलेला द्विभाषिक व स्क्रीन-फ्री अभ्यास संच आहे.',
      },
      {
        en: 'The PDF includes 413 printable A4-friendly pages spanning six core learning sections, full answer keys, and a Certificate of Achievement.',
        mr: 'या PDF मध्ये A4 कागदावर प्रिंट करण्यायोग्य ४१३ पाने असून त्यात सहा मुख्य विभाग, संपूर्ण उत्तरसूची आणि कौतुक प्रमाणपत्र यांचा समावेश आहे.',
      },
    ],
  },
  contact: {
    title: { en: 'Contact Us', mr: 'संपर्क करा' },
    body: [
      {
        en: 'For questions about your order, PDF access, or printing tips, please reach out directly through the contact and support details listed on our official SuperProfile product page.',
        mr: 'ऑर्डर, PDF डाउनलोड किंवा प्रिंटिंगबद्दल काही शंका असल्यास कृपया आमच्या अधिकृत SuperProfile प्रोडक्ट पेजवरील संपर्क पर्यायाद्वारे संपर्क साधा.',
      },
      {
        en: 'Brand: NexaDigital D45 · Product: My First Smart Learning & Activity Bundle.',
        mr: 'ब्रँड: NexaDigital D45 · संच: माझा पहिला स्मार्ट अभ्यास आणि खेळ संच.',
      },
    ],
  },
  privacy: {
    title: { en: 'Privacy Policy', mr: 'गोपनीयता धोरण' },
    body: [
      {
        en: 'This landing page does not collect personal payment details or store sensitive information. All purchases are processed directly on SuperProfile.',
        mr: 'हे वेबपेज कोणतीही वैयक्तिक पेमेंट माहिती गोळा किंवा जतन करत नाही. सर्व व्यवहार थेट SuperProfile वर पूर्ण होतात.',
      },
      {
        en: 'Language preference and any local draft notes you preview in the reviews section stay solely in your own browser storage.',
        mr: 'तुम्ही निवडलेली भाषा आणि रिव्ह्यू विभागात लिहिलेला कोणताही मसुदा केवळ तुमच्या ब्राउझरमध्येच जतन राहतो.',
      },
    ],
  },
  terms: {
    title: { en: 'Terms & Conditions', mr: 'नियम आणि अटी' },
    body: [
      {
        en: 'My First Smart Learning & Activity Bundle is a digital PDF intended for personal, home, and single-family educational use.',
        mr: 'हा डिजिटल PDF संच वैयक्तिक, घरगुती आणि मुलांच्या शैक्षणिक वापरासाठी आहे.',
      },
      {
        en: 'Redistributing, reselling, or uploading the PDF file publicly without permission from NexaDigital D45 is not permitted.',
        mr: 'NexaDigital D45 च्या परवानगीशिवाय ही PDF फाईल विकणे, वाटणे किंवा इतरत्र अपलोड करणे अनुमत नाही.',
      },
    ],
  },
  refund: {
    title: { en: 'Refund Policy', mr: 'परतावा धोरण' },
    body: [
      {
        en: 'Because this product is an instantly accessible digital PDF download, please review the real inside-page previews carefully before purchasing.',
        mr: 'हे लगेच उपलब्ध होणारे डिजिटल PDF उत्पादन असल्यामुळे कृपया खरेदीपूर्वी आतल्या पानांचे नमुने काळजीपूर्वक पहा.',
      },
      {
        en: 'If you experience any technical issue accessing your file after checkout, contact support through our official SuperProfile page so we can help you right away.',
        mr: 'पेमेंटनंतर फाईल मिळवताना कोणतीही तांत्रिक अडचण आल्यास कृपया आमच्या अधिकृत SuperProfile पेजवरून संपर्क साधा; आम्ही नक्की मदत करू.',
      },
    ],
  },
};

export const UI_COPY = {
  brandTagline: {
    en: 'Bilingual Kids Learning Studio',
    mr: 'द्विभाषिक बाल शिक्षण संच',
  },
  instantAccess: {
    en: 'Instant Digital Access',
    mr: 'लगेच डिजिटल प्रवेश',
  },
  navBuy: {
    en: 'BUY NOW',
    mr: 'आत्ताच खरेदी करा',
  },
  heroBadgeLine: {
    en: 'NexaDigital D45 · 413-Page Printable PDF · English + मराठी · Ages 4–10',
    mr: 'NexaDigital D45 · ४१३ पानांची प्रिंट करण्यायोग्य PDF · English + मराठी · वय ४–१०',
  },
  heroHeadline: {
    en: 'Make Learning Fun, Creative & Exciting for Your Child!',
    mr: 'तुमच्या मुलांचा अभ्यास बनवा मजेदार, सर्जनशील आणि आनंददायी!',
  },
  heroSub: {
    en: 'One Complete Smart Learning & Activity Bundle for Kids Aged 4–10 Years.',
    mr: '४ ते १० वर्षांच्या मुलांसाठी एक संपूर्ण स्मार्ट अभ्यास आणि अ‍ॅक्टिव्हिटी संच.',
  },
  heroExplore: {
    en: 'Explore the Bundle',
    mr: 'संच पहा',
  },
  heroBuy: {
    en: 'GET YOUR BUNDLE NOW',
    mr: 'बंडल मिळवा',
  },
  highlightsHeading: {
    en: 'Everything Packed Into One Printable Bundle',
    mr: 'एकाच संपूर्ण संचात अभ्यासाचा खजिना',
  },
  highlightsSub: {
    en: '400 activity pages across 6 joyful chapters, plus Contents, Answer Keys, and a Certificate of Achievement.',
    mr: '६ आनंददायी विभागांत ४०० अ‍ॅक्टिव्हिटी पाने, तसेच अनुक्रमणिका, उत्तरसूची आणि कौतुक प्रमाणपत्र.',
  },
  insideHeading: {
    en: "What's Inside the Book?",
    mr: 'या पुस्तकाच्या आत काय आहे?',
  },
  insideSub: {
    en: 'Every preview below is taken straight from the actual PDF. Click any page to zoom in and read every detail.',
    mr: 'खालील सर्व नमुने थेट मूळ PDF मधून घेतलेले आहेत. प्रत्येक तपशील मोठा करून पाहण्यासाठी पानावर क्लिक करा.',
  },
  showcaseEyebrow: {
    en: 'Interactive 3D Edition Preview',
    mr: 'इंटरअ‍ॅक्टिव्ह ३डी झलक',
  },
  showcaseHeading: {
    en: 'Move Your Cursor to Explore the Real Cover & Pages',
    mr: 'मूळ मुखपृष्ठ आणि आतली पाने ३डी मध्ये पहा',
  },
  showcaseSub: {
    en: 'The original NexaDigital D45 artwork stays crisp and unchanged, backed by actual printable worksheets from all six sections.',
    mr: 'NexaDigital D45 चे मूळ मुखपृष्ठ जसेच्या तसे कायम ठेवून सोबत सहाही विभागांतील खरी पाने दिली आहेत.',
  },
  showcaseBuy: {
    en: 'BUY THIS BUNDLE',
    mr: 'आत्ताच खरेदी करा',
  },
  benefitsHeading: {
    en: 'Why Parents Will Love It',
    mr: 'पालकांना हा संच का आवडेल?',
  },
  benefitsSub: {
    en: 'Thoughtfully structured for calm, bilingual, screen-free learning moments every day.',
    mr: 'दररोजच्या शांत, द्विभाषिक आणि स्क्रीन-फ्री अभ्यासासाठी काळजीपूर्वक तयार केलेले.',
  },
  galleryHeading: {
    en: 'Book Preview Gallery',
    mr: 'पुस्तकातील पानांची गॅलरी',
  },
  gallerySub: {
    en: 'Browse 27 real pages extracted straight from the uploaded PDF — zero stock images. Click any page to open fullscreen zoom.',
    mr: 'मूळ PDF मधून घेतलेली २७ खरी पाने पहा. पूर्ण आकारात पाहण्यासाठी कोणत्याही पानावर क्लिक करा.',
  },
  howHeading: {
    en: 'How It Works',
    mr: 'हे कसे मिळवावे?',
  },
  howSub: {
    en: 'Simple, instant, and ready to print in minutes.',
    mr: 'अगदी सोपे — काही मिनिटांतच डाउनलोड आणि प्रिंटसाठी तयार.',
  },
  offerHeading: {
    en: 'Special Bundle Offer',
    mr: 'खास डिजिटल बंडल ऑफर',
  },
  offerSub: {
    en: 'One-time digital purchase. Print at home as many times as your family needs.',
    mr: 'एकदाच डिजिटल खरेदी करा आणि तुमच्या सोयीने घरच्या घरी प्रिंट काढा.',
  },
  offerBuy: {
    en: 'BUY NOW – GET INSTANT ACCESS',
    mr: 'आत्ताच खरेदी करा – लगेच प्रवेश मिळवा',
  },
  reviewsHeading: {
    en: 'Parent Reviews & Feedback',
    mr: 'पालकांचे अभिप्राय',
  },
  reviewsSub: {
    en: 'We only publish genuine feedback from real families — no invented reviews or fake ratings.',
    mr: 'आम्ही केवळ खऱ्या पालकांचे अस्सल अनुभवच येथे प्रदर्शित करतो — कोणतेही बनावट रिव्ह्यू नाहीत.',
  },
  faqHeading: {
    en: 'Frequently Asked Questions',
    mr: 'नेहमी विचारले जाणारे प्रश्न',
  },
  finalHeading: {
    en: 'Ready to Make Study Time Their Favorite Part of the Day?',
    mr: 'मुलांचा अभ्यास बनवायला तयार आहात का त्यांचा आवडता वेळ?',
  },
  finalSub: {
    en: 'Bring home 413 bilingual printable pages of coloring, letters, handwriting, maths, brain puzzles, and drawing today.',
    mr: 'रंगभरण, अक्षरे, हस्ताक्षर, गणित, कोडी आणि चित्रकला यांचा ४१३ पानांचा द्विभाषिक संच आजच मिळवा.',
  },
  finalBuy: {
    en: 'START LEARNING TODAY',
    mr: 'आत्ताच ऑर्डर करा',
  },
  tapToZoom: {
    en: 'Click to zoom',
    mr: 'मोठे करून पहा',
  },
};
