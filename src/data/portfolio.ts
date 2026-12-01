export const person = {
  name: 'Yashvanth Raj R',
  email: 'yashvanthraj77@gmail.com',
  github: 'https://github.com/yash-the-ranger',
  linkedin: 'https://www.linkedin.com/in/yashvanth-raj-r-17569a250/',
}

export const facts = {
  mrr: 96360, subscribers: 3316, churn: 3.50, mape: 1.34,
  subscriptions: 5200, payments: 75880, listings: 30514, reviews: 990152,
  restaurants: 9551, votes: 444,
}
export const number = (value: number) => new Intl.NumberFormat('en-US').format(value)
export const currency = (value: number) => '$' + number(value)
export const percent = (value: number) => value.toFixed(2) + '%'

export interface Metric {
  name: string
  value: number
  description: string
  format: (value: number) => string
  scale?: 'count'
}
export interface Project {
  slug: string
  short: string
  title: string
  category: string
  color: string
  summary: string
  problem: string
  dataset: string
  workflow: string
  preparation: string
  implementation: string
  visualization: string
  findings: string[]
  recommendations: string[]
  pages: string[]
  tools: string[]
  metrics: Metric[]
  github?: string
}

function count(name: string, value: number, description: string): Metric {
  return { name, value, description, format: number, scale: 'count' }
}
const analyticsTools = ['Python', 'MySQL', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI']

export const projects: Project[] = [
  {
    github: 'https://github.com/yash-the-ranger/SaaS-Revenue-Churn-Forecasting-Analytics',
    slug: 'saas-analytics', short: 'SaaS', title: 'SaaS Revenue, Churn & Forecasting Analytics',
    category: 'Revenue Intelligence', color: '#25efb3',
    summary: 'Track recurring revenue, understand subscription churn, and forecast future MRR with a six-month holdout.',
    problem: 'A subscription business needs a consistent view of recurring revenue, payment activity and retention to identify where to investigate churn and plan ahead.',
    dataset: 'Subscription and payment-attempt records supported the analysis. December 2025 is the reporting month for MRR, subscribers and plan churn.',
    workflow: 'Prepare subscription and payment records, build analytical SQL views, examine retention cohorts, then evaluate an ARIMA forecast on a six-month holdout.',
    preparation: 'The source SQL uses distinct months from usage data. It groups payment attempts by payment month and counts subscribers active at month-end using subscription start and end dates.',
    implementation: 'MySQL analytical views supported reporting. Cohort analysis grouped subscribers over time. ARIMA(1,1,1) produced the January–June 2026 forecast and achieved 1.34% MAPE on the six-month holdout.',
    visualization: 'Five analytical Power BI pages cover revenue, retention and payments. The public export also contains a separate recommendations and conclusion page.',
    findings: ['Analyzed 5,200 subscriptions and 75,880 payment attempts.', 'December 2025 MRR was $96.36K across 3,316 subscribers.', 'Basic had the highest December 2025 churn at 3.50%.', 'The six-month holdout yielded 1.34% MAPE.'],
    recommendations: ['Investigate Basic plan cancellation reasons and compare retention by cohort before changing onboarding.', 'Track forecast error after each reporting period and reassess the model as new months arrive.'],
    pages: ['Executive overview', 'Revenue & growth analysis', 'Customer & retention analysis', 'Payment & subscription analysis', 'Cohort retention & insights'],
    tools: [...analyticsTools, 'ARIMA'],
    metrics: [
      { name: 'Monthly recurring revenue', value: facts.mrr, description: 'Analyzed MRR in December 2025.', format: currency },
      count('December subscribers', facts.subscribers, 'Subscribers recorded in December 2025.'),
      count('Payment attempts', facts.payments, 'Payment attempts included in the project scope.'),
      count('Subscriptions', facts.subscriptions, 'Subscriptions included in the project scope.'),
      { name: 'Basic plan churn', value: facts.churn, description: 'Highest plan churn in December 2025.', format: percent },
      { name: 'Forecast MAPE', value: facts.mape, description: 'Mean absolute percentage error on a six-month holdout. Forecast period: January–June 2026.', format: percent },
    ],
  },
  {
    github: 'https://github.com/yash-the-ranger/airbnb-pricing-customer-intelligence-Sarva-sundarsanaa-academy',
    slug: 'airbnb-analytics', short: 'Airbnb', title: 'Airbnb Pricing & Customer Intelligence System',
    category: 'Customer & Marketplace Analytics', color: '#ff657d',
    summary: 'Analyze marketplace supply, pricing and review engagement across listings, hosts and neighborhoods.',
    problem: 'Marketplace teams need comparable segments to study how listing supply, pricing and customer engagement differ.',
    dataset: 'The analysis covered 30,514 listings and 990,152 review records.',
    workflow: 'Validate listing IDs and remove duplicates, segment listings by pricing, stay type and host, then explore availability and engagement.',
    preparation: 'Listing ID validation and duplicate removal prepared the data for listing and review analysis.',
    implementation: 'The analysis compared segments by pricing, stay type and host, and examined review engagement by neighbourhood and room type.',
    visualization: 'The project produced a three-page Power BI dashboard. The portfolio previews introduce the analytical topics and available totals.',
    findings: ['Analyzed 30,514 listings and 990,152 review records.', 'Compared engagement by neighbourhood and room type.', 'Built a three-page Power BI dashboard.'],
    recommendations: ['Benchmark prices within comparable stay types and neighbourhoods.', 'Compare availability alongside review engagement before prioritizing a segment.'],
    pages: ['Marketplace scope', 'Pricing and availability', 'Customer engagement'],
    tools: analyticsTools,
    metrics: [count('Listings', facts.listings, 'Listings analyzed across marketplace segments.'), count('Review records', facts.reviews, 'Review records analyzed for customer engagement.')],
  },
  {
    github: 'https://github.com/yash-the-ranger/Zomato-Market-Analysis-Sarva-sundarsanaa-academy',
    slug: 'zomato-analytics', short: 'Zomato', title: 'Zomato Restaurant Market Analysis',
    category: 'Market Intelligence', color: '#fb526d',
    summary: 'Explore restaurant pricing, cuisines and service availability. Identify highly rated restaurants with room to improve visibility.',
    problem: 'Restaurant operators and marketplace teams need to understand where engagement differs by price and which restaurants may benefit from better visibility.',
    dataset: 'The analysis covered 9,551 restaurants and considered pricing, cuisine, ratings, votes and service availability.',
    workflow: 'Compare pricing and service segments, summarize ratings and votes, then apply visibility criteria to identify candidates for follow-up.',
    preparation: 'The analysis treated rating and vote volume as separate signals. Detailed cleaning records are unavailable.',
    implementation: 'Price Range 3 engagement used average votes per restaurant. The visibility screen combined a rating of at least 3.5 with below-median votes.',
    visualization: 'The project produced a four-page Power BI dashboard. Portfolio previews use the available aggregates and criteria.',
    findings: ['Analyzed 9,551 restaurants.', 'Price Range 3 averaged approximately 444 votes per restaurant.', 'The visibility screen identified candidates with ratings of at least 3.5 and below-median votes.'],
    recommendations: ['Pilot visibility improvements for the flagged restaurants and monitor engagement.', 'Compare service availability and cuisine by price segment before prioritizing new offerings.'],
    pages: ['Restaurant scope', 'Price and engagement', 'Cuisine and services', 'Visibility criteria'],
    tools: analyticsTools,
    metrics: [count('Restaurants', facts.restaurants, 'Restaurants included in the market analysis.'), { name: 'Average votes', value: facts.votes, description: 'Approximate votes per restaurant in Price Range 3.', format: value => '≈' + number(value) }, { name: 'Rating threshold', value: 3.5, description: 'Visibility candidates scored at least 3.5 and had below-median votes.', format: value => '≥' + value.toFixed(1) }],
  },
  {
    slug: 'ai-pharma', short: 'Applied AI', title: 'AI-Powered Pharmaceutical Sales Representative',
    category: 'Applied Artificial Intelligence', color: '#38bdf8',
    summary: 'Support pharmaceutical communication with retrieval-augmented generation, role-based dashboards and proposal workflows.',
    problem: 'Pharmaceutical communication workflows need a structured way to manage proposals, decisions and follow-ups alongside contextual retrieval.',
    dataset: 'The platform used PostgreSQL for structured records and FAISS for similarity-based retrieval. Source materials and record counts are unavailable.',
    workflow: 'Retrieve relevant context with FAISS, use GPT-4o-mini through the API and manage proposals, decisions and follow-ups through role-based dashboards.',
    preparation: 'The design separates structured application records from retrieval artifacts.',
    implementation: 'FastAPI serves the application. FAISS provides similarity-based retrieval for RAG, GPT-4o-mini supports generation, and PostgreSQL manages structured data.',
    visualization: 'The architecture diagram summarizes the application components and their relationships. Source dashboard exports are unavailable.',
    findings: ['Integrated GPT-4o-mini and FAISS retrieval.', 'Implemented role-based dashboards and proposal management.', 'Supported decision tracking and follow-up management.'],
    recommendations: ['Evaluate retrieval quality with approved examples before expanding coverage.', 'Use human review for generated content before external communication.'],
    pages: [], tools: ['FastAPI', 'PostgreSQL', 'FAISS', 'RAG'], metrics: [],
  },
]

const galleryDescriptions: Record<string, string[]> = {
  'saas-analytics': ['Executive reporting across revenue, subscribers and retention.', 'Recurring revenue, growth and forecast reporting.', 'Subscriber activity and churn reporting.', 'Payment results and subscription reporting.', 'Retention by subscriber cohort.'],
  'airbnb-analytics': ['Dataset scope for the listing and review analysis.', 'Pricing comparisons by stay type, host segment and availability.', 'Review engagement by neighbourhood and room type.'],
  'zomato-analytics': ['The number of restaurants included in the market analysis.', 'Average votes per restaurant for Price Range 3.', 'Cuisine categories and service availability were included in the analysis.', 'A rating of at least 3.5 and below-median votes identified candidates for visibility improvements.'],
}

export const gallery = projects.flatMap(project => project.pages.map((title, index) => ({
  id: project.slug + '-' + index, project, title, index,
  description: galleryDescriptions[project.slug][index],
  image: project.slug === 'saas-analytics' ? '/dashboards/saas-' + (index + 1) + '.webp' : undefined,
})))
