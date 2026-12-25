// AUTO TECH 3D
// Automotive Practical Training System

// 1. TRAINING MODULES

const modules = [
  "Engine System",
  "Transmission System",
  "Brake System",
  "Electrical System",
  "Fuel System",
  "Cooling System",
  "Steering and Suspension"
];

// 2. SHOW WELCOME MESSAGE

function welcomeMessage() {
  console.log(
    "Welcome to AUTO TECH 3D Training System!"
  );
}

// 3. DISPLAY TRAINING MODULES

function displayModules() {

  console.log("AUTOMOTIVE TRAINING MODULES");

  modules.forEach((module, index) => {

    console.log(
      (index + 1) + ". " + module
    );

  });

}

// 4. START APPLICATION

function startApp() {

  welcomeMessage();

  displayModules();

}

// 5. RUN APPLICATION

startApp();
