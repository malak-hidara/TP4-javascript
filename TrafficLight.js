const lights = document.querySelectorAll(".light");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
let i = 0;
let timer = null;

function off() {
  for (let light of lights) {
    light.classList.remove("active");
  }
}

function nextLight() {
  off();
  lights[i].classList.add("active");
  i++;

  if (i === lights.length) {
    i = 0;
  }
}

start.addEventListener("click", function () {
  if (timer === null) {
    timer = setInterval(nextLight, 3000);
  }
});

stop.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  off();
});
