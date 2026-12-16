"use strict";

const DO_UU_TIEN = {
    "+": 1,
    "−": 1,
    "-": 1,
    "×": 2,
    "*": 2,
    "÷": 2,
    "/": 2,
    "%": 2,
    "u-": 3,
    "pct": 4,
};

const TOAN_TU_HAI_NGOI = new Set(["+", "−", "-", "×", "*", "÷", "/", "%"]);

/**
 * Tách chuỗi biểu thức thành mảng token hợp lệ.
 * @param {string} bieuThuc
 * @returns {Array<{ type: string, value: string }>}
 */
function tachToken(bieuThuc) {
    const tokens = [];
    let i = 0;

    while (i < bieuThuc.length) {
        const ch = bieuThuc[i];
        if (ch === " ") {
            i += 1;
            continue;
        }

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let so = "";
            let daCoCham = false;
            while (i < bieuThuc.length && ((bieuThuc[i] >= "0" && bieuThuc[i] <= "9") || bieuThuc[i] === ".")) {
                if (bieuThuc[i] === ".") {
                    if (daCoCham) {
                        throw new Error("Số thập phân không hợp lệ");
                    }
                    daCoCham = true;
                }
                so += bieuThuc[i];
                i += 1;
            }
            if (so === ".") {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ type: "num", value: so });
            continue;
        }

        if (ch === "(" || ch === ")") {
            tokens.push({ type: "paren", value: ch });
            i += 1;
            continue;
        }

        if (TOAN_TU_HAI_NGOI.has(ch)) {
            const truoc = tokens[tokens.length - 1];
            const laDauAmDon =
                (ch === "-" || ch === "−") &&
                (!truoc || truoc.type === "op" || (truoc.type === "paren" && truoc.value === "("));

            if (laDauAmDon) {
                tokens.push({ type: "op", value: "u-" });
            } else if (ch === "%") {
                let nextIdx = i + 1;
                while (nextIdx < bieuThuc.length && bieuThuc[nextIdx] === " ") {
                    nextIdx += 1;
                }
                const kyTuSau = bieuThuc[nextIdx];
                const laPhanTramHauTo =
                    nextIdx >= bieuThuc.length ||
                    kyTuSau === ")" ||
                    TOAN_TU_HAI_NGOI.has(kyTuSau);

                tokens.push({ type: "op", value: laPhanTramHauTo ? "pct" : "%" });
            } else {
                tokens.push({ type: "op", value: ch });
            }
            i += 1;
            continue;
        }

        throw new Error(`Ký tự không hợp lệ: ${ch}`);
    }

    return tokens;
}

/**
 * Chuyển mảng token trung tố sang hậu tố (Shunting-yard).
 * @param {Array<{ type: string, value: string }>} tokens
 * @returns {Array<{ type: string, value: string }>}
 */
function chuyenSangHauTo(tokens) {
    const output = [];
    const stack = [];

    for (const token of tokens) {
        if (token.type === "num") {
            output.push(token);
        } else if (token.type === "op") {
            const laPhaiSangTrai = token.value === "u-";
            while (stack.length > 0) {
                const top = stack[stack.length - 1];
                if (top.type !== "op") {
                    break;
                }
                const uuTienTop = DO_UU_TIEN[top.value];
                const uuTienCur = DO_UU_TIEN[token.value];
                if ((!laPhaiSangTrai && uuTienCur <= uuTienTop) || (laPhaiSangTrai && uuTienCur < uuTienTop)) {
                    output.push(stack.pop());
                } else {
                    break;
                }
            }
            stack.push(token);
        } else if (token.type === "paren" && token.value === "(") {
            stack.push(token);
        } else if (token.type === "paren" && token.value === ")") {
            while (stack.length > 0 && stack[stack.length - 1].value !== "(") {
                output.push(stack.pop());
            }
            if (stack.length === 0) {
                throw new Error("Thiếu dấu ngoặc mở");
            }
            stack.pop();
        }
    }

    while (stack.length > 0) {
        const top = stack.pop();
        if (top.type === "paren") {
            throw new Error("Thiếu dấu ngoặc đóng");
        }
        output.push(top);
    }

    return output;
}

/**
 * Tính giá trị biểu thức toán học an toàn không dùng eval().
 * @param {string} bieuThuc
 * @returns {number}
 */
function tinhBieuThucAnToan(bieuThuc) {
    const tokens = tachToken(bieuThuc);
    if (tokens.length === 0) {
        return 0;
    }

    const rpn = chuyenSangHauTo(tokens);
    const stack = [];

    for (const token of rpn) {
        if (token.type === "num") {
            stack.push(Number(token.value));
            continue;
        }

        if (token.value === "u-") {
            if (stack.length < 1) {
                throw new Error("Biểu thức không hợp lệ");
            }
            stack.push(-stack.pop());
            continue;
        }

        if (token.value === "pct") {
            if (stack.length < 1) {
                throw new Error("Biểu thức không hợp lệ");
            }
            stack.push(stack.pop() / 100);
            continue;
        }

        if (stack.length < 2) {
            throw new Error("Biểu thức không hợp lệ");
        }

        const b = stack.pop();
        const a = stack.pop();

        switch (token.value) {
            case "+":
                stack.push(a + b);
                break;
            case "−":
            case "-":
                stack.push(a - b);
                break;
            case "×":
            case "*":
                stack.push(a * b);
                break;
            case "÷":
            case "/":
                if (b === 0) {
                    throw new Error("Không thể chia cho 0");
                }
                stack.push(a / b);
                break;
            case "%":
                if (b === 0) {
                    throw new Error("Không thể chia cho 0");
                }
                stack.push(a % b);
                break;
            default:
                throw new Error("Phép tính không hợp lệ");
        }
    }

    if (stack.length !== 1 || !Number.isFinite(stack[0])) {
        throw new Error("Biểu thức không hợp lệ");
    }

    return Number(stack[0].toPrecision(12));
}

const trangThai = {
    bieuThuc: "",
    ketQua: "0",
    vuaTinhXong: false,
};

const PHEP_TINH_NHAP = new Set(["+", "−", "×", "÷"]);

/**
 * Hiển thị trạng thái biểu thức và kết quả lên màn hình máy tính.
 */
function capNhatManHinh() {
    const phepTinhEl = document.getElementById("phep-tinh");
    const ketQuaEl = document.getElementById("ket-qua");
    if (phepTinhEl) {
        phepTinhEl.textContent = trangThai.bieuThuc || "0";
    }
    if (ketQuaEl) {
        ketQuaEl.textContent = trangThai.ketQua;
    }
}

/**
 * Xóa sạch màn hình về trạng thái ban đầu.
 */
function xoaSach() {
    trangThai.bieuThuc = "";
    trangThai.ketQua = "0";
    trangThai.vuaTinhXong = false;
    capNhatManHinh();
}

/**
 * Xóa ký tự cuối cùng khi bấm Backspace.
 */
function xoaKyTuCuoi() {
    if (trangThai.vuaTinhXong) {
        xoaSach();
        return;
    }
    trangThai.bieuThuc = trangThai.bieuThuc.slice(0, -1);
    capNhatManHinh();
}

/**
 * Tự động chèn ngoặc mở hoặc ngoặc đóng hợp lệ khi bấm nút ( ).
 */
function themNgoacThongMinh() {
    if (trangThai.vuaTinhXong) {
        trangThai.bieuThuc = "";
        trangThai.vuaTinhXong = false;
    }

    const bieuThuc = trangThai.bieuThuc;
    const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
    const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (
        soNgoacMo > soNgoacDong &&
        kyTuCuoi &&
        !PHEP_TINH_NHAP.has(kyTuCuoi) &&
        kyTuCuoi !== "("
    ) {
        trangThai.bieuThuc += ")";
    } else {
        if (kyTuCuoi && ((kyTuCuoi >= "0" && kyTuCuoi <= "9") || kyTuCuoi === ")" || kyTuCuoi === "%")) {
            trangThai.bieuThuc += "×(";
        } else {
            trangThai.bieuThuc += "(";
        }
    }
    capNhatManHinh();
}

/**
 * Thêm số hoặc phép tính vào biểu thức hiện tại.
 * @param {string} giaTri
 */
function themKyTu(giaTri) {
    if (trangThai.vuaTinhXong) {
        if (PHEP_TINH_NHAP.has(giaTri) || giaTri === "%") {
            trangThai.bieuThuc = trangThai.ketQua.startsWith("Lỗi") ? "" : trangThai.ketQua;
        } else {
            trangThai.bieuThuc = "";
        }
        trangThai.vuaTinhXong = false;
    }

    const kyTuCuoi = trangThai.bieuThuc.slice(-1);

    if (PHEP_TINH_NHAP.has(giaTri)) {
        if (!trangThai.bieuThuc) {
            if (giaTri === "−") {
                trangThai.bieuThuc = "−";
            }
            capNhatManHinh();
            return;
        }
        if (PHEP_TINH_NHAP.has(kyTuCuoi)) {
            trangThai.bieuThuc = trangThai.bieuThuc.slice(0, -1) + giaTri;
            capNhatManHinh();
            return;
        }
        if (kyTuCuoi === "(" && giaTri !== "−") {
            return;
        }
    }

    if (giaTri === ".") {
        const phanCuoi = trangThai.bieuThuc.split(/[+\−×÷%()]/).pop() || "";
        if (phanCuoi.includes(".")) {
            return;
        }
        if (!phanCuoi) {
            trangThai.bieuThuc += "0.";
            capNhatManHinh();
            return;
        }
    }

    trangThai.bieuThuc += giaTri;
    capNhatManHinh();
}

/**
 * Thực hiện tính toán khi bấm = hoặc Enter.
 */
function tinhKetQua() {
    if (!trangThai.bieuThuc) {
        return;
    }
    try {
        const giaTri = tinhBieuThucAnToan(trangThai.bieuThuc);
        trangThai.ketQua = String(giaTri);
    } catch (err) {
        trangThai.ketQua = err instanceof Error && err.message.includes("0") ? "Lỗi: Chia 0" : "Lỗi";
    }
    trangThai.vuaTinhXong = true;
    capNhatManHinh();
}

document.addEventListener("DOMContentLoaded", () => {
    const banPhimEl = document.getElementById("ban-phim");

    if (banPhimEl) {
        banPhimEl.addEventListener("click", (event) => {
            const target = event.target;
            if (!(target instanceof HTMLButtonElement)) {
                return;
            }

            const action = target.dataset.action;
            const value = target.dataset.value;

            if (action === "clear") {
                xoaSach();
            } else if (action === "paren") {
                themNgoacThongMinh();
            } else if (action === "equals") {
                tinhKetQua();
            } else if (value) {
                themKyTu(value);
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        const key = event.key;

        if ((key >= "0" && key <= "9") || key === "." || key === "%" || key === "+") {
            themKyTu(key);
        } else if (key === "-") {
            themKyTu("−");
        } else if (key === "*") {
            themKyTu("×");
        } else if (key === "/") {
            event.preventDefault();
            themKyTu("÷");
        } else if (key === "(" || key === ")") {
            if (trangThai.vuaTinhXong) {
                trangThai.bieuThuc = "";
                trangThai.vuaTinhXong = false;
            }
            trangThai.bieuThuc += key;
            capNhatManHinh();
        } else if (key === "Enter" || key === "=") {
            event.preventDefault();
            tinhKetQua();
        } else if (key === "Backspace") {
            xoaKyTuCuoi();
        } else if (key === "Escape" || key === "c" || key === "C") {
            xoaSach();
        }
    });

    capNhatManHinh();
});
