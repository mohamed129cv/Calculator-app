const bar = document.querySelector("header input");
const levels = document.querySelectorAll(".levels span");
let themeValue = localStorage.getItem("themeValue") || 1;
bar.value = localStorage.getItem("themeValue") || 1;

const screenOutput = document.getElementById("output");
let btns = document.querySelectorAll(".numbers p");
  screenOutput.focus()

changeBackground(themeValue);

bar.addEventListener("change", () => {
  changeBackground(bar.value);
  localStorage.setItem("themeValue", themeValue);
});

levels.forEach((level) => {
  level.addEventListener("click", () => {
    changeBackground(level.innerHTML);
    bar.value = level.innerHTML;
    localStorage.setItem("themeValue", themeValue);
  });
});

function changeBackground(index) {
  document.body.classList.remove(`theme-${themeValue}`);
  themeValue = index;
  document.body.classList.add(`theme-${themeValue}`);
}
function clc() {
  screenOutput.value = screenOutput.value.replace(/÷/g, "/").replace(/×/g, "*");
  screenOutput.value = eval(screenOutput.value);
}
btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.id == "del") {
      screenOutput.value = screenOutput.value.slice(0, -1);
      return;
    }
    if (btn.id == "reset") {
      screenOutput.value = "";
      return;
    }

    if (btn.id == "eqoul") {
      try {
        clc();
      } catch (e) {
        screenOutput.value = "Syntax Error";
      }
      return;
    }
    screenOutput.value += btn.innerHTML;
  });
});

document.addEventListener("keydown", (e) => {
 
  if ((e.key == "Enter")) {
        e.preventDefault()
        clc();
    }

});
