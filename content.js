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
    artwork: "assets/astana.webp",
    artworkAlt: "Rose ink illustration of the Bayterek monument and the Astana skyline",
    aboutHeading: "About me",
    paragraphs: [
      "How can countries like Kazakhstan keep dialogue open when larger powers disagree? In an article for The Diplomat, Bimal Adhikari and I explored that question through President Tokayev’s remarks at the Antalya Diplomacy Forum.",
      "At Nazarbayev University, I’ve mentored students through the Academic Advising Office and hosted a final exam preparation night for PLS 150. I’m also a member of the Association of Political Science Students."
    ]
  },

  academics: {
    introduction: "I study how political institutions make decisions, how those decisions reach communities and how countries work together.",
    fields: [
      { title: "Political science", text: "I’m interested in the gap between a policy as written and what people experience when it takes effect. How can we tell whether a policy works for the people it is meant to reach?" },
      { title: "International relations", text: "I want to understand how countries with different priorities negotiate common goals, and how institutions such as the United Nations help them act on those commitments." }
    ],
    // The number on the homepage is calculated from this list.
    honorsTerms: ["Spring 2026", "Fall 2026"],
    honorsLinks: [
      { label: "Spring 2026 certificate", url: "assets/documents/deans-list-spring-2026.pdf" }
    ],
    awards: [
      { title: "“Great Potential” Award", issuer: "Association of Political Science Students", date: "2025" }
    ],
    // Certificates appear automatically once added. A preview or a file is optional.
    certificates: [
      { title: "Nature for Peace", issuer: "United Nations Development Programme (UNDP)", date: "2026", preview: "", file: "assets/documents/nature-for-peace-2026.pdf" },
      { title: "Bridging the Grey Digital Divide: Policies and Practices for Learning Cities", issuer: "UNESCO Institute for Lifelong Learning", date: "2026", preview: "", file: "assets/documents/unesco-learning-cities-2026.pdf" }
    ]
  },

  research: {
    introduction: "I write about Kazakhstan’s foreign policy and the role of middle powers in diplomacy. My coursework also explores how public policy affects everyday decisions.",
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
    // Copy an entire {...} entry to add a paper or project. Give each a unique id.
    projects: [
      {
        id: "vaping-research",
        title: "Beyond the ban",
        subtitle: "Why youth vaping persists despite restrictions",
        year: "2026",
        role: "Group research & presentation",
        category: "Public policy",
        description: "Our group examined why teenagers continue to vape when restrictions are in place. We considered how access, behavior and enforcement might affect the results of a ban.",
        details: [
          { heading: "Research question", text: "Why does nicotine vaping among teenagers persist despite restrictions, and what would a more effective response need to address?" },
          { heading: "My contribution", text: "I helped the group assess possible responses to youth vaping and prepare our presentation." },
          { heading: "Reflection", text: "A ban changes what is legal. To understand whether it changes behavior, I would also want to know where young people obtain vapes and how those sources change after restrictions take effect." }
        ],
        cover: "",
        coverAlt: "",
        links: [] // e.g. [{ label: "Read the paper", url: "assets/paper.pdf" }]
      }
    ],
    questionsHeading: "Questions I want to explore",
    questions: [
      "How can policymakers distinguish a fall in reported use from a real change in behavior?",
      "When a public health policy works in one country, what should another country consider before adopting it?"
    ]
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
        links: [
          { label: "Certificate of appreciation", url: "assets/documents/pls-150-final-night-2026.pdf" }
        ]
      },
      {
        id: "peer-mentorship",
        title: "Mentor",
        organization: "Academic Advising Office · Nazarbayev University",
        period: "Fall 2026",
        description: "I supported students as they settled into university life and helped organize regular activities for mentees.",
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
        description: "On October 17, I led volunteers on the Master Class team and helped coordinate sessions for fair participants.",
        project: "Connecting ambition",
        reflection: "The fair brought prospective students and universities together. Leading the masterclass team taught me how much a visitor’s experience depends on volunteers knowing their roles and where to direct questions.",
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
