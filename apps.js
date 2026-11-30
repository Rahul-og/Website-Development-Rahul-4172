// 1. Select HTML elements using their IDs
const greetingHeading = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const updateBtn = document.getElementById("updateBtn");

const countDisplay = document.getElementById("countDisplay");
const countBtn = document.getElementById("countBtn");
const resetBtn = document.getElementById("resetBtn");

// 2. Update the greeting text when "Update Name" is clicked
updateBtn.addEventListener("click", function () {
  const userName = nameInput.value.trim();

  if (userName !== "") {
    greetingHeading.textContent = "Hello, " + userName + "!";
    nameInput.value = ""; // Clear the input box
  } else {
    alert("Please type a name first!");
  }
});

// 3. Track state with a variable and update the counter
let count = 0;

countBtn.addEventListener("click", function () {
  count = count + 1;
  countDisplay.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  countDisplay.textContent = count;
});