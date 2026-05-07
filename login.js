const loginInput = document.querySelector("#login-input"),
  whatsYourName = document.querySelector("#whats-your-name"),
  greeting = document.querySelector("#say-hi"),
  loginBtn = document.querySelector("#login-btn"),
  logoutBtn = document.querySelector("#logout-btn"),
  loginForm = document.querySelector("#login-form");

const sectionGreeting = document.querySelector(".section-greeting"),
  sectionLogin = document.querySelector(".section-login"),
  sectionLogout = document.querySelector(".section-logout"),
  sectionTasks = document.querySelector(".section-tasks");

const paintGreeting = (userName) => {
  sectionGreeting.classList.remove("hidden");
  sectionLogin.classList.add("hidden");
  greeting.innerText = `안녕하세요, ${userName}`;
  sectionLogout.classList.remove("hidden");
  sectionTasks.classList.remove("hidden");
};

const logout = () => {
  sectionGreeting.classList.add("hidden");
  sectionLogin.classList.remove("hidden");
  sectionLogout.classList.add("hidden");
  sectionTasks.classList.add("hidden");
  localStorage.removeItem("userName");
};

const login = () => {
  const userName = loginInput.value.trim();
  if (userName === "") {
    whatsYourName.innerText = "이름을 알려주세요";
  } else {
    localStorage.setItem("userName", userName);
    paintGreeting(userName);
  }
  console.log(userName);
};

const checkLogin = () => {
  const userName = localStorage.getItem("userName");
  if (userName === null) {
    login();
  } else {
    paintGreeting(userName);
  }
};

checkLogin();
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  login();
});
logoutBtn.addEventListener("click", logout);
