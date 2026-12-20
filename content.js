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
    deansList: "2",
    languages: ["Kazakh", "Russian", "English", "Chinese"],
    email: "",
    linkedIn: "",
    otherLinks: [], // e.g. [{ label: "GitHub", url: "https://github.com/your-account" }]
    cv: "", // Optional: use "assets/my-cv.pdf" to link your own PDF instead.
    photo: "", // Optional portrait beside About me: "assets/portrait.jpg"
    photoAlt: "Akbota Tukenova"
  },

  home: {
    introduction: "I study PSIR at Nazarbayev University. My research explores how policy shapes everyday life. My goal is to work at the United Nations.",
    artwork: "assets/astana.webp",
    artworkAlt: "Rose ink illustration of the Bayterek monument and the Astana skyline",
    aboutHeading: "About me",
    paragraphs: [
      "The question that draws me to political science is what happens after a law is passed. In a group project on youth vaping, we asked why teenagers continued to vape despite restrictions. I want to understand where policies fall short and whose experiences can tell us why.",
      "At Nazarbayev University, I organize events for political science students and mentor peers. Both roles have taught me to ask better questions, listen for what people need and take responsibility for the next step."
    ]
  },

  academics: {
    introduction: "I study how political institutions make decisions, how those decisions reach communities and how countries work together.",
    fields: [
      { title: "Political science", text: "I’m interested in the gap between a policy as written and what people experience when it takes effect. How can we tell whether a policy works for the people it is meant to reach?" },
      { title: "International relations", text: "I want to understand how countries with different priorities negotiate common goals, and how institutions such as the United Nations help them act on those commitments." }
    ],
    // Optional. Add specific terms here when ready, e.g. ["Fall 2025", "Spring 2026"].
    honorsTerms: [],
    // Certificates appear automatically once added. A preview or a file is optional.
    certificates: [
      // { title: "Course title", issuer: "Issuer", date: "2026", preview: "assets/preview.jpg", file: "assets/certificate.pdf" },
    ]
  },

  research: {
    introduction: "I’m interested in public policy, especially the distance between the rules governments set and the choices people make.",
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
    introduction: "I organize student events, mentor peers and coordinate volunteers in Astana. Each role starts with understanding what people need to take part.",
    roles: [
      {
        id: "events",
        title: "Head of the Events Department",
        organization: "Association of Political Science Students",
        period: "Student leadership",
        description: "I help plan events where political science students can meet and discuss ideas outside the classroom.",
        links: []
      },
      {
        id: "peer-mentorship",
        title: "Peer Mentor",
        organization: "Academic Advising Office · Nazarbayev University",
        period: "Mentorship",
        description: "I support students as they navigate university life and help organize regular activities for mentees.",
        project: "A place to belong",
        reflection: "A regular gathering gives students a familiar place to bring questions, meet other mentees and find someone they can turn to for support.",
        links: []
      },
      {
        id: "education-fair",
        title: "Volunteer Team Leader",
        organization: "International Education Fair · Astana",
        period: "October 2026",
        description: "I coordinated volunteers in the masterclass zone and helped the team prepare for the education fair.",
        project: "Connecting ambition",
        reflection: "The fair brought prospective students and universities together. Leading the masterclass team taught me how much a visitor’s experience depends on volunteers knowing their roles and where to direct questions.",
        links: []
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
