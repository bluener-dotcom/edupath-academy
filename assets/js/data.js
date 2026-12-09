/* EduPath Academy - course catalogue.
   Edit this file to add or change courses; every page reads from it. */
window.EDUPATH_COURSES = [
  {
    id: 'english-speaking',
    title: 'Everyday English: Speak with Confidence',
    subject: 'English Language',
    subjectSlug: 'english',
    level: 'Beginner',
    price: 49,
    oldPrice: 69,
    duration: '6 weeks',
    lessons: 24,
    rating: 4.9,
    students: 1840,
    image: 'assets/img/english-speaking.jpg',
    tagline: 'Build the speaking habits that carry you through real conversations: introductions, small talk, phone calls and meetings.',
    featured: true,
    description: [
      'Most learners know more English than they can use out loud. This course closes that gap. Every week you practise a real situation, from introducing yourself to handling a phone call, and you leave with phrases you can use the same day.',
      'Classes are small and run live twice a week. Between sessions you record short speaking tasks and get written feedback from your tutor within 48 hours, so you always know what to fix next.'
    ],
    outcomes: [
      'Introduce yourself and keep a conversation going for five minutes',
      'Ask and answer questions without translating in your head',
      'Handle phone calls, appointments and everyday requests',
      'Use stress and rhythm so people understand you the first time',
      'Recover when you lose a word instead of stopping',
      'Speak for two minutes on a familiar topic with no notes'
    ],
    curriculum: [
      { name: 'First contact: introductions and small talk', lessons: 4, time: '3h 20m' },
      { name: 'Everyday transactions: shops, travel, appointments', lessons: 4, time: '3h 40m' },
      { name: 'On the phone: calls, messages, voicemail', lessons: 4, time: '3h 10m' },
      { name: 'Work talk: meetings, updates, polite disagreement', lessons: 5, time: '4h 15m' },
      { name: 'Pronunciation clinic: rhythm, stress, tricky sounds', lessons: 4, time: '2h 50m' },
      { name: 'Final project: a recorded conversation with feedback', lessons: 3, time: '2h 30m' }
    ],
    instructor: {
      name: 'Nadia Farouk',
      role: 'English Language Lead',
      image: 'assets/img/instructor-1.jpg',
      bio: 'Twelve years teaching English to adults, CELTA and DELTA qualified. Nadia has prepared learners for work, study and relocation in eight countries.'
    },
    requirements: [
      'A2 level English or above (you can handle simple conversations)',
      'A phone or laptop with a microphone',
      'About three hours a week, including one live session'
    ],
    includes: ['24 video lessons', 'Twice-weekly live practice', 'Speaking feedback within 48 hours', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'english-grammar',
    title: 'English Grammar from A2 to B1',
    subject: 'English Language',
    subjectSlug: 'english',
    level: 'Intermediate',
    price: 59,
    duration: '8 weeks',
    lessons: 32,
    rating: 4.8,
    students: 1260,
    image: 'assets/img/english-grammar.jpg',
    tagline: 'Tenses, articles, prepositions and word order, explained with the rules you actually need and drills that make them stick.',
    featured: false,
    description: [
      'Grammar gets a bad name because it is usually taught as a list of exceptions. This course does the opposite: it starts from the sentences you already say and shows you the small changes that make them correct.',
      'Each week targets one problem area, with a short explanation, a set of graded drills and a writing task your tutor marks. By the end you will have a reference book of your own mistakes and how to fix them.'
    ],
    outcomes: [
      'Choose the right tense without stopping to think',
      'Use articles and prepositions the way native speakers do',
      'Build longer sentences that stay clear',
      'Spot and correct your own recurring errors',
      'Write a formal email with accurate grammar',
      'Sit a B1 level test with confidence'
    ],
    curriculum: [
      { name: 'Present and past: the two tenses you use most', lessons: 6, time: '4h 30m' },
      { name: 'Perfect tenses without the confusion', lessons: 5, time: '3h 50m' },
      { name: 'Articles, countable and uncountable nouns', lessons: 5, time: '3h 20m' },
      { name: 'Prepositions and phrasal verbs', lessons: 6, time: '4h 10m' },
      { name: 'Conditionals and modals', lessons: 5, time: '3h 30m' },
      { name: 'Linking ideas: clauses, relative clauses, connectors', lessons: 5, time: '3h 15m' }
    ],
    instructor: {
      name: 'Nadia Farouk',
      role: 'English Language Lead',
      image: 'assets/img/instructor-1.jpg',
      bio: 'Twelve years teaching English to adults, CELTA and DELTA qualified. Nadia has prepared learners for work, study and relocation in eight countries.'
    },
    requirements: [
      'A2 level English or above',
      'Notebook for the error log (digital is fine)',
      'About three hours a week'
    ],
    includes: ['32 video lessons', 'Weekly marked writing task', 'Printable grammar reference', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'web-development',
    title: 'Web Development Foundations',
    subject: 'Programming',
    subjectSlug: 'programming',
    level: 'Beginner',
    price: 89,
    oldPrice: 119,
    duration: '10 weeks',
    lessons: 48,
    rating: 4.9,
    students: 2310,
    image: 'assets/img/web-development.jpg',
    tagline: 'HTML, CSS and JavaScript from the ground up. You publish your first real page in week one and a complete site by week ten.',
    featured: true,
    description: [
      'This is the course for people who want to build things for the web and have never written a line of code. It moves in small steps: you learn a concept, use it immediately, and see the result in the browser before moving on.',
      'There is no framework to memorise. You will work directly with HTML, CSS and JavaScript, which is what every framework is built on, and you will finish with a portfolio site you built yourself.'
    ],
    outcomes: [
      'Write clean, semantic HTML that search engines understand',
      'Build responsive layouts with Flexbox and CSS Grid',
      'Style a page with a consistent colour and type system',
      'Add interactivity with plain JavaScript',
      'Use the browser developer tools to find and fix problems',
      'Publish a site and keep it updated'
    ],
    curriculum: [
      { name: 'How the web works and your first HTML page', lessons: 5, time: '3h 40m' },
      { name: 'Structure: sections, links, images, forms', lessons: 6, time: '4h 20m' },
      { name: 'CSS basics: the box model, colour, typography', lessons: 6, time: '4h 40m' },
      { name: 'Layout: Flexbox and Grid', lessons: 7, time: '5h 30m' },
      { name: 'Responsive design and media queries', lessons: 6, time: '4h 10m' },
      { name: 'JavaScript: variables, functions, events', lessons: 8, time: '6h 15m' },
      { name: 'Working with the DOM', lessons: 5, time: '3h 50m' },
      { name: 'Final project: build and publish your site', lessons: 5, time: '4h 45m' }
    ],
    instructor: {
      name: 'Omar Haddad',
      role: 'Programming Instructor',
      image: 'assets/img/instructor-2.jpg',
      bio: 'Front-end engineer turned teacher. Omar has shipped interfaces for fintech and media products and taught more than 900 beginners their first lines of code.'
    },
    requirements: [
      'A laptop or desktop computer (Windows, macOS or Linux)',
      'No coding experience needed',
      'About five hours a week'
    ],
    includes: ['48 video lessons', 'Code reviews on every project', 'Downloadable starter files', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'python',
    title: 'Python for Absolute Beginners',
    subject: 'Programming',
    subjectSlug: 'programming',
    level: 'Beginner',
    price: 79,
    duration: '8 weeks',
    lessons: 36,
    rating: 4.8,
    students: 1670,
    image: 'assets/img/python.jpg',
    tagline: 'Write your first programs, work with files and data, and automate the small tasks that quietly eat your week.',
    featured: false,
    description: [
      'Python is the friendliest language to start with, and the one most useful outside a programming job. This course teaches it through small, useful programs rather than abstract exercises: a budget tracker, a file renamer, a simple report generator.',
      'You will learn to read error messages calmly, test your work, and keep your code tidy enough that you can come back to it in a month and still understand it.'
    ],
    outcomes: [
      'Write and run Python programs with confidence',
      'Store and organise data in lists and dictionaries',
      'Read and write files, including CSV',
      'Break a problem into functions you can reuse',
      'Handle errors so a script fails gracefully',
      'Automate a repetitive task on your own machine'
    ],
    curriculum: [
      { name: 'Installing Python and your first program', lessons: 4, time: '2h 40m' },
      { name: 'Variables, numbers and text', lessons: 5, time: '3h 20m' },
      { name: 'Lists, dictionaries and loops', lessons: 6, time: '4h 30m' },
      { name: 'Functions and reusable code', lessons: 5, time: '3h 40m' },
      { name: 'Files, CSV and simple data analysis', lessons: 6, time: '4h 50m' },
      { name: 'Errors, debugging and testing', lessons: 5, time: '3h 10m' },
      { name: 'Final project: automate a real task', lessons: 5, time: '4h 20m' }
    ],
    instructor: {
      name: 'Omar Haddad',
      role: 'Programming Instructor',
      image: 'assets/img/instructor-2.jpg',
      bio: 'Front-end engineer turned teacher. Omar has shipped interfaces for fintech and media products and taught more than 900 beginners their first lines of code.'
    },
    requirements: [
      'A laptop or desktop computer',
      'No coding experience needed',
      'About four hours a week'
    ],
    includes: ['36 video lessons', 'Weekly coding exercises', 'Starter and solution files', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design Fundamentals',
    subject: 'Graphic Design',
    subjectSlug: 'design',
    level: 'Beginner',
    price: 69,
    duration: '7 weeks',
    lessons: 28,
    rating: 4.9,
    students: 1420,
    image: 'assets/img/graphic-design.jpg',
    tagline: 'Type, colour, layout and hierarchy. Learn why good design works, then apply it to posters, social posts and decks.',
    featured: true,
    description: [
      'Design software is easy to learn and hard to use well. This course spends its time on the decisions that make work look professional: how big the type should be, how much space a layout needs, which colours carry which meaning.',
      'You will work on real briefs each week and get critique on your files, the same way a studio reviews work. The tools are covered, but they are never the point.'
    ],
    outcomes: [
      'Set type that is readable and looks intentional',
      'Build a colour palette that holds together',
      'Use alignment, contrast and space to guide the eye',
      'Design a poster, a social carousel and a slide deck',
      'Give and take design critique',
      'Prepare files correctly for print and screen'
    ],
    curriculum: [
      { name: 'Seeing like a designer: form, contrast, space', lessons: 4, time: '2h 50m' },
      { name: 'Typography: choosing and setting type', lessons: 5, time: '3h 40m' },
      { name: 'Colour: theory, palettes and accessibility', lessons: 4, time: '2h 45m' },
      { name: 'Layout and grids', lessons: 5, time: '3h 30m' },
      { name: 'Working in the tools: layers, vectors, exports', lessons: 5, time: '3h 15m' },
      { name: 'Final project: a visual identity for a small brand', lessons: 5, time: '4h 00m' }
    ],
    instructor: {
      name: 'Layla Mansour',
      role: 'Design Instructor',
      image: 'assets/img/instructor-3.jpg',
      bio: 'Brand and editorial designer with ten years in agencies. Layla has designed identities for cultural organisations, cafés and two national campaigns.'
    },
    requirements: [
      'A computer that can run Figma (free) or similar design software',
      'No design experience needed',
      'About four hours a week'
    ],
    includes: ['28 video lessons', 'Weekly brief with critique', 'Figma templates and type pairings', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity and Logo Design',
    subject: 'Graphic Design',
    subjectSlug: 'design',
    level: 'Advanced',
    price: 99,
    duration: '9 weeks',
    lessons: 34,
    rating: 4.9,
    students: 760,
    image: 'assets/img/brand-identity.jpg',
    tagline: 'Take a brand from a written brief to a full identity system: logo, palette, type, guidelines and the presentation that sells it.',
    featured: false,
    description: [
      'A logo is the smallest part of an identity. This course teaches the whole system: the research, the strategy, the marks you reject, the one you keep, and the guidelines that keep it consistent once you hand it over.',
      'You will work on one long brief across nine weeks, the way a studio runs a project, and finish with a case study presentation you can show to clients or employers.'
    ],
    outcomes: [
      'Turn a client brief into a clear design direction',
      'Research a market and position a brand',
      'Design and refine a logo through iteration',
      'Build a full identity system: type, colour, imagery, motion',
      'Write brand guidelines people can follow',
      'Present work so clients understand the decisions'
    ],
    curriculum: [
      { name: 'Brief, research and positioning', lessons: 4, time: '3h 20m' },
      { name: 'From strategy to visual direction', lessons: 4, time: '3h 00m' },
      { name: 'Logo design: sketching to vector', lessons: 6, time: '5h 10m' },
      { name: 'Type and colour systems', lessons: 5, time: '3h 50m' },
      { name: 'Applications: print, packaging, digital', lessons: 5, time: '4h 00m' },
      { name: 'Brand guidelines', lessons: 5, time: '3h 30m' },
      { name: 'Final project: case study and presentation', lessons: 5, time: '4h 40m' }
    ],
    instructor: {
      name: 'Layla Mansour',
      role: 'Design Instructor',
      image: 'assets/img/instructor-3.jpg',
      bio: 'Brand and editorial designer with ten years in agencies. Layla has designed identities for cultural organisations, cafés and two national campaigns.'
    },
    requirements: [
      'Comfortable with a vector tool (Illustrator, Affinity or Figma)',
      'Graphic Design Fundamentals or equivalent experience',
      'About five hours a week'
    ],
    includes: ['34 video lessons', 'One-to-one critique sessions', 'Brief templates and guidelines kit', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking and Presentation Skills',
    subject: 'Professional Skills',
    subjectSlug: 'professional',
    level: 'Intermediate',
    price: 55,
    duration: '5 weeks',
    lessons: 20,
    rating: 4.7,
    students: 980,
    image: 'assets/img/public-speaking.jpg',
    tagline: 'Structure a talk, steady your nerves and hold a room. Every module ends with a recorded practice round and feedback.',
    featured: false,
    description: [
      'Confidence on stage is a set of techniques, not a personality trait. This course gives you the structure, the breathing and the practice that make speaking in front of people feel ordinary.',
      'Each week you record a short talk, review it against a checklist, and get feedback from your tutor and a small peer group. By week five you will have delivered a ten-minute presentation end to end.'
    ],
    outcomes: [
      'Structure a talk with a clear opening, middle and close',
      'Control nerves with breathing and preparation routines',
      'Use your voice and body to hold attention',
      'Design slides that support you instead of competing with you',
      'Handle questions, interruptions and silence',
      'Deliver a ten-minute presentation without notes'
    ],
    curriculum: [
      { name: 'Structure: what to say and in what order', lessons: 4, time: '2h 30m' },
      { name: 'Voice, pace and presence', lessons: 4, time: '2h 20m' },
      { name: 'Slides that help', lessons: 4, time: '2h 10m' },
      { name: 'Nerves, questions and difficult moments', lessons: 4, time: '2h 00m' },
      { name: 'Final talk with full feedback', lessons: 4, time: '2h 40m' }
    ],
    instructor: {
      name: 'Nadia Farouk',
      role: 'English Language Lead',
      image: 'assets/img/instructor-1.jpg',
      bio: 'Twelve years teaching English to adults, CELTA and DELTA qualified. Nadia has prepared learners for work, study and relocation in eight countries.'
    },
    requirements: [
      'A phone or laptop that can record video',
      'Willingness to record yourself and watch it back',
      'About two hours a week'
    ],
    includes: ['20 video lessons', 'Recorded practice with feedback', 'Presentation templates', 'Certificate of completion', 'Lifetime access to materials']
  },
  {
    id: 'career-skills',
    title: 'Career Toolkit: CV, Interviews and LinkedIn',
    subject: 'Professional Skills',
    subjectSlug: 'professional',
    level: 'Beginner',
    price: 39,
    duration: '4 weeks',
    lessons: 16,
    rating: 4.8,
    students: 2140,
    image: 'assets/img/career-skills.jpg',
    tagline: 'A CV that gets read, answers that land in interviews, and a profile recruiters actually find.',
    featured: false,
    description: [
      'Most applications are rejected in under a minute. This course teaches you what happens in that minute and how to survive it: a CV built around evidence, a profile that matches how recruiters search, and interview answers with a shape.',
      'You finish with a rewritten CV, a polished profile and a rehearsed set of answers, reviewed by a tutor who hires people for a living.'
    ],
    outcomes: [
      'Write a one-page CV that survives the first screening',
      'Describe your work in terms of results, not duties',
      'Build a LinkedIn profile recruiters can find',
      'Answer the ten questions every interviewer asks',
      'Talk about a gap, a change or a failure without losing the room',
      'Negotiate a first offer with confidence'
    ],
    curriculum: [
      { name: 'How hiring actually works', lessons: 3, time: '1h 50m' },
      { name: 'The CV: structure, evidence, formatting', lessons: 4, time: '2h 30m' },
      { name: 'LinkedIn and the hidden job market', lessons: 3, time: '1h 40m' },
      { name: 'Interviews: answers with a shape', lessons: 4, time: '2h 20m' },
      { name: 'Offers, questions and next steps', lessons: 2, time: '1h 10m' }
    ],
    instructor: {
      name: 'Nadia Farouk',
      role: 'English Language Lead',
      image: 'assets/img/instructor-1.jpg',
      bio: 'Twelve years teaching English to adults, CELTA and DELTA qualified. Nadia has prepared learners for work, study and relocation in eight countries.'
    },
    requirements: [
      'A current CV (even a rough one)',
      'A LinkedIn account, or willingness to create one',
      'About ninety minutes a week'
    ],
    includes: ['16 video lessons', 'CV review by a tutor', 'Interview answer templates', 'Certificate of completion', 'Lifetime access to materials']
  }
];

window.EDUPATH_SUBJECTS = [
  { slug: 'english', name: 'English Language', icon: 'globe' },
  { slug: 'programming', name: 'Programming', icon: 'code' },
  { slug: 'design', name: 'Graphic Design', icon: 'pen' },
  { slug: 'professional', name: 'Professional Skills', icon: 'briefcase' }
];
