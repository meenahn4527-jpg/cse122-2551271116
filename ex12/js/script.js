"use strict";

/**
 * Xác định lời chào phù hợp dựa trên giờ thực tế (0 - 23).
 * @param {number} gio
 * @returns {string}
 */
function layLoiChaoTheoGio(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

/**
 * Cập nhật dòng lời chào theo giờ hiện tại của máy tính.
 */
function capNhatLoiChao() {
    const loiChaoEl = document.getElementById("loi-chao");
    if (!loiChaoEl) {
        return;
    }
    const gioHienTai = new Date().getHours();
    loiChaoEl.textContent = layLoiChaoTheoGio(gioHienTai);
}

document.addEventListener("DOMContentLoaded", () => {
    capNhatLoiChao();
});
