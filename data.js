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
    role: "GPU Architecture Researcher", org: "UBC ECE - Aamodt Group", when: "May - September 2026",

  summary: "Investigated and proposed Graphic Processing Units (GPUs) architecture modifications to improve computational performance for neural network based robotic path planning. Research findings have been submitted to an academic conference for review. I also contributed to a separate published research paper, linked below. Reach out to learn more!",

    points: [
      "Profiled autonomous driving ML models on NVIDIA GPUs, identifying memory bandwidth as the dominant performance bottleneck.",
      "Designed software and hardware techniques that reduced memory bandwidth demand by <strong>70%</strong>, achieving a <strong>2.6x end-to-end speedup</strong> with only <strong>4.5% accuracy loss</strong>.",
      "Extended <strong>GPGPU-Sim</strong> in C++ to support simulation of modern GPU architectures.",
      "Presented research publications and experimental results at reading groups, incorporating feedback to guide research direction."
    ],
    skills: ["GPU Architecture design", "CUDA", "C++", "Python", "Robotics", "Machine Learning", "Path planning", "GPU simulation", "Nsight systems", "Nsight Compute"],
  
    paper: "https://arxiv.org/pdf/2603.01517v2",
    paperTitle: "RoboGPU: Accelerating GPU Collision Detection for Robotics",

  },
  
  {
    role: "Firmware Validation Co-op", org: "Solidigm", when: "January - August 2025",
    summary: "Validated firmware for Solid State Drive used in data centre applications",
    points: [
      "Optimized Python stress-testing framework for NVMe and I2C interfaces, reducing command queuing latency from <strong>30s to 1ms</strong> and enabling faster test cycles and earlier bug detection.",
      "Contributed <strong>19</strong> pull requests to automated test suites in Git, expanding test coverage and improving SSD reliability.",
      "Presented stress-testing framework improvements to approximately 60 firmware engineers, demonstrating enhanced bug detection."
    ],
    skills: ["C", "Python", "Stress testing", "NVMe", "PCIe", "Jira", "Git", "Client-Specific Testing & Validation"],
  },

  {
  role: "Research Assistant", org: "TRIUMF", when: "January 2023 - August 2023",
  summary: "As part of the TRINAT group, I designed and validated circuit boards to improve electronics used in experiments investigating properties of neutrino particles. You can check out my research poster here",

  poster: "shared/documents/Kawasme-TRIUMF-Poster.pdf",
  points: ["Increased precision of experimental measurements by designing Printed Circuit Boards (PCBs) in Altium, reducing scintillator detector pulse risetimes by 10x to improve measurement precision", "Validated hardware performance against SPICE circuit simulations using oscilloscope captures to ensure functionality", "Processed and analyzed collected results in Python"],

  //"Developed test plans, designed test fixtures, and created experimental setups to ensure reliable and repeatable hardware validation."

  skills: ["PCB Design", "Altium", "Oscilloscope", "LTSpice Circuit Simulation", "Test fixtures"],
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
    name: "BioMusic", type: ["Hardware", "Software", "Embedded"], icon: "🎶", dates: "Sept. 2026 - Current",
    desc: "BioMusic is an assistive technology intended to provide an alternative avenue of expression for minimally-communicative persons. Music is played based on changes in physiological signals, reflecting the internal state of an individual.",
    stats: [["Instrument played", "Guitar"], ["Real signals measures", "1 (more in progress)"]],
    pr: "Current Avg latency: <strong> 80ms </strong>",
    more: [
      {heading: "Background"},
      "BioMusic is my project for my 8-month capstone this year! For our project, we are working with the BIAPT Lab at UBC. BioMusic works by producing music based on the changes in physiological signals. This is used by minimally-communicative individuals and their caregivers to communicate their internal emotional state.",

      {heading: "Problem Statement"},
       "A version of BioMusic existed before we began on this project and was being used by individuals with complex autism and profound and multiple intellectual disabilities. However, the existing BioMusic device used a finger-tip sensor to collect physiological signals. An issue with the fingertip sensor is the form factor is not suitable for use by some individuals, as it can disrupt those with sensory sensitivities, and not fit on those who experience spasticity. Due to the highly visible location of its placement, it can be tempting to ingest or remove. Moreover, the fingertip sensor is sensitive to motion artifacts, which can distort the signal whenever the individual moves their hand.Finally, our client wants to expand the use of BioMusic to adults with advanced dementia, and the strength of the signals collected is weak at the finger tip due to biological changes from aging",

    {heading: "Project Goals"},
    "To address these issues, we are changing the form factor of the sensor to an epidermal electronic sensor. This sensor would be a skin adhesive patch that could be attached to the chest or back of an individual. Placing the sensor on the torso keeps it out of sight and hard to reach, which makes it much less likely to be removed. A soft, low-profile patch should also be more comfortable for individuals with sensory sensitivities and usable by those who experience spasticity.",

    "Our main goals for this project are to: (1) collect clean physiological signals even when the individual moves, (2) get a strong enough signal from adults with advanced dementia, (3) keep the music responding in real time to changes in the collected signals, with a target latency of under 500ms, and (4) protect users' privacy while using BioMusic.",
       { image: "shared/photos/biomusic/motion-artifacts.png",   caption: "Measured signal from the fingertip sensor during movement compared with the expected signal from the epidermal patch sensor."},
    
    {heading: "Progress So Far"},
      "write about mcu selection, firmware development, and integration wiht a mock app ",
      // { image: "images/biomusic-img.jpg", caption: "The first working prototype" },
      {heading: "Next steps"},
      "write about january plans ",
    ],
    tags: ["C", "Cryptography", "Zephyr/RTOS", "Biomedical"], code: "https://github.com/fill", video: "",
  },

    {
    name: "8-bit CPU", type: ["Hardware"], icon: "👾", dates: "Sept. 2024 - Dec. 2024",
    desc: "Built a turing-complete, simple RISC 8-bit CPU that implements a simple ARM based instruction set and branching.",
    stats: [["Instruction set", "ARM based"], ["Instructions supported", "17"]],
    pr: "Placed top 5 in class of 300",
    more: [
      "This project was done as part of CPEN211, Computing Systems 1. This project was written in <strong>SystemVerilog</strong> with functional synthesis done in <strong>Quartus</strong>. Testing was done by writing test benches in SystemVerilog where every edge case and expected behaviours were tested and verified. In a competition that the tested speed of our CPUS against our classmates, <strong> I scored in the top 5 in a class of 300 for fastest CPU</strong>. I do not share the code for this project due to UBC policies, but below I explain our implementation.",

      "Ultimately, this project implemented the following instructions to make a turing complete CPU",
      {
        image: "shared/photos/cpu-project/data-proc-move-instruction.png",
        title: "Data Processing and Data Movement Instructions",
        caption:"The 16-bit encoding for each data-movement, arithmetic/logic, and memory instruction. The opcode and op fields (bits 15-11) select the instruction, and the remaining bits hold the register numbers (Rn, Rd, Rm), the shift, or immediate."
      },

      {
        image: "shared/photos/cpu-project/ctrl-instructions.png",
        title: "Control Instructions",
        caption:"Branch, call/return, and halt encodings. Branches add a signed 8-bit offset to PC+1 based on the Z, N and V flags set by CMP  BL and BLX save PC+1 in R7, and BX returns by copying a register into the PC."
      },

      "To implement these instructions, I designed the following state machine",

      {
        image: "shared/photos/cpu-project/8bit-cpu-FSM.png",
        title: "Designed FSM for turing complete CPU"
      },
      "The architecture of the CPU is shown in the hardware diagrams below with the overall CPU design, the datapath, and the register file. The SystemVerilog code I wrote reflects these images.",
      {
        image: "shared/photos/cpu-project/overall-cpu-design.png",
        title:"Overall CPU design",
        caption: "The state machine drives the datapath, the program counter and interfaces with memory."
      },
      
      {
        image: "shared/photos/cpu-project/datapath.png",
        title: "Simple RISC Machine Datapath.",
        caption: "Register file, shifter, ALU, status register and writeback mux."
      },
       
      {
        image: "shared/photos/cpu-project/register-file.png",
        title:"Register File",
        caption: "Eight 16-bit registers with load enable. A 3:8 decoder ANDed with write selects which register to write on the clock edge. A second decoder drives a one-hot mux for the combinational read."
      },

    ],
    tags: ["SystemVerilog", "ModelSim", "Quartus"],

    

  },
  
]

/* ---------- 03 · HOBBIES: running ----------*/

const HOBBIES = [
  { title: "Diamond Head @ Garibaldi",  caption: "Hiking",   note: "Exploring BC mountains", img: "shared/photos/hiking.jpg", emoji: "🏃", tilt: -4 },
  { title: "Cat Hat",  caption: "A little winter hat",  note: "Made this hat for my cat that was promptly removed", img: "shared/photos/crochet_hat.jpg", emoji: "📚", tilt: 3 },
  { title: "Vancouver to Whistler",  caption: "Cycling", note: "Taken during 120km ride to Whistler", img: "shared/photos/cycling.jpg", emoji: "🚴", tilt: -2 },
  { title: "Knitting",  caption: "Knitting with supervision", note: "Knitting a scarf while being monitored", img: "shared/photos/knitting_scarf.jpg", emoji: "🚴", tilt: -2 },
];