import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface AuditGuardOptions {
  /** Allow specific expected HTTP error responses during deliberate negative tests (e.g. invalid API key -> 400). */
  allowHttpError?: (url: string, status: number) => boolean;
  /** Allow expected console error lines (e.g. Chromium's automatic "Failed to load resource" for deliberate 400 / aborted health). */
  allowConsoleError?: (text: string) => boolean;
}

interface AuditGuard {
  consoleErrors: string[];
  pageErrors: string[];
  failedResponses: string[];
  assertClean: () => Promise<void>;
}

const DAY1_AUDIO_URLS = [
  '/audio/day1/v0.wav',
  '/audio/day1/v1.wav',
  '/audio/day1/v2.wav',
  '/audio/day1/v3.wav',
  '/audio/day1/v4.wav',
  '/audio/day1/v5.wav',
  '/audio/day1/v6.wav',
  '/audio/day1/v7.wav',
  '/audio/day1/v8.mp3',
  '/audio/day1/v9.mp3',
  '/audio/day1/intro.wav',
  '/audio/day1/maya.wav',
  '/audio/day1/leo.wav',
  '/audio/day1/coach_open.mp3',
] as const;

const DAY2_AUDIO_URLS = [
  '/audio/day2/v0.mp3',
  '/audio/day2/v1.mp3',
  '/audio/day2/v2.mp3',
  '/audio/day2/v3.mp3',
  '/audio/day2/v4.mp3',
  '/audio/day2/v5.mp3',
  '/audio/day2/v6.mp3',
  '/audio/day2/v7.mp3',
  '/audio/day2/v8.mp3',
  '/audio/day2/v9.mp3',
  '/audio/day2/intro.mp3',
  '/audio/day2/hannah.mp3',
  '/audio/day2/marco.mp3',
  '/audio/day2/coach_open.mp3',
] as const;

const DAY3_AUDIO_URLS = [
  '/audio/day3/v0.mp3',
  '/audio/day3/v1.mp3',
  '/audio/day3/v2.mp3',
  '/audio/day3/v3.mp3',
  '/audio/day3/v4.mp3',
  '/audio/day3/v5.mp3',
  '/audio/day3/v6.mp3',
  '/audio/day3/v7.mp3',
  '/audio/day3/v8.mp3',
  '/audio/day3/v9.mp3',
  '/audio/day3/intro.mp3',
  '/audio/day3/clara.mp3',
  '/audio/day3/david.mp3',
  '/audio/day3/coach_open.mp3',
] as const;

const DAY4_AUDIO_URLS = [
  '/audio/day4/v0.mp3',
  '/audio/day4/v1.mp3',
  '/audio/day4/v2.mp3',
  '/audio/day4/v3.mp3',
  '/audio/day4/v4.mp3',
  '/audio/day4/v5.mp3',
  '/audio/day4/v6.mp3',
  '/audio/day4/v7.mp3',
  '/audio/day4/v8.mp3',
  '/audio/day4/v9.mp3',
  '/audio/day4/intro.mp3',
  '/audio/day4/sofia.mp3',
  '/audio/day4/ben.mp3',
  '/audio/day4/coach_open.mp3',
] as const;

const DAY5_AUDIO_URLS = [
  '/audio/day5/v0.mp3',
  '/audio/day5/v1.mp3',
  '/audio/day5/v2.mp3',
  '/audio/day5/v3.mp3',
  '/audio/day5/v4.mp3',
  '/audio/day5/v5.mp3',
  '/audio/day5/v6.mp3',
  '/audio/day5/v7.mp3',
  '/audio/day5/v8.mp3',
  '/audio/day5/v9.mp3',
  '/audio/day5/intro.mp3',
  '/audio/day5/nadia.mp3',
  '/audio/day5/lucas.mp3',
  '/audio/day5/coach_open.mp3',
] as const;

const DAY6_AUDIO_URLS = [
  '/audio/day6/v0.mp3',
  '/audio/day6/v1.mp3',
  '/audio/day6/v2.mp3',
  '/audio/day6/v3.mp3',
  '/audio/day6/v4.mp3',
  '/audio/day6/v5.mp3',
  '/audio/day6/v6.mp3',
  '/audio/day6/v7.mp3',
  '/audio/day6/v8.mp3',
  '/audio/day6/v9.mp3',
  '/audio/day6/intro.mp3',
  '/audio/day6/priya.mp3',
  '/audio/day6/tomasz.mp3',
  '/audio/day6/coach_open.mp3',
] as const;

const DAY7_AUDIO_URLS = [
  '/audio/day7/v0.mp3',
  '/audio/day7/v1.mp3',
  '/audio/day7/v2.mp3',
  '/audio/day7/v3.mp3',
  '/audio/day7/v4.mp3',
  '/audio/day7/v5.mp3',
  '/audio/day7/v6.mp3',
  '/audio/day7/v7.mp3',
  '/audio/day7/v8.mp3',
  '/audio/day7/v9.mp3',
  '/audio/day7/intro.mp3',
  '/audio/day7/elena.mp3',
  '/audio/day7/kenji.mp3',
  '/audio/day7/coach_open.mp3',
] as const;

const DAY8_AUDIO_URLS = [
  '/audio/day8/v0.mp3',
  '/audio/day8/v1.mp3',
  '/audio/day8/v2.mp3',
  '/audio/day8/v3.mp3',
  '/audio/day8/v4.mp3',
  '/audio/day8/v5.mp3',
  '/audio/day8/v6.mp3',
  '/audio/day8/v7.mp3',
  '/audio/day8/v8.mp3',
  '/audio/day8/v9.mp3',
  '/audio/day8/intro.mp3',
  '/audio/day8/amina.mp3',
  '/audio/day8/mateo.mp3',
  '/audio/day8/coach_open.mp3',
] as const;

const DAY9_AUDIO_URLS = [
  '/audio/day9/v0.mp3',
  '/audio/day9/v1.mp3',
  '/audio/day9/v2.mp3',
  '/audio/day9/v3.mp3',
  '/audio/day9/v4.mp3',
  '/audio/day9/v5.mp3',
  '/audio/day9/v6.mp3',
  '/audio/day9/v7.mp3',
  '/audio/day9/v8.mp3',
  '/audio/day9/v9.mp3',
  '/audio/day9/intro.mp3',
  '/audio/day9/chloe.mp3',
  '/audio/day9/tariq.mp3',
  '/audio/day9/coach_open.mp3',
] as const;

const DAY10_AUDIO_URLS = [
  '/audio/day10/v0.mp3',
  '/audio/day10/v1.mp3',
  '/audio/day10/v2.mp3',
  '/audio/day10/v3.mp3',
  '/audio/day10/v4.mp3',
  '/audio/day10/v5.mp3',
  '/audio/day10/v6.mp3',
  '/audio/day10/v7.mp3',
  '/audio/day10/v8.mp3',
  '/audio/day10/v9.mp3',
  '/audio/day10/intro.mp3',
  '/audio/day10/grace.mp3',
  '/audio/day10/omar.mp3',
  '/audio/day10/coach_open.mp3',
] as const;

const DAY11_AUDIO_URLS = [
  '/audio/day11/v0.mp3',
  '/audio/day11/v1.mp3',
  '/audio/day11/v2.mp3',
  '/audio/day11/v3.mp3',
  '/audio/day11/v4.mp3',
  '/audio/day11/v5.mp3',
  '/audio/day11/v6.mp3',
  '/audio/day11/v7.mp3',
  '/audio/day11/v8.mp3',
  '/audio/day11/v9.mp3',
  '/audio/day11/intro.mp3',
  '/audio/day11/yuki.mp3',
  '/audio/day11/rafael.mp3',
  '/audio/day11/coach_open.mp3',
] as const;

const DAY12_AUDIO_URLS = [
  '/audio/day12/v0.mp3',
  '/audio/day12/v1.mp3',
  '/audio/day12/v2.mp3',
  '/audio/day12/v3.mp3',
  '/audio/day12/v4.mp3',
  '/audio/day12/v5.mp3',
  '/audio/day12/v6.mp3',
  '/audio/day12/v7.mp3',
  '/audio/day12/v8.mp3',
  '/audio/day12/v9.mp3',
  '/audio/day12/intro.mp3',
  '/audio/day12/camila.mp3',
  '/audio/day12/samuel.mp3',
  '/audio/day12/coach_open.mp3',
] as const;

const DAY13_AUDIO_URLS = [
  '/audio/day13/v0.mp3',
  '/audio/day13/v1.mp3',
  '/audio/day13/v2.mp3',
  '/audio/day13/v3.mp3',
  '/audio/day13/v4.mp3',
  '/audio/day13/v5.mp3',
  '/audio/day13/v6.mp3',
  '/audio/day13/v7.mp3',
  '/audio/day13/v8.mp3',
  '/audio/day13/v9.mp3',
  '/audio/day13/intro.mp3',
  '/audio/day13/tessa.mp3',
  '/audio/day13/mateo.mp3',
  '/audio/day13/coach_open.mp3',
] as const;

const DAY14_AUDIO_URLS = [
  '/audio/day14/v0.mp3',
  '/audio/day14/v1.mp3',
  '/audio/day14/v2.mp3',
  '/audio/day14/v3.mp3',
  '/audio/day14/v4.mp3',
  '/audio/day14/v5.mp3',
  '/audio/day14/v6.mp3',
  '/audio/day14/v7.mp3',
  '/audio/day14/v8.mp3',
  '/audio/day14/v9.mp3',
  '/audio/day14/intro.mp3',
  '/audio/day14/nora.mp3',
  '/audio/day14/daniel.mp3',
  '/audio/day14/coach_open.mp3',
] as const;

const DAY1_EXERCISES = {
  match: ['early bird', 'night owl', 'take a nap', 'stay up late', 'sleepy', 'energy'],
  tf: [true, false, true, false, false],
  mc: [1, 2],
  notice: ['A', 'B', 'B', 'A'] as const,
  pick: [
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    'I never drink coffee in the evening.',
    'Leo is often tired after work.',
    'We usually have pizza on Fridays.',
    'My parents are always at home on Sundays.',
    'She sometimes goes to the gym before work.',
    'I am rarely late for class.',
  ],
  verbForm: ['always gets up', 'is usually', 'never eats', 'am often', 'sometimes watch', 'rarely goes'],
  questions: ['do you go', 'Do you ever take', 'does she stay up', 'Does Leo ever drink', 'do your parents visit'],
  vocabGaps: ['early bird', 'takes a nap', 'work the night shift', 'stay up late', 'sleepy', 'energy'],
  order: [
    { wrong: ['always', 'I', 'get up', 'at seven'], right: ['I', 'always', 'get up', 'at seven'], rule: 'A', end: '.' },
    { wrong: ['The bakery', 'usually', 'is', 'busy', 'on Saturdays'], right: ['The bakery', 'is', 'usually', 'busy', 'on Saturdays'], rule: 'B', end: '.' },
    { wrong: ['you', 'Do', 'ever', 'take a nap'], right: ['Do', 'you', 'ever', 'take a nap'], rule: 'A', end: '?' },
    { wrong: ['My sister', 'stays up late', 'rarely'], right: ['My sister', 'rarely', 'stays up late'], rule: 'A', end: '.' },
  ],
} as const;

const DAY2_EXERCISES = {
  match: ['book a flight', 'cancel', 'passenger', 'rent a car', 'disappointed', 'on schedule'],
  tf: [false, true, true, true, false],
  mc: [1, 1],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'B' },
  ] as const,
  rewrite: [
    "Hannah didn't take a taxi to the town.",
    "We didn't arrive on schedule.",
    "Marco didn't book a hotel room.",
    'They did not go to Montreal by train.',
    "She didn't feel bored at the cafe.",
    "The roads weren't empty.",
  ],
  verbForm: ['went', 'arrived', 'made', 'met', "didn't want", 'drove'],
  questions: ['did you go', 'Did Hannah miss', 'did the airline cancel', 'did they eat', 'Did you enjoy'],
  vocabGaps: ['booked a flight', 'on schedule', 'canceled', 'passengers', 'rent a car', 'disappointed'],
  order: [
    { wrong: ['Hannah', 'Last October,', 'took', 'a train'], right: ['Last October,', 'Hannah', 'took', 'a train'], rule: 'A', end: '.' },
    { wrong: ['we', 'Did', 'arrive', 'on schedule'], right: ['Did', 'we', 'arrive', 'on schedule'], rule: 'B', end: '?' },
    { wrong: ['I', 'get', 'did not', 'the quiet weekend'], right: ['I', 'did not', 'get', 'the quiet weekend'], rule: 'B', end: '.' },
    { wrong: ['They', 'me back', 'drove', 'to my hotel'], right: ['They', 'drove', 'me back', 'to my hotel'], rule: 'A', end: '.' },
  ],
} as const;

const DAY3_EXERCISES = {
  match: ['move in', 'neighborhood', 'furniture', 'sign up', 'decision', 'look forward to'],
  tf: [false, true, false, true, false],
  mc: [1, 2],
  notice: ['A', 'B', 'B', 'A'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    "I'm not going to buy new furniture.",
    "Clara isn't moving into a big house.",
    "They aren't going to drive to Santa Fe.",
    "David isn't meeting his sister on Monday.",
    "We aren't taking the late bus.",
    "The first weeks aren't going to be easy.",
  ],
  verbForm: ['am going to pack', 'is driving', 'is going to save', 'are taking', "isn't going to skip", 'are inviting'],
  questions: ['is Clara moving', 'Are you going to sign up', 'is David meeting', 'are they traveling', 'Are you going to buy'],
  vocabGaps: ['neighborhood', 'save money', 'furniture', 'sign up', 'decision', 'looking forward to'],
  order: [
    { wrong: ['I', 'going to', 'am', 'pack', 'my books'], right: ['I', 'am', 'going to', 'pack', 'my books'], rule: 'A', end: '.' },
    { wrong: ['David', 'meeting', 'is', 'the group', 'on Tuesday'], right: ['David', 'is', 'meeting', 'the group', 'on Tuesday'], rule: 'B', end: '.' },
    { wrong: ['you', 'Are', 'going to', 'drive', 'there'], right: ['Are', 'you', 'going to', 'drive', 'there'], rule: 'A', end: '?' },
    { wrong: ['We', 'taking', 'are', 'the morning train'], right: ['We', 'are', 'taking', 'the morning train'], rule: 'B', end: '.' },
  ],
} as const;

const DAY4_EXERCISES = {
  match: ['downtown', 'crowded', 'convenient', 'commute', 'affordable', 'scenery'],
  tf: [false, true, true, true, false],
  mc: [1, 2],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    'The coastal town is quieter than the city.',
    'This café has the best coffee on the block.',
    'Taking the train is more convenient than driving.',
    'Summer is the liveliest time by the lake.',
    'The noise in the city was worse last year.',
    'This park is more peaceful than the main street.',
  ],
  verbForm: ['more convenient', 'more affordable', 'the best', 'shorter', 'the most beautiful', 'the busiest'],
  questions: ['more crowded', 'the most peaceful', 'easier', 'the liveliest', 'farther'],
  vocabGaps: ['commute', 'affordable', 'atmosphere', 'peaceful', 'downtown', 'scenery'],
  order: [
    { wrong: ['The coast', 'quieter', 'is', 'than', 'the city'], right: ['The coast', 'is', 'quieter', 'than', 'the city'], rule: 'A', end: '.' },
    { wrong: ['Taking the train', 'more', 'is', 'convenient', 'than driving'], right: ['Taking the train', 'is', 'more', 'convenient', 'than driving'], rule: 'A', end: '.' },
    { wrong: ['This neighborhood', 'the best', 'has', 'atmosphere'], right: ['This neighborhood', 'has', 'the best', 'atmosphere'], rule: 'B', end: '.' },
    { wrong: ['What is', 'place', 'the most', 'peaceful', 'in your city'], right: ['What is', 'the most', 'peaceful', 'place', 'in your city'], rule: 'B', end: '?' },
  ],
} as const;

const DAY5_EXERCISES = {
  match: ['brave', 'nervous', 'proud', 'abroad', 'recipe', 'perform'],
  tf: [false, true, false, true, true],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'B' },
  ] as const,
  rewrite: [
    'Have you ever eaten spicy street food?',
    'I tried a kayak last July.',
    'She has never been abroad.',
    'Two months ago, Lucas performed two songs.',
    'I have never written a song.',
    'He has taken many photos on his trips.',
  ],
  verbForm: ['has never traveled', 'invited', 'have eaten', 'sang', 'have never seen', 'has written'],
  questions: ['Have you ever cooked', 'did Nadia try', 'Has he ever performed', 'did Lucas feel', 'Have you ever been'],
  vocabGaps: ['nervous', 'recipe', 'abroad', 'proud', 'brave', 'unforgettable'],
  order: [
    { wrong: ['you', 'Have', 'ever', 'abroad', 'traveled'], right: ['Have', 'you', 'ever', 'traveled', 'abroad'], rule: 'A', end: '?' },
    { wrong: ['I', 'never', 'have', 'performed', 'on a stage'], right: ['I', 'have', 'never', 'performed', 'on a stage'], rule: 'A', end: '.' },
    { wrong: ['Last July,', 'tried', 'Nadia', 'a kayak', 'on the lake'], right: ['Last July,', 'Nadia', 'tried', 'a kayak', 'on the lake'], rule: 'B', end: '.' },
    { wrong: ['She', 'had', 'has', 'an unforgettable', 'experience'], right: ['She', 'has', 'had', 'an unforgettable', 'experience'], rule: 'A', end: '.' },
  ],
} as const;

const DAY6_EXERCISES = {
  match: ['stretch', 'focus', 'membership', 'equipment', 'warm up', 'helmet'],
  tf: [false, true, true, false, true],
  mc: [0, 1],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    'You should drink more water during work.',
    'He has to check both brakes before riding.',
    'Everyone must stop at red lights.',
    "She shouldn't sit at her desk for eight straight hours.",
    "Priya doesn't have to join an expensive club.",
    "You shouldn't forget your helmet.",
  ],
  verbForm: ['should stretch', 'has to wear', "don't have to buy", "mustn't wear", "shouldn't sit", "doesn't have to join"],
  questions: ['should I do', 'Do beginners have to buy', 'should we warm up', 'Does she have to check', 'should a beginner practice'],
  vocabGaps: ['helmet', 'stretch', 'membership', 'focus', 'safety', 'advice'],
  order: [
    { wrong: ['You', 'stand up', 'should', 'and stretch', 'every hour'], right: ['You', 'should', 'stand up', 'and stretch', 'every hour'], rule: 'A', end: '.' },
    { wrong: ['Beginners', 'have', 'don’t', 'to buy', 'expensive equipment'], right: ['Beginners', 'don’t', 'have', 'to buy', 'expensive equipment'], rule: 'B', end: '.' },
    { wrong: ['You', 'wear headphones', 'mustn’t', 'in heavy traffic'], right: ['You', 'mustn’t', 'wear headphones', 'in heavy traffic'], rule: 'B', end: '.' },
    { wrong: ['Do', 'have', 'riders', 'to wear', 'a bright helmet'], right: ['Do', 'riders', 'have', 'to wear', 'a bright helmet'], rule: 'B', end: '?' },
  ],
} as const;

const DAY7_EXERCISES = {
  match: ['creative', 'community', 'relaxing', 'skill', 'measure', 'handmade'],
  tf: [false, true, true, true, false],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    'I enjoy working with simple wooden tools.',
    'Elena hopes to grow sweet peppers this spring.',
    'We avoid rushing when we measure wood.',
    'Kenji promised to build a desk stand for his sister.',
    'Do you mind waiting five minutes for the paint to dry?',
    'She suggested starting with easy herbs.',
  ],
  verbForm: ['planting', 'to learn', 'practicing', 'to teach', 'buying', 'to build'],
  questions: ['doing', 'to join', 'to learn', 'getting', 'painting'],
  vocabGaps: ['measure', 'community', 'relaxing', 'handmade', 'creative', 'hobby'],
  order: [
    { wrong: ['Elena', 'enjoys', 'really', 'planting', 'fresh herbs', 'in the garden'], right: ['Elena', 'really', 'enjoys', 'planting', 'fresh herbs', 'in the garden'], rule: 'A', end: '.' },
    { wrong: ['Kenji', 'to build', 'decided', 'a wooden shelf', 'for his home'], right: ['Kenji', 'decided', 'to build', 'a wooden shelf', 'for his home'], rule: 'B', end: '.' },
    { wrong: ['I', 'mind', 'don’t', 'getting', 'soil', 'on my hands'], right: ['I', 'don’t', 'mind', 'getting', 'soil', 'on my hands'], rule: 'A', end: '.' },
    { wrong: ['What skill', 'like', 'would you', 'to learn', 'this year'], right: ['What skill', 'would you', 'like', 'to learn', 'this year'], rule: 'B', end: '?' },
  ],
} as const;

const DAY8_EXERCISES = {
  match: ['suddenly', 'flashlight', 'neighbor', 'stranger', 'shelter', 'grateful'],
  tf: [false, true, true, false, true],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 1, rule: 'A' },
  ] as const,
  rewrite: [
    'We were waiting for the storm to pass.',
    'Amina was closing her bookstore when thunder shook the street.',
    'I was listening to music when my umbrella broke.',
    "They weren't carrying a flashlight in the dark.",
    'While Mateo was running to the bus shelter, a stranger waved.',
    'We were drinking hot chocolate and talking on the porch.',
  ],
  verbForm: ['was closing', 'went out', 'were looking', 'broke', 'were waiting', 'were drinking'],
  questions: ['doing', 'Was Amina working', 'walking', 'were the customers doing', 'running'],
  vocabGaps: ['flashlight', 'suddenly', 'neighbor', 'shelter', 'stranger', 'grateful'],
  order: [
    { wrong: ['Amina', 'the power', 'was closing', 'her bookstore', 'when', 'went out'], right: ['Amina', 'was closing', 'her bookstore', 'when', 'the power', 'went out'], rule: 'B', end: '.' },
    { wrong: ['While', 'were waiting', 'we', 'a neighbor', 'brought', 'hot tea'], right: ['While', 'we', 'were waiting', 'a neighbor', 'brought', 'hot tea'], rule: 'A', end: '.' },
    { wrong: ['Mateo', 'home', 'was walking', 'and', 'listening', 'to music'], right: ['Mateo', 'was walking', 'home', 'and', 'listening', 'to music'], rule: 'A', end: '.' },
    { wrong: ['What', 'doing', 'were you', 'when', 'the lights', 'went out'], right: ['What', 'were you', 'doing', 'when', 'the lights', 'went out'], rule: 'A', end: '?' },
  ],
} as const;

const DAY9_EXERCISES = {
  match: ['forecast', 'backpack', 'daylight', 'backup', 'volunteer', 'remind'],
  tf: [true, false, true, false, true],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    'If the sky stays clear, we will leave at seven.',
    'If you check the speakers twice, the sound will work.',
    'Chloe will share an extra bottle if anyone forgets water.',
    "If Tariq doesn't remind the team, they will forget the banner.",
    "The concert won't stop if rain starts in the afternoon.",
    "If we don't pack a light layer, we will feel cold on the trail.",
  ],
  verbForm: ['looks', 'will set up', 'gets', "won't fail", 'forgets', 'will have'],
  questions: ['will you do', 'starts', 'stays', 'will set up', 'packs'],
  vocabGaps: ['forecast', 'backpack', 'daylight', 'backup', 'volunteer', 'remind'],
  order: [
    { wrong: ['If', 'stays clear,', 'the sky', 'we will leave', 'at seven'], right: ['If', 'the sky', 'stays clear,', 'we will leave', 'at seven'], rule: 'A', end: '.' },
    { wrong: ['We will use', 'if', 'our backup plan', 'a storm', 'rolls in'], right: ['We will use', 'our backup plan', 'if', 'a storm', 'rolls in'], rule: 'B', end: '.' },
    { wrong: ['If', 'starts,', 'rain', 'we will move', 'into the hall'], right: ['If', 'rain', 'starts,', 'we will move', 'into the hall'], rule: 'A', end: '.' },
    { wrong: ['What', 'if', 'will you do', 'anyone', 'forgets water'], right: ['What', 'will you do', 'if', 'anyone', 'forgets water'], rule: 'B', end: '?' },
  ],
} as const;

const DAY10_EXERCISES = {
  match: ['settle in', 'familiar', 'cozy', 'colleague', 'deliver', 'repair'],
  tf: [true, false, true, false, true],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'B' },
  ] as const,
  rewrite: [
    'Grace has lived in Madison for four years.',
    'Omar has worked at the hotel since 2021.',
    'I have known many of my customers for a long time.',
    "We haven't planted the spring flowers yet.",
    'Have you seen the famous city landmarks yet?',
    'Grace has owned her cozy flower shop since April 2023.',
  ],
  verbForm: ['has lived', 'since', 'have just delivered', 'for', 'has already painted', 'yet'],
  questions: ['has Grace lived', 'has Omar worked', 'Has Grace cleaned', 'yet', 'have you known'],
  vocabGaps: ['settle in', 'cozy', 'colleague', 'deliver', 'repair', 'celebrate'],
  order: [
    { wrong: ['I', 'in Madison', 'have lived', 'for four years'], right: ['I', 'have lived', 'in Madison', 'for four years'], rule: 'A', end: '.' },
    { wrong: ['We', 'already', 'have', 'painted', 'the front lobby'], right: ['We', 'have', 'already', 'painted', 'the front lobby'], rule: 'B', end: '.' },
    { wrong: ['Omar', 'at this hotel', 'has worked', 'since 2021'], right: ['Omar', 'has worked', 'at this hotel', 'since 2021'], rule: 'A', end: '.' },
    { wrong: ['Have', 'yet', 'you', 'visited', 'every square'], right: ['Have', 'you', 'visited', 'every square', 'yet'], rule: 'B', end: '?' },
  ],
} as const;

const DAY11_EXERCISES = {
  match: ['ingredient', 'portion', 'flavor', 'snack', 'container', 'budget'],
  tf: [true, false, true, false, true],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    'Yuki never buys too many snacks at the store.',
    'Please add a little salt to the vegetable broth.',
    'This simple soup feels warm enough on a cold evening.',
    'Many people cook too much pasta for dinner.',
    'Rafael keeps a few glass containers on the table.',
    'How much money does a little planning save?',
  ],
  verbForm: ['a few', 'a little', 'too much', 'any', 'too many', 'big enough'],
  questions: ['How many', 'How much', 'any', 'enough containers', 'warm enough'],
  vocabGaps: ['ingredient', 'portion', 'flavor', 'waste', 'container', 'budget'],
  order: [
    { wrong: ['Yuki', 'a few', 'picks up', 'fresh vegetables', 'and a little oil'], right: ['Yuki', 'picks up', 'a few', 'fresh vegetables', 'and a little oil'], rule: 'A', end: '.' },
    { wrong: ['I', 'too many', 'never buy', 'snacks', 'at the market'], right: ['I', 'never buy', 'too many', 'snacks', 'at the market'], rule: 'B', end: '.' },
    { wrong: ['There', 'enough food', 'is always', 'left', 'for lunch'], right: ['There', 'is always', 'enough food', 'left', 'for lunch'], rule: 'B', end: '.' },
    { wrong: ['How many', 'should', 'portions', 'we', 'cook'], right: ['How many', 'portions', 'should', 'we', 'cook'], rule: 'A', end: '?' },
  ],
} as const;

const DAY12_EXERCISES = {
  match: ['mentor', 'encourage', 'reliable', 'generous', 'gather', 'belong'],
  tf: [true, false, true, false, true],
  mc: [1, 0],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
  ] as const,
  rewrite: [
    'Rosa is a generous mentor who encourages young students.',
    'It is a bright corner studio which has tall windows.',
    'This is the small river park where families meet regularly.',
    'Camila has a reliable friend who listens carefully.',
    'There is an old wooden bench which looks across the water.',
    'That is the quiet seat where I write my best stories.',
  ],
  verbForm: ['who', 'where', 'which', 'who', 'where', 'which'],
  questions: ['who', 'where', 'which', 'where', 'who'],
  vocabGaps: ['mentor', 'encourage', 'trust', 'reliable', 'gather', 'belong'],
  order: [
    { wrong: ['Rosa is', 'who', 'a generous mentor', 'encourages students'], right: ['Rosa is', 'a generous mentor', 'who', 'encourages students'], rule: 'A', end: '.' },
    { wrong: ['This is', 'where', 'the sunny studio', 'we gather', 'every Tuesday'], right: ['This is', 'the sunny studio', 'where', 'we gather', 'every Tuesday'], rule: 'B', end: '.' },
    { wrong: ['It is', 'which', 'a bright room', 'has tall windows'], right: ['It is', 'a bright room', 'which', 'has tall windows'], rule: 'A', end: '.' },
    { wrong: ['Do you know', 'where', 'a quiet park', 'families meet', 'regularly'], right: ['Do you know', 'a quiet park', 'where', 'families meet', 'regularly'], rule: 'B', end: '?' },
  ],
} as const;

const DAY13_EXERCISES = {
  match: ['childhood', 'handwritten', 'borrow', 'collect', 'tradition', 'patient'],
  tf: [false, true, true, false, true],
  mc: [0, 1],
  notice: ['A', 'B', 'A', 'B'] as const,
  pick: [
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    "My family didn't use to have fast internet at home.",
    'Now I usually listen to digital playlists at work.',
    'Did you use to keep a paper diary in your childhood?',
    'Last winter, Tessa mailed her cousin one holiday card.',
    'Every Saturday, we used to walk to the corner bookstore.',
    "My friends didn't use to stream songs online.",
  ],
  verbForm: ['used to borrow', "didn't use to have", 'usually messages', 'mailed', 'used to spend', 'bought'],
  questions: ['did you use to walk', 'Did your family use to have', 'did Mateo use to collect', 'do you usually listen', 'Did you use to keep'],
  vocabGaps: ['childhood', 'handwritten', 'borrow', 'collect', 'tradition', 'patient'],
  order: [
    { wrong: ['used to', 'My brother and I', 'borrow books', 'every Saturday'], right: ['My brother and I', 'used to', 'borrow books', 'every Saturday'], rule: 'A', end: '.' },
    { wrong: ['didn’t use to', 'My family', 'fast internet', 'have'], right: ['My family', 'didn’t use to', 'have', 'fast internet'], rule: 'A', end: '.' },
    { wrong: ['Did you', 'collect', 'use to', 'vinyl records'], right: ['Did you', 'use to', 'collect', 'vinyl records'], rule: 'A', end: '?' },
    { wrong: ['usually', 'Today I', 'digital playlists', 'listen to'], right: ['Today I', 'usually', 'listen to', 'digital playlists'], rule: 'B', end: '.' },
  ],
} as const;

const DAY14_EXERCISES = {
  match: ['clue', 'uncertain', 'delay', 'empty', 'locked', 'confirm'],
  tf: [true, false, true, false, true],
  mc: [1, 0],
  notice: ['A', 'B', 'B', 'A'] as const,
  pick: [
    { answer: 1, rule: 'B' },
    { answer: 0, rule: 'A' },
    { answer: 0, rule: 'B' },
    { answer: 1, rule: 'A' },
    { answer: 0, rule: 'A' },
  ] as const,
  rewrite: [
    "The boarding gate is locked, so the early ferry can't be here yet.",
    'My train connection might leave without me in this fog.',
    'The crew could open a second boat in ten minutes.',
    'I may not reach my desk before nine today.',
    'The scarf is still warm, so the student must be nearby.',
    "They can't be far away from the main gallery yet.",
  ],
  verbForm: ['must be', "can't be", 'might leave', 'may not reach', 'must be', 'could return'],
  questions: ['might', 'could', "can't be", 'must be', 'might'],
  vocabGaps: ['clue', 'uncertain', 'delay', 'empty', 'locked', 'confirm'],
  order: [
    { wrong: ['must be', 'There', 'a weather delay', 'in this fog'], right: ['There', 'must be', 'a weather delay', 'in this fog'], rule: 'B', end: '.' },
    { wrong: ['can’t be', 'The early boat', 'at the dock', 'yet'], right: ['The early boat', 'can’t be', 'at the dock', 'yet'], rule: 'B', end: '.' },
    { wrong: ['might', 'My train', 'without me', 'leave'], right: ['My train', 'might', 'leave', 'without me'], rule: 'A', end: '.' },
    { wrong: ['could', 'The visitor', 'before closing time', 'return'], right: ['The visitor', 'could', 'return', 'before closing time'], rule: 'A', end: '.' },
  ],
} as const;

async function maybeShot(page: Page, name: string, fullPage = false): Promise<void> {
  const dir = process.env.FF_QA_SHOT_DIR;
  if (!dir) return;
  await page.screenshot({ path: join(dir, `${name}.png`), fullPage });
}

async function attachAuditGuards(page: Page, opts: AuditGuardOptions = {}): Promise<AuditGuard> {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedResponses: string[] = [];

  await page.addInitScript(() => {
    const w = window as unknown as { __ffCspViolations?: string[] };
    w.__ffCspViolations = [];
    document.addEventListener('securitypolicyviolation', (ev) => {
      w.__ffCspViolations?.push(`${ev.violatedDirective}: ${ev.blockedURI}`);
    });
  });

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (opts.allowConsoleError?.(text)) return;
    consoleErrors.push(text);
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  page.on('response', (res) => {
    const status = res.status();
    if (status < 400) return;
    const url = res.url();
    if (opts.allowHttpError?.(url, status)) return;
    failedResponses.push(`${status} ${url}`);
  });

  return {
    consoleErrors,
    pageErrors,
    failedResponses,
    async assertClean() {
      const cspViolations = await page.evaluate(() => {
        const w = window as unknown as { __ffCspViolations?: string[] };
        return w.__ffCspViolations ?? [];
      });
      expect(consoleErrors, `Console errors detected: ${consoleErrors.join(' | ')}`).toEqual([]);
      expect(pageErrors, `Uncaught page errors detected: ${pageErrors.join(' | ')}`).toEqual([]);
      expect(cspViolations, `CSP violations detected: ${cspViolations.join(' | ')}`).toEqual([]);
      expect(failedResponses, `Unexpected HTTP >=400 responses: ${failedResponses.join(' | ')}`).toEqual([]);
    },
  };
}

function parseClockSeconds(mmss: string): number {
  const m = mmss.trim().match(/^(\d+):(\d{2})$/);
  if (!m) return -1;
  return Number(m[1]) * 60 + Number(m[2]);
}

function parseAudioTime(text: string): { elapsed: number; total: number } {
  const parts = text.split('/').map((s) => s.trim());
  if (parts.length !== 2) return { elapsed: -1, total: -1 };
  return { elapsed: parseClockSeconds(parts[0]!), total: parseClockSeconds(parts[1]!) };
}

async function selectLearner(page: Page, displayName: string): Promise<void> {
  await page.goto('/');
  await expect(page.getByTestId('saved-profiles-section')).toBeVisible();
  const card = page.getByTestId('saved-profile-card').filter({ hasText: displayName }).first();
  await expect(card).toBeVisible();
  await card.getByTestId('select-saved-profile').click();
  await expect(page.getByTestId('dashboard-page')).toBeVisible();
}

async function mockEvaluateLocalFallback(page: Page): Promise<void> {
  await page.route('**/api/ai/evaluate', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        source: 'local',
        offlineReason: 'ai_error',
        score: 75,
        rubric: { task: 4, grammar: 3, vocabulary: 4, mechanics: 4 },
        summary: 'Offline check completed.',
        corrections: [],
        improvedVersion: '',
      }),
    }),
  );
}

/**
 * Exhaustive QA Audit Suite for FluentForge.
 * Note: playwright.config.ts enforces `workers: 1` and `fullyParallel: false`, so tests run
 * strictly sequentially in declaration order while allowing every subsystem audit to run even
 * if an earlier defect probe fails.
 */
test.describe('FluentForge Exhaustive QA Audit', () => {
  test('01. Onboarding validation, topics + custom topic, & Key Setup (Show/Hide, invalid format, test-failed, success)', async ({ page }) => {
    const guard = await attachAuditGuards(page, {
      allowHttpError: (url, status) => url.includes('/api/settings/api-key') && status === 400,
      allowConsoleError: (text) => text.includes('status of 400'),
    });

    await page.goto('/');
    await expect(page.getByTestId('onboarding-form')).toBeVisible();
    await expect(page.getByTestId('level-card-pre-int-to-int')).toContainText('Selected · Ready Now');
    await expect(page.getByTestId('level-card-kids')).toContainText('Planned Next');
    await maybeShot(page, '01-onboarding');

    // Validation: whitespace-only name bypasses native required and triggers in-app validation error
    await page.getByTestId('onboarding-name').fill('   ');
    await page.getByTestId('onboarding-submit').click();
    await expect(page.locator('.ff-banner-error')).toContainText('Please enter your name');

    // Toggle curated topics & add a custom topic
    const topicsBox = page.getByTestId('onboarding-topics');
    await expect(topicsBox).toContainText('Science & Space');
    await topicsBox.getByRole('button', { name: 'Science & Space' }).click();
    await expect(topicsBox.getByRole('button', { name: 'Science & Space' })).toHaveClass(/active/);

    await page.getByTestId('onboarding-custom-topic').fill('Chess');
    await page.getByRole('button', { name: 'Add Topic' }).click();
    await expect(topicsBox.getByRole('button', { name: 'Chess' })).toHaveClass(/active/);
    await expect(page.getByTestId('onboarding-custom-topic')).toHaveValue('');

    // Complete onboarding as Alex
    await page.getByTestId('onboarding-name').fill('Alex');
    await page.getByTestId('onboarding-city').fill('Berlin');
    await page.getByTestId('onboarding-job').fill('Speak comfortably while traveling');
    await page.getByTestId('onboarding-submit').click();

    // KEY-01 Gate
    await expect(page.getByTestId('key-setup-page')).toBeVisible();
    await expect(page.getByTestId('key-setup-page')).toContainText('Alex, connect your free AI coach');
    await expect(page.getByTestId('key-setup-save')).toBeDisabled();

    // Show / Hide toggle on Key Setup
    const keyInput = page.getByTestId('key-setup-input');
    await expect(keyInput).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Show' }).click();
    await expect(keyInput).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Hide' }).click();
    await expect(keyInput).toHaveAttribute('type', 'password');

    // Invalid key format (<16 chars) -> 400 error banner
    await keyInput.fill('short-bad-key');
    await expect(page.getByTestId('key-setup-save')).toBeEnabled();
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-error')).toBeVisible();
    await expect(page.getByTestId('key-setup-error')).toContainText('Invalid API key format');
    await maybeShot(page, '02-key-setup-error');

    // Valid-format key that fails live test -> key-setup-test-failed banner
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: false, message: 'API key not valid (mocked test failure).' }),
      }),
    );
    await keyInput.fill('ff-qa-rejected-mock-key-000001');
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-test-failed')).toBeVisible();
    await expect(page.getByTestId('key-setup-test-failed')).toContainText('API key not valid (mocked test failure).');
    await maybeShot(page, '03-key-setup-test-failed');

    // QA Defect Probe: After a FAILED key test, check whether /api/quota wrongly flipped aiMode to 'online'
    const quotaAfterFailedTest = await page.evaluate(async () => {
      const r = await fetch('/api/quota');
      return (await r.json()) as { aiMode: string };
    });
    expect
      .soft(
        quotaAfterFailedTest.aiMode,
        'DEFECT [KEY-01]: KeySetupPage persists an unverified key before testing it, so /api/quota reports aiMode="online" after a failed key test and a refresh bypasses KeySetupPage.',
      )
      .toBe('offline');

    // Valid-format key that passes live test -> key-setup-success -> Continue to my course
    await page.unroute('**/api/settings/api-key/test');
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: true,
          message: 'Connected to gemini-4-hydrogen.',
          model: 'gemini-4-hydrogen',
          reply: 'Hi Alex! Ready to practice?',
        }),
      }),
    );
    await keyInput.fill('ff-qa-valid-mock-key-000002');
    await page.getByTestId('key-setup-save').click();
    await expect(page.getByTestId('key-setup-success')).toBeVisible();
    await expect(page.getByTestId('key-setup-success')).toContainText('Hi Alex! Ready to practice?');
    await page.getByTestId('key-setup-continue').click();

    // Course Home verification + dashboard links
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('day1-card')).toContainText('Early Bird or Night Owl?');
    await expect(page.getByTestId('day2-card')).toContainText('A Trip That Changed Plans');
    await expect(page.getByTestId('day3-card')).toContainText('A Fresh Start Next Month');
    await expect(page.getByTestId('dashboard-topics')).toContainText('Science & Space');
    await expect(page.getByTestId('dashboard-topics')).toContainText('Chess');
    await expect(page.getByTestId('ai-status-pill')).toContainText('AI Coach Ready');
    await expect(page.getByTestId('active-learner-pill')).toContainText('Alex');
    await maybeShot(page, '04-dashboard');

    // Verify top-bar AI status pill navigates to Settings and dashboard profile link navigates to Profile
    await page.getByTestId('ai-status-pill').click();
    await expect(page.getByTestId('settings-page')).toBeVisible();
    await page.getByTestId('nav-course').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await page.getByTestId('dashboard-profile-link').click();
    await expect(page.getByTestId('profile-page')).toBeVisible();
    await page.getByTestId('nav-course').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    await guard.assertClean();
  });

  test('02. Day 1 Audio Controls (real duration, Play/Pause/Resume/Speed-while-playing/Restart/Stop) & all 10 vocab Listen buttons', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');
    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-1');

    // Wait for real non-zero total duration in audio-time (NOT 0:00 / 0:00)
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 1 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    const initialTime = parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '');
    expect(initialTime.elapsed).toBe(0);
    expect(initialTime.total).toBeGreaterThan(30);
    await expect(page.getByTestId('audio-stop')).toBeDisabled();

    // Show reading text so we can also verify active paragraph highlight during playback
    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toBeVisible();

    // Play -> verify Pause label, Stop enabled, paragraph 0 highlighted, and elapsed advances
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    await expect(page.getByTestId('audio-stop')).toBeEnabled();
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').first()).toHaveClass(/playing/);

    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').elapsed, {
        timeout: 5000,
        message: 'Day 1 audio elapsed time did not advance during playback',
      })
      .toBeGreaterThan(0);

    // Pause -> verify Resume label and elapsed freezes
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Resume');
    const pausedAt = parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').elapsed;
    await page.waitForTimeout(1100);
    const stillPausedAt = parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').elapsed;
    expect(stillPausedAt).toBe(pausedAt);

    // Resume -> verify Pause label
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');

    // Speed controls WHILE PLAYING: ALL 5 speeds (0.5x, 0.85x, 1x, 1.2x, 1.5x) keep playback active!
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      expect
        .soft(
          await page.getByTestId('audio-play').textContent(),
          `DEFECT [TextAudioPlayer Day 1]: Clicking ${speed}x speed while playing stopped audio.`,
        )
        .toContain('Pause');
      expect
        .soft(
          await page.getByTestId('audio-stop').isEnabled(),
          `DEFECT [TextAudioPlayer Day 1]: Clicking ${speed}x speed while playing disabled Stop button.`,
        )
        .toBe(true);
    }

    // Click-to-seek directly on the timeline bar (jump to ~70% -> Speaker 2 Leo Brooks)
    const seekInput = page.getByTestId('audio-seek');
    const seekBox = await seekInput.boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    const afterSeek = parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '');
    expect(afterSeek.elapsed).toBeGreaterThan(Math.floor(afterSeek.total * 0.55));
    await expect(page.getByTestId('audio-play')).toContainText('Pause');

    // Quick speaker jump chip (Maya Torres)
    await page.getByTestId('audio-chapter-1').click();
    await expect(page.getByTestId('audio-chapter-1')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(1)).toHaveClass(/playing/);
    await maybeShot(page, '04b-day1-audio-seek');

    // Start again -> plays from start with Pause label & Stop enabled
    await page.getByTestId('audio-restart').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    await expect(page.getByTestId('audio-stop')).toBeEnabled();

    // Single-sound guard: clicking word-audio-0 while text audio is playing must pause text audio
    const vocabResponses: { url: string; status: number }[] = [];
    page.on('response', (res) => {
      if (res.url().includes('/audio/day1/v')) {
        vocabResponses.push({ url: res.url(), status: res.status() });
      }
    });

    await page.getByTestId('word-audio-0').click();
    await expect(page.getByTestId('audio-play')).toContainText('Resume');

    // Stop text audio cleanly
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');
    await expect(page.getByTestId('audio-stop')).toBeDisabled();
    const afterStop = parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '');
    expect(afterStop.elapsed).toBe(0);
    expect(afterStop.total).toBeGreaterThan(30);

    // Test ALL 10 vocabulary Listen buttons (word-audio-0..9) on Day 1
    for (let i = 0; i < 10; i++) {
      const btn = page.getByTestId(`word-audio-${i}`);
      await expect(btn).toBeVisible();
      await expect(btn).toBeEnabled();
      await btn.click();
      await page.waitForTimeout(180);
      await expect(btn).toBeEnabled();
    }

    // Rapid back-to-back clicks to detect unhandled AbortError promise rejections in useWordAudio
    await page.getByTestId('word-audio-0').click();
    await page.getByTestId('word-audio-1').click();
    await page.getByTestId('word-audio-2').click();
    await page.waitForTimeout(300);

    expect(vocabResponses.length, 'Expected Day 1 vocab audio requests to fire').toBeGreaterThanOrEqual(10);
    for (const vr of vocabResponses) {
      expect([200, 206, 304]).toContain(vr.status);
    }

    await guard.assertClean();
  });

  test('03. Day 1 Complete Walkthrough — ALL sections 1-5, ALL exercises A-F (wrong & right), AI Work, Banner, & Reload Persistence', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await mockEvaluateLocalFallback(page);
    await selectLearner(page, 'Alex');
    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-1');

    // Sticky nav buttons work
    await page.getByTestId('nav-section-3').click();
    await expect(page.getByTestId('nav-section-3')).toHaveClass(/current/);
    await page.getByTestId('nav-section-1').click();
    await expect(page.getByTestId('nav-section-1')).toHaveClass(/current/);

    // --- Section 1: Vocabulary ---
    await page.getByTestId('word-save-0').click();
    await expect(page.getByTestId('word-save-0')).toContainText('In Word Notebook');
    await expect(page.getByTestId('word-save-0')).toBeDisabled();

    await page.getByTestId('word-save-4').click();
    await expect(page.getByTestId('word-save-4')).toContainText('In Word Notebook');
    await expect(page.getByTestId('word-save-4')).toBeDisabled();

    // Match B: tap meaning before word -> warning
    await page.getByTestId('match-meaning-early bird').click();
    await expect(page.getByTestId('section-1')).toContainText('Tap a word on the left first.');

    // Match B: wrong meaning -> feedback
    await page.getByTestId('match-word-early bird').click();
    await page.getByTestId('match-meaning-night owl').click();
    await expect(page.getByTestId('section-1')).toContainText('Not quite. Try another meaning.');

    // Match ALL 6 pairs right
    for (const w of DAY1_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
      await expect(page.getByTestId(`match-meaning-${w}`)).toBeDisabled();
    }
    await expect(page.getByTestId('section-1')).toContainText('All 6 matched. Nice work!');
    await page.getByTestId('finish-1').click();
    await expect(page.getByTestId('finish-1')).toContainText('Done');
    await expect(page.getByTestId('nav-section-1')).toHaveClass(/done/);

    // --- Section 2: Listen & Read ---
    if (await page.getByTestId('reading-text').isVisible()) {
      await page.getByTestId('toggle-text').click();
      await expect(page.getByTestId('reading-text')).toBeHidden();
    }
    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Maya Torres');
    await expect(page.getByTestId('reading-text')).toContainText('Leo Brooks');
    await expect(page.getByTestId('reading-text')).toContainText('Helpful words:');

    // All 5 True/False: wrong then right
    for (let i = 0; i < DAY1_EXERCISES.tf.length; i++) {
      const right = DAY1_EXERCISES.tf[i]!;
      const wrongBtn = page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`);
      const rightBtn = page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`);
      await wrongBtn.click();
      await expect(wrongBtn).toHaveClass(/wrong/);
      await rightBtn.click();
      await expect(rightBtn).toHaveClass(/right/);
    }

    // All 2 Multiple Choice: wrong then right
    for (let i = 0; i < DAY1_EXERCISES.mc.length; i++) {
      const rightIdx = DAY1_EXERCISES.mc[i]!;
      const wrongIdx = rightIdx === 0 ? 1 : 0;
      await page.getByTestId(`mc-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${wrongIdx}`)).toHaveClass(/wrong/);
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();
    await expect(page.getByTestId('finish-2')).toContainText('Done');

    // --- Section 3: Grammar ---
    await expect(page.getByTestId('section-3')).toContainText('always');
    await expect(page.getByTestId('section-3')).toContainText('never');

    await page.getByTestId('highlight-adverbs').click();
    await expect(page.getByTestId('highlight-adverbs')).toContainText('Remove highlights');
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(5);
    await page.getByTestId('highlight-adverbs').click();
    await expect(page.getByTestId('highlight-adverbs')).toContainText('Highlight adverbs in the text');
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBe(0);

    for (let i = 0; i < DAY1_EXERCISES.notice.length; i++) {
      const rightRule = DAY1_EXERCISES.notice[i]!;
      const wrongRule = rightRule === 'A' ? 'B' : 'A';
      await page.getByTestId(`notice-${i}-${wrongRule}`).click();
      await expect(page.getByTestId(`notice-${i}-${wrongRule}`)).toHaveClass(/wrong/);
      await page.getByTestId(`notice-${i}-${rightRule}`).click();
      await expect(page.getByTestId(`notice-${i}-${rightRule}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();
    await expect(page.getByTestId('finish-3')).toContainText('Done');

    // --- Section 4: Exercises A-F (EVERY item wrong AND right) ---
    for (let i = 0; i < DAY1_EXERCISES.pick.length; i++) {
      const item = DAY1_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`pick-${i}-${wrongIdx}`)).toHaveClass(/wrong/);
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
      await expect(page.getByTestId(`pick-${i}-${item.answer}`)).toHaveClass(/right/);
    }

    // B: Rewrite (ALL 6 items — wrong -> 0/6, right -> 6/6)
    for (let i = 0; i < DAY1_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill('Completely wrong sentence here.');
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('0 / 6 correct');
    for (let i = 0; i < DAY1_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY1_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    // C: Verb Form (ALL 6 items — wrong -> 0/6, right -> 6/6)
    for (let i = 0; i < DAY1_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill('wrong verb');
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('0 / 6 correct');
    for (let i = 0; i < DAY1_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY1_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    // D: Questions (ALL 5 items — wrong -> 0/5, right -> 5/5)
    for (let i = 0; i < DAY1_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill('wrong question');
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('0 / 5 correct');
    for (let i = 0; i < DAY1_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY1_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    // E: Vocab Gaps (ALL 6 items — wrong -> 0/6, right -> 6/6)
    for (let i = 0; i < DAY1_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill('wrongword');
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('0 / 6 correct');
    for (let i = 0; i < DAY1_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY1_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    // F: Put the words in order (ALL 4 items — wrong + chip removal + keyboard duplicate probe + right)
    for (let i = 0; i < DAY1_EXERCISES.order.length; i++) {
      const item = DAY1_EXERCISES.order[i]!;
      for (const w of item.wrong) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
      await expect(page.getByTestId(`order-box-${i}`)).toContainText(item.end);
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);

      // QA Defect Probe on item 0: prove whether keyboard Enter on a `.used` chip inserts a duplicate word
      if (i === 0) {
        const usedChip = page.getByTestId(`order-0-${item.wrong[0]}`);
        const countBefore = await page.getByTestId('order-box-0').locator('button.ffl-chip.on').count();
        await usedChip.focus();
        await page.keyboard.press('Enter');
        const countAfter = await page.getByTestId('order-box-0').locator('button.ffl-chip.on').count();
        expect
          .soft(
            countAfter,
            'DEFECT [Exercise F A11y]: Used word-order chip is missing HTML `disabled` (only CSS pointer-events:none); pressing Enter on a focused used chip duplicated the word into order-box-0!',
          )
          .toBe(countBefore);
      }

      // Remove every placed chip by clicking inside order-box
      const boxChips = page.getByTestId(`order-box-${i}`).locator('button.ffl-chip.on');
      while ((await boxChips.count()) > 0) {
        await boxChips.first().click();
      }
      await expect(page.getByTestId(`order-box-${i}`)).toContainText('Your sentence appears here');

      for (const w of item.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
      await expect(page.getByTestId(`order-box-${i}`)).toContainText(item.right[item.right.length - 1]!);
    }
    await page.getByTestId('finish-4').click();
    await expect(page.getByTestId('finish-4')).toContainText('Done');

    // --- Section 5: Spoken Goal-Driven AI Coach Interview ---
    await expect(page.getByTestId('lesson-interview')).toBeVisible();
    await expect(page.getByTestId('interview-topic')).toContainText('Your Daily Routine & Energy');
    await expect(page.getByTestId('interview-msg-coach').first()).toContainText('early bird or a night owl');

    // Opening neural voice clip plays cleanly
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByRole('button', { name: 'Need a phrase?' }).click();
    await expect(page.getByTestId('section-5')).toContainText('rarely stay up late');
    await page.getByRole('button', { name: 'Need a phrase?' }).click();

    await page.getByRole('button', { name: 'Show an example' }).click();
    await expect(page.getByTestId('section-5')).toContainText('I usually wake up at 8:30');
    await page.getByRole('button', { name: 'Show an example' }).click();

    await expect(page.getByTestId('interview-send')).toBeDisabled();

    // Turn 1: deliberate adverb mistake ("I always am") -> correction + suggestion, interview stays open
    await page.getByTestId('interview-input').fill("I'm a night owl, and I always am sleepy when I wake up early.");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('I am always', { timeout: 25000 });
    await expect(page.getByTestId('interview-suggestion').first()).toBeVisible();
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');
    await expect(page.getByTestId('interview-complete-card')).toHaveCount(0);

    // Turn 2: adds more frequency adverbs + vocabulary
    await page.getByTestId('interview-input').fill('I usually stay up late reading science articles, and I rarely set an alarm on weekends.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-turns')).toContainText('2 / 3', { timeout: 25000 });
    await maybeShot(page, '05a-day1-interview-active');

    // Turn 3: satisfies all Day 1 metrics -> AI closes cleanly with "See you in Day 2!" & auto-completes Section 5
    await page.getByTestId('interview-input').fill('I often take a short walk because it gives me energy, and I never take a nap.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 2!');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 1 complete');
    await expect(page.getByTestId('day-complete-banner')).toContainText('saved 2 words');
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });
    await maybeShot(page, '05-day1-complete');

    // --- Reload Persistence Check ---
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 1');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day1-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-1').click();

    await expect(page.getByTestId('word-save-0')).toBeDisabled();
    await expect(page.getByTestId('word-save-4')).toBeDisabled();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('I am rarely late for class.');
    await expect(page.getByTestId('typed-vf-5')).toHaveValue('rarely goes');
    await expect(page.getByTestId('typed-q-4')).toHaveValue('do your parents visit');
    await expect(page.getByTestId('typed-e2-5')).toHaveValue('energy');
    await expect(page.getByTestId('order-box-3')).toContainText('stays up late');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 2!');
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();

    await guard.assertClean();
  });

  test('04. Day 2 Audio Controls (real duration, Play/Pause/Resume/Speed-while-playing/Restart/Stop) & all 10 vocab Listen buttons', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');
    await page.getByTestId('open-day-2').click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-2');

    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 2 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await expect(page.getByTestId('audio-stop')).toBeDisabled();
    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Hannah Kim');

    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    await expect(page.getByTestId('audio-stop')).toBeEnabled();
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').first()).toHaveClass(/playing/);

    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').elapsed, {
        timeout: 5000,
        message: 'Day 2 audio elapsed time did not advance during playback',
      })
      .toBeGreaterThan(0);

    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Resume');
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');

    // Speed controls WHILE PLAYING: all 5 speeds (0.5x..1.5x)
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      expect
        .soft(
          await page.getByTestId('audio-play').textContent(),
          `DEFECT [TextAudioPlayer Day 2]: Clicking ${speed}x speed while playing stopped audio.`,
        )
        .toContain('Pause');
    }

    // Click-to-seek directly to Speaker 2 (Marco Silva) on Day 2
    const seekInput = page.getByTestId('audio-seek');
    const seekBox = await seekInput.boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    const afterSeek = parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '');
    expect(afterSeek.elapsed).toBeGreaterThan(Math.floor(afterSeek.total * 0.55));
    await expect(page.getByTestId('audio-play')).toContainText('Pause');

    // Restart & Stop
    await page.getByTestId('audio-restart').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    await expect(page.getByTestId('audio-stop')).toBeEnabled();

    const vocabResponses: { url: string; status: number }[] = [];
    page.on('response', (res) => {
      if (res.url().includes('/audio/day2/v')) {
        vocabResponses.push({ url: res.url(), status: res.status() });
      }
    });

    await page.getByTestId('word-audio-0').click();
    await expect(page.getByTestId('audio-play')).toContainText('Resume');

    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');
    await expect(page.getByTestId('audio-stop')).toBeDisabled();

    // All 10 Day 2 vocabulary Listen buttons (word-audio-0..9)
    for (let i = 0; i < 10; i++) {
      const btn = page.getByTestId(`word-audio-${i}`);
      await expect(btn).toBeVisible();
      await expect(btn).toBeEnabled();
      await btn.click();
      await page.waitForTimeout(180);
      await expect(btn).toBeEnabled();
    }

    expect(vocabResponses.length, 'Expected Day 2 vocab audio requests to fire').toBeGreaterThanOrEqual(10);
    for (const vr of vocabResponses) {
      expect([200, 206, 304]).toContain(vr.status);
    }

    await guard.assertClean();
  });

  test('05. Day 2 Complete Walkthrough — ALL sections 1-5, Timeline SVG, ALL exercises A-F (wrong & right), AI Work, & Reload Persistence', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await mockEvaluateLocalFallback(page);
    await selectLearner(page, 'Alex');

    // Open Day 2 via Day 1's completion banner link ("Continue to Day 2")
    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 2' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-2');

    // --- Section 1: Vocabulary ---
    await page.getByTestId('word-save-0').click();
    await expect(page.getByTestId('word-save-0')).toContainText('In Word Notebook');
    await page.getByTestId('word-save-9').click();
    await expect(page.getByTestId('word-save-9')).toContainText('In Word Notebook');

    await page.getByTestId('match-meaning-cancel').click();
    await expect(page.getByTestId('section-1')).toContainText('Tap a word on the left first.');
    await page.getByTestId('match-word-cancel').click();
    await page.getByTestId('match-meaning-passenger').click();
    await expect(page.getByTestId('section-1')).toContainText('Not quite. Try another meaning.');

    for (const w of DAY2_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await expect(page.getByTestId('section-1')).toContainText('All 6 matched. Nice work!');
    await page.getByTestId('finish-1').click();
    await expect(page.getByTestId('finish-1')).toContainText('Done');

    // --- Section 2: Listen & Read ---
    if (!(await page.getByTestId('reading-text').isVisible())) {
      await page.getByTestId('toggle-text').click();
    }
    await expect(page.getByTestId('reading-text')).toContainText('Hannah Kim');
    await expect(page.getByTestId('reading-text')).toContainText('Marco Silva');
    await expect(page.getByTestId('reading-text')).toContainText('airline');

    for (let i = 0; i < DAY2_EXERCISES.tf.length; i++) {
      const right = DAY2_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`)).toHaveClass(/wrong/);
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }

    for (let i = 0; i < DAY2_EXERCISES.mc.length; i++) {
      const rightIdx = DAY2_EXERCISES.mc[i]!;
      const wrongIdx = rightIdx === 0 ? 1 : 0;
      await page.getByTestId(`mc-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${wrongIdx}`)).toHaveClass(/wrong/);
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();
    await expect(page.getByTestId('finish-2')).toContainText('Done');

    // --- Section 3: Grammar ---
    await expect(page.getByTestId('past-timeline-diagram')).toBeVisible();
    await expect(page.getByTestId('past-timeline-diagram')).toContainText('Finished Past');
    await expect(page.getByTestId('past-timeline-diagram')).toContainText('drove');
    await maybeShot(page, '06-day2-grammar');

    await page.getByTestId('highlight-adverbs').click();
    await expect(page.getByTestId('highlight-adverbs')).toContainText('Remove highlights');
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(10);
    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBe(0);

    for (let i = 0; i < DAY2_EXERCISES.notice.length; i++) {
      const rightRule = DAY2_EXERCISES.notice[i]!;
      const wrongRule = rightRule === 'A' ? 'B' : 'A';
      await page.getByTestId(`notice-${i}-${wrongRule}`).click();
      await expect(page.getByTestId(`notice-${i}-${wrongRule}`)).toHaveClass(/wrong/);
      await page.getByTestId(`notice-${i}-${rightRule}`).click();
      await expect(page.getByTestId(`notice-${i}-${rightRule}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();
    await expect(page.getByTestId('finish-3')).toContainText('Done');

    // --- Section 4: Exercises A-F ---
    for (let i = 0; i < DAY2_EXERCISES.pick.length; i++) {
      const item = DAY2_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`pick-${i}-${wrongIdx}`)).toHaveClass(/wrong/);
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
      await expect(page.getByTestId(`pick-${i}-${item.answer}`)).toHaveClass(/right/);
    }

    for (let i = 0; i < DAY2_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill("We didn't went anywhere.");
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('0 / 6 correct');
    for (let i = 0; i < DAY2_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY2_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY2_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill('goed');
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('0 / 6 correct');
    for (let i = 0; i < DAY2_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY2_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY2_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill('did went');
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('0 / 5 correct');
    for (let i = 0; i < DAY2_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY2_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY2_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill('nope');
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('0 / 6 correct');
    for (let i = 0; i < DAY2_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY2_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY2_EXERCISES.order.length; i++) {
      const item = DAY2_EXERCISES.order[i]!;
      for (const w of item.wrong) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
      await expect(page.getByTestId(`order-box-${i}`)).toContainText(item.end);
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);

      const boxChips = page.getByTestId(`order-box-${i}`).locator('button.ffl-chip.on');
      while ((await boxChips.count()) > 0) {
        await boxChips.first().click();
      }
      await expect(page.getByTestId(`order-box-${i}`)).toContainText('Your sentence appears here');

      for (const w of item.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
      await expect(page.getByTestId(`order-box-${i}`)).toContainText(item.right[item.right.length - 1]!);
    }
    await page.getByTestId('finish-4').click();
    await expect(page.getByTestId('finish-4')).toContainText('Done');

    // --- Section 5: Spoken Goal-Driven AI Coach Interview (Day 2 Past Simple) ---
    await expect(page.getByTestId('interview-topic')).toContainText('A Time Your Plans Changed');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByRole('button', { name: 'Need a phrase?' }).click();
    await expect(page.getByTestId('section-5')).toContainText('booked a flight');
    await page.getByRole('button', { name: 'Show an example' }).click();
    await expect(page.getByTestId('section-5')).toContainText('booked a flight to visit a friend');

    // Turn 0 (short lowercase answer "nothing"): coach MUST reply and MUST NOT emit capitalization corrections!
    await page.getByTestId('interview-input').fill('nothing');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(2, { timeout: 25000 });
    await expect(page.getByTestId('interview-correction')).toHaveCount(0);

    // Turn 1 (all lowercase + irregular mistake "meeted"): coach MUST reply, catch "meeted" -> "met", and NOT nitpick lowercase letters!
    await page.getByTestId('interview-input').fill('last summer i booked a flight to boston, and i meeted a passenger at the gate');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(3, { timeout: 25000 });
    await expect(page.getByTestId('interview-correction').first()).toContainText('met');
    await expect(page.getByTestId('interview-correction').first()).not.toContainText('capital letter');
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    // Turn 2: negative mistake ("didn't went") caught inline + satisfies didn't requirement
    await page.getByTestId('interview-input').fill("The airline canceled our flight, so we didn't went on schedule and felt disappointed.");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').nth(1)).toContainText("didn't go", { timeout: 25000 });
    await expect(page.getByTestId('metric-grammar')).toContainText('didn’t ✓');

    // Turn 3: completes all goals -> closes cleanly with "See you in Day 3!"
    await page.getByTestId('interview-input').fill('We decided to rent a car for a fun road trip, and we made great memories together.');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 3!');
    await maybeShot(page, '06b-day2-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 2 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 3' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 2');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day2-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-2').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue("The roads weren't empty.");
    await expect(page.getByTestId('typed-vf-4')).toHaveValue("didn't want");
    await expect(page.getByTestId('typed-q-4')).toHaveValue('Did you enjoy');
    await expect(page.getByTestId('typed-e2-5')).toHaveValue('disappointed');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 3!');
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();

    await guard.assertClean();
  });

  test('05b. Day 3 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Future Plans SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Open Day 3 via Day 2's completion banner link ("Continue to Day 3")
    await page.getByTestId('open-day-2').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 3' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-3');

    // Wait for real non-zero total duration on Day 3 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 3 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Clara Novak');
    await expect(page.getByTestId('reading-text')).toContainText('David Okafor');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 3 vocabulary words + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY3_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY3_EXERCISES.tf.length; i++) {
      const right = DAY3_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY3_EXERCISES.mc.length; i++) {
      const rightIdx = DAY3_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Future Plans vs Arrangements SVG diagram + highlight + Notice
    await expect(page.getByTestId('future-compare-diagram')).toBeVisible();
    await expect(page.getByTestId('future-compare-diagram')).toContainText('Personal Plan');
    await expect(page.getByTestId('future-compare-diagram')).toContainText('Fixed Arrangement');
    await page.locator('[data-testid="section-3"]').scrollIntoViewIfNeeded();
    await maybeShot(page, '06c-day3-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(6);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY3_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY3_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY3_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY3_EXERCISES.pick.length; i++) {
      const item = DAY3_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY3_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY3_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY3_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY3_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY3_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY3_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY3_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY3_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY3_EXERCISES.order.length; i++) {
      for (const w of DAY3_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 3 Future Plans)
    await expect(page.getByTestId('interview-topic')).toContainText('Your Plans & Goals for Next Month');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill("next month i'm going to packing my books and save money in a quiet neighborhood");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('going to pack', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill("on saturday evening i'm meeting my sister, and we're inviting two friends over");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('-ing plan ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill("i'm going to sign up for a class next week, and i'm really looking forward to reaching my goal");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 4!');
    await maybeShot(page, '06d-day3-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 3 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 4' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 3');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day3-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-3').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue("The first weeks aren't going to be easy.");
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05c. Day 4 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Comparison Ladder SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Open Day 4 via Day 3's completion banner link ("Continue to Day 4")
    await page.getByTestId('open-day-3').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 4' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-4');

    // Wait for real non-zero total duration on Day 4 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 4 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Sofia Morales');
    await expect(page.getByTestId('reading-text')).toContainText('Ben Carter');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 4 vocabulary words + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY4_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY4_EXERCISES.tf.length; i++) {
      const right = DAY4_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY4_EXERCISES.mc.length; i++) {
      const rightIdx = DAY4_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Comparison Ladder SVG diagram + highlight + Notice
    await expect(page.getByTestId('compare-ladder-diagram')).toBeVisible();
    await expect(page.getByTestId('compare-ladder-diagram')).toContainText('Rule A · Comparative');
    await expect(page.getByTestId('compare-ladder-diagram')).toContainText('Rule B · Superlative');
    await page.getByTestId('compare-ladder-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06e-day4-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(8);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY4_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY4_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY4_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY4_EXERCISES.pick.length; i++) {
      const item = DAY4_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY4_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY4_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY4_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY4_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY4_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY4_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY4_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY4_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY4_EXERCISES.order.length; i++) {
      for (const w of DAY4_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 4 Comparatives & Superlatives)
    await expect(page.getByTestId('interview-topic')).toContainText('Comparing Two Places You Know');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('my coastal town is more quieter then downtown, and it is more affordable');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('quieter', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('the local park by the sea has the best atmosphere and the most peaceful scenery');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('superlative ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill('my daily commute is shorter too, even though downtown is livelier at night');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 5!');
    await maybeShot(page, '06f-day4-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 4 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 5' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 4');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day4-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-4').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('This park is more peaceful than the main street.');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05d. Day 5 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Experience Bridge SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Open Day 5 via Day 4's completion banner link ("Continue to Day 5")
    await page.getByTestId('open-day-4').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 5' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-5');

    // Wait for real non-zero total duration on Day 5 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 5 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Nadia Benali');
    await expect(page.getByTestId('reading-text')).toContainText('Lucas Meyer');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 5 vocabulary words + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY5_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY5_EXERCISES.tf.length; i++) {
      const right = DAY5_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY5_EXERCISES.mc.length; i++) {
      const rightIdx = DAY5_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Experience Bridge SVG diagram + highlight + Notice
    await expect(page.getByTestId('experience-bridge-diagram')).toBeVisible();
    await expect(page.getByTestId('experience-bridge-diagram')).toContainText('Life Up to NOW');
    await expect(page.getByTestId('experience-bridge-diagram')).toContainText('Exact Past Time');
    await page.getByTestId('experience-bridge-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06g-day5-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(7);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY5_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY5_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY5_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY5_EXERCISES.pick.length; i++) {
      const item = DAY5_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY5_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY5_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY5_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY5_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY5_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY5_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY5_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY5_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY5_EXERCISES.order.length; i++) {
      for (const w of DAY5_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 5 Present Perfect)
    await expect(page.getByTestId('interview-topic')).toContainText('Memorable Experiences & Trying New Things');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('i have ate a spicy dish from a new recipe, and i have traveled abroad once');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('have eaten', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('i have never performed on a stage because i get nervous');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('ever/never ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill('i have taken on a hard challenge before, and it was an unforgettable experience that made me proud');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 6!');
    await maybeShot(page, '06h-day5-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 5 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 6' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 5');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day5-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-5').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('He has taken many photos on his trips.');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05e. Day 6 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Modal Scale SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Open Day 6 via Day 5's completion banner link ("Continue to Day 6")
    await page.getByTestId('open-day-5').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 6' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-6');

    // Wait for real non-zero total duration on Day 6 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 6 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Priya Patel');
    await expect(page.getByTestId('reading-text')).toContainText('Tomasz Kowalski');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 6 vocabulary words + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY6_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY6_EXERCISES.tf.length; i++) {
      const right = DAY6_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY6_EXERCISES.mc.length; i++) {
      const rightIdx = DAY6_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Modal Strength Scale SVG diagram + highlight + Notice
    await expect(page.getByTestId('modal-scale-diagram')).toBeVisible();
    await expect(page.getByTestId('modal-scale-diagram')).toContainText('Rule A · Advice');
    await expect(page.getByTestId('modal-scale-diagram')).toContainText('Rule B · Optional');
    await expect(page.getByTestId('modal-scale-diagram')).toContainText('Rule B · Forbidden');
    await page.getByTestId('modal-scale-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06i-day6-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(7);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY6_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY6_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY6_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY6_EXERCISES.pick.length; i++) {
      const item = DAY6_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY6_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY6_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY6_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY6_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY6_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY6_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY6_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY6_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY6_EXERCISES.order.length; i++) {
      for (const w of DAY6_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 6 Modals of Advice & Obligation)
    await expect(page.getByTestId('interview-topic')).toContainText('Healthy Habits, Focus & Everyday Rules');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('you should to stretch every hour for clear focus, and you should drink water');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('should stretch', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill("he have to wear a helmet for safety, and beginners don't have to buy expensive equipment");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('advice & rules ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill("everyone mustn't wear headphones in heavy traffic, and you should warm up first to stay active");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 7!');
    await maybeShot(page, '06j-day6-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 6 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 7' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 6');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day6-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-6').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue("You shouldn't forget your helmet.");
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05f. Day 7 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Verb Patterns SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Open Day 7 via Day 6's completion banner link ("Continue to Day 7")
    await page.getByTestId('open-day-6').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 7' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-7');

    // Wait for real non-zero total duration on Day 7 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 7 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Elena Rossi');
    await expect(page.getByTestId('reading-text')).toContainText('Kenji Sato');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 7 vocabulary words + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY7_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY7_EXERCISES.tf.length; i++) {
      const right = DAY7_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY7_EXERCISES.mc.length; i++) {
      const rightIdx = DAY7_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Verb Patterns Organizer SVG diagram + highlight + Notice
    await expect(page.getByTestId('verb-patterns-diagram')).toBeVisible();
    await expect(page.getByTestId('verb-patterns-diagram')).toContainText('Rule A · Verb + -ing');
    await expect(page.getByTestId('verb-patterns-diagram')).toContainText('Rule B · Verb + to + base verb');
    await expect(page.getByTestId('verb-patterns-diagram')).toContainText('Watch out — common mix-ups');
    await page.getByTestId('verb-patterns-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06k-day7-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(12);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY7_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY7_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY7_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY7_EXERCISES.pick.length; i++) {
      const item = DAY7_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY7_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY7_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY7_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY7_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY7_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY7_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY7_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY7_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY7_EXERCISES.order.length; i++) {
      for (const w of DAY7_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 7 Verb Patterns)
    await expect(page.getByTestId('interview-topic')).toContainText('Creative Hobbies & Skills You Want to Learn');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('i enjoy to work on a creative hobby, and i avoid rushing when i paint');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('enjoy working', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('last spring i decided joining a community garden, and i hope to grow fresh herbs');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('-ing & to ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill('next year i would like to learn how to build handmade wooden gifts with simple tools');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 8!');
    await maybeShot(page, '06l-day7-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 7 complete');
    await expect(page.getByTestId('open-week-1-quiz-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 8' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 7');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day7-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-7').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('She suggested starting with easy herbs.');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05g. Day 8 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Past Interruption SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Verify Week 2 group renders on Course Home with Day 8 card
    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day8-card')).toContainText('When the Lights Went Out');

    // Open Day 8 via Day 7's completion banner link ("Continue to Day 8")
    await page.getByTestId('open-day-7').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 8' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-8');

    // Wait for real non-zero total duration on Day 8 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 8 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Amina Diallo');
    await expect(page.getByTestId('reading-text')).toContainText('Mateo Vargas');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 8 vocabulary words + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY8_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY8_EXERCISES.tf.length; i++) {
      const right = DAY8_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY8_EXERCISES.mc.length; i++) {
      const rightIdx = DAY8_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Past Interruption SVG diagram + highlight + Notice
    await expect(page.getByTestId('past-interruption-diagram')).toBeVisible();
    await expect(page.getByTestId('past-interruption-diagram')).toContainText('Rule A · Longer Background Action');
    await expect(page.getByTestId('past-interruption-diagram')).toContainText('while + Past Continuous');
    await expect(page.getByTestId('past-interruption-diagram')).toContainText('when + Past Simple');
    await page.getByTestId('past-interruption-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06m-day8-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(8);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY8_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY8_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY8_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY8_EXERCISES.pick.length; i++) {
      const item = DAY8_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY8_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY8_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY8_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY8_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY8_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY8_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY8_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY8_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY8_EXERCISES.order.length; i++) {
      for (const w of DAY8_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 8 Past Continuous vs. Past Simple)
    await expect(page.getByTestId('interview-topic')).toContainText('An Unexpected Moment & What You Were Doing');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('last august i was walk home from work and a storm suddenly started');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('was walking', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('while we was waiting under a bus shelter cold rain was falling hard and a kind stranger offered me an umbrella');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('when/while ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill('later a neighbor was sharing hot tea by candle light and everyone was laughing—i felt so grateful');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 9!');
    await maybeShot(page, '06n-day8-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 8 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 9' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 8');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day8-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-8').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('We were drinking hot chocolate and talking on the porch.');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05h. Day 9 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, First Conditional SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Verify Week 2 group renders on Course Home with Day 9 card
    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day9-card')).toContainText('If the Weather Holds');

    // Open Day 9 via Day 8's completion banner link ("Continue to Day 9")
    await page.getByTestId('open-day-8').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 9' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-9');

    // Wait for real non-zero total duration on Day 9 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 9 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Chloe Bennett');
    await expect(page.getByTestId('reading-text')).toContainText('Tariq Mansour');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 9 vocabulary words ("forecast" + "organize") + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY9_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY9_EXERCISES.tf.length; i++) {
      const right = DAY9_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY9_EXERCISES.mc.length; i++) {
      const rightIdx = DAY9_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: First Conditional SVG diagram + highlight + Notice
    await expect(page.getByTestId('first-conditional-diagram')).toBeVisible();
    await expect(page.getByTestId('first-conditional-diagram')).toContainText('Rule A · Condition (If + Present Simple)');
    await expect(page.getByTestId('first-conditional-diagram')).toContainText('Rule B · Result');
    await expect(page.getByTestId('first-conditional-diagram')).toContainText('Flipped · No comma');
    await page.getByTestId('first-conditional-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06o-day9-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(8);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY9_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY9_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY9_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY9_EXERCISES.pick.length; i++) {
      const item = DAY9_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY9_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY9_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY9_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY9_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY9_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY9_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY9_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY9_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY9_EXERCISES.order.length; i++) {
      for (const w of DAY9_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 9 First Conditional)
    await expect(page.getByTestId('interview-topic')).toContainText('Weekend Plans, Choices & Backup Plans');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('this saturday i will to pack my backpack with water and sunscreen so i will enjoy the canyon trail');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('will pack', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('if it will rain in the afternoon, we will use our backup plan and visit the nature center');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').nth(1)).toContainText('if it rains', { timeout: 25000 });
    await expect(page.getByTestId('metric-grammar')).toContainText('if-clause ✓');

    await page.getByTestId('interview-input').fill('i will remind my friends to check the forecast early so we will get plenty of cool daylight');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 10!');
    await maybeShot(page, '06p-day9-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 9 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 10' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 9');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day9-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-9').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue("If we don't pack a light layer, we will feel cold on the trail.");
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05i. Day 10 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Present Perfect Time SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Verify Week 2 group renders on Course Home with Day 10 card
    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day10-card')).toContainText('Settled In, Still Exploring');

    // Open Day 10 via Day 9's completion banner link ("Continue to Day 10")
    await page.getByTestId('open-day-9').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 10' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-10');

    // Wait for real non-zero total duration on Day 10 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 10 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Grace Chen');
    await expect(page.getByTestId('reading-text')).toContainText('Omar Haddad');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 10 vocabulary words ("settle in" + "celebrate") + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY10_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY10_EXERCISES.tf.length; i++) {
      const right = DAY10_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY10_EXERCISES.mc.length; i++) {
      const rightIdx = DAY10_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Present Perfect Time SVG diagram + highlight + Notice
    await expect(page.getByTestId('present-perfect-time-diagram')).toBeVisible();
    await expect(page.getByTestId('present-perfect-time-diagram')).toContainText('Rule A · FOR + Length of Time');
    await expect(page.getByTestId('present-perfect-time-diagram')).toContainText('Rule A · SINCE + Starting Point');
    await expect(page.getByTestId('present-perfect-time-diagram')).toContainText('Rule B · Recent Updates & Checklists');
    await page.getByTestId('present-perfect-time-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06q-day10-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(8);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY10_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY10_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY10_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY10_EXERCISES.pick.length; i++) {
      const item = DAY10_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY10_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY10_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY10_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY10_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY10_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY10_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY10_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY10_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY10_EXERCISES.order.length; i++) {
      for (const w of DAY10_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 10 Present Perfect: for/since & just/already/yet)
    await expect(page.getByTestId('interview-topic')).toContainText('Your City, Your Work & Recent Progress');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('i have lived in madison since four years, and my cozy street feels very familiar now');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('for four years', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('i have worked with my colleagues for 2021 and have lived here for four years, and we have already improved our website');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').nth(1)).toContainText('since 2021', { timeout: 25000 });
    await expect(page.getByTestId('metric-grammar')).toContainText('for/since & yet ✓');

    await page.getByTestId('interview-input').fill("we have just delivered an order to a customer, and i haven't seen every landmark yet");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 11!');
    await maybeShot(page, '06r-day10-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 10 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 11' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 10');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day10-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-10').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('Grace has owned her cozy flower shop since April 2023.');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05j. Day 11 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Quantifiers Scale SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Verify Week 2 group renders on Course Home with Day 11 card
    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day11-card')).toContainText('Just Enough on the Table');

    // Open Day 11 via Day 10's completion banner link ("Continue to Day 11")
    await page.getByTestId('open-day-10').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 11' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-11');

    // Wait for real non-zero total duration on Day 11 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 11 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Yuki Takahashi');
    await expect(page.getByTestId('reading-text')).toContainText('Rafael Gomes');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 11 vocabulary words ("ingredient" + "budget") + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY11_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY11_EXERCISES.tf.length; i++) {
      const right = DAY11_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY11_EXERCISES.mc.length; i++) {
      const rightIdx = DAY11_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Quantifiers Scale SVG diagram + highlight + Notice
    await expect(page.getByTestId('quantifiers-scale-diagram')).toBeVisible();
    await expect(page.getByTestId('quantifiers-scale-diagram')).toContainText('Rule A · Countable Plural');
    await expect(page.getByTestId('quantifiers-scale-diagram')).toContainText('Rule A · Uncountable');
    await expect(page.getByTestId('quantifiers-scale-diagram')).toContainText('enough + NOUN');
    await expect(page.getByTestId('quantifiers-scale-diagram')).toContainText('ADJECTIVE + enough');
    await page.getByTestId('quantifiers-scale-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06s-day11-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(10);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY11_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY11_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY11_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY11_EXERCISES.pick.length; i++) {
      const item = DAY11_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY11_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY11_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY11_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY11_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY11_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY11_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY11_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY11_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY11_EXERCISES.order.length; i++) {
      for (const w of DAY11_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 11 Countable/Uncountable & Quantifiers)
    await expect(page.getByTestId('interview-topic')).toContainText('Grocery Shopping, Meals & Smart Portions');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('i usually buy a few fresh vegetables and too much snacks when i shop for groceries');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('too many snacks', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('i add a few salt to the soup, and the bowl is warm enough for two portions with enough food left');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').nth(1)).toContainText('a little salt', { timeout: 25000 });
    await expect(page.getByTestId('metric-grammar')).toContainText('too/enough ✓');

    await page.getByTestId('interview-input').fill('we keep a few clean glass containers so we do not waste any ingredients and stay on budget');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 12!');
    await maybeShot(page, '06t-day11-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 11 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 12' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 11');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day11-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-11').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('How much money does a little planning save?');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05k. Day 12 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Relative Clauses SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Verify Week 2 group renders on Course Home with Day 12 card
    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day12-card')).toContainText('People & Places That Matter');

    // Open Day 12 via Day 11's completion banner link ("Continue to Day 12")
    await page.getByTestId('open-day-11').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 12' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-12');

    // Wait for real non-zero total duration on Day 12 audio
    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 12 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Camila Duarte');
    await expect(page.getByTestId('reading-text')).toContainText('Samuel Mensah');

    // Audio controls: Play -> 5 speeds -> click-to-seek -> Stop
    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 12 vocabulary words ("mentor" + "belong") + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY12_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY12_EXERCISES.tf.length; i++) {
      const right = DAY12_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY12_EXERCISES.mc.length; i++) {
      const rightIdx = DAY12_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Defining Relative Clauses SVG diagram + highlight + Notice
    await expect(page.getByTestId('relative-clauses-diagram')).toBeVisible();
    await expect(page.getByTestId('relative-clauses-diagram')).toContainText('Rule A · People');
    await expect(page.getByTestId('relative-clauses-diagram')).toContainText('Rule A · Things');
    await expect(page.getByTestId('relative-clauses-diagram')).toContainText('Rule B · Places');
    await expect(page.getByTestId('relative-clauses-diagram')).toContainText('Quick Place Test');
    await page.getByTestId('relative-clauses-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06u-day12-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(10);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY12_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY12_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY12_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY12_EXERCISES.pick.length; i++) {
      const item = DAY12_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY12_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY12_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY12_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY12_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY12_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY12_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY12_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY12_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY12_EXERCISES.order.length; i++) {
      for (const w of DAY12_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 12 Defining Relative Clauses)
    await expect(page.getByTestId('interview-topic')).toContainText('People Who Support You & Places Where You Belong');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill('my older sister is a generous mentor which always encourages me, and she is a reliable friend who listens carefully');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText('mentor who', { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('there is a bright corner studio where has tall windows and a quiet park where we gather regularly');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').nth(1)).toContainText('studio which has', { timeout: 25000 });
    await expect(page.getByTestId('metric-grammar')).toContainText('who/which & where ✓');

    await page.getByTestId('interview-input').fill('i admire neighbors who truly support everyone and places that bring our city together where i belong');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 13!');
    await maybeShot(page, '06v-day12-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 12 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 13' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 12');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day12-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-12').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue('That is the quiet seat where I write my best stories.');
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05l. Day 13 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Past Habits SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day13-card')).toContainText('How Things Used to Be');

    // Open Day 13 via Day 12's completion banner link ("Continue to Day 13")
    await page.getByTestId('open-day-12').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 13' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-13');

    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 13 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Tessa Lindholm');
    await expect(page.getByTestId('reading-text')).toContainText('Mateo Alvarez');

    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 13 vocabulary words ("childhood" + "digital") + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY13_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY13_EXERCISES.tf.length; i++) {
      const right = DAY13_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY13_EXERCISES.mc.length; i++) {
      const rightIdx = DAY13_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Past Habits SVG diagram + highlight + Notice
    await expect(page.getByTestId('past-habits-diagram')).toBeVisible();
    await expect(page.getByTestId('past-habits-diagram')).toContainText('Rule A · Past Habits');
    await expect(page.getByTestId('past-habits-diagram')).toContainText('Rule B · Do NOT Use');
    await page.getByTestId('past-habits-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06w-day13-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(8);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY13_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY13_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY13_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY13_EXERCISES.pick.length; i++) {
      const item = DAY13_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY13_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY13_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY13_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY13_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY13_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY13_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY13_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY13_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY13_EXERCISES.order.length; i++) {
      for (const w of DAY13_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 13 Past Habits)
    await expect(page.getByTestId('interview-topic')).toContainText('How Your Daily Life Used to Be vs. Today');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill("during my childhood my family didn't used to have fast internet, and i used to borrow books from the library");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText("didn't use to", { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('now i use to stream digital playlists, though we didn’t use to stream songs online back then');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').nth(1)).toContainText('now i usually', { timeout: 25000 });
    await expect(page.getByTestId('metric-grammar')).toContainText('used to & contrast ✓');

    await page.getByTestId('interview-input').fill('i also used to keep a paper diary and send handwritten letters, which was a patient tradition');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you in Day 14!');
    await maybeShot(page, '06x-day13-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 13 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 14' })).toBeVisible();
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 13');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day13-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-13').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue("My friends didn't use to stream songs online.");
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('05m. Day 14 Audio (5 speeds, click-to-seek, 10 vocab clips) & Complete Walkthrough (Sections 1-5, Possibility & Deduction SVG, Exercises A-F, AI Interview & Reload)', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    await expect(page.getByTestId('week-2-group')).toBeVisible();
    await expect(page.getByTestId('day14-card')).toContainText('What Might Happen Next');

    // Open Day 14 via Day 13's completion banner link ("Continue to Day 14")
    await page.getByTestId('open-day-13').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByRole('link', { name: 'Continue to Day 14' }).click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-14');

    await expect
      .poll(async () => parseAudioTime((await page.getByTestId('audio-time').textContent()) ?? '').total, {
        timeout: 10000,
        message: 'Day 14 audio-time never loaded a non-zero total duration',
      })
      .toBeGreaterThan(30);

    await page.getByTestId('toggle-text').click();
    await expect(page.getByTestId('reading-text')).toContainText('Nora Sato');
    await expect(page.getByTestId('reading-text')).toContainText('Daniel Okafor');

    await page.getByTestId('audio-play').click();
    await expect(page.getByTestId('audio-play')).toContainText('Pause');
    for (const speed of ['0.5', '0.85', '1.2', '1.5', '1']) {
      await page.getByTestId(`audio-speed-${speed}`).click();
      await expect(page.getByTestId(`audio-speed-${speed}`)).toHaveClass(/on/);
      await expect(page.getByTestId('audio-play')).toContainText('Pause');
    }
    const seekBox = await page.getByTestId('audio-seek').boundingBox();
    expect(seekBox).toBeTruthy();
    await page.mouse.click(seekBox!.x + seekBox!.width * 0.72, seekBox!.y + seekBox!.height / 2);
    await expect(page.getByTestId('audio-chapter-2')).toHaveClass(/on/);
    await expect(page.locator('[data-testid="reading-text"] .ffl-para').nth(2)).toHaveClass(/playing/);
    await page.getByTestId('audio-stop').click();
    await expect(page.getByTestId('audio-play')).toContainText('Play');

    // Save 2 Day 14 vocabulary words ("clue" + "confirm") + match all 6 pairs
    await page.getByTestId('word-save-0').click();
    await page.getByTestId('word-save-9').click();
    for (const w of DAY14_EXERCISES.match) {
      await page.getByTestId(`match-word-${w}`).click();
      await page.getByTestId(`match-meaning-${w}`).click();
      await expect(page.getByTestId(`match-word-${w}`)).toBeDisabled();
    }
    await page.getByTestId('finish-1').click();

    // Listen & Read T/F + MC
    for (let i = 0; i < DAY14_EXERCISES.tf.length; i++) {
      const right = DAY14_EXERCISES.tf[i]!;
      await page.getByTestId(`tf-${i}-${!right ? 'true' : 'false'}`).click();
      await page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`).click();
      await expect(page.getByTestId(`tf-${i}-${right ? 'true' : 'false'}`)).toHaveClass(/right/);
    }
    for (let i = 0; i < DAY14_EXERCISES.mc.length; i++) {
      const rightIdx = DAY14_EXERCISES.mc[i]!;
      await page.getByTestId(`mc-${i}-${rightIdx}`).click();
      await expect(page.getByTestId(`mc-${i}-${rightIdx}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-2').click();

    // Section 3: Possibility & Deduction SVG diagram + highlight + Notice
    await expect(page.getByTestId('possibility-deduction-diagram')).toBeVisible();
    await expect(page.getByTestId('possibility-deduction-diagram')).toContainText('0% Impossible');
    await expect(page.getByTestId('possibility-deduction-diagram')).toContainText('~50% Possible');
    await expect(page.getByTestId('possibility-deduction-diagram')).toContainText('95% Almost Sure');
    await page.getByTestId('possibility-deduction-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '06y-day14-grammar');

    await page.getByTestId('highlight-adverbs').click();
    expect(await page.locator('[data-testid="reading-text"] mark.ffl-adv').count()).toBeGreaterThan(7);
    await page.getByTestId('highlight-adverbs').click();

    for (let i = 0; i < DAY14_EXERCISES.notice.length; i++) {
      await page.getByTestId(`notice-${i}-${DAY14_EXERCISES.notice[i]!}`).click();
      await expect(page.getByTestId(`notice-${i}-${DAY14_EXERCISES.notice[i]!}`)).toHaveClass(/right/);
    }
    await page.getByTestId('finish-3').click();

    // Section 4: Exercises A-F
    for (let i = 0; i < DAY14_EXERCISES.pick.length; i++) {
      const item = DAY14_EXERCISES.pick[i]!;
      const wrongIdx = item.answer === 0 ? 1 : 0;
      await page.getByTestId(`pick-${i}-${wrongIdx}`).click();
      await expect(page.getByTestId(`rule-${item.rule}`)).toHaveClass(/flag/);
      await page.getByTestId(`pick-${i}-${item.answer}`).click();
    }
    for (let i = 0; i < DAY14_EXERCISES.rewrite.length; i++) {
      await page.getByTestId(`typed-rw-${i}`).fill(DAY14_EXERCISES.rewrite[i]!);
    }
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY14_EXERCISES.verbForm.length; i++) {
      await page.getByTestId(`typed-vf-${i}`).fill(DAY14_EXERCISES.verbForm[i]!);
    }
    await page.getByTestId('check-vf').click();
    await expect(page.getByTestId('score-vf')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY14_EXERCISES.questions.length; i++) {
      await page.getByTestId(`typed-q-${i}`).fill(DAY14_EXERCISES.questions[i]!);
    }
    await page.getByTestId('check-q').click();
    await expect(page.getByTestId('score-q')).toHaveText('5 / 5 correct');

    for (let i = 0; i < DAY14_EXERCISES.vocabGaps.length; i++) {
      await page.getByTestId(`typed-e2-${i}`).fill(DAY14_EXERCISES.vocabGaps[i]!);
    }
    await page.getByTestId('check-e2').click();
    await expect(page.getByTestId('score-e2')).toHaveText('6 / 6 correct');

    for (let i = 0; i < DAY14_EXERCISES.order.length; i++) {
      for (const w of DAY14_EXERCISES.order[i]!.right) {
        await page.getByTestId(`order-${i}-${w}`).click();
      }
    }
    await page.getByTestId('finish-4').click();

    // Section 5: Spoken Goal-Driven AI Coach Interview (Day 14 Modals of Possibility & Deduction)
    await expect(page.getByTestId('interview-topic')).toContainText('Reading Everyday Clues & Guessing What Might Happen');
    await page.getByTestId('interview-listen-0').click();
    await page.waitForTimeout(200);
    await page.getByTestId('interview-listen-0').click();

    await page.getByTestId('interview-input').fill("the room is empty and locked so they mustn't be open yet, and the owner might leave a clue soon");
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('interview-correction').first()).toContainText("can't be", { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');

    await page.getByTestId('interview-input').fill('there must be a sudden delivery delay, so the cafe could open in ten minutes once they confirm');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-grammar')).toContainText('might & must/can’t ✓', { timeout: 25000 });

    await page.getByTestId('interview-input').fill('when schedules feel uncertain, i guess we may not arrive early and they can’t be ready yet');
    await page.getByTestId('interview-send').click();
    await expect(page.getByTestId('metric-goal-met')).toBeVisible({ timeout: 25000 });
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();
    await expect(page.getByTestId('interview-feed')).toContainText('See you next lesson!');
    await maybeShot(page, '06z-day14-interview-complete');

    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await expect(page.getByTestId('day-complete-banner')).toContainText('Day 14 complete');
    await expect(page.getByTestId('day-complete-banner').getByRole('link', { name: 'Continue to Day 15' })).toHaveCount(0);
    await expect(page.getByTestId('save-status')).toContainText('Saved on this laptop', { timeout: 5000 });

    // Reload persistence check
    await page.reload();
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Day 14');
    await expect(page.getByTestId('saved-profile-progress')).toContainText('Finished');
    await page.getByTestId('select-saved-profile').first().click();
    await expect(page.getByTestId('day14-card')).toContainText('5 of 5 sections done');
    await page.getByTestId('open-day-14').click();
    await expect(page.getByTestId('typed-rw-5')).toHaveValue("They can't be far away from the main gallery yet.");
    await expect(page.getByTestId('interview-complete-card')).toBeVisible();

    await guard.assertClean();
  });

  test('06. Profile (/profile) — active-learner-pill, ALL 5 radar vertices, ALL 3 bar filters, SVG Journey links (no session reset!), & Word Notebook', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);
    await selectLearner(page, 'Alex');

    // Open Profile via top-right user pill
    await page.getByTestId('active-learner-pill').click();
    await expect(page.getByTestId('profile-page')).toBeVisible();
    await expect(page.getByTestId('profile-mastery-ring')).toContainText('100%');
    await expect(page.getByTestId('metric-sections')).toContainText('70 / 70');
    await expect(page.getByTestId('metric-accuracy')).toHaveText('100%');
    await expect(page.getByTestId('metric-words')).toHaveText('28');

    const answeredText = (await page.getByTestId('metric-answered').textContent()) ?? '0';
    expect(Number(answeredText.trim())).toBeGreaterThanOrEqual(630);

    // Click ALL 5 radar chart vertices and verify radar-detail updates for each
    const radar = page.getByTestId('profile-radar-chart');
    const detail = page.getByTestId('radar-detail');
    const radarExpectations: [string, string][] = [
      ['Vocab', 'Vocabulary'],
      ['Read', 'Listen & Read'],
      ['Grammar', 'Grammar'],
      ['Practice', 'Exercises'],
      ['AI Coach', 'AI Coach'],
    ];
    for (const [shortLabel, fullLabel] of radarExpectations) {
      await radar.locator('svg g', { hasText: shortLabel }).first().click();
      await expect(detail).toContainText(fullLabel);
      await expect(detail).toContainText('%');
    }

    // Click ALL 3 bar chart filters and verify SVG bar counts update
    const barChart = page.getByTestId('profile-bar-chart');
    await page.getByTestId('chart-filter-day-1').click();
    await expect(page.getByTestId('chart-filter-day-1')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-2').click();
    await expect(page.getByTestId('chart-filter-day-2')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-3').click();
    await expect(page.getByTestId('chart-filter-day-3')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-4').click();
    await expect(page.getByTestId('chart-filter-day-4')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-5').click();
    await expect(page.getByTestId('chart-filter-day-5')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-6').click();
    await expect(page.getByTestId('chart-filter-day-6')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-7').click();
    await expect(page.getByTestId('chart-filter-day-7')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-8').click();
    await expect(page.getByTestId('chart-filter-day-8')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-9').click();
    await expect(page.getByTestId('chart-filter-day-9')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-10').click();
    await expect(page.getByTestId('chart-filter-day-10')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-11').click();
    await expect(page.getByTestId('chart-filter-day-11')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-12').click();
    await expect(page.getByTestId('chart-filter-day-12')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-13').click();
    await expect(page.getByTestId('chart-filter-day-13')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-day-14').click();
    await expect(page.getByTestId('chart-filter-day-14')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(5);

    await page.getByTestId('chart-filter-all').click();
    await expect(page.getByTestId('chart-filter-all')).toHaveClass(/on/);
    expect(await barChart.locator('svg rect').count()).toBe(70);

    // Lesson breakdown rows + Word Notebook from Day 1 through Day 14
    await expect(page.getByTestId('profile-lesson-day-1')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-2')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-3')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-4')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-5')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-6')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-7')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-8')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-9')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-10')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-11')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-12')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-13')).toContainText('5/5');
    await expect(page.getByTestId('profile-lesson-day-14')).toContainText('5/5');
    const notebook = page.getByTestId('profile-word-notebook');
    await expect(notebook).toContainText('wake up');
    await expect(notebook).toContainText('night owl');
    await expect(notebook).toContainText('book a flight');
    await expect(notebook).toContainText('make memories');
    await expect(notebook).toContainText('move in');
    await expect(notebook).toContainText('look forward to');
    await expect(notebook).toContainText('downtown');
    await expect(notebook).toContainText('atmosphere');
    await expect(notebook).toContainText('experience');
    await expect(notebook).toContainText('unforgettable');
    await expect(notebook).toContainText('advice');
    await expect(notebook).toContainText('helmet');
    await expect(notebook).toContainText('hobby');
    await expect(notebook).toContainText('handmade');
    await expect(notebook).toContainText('storm');
    await expect(notebook).toContainText('grateful');
    await expect(notebook).toContainText('forecast');
    await expect(notebook).toContainText('organize');
    await expect(notebook).toContainText('settle in');
    await expect(notebook).toContainText('celebrate');
    await expect(notebook).toContainText('ingredient');
    await expect(notebook).toContainText('budget');
    await expect(notebook).toContainText('mentor');
    await expect(notebook).toContainText('belong');
    await expect(notebook).toContainText('childhood');
    await expect(notebook).toContainText('digital');
    await expect(notebook).toContainText('clue');
    await expect(notebook).toContainText('confirm');
    await maybeShot(page, '07-profile-complete', true);

    // Click SVG Journey Day 14 link and verify in-app navigation without resetting session!
    const journey = page.getByTestId('profile-journey-diagram');
    const day14Node = journey.locator('[aria-label="Open Day 14"]');
    await day14Node.scrollIntoViewIfNeeded();
    await day14Node.click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-14');
    await page.getByTestId('active-learner-pill').click();
    await expect(page.getByTestId('profile-page')).toBeVisible();

    // Click SVG Journey Day 2 link — check hit-target center & verify in-app navigation without resetting session!
    const day2Node = journey.locator('[aria-label="Open Day 2"]');
    await day2Node.scrollIntoViewIfNeeded();
    const centerHittable = await day2Node.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return Boolean(hit && el.contains(hit));
    });
    expect
      .soft(
        centerHittable,
        'DEFECT [Profile SVG Journey Hit-Target]: <g role="link" aria-label="Open Day 2"> has no invisible hit-area <rect>, leaving an unclickable dead gap between the circle (y=64) and label text (y=74) at the geometric center of the link.',
      )
      .toBe(true);

    // Click the Day 2 SVG link directly at its geometric center and verify in-app SPA navigation (no session reset!)
    await day2Node.click();
    await expect(page.getByTestId('day-player-page')).toBeVisible();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-2');
    await expect(page.getByTestId('onboarding-form')).toHaveCount(0);

    // Return to Profile and test keyboard Enter on SVG Journey Day 1 link
    await page.getByTestId('active-learner-pill').click();
    await expect(page.getByTestId('profile-page')).toBeVisible();
    await journey.locator('[aria-label="Open Day 1"]').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-1');

    await guard.assertClean();
  });

  test('07. Settings (/settings) — Show/Hide key, invalid key, live test, Backup round-trip + lesson_state check, Profile edit, & Delete modal Cancel/Close/Esc', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page, {
      allowHttpError: (url, status) =>
        (url.includes('/api/settings/api-key') || url.includes('/api/backup/import')) && status === 400,
      allowConsoleError: (text) => text.includes('status of 400'),
    });

    await selectLearner(page, 'Alex');
    await page.getByTestId('nav-settings').click();
    await expect(page.getByTestId('settings-page')).toBeVisible();
    await expect(page.getByTestId('ai-coach-tester-panel')).toBeVisible();
    await expect(page.getByTestId('api-key-guide')).toBeVisible();

    // Show / Hide key toggle
    const keyInput = page.getByTestId('api-key-input');
    await expect(keyInput).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Show API key' }).click();
    await expect(keyInput).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Hide API key' }).click();
    await expect(keyInput).toHaveAttribute('type', 'password');

    // Empty key error
    await keyInput.fill('');
    await page.getByTestId('api-key-save').click();
    await expect(page.locator('.ff-banner-error').first()).toContainText('Paste a valid Gemini API key');

    // Invalid short key -> 400 server error
    await keyInput.fill('invalid-short');
    await page.getByTestId('api-key-save').click();
    await expect(page.locator('.ff-banner-error').first()).toContainText('Invalid API key format');

    // Live AI Coach Tester: mocked failure then mocked success
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: false, message: 'Mocked Gemini outage.' }),
      }),
    );
    await page.getByTestId('api-key-test').click();
    await expect(page.getByTestId('api-key-test-result')).toContainText('Mocked Gemini outage.');

    await page.unroute('**/api/settings/api-key/test');
    await page.route('**/api/settings/api-key/test', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: true,
          message: 'Connected! Live AI Tutor is active on gemini-4-hydrogen (12 ms).',
          model: 'gemini-4-hydrogen',
          reply: 'Hello Alex! Let us practice!',
        }),
      }),
    );
    await page.getByTestId('api-key-test').click();
    await expect(page.getByTestId('api-key-test-result')).toContainText('Hello Alex! Let us practice!');

    // Backup Export & Import round-trip
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('backup-export').click();
    const download = await downloadPromise;
    const filePath = await download.path();
    expect(filePath).toBeTruthy();
    const exportedJson = JSON.parse(readFileSync(filePath!, 'utf8')) as Record<string, unknown>;
    expect(exportedJson.format).toBe('fluentforge-backup');
    expect(exportedJson).not.toHaveProperty('apiKeys');
    expect(exportedJson).not.toHaveProperty('sessions');
    expect(Array.isArray(exportedJson.fsrsCards) ? exportedJson.fsrsCards.length : 0).toBe(28);

    // QA Defect Probe: Does the backup JSON export Day 1 & Day 2 coursebook lesson progress?
    const hasLessonDataInBackup =
      (Array.isArray(exportedJson.dayProgress) && exportedJson.dayProgress.length > 0) ||
      (Array.isArray(exportedJson.lessonStates) && exportedJson.lessonStates.length > 0);
    expect
      .soft(
        hasLessonDataInBackup,
        'DEFECT [Backup Export]: /api/backup/export omits SQLite `lesson_state` table (dayProgress is empty [] and no lessonStates field exists), so learners lose all Day 1 & Day 2 progress/answers when moving to another computer.',
      )
      .toBe(true);

    await page.getByTestId('backup-import').setInputFiles(filePath!);
    await expect(page.getByTestId('backup-import-status')).toContainText('Imported');

    // Negative backup import: forbidden apiKeys field rejected with 400
    await page.getByTestId('backup-import').setInputFiles({
      name: 'bad-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ format: 'fluentforge-backup', version: 1, apiKeys: ['leaked'] })),
    });
    await expect(page.locator('.ff-banner-error')).toContainText('must not include api_keys or sessions');

    // QA Defect Probe: Custom topic "Chess" added during Onboarding should be visible/removable in Settings
    expect
      .soft(
        await page.locator('form button.ff-topic-chip', { hasText: 'Chess' }).count(),
        'DEFECT [Settings Custom Topics]: Custom topic "Chess" added during Onboarding is counted in "(4 selected)" but NOT rendered in Settings topic chips and cannot be removed.',
      )
      .toBe(1);

    // Profile Edit + Save
    await page.locator('#ff-set-name').fill('Alex Rivera');
    await page.locator('#ff-set-city').fill('Munich');
    await page.locator('#ff-set-job').fill('Fluent presentations');
    await page.locator('form button.ff-topic-chip', { hasText: 'Food & Cooking' }).click();
    await page.getByRole('button', { name: 'Save Profile' }).click();
    await expect(page.locator('.ff-banner-success', { hasText: 'Profile saved.' })).toBeVisible();
    await expect(page.getByTestId('active-learner-pill')).toContainText('Alex Rivera');
    await maybeShot(page, '08-settings');

    // Delete Profile Modal: Open -> Cancel, Open -> Close button, Open -> Escape key
    await page.getByTestId('delete-profile-btn').click();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('Delete Local Profile?');
    await maybeShot(page, '09-delete-modal');
    await modal.getByRole('button', { name: 'Cancel' }).click();
    await expect(modal).toBeHidden();

    await page.getByTestId('delete-profile-btn').click();
    await expect(modal).toBeVisible();
    await modal.getByRole('button', { name: 'Close dialog' }).click();
    await expect(modal).toBeHidden();

    await page.getByTestId('delete-profile-btn').click();
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();

    // Verify Return to Welcome Screen works & updated profile persisted
    await page.getByTestId('logout-btn').click();
    await expect(page.getByTestId('saved-profiles-section')).toBeVisible();
    await expect(page.getByTestId('saved-profile-card').first()).toContainText('Alex Rivera');
    await expect(page.getByTestId('saved-profile-card').first()).toContainText('Munich');

    await guard.assertClean();
  });

  test('08. ConnectionGuard alertdialog on server disconnect & clean Retry recovery', async ({ page }) => {
    const guard = await attachAuditGuards(page, {
      allowConsoleError: (text) => text.includes('ERR_FAILED') || text.includes('Failed to load resource'),
    });

    await selectLearner(page, 'Alex Rivera');
    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('section-1')).toBeVisible();

    await page.route('**/api/health', (route) => route.abort());
    const overlay = page.getByTestId('connection-lost');
    await expect(overlay).toBeVisible({ timeout: 8000 });
    await expect(overlay).toHaveAttribute('role', 'alertdialog');
    await expect(overlay).toHaveAttribute('aria-modal', 'true');
    await expect(overlay).toContainText('FluentForge has stopped');
    await maybeShot(page, '10-connection-lost');

    await page.unroute('**/api/health');
    await page.getByTestId('connection-retry').click();
    await expect(overlay).toBeHidden({ timeout: 8000 });
    await expect(page.getByTestId('section-1')).toBeVisible();

    await guard.assertClean();
  });

  test('09. Multi-Learner Isolation ("Sam") — clean 0/10 progress, 0 Word Notebook cards, clean Day 1 & Day 2, Passphrase Lock, & Alex intact', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page, {
      allowHttpError: (url, status) => url.includes('/api/profiles/select') && status === 401,
      allowConsoleError: (text) => text.includes('status of 401'),
    });

    await selectLearner(page, 'Alex Rivera');

    // Switch Learner -> toggle Back to Saved Learners -> Create via bottom tile
    await page.getByTestId('switch-learner-btn').click();
    await expect(page.getByTestId('saved-profiles-section')).toBeVisible();

    await page.getByTestId('toggle-create-learner').click();
    await expect(page.getByTestId('onboarding-name')).toBeVisible();
    await page.getByTestId('toggle-create-learner').click();
    await expect(page.getByTestId('saved-profiles-section')).toBeVisible();

    await page.getByTestId('add-learner-tile').click();
    await page.getByTestId('onboarding-name').fill('Sam');
    await page.getByTestId('onboarding-city').fill('Toronto');
    await page.getByTestId('onboarding-job').fill('Job interviews');
    await page.getByTestId('onboarding-submit').click();

    // Shared Gemini key means Sam opens Course Home directly without Key Setup
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('active-learner-pill')).toContainText('Sam');
    await expect(page.getByTestId('dashboard-page')).toContainText('0 / 70');
    await expect(page.getByTestId('day1-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day2-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day3-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day4-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day5-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day6-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day7-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day8-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day9-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day10-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day11-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day12-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day13-card')).toContainText('0 of 5 sections done');
    await expect(page.getByTestId('day14-card')).toContainText('0 of 5 sections done');

    // Sam's Profile: 0/70 sections, 0 Word Notebook cards, zero leakage from Alex
    await page.getByTestId('active-learner-pill').click();
    await expect(page.getByTestId('profile-page')).toBeVisible();
    await expect(page.getByTestId('metric-sections')).toContainText('0 / 70');
    await expect(page.getByTestId('metric-words')).toHaveText('0');
    await expect(page.getByTestId('metric-answered')).toHaveText('0');
    await expect(page.getByTestId('metric-accuracy')).toHaveText('—');
    await expect(page.getByTestId('profile-word-notebook')).toContainText('Your Word Notebook is empty right now.');
    await expect(page.getByTestId('profile-word-notebook')).not.toContainText('night owl');
    await expect(page.getByTestId('profile-word-notebook')).not.toContainText('book a flight');
    await maybeShot(page, '11-sam-clean-profile');

    // Sam's Day 1 is completely clean
    await page.getByTestId('nav-course').click();
    await page.getByTestId('open-day-1').click();
    await expect(page.getByTestId('word-save-0')).toBeEnabled();
    await expect(page.getByTestId('word-save-4')).toBeEnabled();
    await expect(page.getByTestId('reading-text')).toBeHidden();
    await expect(page.getByTestId('typed-rw-0')).toHaveValue('');
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(1);
    await expect(page.getByTestId('interview-msg-learner')).toHaveCount(0);
    await expect(page.getByTestId('day-complete-banner')).toHaveCount(0);

    // Sam's Day 2 is completely clean
    await page.getByTestId('day-back-course').click();
    await page.getByTestId('open-day-2').click();
    await expect(page.getByTestId('word-save-0')).toBeEnabled();
    await expect(page.getByTestId('typed-rw-0')).toHaveValue('');
    await expect(page.getByTestId('typed-vf-0')).toHaveValue('');
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(1);
    await expect(page.getByTestId('interview-msg-learner')).toHaveCount(0);
    await expect(page.getByTestId('day-complete-banner')).toHaveCount(0);

    // Optional Passphrase Lock flow on Sam (wrong password rejected -> right password unlocks)
    await page.getByTestId('nav-settings').click();
    await page.locator('#ff-set-pass').fill('sam-secret-42');
    await page.getByRole('button', { name: 'Save Profile' }).click();
    await expect(page.locator('.ff-banner-success', { hasText: 'Profile saved.' })).toBeVisible();

    await page.getByTestId('switch-learner-btn').click();
    const samCard = page.getByTestId('saved-profile-card').filter({ hasText: 'Sam' }).first();
    await expect(samCard).toContainText('Locked');
    await samCard.getByTestId('select-saved-profile').click();
    await expect(samCard.getByTestId('switch-passphrase-input')).toBeVisible();

    await samCard.getByTestId('switch-passphrase-input').fill('wrong-password');
    await samCard.getByTestId('switch-passphrase-submit').click();
    await expect(page.locator('.ff-banner-error')).toContainText('Incorrect or missing passphrase');

    await samCard.getByTestId('switch-passphrase-input').fill('sam-secret-42');
    await samCard.getByTestId('switch-passphrase-submit').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('active-learner-pill')).toContainText('Sam');

    // Switch back to Alex Rivera and confirm Alex's progress & Word Notebook are 100% untouched
    await page.getByTestId('switch-learner-btn').click();
    const alexCard = page.getByTestId('saved-profile-card').filter({ hasText: 'Alex Rivera' }).first();
    await alexCard.getByTestId('select-saved-profile').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await page.getByTestId('active-learner-pill').click();
    await expect(page.getByTestId('metric-sections')).toContainText('70 / 70');
    await expect(page.getByTestId('metric-words')).toHaveText('28');

    await guard.assertClean();
  });

  test('10. All 196 Day 1-14 audio assets return HTTP 200, audio/*, >1KB, decode duration > 0, and advance in Chromium (plus global rate-limit probe)', async ({
    page,
    request,
  }) => {
    const guard = await attachAuditGuards(page);
    const allAudio = [
      ...DAY1_AUDIO_URLS,
      ...DAY2_AUDIO_URLS,
      ...DAY3_AUDIO_URLS,
      ...DAY4_AUDIO_URLS,
      ...DAY5_AUDIO_URLS,
      ...DAY6_AUDIO_URLS,
      ...DAY7_AUDIO_URLS,
      ...DAY8_AUDIO_URLS,
      ...DAY9_AUDIO_URLS,
      ...DAY10_AUDIO_URLS,
      ...DAY11_AUDIO_URLS,
      ...DAY12_AUDIO_URLS,
      ...DAY13_AUDIO_URLS,
      ...DAY14_AUDIO_URLS,
    ];

    // Check remaining global rate-limit budget (exposed by @fastify/rate-limit) — static audio files should NOT consume API quota!
    const probe = await request.get('/api/health');
    const remainingBefore = Number(probe.headers()['x-ratelimit-remaining'] ?? '9999');

    // 1) Server HTTP verification for all 98 audio files
    for (const url of allAudio) {
      const res = await request.get(url);
      expect(res.status(), `Expected HTTP 200 for ${url} (NOTE: 429 indicates @fastify/rate-limit wrongly throttles static audio files on localhost)`).toBe(200);
      const ct = res.headers()['content-type'] ?? '';
      expect(ct, `Expected audio/* Content-Type for ${url}, got "${ct}"`).toMatch(/^audio\//i);
      const body = await res.body();
      expect(body.byteLength, `Expected ${url} size > 1000 bytes, got ${body.byteLength}`).toBeGreaterThan(1000);
    }

    const probeAfter = await request.get('/api/health');
    const remainingAfter = Number(probeAfter.headers()['x-ratelimit-remaining'] ?? '9999');
    if (remainingBefore <= 1500 && remainingAfter <= 1500) {
      expect
        .soft(
          remainingBefore - remainingAfter,
          'DEFECT [Rate Limit Scope]: @fastify/rate-limit counts static audio asset GETs (and /api/health pings & SPA index.html) against the 300/min global cap, causing false 429 "FluentForge has stopped" lockouts during active study.',
        )
        .toBeLessThanOrEqual(2);
    }

    // 2) Real Chromium decoding & playback advancement verification for all 26 files
    await page.goto('/');
    const results = await page.evaluate(async (urls: readonly string[]) => {
      const out: { url: string; duration: number; advancedTo: number; error: string | null }[] = [];
      for (const url of urls) {
        const entry = await new Promise<{ url: string; duration: number; advancedTo: number; error: string | null }>((resolve) => {
          const a = new Audio(url);
          a.preload = 'auto';
          let settled = false;
          const done = (val: { url: string; duration: number; advancedTo: number; error: string | null }) => {
            if (settled) return;
            settled = true;
            a.pause();
            a.src = '';
            resolve(val);
          };
          const timer = window.setTimeout(() => done({ url, duration: a.duration, advancedTo: a.currentTime, error: 'timeout' }), 6000);
          a.addEventListener('error', () => {
            window.clearTimeout(timer);
            done({ url, duration: 0, advancedTo: 0, error: `MediaError code=${a.error?.code ?? 'unknown'}` });
          });
          a.addEventListener('loadedmetadata', async () => {
            try {
              await a.play();
              await new Promise((r) => window.setTimeout(r, 220));
              const t = a.currentTime;
              window.clearTimeout(timer);
              done({ url, duration: a.duration, advancedTo: t, error: null });
            } catch (err) {
              window.clearTimeout(timer);
              done({ url, duration: a.duration, advancedTo: a.currentTime, error: String(err) });
            }
          });
        });
        out.push(entry);
      }
      return out;
    }, allAudio);

    for (const r of results) {
      expect.soft(r.error, `Chromium audio error on ${r.url}: ${r.error}`).toBeNull();
      expect.soft(Number.isFinite(r.duration) && r.duration > 0.2, `Expected finite duration > 0.2s on ${r.url}, got ${r.duration}`).toBe(true);
      expect.soft(r.advancedTo, `Expected Chromium currentTime to advance > 0 on ${r.url}`).toBeGreaterThan(0);
    }

    await guard.assertClean();
  });

  test('11. Section 5 Gemini Speech Auto-Send (MediaRecorder Record -> Cancel -> Stop & Send -> Auto Coach Reply) & /api/audio/transcribe Security Guard', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page, {
      allowHttpError: (url, status) => url.includes('/api/audio/transcribe') && status === 400,
      allowConsoleError: (text) => text.includes('status of 400'),
    });

    // Install a deterministic MediaRecorder + getUserMedia stub so headless Chromium exercises the exact Gemini recording path
    await page.addInitScript(() => {
      const fakeStream = {
        getTracks: () => [{ stop: () => {} }],
      };
      Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: {
          getUserMedia: async () => fakeStream,
        },
      });
      class FakeMediaRecorder {
        static isTypeSupported = (m: string) => m.startsWith('audio/webm');
        state: 'inactive' | 'recording' = 'inactive';
        mimeType: string;
        ondataavailable: ((ev: { data: Blob }) => void) | null = null;
        onstop: (() => void) | null = null;
        constructor(_stream: unknown, opts?: { mimeType?: string }) {
          this.mimeType = opts?.mimeType ?? 'audio/webm';
        }
        start() {
          this.state = 'recording';
          const ebml = new Uint8Array(640);
          ebml.set([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01], 0);
          window.setTimeout(() => {
            this.ondataavailable?.({ data: new Blob([ebml], { type: this.mimeType }) });
          }, 20);
        }
        stop() {
          if (this.state === 'inactive') return;
          this.state = 'inactive';
          window.setTimeout(() => {
            this.onstop?.();
          }, 20);
        }
      }
      (window as unknown as { MediaRecorder: unknown }).MediaRecorder = FakeMediaRecorder;
    });

    // Unlock Sam (clean Day 3 Section 5 composer with shared Gemini API key active)
    await page.goto('/');
    const samCard = page.getByTestId('saved-profile-card').filter({ hasText: 'Sam' }).first();
    await samCard.getByTestId('select-saved-profile').click();
    await samCard.getByTestId('switch-passphrase-input').fill('sam-secret-42');
    await samCard.getByTestId('switch-passphrase-submit').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    await page.getByTestId('open-day-3').click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-3');
    await page.getByTestId('nav-section-5').click();
    await expect(page.getByTestId('interview-mic')).toBeVisible();
    await expect(page.getByTestId('interview-mic')).toContainText('Speak');
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(1);
    await expect(page.getByTestId('interview-msg-learner')).toHaveCount(0);

    let transcribeCalls = 0;
    let capturedLessonId = '';
    let capturedBodyBytes = 0;
    await page.route('**/api/audio/transcribe*', async (route) => {
      transcribeCalls += 1;
      const url = new URL(route.request().url());
      capturedLessonId = url.searchParams.get('lessonId') ?? '';
      capturedBodyBytes = route.request().postDataBuffer()?.byteLength ?? 0;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          source: 'ai',
          model: 'gemini-3.5-transcribe',
          transcript: "I'm going to move in next month, and I'm meeting my landlord on Friday.",
        }),
      });
    });

    // 1) Start recording -> verify active UI (timer, status, Cancel button) -> Cancel discards without uploading or sending
    await page.getByTestId('interview-mic').click();
    await expect(page.getByTestId('interview-rec-status')).toBeVisible();
    await expect(page.getByTestId('interview-mic')).toContainText('Stop & Send');
    await expect(page.getByTestId('interview-mic-cancel')).toBeVisible();
    await page.waitForTimeout(220);
    await maybeShot(page, '12-section5-recording');

    await page.getByTestId('interview-mic-cancel').click();
    await expect(page.getByTestId('interview-rec-status')).toHaveCount(0);
    await expect(page.getByTestId('interview-mic')).toContainText('Speak');
    await page.waitForTimeout(80);
    expect(transcribeCalls).toBe(0);
    await expect(page.getByTestId('interview-msg-learner')).toHaveCount(0);
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(1);

    // 2) Record again -> Stop & Send -> transcribes with Gemini AND automatically sends + triggers coach reply without clicking Send
    await page.getByTestId('interview-mic').click();
    await expect(page.getByTestId('interview-rec-status')).toBeVisible();
    await page.waitForTimeout(60);
    await page.getByTestId('interview-mic').click();

    await expect(page.getByTestId('interview-msg-learner')).toHaveCount(1, { timeout: 25000 });
    await expect(page.getByTestId('interview-msg-learner').first()).toContainText(
      "I'm going to move in next month, and I'm meeting my landlord on Friday.",
    );
    await expect(page.getByTestId('interview-msg-coach')).toHaveCount(2, { timeout: 25000 });
    await expect(page.getByTestId('metric-turns')).toContainText('1 / 3');
    await expect(page.getByTestId('interview-input')).toHaveValue('');
    await expect(page.getByTestId('interview-voice-note')).toContainText('Transcribed with Gemini and sent automatically.');
    expect(transcribeCalls).toBe(1);
    expect(capturedLessonId).toBe('day-3');
    expect(capturedBodyBytes).toBeGreaterThanOrEqual(400);
    await page.waitForTimeout(220);
    await maybeShot(page, '13-section5-transcribed');

    // 3) Unroute and verify the real server /api/audio/transcribe rejects spoofed WebP bytes with 400
    await page.unroute('**/api/audio/transcribe*');
    const securityCheck = await page.evaluate(async () => {
      const boot = (await (await fetch('/api/auth/bootstrap', { credentials: 'same-origin' })).json()) as {
        csrfToken: string;
      };
      const spoofed = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 0, 0, 0, 0]);
      const resSpoof = await fetch('/api/audio/transcribe?lessonId=day-3', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'audio/wav', 'X-CSRF-Token': boot.csrfToken },
        body: spoofed,
      });
      const bodySpoof = (await resSpoof.json()) as { code?: string };

      const resEmpty = await fetch('/api/audio/transcribe?lessonId=day-3', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'audio/webm', 'X-CSRF-Token': boot.csrfToken },
        body: new Uint8Array(0),
      });
      const bodyEmpty = (await resEmpty.json()) as { code?: string };

      return {
        spoofStatus: resSpoof.status,
        spoofCode: bodySpoof.code,
        emptyStatus: resEmpty.status,
        emptyCode: bodyEmpty.code,
      };
    });
    expect(securityCheck.spoofStatus).toBe(400);
    expect(securityCheck.spoofCode).toBe('INVALID_AUDIO_FORMAT');
    expect(securityCheck.emptyStatus).toBe(400);
    expect(securityCheck.emptyCode).toBe('EMPTY_AUDIO');

    await guard.assertClean();
  });

  test('12. Daily Recap — collects real mistakes only (ignores case/punctuation), suggests ONCE next day, clears immediately when answered right', async ({
    page,
  }) => {
    const guard = await attachAuditGuards(page);

    // Unlock Sam (clean profile with 0 recap items)
    await page.goto('/');
    const samCard = page.getByTestId('saved-profile-card').filter({ hasText: 'Sam' }).first();
    await samCard.getByTestId('select-saved-profile').click();
    await samCard.getByTestId('switch-passphrase-input').fill('sam-secret-42');
    await samCard.getByTestId('switch-passphrase-submit').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    // Brand-new learner has no Daily Recap suggestion and no Recap badge
    await expect(page.getByTestId('daily-recap-suggestion')).toHaveCount(0);
    await expect(page.getByTestId('nav-recap')).toBeVisible();
    await expect(page.getByTestId('nav-recap-badge')).toHaveCount(0);

    // Open Day 4 and submit a LOWERCASE + NO-PUNCTUATION correct answer in Exercise B #1 -> must NOT enter Recap!
    await page.getByTestId('open-day-4').click();
    await expect(page.getByTestId('day-player-page')).toHaveAttribute('data-lesson-id', 'day-4');
    await page.getByTestId('typed-rw-0').fill('the coastal town is quieter than the city');
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('score-rw')).toHaveText('1 / 6 correct');
    await page.waitForTimeout(150);
    await expect(page.getByTestId('nav-recap-badge')).toHaveCount(0);

    // Now make 2 REAL mistakes on Day 4: Exercise A #1 (pick-0 wrong) + Exercise B #2 (wrong "most good")
    await page.getByTestId('pick-0-0').click();
    await page.getByTestId('typed-rw-1').fill('This cafe has the most good coffee on the block.');
    await page.getByTestId('check-rw').click();
    await expect(page.getByTestId('nav-recap-badge')).toHaveText('2', { timeout: 5000 });

    // Same day: Course Home should NOT show the next-day suggestion yet
    await page.getByTestId('nav-course').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('daily-recap-suggestion')).toHaveCount(0);

    // Seed 1 real missed exercise from YESTERDAY via the authenticated API to test next-day once-only suggestion
    await page.evaluate(async () => {
      const boot = (await (await fetch('/api/auth/bootstrap', { credentials: 'same-origin' })).json()) as {
        csrfToken: string;
      };
      const yesterday = new Date(Date.now() - 86_400_000);
      const ymd = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      await fetch('/api/recap/record', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': boot.csrfToken },
        body: JSON.stringify({
          lessonId: 'day-4',
          kind: 'vf',
          refId: '0',
          lastWrong: 'convenienter',
          date: ymd,
        }),
      });
    });

    // Reload and sign in as Sam -> Course Home suggests Daily Recap ONCE!
    await page.reload();
    const samCard2 = page.getByTestId('saved-profile-card').filter({ hasText: 'Sam' }).first();
    await samCard2.getByTestId('select-saved-profile').click();
    await samCard2.getByTestId('switch-passphrase-input').fill('sam-secret-42');
    await samCard2.getByTestId('switch-passphrase-submit').click();
    await expect(page.getByTestId('daily-recap-suggestion')).toBeVisible();
    await expect(page.getByTestId('daily-recap-suggestion')).toContainText('1');
    await maybeShot(page, '14-daily-recap-prompt');

    // Click "Skip for today" -> disappears immediately and does NOT return after reload today!
    await page.getByTestId('daily-recap-skip').click();
    await expect(page.getByTestId('daily-recap-suggestion')).toHaveCount(0);

    await page.reload();
    const samCard3 = page.getByTestId('saved-profile-card').filter({ hasText: 'Sam' }).first();
    await samCard3.getByTestId('select-saved-profile').click();
    await samCard3.getByTestId('switch-passphrase-input').fill('sam-secret-42');
    await samCard3.getByTestId('switch-passphrase-submit').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('daily-recap-suggestion')).toHaveCount(0);

    // Open upper Recap tab -> see 1 due card + 2 collected today = 3 cards
    await page.getByTestId('nav-recap').click();
    await expect(page.getByTestId('recap-page')).toBeVisible();
    await expect(page.getByTestId('recap-due-count')).toHaveText('1');
    await expect(page.getByTestId('recap-total-count')).toHaveText('3');
    await expect(page.getByTestId('recap-card')).toHaveCount(3);
    await maybeShot(page, '15-recap-page');

    // On the due card (day-4:vf:0): wrong answer keeps card + shows hint; right lowercase answer clears & removes it!
    const dueCard = page.locator('[data-testid="recap-card"][data-item-key="day-4:vf:0"]');
    await dueCard.getByTestId('recap-input').fill('convenienter');
    await dueCard.getByTestId('recap-check').click();
    await expect(dueCard.getByTestId('recap-feedback')).toBeVisible();
    await expect(dueCard).toBeVisible();

    await dueCard.getByTestId('recap-input').fill('MORE CONVENIENT');
    await dueCard.getByTestId('recap-check').click();
    await expect(dueCard).toHaveCount(0, { timeout: 5000 });
    await expect(page.getByTestId('recap-cleared-banner')).toBeVisible();
    await expect(page.getByTestId('recap-cleared-count')).toHaveText('1');
    await expect(page.getByTestId('recap-total-count')).toHaveText('2');

    // Also clear the pick-0 card with the right sentence
    const pickCard = page.locator('[data-testid="recap-card"][data-item-key="day-4:pick:0"]');
    await pickCard.getByTestId('recap-opt-1').click();
    await expect(pickCard).toHaveCount(0, { timeout: 5000 });
    await expect(page.getByTestId('recap-total-count')).toHaveText('1');

    // Reload -> cleared exercises stay gone permanently from SQLite!
    await page.reload();
    const samCard4 = page.getByTestId('saved-profile-card').filter({ hasText: 'Sam' }).first();
    await samCard4.getByTestId('select-saved-profile').click();
    await samCard4.getByTestId('switch-passphrase-input').fill('sam-secret-42');
    await samCard4.getByTestId('switch-passphrase-submit').click();
    await page.getByTestId('nav-recap').click();
    await expect(page.getByTestId('recap-total-count')).toHaveText('1');
    await expect(page.locator('[data-testid="recap-card"][data-item-key="day-4:vf:0"]')).toHaveCount(0);
    await expect(page.locator('[data-testid="recap-card"][data-item-key="day-4:pick:0"]')).toHaveCount(0);

    await guard.assertClean();
  });

  test('13. Week 1 Checkpoint Quiz — audio, autosave across reload, 100% mistake transfer to Daily Recap, clearing in Recap, retake & Profile milestone', async ({
    page,
    request,
  }) => {
    const guard = await attachAuditGuards(page);

    // Verify neural MP3 audio clip serves 200 OK with real MP3 bytes
    const audioRes = await request.get('/audio/quiz-week1/story.mp3');
    expect(audioRes.status()).toBe(200);
    expect((await audioRes.body()).byteLength).toBeGreaterThan(100_000);

    // Sign in as Alex (from earlier tests, already has API key ready)
    await page.goto('/');
    const alexCard = page.getByTestId('saved-profile-card').filter({ hasText: 'Alex' }).first();
    await alexCard.getByTestId('select-saved-profile').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();

    // Verify Week 1 grouping & Week 1 Checkpoint Quiz card on Course Home
    await expect(page.getByTestId('week-1-group')).toBeVisible();
    await expect(page.getByTestId('week-1-quiz-card')).toBeVisible();
    await page.getByTestId('week-1-quiz-card').scrollIntoViewIfNeeded();
    await maybeShot(page, '16a-dashboard-week1-quiz-card');

    // Open Week 1 Quiz
    await page.getByTestId('open-week-1-quiz').click();
    await expect(page.getByTestId('quiz-player-page')).toBeVisible();
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('0 / 24 answered');
    await maybeShot(page, '16b-week1-quiz-player');

    // Test Part 4 audio player controls & passage toggle
    await page.getByTestId('quiz-audio-speed-1.5').click();
    await expect(page.getByTestId('quiz-audio-speed-1.5')).toHaveClass(/on/);
    await page.getByTestId('quiz-audio-play').click();
    await page.waitForTimeout(200);
    await page.getByTestId('quiz-audio-stop').click();
    await page.getByTestId('quiz-toggle-passage').click();
    await expect(page.getByTestId('quiz-passage-text')).toHaveCount(0);
    await page.getByTestId('quiz-toggle-passage').click();
    await expect(page.getByTestId('quiz-passage-text')).toBeVisible();

    // Answer 3 items, wait for autosave, then reload to verify SQLite draft recovery
    await page.getByTestId('quiz-v1-opt-0').click(); // intentional wrong (right is 1)
    await page.getByTestId('quiz-g1-opt-1').click(); // right
    await page.getByTestId('quiz-f1-input').fill("didn't missed"); // intentional wrong (right is "didn't miss")
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('3 / 24 answered');
    await expect(page.getByTestId('quiz-save-status')).toContainText('Saved on this laptop', { timeout: 6000 });

    await page.reload();
    const alexCard2 = page.getByTestId('saved-profile-card').filter({ hasText: 'Alex' }).first();
    await alexCard2.getByTestId('select-saved-profile').click();
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('open-week-1-quiz')).toContainText('Continue Week 1 Quiz (3/24)');
    await page.getByTestId('open-week-1-quiz').click();
    await expect(page.getByTestId('quiz-player-page')).toBeVisible();
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('3 / 24 answered');
    await expect(page.getByTestId('quiz-v1-opt-0')).toHaveClass(/picked/);
    await expect(page.getByTestId('quiz-f1-input')).toHaveValue("didn't missed");

    // Fill the remaining 21 answers: 20 total right + 4 total real mistakes (v1, g3, f1, r1)
    // Part 1 (v1=wrong already; v2..v7 right)
    await page.getByTestId('quiz-v2-opt-2').click();
    await page.getByTestId('quiz-v3-opt-2').click();
    await page.getByTestId('quiz-v4-opt-1').click();
    await page.getByTestId('quiz-v5-opt-0').click();
    await page.getByTestId('quiz-v6-opt-2').click();
    await page.getByTestId('quiz-v7-opt-1').click();

    // Part 2 (g1=right already; g2, g4, g5, g6, g7 right; g3=wrong -> opt-0 instead of opt-1)
    await page.getByTestId('quiz-g2-opt-0').click();
    await page.getByTestId('quiz-g3-opt-0').click(); // intentional wrong
    await page.getByTestId('quiz-g4-opt-2').click();
    await page.getByTestId('quiz-g5-opt-1').click();
    await page.getByTestId('quiz-g6-opt-0').click();
    await page.getByTestId('quiz-g7-opt-2').click();

    // Part 3 (f1=wrong already; f2..f6 right — test uppercase + punctuation leniency on f4!)
    await page.getByTestId('quiz-f2-input').fill('is going to save');
    await page.getByTestId('quiz-f3-input').fill('the best');
    await page.getByTestId('quiz-f4-input').fill('HAS NEVER BEEN.');
    await page.getByTestId('quiz-f5-input').fill('must not');
    await page.getByTestId('quiz-f6-input').fill('to learn');

    // Part 4 (r1=wrong -> true instead of false; r2, r3, r4 right)
    await page.getByTestId('quiz-r1-true').click(); // intentional wrong
    await page.getByTestId('quiz-r2-true').click();
    await page.getByTestId('quiz-r3-opt-0').click();
    await page.getByTestId('quiz-r4-opt-1').click();

    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('24 / 24 answered');

    // Submit Week 1 Quiz
    await page.getByTestId('quiz-submit-btn').click();
    await expect(page.getByTestId('quiz-results')).toBeVisible({ timeout: 8000 });
    await expect(page.getByTestId('quiz-band-badge')).toHaveText('Passed');
    await expect(page.getByTestId('quiz-results')).toContainText('83%');
    await expect(page.getByTestId('quiz-results')).toContainText('20 / 24');
    await expect(page.getByTestId('quiz-recap-transfer-banner')).toContainText('4 missed questions');

    // Verify all 7 day breakdown tiles rendered
    for (let d = 1; d <= 7; d++) {
      await expect(page.getByTestId(`quiz-breakdown-day-${d}`)).toBeVisible();
    }
    await maybeShot(page, '16c-week1-quiz-results');

    // Verify Missed filter shows exactly the 4 missed items
    await page.getByTestId('review-filter-missed').click();
    await expect(page.locator('.ffq-review-item')).toHaveCount(4);
    await expect(page.getByTestId('quiz-review-v1')).toBeVisible();
    await expect(page.getByTestId('quiz-review-g3')).toBeVisible();
    await expect(page.getByTestId('quiz-review-f1')).toBeVisible();
    await expect(page.getByTestId('quiz-review-r1')).toBeVisible();

    // Jump straight to Daily Recap -> ALL 4 quiz mistakes must be present and focused under the Weekly Quiz filter!
    await page.getByTestId('quiz-open-recap-btn').click();
    await expect(page.getByTestId('recap-page')).toBeVisible();
    await expect(page.getByTestId('recap-filter-quiz')).toHaveClass(/on/);
    await expect(page.getByTestId('recap-card')).toHaveCount(4);
    const v1Card = page.locator('[data-testid="recap-card"][data-item-key="day-1:quiz:week-1:v1"]');
    const g3Card = page.locator('[data-testid="recap-card"][data-item-key="day-6:quiz:week-1:g3"]');
    const f1Card = page.locator('[data-testid="recap-card"][data-item-key="day-2:quiz:week-1:f1"]');
    const r1Card = page.locator('[data-testid="recap-card"][data-item-key="day-1:quiz:week-1:r1"]');
    await expect(v1Card).toBeVisible();
    await expect(g3Card).toBeVisible();
    await expect(f1Card).toBeVisible();
    await expect(r1Card).toBeVisible();
    await maybeShot(page, '16d-quiz-mistakes-in-recap');

    // Clear all 4 quiz mistakes in Daily Recap (including toggling story/audio on Part 4 card!)
    await v1Card.getByTestId('recap-opt-1').click();
    await expect(v1Card).toHaveCount(0, { timeout: 5000 });

    await g3Card.getByTestId('recap-opt-1').click();
    await expect(g3Card).toHaveCount(0, { timeout: 5000 });

    await f1Card.getByTestId('recap-input').fill('did not miss');
    await f1Card.getByTestId('recap-check').click();
    await expect(f1Card).toHaveCount(0, { timeout: 5000 });

    await r1Card.getByTestId('recap-quiz-passage-toggle').click();
    await expect(r1Card.getByTestId('recap-quiz-audio')).toBeVisible();
    await r1Card.getByTestId('recap-tf-false').click();
    await expect(r1Card).toHaveCount(0, { timeout: 5000 });

    // Verify Day 7 completion banner links straight to Week 1 Checkpoint Quiz!
    await page.getByTestId('nav-course').click();
    await expect(page.getByTestId('week-1-quiz-best')).toContainText('Best: 83%');
    await page.getByTestId('open-day-7').click();
    await expect(page.getByTestId('day-complete-banner')).toBeVisible();
    await page.getByTestId('open-week-1-quiz-banner').click();

    // Return to Week 1 Quiz Results and Retake -> Best score (83%) is preserved while form resets cleanly!
    await expect(page.getByTestId('quiz-results')).toBeVisible();
    await page.getByTestId('quiz-retake-btn').click();
    await expect(page.getByTestId('quiz-submit-btn')).toBeVisible();
    await expect(page.getByTestId('quiz-best-pill')).toHaveText('Best: 83%');
    await expect(page.getByTestId('quiz-answered-counter')).toHaveText('0 / 24 answered');

    // Open Profile -> verify Weekly Checkpoints scorecard & Week 1 Quiz node on CEFR Journey diagram
    await page.getByTestId('nav-profile').click();
    await expect(page.getByTestId('profile-weekly-quizzes')).toBeVisible();
    await expect(page.getByTestId('profile-quiz-week-1')).toContainText('83% (20/24)');
    await expect(page.getByTestId('profile-journey-diagram')).toContainText('Week 1 Quiz');
    await page.getByTestId('profile-journey-diagram').scrollIntoViewIfNeeded();
    await maybeShot(page, '16e-profile-with-week1-quiz');

    await guard.assertClean();
  });
});
