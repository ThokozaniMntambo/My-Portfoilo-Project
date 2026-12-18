export interface Project {
  id: string
  name: string
  category: string
  overview: string
  problem: string
  features: string[]
  stack: string[]
  architecture?: string
  source?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'smartstock', name: 'SmartStock AI', category: 'Retail operations',
    overview: 'A workspace for South African shop owners to manage inventory, ring up sales and review profit in rand.',
    problem: 'A sale changes both the till balance and the stock count. Recording them separately makes it easy to miss a stock movement or reorder too late.',
    features: ['Preview CSV imports and catch duplicate product codes.', 'Record cash, card and EFT sales with printable receipts.', 'Review low-stock alerts and ask the AI advisor about recorded sales and inventory.'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express', 'MongoDB'],
    architecture: 'The React dashboard calls an Express API that scopes records to each shop. Checkout updates inventory atomically. The advisor draws on that shop’s stock and sales history.',
    demo: 'https://smart-stock-ai-jkze.vercel.app/',
  },
  {
    id: 'risetogether', name: 'RiseTogether', category: 'Career development',
    overview: 'A career preparation platform for South African students and graduates, from CV review to interview practice.',
    problem: 'Feedback is difficult to act on when it lives in separate documents. A saved learning plan gives each practice session a next step.',
    features: ['Get CV and career feedback.', 'Practise text interviews.', 'Track milestones and weekly learning progress.'],
    stack: ['React', 'TypeScript', 'Express', 'MongoDB'],
    architecture: 'React coaching views share an Express API. MongoDB stores profiles, feedback and roadmap progress. Analytics uses the same saved activity as the roadmap.',
    source: 'https://github.com/ThokozaniMntambo/RiseTogether',
  },
  {
    id: 'applyiq', name: 'ApplyIQ', category: 'Job search',
    overview: 'A personal dashboard for tracking job applications and interview progress.',
    problem: 'When applications are scattered across email threads, it is difficult to see which roles have moved forward.',
    features: ['Add and remove applications.', 'Update and filter by status.', 'Review application totals on a dashboard.'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    architecture: 'A React client sends authenticated requests to Express. The API uses JWT authentication to associate application records in MongoDB with the signed-in user.',
    source: 'https://github.com/ThokozaniMntambo/ApplyIQ',
  },
  {
    id: 'languages', name: 'South African language learning app', category: 'Education',
    overview: 'An app for people learning South African languages.',
    problem: 'Learners need opportunities to practise local languages beyond the classroom.',
    features: [], stack: [],
  },
]

export const skills = {
  Frontend: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express', 'Java', 'REST APIs'],
  Databases: ['MongoDB', 'PostgreSQL'],
  Tools: ['Git', 'GitHub', 'Vite', 'Docker', 'Linux'],
}
