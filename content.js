// Edit the site here. Use ./assets/... for files in this repository.
// Give each image a concise alt description, and set placeholder to false
// once it shows your own work. Add more objects to any of the lists.
window.portfolio = {
  profile: {
    name: "Mailen Cruz",
    role: "Game Environment Artist & Technical Artist",
    intro: "I am here to tell stories through spaces and leave behind traces of life scattered around to help you immerse yourself inside narrative.",
    email: "mail3n.cruz@gmail.com",
    socials: [
      { name: "ArtStation", url: "https://www.artstation.com/mailencruz" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/mailen-cruz/" },
    ],
    resume: { file: "./assets/MailenCruz_Resume.pdf", placeholder: true },
  },

  // Paste a YouTube or Vimeo link, or use a local MP4 or WebM path.
  demoReel: {
    title: "Demo reel",
    url: "https://vimeo.com/1236749383?fl=pl&fe=sh",
    poster: "",
    captions: "", // Optional WebVTT path for a local video.
    // Add one entry per shot: { time: "00:12", title: "Shot title", description: "What I worked on and who to credit." }
    breakdown: [],
  },

  // Keep each ID unique and stable. Add writeup entries with a heading and body.
  // Use disciplines: ["environment"], ["technical"], or both to tag a project.
  // Example: { heading: "My contribution", body: "Describe your role, process, or decisions." }
  projects: [
    {
      id: "dragon-kisser",
      title: "Dragon Kisser",
      category: "Shipped action RPG",
      disciplines: [],
      description: "A shipped action RPG. Project images, environment art credits, and a breakdown can be added here.",
      tools: [], // Add the tools you used as a list of names.
      writeup: [],
      link: { label: "View on Steam", url: "https://store.steampowered.com/app/4681880/Dragon_Kisser/" },
      images: [
        {
          src: "./assets/images/citadel.webp",
          alt: "A fantasy citadel on a jagged ridge beneath a pink sunset",
          caption: "Citadel vista",
          placeholder: true,
        },
        {
          src: "./assets/images/gate.webp",
          alt: "A moss-covered fortress gate with steps and warm lantern light",
          caption: "Fortress entrance",
          placeholder: true,
        },
        {
          src: "./assets/images/lighting.webp",
          alt: "Blue and violet light spilling through ruined stone arches",
          caption: "Ruins lighting study",
          placeholder: true,
        },
      ],
    },
    {
      id: "project-02",
      title: "Project 02",
      category: "",
      disciplines: ["environment"],
      description: "",
      tools: [],
      writeup: [],
      images: [
        {
          src: "./assets/images/project-alpine.webp",
          alt: "An isolated weather station on a snowy alpine ridge",
          caption: "Alpine weather station",
          placeholder: true,
        },
      ],
    },
    {
      id: "project-03",
      title: "Project 03",
      category: "",
      disciplines: ["environment", "technical"],
      description: "",
      tools: [],
      writeup: [],
      images: [
        {
          src: "./assets/images/project-terminal.webp",
          alt: "Sunbeams and hanging vines inside an abandoned railway terminal",
          caption: "Overgrown railway terminal",
          placeholder: true,
        },
      ],
    },
    {
      id: "project-04",
      title: "Project 04",
      category: "",
      disciplines: ["technical"],
      description: "",
      tools: [],
      writeup: [],
      images: [
        {
          src: "./assets/images/project-desert.webp",
          alt: "An abandoned relay facility among rust-colored desert cliffs",
          caption: "Desert relay facility",
          placeholder: true,
        },
      ],
    },
  ],

  // Saved for the hidden Footage section. Add a YouTube, Vimeo, MP4, or WebM link.
  // Example entry: { title: "Environment walkthrough", url: "./assets/videos/walkthrough.mp4",
  //   description: "A flythrough of the environment.", captions: "./assets/videos/walkthrough.vtt" }
  videos: [],

  archive: [
    {
      title: "After the Rain",
      category: "Lighting study",
      disciplines: ["technical"],
      description: "An industrial corridor lit by warm fixtures and reflected street light.",
      tools: [],
      images: [
        {
          src: "./assets/images/corridor.webp",
          alt: "Rain glistening on dark industrial flooring beneath strips of orange light",
          caption: "Industrial corridor",
          placeholder: true,
        },
      ],
    },
    {
      title: "Salt Ruins",
      category: "Composition study",
      disciplines: ["environment"],
      description: "Weathered sandstone arches and long shadows across an arid landscape.",
      tools: [],
      images: [
        {
          src: "./assets/images/ruins.webp",
          alt: "Warm sandstone arches standing amid desert sand and long blue shadows",
          caption: "Sandstone ruins",
          placeholder: true,
        },
      ],
    },
  ],
};
