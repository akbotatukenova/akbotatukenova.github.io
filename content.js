/*
 * YOUR WEBSITE CONTENT — start here.
 * Edit the text between quotation marks, then save. Keep commas and brackets.
 * Add an item by copying an existing { ... } block in the same list.
 * Use relative file paths (assets/my-file.pdf), https:// links, or blank "".
 * All text is plain text. No HTML is required or accepted.
 */
window.PORTFOLIO = {
  // 01. NAME, INTRODUCTION & CONTACT
  profile: {
    name: "Akbota Tukenova",
    initials: "AT",
    firstName: "Akbota",
    role: "Political Science & International Relations",
    location: "Astana, Kazakhstan",
    institution: "Nazarbayev University",
    eyebrow: "A personal portfolio",
    headline: "Purpose in every idea.",
    headlineAccent: "Presence in every room.",
    introduction: "I’m Akbota — a political science and international relations student with an interest in people, ideas, and bringing meaningful initiatives to life.",
    shortBio: "Student. Organizer. A thoughtful voice in the making.",
    // Add your photograph to assets/, then set e.g. "assets/portrait.jpg".
    // Leaving this empty displays the designed monogram instead.
    photo: "",
    photoAlt: "Portrait of Akbota Tukenova",
    photoPosition: "center 35%",
    // Leave any unavailable link blank; it will be hidden automatically.
    email: "",
    linkedin: "",
    instagram: "",
    github: "",
    cv: "", // e.g. "assets/akbota-tukenova-cv.pdf"
    contactHeading: "Good work starts with a conversation.",
    contactText: "For student initiatives, shared ideas, and opportunities to collaborate — I’d love to connect.",
    contactFallback: "Contact details will be added soon.",
    metaDescription: "The personal portfolio of Akbota Tukenova — political science and international relations, student leadership, and selected projects."
  },

  // 02. ABOUT — each string becomes its own paragraph
  about: {
    heading: "Curiosity is the starting point. Initiative is what comes next.",
    paragraphs: [
      "I study Political Science and International Relations at Nazarbayev University. I’m interested in how people communicate, how institutions shape our lives, and how thoughtful ideas can turn into practical action.",
      "Outside the classroom, I bring that curiosity into student leadership, event organization, and peer mentorship. I enjoy connecting people, giving a project structure, and making sure the details receive as much attention as the bigger picture."
    ],
    education: "Bachelor’s studies in Political Science and International Relations",
    educationNote: "Nazarbayev University · Undergraduate student",
    languages: ["Kazakh", "Russian", "English", "Chinese"],
    interests: ["International relations", "Student leadership", "Communication", "Community building"]
  },

  // 03. EXPERIENCE — use dates you can verify; no dates are assumed here.
  experience: [
    {
      period: "Student leadership",
      title: "Head of the Events Department",
      organization: "Association of Political Science Students",
      description: "Helping organize student events and conversations that bring our academic community together.",
      skills: ["Event planning", "Team coordination", "Communication"]
    },
    {
      period: "Community & mentorship",
      title: "Peer Mentor",
      organization: "Academic Advising Office · Nazarbayev University",
      description: "Supporting fellow students and helping create a welcoming space through regular mentee activities.",
      skills: ["Peer support", "Organization", "Community"]
    },
    {
      period: "October 2026",
      title: "Volunteer Team Leader",
      organization: "International Education Fair · Astana",
      description: "Coordinating volunteers for the masterclass zone and supporting the team’s preparation for the fair.",
      skills: ["Volunteer coordination", "Team leadership", "Events"]
    }
  ],

  // 04. PROJECTS — clicking a card opens its full case study.
  // category must match one of projectCategories below (except "All").
  projectCategories: ["All", "Academic", "Leadership", "Community"],
  projects: [
    {
      id: "vaping-research",
      category: "Academic",
      number: "01",
      title: "Beyond the ban",
      subtitle: "A group study of persistent youth vaping",
      description: "Examining why teen vaping persists despite bans, and considering the limits and possibilities of proposed solutions.",
      role: "Group research & presentation",
      year: "2026",
      cover: "", // optional image, e.g. "assets/vaping-project.jpg"
      coverAlt: "Presentation cover for Beyond the ban",
      artwork: "research", // research, leadership, or community
      tags: ["Research", "Communication", "Policy"],
      details: [
        { heading: "The question", text: "Why does nicotine vaping among teenagers persist despite restrictions, and what might a more effective response consider?" },
        { heading: "My contribution", text: "Contributed to the group’s examination of possible solutions and the preparation of the presentation." },
        { heading: "Reflection", text: "The project encouraged me to look beyond a single intervention and consider how access, behavior, and implementation interact." }
      ],
      links: [] // e.g. [{label: "View presentation", url: "assets/presentation.pdf"}]
    },
    {
      id: "education-fair",
      category: "Leadership",
      number: "02",
      title: "Connecting ambition",
      subtitle: "International Education Fair · Astana",
      description: "Supporting a coordinated volunteer team in the masterclass zone of an international education event.",
      role: "Volunteer team leader",
      year: "2026",
      cover: "",
      coverAlt: "International Education Fair project cover",
      artwork: "leadership",
      tags: ["Leadership", "Events", "Coordination"],
      details: [
        { heading: "The setting", text: "The International Education Fair brought prospective students and universities together in Astana." },
        { heading: "My contribution", text: "Served as team leader for the masterclass zone, helping coordinate volunteers and organize team preparation." },
        { heading: "Reflection", text: "Clear expectations, timely communication, and attention to the participant experience are central to how I approach event leadership." }
      ],
      links: []
    },
    {
      id: "peer-mentorship",
      category: "Community",
      number: "03",
      title: "A place to belong",
      subtitle: "Peer mentorship & student community",
      description: "Creating opportunities for connection and supporting students as they navigate university life.",
      role: "Peer mentor",
      year: "Ongoing",
      cover: "",
      coverAlt: "Peer mentorship project cover",
      artwork: "community",
      tags: ["Mentorship", "Community", "Student life"],
      details: [
        { heading: "The purpose", text: "University life is easier to navigate when students have people they can turn to and a community they feel part of." },
        { heading: "My contribution", text: "Mentoring students through the Academic Advising Office and helping organize regular mentee activities." },
        { heading: "Reflection", text: "Mentorship is a practice of listening, following through, and making space for other people to grow." }
      ],
      links: []
    }
  ],

  // 05. CERTIFICATES
  // These are explicitly marked as placeholders, NOT claims of earned awards.
  // Replace each entry with a real credential. Set placeholder: false.
  // preview is a JPG/PNG/WebP; file can be a PDF or a verification URL.
  certificates: [
    { title: "Your certificate title", issuer: "Issuing organization", date: "Year", preview: "", file: "", placeholder: true },
    { title: "Your certificate title", issuer: "Course, program, or event", date: "Year", preview: "", file: "", placeholder: true },
    { title: "Your certificate title", issuer: "Issuing organization", date: "Year", preview: "", file: "", placeholder: true }
  ],

  // 06. MEDIA — add photos, local videos, external videos, or articles.
  // Photo: {type: "image", src: "assets/event.jpg", alt: "Describe it", title: "Event title", caption: "A short caption", date: "2026"}
  // Video: {type: "video", src: "assets/talk.mp4", poster: "assets/talk-cover.jpg", title: "My talk", caption: "A short caption", date: "2026"}
  // Link: {type: "link", url: "https://...", title: "Watch my talk", caption: "YouTube / publication", date: "2026"}
  media: [],

  // 07. SECTION VISIBILITY — true shows a section; false hides it & its menu link.
  sections: { about: true, experience: true, projects: true, certificates: true, media: true, contact: true },

  // 08. FOOTER
  footer: { note: "Made with intention.", copyrightName: "Akbota Tukenova" }
};
