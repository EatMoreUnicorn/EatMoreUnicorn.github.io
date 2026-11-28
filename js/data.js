/*
 * ============================================================
 *  SITE DATA — edit this file to update the website.
 * ============================================================
 *
 *  Everything you see on the site comes from this one object.
 *  No build step: save the file and refresh the browser.
 *
 *  Conventions
 *  - Anything marked  // TODO  is a placeholder. Search this file for
 *    "TODO" to find them all. Comments marked  // guess:  are dates I
 *    estimated — fix them if they're off.
 *  - Images: drop files into /images and put the relative path in
 *    the "image" / "src" field (e.g. "images/projects/joykey.jpg").
 *    Leave it as "" and the site shows a clean placeholder box.
 *  - "repo" is optional. Leave it "" (or delete it) for no Git button.
 *  - Lab reports are projects with  type: "lab-report". Put the PDF in
 *    /lab-reports and set "report" to its path.
 *  - Dates use "YYYY-MM". Use "present" for ongoing work.
 */

window.SITE_DATA = {
  profile: {
    name: "Connor Brooks",
    headline: "Electrical & Computer Engineering @ CU Boulder",
    tagline:
      "Embedded systems, real-time firmware and digital design. I like building things you can hold, and the software that makes them work.",
    location: "Boulder, CO · Open to relocation",
    photo: "images/headshot.jpg",
    // Buttons on the home page, in order. The first one is highlighted.
    // To update the resume, replace Brooks_Connor_Resume.pdf next to index.html.
    links: [
      { label: "Resume", url: "Brooks_Connor_Resume.pdf", icon: "resume" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/connor-brooks-ecen/", icon: "linkedin" },
      { label: "GitHub", url: "https://github.com/EatMoreUnicorn", icon: "github" },
      { label: "Email", url: "mailto:connormbrooks@icloud.com", icon: "email" },
    ],
  },

  /* The "About" info box */
  about: {
    paragraphs: [
      // TODO: rewrite in your own voice — this is drafted from your resume.
      "I'm an Electrical and Computer Engineering student at the University of Colorado Boulder (minor in Computer Science), graduating May 2027. Most of my work lives where hardware meets software: bare-metal C and FreeRTOS on ARM Cortex-M, Verilog on FPGAs, and the analog circuits underneath it all.",
      "Right now I'm a student research assistant in the Peleg Lab at BioFrontiers, building a machine-learning pipeline that turns hours of hand-labeling honeycomb images into minutes. I've also spent two years as a course assistant helping 150+ students debug circuits and Verilog.",
    ],
    /* "Outside the lab" — the personal side, shown under the bio */
    personal: {
      text:
        "In my free time I'm usually around a table: board games, card games, and running Dungeons & Dragons campaigns, which I've been doing as a Dungeon Master for over 10 years. I also love reading, painting miniatures and playing video games.",
      hobbies: ["🐉 Running D&D (10+ years)", "🎲 Board games", "🃏 Card games", "📚 Reading", "🖌️ Painting miniatures", "🎮 Video games"],
    },
    facts: [
      { label: "School", value: "CU Boulder, B.S. ECE" },
      { label: "Minor", value: "Computer Science" },
      { label: "Graduating", value: "May 2027" },
      { label: "GPA", value: "3.5" },
      { label: "Based in", value: "Boulder, CO" },
    ],
    skills: {
      Embedded: ["Bare-metal C", "FreeRTOS", "ARM Cortex-M4", "STM32", "Interrupts (EXTI, NVIC)", "Timers", "GPIO", "SPI", "Nios II"],
      "FPGA & Digital": ["Verilog HDL", "RTL design", "Finite state machines", "Testbenches", "AMD Vivado"],
      "Hardware & Test": ["Analog & digital circuits", "PCB design (Altium)", "SPICE", "Oscilloscopes", "Logic analyzers", "Soldering", "CAD"],
      Languages: ["C", "C++", "Java", "Python", "Verilog", "Nios II Assembly", "MATLAB"],
      "Software & Data": ["Git", "Linux", "NumPy", "pandas", "Matplotlib", "scikit-learn", "OpenCV", "LaTeX"],
    },
  },

  /*
   * PROJECTS + LAB REPORTS
   *  type:   "project" | "lab-report"
   *  award:  short text shown as a ribbon (leave "" for none)
   *  repo:   optional Git link
   *  report: optional link to a PDF / write-up (used for lab reports)
   *  demo:   optional link to a video or live demo
   *  featured: true shows it first
   */
  projects: [
    {
      title: "Ship Happens",
      type: "project",
      featured: true,
      award: "1st Place — KTP Fall 2026 Expo",
      start: "2026-08", // guess: Fall 2026 semester
      end: "2026-11", // guess: month of the expo
      summary:
        "A pirate-themed minigame built with Cadence Fong and Cole Egan. Took first place at the Kappa Theta Pi Fall 2026 Expo.",
      details: [
        "Built with Cadence Fong and Cole Egan for the Kappa Theta Pi Fall 2026 project expo.",
        "Won first place at the expo.",
      ],
      tags: ["Game", "Team project", "Kappa Theta Pi"],
      image: "images/projects/ship-happens.jpg",
      repo: "https://github.com/cadence101004/KTPProjectFall2026/tree/main",
      demo: "",
    },
    {
      title: "Real-Time Marble Maze Game",
      type: "project",
      featured: true,
      award: "",
      start: "2026-01",
      end: "2026-05",
      summary:
        "A tilt-to-play marble maze on an STM32F429 running FreeRTOS: a 50 Hz gyroscope-driven physics loop with concurrent LCD rendering.",
      details: [
        "4-task FreeRTOS application on an ARM Cortex-M4 (STM32F429I-DISC1) rendering to a 240×320 TFT.",
        "Mutex over shared ball state, event flags for the gyro → physics → render pipeline, a binary semaphore for button input and a one-shot software timer for press-and-hold.",
        "Register-level L3GD20 gyroscope driver over SPI with manual chip-select arbitration on a bus shared with the display.",
        "Procedural maze generation with wall and hole collision detection.",
      ],
      tags: ["Embedded C", "FreeRTOS", "STM32", "ARM Cortex-M4", "SPI", "Game"],
      image: "",
      repo: "", // optional
      demo: "",
    },
    {
      title: "MinePrint — Minecraft STL File Generator",
      type: "project",
      featured: true,
      award: "1st Place — KTP Spring 2026 Expo",
      start: "2026-01",
      end: "2026-05",
      summary:
        "An STL file generator, built with Austin Lammers, that introduces young students to 3D modeling: build something Minecraft-style and export a printable STL.",
      details: [
        "Lets users generate an STL file of a block-based creation, ready for 3D printing.",
        "Built with Austin Lammers for the Kappa Theta Pi Nu Chapter.",
        "Won first place at the Kappa Theta Pi Spring 2026 Expo.",
      ],
      tags: ["C", "STL", "3D printing", "Education", "Team project", "Kappa Theta Pi"],
      image: "images/projects/mineprint.jpg",
      model: "models/desert_temple.stl", // optional: STL shown in an interactive 3D viewer
      repo: "",
      demo: "",
    },
    {
      title: "Embedded Blackjack Game",
      type: "project",
      award: "",
      start: "2025-08",
      end: "2025-12",
      summary:
        "A touchscreen blackjack game in bare-metal C on an STM32F429, with dealer strategy and an in-game economy.",
      details: [
        "Round state, dealer strategy and economy implemented as a finite-state machine on a 240×320 TFT.",
        "GPIO, EXTI and TIM6 drivers written from the reference manual; a two-interrupt state machine tells short presses from long ones.",
        "Touch input on an STMPE811 resistive controller mapped to hit, stand and menu actions.",
      ],
      tags: ["Bare-metal C", "STM32", "ARM Cortex-M4", "Interrupts", "Game"],
      image: "images/projects/blackjack.jpg",
      repo: "",
      demo: "",
    },
    {
      title: "Electronic Design Lab Robot",
      type: "project",
      award: "",
      start: "2025-08",
      end: "2025-12",
      summary:
        "A motorized robot powered by analog circuitry driving a multi-motor control system.",
      details: [
        "Designed and built the analog signal chain and motor control from scratch on breadboards.",
      ],
      tags: ["Analog circuits", "Robotics", "Circuit design", "Reporting & analysis"],
      image: "images/projects/lab-robot.jpg",
      repo: "",
      demo: "",
    },
    {
      title: "MuseArt",
      type: "project",
      award: "",
      start: "2025-08",
      end: "2025-12",
      summary:
        "An algorithmic art generator that turns sound data into unique, customizable art pieces.",
      details: [
        "Paste a YouTube link and MuseArt downloads the song, analyzes it with librosa, and paints a 1400×700 piece from the audio's features.",
        "Layered generative art with 12 color palettes (Warm, Ocean, Vaporwave, Inferno and more) that can be set per layer or randomized.",
        "Tkinter desktop app with live preview, keyboard shortcuts and PNG export.",
        "Built with Layda for the Kappa Theta Pi Nu Chapter.",
      ],
      tags: ["Python", "librosa", "Tkinter", "Audio analysis", "Generative art", "Team project", "Kappa Theta Pi"],
      image: "images/projects/museart.jpg", // "Caravan", generated from the song
      repo: "https://github.com/EatMoreUnicorn/MuseArt",
      demo: "",
    },
    {
      title: "The JoyKey",
      type: "project",
      featured: true,
      award: "Best in Show — IEEE",
      start: "2023-08",
      end: "2023-12",
      summary:
        "An assistive joystick-controlled keyboard for people with limited finger mobility: type with just a joystick and a dial.",
      details: [
        "Led a 3-person team over a 16-week timeline.",
        "Owned firmware in C, hardware sourcing, soldering and the 3D-printed enclosure.",
        "Awarded Best in Show by IEEE among 20+ competing teams.",
      ],
      tags: ["C", "Firmware", "Assistive tech", "3D printing", "Leadership", "Team project"],
      image: "images/projects/joykey.jpg",
      imagePosition: "center 20%", // optional: which part of the photo to keep when cropped
      repo: "",
      demo: "",
    },

    /* ---- Lab reports ----
     * To add one: copy an entry below, drop the PDF in /lab-reports and
     * point "report" at it. "image" is optional.
     */
    {
      title: "Golden Arduino — ATmega328P Board",
      type: "lab-report",
      course: "ECEN 3730 · Board 3",
      start: "2026-11",
      summary:
        "An Arduino Uno R3 pin-compatible ATmega328P board with USB programming through a CH340G, designed to beat a commercial Uno on switching noise.",
      details: [
        "ATmega328P with a 16 MHz crystal, CH340G USB-to-UART bridge, TVS protection on USB, AMS1117 3.3 V LDO, and barrel jack or USB power through a 0.5 Ω sense resistor.",
        "Burned the Arduino bootloader over ICSP and ran a modified Blink uploaded over USB; both crystals measured within 0.5% of rated frequency.",
        "On-die quiet LOW and quiet HIGH noise dropped to 72% and 57% of a commercial Uno.",
        "Documented two header wiring errors and a phantom-powering issue through the UART lines, with fixes for the next revision.",
      ],
      tags: ["PCB", "ATmega328P", "USB", "Signal integrity", "Oscilloscope"],
      image: "images/projects/pcb-board3.jpg",
      report: "lab-reports/CBrooks_Board3_ECEN3730.pdf",
    },
    {
      title: "Good vs. Bad Layout Switching Noise Board",
      type: "lab-report",
      course: "ECEN 3730 · Board 2",
      start: "2026-10",
      summary:
        "Two identical SN74AHC14 inverter circuits, one with a ground plane and tight decoupling and one without, to measure how layout alone affects switching noise.",
      details: [
        "The bad layout produced 6.5× more noise on the quiet HIGH, 3.7× more on the quiet LOW, and 3–4× slower output edges.",
        "Traced the difference to loop inductance: ground plane and adjacent decoupling versus long ground traces and a distant capacitor.",
        "11 labeled test points and isolation switches let each block be brought up and measured on its own.",
        "Found an LDO stability error from a misplaced filter capacitor and fixed it in the next board.",
      ],
      tags: ["PCB", "Signal integrity", "Layout", "Decoupling", "Oscilloscope"],
      image: "images/projects/pcb-board2.jpg",
      report: "lab-reports/CBrooks_Board2_ECEN3730.pdf",
    },
    {
      title: "555 Timer LED Board",
      type: "lab-report",
      course: "ECEN 3730 · Board 1",
      start: "2026-09",
      summary:
        "An NE555 astable timer near 500 Hz driving four LEDs through 50 Ω to 10 kΩ resistors, taken from breadboard through schematic, layout, fabrication and hand assembly.",
      details: [
        "Measured a stable 464.5 Hz square wave against a 480 Hz prediction.",
        "Used a single test-point measurement to derive the LED forward drop (1.8 V), every branch current and a 51 mA total load.",
        "Estimated the 555's Thevenin output resistance at about 20 Ω from the loaded vs. unloaded output.",
        "My PCB arrived late, so with TA approval measurements were taken on a classmate's board built to the same spec.",
      ],
      tags: ["PCB", "NE555", "Analog circuits", "Oscilloscope"],
      image: "images/projects/pcb-board1.jpg",
      report: "lab-reports/CBrooks_Board1_ECEN3730.pdf",
    },
  ],

  /*
   * TIMELINE
   *  kind: "work" | "education" | "leadership" | "award" | "project"
   *  Newest first is not required — the site sorts by start date.
   */
  timeline: [
    {
      title: "Student Research Assistant",
      org: "BioFrontiers Institute · Peleg Lab",
      kind: "work",
      start: "2026-05",
      end: "present",
      location: "Boulder, CO",
      summary:
        "End-to-end ML pipeline (Python, scikit-learn, OpenCV) that classifies filled vs. unfilled cells in time-series honeycomb imagery.",
      details: [
        "Replaced manual labeling of 1,700+ cells per photograph.",
        "Random Forest on an imbalanced dataset, tuned to 97% accuracy at under 5% false positives.",
        "Tkinter desktop app for overlaying hexagonal grids, keyboard-driven labeling and CSV export.",
        "Cut per-time-series analysis from 20+ hours to 3.",
      ],
      tags: ["Python", "Machine learning", "scikit-learn", "OpenCV", "Tkinter"],
    },
    {
      title: "Electronic Design Lab Course Assistant",
      org: "University of Colorado Boulder",
      kind: "work",
      start: "2026-01",
      end: "2026-08", // LinkedIn says May 2026, resume says Aug 2026 — using resume
      location: "Boulder, CO",
      summary:
        "Coached 50+ students per lab section through analog circuit design, breadboard debugging and bench instrumentation for a 16-week autonomous robot project. Hosted weekly office hours.",
      details: [],
      tags: ["Analog circuits", "Teaching"],
    },
    {
      title: "Vice President of Marketing",
      org: "Kappa Theta Pi · Nu Chapter",
      kind: "leadership",
      start: "2026-01",
      end: "2026-05",
      location: "Boulder, CO",
      summary: "Ran marketing and social media for CU Boulder's professional technology fraternity.", // TODO: add specifics
      details: [],
      tags: ["Marketing", "Leadership"],
    },
    {
      title: "Ship Happens wins 1st place",
      org: "Kappa Theta Pi Fall 2026 Expo",
      kind: "award",
      start: "2026-11", // guess: month of the expo
      end: "",
      summary: "Pirate minigame Ship Happens, built with Cadence Fong and Cole Egan, took first place.",
      details: [],
      tags: ["Award", "Game"],
    },
    {
      title: "MinePrint wins 1st place",
      org: "Kappa Theta Pi Spring 2026 Expo",
      kind: "award",
      start: "2026-05", // guess: month of the expo
      end: "",
      summary: "MinePrint, the Minecraft STL file generator, took first place.",
      details: [],
      tags: ["Award"],
    },
    {
      title: "Digital Logic Course Assistant",
      org: "University of Colorado Boulder",
      kind: "work",
      start: "2025-02", // LinkedIn says Jan 2025, resume says Feb 2025 — using resume
      end: "2025-12",
      location: "Boulder, CO",
      summary:
        "Supported 100+ students in Verilog HDL design (combinational logic, FSMs, testbenches) on AMD and Intel FPGAs. Built a grading system that turned around 13 labs within a week of each due date.",
      details: [],
      tags: ["Verilog", "FPGA", "Teaching"],
    },
    {
      title: "JoyKey wins Best in Show",
      org: "IEEE",
      kind: "award",
      start: "2023-12",
      end: "",
      summary: "Best in Show among 20+ competing teams.",
      details: [],
      tags: ["Award", "IEEE"],
    },
    {
      title: "B.S. Electrical & Computer Engineering",
      org: "University of Colorado Boulder",
      kind: "education",
      start: "2023-08",
      end: "2027-05",
      location: "Boulder, CO",
      summary: "Minor in Computer Science · GPA 3.5",
      details: [
        "Coursework: Embedded Software Engineering, Real-Time Operating Systems, Programming Digital Systems, Digital Logic, Digital and Analog Electronics, Circuits as Systems, Linear Systems, Data Structures and Algorithms.",
      ],
      tags: ["Education"],
    },
  ],

  /* PHOTO GALLERY — add as many as you like */
  /*
   * ROLLING COLLAGES — an auto-scrolling strip of images under Projects.
   * Put images in images/museart/ and list their file names below.
   * The strip appears once there are at least 3 images; with 10+ it
   * becomes two rows scrolling in opposite directions.
   */
  collages: [
    {
      title: "MuseArt gallery",
      subtitle: "Every piece is generated from a song. Hover to pause, click to enlarge.",
      project: "MuseArt", // title of the project it belongs to ("" for none)
      folder: "images/museart/",
      images: [
        { file: "caravan.jpg", caption: "Caravan" },
        { file: "dblock-stefan-bla-bla.jpg", caption: "D-Block & S-te-Fan – Bla Bla" },
        { file: "fall-out-boy-immortals.jpg", caption: "Fall Out Boy – Immortals" },
        { file: "karma-chameleon.jpg", caption: "Culture Club – Karma Chameleon" },
        { file: "resort-island-sunshine.jpg", caption: "Resort Island – Can You Feel The Sunshine" },
        { file: "rick-astley-never-gonna-give-you-up.jpg", caption: "Rick Astley – Never Gonna Give You Up" },
        { file: "road-train-2.jpg", caption: "Road Train (v2)" },
        { file: "road-train-3.jpg", caption: "Road Train (v3)" },
        { file: "sure-sure-funky-galileo-2.jpg", caption: "Sure Sure – Funky Galileo (v2)" },
        { file: "sure-sure-funky-galileo.jpg", caption: "Sure Sure – Funky Galileo" },
        { file: "tame-impala-loser.jpg", caption: "Tame Impala – Loser" },
        { file: "tame-impala-less-i-know-1.jpg", caption: "Tame Impala – The Less I Know The Better" },
        { file: "tame-impala-less-i-know-4.jpg", caption: "Tame Impala – The Less I Know The Better (v4)" },
        { file: "jamiroquai-virtual-insanity.jpg", caption: "Jamiroquai – Virtual Insanity" },
        { file: "woah.jpg", caption: "Woah" },
        // add more: { file: "song.jpg", caption: "Artist – Song" },
      ],
    },
  ],

  gallery: [
    // Add more: { src: "images/gallery/your-photo.jpg", caption: "What it shows" },
    { src: "images/projects/joykey.jpg", caption: "The JoyKey, signed after the IEEE expo" },
    { src: "images/projects/lab-robot.jpg", caption: "Electronic Design Lab robot" },
    { src: "images/projects/blackjack.jpg", caption: "Blackjack running on the STM32F429" },
    { src: "images/projects/pcb-board3.jpg", caption: "ECEN 3730 Board 3, the Golden Arduino" },
    { src: "images/projects/museart.jpg", caption: "MuseArt's take on the song \"Caravan\"" },
  ],
};
