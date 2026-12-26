import { profiles } from './site';
export const projects = [
  {
    name: 'Job Hunt',
    category: 'AI · Web app',
    tone: 'mint',
    art: 'list',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'OpenAI'],
    description:
      'Find roles that match your résumé, see why each role fits, and generate a tailored résumé for an opening.',
    url: 'https://jobhuntapp.netlify.app/',
    action: 'Open app',
  },
  {
    name: 'Coworking AI',
    category: 'Collaboration · Web app',
    tone: 'violet',
    art: 'flow',
    stack: ['Next.js', 'React Flow', 'Liveblocks', 'Prisma'],
    description:
      'Edit diagrams together in real time and turn them into downloadable technical specifications.',
    url: 'https://collab-ai-rust.vercel.app/',
    action: 'Open app',
  },
  {
    name: 'Patient Appointments',
    category: 'Healthcare · Web app',
    tone: 'peach',
    art: 'calendar',
    stack: ['Next.js', 'TypeScript', 'Appwrite', 'Zod'],
    description:
      'Request appointments and upload documents through a patient portal. Staff can schedule, cancel and track visits from a dashboard.',
    url: 'https://patient-app-appointment.netlify.app/',
    action: 'Open app',
  },
  {
    name: 'Taxi App',
    category: 'Transport · Mobile app',
    tone: 'blue',
    art: 'route',
    stack: ['React Native', 'Expo', 'Google Places', 'Stripe'],
    description:
      'Search for addresses, preview a route, choose a driver and pay in the app. Past trips are available in ride history.',
    url: `${profiles.github}/taxi-app`,
    action: 'View source',
  },
  {
    name: 'Banking App',
    category: 'Fintech · Web app',
    tone: 'mint',
    art: 'bars',
    stack: ['Next.js', 'Plaid', 'Dwolla', 'Appwrite'],
    description:
      'Connect bank accounts, review balances and spending, and make transfers through Dwolla.',
    url: 'https://bankifywebapp.netlify.app/',
    action: 'Open app',
  },
  {
    name: 'Music Player',
    category: 'Audio · Mobile app',
    tone: 'violet',
    art: 'player',
    stack: ['React Native', 'Expo', 'Zustand', 'React Native Track Player'],
    description:
      'Browse artists, manage playlists and reorder the queue on iOS or Android. A floating player keeps playback controls close.',
    url: `${profiles.github}/music-player`,
    action: 'View source',
  },
  {
    name: 'Code-Papers',
    category: 'Developer tools · npm package',
    tone: 'blue',
    art: 'editor',
    stack: ['React', 'TypeScript', 'Redux', 'esbuild'],
    description:
      'Launch a workspace from the command line to write code alongside documentation and preview changes in the browser.',
    url: 'https://www.npmjs.com/package/code-papers',
    action: 'View package',
  },
  {
    name: 'Tuskinink UI Library',
    category: 'Components · React library',
    tone: 'peach',
    art: 'components',
    stack: ['React', 'JavaScript', 'Sass'],
    description:
      'Reusable forms, modals, cards, alerts and loading indicators, with examples for each component.',
    url: `${profiles.github}/tuskinink_ui`,
    action: 'View source',
  },
];
