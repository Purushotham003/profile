/**
 * Portfolio Constants
 * All personal data, projects, experience, skills, and contact info
 * Author: Purushotham L N
 */

// ========== Personal Information ==========
const PERSONAL_INFO = {
    name: "Purushotham L N",
    role: "Software Developer",
    location: "BTM 1st Stage, Bangalore",
    resumeLink: "#", // Add your resume link here

    // Hero section typing effect texts
    typingTexts: [
        "Software Developer",
        "Java Full Stack Developer",
        "Web Developer",
        "Problem Solver"
    ],

    // Summary for hero section
    summary: `I am Purushotham, a Bachelor of Computer Applications (BCA) graduate with a strong interest in software development. I am currently learning Java Full Stack Development and have already completed a significant part of the course.`,

    // Extended about text
    about: `My focus is on building a strong foundation in both frontend and backend development, including technologies like Java, Spring Boot, HTML, CSS, JavaScript, and SQL. I enjoy learning new tools and frameworks that help in developing efficient and user-friendly web applications.
    
    I am passionate about continuous learning, improving my technical skills, and applying them to real-world projects. I am looking for an opportunity to start my career where I can contribute, grow, and gain practical experience in software development.`
};

// ========== Projects ==========
const PROJECTS = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce web application with user authentication, product catalog, shopping cart, and payment integration.",
        technologies: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript", "SQL"],
        image: "images/project1.jpg",
        liveLink: "#",
        githubLink: "#",
        featured: true
    },
    {
        id: 2,
        title: "Task Management System",
        description: "A responsive task management application with CRUD operations, task filtering, and user-friendly interface.",
        technologies: ["HTML", "CSS", "JavaScript", "SQL"],
        image: "images/project2.jpg",
        liveLink: "#",
        githubLink: "#",
        featured: true
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "A modern, responsive developer portfolio showcasing projects, skills, and professional experience.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "images/project3.jpg",
        liveLink: "#",
        githubLink: "#",
        featured: true
    },
    {
        id: 4,
        title: "Student Management System",
        description: "A Java-based application for managing student records, grades, and attendance tracking.",
        technologies: ["Java", "Core Java", "SQL"],
        image: "images/project4.jpg",
        liveLink: "#",
        githubLink: "#",
        featured: false
    }
];

// ========== Experience (Education & Training) ==========
const EXPERIENCE = [
    {
        id: 1,
        type: "education",
        title: "Bachelor of Computer Applications (BCA)",
        organization: "Vidya First Grade College",
        location: "Tumkur University",
        period: "2022 – 2025",
        description: "Completed BCA with focus on computer science fundamentals, programming, and software development.",
        icon: "fas fa-graduation-cap"
    },
    {
        id: 2,
        type: "training",
        title: "Java Full Stack Development with AI",
        organization: "TAP Academy",
        location: "Frontend + Backend Specialization",
        period: "2024 – Present",
        description: "Comprehensive training in Java Full Stack Development covering frontend technologies (HTML, CSS, JavaScript) and backend technologies (Java, Spring Boot, SQL).",
        icon: "fas fa-laptop-code"
    }
];

// ========== Skills ==========
const SKILLS = [
    { name: "Java", icon: "fab fa-java", level: 80, category: "language" },
    { name: "HTML", icon: "fab fa-html5", level: 90, category: "frontend" },
    { name: "CSS", icon: "fab fa-css3-alt", level: 85, category: "frontend" },
    { name: "JavaScript", icon: "fab fa-js-square", level: 75, category: "frontend" },
    { name: "SQL", icon: "fas fa-database", level: 80, category: "database" },
    { name: "Core Java", icon: "fab fa-java", level: 75, category: "language" },
    { name: "Microsoft Office", icon: "fas fa-file-word", level: 85, category: "tools" }
];

// ========== Strengths ==========
const STRENGTHS = [
    { title: "Software Development Skills", icon: "fas fa-code", description: "Strong foundation in programming and software development principles." },
    { title: "Fast Learning", icon: "fas fa-bolt", description: "Quick to adapt and learn new technologies and frameworks." },
    { title: "Core Java & Web Tech", icon: "fas fa-laptop-code", description: "Proficient in Java and modern web development technologies." },
    { title: "Continuous Improvement", icon: "fas fa-chart-line", description: "Passionate about learning and growing professionally." }
];

// ========== Interests ==========
const INTERESTS = [
    { title: "Technical Skills Improvement", icon: "fas fa-tools" },
    { title: "Continuous Learning", icon: "fas fa-book-open" },
    { title: "Web Development", icon: "fas fa-globe" },
    { title: "Software Engineering", icon: "fas fa-cogs" }
];

// ========== Contact Information ==========
const CONTACT = {
    email: "purshupatelln@gmail.com",
    phone: "+91 9108354396",
    location: "BTM 1st Stage, Bangalore",
    social: {
        linkedin: "#", // Add your LinkedIn URL
        github: "#",   // Add your GitHub URL
        twitter: "#",  // Add your Twitter URL
        instagram: "#" // Add your Instagram URL
    }
};

// ========== Navigation Links ==========
const NAV_LINKS = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" }
];

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PERSONAL_INFO,
        PROJECTS,
        EXPERIENCE,
        SKILLS,
        STRENGTHS,
        INTERESTS,
        CONTACT,
        NAV_LINKS
    };
}
