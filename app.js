const CONTENT = {
  title: "Tori's Grade 2 Science & Social Sciences Final Review",
  student: "Tori",
  subjects: {
    science: {
      label: "Science",
      blurb: "Fossils, matter, water changes, light, heat, and sound.",
      topics: [
        {
          id: "science_fossils",
          subject: "science",
          title: "Animals and Fossils",
          unit: "Unit 3",
          art: "fossil",
          summary: [
            "Fossils are remains or traces of plants and animals from long ago.",
            "Dinosaurs lived long ago and are now extinct.",
            "Fossils can be bones, shells, footprints, leaf prints, or other traces.",
            "Fossils help scientists learn about plants and animals from the past.",
            "Fossils often form when a plant or animal dies, gets buried, and slowly hardens."
          ],
          kidTalk: [
            "A fossil is like a clue from the past.",
            "A dinosaur fossil helps us learn because dinosaurs are not alive today.",
            "Fossils tell scientists what some plants and animals looked like long ago."
          ],
          tip: "Dead -> Buried -> Layers -> Hard -> Fossil"
        },
        {
          id: "science_matter",
          subject: "science",
          title: "Changes in Matter",
          unit: "Unit 9",
          art: "matter",
          summary: [
            "Matter is anything that has weight and takes up space.",
            "Matter can be a solid, liquid, or gas.",
            "A solid keeps its own shape.",
            "A liquid takes the shape of its container.",
            "A gas spreads out to fill space.",
            "Evaporation is liquid water changing into water vapor.",
            "Condensation is water vapor changing back into liquid water.",
            "Volume tells how much space a liquid takes up."
          ],
          kidTalk: [
            "A rock is a solid because it keeps its shape.",
            "Juice is a liquid because it can be poured.",
            "Air is a gas because it spreads out and fills space.",
            "A puddle drying in the sun shows evaporation.",
            "Water drops on a cold glass show condensation."
          ],
          tip: "Solid keeps shape. Liquid takes shape. Gas fills space."
        },
        {
          id: "science_energy",
          subject: "science",
          title: "Energy",
          unit: "Unit 10",
          art: "energy",
          summary: [
            "Energy makes things happen.",
            "Light energy helps us see.",
            "Heat energy warms things.",
            "Sound energy helps us hear.",
            "Transparent objects let light pass through clearly.",
            "Translucent objects let some light pass through.",
            "Opaque objects block light.",
            "Pitch means how high or low a sound is.",
            "Loudness means how loud or soft a sound is."
          ],
          kidTalk: [
            "The Sun gives light and heat.",
            "A drum gives sound.",
            "A clear window is transparent.",
            "Frosted glass is translucent.",
            "A wooden door is opaque."
          ],
          tip: "Light = see. Heat = warm. Sound = hear."
        }
      ]
    },
    social: {
      label: "Social Sciences",
      blurb: "Maps, directions, symbols, legends, landmarks, grids, and scale.",
      topics: [
        {
          id: "ss_maps",
          subject: "social",
          title: "Maps",
          unit: "Unit 3",
          art: "map",
          summary: [
            "A map is a drawing that shows places from above.",
            "People use maps to find places and directions.",
            "A compass rose shows north, south, east, and west.",
            "A legend explains what map symbols mean.",
            "Relative location tells where something is compared with another place.",
            "Absolute location tells the exact place, such as a grid square.",
            "A landmark is an important or easy-to-see place.",
            "A grid map uses letters and numbers to find places.",
            "A scale helps us understand real distance on a map."
          ],
          kidTalk: [
            "A map helps you know where things are.",
            "A compass rose tells you which way to go.",
            "A legend is like a map helper.",
            "A grid map uses letters and numbers, like B2 or C4.",
            "A landmark is a place people can easily remember."
          ],
          tip: "Compass = directions. Legend = symbols. Grid = letters and numbers. Scale = distance."
        }
      ]
    }
  },
  vocabulary: [
    ["science_fossils", "Fossil", "The remains or trace of a plant or animal from long ago."],
    ["science_fossils", "Dinosaur", "An animal that lived long ago and is now extinct."],
    ["science_fossils", "Extinct", "No members of that kind of living thing are alive today."],
    ["science_matter", "Matter", "Anything that has weight and takes up space."],
    ["science_matter", "Property", "A way to describe something, such as color, shape, size, or texture."],
    ["science_matter", "Solid", "Matter that keeps its own shape."],
    ["science_matter", "Liquid", "Matter that flows and takes the shape of its container."],
    ["science_matter", "Gas", "Matter that spreads out to fill space."],
    ["science_matter", "Water Vapor", "Water as a gas."],
    ["science_matter", "Evaporation", "When liquid water changes into water vapor."],
    ["science_matter", "Condensation", "When water vapor changes into liquid water."],
    ["science_matter", "Volume", "How much space a liquid takes up."],
    ["science_energy", "Energy", "What makes things happen or change."],
    ["science_energy", "Light", "Energy that helps us see."],
    ["science_energy", "Heat", "Energy that makes things warmer."],
    ["science_energy", "Sound", "Energy that we can hear."],
    ["science_energy", "Transparent", "Lets light pass through clearly."],
    ["science_energy", "Translucent", "Lets some light pass through, but you cannot see clearly."],
    ["science_energy", "Opaque", "Blocks light."],
    ["science_energy", "Pitch", "How high or low a sound is."],
    ["science_energy", "Loudness", "How loud or soft a sound is."],
    ["ss_maps", "Map", "A drawing that shows places from above."],
    ["ss_maps", "Compass Rose", "A map part that shows directions."],
    ["ss_maps", "Symbol", "A small picture, line, or color that stands for something on a map."],
    ["ss_maps", "Legend", "A map key that explains symbols."],
    ["ss_maps", "Relative Location", "Where something is compared with another place."],
    ["ss_maps", "Absolute Location", "The exact place, such as an address or grid square."],
    ["ss_maps", "Landmark", "An important or easy-to-see place."],
    ["ss_maps", "Grid Map", "A map that uses letters and numbers to find places."],
    ["ss_maps", "Scale", "A map part that shows real distance."]
  ],
  flashcards: [
    ["science_fossils", "What is a fossil?", "A fossil is the remains or trace of a plant or animal from long ago."],
    ["science_fossils", "What does extinct mean?", "Extinct means no members of that kind of living thing are alive today."],
    ["science_fossils", "Give one example of a fossil.", "A dinosaur bone, shell, footprint, or leaf print."],
    ["science_fossils", "How can a fossil form?", "A plant or animal dies, gets buried, and over a long time hardens into rock."],
    ["science_matter", "What is matter?", "Matter is anything that has weight and takes up space."],
    ["science_matter", "What is a solid?", "A solid keeps its own shape."],
    ["science_matter", "What is a liquid?", "A liquid flows and takes the shape of its container."],
    ["science_matter", "What is a gas?", "A gas spreads out to fill space."],
    ["science_matter", "What is evaporation?", "Evaporation is when liquid water changes into water vapor."],
    ["science_matter", "What is condensation?", "Condensation is when water vapor changes into liquid water."],
    ["science_matter", "What is volume?", "Volume is how much space a liquid takes up."],
    ["science_energy", "What are three types of energy?", "Light, heat, and sound."],
    ["science_energy", "What does light energy help us do?", "Light helps us see."],
    ["science_energy", "What does heat energy do?", "Heat makes things warmer."],
    ["science_energy", "What does sound energy help us do?", "Sound helps us hear."],
    ["science_energy", "What does transparent mean?", "Light passes through clearly."],
    ["science_energy", "What does translucent mean?", "Some light passes through, but you cannot see clearly."],
    ["science_energy", "What does opaque mean?", "Light does not pass through."],
    ["science_energy", "What is pitch?", "Pitch is how high or low a sound is."],
    ["science_energy", "What is loudness?", "Loudness is how loud or soft a sound is."],
    ["ss_maps", "What is a map?", "A drawing that shows places from above."],
    ["ss_maps", "What is a compass rose?", "It shows directions on a map."],
    ["ss_maps", "What are the four main directions?", "North, south, east, and west."],
    ["ss_maps", "What is a symbol?", "A small picture, line, or color that stands for something on a map."],
    ["ss_maps", "What is a legend?", "A map key that explains symbols."],
    ["ss_maps", "What is relative location?", "Where something is compared with another place."],
    ["ss_maps", "What is absolute location?", "The exact place, like B2 on a grid map."],
    ["ss_maps", "What is a landmark?", "An important or easy-to-see place."],
    ["ss_maps", "What is a grid map?", "A map that uses letters and numbers to find places."],
    ["ss_maps", "What is a scale?", "A map part that shows real distance."]
  ],
  questions: [
    { id: "s_q_001", topic: "science_fossils", type: "multipleChoice", q: "What is a fossil?", choices: ["A living animal", "A trace or remain from long ago", "A kind of cloud"], a: "A trace or remain from long ago" },
    { id: "s_q_002", topic: "science_fossils", type: "multipleChoice", q: "Which one can be a fossil?", choices: ["A dinosaur bone", "A lunch box", "A rainbow"], a: "A dinosaur bone" },
    { id: "s_q_003", topic: "science_fossils", type: "multipleChoice", q: "What does extinct mean?", choices: ["The animal is sleeping", "No members of that animal are alive today", "The animal is very small"], a: "No members of that animal are alive today" },
    { id: "s_q_004", topic: "science_fossils", type: "trueFalse", q: "Dinosaurs are alive today.", a: false },
    { id: "s_q_005", topic: "science_fossils", type: "trueFalse", q: "Footprints can become fossils.", a: true },
    { id: "s_q_006", topic: "science_fossils", type: "fillBlank", q: "A fossil is a clue from the ____.", a: "past" },
    { id: "s_q_007", topic: "science_fossils", type: "fillBlank", q: "A dinosaur is an ____ animal.", a: "extinct" },
    { id: "s_q_008", topic: "science_fossils", type: "shortAnswer", q: "How does a fossil form?", sample: "A plant or animal dies, gets buried by mud or sand, and over a long time it hardens into a fossil." },
    { id: "s_q_009", topic: "science_matter", type: "multipleChoice", q: "What is matter?", choices: ["Anything that has weight and takes up space", "Only things we can see", "Only things that are alive"], a: "Anything that has weight and takes up space" },
    { id: "s_q_010", topic: "science_matter", type: "multipleChoice", q: "Which one is a solid?", choices: ["Milk", "Rock", "Steam"], a: "Rock" },
    { id: "s_q_011", topic: "science_matter", type: "multipleChoice", q: "Which one is a liquid?", choices: ["Juice", "Air", "Chair"], a: "Juice" },
    { id: "s_q_012", topic: "science_matter", type: "multipleChoice", q: "Which one is a gas?", choices: ["Pencil", "Water vapor", "Ice"], a: "Water vapor" },
    { id: "s_q_013", topic: "science_matter", type: "trueFalse", q: "A solid keeps its own shape.", a: true },
    { id: "s_q_014", topic: "science_matter", type: "trueFalse", q: "A liquid spreads out to fill all space.", a: false },
    { id: "s_q_015", topic: "science_matter", type: "trueFalse", q: "Air is matter.", a: true },
    { id: "s_q_016", topic: "science_matter", type: "fillBlank", q: "A ____ takes the shape of its container.", a: "liquid" },
    { id: "s_q_017", topic: "science_matter", type: "fillBlank", q: "A ____ spreads out to fill space.", a: "gas" },
    { id: "s_q_018", topic: "science_matter", type: "fillBlank", q: "When ice melts, it becomes ____.", a: "water" },
    { id: "s_q_019", topic: "science_matter", type: "multipleChoice", q: "Evaporation is when liquid water changes into:", choices: ["Ice", "Water vapor", "A rock"], a: "Water vapor" },
    { id: "s_q_020", topic: "science_matter", type: "multipleChoice", q: "Condensation is when water vapor changes into:", choices: ["Liquid water", "Sand", "Light"], a: "Liquid water" },
    { id: "s_q_021", topic: "science_matter", type: "trueFalse", q: "Water vapor is a gas.", a: true },
    { id: "s_q_022", topic: "science_matter", type: "fillBlank", q: "Volume tells how much ____ a liquid takes up.", a: "space" },
    { id: "s_q_023", topic: "science_matter", type: "multipleChoice", q: "Which has more volume?", choices: ["100 mL", "250 mL", "50 mL"], a: "250 mL" },
    { id: "s_q_024", topic: "science_matter", type: "shortAnswer", q: "Name one solid, one liquid, and one gas.", sample: "Solid: rock. Liquid: water. Gas: air." },
    { id: "s_q_025", topic: "science_energy", type: "multipleChoice", q: "Which energy helps us see?", choices: ["Light", "Sound", "Taste"], a: "Light" },
    { id: "s_q_026", topic: "science_energy", type: "multipleChoice", q: "Which energy helps us hear?", choices: ["Heat", "Sound", "Light"], a: "Sound" },
    { id: "s_q_027", topic: "science_energy", type: "multipleChoice", q: "Which energy makes things warmer?", choices: ["Heat", "Sound", "Shadow"], a: "Heat" },
    { id: "s_q_028", topic: "science_energy", type: "multipleChoice", q: "Which object gives light energy?", choices: ["Lamp", "Pillow", "Spoon"], a: "Lamp" },
    { id: "s_q_029", topic: "science_energy", type: "multipleChoice", q: "Which object gives sound energy?", choices: ["Drum", "Cup", "Paper"], a: "Drum" },
    { id: "s_q_030", topic: "science_energy", type: "trueFalse", q: "The Sun gives light and heat.", a: true },
    { id: "s_q_031", topic: "science_energy", type: "trueFalse", q: "A transparent object blocks all light.", a: false },
    { id: "s_q_032", topic: "science_energy", type: "multipleChoice", q: "Which material is transparent?", choices: ["Clear glass", "Wood", "Brick"], a: "Clear glass" },
    { id: "s_q_033", topic: "science_energy", type: "multipleChoice", q: "Which material is opaque?", choices: ["Clear window", "Wooden door", "Clear plastic"], a: "Wooden door" },
    { id: "s_q_034", topic: "science_energy", type: "multipleChoice", q: "Which material is translucent?", choices: ["Frosted glass", "Metal spoon", "Clear glass"], a: "Frosted glass" },
    { id: "s_q_035", topic: "science_energy", type: "fillBlank", q: "Pitch means how ____ or low a sound is.", a: "high" },
    { id: "s_q_036", topic: "science_energy", type: "fillBlank", q: "Loudness means how loud or ____ a sound is.", a: "soft" },
    { id: "s_q_037", topic: "science_energy", type: "multipleChoice", q: "Which sound usually has a higher pitch?", choices: ["Bird chirp", "Thunder", "Big drum"], a: "Bird chirp" },
    { id: "s_q_038", topic: "science_energy", type: "multipleChoice", q: "Which sound is usually louder?", choices: ["Whisper", "Alarm", "Soft breathing"], a: "Alarm" },
    { id: "s_q_039", topic: "science_energy", type: "shortAnswer", q: "Name one source of light, one source of heat, and one source of sound.", sample: "Light: lamp. Heat: stove. Sound: bell." },
    { id: "ss_q_001", topic: "ss_maps", type: "multipleChoice", q: "What is a map?", choices: ["A drawing that shows places", "A kind of animal", "A musical sound"], a: "A drawing that shows places" },
    { id: "ss_q_002", topic: "ss_maps", type: "multipleChoice", q: "What shows directions on a map?", choices: ["Legend", "Compass rose", "Scale"], a: "Compass rose" },
    { id: "ss_q_003", topic: "ss_maps", type: "multipleChoice", q: "What explains map symbols?", choices: ["Legend", "Compass rose", "Volume"], a: "Legend" },
    { id: "ss_q_004", topic: "ss_maps", type: "multipleChoice", q: "Which one is a landmark?", choices: ["A famous tower", "A tiny eraser", "A sock"], a: "A famous tower" },
    { id: "ss_q_005", topic: "ss_maps", type: "multipleChoice", q: "What does a scale help us find?", choices: ["Distance", "Sound", "Temperature"], a: "Distance" },
    { id: "ss_q_006", topic: "ss_maps", type: "trueFalse", q: "A legend explains map symbols.", a: true },
    { id: "ss_q_007", topic: "ss_maps", type: "trueFalse", q: "A compass rose shows volume.", a: false },
    { id: "ss_q_008", topic: "ss_maps", type: "trueFalse", q: "A grid map uses letters and numbers.", a: true },
    { id: "ss_q_009", topic: "ss_maps", type: "trueFalse", q: "Relative location is an exact grid square.", a: false },
    { id: "ss_q_010", topic: "ss_maps", type: "fillBlank", q: "The four main directions are north, south, east, and ____.", a: "west" },
    { id: "ss_q_011", topic: "ss_maps", type: "fillBlank", q: "A ____ explains what map symbols mean.", a: "legend" },
    { id: "ss_q_012", topic: "ss_maps", type: "fillBlank", q: "A grid map uses letters and ____.", a: "numbers" },
    { id: "ss_q_013", topic: "ss_maps", type: "fillBlank", q: "A landmark is an important or easy-to-see ____.", a: "place" },
    { id: "ss_q_014", topic: "ss_maps", type: "multipleChoice", q: "Which is relative location?", choices: ["The school is next to the park", "The library is at B2", "The zoo is at C4"], a: "The school is next to the park" },
    { id: "ss_q_015", topic: "ss_maps", type: "multipleChoice", q: "Which is absolute location?", choices: ["The park is near the school", "The museum is at C3", "The shop is next to the bank"], a: "The museum is at C3" },
    { id: "ss_q_016", topic: "ss_maps", type: "multipleChoice", q: "If the library is north of the school, where is the school from the library?", choices: ["North", "South", "East"], a: "South" },
    { id: "ss_q_017", topic: "ss_maps", type: "multipleChoice", q: "If the park is east of the zoo, where is the zoo from the park?", choices: ["West", "East", "North"], a: "West" },
    { id: "ss_q_018", topic: "ss_maps", type: "multipleChoice", q: "If 1 cm on a map equals 2 km, what does 3 cm equal?", choices: ["3 km", "5 km", "6 km"], a: "6 km" },
    { id: "ss_q_019", topic: "ss_maps", type: "shortAnswer", q: "Why do maps need a legend?", sample: "A legend helps us understand what the symbols mean." },
    { id: "ss_q_020", topic: "ss_maps", type: "shortAnswer", q: "Give one example of a relative location.", sample: "The school is next to the park." },
    { id: "ss_q_021", topic: "ss_maps", type: "shortAnswer", q: "Give one example of an absolute location.", sample: "The library is at B2." }
  ],
  matching: [
    { topic: "science_fossils", prompt: "Match the word to the meaning.", pairs: [["Fossil", "A trace or remain from long ago"], ["Extinct", "No longer alive today"], ["Dinosaur", "An animal that lived long ago"], ["Buried", "Covered by mud, sand, or soil"]] },
    { topic: "science_matter", prompt: "Match the word to the meaning.", pairs: [["Solid", "Keeps its shape"], ["Liquid", "Takes the shape of its container"], ["Gas", "Spreads out to fill space"], ["Evaporation", "Liquid changes to gas"], ["Condensation", "Gas changes to liquid"]] },
    { topic: "science_energy", prompt: "Match the word to the meaning.", pairs: [["Light", "Helps us see"], ["Heat", "Makes things warm"], ["Sound", "Helps us hear"], ["Transparent", "See through clearly"], ["Opaque", "Blocks light"]] },
    { topic: "ss_maps", prompt: "Match the map word to the meaning.", pairs: [["Compass rose", "Shows directions"], ["Legend", "Explains symbols"], ["Grid map", "Uses letters and numbers"], ["Scale", "Shows real distance"], ["Landmark", "Important or easy-to-see place"]] },
    { topic: "ss_maps", prompt: "Match the map example to the idea.", pairs: [["The school is next to the park", "Relative location"], ["The zoo is at C4", "Absolute location"], ["Star means school", "Map symbol"], ["1 cm = 2 km", "Scale"]] }
  ],
  parentNotes: [
    ["Animals and Fossils", ["Check that Tori can explain fossil formation in order: dies, buried, layers, hardens.", "Ask her to explain the difference between fossil, dinosaur, and extinct.", "Use picture prompts such as bones, footprints, shells, and leaf prints."]],
    ["Changes in Matter", ["Focus on classifying everyday objects as solid, liquid, or gas.", "Make sure she knows evaporation is liquid to gas and condensation is gas to liquid.", "Practice simple volume comparisons using numbers such as 100 mL, 200 mL, and 300 mL."]],
    ["Energy", ["Ask Tori to identify light, heat, and sound sources around the room.", "Practice transparent, translucent, and opaque with real objects: window, tissue paper, book.", "Review pitch versus loudness carefully, as students often mix them up."]],
    ["Maps", ["Review compass directions: north, south, east, west, and opposites.", "Practice using a map legend to understand symbols.", "Practice relative versus absolute location using examples like 'next to the park' and 'at B2'.", "Use simple grid maps to find places by letter and number."]]
  ],
  commonMistakes: [
    "Thinking dinosaurs are still alive.",
    "Mixing up fossil and extinct.",
    "Forgetting that air is matter because it takes up space.",
    "Confusing evaporation with condensation.",
    "Thinking liquids keep their own shape.",
    "Confusing transparent and translucent.",
    "Mixing up pitch and loudness.",
    "Confusing compass rose with legend.",
    "Confusing relative location with absolute location.",
    "Forgetting that map scale shows distance."
  ],
  badges: [
    ["badge_fossil_finder", "Fossil Finder", "Complete the Animals and Fossils topic."],
    ["badge_matter_master", "Matter Master", "Score 80% or higher on Changes in Matter."],
    ["badge_energy_expert", "Energy Expert", "Complete all Energy flashcards."],
    ["badge_map_star", "Map Star", "Score 80% or higher on Maps."],
    ["badge_vocabulary_hero", "Vocabulary Hero", "Review all vocabulary cards."],
    ["badge_final_ready", "Final Exam Ready", "Score 85% or higher on the mixed review quiz."]
  ]
};

const STORAGE_KEY = "toriScienceSocialReview.v1";
const app = document.querySelector("#app");
const state = loadState();
let quizRun = null;
let matchingRun = null;
let flashcardRun = null;

function defaultState() {
  return {
    answered: 0,
    correct: 0,
    reviewedFlashcards: [],
    learnedVocabulary: [],
    wrongAnswers: {},
    scores: {},
    badges: [],
    lastMode: "home"
  };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch (error) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function allTopics() {
  return [...CONTENT.subjects.science.topics, ...CONTENT.subjects.social.topics];
}

function topicById(id) {
  return allTopics().find((topic) => topic.id === id);
}

function subjectTopics(subjectId) {
  return CONTENT.subjects[subjectId].topics;
}

function questionsForTopic(topicId, type = "all") {
  return CONTENT.questions.filter((question) => {
    const rightTopic = topicId === "all" || question.topic === topicId;
    const rightType = type === "all" || question.type === type;
    return rightTopic && rightType;
  });
}

function topicQuestions(topicId) {
  return questionsForTopic(topicId).filter((question) => question.type !== "shortAnswer");
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function percent(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}

function renderPage(title, body, actions = "") {
  app.innerHTML = `
    <section class="panel">
      <div class="button-row">
        <button class="secondary-button" type="button" data-view="home">Home</button>
        ${actions}
      </div>
    </section>
    <section class="panel">
      <h1>${title}</h1>
      ${body}
    </section>
  `;
}

function art(kind, label = "") {
  const drawings = {
    fossil: `
      <svg class="mini-art" viewBox="0 0 220 150" role="img" aria-label="Fossils and dinosaur bones">
        <rect width="220" height="150" rx="18" fill="#fff1c6"/>
        <path d="M0 116 C42 95 77 129 117 106 C155 84 181 112 220 95 L220 150 L0 150 Z" fill="#f1c27d"/>
        <circle cx="61" cy="51" r="18" fill="#f8fbff" stroke="#39445e" stroke-width="4"/>
        <circle cx="100" cy="70" r="14" fill="#f8fbff" stroke="#39445e" stroke-width="4"/>
        <rect x="58" y="54" width="52" height="16" rx="8" fill="#f8fbff" stroke="#39445e" stroke-width="4" transform="rotate(19 84 62)"/>
        <path d="M142 44 C162 31 186 39 192 60 C175 68 153 62 142 44Z" fill="#96d48a" stroke="#39445e" stroke-width="4"/>
        <path d="M148 46 L189 60" stroke="#39445e" stroke-width="3"/>
        <path d="M149 112 L189 112 M159 103 L177 121" stroke="#39445e" stroke-width="5" stroke-linecap="round"/>
      </svg>`,
    matter: `
      <svg class="mini-art" viewBox="0 0 220 150" role="img" aria-label="Ice, water, and vapor">
        <rect width="220" height="150" rx="18" fill="#eaf7ff"/>
        <rect x="24" y="78" width="52" height="42" rx="8" fill="#96d9ff" stroke="#39445e" stroke-width="4"/>
        <path d="M93 49 h66 l-9 76 h-48 z" fill="#ffffff" stroke="#39445e" stroke-width="4"/>
        <path d="M101 88 h50 l-4 30 h-42 z" fill="#58a4f7"/>
        <path d="M179 111 C178 86 199 84 194 62 C190 47 204 39 199 25" fill="none" stroke="#70c1b3" stroke-width="6" stroke-linecap="round"/>
        <path d="M39 94 L60 103 M60 94 L39 103" stroke="#ffffff" stroke-width="3"/>
      </svg>`,
    energy: `
      <svg class="mini-art" viewBox="0 0 220 150" role="img" aria-label="Light, heat, and sound">
        <rect width="220" height="150" rx="18" fill="#fff8d9"/>
        <circle cx="54" cy="55" r="24" fill="#ffd166" stroke="#39445e" stroke-width="4"/>
        <path d="M54 15 V3 M54 107 v-12 M14 55 H2 M106 55 H94 M25 26 L16 17 M92 26 L101 17 M25 86 L16 95 M92 86 L101 95" stroke="#39445e" stroke-width="4" stroke-linecap="round"/>
        <path d="M132 108 C122 83 153 75 143 50 C164 63 174 79 166 108Z" fill="#ef6f8f" stroke="#39445e" stroke-width="4"/>
        <path d="M179 52 C195 60 197 89 181 99 M188 35 C214 51 215 103 190 118" fill="none" stroke="#58a4f7" stroke-width="6" stroke-linecap="round"/>
      </svg>`,
    map: `
      <svg class="mini-art" viewBox="0 0 220 150" role="img" aria-label="Map with compass and landmarks">
        <rect width="220" height="150" rx="18" fill="#edfce8"/>
        <path d="M18 34 L76 18 L141 35 L202 20 L202 116 L143 132 L78 115 L18 130 Z" fill="#fffdf7" stroke="#39445e" stroke-width="4"/>
        <path d="M76 18 L78 115 M141 35 L143 132" stroke="#39445e" stroke-width="3"/>
        <path d="M31 93 C61 70 79 85 104 65 C130 44 154 62 186 41" fill="none" stroke="#58a4f7" stroke-width="7" stroke-linecap="round"/>
        <rect x="46" y="45" width="25" height="20" fill="#ffd166" stroke="#39445e" stroke-width="3"/>
        <path d="M48 45 L58 35 L69 45" fill="#ef6f8f" stroke="#39445e" stroke-width="3"/>
        <circle cx="160" cy="84" r="10" fill="#70c1b3" stroke="#39445e" stroke-width="3"/>
        <path d="M183 98 L195 98 M189 92 L189 104" stroke="#39445e" stroke-width="3"/>
      </svg>`
  };
  return `<div class="topic-art">${drawings[kind] || drawings.map}${label ? `<span class="art-label">${label}</span>` : ""}</div>`;
}

function renderHome() {
  state.lastMode = "home";
  saveState();
  const accuracy = percent(state.correct, state.answered);
  app.innerHTML = `
    <section class="hero">
      <div>
        <span class="tag">Grade 2 final review</span>
        <h1>Ready, Tori? Let's make exam practice feel like play.</h1>
        <p class="lead">Pick a subject, review tiny chunks, flip cards, play matching, try quizzes, and come back to missed questions until they feel easy.</p>
        <div class="button-row">
          <button class="big-button blue" type="button" data-view="science">Science</button>
          <button class="big-button green" type="button" data-view="social">Social Sciences</button>
          <button class="big-button pink" type="button" data-mode="final">Final Mixed Practice</button>
        </div>
      </div>
      ${art("fossil", "Fossils, maps, matter, energy")}
    </section>

    <section class="progress-grid" aria-label="Progress tracker">
      <article class="stat-card">
        <span class="stat-number">${state.answered}</span>
        <strong>Questions Tried</strong>
        <p class="small-note">Every try counts.</p>
      </article>
      <article class="stat-card">
        <span class="stat-number">${accuracy}%</span>
        <strong>Correct Answers</strong>
        <div class="meter"><span style="width:${accuracy}%"></span></div>
      </article>
      <article class="stat-card">
        <span class="stat-number">${Object.keys(state.wrongAnswers).length}</span>
        <strong>Need Another Look</strong>
        <p class="small-note">Missed questions wait in Wrong Answers.</p>
      </article>
      <article class="stat-card">
        <span class="stat-number">${state.badges.length}</span>
        <strong>Badges Earned</strong>
        <p class="small-note">Practice unlocks badges.</p>
      </article>
    </section>

    <section class="panel">
      <h2>Choose a Review Game</h2>
      <div class="tool-grid">
        <button class="pill-button" type="button" data-view="vocabulary" data-topic="all">Vocabulary Flashcards</button>
        <button class="pill-button" type="button" data-mode="multipleChoice" data-topic="all">Multiple-choice Quiz</button>
        <button class="pill-button" type="button" data-mode="trueFalse" data-topic="all">True/False Quiz</button>
        <button class="pill-button" type="button" data-mode="fillBlank" data-topic="all">Fill-in-the-Blank</button>
        <button class="pill-button" type="button" data-view="matching" data-topic="all">Matching Game</button>
        <button class="pill-button" type="button" data-view="wrong">Wrong-answer Review</button>
        <button class="pill-button" type="button" data-view="parents">Parent Answer Key</button>
      </div>
    </section>

    <section class="panel">
      <h2>Badges</h2>
      <div class="badge-row">${badgeHtml()}</div>
    </section>
  `;
}

function renderSubject(subjectId) {
  const subject = CONTENT.subjects[subjectId];
  renderPage(subject.label, `
    <p class="lead">${subject.blurb}</p>
    <div class="section-grid">
      ${subject.topics.map((topic) => topicCard(topic)).join("")}
    </div>
  `, `<button class="secondary-button" type="button" data-view="vocabulary" data-topic="${subjectId}">All ${subject.label} Vocab</button>`);
}

function topicCard(topic) {
  const best = bestScore(topic.id);
  return `
    <article class="topic-card">
      ${art(topic.art, topic.unit)}
      <span class="tag">${topic.unit}</span>
      <h2>${topic.title}</h2>
      <p>${topic.summary[0]}</p>
      <div class="meter" aria-label="Best score"><span style="width:${best}%"></span></div>
      <p class="small-note">Best quiz score: ${best}%</p>
      <div class="button-row">
        <button class="big-button blue" type="button" data-view="topic" data-topic="${topic.id}">Review</button>
        <button class="pill-button" type="button" data-mode="topic" data-topic="${topic.id}">Quiz</button>
      </div>
    </article>
  `;
}

function renderTopic(topicId) {
  const topic = topicById(topicId);
  renderPage(topic.title, `
    <div class="topic-layout">
      <div>
        <span class="tag">${topic.unit}</span>
        <p class="lead">${topic.kidTalk[0]}</p>
        <div class="memory-tip">${topic.tip}</div>
        <h2>Topic Review</h2>
        <ul class="review-list">${topic.summary.map((item) => `<li>${item}</li>`).join("")}</ul>
        <h2>Kid Notes</h2>
        <ul class="review-list">${topic.kidTalk.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div>
        ${art(topic.art, topic.title)}
        <div class="panel">
          <h3>Practice This Topic</h3>
          <div class="button-row">
            <button class="pill-button" type="button" data-view="vocabulary" data-topic="${topic.id}">Vocabulary</button>
            <button class="pill-button" type="button" data-view="flashcards" data-topic="${topic.id}">Flashcards</button>
            <button class="pill-button" type="button" data-mode="multipleChoice" data-topic="${topic.id}">Multiple Choice</button>
            <button class="pill-button" type="button" data-mode="trueFalse" data-topic="${topic.id}">True/False</button>
            <button class="pill-button" type="button" data-mode="fillBlank" data-topic="${topic.id}">Fill Blank</button>
            <button class="pill-button" type="button" data-view="matching" data-topic="${topic.id}">Matching</button>
          </div>
        </div>
      </div>
    </div>
  `);
}

function itemsForTopic(source, topicId) {
  if (topicId === "all") return source;
  if (topicId === "science" || topicId === "social") {
    const ids = subjectTopics(topicId).map((topic) => topic.id);
    return source.filter((item) => ids.includes(item[0] || item.topic));
  }
  return source.filter((item) => (item[0] || item.topic) === topicId);
}

function renderVocabulary(topicId = "all") {
  const cards = itemsForTopic(CONTENT.vocabulary, topicId);
  renderPage("Vocabulary Flashcards", `
    <p class="lead">Tap a word to see the meaning. Tap "I learned it" when it feels friendly.</p>
    <div class="card-grid">
      ${cards.map(([topic, term, definition]) => `
        <article class="topic-card">
          <span class="tag">${topicById(topic).title}</span>
          <h2>${term}</h2>
          <p class="hidden" id="def-${slug(term)}">${definition}</p>
          <div class="button-row">
            <button class="pill-button" type="button" data-toggle="#def-${slug(term)}">Show Meaning</button>
            <button class="pill-button" type="button" data-vocab="${term}">I learned it</button>
          </div>
        </article>
      `).join("")}
    </div>
  `);
}

function renderFlashcards(topicId = "all") {
  const cards = itemsForTopic(CONTENT.flashcards, topicId);
  flashcardRun = { cards, index: 0, showingBack: false };
  drawFlashcard();
}

function drawFlashcard() {
  const card = flashcardRun.cards[flashcardRun.index];
  const showing = flashcardRun.showingBack;
  renderPage("Flashcards", `
    <p class="lead">Card ${flashcardRun.index + 1} of ${flashcardRun.cards.length}</p>
    <div class="flashcard">
      <div>
        <strong>${showing ? "Answer" : "Question"}</strong>
        <p class="lead">${showing ? card[2] : card[1]}</p>
      </div>
    </div>
    <div class="footer-actions">
      <button class="big-button blue" type="button" data-flip>Flip Card</button>
      <button class="big-button green" type="button" data-card-know> I Know It </button>
      <button class="pill-button" type="button" data-card-next>Next Card</button>
    </div>
  `);
}

function startQuiz(mode, topicId = "all") {
  let pool;
  let title;
  if (mode === "final") {
    pool = shuffle(CONTENT.questions.filter((q) => q.type !== "shortAnswer")).slice(0, 20);
    title = "Final Mixed Practice Test";
  } else if (mode === "topic") {
    pool = shuffle(topicQuestions(topicId));
    title = `${topicById(topicId).title} Quiz`;
  } else {
    pool = shuffle(questionsForTopic(topicId, mode)).slice(0, 12);
    title = modeLabel(mode);
  }
  quizRun = { title, topicId, mode, pool, index: 0, score: 0, answered: false, misses: [] };
  drawQuestion();
}

function drawQuestion() {
  const question = quizRun.pool[quizRun.index];
  if (!question) {
    finishQuiz();
    return;
  }
  const choices = question.type === "trueFalse"
    ? ["True", "False"]
    : question.type === "multipleChoice"
      ? question.choices
      : [];
  renderPage(quizRun.title, `
    <div class="question-box">
      <p class="lead">Question ${quizRun.index + 1} of ${quizRun.pool.length}</p>
      <div class="meter"><span style="width:${percent(quizRun.index, quizRun.pool.length)}%"></span></div>
      <h2>${question.q}</h2>
      ${question.type === "fillBlank" ? `
        <input class="blank-input" id="blank-answer" autocomplete="off" placeholder="Type your answer">
        <button class="big-button blue" type="button" data-check-blank>Check</button>
      ` : `
        <div class="answer-grid">
          ${choices.map((choice) => `<button class="answer-button" type="button" data-answer="${escapeHtml(choice)}">${escapeHtml(choice)}</button>`).join("")}
        </div>
      `}
      <div class="feedback" id="feedback">Pick your answer.</div>
      <div class="footer-actions">
        <button class="pill-button" type="button" data-next-question>Next</button>
      </div>
    </div>
  `);
}

function checkAnswer(value) {
  if (quizRun.answered) return;
  const question = quizRun.pool[quizRun.index];
  const correctValue = question.type === "trueFalse" ? (question.a ? "True" : "False") : question.a;
  const ok = normalize(value) === normalize(correctValue);
  quizRun.answered = true;
  state.answered += 1;
  if (ok) {
    quizRun.score += 1;
    state.correct += 1;
    delete state.wrongAnswers[question.id];
  } else {
    quizRun.misses.push(question.id);
    state.wrongAnswers[question.id] = {
      id: question.id,
      q: question.q,
      topic: question.topic,
      answer: String(correctValue)
    };
  }
  saveState();
  const feedback = document.querySelector("#feedback");
  feedback.className = `feedback ${ok ? "good" : "try"}`;
  feedback.textContent = ok ? randomGood() : `Good try. The answer is: ${correctValue}`;
  document.querySelectorAll("[data-answer]").forEach((button) => {
    if (normalize(button.dataset.answer) === normalize(correctValue)) button.classList.add("correct");
    if (normalize(button.dataset.answer) === normalize(value) && !ok) button.classList.add("incorrect");
  });
}

function finishQuiz() {
  const score = percent(quizRun.score, quizRun.pool.length);
  const scoreKey = quizRun.topicId === "all" ? quizRun.mode : quizRun.topicId;
  state.scores[scoreKey] = Math.max(state.scores[scoreKey] || 0, score);
  awardBadges(scoreKey, score);
  saveState();
  renderPage("Results", `
    <p class="lead">You scored ${quizRun.score} out of ${quizRun.pool.length}.</p>
    <div class="meter"><span style="width:${score}%"></span></div>
    <h2>${score}%</h2>
    <p>${score >= 80 ? "Strong work. This topic is getting sturdy." : "Good practice. A quick review will help this stick."}</p>
    <div class="button-row">
      <button class="big-button blue" type="button" data-mode="${quizRun.mode}" data-topic="${quizRun.topicId}">Try Again</button>
      <button class="big-button green" type="button" data-view="wrong">Review Missed Questions</button>
      <button class="pill-button" type="button" data-view="home">Home</button>
    </div>
  `);
}

function renderMatching(topicId = "all") {
  let sets = CONTENT.matching;
  if (topicId !== "all") sets = sets.filter((set) => set.topic === topicId);
  const set = shuffle(sets)[0] || CONTENT.matching[0];
  matchingRun = {
    set,
    selectedLeft: null,
    matched: [],
    rights: shuffle(set.pairs.map((pair) => pair[1]))
  };
  drawMatching();
}

function drawMatching(message = "Tap one word, then tap its matching meaning.") {
  const leftItems = matchingRun.set.pairs.map((pair) => pair[0]);
  renderPage("Matching Game", `
    <p class="lead">${matchingRun.set.prompt}</p>
    <div class="match-board">
      <div class="match-column">
        ${leftItems.map((left) => matchButton(left, "left")).join("")}
      </div>
      <div class="match-column">
        ${matchingRun.rights.map((right) => matchButton(right, "right")).join("")}
      </div>
    </div>
    <div class="feedback">${message}</div>
    <div class="footer-actions">
      <button class="pill-button" type="button" data-view="matching" data-topic="${matchingRun.set.topic}">New Match</button>
    </div>
  `);
}

function matchButton(value, side) {
  const matched = matchingRun.matched.includes(value);
  const selected = matchingRun.selectedLeft === value;
  return `<button class="match-button ${matched ? "matched" : ""} ${selected ? "selected" : ""}" type="button" data-match-${side}="${escapeHtml(value)}" ${matched ? "disabled" : ""}>${escapeHtml(value)}</button>`;
}

function handleMatch(side, value) {
  if (side === "left") {
    matchingRun.selectedLeft = value;
    drawMatching("Now tap the meaning that matches.");
    return;
  }
  if (!matchingRun.selectedLeft) {
    drawMatching("Start by tapping a word on the left.");
    return;
  }
  const pair = matchingRun.set.pairs.find((item) => item[0] === matchingRun.selectedLeft);
  const ok = pair && pair[1] === value;
  if (ok) {
    matchingRun.matched.push(pair[0], pair[1]);
    matchingRun.selectedLeft = null;
    if (matchingRun.matched.length === matchingRun.set.pairs.length * 2) {
      state.answered += matchingRun.set.pairs.length;
      state.correct += matchingRun.set.pairs.length;
      saveState();
      drawMatching("All matched. Great work!");
      return;
    }
    drawMatching("Nice match. Keep going.");
  } else {
    drawMatching("Good try. Look again and choose another meaning.");
  }
}

function renderWrongAnswers() {
  const wrong = Object.values(state.wrongAnswers);
  renderPage("Wrong-answer Review", wrong.length ? `
    <p class="lead">These are the questions that need one more look.</p>
    <div class="card-grid">
      ${wrong.map((item) => `
        <article class="topic-card">
          <span class="tag">${topicById(item.topic).title}</span>
          <h2>${item.q}</h2>
          <p><strong>Answer:</strong> ${item.answer}</p>
          <button class="pill-button" type="button" data-clear-wrong="${item.id}">I know this now</button>
        </article>
      `).join("")}
    </div>
    <div class="footer-actions">
      <button class="big-button blue" type="button" data-mode="wrong">Practice Wrong Answers</button>
    </div>
  ` : `
    <p class="lead">No missed questions are saved right now. Wonderful clean slate.</p>
    ${art("energy", "Ready for a quiz")}
  `);
}

function startWrongQuiz() {
  const ids = Object.keys(state.wrongAnswers);
  const pool = CONTENT.questions.filter((question) => ids.includes(question.id) && question.type !== "shortAnswer");
  if (!pool.length) {
    renderWrongAnswers();
    return;
  }
  quizRun = { title: "Wrong-answer Review", topicId: "all", mode: "wrong", pool: shuffle(pool), index: 0, score: 0, answered: false, misses: [] };
  drawQuestion();
}

function renderParents() {
  renderPage("Parent Answer Key", `
    <p class="lead">A grown-up can use this section to check answers, ask oral questions, and spot common mix-ups.</p>
    <h2>Parent Notes</h2>
    <div class="parent-grid">
      ${CONTENT.parentNotes.map(([topic, notes]) => `
        <article class="parent-card">
          <h3>${topic}</h3>
          <ul>${notes.map((note) => `<li>${note}</li>`).join("")}</ul>
        </article>
      `).join("")}
    </div>
    <h2>Common Mistakes</h2>
    <ul class="review-list">${CONTENT.commonMistakes.map((note) => `<li>${note}</li>`).join("")}</ul>
    <h2>Answer Key</h2>
    <div class="parent-grid">
      ${allTopics().map((topic) => `
        <article class="parent-card">
          <h3>${topic.title}</h3>
          <ul>
            ${CONTENT.questions.filter((q) => q.topic === topic.id).map((q) => `
              <li>${q.q}<br><strong>${q.sample || String(q.a)}</strong></li>
            `).join("")}
          </ul>
        </article>
      `).join("")}
    </div>
    <div class="footer-actions">
      <button class="danger-button" type="button" data-reset>Reset Progress</button>
    </div>
  `);
}

function badgeHtml() {
  return CONTENT.badges.map(([id, title, description]) => {
    const earned = state.badges.includes(id);
    return `<span class="badge ${earned ? "" : "locked"}" title="${description}">${earned ? "Unlocked: " : "Locked: "}${title}</span>`;
  }).join("");
}

function awardBadges(scoreKey, score) {
  const add = (id) => {
    if (!state.badges.includes(id)) state.badges.push(id);
  };
  if (scoreKey === "science_fossils" && score >= 70) add("badge_fossil_finder");
  if (scoreKey === "science_matter" && score >= 80) add("badge_matter_master");
  if (scoreKey === "science_energy" && score >= 70) add("badge_energy_expert");
  if (scoreKey === "ss_maps" && score >= 80) add("badge_map_star");
  if (scoreKey === "final" && score >= 85) add("badge_final_ready");
  if (state.learnedVocabulary.length >= CONTENT.vocabulary.length) add("badge_vocabulary_hero");
}

function bestScore(topicId) {
  return state.scores[topicId] || 0;
}

function modeLabel(mode) {
  return {
    multipleChoice: "Multiple-choice Quiz",
    trueFalse: "True/False Quiz",
    fillBlank: "Fill-in-the-Blank Practice"
  }[mode] || "Quiz";
}

function normalize(value) {
  return String(value).trim().toLowerCase().replace(/[.!?]/g, "");
}

function randomGood() {
  const messages = ["Great job, Tori!", "You got it!", "Super thinking!", "Excellent!", "That was a smart answer!"];
  return messages[Math.floor(Math.random() * messages.length)];
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.view) {
    const view = button.dataset.view;
    if (view === "home") renderHome();
    if (view === "science") renderSubject("science");
    if (view === "social") renderSubject("social");
    if (view === "topic") renderTopic(button.dataset.topic);
    if (view === "vocabulary") renderVocabulary(button.dataset.topic || "all");
    if (view === "flashcards") renderFlashcards(button.dataset.topic || "all");
    if (view === "matching") renderMatching(button.dataset.topic || "all");
    if (view === "wrong") renderWrongAnswers();
    if (view === "parents") renderParents();
  }

  if (button.dataset.mode) {
    if (button.dataset.mode === "wrong") startWrongQuiz();
    else startQuiz(button.dataset.mode, button.dataset.topic || "all");
  }

  if (button.dataset.toggle) {
    document.querySelector(button.dataset.toggle)?.classList.toggle("hidden");
  }

  if (button.dataset.vocab) {
    if (!state.learnedVocabulary.includes(button.dataset.vocab)) state.learnedVocabulary.push(button.dataset.vocab);
    awardBadges("vocab", 100);
    saveState();
    button.textContent = "Learned";
  }

  if (button.hasAttribute("data-flip")) {
    flashcardRun.showingBack = !flashcardRun.showingBack;
    drawFlashcard();
  }

  if (button.hasAttribute("data-card-know")) {
    const card = flashcardRun.cards[flashcardRun.index];
    const cardId = `${card[0]}:${card[1]}`;
    if (!state.reviewedFlashcards.includes(cardId)) state.reviewedFlashcards.push(cardId);
    saveState();
    nextCard();
  }

  if (button.hasAttribute("data-card-next")) nextCard();

  if (button.dataset.answer) checkAnswer(button.dataset.answer);

  if (button.hasAttribute("data-check-blank")) {
    const input = document.querySelector("#blank-answer");
    checkAnswer(input ? input.value : "");
  }

  if (button.hasAttribute("data-next-question")) {
    if (!quizRun.answered) return;
    quizRun.index += 1;
    quizRun.answered = false;
    drawQuestion();
  }

  if (button.dataset.matchLeft) handleMatch("left", button.dataset.matchLeft);
  if (button.dataset.matchRight) handleMatch("right", button.dataset.matchRight);

  if (button.dataset.clearWrong) {
    delete state.wrongAnswers[button.dataset.clearWrong];
    saveState();
    renderWrongAnswers();
  }

  if (button.hasAttribute("data-reset")) {
    if (confirm("Reset all saved progress for this app?")) {
      localStorage.removeItem(STORAGE_KEY);
      Object.assign(state, defaultState());
      renderHome();
    }
  }
});

function nextCard() {
  flashcardRun.index = (flashcardRun.index + 1) % flashcardRun.cards.length;
  flashcardRun.showingBack = false;
  drawFlashcard();
}

renderHome();
