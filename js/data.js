/* ==========================================================================
   YOUR PORTFOLIO DATA
   This is the only file you need to edit to update the site.

   - Add a new project, certificate, event or skill by copying an existing
     entry and changing it.
   - A section with no entries (an empty list) is hidden automatically.
   - Dates are written "YYYY-MM-DD", "YYYY-MM" or "YYYY".
   - "areas" decides which filter chips an item appears under.
     Use the keys defined in `areas` below.
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- About you ---------- */
  profile: {
    name: "Shafin Ahmed",
    role: "CSE Undergraduate · DIU",
    location: "Dhaka, Bangladesh",
    // Big line at the top. Wrap one word in *stars* to highlight it.
    headline: "I learn by *building* things.",
    photo: "img/shafin.webp?v=2026-12",
    // One or two sentences, in your own voice.
    intro: "A compiler that shows its own work, a dashboard out of three years of job-fair data, a few machine learning models I had to be honest about. Right now I'm going deeper into machine learning and NLP, and keeping everything I learn in public.",
    // Add your email here when you want it shown, e.g. "you@example.com"
    email: "",
    cv: "",            // e.g. "files/Shafin-Ahmed-CV.pdf"
    links: [
      { label: "GitHub",   url: "https://github.com/shafinahmedbd967-art",              icon: "github" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/shafin-ahmed-cse2305184/", icon: "linkedin" },
      { label: "Facebook", url: "https://www.facebook.com/shafin.ahmed.881943",         icon: "facebook" }
      // { label: "Instagram", url: "https://www.instagram.com/your-handle", icon: "instagram" }
    ]
  },

  /* ---------- Filter chips ---------- */
  areas: {
    data:     { label: "Data & ML",        color: "teal"   },
    software: { label: "Software & Web",   color: "mango"  },
    systems:  { label: "Systems & C",      color: "plum"   },
    graphics: { label: "Graphics & Design",color: "coral"  }
  },

  /* ---------- What you're doing now ---------- */
  now: {
    updated: "2026-12",
    learning: "Machine learning & NLP",   // shown on the photo card
    items: [
      { text: "Studying Machine Learning (CSE431) and Natural Language Processing (CSE432), with notes in public repos.", areas: ["data"] },
      { text: "Turning course projects into things people can use: CompileX now runs in the browser.", areas: ["systems", "software"] },
      { text: "Building this portfolio and adding to it as I go.", areas: ["software", "graphics"] }
    ]
  },

  /* ---------- Skills ----------
     level: 1 = learning, 2 = comfortable, 3 = confident
     Be honest; it reads better than a wall of 100% bars.          */
  skills: [
    { name: "Python",               level: 3, areas: ["data"] },
    { name: "Pandas & NumPy",       level: 2, areas: ["data"] },
    { name: "scikit-learn",         level: 2, areas: ["data"] },
    { name: "Data visualization",   level: 2, areas: ["data"], note: "Matplotlib, Seaborn" },
    { name: "SQL",                  level: 2, areas: ["data"] },
    { name: "Power BI & Tableau",   level: 1, areas: ["data"] },
    { name: "Statistics",           level: 2, areas: ["data"] },
    { name: "Neural networks",      level: 1, areas: ["data"], note: "TensorFlow / Keras" },
    { name: "NLP",                  level: 1, areas: ["data"] },

    { name: "JavaScript",           level: 2, areas: ["software"] },
    { name: "TypeScript & React",   level: 1, areas: ["software"] },
    { name: "HTML & CSS",           level: 3, areas: ["software", "graphics"] },
    { name: "Node.js & Express",    level: 1, areas: ["software"] },
    { name: "Java (Swing, OOP)",    level: 2, areas: ["software"] },
    { name: "Git & GitHub",         level: 2, areas: ["software"] },

    { name: "C",                    level: 3, areas: ["systems"] },
    { name: "Compiler design",      level: 2, areas: ["systems"] },
    { name: "Linux & shell",        level: 2, areas: ["systems"] },
    { name: "Apache & web security",level: 1, areas: ["systems"] },
    { name: "WebAssembly",          level: 1, areas: ["systems"] },

    { name: "C++ & OpenGL",         level: 2, areas: ["graphics"] },
    { name: "UI design",            level: 2, areas: ["graphics", "software"] },
    { name: "Color & visual basics",level: 1, areas: ["graphics"] }
  ],

  /* ---------- Projects ----------
     featured: true puts it in the large cards at the top.
     image is optional; without one a clean cover is drawn.        */
  projects: [
    {
      title: "CompileX",
      tagline: "See how a compiler thinks",
      description: "An interactive simulator that takes one arithmetic statement through all six phases of a compiler, with an animated syntax tree, a three-address-code stepper and a tiny CPU that runs the generated code. The compiler is written in C and runs in the browser through WebAssembly.",
      date: "2025-12", updated: "2026-12",
      areas: ["systems", "software"],
      stack: ["C", "WebAssembly", "JavaScript", "Node.js"],
      context: "CSE314 Compiler Design Lab",
      image: "img/projects/compilex.webp",
      live: "https://shafinahmedbd967-art.github.io/CompilerSimulatorWeb/",
      repo: "https://github.com/shafinahmedbd967-art/CompilerSimulatorWeb",
      featured: true
    },
    {
      title: "DIU Job Utsob Analytics",
      tagline: "Three job fairs, 1,076 listings, one dashboard",
      description: "An end-to-end analytics project on recruitment at DIU Job Utsob (2023–2026): cleaning messy job documents, classifying careers and industries, and presenting it in a ten-section interactive dashboard.",
      date: "2026-12",
      areas: ["data", "software"],
      stack: ["Python", "Pandas", "TypeScript", "React"],
      metrics: [["1,076", "job listings"], ["242", "employers"], ["10", "dashboard sections"]],
      image: "img/projects/jobutsob.webp",
      live: "https://shafinahmedbd967-art.github.io/DIU-Job-Utsob-Analytics/",
      repo: "https://github.com/shafinahmedbd967-art/DIU-Job-Utsob-Analytics",
      featured: true
    },
    {
      title: "PawSphere",
      tagline: "Rescue, adoption and care for street animals",
      description: "A community platform for reporting animals in need, finding pets to adopt and organizing help, with a rescue map, Bangla language support and a dashboard.",
      date: "2026",
      areas: ["software", "graphics"],
      stack: ["Next.js", "TypeScript", "Tailwind", "Leaflet"],
      image: "img/projects/pawsphere.webp",
      live: "https://shafinahmedbd967-art.github.io/PawSphere/",
      repo: "https://github.com/shafinahmedbd967-art/PawSphere",
      featured: true
    },
    {
      title: "Student Performance Prediction",
      tagline: "Six classifiers, one honest comparison",
      description: "Exploratory analysis and feature selection on student data, then six supervised models compared for predicting CGPA ranges. Random Forest did best at 75.64% test accuracy.",
      date: "2026-11",
      areas: ["data"],
      stack: ["Python", "scikit-learn", "Pandas"],
      context: "Machine Learning with Python training",
      image: "img/projects/student-perf.webp",
      repo: "https://github.com/shafinahmedbd967-art/student-academic-performance-prediction"
    },
    {
      title: "Brain Tumor MRI Classification",
      tagline: "Handcrafted features + a small neural network",
      description: "Shape and texture features extracted from MRI scans and fed to a lightweight ANN. Reached 68.42% test accuracy, and the write-up is open about where it falls short.",
      date: "2026-11",
      areas: ["data"],
      stack: ["Python", "TensorFlow", "OpenCV"],
      context: "Medical Computer Vision Bootcamp · HIRL, DIU",
      image: "img/projects/brain-tumor.webp",
      repo: "https://github.com/shafinahmedbd967-art/brain-tumor-mri-classification"
    },
    {
      title: "Secure Apache Web Server",
      tagline: "Deploying and hardening a Linux web server",
      description: "Apache on Ubuntu with virtual hosts, HTTPS, access control and logging, plus scripts to set it all up and proof of each step.",
      date: "2026",
      areas: ["systems"],
      stack: ["Linux", "Apache", "OpenSSL", "Shell"],
      context: "CSE324 Operating Systems Lab",
      image: "img/projects/webserver.webp",
      repo: "https://github.com/shafinahmedbd967-art/web-server-security-project"
    },
    {
      title: "Bangladeshi Primary School in OpenGL",
      tagline: "A whole campus, drawn from primitives",
      description: "An animated school scene with the national flag, Shaheed Minar, a playground, moving traffic and ambient sound, all built from basic shapes and transformations.",
      date: "2026-08",
      areas: ["graphics"],
      stack: ["C++", "OpenGL", "GLUT"],
      context: "CSE412 Computer Graphics Lab",
      repo: "https://github.com/shafinahmedbd967-art/Bangladesh-Primary-School-OpenGL"
    },
    {
      title: "ThesisSync",
      tagline: "Thesis and project management for students",
      description: "A web app for tracking thesis work, tasks and collaboration. The core was generated with Bolt; the features and ideas are mine.",
      date: "2026-09",
      areas: ["software"],
      stack: ["React", "TypeScript", "Supabase"],
      context: "CSE315 Software Engineering",
      repo: "https://github.com/shafinahmedbd967-art/ThesisSync"
    },
    {
      title: "Library Locker System",
      tagline: "Layered Java desktop app",
      description: "Issue and return lockers with time rules, an admin dashboard and transaction history, structured as UI, service and data layers.",
      date: "2026-04",
      areas: ["software"],
      stack: ["Java", "Swing", "OOP"],
      repo: "https://github.com/shafinahmedbd967-art/LibraryLockerSystem"
    },
    {
      title: "Task Manager Pro",
      tagline: "Java Swing, MVC",
      description: "Add, edit, search and complete tasks in a desktop app built around the Model-View-Controller pattern.",
      date: "2026-04",
      areas: ["software"],
      stack: ["Java", "Swing", "MVC"],
      repo: "https://github.com/shafinahmedbd967-art/Task_Manager_App"
    },
    {
      title: "Mixora",
      tagline: "Color mixing, slowly and satisfyingly",
      description: "A playful web app where colors blend gradually with liquid animation and sound.",
      date: "2026-04",
      areas: ["graphics", "software"],
      stack: ["React", "TypeScript"],
      repo: "https://github.com/shafinahmedbd967-art/mixora-color-asmr"
    },
    {
      title: "FocusFlow",
      tagline: "A calm Pomodoro app",
      description: "Focus timer, ambient sounds and simple focus statistics on a particle background.",
      date: "2026-04",
      areas: ["software", "graphics"],
      stack: ["JavaScript", "HTML", "CSS"],
            live: "https://shafinahmedbd967-art.github.io/focusflow/",
      repo: "https://github.com/shafinahmedbd967-art/focusflow"
    },
    {
      title: "Shafin CW184",
      tagline: "A scientific calculator in the browser",
      description: "A web calculator modeled on the Casio fx-991CW, with scientific functions and a realistic layout.",
      date: "2026-04",
      areas: ["software"],
      stack: ["HTML", "CSS", "JavaScript"],
      image: "img/projects/cw184.webp",
      repo: "https://github.com/shafinahmedbd967-art/shafin_cw184"
    },
    {
      title: "UniCoverCraft",
      tagline: "Cover pages for assignments, done in a minute",
      description: "Fill in the details, see a live preview, and download a university cover page as PDF or PNG.",
      date: "2026-03",
      areas: ["software", "graphics"],
      stack: ["JavaScript", "jsPDF"],
      repo: "https://github.com/shafinahmedbd967-art/UniCoverCraft"
    }
  ],

  /* ---------- Certificates & events ----------
     kind: "course"  → Certificates section
           "event"   → Events section (contests, workshops, seminars)
           "award"   → shown as a highlight in the journey
     school: true    → grouped under "School years" (folded by default)  */
  certificates: [
    { title: "Fullstack Data Analytics Program (Batch 02)", issuer: "NonAcademy", date: "2026-02-01", kind: "course", areas: ["data"],
      note: "Python, SQL, statistics, Power BI, Tableau", image: "data-analytics" },
    { title: "AI, IoT & Computer Vision for Smart Farming", issuer: "DIU Micro-Credentials Academy", date: "2026-07-16", kind: "event", type: "Workshop", areas: ["data"], image: "smart-farming" },
    { title: "Future in Code: AI & Machine Learning with Python", issuer: "Creative IT Institute × NLP & ML Research Lab, CSE, DIU", date: "2026-02-17", kind: "event", type: "Workshop & industry visit", areas: ["data"], image: "future-in-code" },
    { title: "Introduction to Color", issuer: "GoEdu", date: "2025-01-11", kind: "course", areas: ["graphics"], image: "goedu-color" },
    { title: "Thinking in Object Oriented Programming", issuer: "GoEdu", date: "2025-01-11", kind: "course", areas: ["software"], image: "goedu-oop" },
    { title: "Basic Etiquette for Better Personality", issuer: "GoEdu", date: "2025-01-10", kind: "course", areas: [], image: "goedu-etiquette" },
    { title: "Common Etiquette of Life", issuer: "GoEdu", date: "2025-01-10", kind: "course", areas: [], image: "goedu-common" },
    { title: "ICT Industry in Bangladesh and AI", issuer: "GoEdu", date: "2024-12-07", kind: "course", areas: ["data"], image: "goedu-ict" },
    { title: "Roadmap to Career in Software Testing & QA", issuer: "IEEE DIU Student Branch & QA Harbor", date: "2024-12-02", kind: "event", type: "Career seminar", areas: ["software"], image: "qa-seminar" },
    { title: "Supporting Mental Health", issuer: "Psychological Service Center, DIU", date: "2024-09-10", kind: "event", type: "Workshop", areas: [], image: "mental-health" },
    { title: "Googling Contest, Spring 2024", issuer: "DIU Computer & Programming Club", date: "2024-04", kind: "event", type: "Contest", areas: ["software"], image: "googling-2024" },
    { title: "Take-Off Programming Contest, Fall 2023 (Final round)", issuer: "DIU Computer & Programming Club", date: "2023-11", kind: "event", type: "Programming contest", areas: ["systems"], image: "takeoff-2023" },
    { title: "English Fundamentals", issuer: "10 Minute School · Muktopaath", date: "", kind: "course", areas: [], image: "english-10ms" },

    { title: "SSC 2020 · GPA 5.00", issuer: "Certificate of merit, BSB-Cambrian Education Group", date: "2020", kind: "award", school: true, areas: [], image: "ssc-merit" },
    { title: "Biology Olympiad", issuer: "Laboratorians Environment Club", date: "2020-07-03", kind: "event", type: "Olympiad", school: true, areas: [], image: "bio-olympiad" },
    { title: "Online Science Quiz Competition 2020", issuer: "Society for the Popularization of Science", date: "2020-06-27", kind: "event", type: "Quiz", school: true, areas: [], image: "science-quiz" },
    { title: "Safer Internet for Children", issuer: "ICT Division & UNICEF Bangladesh", date: "2020-06-03", kind: "course", school: true, areas: [], image: "safer-internet" },
    { title: "USC Online Carnival 2.0: Math Olympiad", issuer: "Universal Science Club", date: "2020", kind: "event", type: "Olympiad", school: true, areas: [], image: "usc-math" },
    { title: "USC Online Carnival 2.0: Science Olympiad", issuer: "Universal Science Club", date: "2020", kind: "event", type: "Olympiad", school: true, areas: [], image: "usc-science" },
    { title: "USC Online Carnival 2.0: In-game Screenshot", issuer: "Universal Science Club", date: "2020", kind: "event", type: "Competition", school: true, areas: ["graphics"], image: "usc-game" },
    { title: "NGHS Online Knowledge Fiesta 2020", issuer: "NGHS", date: "2020", kind: "event", type: "Festival", school: true, areas: [], image: "nghs-fiesta" },
    { title: "IMPROMPTU 2020 English Language Festival", issuer: "SRCC English Club", date: "2020", kind: "event", type: "Festival", school: true, areas: [], image: "impromptu-2020" },
    { title: "National Online Literature Competition 2020", issuer: "Mirpur Cantonment Public Literature Club", date: "2020", kind: "event", type: "Literature", school: true, areas: [], image: "literature-2020" },
    { title: "Enigma Breaker 1.0: Painting", issuer: "Enigma Breaker", date: "", kind: "event", type: "Art", school: true, areas: ["graphics"], image: "enigma-painting" }
  ],

  /* ---------- Milestones for the journey ----------
     Projects, certificates and events are added to the journey
     automatically. Put other moments here.                        */
  milestones: [
    { date: "2026-12", title: "Six-phase compiler running in the browser", text: "Rebuilt CompileX with WebAssembly and put it online.", areas: ["systems"] },
    { date: "2026-05", title: "Started learning data science in public", text: "Python, Pandas, NumPy, statistics and visualization, one repo each.", areas: ["data"] },
    { date: "2023", title: "Started BSc in Computer Science & Engineering", text: "Daffodil International University, Dhaka.", areas: [] }
  ],

  /* ---------- Course notes kept in public ---------- */
  courses: [
    { code: "CSE431", name: "Machine Learning", url: "https://github.com/shafinahmedbd967-art/CSE431-Machine-Learning" },
    { code: "CSE432", name: "Natural Language Processing", url: "https://github.com/shafinahmedbd967-art/CSE432-Natural-Language-Processing" },
    { code: "CSE413", name: "Computer Architecture & Organization", url: "https://github.com/shafinahmedbd967-art/CSE413-Computer-Architecture-and-Organization" },
    { code: "CSE411", name: "Computer Graphics", url: "https://github.com/shafinahmedbd967-art/CSE411-Computer-Graphics" },
    { code: "CSE414", name: "Research, Innovation & Technical Writing", url: "https://github.com/shafinahmedbd967-art/CSE414-Research-Innovation-and-Technical-Writing" },
    { code: "CSE328", name: "Introduction to Data Science", url: "https://github.com/shafinahmedbd967-art/CSE328-Introduction-to-Data-Science" },
    { code: "CSE326", name: "Social & Professional Issues in Computing", url: "https://github.com/shafinahmedbd967-art/CSE326-Social-and-Professional-Issues-in-Computing" },
    { code: "CSE325", name: "Instrumentation & Control", url: "https://github.com/shafinahmedbd967-art/CSE325-Instrumentation-and-Control" },
    { code: "CSE323", name: "Operating Systems", url: "https://github.com/shafinahmedbd967-art/CSE323-Operating-Systems" },
    { code: "CSE316", name: "Artificial Intelligence", url: "https://github.com/shafinahmedbd967-art/CSE316-Artificial-Intelligence" },
    { code: "CSE315", name: "Software Engineering", url: "https://github.com/shafinahmedbd967-art/CSE315-Software-Engineering" }
  ]
};
