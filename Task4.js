const filterButtons = document.querySelectorAll(".buttons button");
const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("search");

let activeCategory = "all";

function filterCards() {
  const searchText = searchInput.value.toLowerCase();

  cards.forEach((card) => {
    const title = card.querySelector("h2").textContent.toLowerCase();
    const matchesCategory =
      activeCategory === "all" || card.classList.contains(activeCategory);
    const matchesSearch = title.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = "block";
      setTimeout(() => card.classList.remove("hide"), 100);
    } else {
      card.classList.add("hide");
      setTimeout(() => {
        card.style.display = "none";
      }, 300);
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const btnText = button.textContent.trim().toLowerCase();

    activeCategory = btnText === "all" ? "all" : btnText;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    filterCards();
  });
});

searchInput.addEventListener("input", filterCards);

filterCards();
