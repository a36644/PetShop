export function initHeaderAdmin() {
    return fetch("/components/admin/header.html")
        .then(res => res.text())
        .then(html => {
            document.querySelector("#admin-header").innerHTML = html
        })
}