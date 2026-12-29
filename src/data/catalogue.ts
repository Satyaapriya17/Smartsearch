import type { AnyResource, BookResource, CourseResource } from '../types';

export const IMG_BOOK_DESIGN = '/src/assets/images/book_design_studio_1798529473953.jpg';
export const IMG_BOOK_MIND = '/src/assets/images/book_mind_navy_1798529475080.jpg';
export const IMG_BOOK_CRAFT = '/src/assets/images/book_craft_coral_1798529475743.jpg';
export const IMG_COURSE_UI = '/src/assets/images/course_ui_atelier_1798529475293.jpg';
export const IMG_COURSE_CODE = '/src/assets/images/course_code_desk_1798529476812.jpg';
export const IMG_COURSE_DATA = '/src/assets/images/course_data_prism_1798529476801.jpg';

export const BOOKS_CATALOGUE: BookResource[] = [
  {
    id: 'bk-everyday-things',
    type: 'book',
    title: 'The Design of Everyday Things',
    creator: 'Don Norman',
    category: 'Design',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 449,
    pages: 368,
    publisher: 'Basic Books',
    year: 2013,
    description:
      'A foundational guide to human-centered design exploring affordances, signifiers, constraints, and conceptual models that distinguish intuitive products from frustrating ones.',
    highlights: [
      'Breaks down why everyday doors, stoves, and interfaces succeed or fail',
      'Introduces discoverability and feedback as core interaction principles',
      'Practical frameworks for diagnosing human error in systems'
    ],
    url: 'https://mitpress.mit.edu/9780262525671/the-design-of-everyday-things/',
    urlLabel: 'View on MIT Press',
    keywords: ['ux', 'ui', 'usability', 'product design', 'interaction', 'psychology', 'human-centered'],
    imageUrl: IMG_BOOK_DESIGN,
    coverTone: 'pearl',
    coverMotif: 'grid',
    editionNote: 'Revised & Expanded'
  },
  {
    id: 'bk-dont-make-me-think',
    type: 'book',
    title: "Don't Make Me Think",
    creator: 'Steve Krug',
    category: 'Design',
    genre: 'Reference',
    difficulty: 'Beginner',
    priceInr: 499,
    pages: 216,
    publisher: 'New Riders',
    year: 2014,
    description:
      'A sharp, witty handbook on web and mobile usability that demonstrates how clear visual hierarchy and honest navigation remove friction for everyday users.',
    highlights: [
      'Scannable page layout principles built for how people actually read',
      'Step-by-step guide to running lightweight usability tests in one afternoon',
      'Concise chapters illustrated with real interface critiques'
    ],
    url: 'https://sensible.com/dont-make-me-think/',
    urlLabel: 'Visit Official Book Page',
    keywords: ['ux', 'usability', 'web design', 'interface', 'navigation', 'testing', 'beginner'],
    coverTone: 'coral',
    coverMotif: 'arch',
    editionNote: 'Revisited Edition'
  },
  {
    id: 'bk-steal-like-artist',
    type: 'book',
    title: 'Steal Like an Artist',
    creator: 'Austin Kleon',
    category: 'Design',
    genre: 'Essay',
    difficulty: 'Beginner',
    priceInr: 349,
    pages: 160,
    publisher: 'Workman Publishing',
    year: 2012,
    description:
      'Ten concise, illustrated principles for unlocking creative practice, studying masters deeply, and building an original voice in a connected world.',
    highlights: [
      'Quick, inspiring reading pace suited for a single weekend',
      'Actionable habits for collecting inspiration without imitation',
      'Visual diagrams and notes across creative disciplines'
    ],
    url: 'https://austinkleon.com/steal/',
    urlLabel: 'View on Author Site',
    keywords: ['creativity', 'art', 'design', 'illustration', 'inspiration', 'short', 'habits'],
    imageUrl: IMG_BOOK_CRAFT,
    coverTone: 'coral',
    coverMotif: 'arch'
  },
  {
    id: 'bk-practical-typography',
    type: 'book',
    title: 'Practical Typography',
    creator: 'Matthew Butterick',
    category: 'Design',
    genre: 'Reference',
    difficulty: 'Intermediate',
    priceInr: 0,
    pages: 280,
    publisher: 'MB Type',
    year: 2024,
    description:
      'A celebrated, freely readable web book covering spacing, measure, hierarchy, font pairing, and page composition for clear editorial and digital writing.',
    highlights: [
      'Free to read online in full directly from the author',
      'Concrete typographic rules with before-and-after examples',
      'Covers digital screens, print documents, and presentations'
    ],
    url: 'https://practicaltypography.com/',
    urlLabel: 'Read Free Online',
    keywords: ['typography', 'fonts', 'editorial', 'layout', 'free', 'web design', 'open access'],
    coverTone: 'navy',
    coverMotif: 'lines',
    editionNote: 'Open Access Edition'
  },
  {
    id: 'bk-shape-of-design',
    type: 'book',
    title: 'The Shape of Design',
    creator: 'Frank Chimero',
    category: 'Design',
    genre: 'Essay',
    difficulty: 'Intermediate',
    priceInr: 0,
    pages: 144,
    publisher: 'Shape of Design',
    year: 2012,
    description:
      'A reflective monograph examining why design matters beyond craft mechanics—exploring storytelling, form, intent, and the invisible relationships between maker and audience.',
    highlights: [
      'Freely published online edition in clean editorial layout',
      'Balances philosophical clarity with real studio reflections',
      'Ideal for designers evolving from execution to direction'
    ],
    url: 'https://shapeofdesignbook.com/',
    urlLabel: 'Read Free Edition',
    keywords: ['craft', 'storytelling', 'design theory', 'free', 'aesthetic', 'creative direction'],
    coverTone: 'pearl',
    coverMotif: 'circle'
  },
  {
    id: 'bk-designing-data-intensive',
    type: 'book',
    title: 'Designing Data-Intensive Applications',
    creator: 'Martin Kleppmann',
    category: 'Technology',
    genre: 'Technical',
    difficulty: 'Advanced',
    priceInr: 1499,
    pages: 611,
    publisher: "O'Reilly Media",
    year: 2017,
    description:
      'An authoritative exploration of reliability, scalability, and maintainability across modern databases, replication strategies, distributed consensus, and stream processing.',
    highlights: [
      'Compares relational, document, and graph data models rigorously',
      'Explains replication, partitioning, and transaction isolation clearly',
      'Bridges academic distributed systems papers with production reality'
    ],
    url: 'https://dataintensive.net/',
    urlLabel: 'Visit Official Book Site',
    keywords: ['systems', 'databases', 'architecture', 'backend', 'distributed', 'engineering'],
    coverTone: 'slate',
    coverMotif: 'prism'
  },
  {
    id: 'bk-automate-boring-stuff',
    type: 'book',
    title: 'Automate the Boring Stuff with Python',
    creator: 'Al Sweigart',
    category: 'Technology',
    genre: 'Technical',
    difficulty: 'Beginner',
    priceInr: 0,
    pages: 592,
    publisher: 'No Starch Press',
    year: 2020,
    description:
      'A hands-on introduction to Python built around practical automation tasks: renaming files, parsing spreadsheets, scraping web pages, and scheduling everyday scripts.',
    highlights: [
      'Complete text available free under Creative Commons license',
      'Project-driven chapters with zero prior coding background required',
      'Immediate real-world utility for students and office workflows'
    ],
    url: 'https://automatetheboringstuff.com/',
    urlLabel: 'Read Free Online',
    keywords: ['python', 'programming', 'automation', 'coding', 'scripts', 'free', 'beginner'],
    coverTone: 'indigo',
    coverMotif: 'stack',
    editionNote: '2nd Edition · CC Open'
  },
  {
    id: 'bk-eloquent-javascript',
    type: 'book',
    title: 'Eloquent JavaScript',
    creator: 'Marijn Haverbeke',
    category: 'Technology',
    genre: 'Technical',
    difficulty: 'Intermediate',
    priceInr: 0,
    pages: 472,
    publisher: 'No Starch Press',
    year: 2024,
    description:
      'A clear, modern guide to JavaScript programming covering language fundamentals, asynchronous logic, DOM interaction, Node.js, and interactive browser projects.',
    highlights: [
      'Includes an interactive online sandbox for running book exercises',
      'Covers ES modules, async/await, and modular code structure',
      'Free to read online or download as PDF/EPUB'
    ],
    url: 'https://eloquentjavascript.net/',
    urlLabel: 'Read Free Online',
    keywords: ['javascript', 'web development', 'frontend', 'coding', 'free', 'node'],
    coverTone: 'navy',
    coverMotif: 'wave',
    editionNote: '4th Edition'
  },
  {
    id: 'bk-thinking-fast-slow',
    type: 'book',
    title: 'Thinking, Fast and Slow',
    creator: 'Daniel Kahneman',
    category: 'Psychology',
    genre: 'Non-Fiction',
    difficulty: 'Intermediate',
    priceInr: 499,
    pages: 512,
    publisher: 'Penguin Books',
    year: 2011,
    description:
      'Nobel laureate Daniel Kahneman maps the two systems that shape human judgment—fast intuition and deliberate analysis—and reveals the cognitive biases behind everyday choices.',
    highlights: [
      'Explains anchoring, availability bias, and loss aversion clearly',
      'Connects behavioral economics directly to product and policy design',
      'Rich empirical studies written for curious general readers'
    ],
    url: 'https://www.penguin.co.in/book/thinking-fast-and-slow/',
    urlLabel: 'View on Penguin',
    keywords: ['psychology', 'behavioral', 'decision making', 'bias', 'mindset', 'economics'],
    imageUrl: IMG_BOOK_MIND,
    coverTone: 'navy',
    coverMotif: 'circle'
  },
  {
    id: 'bk-atomic-habits',
    type: 'book',
    title: 'Atomic Habits',
    creator: 'James Clear',
    category: 'Psychology',
    genre: 'Self-Improvement',
    difficulty: 'Beginner',
    priceInr: 479,
    pages: 320,
    publisher: 'Random House',
    year: 2018,
    description:
      'A practical framework showing how tiny compounding adjustments to environment, cues, and identity create durable behavioral change over time.',
    highlights: [
      'Introduces the four-stage habit loop: cue, craving, response, reward',
      'Offers clear templates for stacking new routines and breaking distractions',
      'Grounded in behavioral psychology and real-world case studies'
    ],
    url: 'https://jamesclear.com/atomic-habits',
    urlLabel: 'Visit Official Book Page',
    keywords: ['habits', 'productivity', 'psychology', 'self-improvement', 'focus', 'routine'],
    coverTone: 'linen',
    coverMotif: 'lines'
  },
  {
    id: 'bk-meditations',
    type: 'book',
    title: 'Meditations',
    creator: 'Marcus Aurelius',
    category: 'Philosophy',
    genre: 'Classic',
    difficulty: 'Beginner',
    priceInr: 0,
    pages: 254,
    publisher: 'Public Domain · Project Gutenberg',
    year: 1998,
    description:
      'The private reflective journals of Roman Emperor Marcus Aurelius, offering quiet, enduring counsel on resilience, clarity, duty, and emotional steadiness.',
    highlights: [
      'Free public-domain translation accessible immediately',
      'Short aphoristic entries suited for daily reflective reading',
      'Enduring cornerstone of practical Stoic philosophy'
    ],
    url: 'https://www.gutenberg.org/ebooks/2680',
    urlLabel: 'Read on Project Gutenberg',
    keywords: ['stoicism', 'philosophy', 'classic', 'mindfulness', 'free', 'history'],
    coverTone: 'sand',
    coverMotif: 'frame',
    editionNote: 'Public Domain'
  },
  {
    id: 'bk-zero-to-one',
    type: 'book',
    title: 'Zero to One',
    creator: 'Peter Thiel & Blake Masters',
    category: 'Business',
    genre: 'Non-Fiction',
    difficulty: 'Intermediate',
    priceInr: 399,
    pages: 224,
    publisher: 'Crown Currency',
    year: 2014,
    description:
      'Notes on building original technology ventures derived from Stanford lectures, examining product differentiation, defensibility, distribution, and long-term thinking.',
    highlights: [
      'Concise 224-page synthesis of startup strategy essentials',
      'Challenges conventional competition-first business assumptions',
      'Frames seven core questions every founding team must answer'
    ],
    url: 'https://www.penguinrandomhouse.com/books/234824/zero-to-one-by-peter-thiel-with-blake-masters/',
    urlLabel: 'View Publisher Page',
    keywords: ['startup', 'strategy', 'entrepreneurship', 'business', 'innovation', 'product'],
    coverTone: 'navy',
    coverMotif: 'prism'
  },
  {
    id: 'bk-psychology-of-money',
    type: 'book',
    title: 'The Psychology of Money',
    creator: 'Morgan Housel',
    category: 'Business',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 329,
    pages: 256,
    publisher: 'Jaico Publishing House',
    year: 2020,
    description:
      'Nineteen crisp stories illustrating how temperament, patience, risk tolerance, and humility shape financial outcomes far more than spreadsheets alone.',
    highlights: [
      'Independent bite-sized chapters ideal for busy readers',
      'Demystifies compounding, margin of safety, and long-term freedom',
      'Widely available affordable Indian paperback edition'
    ],
    url: 'https://www.jaicobooks.com/shop/business/investment/the-psychology-of-money/',
    urlLabel: 'View on Jaico Books',
    keywords: ['finance', 'investing', 'money', 'behavior', 'wealth', 'business'],
    coverTone: 'terracotta',
    coverMotif: 'circle'
  },
  {
    id: 'bk-on-writing-well',
    type: 'book',
    title: 'On Writing Well',
    creator: 'William Zinsser',
    category: 'Writing',
    genre: 'Reference',
    difficulty: 'Beginner',
    priceInr: 449,
    pages: 336,
    publisher: 'Harper Perennial',
    year: 2006,
    description:
      'The classic guide to crafting clear, humane non-fiction prose—stripping clutter, sharpening verbs, structuring arguments, and respecting the reader.',
    highlights: [
      'Timeless editing exercises for cutting unnecessary words',
      'Covers business, science, travel, memoir, and technical writing',
      'Focuses on clarity and warmth over stiff academic tone'
    ],
    url: 'https://www.harpercollins.com/products/on-writing-well-william-zinsser',
    urlLabel: 'View on HarperCollins',
    keywords: ['writing', 'editing', 'copywriting', 'clarity', 'non-fiction', 'communication'],
    coverTone: 'pearl',
    coverMotif: 'lines'
  },
  {
    id: 'bk-sapiens',
    type: 'book',
    title: 'Sapiens: A Brief History of Humankind',
    creator: 'Yuval Noah Harari',
    category: 'History',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 499,
    pages: 498,
    publisher: 'Vintage',
    year: 2015,
    description:
      'A sweeping narrative tracing how shared myths, agriculture, trade, and science enabled Homo sapiens to collaborate at global scale.',
    highlights: [
      'Connects anthropology, economics, and cultural history seamlessly',
      'Explores the Cognitive, Agricultural, and Scientific Revolutions',
      'Accessible long-form prose designed for non-specialists'
    ],
    url: 'https://www.ynharari.com/book/sapiens-2/',
    urlLabel: 'View Official Book Site',
    keywords: ['history', 'anthropology', 'humanity', 'society', 'culture', 'science'],
    coverTone: 'sand',
    coverMotif: 'wave'
  },
  {
    id: 'bk-brief-history-of-time',
    type: 'book',
    title: 'A Brief History of Time',
    creator: 'Stephen Hawking',
    category: 'Science',
    genre: 'Non-Fiction',
    difficulty: 'Intermediate',
    priceInr: 349,
    pages: 256,
    publisher: 'Bantam Books',
    year: 1998,
    description:
      'A lucid voyage through cosmology—black holes, space-time curvature, the arrow of time, and the search for a unified physical theory.',
    highlights: [
      'Explains relativity and quantum mechanics with minimal equations',
      'Compact 256-page overview of modern astrophysics',
      'Classic benchmark in popular scientific communication'
    ],
    url: 'https://www.penguinrandomhouse.com/books/76511/a-brief-history-of-time-by-stephen-hawking/',
    urlLabel: 'View Publisher Page',
    keywords: ['physics', 'science', 'space', 'cosmology', 'astronomy', 'universe'],
    coverTone: 'indigo',
    coverMotif: 'circle'
  },
  {
    id: 'bk-dune',
    type: 'book',
    title: 'Dune',
    creator: 'Frank Herbert',
    category: 'Fiction',
    genre: 'Sci-Fi',
    difficulty: 'Intermediate',
    priceInr: 599,
    pages: 688,
    publisher: 'Ace Books',
    year: 1965,
    description:
      'Set on the desert world of Arrakis, Frank Herbert blends political intrigue, ecology, mythology, and coming-of-age drama into one of science fiction’s landmark epics.',
    highlights: [
      'Deep world-building rooted in desert ecology and water scarcity',
      'Layered political factions, philosophy, and human ambition',
      'Hugo and Nebula Award-winning speculative classic'
    ],
    url: 'https://dunenovels.com/dune/',
    urlLabel: 'View Official Dune Site',
    keywords: ['fiction', 'sci-fi', 'novel', 'classic', 'adventure', 'epic', 'story'],
    coverTone: 'terracotta',
    coverMotif: 'arch'
  },
  {
    id: 'bk-refactoring-ui',
    type: 'book',
    title: 'Refactoring UI',
    creator: 'Adam Wathan & Steve Schoger',
    category: 'Design',
    genre: 'Reference',
    difficulty: 'Intermediate',
    priceInr: 2499,
    pages: 218,
    publisher: 'Tailwind Labs',
    year: 2018,
    description:
      'A tactical visual design playbook written specifically for developers and product builders, illustrating spacing scales, typography contrast, depth, and color hierarchy.',
    highlights: [
      'Visual before-and-after component makeovers on every chapter',
      'Practical tactics for balancing hierarchy without relying on borders',
      'Systematic color palette and elevation scale blueprints'
    ],
    url: 'https://www.refactoringui.com/',
    urlLabel: 'Visit Refactoring UI',
    keywords: ['ui', 'css', 'design systems', 'interface', 'tailwind', 'frontend', 'visual design'],
    coverTone: 'slate',
    coverMotif: 'grid',
    editionNote: 'Digital Edition'
  },
  {
    id: 'bk-1984',
    type: 'book',
    title: '1984',
    creator: 'George Orwell',
    category: 'Fiction',
    genre: 'Classic',
    difficulty: 'Intermediate',
    priceInr: 199,
    pages: 328,
    publisher: 'Penguin Modern Classics',
    year: 1949,
    description:
      'George Orwell’s enduring dystopian novel examining surveillance, language control, memory, and quiet individual resistance under totalitarian rule.',
    highlights: [
      'Iconic modern classic exploring truth, power, and freedom',
      'Sharp, readable prose ideal for book clubs and students',
      'Widely available in affordable Indian paperback editions'
    ],
    url: 'https://www.penguin.co.uk/books/139464/nineteen-eighty-four-by-george-orwell/9780141036144',
    urlLabel: 'View on Penguin Classics',
    keywords: ['fiction', 'classic', 'dystopian', 'orwell', 'novel', 'literature', 'politics'],
    coverTone: 'slate',
    coverMotif: 'frame',
    editionNote: 'Modern Classic'
  },
  {
    id: 'bk-pride-and-prejudice',
    type: 'book',
    title: 'Pride and Prejudice',
    creator: 'Jane Austen',
    category: 'Fiction',
    genre: 'Classic',
    difficulty: 'Beginner',
    priceInr: 0,
    pages: 432,
    publisher: 'Public Domain · Project Gutenberg',
    year: 1813,
    description:
      'Jane Austen’s sparkling comedy of manners following Elizabeth Bennet and Mr. Darcy through wit, misunderstanding, class expectations, and self-discovery.',
    highlights: [
      'Free complete public-domain edition ready to read online',
      'Beloved literary satire rich with unforgettable dialogue',
      'Timeless exploration of first impressions and character'
    ],
    url: 'https://www.gutenberg.org/ebooks/1342',
    urlLabel: 'Read Free on Gutenberg',
    keywords: ['fiction', 'romance', 'classic', 'literature', 'austen', 'novel', 'free'],
    coverTone: 'linen',
    coverMotif: 'arch',
    editionNote: 'Public Domain'
  },
  {
    id: 'bk-the-alchemist',
    type: 'book',
    title: 'The Alchemist',
    creator: 'Paulo Coelho',
    category: 'Fiction',
    genre: 'Novel',
    difficulty: 'Beginner',
    priceInr: 299,
    pages: 208,
    publisher: 'HarperCollins India',
    year: 1988,
    description:
      'A lyrical fable following Santiago, an Andalusian shepherd boy who journeys across the desert toward the Egyptian pyramids in search of purpose and treasure.',
    highlights: [
      'Compact 208-page read suited for a single quiet afternoon',
      'Warm, inspiring allegory read in over 80 languages',
      'Accessible entry point into contemporary world literature'
    ],
    url: 'https://www.harpercollins.com/products/the-alchemist-paulo-coelho',
    urlLabel: 'View on HarperCollins',
    keywords: ['fiction', 'novel', 'inspirational', 'fable', 'adventure', 'short', 'literature'],
    coverTone: 'sand',
    coverMotif: 'circle'
  },
  {
    id: 'bk-to-kill-a-mockingbird',
    type: 'book',
    title: 'To Kill a Mockingbird',
    creator: 'Harper Lee',
    category: 'Fiction',
    genre: 'Classic',
    difficulty: 'Beginner',
    priceInr: 349,
    pages: 336,
    publisher: 'Arrow Books',
    year: 1960,
    description:
      'Told through young Scout Finch’s eyes, Harper Lee’s Pulitzer Prize winner confronts conscience, empathy, prejudice, and quiet moral courage.',
    highlights: [
      'Pulitzer Prize-winning cornerstone of modern literature',
      'Warm, humorous, and deeply moving coming-of-age voice',
      'Enduring portrait of integrity through Atticus Finch'
    ],
    url: 'https://www.harpercollins.com/products/to-kill-a-mockingbird-harper-lee',
    urlLabel: 'View Publisher Page',
    keywords: ['fiction', 'classic', 'literature', 'novel', 'drama', 'justice', 'empathy'],
    coverTone: 'terracotta',
    coverMotif: 'lines'
  },
  {
    id: 'bk-great-gatsby',
    type: 'book',
    title: 'The Great Gatsby',
    creator: 'F. Scott Fitzgerald',
    category: 'Fiction',
    genre: 'Classic',
    difficulty: 'Beginner',
    priceInr: 0,
    pages: 180,
    publisher: 'Public Domain · Project Gutenberg',
    year: 1925,
    description:
      'A shimmering portrait of ambition, longing, and illusion in Jazz Age New York narrated by Nick Carraway across one unforgettable Long Island summer.',
    highlights: [
      'Short 180-page masterpiece free to read in public domain',
      'Rich poetic imagery and tight classic narrative structure',
      'Ideal quick introduction to twentieth-century classics'
    ],
    url: 'https://www.gutenberg.org/ebooks/64317',
    urlLabel: 'Read Free on Gutenberg',
    keywords: ['fiction', 'classic', 'novel', 'literature', 'short', 'free', 'fitzgerald'],
    coverTone: 'indigo',
    coverMotif: 'prism',
    editionNote: 'Public Domain'
  },
  {
    id: 'bk-wings-of-fire',
    type: 'book',
    title: 'Wings of Fire',
    creator: 'A.P.J. Abdul Kalam & Arun Tiwari',
    category: 'Biography',
    genre: 'Memoir',
    difficulty: 'Beginner',
    priceInr: 299,
    pages: 180,
    publisher: 'Universities Press',
    year: 1999,
    description:
      'The inspiring autobiography of India’s beloved scientist and former President, chronicling his childhood in Rameswaram through the growth of India’s space and missile programs.',
    highlights: [
      'Concise, deeply motivating story of curiosity and persistence',
      'Inside glimpse into early Indian aerospace engineering teams',
      'Accessible reading for students, engineers, and leaders alike'
    ],
    url: 'https://www.universitiespress.com/details?id=9788173711466',
    urlLabel: 'View on Universities Press',
    keywords: ['biography', 'memoir', 'autobiography', 'kalam', 'science', 'india', 'inspiration', 'space'],
    coverTone: 'coral',
    coverMotif: 'wave'
  },
  {
    id: 'bk-steve-jobs',
    type: 'book',
    title: 'Steve Jobs',
    creator: 'Walter Isaacson',
    category: 'Biography',
    genre: 'Memoir',
    difficulty: 'Intermediate',
    priceInr: 599,
    pages: 656,
    publisher: 'Simon & Schuster',
    year: 2011,
    description:
      'An absorbing, richly reported biography drawn from over forty interviews exploring creativity, product obsession, leadership, and the intersection of technology and the liberal arts.',
    highlights: [
      'Comprehensive account of Apple, Pixar, and NeXT breakthroughs',
      'Unflinching look at craftsmanship, focus, and creative tension',
      'Compelling narrative pacing across a 656-page volume'
    ],
    url: 'https://www.simonandschuster.com/books/Steve-Jobs/Walter-Isaacson/9781451648539',
    urlLabel: 'View on Simon & Schuster',
    keywords: ['biography', 'tech', 'entrepreneur', 'apple', 'leadership', 'memoir', 'history'],
    coverTone: 'pearl',
    coverMotif: 'circle'
  },
  {
    id: 'bk-educated',
    type: 'book',
    title: 'Educated',
    creator: 'Tara Westover',
    category: 'Biography',
    genre: 'Memoir',
    difficulty: 'Beginner',
    priceInr: 449,
    pages: 352,
    publisher: 'Random House',
    year: 2018,
    description:
      'An unforgettable memoir about growing up off-grid in rural Idaho without formal schooling and independently earning a PhD from Cambridge University.',
    highlights: [
      'Powerfully written reflection on learning, family, and identity',
      'Gripping page-turner praised across literary and education circles',
      'Explores what it truly costs to reinvent yourself through study'
    ],
    url: 'https://tarawestover.com/book',
    urlLabel: 'Visit Official Book Site',
    keywords: ['biography', 'memoir', 'education', 'story', 'resilience', 'non-fiction'],
    coverTone: 'sand',
    coverMotif: 'lines'
  },
  {
    id: 'bk-why-we-sleep',
    type: 'book',
    title: 'Why We Sleep',
    creator: 'Matthew Walker',
    category: 'Health & Wellness',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 499,
    pages: 368,
    publisher: 'Penguin Books',
    year: 2017,
    description:
      'Neuroscientist Matthew Walker distills decades of sleep research into clear insights about memory consolidation, mood, immunity, learning, and long-term vitality.',
    highlights: [
      'Explains how REM and deep sleep repair brain and body',
      'Actionable habits for healthier evening routines and energy',
      'Written accessibly for everyday readers with zero jargon'
    ],
    url: 'https://www.penguin.co.uk/books/295665/why-we-sleep-by-walker-matthew/9780141983769',
    urlLabel: 'View on Penguin',
    keywords: ['health', 'sleep', 'wellness', 'neuroscience', 'science', 'fitness', 'habits'],
    coverTone: 'navy',
    coverMotif: 'wave'
  },
  {
    id: 'bk-salt-fat-acid-heat',
    type: 'book',
    title: 'Salt, Fat, Acid, Heat',
    creator: 'Samin Nosrat',
    category: 'Cooking',
    genre: 'Reference',
    difficulty: 'Beginner',
    priceInr: 1299,
    pages: 480,
    publisher: 'Simon & Schuster',
    year: 2017,
    description:
      'A joyful, illustrated culinary handbook that teaches you how four fundamental elements govern flavor—so you can cook delicious meals confidently without rigidly following recipes.',
    highlights: [
      'Illustrated visual guides to balancing seasoning and heat',
      'Practical kitchen charts for roasting, braising, and sauces',
      'Suitable for first-time cooks and passionate home chefs alike'
    ],
    url: 'https://www.saltfatacidheat.com/',
    urlLabel: 'Visit Official Book Site',
    keywords: ['cooking', 'food', 'culinary', 'recipes', 'kitchen', 'baking', 'chef'],
    coverTone: 'coral',
    coverMotif: 'grid'
  },
  {
    id: 'bk-breath',
    type: 'book',
    title: 'Breath: The New Science of a Lost Art',
    creator: 'James Nestor',
    category: 'Health & Wellness',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 399,
    pages: 304,
    publisher: 'Penguin Life',
    year: 2020,
    description:
      'An engaging journalistic exploration of pulmonology, ancient breathing traditions, and how subtle shifts in nasal breathing reshape endurance, calm, and wellbeing.',
    highlights: [
      'Blends field reporting with peer-reviewed respiratory research',
      'Simple daily breathing techniques summarized in the appendix',
      'Clear, brisk storytelling ideal for wellness readers'
    ],
    url: 'https://www.mrjamesnestor.com/breath',
    urlLabel: 'Visit Author Book Page',
    keywords: ['health', 'wellness', 'breathing', 'fitness', 'mindfulness', 'science'],
    coverTone: 'linen',
    coverMotif: 'wave'
  },
  {
    id: 'bk-cosmos',
    type: 'book',
    title: 'Cosmos',
    creator: 'Carl Sagan',
    category: 'Science',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 499,
    pages: 396,
    publisher: 'Ballantine Books',
    year: 1980,
    description:
      'Carl Sagan’s luminous celebration of galaxies, planetary exploration, human curiosity, and the shared cosmic story connecting science, history, and philosophy.',
    highlights: [
      'Poetic storytelling that makes astronomy vivid and moving',
      'Spans ancient Alexandria through modern Voyager missions',
      'Timeless gateway read for anyone curious about the universe'
    ],
    url: 'https://carlsaganinstitute.cornell.edu/',
    urlLabel: 'Explore Sagan Institute',
    keywords: ['science', 'space', 'astronomy', 'cosmos', 'physics', 'universe', 'nature'],
    coverTone: 'indigo',
    coverMotif: 'circle'
  },
  {
    id: 'bk-braiding-sweetgrass',
    type: 'book',
    title: 'Braiding Sweetgrass',
    creator: 'Robin Wall Kimmerer',
    category: 'Science',
    genre: 'Essay',
    difficulty: 'Beginner',
    priceInr: 549,
    pages: 408,
    publisher: 'Milkweed Editions',
    year: 2013,
    description:
      'Botanist and storyteller Robin Wall Kimmerer weaves modern plant ecology with Indigenous wisdom to celebrate reciprocity, gratitude, and our living world.',
    highlights: [
      'Graceful standalone essays rich with botanical insight',
      'Bridges ecological science with lyrical nature writing',
      'Ideal reflective read for nature and science lovers'
    ],
    url: 'https://milkweed.org/book/braiding-sweetgrass',
    urlLabel: 'View on Milkweed Editions',
    keywords: ['science', 'nature', 'ecology', 'biology', 'essays', 'environment', 'botany'],
    coverTone: 'sand',
    coverMotif: 'stack'
  },
  {
    id: 'bk-mans-search-for-meaning',
    type: 'book',
    title: "Man's Search for Meaning",
    creator: 'Viktor E. Frankl',
    category: 'Philosophy',
    genre: 'Memoir',
    difficulty: 'Beginner',
    priceInr: 249,
    pages: 165,
    publisher: 'Rider Books',
    year: 1946,
    description:
      'Psychiatrist Viktor Frankl chronicles survival, human dignity, and his development of logotherapy—showing how purpose sustains people through adversity.',
    highlights: [
      'Unforgettable 165-page classic read across generations',
      'Distills resilience and meaning-centered psychology clearly',
      'Accessible edition priced well under ₹300'
    ],
    url: 'https://www.penguin.co.uk/books/442352/mans-search-for-meaning-by-frankl-viktor-e/9781846041242',
    urlLabel: 'View on Penguin',
    keywords: ['philosophy', 'psychology', 'meaning', 'memoir', 'classic', 'short', 'resilience'],
    coverTone: 'slate',
    coverMotif: 'arch'
  },
  {
    id: 'bk-ikigai',
    type: 'book',
    title: 'Ikigai: The Japanese Secret to a Long and Happy Life',
    creator: 'Héctor García & Francesc Miralles',
    category: 'Psychology',
    genre: 'Self-Improvement',
    difficulty: 'Beginner',
    priceInr: 349,
    pages: 208,
    publisher: 'Hutchinson',
    year: 2016,
    description:
      'A gentle guide inspired by Okinawa’s centenarians examining daily joy, purposeful work, close community, movement, and calm longevity.',
    highlights: [
      'Light, soothing 208-page overview ideal for weekend reading',
      'Covers flow state, mindful routines, and social connection',
      'Simple diagrams illustrating the four dimensions of purpose'
    ],
    url: 'https://www.penguin.co.in/book/ikigai/',
    urlLabel: 'View on Penguin India',
    keywords: ['ikigai', 'wellness', 'habits', 'psychology', 'self-improvement', 'japan', 'short'],
    coverTone: 'pearl',
    coverMotif: 'frame'
  },
  {
    id: 'bk-freakonomics',
    type: 'book',
    title: 'Freakonomics',
    creator: 'Steven D. Levitt & Stephen J. Dubner',
    category: 'Business',
    genre: 'Non-Fiction',
    difficulty: 'Beginner',
    priceInr: 399,
    pages: 336,
    publisher: 'Penguin Books',
    year: 2005,
    description:
      'A lively tour through everyday economics, incentives, and surprising data stories showing how hidden motivations shape cities, schools, sports, and markets.',
    highlights: [
      'Playful investigative storytelling rooted in real data',
      'Makes economic thinking intuitive without textbook equations',
      'Memorable case studies on incentives and correlation vs causation'
    ],
    url: 'https://freakonomics.com/books/',
    urlLabel: 'Visit Freakonomics Books',
    keywords: ['economics', 'business', 'data', 'society', 'finance', 'statistics', 'non-fiction'],
    coverTone: 'terracotta',
    coverMotif: 'prism'
  },
  {
    id: 'bk-rich-dad-poor-dad',
    type: 'book',
    title: 'Rich Dad Poor Dad',
    creator: 'Robert T. Kiyosaki',
    category: 'Business',
    genre: 'Self-Improvement',
    difficulty: 'Beginner',
    priceInr: 350,
    pages: 336,
    publisher: 'Plata Publishing',
    year: 1997,
    description:
      'An accessible personal-finance bestseller contrasting two mindsets toward earning, assets, liabilities, financial literacy, and long-term independence.',
    highlights: [
      'Simple stories introducing core money concepts for beginners',
      'Encourages active financial literacy and asset-building habits',
      'Popular starting read for students and early earners'
    ],
    url: 'https://www.richdad.com/products/rich-dad-poor-dad',
    urlLabel: 'View Official Book Page',
    keywords: ['finance', 'money', 'investing', 'business', 'personal finance', 'wealth'],
    coverTone: 'navy',
    coverMotif: 'stack'
  },
  {
    id: 'bk-discovery-of-india',
    type: 'book',
    title: 'The Discovery of India',
    creator: 'Jawaharlal Nehru',
    category: 'History',
    genre: 'Classic',
    difficulty: 'Intermediate',
    priceInr: 499,
    pages: 642,
    publisher: 'Penguin Books India',
    year: 1946,
    description:
      'A sweeping cultural and philosophical history tracing India’s heritage from the Indus Valley civilization through literature, science, art, and modern independence.',
    highlights: [
      'Classic portrait of India’s layered artistic and scientific history',
      'Thoughtful prose combining memoir, essays, and historical sweep',
      'Enduring reference read for history and literature enthusiasts'
    ],
    url: 'https://www.penguin.co.in/book/the-discovery-of-india/',
    urlLabel: 'View on Penguin India',
    keywords: ['history', 'india', 'culture', 'classic', 'heritage', 'literature', 'philosophy'],
    coverTone: 'terracotta',
    coverMotif: 'arch'
  }
];

export const COURSES_CATALOGUE: CourseResource[] = [
  {
    id: 'cs-cs50-python-intro',
    type: 'course',
    title: "CS50's Introduction to Programming with Python",
    creator: 'David J. Malan · Harvard University',
    category: 'Programming',
    difficulty: 'Beginner',
    durationHours: 4.5,
    priceInr: 0,
    platform: 'Harvard OpenCourseWare',
    format: 'Video Lectures & Exercises',
    certificateAvailable: true,
    year: 2024,
    description:
      'Start programming in Python with core lectures covering functions, conditionals, loops, exceptions, and file handling—ideal as a focused weekend quickstart.',
    highlights: [
      'Free full lecture recordings and downloadable code samples',
      'Gentle introduction tailored for complete beginners',
      'Core foundations module completes in under 5 hours'
    ],
    url: 'https://cs50.harvard.edu/python/',
    urlLabel: 'Open on Harvard CS50',
    keywords: ['python', 'coding', 'programming', 'free', 'beginner', 'harvard', 'computer science'],
    imageUrl: IMG_COURSE_CODE,
    coverTone: 'navy',
    coverMotif: 'grid',
    editionNote: 'Core Module Track'
  },
  {
    id: 'cs-google-python-crash',
    type: 'course',
    title: 'Python Basics for Automation',
    creator: 'Google Career Certificates',
    category: 'Programming',
    difficulty: 'Beginner',
    durationHours: 3.5,
    priceInr: 0,
    platform: 'Google Open Learning',
    format: 'Guided Videos & Labs',
    certificateAvailable: false,
    year: 2024,
    description:
      'A crisp, beginner-friendly walkthrough of Python syntax, lists, dictionaries, and everyday automation scripts designed to get you writing clean code fast.',
    highlights: [
      'Under 4 hours of tightly edited practical walkthroughs',
      'Hands-on string and dictionary manipulation exercises',
      'Free audit option with complete video instruction'
    ],
    url: 'https://developers.google.com/edu/python',
    urlLabel: 'Open Google Python Class',
    keywords: ['python', 'automation', 'free', 'short', 'beginner', 'scripts', 'google'],
    coverTone: 'slate',
    coverMotif: 'stack'
  },
  {
    id: 'cs-kaggle-python',
    type: 'course',
    title: 'Python Micro-Course',
    creator: 'Colin Morris · Kaggle Learn',
    category: 'Data Science',
    difficulty: 'Beginner',
    durationHours: 5,
    priceInr: 0,
    platform: 'Kaggle Learn',
    format: 'Interactive Notebooks',
    certificateAvailable: true,
    year: 2025,
    description:
      'Learn the essential Python skills needed for data science directly inside your browser with interactive coding tutorials and instant exercise checks.',
    highlights: [
      'Zero local installation required—runs in browser notebooks',
      'Covers functions, booleans, lists, loops, and external libraries',
      'Free completion certificate upon finishing exercises'
    ],
    url: 'https://www.kaggle.com/learn/python',
    urlLabel: 'Start Free on Kaggle',
    keywords: ['python', 'data science', 'free', 'interactive', 'short', 'beginner', 'notebook'],
    imageUrl: IMG_COURSE_DATA,
    coverTone: 'pearl',
    coverMotif: 'prism'
  },
  {
    id: 'cs-kaggle-sql',
    type: 'course',
    title: 'Intro to SQL',
    creator: 'Alexis Cook & Rachael Tatman · Kaggle',
    category: 'Data Science',
    difficulty: 'Beginner',
    durationHours: 3,
    priceInr: 0,
    platform: 'Kaggle Learn',
    format: 'Interactive Query Labs',
    certificateAvailable: true,
    year: 2025,
    description:
      'Master SELECT, GROUP BY, JOIN, and analytical SQL queries against real public BigQuery datasets in a tight three-hour interactive format.',
    highlights: [
      'Query real-world public datasets right inside the browser',
      'Fast 3-hour curriculum built for analysts and product builders',
      'Includes free certificate of completion'
    ],
    url: 'https://www.kaggle.com/learn/intro-to-sql',
    urlLabel: 'Start Free on Kaggle',
    keywords: ['sql', 'database', 'data', 'analytics', 'free', 'short', 'beginner'],
    coverTone: 'indigo',
    coverMotif: 'lines'
  },
  {
    id: 'cs-google-ux-foundations',
    type: 'course',
    title: 'Foundations of User Experience (UX) Design',
    creator: 'Google UX Design Team',
    category: 'Design',
    difficulty: 'Beginner',
    durationHours: 14,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Video & Case Studies',
    certificateAvailable: true,
    year: 2024,
    description:
      'Build a strong footing in user research, accessibility, design sprints, and equity-focused product thinking straight from Google designers.',
    highlights: [
      'Introduces end-to-end UX workflows and portfolio fundamentals',
      'Emphasizes accessible, inclusive interface design practices',
      'All instructional videos available via free audit track'
    ],
    url: 'https://grow.google/certificates/ux-design/',
    urlLabel: 'View on Grow with Google',
    keywords: ['ux', 'ui', 'design', 'research', 'accessibility', 'portfolio', 'free', 'beginner'],
    imageUrl: IMG_COURSE_UI,
    coverTone: 'pearl',
    coverMotif: 'grid'
  },
  {
    id: 'cs-figma-basics',
    type: 'course',
    title: 'Figma Design Essentials',
    creator: 'Figma Academy Team',
    category: 'Design',
    difficulty: 'Beginner',
    durationHours: 4,
    priceInr: 0,
    platform: 'Figma Learn',
    format: 'Interactive Guided Projects',
    certificateAvailable: false,
    year: 2025,
    description:
      'Learn auto layout, components, design variables, prototyping flows, and collaborative handoff directly from the official Figma learning hub.',
    highlights: [
      'Hands-on starter files provided for every lesson',
      'Covers responsive auto-layout and reusable component variants',
      'Completely free and finishes in a single focused afternoon'
    ],
    url: 'https://help.figma.com/hc/en-us/categories/360002051613-Get-started',
    urlLabel: 'Open Figma Learn',
    keywords: ['figma', 'ui', 'ux', 'prototyping', 'design', 'free', 'short', 'beginner'],
    coverTone: 'coral',
    coverMotif: 'frame'
  },
  {
    id: 'cs-elements-of-ai',
    type: 'course',
    title: 'Elements of AI',
    creator: 'Teemu Roos · University of Helsinki',
    category: 'AI & ML',
    difficulty: 'Beginner',
    durationHours: 16,
    priceInr: 0,
    platform: 'University of Helsinki',
    format: 'Self-Paced Interactive Readings',
    certificateAvailable: true,
    year: 2024,
    description:
      'A clear, math-light introduction to artificial intelligence covering search, probability, machine learning fundamentals, and real-world societal implications.',
    highlights: [
      'No coding or advanced calculus required to get started',
      'Created by University of Helsinki with university-grade clarity',
      'Includes free verifiable certificate upon completion'
    ],
    url: 'https://www.elementsofai.com/',
    urlLabel: 'Enroll Free Online',
    keywords: ['ai', 'machine learning', 'artificial intelligence', 'free', 'beginner', 'theory'],
    coverTone: 'navy',
    coverMotif: 'circle'
  },
  {
    id: 'cs-deeplearning-prompt',
    type: 'course',
    title: 'Introduction to Generative AI',
    creator: 'Google Cloud Training',
    category: 'AI & ML',
    difficulty: 'Beginner',
    durationHours: 1.5,
    priceInr: 0,
    platform: 'Google Cloud Skills Boost',
    format: 'Microlearning Video & Quiz',
    certificateAvailable: true,
    year: 2025,
    description:
      'A focused micro-course explaining what generative AI is, how it differs from classical machine learning, and where large foundation models shine.',
    highlights: [
      'Crisp 90-minute overview ideal for busy schedules',
      'Clear taxonomy of discriminative versus generative systems',
      'Awards a free skill badge after passing the knowledge check'
    ],
    url: 'https://www.cloudskillsboost.google/course_templates/536',
    urlLabel: 'Open Skills Boost',
    keywords: ['ai', 'generative ai', 'llm', 'free', 'short', 'beginner', 'quick'],
    coverTone: 'coral',
    coverMotif: 'prism'
  },
  {
    id: 'cs-fastai-dl',
    type: 'course',
    title: 'Practical Deep Learning for Coders',
    creator: 'Jeremy Howard · fast.ai',
    category: 'AI & ML',
    difficulty: 'Intermediate',
    durationHours: 24,
    priceInr: 0,
    platform: 'fast.ai',
    format: 'Full Video Lectures & Notebooks',
    certificateAvailable: false,
    year: 2024,
    description:
      'Train state-of-the-art computer vision, NLP, and tabular models from lesson one using PyTorch and top-down intuitive teaching.',
    highlights: [
      'Code-first approach with runnable Jupyter notebooks for every class',
      'Covers vision, natural language, transformers, and deployment',
      'Completely free with active global learner forums'
    ],
    url: 'https://course.fast.ai/',
    urlLabel: 'Open fast.ai Course',
    keywords: ['deep learning', 'pytorch', 'machine learning', 'python', 'ai', 'free', 'intermediate'],
    coverTone: 'indigo',
    coverMotif: 'wave'
  },
  {
    id: 'cs-fullstack-open',
    type: 'course',
    title: 'Full Stack Open',
    creator: 'Matti Luukkainen · University of Helsinki',
    category: 'Programming',
    difficulty: 'Intermediate',
    durationHours: 42,
    priceInr: 0,
    platform: 'University of Helsinki',
    format: 'Deep Hands-On Curriculum',
    certificateAvailable: true,
    year: 2025,
    description:
      'A rigorous modern web engineering track covering React, TypeScript, Node.js, REST APIs, GraphQL, testing, and containerized deployment.',
    highlights: [
      'Project-heavy syllabus reflecting real software team workflows',
      'Updated annually for modern React and TypeScript practices',
      'Free university-issued certificate on exercise completion'
    ],
    url: 'https://fullstackopen.com/en/',
    urlLabel: 'Open Full Stack Open',
    keywords: ['react', 'typescript', 'node', 'web development', 'javascript', 'free', 'fullstack'],
    coverTone: 'navy',
    coverMotif: 'arch'
  },
  {
    id: 'cs-interaction-design',
    type: 'course',
    title: 'Design Thinking: The Ultimate Guide',
    creator: 'Interaction Design Foundation',
    category: 'Design',
    difficulty: 'Intermediate',
    durationHours: 18,
    priceInr: 899,
    platform: 'IxDF',
    format: 'Structured Modules & Peer Reviews',
    certificateAvailable: true,
    year: 2024,
    description:
      'Deepen your problem-framing craft across empathy research, synthesis, ideation, low-fidelity prototyping, and iterative testing.',
    highlights: [
      'Downloadable field templates for interviews and journey maps',
      'Industry-recognized certificate backed by peer critique',
      'Structured pacing built around real product case studies'
    ],
    url: 'https://www.interaction-design.org/courses/design-thinking-the-ultimate-guide',
    urlLabel: 'View on IxDF',
    keywords: ['design thinking', 'ux', 'research', 'prototyping', 'design', 'workshop'],
    coverTone: 'terracotta',
    coverMotif: 'circle'
  },
  {
    id: 'cs-css-for-js',
    type: 'course',
    title: 'Web Typography & Modern CSS Layout',
    creator: 'MDN Web Docs Team',
    category: 'Design',
    difficulty: 'Intermediate',
    durationHours: 4.5,
    priceInr: 0,
    platform: 'MDN Learn',
    format: 'Interactive Reference Labs',
    certificateAvailable: false,
    year: 2025,
    description:
      'Master CSS Grid, Flexbox, responsive clamp typography, and fluid editorial layouts with browser-native examples direct from MDN.',
    highlights: [
      'Accurate, standards-based documentation and runnable sandboxes',
      'Focused on practical responsive layout systems and readability',
      'Completes easily within a single weekend study block'
    ],
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout',
    urlLabel: 'Open on MDN Web Docs',
    keywords: ['css', 'design', 'layout', 'grid', 'typography', 'frontend', 'free', 'short'],
    coverTone: 'linen',
    coverMotif: 'grid'
  },
  {
    id: 'cs-harvard-writing',
    type: 'course',
    title: 'Rhetoric: The Art of Persuasive Writing',
    creator: 'James Engell · HarvardX',
    category: 'Writing',
    difficulty: 'Intermediate',
    durationHours: 12,
    priceInr: 0,
    platform: 'edX (Free Audit)',
    format: 'Video Seminars & Readings',
    certificateAvailable: true,
    year: 2024,
    description:
      'Examine how classic speeches, essays, and opinion pieces construct persuasive arguments using structure, tone, evidence, and rhetorical devices.',
    highlights: [
      'Analyze timeless examples of clear persuasive communication',
      'Learn structured argument drafting and line-level revision',
      'Free to audit all lecture modules online'
    ],
    url: 'https://pll.harvard.edu/course/rhetoric-art-persuasive-writing-and-public-speaking',
    urlLabel: 'View on Harvard Online',
    keywords: ['writing', 'communication', 'storytelling', 'essays', 'free', 'harvard'],
    coverTone: 'sand',
    coverMotif: 'lines'
  },
  {
    id: 'cs-wharton-marketing',
    type: 'course',
    title: 'Introduction to Marketing',
    creator: 'Barbara Kahn & Peter Fader · Wharton',
    category: 'Business',
    difficulty: 'Beginner',
    durationHours: 9,
    priceInr: 499,
    platform: 'Coursera',
    format: 'Case Studies & Video Lectures',
    certificateAvailable: true,
    year: 2024,
    description:
      'Explore branding strategy, customer centricity, and go-to-market positioning taught by three renowned Wharton business faculty.',
    highlights: [
      'Real-world brand positioning and customer loyalty frameworks',
      'Concise 9-hour foundation without heavy academic bloat',
      'Accessible starter pricing for students and founders'
    ],
    url: 'https://www.coursera.org/learn/wharton-marketing',
    urlLabel: 'View on Coursera',
    keywords: ['business', 'marketing', 'branding', 'strategy', 'growth', 'wharton'],
    coverTone: 'navy',
    coverMotif: 'frame'
  },
  {
    id: 'cs-mit-entrepreneurship',
    type: 'course',
    title: 'Entrepreneurship 101: Who Is Your Customer?',
    creator: 'Bill Aulet · MIT OpenCourseWare',
    category: 'Business',
    difficulty: 'Beginner',
    durationHours: 4,
    priceInr: 0,
    platform: 'MIT OpenCourseWare',
    format: 'Founder Lectures & Case Interviews',
    certificateAvailable: false,
    year: 2024,
    description:
      'Discover disciplined customer discovery, market segmentation, and primary research straight from MIT’s Martin Trust Center.',
    highlights: [
      'Features candid interviews with real technical founders',
      'Teaches how to validate customer pain before writing code',
      'Completely free and under 5 hours of focused sessions'
    ],
    url: 'https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/',
    urlLabel: 'Open MIT OCW',
    keywords: ['business', 'startup', 'entrepreneurship', 'customers', 'free', 'short', 'mit'],
    coverTone: 'pearl',
    coverMotif: 'stack'
  },
  {
    id: 'cs-stanford-algorithms',
    type: 'course',
    title: 'Algorithms: Divide, Conquer & Graphs',
    creator: 'Tim Roughgarden · Stanford Online',
    category: 'Programming',
    difficulty: 'Advanced',
    durationHours: 28,
    priceInr: 1299,
    platform: 'Stanford / Coursera',
    format: 'Mathematical Proofs & Problem Sets',
    certificateAvailable: true,
    year: 2024,
    description:
      'Strengthen core algorithmic intuition—asymptotic analysis, recursion, graph search, shortest paths, and greedy optimization—with rigorous clarity.',
    highlights: [
      'Strong theoretical foundation paired with practical coding tasks',
      'Covers sorting, hashing, heaps, and dynamic graph structures',
      'Challenging problem sets ideal for senior interview prep'
    ],
    url: 'https://www.coursera.org/specializations/algorithms',
    urlLabel: 'View Specialization',
    keywords: ['algorithms', 'data structures', 'advanced', 'stanford', 'computer science', 'graphs'],
    coverTone: 'slate',
    coverMotif: 'prism'
  },
  {
    id: 'cs-data-viz-python',
    type: 'course',
    title: 'Data Visualization with Seaborn & Plotly',
    creator: 'Alexis Cook · Kaggle Learn',
    category: 'Data Science',
    difficulty: 'Intermediate',
    durationHours: 4,
    priceInr: 0,
    platform: 'Kaggle Learn',
    format: 'Interactive Notebooks',
    certificateAvailable: true,
    year: 2025,
    description:
      'Design publication-ready charts—line trends, heatmaps, distributions, and scatter relationships—with Python visualization libraries.',
    highlights: [
      'Teaches chart selection rules tied to clear analytical questions',
      'Quick 4-hour interactive curriculum with live sample datasets',
      'Free shareable certificate upon completion'
    ],
    url: 'https://www.kaggle.com/learn/data-visualization',
    urlLabel: 'Start Free on Kaggle',
    keywords: ['data visualization', 'python', 'charts', 'data science', 'free', 'short'],
    coverTone: 'terracotta',
    coverMotif: 'wave'
  },
  {
    id: 'cs-photo-composition',
    type: 'course',
    title: 'Visual Composition & Editorial Photography',
    creator: 'Marc Levoy · Stanford Open Archive',
    category: 'Photography',
    difficulty: 'Intermediate',
    durationHours: 11,
    priceInr: 0,
    platform: 'Stanford Digital Archive',
    format: 'Illustrated Lectures',
    certificateAvailable: false,
    year: 2023,
    description:
      'Explore optical physics, exposure control, dynamic range, framing, and light behavior in clear visual lessons from Stanford’s renowned photography seminar.',
    highlights: [
      'Bridges artistic composition with how lenses and sensors capture light',
      'Rich annotated photographic breakdowns and examples',
      'Open-access archive completely free to browse'
    ],
    url: 'https://graphics.stanford.edu/courses/cs178/',
    urlLabel: 'Open Stanford Archive',
    keywords: ['photography', 'composition', 'lighting', 'visual', 'camera', 'free', 'art'],
    coverTone: 'linen',
    coverMotif: 'arch'
  },
  {
    id: 'cs-yale-wellbeing',
    type: 'course',
    title: 'The Science of Well-Being',
    creator: 'Laurie Santos · Yale University',
    category: 'Health & Wellness',
    difficulty: 'Beginner',
    durationHours: 19,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Lectures & Daily Rewirement Labs',
    certificateAvailable: true,
    year: 2024,
    description:
      'Yale’s most popular course explores evidence-based psychology behind happiness, gratitude, sleep, social connection, and sustainable daily habits.',
    highlights: [
      'Practical weekly challenges grounded in behavioral research',
      'Free to audit all lecture videos and reading guides',
      'Clear debunking of common myths about success and satisfaction'
    ],
    url: 'https://www.coursera.org/learn/the-science-of-well-being',
    urlLabel: 'View on Coursera',
    keywords: ['wellness', 'psychology', 'happiness', 'health', 'habits', 'yale', 'free', 'beginner'],
    coverTone: 'pearl',
    coverMotif: 'circle'
  },
  {
    id: 'cs-stanford-food-health',
    type: 'course',
    title: 'Introduction to Food and Health',
    creator: 'Maya Adam · Stanford Medicine',
    category: 'Health & Wellness',
    difficulty: 'Beginner',
    durationHours: 4.5,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Short Videos & Kitchen Tips',
    certificateAvailable: true,
    year: 2024,
    description:
      'Cut through nutrition confusion with practical cooking insights, balanced meal habits, and clear guidance on whole foods versus ultra-processed diets.',
    highlights: [
      'Focused under-5-hour series taught by Stanford physicians',
      'Shows how simple home cooking elevates everyday health',
      'Free audit option accessible globally'
    ],
    url: 'https://www.coursera.org/learn/food-and-health',
    urlLabel: 'View on Coursera',
    keywords: ['health', 'food', 'cooking', 'nutrition', 'wellness', 'free', 'short', 'beginner'],
    coverTone: 'coral',
    coverMotif: 'wave'
  },
  {
    id: 'cs-yale-financial-markets',
    type: 'course',
    title: 'Financial Markets',
    creator: 'Robert Shiller · Yale University',
    category: 'Finance',
    difficulty: 'Beginner',
    durationHours: 32,
    priceInr: 0,
    platform: 'Yale Open Courses / Coursera',
    format: 'Full University Lectures',
    certificateAvailable: true,
    year: 2024,
    description:
      'Nobel laureate Robert Shiller offers a humane overview of risk management, behavioral finance, banking, insurance, and capital markets.',
    highlights: [
      'Explains how modern financial institutions serve society',
      'Accessible lecture style with zero prerequisite math degree',
      'Free audit and full Open Yale lecture archive available'
    ],
    url: 'https://oyc.yale.edu/economics/econ-252',
    urlLabel: 'Open Yale Courses',
    keywords: ['finance', 'economics', 'investing', 'markets', 'money', 'business', 'yale', 'free'],
    coverTone: 'navy',
    coverMotif: 'stack'
  },
  {
    id: 'cs-khan-personal-finance',
    type: 'course',
    title: 'Personal Finance Essentials',
    creator: 'Khan Academy Team',
    category: 'Finance',
    difficulty: 'Beginner',
    durationHours: 4,
    priceInr: 0,
    platform: 'Khan Academy',
    format: 'Interactive Lessons & Quizzes',
    certificateAvailable: false,
    year: 2025,
    description:
      'Build real-world confidence around budgeting, saving, compound interest, taxes, credit, and smart investing through bite-sized visual lessons.',
    highlights: [
      'Completely free forever with zero account friction',
      'Clear interactive examples covering budgeting and compounding',
      'Completes comfortably within 4 focused hours'
    ],
    url: 'https://www.khanacademy.org/college-careers-more/personal-finance',
    urlLabel: 'Start Free on Khan Academy',
    keywords: ['finance', 'money', 'budgeting', 'saving', 'investing', 'free', 'short', 'beginner'],
    coverTone: 'sand',
    coverMotif: 'prism'
  },
  {
    id: 'cs-music-theory-edinburgh',
    type: 'course',
    title: 'Fundamentals of Music Theory',
    creator: 'University of Edinburgh',
    category: 'Music & Arts',
    difficulty: 'Beginner',
    durationHours: 14,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Audio Demos & Score Readings',
    certificateAvailable: true,
    year: 2024,
    description:
      'Learn scales, rhythm, chords, harmony, intervals, and musical notation clearly—whether you play guitar, piano, or produce songs digitally.',
    highlights: [
      'Audio-guided lessons connecting theory straight to sound',
      'Covers major/minor scales, chord progressions, and cadence',
      'Free to audit all instructional videos and ear drills'
    ],
    url: 'https://www.coursera.org/learn/edinburgh-music-theory',
    urlLabel: 'View on Coursera',
    keywords: ['music', 'theory', 'arts', 'piano', 'guitar', 'chords', 'composition', 'free', 'beginner'],
    coverTone: 'indigo',
    coverMotif: 'wave'
  },
  {
    id: 'cs-drawabox',
    type: 'course',
    title: 'Drawing & Spatial Sketching Foundations',
    creator: 'Irshad Karim · Drawabox',
    category: 'Music & Arts',
    difficulty: 'Beginner',
    durationHours: 20,
    priceInr: 0,
    platform: 'Drawabox Open School',
    format: 'Illustrated Exercises & Drills',
    certificateAvailable: false,
    year: 2024,
    description:
      'Train confident linework, perspective intuition, and 3D form construction on plain paper with a pen through structured, widely loved studio drills.',
    highlights: [
      'Completely free written and video curriculum with zero paywall',
      'Builds hand-eye spatial thinking for art, architecture, and comics',
      'Requires only standard printer paper and a fineliner pen'
    ],
    url: 'https://drawabox.com/',
    urlLabel: 'Start Free on Drawabox',
    keywords: ['drawing', 'art', 'sketching', 'illustration', 'perspective', 'free', 'beginner', 'arts'],
    coverTone: 'linen',
    coverMotif: 'grid'
  },
  {
    id: 'cs-spanish-beginners',
    type: 'course',
    title: 'Spanish for Beginners: Everyday Conversation',
    creator: 'OpenLearn · The Open University',
    category: 'Languages',
    difficulty: 'Beginner',
    durationHours: 8,
    priceInr: 0,
    platform: 'OpenLearn',
    format: 'Audio Dialogues & Exercises',
    certificateAvailable: true,
    year: 2024,
    description:
      'Start speaking practical Spanish for greetings, travel, dining, and everyday conversation with clear native-speaker audio recordings.',
    highlights: [
      'Completely free Open University course with downloadable PDFs',
      'Native-speaker audio clips paired with interactive self-checks',
      'Free statement of participation upon completing units'
    ],
    url: 'https://www.open.edu/openlearn/languages/spanish',
    urlLabel: 'Open on OpenLearn',
    keywords: ['spanish', 'language', 'languages', 'speaking', 'travel', 'free', 'beginner'],
    coverTone: 'coral',
    coverMotif: 'arch'
  },
  {
    id: 'cs-japanese-marugoto',
    type: 'course',
    title: 'Japanese Language & Culture Starter',
    creator: 'The Japan Foundation',
    category: 'Languages',
    difficulty: 'Beginner',
    durationHours: 10,
    priceInr: 0,
    platform: 'Minato · Japan Foundation',
    format: 'Interactive Script & Audio Modules',
    certificateAvailable: true,
    year: 2025,
    description:
      'Learn hiragana, katakana, everyday greetings, and cultural etiquette through Japan Foundation’s official interactive language learning platform.',
    highlights: [
      'Official curriculum authored by The Japan Foundation',
      'Step-by-step hiragana writing stroke animations and audio',
      'Free enrollment for learners around the world'
    ],
    url: 'https://minato-jf.jp/',
    urlLabel: 'Visit Minato Portal',
    keywords: ['japanese', 'language', 'languages', 'hiragana', 'japan', 'culture', 'free', 'beginner'],
    coverTone: 'terracotta',
    coverMotif: 'circle'
  },
  {
    id: 'cs-cs50x',
    type: 'course',
    title: "CS50x: Introduction to Computer Science",
    creator: 'David J. Malan · Harvard University',
    category: 'Programming',
    difficulty: 'Beginner',
    durationHours: 36,
    priceInr: 0,
    platform: 'Harvard OpenCourseWare',
    format: 'High-Production Lectures & Labs',
    certificateAvailable: true,
    year: 2025,
    description:
      'Harvard’s iconic flagship introduction to computer science—spanning C, Python, SQL, HTML, CSS, JavaScript, memory, and algorithmic problem solving.',
    highlights: [
      'Widely regarded as the gold-standard intro CS experience',
      'Free open problem sets and automated grading workspace',
      'Free Harvard CS50 certificate upon completing final project'
    ],
    url: 'https://cs50.harvard.edu/x/',
    urlLabel: 'Open Harvard CS50x',
    keywords: ['computer science', 'programming', 'coding', 'c', 'python', 'sql', 'harvard', 'free'],
    coverTone: 'navy',
    coverMotif: 'frame'
  },
  {
    id: 'cs-mit-biology',
    type: 'course',
    title: 'Introduction to Biology: Secret of Life',
    creator: 'Eric Lander · MIT OpenCourseWare',
    category: 'Science',
    difficulty: 'Beginner',
    durationHours: 24,
    priceInr: 0,
    platform: 'MIT OpenCourseWare',
    format: 'Video Lectures & Study Notes',
    certificateAvailable: false,
    year: 2024,
    description:
      'Explore genetics, biochemistry, DNA, molecular biology, and modern genomics taught by Human Genome Project leader Eric Lander.',
    highlights: [
      'Complete MIT lecture videos and annotated notes free online',
      'Connects core cell biology straight to modern medicine',
      'Clear explanations suited to curious non-majors and pre-med students'
    ],
    url: 'https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/',
    urlLabel: 'Open MIT OCW',
    keywords: ['biology', 'science', 'dna', 'genetics', 'medicine', 'mit', 'free', 'beginner'],
    coverTone: 'pearl',
    coverMotif: 'prism'
  },
  {
    id: 'cs-astronomy-arizona',
    type: 'course',
    title: 'Astronomy: Exploring Time and Space',
    creator: 'Chris Impey · University of Arizona',
    category: 'Science',
    difficulty: 'Beginner',
    durationHours: 22,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Illustrated Seminars & Quizzes',
    certificateAvailable: true,
    year: 2024,
    description:
      'Journey through planets, stars, exoplanets, black holes, and the expanding universe with rich telescope imagery and accessible explanations.',
    highlights: [
      'Covers cutting-edge discoveries in exoplanet astronomy',
      'Engaging visual storytelling requiring no heavy physics background',
      'Free to audit all lecture modules online'
    ],
    url: 'https://www.coursera.org/learn/astro',
    urlLabel: 'View on Coursera',
    keywords: ['astronomy', 'space', 'science', 'stars', 'universe', 'physics', 'free', 'beginner'],
    coverTone: 'indigo',
    coverMotif: 'circle'
  },
  {
    id: 'cs-mit-circuits',
    type: 'course',
    title: 'Circuits and Electronics Essentials',
    creator: 'Anant Agarwal · MIT OpenCourseWare',
    category: 'Science',
    difficulty: 'Intermediate',
    durationHours: 26,
    priceInr: 0,
    platform: 'MIT OpenCourseWare',
    format: 'Lectures & Circuit Simulators',
    certificateAvailable: false,
    year: 2024,
    description:
      'Understand voltage, current, resistors, amplifiers, and digital logic from foundational engineering first principles straight from MIT.',
    highlights: [
      'Full archived university lectures and worked problem sets',
      'Ideal bridge into robotics, hardware, and embedded systems',
      'Free open-access educational materials'
    ],
    url: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/',
    urlLabel: 'Open MIT OCW',
    keywords: ['engineering', 'electronics', 'circuits', 'physics', 'hardware', 'science', 'mit', 'free'],
    coverTone: 'slate',
    coverMotif: 'grid'
  },
  {
    id: 'cs-world-history-khan',
    type: 'course',
    title: 'World History Project',
    creator: 'Khan Academy & OER Project',
    category: 'Humanities',
    difficulty: 'Beginner',
    durationHours: 16,
    priceInr: 0,
    platform: 'Khan Academy',
    format: 'Visual Essays, Videos & Maps',
    certificateAvailable: false,
    year: 2025,
    description:
      'Trace global civilizations, trade routes, scientific revolutions, and modern societies through crisp animated timelines and primary sources.',
    highlights: [
      'Rich interactive maps and historical source comparisons',
      'Free curriculum built with historians and educators',
      'Flexible self-paced chapters across every major era'
    ],
    url: 'https://www.khanacademy.org/humanities/world-history-project-ap',
    urlLabel: 'Open on Khan Academy',
    keywords: ['history', 'humanities', 'world', 'culture', 'civilization', 'free', 'beginner'],
    coverTone: 'sand',
    coverMotif: 'arch'
  },
  {
    id: 'cs-philosophy-edinburgh',
    type: 'course',
    title: 'Introduction to Philosophy',
    creator: 'Duncan Pritchard · University of Edinburgh',
    category: 'Humanities',
    difficulty: 'Beginner',
    durationHours: 15,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Short Lectures & Thought Experiments',
    certificateAvailable: true,
    year: 2024,
    description:
      'Explore classic questions on knowledge, morality, free will, minds, and the nature of science with friendly faculty from the University of Edinburgh.',
    highlights: [
      'Covers epistemology, ethics, philosophy of mind, and science',
      'Engaging real-life dilemmas with no prior background needed',
      'Free video audit track available worldwide'
    ],
    url: 'https://www.coursera.org/learn/philosophy',
    urlLabel: 'View on Coursera',
    keywords: ['philosophy', 'humanities', 'ethics', 'thinking', 'logic', 'free', 'beginner'],
    coverTone: 'navy',
    coverMotif: 'lines'
  },
  {
    id: 'cs-public-speaking',
    type: 'course',
    title: 'Introduction to Public Speaking',
    creator: 'Matt McGarrity · University of Washington',
    category: 'Writing',
    difficulty: 'Beginner',
    durationHours: 12,
    priceInr: 0,
    platform: 'Coursera (Free Audit)',
    format: 'Video Coaching & Speech Outlines',
    certificateAvailable: true,
    year: 2024,
    description:
      'Overcome stage nerves and structure memorable presentations, persuasive talks, and crisp team updates with practical rehearsal frameworks.',
    highlights: [
      'Clear templates for informative and persuasive speeches',
      'Practical pacing, vocal presence, and slide delivery tips',
      'Free audit option with full instructional video series'
    ],
    url: 'https://www.coursera.org/learn/public-speaking',
    urlLabel: 'View on Coursera',
    keywords: ['public speaking', 'communication', 'presentation', 'confidence', 'writing', 'free', 'beginner'],
    coverTone: 'coral',
    coverMotif: 'lines'
  },
  {
    id: 'cs-excel-basics',
    type: 'course',
    title: 'Excel & Spreadsheets for Everyday Work',
    creator: 'Microsoft Learn Team',
    category: 'Business',
    difficulty: 'Beginner',
    durationHours: 4,
    priceInr: 0,
    platform: 'Microsoft Learn',
    format: 'Interactive Step-by-Step Labs',
    certificateAvailable: false,
    year: 2025,
    description:
      'Get comfortable with formulas, lookup functions, pivot tables, conditional formatting, and clear charts inside practical workplace spreadsheets.',
    highlights: [
      'Short 4-hour practical track ideal for students and professionals',
      'Downloadable sample workbooks to practice immediately',
      'Official free training directly from Microsoft'
    ],
    url: 'https://support.microsoft.com/en-us/excel',
    urlLabel: 'Open Microsoft Excel Hub',
    keywords: ['excel', 'spreadsheets', 'business', 'data', 'productivity', 'free', 'short', 'beginner'],
    coverTone: 'linen',
    coverMotif: 'stack'
  }
];

export const ALL_CATALOGUE: AnyResource[] = [...BOOKS_CATALOGUE, ...COURSES_CATALOGUE];

export const BOOK_CATEGORIES = [
  'All',
  'Fiction',
  'Science',
  'Biography',
  'Psychology',
  'Business',
  'Health & Wellness',
  'Cooking',
  'History',
  'Philosophy',
  'Writing',
  'Technology',
  'Design'
];
export const BOOK_GENRES = [
  'All',
  'Classic',
  'Non-Fiction',
  'Novel',
  'Memoir',
  'Reference',
  'Self-Improvement',
  'Essay',
  'Technical',
  'Sci-Fi'
];
export const COURSE_CATEGORIES = [
  'All',
  'Programming',
  'Data Science',
  'AI & ML',
  'Science',
  'Languages',
  'Music & Arts',
  'Health & Wellness',
  'Finance',
  'Humanities',
  'Business',
  'Writing',
  'Photography',
  'Design'
];
export const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const QUICK_PROMPTS: Record<'book' | 'course', string[]> = {
  book: [
    'Fiction classics under ₹400',
    'Free books',
    'Biography books',
    'Design books under ₹500'
  ],
  course: [
    'Free Python courses under 5 hours',
    'Free language courses',
    'Health & wellness courses',
    'Music & art courses'
  ]
};
