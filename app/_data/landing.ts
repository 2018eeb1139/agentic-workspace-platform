export const landingCopy = {
  hero: {
    eyebrow: "Early Access",
    title: {
      before: "An",
      emphasis: "Outpost",
      after: "for whatever you are building",
    },
    description:
      "An agent that draws and writes alongside you and your team, live — one workspace for the map, the notes, and the next move.",
    primaryAction: "Start building free",
    secondaryAction: "See how it works",
    videoLabel: "Preview of the Outpost workspace",
  },
  audience: {
    label: "Made for people building what's next",
    groups: [
      "Product teams",
      "Founders",
      "Solo builders",
      "Agencies",
      "Consultants",
    ],
  },
  features: {
    eyebrow: "One connected workspace",
    title: "One agent, one workspace, your whole team",
    items: [
      {
        id: "canvas",
        title: "Canvas",
        description:
          "An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams, and org charts shape by shape — then edits them in place when you ask.",
        bullets: [
          "Create diagrams from a prompt, shape by shape.",
          "Keep every canvas editable as your ideas evolve.",
          "Ask for a change and the agent updates it in place.",
        ],
      },
      {
        id: "docs",
        title: "Docs",
        description:
          "A block editor where the agent turns a diagram into written specs and rewrites or summarizes sections on command.",
        bullets: [
          "Turn a canvas into a clear, structured spec.",
          "Rewrite or summarize any section with a prompt.",
          "Keep notes, decisions, and diagrams together.",
        ],
      },
      {
        id: "team-board",
        title: "Team Board",
        description:
          "A kanban board for every workspace in your org, with live cursors so teammates can jump in together.",
        bullets: [
          "See work across every workspace in your org.",
          "Follow teammates' live cursors as they work.",
          "Jump into a board together and move work forward.",
        ],
      },
    ],
  },
  howItWorks: {
    eyebrow: "A clear path from idea to done",
    title: "How it works",
    description:
      "Start with a thought. Shape it into something your whole team can move forward.",
    steps: [
      {
        title: "Describe it",
        description:
          "Tell the agent what you’re figuring out in plain language. Start with a prompt, a rough idea, or a question.",
      },
      {
        title: "Watch the agent draw",
        description:
          "See your idea take shape on the canvas, one clear, editable shape at a time.",
      },
      {
        title: "Keep iterating together",
        description:
          "Ask for changes, turn the canvas into a doc, and bring your teammates in to keep moving.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Plans are taking shape",
    description:
      "We’re working on plans that make room for good ideas and great teams. Pricing details are coming soon.",
    placeholder: "Pricing details coming soon",
  },
  closing: {
    eyebrow: "Your next move starts here",
    title: "Bring the whole picture together.",
    description:
      "Give your ideas a place to grow, and your team a way to build them together.",
    action: "Start building free",
    mascotAlt: "Outpost mascot",
  },
  footer: {
    credit: "Made with ❤️ by Aman Chandra",
  },
  mockups: {
    canvas: {
      windowTitle: "Launch plan / Canvas",
      zoom: "100%",
      nodes: [
        { title: "Brief", detail: "Project goals" },
        { title: "Agent", detail: "Maps the flow" },
        { title: "Canvas", detail: "Editable diagram" },
      ],
      activity: "Agent · drawing shapes",
    },
    docs: {
      windowTitle: "Launch plan / Docs",
      tabs: ["Doc", "Canvas"],
      documentTitle: "Product specification",
      sectionTitle: "Make the next move clear",
      paragraph:
        "A shared place to turn early ideas into a plan everyone can act on.",
      subheading: "Success criteria",
      criteria: ["A clear, editable system map", "A spec linked to the canvas"],
      action: "Summarize this section",
    },
    board: {
      windowTitle: "Launch plan / Team Board",
      assigneeInitial: "M",
      columns: [
        { title: "To do", cards: ["Review research", "Map onboarding"] },
        { title: "In progress", cards: ["Draft launch plan", "Team feedback"] },
        { title: "Done", cards: ["Project brief", "Kickoff notes"] },
      ],
      cursor: "Maya is here",
    },
  },
} as const;

export type LandingFeatureId =
  (typeof landingCopy.features.items)[number]["id"];
