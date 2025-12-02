
const movieSections = document.querySelectorAll(".movie");

movieSections.forEach(section => {
  const form = section.querySelector(".reviewForm");
  const ratingInput = section.querySelector(".ratingBox");
  const commentBox = section.querySelector(".commentBox");
  const avgDisplay = section.querySelector(".avg");
  const reviewList = section.querySelector(".reviews");
  
  let ratings = [];

  form.addEventListener("submit", e => {
    e.preventDefault();

    const rating = parseFloat(ratingInput.value);
    const comment = commentBox.value.trim();

    if (!rating || rating < 1 || rating > 5) {
      alert("Please enter a rating between 1 and 5.");
      return;
    }

    ratings.push(rating);

    const li = document.createElement("li");
    li.textContent =  ${rating}/5 — ${comment}`;
    reviewList.appendChild(li);

    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    avgDisplay.textContent = avg.toFixed(1);

    form.reset();
  });
});
