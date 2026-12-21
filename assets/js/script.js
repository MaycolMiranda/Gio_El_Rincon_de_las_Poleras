document.addEventListener("DOMContentLoaded", () => {
    const cargar = (id, url, despues) => fetch(url)
        .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .catch(e => { if (window.RESPALDO) return window.RESPALDO[url]; throw e; })
        .then(html => { document.getElementById(id).innerHTML = html; if (despues) despues(); })
        .catch(e => console.error("Error cargando " + url, e));
    cargar("header-container", "components/header.html", iniciarMenu);
    cargar("footer-container", "components/footer.html");
});

function iniciarMenu() {
    const navbar = document.getElementById("navbar");
    const boton = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    // En el inicio, los enlaces solo bajan sin recargar la página
    if (document.getElementById("inicio")) {
        navbar.querySelectorAll('a[href^="index.html#"]').forEach(a =>
            a.setAttribute("href", a.getAttribute("href").replace("index.html", "")));
    }
    const pintar = () => navbar.classList.toggle("solid",
        window.scrollY > 60 || !document.getElementById("inicio"));
    window.addEventListener("scroll", pintar, { passive: true });
    pintar();
    const menu = abrir => {
        links.classList.toggle("open", abrir);
        navbar.classList.toggle("menu-open", abrir);
        boton.setAttribute("aria-expanded", abrir);
    };
    boton.addEventListener("click", () => menu(!links.classList.contains("open")));
    links.addEventListener("click", () => menu(false));
}
