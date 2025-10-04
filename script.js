const signUpBtn = document.querySelector(".signUpBtn");
const signInBtn = document.querySelector(".signInBtn");
const overlay = document.querySelector(".overlay");

signUpBtn.addEventListener("click", () => {
  overlay.classList.remove("animate-right");
  overlay.classList.add("animate-left");
});

signInBtn.addEventListener("click", () => {
  overlay.classList.remove("animate-left");
  overlay.classList.add("animate-right");
});