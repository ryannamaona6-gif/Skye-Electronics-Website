document.querySelectorAll('[data-bs-toggle="collapse"][data-bs-target]').forEach((toggle) => {
    const menu = document.querySelector(toggle.getAttribute("data-bs-target"));
    if (!menu) return;

    toggle.addEventListener("click", () => {
        const isExpanded = toggle.getAttribute("aria-expanded") === "true";
        menu.classList.toggle("show", !isExpanded);
        toggle.setAttribute("aria-expanded", String(!isExpanded));
    });
});
