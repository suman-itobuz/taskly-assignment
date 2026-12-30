const STORAGE_KEY = "taskly_board_tasks_v1";

const defaultTasks = [
    {
        id: "task-1",
        status: "To do",
        title: "Write the homepage copy",
        priority: "High",
        description: "Draft the hero text and three feature blurbs.",
        dueDate: "Dec 22",
        remind: false
    },
    {
        id: "task-2",
        status: "To do",
        title: "Pick a colour palette",
        priority: "Medium",
        description: "Choose 1 brand colour and 2 neutrals.",
        dueDate: "Dec 23",
        remind: false
    },
    {
        id: "task-3",
        status: "To do",
        title: "Collect logo files",
        priority: "Low",
        description: "Ask the client for SVG and PNG versions.",
        dueDate: "Dec 26",
        remind: false
    },
    {
        id: "task-4",
        status: "In progress",
        title: "Build the navbar",
        priority: "High",
        description: "Brand, three links and a button.",
        dueDate: "Dec 20",
        remind: false
    },
    {
        id: "task-5",
        status: "In progress",
        title: "Design the pricing cards",
        priority: "Medium",
        description: "Three plans side by side.",
        dueDate: "Dec 21",
        remind: false
    },
    {
        id: "task-6",
        status: "Done",
        title: "Set up the project folder",
        priority: "Low",
        description: "index.html, css and assets.",
        dueDate: "Dec 17",
        remind: false
    },
    {
        id: "task-7",
        status: "Done",
        title: "Add Bootstrap from the CDN",
        priority: "Low",
        description: "CSS link in the head.",
        dueDate: "Dec 17",
        remind: false
    },
    {
        id: "task-8",
        status: "Done",
        title: "Add Bootstrap from the CDN",
        priority: "Low",
        description: "CSS link in the head.",
        dueDate: "Dec 17",
        remind: false
    },


];

const priorityBadgeMap = {
    High: "text-bg-danger",
    Medium: "text-bg-warning",
    Low: "text-bg-success"
};


// data add to localstorage
function loadTasks() {
    console.log("trigared loadTasks");
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTasks));
        return defaultTasks.map((task) => ({ ...task }));
    }
    const parsed = JSON.parse(saved);
    return parsed;
}
let tasks = loadTasks();

// after pushing new data save the data in local storage again 
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
// function to update the data in month and day
function formatDueDate(rawDate) {
    const parsed = new Date(`${rawDate}T00:00:00`);
    return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
// update summary for how amny elements are present in which status
function updateSummary(taskList) {
    const counts = {
        "To do": 0,
        "In progress": 0,
        "Done": 0
    };

    taskList.forEach((task) => {
        counts[task.status] += 1;
    });

    const statNum1 = document.querySelector(".stat-num1");
    const statNum2 = document.querySelector(".stat-num2");
    const statNum3 = document.querySelector(".stat-num3");
    const subtitle = document.getElementById("boardSubtitle");

    if (statNum1) statNum1.textContent = counts["To do"];
    if (statNum2) statNum2.textContent = counts["In progress"];
    if (statNum3) statNum3.textContent = counts["Done"];
    if (subtitle) subtitle.textContent = `${taskList.length} tasks across 3 lists`;
}
// render function to add card dynamically
function renderTasks(taskList) {
    const columns = document.querySelectorAll(".taskly-column");
    console.log("rederTasks run");
    console.log(taskList);
    columns.forEach((column) => {
        const status = column.dataset.status;

        console.log(status);
        const taskListEl = column.querySelector(".task-list");
        const countPill = column.querySelector(".count-pill");
        // finter the task basis on status
        const filteredTasks = taskList.filter((task) => task.status === status);
        // update countpil
        if (countPill) countPill.textContent = filteredTasks.length;

        taskListEl.innerHTML = filteredTasks.map((task) => {
            const badgeClass = priorityBadgeMap[task.priority] || "text-bg-secondary";
            const titleStyle = status === "Done" ? "text-decoration-line-through text-secondary" : "";

            return `
                <div class="card taskly-card" data-id="${task.id}">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                            <h3 class="h6 fw-semibold mb-0 ${titleStyle}">${task.title}</h3>
                            <span class="badge ${badgeClass}">${task.priority}</span>
                        </div>
                        <p class="text-secondary small mb-0">${task.description}</p>
                    </div>
                    <div class="card-footer bg-transparent d-flex justify-content-between align-items-center py-2 px-3">
                        <span class="small text-secondary">Due ${task.dueDate}</span>
                        <div>
                            <button type="button" class="btn btn-outline-danger btn-sm me-4" data-bs-toggle="modal"
                                data-bs-target="#editTaskModal" data-task-id="${task.id}" >Edit</button>
                            <button type="button"
                                class="btn btn-outline-danger btn-sm"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteTaskModal"
                                data-task-id="${task.id}">
                                Delete
                            </button>

                        </div>
                        
                    </div>
                </div>
            `;
        });
    });

    updateSummary(taskList);
}



const addTaskForm = document.getElementById("addTaskForm");
const addTaskModalEl = document.getElementById("addTaskModal");
const addTaskModal = bootstrap.Modal.getOrCreateInstance(addTaskModalEl);

// new task add function by calling this funtion newtask add in localstorage 
function handleAddTask() {
    const titleInput = document.getElementById("taskTitle");
    const notesInput = document.getElementById("taskNotes");
    const listSelect = document.getElementById("taskList");
    const dateInput = document.getElementById("taskDate");
    const remindInput = document.getElementById("remindDayBefore");
    const checkedPriority = document.querySelector('input[name="priority"]:checked');

    const title = titleInput.value.trim();

    const newTask = {
        id: `task-${Date.now()}`,
        status: listSelect.value,
        title,
        priority: checkedPriority.value,
        description: notesInput.value.trim(),
        dueDate: formatDueDate(dateInput.value),
        remind: remindInput.checked
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks(tasks);
    addTaskForm.reset();
    addTaskModal.hide();

}

document.getElementById("confirmAddTask").addEventListener("click", handleAddTask);


let taskIdToDelete = null;
// Capture task ID when delete modal opens
const deleteModalEl = document.getElementById("deleteTaskModal");
deleteModalEl.addEventListener("show.bs.modal", (event) => {
    const triggerBtn = event.relatedTarget;
    console.log(triggerBtn);
    taskIdToDelete = triggerBtn.dataset.taskId;
});

// Delete from state + localStorage
document.getElementById("confirm_delete").addEventListener("click", () => {
    tasks = tasks.filter((task) => task.id !== taskIdToDelete);
    console.log(tasks);
    saveTasks();
    renderTasks(tasks);
    taskIdToDelete = null;
});

let taskIdToEdit = null;
const editTaskForm = document.getElementById("editTaskForm");
const editTaskModalEl = document.getElementById("editTaskModal");
const editTaskModal = bootstrap.Modal.getOrCreateInstance(editTaskModalEl);

// Pre-fill the modal when it opens
editTaskModalEl.addEventListener("show.bs.modal", (event) => {
    const triggerBtn = event.relatedTarget;

    taskIdToEdit = triggerBtn.dataset.taskId;
    console.log(taskIdToEdit);

    const task = tasks.find((t) => t.id == taskIdToEdit);
    console.log(task.title);


    document.getElementById("editTaskTitle").value = task.title;
    document.getElementById("editTaskNotes").value = task.description;
    document.getElementById("editTaskList").value = task.status;



    //  Use .checked for checkboxes
    document.getElementById("editRemindDayBefore").checked = Boolean(task.remind);

    // Find and check the matching priority radio button inside the modal
    const priorityRadio = editTaskModalEl.querySelector(
        `input[name="priority"][value="${task.priority}"]`
    );
    if (priorityRadio) {
        priorityRadio.checked = true;
    }
});

function handleEditTask(event) {
    if (event) event.preventDefault();

    const task = tasks.find((t) => t.id == taskIdToEdit);


    const titleInput = document.getElementById("editTaskTitle");
    const notesInput = document.getElementById("editTaskNotes");
    const listSelect = document.getElementById("editTaskList");
    const dateInput = document.getElementById("editTaskDate");
    const remindInput = document.getElementById("editRemindDayBefore");
    const checkedPriority = editTaskModalEl.querySelector('input[name="priority"]:checked');


    task.status = listSelect.value;
    task.title = titleInput.value.trim();
    task.priority = checkedPriority ? checkedPriority.value : task.priority;
    task.description = notesInput.value.trim();
    task.dueDate = dateInput.value;
    task.remind = remindInput.checked;


    saveTasks();
    renderTasks(tasks);
    editTaskModal.hide();
}

document.getElementById("confirmEditTask").addEventListener("click", handleEditTask);


// Initial render
document.addEventListener("DOMContentLoaded", () => {
    renderTasks(tasks);
});