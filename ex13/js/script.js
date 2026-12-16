"use strict";

/**
 * Tạo đường dẫn ảnh LED tương ứng cho một chữ số (0 - 9).
 * @param {number} chuSo
 * @returns {string}
 */
function layTenAnhSo(chuSo) {
    return `images/0${chuSo}.gif`;
}

/**
 * Tách hàng chục và hàng đơn vị để cập nhật cặp ảnh chữ số LED.
 * @param {HTMLImageElement | null} hangChucEl
 * @param {HTMLImageElement | null} hangDonViEl
 * @param {number} giaTri
 */
function capNhatCapSo(hangChucEl, hangDonViEl, giaTri) {
    if (!hangChucEl || !hangDonViEl) {
        return;
    }
    const chuc = Math.floor(giaTri / 10);
    const donVi = giaTri % 10;

    const srcChuc = layTenAnhSo(chuc);
    const srcDonVi = layTenAnhSo(donVi);

    if (hangChucEl.getAttribute("src") !== srcChuc) {
        hangChucEl.setAttribute("src", srcChuc);
        hangChucEl.setAttribute("alt", String(chuc));
    }
    if (hangDonViEl.getAttribute("src") !== srcDonVi) {
        hangDonViEl.setAttribute("src", srcDonVi);
        hangDonViEl.setAttribute("alt", String(donVi));
    }
}

/**
 * Xác định lời chào theo giờ hiện tại của hệ thống.
 * @param {number} gio
 * @returns {string}
 */
function layLoiChaoTheoGio(gio) {
    if (gio < 12) {
        return "Chào buổi sáng";
    }
    if (gio < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

/**
 * Cập nhật đồng hồ thời gian thực và lời chào theo giờ hiện tại.
 */
function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    capNhatCapSo(
        document.getElementById("gio-chuc"),
        document.getElementById("gio-don-vi"),
        gio
    );
    capNhatCapSo(
        document.getElementById("phut-chuc"),
        document.getElementById("phut-don-vi"),
        phut
    );
    capNhatCapSo(
        document.getElementById("giay-chuc"),
        document.getElementById("giay-don-vi"),
        giay
    );

    const loiChaoEl = document.getElementById("loi-chao");
    if (loiChaoEl) {
        loiChaoEl.textContent = layLoiChaoTheoGio(gio);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    capNhat();
    setInterval(capNhat, 1000);
});
