export interface Project {
  title: string
  description: string
  category: 'Research' | 'Security' | 'Systems' | 'Web'
  tags: string[]
  href?: string
  repo?: string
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
    repo: 'https://huggingface.co/datasets/ACSE-Eval/ACSE-Eval',
    featured: true,
  },
  {
    title: 'IoT Firmware Automated Fuzzing',
    description:
      'Security research at Northeastern University’s Cybersecurity and Privacy Institute: built an automated AFL fuzzing pipeline and discovered 5 critical vulnerabilities in operating system libraries and embedded IoT firmware.',
    category: 'Research',
    tags: ['AFL Fuzzing', 'IoT Security', 'Firmware', 'Linux', 'C'],
    href: '/work',
    featured: true,
  },
  {
    title: 'Discovery & Registration Protocol for IoT Devices',
    description:
      'Designed a secure discovery and lightweight certificate-based registration protocol for trustworthy IoT devices, integrating service authorization, malicious device detection, RBAC, and cloud IAM.',
    category: 'Security',
    tags: ['IoT Security', 'PKI', 'RBAC', 'Cloud IAM'],
    featured: true,
  },
  {
    title: 'Docker Container Checkpointing with DMTCP',
    description:
      'Led development of a Linux namespaces and cgroups plugin in DMTCP enabling checkpoint and restart of distributed Docker containers via REST APIs, a custom init signal handler, and DynInst process instrumentation.',
    category: 'Systems',
    tags: ['Docker', 'DMTCP', 'Linux Cgroups', 'Namespaces', 'C++'],
  },
  {
    title: 'Penetration Testing & Exploit Development',
    description:
      'Hands-on offensive security suite covering EC2 penetration testing, a fuzz-discovered null-byte flooding DoS exploit in C, kernel privilege escalation to root, and service exploitation with Nmap and Metasploit.',
    category: 'Security',
    tags: ['Exploit Dev', 'Fuzzing', 'C', 'Metasploit', 'Pentesting'],
    href: '/blog',
  },
  {
    title: 'System & Network Hardening Automation',
    description:
      'Hardened Linux hosts with SELinux, xinetd, rsyslog, and AIDE file integrity monitoring; integrated Splunk alerting dashboards, OpenVAS vulnerability scanning, and automated Python/Cron security checks.',
    category: 'Security',
    tags: ['SELinux', 'Splunk', 'OpenVAS', 'AIDE', 'Python'],
  },
  {
    title: 'Enterprise PKI Deployment with EJBCA',
    description:
      'Deployed an internal Certificate Authority using EJBCA, issuing and managing CA-signed end-entity TLS certificates for Apache web servers.',
    category: 'Security',
    tags: ['PKI', 'EJBCA', 'TLS/SSL', 'Apache'],
  },
  {
    title: 'Attribute-Based Access Control (ABAC) on x86duino',
    description:
      'Implemented fine-grained Attribute-Based Access Control in Java on x86duino embedded hardware to enforce authorization policies on constrained IoT endpoints.',
    category: 'Systems',
    tags: ['ABAC', 'Embedded', 'Java', 'Access Control'],
  },
  {
    title: 'Network Packet Sniffer & Anomaly Detector',
    description:
      'Built a raw packet capture and analysis tool in C++ and Python to inspect IP headers and flag anomalous traffic patterns.',
    category: 'Systems',
    tags: ['C++', 'Python', 'Networking', 'Packet Analysis'],
  },
]

export default projectsData
