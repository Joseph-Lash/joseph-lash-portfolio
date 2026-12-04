export type PortfolioPoster = {
  id: string;
  title: string;
  href: string;
  image: string;
  alt: string;
};

export const posters: PortfolioPoster[] = [
  {
    id: "about",
    title: "About Me",
    href: "/about",
    image: "/images/posters/about-poster.jpg",
    alt: "Blue-hour view of the Los Angeles skyline photographed by Joseph Lash",
  },
  {
    id: "projects",
    title: "Projects",
    href: "/projects",
    image: "/images/posters/experience-poster.jpg",
    alt: "Star-filled night sky above a mountain landscape photographed by Joseph Lash",
  },
  {
    id: "experience",
    title: "Experience",
    href: "/experience",
    image: "/images/posters/experience-venice-poster.jpg",
    alt: "Boat traveling along Venice's Grand Canal photographed by Joseph Lash",
  },
];

export type PortfolioSection = {
  id: "home" | "about" | "projects" | "experience";
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  poster: string;
  posterAlt: string;
  description: string;
  metadata: string;
  imagePosition: string;
};

export const portfolioSections: PortfolioSection[] = [
  { id: "home", title: "Joseph Lash", href: "/", image: "/images/parallax/homepage-background.jpg", imageAlt: "Mountain landscape reflected in a lake, photographed by Joseph Lash", poster: "/images/posters/home-poster.jpg", posterAlt: "Home poster featuring a mountain lake photograph", description: "Photo taken in Grand Teton National Park", metadata: "Software Engineer • Developer • Photographer", imagePosition: "center 50%" },
  { id: "about", title: "About", href: "/about", image: "/images/parallax/los-angeles.jpg", imageAlt: "Los Angeles skyline at blue hour, photographed by Joseph Lash", poster: "/images/posters/about-poster.jpg", posterAlt: "About poster featuring the Los Angeles skyline", description: "Photo taken from Griffith Observatory. Poster inspired by La La Land", metadata: "Education • Interests • Connect with Me", imagePosition: "center 53%" },
  { id: "projects", title: "Projects", href: "/projects", image: "/images/parallax/projects-hero.jpg", imageAlt: "Stars over a dark landscape, photographed by Joseph Lash", poster: "/images/posters/experience-poster.jpg", posterAlt: "Projects poster featuring a star-filled night sky", description: "Photo taken at Swan Lake Flats in Yellowstone National Park", metadata: "Personal Projects • Apps • Websites", imagePosition: "center 50%" },
  { id: "experience", title: "Experience", href: "/experience", image: "/images/experience/grand-canal-wide.jpg", imageAlt: "Venice's Grand Canal in warm evening light, photographed by Joseph Lash", poster: "/images/posters/experience-venice-poster.jpg", posterAlt: "Experience poster featuring Venice's Grand Canal", description: "Photo taken in Venice, Italy", metadata: "Internships • Work Experience • Development", imagePosition: "center 54%" },
];

export const experience = [
  {
    company: "OneHope",
    location: "Pompano Beach, FL",
    role: "Digital Programs R&D",
    dates: "May 2026 – July 2026",
    bullets: [
      "Led the design, development, and testing of three digital ministry programs from concept through deployment.",
      "Partnered with cross-functional, cross-cultural teams to gather requirements and improve digital workflows and user experience.",
      "Integrated large language models into rapid-prototyping workflows for web applications and interactive tools.",
    ],
  },
  {
    company: "Upsource Solutions",
    qualifier: "Senior Capstone Project",
    location: "Lynchburg, VA",
    role: "Software Engineer / AI Agent Developer",
    dates: "August 2025 – May 2026",
    bullets: [
      "Designed and implemented an AI agent for Salesforce using the OpenAI API, Apex, and Salesforce Lightning.",
      "Engineered a multi-agent orchestration architecture to automate documentation and workflow decisions.",
      "Built and tested the solution within a five-person Agile team against client requirements.",
    ],
  },
  {
    company: "Tech Academy",
    location: "Rochester, MN",
    role: "Lead Programming Instructor",
    dates: "May 2024 – August 2025",
    bullets: [
      "Instructed classes of 8–20 students in game design, robotics, and 3D printing.",
      "Taught machine learning in Python through chatbots and AI-powered games.",
      "Maintained a 100% student engagement and project-completion rate.",
    ],
  },
];

type Project = {
  title: string;
  date?: string;
  type: string;
  status?: string;
  href?: string;
  linkLabel?: string;
  description: string;
  image: string;
  alt: string;
  screenshot?: string;
  screenshotAlt?: string;
  screenshots?: Array<{
    src: string;
    alt: string;
  }>;
};

export const projects: Project[] = [
  {
    title: "Missions",
    date: "Feb 2026",
    type: "iOS Productivity App",
    status: "Beta on TestFlight",
    description:
      "Offline productivity app built with MVVM and SwiftData, featuring streak tracking, notifications, history, and customizable settings.",
    image: "/images/projects/project-sunset-optimized.jpg",
    alt: "The sun setting beneath dramatic clouds over a mountain landscape",
    screenshots: [
      {
        src: "/images/projects/missions-headquarters.jpg",
        alt: "Missions app Headquarters screen",
      },
      {
        src: "/images/projects/missions-log.jpg",
        alt: "Missions app Mission Log screen",
      },
      {
        src: "/images/projects/missions-settings.jpg",
        alt: "Missions app Settings screen",
      },
    ],
  },
  {
    title: "Joey Lash Photography",
    date: "Jan 2026",
    type: "Full-Stack Developer",
    href: "https://joeylashphoto.com/",
    linkLabel: "Visit website",
    description:
      "Portfolio and e-commerce website with Stripe payments and contact form handling using Formspree.",
    image: "/images/projects/project-clouds-optimized.jpg",
    alt: "A glowing orange sunset beneath layers of dramatic clouds",
    screenshot: "/images/projects/joey-lash-photo.jpg",
    screenshotAlt: "Joey Lash Photo website homepage",
  },
  {
    title: "Joseph Lash Portfolio Website",
    type: "Old Version",
    href: "https://joseph-lash.github.io/personal-portfolio/",
    linkLabel: "Visit website",
    description:
      "The first personal portfolio I built to showcase projects. Includes animations created using Framer Motion.",
    image: "/images/projects/project-stars-optimized.jpg",
    alt: "A star-filled night sky above a dark pine forest",
    screenshot: "/images/projects/joseph-lash-portfolio.png",
    screenshotAlt: "Joseph Lash's original portfolio website homepage",
  },
];

export const skills = [
  { label: "Languages", value: "Python, C++, C, C#, JavaScript, SQL, Apex, Swift, x86 Assembly, HTML/CSS" },
  { label: "Frameworks", value: "React.js, Tailwind CSS, Framer Motion, Phaser.js" },
  { label: "AI/ML & Tools", value: "OpenAI API / LLMs, Claude Code, Git/GitHub, Xcode, VS Code, SQL Server, QEMU, VirtualBox" },
  { label: "Concepts", value: "Algorithms & Data Structures, Multi-Agent Orchestration, Agile Development, Relational Databases" },
];
