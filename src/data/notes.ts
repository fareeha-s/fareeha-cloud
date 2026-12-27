export type NoteItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  timeframe: 'recent' | 'older';
  pinned?: boolean;
  style?: { 
    color?: string;
    pointerEvents?: 'none' | 'auto';
  };
  locked?: boolean;
  // Kept in the file but left off the site (e.g. waiting on something to go live)
  hidden?: boolean;
  // Listed in the notes app only, never on the home widget
  notesOnly?: boolean;
};

// The "homework" note (AI reading list). Add essays here; each section always lists the
// newest (by publish date) first.
type Reading = { title: string; author: string; url: string; published: string; read: boolean; section?: 'pacing' | 'social'; kind?: 'podcast' | 'video' | 'book' };

const readings: Reading[] = [
  { title: 'Dario Amodei: Anthropic CEO on Claude, AGI & the Future of AI', author: 'Lex Fridman Podcast', url: 'https://lexfridman.com/dario-amodei/', published: '2024-11', read: false, kind: 'podcast' },
  { title: 'Demis Hassabis', author: 'Dwarkesh Podcast', url: 'https://www.dwarkesh.com/p/demis-hassabis', published: '2024-02', read: false, kind: 'podcast' },
  { title: 'AI 2027: month-by-month model of intelligence explosion', author: 'Dwarkesh Podcast', url: 'https://www.dwarkesh.com/p/scott-daniel', published: '2025-04', read: false, kind: 'podcast' },
  { title: 'Software Is Changing (Again)', author: 'Andrej Karpathy', url: 'https://www.youtube.com/watch?v=LCEmiRjPEtQ', published: '2025-06', read: false, kind: 'video' },
  { title: 'Superintelligence', author: 'Nick Bostrom', url: 'https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies', published: '2014-07', read: false, kind: 'book' },
  { title: 'Deep Utopia', author: 'Nick Bostrom', url: 'https://nickbostrom.com/deep-utopia/', published: '2024-03', read: false, kind: 'book' },
  { title: 'The Precipice', author: 'Toby Ord', url: 'https://theprecipice.com/', published: '2020-03', read: false, kind: 'book' },
  { title: 'Human Compatible', author: 'Stuart Russell', url: 'https://en.wikipedia.org/wiki/Human_Compatible', published: '2019-10', read: false, kind: 'book' },
  { title: 'The Alignment Problem', author: 'Brian Christian', url: 'https://brianchristian.org/the-alignment-problem/', published: '2020-10', read: false, kind: 'book' },
  { title: 'The Vulnerable World Hypothesis', author: 'Nick Bostrom', url: 'https://nickbostrom.com/papers/vulnerable.pdf', published: '2019-09', read: false },
  { title: 'The Coming Technological Singularity', author: 'Vernor Vinge', url: 'https://edoras.sdsu.edu/~vinge/misc/singularity.html', published: '1993-03', read: false },
  { title: 'Speculations Concerning the First Ultraintelligent Machine', author: 'I.J. Good', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0065245808604180', published: '1965-01', read: false },
  { title: 'Computing Machinery and Intelligence', author: 'Alan Turing', url: 'https://academic.oup.com/mind/article/LIX/236/433/986238', published: '1950-10', read: false },
  { title: 'Richard Sutton: LLMs are a dead end', author: 'Dwarkesh Podcast', url: 'https://www.dwarkesh.com/p/richard-sutton', published: '2025-09', read: true, kind: 'podcast' },
  { title: 'Andrej Karpathy: AGI is still a decade away', author: 'Dwarkesh Podcast', url: 'https://www.dwarkesh.com/p/andrej-karpathy', published: '2025-10', read: true, kind: 'podcast' },
  { title: 'A Framework for Frontier AI and the Dawning of a New Age', author: 'Demis Hassabis', url: 'https://demishassabis.substack.com/p/a-framework-for-frontier-ai-and-the-dawning-of-a-new-age', published: '2026-07', read: false },
  { title: 'We Must Pace the Frontier', author: 'Dario Amodei', url: 'https://www.darioamodei.com/post/we-must-pace-the-frontier', published: '2026-09', read: true, section: 'pacing' },
  { title: 'The choices we make about AI now are critical', author: 'Bill Gates', url: 'https://www.gatesnotes.com/work/make-ai-work-for-everyone/reader/a-turbulent-ai-era-and-critical-choices-to-make', published: '2026-08', read: true },
  { title: 'The Adolescence of Technology', author: 'Dario Amodei', url: 'https://www.darioamodei.com/essay/the-adolescence-of-technology', published: '2026-01', read: true },
  { title: 'Machines of Loving Grace', author: 'Dario Amodei', url: 'https://www.darioamodei.com/essay/machines-of-loving-grace', published: '2024-10', read: true },
  { title: 'The Gentle Singularity', author: 'Sam Altman', url: 'https://blog.samaltman.com/the-gentle-singularity', published: '2025-06', read: true },
  { title: 'The Bitter Lesson', author: 'Rich Sutton', url: 'http://www.incompleteideas.net/IncIdeas/BitterLesson.html', published: '2019-03', read: true },
  { title: 'Software 2.0', author: 'Andrej Karpathy', url: 'https://karpathy.medium.com/software-2-0-a64152b37c35', published: '2017-11', read: false },
  { title: 'Constitutional AI: Harmlessness from AI Feedback', author: 'Anthropic', url: 'https://arxiv.org/abs/2212.08073', published: '2022-12', read: false },
  { title: 'From AGI to ASI', author: 'Google DeepMind', url: 'https://deepmind.google/research/publications/239142/', published: '2026-06', read: false },
  { title: 'The Future is for Everyone', author: 'Mark Zuckerberg', url: 'https://www.meta.com/thefutureisforeveryone/', published: '2026-08', read: false, section: 'pacing' },
  { title: 'AI 2027', author: 'Daniel Kokotajlo et al.', url: 'https://ai-2027.com', published: '2025-04', read: false },
  { title: 'How People Ask Claude for Personal Guidance', author: 'Anthropic', url: 'https://www.anthropic.com/research/claude-personal-guidance', published: '2026-04', read: false },
  { title: 'How AI and Human Behaviors Shape Psychosocial Effects of Extended Chatbot Use', author: 'MIT Media Lab + OpenAI', url: 'https://arxiv.org/abs/2503.17473', published: '2025-03', read: true, section: 'social' },
  { title: 'Early Methods for Studying Affective Use and Emotional Well-being on ChatGPT', author: 'OpenAI + MIT Media Lab', url: 'https://openai.com/index/affective-use-study', published: '2025-03', read: false },
  { title: 'How People Use Claude for Support, Advice, and Companionship', author: 'Anthropic', url: 'https://www.anthropic.com/news/how-people-use-claude-for-support-advice-and-companionship', published: '2025-06', read: true, section: 'social' },
  { title: 'Artificial Intelligence and Adolescent Well-being', author: 'American Psychological Association', url: 'https://www.apa.org/topics/artificial-intelligence-machine-learning/health-advisory-ai-adolescent-well-being', published: '2025-06', read: true },
  { title: 'Talk, Trust, and Trade-Offs: How and Why Teens Use AI Companions', author: 'Common Sense Media', url: 'https://www.commonsensemedia.org/research/talk-trust-and-trade-offs-how-and-why-teens-use-ai-companions', published: '2025-07', read: true },
  { title: 'What Makes a Good Life? Lessons from the Longest Study on Happiness', author: 'Robert Waldinger, TED', url: 'https://www.ted.com/talks/robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness', published: '2015-11', read: true, section: 'social', kind: 'video' },
  { title: 'AI Companions Reduce Loneliness', author: 'Julian De Freitas et al.', url: 'https://arxiv.org/abs/2407.19096', published: '2024-07', read: false },
  { title: 'Our Epidemic of Loneliness and Isolation', author: 'U.S. Surgeon General', url: 'https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf', published: '2023-05', read: true, section: 'social' },
  { title: 'Social Relationships and Mortality Risk: A Meta-analytic Review', author: 'Holt-Lunstad, Smith & Layton', url: 'https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316', published: '2010-07', read: true, section: 'social' },
  { title: 'Concrete Problems in AI Safety', author: 'Amodei, Olah et al.', url: 'https://arxiv.org/abs/1606.06565', published: '2016-06', read: false, section: 'social' },
  { title: 'Human Aging: Usual and Successful', author: 'Rowe & Kahn', url: 'https://www.science.org/doi/10.1126/science.3299702', published: '1987-07', read: false, section: 'social' },
  { title: 'The Strength of Weak Ties', author: 'Mark Granovetter', url: 'https://www.journals.uchicago.edu/doi/10.1086/225469', published: '1973-05', read: false, section: 'social' },
];

function readingListContent() {
  const newestFirst = (a: Reading, b: Reading) => b.published.localeCompare(a.published);
  const link = (r: Reading) => `${r.kind === 'video' ? '▶ ' : ''}[${r.title}](${r.url}) · ${r.author}`;
  const social = readings.filter((r) => r.section === 'social')
    .sort((a, b) => Number(a.author === 'Anthropic') - Number(b.author === 'Anthropic') || newestFirst(a, b))
    .map(link);
  return [
    'Social longevity is the part of how long we live that comes down to our relationships, the way physical longevity comes down to the body and cognitive longevity to the mind. Your relationships help decide how long you live, even if you eat well, exercise and sleep eight hours a night. People with strong relationships have [50% higher odds of survival](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316).',
    'Superintelligence is going to cure cancer and most other diseases, and it\'s also going to change how we spend time with each other. We didn\'t really think this through with social media, so I\'d like us to do better this time.',
    'After working across health, AI and [human connection](https://kineship.com), I feel a responsibility to help with this while it\'s still taking shape, so I\'m now giving it all my focus.',
    '<span style="font-weight: bold;">questions I\'m exploring</span>\n▹ How can social connection be quantified as a continuous longevity vital sign, at both the individual and population level?\n▹ In a post-labor AGI economy, which shared routines and non-economic forms of contribution can replace work as a primary driver of social integration?\n▹ As well as benchmarks for AI in physical health and drug discovery, what would a population-level social connectedness benchmark look like?',
    '<span style="font-weight: bold;">work shaping mine</span>\n' + social.join('\n'),
    'If you\'re working on this too, [say hi](mailto:fareeha@kineship.com)',
  ].join('\n\n');
}

function basicsContent() {
  const newestFirst = (a: Reading, b: Reading) => b.published.localeCompare(a.published);
  const line = (r: Reading) => `${r.read ? '✓' : '○'} ${{ podcast: '🎧 ', video: '▶ ', book: '📖 ' }[r.kind ?? ''] ?? ''}[${r.title}](${r.url}) · ${r.author}`;
  const pacing = readings.filter((r) => r.section === 'pacing')
    .sort((a, b) => Number(b.author === 'Dario Amodei') - Number(a.author === 'Dario Amodei') || newestFirst(a, b))
    .map(line);
  const rest = readings.filter((r) => !r.section);
  const read = rest.filter((r) => r.read).sort(newestFirst).map(line);
  const plain = (r: Reading) => `○ [${r.title}](${r.url}) · ${r.author}`;
  const toRead = rest.filter((r) => !r.read).sort(newestFirst);
  const group = (heading: string, items: Reading[]) =>
    items.length ? `<span style="font-weight: bold;">${heading}</span>\n` + items.map(plain).join('\n') : '';
  const isClassic = (r: Reading) => !r.kind && r.published < '2000';
  return [
    "what I've read (✓) + my to-read pile (○):",
    '<span style="font-weight: bold;">on pacing</span>\n' + pacing.join('\n'),
    '<span style="font-weight: bold;">finished</span>\n' + read.join('\n'),
    group('to read', toRead.filter((r) => !r.kind && !isClassic(r))),
    group('to listen + watch', toRead.filter((r) => r.kind === 'podcast' || r.kind === 'video')),
    group('books', toRead.filter((r) => r.kind === 'book')),
    group('classics', toRead.filter(isClassic)),
  ].filter(Boolean).join('\n\n');
}

const allNotes: NoteItem[] = [
  { 
    id: 1, 
    title: "hello world ˚", 
    content: `Hey, I'm Fareeha 🤍  

You might've found me through one of my Partifuls where I made you eat an [apple you'd never heard of](note:3). I feel half the fun of finding something great, is sharing it.

These days, I'm researching [what superintelligence will do to us socially](note:8). During my time at [MTS](https://x.com/MTSlive), meeting the technical experts and policymakers shaping AI inspired me to step into the work more directly.

<span style="font-weight: bold;">other loves:</span>  
▹ pilates with friends (my app, [Kineship](note:2))
▹ walking [almost anywhere](note:9)
▹ wearing one too many [wearables](note:7) at once
▹ volunteering with [Family House](https://familyhouseinc.org/ypac/)

If this feels like your kind of world, [say hi](mailto:fareeha@kineship.com) 💛`,
    date: "",
    timeframe: 'recent',
    pinned: true
  },
  { 
    id: 7, 
    title: "fashion show", 
    content: `A slow-burn project with collaborators across a few countries - think runway, but everything's a little smarter than it looks. It's moving at its own pace.

Date TBD 🩵`,
    date: "24/09/26",
    timeframe: 'recent',
    pinned: false
  },
  { 
    id: 8, 
    title: "social longevity", 
    content: readingListContent(),
    date: "25/09/26",
    timeframe: 'recent',
    pinned: false
  },
  { 
    id: 10, 
    title: "the basics", 
    content: basicsContent(),
    notesOnly: true,
    date: "25/09/26",
    timeframe: 'recent',
    pinned: false
  },
  { 
    id: 9, 
    title: "should i have walked.", 
    content: `<a class="note-link-card" href="https://justwalk.fareeha.sh" target="_blank" rel="noopener noreferrer"><span class="note-link-card-text"><span class="note-link-card-title">should i have walked.</span><span class="note-link-card-domain">justwalk.fareeha.sh</span></span><img src="/icons/apps/justwalk-icon.svg" alt="" /></a>The robotaxi said twenty minutes.

It was a perfectly normal estimate when I booked, but by the time the car reached me, it was rush hour and the ETA had crept up to about an hour ‼️😰 It was such a lovely day, too, and I kept watching people stroll past on the sidewalk. I really should have just walked.

So I asked Twitter what I should build from the backseat, and a few people kindly sent over ideas. This is the one I ended up making.

Pop in any ride in San Francisco and it shows you exactly what you missed: every spot along the way, the steps you didn't take, even the weather you skipped (which, this being San Francisco, was probably three different kinds).

I'd walk almost anywhere if I could, but sometimes it genuinely isn't safe. So if your route goes somewhere you shouldn't be on foot, especially at night, it'll let you know and suggest a safer way round.`,
    date: "14/02/26",
    timeframe: 'recent',
    pinned: false
  },
  { 
    id: 2, 
    title: "kineship", 
    content: `<a class="note-link-card" href="https://kineship.com" target="_blank" rel="noopener noreferrer"><span class="note-link-card-text"><span class="note-link-card-title">Kineship</span><span class="note-link-card-domain">kineship.com</span></span><img src="/icons/apps/kineship.png" alt="" /></a>It feels like much of how we connect today involves adding more: more invites, more plans, more coordination.

Lately, I\'ve been wondering if there might be a kind of closeness that fits into our day as it is.

Like when you swap your usual 6pm class for the 5, because your friend\'s going to that one. Or wandering to the farmers\' market the same time as your neighbours... your day suddenly feels a touch warmer.

It might seem small, but I\'ve learned that researchers have documented <a href='https://pmc.ncbi.nlm.nih.gov/articles/PMC5137339/' target='_blank' rel='noopener noreferrer' class='custom-pink-link'>intentional synchrony</a> as a natural human principle rooted in our nervous systems. These overlaps are tied to lower loneliness, better regulation, and long-term wellbeing.

Surprisingly, almost none of the social platforms we use today are designed to support this. Instead, they often keep us observing each other\'s lives from a distance.

The aim for Kineship is to embrace a gentler kind of togetherness. It doesn\'t ask you to schedule anything or make a plan. It simply shows you when your paths could align - spin, pilates, Barry\'s, whatever your favourite class is.

I\'m hoping it makes it a little easier to say hi, and maybe stick around after. Even with people you often see around, but don\'t quite know (yet!) As simple as a smoothie after class 😊
    `,
    date: "02/05/25",
    timeframe: 'recent',
    pinned: false
  },
  { 
    id: 3,
    title: 'apples',
    content: `sugarbee - 10/10
    lucy glo - 9.5/10
    pink lady - 9/10
    pinata - 9/10
    ambrosia - 8.5/10
    fuji - 7.5/10
    honeycrisp - 7/10
    gala - 6.5/10
    red delicious - 2/10
    
    to try:
    black diamond
    gravenstein
    calville blanc d'hiver`,
    date: '15/12/24',
    timeframe: 'recent',
    pinned: false
  }
];

export const notes: NoteItem[] = allNotes.filter((note) => !note.hidden);
