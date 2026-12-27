export interface Project {
  title: string
  description: string
  category: 'Security' | 'Research' | 'Systems' | 'Web'
  tags: string[]
  href?: string
  repo?: string
  imgSrc?: string
  featured?: boolean
}

const projectsData: Project[] = [
  {
    title: 'IoT Firmware Automated Fuzzing',
    description:
      'Research at Northeastern University’s Cybersecurity and Privacy Institute focused on designing and building an automated fuzzing pipeline to uncover memory-safety bugs in embedded IoT firmware.',
    category: 'Research',
    tags: ['IoT Security', 'Fuzzing', 'Firmware', 'Linux', 'C'],
    href: '/about',
    featured: true,
  },
  {
    title: 'HackTheBox & Offensive Security Writeups',
    description:
      'Detailed penetration-testing walkthroughs covering enumeration, privilege escalation, cryptography challenges, reverse engineering, and post-exploitation techniques.',
    category: 'Security',
    tags: ['Pentesting', 'HackTheBox', 'Linux', 'Crypto', 'Reverse Engineering'],
    href: '/blog',
    featured: true,
  },
  {
    title: 'Security Essentials Tutorials',
    description:
      'Structured hands-on guides breaking down network enumeration, memory management, transport protocols, and binary exploitation fundamentals from first principles.',
    category: 'Systems',
    tags: ['Memory Safety', 'Networking', 'Assembly', 'Enumeration'],
    href: '/tutorials',
    featured: true,
  },
]

export default projectsData
