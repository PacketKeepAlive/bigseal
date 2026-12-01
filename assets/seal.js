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
