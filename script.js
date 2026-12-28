const defaultTasks = [
    {
        id: "task-1",
        status: "To do",
        title: "Write the homepage copy",
        priority: "High",
        description: "Draft the hero text and three feature blurbs.",
        dueDate: "Dec 22"
    },
    {
        id: "task-2",
        status: "To do",
        title: "Pick a colour palette",
        priority: "Medium",
        description: "Choose 1 brand colour and 2 neutrals.",
        dueDate: "Dec 23"
    },
    {
        id: "task-3",
        status: "To do",
        title: "Write the homepage copy",
        priority: "Low",
        description: "Ask the client for SVG and PNG versions.",
        dueDate: "Dec 22"
    },
    {
        id: "task-4",
        status: "In progress",
        title: "Build the navbar",
        priority: "High",
        description: "Brand, three links and a button.",
        dueDate: "Dec 20"
    },
    {
        id: "task-5",
        status: "In progress",
        title: "Design the pricing cards",
        priority: "Medium",
        description: "Three plans side by side.",
        dueDate: "Dec 23"
    },
    {
        id: "task-6",
        status: "Done",
        title: "Set up the project folder",
        priority: "Low",
        description: "index.html, css and assets.",
        dueDate: "Dec 17"
    },
    {
        id: "task-7",
        status: "Done",
        title: "Add Bootstrap from the CDN",
        priority: "Low",
        description: "CSS link in the head.",
        dueDate: "Dec 22"
    },
    {
        id: "task-8",
        status: "Done",
        title: "Sketch the page on paper",
        priority: "Medium",
        description: "One wireframe for desktop.",
        dueDate: "Dec 16"
    }
];

const priorityBadgeMap = {
    High: "text-bg-danger",
    Medium: "text-bg-warning",
    Low: "text-bg-success"
};

function renderTasks(tasks) {
    const columns = document.querySelectorAll(".taskly-column");

    columns.forEach(column => {
        const status = column.dataset.status;
        const taskList = column.querySelector(".task-list");
        const countPill = column.querySelector(".count-pill");

        // Filter tasks for the current column
        const filteredTasks = tasks.filter(task => task.status === status);

        // Update the counter pill
        countPill.textContent = filteredTasks.length;

        // Generate HTML for each task card
        taskList.innerHTML = filteredTasks.map(task => {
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
                        <button type="button" 
                                class="btn btn-outline-danger btn-sm" 
                                data-bs-toggle="modal" 
                                data-bs-target="#deleteTaskModal"
                                data-task-id="${task.id}">
                            Delete
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    });
}

// Initial render
document.addEventListener("DOMContentLoaded", () => {
    renderTasks(defaultTasks);
});









localStorage.setItem('defaultTasks', JSON.stringify(defaultTasks));


const userData = JSON.parse(localStorage.getItem('defaultTasks'));
console.log(userData);







let cardToDelete = null;
let countPill = null;
let text_name = null;

const deleteModal = document.getElementById('deleteTaskModal');

// Use querySelector instead of getElementsByClassName
const stat_text1 = document.querySelector('.stat-text1');
const stat_text2 = document.querySelector('.stat-text2');
const stat_text3 = document.querySelector('.stat-text3');
const stat_num1 = document.querySelector('.stat-num1');
const stat_num2 = document.querySelector('.stat-num2');
const stat_num3 = document.querySelector('.stat-num3');

// 1. Capture the specific card that triggered the modal
deleteModal.addEventListener('show.bs.modal', function (event) {
    const triggerButton = event.relatedTarget;
    if (!triggerButton) return; // Safety check if modal is opened via JS

    cardToDelete = triggerButton.closest('.taskly-card');
    const column = triggerButton.closest('.taskly-column');

    if (column) {
        countPill = column.querySelector('.count-pill');
        text_name = column.querySelector('.text-name');
    }
});

// 2. Delete the card and update counts
document.getElementById('confirm_delete').addEventListener('click', function () {
    if (cardToDelete) {
        console.log(cardToDelete);

        cardToDelete.remove();


        if (countPill) {
            const currentCount = parseInt(countPill.textContent, 10) || 0;
            countPill.textContent = currentCount - 1;
        }

        if (text_name) {
            const columnName = text_name.textContent.trim();

            if (stat_text1 && columnName === stat_text1.textContent.trim()) {
                stat_num1.textContent = (parseInt(stat_num1.textContent, 10)) - 1;
            } else if (stat_text2 && columnName === stat_text2.textContent.trim()) {
                stat_num2.textContent = (parseInt(stat_num2.textContent, 10)) - 1;
            } else if (stat_text3 && columnName === stat_text3.textContent.trim()) {
                stat_num3.textContent = (parseInt(stat_num3.textContent, 10)) - 1;
            }
        }

        // Reset state variables
        cardToDelete = null;
        countPill = null;
        text_name = null;
    }
});






