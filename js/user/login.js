import { getUser } from "../api.js";

export function initLogin() {
    const form = document.querySelector("#login-form")
    if (!form) return;

    const emailUser = document.querySelector("input[name='email']")
    const passwordUser = document.querySelector("input[name='password']")
    const loginBtn = document.querySelector(".btn-login")

    loginBtn.addEventListener("click", e => {
        e.preventDefault()
        getUser().then(users => {
            const user = {
                email: emailUser.value,
                password: passwordUser.value
            }

            const exists = users.some(item =>
                item.email === user.email &&
                item.password === user.password
            );
            if (exists === true) {
                alert("Đăng nhập thành công")
                localStorage.setItem("currentUser", JSON.stringify(user));
                window.location.href = "./home.html";
            } else {
                alert("Sai thông tin đăng nhập")
            }
        })

    })
}