"use strict";

/**
 * Dữ liệu 6 kỳ quan thiên nhiên Việt Nam.
 */
const DANH_SACH_KY_QUAN = [
    {
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg",
    },
    {
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg",
    },
    {
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg",
    },
    {
        ten: "Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg",
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg",
    },
    {
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg",
    },
];

/**
 * Tạo phần tử thẻ <article class="the"> cho một kỳ quan.
 * @param {{ ten: string, moTa: string, anh: string }} kyQuan
 * @param {number} thuTu
 * @returns {HTMLElement}
 */
function taoTheKyQuan(kyQuan, thuTu) {
    const the = document.createElement("article");
    the.className = "the";

    const hinh = document.createElement("img");
    hinh.src = kyQuan.anh;
    hinh.alt = `${thuTu}. ${kyQuan.ten}`;
    hinh.loading = "lazy";

    const noiDung = document.createElement("div");
    noiDung.className = "noi-dung-the";

    const tieuDe = document.createElement("h2");
    tieuDe.textContent = `${thuTu}. ${kyQuan.ten}`;

    const moTa = document.createElement("p");
    moTa.textContent = kyQuan.moTa;

    noiDung.append(tieuDe, moTa);
    the.append(hinh, noiDung);
    return the;
}

/**
 * Kết xuất toàn bộ 6 thẻ kỳ quan vào lưới hiển thị.
 */
function hienThiDanhSachKyQuan() {
    const luoiEl = document.getElementById("danh-sach-ky-quan");
    if (!luoiEl) {
        return;
    }

    const fragment = document.createDocumentFragment();
    DANH_SACH_KY_QUAN.forEach((kyQuan, index) => {
        fragment.appendChild(taoTheKyQuan(kyQuan, index + 1));
    });

    luoiEl.replaceChildren(fragment);
}

document.addEventListener("DOMContentLoaded", hienThiDanhSachKyQuan);
