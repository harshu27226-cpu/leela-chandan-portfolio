// Central place to edit personal details.
export const profile = {
  name: "Sidagam Leela Chandana",
  role: "AI Development Intern | Python | JavaScript | Web Development | AI",
  tagline: "B.Tech Student | Computer Science and Engineering (AI)",
  rotatingRoles: [
    "AI Development Intern",
    "Python",
    "JavaScript",
    "Web Development",
    "AI",
  ],
  about:
    "Motivated and detail-oriented B.Tech student specializing in Artificial Intelligence. Proficient in Python, C and JavaScript, with a good understanding of HTML, CSS, React.js, Flask, Data Structures and Database Management Systems (DBMS). Hands-on experience building AI and web projects, including an AI leaf disease detection system using ESP32-CAM and an EfficientNet model, BloodBridge (a MedTech web app built at the 24-hour HackHERS 2.0 hackathon) and LabQuest, a website for exploratory lab learning. Passionate about problem-solving and building efficient, user-friendly applications. Eager to learn new technologies and apply my skills in an AI-based development internship with current industry standards.",
  careerGoal:
    "I am looking for an AI-based development internship with current industry standards, where I can apply my Python, JavaScript and AI project skills to real-world applications and keep learning new technologies.",
  email: "harshu27226@gmail.com",
  phone: "+91 99492 07668",
  location: "Visakhapatnam, Andhra Pradesh, India",
  linkedin: "https://www.linkedin.com/in/sidagam-harshitha-2b692a340?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  github: "https://github.com/harshu27226-cpu",
  college: "Vignan Institute of Engineering for Women",
  collegeLocation: "Kapujarajupetta, Duvvada",
  degree: "B.Tech — Computer Science and Engineering (Artificial Intelligence)",
  graduation: "2028",
};

export const stats = [
  "B.Tech CSE (AI)",
  "2024 – 2028",
  "HackHERS 2.0 Participant",
  "Problem Solver",
  "Python & JavaScript",
];

export const skillGroups = [
  {
    title: "Programming Languages",
    items: [{ name: "Python" }, { name: "C" }, { name: "Java" }, { name: "JavaScript" }],
  },
  {
    title: "Web Technologies",
    items: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React.js" },
      { name: "Vite" },
      { name: "Node.js" },
      { name: "Flask" },
      { name: "SQLite" },
    ],
  },
  {
    title: "AI & Machine Learning",
    items: [
      { name: "Artificial Intelligence" },
      { name: "Machine Learning" },
      { name: "Natural Language Processing" },
      { name: "AI Tools" },
      { name: "TensorFlow" },
      { name: "Keras" },
      { name: "EfficientNet AI model" },
      { name: "ESP32-CAM" },
    ],
  },
  {
    title: "Core Concepts",
    items: [{ name: "Data Structures" }, { name: "Database Management Systems (DBMS)" }],
  },
  {
    title: "Key Professional Strengths",
    items: [{ name: "Problem Solving" }, { name: "Multi-tasking" }, { name: "Teamwork" }],
  },
  {
    title: "Languages Known",
    items: [{ name: "English" }, { name: "Telugu" }],
  },
];

export const projects = [
  {
    title: "BloodBridge — Smart Blood Supply Platform (MedTech)",
    description:
      "A MedTech web app that predicts blood shortages, matches donors and redistributes blood between blood banks, with an AI blood assistant and accident emergency mode. Built by Team Innoventure at HackHERS 2.0.",
    tags: ["React.js", "JavaScript", "HTML/JSX", "CSS", "Vite", "Node.js", "LocalStorage"],
    status: "Hackathon project",
  },
  {
    title: "AI Leaf Disease Detection using ESP32-CAM",
    description:
      "An ESP32-CAM captures leaf images and sends them over Wi-Fi to a Flask server, where an EfficientNet model predicts the disease and the result is shown on a website.",
    tags: ["Arduino IDE", "Flask", "TensorFlow/Keras", "EfficientNet", "SQLite"],
    status: "AI project",
  },
  {
    title: "Redesigning Lab Experiments",
    description:
      "Applied design thinking to build LabQuest, a website with a guided experiment builder, safety checklist, reflection forms and teacher dashboard that helps students understand experiments before performing them. Tested across 3 lab sessions with 92% task completion and zero lab incidents.",
    tags: ["Design Thinking", "Web Development", "Education"],
    status: "Academic project",
  },
  {
    title: "Aluminium Awareness: Protect Health and Environment",
    description:
      "Surveyed households using Google Forms, grouped them into High, Medium and Low aluminium usage and sent personalized awareness emails. Built a responsive website using HTML, CSS and JavaScript on health risks, environmental impact and safe alternatives.",
    tags: ["HTML", "CSS", "JavaScript", "Google Forms"],
    status: "Academic project",
  },
  {
    title: "Personal Portfolio Website",
    description: "Personal portfolio website deployed on Vercel.",
    tags: ["Vercel"],
    status: "Personal project",
    link: "https://leela-chandan-portfolio-site-fsivamhxc-harshu15.vercel.app/",
  },
];

export const hackathons = [
  {
    title: "HackHERS 2.0",
    detail: "24-hour hackathon",
    organizer: "Vignan Institute of Engineering for Women",
    description:
      "Participated as part of Team Innoventure and built BloodBridge, a MedTech solution that makes blood supply smarter and faster.",
  },
];

export const certifications = [
  {
    title: "Digital Edge 101",
    issuer: "NASSCOM FutureSkills Prime",
    date: "March 2026",
  },
  {
    title: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "IBM SkillsBuild",
    date: "April 2026",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology",
    detail: "Computer Science and Engineering (Artificial Intelligence)",
    school: "Vignan Institute of Engineering for Women",
    meta: "2024 – 2028 · Kapujarajupetta, Duvvada",
    primary: true,
  },
  {
    degree: "Intermediate",
    detail: "MPC",
    school: "Sri Chaitanya Junior College",
    meta: "2022 – 2024 · NAD, Visakhapatnam · 724/1000",
    primary: false,
  },
  {
    degree: "SSC",
    detail: "Secondary School Certificate",
    school: "Bhashyam High School",
    meta: "2022 · NAD, Visakhapatnam · 441/600",
    primary: false,
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "hackathon", label: "Hackathon" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "goals", label: "Career Goals" },
  { id: "contact", label: "Contact" },
];
