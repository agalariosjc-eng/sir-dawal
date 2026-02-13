onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};

function openLetter() {
  document.getElementById("letterPopup").style.display = "flex";
}

function closeLetter() {
  document.getElementById("letterPopup").style.display = "none";
}


window.addEventListener('load', () => {
  const music = document.getElementById("bgMusic");

  // Try autoplay
  const playPromise = music.play();

  // Some browsers require handling the promise
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        console.log("Music is playing automatically");
      })
      .catch((error) => {
        console.log("Autoplay blocked, will try again on first click");
        // fallback: play on first click anywhere
        document.body.addEventListener('click', () => music.play(), { once: true });
      });
  }
});
