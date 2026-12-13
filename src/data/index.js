// Skills grouped by category
export const skillGroups = [
  {
    id: 1,
    title: "Web",
    items: [
      { name: "HTML", icon: "fa-brands fa-html5" },
      { name: "CSS", icon: "fa-brands fa-css3-alt" },
      { name: "JavaScript", icon: "fa-brands fa-js" },
      { name: "React", icon: "fa-brands fa-react" },
    ],
  },
  {
    id: 2,
    title: "Mobile & RPA",
    items: [
      { name: "Flutter", icon: "fa-solid fa-mobile-screen" },
      { name: "OutSystems", icon: "fa-solid fa-cubes" },
    ],
  },
  {
    id: 3,
    title: "Data & Cloud",
    items: [
      { name: "SQL", icon: "fa-solid fa-database" },
      { name: "AWS basics", icon: "fa-brands fa-aws" },
      { name: "Azure", icon: "fa-solid fa-cloud" },
    ],
  },
  {
    id: 4,
    title: "Languages & Tools",
    items: [
      { name: "Python", icon: "fa-brands fa-python" },
      { name: "Java", icon: "fa-brands fa-java" },
      { name: "Git", icon: "fa-brands fa-git-alt" },
    ],
  },
];

// Project repositories and live links to github pages
export const categories = ["All", "Web Development", "Outsystems"];

export const projects = [
  {
    id: 1,
    title: "CSS Grid & Mobile Blog",
    category: "Web Development",
    description: "A Cyberpunk themed Blog website with a mobile view",
    tags: ["HTML", "CSS", "CSS Grid"],
    live: "https://neiro-singalivo.github.io/WEBPROG-Act3/",
    repo: "https://github.com/neiro-singalivo/WEBPROG-Act3",
  },
  {
    id: 2,
    title: "USERDES Bootstrap Site",
    category: "Web Development",
    description:
      "Webpage built from my USERDES wireframe using Bootstrap components",
    tags: ["HTML", "CSS", "Bootstrap"],
    live: "https://neiro-singalivo.github.io/WEBRPOG-Act4/",
    repo: "https://github.com/neiro-singalivo/WEBRPOG-Act4",
  },
  {
    id: 3,
    title: "JavaScript Activity",
    category: "Web Development",
    description:
      "A Simple Expense Tracker that uses Javascript, DOM manipulation, event listeners and functions.",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://neiro-singalivo.github.io/Activity-5-JS/",
    repo: "https://github.com/neiro-singalivo/Activity-5-JS",
  },
  {
    id: 4,
    title: "USERDES in React",
    category: "Web Development",
    description:
      "The USERDES project rebuilt with reusable components, props, .map() and useState.",
    tags: ["React", "Vite", "Tailwind"],
    live: "https://neiro-singalivo.github.io/WEBPROG-ReactJS/",
    repo: "https://github.com/neiro-singalivo/WEBPROG-ReactJS",
  },
  {
    id: 5,
    title: "OnMyWay Shuttle App",
    category: "Outsystems",
    description:
      "Shuttle app with guest sign-in, an admin dashboard and role-based login.",
    mentions:
      "Collaborators for the project: Ewald Wohj Jr Manay, Jasper Makinano, Wenard Espinosa and Vince Andrew Lacuesta",
    tags: ["OutSystems", "Group Project"],
    live: "https://edulab05.outsystemsenterprise.com/OnMyWay/Login",
    repo: "",
  },
];

// Contact Links
export const socials = [
  {
    id: 1,
    label: "Outlook",
    url: "mailto:ncsingalivo@student.apc.edu.ph",
    icon: "fa-regular fa-envelope",
  },
  {
    id: 2,
    label: "Github",
    url: "https://github.com/neiro-singalivo",
    icon: "fa-brands fa-github",
  },
  {
    id: 3,
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/neiro-singalivo-686011381/",
    icon: "fa-brands fa-linkedin",
  },
  {
    id: 4,
    label: "Discord",
    url: "https://discord.com/users/750104490186899468",
    icon: "fa-brands fa-discord",
  },
];
