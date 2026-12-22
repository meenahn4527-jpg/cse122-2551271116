(() => {
    const toggleBtn = document.getElementById("themeToggle");
    const statusText = document.getElementById("themeStatus");
    const storageKey = "cse122-ex22-theme";

    function applyTheme(isDark) {
        document.body.classList.toggle("toi", isDark);
        toggleBtn.setAttribute("aria-checked", String(isDark));
        statusText.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }

    const savedTheme = localStorage.getItem(storageKey);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

    applyTheme(initialDark);

    toggleBtn.addEventListener("click", () => {
        const nextDark = !document.body.classList.contains("toi");
        applyTheme(nextDark);
        localStorage.setItem(storageKey, nextDark ? "dark" : "light");
    });
})();
