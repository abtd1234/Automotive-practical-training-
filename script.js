// ==================================
// AUTO TECH 3D - COMPLETE LESSON MODULES
// ==================================

const lessons = {

  "Level I": {
    title: "Level I Automotive Training",
    topics: [
      "Workshop Safety",
      "Automotive Hand Tools",
      "Vehicle Identification",
      "Engine Introduction",
      "Basic Vehicle Inspection"
    ]
  },

  "Level II": {
    title: "Level II Automotive Training",
    topics: [
      "Engine Maintenance",
      "Cooling System",
      "Lubrication System",
      "Battery Maintenance",
      "Basic Transmission Maintenance"
    ]
  },

  "Level III": {
    title: "Level III Automotive Training",
    topics: [
      "Engine Diagnosis",
      "Fuel Injection System",
      "Brake System",
      "Transmission System",
      "Suspension System"
    ]
  },

  "Level IV": {
    title: "Level IV Automotive Training",
    topics: [
      "Electronic Diagnosis",
      "Engine Performance",
      "Advanced Electrical Systems",
      "Vehicle Troubleshooting",
      "Advanced Maintenance"
    ]
  },

  "Engine System": {
    title: "Engine Practical Training",
    topics: [
      "Engine Components",
      "Four-Stroke Engine Cycle",
      "Engine Inspection",
      "Engine Lubrication",
      "Engine Cooling"
    ]
  },

  "Transmission": {
    title: "Transmission Practical Training",
    topics: [
      "Transmission Components",
      "Manual Transmission",
      "Clutch System",
      "Gear Operation",
      "Transmission Inspection"
    ]
  },

  "Brake System": {
    title: "Brake System Practical Training",
    topics: [
      "Brake System Components",
      "Hydraulic Brake System",
      "Disc Brake System",
      "Drum Brake System",
      "Brake Inspection"
    ]
  },

  "Electrical System": {
    title: "Automotive Electrical Training",
    topics: [
      "Electrical Safety",
      "Battery System",
      "Starting System",
      "Charging System",
      "Lighting System",
      "Basic Circuit Diagnosis"
    ]
  },

  "Fuel System": {
    title: "Fuel System Practical Training",
    topics: [
      "Fuel System Components",
      "Fuel Tank and Lines",
      "Fuel Pump",
      "Fuel Injector",
      "Fuel System Inspection"
    ]
  },

  "Cooling System": {
    title: "Cooling System Practical Training",
    topics: [
      "Cooling System Components",
      "Radiator",
      "Water Pump",
      "Thermostat",
      "Cooling System Inspection"
    ]
  },

  "Suspension": {
    title: "Suspension Practical Training",
    topics: [
      "Suspension Components",
      "Shock Absorbers",
      "Springs",
      "Steering System",
      "Suspension Inspection"
    ]
  },

  "Animation Lab": {
    title: "Automotive 2D and 3D Animation Lab",
    topics: [
      "Engine 2D Animation",
      "Four-Stroke Cycle Animation",
      "Transmission Animation",
      "Brake System Animation",
      "Electrical System Animation",
      "Vehicle Component Identification"
    ]
  }

};


// ==================================
// OPEN A TRAINING LEVEL OR MODULE
// ==================================

function openLesson(name) {

  const lesson = lessons[name];

  if (!lesson) {
    alert("Lesson not available yet.");
    return;
  }

  document.getElementById("lessonTitle").textContent =
    lesson.title;

  document.getElementById("lessonDescription").textContent =
    "Select a practical topic to begin learning.";

  const content = document.getElementById("lessonContent");

  content.innerHTML = "";

  lesson.topics.forEach((topic, index) => {

    const card = document.createElement("div");
    card.className = "module";

    const heading = document.createElement("h3");
    heading.textContent = (index + 1) + ". " + topic;

    const button = document.createElement("button");
    button.textContent = "Open Lesson";

    button.onclick = function () {
      showTopic(topic, name);
    };

    card.appendChild(heading);
    card.appendChild(button);

    content.appendChild(card);

  });

  document.getElementById("lessonArea")
    .scrollIntoView({ behavior: "smooth" });

}


// ==================================
// DISPLAY TOPIC CONTENT
// ==================================

function showTopic(topic, moduleName) {

  document.getElementById("lessonTitle").textContent =
    topic;

  document.getElementById("lessonDescription").textContent =
    "Automotive Practical Training - " + moduleName;

  const content = document.getElementById("lessonContent");

  content.innerHTML = "";

  const sections = [
    {
      title: "Learning Objectives",
      description:
        "Identify the main components, explain their functions, and understand the basic operating principles."
    },
    {
      title: "Theory",
      description:
        "Study the working principles, construction, and important features of this automotive system."
    },
    {
      title: "Practical Training",
      description:
        "Observe the components, identify their locations, and practise inspection activities using appropriate workshop procedures."
    },
    {
      title: "Safety Precautions",
      description:
        "Wear appropriate personal protective equipment. Follow workshop safety rules and perform practical activities under qualified instructor supervision."
    },
    {
      title: "Assessment",
      description:
        "Answer questions, identify components, explain their functions, and demonstrate the relevant practical skills under supervision."
    }
  ];

  sections.forEach(section => {

    const card = document.createElement("div");
    card.className = "module";

    const heading = document.createElement("h3");
    heading.textContent = section.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = section.description;

    card.appendChild(heading);
    card.appendChild(paragraph);

    content.appendChild(card);

  });

  const backButton = document.createElement("button");

  backButton.textContent = "Back to Topics";

  backButton.onclick = function () {
    openLesson(moduleName);
  };

  content.appendChild(backButton);

}


// ==================================
// AUTOMATICALLY CONNECT ALL DASHBOARD CARDS
// ==================================

function connectAllLessonCards() {

  const cards = document.querySelectorAll(
    "main .modules > .module"
  );

  cards.forEach(card => {

    const heading = card.querySelector("h3");

    if (!heading) return;

    const cardName = heading.textContent
      .replace(/[^\w\s]/g, "")
      .trim()
      .toLowerCase();

    const lessonName = Object.keys(lessons).find(name =>
      name.toLowerCase() === cardName
    );

    if (!lessonName) return;

    card.style.cursor = "pointer";

    card.addEventListener("click", function (event) {

      if (event.target.closest("button")) return;

      openLesson(lessonName);

    });

  });

}


// ==================================
// MAKE FUNCTIONS AVAILABLE
// ==================================

window.openLesson = openLesson;
window.showTopic = showTopic;

// CONNECT CARDS AFTER PAGE LOAD

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    connectAllLessonCards
  );

} else {

  connectAllLessonCards();

}
// ==================================
// CONNECT ALL DASHBOARD MODULES
// ==================================

document.querySelectorAll("main .modules").forEach(group => {

  group.querySelectorAll(".module").forEach(card => {

    const heading = card.querySelector("h3");

    if (!heading) return;

    const name = heading.textContent
      .replace(/[^\w\s]/g, "")
      .trim();

    card.style.cursor = "pointer";

    card.addEventListener("click", function() {

      const lessonName = Object.keys(lessons).find(
        key => key.toLowerCase() === name.toLowerCase()
      );

      if (lessonName) {
        openLesson(lessonName);
      } else {
        alert("Lesson not available: " + name);
      }

    });

  });

});
