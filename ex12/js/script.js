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

/**
 * Định dạng tên thứ trong tuần bằng tiếng Việt từ đối tượng Date.
 * @param {Date} date
 * @returns {string}
 */
function dinhDangThuTiengViet(date) {
    const boDinhDang = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
    const thu = boDinhDang.format(date);
    return thu.charAt(0).toUpperCase() + thu.slice(1);
}

/**
 * Hiển thị thông tin Năm, Tháng, Ngày, Thứ lên tờ lịch bloc.
 * @param {Date} date
 */
function hienThiToLich(date) {
    const namEl = document.getElementById("hien-thi-nam");
    const thangEl = document.getElementById("hien-thi-thang");
    const ngayEl = document.getElementById("hien-thi-ngay");
    const thuEl = document.getElementById("hien-thi-thu");

    if (!namEl || !thangEl || !ngayEl || !thuEl) {
        return;
    }

    namEl.textContent = String(date.getFullYear());
    thangEl.textContent = `Tháng ${date.getMonth() + 1}`;
    ngayEl.textContent = String(date.getDate());
    thuEl.textContent = dinhDangThuTiengViet(date);
}

document.addEventListener("DOMContentLoaded", () => {
    const homNay = new Date();
    capNhatLoiChao();
    hienThiToLich(homNay);
});
