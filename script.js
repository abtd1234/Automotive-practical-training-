// AUTO TECH 3D
// Main JavaScript System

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


// 3. PAGE NAVIGATION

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

  });

});


// 4. DISPLAY TRAINING LEVELS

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
// ENGINE ANIMATION LAB

function displayEngineAnimation() {

  const container = document.getElementById(
    "animationContainer"
  );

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

  const piston = document.querySelector(".piston");
  const crankshaft = document.querySelector(".crankshaft");

  if (!piston || !crankshaft) return;

  const isPaused =
    piston.style.animationPlayState === "paused";

  piston.style.animationPlayState =
    isPaused ? "running" : "paused";

  crankshaft.style.animationPlayState =
    isPaused ? "running" : "paused";
}

// Load animation when opening Animation Lab

document.querySelector('[data-page="animation"]')
  .addEventListener("click", displayEngineAnimation);
