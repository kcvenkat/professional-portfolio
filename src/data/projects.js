import pkt from "../assets/pkt.png";
import lucy from "../assets/lucy.png";

export const projects = [
    {
        id: "network-sim",
        name: "Network Security Simulation",
        date: "June 2025 – May 2026",
        desc: "A network simulation of a secure environment using Cisco Packet Tracer.",
        picture: pkt,
        imageDesc: "Diagram of final network topology",
        
        skillsUsed: [
            "Subnetting",
            "TCP/IP Networking",
            "Routing",
            "DMZ Architecture",
            "802.1Q VLAN Trunking",
            "Cisco ASA Configuration",
            "NIST RMF",
            "Access Control List (ACL) Configuration"
        ],

        inspiration:
            "While teaching myself network protocols, I had a difficult time absorbing the concepts without implementing them practically. Sure, I could recite the three steps of the TCP handshake, but I couldn't visualize myself configuring or implementing the protocol itself. So naturally, I began looking for a software where I could explore these connections and experiment with topologies and eventually stumbled upon Cisco Packet Tracer.",

        process:
            "The project began as a basic topology and routing exercise before evolving into a complete enterprise-style network security simulation. I first designed and tested multiple network topologies to understand the tradeoffs between bus, ring, star, and mesh architectures before settling on a star topology with centralized backbone routing.\n\nEach institution within the simulated town was segmented into separate VLANs representing different departments and wireless networks. I implemented 802.1Q trunking and Router-on-a-Stick inter-VLAN routing to allow communication between segmented subnets while maintaining logical isolation.\n\nAfter establishing local network functionality, I connected all institution routers through a centralized backbone network simulating internet infrastructure. Static routing tables were configured to manage inter-network communication, followed by NAT/PAT implementation to simulate real-world internet behavior and hide internal private addressing.\n\nThe project later evolved into a network security audit simulation. I implemented perimeter ACL filtering, deny-by-default policies, DMZ segmentation, static NAT for public-facing services, and a Cisco ASA 5506-X firewall separating internal employee networks from externally accessible infrastructure.\n\nFinally, I configured DHCP, DNS, and HTTP services to host internal documentation and conducted a formal NIST SP 800-30 risk assessment mapped against NIST SP 800-53 security controls to identify and remediate architectural weaknesses within the simulated environment.",

        coursework: [
            "Google Professional Cybersecurity Certificate"
        ],

        relatedLinks: [
            {label: "Github", url: "https://github.com/kcvenkat/network-simulation"},
            {label: "NIST SP 800-30 Risk Assessment Report", url: "https://drive.google.com/file/d/1YrsfRoQYSvcZauD8mixMO5DPmfri4oGz/view?usp=sharing"},

        ]
    },
    {
        id: "lucy-ai",
        name: "L.U.C.Y - Voice Enabled A.I. Assistant",
        date: "September – December 2025",
        desc: "Voice-enabled AI assistant to assist in automating productivity.",
        imageDesc: "Image of terminal interface",
        picture: lucy,

        skillsUsed: [
            "Python",
            "Modular Development",
            "Speech Recognition",
            "Natural Language Processing",
            "Agentic Development",
            "AI Workflow Automation",
            "REST API Integration"
        ],

        inspiration: "My favorite superhero is Iron Man. I remember thinking to myself while watching the movies, \"Wouldn't it be nice if I could have something like J.A.R.V.I.S that could help me be more productive?\" I decided to build L.U.C.Y (Literally Understands Commands and Yaps) to make simple scripts that I made on a day-to-day basis, like a calorie calculator or a timer, to increase my productivity.",

        process: "Since I had never called AI-based APIs in the past, I started with research on what AI to use. Initially, I leaned towards Ollama with its powerful locally hosted AI model. However, despite my detailed system prompt, Ollama kept returning improperly formatted strings and I was unable to parse this data accurately to execute actions. As a result, I decided to pivot to Google's Gemini. While it needed an Internet connection to function, it provided vastly more accurate strings of parsable data with the same system prompt.\n\n After learning how to call the Gemini API to extract its natural language response, I started writing the programs to gather speech input and allow the AI to give text-to-speech output using the Python pyttsx3, Speech Recognition, and PyAudio libraries. Then, I made another module to handle file creation, execution, and deletion using the Python subprocess library. Finally, I used the Rich library for terminal UI formatting.",

        relatedLinks: [
            {label: "Github", url: "https://github.com/kcvenkat/L.U.C.Y"},
        ]
    },
]