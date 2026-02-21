export function initHeader() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const userNameEl = document.querySelector(".user");

    if (user && userNameEl) {
        userNameEl.innerHTML = `
            <div class='user'>
                ${user.email}
                <ul class="user-control">
                    <li><a href="">Thông tin tài khoản</a></li>
                    <li><a href="">Đơn mua</a></li>
                    <li class="logout-btn"><a href="">Đăng xuất</a></li>
                </ul>
            </div>
            `
        ;
    }

    const logoutBtn = document.querySelector(".logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("currentUser");
            window.location.href = "/pages/user/login.html";
            alert("Bạn đã đăng xuất")
        });
    }
}
