// Small interaction: let the card tilt settle naturally when the pointer leaves.
const card = document.querySelector(".id-card");
if (card) {
  card.addEventListener("pointerleave", () => {
    card.style.removeProperty("transform");
  });
}
