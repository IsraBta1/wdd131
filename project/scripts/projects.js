const projectFilters = [...document.querySelectorAll(".project-filter")];
const projects = [...document.querySelectorAll(".project-item[data-category]")].map((element) => ({
    element,
    category: element.dataset.category,
}));
const filterStatus = document.querySelector("#project-filter-status");
const filterStorageKey = "portfolio-project-filter";

const getSavedFilter = () => {
    try {
        const savedFilter = window.localStorage.getItem(filterStorageKey);
        return projectFilters.some((filter) => filter.dataset.filter === savedFilter) ? savedFilter : "all";
    } catch {
        return "all";
    }
};

const applyProjectFilter = (selectedCategory) => {
    const visibleProjects = projects.filter((project) => {
        return selectedCategory === "all" || project.category === selectedCategory;
    });
    const visibleProjectSet = new Set(visibleProjects);

    projects.forEach((project) => {
        project.element.hidden = !visibleProjectSet.has(project);
    });

    projectFilters.forEach((filter) => {
        const isSelected = filter.dataset.filter === selectedCategory;
        filter.classList.toggle("is-active", isSelected);
        filter.setAttribute("aria-pressed", String(isSelected));
    });

    const selectedFilter = projectFilters.find((filter) => filter.dataset.filter === selectedCategory);
    const selectedLabel = selectedFilter ? selectedFilter.textContent.trim() : "All";
    const projectLabel = visibleProjects.length === 1 ? "project" : "projects";

    if (filterStatus) {
        filterStatus.textContent = `${visibleProjects.length} ${projectLabel} shown. ${selectedLabel} filter selected.`;
    }

    try {
        window.localStorage.setItem(filterStorageKey, selectedCategory);
    } catch {
        // Filtering still works when storage is unavailable.
    }
};

projectFilters.forEach((filter) => {
    filter.addEventListener("click", () => applyProjectFilter(filter.dataset.filter));
});

applyProjectFilter(getSavedFilter());