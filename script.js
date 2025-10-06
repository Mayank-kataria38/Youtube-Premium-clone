let popup = document.getElementById("popup");

function openPopup() {
  document.querySelector(".popup").classList.add("open-popup");
  document.querySelector(".overlay").classList.add("show");
}

function closePopup() {
  document.querySelector(".popup").classList.remove("open-popup");
  document.querySelector(".overlay").classList.remove("show");
}