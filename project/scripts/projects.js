const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-item[data-category]");

projectFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
        const selectedCategory = filter.dataset.filter;

        projectFilters.forEach((button) => {
            const isSelected = button === filter;
            button.classList.toggle("is-active", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
        });

        projectCards.forEach((card) => {
            card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
        });
    });
});