const form = document.querySelector("form");
const ratingGroup = document.querySelector(".card__rates");
const ratingError = document.querySelector("#rating-error");
const ratingInputs = form.querySelectorAll('input[name="rating"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const value = formData.get("rating");

  // Do not proceed until one of the available ratings has been selected.
  if (typeof value !== "string" || !["1", "2", "3", "4", "5"].includes(value)) {
    showRatingError();
    return;
  }

  clearRatingError();

  const homePage = document.querySelector(".card.rating");
  const thanksPage = document.querySelector(".card.thanks");
  const output = document.querySelector("#rating__score");

  output.textContent = value;
  homePage.style.display = "none";
  thanksPage.style.display = "flex";
});

function showRatingError() {
  ratingError.hidden = false;
  ratingGroup.setAttribute("aria-invalid", "true");

  // The radio inputs remain keyboard-focusable while visually hidden.
  ratingInputs[0].focus();
}

function clearRatingError() {
  ratingError.hidden = true;
  ratingGroup.setAttribute("aria-invalid", "false");
}

form.addEventListener("change", (event) => {
  if (event.target.matches('input[name="rating"]')) {
    clearRatingError();
  }
});
