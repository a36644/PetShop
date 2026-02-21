function loadContent(page) {
    fetch(`contents/${page}.html`)
        .then(res => res.text())
        .then(html => document.querySelector("#admin-content").innerHTML = html)
}

loadContent("product-list")