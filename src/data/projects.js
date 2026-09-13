import pkt from "../assets/pkt.png";
import lucy from "../assets/lucy.png";
import nids from "../assets/nids-image.png";

export const projects = [
  {
    id: "ai-nids",
    name: "NIDS From Scratch",
    date: "May 2025 - Present",
    picture: nids,
    imageDesc: "Image of the NIDS interface",

    summary:
      "A network intrusion detection system built from scratch using Python that leverages large language models to assist with network threat analysis and AI-augmented intrusion detection.",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/kcvenkat/nids-from-scratch",
      },
    ],

    goal:
      "Design and implement a custom network intrusion detection system while learning packet inspection, threat detection, parser development, and AI-assisted cybersecurity workflows.",

    toolsUsed: [
      "Python",
      "Ubuntu",
      "Scapy",
      "tcpdump",
      "Gemini API",
    ],

    skillsLearned: [
      "Network Programming",
      "Packet Analysis",
      "System Architecture",
      "Concurrent Programming",
      "Threading",
      "Threat Detection",
      "Rule Engine Development",
      "Parser Design",
      "AI Agent Integration",
      "Performance Optimization",
      "Software Modularization"
    ],

    stepsTaken: [
      "Researched existing network intrusion detection systems and common threat detection methodologies.",
      "Designed a modular architecture separating packet capture, rule processing, threat analysis, and user interaction.",
      "Configured an Ubuntu virtual machine to stream captured packets for offline inspection.",
      "Implemented packet sniffing and protocol analysis using Scapy and tcpdump.",
      "Initially developed signature-based detection before redesigning the detection engine around a custom rule language.",
      "Designed a lightweight NIDS rule syntax inspired by Snort to simplify writing detection rules.",
      "Implemented multithreading so packet inspection, rule editing, and rule monitoring could run simultaneously.",
      "Integrated Google's Gemini API to provide AI-assisted threat explanations and remediation recommendations.",
      "Validated the system using simulated scans, spoofing attacks, and flood attacks."
    ],

    findings:
      "Building a custom rule language greatly improved the flexibility of the detection engine while AI augmentation provided valuable context for detected threats without replacing traditional signature-based detection. Combining deterministic rules with LLM-generated explanations produced a system that was both explainable and practical.",

    recommendation:
      "Future iterations could expand the rule language, integrate with SIEM platforms for centralized logging, implement native machine learning models, or migrate performance-critical components to C/C++ to support inline intrusion prevention.",

    lessonsLearned:
      "This project taught me how to architect modular systems, coordinate concurrent processes using multithreading, design a simple parsing language, and securely integrate cloud AI services into performance-sensitive cybersecurity applications."
  },

  {
    id: "network-sim",
    name: "Network Security Simulation",
    date: "June 2025 – May 2026",
    picture: pkt,
    imageDesc: "Diagram of the final enterprise network topology",

    summary:
      "Designed and implemented an enterprise-style network security simulation using Cisco Packet Tracer featuring VLAN segmentation, routing, firewall protection, DMZ architecture, and a formal NIST-based security assessment.",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/kcvenkat/network-simulation",
      },
      {
        label: "NIST SP 800-30 Risk Assessment",
        url: "https://drive.google.com/file/d/1YrsfRoQYSvcZauD8mixMO5DPmfri4oGz/view?usp=sharing",
      },
    ],

    goal:
      "Apply networking concepts in a realistic enterprise environment while learning how to design, secure, and assess production-style network infrastructure.",

    toolsUsed: [
      "Cisco Packet Tracer",
      "NIST SP 800-30",
      "NIST SP 800-53"
    ],

    skillsLearned: [
      "Subnetting",
      "TCP/IP Networking",
      "Static Routing",
      "802.1Q VLAN Trunking",
      "Router-on-a-Stick",
      "Network Segmentation",
      "NAT/PAT",
      "Access Control Lists (ACLs)",
      "Firewall Configuration",
      "DMZ Design",
      "Enterprise Network Architecture",
      "Risk Assessment"
    ],

    stepsTaken: [
      "Designed multiple network topologies before selecting a scalable star topology.",
      "Segmented institutions into VLANs representing departments and wireless networks.",
      "Configured Router-on-a-Stick inter-VLAN routing using 802.1Q trunking.",
      "Connected institutional routers through a centralized backbone network.",
      "Implemented static routing and NAT/PAT to simulate Internet connectivity.",
      "Applied ACLs using a deny-by-default security model.",
      "Configured a Cisco ASA firewall and established a DMZ for public-facing services.",
      "Deployed DHCP, DNS, and HTTP services.",
      "Conducted a NIST SP 800-30 risk assessment and mapped findings to NIST SP 800-53 controls."
    ],

    findings:
      "Proper network segmentation significantly reduced unnecessary communication while layered controls such as ACLs, firewall policies, and DMZ isolation provided effective defense in depth. Performing a structured risk assessment identified architectural weaknesses that were not immediately visible during implementation.",

    recommendation:
      "Future improvements include migrating to dynamic routing protocols such as OSPF, introducing redundant infrastructure for high availability, deploying IDS/IPS capabilities, and recreating portions of the network in GNS3 or EVE-NG for more advanced simulations.",

    lessonsLearned:
      "This project strengthened my understanding of enterprise networking by connecting theoretical concepts with practical implementation. I gained experience configuring routers, switches, firewalls, and security controls while learning how network design decisions affect security, scalability, and maintainability."
  },

  {
    id: "lucy-ai",
    name: "L.U.C.Y. - Voice Enabled AI Assistant",
    date: "September – December 2025",
    picture: lucy,
    imageDesc: "Terminal interface for L.U.C.Y.",

    summary:
      "Developed a modular voice-enabled AI assistant capable of understanding spoken commands, automating productivity tasks, and responding through speech synthesis using Google's Gemini API.",

    links: [
      {
        label: "GitHub",
        url: "https://github.com/kcvenkat/L.U.C.Y",
      },
    ],

    goal:
      "Build a personal AI assistant inspired by J.A.R.V.I.S. that automates everyday productivity tasks using natural voice interaction.",

    toolsUsed: [
      "Python",
      "Gemini API",
      "SpeechRecognition",
      "PyAudio",
      "pyttsx3",
      "Rich",
      "subprocess"
    ],

    skillsLearned: [
      "REST API Integration",
      "Natural Language Processing",
      "Speech Recognition",
      "Text-to-Speech",
      "Prompt Engineering",
      "Modular Software Design",
      "AI Workflow Automation",
      "Agentic Development"
    ],

    stepsTaken: [
      "Evaluated several language models before selecting Gemini for more reliable structured outputs.",
      "Integrated the Gemini API to convert natural language into executable commands.",
      "Implemented speech recognition for capturing spoken input.",
      "Added text-to-speech functionality for conversational responses.",
      "Created modules responsible for file creation, execution, and deletion using Python's subprocess library.",
      "Designed a modular architecture to simplify future expansion.",
      "Improved the terminal experience using the Rich formatting library."
    ],

    findings:
      "Reliable structured responses proved more valuable than local inference for automation workflows. Gemini consistently generated predictable outputs that were easier to parse, resulting in a significantly more dependable assistant.",

    recommendation:
      "Future versions could support local LLM inference, maintain long-term conversational memory, integrate with smart home devices, and adopt a planning-based agent framework capable of executing complex multi-step workflows autonomously.",

    lessonsLearned:
      "This project introduced me to AI API integration, prompt engineering, speech processing, modular software architecture, and the importance of building deterministic systems for reliable automation."
  }
];