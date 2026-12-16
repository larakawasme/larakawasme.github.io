/* =====================================================================
   ALL YOUR CONTENT LIVES HERE. Edit the text between the quotes.
   You don't need to touch any other file to update the site.
   ===================================================================== */

/* ---------- BANNER at the top of the page: "window" or "knit" ----------
   To compare them without changing this, add ?banner=window or ?banner=knit to the end of the address. */
const BANNER = "window";

/* ---------- 01 · JOBS: each job becomes a North Shore road climb ----------
   Oldest first. To add a new job, copy one { ... } block, paste it at the end, and edit it.
   It automatically goes on the next free climb, in this order:
   Cypress Bowl Road → Grouse → Mount Seymour Road → Lynn Valley Road → Eyremount Drive
   To choose a specific climb, add a line like:  mountain: "Lynn Valley",            */
const JOBS = [
  {
    role: "Research Assistant", org: "TRIUMF", when: "January 2023 - August 2023",
    summary: "As part of the TRINAT group, I designed and validated circuit boards to improve electronics used in experiments investigating properties of neutrino particles. You can check out my research poster here",

    poster: "shared/documents/Kawasme-TRIUMF-Poster.pdf",
    points: ["Increased precision of experimental measurements by designing Printed Circuit Boards (PCBs) in Altium, reducing scintillator detector pulse risetimes by 10x to improve measurement precision", "Validated hardware performance against SPICE circuit simulations using oscilloscope captures to ensure functionality", "Processed and analyzed collected results in Python"],

    //"Developed test plans, designed test fixtures, and created experimental setups to ensure reliable and repeatable hardware validation."

    skills: ["PCB Design", "Altium", "Oscilloscope", "LTSpice Circuit Simulation", "Test fixtures"],
  },
  {
    role: "Firmware Intern", org: "Company Two", when: "Jan – Apr 2026",
    summary: "Firmware for a battery-powered IoT device.",
    points: ["Added a low-power sleep mode (3× battery life)", "Wrote a bootloader update over Bluetooth", "Code reviewed by senior engineers every week"],
    skills: ["C", "BLE", "Low-power design"],
  },
  {
    role: "Embedded Software Intern", org: "Company Three", when: "May – Aug 2026",
    summary: "Firmware for a sensor board on a team of 6. My biggest climb so far.",
    points: ["Wrote and tested I²C / SPI sensor drivers in C", "Cut device boot time by 30%", "Added hardware-in-the-loop tests to CI"],
    skills: ["C", "RTOS", "CI"],
  },
];

/* ---------- 02 · PROJECTS: shown as an activity feed, like Strava ----------
   Newest first. To add a project, copy one { ... } block, paste it at the top, and edit it.
   dates: when you worked on it, e.g. "Jan 2025 – May 2025", or "Sep 2026 – now" if it's ongoing.
   type:  any word, e.g. "Hardware", "Embedded", "Software". Each type gets its own filter button.
   stats: up to 3 [label, value] pairs. If one is called "Hours", it's added to your total hours.
   pr:    your proudest result, shown with a trophy. Leave it as "" to hide it.
   video: put a short .mp4 (under ~10 MB) in a "videos" folder and write e.g. "videos/cpu.mp4".
          Leave it as "" to show a placeholder.
   more:  the write-up people see when they press "More". A list of paragraphs and images, in order:
            "A paragraph of text, in quotes.",
            { image: "images/my-photo.jpg", caption: "Optional caption" },
            "Another paragraph.",
          Put your images in an "images" folder. Write as much or as little as you like. */
const PROJECTS = [
  {
    name: "Smart Brake Light", type: "Hardware", icon: "🔴", dates: "Aug 2026 – Oct 2026",
    desc: "Rear light that brightens when you brake, using an accelerometer and a tiny microcontroller.",
    stats: [["Hours", "70"], ["Weight", "28 g"], ["Rating", "IP65"]],
    pr: "Detects braking in 40 ms",
    more: [
      "Write about this project here: why you built it, how it works, and what was hard.",
      "Add more paragraphs, or images like the one below, as you need.",
      // { image: "images/brake-light.jpg", caption: "The first working prototype" },
    ],
    tags: ["C", "ATtiny", "Fusion 360"], code: "https://github.com/your-username/brake-light", video: "",
  },
  {
    name: "Ride Data Dashboard", type: "Software", icon: "📈", dates: "May 2026 – Jul 2026",
    desc: "Web app that reads GPX files and draws climbs as interactive elevation profiles.",
    stats: [["Hours", "60"], ["Rides", "180"], ["Users", "25"]],
    pr: "Parses a 100 km ride in 0.3 s",
    more: [
      "Write about this project here: why you built it, how it works, and what was hard.",
    ],
    tags: ["Python", "FastAPI", "D3.js"], code: "https://github.com/your-username/ride-dash", video: "",
  },
  {
    name: "Tiny RTOS Scheduler", type: "Embedded", icon: "⚙️", dates: "Feb 2026 – Apr 2026",
    desc: "Preemptive scheduler for ARM Cortex-M with context switching in assembly and a UART shell.",
    stats: [["Hours", "45"], ["Lines", "1.8k"], ["Switch", "1.2 µs"]],
    pr: "Context switch in 1.2 µs",
    more: [
      "Write about this project here: why you built it, how it works, and what was hard.",
    ],
    tags: ["C", "ARM asm"], code: "https://github.com/your-username/rtos", video: "",
  },
  {
    name: "STM32 Bike Computer", type: "Hardware", icon: "📟", dates: "Oct 2025 – Feb 2026",
    desc: "DIY cycling computer reading speed and cadence over BLE, with a low-power e-ink display.",
    stats: [["Hours", "120"], ["PCB revs", "3"], ["Battery", "40 h"]],
    pr: "Sleep current down to 8 µA",
    more: [
      "Write about this project here: why you built it, how it works, and what was hard.",
    ],
    tags: ["C", "STM32", "BLE", "KiCad"], code: "https://github.com/your-username/bike-computer", video: "",
  },
  {
    name: "Pipelined RISC-V CPU", type: "Hardware", icon: "🧠", dates: "Sep 2025 – Dec 2025",
    desc: "5-stage RV32I core in SystemVerilog with hazard detection and forwarding, running on an FPGA.",
    stats: [["Hours", "200"], ["Tests", "340"], ["Fmax", "85 MHz"]],
    pr: "CPI of 1.12 on the benchmark suite",
    more: [
      "Write about this project here: why you built it, how it works, and what was hard.",
    ],
    tags: ["SystemVerilog", "FPGA", "cocotb"], code: "https://github.com/your-username/riscv", video: "",
  },
];

/* ---------- 03 · EXTRACURRICULARS: stops on the Sea-to-Sky Highway ----------
   km = distance from Stanley Park (Whistler is 122). Good places to use:
   Stanley Park 0 · Lions Gate Bridge 3 · Horseshoe Bay 20 · Porteau Cove 38 · Britannia Beach 47
   Squamish 60 · Alice Lake 70 · Tantalus Lookout 78 · Brandywine Falls 100 · Function Junction 115 · Whistler Village 122
   projects: names of projects (exactly as written above) that you built with this club.
   They become buttons that jump to that project in the feed. Leave [] if there are none. */
const EXTRAS = [
  { km: 0,   place: "Stanley Park", icon: "👩‍🔧", title: "Women in Engineering", role: "Mentor & outreach lead", when: "2024 – now",
    text: "I mentor first-year students and run hands-on workshops at high schools to get more girls into engineering.",
    impact: [["Mentees", "12"], ["Workshops", "8"], ["Students reached", "300+"]],
    projects: [] },
  { km: 20,  place: "Horseshoe Bay", icon: "🤖", title: "Robotics Design Team", role: "Firmware sub-team", when: "2025 – now",
    text: "I write the real-time firmware for our competition robot's motor controllers.",
    projects: ["Tiny RTOS Scheduler"] },
  { km: 60,  place: "Squamish", icon: "🧠", title: "Computer Architecture Club", role: "Project lead", when: "2025 – now",
    text: "I led a team of 4 building a CPU from scratch over two terms.",
    projects: ["Pipelined RISC-V CPU"] },
  { km: 100, place: "Brandywine Falls", icon: "🚴", title: "University Cycling Club", role: "Ride leader + resident engineer", when: "2024 – now",
    text: "I lead weekend rides up the North Shore and build gadgets the club actually uses.",
    projects: ["Ride Data Dashboard", "Smart Brake Light"] },
  { km: 122, place: "Whistler Village", icon: "🏅", title: "Gran Fondo Whistler", role: "Finisher", when: "Sep 2026",
    text: "122 km and about 1,900 m of climbing from Vancouver to Whistler, with a bike computer I built myself.",
    projects: ["STM32 Bike Computer"] },
];

/* ---------- 04 · HOBBIES: running ----------
   profile: [km, metres above sea level] points along the run. The chart uses the same scale for every run.
   Copy a block to add a run. */
const RUNS = [
  { name: "Stanley Park Seawall", icon: "🌊", km: 10, gain: "≈15 m", pb: "XX:XX",
    note: "My easy loop. Ocean on one side, forest on the other.",
    profile: [[0, 3], [2, 4], [4, 6], [6, 5], [8, 4], [10, 3]] },
  { name: "Grouse Grind", icon: "⛰️", km: 2.9, gain: "853 m", pb: "XX:XX",
    note: "\u201cMother Nature's StairMaster.\u201d Straight up Grouse, no flat bits.",
    profile: [[0, 275], [0.5, 410], [1, 550], [1.5, 690], [2, 840], [2.5, 1000], [2.9, 1128]] },
  { name: "Vancouver Sun Run", icon: "🏅", km: 10, gain: "≈60 m", pb: "XX:XX",
    note: "Canada's biggest 10K, through downtown and over the Burrard Bridge.",
    profile: [[0, 30], [2, 20], [4, 35], [5, 12], [6, 40], [8, 22], [10, 15]] },
];

/* ---------- 04 · HOBBIES: reading ----------
   These are example books. Swap in your own! rating is out of 5; current: true marks what you're reading now. */
const BOOKS = [
  { title: "The Soul of a New Machine", author: "Tracy Kidder", color: "#2f5d3a", rating: 5,
    take: "An engineering team racing to build a new computer. It made hardware feel exciting." },
  { title: "Code", author: "Charles Petzold", color: "#b23a2c", rating: 5,
    take: "From Morse code to a working CPU, one layer at a time." },
  { title: "The Rider", author: "Tim Krabbé", color: "#d9a400", rating: 4,
    take: "A whole bike race told from inside one rider's head." },
  { title: "Born to Run", author: "Christopher McDougall", color: "#2f7ea8", rating: 4,
    take: "Made me want to run trails, not just the Seawall." },
  { title: "What I'm reading now", author: "Author", color: "#6b4f8a", rating: 0, current: true,
    take: "Currently on the nightstand." },
];


const HOBBIES = [
  { title: "Diamond Head @ Garibaldi",  caption: "Hiking",   note: "Exploring BC mountains", img: "shared/photos/hiking.jpg", emoji: "🏃", tilt: -4 },
  { title: "Cat Hat",  caption: "A little winter hat",  note: "Made this hat for my cat that was promptly removed", img: "shared/photos/crochet_hat.jpg", emoji: "📚", tilt: 3 },
  { title: "Vancouver to Whistler",  caption: "Cycling", note: "Taken during 120km ride to Whistler", img: "shared/photos/cycling.jpg", emoji: "🚴", tilt: -2 },
  { title: "Knitting",  caption: "Knitting with supervision", note: "Knitting a scarf while being monitored", img: "shared/photos/knitting_scarf.jpg", emoji: "🚴", tilt: -2 },
];