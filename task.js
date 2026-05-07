const taskForm = document.querySelector("#task-form"),
  whatsYourTask = document.querySelector("#whats-your-task"),
  taskInput = document.querySelector("#task-input"),
  taskList = document.querySelector("#task-list"),
  taskBtn = document.querySelector("#task-btn");

// taskInput에서 받은 값을 tasks에 저장.
const addTasks = () => {
  const addTaskItem = taskInput.value;
  localStorage.setItem("taskItem", addTaskItem);
  console.log(addTaskItem);
};

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTasks();
});
