const input = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');

function addNote() {
    const noteText = input.value.trim();
    if (noteText === "") return;

    const li = document.createElement('li');
    li.textContent = noteText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "წაშლა";
    deleteBtn.onclick = function () {
        notesList.removeChild(li);
    }

    li.appendChild(deleteBtn);

    notesList.appendChild(li);

    input.value = "";
}


addBtn.addEventListener('click', addNote);
input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addNote();
});