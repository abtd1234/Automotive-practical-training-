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

// 3. ENGINE COMPONENTS

const engineComponents = [
  { name: "Cylinder Block", amharic: "የሲሊንደር ብሎክ", function: "Supports engine components and contains cylinders." },
  { name: "Cylinder Head", amharic: "የሲሊንደር ራስ", function: "Covers cylinders and houses valves." },
  { name: "Piston", amharic: "ፒስተን", function: "Moves inside the cylinder." },
  { name: "Connecting Rod", amharic: "ማገናኛ ዘንግ", function: "Connects piston to crankshaft." },
  { name: "Crankshaft", amharic: "ክራንክሻፍት", function: "Converts reciprocating motion into rotary motion." },
  { name: "Camshaft", amharic: "ካምሻፍት", function: "Controls engine valve operation." },
  { name: "Intake Valve", amharic: "የመግቢያ ቫልቭ", function: "Allows fresh air into the cylinder." },
  { name: "Exhaust Valve", amharic: "የማስወጫ ቫልቭ", function: "Allows exhaust gases to leave." }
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

// 8. ENGINE COMPONENTS

function displayEngineComponents() {

  const container = document.getElementById("engineComponentContainer");

  if (!container) return;

  container.innerHTML = "";

  engineComponents.forEach((part, index) => {

    container.innerHTML += `
      <div class="card">
        <h3>${index + 1}. ${part.name}</h3>
        <p><strong>አማርኛ:</strong> ${part.amharic}</p>
        <p><strong>Function:</strong> ${part.function}</p>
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

// 15. INITIALIZE

displayLevels();
displayLessons();

showEngineStage(0);

console.log("AUTO TECH 3D Loaded Successfully");

    <h2>${lesson.title}</h2>

    <p><strong>Training Level:</strong>
    ${lesson.level}</p>

    <p><strong>Description:</strong>
    ${lesson.description}</p>

  `;

  // Show engine components inside Engine System lesson

  if (lesson.title === "Engine System") {

    details.innerHTML += `
      <h2>Engine Components Training</h2>
      <div class="dashboard" id="engineComponentContainer"></div>
    `;

    displayEngineComponents();

  }

}


// 8. DISPLAY ENGINE COMPONENTS

function displayEngineComponents() {

  const container =
    document.getElementById("engineComponentContainer");

  if (!container) return;

  container.innerHTML = "";

  engineComponents.forEach((part, index) => {

    container.innerHTML += `
      <div class="card">

        <h3>${index + 1}. ${part.name}</h3>

        <p><strong>አማርኛ:</strong>
        ${part.amharic}</p>

        <p><strong>Function:</strong>
        ${part.function}</p>

      </div>
    `;

  });

}


// 9. FILTER LESSONS BY LEVEL

function showLevelLessons(levelName) {

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("lessons")
    .classList.add("active");

  displayLessons(levelName);

  document.getElementById("lessonDetails")
    .innerHTML = "";

}


// 10. ENGINE ANIMATION LAB

function displayEngineAnimation() {

  const container =
    document.getElementById("animationContainer");

  if (!container) return;

  container.innerHTML = `

    <div class="animation-box">

      <h2>Engine Piston Animation</h2>

      <p>Four-stroke engine piston movement demonstration.</p>

      <div class="engine-animation">

        <div class="engine-body">

          <div class="piston"></div>

        </div>

        <div class="crankshaft"></div>

      </div>

      <p class="animation-label">
        Piston Moving Demonstration
      </p>

      <button onclick="toggleEngineAnimation()">
        Start / Stop Animation
      </button>

    </div>

  `;

}


function toggleEngineAnimation() {

  const piston =
    document.querySelector(".piston");

  const crankshaft =
    document.querySelector(".crankshaft");

  if (!piston || !crankshaft) return;

  const isPaused =
    piston.style.animationPlayState === "paused";

  const newState =
    isPaused ? "running" : "paused";

  piston.style.animationPlayState = newState;

  crankshaft.style.animationPlayState = newState;

}


// 11. FOUR-STROKE ENGINE CYCLE

const engineCycles = [

  {
    title: "1. INTAKE STROKE",
    description:
      "The intake valve opens and the piston moves downward. Air-fuel mixture enters the cylinder."
  },

  {
    title: "2. COMPRESSION STROKE",
    description:
      "Both valves are closed. The piston moves upward and compresses the mixture."
  },

  {
    title: "3. POWER STROKE",
    description:
      "The spark ignites the mixture in a petrol engine. Expanding gases push the piston downward."
  },

  {
    title: "4. EXHAUST STROKE",
    description:
      "The exhaust valve opens. The piston moves upward and pushes exhaust gases out."
  }

];

let currentCycle = 0;
let cycleTimer = null;


function startEngineCycle() {

  clearTimeout(cycleTimer);

  currentCycle = 0;

  showNextCycle();

}
