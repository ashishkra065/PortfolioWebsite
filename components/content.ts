export const email = "ashishkrao3@gmail.com";
export const linkedin = "https://www.linkedin.com/in/ashish-kumar0509";
export const resume = "/Ashish-Kumar-Resume.pdf";
export const navigation = ["Work", "Experience", "About", "Contact"] as const;

export type Project = {
  id: string;
  title: string;
  context: string;
  summary: string;
  highlight: string;
  tags: string[];
  problem: string;
  approach: string;
  challenge: string;
  result: string;
};

export const projects: Project[] = [
  {
    id: "platform",
    title: "Payment Infrastructure on AWS",
    context: "Paytm",
    summary: "Automated releases and rollback for payment services on Amazon EKS.",
    highlight: "Java 8 → 21",
    tags: ["AWS EKS", "Jenkins", "ArgoCD", "Helm"],
    problem: "A release can interrupt merchant checkout or reconciliation. Canary deployments let the team check for regressions before expanding a rollout.",
    approach: "I built Jenkins pipelines to lint, test, scan and publish images to ECR. ArgoCD applied the reviewed configuration to EKS. I linked deployment IDs and image digests to logs and dashboards.",
    challenge: "The Java migration had to account for deprecated APIs and peak traffic. I refreshed container images, added CI checks and load-tested each wave before promoting it.",
    result: "I led the migration from Java 8 to Java 21 in phases. Canary deployments rolled back automatically when latency or error rates crossed their budgets. On-call engineers could trace an incident to a specific build and revision."
  },
  {
    id: "transmission",
    title: "Secure Image Transmission",
    context: "Major project",
    summary: "A real-time image transfer prototype using hybrid AES–ECC encryption.",
    highlight: "<300 ms in lab",
    tags: ["Python", "AES-256", "ECC", "OpenCV"],
    problem: "The goal was to send images in real time while keeping them private and letting the receiver verify their integrity.",
    approach: "I built a modular Python client and server with UDP and WebSockets. The prototype combined elliptic-curve key exchange, AES-256 encryption and integrity checks with OpenCV and PIL previews.",
    challenge: "Key exchange, encryption and verification all had to fit within the time available for each image. I evaluated latency and integrity together under controlled conditions.",
    result: "Lab tests on 100+ images recorded zero integrity failures and less than 300 ms of latency per image."
  },
  {
    id: "firmware",
    title: "IoT Soundbox Firmware Delivery",
    context: "Paytm",
    summary: "Staged over-the-air firmware updates across Soundbox hardware models.",
    highlight: "20+ device models",
    tags: ["AWS IoT Core", "Jenkins", "S3"],
    problem: "Different Soundbox models need their own firmware packages. A rollout must reach the intended devices and expand only when telemetry supports it.",
    approach: "I operated linked Jenkins stages that built, signed and compressed each model’s delta update. Job documents included SHA-256 hashes and presigned S3 URLs for AWS IoT Core.",
    challenge: "Each release required the right device groups, rollout rates, reboot settings and priorities. I targeted cohorts and checked telemetry before widening a rollout.",
    result: "The workflow supported delta firmware updates across 20+ hardware models, including Oakter, LIT, Walnut, PAX and Momagic."
  },
  {
    id: "papers",
    title: "Research Paper Summarizer",
    context: "Independent project",
    summary: "A chat interface for summarizing research papers from PDFs or pasted text.",
    highlight: "PDF + text input",
    tags: ["React", "Express", "MongoDB", "Gemini API"],
    problem: "Literature review can involve a full PDF or a passage copied from a paper. Both inputs need to work in the same chat interface.",
    approach: "I connected a React chat interface to a Node.js and Express API with MongoDB. PDF.js extracted uploaded text and the Google Gemini API generated summaries.",
    challenge: "The app needed protected routes and a reproducible setup. I used JWT authentication with bcrypt, packaged services with Docker Compose and configured GitHub Actions for CI.",
    result: "Users could sign in, upload a PDF or paste text, and request a summary. I documented the setup for the containerized services."
  }
];

export const timeline = [
  {
    organization: "Paytm", role: "DevOps Intern, Payment Infrastructure",
    location: "Noida, India", dates: "Oct 2026 – Present",
    details: [
      "Built Jenkins pipelines and used ArgoCD to deploy payment services on AWS EKS, with canary releases and automated rollback.",
      "Connected Prometheus, Grafana and ELK to build and deployment IDs so on-call engineers could trace merchant incidents.",
      "Managed staged firmware updates for 20+ IoT Soundbox hardware models."
    ]
  },
  {
    organization: "Wintech Engineers", role: "Cybersecurity Intern",
    location: "Ludhiana, India", dates: "Jun 2025 – Sep 2026",
    details: [
      "Built the website’s front end and Python backend, connecting the interface to Flask APIs.",
      "Added request validation, parameterized queries and CSRF protection. Documented 15+ vulnerabilities and helped resolve all high-risk findings before launch."
    ]
  },
  {
    organization: "Aditya Birla Group (Century Enka)", role: "Cybersecurity Intern / Graduate Engineer Trainee",
    location: "Pune, India", dates: "Aug 2024 – May 2025",
    details: [
      "Supported a 250-user manufacturing network with FortiGate policies and VLANs separating the shop floor from corporate systems.",
      "Investigated CrowdStrike Falcon alerts and helped harden servers, wireless access points and switches.",
      "Led cybersecurity awareness sessions for groups of 20 to 30 non-technical staff."
    ]
  },
  {
    organization: "Amity University", role: "B.Tech in Information Technology",
    location: "Noida, India", dates: "Sep 2020 – Jul 2024",
    details: [
      "Graduated with a CGPA of 7.26/10. Coursework included cloud security, computer networks and operating systems.",
      "Represented a cohort of about 80 students throughout the degree and participated in 10+ CTF events."
    ]
  }
];

export const skills = {
  "Languages & systems": ["Python", "C", "C++", "Java", "Bash", "Linux", "Git"],
  "Cloud & platforms": ["AWS", "EKS", "ECR", "IAM", "VPC", "S3", "Lambda", "IoT Core", "Route 53", "Systems Manager", "KMS", "CloudWatch", "GuardDuty"],
  "Platform engineering": ["Jenkins", "ArgoCD", "Docker", "Kubernetes", "Helm", "Terraform", "Ansible"],
  "Observability": ["Prometheus", "Grafana", "Elasticsearch", "Kibana", "Logstash", "Filebeat"],
  "Caching & streaming": ["Redis", "Apache Kafka"],
  "Security": ["TLS", "Vault", "AWS Secrets Manager", "Fortinet NGFW", "VLAN design", "OWASP Top 10", "Burp Suite", "Nmap", "Wireshark", "Nessus", "Trivy"]
};

export const certifications = [
  "CompTIA Security+ (SY0-701)", "AWS Certified Solutions Architect – Associate",
  "ITIL v4 Foundation", "Fortinet Certified Associate in Cybersecurity",
  "Google Cybersecurity Professional Certificate", "ISC2 Cryptography (Coursera)"
];
