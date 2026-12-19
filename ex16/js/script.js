document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.thanh-nhap');
    const input = form.querySelector('input');
    const danhSach = document.querySelector('.danh-sach');
    const chanTrang = document.querySelector('.chan-trang');

    function capNhatBoDem() {
        const tongSo = danhSach.querySelectorAll('li').length;
        const daHoanThanh = danhSach.querySelectorAll('li.done').length;
        const chuaHoanThanh = tongSo - daHoanThanh;
        chanTrang.textContent = 'Còn ' + chuaHoanThanh + ' việc chưa hoàn thành';
    }

    function themCongViec(ten) {
        const li = document.createElement('li');

        const oKiem = document.createElement('div');
        oKiem.className = 'o-kiem';

        const tenCV = document.createElement('span');
        tenCV.className = 'ten-cong-viec';
        tenCV.textContent = ten;

        const nutXoa = document.createElement('button');
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';

        li.appendChild(oKiem);
        li.appendChild(tenCV);
        li.appendChild(nutXoa);

        oKiem.addEventListener('click', function () {
            li.classList.toggle('done');
            capNhatBoDem();
        });

        tenCV.addEventListener('click', function () {
            li.classList.toggle('done');
            capNhatBoDem();
        });

        nutXoa.addEventListener('click', function () {
            li.remove();
            capNhatBoDem();
        });

        danhSach.appendChild(li);
        capNhatBoDem();
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const ten = input.value.trim();
        if (ten) {
            themCongViec(ten);
            input.value = '';
        }
    });

    capNhatBoDem();
});
