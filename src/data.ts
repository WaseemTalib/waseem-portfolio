import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMui, SiTailwindcss, SiJavascript, SiTypescript, SiNextdotjs, SiExpress, SiMongodb } from 'react-icons/si';

export const portfolioData = {
  name: "M. Waseem Talib",
  role: "Senior Software Engineer",
  bio: "Enthusiastic Software Engineer with 4+ years of experience building highly scalable apps that focus on low latency using React and Redux that has been used by users worldwide. I specialize in frontend engineering and love working with cutting-edge technologies to build robust and scalable web-apps. I have a track record of delivering high-quality projects on time and have experience working in an agile and scrum development environment.",
  skills: [
    { name: "HTML5", icon: FaHtml5, level: "90%" },
    { name: "CSS3", icon: FaCss3Alt, level: "85%" },
    { name: "JavaScript", icon: SiJavascript, level: "85%" },
    { name: "TypeScript", icon: SiTypescript, level: "80%" },
    { name: "React", icon: FaReact, level: "85%" },
    { name: "Next.js", icon: SiNextdotjs, level: "80%" },
    { name: "Tailwind CSS", icon: SiTailwindcss, level: "85%" },
    { name: "Material-UI", icon: SiMui, level: "80%" },
    { name: "Bootstrap", icon: FaBootstrap, level: "80%" },
    { name: "Node.js", icon: FaNodeJs, level: "65%" },
    { name: "Express.js", icon: SiExpress, level: "60%" },
    { name: "MongoDB", icon: SiMongodb, level: "70%" }
  ],
  experience: [
    {
      period: "06, 2023 - Present",
      company: "SOFIT Consultancy",
      role: "Senior Software Engineer"
    },
    {
      period: "05, 2023 - 06, 2024",
      company: "Ali Softtech",
      role: "Senior Front-End React.js Developer"
    },
    {
      period: "02, 2022 - 04, 2023",
      company: "CodeFulcrum",
      role: "Front-End React.js Developer"
    },
    {
      period: "01, 2020 - 02, 2022",
      company: "BixoSoft",
      role: "Mid-Level Front-End React.js Developer"
    }
  ],
  services: [
    { title: "User Interface (UI) Design", desc: "Collaborate with designers to implement visually appealing and user-friendly interfaces." },
    { title: "Mobile Responsiveness", desc: "Create mobile-responsive designs to ensure a seamless experience across different devices." },
    { title: "Web Application Development", desc: "Build complex web applications using React, handling state management, and incorporating client-side routing." },
    { title: "Single Page Applications (SPAs)", desc: "Develop Single Page Applications using React, providing a seamless and engaging user experience." },
    { title: "API Integration", desc: "Integrate third-party APIs to add functionality and features to web applications." },
    { title: "Code Reviews and Refactoring", desc: "Review existing codebases, identify areas for improvement, and refactor code for better maintainability." },
    { title: "Consultation and Training", desc: "Offer consultation services to help clients choose the right technologies and provide training on React development." },
    { title: "Maintenance and Support", desc: "Offer ongoing maintenance and support services to ensure the continued performance and security of web applications." }
  ],
  projects: [
    { title: "Trackhero Management Software", category: "Web App", link: "https://trackhero.com/", image: "/projects/trackhero.png" },
    { title: "Bullypad Website Design", category: "Web App", link: "https://bullypad-five.vercel.app/", image: "/projects/bullypad.png" },
    { title: "Benefits Boost Website Design", category: "Web App", link: "https://benefitsboost.com/", image: "/projects/boost.png" },
    { title: "Afterlib Advertising Agency", category: "Web App", link: "https://afterlib.com/", image: "/projects/afterlib.png" },
    { title: "Natours Landing Page", category: "Landing Page", link: "https://waseemtalib.github.io/natours/", image: "/projects/natours.png" },
    { title: "Trillo Landing Page", category: "Landing Page", link: "https://waseemtalib.github.io/Trillo/", image: "/projects/trillo.png" },
    { title: "Budgety Calculation Record App", category: "Landing Page", link: "https://waseemtalib.github.io/Budgety/", image: "/projects/budgety.png" },
    { title: "Dice Game", category: "Game", link: "https://waseemtalib.github.io/dice-game/", image: "/projects/dice.png" },
    { title: "Simon Game", category: "Game", link: "https://waseemtalib.github.io/simon-game/", image: "/projects/simon.png" },
    { title: "Drum Kit Game", category: "Game", link: "https://waseemtalib.github.io/drum-kit/", image: "/projects/drum.png" }
  ],
  contact: {
    email: "muhammadwtalib@gmail.com",
    phone: "+92 305 1862706",
    nationality: "Pakistan",
    languages: "Urdu, English",
    facebook: "https://www.facebook.com/waseem.talib.796/",
    instagram: "https://www.instagram.com/talib.waseem/",
    linkedin: "https://www.linkedin.com/in/mwt706/",
    github: "https://github.com/WaseemTalib/"
  }
};
