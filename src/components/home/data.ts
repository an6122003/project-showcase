import { Facebook, Github, Linkedin, Mail, Youtube } from 'lucide-react';
import type { Social } from '../kol/Frame';
import { kolProfile } from '../kol/data';
import { TikTokIcon } from '../TikTokIcon';

const LINKEDIN = 'https://www.linkedin.com/in/an-nguyen-quoc/';
const GITHUB = 'https://github.com/an6122003';

export const person = {
  name: 'An Nguyen',
  fullName: 'An Nguyen Quoc',
  role: 'Product builder and content creator',
  linkedin: LINKEDIN,
  experience: `${LINKEDIN}details/experience/`,
  github: GITHUB,
};

/** The first three are what people who hire look for. */
export const links: Social[] = [
  { label: 'LinkedIn', href: LINKEDIN, icon: Linkedin },
  { label: 'GitHub', href: GITHUB, icon: Github },
  { label: 'Email', href: `mailto:${kolProfile.email}`, icon: Mail },
  { label: 'YouTube', href: 'https://www.youtube.com/@anndaynee', icon: Youtube },
  { label: 'Facebook', href: 'https://www.facebook.com/anmamxanhbaby/', icon: Facebook },
  { label: 'TikTok', href: 'https://www.tiktok.com/@anndaynee', icon: TikTokIcon },
];

export const hero = {
  how: 'Most engineers only care about how a system works.',
  why: 'I am obsessed with why it matters to the user.',
  latest: { label: 'Latest build', name: 'AI-powered Vietnamese tech news platform', project: 'retrolab' },
};

export const about = {
  statement: 'I turn complex customer problems into clear product decisions, then work close to the technology to ship them.',
  range: 'My portfolio spans fintech journeys, AI systems, growth strategy, and user-focused product design.',
  story: [
    'I am a software engineer pivoting to product management to focus entirely on the user experience. After two years of engineering scalable infrastructure, I realized that bridging technical complexity with customer needs is where I create the most value.',
    'Driven by a relentless focus on the product, I go beyond theory. I build real, working technical products and develop award-winning commercial strategies that solve critical customer pain points.',
    'I deliver high-impact solutions to enterprise stakeholders by translating raw data into clear requirements, aligning engineering and business teams, and driving measurable product growth.',
  ],
};

export const competencies = [
  {
    name: 'Product & strategy',
    text: 'Product lifecycle management, MVP definition, UI/UX prototyping, strategy and alignment.',
    skills: ['Product strategy', 'Roadmap planning', 'UX research', 'Stakeholder alignment', 'Agile', 'Jira', 'Figma'],
    art: 'rocket',
    tone: 'bg-kol-butter',
  },
  {
    name: 'Data & analytics',
    text: 'Data-driven decision making, KPI tracking, FinOps cost optimization.',
    skills: ['SQL', 'BigQuery', 'Looker', 'A/B testing'],
    art: 'chart',
    tone: 'bg-kol-pink',
  },
  {
    name: 'Technical engineering',
    text: 'Back-end services and cloud platforms.',
    skills: ['Go', 'Python', 'NodeJS', 'Java', 'React', 'AWS', 'GCP', 'Docker', 'Kubernetes'],
    art: 'server',
    tone: 'bg-kol-mint',
  },
];

/** What a visitor came to check. It filters the experience and the case studies. */
export type Focus = 'product' | 'business' | 'engineering';

export const focuses: Array<{ id: Focus; label: string; text: string }> = [
  { id: 'product', label: 'Product', text: 'Roadmaps, user journeys, MVP decisions, and measurable outcomes.' },
  { id: 'business', label: 'Business', text: 'Commercial strategy, consumer insights, stakeholder alignment, and growth.' },
  { id: 'engineering', label: 'Engineering', text: 'Scalable systems, AI automation, data, and technical execution.' },
];

export type Chapter = { when: string; role: string; place: string; text: string; focuses: Focus[] };

export const experience: Chapter[] = [
  {
    when: 'May 2024 – Present',
    role: 'Back-end & platform engineer',
    place: 'HCLTech x ANZx (ANZ Plus)',
    text: 'Led the end-to-end lifecycle of a multi-agent analytics chatbot automating SQL generation and chart visualization. Delivered secure joint-account workflows and optimized Google Cloud usage, eliminating manual financial data processing.',
    focuses: ['product', 'engineering'],
  },
  {
    when: 'Sep – Dec 2023',
    role: 'IT intern co-op / management',
    place: 'Procter & Gamble Vietnam',
    text: 'Led global SU/Pallet tracking initiative for Grooming BU, aligning up to 20 cross-functional stakeholders.',
    focuses: ['product', 'business'],
  },
  {
    when: 'Oct 2021 – Nov 2022',
    role: 'Marketing intern',
    place: 'Vietnam Australia International School',
    text: "Managed marketing copywriting and content production. Founded and grew social communities to 30,000+ followers, assisting the PR Manager in media creation and event organization to promote the school's values.",
    focuses: ['business'],
  },
];

export const extracurricular: Chapter[] = [
  {
    when: 'Jul 2022 – Jan 2023',
    role: 'Project leader',
    place: 'Intelligent Investment Competition',
    text: 'Directed a 6-month action plan for a nationwide virtual stock trading competition with 600+ participants. Managed 4 cross-functional teams (38 members) spanning marketing, sponsorship, and programming. Secured complex stakeholder partnerships and major funding.',
    focuses: ['product', 'business'],
  },
  {
    when: 'Jun 2022 – May 2023',
    role: 'External vice president',
    place: 'RMIT Vietnam Finance Club',
    text: 'Operated as an Executive Board member, managing 140+ members across 4 departments. Supervised the External Relations and Marketing teams, growing social communities to 29k+ followers and driving successful medium-scale events through cross-club collaborations.',
    focuses: ['business'],
  },
];

export const education = {
  role: 'Bachelor of Info Technology',
  place: 'RMIT University (GPA: 3.6/4.0)',
  text: "Scholar's List.",
  photo: '/home/graduation.webp',
};

export type Project = {
  /** Its folder in public/projects, and its address: /#retrolab */
  slug: string;
  name: string;
  title: string;
  role: string;
  text: string;
  tags: string[];
  badge?: string;
  note?: string;
  tone: string;
  /** What the button opens: a page, or the PDFs that manifest.json in the folder lists. */
  action: { label: string; href?: string };
  focuses: Focus[];
};

export const projects: Project[] = [
  {
    slug: 'antibot',
    name: 'Antibot',
    title: 'Agentic Discord community manager',
    role: 'AI product builder, Discord community automation',
    text: 'Building an agentic Discord community manager that talks first, remembers member context, and makes servers feel alive. The experience turns passive chat spaces into proactive communities through memory-driven prompts, contextual replies, and always-on engagement.',
    tags: ['Agentic AI', 'Community product', 'Discord automation', 'Pre-launch'],
    badge: 'In development',
    tone: 'bg-kol-pink',
    action: { label: 'View landing page', href: 'https://antibot.techieslab.app/' },
    focuses: ['product', 'engineering'],
  },
  {
    slug: 'retrolab',
    name: 'RetroLab',
    title: 'AI-powered tech news platform',
    role: 'Founder & technical architect, digital media platform',
    text: 'Built an AI-driven Vietnamese tech news platform from product vision to live deployment. A multi-agent editorial pipeline reaches 99% automation, publishes in two minutes, and scales to 50+ articles daily at $0.001 per article.',
    tags: ['AI automation', 'FinOps & unit economics', 'Next.js & LLMs', 'Product architecture'],
    tone: 'bg-kol-sky',
    action: { label: 'View portfolio site', href: 'https://portfolio.retrolab.com.vn/' },
    focuses: ['product', 'engineering'],
  },
  {
    slug: 'spx-case-study',
    name: 'SPX Express',
    title: 'AI-native Procurement-to-Pay platform',
    role: 'Business product management (AI solutions)',
    text: 'Designed an AI-native Procurement-to-Pay platform for SPX Express to replace fragmented manual workflows from request intake through payment. The solution normalizes vendor documents, supports human-in-the-loop approvals, and improves cost visibility across operational teams.',
    tags: ['AI product strategy', 'Procurement-to-Pay', 'Workflow automation', 'Product mockups'],
    badge: 'SPX Express case study',
    tone: 'bg-kol-butter',
    action: { label: 'View product solution' },
    focuses: ['product', 'business'],
  },
  {
    slug: 'zalopay-case-study',
    name: 'ZaloPay',
    title: 'Compliant PIN expiration management',
    role: 'Associate product owner, user platform',
    text: 'Designed a compliant PIN-expiration journey without breaking critical payments. The solution preserves session state through an “Interrupt & Resume” flow, adds tiered notifications, and uses a canary rollout to target a 99% completion rate for interrupted transactions.',
    tags: ['Product strategy', 'Fintech compliance', 'UX optimization', 'Risk management'],
    badge: 'ZaloPay case study',
    tone: 'bg-kol-mint',
    action: { label: 'View product solution' },
    focuses: ['product', 'business'],
  },
  {
    slug: 'zalo-pmt-2023',
    name: 'Zalo',
    title: 'Multi-device ecosystem for business',
    role: 'Product management case study, Zalo Product Management Trainee 2023',
    text: 'Designed a roadmap for Zalo business users constrained by single-device access. The proposal enables secure multi-device usage, prevents message loss, and targets a 30% increase in premium conversions for SMEs.',
    tags: ['Product strategy', 'Feature design', 'Business growth', 'UX/UI mockups'],
    tone: 'bg-kol-lilac',
    action: { label: 'View product roadmap' },
    focuses: ['product', 'business'],
  },
  {
    slug: 'auction-product-design',
    name: 'Auction Game',
    title: 'Product design for an e-\u2060commerce auction',
    role: 'Product owner & lead UI/UX designer',
    text: 'Defined an e-commerce auction feature with a gamified earn-turns mechanic. I mapped the end-to-end journey, scoped the MVP against engineering constraints, and designed real-time bidding and task-based rewards to improve retention.',
    tags: ['Product strategy', 'MVP scoping', 'UI/UX design', 'Gamification'],
    badge: 'Lead designer & PO',
    tone: 'bg-kol-pink',
    action: { label: 'View product blueprint', href: 'https://an6122003.github.io/Blueprint-Viewer/' },
    focuses: ['product', 'engineering'],
  },
  {
    slug: 'rbac-system-design',
    name: 'Pizza Hut',
    title: 'RBAC business & data analytics case study',
    role: 'Data analyst & strategist, Team ONEZ',
    text: 'Turned raw customer data into a recovery roadmap for Pizza Hut. Using Python and Power BI, our team found that 98.82% of the VIP segment were lapsed rare buyers and designed a multi-channel strategy to win them back.',
    tags: ['Data analytics', 'Product strategy', 'Python & Power BI', 'Customer segmentation'],
    badge: 'Winner',
    note: 'Sponsored by Home Credit and Ipsos',
    tone: 'bg-kol-sky',
    action: { label: 'View analytics report' },
    focuses: ['business'],
  },
  {
    slug: 'ufll2023',
    name: 'Knorr',
    title: 'Bursting the forgotten flavor',
    role: 'Brand marketing case, Unilever Future Leader League 2023',
    text: 'Repositioned Knorr as a conversation starter for family meals in a stagnant category. The integrated social, retail, and Zalo strategy was designed to drive three million product trials and 245 billion VND in incremental sales.',
    tags: ['Brand strategy', 'O2O (online-to-offline)', 'Consumer insights', 'Zalo marketing'],
    badge: 'Top 30 team out of 2,500+ competitors',
    tone: 'bg-kol-pink',
    action: { label: 'View campaign breakdown' },
    focuses: ['business'],
  },
  {
    slug: 'machine-learning',
    name: 'Smart Furniture',
    title: 'Classification & recommender system',
    role: 'Machine learning engineer, RMIT University',
    text: 'Built a machine-learning pipeline that classifies 90,000 furniture images across six categories and 17 styles. The final product combines a tuned ResNet50 model with a KNN recommendation experience for real-time image-based discovery.',
    tags: ['Computer vision', 'Deep learning', 'Python & TensorFlow', 'KNN recommender'],
    badge: 'RMIT engineering project',
    tone: 'bg-kol-mint',
    action: { label: 'View report' },
    focuses: ['engineering'],
  },
];

export const principlesIntro = "I believe great products aren't just about clean code or smart features. They are about how you bridge the gap between the two. These are the core rules I follow when I am building and leading.";

export const principles = [
  {
    name: 'Product-minded engineering',
    view: 'The engineering perspective',
    text: 'Code should not exist in a vacuum. I build with the business goals and the user journey in mind. This means making technical trade-offs that favor long-term scalability without sacrificing immediate product momentum.',
    art: 'laptop',
    tone: 'bg-kol-butter',
  },
  {
    name: 'The “why” before the “how”',
    view: 'The product perspective',
    text: 'Every feature should solve an actual problem. I focus on ruthlessly prioritizing the MVP to find product-market fit early. If we cannot measure the impact of a feature, we probably should not be building it yet.',
    art: 'target',
    tone: 'bg-kol-pink',
  },
  {
    name: 'Radical clarity',
    view: 'The execution perspective',
    text: 'Ambiguity is the biggest bottleneck for any team. Whether I am writing a PRD or a technical spec, my goal is to ensure every stakeholder and engineer knows exactly what we are building and why it matters.',
    art: 'clipboard',
    tone: 'bg-kol-mint',
  },
];

export const awards: Array<{ place: string; name: string; project?: string }> = [
  { place: 'National champion', name: 'Microsoft APAC AI for Accessibility Hackathon 2023 (Vietnam)' },
  { place: 'Regional champion', name: 'Accessibility Design Competition 2023 (APAC)' },
  { place: 'National champion', name: 'RMIT Business Analytics Competition', project: 'rbac-system-design' },
  { place: 'Top 30 national', name: 'Unilever Future Leader League', project: 'ufll2023' },
];

export const social = {
  text: "Most of my time is spent as an engineer and PM building products that scale. But I've always been obsessed with the story behind the tech. I use these platforms to share my experiences and deep dive into everything from AI updates to hardware. This is basically my personal log of what I'm learning and building.",
  posts: [
    { platform: 'LinkedIn', title: 'LinkedIn post', src: 'https://www.linkedin.com/embed/feed/update/urn:li:activity:7280402427013382144', icon: Linkedin },
    { platform: 'Facebook', title: 'Facebook post', src: `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent('https://www.facebook.com/photo?fbid=3339865516197652&set=a.364455427072024')}&show_text=true&width=350`, icon: Facebook },
    { platform: 'TikTok', title: 'TikTok video', src: 'https://www.tiktok.com/embed/v2/7624782196674399495', icon: TikTokIcon },
    { platform: 'YouTube', title: 'YouTube Short', src: 'https://www.youtube.com/embed/253pLcwnCeQ', icon: Youtube },
  ],
};

export const contact = {
  title: "Let's build something great together.",
  text: "I'm currently open to new opportunities in product management. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
};
