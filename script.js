/* =====================================
   AUTO TECH 3D - MAIN JAVASCRIPT
===================================== */

// 1. TRAINING LEVELS

const levels = [
  { name: "Level I", description: "Basic Automotive Technology" },
  { name: "Level II", description: "Intermediate Automotive Technology" },
  { name: "Level III", description: "Advanced Automotive Technology" },
  { name: "Level IV", description: "Advanced Practical Training" }
];

// 2. LESSONS

const lessons = [
  { title: "Engine System", level: "Level I", description: "Introduction to engine components and operation." },
  { title: "Cooling System", level: "Level I", description: "Study of engine cooling components." },
  { title: "Lubrication System", level: "Level II", description: "Study of engine lubrication." },
  { title: "Fuel System", level: "Level II", description: "Fuel delivery and engine fuel supply." },
  { title: "Transmission System", level: "Level III", description: "Study of power transmission." },
  { title: "Brake System", level: "Level III", description: "Study of automotive braking systems." },
  { title: "Electrical System", level: "Level IV", description: "Automotive electrical components." },
  { title: "Suspension and Steering", level: "Level IV", description: "Vehicle suspension and steering systems." }
];

// 4. PAGE NAVIGATION

const navButtons = document.querySelectorAll(".navbar button");
const pages = document.querySelectorAll(".page");

navButtons.forEach(button => {
  button.addEventListener("click", () => {

    const pageId = button.dataset.page;

    pages.forEach(page => page.classList.remove("active"));

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
      selectedPage.classList.add("active");
    }

    if (pageId === "animation") {
      displayEngineAnimation();
    }
  });
});

// 5. DISPLAY LEVELS

function displayLevels() {

  const container = document.getElementById("levelContainer");

  if (!container) return;

  container.innerHTML = "";

  levels.forEach(level => {

    container.innerHTML += `
      <div class="card">
        <h3>${level.name}</h3>
        <p>${level.description}</p>
        <button onclick="showLevelLessons('${level.name}')">
          View Lessons
        </button>
      </div>
    `;
  });
}

// 6. DISPLAY LESSONS

function displayLessons(selectedLevel = "") {

  const container = document.getElementById("lessonContainer");

  if (!container) return;

  container.innerHTML = "";

  const filtered = lessons.filter(lesson =>
    selectedLevel === "" || lesson.level === selectedLevel
  );

  filtered.forEach(lesson => {

    const index = lessons.indexOf(lesson);

    container.innerHTML += `
      <div class="card">
        <h3>${lesson.title}</h3>
        <p>${lesson.level}</p>
        <p>${lesson.description}</p>
        <button onclick="showLessonDetails(${index})">
          Open Lesson
        </button>
      </div>
    `;
  });
}

// 7. LESSON DETAILS

function showLessonDetails(index) {

  const lesson = lessons[index];

  if (!lesson) return;

  const details = document.getElementById("lessonDetails");

  if (!details) return;

  details.innerHTML = `
    <h2>${lesson.title}</h2>
    <p><strong>Training Level:</strong> ${lesson.level}</p>
    <p>${lesson.description}</p>
  `;

  if (lesson.title === "Engine System") {

    details.innerHTML += `
      <h2>Engine Components Training</h2>
      <div class="dashboard" id="engineComponentContainer"></div>
    `;

    displayEngineComponents();
  }
}

// ENGINE COMPONENT DETAILS

const engineComponentDetails = [
  {
    name: "Piston",
    amharic: "ፒስተን",
    description: "Moves up and down inside the cylinder.",
    descriptionAm: "በሲሊንደር ውስጥ ወደ ላይና ወደ ታች ይንቀሳቀሳል።"
  },
  {
    name: "Connecting Rod",
    amharic: "ኮኔክቲንግ ሮድ",
    description: "Connects the piston to the crankshaft.",
    descriptionAm: "ፒስተኑን ከክራንክሻፍት ጋር ያገናኛል።"
  },
  {
    name: "Crankshaft",
    amharic: "ክራንክሻፍት",
    description: "Converts piston movement into rotary motion.",
    descriptionAm: "የፒስተንን ቀጥተኛ እንቅስቃሴ ወደ ዙሪያዊ እንቅስቃሴ ይቀይራል።"
  },
  {
    name: "Inlet Valve",
    amharic: "የመግቢያ ቫልቭ",
    description: "Controls air entry into the cylinder.",
    descriptionAm: "አየር ወደ ሲሊንደር መግባትን ይቆጣጠራል።"
  },
  {
    name: "Exhaust Valve",
    amharic: "የጭስ መውጫ ቫልቭ",
    description: "Controls exhaust gas leaving the cylinder.",
    descriptionAm: "የተቃጠለ ጋዝ ከሲሊንደር መውጣትን ይቆጣጠራል።"
  }
];
console.log("Engine Details:", engineComponentDetails);
console.log("Container:", document.getElementById("engineComponentContainer"));
// DISPLAY ENGINE COMPONENTS

function displayEngineComponents() {

  const container = document.getElementById(
    "engineComponentContainer"
  );

  if (!container) return;

  container.innerHTML = "";

  engineComponentDetails.forEach((part, index) => {

    container.innerHTML += `
      <div class="card">

        <h3>${index + 1}. ${part.name}</h3>

        <p>
          <strong>አማርኛ:</strong>
          ${part.amharic}
        </p>

        <p>
          <strong>Function:</strong>
          ${part.description}
        </p>

        <p>
          <strong>ማብራሪያ:</strong>
          ${part.descriptionAm}
        </p>

      </div>
    `;
  });
}
// 9. FILTER LESSONS

function showLevelLessons(levelName) {

  pages.forEach(page => page.classList.remove("active"));

  const lessonPage = document.getElementById("lessons");

  if (lessonPage) lessonPage.classList.add("active");

  displayLessons(levelName);

  const details = document.getElementById("lessonDetails");

  if (details) details.innerHTML = "";
}

// 10. FOUR STROKE ENGINE

const engineStages = [

  {
    title: "1. INTAKE STROKE | የመሳብ ዙር",
    description: "Air enters the cylinder. | አየር ወደ ሲሊንደር ይገባል።",
    piston: "150px",
    rod: "25deg",
    intake: true,
    exhaust: false,
    spark: false
  },

  {
    title: "2. COMPRESSION STROKE | የመጭመቅ ዙር",
    description: "The piston moves upward and compresses the mixture. | ፒስተኑ ወደ ላይ ይንቀሳቀሳል።",
    piston: "20px",
    rod: "-25deg",
    intake: false,
    exhaust: false,
    spark: false
  },

  {
    title: "3. POWER STROKE | የኃይል ዙር",
    description: "Combustion pushes the piston downward. | የቃጠሎ ኃይል ፒስተኑን ወደ ታች ይገፋል።",
    piston: "150px",
    rod: "25deg",
    intake: false,
    exhaust: false,
    spark: true
  },

  {
    title: "4. EXHAUST STROKE | የጋዝ ማስወጫ ዙር",
    description: "Exhaust gases leave the cylinder. | የተቃጠለ ጋዝ ይወጣል።",
    piston: "20px",
    rod: "-25deg",
    intake: false,
    exhaust: true,
    spark: false
  }

];

let currentEngineStage = 0;
let engineTimer = null;

// 11. SHOW ENGINE STAGE

function showEngineStage(index) {

  const stage = engineStages[index];

  if (!stage) return;

  const piston = document.getElementById("piston");
  const rod = document.getElementById("connectingRod");
  const intake = document.getElementById("intakeValve");
  const exhaust = document.getElementById("exhaustValve");
  const spark = document.getElementById("spark");

  if (!piston || !rod || !intake || !exhaust || !spark) {
    return;
  }

  document.getElementById("cycleTitle").textContent =
    stage.title;

  document.getElementById("cycleDescription").textContent =
    stage.description;

  document.getElementById("animationStatus").textContent =
    stage.title;

  piston.style.top = stage.piston;

  rod.style.transform =
    `translateX(-50%) rotate(${stage.rod})`;

  intake.classList.toggle("open", stage.intake);

  exhaust.classList.toggle("open", stage.exhaust);

  spark.classList.toggle("active", stage.spark);

  const wheel = document.querySelector(".crankshaft-wheel");

  if (wheel) {
    wheel.style.setProperty(
      "--crank-angle",
      `${index * 90}deg`
    );
  }
}

// 12. NEXT STROKE

function startEngineCycle() {

  showEngineStage(currentEngineStage);

  currentEngineStage++;

  if (currentEngineStage >= engineStages.length) {
    currentEngineStage = 0;
  }
}

// 13. PLAY ANIMATION

function playEngineCycle() {

  if (engineTimer !== null) return;

  startEngineCycle();

  engineTimer = setInterval(() => {
    startEngineCycle();
  }, 2500);
}

// 14. STOP ANIMATION

function stopEngineCycle() {

  if (engineTimer !== null) {
    clearInterval(engineTimer);
    engineTimer = null;
  }
}

console.log("AUTO TECH 3D Loaded Successfully");
// INITIALIZE

displayLevels();
displayLessons();

showEngineStage(0);
displayEngineComponents();

console.log("AUTO TECH 3D Loaded Successfully");
// OPEN TRAINING MODULE
function openModule(name) {

  console.log("OPEN MODULE:", name);

  const modulePage = document.getElementById("modulePage");
  const moduleTitle = document.getElementById("moduleTitle");
  const moduleContent = document.getElementById("moduleContent");

  if (!modulePage || !moduleTitle || !moduleContent) {
    alert("Module page elements not found!");
    return;
  }

  modulePage.style.display = "block";

  moduleTitle.textContent = name;

  moduleContent.innerHTML = `
    <h2>${name} Training</h2>
    <p>Automotive Practical Training</p>
  `;

  window.scrollTo(0, 0);
}

function goHome() {

  document.getElementById("modulePage").style.display = "none";

  window.scrollTo(0, 0);

}
