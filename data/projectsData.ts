export interface Project {
  title: string
  description: string
  category: 'Research' | 'Security' | 'Systems' | 'Web'
  tags: string[]
  href?: string
  hrefLabel?: string
  repo?: string
  repoLabel?: string
  imgSrc?: string
  featured?: boolean
}

const projectsData: Project[] = [
  {
    title: 'ACSE-Eval: LLM Cloud Threat Modeling Benchmark',
    description:
      'Co-authored open-source benchmark of 100 production-grade AWS architecture scenarios with AWS CDK IaC and expert threat models aligned to STRIDE, MITRE ATT&CK, and OWASP Top 10. Published at AutonomousCyber / ESORICS 2025 (Springer LNCS).',
    category: 'Research',
    tags: ['AWS', 'Threat Modeling', 'LLMs', 'IaC', 'STRIDE'],
    href: 'https://arxiv.org/abs/2505.11565',
    hrefLabel: 'Read Paper',
    repo: 'https://huggingface.co/datasets/ACSE-Eval/ACSE-Eval',
    repoLabel: 'Hugging Face',
    featured: true,
  },
  {
    title: 'Thread-Safe Custom Malloc Library',
    description:
      'Custom C memory allocator implementing the buddy algorithm with a doubly linked free list, mmap() for allocations above 2048 bytes, sbrk() for smaller blocks, and thread-safe locking.',
    category: 'Systems',
    tags: ['C', 'Memory Allocator', 'Buddy Algorithm', 'mmap', 'Systems'],
    repo: 'https://github.com/swapnil-pathak/Malloc-Library',
    featured: true,
  },
  {
    title: 'Mini-DMTCP & Docker Container Checkpointing',
    description:
      'Process checkpoint/restart runtime in C (libckpt.so with SIGUSR2 checkpoint images) alongside DMTCP namespaces and cgroups plugin work for distributed Docker container checkpointing.',
    category: 'Systems',
    tags: ['C', 'DMTCP', 'Checkpointing', 'Linux', 'Docker'],
    href: 'https://github.com/swapnil-pathak/dmtcp',
    hrefLabel: 'DMTCP Fork',
    repo: 'https://github.com/swapnil-pathak/mini-DMTCP',
    featured: true,
  },
  {
    title: 'IP Spoofing & Packet Header Manipulation',
    description:
      'C++ networking and security implementation demonstrating raw IP packet header spoofing mechanics and non-blind session hijacking concepts.',
    category: 'Security',
    tags: ['C++', 'Networking', 'Packet Crafting', 'IP Spoofing'],
    repo: 'https://github.com/swapnil-pathak/IP-Spoofing',
  },
  {
    title: 'Voice Tampering Detection over WSN',
    description:
      'C++ audio forensics project analyzing microphone recordings over wireless sensor networks to detect deletion, obscuration, transformation, and synthesis tampering.',
    category: 'Security',
    tags: ['C++', 'Audio Forensics', 'WSN', 'Security'],
    repo: 'https://github.com/swapnil-pathak/voice-tampering-detection',
  },
  {
    title: 'Digital Signature Algorithm (DSA)',
    description:
      'From-scratch Python implementation of the Digital Signature Algorithm covering key generation, signing, and verification for applied cryptography study.',
    category: 'Security',
    tags: ['Python', 'Cryptography', 'DSA', 'Public-Key'],
    repo: 'https://github.com/swapnil-pathak/DSA',
  },
  {
    title: 'Leaky Bucket Rate-Limiting Algorithm',
    description:
      'Python implementation of the Leaky Bucket traffic-shaping and network congestion-control algorithm.',
    category: 'Systems',
    tags: ['Python', 'Networking', 'Rate Limiting', 'Algorithms'],
    repo: 'https://github.com/swapnil-pathak/Leaky-Bucket-Algorithm',
  },
  {
    title: 'TCP Socket Relay Chat Server',
    description:
      'Lightweight Python socket server relaying bidirectional real-time telnet sessions between connected clients.',
    category: 'Systems',
    tags: ['Python', 'TCP Sockets', 'Networking'],
    repo: 'https://github.com/swapnil-pathak/chat-server',
  },
  {
    title: 'Cache & RAM Memory Calculators',
    description:
      'Low-level C utilities for calculating CPU cache geometry, tag/index/offset bit layouts, and RAM addressing parameters.',
    category: 'Systems',
    tags: ['C', 'Computer Architecture', 'CPU Cache', 'Memory'],
    href: 'https://github.com/swapnil-pathak/ram-calculator',
    hrefLabel: 'RAM Calculator',
    repo: 'https://github.com/swapnil-pathak/cache-calculator',
  },
  {
    title: 'linpaws.net — Portfolio, Learn With Me & Blog',
    description:
      'This personal site built with Next.js App Router, Tailwind CSS v4, and MDX—featuring Markdown-driven work history, interactive Learn With Me security tracks, and HackTheBox writeups.',
    category: 'Web',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MDX'],
    href: 'https://linpaws.net',
    hrefLabel: 'Live Site',
    repo: 'https://github.com/swapnil-pathak/swapnil-pathak.github.io',
  },
]

export default projectsData
