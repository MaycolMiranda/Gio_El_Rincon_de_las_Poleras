// =========================================
// CARGAR COMPONENTES (HEADER Y FOOTER)
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    // Cargar Header y luego inicializar el Sidebar
    fetch("components/header.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("header-container").innerHTML = data;
            inicializarSidebar();
        })
        .catch(error => console.error("Error cargando el header:", error));

    // Cargar Footer
    fetch("components/footer.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("footer-container").innerHTML = data;
        })
        .catch(error => console.error("Error cargando el footer:", error));
});

// =========================================
// CONTROL DEL SIDEBAR PLEGABLE IZQUIERDO
// =========================================
function inicializarSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const toggleIcon = document.getElementById('toggleIcon');
    const mainWrapper = document.getElementById('mainWrapper');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    if (window.innerWidth <= 768) {
        sidebar.classList.add('collapsed');
        mainWrapper.classList.add('expanded');
        toggleIcon.textContent = '▶';
    }

    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainWrapper.classList.toggle('expanded');
        toggleIcon.textContent = sidebar.classList.contains('collapsed') ? '▶' : '◀';
    });

    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.add('collapsed');
                mainWrapper.classList.add('expanded');
                toggleIcon.textContent = '▶';
            }
        });
    });
}