import serviceDeskImage from "../assets/projects/servicedesk-api.png";
import physioconnectImage from "../assets/projects/physioconnect-api.png";
import orderblockImage from "../assets/projects/orderblock-backtest.png";
import calculatorImage from "../assets/projects/smart-calculator.png";
import plannerImage from "../assets/projects/daily-planner.png";
import northlineImage from "../assets/projects/northline-website.png";
import kivanaImage from "../assets/projects/kivana-website.png";
import rohishaPortfolioImage from "../assets/projects/rohisha-portfolio.png";

const projects = [
  {
    id: "servicedesk-pro",
    name: "VEYRA ServiceDesk Pro",
    category: "Full-Stack Development",
    description:
      "An IT service management system designed to automate ticket management, SLA monitoring and escalation workflows.",
    technologies: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST API",
      "Argon2id",
    ],
    features: [
      "Ticket lifecycle management",
      "Automated SLA escalation logic",
      "RESTful API architecture",
      "PostgreSQL database integration",
      "Secure user registration",
      "Password hashing",
      "Input validation and error handling",
    ],
    status: "In Development",
    featured: true,
    image: serviceDeskImage,
    imageAlt:
      "ServiceDesk Pro REST API returning ticket records with HTTP 200 OK",
    imageCaption:
      "REST API demonstration — Successful ticket retrieval from PostgreSQL with HTTP 200 OK.",
  },

  {
    id: "physioconnect",
    name: "VEYRA PhysioConnect",
    category: "Healthcare SaaS",
    description:
      "A healthcare platform designed for physiotherapy practices to manage patient rehabilitation and prescribed exercise programmes.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Pydantic",
      "Psycopg",
      "REST API",
    ],
    features: [
      "Practice registration API",
      "PostgreSQL database integration",
      "14-day trial management",
      "UUID-based practice identification",
      "Request validation",
      "Environment variable configuration",
      "Practice retrieval and update endpoints",
      "Interactive Swagger API documentation",
    ],
    status: "In Development",
    featured: false,
    image: physioconnectImage,
    imageAlt:
      "PhysioConnect Swagger UI displaying six documented API endpoints",
    imageCaption:
      "FastAPI and OpenAPI 3.1 documentation — Practice registration, retrieval, updates and system health monitoring.",
  },

  {
    id: "order-block-ea",
    name: "VEYRA Order Block EA",
    category: "Algorithmic Trading & Financial Technology",
    description:
      "An automated trading system developed for MetaTrader 5, incorporating market structure analysis, order block detection and algorithmic risk management.",
    technologies: ["MQL5", "MetaTrader 5", "Algorithmic Trading"],
    features: [
      "Market structure and order block detection",
      "Liquidity sweep detection",
      "Fair value gap filtering",
      "Dynamic position sizing",
      "Automated stop-loss and take-profit",
      "Spread filtering and weekend protection",
      "Historical strategy backtesting",
    ],
    status: "Developed & Backtested",
    featured: false,
    image: orderblockImage,
    imageAlt:
      "VEYRA Order Block EA historical backtesting charts and performance metrics",
    imageCaption:
      "MetaTrader 5 Strategy Tester — Historical execution analysis, risk management and strategy evaluation. Live profitability remains unverified.",
  },
  {
    id: "smart-calculator",
    name: "VEYRA Smart Calculator",
    category: "Desktop Application Development",
    description:
      "A Python-based calculator featuring a graphical user interface, arithmetic operations and robust input validation.",
    technologies: ["Python", "CustomTkinter", "Pytest", "Git", "GitHub"],
    features: [
      "Graphical user interface",
      "Arithmetic operations",
      "Input validation",
      "Division-by-zero handling",
      "Automated unit testing",
      "8 successful unit tests",
    ],
    status: "Completed — v2.0",
    featured: false,
    image: calculatorImage,
    imageAlt:
      "VEYRA Smart Calculator v2.0 desktop application built with Python and CustomTkinter",
    imageCaption:
      "Python desktop application — CustomTkinter interface, validated arithmetic operations and eight previously passed unit tests.",
  },

  {
    id: "daily-planner",
    name: "VEYRA Daily Planner",
    category: "Productivity Software",
    description:
      "A Python-based productivity application designed to support daily planning and personal organisation.",
    technologies: ["Python", "Git", "GitHub"],

    features: [
      "Graphical desktop interface",
      "Task creation, editing and deletion",
      "Task completion tracking",
      "Dynamic task counters",
      "Visual progress indicator",
      "Git version control",
    ],
    status: "Published on GitHub",
    featured: false,
    image: plannerImage,
    imageAlt:
      "VEYRA Daily Planner desktop application displaying tasks and progress tracking",
    imageCaption:
      "Python productivity application — Interactive task management, completion tracking and visual progress monitoring.",
    github: "https://github.com/Kai-Deux/VEYRA-Daily-Planner",
  },
  {
    id: "northline",
    name: "Northline Physiotherapy & Wellness",
    category: "Healthcare Web Development",
    description:
      "A professional healthcare website designed to present physiotherapy services through a clean, patient-focused digital experience.",
    technologies: ["WordPress", "Elementor", "CSS", "LocalWP"],
    features: [
      "Custom healthcare website branding",
      "Two-column hero section",
      "Appointment-focused user interface",
      "Structured physiotherapy service sections",
      "Reusable service card layouts",
      "WordPress content management",
    ],
    status: "Developed - Local Environment",
    featured: false,
    image: northlineImage,
    imageAlt: "Northline Physiotherapy and Wellness homepage",
    imageCaption:
      "Healthcare website showcasing the homepage, appointment CTA and physiotherapy services.",
  },
  {
    id: "kivana",
    name: "Kivana Safari Lodge",
    category: "Hospitality & Tourism Web Development",
    description:
      "A luxury safari lodge website designed to showcase African wilderness, premium accommodation and immersive travel experiences through a visually engaging digital interface.",
    technologies: ["WordPress", "Elementor", "CSS", "LocalWP"],
    features: [
      "Custom luxury hospitality branding",
      "Immersive cinematic hero section",
      "Structured website navigation",
      "Safari-focused call-to-action",
      "Premium typography and colour palette",
      "Accommodation and experience-oriented navigation",
      "WordPress content management",
    ],
    status: "Developed - Local Environment",
    featured: false,
    image: kivanaImage,
    imageAlt: "Kivana Safari Lodge luxury hospitality homepage",
    imageCaption:
      "Luxury safari website showcasing African wilderness, cinematic imagery and premium hospitality branding.",
  },
  {
    id: "rohisha-portfolio",
    name: "Rohisha - Professional Portfolio",
    category: "Professional Web Development",
    description:
        "A professional portfolio website designed to showcase technical expertise, career experience and software development projects. The predecessor to VEYRA Universe.",
    technologies: [
        "WordPress",
        "Elementor",
        "CSS",
        "LocalWP"
    ],
    features: [
        "Custom professional branding",
        "Navy and champagne gold visual identity",
        "Professional introduction and career positioning",
        "Technical project showcase",
        "Custom page layouts and styling",
        "WordPress content management"
    ],
    status: "Developed - Local Environment",
    featured: false,
    image: rohishaPortfolioImage,
    imageAlt: "Rohisha Ramauthar professional portfolio homepage",
    imageCaption:
        "Original professional portfolio demonstrating personal branding and technical project presentation."
}
];

export default projects;
