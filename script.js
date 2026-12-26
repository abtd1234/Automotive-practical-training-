// ========================================
// AUTO TECH 3D
// MAIN JAVASCRIPT SYSTEM
// ========================================


// 1. TRAINING LEVELS

const levels = [
  {
    name: "Level I",
    description: "Basic Automotive Technology"
  },
  {
    name: "Level II",
    description: "Intermediate Automotive Technology"
  },
  {
    name: "Level III",
    description: "Advanced Automotive Technology"
  },
  {
    name: "Level IV",
    description: "Advanced Practical Training"
  }
];


// 2. AUTOMOTIVE LESSONS

const lessons = [
  {
    title: "Engine System",
    level: "Level I",
    description: "Introduction to engine components and operation."
  },
  {
    title: "Cooling System",
    level: "Level I",
    description: "Study of engine cooling components."
  },
  {
    title: "Lubrication System",
    level: "Level II",
    description: "Study of engine lubrication."
  },
  {
    title: "Fuel System",
    level: "Level II",
    description: "Fuel delivery and engine fuel supply."
  },
  {
    title: "Transmission System",
    level: "Level III",
    description: "Study of power transmission."
  },
  {
    title: "Brake System",
    level: "Level III",
    description: "Study of automotive braking systems."
  },
  {
    title: "Electrical System",
    level: "Level IV",
    description: "Automotive electrical components."
  },
  {
    title: "Suspension and Steering",
    level: "Level IV",
    description: "Vehicle suspension and steering systems."
  }
];


// 3. ENGINE COMPONENTS

const engineComponents = [
  {
    name: "Cylinder Block",
    amharic: "የሲሊንደር ብሎክ",
    function: "Supports the main engine components and contains the cylinders."
  },
  {
    name: "Cylinder Head",
    amharic: "የሲሊንደር ራስ",
    function: "Covers the cylinders and houses valves."
  },
  {
    name: "Piston",
    amharic: "ፒስተን",
    function: "Moves inside the cylinder and transfers combustion force."
  },
  {
    name: "Connecting Rod",
    amharic: "ማገናኛ ዘንግ",
    function: "Connects the piston to the crankshaft."
  },
  {
    name: "Crankshaft",
    amharic: "ክራንክሻፍት",
    function: "Converts reciprocating motion into rotary motion."
  },
  {
    name: "Camshaft",
    amharic: "ካምሻፍት",
    function: "Controls the opening and closing of engine valves."
  },
  {
    name: "Intake Valve",
    amharic: "የመግቢያ ቫልቭ",
    function: "Allows fresh air or air-fuel mixture into the cylinder."
  },
  {
    name: "Exhaust Valve",
    amharic: "የማስወጫ ቫልቭ",
    function: "Allows exhaust gases to leave the cylinder."
  }
];


// 4. PAGE NAVIGATION

const navButtons =
  document.querySelectorAll(".navbar button");

const pages =
  document.querySelectorAll(".page");

navButtons.forEach(button => {

  button.addEventListener("click", () => {

    const pageId = button.dataset.page;

    pages.forEach(page => {
      page.classList.remove("active");
    });

    const selectedPage =
      document.getElementById(pageId);

    if (selectedPage) {
      selectedPage.classList.add("active");
    }

    if (pageId === "animation") {
      displayEngineAnimation();
    }

  });

});


// 5. DISPLAY TRAINING LEVELS

function displayLevels() {

  const container =
    document.getElementById("levelContainer");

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

  const container =
    document.getElementById("lessonContainer");

  container.innerHTML = "";

  const filteredLessons = lessons.filter(lesson => {

    return selectedLevel === "" ||
      lesson.level === selectedLevel;

  });

  filteredLessons.forEach(lesson => {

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


// 7. SHOW LESSON DETAILS

function showLessonDetails(index) {

  const lesson = lessons[index];

  if (!lesson) return;

  const details =
    document.getElementById("lessonDetails");

  details.innerHTML = `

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


function showNextCycle() {

  const title =
    document.getElementById("cycleTitle");

  const description =
    document.getElementById("cycleDescription");

  if (!title || !description) return;

  const cycle = engineCycles[currentCycle];

  title.textContent = cycle.title;

  description.textContent = cycle.description;

  currentCycle++;

  if (currentCycle < engineCycles.length) {

    cycleTimer = setTimeout(showNextCycle, 4000);

  }

}


// 12. INITIALIZE SYSTEM

displayLevels();

displayLessons();

console.log("AUTO TECH 3D System Loaded Successfully");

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


// 5. DISPLAY LESSONS

function displayLessons(selectedLevel = "") {

  const container =
    document.getElementById("lessonContainer");

  container.innerHTML = "";

  const filteredLessons = lessons.filter(lesson => {

    return selectedLevel === "" ||
      lesson.level === selectedLevel;

  });

  filteredLessons.forEach((lesson, index) => {

    container.innerHTML += `
      <div class="card">

        <h3>${lesson.title}</h3>

        <p>${lesson.level}</p>

        <p>${lesson.description}</p>

        <button onclick="showLessonDetails(${lessons.indexOf(lesson)})">
          Open Lesson
        </button>

      </div>
    `;

  });

}


// 6. SHOW LESSON DETAILS

function showLessonDetails(index) {

  const lesson = lessons[index];

  if (!lesson) return;

  const details =
    document.getElementById("lessonDetails");

  details.innerHTML = `

    <h2>${lesson.title}</h2>

    <p><strong>Training Level:</strong>
    ${lesson.level}</p>

    <p><strong>Description:</strong>
    ${lesson.description}</p>

    <p>Detailed practical training content
    will be added in the next development stages.</p>

  `;

}


// 7. FILTER LESSONS BY LEVEL

function showLevelLessons(levelName) {

  pages.forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById("lessons")
    .classList.add("active");

  displayLessons(levelName);

}


// 8. INITIALIZE SYSTEM

displayLevels();

displayLessons();

console.log("AUTO TECH 3D System Loaded Successfully");
// FOUR STROKE ENGINE ANIMATION

const engineStages = [
  {
    title: "1. Intake Stroke | የመሳብ ዙር",
    description: "Air enters the cylinder. | አየር ወደ ሲሊንደር ይገባል።",
    position: "15px"
  },
  {
    title: "2. Compression Stroke | የመጭመቅ ዙር",
    description: "The piston moves upward. | ፒስተኑ ወደ ላይ ይንቀሳቀሳል።",
    position: "125px"
  },
  {
    title: "3. Power Stroke | የኃይል ዙር",
    description: "Combustion pushes the piston down. | የቃጠሎ ኃይል ፒስተኑን ወደ ታች ይገፋል።",
    position: "15px"
  },
  {
    title: "4. Exhaust Stroke | የጋዝ ማስወጫ ዙር",
    description: "Exhaust gases leave the cylinder. | የተቃጠለ ጋዝ ከሲሊንደር ይወጣል።",
    position: "125px"
  }
];

let currentEngineStage = 0;

function startEngineCycle() {

  const stage = engineStages[currentEngineStage];

  document.getElementById("cycleTitle").textContent =
    stage.title;

  document.getElementById("cycleDescription").textContent =
    stage.description;

  document.getElementById("animationStatus").textContent =
    stage.title;

  document.getElementById("piston").style.bottom =
    stage.position;

  currentEngineStage++;

  if (currentEngineStage >= engineStages.length) {
    currentEngineStage = 0;
  }
}
// AUTOMATIC ENGINE ANIMATION

let engineTimer = null;

function playEngineCycle() {

  if (engineTimer !== null) return;

  startEngineCycle();

  engineTimer = setInterval(function () {
    startEngineCycle();
  }, 2000);
}

function stopEngineCycle() {

  if (engineTimer !== null) {
    clearInterval(engineTimer);
    engineTimer = null;
  }
}
