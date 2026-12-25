const lessons = {

  "Level I": {
    title: "Level I Automotive Training",
    description: "Basic automotive workshop skills.",
    topics: [
      "Workshop Safety",
      "Hand Tools",
      "Engine Introduction",
      "Basic Vehicle Inspection"
    ]
  },

  "Level II": {
    title: "Level II Automotive Training",
    description: "Automotive maintenance skills.",
    topics: [
      "Engine Maintenance",
      "Cooling System",
      "Lubrication System",
      "Battery Maintenance"
    ]
  },

  "Level III": {
    title: "Level III Automotive Training",
    description: "Intermediate automotive servicing.",
    topics: [
      "Engine Diagnosis",
      "Fuel Injection",
      "Brake System",
      "Transmission System"
    ]
  },

  "Level IV": {
    title: "Level IV Automotive Training",
    description: "Advanced automotive diagnosis.",
    topics: [
      "Electronic Diagnosis",
      "Engine Performance",
      "Advanced Electrical Systems",
      "Vehicle Troubleshooting"
    ]
  },

  "Engine System": {
    title: "Engine Practical Training",
    description: "Learn engine components and maintenance.",
    topics: [
      "Engine Components",
      "Engine Inspection",
      "Engine Lubrication",
      "Engine Cooling"
    ]
  },

  "Transmission": {
    title: "Transmission Practical Training",
    description: "Learn clutch and gearbox systems.",
    topics: [
      "Clutch System",
      "Gearbox Components",
      "Transmission Inspection"
    ]
  },

  "Brake System": {
    title: "Brake Practical Training",
    description: "Learn vehicle braking systems.",
    topics: [
      "Brake Components",
      "Disc Brake",
      "Drum Brake",
      "Brake Inspection"
    ]
  },

  "Electrical System": {
    title: "Automotive Electrical Training",
    description: "Learn vehicle electrical components.",
    topics: [
      "Battery",
      "Starter Motor",
      "Alternator",
      "Lighting System"
    ]
  }

};

function openLesson(name) {

  const lesson = lessons[name];

  if (!lesson) {
    alert("Lesson is not available yet.");
    return;
  }

  document.getElementById("lessonTitle")
    .textContent = lesson.title;

  document.getElementById("lessonDescription")
    .textContent = lesson.description;

  const content =
    document.getElementById("lessonContent");

  content.innerHTML = "";

  lesson.topics.forEach((topic, index) => {

    const item = document.createElement("div");

    item.className = "module";

    const title = document.createElement("h3");
    title.textContent = (index + 1) + ". " + topic;

    const button = document.createElement("button");
    button.textContent = "Open Lesson";

    button.onclick = function() {
      showTopic(topic);
    };

    item.appendChild(title);
    item.appendChild(button);

    content.appendChild(item);

  });

  document.getElementById("lessonArea")
    .scrollIntoView({ behavior: "smooth" });

}

function showTopic(topic) {

  document.getElementById("lessonTitle")
    .textContent = topic;

  document.getElementById("lessonDescription")
    .textContent =
    "Automotive Practical Training: " + topic;

  document.getElementById("lessonContent")
    .innerHTML = `
      <div class="module">
        <h3>Learning Objectives</h3>
        <p>Understand the components and
        functions of ${topic}.</p>

        <h3>Practical Training</h3>
        <p>Study the workshop procedures,
        tools and safety requirements.</p>

        <h3>Assessment</h3>
        <p>Review the lesson and complete
        the practical assessment.</p>
      </div>
    `;
}

// Make functions available to HTML buttons
window.openLesson = openLesson;
window.showTopic = showTopic;
