"use strict";

const portfolioProjects = [
  {
    slug: "lumina-grove",
    title: "Lumina Grove",
    category: "3D Cozy Adventure",
    platform: "Android",
    role: "Unity Game Developer — Personal Project",
    status: "Published",
    githubUrl: "https://github.com/raziehRad/Lumina-Grove",
    storeUrl: "https://cafebazaar.ir/app/com.razikzin.LuminaGrove",
    storeLabel: "Download on Cafe Bazaar",
    playUrl: null,
    videoUrl: null,
    summary: "A 3D cozy low-poly mobile adventure.",
    overview: "Lumina Grove is a cozy, first-person adventure set in a stylized fantasy garden with a Christmas theme. Players explore the environment, discover hidden ornaments, and decorate a central Christmas tree while competing for the fastest completion time.",
    gameplay: [
      "First-person exploration",
      "Dual joystick mobile controls",
      "Interactive object collection",
      "Quest and progression system",
      "Christmas tree decoration",
      "Completion timer",
      "Global online leaderboard",
      "Player nickname registration",
      "Celebration effects and cinematic ending",
      "Pause menu and customizable settings"
    ],
    implementation: [
      "Event-driven gameplay architecture",
      "Modular and reusable C# components",
      "Interface-based interaction system",
      "Separation of gameplay and UI logic",
      "Asynchronous backend communication",
      "Guest authentication through LootLocker",
      "Online score submission and leaderboard integration",
      "Persistent player preferences",
      "AudioMixer-based audio management",
      "Configurable camera sensitivity",
      "Mobile rendering and performance optimization"
    ],
    technologies: [
      "Unity 6",
      "C#",
      "Universal Render Pipeline (URP)",
      "LootLocker",
      "TextMeshPro",
      "Git and GitHub"
    ],
    featured: true,
    icon: "assets/images/projects/lumina-grove/icon.png",
    screenshots: [
      { path: "assets/images/projects/lumina-grove/exploration-environment.jpg", alt: "Exploring the fantasy garden in Lumina Grove" },
      { path: "assets/images/projects/lumina-grove/collectible-system.jpg", alt: "Collecting ornaments in Lumina Grove" },
      { path: "assets/images/projects/lumina-grove/quest-completion.png", alt: "Quest completion screen in Lumina Grove" },
      { path: "assets/images/projects/lumina-grove/online-leaderboard.jpg", alt: "Online leaderboard in Lumina Grove" }
    ]
  },
  {
    slug: "never-stop",
    title: "Never Stop",
    category: "2D Arcade / Endless Runner",
    platform: null,
    role: "Unity Game Developer — Personal Project",
    status: "Published",
    version: "1.0.2",
    githubUrl: "https://github.com/raziehRad/endlessRunner2d",
    storeUrl: "https://cafebazaar.ir/app/com.DefaultCompany.endlessrunner2d",
    storeLabel: "Download on Cafe Bazaar",
    playUrl: null,
    videoUrl: null,
    summary: "A 2D arcade endless runner.",
    overview: "Never Stop is an arcade game focused on survival, collectible items, progressive difficulty, and temporary power-ups. Players aim to survive as long as possible while collecting coins and avoiding obstacles.",
    gameplay: [
      "Continuous running gameplay",
      "Obstacle avoidance",
      "Coin collection",
      "Progressive difficulty",
      "Dynamic speed progression",
      "Shield power-up",
      "Flying power-up",
      "Additional temporary gameplay boosts",
      "Game over and restart flow"
    ],
    implementation: [
      "Modular gameplay systems",
      "Dynamic difficulty management",
      "Speed progression based on collected coins",
      "Power-up activation and expiration",
      "Player state management",
      "Gameplay and UI integration",
      "Centralized audio management",
      "Game restart management"
    ],
    technologies: [
      "Unity 2D",
      "C#",
      "Git and GitHub"
    ],
    featured: true,
    icon: "assets/images/projects/never-stop/icon.png",
    screenshots: []
  }
];
