// ============================================================
//  JavaScript Assignment – All 5 Parts
// ============================================================


// ── PART 1: JavaScript Basics ────────────────────────────────
function runPart1() {
  // Declare variables
  const studentName = document.getElementById("studentName").value.trim();
  const courseName  = document.getElementById("courseName").value.trim();
  const year        = document.getElementById("year").value.trim();

  // Validate
  if (!studentName || !courseName || !year) {
    alert("Please fill in all three fields first.");
    return;
  }

  // Build the welcome message
  const message = `Welcome ${studentName} to the ${courseName} course. (Year: ${year})`;

  // Log to browser console
  console.log(message);

  // Also show it on the page so it's visible without opening DevTools
  const output = document.getElementById("output1");
  output.textContent = "✓ Console output: " + message;
  output.classList.add("visible");
}


// ── PART 2: DOM Manipulation ──────────────────────────────────
function changeHeading() {
  const heading = document.getElementById("domHeading");
  heading.textContent = "JavaScript is controlling this page!";
  heading.classList.add("changed");
}

function resetHeading() {
  const heading = document.getElementById("domHeading");
  heading.textContent = "Welcome to my website";
  heading.classList.remove("changed");
}


// ── PART 3: Event Handling ────────────────────────────────────
// Use addEventListener() instead of an inline onclick attribute
const eventBtn    = document.getElementById("eventBtn");
const eventOutput = document.getElementById("eventOutput");

eventBtn.addEventListener("click", function () {
  eventOutput.textContent = "You clicked the button!";
});


// ── PART 4: Simple Calculator ─────────────────────────────────
function calculate() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2  = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Please enter valid numbers in both fields.");
    return;
  }

  const addition       = num1 + num2;
  const subtraction    = num1 - num2;
  const multiplication = num1 * num2;
  // Guard against division by zero
  const division = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";

  const resultsEl = document.getElementById("calcResults");
  resultsEl.innerHTML = `
    <div class="calc-item">
      <div class="op">Addition</div>
      <div class="val">${num1} + ${num2} = ${addition}</div>
    </div>
    <div class="calc-item">
      <div class="op">Subtraction</div>
      <div class="val">${num1} − ${num2} = ${subtraction}</div>
    </div>
    <div class="calc-item">
      <div class="op">Multiplication</div>
      <div class="val">${num1} × ${num2} = ${multiplication}</div>
    </div>
    <div class="calc-item div-item">
      <div class="op">Division</div>
      <div class="val">${num1} ÷ ${num2} = ${division}</div>
    </div>
  `;
  resultsEl.classList.add("visible");
}


// ── PART 5: To-Do List ────────────────────────────────────────

// Allow pressing Enter to add a task
document.getElementById("taskInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const input    = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (!taskText) {
    alert("Please enter a task before adding.");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.classList.add("task-item");

  // Checkbox (bonus: mark as completed)
  const checkbox = document.createElement("input");
  checkbox.type  = "checkbox";
  checkbox.classList.add("task-checkbox");
  checkbox.addEventListener("change", function () {
    li.classList.toggle("done", checkbox.checked);
  });

  // Task text span
  const span   = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = taskText;

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.classList.add("task-remove");
  removeBtn.textContent = "✕";
  removeBtn.title = "Remove task";
  removeBtn.addEventListener("click", function () {
    li.remove();
    updateEmptyState();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(removeBtn);

  document.getElementById("taskList").appendChild(li);

  // Clear input and update UI
  input.value = "";
  input.focus();
  updateEmptyState();
}

function updateEmptyState() {
  const taskList   = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");
  emptyState.classList.toggle("hidden", taskList.children.length > 0);
}
