export const fallbackProfile = {
  name: "Sabyasachi Das Biswas",
  title: "Full-Stack Developer & AI/ML Systems Engineer",
  phone: "+91 6009671358",
  email: "sabyasachidasbiswas@gmail.com",
  linkedin: "https://www.linkedin.com/in/sabyasachi-das-biswas-a795b8245/",
  github: "https://github.com/sabya69",
  instagram: "https://www.instagram.com/sabya.py/",
  facebook: "https://www.facebook.com/profile.php?id=61555198880685",
  location: "Agartala, Tripura",
  summary: "Final-year CS undergraduate with hands-on experience in full-stack development, AI/ML research, Linux-based embedded systems, and data engineering. Passionate about building scalable, impactful software and solving algorithmic challenges."
};

export const fallbackEducation = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Tripura University",
    period: "2023 – 2027",
    grade: "SGPA: 8.0",
    location: "Agartala, Tripura"
  },
  {
    degree: "CBSE Class XII",
    institution: "Swami Dhanonjoy Das Kathiababa Mission School",
    period: "2021 – 2023",
    grade: "74.8%",
    location: "Agartala, Tripura"
  },
  {
    degree: "CBSE Class X",
    institution: "Swami Dhanonjoy Das Kathiababa Mission School",
    period: "2012 – 2021",
    grade: "89%",
    location: "Agartala, Tripura"
  }
];

export const fallbackSkillCategories = [
  {
    name: "Languages",
    skills: ["Python", "C++", "C", "Java", "JavaScript"]
  },
  {
    name: "Web Technologies",
    skills: ["HTML5", "CSS3", "React", "Flask", "Node.js", "Express.js"]
  },
  {
    name: "Databases",
    skills: ["MongoDB", "MySQL"]
  },
  {
    name: "AI/ML & Computer Vision",
    skills: ["OpenCV", "MediaPipe", "NumPy", "Pandas", "YOLOv8", "PyAutoGUI"]
  },
  {
    name: "Systems & Networking",
    skills: ["Linux CLI", "SSH", "IP/Network Troubleshooting", "Serial Communication", "Process Management"]
  },
  {
    name: "Tools & Platforms",
    skills: ["Git", "GitHub", "Linux", "Raspberry Pi"]
  }
];

export const fallbackExperience = [
  {
    id: "exp-0",
    role: "ML Intern",
    organization: "Smart Eye (SmartEye3i Technologies Pvt. Ltd.)",
    companyUrl: "https://smarteye3i.com/",
    current: true,
    period: "Sep 2026 – Present",
    location: "India",
    highlights: [
      "Working on the machine learning team at Smart Eye, an assistive-technology startup building PathPal, an AI-enabled smart eye that helps visually impaired people with mobility, navigation and reading.",
      "Contributing to the development and optimization of computer vision and deep learning models that support real-time situational awareness for visually impaired users.",
      "Applying edge-AI experience from my IIT Guwahati research internship to run efficient, low-latency inference on resource-constrained embedded hardware."
    ]
  },
  {
    id: "exp-1",
    role: "Research Intern",
    organization: "Indian Institute of Technology Guwahati",
    period: "Jun 2026 – Aug 2026",
    location: "Assam, India",
    github: "https://github.com/sabya69/Drone-detection-test",
    highlights: [
      "Developed a real-time drone detection system using computer vision and deep learning (YOLOv8), optimized for deployment on Raspberry Pi embedded hardware under resource-constrained Linux environments.",
      "Worked with Linux-based Raspberry Pi systems for application deployment, process execution, SSH-based remote access, network connectivity troubleshooting, and serial-port communication with embedded hardware.",
      "Implemented model quantization and optimization techniques to achieve efficient inference on edge devices, enabling low-latency detection suitable for real-world surveillance and security applications."
    ]
  },
  {
    id: "exp-2",
    role: "Summer Intern",
    organization: "Ministry of Electronics & Information Technology (MeitY), Govt. of India",
    period: "Jun 2025 – Aug 2025",
    location: "India",
    github: "https://github.com/sabya69/crawler-app",
    highlights: [
      "Architected and deployed a multi-threaded web crawler in Python/Flask for structured data extraction, using link analysis and automated resource categorization to improve data coverage across complex, multi-level site hierarchies.",
      "Persisted crawl history and metadata in MongoDB for downstream analytics and automated processing."
    ]
  }
];

export const fallbackProjects = [
  {
    id: "proj-6",
    title: "Multi-Threaded Site Crawler & Hierarchy Analyzer",
    category: "Systems & Data",
    techStack: ["Python", "Flask", "MongoDB", "Multithreading", "BeautifulSoup"],
    github: "https://github.com/sabya69/crawler-app",
    live: "",
    featured: true,
    images: [
      {
        url: "/assets/crawler/crawler-1.jpg",
        caption: "Website Crawler Web Interface — Broken Links & Crawl Tree Analysis"
      },
      {
        url: "/assets/crawler/crawler-2.jpg",
        caption: "HTML Markup Issues Audit ([MISSING ALT], [EMPTY TAG]) & Visited Pages Log"
      },
      {
        url: "/assets/crawler/crawler-3.jpg",
        caption: "Flask Server Execution (crawler.py) & Multi-Threaded Crawl Terminal Output"
      }
    ],
    highlights: [
      "Architected and deployed a multi-threaded web crawler for MeitY (Ministry of Electronics & IT) to extract structured data across complex site hierarchies.",
      "Implemented automated link analysis, broken link detection, markup issue tracking, and hierarchy tree generation.",
      "Persisted crawl metrics and metadata in MongoDB for downstream analytics and reporting."
    ]
  },
  {
    id: "proj-2",
    title: "YOLOv8 Edge Drone Detection System",
    category: "AI/ML & Computer Vision",
    techStack: ["YOLOv8", "Python", "Raspberry Pi", "OpenCV", "Linux CLI"],
    github: "https://github.com/sabya69/Drone-detection-test",
    live: "",
    featured: true,
    images: [
      {
        url: "/assets/drone/drone.jpeg",
        caption: "IIT Guwahati YOLOv8 Real-Time Aerial Drone Computer Vision System & Research Abstract"
      }
    ],
    highlights: [
      "Developed a real-time computer vision system capable of identifying aerial drones under variable lighting conditions.",
      "Optimized deep neural network model quantization for high FPS inference on resource-constrained Raspberry Pi 4/5 hardware."
    ]
  },
  {
    id: "proj-1",
    title: "Eye Tracker Virtual Keyboard & Mouse",
    category: "AI/ML & Computer Vision",
    techStack: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
    github: "https://github.com/sabya69/eye-tracking",
    live: "",
    featured: true,
    images: [
      {
        url: "/assets/eyetracker/mini-pro.png",
        caption: "MediaPipe Facial Landmark Eye Gaze Tracking & Keystroke Automation (GazeOS Mini-Project)"
      }
    ],
    highlights: [
      "Built a hands-free, eye-controlled virtual keyboard and mouse using MediaPipe facial landmarks and OpenCV-based gaze/blink detection to translate eye movement into cursor control and blink-triggered clicks.",
      "Mapped gaze coordinates to screen space with calibration and smoothing filters to reduce jitter, and integrated PyAutoGUI for real-time cursor and keystroke automation, enabling accessible computer use for motor-impaired users."
    ]
  },
  {
    id: "proj-3",
    title: "Real-Time Chat Application",
    category: "Full Stack / Web",
    techStack: ["Node.js", "Express.js", "Socket.io", "MongoDB", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/sabya69/Test_real",
    live: "https://test-real-hazel.vercel.app/",
    featured: false,
    images: [
      {
        url: "/assets/chat/chat-1.png",
        caption: "Real-Time Chat App — Login & Authentication UI"
      },
      {
        url: "/assets/chat/chat-2.png",
        caption: "Real-Time Chat App — Group Chat Room & Messaging Interface"
      }
    ],
    highlights: [
      "Built a full-stack real-time chat application using Socket.io for low-latency, bi-directional communication; implemented user authentication, private messaging, and group chat rooms with persistent message history stored in MongoDB.",
      "Designed a responsive HTML/CSS/JavaScript front end with live typing indicators and online-status updates, and structured MongoDB schemas for efficient retrieval of conversation history."
    ]
  },
  {
    id: "proj-4",
    title: "Work Management System",
    category: "Full Stack / Web",
    techStack: ["Node.js", "Express.js", "MongoDB", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/sabya69/Backend_product_management_restart",
    live: "https://backend-product-management-restart.vercel.app/",
    featured: false,
    images: [
      {
        url: "/assets/backend/backend-1.png",
        caption: "Work Management System — Dashboard & Task Overview"
      },
      {
        url: "/assets/backend/backend-2.png",
        caption: "Work Management System — Product & Inventory Management"
      },
      {
        url: "/assets/backend/backend-3.png",
        caption: "Work Management System — User Authentication & Role-Based Access"
      }
    ],
    highlights: [
      "Developed a full-stack platform with RESTful APIs supporting complete CRUD operations for tasks, products, and inventory, backed by a MongoDB data layer with role-based access.",
      "Implemented secure user authentication and a real-time dashboard visualizing completed vs. pending tasks, improving task tracking and team accountability."
    ]
  },
  {
    id: "proj-5",
    title: "IIT Guwahati CoRE Lab Website",
    category: "Full Stack / Web",
    techStack: ["HTML", "CSS", "JavaScript", "Vercel"],
    github: "https://github.com/sabya69/IIT-Guwahati-Core-Lab-Website",
    live: "https://iit-guwhati-core-lab-website.vercel.app/",
    featured: false,
    images: [
      {
        url: "/assets/corelab/iit.png",
        caption: "IIT Guwahati CoRE Lab Website — Home & About Section"
      }
    ],
    highlights: [
      "Designed and developed the official website for the CoRE Lab at IIT Guwahati, showcasing lab research, publications, and team members with a clean, responsive layout.",
      "Deployed the site on Vercel with a maintainable structure for the lab to update content going forward."
    ]
  },
  {
      id: "proj-7",
      title: "Proctoring system for Online Exams",
      category: "AI/ML & Computer Vision",
      techStack: [
          "Python",
          "OpenCV",
          "YOLOv8",
          "React",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Vercel"
      ],
      github: "https://github.com/sabya69/Quiz_tutan_sir",
      live: "https://quiz-two-gold.vercel.app/",
      featured: false,
      images: [
          {
              url: "/assets/Quiz/Quiz1.png",
              caption: "Proctoring System for Online Exams — Dashboard"
          },
          {
              url: "/assets/Quiz/Quiz2.png",
              caption: "Proctoring System for Online Exams — Exam Interface"
          },
          {
              url: "/assets/Quiz/Quiz3.png",
              caption: "Proctoring System for Online Exams — Proctoring Alerts"
          }
      ],
      highlights: [
          "Developed a proctoring system for online exams using computer vision and deep learning techniques to monitor and detect suspicious activities during the exam.",
          "Implemented real-time face detection, gaze tracking, and anomaly detection using YOLOv8 and OpenCV, integrated with a React front-end and Node.js back-end for seamless user experience."
      ]
  }
];
