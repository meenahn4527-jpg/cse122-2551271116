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
