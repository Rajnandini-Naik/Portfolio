/* Personal info. Leave a value "" to hide it. */
const siteConfig = {
  name: "Rajnandini Naik",
  title: "Electrical Engineering Graduate | Python Developer",
  tagline: "Building Python applications and engineering projects across networking, databases, simulation and signal processing.",
  location: "",
  about: ["I'm a 2026 B.Tech graduate in Electrical Engineering from IIT Jammu.", "My projects range from Python applications using TCP sockets, RSA encryption and MySQL to electrical engineering work in MATLAB/Simulink and CST Studio Suite, and signal processing in Python."],
  aboutFacts: [["Education", "B.Tech, Electrical Engineering, IIT Jammu"], ["Graduated", "2026"]],
  badge: "B.Tech, IIT Jammu (2026)",
  profileImage: "assets/images/profile.jpg",     // e.g. "assets/images/profile.jpg"
  email: "rajnandininaik101@gmail.com",
  phone: "",
  github: "",
  linkedin: "https://www.linkedin.com/in/rajnandini-naik-12170026b/",
  leetcode: "",
  resume: "assets/resume/Rajnandini_resume.pdf",
  resumeAvailable: true, // set true after adding the PDF at the path above
  description: "Portfolio of Rajnandini Naik: projects in software, electrical engineering and signal processing."
};

/* true/false. A section with no content stays hidden either way. */
const sectionConfig = {
  about: true, skills: true, experience: false, education: true,
  achievements: true, projects: true, contact: true
};

const achievementsData = {
  /* type: academic | leadership | design | sports */
  achievements: [
    { type: "academic", title: "First rank in the NMMS examination" },
    { type: "academic", title: "First rank in the Mathematics Olympiad" },
    { type: "sports", title: "Volleyball Team Captain", description: "Team won the Convoquer tournament" }
  ],
  certifications: [],   // { title, issuer, date, description, url }
  extracurricular: [
    { type: "leadership", title: "Class Representative, Electrical Engineering Department" },
    { type: "design", title: "Designing Team Member, Udyamistav'23" }
  ]
};
