const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const taskText = input.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <div class="task-left">
            <input type="checkbox" class="check">
            <span>${taskText}</span>
        </div>

        <button class="delete-btn">✖</button>
    `;

    const checkbox = li.querySelector(".check");
    const text = li.querySelector("span");

    checkbox.addEventListener("change", () => {
        text.classList.toggle("completed");
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);

    input.value = "";
});