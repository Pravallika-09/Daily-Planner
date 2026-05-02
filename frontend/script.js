const user = localStorage.getItem("user");

if (user) {
  document.getElementById("welcome").innerText =
    "Hey, " + user + " 👋";
}
const API = "http://localhost:5000/tasks";

let currentDate = new Date();
let selectedDay = currentDate.getDate();
let filter = "all";

// 🔹 ADD TASK
async function addTask() {
  const input = document.getElementById("taskInput");
  const category = document.getElementById("category").value;

  if (!input.value.trim()) {
    alert("Enter task");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: input.value,
      category: category,
      day: selectedDay,
      month: currentDate.getMonth(),
      year: currentDate.getFullYear()
    })
  });

  input.value = "";
  loadTasks();
}

// 🔹 LOAD TASKS
async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();

  const todayTasks = data.filter(t =>
    t.day == selectedDay &&
    t.month == currentDate.getMonth() &&
    t.year == currentDate.getFullYear()
  );

  let filtered = todayTasks;

  if (filter === "done") {
    filtered = todayTasks.filter(t => t.done);
  } else if (filter === "pending") {
    filtered = todayTasks.filter(t => !t.done);
  }

  const container = document.getElementById("taskContainer");
  container.innerHTML = "";

  filtered.forEach(t => {
    const div = document.createElement("div");
    div.className = "task-card";

    div.innerHTML = `
      <span style="${t.done ? 'text-decoration:line-through;color:gray;' : ''}">
        ${t.title}
      </span>
      <div>
        <button onclick="toggle('${t._id}')">✔</button>
        <button onclick="del('${t._id}')">❌</button>
      </div>
    `;

    container.appendChild(div);
  });

  document.getElementById("stats").innerText =
    `Total: ${todayTasks.length} | Completed: ${todayTasks.filter(t=>t.done).length}`;
}

// 🔹 CALENDAR
function renderCalendar() {
  const calendar = document.getElementById("calendar");
  const monthYear = document.getElementById("monthYear");

  calendar.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const names = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  monthYear.innerText = names[month] + " " + year;

  // empty spaces
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.classList.add("empty");
    calendar.appendChild(empty);
  }

  // dates
  for (let i = 1; i <= totalDays; i++) {
    const d = document.createElement("div");
    d.innerText = i;

    if (i === selectedDay) d.classList.add("active");

    const today = new Date();
    if (
      i === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      d.classList.add("today");
    }

    d.onclick = () => {
      selectedDay = i;
      renderCalendar();
      loadTasks();
    };

    calendar.appendChild(d);
  }
}
// 🔐 Redirect to login if not logged in
const user = localStorage.getItem("user");

if (!user) {
  window.location = "login.html";
}

// 🔹 MONTH NAV
function prevMonth() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
  loadTasks();
}

function nextMonth() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
  loadTasks();
}

// 🔹 FILTER
function setFilter(f) {
  filter = f;
  loadTasks();
}

// 🔹 DELETE
async function del(id) {
  await fetch(API + "/" + id, { method: "DELETE" });
  loadTasks();
}

// 🔹 TOGGLE
async function toggle(id) {
  await fetch(API + "/" + id, { method: "PUT" });
  loadTasks();
}

// 🔹 INITIAL LOAD
window.onload = function () {
  renderCalendar();
  loadTasks();
};
function goLogin() {
  window.location = "login.html";
}

function goSignup() {
  window.location = "signup.html";
}

function logout() {
  localStorage.clear();
  window.location = "login.html";
}

// expose functions
window.addTask = addTask;
window.del = del;
window.toggle = toggle;
window.setFilter = setFilter;
window.prevMonth = prevMonth;
window.nextMonth = nextMonth;