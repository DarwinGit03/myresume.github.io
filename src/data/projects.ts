export type Project = {
  title: string
  type: string
  summary: string
  image: string
  alt: string
  tools: string[]
  demoUrl?: string
  repositoryUrl?: string
}

export const schoolProjects: Project[] = [
  {
    title: 'Laundry Management System',
    type: 'Web · Desktop · Mobile',
    summary: 'A multi-platform project for managing laundry operations and records.',
    image: '/assets/laundry.png',
    alt: 'Laundry management system project screen',
    tools: ['HTML / CSS / JavaScript', 'VB.NET', 'MySQL', 'MIT App Inventor'],
  },
  {
    title: 'Resort Management System',
    type: 'Web · Mobile',
    summary: 'A resort website and management system concept with a companion Android app.',
    image: '/assets/resort.png',
    alt: 'Resort management system project screen',
    tools: ['Web', 'Android', 'MySQL'],
  },
  {
    title: 'HOA Account System',
    type: 'Web · Mobile',
    summary: 'An account and records project for a homeowners association.',
    image: '/assets/hoa.png',
    alt: 'Homeowners association account project screen',
    tools: ['Web', 'Firebase', 'MIT App Inventor'],
  },
  {
    title: 'Business & E-commerce Concept',
    type: 'Business concept',
    summary: 'A small business concept supported by a website and spreadsheet tools.',
    image: '/assets/business.png',
    alt: 'Business and e-commerce project screen',
    tools: ['Web', 'Spreadsheets'],
  },
  {
    title: 'Gym Management System',
    type: 'Web · Desktop · Mobile',
    summary: 'A multi-platform management system concept for gym operations.',
    image: '/assets/gym.png',
    alt: 'Gym management system project screen',
    tools: ['VB.NET', 'MySQL', 'Android'],
  },
  {
    title: 'PWD & Senior Citizen System',
    type: 'Web · Desktop',
    summary: 'A records management project for persons with disabilities and senior citizens.',
    image: '/assets/pwd.png',
    alt: 'PWD and senior citizen system project screen',
    tools: ['VB.NET', 'Firebase', 'Web'],
  },
  {
    title: 'Health Center Management System',
    type: 'Desktop · Mobile',
    summary: 'A health center system concept with desktop and Android components.',
    image: '/assets/health.png',
    alt: 'Health center management system project screen',
    tools: ['VB.NET', 'Firebase', 'Android'],
  },
  {
    title: 'Networking & Cabling',
    type: 'Networking',
    summary: 'Hands-on practice with peer-to-peer networking, cable management, and basic Cisco tasks.',
    image: '/assets/cabling.PNG',
    alt: 'Networking and cabling project',
    tools: ['Networking', 'Basic Cisco'],
  },
]

// Add completed client or freelance projects here when ready.
export const workProjects: Project[] = []
