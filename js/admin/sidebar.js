import { loadContent } from "./main.js";

export function initSidebar() {
    return fetch("/components/admin/sidebar.html")
        .then(res => res.text())
        .then(html => {
            document.querySelector("#admin-sidebar").innerHTML = html;

            document.querySelectorAll(".menu-2__item").forEach(item => {
                item.onclick = () => {
                    const page = item.dataset.page;
                    if (page) loadContent(page);
                };
            });
        });
}