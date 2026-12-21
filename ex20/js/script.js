(() => {
    const targetImage = document.getElementById("targetImage");
    const activeLabel = document.getElementById("activeLabel");
    const buttons = document.querySelectorAll(".effect-btn");

    const effectClasses = Array.from(buttons).map((btn) => `fx-${btn.dataset.effect}`);

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const effect = btn.dataset.effect;
            const label = btn.textContent.trim();

            targetImage.classList.remove(...effectClasses);
            targetImage.classList.add(`fx-${effect}`);

            buttons.forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");

            activeLabel.textContent = `Hiệu ứng đang bật: ${label}`;
        });
    });
})();
