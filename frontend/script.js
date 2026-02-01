const API = "hhttps://taskmanagement-zuph.onrender.com/tasks";

let currentPage = 1;

// Elements
const form = document.getElementById("taskForm");
const list = document.getElementById("taskList");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

// ---------------- ADD TASK ----------------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const task = {
    title: title.value,
    description: desc.value,
    status: status.value
  };

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(task)
  });

  form.reset();

  // Reload first page after adding
  loadTasks(1);
});

// ---------------- LOAD TASKS (WITH PAGINATION) ----------------
async function loadTasks(page = 1) {

  const res = await fetch(`${API}?page=${page}`);
  const data = await res.json();

  const tasks = data.tasks;

  list.innerHTML = "";

  tasks.forEach(t => {
    list.innerHTML += `
      <li class="task">

        <div class="task-info">
          <div class="task-title">${t.title}</div>
          <div>${t.description || ""}</div>
          <div class="task-status">Status: ${t.status}</div>
        </div>

        <button 
          class="delete-btn"
          onclick="del('${t._id}')"
        >
          Delete
        </button>

      </li>
    `;
  });

  // Update pagination
  currentPage = data.currentPage;

  pageInfo.innerText =
    `Page ${data.currentPage} of ${data.totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === data.totalPages;
}

// ---------------- DELETE TASK ----------------
async function del(id) {

  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  // Reload current page
  loadTasks(currentPage);
}

// ---------------- PAGINATION BUTTONS ----------------
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    loadTasks(currentPage - 1);
  }
});

nextBtn.addEventListener("click", () => {
  loadTasks(currentPage + 1);
});

// ---------------- INITIAL LOAD ----------------
loadTasks(1);
