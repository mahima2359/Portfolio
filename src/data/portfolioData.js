export const portfolioData = {
  name: "Mahima Chouksey",
  title: "Computer Science Engineering Student | Full-Stack Developer",
  tagline: "Building Solutions Through Code and Continuous Learning",
  location: "Bhopal, Madhya Pradesh, India",
  email: "mahimachouksey04@gmail.com",
  phone: "+91 7869672166",
  whatsapp: "7869672166",
  copyrightYear: 2026,

  assets: {
    profile: "../assets/profile.jpg",
    heroBackground: "../assets/firstpage.jpg",
    resume: "../assets/resume.pdf",
  },

  // Get your endpoint from https://formspree.io → create a form → copy the form URL
  formspreeEndpoint: "https://formspree.io/f/mwvjblwe",

  social: {
    linkedin: "https://www.linkedin.com/in/mahima-chouksey/",
    github: "https://github.com/mahima2359",
    instagram: null,
  },

  codingProfiles: [
    {
      link: "https://github.com/mahima2359",
      img: "../assets/github-logo.png",
      text: "GitHub",
      desc: "Open source contributions",
    },
    {
      link: "https://www.linkedin.com/in/mahima-chouksey/",
      img: "../assets/linkedin-logo.png",
      text: "LinkedIn",
      desc: "Professional network",
    },
    {
      link: "https://leetcode.com/u/mahimachouksey/",
      img: "../assets/leetcode-logo.png",
      text: "LeetCode",
      desc: "Algorithm practice",
    },
    {
      link: "https://www.codechef.com/users/nifty_brace_29",
      img: "../assets/codechef-logo.jpeg",
      text: "CodeChef",
      desc: "Coding challenges",
    },
    {
      link: "https://codeforces.com/profile/Mahima1806",
      img: "../assets/codeforces-logo.webp",
      text: "Codeforces",
      desc: "Competitive programming",
    },
  ],

  about: {
    paragraphs: [
      {
        parts: [
          "I am a ",
          { text: "Computer Science and Engineering student at MANIT Bhopal", highlight: "accent" },
          " with a strong interest in ",
          { text: "Data Structures & Algorithms", highlight: "primary" },
          " and ",
          { text: "Full-Stack Web Development", highlight: "primary" },
          ". I enjoy solving coding problems, learning new technologies, and building applications that solve real-world problems.",
        ],
      },
      {
        parts: [
          "My technical skills include ",
          { text: "C, C++, JavaScript, HTML, CSS, Node.js, Express.js, MongoDB, and MySQL", highlight: "primary" },
          ". Through projects such as an ",
          { text: "Airbnb Clone", highlight: "accent" },
          ", ",
          { text: "Pig Dice Game", highlight: "accent" },
          ", and ",
          { text: "Personal Portfolio", highlight: "accent" },
          ", I have gained hands-on experience in both frontend and backend development.",
        ],
      },
      {
        parts: [
          "I actively practice problem-solving on ",
          { text: "LeetCode, Codeforces, and CodeChef", highlight: "accent" },
          " while continuously improving my software development skills. I am passionate about creating ",
          { text: "scalable web applications", highlight: "primary" },
          " and expanding my expertise in modern technologies.",
        ],
      },
    ],
    highlights: [
      "Full-Stack Development",
      "Data Structures & Algorithms",
      "Problem Solving",
      "Web Development",
    ],
    stats: [
      { number: "1+", label: "Years Learning" },
      { number: "3", label: "Projects Built" },
      { number: "5+", label: "Technologies" },
      { number: "100%", label: "Dedication" },
    ],
  },

  skillCategories: [
    {
      title: "Programming Languages",
      skills: [
        { src: "../assets/c.svg", text: "C", level: 80 },
        { src: "../assets/cplusplus.svg", text: "C++", level: 85 },
        { src: "../assets/js.svg", text: "JavaScript", level: 75 },
      ],
    },
    {
      title: "Frontend Technologies",
      skills: [
        { src: "../assets/html.svg", text: "HTML", level: 90 },
        { src: "../assets/css.svg", text: "CSS", level: 85 },
        { src: "../assets/react.svg", text: "React JS", level: 70 },
        { src: "../assets/tailwind.svg", text: "Tailwind CSS", level: 75 },
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        { src: "../assets/js.svg", text: "Node.js", level: 70 },
        { src: "../assets/js.svg", text: "Express.js", level: 65 },
        { src: "../assets/mongo.svg", text: "MongoDB", level: 70 },
        { src: "../assets/mysql.svg", text: "MySQL", level: 65 },
      ],
    },
    {
      title: "Core Concepts & Tools",
      skills: [
        { src: "../assets/cp.svg", text: "DSA", level: 80 },
        { src: "../assets/cp.svg", text: "Problem Solving", level: 85 },
        { src: "../assets/git.svg", text: "Git", level: 75 },
        { src: "../assets/github.svg", text: "GitHub", level: 75 },
      ],
    },
  ],

  skillsSummary: {
    technologies: "5+",
    experience: "1+",
  },

  projects: [
    {
      src: "../assets/AirBnb-project.png",
      title: "Airbnb Clone",
      desc: "Full-stack property rental platform with listing, booking, and user management features",
      tech: ["JavaScript", "Node.js", "Express.js", "MongoDB", "HTML", "CSS"],
      link: "https://github.com/mahima2359/WayStay",
      category: "Full Stack",
    },
    {
      src: "../assets/PigDice-project.png",
      title: "Pig Dice Game",
      desc: "Interactive two-player dice game where players roll and compete to reach the target score",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/mahima2359/PigDice",
      category: "Frontend",
    },
    {
      src: "../assets/Portfolio-project.png",
      title: "Personal Portfolio Website",
      desc: "Responsive portfolio showcasing projects, skills, and contact information with smooth animations",
      tech: ["React JS", "Tailwind CSS", "Framer Motion"],
      link: "https://github.com/mahima2359/portfolio_new",
      category: "Frontend",
    },
  ],
};

export const navbarSocialLinks = [
  {
    href: `https://wa.me/${portfolioData.whatsapp}`,
    icon: "../assets/whatsapp.svg",
    label: "WhatsApp",
  },
  {
    href: portfolioData.social.linkedin,
    icon: "../assets/linkedin.svg",
    label: "LinkedIn",
  },
  {
    href: portfolioData.social.github,
    icon: "../assets/github.svg",
    label: "GitHub",
  },
];

export const contactSocialLinks = [
  {
    href: portfolioData.social.linkedin,
    icon: "../assets/linkedin.svg",
    label: "LinkedIn",
  },
  {
    href: portfolioData.social.github,
    icon: "../assets/github.svg",
    label: "GitHub",
  },
];
