import { RESUME, GITHUB, LINKEDIN } from '../../data/links.js'

// Every terminal answer. Fields:
//   command      canonical command, with the slash
//   aliases      other names that resolve to it
//   description  one-liner shown in the /commands list
//   lines        answer paragraphs (plain text, never HTML)
//   link         optional { href, label } shown under the lines
//   next         commands offered as buttons after the answer
//   action       'clear' | 'contact' — behavior beyond printing lines
//   card         project slug; adds a "View project card" button
//   group        1 or 2: listed as a row of bare commands in /commands
//   hidden       easter egg: not listed, not autocompleted, not suggested
//   unlisted     not shown in the /commands list (but still suggestible)
export const RESPONSES = [
  {
    command: '/about', aliases: ['/whoami'], description: 'Who I am',
    lines: ["I'm Jack, a CS student at the University of Virginia with an AI concentration. I build AI-integrated applications and the tooling around them."],
    next: ['/projects', '/school', '/hire'],
  },
  {
    command: '/projects', aliases: ['/work'], description: "What I'm building",
    lines: [
      'BEER_RETRIEVER: personal scheduling assistant [in dev]',
      'DO_QUANTUM: quantum control research [in progress]',
      'DISCORD_BOT_v2: Discord bot with a local LLM [in dev]',
    ],
    next: ['/beer', '/quantum', '/bot'],
  },
  {
    command: '/beer-retriever', aliases: ['/beer'], description: 'Scheduling assistant',
    lines: [
      'A scheduling assistant that will import Canvas deadlines and plan study, gym and guitar time.',
      'Live now: Google sign-in, a locked-down Postgres database, staging and production, and 150+ tests in CI.',
      'In development: Canvas import, the planner, the chat agent, the Telegram bot and calendar sync.',
    ],
    next: ['/stack', '/quantum', '/hire'],
    card: 'beer-retriever',
  },
  {
    command: '/quantum', aliases: ['/research'], description: 'Control systems research',
    lines: [
      "I'm on a four-person team in UVA's year-long Do Quantum cohort. We're studying how classical control systems have to scale as qubit counts grow.",
      'Our hypothesis: throughput drops unless control capacity grows faster than qubit count. No results yet.',
    ],
    next: ['/school', '/beer', '/bot'],
    card: 'do-quantum',
  },
  {
    command: '/discord-bot', aliases: ['/bot'], description: 'Bot with a local LLM',
    lines: ["A modular Python bot with SQLite storage and a local LLM through Ollama. It's 1,200+ lines and ships as a standalone Windows executable."],
    next: ['/stack', '/beer', '/github'],
    card: 'discord-bot',
  },
  {
    command: '/stack', aliases: ['/skills'], description: 'Languages and tools',
    lines: [
      'Languages: Python, TypeScript, Java',
      'Web: React, Next.js, Vite',
      'Data and hosting: Supabase, Postgres, SQLite, Vercel',
      'AI: Ollama for local models',
    ],
    next: ['/projects', '/resume', '/hire'],
  },
  {
    command: '/school', aliases: ['/education'], description: 'UVA computer science',
    lines: ['University of Virginia, B.S. Computer Science, AI concentration. Expected May 2028.'],
    next: ['/quantum', '/resume', '/hire'],
  },
  {
    command: '/hire', aliases: ['/availability'], description: 'Summer 2027',
    lines: ['Open to work for summer 2027. /resume has the details and /contact reaches me.'],
    next: ['/resume', '/contact', '/linkedin'],
  },
  { command: '/resume', aliases: [], group: 1, lines: [], link: RESUME, next: ['/projects', '/contact'] },
  { command: '/github', aliases: [], group: 1, lines: [], link: GITHUB, next: ['/projects', '/linkedin'] },
  { command: '/linkedin', aliases: [], group: 1, lines: [], link: LINKEDIN, next: ['/resume', '/contact'] },
  {
    command: '/contact', aliases: [], group: 2, action: 'contact',
    lines: ['Opening the contact form below.'],
    next: ['/resume', '/linkedin'],
  },
  { command: '/clear', aliases: [], group: 2, action: 'clear', lines: [], next: [] },
  {
    command: '/sudo', aliases: [], hidden: true,
    lines: ['jack is not in the sudoers file. This incident will be reported.'],
    next: ['/about', '/commands'],
  },
  {
    command: '/commands', aliases: ['/help'], unlisted: true,
    lines: [], next: ['/about', '/projects', '/hire'],
  },
]

// Buttons shown at the start and after /clear.
export const START_NEXT = ['/about', '/projects', '/hire', '/commands']

export const UNKNOWN_TEXT = "I don't have an answer for that yet. Try /commands."
export const COMMANDS_FOOTER = "There are a few I didn't list."
