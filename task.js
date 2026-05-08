const taskForm = document.querySelector("#task-form"),
  whatsYourTask = document.querySelector("#whats-your-task"),
  taskInput = document.querySelector("#task-input"),
  taskListWrapper = document.querySelector("#task-list-wrapper"),
  taskList = document.querySelector("#task-list"),
  taskBtn = document.querySelector("#task-btn");

let taskItem = JSON.parse(localStorage.getItem("taskItem"));

// taskInput에서 받은 값을 tasks에 저장.
const addTasks = () => {
  if (taskItem === null) {
    taskItem = [];
  }
  const addTaskItem = taskInput.value;
  taskItem.push(addTaskItem);
  localStorage.setItem("taskItem", JSON.stringify(taskItem));
  taskInput.value = "";
};

const displayTasks = () => {
  const existingLi = document.querySelector("#task-list > li");
  if (existingLi !== null) {
    taskList.innerHTML = "";
  }
  if (taskItem === null) {
    taskListWrapper.classList.add("hidden");
  } else {
    taskItem.forEach((task) => {
      const li = document.createElement("li");
      li.innerText = task;
      taskList.appendChild(li);
      const completeBtn = document.createElement("button");
      completeBtn.innerText = "완료";
      li.appendChild(completeBtn);
      const incompleteBtn = document.createElement("button");
      incompleteBtn.innerText = "완료취소";
      incompleteBtn.classList.add("hidden");
      li.appendChild(incompleteBtn);
      const deleteBtn = document.createElement("button");
      deleteBtn.innerText = "삭제";
      li.appendChild(deleteBtn);
      completeBtn.addEventListener("click", () => {
        li.classList.add("complete");
        completeBtn.classList.add("hidden");
        incompleteBtn.classList.remove("hidden");
      });
      incompleteBtn.addEventListener("click", () => {
        li.classList.remove("complete");
        completeBtn.classList.remove("hidden");
        incompleteBtn.classList.add("hidden");
      });
      deleteBtn.addEventListener("click", () => {
        taskItem = taskItem.filter((item) => {
          return item !== task;
        });
        localStorage.setItem("taskItem", JSON.stringify(taskItem));
      });
    });
  }
};

const completeTask = () => {};

displayTasks();
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTasks();
  displayTasks();
});
