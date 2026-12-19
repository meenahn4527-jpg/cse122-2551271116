(() => {
    const form = document.getElementById("registerForm");
    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const formStatus = document.getElementById("formStatus");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const validators = [
        {
            input: fullNameInput,
            feedback: document.getElementById("fullNameFeedback"),
            validate(value) {
                const trimmed = value.trim();
                if (!trimmed) {
                    return "Vui lòng nhập họ và tên.";
                }
                if (trimmed.length < 2) {
                    return "Họ và tên phải có ít nhất 2 ký tự.";
                }
                return "";
            }
        },
        {
            input: emailInput,
            feedback: document.getElementById("emailFeedback"),
            validate(value) {
                const trimmed = value.trim();
                if (!trimmed) {
                    return "Vui lòng nhập địa chỉ email.";
                }
                if (!emailRegex.test(trimmed)) {
                    return "Email chưa đúng định dạng (ví dụ: an.nv@tlu.edu.vn).";
                }
                return "";
            }
        },
        {
            input: passwordInput,
            feedback: document.getElementById("passwordFeedback"),
            validate(value) {
                if (!value) {
                    return "Vui lòng nhập mật khẩu.";
                }
                if (value.length < 6) {
                    return "Mật khẩu phải có tối thiểu 6 ký tự.";
                }
                return "";
            }
        },
        {
            input: confirmPasswordInput,
            feedback: document.getElementById("confirmPasswordFeedback"),
            validate(value) {
                if (!value) {
                    return "Vui lòng xác nhận lại mật khẩu.";
                }
                if (value !== passwordInput.value) {
                    return "Mật khẩu xác nhận không khớp.";
                }
                return "";
            }
        }
    ];

    function setFieldState(field, errorMessage) {
        if (errorMessage) {
            field.input.classList.add("loi");
            field.input.classList.remove("ok");
            field.input.setAttribute("aria-invalid", "true");
            field.feedback.className = "tb loi";
            field.feedback.textContent = `✗ ${errorMessage}`;
            return false;
        }

        field.input.classList.add("ok");
        field.input.classList.remove("loi");
        field.input.setAttribute("aria-invalid", "false");
        field.feedback.className = "tb ok";
        field.feedback.textContent = "✓ Hợp lệ";
        return true;
    }

    function validateField(field) {
        const message = field.validate(field.input.value);
        return setFieldState(field, message);
    }

    validators.forEach((field) => {
        field.input.addEventListener("input", () => {
            validateField(field);
            if (field.input === passwordInput && confirmPasswordInput.value) {
                validateField(validators[3]);
            }
            formStatus.textContent = "";
            formStatus.className = "form-status";
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalid = null;
        let allValid = true;

        validators.forEach((field) => {
            const isValid = validateField(field);
            if (!isValid) {
                allValid = false;
                if (!firstInvalid) {
                    firstInvalid = field.input;
                }
            }
        });

        if (allValid) {
            formStatus.className = "form-status ok";
            formStatus.textContent = `✓ Đăng ký thành công! Xin chào, ${fullNameInput.value.trim()}.`;
        } else {
            formStatus.className = "form-status loi";
            formStatus.textContent = "✗ Vui lòng kiểm tra và sửa các trường bị lỗi trước khi đăng ký.";
            firstInvalid.focus();
        }
    });
})();
