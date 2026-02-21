import { createUser, getUser } from "../api.js";

export function initRegister() {
    const form = document.querySelector("#register-form")
    if (!form) return;

    const userName = document.querySelector("input[name='register-name']")
    const userEmail = document.querySelector("input[name='register-email']")
    const userPassword = document.querySelector("input[name='register-password']")
    const userRePassword = document.querySelector("input[name='register-repassword']")
    const submitBtn = document.querySelector(".btn-login")

    userName.addEventListener("input", () => {
        removeError(userName)
    })
    userEmail.addEventListener("input", () => {
        removeError(userEmail)
    })
    userPassword.addEventListener("input", () => {
        removeError(userPassword)
    })
    userRePassword.addEventListener("input", () => {
        removeError(userRePassword)
    })

    userName.addEventListener("blur", () => {
        isEmpty(userName)
    })
    userEmail.addEventListener("blur", () => {
        isEmail(userEmail)
    })
    userPassword.addEventListener("blur", () => {
        isPassword(userPassword)
        isEqual(userPassword, userRePassword)
    })
    userRePassword.addEventListener("blur", () => {
        isEqual(userPassword, userRePassword)
    })

    submitBtn.addEventListener("click", e => {
        e.preventDefault()

        const validName = isEmpty(userName)
        const validPassword = isPassword(userPassword)
        const validEqual = isEqual(userPassword, userRePassword)

        isEmail(userEmail).then(validEmail => {
            const isValid =
                validName &&
                validEmail &&
                validPassword &&
                validEqual

            if (!isValid) return

            const data = {
                user_name: userName.value,
                email: userEmail.value,
                password: userPassword.value
            }

            createUser(data)
            alert("Tạo tài khoản thành công")
        })
    })
}

function isEmpty(input) {
    const error = input.parentElement.querySelector(".error-block")
    if (input.value.trim() === "") {
        error.innerHTML = "Không được bỏ trống trường này"
        return false
    } else {
        error.innerHTML = ""
        return true
    }
}

function isEmail(input) {
    const error = input.parentElement.querySelector(".error-block")
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return getUser().then(users => {
        const allEmail = users.map(u => u.email)
        if (input.value.trim() === "") {
            error.innerHTML = "Không được bỏ trống trường này"
            return false
        }
        else if (!regex.test(input.value.trim())) {
            error.innerHTML = "Vui lòng nhập đúng định dạng email"
            return false
        } else if (allEmail.includes(input.value) === true) {
            error.innerHTML = "Email đã tồn tại"
            return false
        }
        else {
            error.innerHTML = ""
            return true
        }
    })

}

function isPassword(input) {
    const error = input.parentElement.querySelector(".error-block")
    if (input.value.trim() === "") {
        error.innerHTML = "Không được bỏ trống trường này"
        return false
    }
    else if (input.value.trim().length < 6) {
        error.innerHTML = "Mật khẩu phải có ít nhất 6 ký tự"
        return false
    } else {
        error.innerHTML = ""
        return true
    }
}

function isEqual(password, rePassword) {
    const error = rePassword.parentElement.querySelector(".error-block")
    if (password.value.trim() != rePassword.value.trim()) {
        error.innerHTML = "Mật khẩu không trùng khớp"
        return false
    } else {
        error.innerHTML = ""
        return true
    }
}

function removeError(input) {
    const error = input.parentElement.querySelector(".error-block")
    error.innerHTML = ""
}

