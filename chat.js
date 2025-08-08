const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

const diseases = {
  "fever": {
    medicine: "Paracetamol",
    dosage: {
      child: "125mg",
      teen: "250mg",
      adult: "500mg",
      senior: "250mg"
    }
  },
  "cold": {
    medicine: "Cetirizine",
    dosage: {
      child: "2.5mg",
      teen: "5mg",
      adult: "10mg",
      senior: "5mg"
    }
  }
};

let currentDisease = null;
let waitingForAge = false;

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  processInput(text);
  userInput.value = "";
}

function processInput(text) {
  const lower = text.toLowerCase();

  if (waitingForAge && currentDisease) {
    const age = parseInt(text);
    if (!isNaN(age)) {
      const group = getAgeGroup(age);
      const dose = diseases[currentDisease].dosage[group];
      addMessage(`Dosage for ${age} yrs: ${dose} of ${diseases[currentDisease].medicine}`, "bot");
      currentDisease = null;
      waitingForAge = false;
    } else {
      addMessage("Please enter a valid age.", "bot");
    }
    return;
  }

  if (diseases[lower]) {
    currentDisease = lower;
    waitingForAge = true;
    addMessage(`Medicine for ${lower}: ${diseases[lower].medicine}. Enter your age.`, "bot");
  } else {
    addMessage("Sorry, I don't recognize that disease.", "bot");
  }
}

function getAgeGroup(age) {
  if (age <= 12) return "child";
  if (age <= 18) return "teen";
  if (age <= 60) return "adult";
  return "senior";
}

function addMessage(msg, sender) {
  const div = document.createElement("div");
  div.className = sender === "user" ? "user-msg" : "bot-msg";
  div.textContent = msg;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
