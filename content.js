// EDIT HERE. Change text inside quotes, keep the surrounding commas and braces.
// Commit to main to publish all the pages, including the printable CV.
// Leave an optional link empty ("") to hide it. Files go in assets/.
module.exports = {
  profile: {
    name: "Akbota Tukenova",
    initials: "AT",
    location: "Astana, Kazakhstan",
    institution: "Nazarbayev University",
    program: "Political Science & International Relations",
    abbreviation: "PSIR",
    degree: "Undergraduate student",
    cgpa: "3.80",
    studyPeriod: "2025 – Present",
    languages: ["English (C1)", "Russian (C1)", "Kazakh (native)", "Chinese (intermediate)"],
    references: "Available upon request.",
    email: "akbota.tukenova@nu.edu.kz",
    phone: "+7 777 412 12 21",
    linkedIn: "",
    otherLinks: [], // e.g. [{ label: "GitHub", url: "https://github.com/your-account" }]
    cv: "", // Optional: use "assets/my-cv.pdf" to link your own PDF instead.
    download: "assets/Akbota-Tukenova-CV.pdf", // Set to "" to hide the PDF download.
    photo: "", // Optional portrait beside About me: "assets/portrait.jpg"
    photoAlt: "Akbota Tukenova"
  },

  home: {
    introduction: "I’m an aspiring researcher and a sophomore at Nazarbayev University, majoring in Political Science and International Relations.",
    artwork: "assets/llc-14_Original.webp",
    artworkAlt: "Akbota Tukenova in a checked blazer",
    aboutHeading: "About me",
    paragraphs: [
      "How can countries like Kazakhstan keep dialogue open when larger powers disagree? In an article for The Diplomat, Bimal Adhikari and I explored that question through President Tokayev’s remarks at the Antalya Diplomacy Forum.",
      "At Nazarbayev University, I’ve mentored students through the Academic Advising Office and hosted a final exam preparation night for PLS 150. I’m also a member of the Association of Political Science Students."
    ]
  },

  academics: {
    introduction: "I study how political institutions make decisions, how those decisions reach communities and how countries work together.",
    // Completed courses use the official course titles and grades.
    semesters: [
      { term: "Fall 2026", courses: [
        { code: "WCS 210/ASC 200", title: "Academic Writing, Science Communication, and Media Literacy", grade: "A-" },
        { code: "CHN 201", title: "Intermediate Mandarin I", grade: "A" },
        { code: "PLS 120", title: "Introduction to Political Theory", grade: "A" },
        { code: "PLS 210", title: "Political Science Research Methods", grade: "A" },
        { code: "HST 243", title: "Soviet History Through Film", grade: "A-" }
      ] },
      { term: "Summer 2026", courses: [
        { code: "ECON 101", title: "Introduction to Microeconomics", grade: "A" },
        { code: "ANT 110", title: "Introduction to Sociocultural Anthropology", grade: "A" }
      ] },
      { term: "Spring 2026", courses: [
        { code: "CHN 102", title: "Beginning Mandarin II", grade: "A" },
        { code: "PLS 150", title: "Introduction to International Relations", grade: "A" },
        { code: "MATH 109", title: "Mathematical Discovery", grade: "A" },
        { code: "WCS 150", title: "Rhetoric and Composition", grade: "A" }
      ] },
      { term: "Fall 2025", courses: [
        { code: "CHN 101", title: "Beginning Mandarin I", grade: "A-" },
        { code: "BUS 101", title: "Core Course in Business", grade: "B+" },
        { code: "HST 100", title: "History of Kazakhstan", grade: "A-" },
        { code: "PLS 140", title: "Introduction to Comparative Politics", grade: "B" },
        { code: "PLS 100", title: "Introduction to the Politics of Central Asia", grade: "A-" }
      ] }
    ],
    // Add completed grades above and remove the corresponding ongoing entry.
    ongoingMandarin: [{ code: "CHN 202", title: "", grade: "Ongoing" }],
    fields: [
      { title: "Political science", text: "I’m interested in the gap between a policy as written and what people experience when it takes effect. How can we tell whether a policy works for the people it is meant to reach?" },
      { title: "International relations", text: "I want to understand how countries with different priorities negotiate common goals, and how institutions such as the United Nations help them act on those commitments." }
    ],
    // Newest first. Adding a file automatically replaces the ceremony note.
    honorsTerms: [
      { term: "Fall 2026", file: "", note: "I expect to receive my certificate at the ceremony in March or April 2027." },
      { term: "Spring 2026", file: "assets/documents/deans-list-spring-2026.pdf",
        photos: [
          { src: "assets/gallery/Z30_6573.webp", alt: "Akbota Tukenova holding her Spring 2026 Dean’s List certificate on stage" },
          { src: "assets/gallery/Z30_6341.webp", alt: "A speaker at Nazarbayev University’s Spring 2026 Dean’s List ceremony" }
        ] }
    ],
    awards: [
      { id: "great-potential", title: "“Great Potential” Award", issuer: "Association of Political Science Students", date: "2025",
        links: [{ label: "Award certificate", url: "assets/documents/great-potential-2025.pdf" }] }
    ],
    // Certificates appear automatically once added. A preview or a file is optional.
    certificates: [
      { title: "Nature for Peace", issuer: "United Nations Development Programme (UNDP)", date: "2026", preview: "", file: "assets/documents/nature-for-peace-2026.pdf" },
      { title: "Bridging the Grey Digital Divide: Policies and Practices for Learning Cities", issuer: "UNESCO Institute for Lifelong Learning", date: "2026", preview: "", file: "assets/documents/unesco-learning-cities-2026.pdf" }
    ]
  },

  research: {
    introduction: "I write about Kazakhstan’s foreign policy and the role of middle powers in diplomacy.",
    publications: [
      {
        title: "Bridging Geopolitical Divides: Tokayev’s Message at the Antalya Diplomacy Forum",
        authors: "Bimal Adhikari and Akbota Tukenova",
        outlet: "The Diplomat",
        date: "May 18, 2026",
        url: "https://thediplomat.com/2026/05/bridging-geopolitical-divides-tokayevs-message-at-the-antalya-diplomacy-forum/",
        summary: "We examine how Kazakhstan’s relationships with competing powers shape its approach to mediation, preventive diplomacy and reform of the UN Security Council."
      }
    ],
    // Empty lists hide these sections. Give each new project a unique id.
    projects: [],
    questionsHeading: "Questions I want to explore",
    questions: []
  },

  leadership: {
    introduction: "My work in Astana has ranged from mentoring students at Nazarbayev University to leading volunteers at the International Education Fair.",
    roles: [
      {
        id: "pls-150",
        title: "Host, PLS 150 Final Exam Preparation Night",
        organization: "Nazarbayev University Student Government",
        period: "2026",
        description: "I hosted the review night that Student Government organized for students preparing for the PLS 150 final exam.",
        detail: "The Association of Political Science Students (APSS) selected me to host the session. As a first-year student in Spring 2026, I earned an A in PLS 150 with a final score of 100/100. I prepared and delivered a review presentation, then answered students’ questions about the course material.",
        links: [
          { label: "Certificate of appreciation", url: "assets/documents/pls-150-final-night-2026.pdf" }
        ]
      },
      {
        id: "peer-mentorship",
        title: "Mentor",
        organization: "Academic Advising Office · Nazarbayev University",
        period: "Fall 2026",
        description: "Throughout Fall 2026, I met weekly with five first-year students to help them adjust to life at Nazarbayev University. Our meetings gave them a regular opportunity to ask questions and talk through the challenges of their first semester.",
        photos: [
          { src: "assets/gallery/IMG_5181.webp", alt: "Akbota with two mentees on campus in Fall 2026" },
          { src: "assets/gallery/IMG_5182.webp", alt: "Akbota with three mentees at a weekly meeting" }
        ],
        project: "A place to belong",
        reflection: "A regular gathering gives students a familiar place to bring questions, meet other mentees and find someone they can turn to for support.",
        links: [
          { label: "Certificate of recognition", url: "assets/documents/aao-mentorship-fall-2026.pdf" }
        ]
      },
      {
        id: "education-fair",
        title: "Volunteer Team Leader",
        organization: "International Education Fair (IEF) · Astana",
        period: "2026",
        photo: "assets/gallery/ief-portrait.webp",
        photoAlt: "Akbota Tukenova holding her team badge at the 2026 International Education Fair in Astana",
        description: "I led the masterclass team at the International Education Fair in Astana. My team coordinated with university representatives to make sure their presentations ran smoothly. I had the pleasure of working with representatives from Tsinghua University, The Chinese University of Hong Kong (CUHK), and other leading universities.",
        links: [
          { label: "Certificate of appreciation", url: "assets/documents/ief-2026-certificate.pdf" },
          { label: "Letter of recommendation", url: "assets/documents/ief-2026-recommendation.pdf" }
        ]
      },
      {
        id: "diplomacy-summit",
        title: "Fully Funded Delegate",
        organization: "Leadership and Diplomacy Summit · Austria",
        period: "2026"
      },
      {
        id: "reading-nation",
        title: "Participant",
        organization: "“Reading Nation” National Reading Marathon",
        period: "2026",
        description: "I earned the bronze badge “Талапты оқырман” by reading the first five books of the marathon and sharing my reflections on each one.",
        links: [
          { label: "Five-book certificate", url: "assets/documents/reading-nation-2026.pdf" }
        ]
      },
      {
        id: "events",
        title: "Member",
        organization: "Association of Political Science Students · Nazarbayev University",
        period: "2025 – Present"
      }
    ],
    // Photos, videos and links appear on Leadership. Uncomment or copy an example.
    media: [
      // { type: "image", src: "assets/event.jpg", alt: "Describe the scene", title: "Event", caption: "Astana", date: "2026" },
      // { type: "video", src: "assets/talk.mp4", poster: "assets/poster.jpg", captions: "assets/en.vtt", title: "My talk" },
      // { type: "link", url: "https://example.com/", title: "Interview", caption: "Publication" },
    ]
  }
};
