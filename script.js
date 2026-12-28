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




