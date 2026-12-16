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

/**
 * Kiểm tra và tạo đối tượng Date hợp lệ (tránh lỗi tự động cộng tràn ngày của JS).
 * @param {number} ngay
 * @param {number} thang
 * @param {number} nam
 * @returns {{ date: Date | null, error: string, field: string | null }}
 */
function taoNgayHopLe(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || ngay < 1 || ngay > 31) {
        return { date: null, error: "Vui lòng nhập ngày từ 1 đến 31.", field: "ngay" };
    }
    if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
        return { date: null, error: "Vui lòng nhập tháng từ 1 đến 12.", field: "thang" };
    }
    if (!Number.isInteger(nam) || nam < 1 || nam > 9999) {
        return { date: null, error: "Vui lòng nhập năm hợp lệ (1–9999).", field: "nam" };
    }

    const date = new Date(nam, thang - 1, ngay);
    date.setFullYear(nam);

    if (
        date.getFullYear() !== nam ||
        date.getMonth() !== thang - 1 ||
        date.getDate() !== ngay
    ) {
        return {
            date: null,
            error: `Ngày ${ngay} tháng ${thang} năm ${nam} không tồn tại trong lịch.`,
            field: "ngay",
        };
    }

    return { date, error: "", field: null };
}

/**
 * Cập nhật thông báo lỗi và thuộc tính aria-invalid cho các ô nhập.
 * @param {HTMLInputElement[]} inputs
 * @param {HTMLElement | null} loiEl
 * @param {string} message
 * @param {string | null} invalidId
 */
function datTrangThaiLoi(inputs, loiEl, message, invalidId) {
    for (const input of inputs) {
        if (invalidId && input.id === invalidId) {
            input.setAttribute("aria-invalid", "true");
        } else {
            input.removeAttribute("aria-invalid");
        }
    }
    if (loiEl) {
        loiEl.textContent = message;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const formEl = document.getElementById("form-lich");
    const ngayInput = document.getElementById("ngay");
    const thangInput = document.getElementById("thang");
    const namInput = document.getElementById("nam");
    const loiEl = document.getElementById("thong-bao-loi");

    const homNay = new Date();
    capNhatLoiChao();
    hienThiToLich(homNay);

    if (!formEl || !ngayInput || !thangInput || !namInput) {
        return;
    }

    ngayInput.value = String(homNay.getDate());
    thangInput.value = String(homNay.getMonth() + 1);
    namInput.value = String(homNay.getFullYear());

    const danhSachInput = [ngayInput, thangInput, namInput];

    for (const input of danhSachInput) {
        input.addEventListener("input", () => {
            datTrangThaiLoi(danhSachInput, loiEl, "", null);
        });
    }

    formEl.addEventListener("submit", (event) => {
        event.preventDefault();

        const ngay = Number(ngayInput.value.trim());
        const thang = Number(thangInput.value.trim());
        const nam = Number(namInput.value.trim());

        const ketQua = taoNgayHopLe(ngay, thang, nam);
        if (!ketQua.date) {
            datTrangThaiLoi(danhSachInput, loiEl, ketQua.error, ketQua.field);
            const targetInput = document.getElementById(ketQua.field || "ngay");
            if (targetInput) {
                targetInput.focus();
            }
            return;
        }

        datTrangThaiLoi(danhSachInput, loiEl, "", null);
        capNhatLoiChao();
        hienThiToLich(ketQua.date);
    });
});
