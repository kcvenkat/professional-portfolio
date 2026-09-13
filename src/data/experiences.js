import hshake from "../assets/handshake.jpg";
import fci from "../assets/FCI.png";
import csfi from "../assets/csfi.png";
import fulton from "../assets/fulton.png";

export const experiences = [
    {
    id: "it-support",
    title: "IT Systems Support Engineer",
    company: "ASU School for Engineering of Matter, Transport, and Energy",
    date: "June 2026 – Present",

    picture: fulton,
    imageDesc: "Fulton Schools of Engineering logo",

    summary:
      "Provide endpoint and identity management support for university faculty and staff by deploying workstations, administering user accounts, automating provisioning workflows, and remediating security vulnerabilities.",

    responsibilities: [
      "Configured, deployed, and maintained Windows and macOS workstations for faculty and staff.",
      "Installed operating systems, software, updates, and resolved hardware and network connectivity issues.",
      "Automated workstation provisioning and Active Directory domain join processes using PowerShell.",
      "Managed support requests through ServiceNow while administering Active Directory user accounts and resolving authentication issues.",
      "Remediated endpoint security vulnerabilities by applying operating system and software patches in accordance with university IT security standards."
    ],

    toolsUsed: [
      "PowerShell",
      "Active Directory",
      "ServiceNow",
      "Windows",
      "macOS"
    ],

    skillsDeveloped: [
      "Endpoint Administration",
      "Windows & macOS System Administration",
      "PowerShell Scripting",
      "Identity & Access Management",
      "Technical Troubleshooting",
      "IT Service Management",
      "Patch Management",
      "Endpoint Security"
    ],

    accomplishments: [
      "Automated Active Directory domain join workflows using PowerShell to reduce manual workstation provisioning time.",
      "Maintained Windows and macOS endpoints through deployment, imaging, software installation, and lifecycle support.",
      "Resolved authentication, access, and hardware issues while managing support requests through ServiceNow.",
      "Strengthened endpoint security by remediating vulnerabilities identified through ASU's enterprise security scanning platform."
    ],

    lessonsLearned:
      "Working in enterprise IT strengthened my understanding of endpoint management, identity administration, automation, and operational cybersecurity. It also reinforced the importance of balancing user support with secure system administration.",

    links: []
  },
  {
    id: "csfi",
    title: "Cyber Threat Intelligence Intern",
    company: "Cyber Security Forum Initiative (CSFI)",
    date: "June 2026 – August 2026",

    picture: csfi,
    imageDesc: "Cyber Security Forum Initiative logo",

    summary:
      "Conducted cyber threat intelligence research on ransomware syndicates by analyzing malware, documenting adversary tactics, and producing actionable intelligence reports.",

    responsibilities: [
      "Researched ransomware syndicates to identify malware, attack campaigns, and adversary infrastructure.",
      "Conducted malware analysis to identify tactics, techniques, and procedures (TTPs).",
      "Mapped ransomware behavior to the MITRE ATT&CK and D3FEND frameworks.",
      "Documented CVEs, Indicators of Compromise (IoCs), malware families, and historical campaigns for Requests for Information (RFIs).",
      "Authored cyber threat intelligence reports communicating technical findings to the CSFI research team."
    ],

    toolsUsed: [
      "VirusTotal",
      "MITRE ATT&CK",
      "MITRE D3FEND",
      "OSINT Sources",
      "Threat Intelligence Reports"
    ],

    skillsDeveloped: [
      "Cyber Threat Intelligence",
      "Malware Analysis",
      "Threat Actor Profiling",
      "Threat Intelligence Reporting",
      "OSINT Research",
      "MITRE ATT&CK Mapping",
      "Defensive Framework Analysis"
    ],

    accomplishments: [
      "Awarded the Dr. Edmund Locard Award as the top-performing intern in the Summer 2026 internship cohort.",
      "Authored four ransomware threat intelligence reports covering active threat actors.",
      "Mapped ransomware behavior to 13+ MITRE ATT&CK techniques and corresponding D3FEND countermeasures.",
      "Researched ransomware campaigns by documenting CVEs, malware families, and Indicators of Compromise (IoCs)."
    ],

    lessonsLearned:
      "This internship strengthened my ability to analyze adversary behavior, transform technical findings into actionable intelligence, and communicate cybersecurity research using industry-standard frameworks.",

    links: [
      {
        label: "Dr. Edmund Locard Award",
        url: "https://drive.google.com/file/d/1OrFRW55VBi6SeO94mMvBKQylBjDrBita/view?usp=sharing"
      }
    ]
  },

  {
    id: "real-time-services",
    title: "Team Lead",
    company: "ASU EPICS / Florida Community Innovation",
    date: "January 2026 – May 2026",

    picture: fci,
    imageDesc: "Florida Community Innovation logo",

    summary:
      "Led a five-person Agile software engineering team to develop a prototype that integrated real-time shelter bed availability into the Florida Resource Map.",

    responsibilities: [
      "Led sprint planning, delegated development tasks, and coordinated project milestones.",
      "Interviewed community stakeholders to gather requirements and define project objectives.",
      "Evaluated hardware and software approaches before selecting a software-first solution.",
      "Designed database schema modifications to support shelter bed availability data.",
      "Collaborated with the Florida Resource Map development team throughout implementation.",
      "Presented technical recommendations and the completed prototype to project stakeholders."
    ],

    toolsUsed: [
      "React.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "Git"
    ],

    skillsDeveloped: [
      "Technical Leadership",
      "Agile Development",
      "Requirements Gathering",
      "Stakeholder Communication",
      "Database Design",
      "Full-Stack Development",
      "Solution Architecture"
    ],

    accomplishments: [
      "Led a multidisciplinary team through a complete Agile development sprint.",
      "Designed a software-first solution that eliminated the need for additional hardware.",
      "Extended the Florida Resource Map database schema to support shelter bed availability.",
      "Delivered a functional prototype addressing a real community need."
    ],

    lessonsLearned:
      "Leading this project reinforced the importance of communication, stakeholder collaboration, and thoughtful system design alongside technical implementation.",

    links: [
      {
        label: "Florida Resource Map",
        url: "https://www.floridaresourcemap.org/"
      }
    ]
  },

  {
    id: "ai-trainer",
    title: "AI Trainer Fellow",
    company: "Handshake AI",
    date: "December 2025 – March 2026",

    picture: hshake,
    imageDesc: "Handshake AI logo",

    summary:
      "Evaluated multimodal AI model outputs for quality, safety, and alignment while providing structured feedback to improve model performance.",

    responsibilities: [
      "Reviewed AI-generated text, audio, and interface outputs for quality and policy compliance.",
      "Performed multimodal data annotation across multiple machine learning task types.",
      "Provided structured feedback to improve model performance and alignment.",
      "Applied AI evaluation guidelines to assess safety, correctness, and overall quality."
    ],

    toolsUsed: [
      "Handshake Platform",
      "Multimango",
      "NIST AI RMF"
    ],

    skillsDeveloped: [
      "AI Safety Evaluation",
      "Prompt Evaluation",
      "Quality Assurance",
      "Multimodal Data Annotation",
      "Model Alignment",
      "Risk Assessment"
    ],

    accomplishments: [
      "Reviewed over 100 AI model outputs across text, audio, and UI evaluation tasks.",
      "Maintained quality ratings approaching the organization's benchmark for excellent performance.",
      "Self-studied the NIST AI Risk Management Framework to improve evaluation accuracy and consistency."
    ],

    lessonsLearned:
      "This experience deepened my understanding of AI alignment, evaluation methodology, and responsible AI development while strengthening my interest in AI security and safety.",

    links: []
  }
];