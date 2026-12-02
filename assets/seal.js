(() => {
  const image = document.getElementById("seal-image");
  const button = document.getElementById("pet-seal");
  if (!image || !button) return;

  const stillImage = "assets/fatseal.webp";
  const petGif = "assets/fatseal.gif";
  let returnTimer;

  button.addEventListener("click", () => {
    clearTimeout(returnTimer);
    image.src = "";
    image.src = petGif;
    returnTimer = setTimeout(() => {
      image.src = stillImage;
    }, 3000);
  });
})();

(() => {
  const image = document.getElementById("seal-image");
  const button = document.getElementById("pet-seal");
  const counter = document.getElementById("click-count");

  if (!image || !button || !counter) return;

  const stillImage = "assets/fatseal.webp";
  const petGif = "assets/fatseal.gif";

  let clicks = 0;
  let returnTimer;

  button.addEventListener("click", () => {
    clicks++;
    counter.textContent = clicks;

    clearTimeout(returnTimer);

    image.src = "";
    image.src = petGif;

    returnTimer = setTimeout(() => {
      image.src = stillImage;
    }, 3000);
  });
})();
