const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const li = document.createElement("li");
    li.textContent = input.value;

    const button = document.createElement("button");
    button.textContent = "შესრულებულია";

    button.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
    });

    li.appendChild(button);
    list.appendChild(li);

    input.value = "";
});