// Edit the site here. Use ./assets/... for files in this repository.
// Give each image a concise alt description, and set placeholder to false
// once it shows your own work. Add more objects to any of the lists.
window.portfolio = {
  profile: {
    name: "Mailen Cruz",
    role: "Game Environment Artist & Technical Artist",
    intro: "I am here to tell stories through spaces and leave behind traces of life scattered around to help you immerse yourself inside narrative.",
    about: {
      bio: "", // Add your full bio here. Use \n\n to separate paragraphs.
      games: [], // Add your favorite games as a list of titles.
      images: [], // Each image takes src, alt, and optional caption.
      awards: [], // Each award takes title, with optional issuer, year, url, and image: {src, alt}.
    },
    email: "mail3n.cruz@gmail.com",
    socials: [
      { name: "ArtStation", url: "https://www.artstation.com/mailencruz" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/mailen-cruz/" },
    ],
    resume: {
      file: "./assets/MailenCruz_Resume.pdf",
      placeholder: false,
      previewPages: ["./assets/MailenCruz_Resume_preview.webp"],
      previewText: "./assets/MailenCruz_Resume_preview.txt",
      // Bounds are left, top, width, and height as percentages of the page image.
      previewLinks: [
        { page: 1, bounds: [40.3124, 13.9811, 28.5357, 1.7423], label: "ArtStation portfolio", text: "https://mailencruz.artstation.com/", url: "https://mailencruz.artstation.com/" },
        { page: 1, bounds: [24.4257, 16.3931, 17.8138, 1.5971], label: "Email Mailen Cruz", text: "mail3n.cruz@gmail.com", url: "mailto:mail3n.cruz@gmail.com" },
        { page: 1, bounds: [50.849, 16.3931, 30.5609, 1.5971], label: "LinkedIn profile", text: "https://www.linkedin.com/in/mailen-cruz/", url: "https://www.linkedin.com/in/mailen-cruz/" },
        { page: 1, bounds: [23.6859, 37.431, 7.1336, 1.5971], label: "Dragon Kisser on Steam", text: "On Steam", url: "https://store.steampowered.com/app/4681880/Dragon_Kisser/" },
        { page: 1, bounds: [11.7647, 39.2677, 41.1726, 1.5971], label: "Rookies Award entry", text: "Rookies Award 2026 - Game of the Year - Draft Selection", url: "https://www.therookies.co/entries/48432" },
      ],
    },
  },

  // Use an image in assets/images. Opacity ranges from 0 (hidden) to 1 (solid).
  heroBackground: {
    src: "./assets/images/citadel.webp",
    opacity: 0.52,
    position: "center 48%",
  },

  // Paste a YouTube or Vimeo link, or use a local MP4 or WebM path.
  demoReel: {
    title: "Demo reel",
    url: "https://vimeo.com/1236749383?fl=pl&fe=sh",
    poster: "",
    captions: "", // Optional WebVTT path for a local video.
    // Each shot can also include a description for additional notes or credits.
    breakdown: [
      {
        time: "00:00:01–00:00:09",
        title: "Hut Sculpt",
        contributions: ["Sculpted"],
        tools: ["Zbrush"],
      },
      {
        time: "00:00:09–00:00:27",
        title: "Bread Still Life",
        contributions: ["Modeled", "Textured", "VFX groom", "Lighting and Rendering"],
        tools: ["Maya", "Arnold", "Substance Painter"],
      },
      {
        time: "00:00:27–00:00:37",
        title: "SKD Buildings",
        contributions: ["Modeled", "Layout"],
        tools: ["Maya", "Houdini", "USD workflow"],
      },
      {
        time: "00:00:37–00:00:41",
        title: "SKD car",
        contributions: ["Modeled"],
        tools: ["Maya"],
      },
      {
        time: "00:00:41–00:00:51",
        title: "Flan",
        contributions: ["Modeled", "Textured", "Lighting and Rendering"],
        tools: ["Maya", "Houdini", "Substance Painter"],
      },
      {
        time: "00:00:51–00:00:59",
        title: "PhoneBooth",
        contributions: ["Textured"],
        tools: ["Maya", "Houdini", "Substance Painter"],
      },
      {
        time: "00:00:59–00:01:03",
        title: "Scuttle",
        contributions: ["Modeled the rocks and plants", "Textured rocks and plants", "Layout"],
        tools: ["Maya", "Houdini", "Substance Painter", "Unreal Engine"],
      },
    ],
  },

  // Keep each ID unique and stable. Add writeup entries with a heading and body.
  // Set featured: true to show a project in Projects and type: "game" or "film" to classify it.
  // Use disciplines: ["environment"], ["technical"], or both to tag a project.
  // Example: { heading: "My contribution", body: "Describe your role, process, or decisions." }
  projects: [
    {
      id: "dragon-kisser",
      title: "Dragon Kisser",
      featured: true,
      type: "game",
      awards: [],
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
      id: "scuttle",
      title: "Scuttle",
      featured: true,
      type: "", // Choose "game" or "film". An empty type appears under All.
      awards: [],
      disciplines: ["environment"],
      description: "I modeled and textured rocks and plants and contributed to the environment layout.",
      tools: ["Maya", "Houdini", "Substance Painter", "Unreal Engine"],
      link: { label: "Watch on Vimeo", url: "https://vimeo.com/1121654227" },
      video: { title: "Scuttle project video", url: "https://vimeo.com/1121654227" },
      writeup: [],
      images: [],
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
