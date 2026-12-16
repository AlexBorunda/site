const filterGroup = document.querySelector(".catalog-filters");
const filters = document.querySelectorAll(".catalog-filter");
const entries = document.querySelectorAll(".catalog-entry");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selectedCategory = filter.dataset.filter;

    filters.forEach((button) => {
      const isActive = button === filter;
      
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive);
    });

    entries.forEach((entry) => {
      const categories = entry.dataset.categories.split(" ");
      const matches = selectedCategory === "all" || categories.includes(selectedCategory);

      entry.hidden = !matches;
    });
  });
});

filterGroup.hidden = false;
