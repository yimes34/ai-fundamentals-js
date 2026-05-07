let intervalId;
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const clock = document.querySelector("#clock"),
  today = document.querySelector("#today");

const hms = () => {
  const now = new Date();
  const h = now.getHours(),
    m = now.getMinutes(),
    s = now.getSeconds();
  clock.innerText = `${h}:${m}:${s}`;
};

const ymd = () => {
  const now = new Date();
  const y = now.getFullYear(),
    mm = now.getMonth() + 1,
    d = now.getDate(),
    dd = days[now.getDay()];
  today.innerText = `${y}년 ${mm}월 ${d}일 ${dd}`;
};

hms();
setInterval(hms, 1000);
ymd();
