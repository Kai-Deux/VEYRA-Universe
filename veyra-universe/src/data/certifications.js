import cyberSecurityImage from "../assets/certifications/cyber-security-basics.png";
import cloudSecurityImage from "../assets/certifications/cloud-security-fundamentals.png";
import cyberSecurityAnalystImage from "../assets/certifications/cyber-security-analyst-certificate.png";
import codeQuestImage from "../assets/certifications/wethinkcode-codequest.webp";

const certifications = [
  {
    id: "cyber-security-basics",
    title: "Cyber Security Basics",
    provider: "EduCourse",
    category: "Cybersecurity Foundations",
    status: "Completed",
    completionDate: "2026-12-14",
    skills: [
      "Cyber threat identification",
      "Account and device security",
      "Data protection",
      "Network and Wi-Fi security",
      "Security best practices",
    ],
    image: cyberSecurityImage,
  },
  {
    id: "cloud-security-fundamentals",
    title: "Cloud Security Fundamentals",
    provider: "EduCourse",
    category: "Cloud Security",
    status: "Completed",
    completionDate: "2026-12-19",
    skills: [
      "Identity and access management",
      "Cloud network security",
      "Security monitoring and logging",
      "Cloud incident response",
      "Cloud governance and risk management",
    ],
    image: cloudSecurityImage,
  },
  {
    id: "cybersecurity-analyst",
    title: "Cyber Security Analyst",
    provider: "EduCourse",
    category: "Security Operations",
    status: "Completed",
    completionDate: "2026-12-26",
    skills: [
      "Cybersecurity fundamentals",
      "Network security",
      "Risk management",
      "Security tools",
      "Incident response",
      "Security monitoring",
      "Security reporting",
      "Compliance and ethics",
      "Data protection",
    ],
    image: cyberSecurityAnalystImage,
  },
    {
    id: "wethinkcode-codequest",
    title: "CodeQuest Track",
    provider: "WeThinkCode_",
    category: "Computational Thinking & Programming",
    status: "Completed",
    completionDate: "2026-12-26",
    skills: [
      "Planning and computational thinking",
      "Python programming",
      "Java programming",
      "Professional communication",
      "CV writing",
    ],
    image: codeQuestImage,
  },
];

export default certifications;
