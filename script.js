const heart = document.querySelector(".heart");
const message = document.querySelector(".message");
const bgMusic = document.getElementById("bg-music");

heart.addEventListener("click", () => {
  message.classList.remove("closed", "no-anim");

  if (message.classList.contains("openNor")) {
    message.classList.remove("openNor");
    message.classList.add("closeNor");
    heart.classList.remove("openHer", "openedHer");
    heart.classList.add("closeHer", "beating");
    bgMusic.pause();
  } else {
    message.classList.remove("closeNor");
    message.classList.add("openNor");
    heart.classList.remove("closeHer", "beating");
    heart.classList.add("openHer");
    
    bgMusic.volume = 0.6;
    bgMusic.play();
  }
});

message.addEventListener("animationend", () => {
  if (message.classList.contains("closeNor")) {
    message.classList.add("closed");
  }
});

heart.addEventListener("animationend", () => {
  if (heart.classList.contains("openHer")) {
    heart.classList.add("openedHer");
  }
});
