// ===== Page Elements =====
var addBtn = document.getElementById("addBtn");
var board = document.getElementById("board");

var addCard = document.getElementById("addCard");
var overlay = document.getElementById("overlay");
var cardQuoteText = document.getElementById("cardQuoteText");
var cardSaveBtn = document.getElementById("cardSaveBtn");
var cardCancelBtn = document.getElementById("cardCancelBtn");

var colorButtons = document.querySelectorAll(".color-btn");
var selectedColor = "#FFD166"; // default color

var randomBtn = document.getElementById("randomBtn");
var clearBtn = document.getElementById("clearBtn");

// ===== Sample Quotes =====
var quotes = [
  "You’re stronger than you feel today.",
  "Small wins build big dreams.",
  "Future you is cheering right now.",
  "Every step counts, even tiny ones.",
  "Keep showing up, that’s half the battle.",
  "Don’t stop until you’re proud.",
  "The hard days make the best stories.",
  "Grow through what you go through.",
  "Dreams don’t work unless you do.",
  "You didn’t come this far to only come this far.",
  "Hustle beats luck when luck doesn’t show.",
  "Your only limit is your mind.",
  "Storms don’t last forever.",
  "Be the energy you want to attract.",
  "Discipline = freedom.",
  "Do it for the version of you who never quit.",
  "Consistency is the real magic.",
  "Someday starts today, not tomorrow.",
  "It always seems impossible until it’s done.",
  "Wake up. Show up. Never give up."
];


// ===== Sticky Note Colors =====
var colors = ["#FFF59D", "#A7F3D0", "#BFDBFE", "#FBCFE8", "#FDE68A"];

// ===== Save notes to localStorage =====
function saveNotes() {
  var notes = [];
  var stickies = board.querySelectorAll(".sticky");
  stickies.forEach(sticky => {
    var text = sticky.querySelector(".note-text").innerText;
    var color = sticky.style.background;
    notes.push({ text, color });
  });
  localStorage.setItem("stickies", JSON.stringify(notes));
}

// ===== Load notes from localStorage =====
function loadNotes() {
  var saved = localStorage.getItem("stickies");
  if (!saved) return;
  var notes = JSON.parse(saved);
  notes.forEach(note => addSticky(note.text, note.color, false));
}


function getMaxNotes() {
  if (window.innerWidth <= 480) return 3;   // للموبايل
  if (window.innerWidth <= 768) return 4;   // تابلت
  return 6;                                 // ديسكتوب
}

// ===== Function to add sticky note =====
// "save=true" by default, but false when loading from storage
function addSticky(text, color, save = true) {
  var maxNotes = getMaxNotes();
  if (board.children.length >= maxNotes) {
    alert("You reached the maximum number of sticky notes!");
    return;
  }

  var sticky = document.createElement("div");
  sticky.className = "sticky";
  sticky.style.background = color;

  // Pin
  var pin = document.createElement("div");
  pin.className = "pin";
  pin.onclick = function () {
    sticky.classList.add("remove"); // trigger animation
    setTimeout(() => {
      sticky.remove();
      saveNotes();
    }, 500);
  };

  // Note text
  var noteText = document.createElement("div");
  noteText.className = "note-text";
  noteText.innerText = text;

  // Append
  sticky.appendChild(pin);
  sticky.appendChild(noteText);
  board.appendChild(sticky);

  if (save) saveNotes();
}

// ===== Overlay Logic =====
addBtn.onclick = function () {
  overlay.classList.add("active");
  addCard.classList.add("show");
  cardQuoteText.value = "";
};

function closeCard() {
  overlay.classList.remove("active");
  addCard.classList.remove("show");
}

cardCancelBtn.onclick = closeCard;

cardSaveBtn.onclick = function () {
  var text = cardQuoteText.value.trim();
  var maxChars = 66;
  if (!text) {
    alert("Please write a quote!");
    return;
  }
  if (text.length > maxChars) {
    text = text.substring(0, maxChars) + "..."; 
  }
  addSticky(text, selectedColor);
  closeCard();
};

overlay.onclick = closeCard;

// ===== Color Selection =====
colorButtons.forEach(function (btn) {
  btn.onclick = function () {
    colorButtons.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedColor = btn.getAttribute("data-color");
  };
});

// ===== Random Quote =====
randomBtn.onclick = function () {
  if (quotes.length === 0) return;

  var randomIndex = Math.floor(Math.random() * quotes.length);
  var text = quotes[randomIndex];

  var randomColor = colors[Math.floor(Math.random() * colors.length)];

  addSticky(text, randomColor);
};

// ===== Clear Board =====
clearBtn.onclick = function () {
  board.innerHTML = "";
  localStorage.removeItem("stickies");
};

// ===== Load saved notes on page load =====
window.onload = loadNotes;
